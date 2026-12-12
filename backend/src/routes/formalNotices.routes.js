// Formal notices on a lease (Notifications part 4, 2026-12-12; lib/formalNotices.js).
// Mounted at /api/leases/:leaseId/formal-notices. Preview a draft, Send it (the
// text and PDF frozen; each tenant e-mailed the PDF, as the notice where e-mail
// delivers it here, as a courtesy copy elsewhere; the portal shows it), record
// each paper delivery (how and when), and list everything sent: the delivery log.
// Nothing here edits or deletes what was sent.
const express = require("express");
const prisma = require("../lib/prisma");
const defaultR2 = require("../lib/r2");
const { KINDS, PAPER_METHODS, include, kindsFor, normalizeFields, draftNotice, ymd } = require("../lib/formalNotices");
const { buildNoticePdf } = require("../lib/noticePdf");
const { sendEmail } = require("../lib/mailer");
const { endingLeases } = require("../lib/leaseEnding");
const { markDone } = require("../lib/reminders");

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function createFormalNoticesRoutes({ r2 = defaultR2 } = {}) {
  const router = express.Router({ mergeParams: true });

  async function loadLease(req, res) {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.leaseId }, include });
    if (!lease || lease.userId !== req.currentUser.id || lease.deleted) {
      res.status(404).json({ error: "Lease not found" });
      return null;
    }
    return lease;
  }

  const endingFor = async (lease) => (await endingLeases(lease.userId, { leaseId: lease.id, within: 100000 }))[0]?.guide || null;

  async function draftFrom(req, res, lease) {
    const kind = req.body?.kind;
    if (!KINDS[kind]) return res.status(400).json({ error: `kind must be one of: ${Object.keys(KINDS).join(", ")}` }) && null;
    if (!kindsFor(lease).includes(kind)) return res.status(409).json({ error: lease.stage !== "SIGNED" ? "Formal notices go with a signed lease." : "This notice isn't offered on this lease." }) && null;
    const { fields, error } = normalizeFields(kind, req.body, lease);
    if (error) return res.status(400).json({ error }) && null;
    const draft = await draftNotice({ kind, lease, fields, ending: kind === "NONRENEWAL" ? await endingFor(lease) : null });
    // The landlord's own words, added as a last paragraph.
    const note = typeof req.body?.note === "string" ? req.body.note.trim().slice(0, 2000) : "";
    if (note) draft.paragraphs.push(note);
    return { kind, fields: { ...fields, ...(note ? { note } : {}) }, draft };
  }

  const logView = (n) => ({
    id: n.id,
    kind: n.kind,
    kindLabel: KINDS[n.kind]?.label || n.kind,
    title: n.title,
    text: n.text,
    fields: n.fields,
    sentAt: n.sentAt,
    deliveries: n.deliveries.map((d) => ({
      id: d.id,
      tenantId: d.tenantId,
      name: [d.tenant?.firstName, d.tenant?.lastName].filter(Boolean).join(" "),
      emailTo: d.emailTo,
      emailCounts: d.emailCounts,
      why: d.why,
      emailStatus: d.delivery ? d.delivery.lastEvent || d.delivery.status : null,
      paper: d.paperMethod ? { method: d.paperMethod, on: d.paperOn, note: d.paperNote, at: d.paperAt } : null,
      openedAt: d.openedAt,
    })),
  });

  async function sentFor(leaseId) {
    const notices = await prisma.sentNotice.findMany({ where: { leaseId }, orderBy: { sentAt: "desc" }, include: { deliveries: { include: { tenant: { select: { firstName: true, lastName: true } } } } } });
    const ids = notices.flatMap((n) => n.deliveries.map((d) => d.deliveryId)).filter(Boolean);
    const deliveries = ids.length ? await prisma.delivery.findMany({ where: { id: { in: ids } } }) : [];
    const byId = new Map(deliveries.map((d) => [d.id, d]));
    for (const n of notices) for (const d of n.deliveries) d.delivery = byId.get(d.deliveryId) || null;
    return notices.map(logView);
  }

  router.get("/", async (req, res) => {
    const lease = await loadLease(req, res);
    if (!lease) return;
    res.json({ kinds: kindsFor(lease).map((k) => ({ key: k, label: KINDS[k].label })), paperMethods: PAPER_METHODS, sent: await sentFor(lease.id) });
  });

  router.post("/preview", async (req, res) => {
    const lease = await loadLease(req, res);
    if (!lease) return;
    const d = await draftFrom(req, res, lease);
    if (d) res.json(d.draft);
  });

  // Send: { kind, ...answers, note? }.
  router.post("/", async (req, res) => {
    const lease = await loadLease(req, res);
    if (!lease) return;
    const d = await draftFrom(req, res, lease);
    if (!d) return;
    const { draft } = d;
    if (!draft.deliveries.length) return res.status(409).json({ error: "No tenant is on this lease to send it to." });
    const text = { title: draft.title, to: draft.to, leaseLine: draft.leaseLine, paragraphs: draft.paragraphs, lines: draft.lines, signoff: draft.signoff };
    const notice = await prisma.sentNotice.create({ data: { leaseId: lease.id, userId: req.currentUser.id, kind: d.kind, title: draft.title, text, fields: d.fields } });
    const pdfBuffer = await buildNoticePdf(text, { generatedAt: notice.sentAt });
    const pdfKey = `leases/${lease.id}/notices/${notice.id}.pdf`;
    await r2.putObject(pdfKey, pdfBuffer, "application/pdf");
    await prisma.sentNotice.update({ where: { id: notice.id }, data: { pdfKey } });

    const entity = lease.property.entity || {};
    const fromName = entity.legalName || null;
    const accesses = await prisma.portalAccess.findMany({ where: { tenantId: { in: draft.deliveries.map((x) => x.tenantId) }, disabledAt: null } });
    for (const t of draft.deliveries) {
      let deliveryId = null;
      if (t.email) {
        const body = [
          `${fromName || "Your landlord"} sent you a notice: ${draft.title}. It's attached as a PDF${accesses.some((a) => a.tenantId === t.tenantId) ? " and is in your tenant portal" : ""}.`,
          t.emailCounts ? "" : "This e-mail is a copy. The notice is also being delivered to you on paper.",
          "",
          draft.to,
          "",
          ...draft.paragraphs.slice(0, 1),
          ...draft.lines,
          ...draft.paragraphs.slice(1),
        ].filter((x, i, a) => x !== "" || a[i - 1] !== "").join("\n");
        const del = await sendEmail({ userId: null, to: t.email, subject: draft.title, text: body, fromName, replyTo: entity.contactEmail || undefined, kind: "FORMAL_NOTICE", tenantId: t.tenantId, leaseId: lease.id, attachments: [{ filename: `${draft.title}.pdf`, content: pdfBuffer }] });
        deliveryId = del.id;
      }
      await prisma.noticeDelivery.create({ data: { sentNoticeId: notice.id, tenantId: t.tenantId, emailTo: t.email, emailCounts: Boolean(t.email) && t.emailCounts, why: t.why, deliveryId } });
      // In the tenant's portal: the bell, and To do until it's opened (no second e-mail).
      for (const a of accesses.filter((x) => x.tenantId === t.tenantId)) {
        await prisma.notification.create({ data: { userId: a.userId, kind: "NOTICE_RECEIVED", title: `${fromName || "Your landlord"} sent you a notice: ${draft.title}.`, link: `/portal/rentals/${a.id}#notices`, leaseId: lease.id, tenantId: t.tenantId, dedupeKey: `notice:${notice.id}:${t.tenantId}` } });
      }
    }
    // The matching reminder is handled.
    if (d.kind === "RENT_INCREASE") await markDone(req.currentUser.id, `rent-increase:${lease.id}:${d.fields.effectiveOn}`).catch(() => null);
    res.status(201).json({ id: notice.id, sent: await sentFor(lease.id) });
  });

  // The paper delivery to one tenant: { tenantId, method, on, note }. Recorded once, then kept.
  router.post("/:noticeId/paper", async (req, res) => {
    const lease = await loadLease(req, res);
    if (!lease) return;
    const n = await prisma.sentNotice.findUnique({ where: { id: req.params.noticeId }, include: { deliveries: true } });
    if (!n || n.leaseId !== lease.id) return res.status(404).json({ error: "Notice not found" });
    const { tenantId, method, on, note = null } = req.body || {};
    const d = n.deliveries.find((x) => x.tenantId === tenantId);
    if (!d) return res.status(400).json({ error: "That tenant wasn't sent this notice." });
    if (d.paperMethod) return res.status(409).json({ error: "This tenant's paper delivery is already recorded; it's kept as recorded." });
    if (!PAPER_METHODS.includes(method)) return res.status(400).json({ error: `method must be one of: ${PAPER_METHODS.join(", ")}` });
    if (!DATE_RE.test(String(on || "")) || on < ymd(n.sentAt) || on > ymd(new Date())) return res.status(400).json({ error: "Enter the day it was delivered: from the day it was sent to today." });
    if (method === "OTHER" && !(note || "").trim()) return res.status(400).json({ error: "Say how it was delivered." });
    await prisma.noticeDelivery.update({ where: { id: d.id }, data: { paperMethod: method, paperOn: new Date(on), paperNote: note ? String(note).trim().slice(0, 500) : null, paperAt: new Date() } });
    res.json({ sent: await sentFor(lease.id) });
  });

  router.get("/:noticeId/pdf-url", async (req, res) => {
    const lease = await loadLease(req, res);
    if (!lease) return;
    const n = await prisma.sentNotice.findUnique({ where: { id: req.params.noticeId } });
    if (!n || n.leaseId !== lease.id || !n.pdfKey) return res.status(404).json({ error: "Notice not found" });
    res.json({ downloadUrl: await r2.getDownloadUrl(n.pdfKey, `${n.title}.pdf`) });
  });

  return router;
}

module.exports = createFormalNoticesRoutes;
