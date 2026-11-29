// "Your version" of a provided clause (Taylor, 2026-11-24, built 2026-11-29).
//
// "Copy to customize" makes a personal Clause with `replacesTemplateId`. While
// it's in use it takes the provided clause's place: the builder offers it
// instead, "Add my default clauses" and the late fee clause attach it instead,
// and on a lease it counts for that clause's requirement checks and pick-one
// group (`LeaseClause.standsInFor`). Draft leases switch to it when it's made
// and back when the landlord goes back to the provided version; a lease out for
// signing or signed never changes.
const prisma = require("./prisma");
const { TEMPLATE_BY_ID } = require("./leaseStage");

// The provided clause a lease clause is, or stands in for.
const templateIdOf = (leaseClause) => leaseClause.sourceTemplateId ?? leaseClause.standsInFor ?? null;

// templateId → the landlord's version in use.
async function versionsInUse(userId) {
  const rows = await prisma.clause.findMany({ where: { userId, replacesTemplateId: { not: null }, inUse: true } });
  return new Map(rows.map((c) => [c.replacesTemplateId, c]));
}

// What a lease clause attached for `template` copies: the landlord's version
// in use, or the provided clause.
function snapshotFor(template, versions) {
  const mine = versions.get(template.id);
  if (mine) return { sourceClauseId: mine.id, standsInFor: template.id, title: mine.title, bodyText: mine.bodyText, group: mine.group };
  return { sourceTemplateId: template.id, title: template.title, bodyText: template.bodyText, group: template.group };
}

// Draft leases take the landlord's version in place of the provided clause.
function useVersionOnDrafts(clause) {
  return prisma.leaseClause.updateMany({
    where: { sourceTemplateId: clause.replacesTemplateId, lease: { userId: clause.userId, stage: "DRAFT" } },
    data: { sourceTemplateId: null, sourceClauseId: clause.id, standsInFor: clause.replacesTemplateId, title: clause.title, bodyText: clause.bodyText, group: clause.group },
  });
}

// Draft leases go back to the provided clause, except where the landlord
// changed their version on that lease (that stays theirs).
function useProvidedOnDrafts(clause) {
  const t = TEMPLATE_BY_ID.get(clause.replacesTemplateId);
  if (!t) return Promise.resolve({ count: 0 });
  return prisma.leaseClause.updateMany({
    where: { sourceClauseId: clause.id, title: clause.title, bodyText: clause.bodyText, lease: { userId: clause.userId, stage: "DRAFT" } },
    data: { sourceTemplateId: t.id, sourceClauseId: null, standsInFor: null, title: t.title, bodyText: t.bodyText, group: t.group },
  });
}

module.exports = { templateIdOf, versionsInUse, snapshotFor, useVersionOnDrafts, useProvidedOnDrafts };
