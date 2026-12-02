// The lease page's Move-out card (Taylor, 2026-12-01): how and when a tenancy
// ended, and the date Rent Tracker bills rent through. The app never decides
// what rent is legally owed after a tenant leaves: each reason starts the
// "rent charged through" date where the lease's own dates put it, and the
// landlord changes it. A tenant who left without notice or agreement is asked
// about outright (does rent continue after they leave?), since few leases say,
// and where none does the question is for the courts.

const REASONS = {
  TERM_COMPLETED: { label: "Lease term completed", status: "EXPIRED", rentFrom: "LEASE_END" },
  TENANT_NOTICE: { label: "Tenant gave notice to end it", status: "TERMINATED", rentFrom: "TENANCY_ENDS", endsLabel: "Notice ends the tenancy on", noticeLabel: "Tenant's notice given on" },
  LANDLORD_NOTICE: { label: "Landlord gave notice to end it", status: "TERMINATED", rentFrom: "TENANCY_ENDS", endsLabel: "Notice ends the tenancy on", noticeLabel: "Landlord's notice given on" },
  EARLY_TERMINATION_TERMS: { label: "Tenant ended it early under the lease's early termination terms", status: "TERMINATED", rentFrom: "TENANCY_ENDS", endsLabel: "Termination date", noticeLabel: "Tenant's notice given on" },
  EARLY_BY_AGREEMENT: { label: "Ended early by agreement", status: "TERMINATED", rentFrom: "TENANCY_ENDS", endsLabel: "Agreed end date", noticeLabel: "Agreement signed on" },
  TENANT_LEGAL_RIGHT: { label: "Tenant used a legal right to end it early (domestic violence, military orders, a care facility)", status: "TERMINATED", rentFrom: "TENANCY_ENDS", endsLabel: "The date the law ends the tenancy", noticeLabel: "Tenant's notice given on" },
  TENANT_DIED: { label: "Tenant died", status: "TERMINATED", rentFrom: "TENANCY_ENDS", endsLabel: "The date the law ends the tenancy" },
  TENANT_LEFT: { label: "Tenant left without notice or agreement", status: "TERMINATED", rentFrom: "ASK" },
  HOLDOVER: { label: "Tenant stayed past the end of the lease", status: "EXPIRED", rentFrom: "MOVED_OUT", afterEnd: true },
  EVICTION: { label: "Eviction", status: "TERMINATED", rentFrom: "MOVED_OUT", afterEnd: true, noticeLabel: "First notice served on" },
};

// Education the card shows for the lease's state, by topic.
const EDUCATION_TOPICS = {
  belongings: ["abandoned-property", "surrender-end-of-term"],
  TENANT_LEFT: ["abandonment-and-mitigation"],
  EARLY_TERMINATION_TERMS: ["early-termination"],
  TENANT_LEGAL_RIGHT: ["statutory-early-termination", "dv-lease-termination"],
  TENANT_DIED: ["tenant-death"],
  HOLDOVER: ["holdover", "holdover-rate"],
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
  const leaseEnd = lease.endDate && !isMonthToMonth(lease) ? new Date(lease.endDate) : null;
  const moved = mo.movedOutOn ? new Date(mo.movedOutOn) : null;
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

// The date Rent Tracker bills through: the landlord's own date, else the default.
function rentThrough(lease, mo) {
  if (!mo?.reason) return null;
  if (mo.rentChargedThrough) return new Date(mo.rentChargedThrough);
  return defaultRentThrough(lease, mo).date;
}

// The lease as Rent Tracker should bill it: a fixed term ending on the rent
// charged through date, once a move-out sets one.
function billingLease(lease) {
  const through = rentThrough(lease, lease.moveOut);
  if (!through) return lease;
  return { ...lease, endDate: through, leaseType: "FIXED", status: "TERMINATED" };
}

// What the card still needs, for its "N left" count.
function moveOutLeft(lease, mo) {
  if (!mo) return [];
  const left = [];
  const r = REASONS[mo.reason];
  if (!r) return ["reason"];
  if (!mo.movedOutOn) left.push("movedOutOn");
  if (r.rentFrom === "TENANCY_ENDS" && !mo.tenancyEndsOn && !mo.rentChargedThrough) left.push("tenancyEndsOn");
  if (r.rentFrom === "ASK" && mo.rentOwedAfterMoveOut == null) left.push("rentOwedAfterMoveOut");
  if (r.rentFrom === "ASK" && mo.rentOwedAfterMoveOut === true && !mo.rentChargedThrough && !defaultRentThrough(lease, mo).date) left.push("rentChargedThrough");
  if (mo.keysReturned == null) left.push("keysReturned");
  if (mo.belongingsLeft == null) left.push("belongingsLeft");
  for (const lt of lease.leaseTenants || []) {
    if (lt.role === "GUARANTOR") continue;
    if (!lt.tenant?.forwardingAddress) left.push(`forwardingAddress:${lt.tenantId}`);
  }
  return left;
}

// Refusals for a save (null when fine). `next` is the merged record.
function validateMoveOut(lease, next) {
  if (next.reason != null && !REASONS[next.reason]) return `reason must be one of: ${Object.keys(REASONS).join(", ")}`;
  const start = lease.startDate ? day(lease.startDate) : null;
  for (const f of ["noticeGivenOn", "tenancyEndsOn", "movedOutOn", "keysReturnedOn", "rentChargedThrough"]) {
    if (next[f] && start && day(next[f]) < start) return "A move-out date can't be before the lease starts.";
  }
  const r = REASONS[next.reason];
  const leaseEnd = lease.endDate && !isMonthToMonth(lease) ? day(lease.endDate) : null;
  if (next.rentChargedThrough && leaseEnd && day(next.rentChargedThrough) > leaseEnd && !r?.afterEnd)
    return "Rent can be charged after the lease's end date only for a tenant who stayed past it or an eviction.";
  if (next.keysReturned !== true && next.keysReturnedOn) next.keysReturnedOn = null;
  if (next.rentOwedAfterMoveOut != null && r?.rentFrom !== "ASK") next.rentOwedAfterMoveOut = null;
  if (r && r.rentFrom !== "TENANCY_ENDS") next.tenancyEndsOn = null;
  // Only a reason with a notice (or an agreement) has its date.
  if (r && !r.noticeLabel) next.noticeGivenOn = null;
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
    endsLabel: r?.endsLabel || null,
    noticeLabel: r?.noticeLabel || null,
    asksRentAfterLeaving: r?.rentFrom === "ASK",
    allowsAfterEnd: Boolean(r?.afterEnd),
    statusFor: r?.status || null,
    defaultRentThrough: day(def.date),
    defaultBasis: def.basis,
    rentThrough: day(rentThrough(lease, mo)),
    left: moveOutLeft(lease, mo),
  };
}

module.exports = {
  REASONS,
  EDUCATION_TOPICS,
  RENT_AFTER_LEAVING_TOPICS,
  METHODS,
  defaultRentThrough,
  rentThrough,
  billingLease,
  moveOutLeft,
  validateMoveOut,
  moveOutView,
};
