// Visits in the tenant portal (Notifications part 5, 2026-12-12; docs/notifications.md
// "Entry and visits"). The tenant sees the visits on their signed leases
// (upcoming ones, and the last 60 days' outcomes), and can: tick "I want to be
// home for this visit" (or untick it), ask to reschedule (with a note; never a
// refusal), answer a permission request (Agree or Decline), and, in Oregon only,
// refuse a particular entry (ORS 90.322: the tenant may refuse, not unreasonably).
// The landlord is told of each answer.

const prisma = require("./prisma");
const { PURPOSES, OUTCOMES, windowWords } = require("./visits");
const { notifyLandlordOfTenant } = require("./notifications");

const ymd = (d) => (d == null ? null : (d instanceof Date ? d.toISOString() : new Date(d).toISOString()).slice(0, 10));
const longDay = (day) => new Date(`${ymd(day)}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
const KINDS = ["WANT_HOME", "NO_WANT_HOME", "RESCHEDULE", "REFUSE", "AGREE", "DECLINE"];
const RECENT_DAYS = 60;

// Whether a tenant (by their latest choice) wants to be home.
const wantsHome = (responses, tenantId) => [...responses].reverse().find((r) => r.tenantId === tenantId && ["WANT_HOME", "NO_WANT_HOME"].includes(r.kind))?.kind === "WANT_HOME";
const myAnswer = (v, tenantId) => (v.permissionAskedAt ? [...v.responses].reverse().find((r) => r.tenantId === tenantId && ["AGREE", "DECLINE"].includes(r.kind) && r.at >= v.permissionAskedAt)?.kind || null : null);

function tenantVisitView(v, tenantId, state) {
  const open = v.responses.filter((r) => r.tenantId === tenantId && ["RESCHEDULE", "REFUSE"].includes(r.kind) && !r.answeredAt);
  const scheduled = v.status === "SCHEDULED" && !v.emergency;
  return {
    id: v.id,
    leaseId: v.leaseId,
    purposeLabel: v.emergency ? "an emergency" : PURPOSES[v.purpose],
    details: v.emergency ? v.emergencyWhat : v.details,
    date: ymd(v.date),
    when: `${longDay(v.date)}${v.startTime ? `, ${windowWords(v)}` : ""}`,
    who: v.emergency ? v.outcomeWho : v.who,
    emergency: v.emergency,
    tenantShouldBeHome: v.tenantShouldBeHome,
    homeReason: v.homeReason,
    status: v.status,
    outcomeLabel: v.status === "CANCELLED" ? "Cancelled" : OUTCOMES[v.status] || null,
    // What was done (never the landlord's notes on a refusal or a missed visit).
    outcomeNote: v.status === "DONE" ? v.outcomeNote : null,
    // When they went in and left (Taylor, 2026-12-12); who was there stays with the landlord.
    actualStart: ["DONE"].includes(v.status) ? v.actualStart : null,
    actualEnd: ["DONE"].includes(v.status) ? v.actualEnd : null,
    scheduled,
    permissionAsked: scheduled && Boolean(v.permissionAskedAt),
    myAnswer: myAnswer(v, tenantId),
    iWantHome: wantsHome(v.responses, tenantId),
    pending: open.map((r) => ({ kind: r.kind, note: r.note, at: r.at })),
    canRefuse: scheduled && state === "OR",
  };
}

// The visits for this tenant's signed leases.
async function visitsForTenant(tenantId, leaseIds, state, today = ymd(new Date())) {
  if (!leaseIds.length) return [];
  const since = new Date(new Date(`${today}T00:00:00Z`).getTime() - RECENT_DAYS * 86400000);
  const visits = await prisma.visit.findMany({ where: { leaseId: { in: leaseIds }, date: { gte: since } }, include: { responses: { orderBy: { at: "asc" } } }, orderBy: [{ date: "asc" }, { startTime: "asc" }] });
  return visits.filter((v) => v.status !== "CANCELLED" || ymd(v.date) >= today).map((v) => tenantVisitView(v, tenantId, state));
}

// To do: a permission request this tenant hasn't answered.
function visitTodo(views) {
  return views.filter((v) => v.permissionAsked && !v.myAnswer && v.date >= ymd(new Date())).map((v) => ({ key: `visit-permission:${v.id}`, kind: "VISIT", leaseId: v.leaseId, text: `Your landlord asks if a visit on ${v.when} works for you: answer under Visits.` }));
}

// A tenant's answer: { kind, note }.
async function respond(access, visitId, body = {}, leaseIds = []) {
  const kind = body.kind;
  if (!KINDS.includes(kind)) return { status: 400, error: `kind must be one of: ${KINDS.join(", ")}` };
  const v = await prisma.visit.findUnique({ where: { id: visitId }, include: { lease: { include: { property: true } } } });
  if (!v || !leaseIds.includes(v.leaseId)) return { status: 404, error: "Visit not found" };
  if (v.status !== "SCHEDULED" || v.emergency) return { status: 409, error: "This visit isn't scheduled anymore." };
  const note = typeof body.note === "string" && body.note.trim() ? body.note.trim().slice(0, 1000) : null;
  if (kind === "RESCHEDULE" && !note) return { status: 400, error: "Say what times would work better." };
  if (["AGREE", "DECLINE"].includes(kind) && !v.permissionAskedAt) return { status: 409, error: "Your landlord hasn't asked about this visit." };
  if (kind === "REFUSE" && v.lease.property.state !== "OR") return { status: 409, error: "Ask to reschedule instead." };
  await prisma.visitResponse.create({ data: { visitId: v.id, tenantId: access.tenantId, kind, note } });
  const when = `${longDay(v.date)}, ${windowWords(v)}`;
  const said = {
    WANT_HOME: `wants to be home for the visit on ${when}`,
    NO_WANT_HOME: `no longer needs to be home for the visit on ${when}`,
    RESCHEDULE: `asked to reschedule the visit on ${when}`,
    REFUSE: `refused the entry on ${when}`,
    AGREE: `agreed to the visit on ${when}`,
    DECLINE: `declined the visit on ${when}`,
  }[kind];
  await notifyLandlordOfTenant(access.tenantId, { kind: "VISIT_ANSWER", title: (name) => `${name} ${said}${said.endsWith(".") ? "" : "."}`, body: note, leaseId: v.leaseId, link: `/leases/${v.leaseId}#visits`, dedupeKey: `visit:${v.id}:${access.tenantId}:${kind}:${Date.now()}` });
  return {};
}

module.exports = { visitsForTenant, visitTodo, respond, wantsHome, tenantVisitView };
