// The tenants' notices to move out on a lease (tenant portal part 6,
// 2026-12-09; lib/tenantNotices.js), mounted at /api/leases/:leaseId/tenant-notices:
// listed with what the law asks; the landlord accepts or declines each (Taylor,
// 2026-12-10: a notice is intent until accepted) and records the day the
// written notice came. Neither changes anything else on the lease.
const express = require("express");
const prisma = require("../lib/prisma");
const { noticesFor, guideFor, respond, isDay } = require("../lib/tenantNotices");
const { notifyLeaseTenants } = require("../lib/notifications");
const { sendNotice, tenantsOf, fullName, longDay, ymd } = require("../lib/formalNotices");
const { buildNoticePdf } = require("../lib/noticePdf");
const { placeToday } = require("../lib/visits");
const { sendEmail } = require("../lib/mailer");

// The written answer already sent for a notice's current answer, if any.
// A declined notice whose answer changes gets the new answer sent too.
const answerSent = (leaseId, n) => prisma.sentNotice.findFirst({ where: { leaseId, kind: "NOTICE_ANSWER", AND: [{ fields: { path: ["tenantNoticeId"], equals: n.id } }, { fields: { path: ["response"], equals: n.response } }] }, orderBy: { sentAt: "desc" } });
async function withAnswers(leaseId, notices) {
  const sent = await prisma.sentNotice.findMany({ where: { leaseId, kind: "NOTICE_ANSWER" }, orderBy: { sentAt: "asc" } });
  return notices.map((n) => ({ ...n, answerSentAt: sent.filter((x) => x.fields?.tenantNoticeId === n.id && x.fields?.response === n.response).at(-1)?.sentAt || null }));
}
const noticeInclude = { property: { include: { entity: true } }, leaseTenants: { include: { tenant: true } } };

// The answer as a letter, from the notice and the landlord's answer.
function answerText(lease, n) {
  const p = lease.property;
  const entity = p.entity || {};
  const address = [[p.address1, p.address2].filter(Boolean).join(", "), [p.city, [p.state, p.zip].filter(Boolean).join(" ")].filter(Boolean).join(", ")].filter(Boolean).join(", ");
  const giver = lease.leaseTenants.find((lt) => lt.tenantId === n.tenantId)?.tenant;
  const paragraphs = [`Landlord received your notice, given ${longDay(n.givenOn)}, that you plan to move out on ${longDay(n.moveOutOn)}.`];
  if (n.response === "ACKNOWLEDGED") paragraphs.push(`Landlord acknowledges your notice. Your move-out day is ${longDay(n.agreedMoveOutOn || n.moveOutOn)}.`);
  else if (n.response === "ACCEPTED") paragraphs.push(`Landlord accepts your notice, with a move-out day of ${longDay(n.agreedMoveOutOn || n.moveOutOn)}.${n.addendumId ? " Landlord will send you the written agreement to sign." : ""}`);
  else paragraphs.push("Landlord does not accept the move-out day in your notice. The lease continues on its terms.");
  if (n.landlordMessage) paragraphs.push(n.landlordMessage);
  if (n.response !== "DECLINED") paragraphs.push("Before you move out, please give Landlord your forwarding address in writing, and return all keys and access devices when you leave.");
  const contact = [entity.contactEmail, entity.contactPhone].filter(Boolean).join(", ");
  return {
    title: "Answer to Your Notice to Move Out",
    dateLine: `Date notice was sent: ${longDay(placeToday(lease.property?.state))}`,
    to: `To: ${fullName(giver) || "Tenant"}, ${address}`,
    leaseLine: `This answer is given under the lease for ${address}.`,
    paragraphs,
    lines: [],
    signoff: [`${entity.legalName || "Landlord"}${contact ? `, ${contact}` : ""}`],
  };
}

function createTenantNoticesRoutes({ r2 = require("../lib/r2") } = {}) {
  const router = express.Router({ mergeParams: true });

  async function ownLease(req, res) {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.leaseId } });
    if (!lease || lease.deleted || lease.userId !== req.currentUser.id) {
      res.status(404).json({ error: "Lease not found" });
      return null;
    }
    return lease;
  }

  router.get("/", async (req, res) => {
    const lease = await ownLease(req, res);
    if (!lease) return;
    const notices = await noticesFor(lease.id);
    res.json({ notices: await withAnswers(lease.id, notices), guide: notices.some((n) => !n.revokedAt) ? await guideFor(lease.id) : null });
  });

  // { response: "ACCEPTED" | "DECLINED", agreedMoveOutOn, message }
  router.put("/:noticeId/response", async (req, res) => {
    const lease = await ownLease(req, res);
    if (!lease) return;
    const out = await respond(lease.id, req.params.noticeId, req.body);
    if (out.error) return res.status(out.status || 400).json({ error: out.error });
    // The tenant who gave it hears the answer (docs/notifications.md, 2026-12-11).
    const n = await prisma.tenantNotice.findUnique({ where: { id: req.params.noticeId } });
    if (n?.response) {
      const word = { ACKNOWLEDGED: "acknowledged", ACCEPTED: "accepted", DECLINED: "declined" }[n.response];
      await notifyLeaseTenants(
        lease.id,
        { kind: "NOTICE_ANSWERED", title: `Your landlord ${word} your notice to move out.`, body: n.landlordMessage || null, dedupeKey: `notice:${n.id}:${n.response}`, link: (a) => `/portal/rentals/${a.id}#moving-out` },
        { tenantIds: [n.tenantId] },
      );
    }
    res.json({ ...out, notices: out.notices ? await withAnswers(lease.id, out.notices) : out.notices });
  });

  // The written answer (Notifications part 4, 2026-12-12; lib/formalNotices.js):
  // the landlord's answer as a letter, e-mailed to the tenant who gave the notice
  // (and, when everyone is moving out and it isn't private, the others), kept in
  // "Notices sent" and the portal. No law sets how it's delivered, so there's no
  // paper delivery to record. Sent once per answer.
  router.post("/:noticeId/send-answer", async (req, res) => {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.leaseId }, include: noticeInclude });
    if (!lease || lease.deleted || lease.userId !== req.currentUser.id) return res.status(404).json({ error: "Lease not found" });
    const n = await prisma.tenantNotice.findUnique({ where: { id: req.params.noticeId } });
    if (!n || n.leaseId !== lease.id) return res.status(404).json({ error: "Notice not found" });
    if (!n.response) return res.status(409).json({ error: "Answer the notice first." });
    if (await answerSent(lease.id, n)) return res.status(409).json({ error: "The written answer was already sent." });
    const text = answerText(lease, n);
    const ids = new Set([n.tenantId]);
    if (n.everyone && !n.private) for (const lt of tenantsOf(lease)) ids.add(lt.tenantId);
    const deliveries = tenantsOf(lease)
      .filter((lt) => ids.has(lt.tenantId))
      .map((lt) => ({ tenantId: lt.tenantId, name: fullName(lt.tenant), email: lt.tenant.email || null, emailCounts: false, paperNeeded: false, why: "No law sets how this answer is delivered; the e-mail and the portal copy are the record." }));
    await sendNotice({ lease, userId: req.currentUser.id, kind: "NOTICE_ANSWER", text, fields: { tenantNoticeId: n.id, response: n.response }, pdfBuffer: await buildNoticePdf(text), deliveries, r2, sendEmail });
    res.status(201).json({ notices: await withAnswers(lease.id, await noticesFor(lease.id)) });
  });

  // { writtenOn: "YYYY-MM-DD" } or null to clear it.
  router.patch("/:noticeId/written", async (req, res) => {
    const lease = await ownLease(req, res);
    if (!lease) return;
    const n = await prisma.tenantNotice.findUnique({ where: { id: req.params.noticeId } });
    if (!n || n.leaseId !== lease.id) return res.status(404).json({ error: "Notice not found" });
    const writtenOn = req.body?.writtenOn ?? null;
    if (writtenOn !== null && !isDay(writtenOn)) return res.status(400).json({ error: "writtenOn must be a date" });
    await prisma.tenantNotice.update({ where: { id: n.id }, data: { writtenOn } });
    res.json({ notices: await withAnswers(lease.id, await noticesFor(lease.id)) });
  });

  return router;
}

module.exports = createTenantNoticesRoutes;
