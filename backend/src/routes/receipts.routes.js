// Receipts for tenants' payments and deposits (Notifications part 6, 2026-12-15;
// lib/receipts.js). Preview, then print or send: the receipt is made and kept
// as it was. Nothing here edits or deletes a receipt: a new one replaces it, or
// it's voided with a reason; the signed paper copy can be uploaded to it.
const express = require("express");
const crypto = require("crypto");
const prisma = require("../lib/prisma");
const defaultR2 = require("../lib/r2");
const { depositRef, loadPayment, draftReceipt, receiptLines, buildReceiptPdf, voidReceipt } = require("../lib/receipts");
const { closeRequests, sameRef } = require("../lib/receiptRequests");
const { placeToday } = require("../lib/visits");
const { sendEmail } = require("../lib/mailer");

const FILE_TYPES = ["application/pdf", "image/jpeg", "image/png"];
const clean = (s, max = 120) => (typeof s === "string" ? s.trim().slice(0, max) : "");

function createReceiptsRoutes({ r2 = defaultR2 } = {}) {
  const router = express.Router();

  async function draft(req, res) {
    const body = req.body || {};
    const loaded = await loadPayment(body, req.currentUser.id);
    if (loaded.error) {
      res.status(loaded.status).json({ error: loaded.error });
      return null;
    }
    const entity = loaded.lease.property.entity || {};
    const receivedBy = clean(body.receivedBy) || req.currentUser.name || entity.legalName || "";
    const receiverTitle = body.receiverTitle === undefined ? "Landlord" : clean(body.receiverTitle);
    const live = await prisma.paymentReceipt.findFirst({ where: { userId: req.currentUser.id, voidedAt: null, ...loaded.ref }, orderBy: { number: "desc" } });
    const d = await draftReceipt(loaded, { replaces: live?.number || null, balance: body.balance !== false, receivedBy, receiverTitle, today: placeToday(loaded.lease.property.state), how: body.how || null });
    return { loaded, d, receivedBy, receiverTitle };
  }

  async function view(receipts) {
    const ids = receipts.flatMap((r) => [...r.sentTo, ...r.voidSentTo].map((t) => t.deliveryId)).filter(Boolean);
    const deliveries = new Map((ids.length ? await prisma.delivery.findMany({ where: { id: { in: ids } } }) : []).map((x) => [x.id, x]));
    const people = (list) =>
      list.map((t) => {
        const del = deliveries.get(t.deliveryId);
        return { name: t.name, email: t.email, failed: ["bounced", "complained"].includes(del?.lastEvent) || del?.status === "FAILED" };
      });
    return receipts.map((r) => ({
      id: r.id,
      number: r.number,
      how: r.how,
      createdAt: r.createdAt,
      payment: r.payment,
      signed: r.signedKey ? { fileName: r.signedFileName, at: r.signedAt } : null,
      voided: r.voidedAt ? { at: r.voidedAt, reason: r.voidReason, sentTo: people(r.voidSentTo) } : null,
      sentTo: people(r.sentTo),
    }));
  }

  const listFor = async (where, userId) => view(await prisma.paymentReceipt.findMany({ where: { ...where, userId }, orderBy: { createdAt: "desc" } }));

  // ?incomeId=, ?depositId=, ?additionId= or ?voidedDepositId=
  router.get("/", async (req, res) => {
    const { incomeId, depositId, additionId, voidedDepositId } = req.query;
    if (voidedDepositId) {
      const v = await prisma.voidedDeposit.findUnique({ where: { id: String(voidedDepositId) } });
      return res.json(v && v.userId === req.currentUser.id ? await listFor({ id: { in: v.receiptIds } }, req.currentUser.id) : []);
    }
    if (additionId) return res.json(await listFor({ depositAdditionId: String(additionId) }, req.currentUser.id));
    if (!incomeId && !depositId) return res.status(400).json({ error: "incomeId or depositId is required" });
    res.json(await listFor(incomeId ? { incomeId: String(incomeId) } : depositRef(String(depositId)), req.currentUser.id));
  });

  router.post("/preview", async (req, res) => {
    const x = await draft(req, res);
    if (!x) return;
    const { text, warnings, recipients, suggested } = x.d;
    res.json({ text, warnings, recipients, suggested, receivedBy: x.receivedBy, receiverTitle: x.receiverTitle });
  });

  // { incomeId | depositId | additionId, how: PRINT | SEND, balance, receivedBy, receiverTitle }
  router.post("/", async (req, res) => {
    const { how } = req.body || {};
    if (!["PRINT", "SEND"].includes(how)) return res.status(400).json({ error: "how must be one of: PRINT, SEND" });
    const x = await draft(req, res);
    if (!x) return;
    const { loaded, d } = x;
    const { lease } = loaded;
    const to = how === "SEND" ? d.recipients.filter((r) => r.email) : [];
    if (how === "SEND" && !to.length) return res.status(409).json({ error: "No tenant on this lease has an e-mail address. Print the receipt instead." });

    const data = { userId: req.currentUser.id, leaseId: lease.id, ...loaded.ref, how, text: d.text, payment: d.payment };
    let receipt = null;
    for (let tries = 0; !receipt; tries++) {
      const last = await prisma.paymentReceipt.aggregate({ where: { userId: req.currentUser.id }, _max: { number: true } });
      try {
        receipt = await prisma.paymentReceipt.create({ data: { ...data, number: (last._max.number || 0) + 1 } });
      } catch (e) {
        // Two made at once took the same number: take the next.
        if (e.code !== "P2002" || tries > 3) throw e;
      }
    }
    const buffer = await buildReceiptPdf(d.text, { number: receipt.number, sign: how === "PRINT" });
    const pdfKey = `leases/${lease.id}/receipts/${receipt.id}.pdf`;
    await r2.putObject(pdfKey, buffer, "application/pdf");

    const entity = lease.property.entity || {};
    const sentTo = [];
    for (const t of to) {
      const del = await sendEmail({
        to: t.email,
        subject: `Receipt for your ${d.text.facts.find(([l]) => l === "Amount")[1]} payment`,
        text: [`${entity.legalName || "Your landlord"} sent you a receipt for your payment. It's attached as a PDF.`, "", `Receipt No. ${receipt.number}`, ...receiptLines(d.text)].join("\n"),
        fromName: entity.legalName || null,
        replyTo: entity.contactEmail || undefined,
        kind: "RECEIPT",
        tenantId: t.tenantId,
        leaseId: lease.id,
        attachments: [{ filename: `Receipt ${receipt.number}.pdf`, content: buffer }],
      });
      sentTo.push({ tenantId: t.tenantId, name: t.name, email: t.email, deliveryId: del.id });
    }
    await prisma.paymentReceipt.update({ where: { id: receipt.id }, data: { pdfKey, sentTo } });
    await closeRequests(req.currentUser.id, (c) => sameRef(c, loaded.ref), { emailed: sentTo.map((t) => t.tenantId) });
    res.status(201).json({ id: receipt.id, downloadUrl: how === "PRINT" ? await r2.getDownloadUrl(pdfKey, `Receipt ${receipt.number}.pdf`) : null, receipts: await listFor(loaded.ref, req.currentUser.id) });
  });

  async function owned(req, res) {
    const r = await prisma.paymentReceipt.findUnique({ where: { id: req.params.id } });
    if (!r || r.userId !== req.currentUser.id) {
      res.status(404).json({ error: "Receipt not found" });
      return null;
    }
    return r;
  }

  // Void one: the payment didn't go through, or was recorded wrong. { reason }
  // Kept, marked void, and every tenant with an e-mail is told.
  router.post("/:id/void", async (req, res) => {
    const r = await owned(req, res);
    if (!r) return;
    const reason = clean(req.body?.reason, 500);
    if (!reason) return res.status(400).json({ error: "Say why the receipt is void. The tenants will see it." });
    if (!(await voidReceipt(r, reason))) return res.status(409).json({ error: "This receipt is already void." });
    res.json(await listFor(r.incomeId ? { incomeId: r.incomeId } : r.depositId ? depositRef(r.depositId, r.depositAdditionId) : { id: r.id }, req.currentUser.id));
  });

  router.get("/:id/pdf-url", async (req, res) => {
    const r = await owned(req, res);
    if (!r) return;
    if (!r.pdfKey) return res.status(404).json({ error: "This receipt has no PDF." });
    res.json({ downloadUrl: await r2.getDownloadUrl(r.pdfKey, `Receipt ${r.number}.pdf`) });
  });

  // The signed paper copy.
  router.post("/:id/signed/upload-url", async (req, res) => {
    const r = await owned(req, res);
    if (!r) return;
    const { fileName, contentType } = req.body || {};
    if (!fileName || !FILE_TYPES.includes(contentType)) return res.status(400).json({ error: "Upload a PDF, JPEG or PNG." });
    const key = `leases/${r.leaseId}/receipts/${r.id}-signed/${crypto.randomUUID()}-${String(fileName).replace(/[^a-zA-Z0-9.\-_]/g, "_")}`;
    res.json({ uploadUrl: await r2.getUploadUrl(key, contentType), key });
  });

  router.post("/:id/signed/confirm", async (req, res) => {
    const r = await owned(req, res);
    if (!r) return;
    const { key, fileName } = req.body || {};
    if (!key || !fileName || !String(key).startsWith(`leases/${r.leaseId}/receipts/${r.id}-signed/`)) return res.status(400).json({ error: "Key does not belong to this receipt" });
    if (r.signedKey) return res.status(409).json({ error: "The signed copy is already on file." });
    await prisma.paymentReceipt.update({ where: { id: r.id }, data: { signedKey: key, signedFileName: clean(fileName, 200), signedAt: new Date() } });
    res.json(await listFor(r.incomeId ? { incomeId: r.incomeId } : r.depositId ? depositRef(r.depositId, r.depositAdditionId) : { id: r.id }, req.currentUser.id));
  });

  router.get("/:id/signed/download-url", async (req, res) => {
    const r = await owned(req, res);
    if (!r) return;
    if (!r.signedKey) return res.status(404).json({ error: "No signed copy is on file." });
    res.json({ downloadUrl: await r2.getDownloadUrl(r.signedKey, r.signedFileName) });
  });

  return router;
}

module.exports = createReceiptsRoutes;
