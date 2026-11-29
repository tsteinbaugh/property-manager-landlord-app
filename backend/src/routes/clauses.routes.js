const express = require("express");
const prisma = require("../lib/prisma");
const { pickFields } = require("../lib/pickFields");
const { isValidGroup } = require("../lib/clauseGroups");
const { TEMPLATE_BY_ID } = require("../lib/leaseStage");
const { useVersionOnDrafts, useProvidedOnDrafts } = require("../lib/yourVersions");

const REQUIRED_FIELDS = ["title", "bodyText", "group"];

const ASSIGNABLE_FIELDS = ["title", "bodyText", "group", "states", "isDefault"];

function pickAssignableFields(body) {
  return pickFields(body, ASSIGNABLE_FIELDS);
}

function validateClauseBody(body) {
  const missing = REQUIRED_FIELDS.filter((field) => !body[field]);
  if (missing.length > 0) {
    return `Missing required field(s): ${missing.join(", ")}`;
  }
  if (!isValidGroup(body.group)) {
    return `Invalid group: ${body.group}`;
  }
  return null;
}

const router = express.Router();

router.post("/", async (req, res) => {
  const validationError = validateClauseBody(req.body);
  if (validationError) {
    return res.status(400).json({ error: validationError });
  }

  // "Copy to customize": your version of a provided clause, one per clause.
  const replacesTemplateId = req.body.replacesTemplateId || null;
  if (replacesTemplateId) {
    if (!TEMPLATE_BY_ID.has(replacesTemplateId)) return res.status(400).json({ error: `Template ${replacesTemplateId} not found` });
    const existing = await prisma.clause.findFirst({ where: { userId: req.currentUser.id, replacesTemplateId } });
    if (existing) return res.status(409).json({ error: "You already have your own version of this clause.", clauseId: existing.id });
  }

  const clause = await prisma.clause.create({
    data: {
      userId: req.currentUser.id,
      ...pickAssignableFields(req.body),
      ...(replacesTemplateId ? { replacesTemplateId, inUse: true, isDefault: false } : {}),
    },
  });
  // Your draft leases switch to it (Taylor, 2026-11-29: your own edits reach drafts).
  if (replacesTemplateId) await useVersionOnDrafts(clause);

  res.status(201).json(clause);
});

router.get("/", async (req, res) => {
  const clauses = await prisma.clause.findMany({
    where: { userId: req.currentUser.id },
    orderBy: { createdAt: "asc" },
  });

  res.json(clauses);
});

router.get("/:id", async (req, res) => {
  const clause = await prisma.clause.findUnique({
    where: { id: req.params.id },
  });

  if (!clause || clause.userId !== req.currentUser.id) {
    return res.status(404).json({ error: "Clause not found" });
  }

  res.json(clause);
});

router.put("/:id", async (req, res) => {
  const existing = await prisma.clause.findUnique({
    where: { id: req.params.id },
  });
  if (!existing || existing.userId !== req.currentUser.id) {
    return res.status(404).json({ error: "Clause not found" });
  }
  if (req.body.group !== undefined && !isValidGroup(req.body.group)) {
    return res.status(400).json({ error: `Invalid group: ${req.body.group}` });
  }

  // Your version: "Go back to the provided version" (inUse false) keeps it;
  // "Use my version" turns it back on. Draft leases follow either way.
  const inUseChange = existing.replacesTemplateId && typeof req.body.inUse === "boolean" && req.body.inUse !== existing.inUse;
  if (inUseChange && !req.body.inUse) await useProvidedOnDrafts(existing);

  const clause = await prisma.clause.update({
    where: { id: req.params.id },
    data: { ...pickAssignableFields(req.body), ...(inUseChange ? { inUse: req.body.inUse } : {}), ...(existing.replacesTemplateId ? { isDefault: false } : {}) },
  });
  if (inUseChange && req.body.inUse) await useVersionOnDrafts(clause);

  // Draft leases follow the landlord's own edit (Taylor, 2026-11-29: no review
  // needed, they made it), except a copy already changed on that lease.
  // Leases out for signing or signed keep what they were locked with.
  await prisma.leaseClause.updateMany({
    where: { sourceClauseId: clause.id, title: existing.title, bodyText: existing.bodyText, lease: { stage: "DRAFT" } },
    data: { title: clause.title, bodyText: clause.bodyText, group: clause.group },
  });

  res.json(clause);
});

router.delete("/:id", async (req, res) => {
  const existing = await prisma.clause.findUnique({
    where: { id: req.params.id },
  });
  if (!existing || existing.userId !== req.currentUser.id) {
    return res.status(404).json({ error: "Clause not found" });
  }

  // Deleting your version in use puts the provided clause back on your drafts.
  if (existing.replacesTemplateId && existing.inUse) await useProvidedOnDrafts(existing);
  await prisma.clause.delete({ where: { id: req.params.id } });

  res.status(204).send();
});

module.exports = router;
