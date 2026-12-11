// The tenants' questions about charges on a lease (tenant portal part 6,
// 2026-12-09; lib/chargeQuestions.js), mounted at
// /api/leases/:leaseId/charge-questions: listed, and answered by the landlord.
// An answer can be corrected; it changes nothing in the books.
const express = require("express");
const prisma = require("../lib/prisma");
const { questionsFor } = require("../lib/chargeQuestions");
const { notifyLeaseTenants } = require("../lib/notifications");

function createChargeQuestionsRoutes() {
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
    if (lease) res.json(await questionsFor(lease.id));
  });

  router.put("/:questionId/answer", async (req, res) => {
    const lease = await ownLease(req, res);
    if (!lease) return;
    const q = await prisma.chargeQuestion.findUnique({ where: { id: req.params.questionId } });
    if (!q || q.leaseId !== lease.id) return res.status(404).json({ error: "Question not found" });
    const answer = typeof req.body?.answer === "string" ? req.body.answer.trim().slice(0, 4000) : "";
    if (!answer) return res.status(400).json({ error: "Write your answer." });
    await prisma.chargeQuestion.update({ where: { id: q.id }, data: { answer, answeredAt: new Date() } });
    // The household sees every question, so each of them hears the first answer (2026-12-11).
    await notifyLeaseTenants(lease.id, { kind: "QUESTION_ANSWERED", title: `Your landlord answered the question about ${q.label}.`, dedupeKey: `question:${q.id}`, link: (a) => `/portal/rentals/${a.id}#rent` });
    res.json(await questionsFor(lease.id));
  });

  return router;
}

module.exports = createChargeQuestionsRoutes;
