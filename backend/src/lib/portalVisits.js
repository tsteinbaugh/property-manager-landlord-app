// Visits in the tenant portal (Notifications part 5, 2026-12-12; docs/notifications.md
// "Entry and visits"). The tenant sees the visits on their signed leases
// (upcoming ones, and the last 60 days' outcomes), and can: tick "I want to be
// home for this visit" (or untick it), ask to reschedule (with a note; never a
// refusal), say "This works for me" once the notice is sent (where the law needs
// the tenant's agreement each time, the notice asks for it; Taylor, 2026-12-12), and, in Oregon only,
// refuse a particular entry (ORS 90.322: the tenant may refuse, not unreasonably).
// The landlord is told of each answer.

const prisma = require("./prisma");
const { PURPOSES, TENANT_OUTCOMES, windowWords, consentNeeded } = require("./visits");
const { notifyLandlordOfTenant } = require("./notifications");

const ymd = (d) => (d == null ? null : (d instanceof Date ? d.toISOString() : new Date(d).toISOString()).slice(0, 10));
const longDay = (day) => new Date(`${ymd(day)}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
// DECLINE is only in answers kept from before 2026-12-12 (the old "Ask for permission").
const KINDS = ["WANT_HOME", "NO_WANT_HOME", "RESCHEDULE", "REFUSE", "AGREE"];
const RECENT_DAYS = 60;

// Whether a tenant (by their latest choice) wants to be home.
const wantsHome = (responses, tenantId) => [...responses].reverse().find((r) => r.tenantId === tenantId && ["WANT_HOME", "NO_WANT_HOME"].includes(r.kind))?.kind === "WANT_HOME";
// The visit's current notice: the latest VISIT_NOTICE sent for its day and time.
const sameTime = (n, v) => n.fields?.date === ymd(v.date) && (n.fields?.startTime || null) === (v.startTime || null) && (n.fields?.endTime || null) === (v.endTime || null);
const currentNotice = (notices, v) => notices.find((n) => n.kind === "VISIT_NOTICE" && n.fields?.visitId === v.id && sameTime(n, v)) || null;
// Whether a tenant said the time works since the current notice went out; a
// later request to reschedule (or a refusal) takes it back.
function agreedAt(responses, tenantId, since) {
  if (!since) return null;
  const t = new Date(since).getTime();
  const last = [...responses].reverse().find((r) => r.tenantId === tenantId && ["AGREE", "RESCHEDULE", "REFUSE", "DECLINE"].includes(r.kind) && new Date(r.at).getTime() >= t);
  return last?.kind === "AGREE" ? last.at : null;
}
const agreedSince = (responses, tenantId, since) => Boolean(agreedAt(responses, tenantId, since));

function tenantVisitView(v, tenantId, state, notices = [], deliveries = []) {
  const open = v.responses.filter((r) => r.tenantId === tenantId && ["RESCHEDULE", "REFUSE"].includes(r.kind) && !r.answeredAt);
  const scheduled = v.status === "SCHEDULED" && !v.emergency;
  const notice = scheduled ? currentNotice(notices, v) : null;
  const iAgreedAt = agreedAt(v.responses, tenantId, notice?.sentAt);
  const iAgreed = Boolean(iAgreedAt);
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
    outcomeLabel: v.status === "CANCELLED" ? "Cancelled" : TENANT_OUTCOMES[v.status] || null,
    // What was done, or why it isn't finished (never the landlord's notes on a visit with no entry).
    outcomeNote: ["DONE", "NOT_FINISHED"].includes(v.status) ? v.outcomeNote : null,
    // When they went in and left (Taylor, 2026-12-12); who was there stays with the landlord.
    actualStart: ["DONE", "NOT_FINISHED"].includes(v.status) ? v.actualStart : null,
    actualEnd: ["DONE", "NOT_FINISHED"].includes(v.status) ? v.actualEnd : null,
    scheduled,
    noticeSentAt: notice?.sentAt || null,
    // Where the law needs the tenant's agreement each time, the notice asks them to confirm.
    confirmAsked: Boolean(notice) && Boolean(consentNeeded(state, v.purpose)),
    canAgree: Boolean(notice) && !iAgreed,
    iAgreed,
    // When they said so (Taylor, 2026-12-14).
    iAgreedAt,
    iWantHome: wantsHome(v.responses, tenantId),
    pending: open.map((r) => ({ kind: r.kind, note: r.note, at: r.at })),
    canRefuse: scheduled && state === "OR",
    // This tenant's copies of the visit's notices (the notice, or the notice of entry after an
    // emergency), opened from the visit itself (Taylor, 2026-12-14: one place, no bouncing).
    notices: deliveries
      .filter((d) => d.sentNotice.fields?.visitId === v.id)
      .map((d) => ({ deliveryId: d.id, kind: d.sentNotice.kind, title: d.sentNotice.title, sentAt: d.sentNotice.sentAt, openedAt: d.openedAt, current: d.sentNotice.kind !== "VISIT_NOTICE" || d.sentNotice.id === notice?.id })),
  };
}

// The visits for this tenant's signed leases.
async function visitsForTenant(tenantId, leaseIds, state, today = ymd(new Date())) {
  if (!leaseIds.length) return [];
  const since = new Date(new Date(`${today}T00:00:00Z`).getTime() - RECENT_DAYS * 86400000);
  const visits = await prisma.visit.findMany({ where: { leaseId: { in: leaseIds }, date: { gte: since } }, include: { responses: { orderBy: { at: "asc" } } }, orderBy: [{ date: "asc" }, { startTime: "asc" }] });
  const notices = await prisma.sentNotice.findMany({ where: { leaseId: { in: leaseIds }, kind: "VISIT_NOTICE" }, orderBy: { sentAt: "desc" } });
  const deliveries = await prisma.noticeDelivery.findMany({ where: { tenantId, sentNotice: { leaseId: { in: leaseIds }, kind: { in: ["VISIT_NOTICE", "VISIT_AFTER"] } } }, include: { sentNotice: true }, orderBy: { sentNotice: { sentAt: "desc" } } });
  // Cancelled visits stay in Recent for the 60 days too, with any notice sent for them (Taylor, 2026-12-14).
  return visits.map((v) => tenantVisitView(v, tenantId, state, notices, deliveries));
}

// To do: a notice asking this tenant to confirm, not answered (and no reschedule request waiting).
function visitTodo(views) {
  return views.filter((v) => v.confirmAsked && !v.iAgreed && !v.pending.length && v.date >= ymd(new Date())).map((v) => ({ key: `visit-confirm:${v.id}:${new Date(v.noticeSentAt).getTime()}`, kind: "VISIT", leaseId: v.leaseId, visitId: v.id, text: `Your landlord asks you to confirm the visit on ${v.when}: answer under Visits.` }));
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
  if (kind === "AGREE") {
    const notices = await prisma.sentNotice.findMany({ where: { leaseId: v.leaseId, kind: "VISIT_NOTICE" }, orderBy: { sentAt: "desc" } });
    if (!currentNotice(notices, v)) return { status: 409, error: "Your landlord hasn't sent the notice for this visit yet." };
  }
  if (kind === "REFUSE" && v.lease.property.state !== "OR") return { status: 409, error: "Ask to reschedule instead." };
  await prisma.visitResponse.create({ data: { visitId: v.id, tenantId: access.tenantId, kind, note } });
  const when = `${longDay(v.date)}, ${windowWords(v)}`;
  const said = {
    WANT_HOME: `wants to be home for the visit on ${when}`,
    NO_WANT_HOME: `no longer needs to be home for the visit on ${when}`,
    RESCHEDULE: `asked to reschedule the visit on ${when}`,
    REFUSE: `refused the entry on ${when}`,
    AGREE: `said the visit on ${when} works for them`,
  }[kind];
  await notifyLandlordOfTenant(access.tenantId, { kind: "VISIT_ANSWER", title: (name) => `${name} ${said}${said.endsWith(".") ? "" : "."}`, body: note, leaseId: v.leaseId, link: `/leases/${v.leaseId}#visits`, dedupeKey: `visit:${v.id}:${access.tenantId}:${kind}:${Date.now()}` });
  return {};
}

module.exports = { visitsForTenant, visitTodo, respond, wantsHome, tenantVisitView, currentNotice, agreedSince };
