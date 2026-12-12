// Formal notices by e-mail on a lease (Taylor, 2026-12-11; lib/emailNotices.js).
// Mounted at /api/leases/:leaseId/email-notices. The lease page's "Where
// notices go" card reads each tenant's status here; where the law needs the
// tenant's own consent, the landlord records a tenant's signed paper answer
// (the tenant answers in the portal otherwise). Every answer is kept.
const express = require("express");
const crypto = require("crypto");
const prisma = require("../lib/prisma");
const defaultR2 = require("../lib/r2");
const { emailNoticeStatus, emailNoticeSetup } = require("../lib/emailNotices");

const FILE_TYPES = ["application/pdf", "image/jpeg", "image/png"];
const sanitizeFileName = (name) => String(name).replace(/[^A-Za-z0-9._-]+/g, "_").slice(0, 120);

const include = {
  property: true,
  leaseTenants: { include: { tenant: true } },
  leaseClauses: { select: { sourceTemplateId: true, standsInFor: true } },
  addenda: { select: { id: true, kind: true, stage: true, signedAt: true } },
  emailNoticeAnswers: { orderBy: { at: "asc" } },
};

function createEmailNoticesRoutes({ r2 = defaultR2 } = {}) {
  const router = express.Router({ mergeParams: true });

  async function loadLease(req, res) {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.leaseId }, include });
    if (!lease || lease.userId !== req.currentUser.id || lease.deleted) {
      res.status(404).json({ error: "Lease not found" });
      return null;
    }
    return lease;
  }

  router.get("/", async (req, res) => {
    const lease = await loadLease(req, res);
    if (!lease) return;
    res.json(emailNoticeStatus(lease));
  });

  // Where to upload the tenant's signed paper answer.
  router.post("/paper/upload-url", async (req, res) => {
    const lease = await loadLease(req, res);
    if (!lease) return;
    const { fileName, contentType } = req.body || {};
    if (!fileName || !FILE_TYPES.includes(contentType)) return res.status(400).json({ error: "Upload a PDF, JPEG or PNG." });
    const key = `leases/${lease.id}/email-notice-answers/${crypto.randomUUID()}-${sanitizeFileName(fileName)}`;
    res.json({ uploadUrl: await r2.getUploadUrl(key, contentType), key });
  });

  // The landlord records a tenant's answer on paper: { tenantId, agreed, documentKey?, documentFileName? }.
  // Only where the law needs the tenant's own answer, or lets the tenant ask for paper.
  router.post("/answers", async (req, res) => {
    const lease = await loadLease(req, res);
    if (!lease) return;
    const setup = emailNoticeSetup(lease.property?.state);
    if (!setup || (!setup.tenantConsent && !setup.paperOnRequest)) return res.status(400).json({ error: "Here the lease itself is the agreement; there's no tenant answer to record." });
    const { tenantId, agreed, documentKey = null, documentFileName = null } = req.body || {};
    const lt = lease.leaseTenants.find((x) => x.tenantId === tenantId && x.role !== "GUARANTOR");
    if (!lt) return res.status(400).json({ error: "Pick a tenant on this lease." });
    if (typeof agreed !== "boolean") return res.status(400).json({ error: "agreed must be true or false" });
    if (documentKey && !String(documentKey).startsWith(`leases/${lease.id}/email-notice-answers/`)) return res.status(400).json({ error: "That file isn't this lease's." });
    if (agreed && setup.tenantConsent && !documentKey) return res.status(400).json({ error: "Attach the tenant's signed answer." });
    await prisma.emailNoticeAnswer.create({
      data: { leaseId: lease.id, tenantId, agreed, source: "PAPER", email: lt.tenant.email || null, documentKey, documentFileName: documentFileName ? sanitizeFileName(documentFileName) : null, confirmedAt: agreed ? new Date() : null, createdById: req.currentUser.id },
    });
    res.status(201).json(emailNoticeStatus(await prisma.lease.findUnique({ where: { id: lease.id }, include })));
  });

  router.get("/answers/:answerId/download-url", async (req, res) => {
    const lease = await loadLease(req, res);
    if (!lease) return;
    const a = lease.emailNoticeAnswers.find((x) => x.id === req.params.answerId);
    if (!a?.documentKey) return res.status(404).json({ error: "No file" });
    res.json({ downloadUrl: await r2.getDownloadUrl(a.documentKey, a.documentFileName || "Tenant answer on e-mail notices") });
  });

  return router;
}

module.exports = createEmailNoticesRoutes;
module.exports.include = include;
