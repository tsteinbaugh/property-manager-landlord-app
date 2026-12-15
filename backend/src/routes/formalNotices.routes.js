// Formal notices on a lease (Notifications part 4, 2026-12-12; lib/formalNotices.js).
// Mounted at /api/leases/:leaseId/formal-notices. Preview a draft, Send it (the
// text and PDF frozen; each tenant e-mailed the PDF, as the notice where e-mail
// delivers it here, as a courtesy copy elsewhere; the portal shows it), record
// each paper delivery (how and when), and list everything sent: the delivery log.
// Nothing here edits or deletes what was sent.
const express = require("express");
const prisma = require("../lib/prisma");
const defaultR2 = require("../lib/r2");
const { KINDS, kindLabel, nonrenewalEnd, replacements, sendNotice, periodicGuide, PAPER_METHODS, include, kindsFor, normalizeFields, draftNotice, ymd } = require("../lib/formalNotices");
const { buildNoticePdf } = require("../lib/noticePdf");
const { placeToday } = require("../lib/visits");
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
    const draft = await draftNotice({ kind, lease, fields, today: placeToday(lease.property?.state), ending: kind === "NONRENEWAL" ? await endingFor(lease) : null });
    // The landlord's own words, added as a last paragraph.
    const note = typeof req.body?.note === "string" ? req.body.note.trim().slice(0, 2000) : "";
    if (note) draft.paragraphs.push(note);
    return { kind, fields: { ...fields, ...(draft.fields || {}), ...(note ? { note } : {}) }, draft };
  }

  const logView = (n, replaced = new Map()) => ({
    id: n.id,
    kind: n.kind,
    kindLabel: kindLabel(n.kind),
    title: n.title,
    text: n.text,
    fields: n.fields,
    sentAt: n.sentAt,
    replacedBy: replaced.get(n.id) || null,
    deliveries: n.deliveries.map((d) => ({
      id: d.id,
      tenantId: d.tenantId,
      name: [d.tenant?.firstName, d.tenant?.lastName].filter(Boolean).join(" "),
      emailTo: d.emailTo,
      emailCounts: d.emailCounts,
      paperNeeded: d.paperNeeded,
      why: d.why,
      emailStatus: d.delivery ? d.delivery.lastEvent || d.delivery.status : null,
      // The e-mail didn't arrive (bounced or marked as spam): deliver on paper.
      emailFailed: ["bounced", "complained"].includes(d.delivery?.lastEvent) || d.delivery?.status === "FAILED",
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
    const replaced = replacements(notices);
    return notices.map((n) => logView(n, replaced));
  }

  router.get("/", async (req, res) => {
    const lease = await loadLease(req, res);
    if (!lease) return;
    const kinds = kindsFor(lease);
    // Ending a month-to-month tenancy: the earliest lawful end if sent today, and whether a reason is needed.
    const g = kinds.includes("MTM_END") ? await periodicGuide(lease, placeToday(lease.property?.state)) : null;
    const mtm = g ? { earliest: g.earliest, reasonNeeded: Boolean(g.rule.justCause || g.rule.content?.some((c) => /reason|cause/i.test(c))), noNotice: Boolean(g.rule.noNotice) } : null;
    res.json({ kinds: kinds.map((k) => ({ key: k, label: KINDS[k].label })), mtm, nonrenewalEndsOn: kinds.includes("NONRENEWAL") ? nonrenewalEnd(lease) : null, paperMethods: PAPER_METHODS, sent: await sentFor(lease.id) });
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
    const text = { title: draft.title, ...(draft.dateLine ? { dateLine: draft.dateLine } : {}), to: draft.to, leaseLine: draft.leaseLine, paragraphs: draft.paragraphs, lines: draft.lines, signoff: draft.signoff };
    const pdfBuffer = await buildNoticePdf(text);
    const notice = await sendNotice({ lease, userId: req.currentUser.id, kind: d.kind, text, fields: d.fields, pdfBuffer, deliveries: draft.deliveries, r2, sendEmail });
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
    if (!d.paperNeeded) return res.status(400).json({ error: "This one has no paper delivery to record." });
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
