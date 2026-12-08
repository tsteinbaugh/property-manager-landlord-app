// The lease page's Move-out card (Taylor, 2026-12-01): how and when a tenancy
// ended, and the date Rent Tracker bills rent through. The app never decides
// what rent is legally owed after a tenant leaves: each reason starts the
// "rent charged through" date where the lease's own dates put it, and the
// landlord changes it. A tenant who left without notice or agreement is asked
// about outright (does rent continue after they leave?), since few leases say,
// and where none does the question is for the courts.

// In the order the picker shows them, one plain list (Taylor, 2026-12-01). A renewal or a
// tenancy that went month-to-month isn't a move-out. Staying past the end of
// the lease isn't a reason either: it's worked out from the dates.
const { parties } = require("./leaseParties");
const REASONS = {
  TERM_ENDED: { label: "Lease term ended", status: "EXPIRED", rentFrom: "LEASE_END", noticeLabel: "Notice not to renew given on", asksWho: "Who gave it" },
  MONTH_TO_MONTH_NOTICE: { label: "Month-to-month ended by notice", status: "TERMINATED", rentFrom: "TENANCY_ENDS", noticeLabel: "Notice given on", asksWho: "Who gave it", endsLabel: "Notice ends the tenancy on" },
  EARLY_AGREEMENT: { label: "Landlord and tenant signed an agreement to end it", status: "TERMINATED", rentFrom: "TENANCY_ENDS", noticeLabel: "Agreement signed on", endsLabel: "Agreed end date" },
  EARLY_CLAUSE: { label: "Ended under the lease's early termination clause", status: "TERMINATED", rentFrom: "TENANCY_ENDS", noticeLabel: "Notice given on", asksWho: "Who used it", endsLabel: "Termination date", needsClause: true },
  LANDLORD_VIOLATION_NOTICE: { label: "Landlord gave notice for a lease violation", status: "TERMINATED", rentFrom: "MOVED_OUT", noticeLabel: "Notice served on" },
  TENANT_LEGAL_RIGHT: { label: "Tenant used a legal right to end the lease early", status: "TERMINATED", rentFrom: "TENANCY_ENDS", noticeLabel: "Tenant's notice given on", endsLabel: "The date the law ends the tenancy" },
  EVICTION: { label: "Eviction", status: "TERMINATED", rentFrom: "MOVED_OUT", noticeLabel: "First notice served on" },
  TENANT_LEFT: { label: "Tenant left without notice or agreement", status: "TERMINATED", rentFrom: "ASK" },
  TENANT_DIED: { label: "Tenant died", status: "TERMINATED", rentFrom: "TENANCY_ENDS", endsLabel: "The date the law ends the tenancy" },
};
const WHO = ["TENANT", "LANDLORD"];

// "Tenant used a legal right": which one (Taylor, 2026-12-06). VICTIM is
// offered only for the lease's only tenant, where the place's rule is built
// (victimNotice.js); it's recorded from the tenant's notice, which fills this
// card in. With other tenants staying it's on the Addenda card instead.
const LEGAL_RIGHTS = {
  VICTIM: "Domestic violence, sexual assault or stalking",
  MILITARY: "Military orders",
  CARE_FACILITY: "Moving into a care facility",
  OTHER: "Something else",
};
const LEGAL_RIGHT_TOPICS = {
  VICTIM: ["dv-lease-termination"],
  MILITARY: ["servicemember-rights", "statutory-early-termination"],
  CARE_FACILITY: ["statutory-early-termination"],
  OTHER: ["statutory-early-termination"],
};

// Education the card shows for the lease's state, by topic.
const EDUCATION_TOPICS = {
  belongings: ["abandoned-property", "surrender-end-of-term"],
  TENANT_LEFT: ["abandonment-and-mitigation"],
  EARLY_CLAUSE: ["early-termination"],
  TERM_ENDED: ["automatic-renewal"],
  TENANT_LEGAL_RIGHT: ["statutory-early-termination", "dv-lease-termination", "servicemember-rights"],
  TENANT_DIED: ["tenant-death"],
  stayedPastEnd: ["holdover", "holdover-rate"],
  deposit: ["security-deposit-return", "deposit-surrender-notice"],
};

// Clauses on the lease a landlord rereads for "does rent continue after the
// tenant leaves?" (topic keys from the library).
const RENT_AFTER_LEAVING_TOPICS = ["early-termination", "abandonment-and-mitigation", "landlord-remedies-termination"];

const METHODS = ["CHECK_MAIL", "ELECTRONIC", "IN_PERSON", "OTHER"];

const day = (d) => (d ? new Date(d).toISOString().slice(0, 10) : null);
const isMonthToMonth = (lease) => lease.leaseType === "MONTH_TO_MONTH" || lease.status === "MONTH_TO_MONTH";

// The default "rent charged through" date for the reason, and what it rests on.
// Returns { date, basis } where date is a Date or null (null: an answer is still needed).
function defaultRentThrough(lease, mo) {
  const r = REASONS[mo?.reason];
  if (!r) return { date: null, basis: "REASON" };
  const leaseEnd = leaseEndOf(lease);
  const moved = mo.movedOutOn ? new Date(mo.movedOutOn) : null;
  // Possession came back after the lease's end: rent runs to the day it did.
  if (leaseEnd && moved && moved > leaseEnd) return { date: moved, basis: "STAYED_PAST_END" };
  switch (r.rentFrom) {
    case "LEASE_END":
      return leaseEnd ? { date: leaseEnd, basis: "LEASE_END" } : { date: moved, basis: moved ? "MOVED_OUT" : "MOVED_OUT_MISSING" };
    case "TENANCY_ENDS":
      return mo.tenancyEndsOn ? { date: new Date(mo.tenancyEndsOn), basis: "TENANCY_ENDS" } : { date: null, basis: "TENANCY_ENDS_MISSING" };
    case "MOVED_OUT":
      return { date: moved, basis: moved ? "MOVED_OUT" : "MOVED_OUT_MISSING" };
    case "ASK":
      if (mo.rentOwedAfterMoveOut === true) return leaseEnd ? { date: leaseEnd, basis: "LEASE_END" } : { date: null, basis: "OWNER_DATE_NEEDED" };
      // Unanswered, rent stops at move-out until the landlord decides.
      return { date: moved, basis: mo.rentOwedAfterMoveOut === false ? "MOVED_OUT" : moved ? "UNDECIDED" : "MOVED_OUT_MISSING" };
    default:
      return { date: null, basis: "REASON" };
  }
}

const leaseEndOf = (lease) => (lease.endDate && !isMonthToMonth(lease) ? new Date(lease.endDate) : null);

// Days the tenant stayed past the lease's end, or 0.
function daysPastEnd(lease, mo) {
  const end = leaseEndOf(lease);
  if (!end || !mo?.movedOutOn) return 0;
  return Math.max(0, Math.round((new Date(mo.movedOutOn) - end) / 86400000));
}

// Whether the lease has an early termination clause: true, false, or null
// when no clauses are on record (a lease made outside the app).
function hasEarlyTerminationClause(lease, topicOf) {
  const clauses = lease.leaseClauses || [];
  if (!clauses.length) return null;
  return clauses.some((c) => topicOf(c) === "early-termination" || (!c.sourceTemplateId && !c.standsInFor && /early termination/i.test(c.title || "")));
}

// The date Rent Tracker bills through: the landlord's own date, else the default.
function rentThrough(lease, mo) {
  if (!mo?.reason) return null;
  if (mo.rentChargedThrough) return new Date(mo.rentChargedThrough);
  return defaultRentThrough(lease, mo).date;
}

// The lease as Rent Tracker should bill it: a fixed term ending on the rent
// charged through date, once a move-out sets one.
// A sale with the tenants in place (2026-12-05) also stops billing: the rent
// after it is the buyer's. The earlier of the two dates wins.
function billingLease(leaseIn) {
  const { saleRentThrough } = require("./leaseSale");
  // A lease that renewed itself bills through its last renewal period (2026-12-07).
  const lease = require("./renewal").withRenewals(leaseIn);
  const dates = [rentThrough(lease, lease.moveOut), saleRentThrough(lease.sale)].filter(Boolean);
  if (!dates.length) return lease;
  const through = new Date(Math.min(...dates.map((d) => d.getTime())));
  return { ...lease, endDate: through, leaseType: "FIXED", status: "TERMINATED" };
}

// What the card still needs, for its "N left" count.
function moveOutLeft(lease, mo) {
  if (!mo) return [];
  const left = [];
  const r = REASONS[mo.reason];
  if (!r) return ["reason"];
  if (mo.reason === "TENANT_LEGAL_RIGHT" && !mo.legalRight) left.push("legalRight");
  if (!mo.movedOutOn) left.push("movedOutOn");
  if (r.asksWho && mo.reason !== "TERM_ENDED" && !mo.noticeGivenBy) left.push("noticeGivenBy");
  if (r.rentFrom === "TENANCY_ENDS" && !mo.tenancyEndsOn && !mo.rentChargedThrough) left.push("tenancyEndsOn");
  if (r.rentFrom === "ASK" && mo.rentOwedAfterMoveOut == null) left.push("rentOwedAfterMoveOut");
  // A lease made outside the app: whether it has the clause is asked (2026-12-05).
  if (r.needsClause && (lease.leaseClauses || []).length === 0 && lease.leaseClauses !== undefined && mo.leaseHasEarlyClause == null) left.push("leaseHasEarlyClause");
  if (r.rentFrom === "ASK" && mo.rentOwedAfterMoveOut === true && !mo.rentChargedThrough && !defaultRentThrough(lease, mo).date) left.push("rentChargedThrough");
  if (mo.keysReturned == null) left.push("keysReturned");
  if (mo.belongingsLeft == null) left.push("belongingsLeft");
  for (const lt of parties(lease.leaseTenants)) {
    if (lt.role === "GUARANTOR") continue;
    if (!lt.tenant?.forwardingAddress) left.push(`forwardingAddress:${lt.tenantId}`);
  }
  return left;
}

// Refusals for a save (null when fine). `next` is the merged record.
function validateMoveOut(lease, next, { earlyClause = null, current = null } = {}) {
  if (next.reason != null && !REASONS[next.reason]) return `reason must be one of: ${Object.keys(REASONS).join(", ")}`;
  if (next.legalRight != null && !LEGAL_RIGHTS[next.legalRight]) return `legalRight must be one of: ${Object.keys(LEGAL_RIGHTS).join(", ")}`;
  // A victim protection notice fills the card in from its record, and only from it.
  if (current?.legalRight === "VICTIM" && (next.reason !== "TENANT_LEGAL_RIGHT" || next.legalRight !== "VICTIM")) return "This move-out comes from the tenant's recorded notice, so how it ended can't be changed.";
  if (current?.legalRight !== "VICTIM" && next.legalRight === "VICTIM") return "Record the tenant's notice on this card first: it fills in how the tenancy ended.";
  if (next.reason !== "TENANT_LEGAL_RIGHT") next.legalRight = null;
  if (next.noticeGivenBy != null && !WHO.includes(next.noticeGivenBy)) return `noticeGivenBy must be one of: ${WHO.join(", ")}`;
  const r = REASONS[next.reason];
  if (r?.needsClause && earlyClause === false) return "This lease has no early termination clause, so it can't have ended under one.";
  // Clauses not on record (a lease made outside the app): the landlord's answer decides.
  if (r?.needsClause && earlyClause == null && next.leaseHasEarlyClause === false) return "You said this lease has no early termination clause, so it can't have ended under one. Pick another reason, or change that answer.";
  if (!r?.needsClause || earlyClause != null) next.leaseHasEarlyClause = null;
  const start = lease.startDate ? day(lease.startDate) : null;
  for (const f of ["noticeGivenOn", "tenancyEndsOn", "movedOutOn", "keysReturnedOn", "rentChargedThrough"]) {
    if (next[f] && start && day(next[f]) < start) return "A move-out date can't be before the lease starts.";
  }
  const leaseEnd = leaseEndOf(lease) ? day(leaseEndOf(lease)) : null;
  if (next.rentChargedThrough && leaseEnd && day(next.rentChargedThrough) > leaseEnd) {
    const moved = next.movedOutOn ? day(next.movedOutOn) : null;
    if (!moved || moved <= leaseEnd) return "Rent can be charged after the lease's end only when the tenant stayed past it (a move-out date after the end).";
    if (day(next.rentChargedThrough) > moved) return "Rent can't be charged past the day the tenant gave the home back.";
  }
  if (next.keysReturned !== true && next.keysReturnedOn) next.keysReturnedOn = null;
  if (next.rentOwedAfterMoveOut != null && r?.rentFrom !== "ASK") next.rentOwedAfterMoveOut = null;
  if (r && r.rentFrom !== "TENANCY_ENDS") next.tenancyEndsOn = null;
  // Only a reason with a notice (or an agreement) has its date, and only some ask who gave it.
  if (r && !r.noticeLabel) next.noticeGivenOn = null;
  if (r && !r.asksWho) next.noticeGivenBy = null;
  return null;
}

// What the lease page shows on the card, beside the stored answers.
function moveOutView(lease, mo) {
  if (!mo) return null;
  const r = REASONS[mo.reason];
  const def = defaultRentThrough(lease, mo);
  return {
    ...mo,
    reasonLabel: r?.label || null,
    legalRightLabel: mo.reason === "TENANT_LEGAL_RIGHT" ? LEGAL_RIGHTS[mo.legalRight] || null : null,
    endsLabel: r?.endsLabel || null,
    noticeLabel: r?.noticeLabel || null,
    asksWho: r?.asksWho || null,
    daysPastEnd: daysPastEnd(lease, mo),
    asksRentAfterLeaving: r?.rentFrom === "ASK",
    statusFor: r?.status || null,
    defaultRentThrough: day(def.date),
    defaultBasis: def.basis,
    rentThrough: day(rentThrough(lease, mo)),
    left: moveOutLeft(lease, mo),
  };
}

// An earlier lease on the same property, with other tenants, still billed
// rent on or after this lease's start (Taylor, 2026-12-01): the lease page
// offers to stop it the day before. `others` carry moveOut, leaseTenants
// (with tenant names) and settlement. Pure.
function rentOverlaps(lease, others) {
  if (!lease.startDate) return [];
  const start = new Date(lease.startDate);
  const mine = new Set((lease.leaseTenants || []).map((lt) => lt.tenantId));
  const dayBefore = new Date(start.getTime() - 86400000);
  return others
    .filter((o) => o.id !== lease.id && !o.deleted && o.startDate && new Date(o.startDate) < start)
    .filter((o) => !(o.leaseTenants || []).some((lt) => mine.has(lt.tenantId)))
    .filter((o) => !o.settlement?.closedAs)
    .map((o) => {
      const b = billingLease(o);
      const open = isMonthToMonth(b) || !b.endDate;
      // An ended lease with no end date bills no further (rentTracker.js).
      if (open && ["EXPIRED", "TERMINATED"].includes(b.status) && !b.endDate) return null;
      if (!open && new Date(b.endDate) < start) return null;
      return {
        leaseId: o.id,
        tenants: (o.leaseTenants || []).filter((lt) => lt.role !== "GUARANTOR").map((lt) => `${lt.tenant?.firstName || ""} ${lt.tenant?.lastName || ""}`.trim()),
        billedThrough: open ? null : day(b.endDate),
        stopOn: day(dayBefore),
        hasMoveOut: Boolean(o.moveOut?.reason),
      };
    })
    .filter(Boolean);
}

module.exports = {
  rentOverlaps,
  REASONS,
  LEGAL_RIGHTS,
  LEGAL_RIGHT_TOPICS,
  EDUCATION_TOPICS,
  RENT_AFTER_LEAVING_TOPICS,
  METHODS,
  defaultRentThrough,
  rentThrough,
  billingLease,
  moveOutLeft,
  validateMoveOut,
  moveOutView,
  hasEarlyTerminationClause,
  daysPastEnd,
  WHO,
};
