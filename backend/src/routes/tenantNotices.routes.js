// The tenants' notices to move out on a lease (tenant portal part 6,
// 2026-12-09; lib/tenantNotices.js), mounted at /api/leases/:leaseId/tenant-notices:
// listed with what the law asks; the landlord accepts or declines each (Taylor,
// 2026-12-10: a notice is intent until accepted) and records the day the
// written notice came. Neither changes anything else on the lease.
const express = require("express");
const prisma = require("../lib/prisma");
const { noticesFor, guideFor, respond, isDay } = require("../lib/tenantNotices");
const { notifyLeaseTenants } = require("../lib/notifications");

function createTenantNoticesRoutes() {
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
    res.json({ notices, guide: notices.some((n) => !n.revokedAt) ? await guideFor(lease.id) : null });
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
    res.json(out);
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
    res.json({ notices: await noticesFor(lease.id) });
  });

  return router;
}

module.exports = createTenantNoticesRoutes;
