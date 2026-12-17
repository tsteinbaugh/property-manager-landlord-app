// Needs attention, the landlord's side (docs/notifications.md; part 1 built
// 2026-12-11). The same banner as the tenant's (one name and structure on both
// sides, Taylor 2026-12-11):
//   To do: everything waiting on the landlord, worked out from the records each
//     time, so an item stays until it's handled and leaves by itself once it is.
//   New: news that needs nothing (notifications.newsFor), shown once.
// Scope: the Dashboard gets everything; a property, lease or tenant page what's about it.
const prisma = require("./prisma");
const { responseView, filledByOf } = require("./inspectionResponses");
const { newsFor } = require("./notifications");

const name = (t) => [t?.firstName, t?.lastName].filter(Boolean).join(" ") || "A tenant";
const REQUEST_WHAT = {
  NAME: "a name change",
  BIRTH_DATE: "a birth date change",
  OCCUPANT_ADD: "an occupant added",
  OCCUPANT_REMOVE: "an occupant removed",
  PET_ADD: "a pet added",
  PET_REMOVE: "a pet removed",
  PAPER_COPY: "a paper copy",
  RENT_REMINDERS_STOP: "rent reminders to stop",
};
const INSPECTION_WHAT = { MOVE_IN: "move-in inspection", MOVE_OUT: "move-out inspection", TENANT_FORM: "move-in inspection form" };
const INSPECTION_ANCHOR = { MOVE_IN: "inspection-move-in", MOVE_OUT: "inspection-move-out", TENANT_FORM: "inspection-tenant-form" };

// { propertyId } | { leaseId } | { tenantId } | {} (everything).
const ymdWords = (d) => new Date(`${new Date(d).toISOString().slice(0, 10)}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

async function landlordTodo(userId, scope = {}) {
  const leaseWhere = { userId, deleted: false };
  if (scope.propertyId) leaseWhere.propertyId = scope.propertyId;
  if (scope.leaseId) leaseWhere.id = scope.leaseId;
  if (scope.tenantId) leaseWhere.leaseTenants = { some: { tenantId: scope.tenantId } };
  const tenantWhere = { userId, deleted: false };
  if (scope.propertyId) tenantWhere.propertyId = scope.propertyId;
  if (scope.tenantId) tenantWhere.id = scope.tenantId;
  // A lease page doesn't list the household's own requests: those are on each tenant's page.
  const tenantScoped = !scope.leaseId;

  const [notices, questions, changes, prospects, repairs, inspections] = await Promise.all([
    prisma.tenantNotice.findMany({ where: { lease: leaseWhere, response: null, revokedAt: null }, orderBy: { createdAt: "asc" } }),
    prisma.chargeQuestion.findMany({ where: { lease: leaseWhere, answeredAt: null }, orderBy: { askedAt: "asc" } }),
    tenantScoped ? prisma.portalChange.findMany({ where: { status: "PENDING", tenant: tenantWhere }, include: { tenant: true }, orderBy: { createdAt: "asc" } }) : [],
    tenantScoped ? prisma.tenant.findMany({ where: { ...tenantWhere, fromPortal: true, applicationStatus: "PENDING" }, orderBy: { createdAt: "asc" } }) : [],
    // Repairs are about the home, not a lease: listed on the Dashboard, the property and the tenant who sent it.
    scope.leaseId
      ? []
      : prisma.maintenanceRequest.findMany({
          where: { userId, deleted: false, status: "OPEN", portalAccessId: { not: null }, ...(scope.propertyId ? { propertyId: scope.propertyId } : {}), ...(scope.tenantId ? { tenantId: scope.tenantId } : {}) },
          orderBy: { reportedDate: "asc" },
        }),
    prisma.inspection.findMany({
      where: { lease: leaseWhere, frozenAt: null, givenForReviewOn: { not: null } },
      include: { items: true, reviews: true, lease: { include: { property: { select: { state: true } } } } },
    }),
  ]);
  const tenantIds = [...new Set([...notices.map((n) => n.tenantId), ...questions.map((q) => q.tenantId)])];
  const people = new Map((await prisma.tenant.findMany({ where: { id: { in: tenantIds } } })).map((t) => [t.id, t]));

  const out = [];
  for (const n of notices) {
    out.push({ key: `notice:${n.id}`, kind: "NOTICE", leaseId: n.leaseId, at: n.createdAt, text: `${name(people.get(n.tenantId))} gave notice to move out: answer it.`, link: `/leases/${n.leaseId}#tenant-notices` });
  }
  for (const q of questions) {
    out.push({ key: `question:${q.id}`, kind: "QUESTION", leaseId: q.leaseId, at: q.askedAt, text: `${name(people.get(q.tenantId))} asked about ${q.label}: answer it.`, link: `/leases/${q.leaseId}#charge-questions` });
  }
  for (const c of changes) {
    if (c.kind === "RECEIPT") {
      out.push({ key: `change:${c.id}`, kind: "REQUEST", tenantId: c.tenantId, at: c.createdAt, text: `${name(c.tenant)} asked for a receipt for the ${c.changes.what}.${c.changes.byLaw ? " The law here requires one when the tenant asks." : ""}`, link: require("./receiptRequests").receiptLink(c.changes, c.tenant.propertyId) });
      continue;
    }
    out.push({ key: `change:${c.id}`, kind: "REQUEST", tenantId: c.tenantId, at: c.createdAt, text: `${name(c.tenant)} asked for ${REQUEST_WHAT[c.kind] || "a change"}: approve or decline it.`, link: `/tenants/${c.tenantId}#tenant-portal` });
  }
  for (const t of prospects) {
    out.push({ key: `prospect:${t.id}`, kind: "PROSPECT", tenantId: t.id, at: t.createdAt, text: `${name(t)} connected through the portal link: approve or reject them.`, link: `/tenants/${t.id}` });
  }
  for (const r of repairs) {
    const urgent = r.urgency === "EMERGENCY" ? "Emergency repair request" : "Repair request";
    out.push({ key: `repair:${r.id}`, kind: "REPAIR", at: r.reportedDate, urgent: r.urgency === "EMERGENCY", text: `${urgent} from the tenant: ${r.title}.`, link: `/maintenance?propertyId=${r.propertyId}` });
  }
  for (const i of inspections) {
    const view = responseView(i, i.lease, i.lease.property?.state);
    const landlordsTurn = (view.phase === "response" && view.responder === "LANDLORD") || (view.phase === "reply" && filledByOf(i) === "LANDLORD");
    if (!landlordsTurn) continue;
    const what = INSPECTION_WHAT[i.kind] || "inspection";
    const text = view.phase === "response" ? `The tenant returned the ${what}: review it.` : `The tenant answered the ${what}: reply to what they added or disputed.`;
    out.push({ key: `inspection:${i.id}:${view.phase}`, kind: "INSPECTION", leaseId: i.leaseId, at: i.responseSubmittedAt || i.givenForReviewOn, text, link: `/leases/${i.leaseId}#${INSPECTION_ANCHOR[i.kind] || "inspections"}` });
  }
  // Visits (part 5): a tenant asked to reschedule, declined or (Oregon) refused, until answered.
  const visitAsks = await prisma.visitResponse.findMany({
    where: { kind: { in: ["RESCHEDULE", "REFUSE", "DECLINE"] }, answeredAt: null, visit: { status: "SCHEDULED", lease: leaseWhere } },
    include: { visit: true, tenant: true },
    orderBy: { at: "asc" },
  });
  const asked = { RESCHEDULE: "asked to reschedule", REFUSE: "refused", DECLINE: "declined" };
  for (const r of visitAsks) {
    if (scope.tenantId && r.tenantId !== scope.tenantId) continue;
    out.push({ key: `visit-answer:${r.id}`, kind: "VISIT", leaseId: r.visit.leaseId, at: r.at, text: `${name(r.tenant)} ${asked[r.kind]} the visit on ${ymdWords(r.visit.date)}: move it or mark it answered.`, link: `/leases/${r.visit.leaseId}#visits` });
  }
  // Reminders (part 3): lease ends, rent overdue, deposit statements and the rest.
  const { reminderTodo } = require("./reminders");
  out.push(...(await reminderTodo(userId, scope)));
  // Emergencies first, then oldest first: what has waited longest.
  out.sort((a, b) => Number(Boolean(b.urgent)) - Number(Boolean(a.urgent)) || new Date(a.at) - new Date(b.at));
  return out;
}

async function landlordNeedsAttention(userId, scope = {}) {
  const [todo, news] = await Promise.all([landlordTodo(userId, scope), newsFor(userId, scope)]);
  return { todo, news };
}

module.exports = { landlordTodo, landlordNeedsAttention, REQUEST_WHAT, INSPECTION_WHAT };
