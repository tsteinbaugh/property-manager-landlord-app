// Legal Tracker, phase 1 (lib/legalNotices.js; Taylor, 2026-12-17).
//   /api/leases/:leaseId/legal-notices   the New notice form: options, plan, create
//   /api/legal-notices/:id                one notice: edit until delivered, print, log attempts, cancel, start over
//   /api/legal-issues                     the Legal page and each issue's page, and its proof (phase 2)
const crypto = require("crypto");
const { sendEmail } = require("../lib/mailer");
const { STATE_NAMES } = require("../lib/clauseVariables");
const express = require("express");
const prisma = require("../lib/prisma");
const defaultR2 = require("../lib/r2");
const L = require("../lib/legalNotices");
const P = require("../lib/legalProof");
const M = require("../lib/mediation");
const F = require("../lib/legalFiling");
const { placeToday } = require("../lib/visits");

const todayFor = (lease) => placeToday(lease?.property?.state);

function createLeaseLegalNoticesRoutes() {
  const router = express.Router({ mergeParams: true });

  async function loadLease(req, res) {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.leaseId }, include: L.LEASE_INCLUDE });
    if (!lease || lease.userId !== req.currentUser.id || lease.deleted) {
      res.status(404).json({ error: "Lease not found" });
      return null;
    }
    return lease;
  }
  const offered = (lease, res) => {
    if (L.offeredFor(lease)) return true;
    res.status(409).json({ error: lease.stage !== "SIGNED" ? "A lease violation notice goes with a signed lease." : "Lease violation notices are built for Colorado so far." });
    return false;
  };

  // The New notice form's options, and this lease's notices and issues.
  router.get("/", async (req, res) => {
    const lease = await loadLease(req, res);
    if (!lease) return;
    const today = todayFor(lease);
    if (!L.offeredFor(lease)) return res.json({ offered: false, issues: await L.listIssues({ leaseId: lease.id }, today) });
    res.json({ ...(await L.options(lease, today)), issues: await L.listIssues({ leaseId: lease.id }, today) });
  });

  // What the answers would make: the notices, their dates and what to know.
  router.post("/plan", async (req, res) => {
    const lease = await loadLease(req, res);
    if (!lease || !offered(lease, res)) return;
    const p = await L.plan(lease, req.body, todayFor(lease));
    if (p.error) return res.status(400).json({ error: p.error });
    res.json(p);
  });

  router.post("/", async (req, res) => {
    const lease = await loadLease(req, res);
    if (!lease || !offered(lease, res)) return;
    const out = await L.createNotices(lease, req.body, todayFor(lease));
    if (out.error) return res.status(out.status).json({ error: out.error });
    const notices = await prisma.legalNotice.findMany({ where: { id: { in: out.noticeIds } }, include: { issues: { include: { issue: true } }, attempts: true, lease: { include: L.LEASE_INCLUDE } } });
    // In the order they were made: a Notice to Terminate first, its backup after.
    notices.sort((a, b) => out.noticeIds.indexOf(a.id) - out.noticeIds.indexOf(b.id));
    res.status(201).json({ notices: notices.map(L.noticeView) });
  });

  return router;
}

function createLegalNoticesRoutes({ r2 = defaultR2 } = {}) {
  const router = express.Router();

  async function load(req, res) {
    const n = await L.loadNotice(req.params.id, req.currentUser.id);
    if (!n) res.status(404).json({ error: "Notice not found" });
    return n;
  }
  const reply = async (res, id, status = 200, extra = {}) => {
    const n = await prisma.legalNotice.findUnique({ where: { id }, include: { issues: { include: { issue: true } }, attempts: { orderBy: { at: "asc" } }, lease: { include: L.LEASE_INCLUDE } } });
    res.status(status).json({ ...L.noticeView(n), ...extra });
  };

  router.get("/:id", async (req, res) => {
    const n = await load(req, res);
    if (n) res.json(L.noticeView(n));
  });

  router.patch("/:id", async (req, res) => {
    const n = await load(req, res);
    if (!n) return;
    const out = await L.updateNotice(n, req.body, todayFor(n.lease));
    if (out.error) return res.status(out.status).json({ error: out.error });
    await reply(res, n.id);
  });

  // The court's form filled in. Printing doesn't fix it; the first try does.
  // Once delivered, it prints with the service section filled in, for the court file.
  router.post("/:id/print", async (req, res) => {
    const n = await load(req, res);
    if (!n) return;
    const pdf = await L.fillForm(n);
    const key = `leases/${n.leaseId}/legal-notices/${n.id}${n.servedOn ? "-as-delivered" : ""}.pdf`; // a separate file once delivered, so the earlier copy is never shown by mistake
    await r2.putObject(key, pdf, "application/pdf");
    // Which delivery day this copy's move-out date was counted for.
    await prisma.legalNotice.update({ where: { id: n.id }, data: { printedAt: n.printedAt || new Date(), ...(n.servedOn ? {} : { answers: { ...(n.answers || {}), printedFor: L.ymd(n.plannedOn) } }) } });
    const f = L.FORMS[n.form];
    const name = `${f.number}, ${f.name}${n.servedOn ? ", as delivered" : ""}.pdf`;
    res.json({ downloadUrl: await r2.getDownloadUrl(key, name) });
  });

  router.post("/:id/attempts", async (req, res) => {
    const n = await load(req, res);
    if (!n) return;
    const out = await L.addAttempt(n, req.body);
    if (out.error) return res.status(out.status).json({ error: out.error });
    await reply(res, n.id, 201, { attemptId: out.attemptId });
  });

  // A photo for an attempt: an upload URL, then the key once uploaded.
  router.post("/:id/attempts/:attemptId/photos/upload-url", async (req, res) => {
    const n = await load(req, res);
    if (!n) return;
    const { fileName, contentType } = req.body || {};
    if (!fileName || !L.PHOTO_TYPES.includes(contentType)) return res.status(400).json({ error: `Give fileName and a contentType of: ${L.PHOTO_TYPES.join(", ")}` });
    if (!n.attempts.some((a) => a.id === req.params.attemptId)) return res.status(404).json({ error: "Attempt not found" });
    const key = `${L.photoPrefix(n, req.params.attemptId)}${crypto.randomUUID()}-${String(fileName).replace(/[^A-Za-z0-9._-]+/g, "_").slice(0, 100)}`;
    res.json({ uploadUrl: await r2.getUploadUrl(key, contentType), key });
  });
  router.post("/:id/attempts/:attemptId/photos", async (req, res) => {
    const n = await load(req, res);
    if (!n) return;
    const out = await L.addPhoto(n, req.params.attemptId, req.body?.key);
    if (out.error) return res.status(out.status).json({ error: out.error });
    await reply(res, n.id, 201);
  });
  router.get("/:id/attempts/:attemptId/photos", async (req, res) => {
    const n = await load(req, res);
    if (!n) return;
    const a = n.attempts.find((x) => x.id === req.params.attemptId);
    if (!a) return res.status(404).json({ error: "Attempt not found" });
    res.json(await Promise.all((a.photoKeys || []).map(async (key, i) => ({ key, url: await r2.getDownloadUrl(key, `Attempt photo ${i + 1}${key.slice(key.lastIndexOf("."))}`) }))));
  });

  // E-mail a copy to the tenants and put it in their portal, once delivered.
  router.post("/:id/send-copy", async (req, res) => {
    const n = await load(req, res);
    if (!n) return;
    const out = await L.sendCopy(n, { userId: req.currentUser.id, r2, sendEmail });
    if (out.error) return res.status(out.status).json({ error: out.error });
    await reply(res, n.id, 201, { sent: out });
  });

  router.post("/:id/cancel", async (req, res) => {
    const n = await load(req, res);
    if (!n) return;
    const out = await L.cancelNotice(n);
    if (out.error) return res.status(out.status).json({ error: out.error });
    await reply(res, n.id);
  });

  // A new notice for the same issues, with a later delivery day.
  router.post("/:id/redo", async (req, res) => {
    const n = await load(req, res);
    if (!n) return;
    const out = await L.redoNotice(n, req.body);
    if (out.error) return res.status(out.status).json({ error: out.error });
    await reply(res, out.noticeId, 201);
  });

  return router;
}

function createLegalIssuesRoutes({ r2 = defaultR2 } = {}) {
  const router = express.Router();

  async function load(req, res) {
    const issue = await prisma.legalIssue.findUnique({ where: { id: req.params.id }, include: L.ISSUE_INCLUDE });
    if (!issue || issue.userId !== req.currentUser.id || issue.lease.deleted) {
      res.status(404).json({ error: "Issue not found" });
      return null;
    }
    return issue;
  }

  // The Legal page's New notice: every active or month-to-month lease, the
  // ones a notice can be given on (signed, in a place with the court's forms)
  // first, the rest with why not.
  router.get("/leases", async (req, res) => {
    const leases = await prisma.lease.findMany({ where: { userId: req.currentUser.id, deleted: false, status: { in: ["ACTIVE", "MONTH_TO_MONTH"] } }, include: L.LEASE_INCLUDE, orderBy: { startDate: "desc" } });
    const whyNot = (l) => (l.property.archived ? "the property is archived" : l.property.state !== "CO" ? `not built for ${STATE_NAMES[l.property.state] || l.property.state} yet` : l.stage !== "SIGNED" ? "not signed yet" : null);
    const rows = leases.map((l) => ({
      id: l.id,
      propertyId: l.propertyId,
      property: [l.property.name, [l.property.address1, l.property.address2].filter(Boolean).join(", ") + `, ${l.property.city}`].filter(Boolean).join(": "),
      tenants: L.tenantNames(l),
      startDate: L.ymd(l.startDate),
      endDate: l.endDate ? L.ymd(l.endDate) : null,
      status: l.status,
      whyNot: whyNot(l),
    }));
    res.json([...rows.filter((r) => !r.whyNot), ...rows.filter((r) => r.whyNot)]);
  });

  // The Legal page: every issue, open first.
  router.get("/", async (req, res) => {
    const where = { userId: req.currentUser.id };
    if (req.query.propertyId) where.propertyId = String(req.query.propertyId);
    if (req.query.status === "OPEN" || req.query.status === "CLOSED") where.status = req.query.status;
    const issues = await L.listIssues(where, placeToday("CO"));
    issues.sort((a, b) => (a.status === b.status ? 0 : a.status === "OPEN" ? -1 : 1));
    res.json({ issues, closedHowLabels: L.CLOSED_HOW });
  });

  const detail = async (issue) => {
    const d = await L.issueDetail(issue, todayFor(issue.lease));
    const filing = await F.filingFor(issue);
    const full = filing && (await F.loadFiling(filing.id, issue.userId));
    return { ...d, proof: await P.proofView(issue, d.notices), mediation: await M.mediationView(issue, todayFor(issue.lease)), filing: full ? await F.filingView(full, todayFor(issue.lease)) : null };
  };

  router.get("/:id", async (req, res) => {
    const issue = await load(req, res);
    if (!issue) return;
    res.json({ ...(await detail(issue)), closedHowLabels: L.CLOSED_HOW, outcomes: L.OUTCOMES, substantialKinds: Object.fromEntries(Object.entries(L.SUBSTANTIAL_KINDS).map(([k, v]) => [k, v.label])), signers: L.SIGNERS });
  });

  // Tenant paid, fixed it, moved out, or dropped: closes this issue only.
  router.post("/:id/close", async (req, res) => {
    const issue = await load(req, res);
    if (!issue) return;
    const out = await L.closeIssue(issue, req.body);
    if (out.error) return res.status(out.status).json({ error: out.error });
    const fresh = await prisma.legalIssue.findUnique({ where: { id: issue.id }, include: L.ISSUE_INCLUDE });
    res.json(await detail(fresh));
  });

  // Filing (phase 2, part 3, lib/legalFiling.js): start one from this issue.
  router.post("/:id/filing", async (req, res) => {
    const issue = await load(req, res);
    if (!issue) return;
    const out = await F.startFiling(issue, req.currentUser.id);
    if (out.error) return res.status(out.status).json({ error: out.error });
    const f = await F.loadFiling(out.filingId, req.currentUser.id);
    res.status(201).json(await F.filingView(f, todayFor(f.lease)));
  });

  // Mediation (phase 2, lib/mediation.js): ask the tenants, record paper answers and the mediation.
  const mediationReply = async (res, issue, status = 200) => {
    const fresh = await prisma.legalIssue.findUnique({ where: { id: issue.id }, include: L.ISSUE_INCLUDE });
    res.status(status).json(await M.mediationView(fresh, todayFor(fresh.lease)));
  };
  router.post("/:id/benefits-question", async (req, res) => {
    const issue = await load(req, res);
    if (!issue) return;
    const out = await M.askTenants(issue, { userId: req.currentUser.id, today: todayFor(issue.lease), r2, sendEmail });
    if (out.error) return res.status(out.status).json({ error: out.error });
    await mediationReply(res, issue, 201);
  });
  router.post("/:id/benefits-question/answers", async (req, res) => {
    const issue = await load(req, res);
    if (!issue) return;
    const out = await M.landlordAnswer(issue, req.body);
    if (out.error) return res.status(out.status).json({ error: out.error });
    await mediationReply(res, issue);
  });
  router.patch("/:id/benefits-question/mediation", async (req, res) => {
    const issue = await load(req, res);
    if (!issue) return;
    const out = await M.updateMediation(issue, req.body);
    if (out.error) return res.status(out.status).json({ error: out.error });
    await mediationReply(res, issue);
  });

  // Proof (phase 2): add, edit, remove; files by upload URL, then the key.
  const proofReply = async (res, issue, status = 200, extra = {}) => {
    const d = await L.issueDetail(issue, todayFor(issue.lease));
    res.status(status).json({ ...(await P.proofView(issue, d.notices)), ...extra });
  };
  router.post("/:id/proof", async (req, res) => {
    const issue = await load(req, res);
    if (!issue) return;
    const out = await P.addProof(issue, req.body);
    if (out.error) return res.status(out.status).json({ error: out.error });
    await proofReply(res, issue, 201, { proofId: out.proofId });
  });
  router.patch("/:id/proof/:proofId", async (req, res) => {
    const issue = await load(req, res);
    if (!issue) return;
    const out = await P.updateProof(issue, req.params.proofId, req.body);
    if (out.error) return res.status(out.status).json({ error: out.error });
    await proofReply(res, issue);
  });
  router.delete("/:id/proof/:proofId", async (req, res) => {
    const issue = await load(req, res);
    if (!issue) return;
    const out = await P.removeProof(issue, req.params.proofId);
    if (out.error) return res.status(out.status).json({ error: out.error });
    await proofReply(res, issue);
  });
  router.post("/:id/proof/:proofId/files/upload-url", async (req, res) => {
    const issue = await load(req, res);
    if (!issue) return;
    const { fileName, contentType } = req.body || {};
    if (!fileName || !P.FILE_TYPE_RE.test(contentType || "")) return res.status(400).json({ error: "Give fileName and the file's type: a photo, video, audio, PDF, text or saved e-mail." });
    const p = await P.loadProof(issue, req.params.proofId);
    if (!p) return res.status(404).json({ error: "Proof not found" });
    const key = `${P.filePrefix(issue, p.id)}${crypto.randomUUID()}-${String(fileName).replace(/[^A-Za-z0-9._-]+/g, "_").slice(0, 100)}`;
    res.json({ uploadUrl: await r2.getUploadUrl(key, contentType), key });
  });
  router.post("/:id/proof/:proofId/files", async (req, res) => {
    const issue = await load(req, res);
    if (!issue) return;
    const out = await P.addFile(issue, req.params.proofId, req.body);
    if (out.error) return res.status(out.status).json({ error: out.error });
    await proofReply(res, issue, 201);
  });
  router.post("/:id/proof/:proofId/files/remove", async (req, res) => {
    const issue = await load(req, res);
    if (!issue) return;
    const out = await P.removeFile(issue, req.params.proofId, req.body?.key);
    if (out.error) return res.status(out.status).json({ error: out.error });
    await proofReply(res, issue);
  });
  // A short-lived link to open one file (videos play for minutes).
  router.post("/:id/proof/:proofId/files/url", async (req, res) => {
    const issue = await load(req, res);
    if (!issue) return;
    const p = await P.loadProof(issue, req.params.proofId);
    const f = p && (p.files || []).find((x) => x.key === req.body?.key);
    if (!f) return res.status(404).json({ error: "File not found" });
    res.json({ url: await r2.getDownloadUrl(f.key, f.name, /^(video|audio)\//.test(f.contentType) ? 3 * 60 * 60 : undefined) });
  });

  return router;
}

// One filing (phase 2, part 3): its answers, its papers, cancel before filing.
function createLegalFilingsRoutes({ r2 = defaultR2 } = {}) {
  const router = express.Router();
  async function load(req, res) {
    const f = await F.loadFiling(req.params.id, req.currentUser.id);
    if (!f) res.status(404).json({ error: "Filing not found" });
    return f;
  }
  const view = async (id, userId) => {
    const f = await F.loadFiling(id, userId);
    return F.filingView(f, todayFor(f.lease));
  };

  router.get("/:id", async (req, res) => {
    const f = await load(req, res);
    if (f) res.json(await F.filingView(f, todayFor(f.lease)));
  });
  router.patch("/:id", async (req, res) => {
    const f = await load(req, res);
    if (!f) return;
    const out = await F.saveAnswers(f, req.body);
    if (out.error) return res.status(out.status).json({ error: out.error });
    res.json(await view(f.id, req.currentUser.id));
  });
  router.post("/:id/cancel", async (req, res) => {
    const f = await load(req, res);
    if (!f) return;
    const out = await F.cancelFiling(f);
    if (out.error) return res.status(out.status).json({ error: out.error });
    res.json({ cancelled: true });
  });
  // One paper, filled in: complaint, summons, attachment-1..3, affidavit:<person id>.
  router.post("/:id/print", async (req, res) => {
    const f = await load(req, res);
    if (!f) return;
    const v = await F.filingView(f, todayFor(f.lease));
    const doc = String(req.body?.doc || "");
    let pdf = null;
    let name = null;
    if (doc === "complaint") (pdf = await F.complaintPdf(f, v)), (name = "Eviction Complaint (JDF 101).pdf");
    else if (doc === "summons") (pdf = await F.summonsPdf(f, v)), (name = "Eviction Summons (JDF 102).pdf");
    else if (doc.startsWith("affidavit:")) {
      const person = v.people.find((x) => x.id === doc.slice(10));
      pdf = await F.affidavitPdf(f, v, doc.slice(10));
      name = `Affidavit of Service (JDF 98), ${person?.name || "defendant"}.pdf`;
    } else if (/^attachment-[123]$/.test(doc)) {
      const out = await F.attachmentPdf(f, v, Number(doc.slice(-1)), r2);
      if (out.error) return res.status(out.status).json({ error: out.error });
      pdf = out.pdf;
      name = `Attachment ${doc.slice(-1)}.pdf`;
    }
    if (!pdf) return res.status(400).json({ error: "Pick one of the filing's papers." });
    const key = `leases/${f.leaseId}/legal-filings/${f.id}/${doc.replace(/[^a-z0-9-]+/gi, "-")}.pdf`;
    await r2.putObject(key, pdf, "application/pdf");
    res.json({ downloadUrl: await r2.getDownloadUrl(key, name.replace(/[^A-Za-z0-9 ().,-]/g, "")) });
  });
  return router;
}

module.exports = { createLeaseLegalNoticesRoutes, createLegalNoticesRoutes, createLegalIssuesRoutes, createLegalFilingsRoutes };
