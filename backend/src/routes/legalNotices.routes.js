// Legal Tracker, phase 1 (lib/legalNotices.js; Taylor, 2026-12-17).
//   /api/leases/:leaseId/legal-notices   the New notice form: options, plan, create
//   /api/legal-notices/:id                one notice: edit until the first try, print, log tries, cancel, start over
//   /api/legal-issues                     the Legal page and each issue's page
const express = require("express");
const prisma = require("../lib/prisma");
const defaultR2 = require("../lib/r2");
const L = require("../lib/legalNotices");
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
    res.status(409).json({ error: lease.stage !== "SIGNED" ? "Eviction notices go with a signed lease." : "The court's eviction notices are built for Colorado so far." });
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
  const reply = async (res, id, status = 200) => {
    const n = await prisma.legalNotice.findUnique({ where: { id }, include: { issues: { include: { issue: true } }, attempts: { orderBy: { at: "asc" } }, lease: { include: L.LEASE_INCLUDE } } });
    res.status(status).json(L.noticeView(n));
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
    const key = `leases/${n.leaseId}/legal-notices/${n.id}.pdf`;
    await r2.putObject(key, pdf, "application/pdf");
    if (!n.printedAt) await prisma.legalNotice.update({ where: { id: n.id }, data: { printedAt: new Date() } });
    const f = L.FORMS[n.form];
    const name = `${f.number}, ${f.name}${n.servedOn ? ", as delivered" : ""}.pdf`;
    res.json({ downloadUrl: await r2.getDownloadUrl(key, name) });
  });

  router.post("/:id/attempts", async (req, res) => {
    const n = await load(req, res);
    if (!n) return;
    const out = await L.addAttempt(n, req.body);
    if (out.error) return res.status(out.status).json({ error: out.error });
    await reply(res, n.id, 201);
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

function createLegalIssuesRoutes() {
  const router = express.Router();

  async function load(req, res) {
    const issue = await prisma.legalIssue.findUnique({ where: { id: req.params.id }, include: L.ISSUE_INCLUDE });
    if (!issue || issue.userId !== req.currentUser.id || issue.lease.deleted) {
      res.status(404).json({ error: "Issue not found" });
      return null;
    }
    return issue;
  }

  // The Legal page: every issue, open first.
  router.get("/", async (req, res) => {
    const where = { userId: req.currentUser.id };
    if (req.query.propertyId) where.propertyId = String(req.query.propertyId);
    if (req.query.status === "OPEN" || req.query.status === "CLOSED") where.status = req.query.status;
    const issues = await L.listIssues(where, placeToday("CO"));
    issues.sort((a, b) => (a.status === b.status ? 0 : a.status === "OPEN" ? -1 : 1));
    res.json({ issues, closedHowLabels: L.CLOSED_HOW });
  });

  router.get("/:id", async (req, res) => {
    const issue = await load(req, res);
    if (!issue) return;
    res.json({ ...(await L.issueDetail(issue, todayFor(issue.lease))), closedHowLabels: L.CLOSED_HOW, outcomes: L.OUTCOMES, substantialKinds: Object.fromEntries(Object.entries(L.SUBSTANTIAL_KINDS).map(([k, v]) => [k, v.label])), signers: L.SIGNERS });
  });

  // Tenant paid, fixed it, moved out, or dropped: closes this issue only.
  router.post("/:id/close", async (req, res) => {
    const issue = await load(req, res);
    if (!issue) return;
    const out = await L.closeIssue(issue, req.body);
    if (out.error) return res.status(out.status).json({ error: out.error });
    const fresh = await prisma.legalIssue.findUnique({ where: { id: issue.id }, include: L.ISSUE_INCLUDE });
    res.json(await L.issueDetail(fresh, todayFor(fresh.lease)));
  });

  return router;
}

module.exports = { createLeaseLegalNoticesRoutes, createLegalNoticesRoutes, createLegalIssuesRoutes };
