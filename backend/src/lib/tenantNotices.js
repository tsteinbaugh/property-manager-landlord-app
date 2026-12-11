// Tenants' notices of intent to move out, given in the portal (part 6, Taylor
// 2026-12-09/10): the guide the portal shows (lib/tenantNotice.js), the record
// of each notice, the landlord's answer and the landlord's record of the
// written notice. A notice is intent, not the tenancy's end (Taylor): the
// landlord accepts or declines it, and may accept a date outside the lease or
// the law at their discretion; accepted, it is final. Where the move-out day is
// earlier than the lease or the law allows, the lease's early termination
// section is shown to both. Nothing here changes the lease: status, Move-out
// and Rent Tracker stay the landlord's to set.
const prisma = require("./prisma");
const { noticeGuide, followUp, timing, isEarly, suggestedDay } = require("./tenantNotice");
const { withRenewals, autoRenewalDeadlines } = require("./renewal");
const { tenancyStartFor, autoRenewalClauseOf } = require("./leaseChain");
const { ruleKeyFor } = require("./clauseFormatting");
const { CLAUSE_RESEARCH_METADATA } = require("./clauseResearchMetadata");
const { LEGAL_RIGHTS, validateMoveOut, hasEarlyTerminationClause } = require("./moveOut");
const { KINDS: ADDENDUM_KINDS, victimOnMoveOut } = require("./addenda");
const { victimRule, othersWhoStay, COURT_DECIDED } = require("./victimNotice");
const NOTICE_RULES = require("./tenantNoticeRules");
const { saveMoveOut: saveForwarding } = require("./portalDetails");

// Why the tenant is moving out (Taylor, 2026-12-10): the Move-out card's own
// reasons, in the tenant's words. The tenant picks only a legal right; the
// rest follows from the lease and the day (before a fixed term ends is early).
const REASONS = {
  TERM_END: "Not renewing when the lease ends",
  MONTH_TO_MONTH: "Ending a month-to-month tenancy",
  EARLY: "Ending the lease early",
  LEGAL_RIGHT: "A law lets them end the lease early",
};
// The legal rights a tenant can name: the Move-out card's, the victim
// protection one only where the place's rule is built (victimNotice.js).
// The victim protection right wherever a law gives one: a built rule, or a
// place where only a court decides (no record there; the Move-out card or a
// departing tenant addendum instead).
// In IL, MO and WY a victim's right to end the lease early comes from court
// decisions, not a statute the app follows, so the tenant is told so
// (Taylor, 2026-12-10; tracked with the Legal Tracker, docs/backlog.md).
const COURT_NAMES = { IL: "Illinois", MO: "Missouri", WY: "Wyoming" };
const legalRightsFor = (state) =>
  Object.entries(LEGAL_RIGHTS)
    .filter(([k]) => k !== "VICTIM" || victimRule(state) || COURT_DECIDED.includes(state))
    .map(([key, label]) => ({ key, label, ...(key === "VICTIM" && !victimRule(state) && COURT_DECIDED.includes(state) ? { note: `In ${COURT_NAMES[state]} this right comes from court decisions, not a set law, so your landlord will work out the details with you.` } : {}) }));
const clauseTopic = (c) => CLAUSE_RESEARCH_METADATA[c.sourceTemplateId ?? c.standsInFor]?.topicKey;

const isDay = (v) => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(new Date(v).getTime());
const serverToday = () => new Date().toISOString().slice(0, 10);
// The tenant's own calendar day, accepted within 2 days of the server's.
const clientToday = (v) => (isDay(v) && Math.abs(new Date(v).getTime() - Date.now()) < 2 * 86400000 ? v : serverToday());

// The lease's sections on ending it early: its early termination clause, and
// the law's own early termination rights where the lease states them.
const EARLY_TOPICS = ["early-termination", "statutory-early-termination", "infirmity-termination"];
function earlyClauses(leaseClauses) {
  return (leaseClauses || [])
    .filter((c) => EARLY_TOPICS.includes(CLAUSE_RESEARCH_METADATA[ruleKeyFor(c)]?.topicKey))
    .sort((a, b) => a.order - b.order)
    .map((c) => ({ title: c.title, text: c.frozenText || c.bodyText }));
}

// The guide for a notice given on `given` under this lease (a signed lease, current).
// The place's answer to "does one tenant's notice end it for the others?"
// (tenantNoticeRules.js coTenant), for a month-to-month or week-to-week
// tenancy only; nothing where the statute couldn't be read yet.
function coTenantFor(state, which) {
  const c = NOTICE_RULES[state]?.coTenant;
  return c && c.rule !== "COULD_NOT_READ" ? c[which] || null : null;
}
const isoDay = (d) => (d ? new Date(d).toISOString().slice(0, 10) : null);
// A tenancy that's periodic on the move-out day: month to month, no end date,
// or past the end of the term.
const periodicAt = (lease, day) => !!lease && (lease.status === "MONTH_TO_MONTH" || !lease.endDate || (day && isoDay(day) > isoDay(lease.endDate)));

async function guideFor(leaseId, given = serverToday()) {
  const raw = await prisma.lease.findUnique({
    where: { id: leaseId },
    include: { property: true, leaseClauses: true, leaseTenants: true },
  });
  if (!raw) return null;
  const lease = withRenewals(raw);
  const clause = autoRenewalClauseOf(lease);
  const tenantBy = clause ? autoRenewalDeadlines({ clauseId: clause, lease }).find((d) => d.key === "leaseTenantNotice")?.by || null : null;
  const g = noticeGuide({
    state: raw.property.state,
    lease: {
      ...lease,
      leaseType: raw.status === "MONTH_TO_MONTH" ? "MONTH_TO_MONTH" : raw.leaseType,
    },
    given,
    tenancyStart: await tenancyStartFor(raw),
    autoRenewalBy: tenantBy,
  });
  if (!g) return null;
  const out = {
    ...g,
    autoRenews: !!clause && g.inTerm,
    followUp: followUp(g),
    earlyClauses: earlyClauses(raw.leaseClauses),
    legalRights: legalRightsFor(raw.property.state),
    coTenant: g.inTerm && raw.status !== "MONTH_TO_MONTH" ? null : coTenantFor(raw.property.state, "tenantText"),
  };
  out.suggested = suggestedDay(out);
  return out;
}

// viewer: the tenant looking (portal), whose own notice is marked `mine`.
async function noticesFor(leaseId, viewer = null) {
  const [rows, lts, clauses] = await Promise.all([
    prisma.tenantNotice.findMany({
      where: { leaseId },
      orderBy: { createdAt: "desc" },
    }),
    prisma.leaseTenant.findMany({
      where: { leaseId },
      include: { tenant: true },
    }),
    prisma.leaseClause.findMany({ where: { leaseId } }),
  ]);
  const lease = await prisma.lease.findUnique({ where: { id: leaseId }, select: { status: true, endDate: true, property: { select: { state: true } } } });
  const names = new Map(lts.map((lt) => [lt.tenantId, `${lt.tenant.firstName} ${lt.tenant.lastName}`.trim()]));
  const early = earlyClauses(clauses);
  // The tenants who'd stay, asked "Are you moving out too?".
  const living = lts.filter((lt) => lt.role !== "GUARANTOR" && !lt.leftOn);
  // A private notice (a victim protection reason) is never shown to the other tenants.
  return rows.filter((n) => !viewer || !n.private || n.tenantId === viewer).map((n) => {
    const t = timing(n.moveOutOn, n.shown);
    const replies = Array.isArray(n.replies) ? n.replies : [];
    return {
      id: n.id,
      mine: viewer ? n.tenantId === viewer : undefined,
      givenBy: names.get(n.tenantId) || null,
      givenOn: n.givenOn,
      moveOutOn: n.moveOutOn,
      noRenewal: n.noRenewal,
      earliestEnd: n.earliestEnd,
      termEnds: n.shown?.termEnds || null,
      notStarted: n.shown?.notStarted || null,
      timing: t,
      early: isEarly(t),
      earlyClauses: isEarly(t) ? early : [],
      leaseEarliest: n.shown?.leaseEarliest || null,
      noticeBy: n.shown?.noticeBy || null,
      noticeDays: n.shown?.noticeDays || null,
      late: !!n.shown?.late,
      autoRenews: !!n.shown?.autoRenews,
      note: n.note,
      createdAt: n.createdAt,
      revokedAt: n.revokedAt,
      response: n.response,
      respondedAt: n.respondedAt,
      agreedMoveOutOn: n.agreedMoveOutOn,
      landlordMessage: n.landlordMessage,
      writtenOn: n.writtenOn,
      writingRequired: n.shown?.writingRequired ?? null,
      reason: n.reason,
      reasonLabel: REASONS[n.reason] || null,
      legalRight: n.legalRight,
      legalRightLabel: LEGAL_RIGHTS[n.legalRight] || null,
      everyone: n.everyone,
      private: n.private,
      // Whether one tenant's notice ends a periodic tenancy for the others (2026-12-10).
      coTenant: periodicAt(lease, n.moveOutOn) ? coTenantFor(lease?.property?.state, viewer ? "tenantText" : "text") : null,
      // Everyone moving out: each other tenant's answer (null: not yet).
      household: n.everyone
        ? living
            .filter((lt) => lt.tenantId !== n.tenantId)
            .map((lt) => ({ tenantId: lt.tenantId, name: names.get(lt.tenantId) || null, movingOut: replies.find((r) => r.tenantId === lt.tenantId)?.movingOut ?? null }))
        : [],
      myReply: viewer && n.tenantId !== viewer ? (replies.find((r) => r.tenantId === viewer)?.movingOut ?? null) : undefined,
      acceptedAs: n.acceptedAs,
      filled: n.filled,
      addendumId: n.addendumId,
    };
  });
}

// Open: neither revoked by the tenant nor declined by the landlord.
const openWhere = (leaseId, tenantId) => ({
  leaseId,
  tenantId,
  revokedAt: null,
  OR: [{ response: null }, { response: { in: ["ACCEPTED", "ACKNOWLEDGED"] } }],
});

// From the portal: the tenant's notice of intent. Nothing blocks a date earlier
// than the law's or the lease's: the landlord decides.
async function give(leaseId, tenantId, body = {}, access = null) {
  const givenOn = clientToday(body.givenOn);
  const moveOutOn = body.moveOutOn;
  if (!isDay(moveOutOn)) return { error: "Pick the day you plan to move out." };
  if (moveOutOn < givenOn) return { error: "The move-out day can't be before today." };
  if (await prisma.tenantNotice.findFirst({ where: openWhere(leaseId, tenantId) }))
    return {
      error: "You've already given notice on this lease. Revoke it first (only before your landlord answers) to give a new one.",
      status: 409,
    };
  const g = await guideFor(leaseId, givenOn);
  const lease = await prisma.lease.findUnique({ where: { id: leaseId }, include: { leaseTenants: true, property: true } });
  const others = othersWhoStay(lease, tenantId);
  let reason, legalRight = null;
  if (body.reason === "LEGAL_RIGHT") {
    reason = "LEGAL_RIGHT";
    legalRight = body.legalRight;
    if (!legalRightsFor(lease.property.state).some((r) => r.key === legalRight)) return { error: "Pick which law lets you end your lease early." };
  } else reason = g?.termEnds ? (moveOutOn < g.termEnds ? "EARLY" : "TERM_END") : "MONTH_TO_MONTH";
  // A victim protection reason stays between the tenant and the landlord, and is the tenant's own.
  const isPrivate = legalRight === "VICTIM";
  let everyone = true;
  if (others.length && !isPrivate) {
    if (typeof body.everyone !== "boolean") return { error: "Say whether everyone on your lease is moving out." };
    everyone = body.everyone;
  } else if (others.length) everyone = false;
  // The forwarding address, saved to the tenant's details as My details does.
  if (access && body.forwarding && typeof body.forwarding === "object") {
    const r = await saveForwarding(access, body.forwarding);
    if (r.error) return r;
  }
  const note = typeof body.note === "string" ? body.note.trim().slice(0, 2000) || null : null;
  await prisma.tenantNotice.create({
    data: {
      leaseId,
      tenantId,
      givenOn,
      moveOutOn,
      noRenewal: !!g?.autoRenews,
      earliestEnd: g?.earliestEnd || null,
      shown: g
        ? {
            earliestEnd: g.earliestEnd,
            leaseEarliest: g.leaseEarliest || null,
            notStarted: g.notStarted || null,
            termEnds: g.termEnds,
            noticeBy: g.noticeBy,
            noticeDays: g.noticeDays || null,
            late: !!g.late,
            autoRenews: !!g.autoRenews,
            writingRequired: g.writingRequired,
            electronic: g.electronic,
            followUp: g.followUp,
          }
        : null,
      note,
      reason,
      legalRight,
      everyone,
      private: isPrivate,
    },
  });
  return { notices: await noticesFor(leaseId, tenantId) };
}

// Another tenant on the lease answers "Are you moving out too?" (Taylor, 2026-12-10).
async function reply(leaseId, tenantId, noticeId, movingOut) {
  if (typeof movingOut !== "boolean") return { error: "movingOut must be true or false" };
  const n = await prisma.tenantNotice.findUnique({ where: { id: noticeId } });
  if (!n || n.leaseId !== leaseId || n.private || n.tenantId === tenantId) return { error: "Notice not found", status: 404 };
  if (!n.everyone) return { error: "This notice is only for the tenant who gave it.", status: 409 };
  if (n.revokedAt || n.response === "DECLINED") return { error: "This notice is no longer open.", status: 409 };
  const replies = (Array.isArray(n.replies) ? n.replies : []).filter((r) => r.tenantId !== tenantId);
  replies.push({ tenantId, movingOut, at: new Date().toISOString() });
  await prisma.tenantNotice.update({ where: { id: n.id }, data: { replies } });
  return { notices: await noticesFor(leaseId, tenantId) };
}

// The tenant revokes it, only before the landlord answers. The record stays, marked.
async function revoke(leaseId, tenantId, noticeId) {
  const n = await prisma.tenantNotice.findUnique({ where: { id: noticeId } });
  if (!n || n.leaseId !== leaseId || n.tenantId !== tenantId) return { error: "Notice not found", status: 404 };
  if (n.response)
    return {
      error: "Your landlord has already answered this notice. To change it, contact your landlord.",
      status: 409,
    };
  if (!n.revokedAt)
    await prisma.tenantNotice.update({
      where: { id: n.id },
      data: { revokedAt: new Date() },
    });
  return { notices: await noticesFor(leaseId, tenantId) };
}

// The landlord's answer (Taylor, 2026-12-10). A notice on time under the law or
// the lease is ACKNOWLEDGED, never declined: the tenant has the right to leave
// that day. An early one, or one neither law nor lease settles, is ACCEPTED (on
// any day and terms the landlord chooses) or DECLINED. Acknowledged and
// accepted are final; a declined notice can still be accepted later.
// body: { response, agreedMoveOutOn, message }.
async function respond(leaseId, noticeId, body = {}) {
  const n = await prisma.tenantNotice.findUnique({ where: { id: noticeId } });
  if (!n || n.leaseId !== leaseId) return { error: "Notice not found", status: 404 };
  if (n.revokedAt) return { error: "The tenant revoked this notice.", status: 409 };
  if (n.response === "ACCEPTED" || n.response === "ACKNOWLEDGED") return { error: "You've already answered this notice.", status: 409 };
  const onTime = timing(n.moveOutOn, n.shown) === "ON_TIME";
  const response = body.response;
  const allowed = onTime ? ["ACKNOWLEDGED"] : ["ACCEPTED", "DECLINED"];
  if (!allowed.includes(response))
    return {
      error: onTime ? "This notice gives the time the law or the lease requires, so it can only be acknowledged." : "response must be ACCEPTED or DECLINED",
    };
  const agreed = response === "ACKNOWLEDGED" ? n.moveOutOn : response === "ACCEPTED" ? body.agreedMoveOutOn || n.moveOutOn : null;
  if (agreed && !isDay(agreed)) return { error: "agreedMoveOutOn must be a date" };
  const message = typeof body.message === "string" ? body.message.trim().slice(0, 4000) || null : null;
  const lease = await prisma.lease.findUnique({ where: { id: leaseId }, include: { leaseTenants: true, moveOut: true, addenda: true, property: true, leaseClauses: true } });
  let acceptedAs = null;
  if (response === "ACCEPTED" && n.reason === "EARLY" && (n.everyone || !othersWhoStay(lease, n.tenantId).length)) {
    acceptedAs = body.acceptedAs === "CLAUSE" ? "CLAUSE" : "AGREEMENT";
    if (acceptedAs === "CLAUSE" && hasEarlyTerminationClause(lease, clauseTopic) === false) return { error: "This lease has no early termination clause: accept it as an agreement instead." };
  }
  const result = response === "DECLINED" ? {} : await fill(n, lease, agreed, acceptedAs);
  await prisma.tenantNotice.update({
    where: { id: n.id },
    data: {
      response,
      respondedAt: new Date(),
      agreedMoveOutOn: agreed,
      landlordMessage: message,
      acceptedAs,
      filled: result.filled || null,
      addendumId: result.addendumId || null,
    },
  });
  return { notices: await noticesFor(leaseId) };
}

// What the landlord's yes fills in (Taylor, 2026-12-10), from the tenant's
// answers: the Move-out card when the tenancy ends for everyone, or a draft on
// the Addenda card (an agreement to end it early, one tenant leaving while the
// others stay, a victim protection record). A Move-out card that already says
// how the tenancy ended is left alone. Returns { filled, addendumId }.
async function fill(n, lease, agreed, acceptedAs) {
  const state = lease.property?.state;
  const onlyThem = !n.everyone && othersWhoStay(lease, n.tenantId).length > 0;
  const at = (d) => new Date(`${d}T00:00:00Z`);
  const addendum = async (kind, terms) => {
    const number = ADDENDUM_KINDS[kind].recordOnly ? 0 : lease.addenda.filter((a) => !ADDENDUM_KINDS[a.kind]?.recordOnly).reduce((m, a) => Math.max(m, a.number), 0) + 1;
    const a = await prisma.leaseAddendum.create({ data: { leaseId: lease.id, number, kind, terms } });
    return { filled: kind, addendumId: a.id };
  };
  const moveOut = async (fields) => {
    if (lease.moveOut?.reason && lease.moveOut.reason !== fields.reason) return { filled: "MOVE_OUT_TAKEN" };
    const { id: _i, leaseId: _l, createdAt: _c, updatedAt: _u, ...current } = lease.moveOut || {};
    const next = { ...current, ...fields };
    if (validateMoveOut(lease, next, { earlyClause: hasEarlyTerminationClause(lease, clauseTopic), current: lease.moveOut })) return { filled: "MOVE_OUT_TAKEN" };
    const { id, leaseId, createdAt, updatedAt, ...data } = next;
    await prisma.leaseMoveOut.upsert({ where: { leaseId: lease.id }, create: { leaseId: lease.id, ...data }, update: data });
    return { filled: "MOVE_OUT" };
  };
  const notice = { noticeGivenOn: at(n.givenOn) };
  if (n.legalRight === "VICTIM" && victimRule(state)) {
    // The record keeps to the victim protection rules: the Move-out card for
    // the only tenant (or all, where the law ends the lease for everyone),
    // else the Addenda card. The landlord finishes it (proof, dates).
    const sole = victimOnMoveOut(state, lease);
    const out = await addendum("VICTIM_NOTICE", { tenantId: n.tenantId, noticeDate: n.givenOn, leaveDate: agreed });
    if (sole && !lease.moveOut?.reason) await moveOut({ reason: "TENANT_LEGAL_RIGHT", ...notice, tenancyEndsOn: at(agreed) });
    return out;
  }
  if (onlyThem) return addendum("RELEASE_TENANT", { tenantId: n.tenantId, leaveDate: agreed });
  if (n.reason === "EARLY" && acceptedAs !== "CLAUSE") return addendum("TERMINATION", { endDate: agreed });
  const monthly = lease.status === "MONTH_TO_MONTH" || lease.leaseType === "MONTH_TO_MONTH";
  // A court-decided place's victim protection right has no record: "Something else", with a note.
  if (n.reason === "LEGAL_RIGHT" && n.legalRight === "VICTIM")
    return moveOut({ reason: "TENANT_LEGAL_RIGHT", legalRight: "OTHER", ...notice, tenancyEndsOn: at(agreed), notes: [lease.moveOut?.notes, "From the tenant's notice: a victim protection law (domestic violence, sexual assault or stalking). Here only a court decides it, so the app keeps no record for it. Keep it confidential."].filter(Boolean).join("\n") });
  if (n.reason === "LEGAL_RIGHT") return moveOut({ reason: "TENANT_LEGAL_RIGHT", legalRight: n.legalRight, ...notice, tenancyEndsOn: at(agreed) });
  if (n.reason === "EARLY") return moveOut({ reason: "EARLY_CLAUSE", noticeGivenBy: "TENANT", ...notice, tenancyEndsOn: at(agreed) });
  if (monthly) return moveOut({ reason: "MONTH_TO_MONTH_NOTICE", noticeGivenBy: "TENANT", ...notice, tenancyEndsOn: at(agreed) });
  return moveOut({ reason: "TERM_ENDED", noticeGivenBy: "TENANT", ...notice });
}

module.exports = { REASONS, legalRightsFor, guideFor, noticesFor, give, reply, revoke, respond, isDay };
