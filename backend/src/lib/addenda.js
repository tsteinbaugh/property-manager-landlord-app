// Addenda to a signed lease (Taylor, 2026-11-29 and 2026-12-04). A signed
// lease never changes; a change after signing is an addendum with its own
// draft, lock for signing and signed copy. The first kinds: a pet approved
// after signing (the Pets clause says a later pet needs written approval,
// with any pet rent, fee or deposit stated in that writing), an agreement to
// end the lease early, and the landlord's own text. Adding a tenant and a
// tenant leaving (Taylor, 2026-12-06; research in docs/add-remove-tenant-research.md
// and the library's cotenant-add, cotenant-release and cotenant-deposit-share
// rows, shown beside the questions) change who is on the lease once signed
// (lib/leaseParties.js).
//
// Once signed, an addendum's terms reach the app's records from its date
// (Taylor, 2026-12-04): a pet addendum's pet rent in Rent Tracker, a
// termination agreement on the Move-out card and its fee on the Settlement
// card. Drafts and addenda out for signing change nothing.

const { depositCapProblem, lowestRent } = require("./depositCaps");
const { petFeeProblem } = require("./petFees");
const { parties } = require("./leaseParties");
const { victimRule, victimOutcome, othersWhoStay, addDays } = require("./victimNotice");

const KINDS = {
  PET: { label: "Pet approved after signing", heading: "Pet Addendum" },
  TERMINATION: { label: "Agreement to end the lease early", heading: "Early Termination Agreement" },
  CUSTOM: { label: "Your own addendum", heading: "Addendum" },
  // Several tenants' written agreement on how the deposit refund is split
  // (Taylor, 2026-12-04). California (Civ. Code 1950.5) and Virginia (Code
  // 55.1-1226(B)) pay one check to all the tenants unless they all agree
  // otherwise in writing; it's offered everywhere.
  REFUND_SPLIT: { label: "How the deposit refund is split", heading: "Deposit Refund Agreement" },
  // Moving in before the lease starts (Taylor, 2026-12-05): the days before the
  // start are under the Lease's terms, for the rent this sets (or none).
  EARLY_POSSESSION: { label: "Moving in before the lease starts", heading: "Early Possession Agreement" },
  // A new tenant joins, or one leaves (released or still bound), the others
  // staying. A swap is one of each. Every party signs, the joining tenant too.
  ADD_TENANT: { label: "Add a tenant", heading: "Adding a Tenant" },
  RELEASE_TENANT: { label: "A tenant leaves", heading: "A Departing Tenant" },
  // A tenant ending their tenancy under a victim protection law (Taylor,
  // 2026-12-06; lib/victimNotice.js): the tenant's notice, recorded, never
  // signed or printed. Offered only where the place's rule is built.
  VICTIM_NOTICE: { label: "A tenant leaves under a victim protection law", heading: "Victim-Survivor Notice", recordOnly: true },
  // Where the law wants a separate signed agreement for notices by e-mail
  // (Taylor, 2026-12-11; lib/emailNotices.js): the place's addendum from the
  // library, signed with the lease or after it. Offered only where it exists,
  // once the lease page's "send notices by e-mail?" is Yes.
  EMAIL_NOTICES: { label: "Notices by e-mail", heading: "E-mail Notices Addendum", anyStage: true },
};

// The kinds offered on a lease in `state`.
// The kinds the Addenda card offers. A victim protection notice is there only
// while more than one tenant is on the lease; for the only tenant it's the
// Move-out card's "Tenant used a legal right" (Taylor, 2026-12-06).
const livingTenants = (lease) => othersWhoStay(lease, null);
// Where the law ends the lease for every tenant (allLeave), it's always the Move-out card.
const kindsFor = (state, lease = null) =>
  Object.entries(KINDS).filter(([key]) =>
    key === "VICTIM_NOTICE" ? victimRule(state) && !victimRule(state).allLeave && (!lease || livingTenants(lease).length > 1)
    : key === "EMAIL_NOTICES" ? Boolean(lease && emailAddendumTemplate(state, lease)) && lease.emailNotices === true
    : true);
// The place's e-mail notices addendum in the library, or null.
function emailAddendumTemplate(state, lease = null) {
  const id = require("./emailNotices").addendumTemplateId(state, lease);
  return id ? require("./clauseTemplates").CLAUSE_TEMPLATES.find((t) => t.id === id) || null : null;
}
// Whether the Move-out card offers the victim option: the only tenant (or
// every tenant, where the law ends the lease for all), where the rule is built.
const victimOnMoveOut = (state, lease) => Boolean(victimRule(state)) && (victimRule(state).allLeave ? livingTenants(lease).length >= 1 : livingTenants(lease).length === 1);

// Each kind's answers: [key, type]. Yes/No answers start blank and count as
// left until answered, like every Yes/No in the app.
const FIELDS = {
  PET: [
    ["petIds", "ids"],
    ["effectiveDate", "date"],
    ["petRentCharged", "yesNo"],
    ["petRentAmount", "money"],
    ["petFeeCharged", "yesNo"],
    ["petFeeAmount", "money"],
    ["petDepositCharged", "yesNo"],
    ["petDepositAmount", "money"],
    ["paymentDueDate", "date"],
    ["otherTerms", "text"],
  ],
  TERMINATION: [
    ["endDate", "date"],
    ["feeCharged", "yesNo"],
    ["feeAmount", "money"],
    ["feeDueDate", "date"],
    ["otherTerms", "text"],
  ],
  EARLY_POSSESSION: [
    ["possessionDate", "date"],
    ["rentCharged", "yesNo"],
    ["rentAmount", "money"],
    ["rentDueDate", "date"],
    ["otherTerms", "text"],
  ],
  REFUND_SPLIT: [
    ["shares", "shares"],
    ["otherTerms", "text"],
  ],
  ADD_TENANT: [
    ["tenantId", "id"],
    ["effectiveDate", "date"],
    ["takesOnOwed", "yesNo"],
    ["depositCharged", "yesNo"],
    ["depositAmount", "money"],
    ["feeCharged", "yesNo"],
    ["feeAmount", "money"],
    ["paymentDueDate", "date"],
    ["otherTerms", "text"],
  ],
  RELEASE_TENANT: [
    ["tenantId", "id"],
    ["leaveDate", "date"],
    ["released", "yesNo"],
    ["depositShare", "choice:STAYS,REFUNDED"],
    ["refundAmount", "money"],
    ["refundDueDate", "date"],
    ["otherTerms", "text"],
  ],
  VICTIM_NOTICE: [
    ["tenantId", "id"],
    ["noticeDate", "date"],
    ["leaveDate", "date"],
    // Which documents count is the place's rule (victimNotice.js); checked against it in problems.
    ["variant", "code"],
    ["proofKind", "code"],
    ["proofRequestedOn", "date"],
    ["proofReceivedOn", "date"],
    ["actDate", "date"],
    ["responsibleOnLease", "yesNo"],
    ["refundAmount", "money"],
    ["refundDueDate", "date"],
    ["damagesAmount", "money"],
    ["damagesStatementSentOn", "date"],
    ["collectionsNoticeSentOn", "date"],
    ["notes", "text"],
  ],
  EMAIL_NOTICES: [],
  CUSTOM: [
    ["title", "line"],
    ["effectiveDate", "date"],
    ["body", "text"],
  ],
};

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const ymd = (d) => (d == null ? null : (d instanceof Date ? d.toISOString() : String(d)).slice(0, 10));
const money = (n) => `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const cents = (n) => Math.round(Number(n) * 100) / 100;
// Dates are date-only, read in UTC like the lease's own.
const longDate = (d) => (d ? new Date(`${ymd(d)}T00:00:00Z`).toLocaleDateString("en-US", { timeZone: "UTC", month: "long", day: "numeric", year: "numeric" }) : "________");

// The kind's answers from a request body, merged over the current ones.
// Returns { terms } or { error }.
function normalizeTerms(kind, body = {}, current = {}) {
  const fields = FIELDS[kind];
  if (!fields) return { error: `kind must be one of: ${Object.keys(KINDS).join(", ")}` };
  const terms = { ...current };
  for (const [key, type] of fields) {
    if (body[key] === undefined) continue;
    let v = body[key] === "" ? null : body[key];
    if (v === null) {
      terms[key] = type === "ids" ? [] : null;
      continue;
    }
    if (type === "date") {
      if (!DATE_RE.test(String(v).slice(0, 10)) || Number.isNaN(new Date(String(v).slice(0, 10)).getTime())) return { error: `${key} must be a date` };
      v = String(v).slice(0, 10);
    } else if (type === "money") {
      const n = Number(v);
      if (!Number.isFinite(n) || n <= 0) return { error: "An amount must be more than $0" };
      v = cents(n);
    } else if (type === "yesNo") {
      if (typeof v !== "boolean") return { error: `${key} must be true, false or blank` };
    } else if (type === "shares") {
      // [{ tenantId, percent }]: a percent may be left blank until answered.
      if (!Array.isArray(v) || v.some((s) => !s || typeof s.tenantId !== "string")) return { error: `${key} must be a list of tenants and shares` };
      const out = [];
      for (const s of v) {
        if (out.some((o) => o.tenantId === s.tenantId)) continue;
        const pct = s.percent === "" || s.percent == null ? null : Number(s.percent);
        if (pct != null && (!Number.isFinite(pct) || pct < 0 || pct > 100)) return { error: "Each share must be from 0% to 100%" };
        out.push({ tenantId: s.tenantId, percent: pct == null ? null : Math.round(pct * 100) / 100 });
      }
      v = out;
    } else if (type === "id") {
      if (typeof v !== "string") return { error: `${key} must be an id` };
    } else if (type.startsWith("choice:")) {
      const options = type.slice(7).split(",");
      if (!options.includes(v)) return { error: `${key} must be one of: ${options.join(", ")}` };
    } else if (type === "code") {
      if (typeof v !== "string" || !/^[A-Z][A-Z0-9_]{0,40}$/.test(v)) return { error: `${key} must be one of the listed choices` };
    } else if (type === "ids") {
      if (!Array.isArray(v) || v.some((x) => typeof x !== "string")) return { error: `${key} must be a list` };
      v = [...new Set(v)];
    } else {
      v = String(v).trim() || null;
      if (type === "line" && v && v.length > 120) return { error: "The title can be no longer than 120 characters" };
    }
    terms[key] = v;
  }
  return { terms };
}

// What the addendum still needs before its PDF, for its "N left" count.
const othersStay = (lease, t) => othersWhoStay(lease, t.tenantId).length > 0;

function questionsLeft(kind, t = {}, lease = null) {
  const left = [];
  if (kind === "PET") {
    if (!(t.petIds || []).length) left.push("petIds");
    if (!t.effectiveDate) left.push("effectiveDate");
    for (const k of ["petRent", "petFee", "petDeposit"]) {
      if (t[`${k}Charged`] == null) left.push(`${k}Charged`);
      else if (t[`${k}Charged`] && !t[`${k}Amount`]) left.push(`${k}Amount`);
    }
    if ((t.petFeeCharged || t.petDepositCharged) && !t.paymentDueDate) left.push("paymentDueDate");
  } else if (kind === "TERMINATION") {
    if (!t.endDate) left.push("endDate");
    if (t.feeCharged == null) left.push("feeCharged");
    else if (t.feeCharged) {
      if (!t.feeAmount) left.push("feeAmount");
      if (!t.feeDueDate) left.push("feeDueDate");
    }
  } else if (kind === "EARLY_POSSESSION") {
    if (!t.possessionDate) left.push("possessionDate");
    if (t.rentCharged == null) left.push("rentCharged");
    else if (t.rentCharged) {
      if (!t.rentAmount) left.push("rentAmount");
      if (!t.rentDueDate) left.push("rentDueDate");
    }
  } else if (kind === "REFUND_SPLIT") {
    if (!(t.shares || []).length || t.shares.some((s) => s.percent == null)) left.push("shares");
  } else if (kind === "ADD_TENANT") {
    if (!t.tenantId) left.push("tenantId");
    if (!t.effectiveDate) left.push("effectiveDate");
    if (t.takesOnOwed == null) left.push("takesOnOwed");
    for (const k of ["deposit", "fee"]) {
      if (t[`${k}Charged`] == null) left.push(`${k}Charged`);
      else if (t[`${k}Charged`] && !t[`${k}Amount`]) left.push(`${k}Amount`);
    }
    if ((t.depositCharged || t.feeCharged) && !t.paymentDueDate) left.push("paymentDueDate");
  } else if (kind === "RELEASE_TENANT") {
    if (!t.tenantId) left.push("tenantId");
    if (!t.leaveDate) left.push("leaveDate");
    if (t.released == null) left.push("released");
    if (!t.depositShare) left.push("depositShare");
    else if (t.depositShare === "REFUNDED") {
      if (!t.refundAmount) left.push("refundAmount");
      if (!t.refundDueDate) left.push("refundDueDate");
    }
  } else if (kind === "VICTIM_NOTICE") {
    if (!t.tenantId) left.push("tenantId");
    if (!t.noticeDate) left.push("noticeDate");
    if (!t.leaveDate) left.push("leaveDate");
    if (!t.proofKind) left.push("proofKind");
    else if (t.proofKind === "NOT_YET" && !t.proofRequestedOn && victimRule(lease?.property?.state, t)?.proofLater?.requestDays) left.push("proofRequestedOn");
    // Co-tenant questions once the tenant is picked, only if others stay, and only where the law turns on it.
    if (lease && t.tenantId && othersStay(lease, t) && victimRule(lease.property?.state, t)?.fullDepositIfResponsibleOnLease && !victimRule(lease.property?.state, t)?.allLeave) {
      if (t.responsibleOnLease == null) left.push("responsibleOnLease");
      else if (t.responsibleOnLease === true && victimRule(lease.property?.state, t)?.fullDepositIfResponsibleOnLease) {
        if (!t.refundAmount) left.push("refundAmount");
        if (!t.refundDueDate) left.push("refundDueDate");
      }
    }
  } else if (kind === "CUSTOM") {
    if (!t.effectiveDate) left.push("effectiveDate");
    if (!t.body) left.push("body");
  }
  return left;
}

// The first rent due date on or after a date: a pet addendum's pet rent
// starts with that payment, so no period is split.
function firstDueOnOrAfter(date, dueDay = 1) {
  const d = new Date(`${ymd(date)}T00:00:00Z`);
  const day = dueDay || 1;
  let due = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), day));
  if (due < d) due = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, day));
  return due;
}

// Pet rent limits, each read from its statute first. Colorado: C.R.S.
// 38-12-106(2), read 2026-12-04 from the official C.R.S. 2026 text
// (~/deposit-caps-2026-11-30/CO). Whether the limit is per pet or for the
// tenancy is for the courts; the cautious reading, the tenancy's whole pet
// rent, is checked.
const PET_RENT_LIMITS = {
  CO: (rent) => ({
    limit: cents(Math.max(35, rent * 0.015)),
    why: "Colorado limits pet rent to $35 a month or 1.5% of the monthly rent, whichever is greater. Whether that's for each pet or for the tenancy is for the courts; this checks the cautious reading, all the tenancy's pet rent together.",
  }),
};

// The tenancy's pet rent against the state's limit, or null.
function petRentProblem({ state, lease, totalPetRent }) {
  const rule = PET_RENT_LIMITS[state];
  const rent = lowestRent(lease);
  if (!rule || rent == null || rent <= 0 || !(totalPetRent > 0)) return null;
  const { limit, why } = rule(rent);
  if (totalPetRent <= limit + 0.004) return null;
  return `${why} The pet rent would come to ${money(totalPetRent)} a month, more than ${money(limit)}.`;
}

// Pet rent a signed pet addendum adds, by rent due date.
function addendumPetRent(addendum) {
  const t = addendum.terms || {};
  return addendum.kind === "PET" && t.petRentCharged === true && t.petRentAmount > 0 && t.effectiveDate ? Number(t.petRentAmount) : 0;
}

// Monthly pet rent the signed addenda add for the rent due on `dueDate`.
function addedPetRentOn(lease, dueDate) {
  let total = 0;
  for (const a of lease.addenda || []) {
    if (a.stage !== "SIGNED" || !addendumPetRent(a)) continue;
    if (firstDueOnOrAfter(a.terms.effectiveDate, lease.rentDueDay) <= new Date(dueDate)) total += addendumPetRent(a);
  }
  return cents(total);
}

// A pet addendum's amounts against the state's limits: { refuse, warn } lists.
// `others` are the lease's other signed addenda; `petDepositHeld` the pet
// deposit held on the lease (the Deposits ledger). A pet deposit already
// promised by a signed addendum may already be in the held amount, so the
// larger of the two is counted, then this addendum's.
function petAddendumProblems({ addendum, lease, property, fees = [], petDepositHeld = null, others = [], petCount = 0 }) {
  const out = { refuse: [], warn: [] };
  const t = addendum.terms || {};
  const state = property?.state;
  const signed = others.filter((a) => a.id !== addendum.id && a.stage === "SIGNED" && a.kind === "PET");
  const thisRent = t.petRentCharged === true && t.petRentAmount > 0 ? Number(t.petRentAmount) : 0;
  if (thisRent > 0) {
    const total = cents(Number(lease.petRentAmount || 0) + signed.reduce((n, a) => n + addendumPetRent(a), 0) + thisRent);
    const p = petRentProblem({ state, lease, totalPetRent: total });
    if (p) out.refuse.push(p);
  }
  const thisDeposit = t.petDepositCharged === true && t.petDepositAmount > 0 ? Number(t.petDepositAmount) : 0;
  if (thisDeposit > 0) {
    const promised = signed.reduce((n, a) => n + (a.terms?.petDepositCharged === true ? Number(a.terms.petDepositAmount || 0) : 0), 0);
    const before = Math.max(Number(petDepositHeld || 0), promised);
    const tenants = (lease.leaseTenants || []).map((lt) => lt.tenant);
    const without = depositCapProblem({ lease, property, tenants, petDeposit: before || null, fees, petCount });
    const withIt = depositCapProblem({ lease, property, tenants, petDeposit: cents(before + thisDeposit), fees, petCount });
    if (withIt.refuse && withIt.refuse !== without.refuse) out.refuse.push(withIt.refuse.replace(/This lease's pet deposit of/, "With this addendum, the pet deposit of"));
    else if (withIt.warn && withIt.warn !== without.warn) out.warn.push(withIt.warn);
  }
  // A nonrefundable pet fee, by place (petFees.js): an addendum's comes after
  // the start of the tenancy.
  if (t.petFeeCharged === true) {
    const p = petFeeProblem({ state, atStart: false });
    if (p?.refuse) out.refuse.push(p.refuse);
    else if (p?.warn) out.warn.push(p.warn);
  }
  return out;
}

// An early end date that isn't early, or comes before the lease starts.
function terminationProblem(addendum, lease) {
  const end = addendum.terms?.endDate;
  if (!end) return null;
  if (lease.startDate && end < ymd(lease.startDate)) return "The end date is before the lease starts.";
  const fixedEnd = lease.endDate && lease.leaseType !== "MONTH_TO_MONTH" && lease.status !== "MONTH_TO_MONTH" ? ymd(lease.endDate) : null;
  if (fixedEnd && end >= fixedEnd) return `The lease already ends on ${longDate(fixedEnd)}; an early termination agreement ends it before then.`;
  return null;
}

// Early possession must start before the lease does; a second one would bill twice.
function earlyPossessionProblems(addendum, lease, others = []) {
  const t = addendum.terms || {};
  const refuse = [];
  const warn = [];
  const start = ymd(lease.startDate);
  if (t.possessionDate && start && t.possessionDate >= start) refuse.push(`The lease already starts on ${longDate(start)}; early possession is before that.`);
  if (others.some((o) => o.id !== addendum.id && o.kind === "EARLY_POSSESSION" && o.stage === "SIGNED")) refuse.push("This lease already has a signed early possession agreement. Change that one with your own addendum instead.");
  if (t.rentCharged === true && t.rentDueDate && t.possessionDate && t.rentDueDate > t.possessionDate) warn.push("The rent for the early days is due after the tenants move in. Most landlords collect it, with the deposit, before handing over the keys.");
  return { refuse, warn };
}

// A refund split's shares must be the lease's tenants (not guarantors) and,
// once every share is filled in, add up to 100%.
const splitTenants = (lease) => parties(lease.leaseTenants).filter((lt) => lt.role !== "GUARANTOR");
function refundSplitProblems(addendum, lease) {
  const shares = addendum.terms?.shares || [];
  const out = { refuse: [], warn: [] };
  const onLease = new Set(splitTenants(lease).map((lt) => lt.tenantId));
  if (shares.some((s) => !onLease.has(s.tenantId))) out.refuse.push("Pick tenants on this lease.");
  if (shares.length && shares.every((s) => s.percent != null)) {
    const total = Math.round(shares.reduce((n, s) => n + s.percent, 0) * 100) / 100;
    if (total !== 100) out.refuse.push(`The shares add up to ${total}%; they must add up to 100%.`);
  }
  if (splitTenants(lease).length > 1 && onLease.size && shares.length && [...onLease].some((id) => !shares.some((s) => s.tenantId === id)))
    out.warn.push("Every tenant on the lease signs this agreement, including any who get no share (list them with 0%).");
  return out;
}

// The refund split the latest signed agreement sets, with each tenant's amount
// of `refund` (cents rounded, the last share taking the remainder), or null.
function refundSplit(lease, refund = null) {
  const a = [...(lease.addenda || [])].filter((x) => x.kind === "REFUND_SPLIT" && x.stage === "SIGNED").sort((x, y) => y.number - x.number)[0];
  if (!a) return null;
  const names = new Map((lease.leaseTenants || []).map((lt) => [lt.tenantId, fullName(lt.tenant || {})]));
  const shares = (a.terms?.shares || []).filter((s) => s.percent > 0);
  let left = refund == null ? null : cents(refund);
  const out = shares.map((s, i) => {
    let amount = null;
    if (refund != null) {
      amount = i === shares.length - 1 ? left : cents((refund * s.percent) / 100);
      left = cents(left - amount);
    }
    return { tenantId: s.tenantId, name: names.get(s.tenantId) || "Tenant", percent: s.percent, amount };
  });
  return { addendumId: a.id, number: a.number, signedAt: a.signedAt, shares: out };
}

const fixedEndOf = (lease) => (lease.endDate && lease.leaseType !== "MONTH_TO_MONTH" && lease.status !== "MONTH_TO_MONTH" ? ymd(lease.endDate) : null);

// Adding a tenant. `newTenant` is the picked tenant record (or null), `today` a
// date. `hold` lists what holds the PDF but doesn't stop the draft being saved.
function addTenantProblems({ addendum, lease, property, fees = [], newTenant, others = [], petCount = 0 }) {
  const out = { refuse: [], warn: [], hold: [] };
  const t = addendum.terms || {};
  if (t.tenantId) {
    if (!newTenant || newTenant.deleted || newTenant.propertyId !== lease.propertyId) out.refuse.push("Pick a tenant who applied for this property.");
    else {
      if (parties(lease.leaseTenants).some((lt) => lt.tenantId === t.tenantId)) out.refuse.push(`${fullName(newTenant)} is already on this lease.`);
      else if ((lease.leaseTenants || []).some((lt) => lt.tenantId === t.tenantId)) out.refuse.push(`${fullName(newTenant)} was on this lease before. To bring them back, start a new lease.`);
      if (newTenant.applicationStatus !== "APPROVED") out.hold.push(`A tenant must be approved before joining a lease: approve ${fullName(newTenant)} on the Tenants page first.`);
    }
  }
  const start = ymd(lease.startDate);
  const fixedEnd = fixedEndOf(lease);
  if (t.effectiveDate && start && t.effectiveDate < start) out.refuse.push(`The lease starts on ${longDate(start)}; a tenant joins on or after that.`);
  if (t.effectiveDate && fixedEnd && t.effectiveDate > fixedEnd) out.refuse.push(`The lease ends on ${longDate(fixedEnd)}; a tenant joins before then.`);
  // The added deposit with the lease's own and earlier signed additions,
  // against the place's limit (depositCaps.js).
  const thisDeposit = t.depositCharged === true && t.depositAmount > 0 ? Number(t.depositAmount) : 0;
  if (thisDeposit > 0) {
    const base = lease.securityDepositTaken === false || lease.securityDepositAmount == null ? 0 : Number(lease.securityDepositAmount);
    const added = others.filter((a) => a.id !== addendum.id && a.stage === "SIGNED" && a.kind === "ADD_TENANT" && a.terms?.depositCharged === true).reduce((n, a) => n + Number(a.terms.depositAmount || 0), 0);
    const tenants = [...parties(lease.leaseTenants).map((lt) => lt.tenant), ...(newTenant ? [newTenant] : [])].filter(Boolean);
    const at = (amount) => depositCapProblem({ lease: { ...lease, securityDepositTaken: true, securityDepositAmount: amount }, property, tenants, fees, petCount });
    const without = at(cents(base + added));
    const withIt = at(cents(base + added + thisDeposit));
    const say = (m) => m.replace(/This lease's security deposit of/, "With this addendum, the security deposit of").replace(/This lease's /, "With this addendum, the lease's ");
    if (withIt.refuse && withIt.refuse !== without.refuse) out.refuse.push(say(withIt.refuse));
    else if (withIt.warn && withIt.warn !== without.warn) out.warn.push(say(withIt.warn));
  }
  if (t.feeCharged === true) out.warn.push("Some places limit or bar a fee for adding a tenant or changing a lease; read this place's rule below before charging one.");
  return out;
}

// A tenant leaving. `securityHeld` is the security deposit held (Deposits).
function releaseTenantProblems({ addendum, lease, securityHeld = null }) {
  const out = { refuse: [], warn: [], hold: [] };
  const t = addendum.terms || {};
  const on = parties(lease.leaseTenants).filter((lt) => lt.role !== "GUARANTOR");
  if (t.tenantId) {
    const lt = on.find((x) => x.tenantId === t.tenantId);
    if (!lt) out.refuse.push("Pick a tenant on this lease.");
    else if (lt.leftOn) out.refuse.push(`${fullName(lt.tenant || {})} already left under an earlier addendum.`);
    else if (on.filter((x) => !x.leftOn).length <= 1) out.refuse.push("This is the only tenant on the lease. To end the tenancy, use an agreement to end the lease early or the Move-out card.");
  }
  if (t.leaveDate && lease.startDate && t.leaveDate < ymd(lease.startDate)) out.refuse.push("The leaving date is before the lease starts.");
  if (t.depositShare === "REFUNDED") {
    const held = securityHeld == null ? 0 : Number(securityHeld);
    if (!(held > 0)) out.warn.push("No security deposit is recorded under Deposits held. Record it there first, so the refund comes out of it.");
    else if (t.refundAmount > held + 0.004) out.refuse.push(`The refund of ${money(t.refundAmount)} is more than the ${money(held)} security deposit held.`);
  }
  return out;
}

// A victim protection notice (lib/victimNotice.js): who, when, and the money
// the law allows. Nothing here blocks the tenant's right; it keeps the record
// to what the law permits.
function victimNoticeProblems({ addendum, lease, securityHeld = null }) {
  const out = { refuse: [], warn: [], hold: [] };
  const t = addendum.terms || {};
  const rule = victimRule(lease.property?.state, t);
  if (!rule) {
    out.refuse.push("This place's victim protection rules aren't in the app yet; use the Move-out card's \"Tenant used a legal right\".");
    return out;
  }
  const on = parties(lease.leaseTenants).filter((lt) => lt.role !== "GUARANTOR");
  // Who may give it is checked before recording; once recorded, the tenant has left.
  if (t.tenantId && addendum.stage !== "SIGNED") {
    const lt = on.find((x) => x.tenantId === t.tenantId);
    if (!lt) out.refuse.push("Pick a tenant on this lease.");
    else if (lt.leftOn) out.refuse.push(`${fullName(lt.tenant || {})} already left under an earlier addendum.`);
  }
  const today = new Date().toISOString().slice(0, 10);
  if (t.noticeDate && t.noticeDate > today && addendum.stage !== "SIGNED") out.refuse.push("The notice date can't be in the future.");
  if (t.leaveDate && lease.startDate && t.leaveDate < ymd(lease.startDate)) out.refuse.push("The move-out date is before the lease starts.");
  if (t.variant && !rule.variants?.[t.variant]) out.refuse.push("Pick one of the listed routes.");
  if (t.proofKind && t.proofKind !== "NOT_YET" && !rule.proofs?.[t.proofKind]) out.refuse.push("Pick one of the documents the law lists.");
  if (t.proofKind === "NOT_YET") {
    if (rule.proofLater?.afterLeaveDays) out.warn.push(`The tenant has ${rule.proofLater.afterLeaveDays} days after moving out to get you the document.`);
    else if (rule.proofLater?.requestDays) out.warn.push(`If the tenant hasn't given you one of the documents the law lists, ask for it in writing; they then have ${rule.proofLater.requestDays} days. You may not ask for anything more than one of them.`);
    else if (rule.proofLater?.afterNoticeDays) out.warn.push(`The tenant has ${rule.proofLater.afterNoticeDays} days after the notice to give you one of the documents the law lists.`);
    else if (rule.proofLater?.notRequired) out.warn.push("The law doesn't require the tenant to give you a copy; the notice only has to name it.");
    else if (rule.proofLater) out.warn.push("The law lets the tenant give you the document later if you ask for it; it sets no deadline.");
    else out.warn.push("The law has the tenant give one of the documents it lists with the notice.");
  }
  if (rule.proofWarn?.[t.proofKind]) out.warn.push(rule.proofWarn[t.proofKind]);
  const o = victimOutcome(addendum, lease);
  if (rule.proofLater?.afterLeaveDays && t.proofReceivedOn && o.proofDueBy == null && t.leaveDate && t.proofReceivedOn > addDays(t.leaveDate, rule.proofLater.afterLeaveDays)) out.warn.push(`The document arrived more than ${rule.proofLater.afterLeaveDays} days after the tenant moved out.`);
  if (rule.actDate && t.actDate && o.actBy && t.actDate < o.actBy) out.warn.push(`The law covers abuse in the ${rule.actDate.beforeNotice} days before the notice; this was earlier.`);
  if (o.earliestEnd && t.leaveDate && t.leaveDate < o.earliestEnd) out.warn.push(`${rule.endsText} The earliest is ${longDate(o.earliestEnd)}; the tenant may still move out sooner.`);
  if (o.latestEnd && t.leaveDate && t.leaveDate > o.latestEnd) out.warn.push(`${rule.endsText} The latest is ${longDate(o.latestEnd)}.`);
  if (rule.scope) {
    const term = lease.startDate && lease.endDate ? (new Date(lease.endDate) - new Date(lease.startDate)) / (1000 * 60 * 60 * 24 * 30.44) : null;
    if ((rule.scope.leaseFrom && lease.startDate && ymd(lease.startDate) < rule.scope.leaseFrom) || (rule.scope.maxTermMonths && term != null && term > rule.scope.maxTermMonths + 0.5)) out.warn.push(rule.scope.text);
  }
  if (o.depositToVictim && t.refundAmount) {
    const held = securityHeld == null ? 0 : Number(securityHeld);
    if (!(held > 0)) out.warn.push("No security deposit is recorded under Deposits held. Record it there first, so the refund comes out of it.");
    else if (t.refundAmount > held + 0.004) out.refuse.push(`The refund of ${money(t.refundAmount)} is more than the ${money(held)} security deposit held.`);
  }
  if (t.damagesAmount) {
    const c = rule.charge;
    if (!c) out.refuse.push("The law doesn't let you charge the tenant for ending the lease early.");
    else if (!o.soleTenant && rule.noChargeIfOthersStay) out.refuse.push("Another tenant stays on the lease, so the law doesn't let you collect anything from this tenant for ending early.");
    else if (t.damagesAmount > o.chargeLimit + 0.004) out.refuse.push(`The law allows at most ${c.months === 1 ? "one month's rent" : `${c.months} months' rent`} (${money(o.chargeLimit)}) for ending the lease early.`);
    if (c?.needsClause) out.warn.push("The law allows this only if the lease itself provides for it.");
    if (c?.statementDays) {
      if (!t.damagesStatementSentOn) out.refuse.push("Record when you gave the tenant the written statement of your losses; without it you can't charge anything.");
      else if (o.statementBy && t.damagesStatementSentOn > o.statementBy) out.refuse.push(`The written statement of your losses had to go to the tenant by ${longDate(o.statementBy)}, ${c.statementDays} days after they moved out. Given later, you can't charge anything for the early termination.`);
    }
  }
  return out;
}

// Every problem with an addendum, for the page and before its PDF.
// Oregon (ORS 90.155(1)(d)(C)): signed only after the tenancy begins and the
// tenant has moved in, so it waits for the lease's start date (hold, not refuse).
// Every tenant needs an e-mail address for it to name.
function emailNoticesProblems(addendum, lease) {
  const hold = [];
  const today = new Date().toISOString().slice(0, 10);
  if (lease.property?.state === "OR" && (lease.stage !== "SIGNED" || !lease.startDate || ymd(lease.startDate) > today)) hold.push("Oregon lets this addendum be signed only after the tenancy begins and the tenant has moved in. Lock it for signing once they have.");
  const missing = parties(lease.leaseTenants || []).filter((lt) => lt.role !== "GUARANTOR" && !lt.tenant?.email).map((lt) => fullName(lt.tenant || {}));
  if (missing.length) hold.push(`Add an e-mail address for ${list(missing)} on their tenant page first.`);
  if (!lease.property?.entity?.contactEmail) hold.push("Add the owner's contact e-mail on the owner's page first.");
  return { refuse: [], warn: [], hold };
}

function addendumProblems(ctx) {
  const { addendum, lease } = ctx;
  if (addendum.kind === "VICTIM_NOTICE") return victimNoticeProblems(ctx);
  if (addendum.kind === "ADD_TENANT") return addTenantProblems(ctx);
  if (addendum.kind === "RELEASE_TENANT") return releaseTenantProblems(ctx);
  if (addendum.kind === "PET") return petAddendumProblems(ctx);
  if (addendum.kind === "TERMINATION") {
    const p = terminationProblem(addendum, lease);
    return { refuse: p ? [p] : [], warn: [] };
  }
  if (addendum.kind === "REFUND_SPLIT") return refundSplitProblems(addendum, lease);
  if (addendum.kind === "EARLY_POSSESSION") return earlyPossessionProblems(addendum, lease, ctx.others || []);
  if (addendum.kind === "EMAIL_NOTICES") return emailNoticesProblems(addendum, lease);
  return { refuse: [], warn: [] };
}

const fullName = (t) => [t.firstName, t.lastName].filter(Boolean).join(" ");
const list = (items) => (items.length <= 1 ? items.join("") : items.length === 2 ? items.join(" and ") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`);

function petLine(pet, owner) {
  const kind = (pet.type || "pet").trim();
  const article = /^[aeiou]/i.test(kind) ? "an" : "a";
  const what = `${article} ${kind}${pet.breed ? ` (${pet.breed.trim()})` : ""}`;
  return `${pet.name ? `${pet.name.trim()}, ${what}` : what.charAt(0).toUpperCase() + what.slice(1)}${owner ? `, belonging to ${owner}` : ""}`;
}

// The addendum's text, as it prints and shows on screen. `ctx`: { addendum,
// lease (with property, leaseTenants and their tenants' pets), entity }.
// A victim protection notice's record, for the landlord only (never printed or
// shared): what was received and what the law means for it.
function renderVictimNotice({ addendum, lease }) {
  const t = addendum.terms || {};
  const rule = victimRule(lease.property?.state, t) || {};
  const name = fullName((lease.leaseTenants || []).find((lt) => lt.tenantId === t.tenantId)?.tenant || {}) || "________";
  const o = victimOutcome(addendum, lease) || {};
  const c = rule.charge;
  const others = othersWhoStay(lease, t.tenantId).length > 0;
  const paragraphs = [
    `${name} gave notice on ${longDate(t.noticeDate)} and moves out by ${longDate(t.leaveDate)}.${t.variant && rule.variants?.[t.variant] ? ` Under the law's route for: ${rule.variants[t.variant].label.replace(/^./, (x) => x.toLowerCase())}.` : ""}${t.actDate ? ` Most recent abuse: ${longDate(t.actDate)}.` : ""}`,
    t.proofKind && t.proofKind !== "NOT_YET" ? `Document received${t.proofReceivedOn ? ` on ${longDate(t.proofReceivedOn)}` : ""}: ${String(rule.proofs?.[t.proofKind] || "").replace(/^./, (x) => x.toLowerCase())}.` : t.proofRequestedOn ? `Document asked for in writing on ${longDate(t.proofRequestedOn)}${o.proofDueBy ? `; due by ${longDate(o.proofDueBy)}` : ""}.` : o.proofDueBy ? `Document: not yet received; due by ${longDate(o.proofDueBy)}.` : "Document: not yet received.",
    o.allLeave && others
      ? `The law ends the lease for every tenant, not only ${name}, so the tenancy ends (on the Move-out card). ${rule.endsText || ""}`.trim()
      : o.soleTenant
        ? `No other tenant stays, so the tenancy ends when ${name} moves out. ${rule.endsText || ""}`.trim()
        : `Other tenants stay, and the lease goes on for them. ${name} is released from the lease after moving out.`,
  ];
  if (rule.rentText) paragraphs.push(`${rule.rentText}${o.rentThrough ? ` For this notice: through ${longDate(o.rentThrough)} at most.` : ""}`);
  if (c && (o.soleTenant || !rule.noChargeIfOthersStay)) paragraphs.push(`${c.text}${o.chargeLimit ? ` Here: at most ${money(o.chargeLimit)}${o.statementBy ? `, with the statement given by ${longDate(o.statementBy)}` : ""}${o.dueBy ? `, due by ${longDate(o.dueBy)}` : ""}.` : ""}`);
  else paragraphs.push(rule.noChargeText || `You may not collect anything from ${name} for ending the lease early.`);
  if (o.depositToVictim) paragraphs.push(`The person responsible is also on the lease, so ${name} is presumed to get the full security deposit back, less only what the law lets you keep, settled now: ${t.refundAmount ? money(t.refundAmount) : "$________"} by ${longDate(t.refundDueDate)}.`);
  for (const n of rule.notes || []) paragraphs.push(n);
  if (rule.noAbuseDamage) paragraphs.push(`You may not charge ${name} for damage caused by the abuse.`);
  if (typeof rule.confidential === "string") paragraphs.push(rule.confidential);
  else if (rule.confidential) paragraphs.push("The law limits what you may share about this notice and its documents; keep them, and where the tenant went, confidential.");
  else paragraphs.push(`Keep why ${name} left and where ${name} went to yourself: the app treats it as confidential.`);
  if (t.notes) paragraphs.push(t.notes);
  return { title: `${KINDS.VICTIM_NOTICE.heading} (your record only)`, intro: `Recorded under ${rule.law || "the law"}. This record isn't signed or printed, and nothing in it is shared.`, paragraphs, closing: "", landlord: null, signers: [], address: null };
}

// The place's e-mail notices addendum, its blanks filled from the lease.
function renderEmailNotices({ addendum, lease, entity }) {
  const property = lease.property || {};
  // The place's addendum, or its e-mail notice clause (added to a lease already locked or signed).
  const setup = require("./emailNotices").emailNoticeSetup(property.state);
  const rowId = setup?.addendumId || setup?.clauseIds?.[0];
  const tmpl = rowId ? require("./clauseTemplates").CLAUSE_TEMPLATES.find((t) => t.id === rowId) || null : null;
  const signers = parties(lease.leaseTenants).filter((lt) => lt.role !== "GUARANTOR").map((lt) => ({ name: fullName(lt.tenant || {}), role: lt.role, email: lt.tenant?.email || null }));
  const landlord = entity?.legalName || "Landlord";
  const address = [[property.address1, property.address2].filter(Boolean).join(", "), [property.city, [property.state, property.zip].filter(Boolean).join(" ")].filter(Boolean).join(", ")].filter(Boolean).join(", ");
  const values = {
    landlord_name: entity?.legalName,
    landlord_email: entity?.contactEmail,
    tenant_email: signers.map((s) => s.email).filter(Boolean).join(", ") || null,
    tenant_names: list(signers.map((s) => s.name)),
    property_address: address,
  };
  const body = (tmpl?.bodyText || "________").replace(/\{\{\s*([a-z0-9_]+)\s*\}\}/g, (m, k) => values[k] || "________");
  const title = `Addendum ${addendum.number}: ${tmpl?.title || KINDS.EMAIL_NOTICES.heading}`;
  const intro = `This Addendum ${addendum.number} is to the Residential Lease Agreement between ${landlord} ("Landlord") and ${list(signers.map((s) => s.name)) || "Tenant"} ("Tenant") for ${address || "the Property"}, which ${lease.startDate ? `begins or began on ${longDate(lease.startDate)}` : "is dated below"} (the "Lease"). Each Tenant's e-mail address: ${signers.map((s) => `${s.name}, ${s.email || "________"}`).join("; ")}.`;
  const paragraphs = body.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  return { title, intro, paragraphs, closing: "Except as this Addendum says, the Lease stays the same.", landlord, signers: parties(lease.leaseTenants).filter((lt) => lt.role !== "GUARANTOR").map((lt) => ({ name: fullName(lt.tenant || {}), role: lt.role })), address };
}

function renderAddendum({ addendum, lease, entity, newTenant = null }) {
  if (addendum.kind === "VICTIM_NOTICE") return renderVictimNotice({ addendum, lease });
  if (addendum.kind === "EMAIL_NOTICES") return renderEmailNotices({ addendum, lease, entity });
  const t = addendum.terms || {};
  const property = lease.property || {};
  // Everyone still bound by the lease signs; a joining tenant signs too.
  const signers = parties(lease.leaseTenants).map((lt) => ({ name: fullName(lt.tenant || {}), role: lt.role }));
  const tenants = signers.filter((s) => s.role !== "GUARANTOR").map((s) => s.name);
  const joining = addendum.kind === "ADD_TENANT" ? (newTenant ? fullName(newTenant) : "________") : null;
  if (joining && newTenant) signers.push({ name: joining, role: "NEW_TENANT" });
  const leaving = addendum.kind === "RELEASE_TENANT" ? fullName((lease.leaseTenants || []).find((lt) => lt.tenantId === t.tenantId)?.tenant || {}) || "________" : null;
  const landlord = entity?.legalName || "Landlord";
  const address = [[property.address1, property.address2].filter(Boolean).join(", "), [property.city, [property.state, property.zip].filter(Boolean).join(" ")].filter(Boolean).join(", ")].filter(Boolean).join(", ");
  const heading = addendum.kind === "CUSTOM" && t.title ? t.title : KINDS[addendum.kind].heading;
  const title = `Addendum ${addendum.number}: ${heading}`;
  const intro = [
    `This Addendum ${addendum.number} changes the Residential Lease Agreement between ${landlord} ("Landlord") and ${list(tenants) || "Tenant"} ("Tenant") for ${address || "the Property"}, which began on ${longDate(lease.startDate)} (the "Lease").`,
    ["TERMINATION", "REFUND_SPLIT", "EARLY_POSSESSION", "RELEASE_TENANT"].includes(addendum.kind)
      ? "It takes effect when Landlord and every Tenant have signed it."
      : addendum.kind === "ADD_TENANT"
        ? `It takes effect on ${longDate(t.effectiveDate)}, once Landlord, every Tenant and ${joining} have signed it.`
        : `It takes effect on ${longDate(t.effectiveDate)}.`,
  ].join(" ");

  const paragraphs = [];
  if (addendum.kind === "PET") {
    const pets = [];
    for (const lt of lease.leaseTenants || []) for (const p of lt.tenant?.pets || []) if ((t.petIds || []).includes(p.id)) pets.push(petLine(p, fullName(lt.tenant)));
    paragraphs.push(`Landlord approves ${pets.length === 1 ? "this pet" : "these pets"} to live at the Property with Tenant from ${longDate(t.effectiveDate)}: ${pets.length ? list(pets) : "________"}.`);
    const startDue = t.effectiveDate ? firstDueOnOrAfter(t.effectiveDate, lease.rentDueDay) : null;
    paragraphs.push(
      t.petRentCharged === true
        ? `Starting with the rent due on ${longDate(startDue)}, Tenant will pay pet rent of ${t.petRentAmount ? money(t.petRentAmount) : "$________"} a month for the pets this Addendum approves, with the rent and in addition to any pet rent the Lease already requires.`
        : t.petRentCharged === false ? "No pet rent is charged for the pets this Addendum approves." : "Pet rent: ________",
    );
    paragraphs.push(
      t.petFeeCharged === true
        ? `Tenant will pay Landlord a one-time, nonrefundable pet fee of ${t.petFeeAmount ? money(t.petFeeAmount) : "$________"} by ${longDate(t.paymentDueDate)}.`
        : t.petFeeCharged === false ? "No pet fee is charged." : "Pet fee: ________",
    );
    paragraphs.push(
      t.petDepositCharged === true
        ? `Tenant will pay Landlord an additional pet deposit of ${t.petDepositAmount ? money(t.petDepositAmount) : "$________"} by ${longDate(t.paymentDueDate)}. It is refundable, and Landlord will hold, apply and return it as the Lease and the law provide for security deposits.`
        : t.petDepositCharged === false ? "No additional pet deposit is charged." : "Pet deposit: ________",
    );
    paragraphs.push("The Lease's terms about pets apply to the pets this Addendum approves, including Tenant's responsibility for any damage, waste or disturbance they cause.");
    if (t.otherTerms) paragraphs.push(...t.otherTerms.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean));
  } else if (addendum.kind === "TERMINATION") {
    const fixedEnd = lease.endDate && lease.leaseType !== "MONTH_TO_MONTH" && lease.status !== "MONTH_TO_MONTH" ? lease.endDate : null;
    paragraphs.push(`Landlord and Tenant agree to end the Lease early, on ${longDate(t.endDate)} (the "End Date")${fixedEnd ? `, instead of ${longDate(fixedEnd)}` : ""}.`);
    paragraphs.push("By the End Date, Tenant will move out, remove all of Tenant's belongings and return all keys and access devices to Landlord.");
    paragraphs.push("Tenant will pay rent and the Lease's other charges through the End Date. As long as Tenant moves out by the End Date, Tenant owes no rent for any period after it.");
    paragraphs.push(
      t.feeCharged === true
        ? `Tenant will pay Landlord an early termination fee of ${t.feeAmount ? money(t.feeAmount) : "$________"} by ${longDate(t.feeDueDate)}.`
        : t.feeCharged === false ? "No early termination fee is charged." : "Early termination fee: ________",
    );
    paragraphs.push("The security deposit will be handled as the Lease and the law provide after Tenant moves out. This Addendum doesn't release Landlord or Tenant from anything owed under the Lease through the End Date, including damage beyond normal wear and tear.");
    if (t.otherTerms) paragraphs.push(...t.otherTerms.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean));
  } else if (addendum.kind === "EARLY_POSSESSION") {
    paragraphs.push(`Landlord will give Tenant possession of the Property on ${longDate(t.possessionDate)} (the "Possession Date"), before the Lease's start date of ${longDate(lease.startDate)}.`);
    paragraphs.push("From the Possession Date until the Lease starts, Tenant's use of the Property is governed by all of the Lease's terms, as if the Lease had begun, except for the rent this Addendum sets for that period. The Lease's Term, its end date and the rent due under it do not change.");
    paragraphs.push(
      t.rentCharged === true
        ? `For the period from the Possession Date to the day before the Lease starts, Tenant will pay rent of ${t.rentAmount ? money(t.rentAmount) : "$________"}, due by ${longDate(t.rentDueDate)}.`
        : t.rentCharged === false ? "No rent is charged for the period from the Possession Date to the day before the Lease starts." : "Rent for the early period: ________",
    );
    paragraphs.push("The condition of the Property on the Possession Date is its move-in condition under the Lease.");
    if (t.otherTerms) paragraphs.push(...t.otherTerms.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean));
  } else if (addendum.kind === "ADD_TENANT") {
    paragraphs.push(`From ${longDate(t.effectiveDate)} (the "Joining Date"), ${joining} becomes a Tenant under the Lease, with the same rights and duties as every other Tenant, and agrees to every term of the Lease and its earlier addenda. Each existing Tenant stays bound by the Lease as before.`);
    paragraphs.push(
      t.takesOnOwed === true
        ? `${joining} is also responsible, with the other Tenants, for rent, charges and damage owed under the Lease from before the Joining Date.`
        : t.takesOnOwed === false
          ? `${joining} is not responsible for rent, charges or damage owed under the Lease from before the Joining Date; the other Tenants remain responsible for them.`
          : "Amounts owed from before the Joining Date: ________",
    );
    paragraphs.push(
      t.depositCharged === true
        ? `${joining} will pay Landlord an additional security deposit of ${t.depositAmount ? money(t.depositAmount) : "$________"} by ${longDate(t.paymentDueDate)}. Landlord will hold, apply and return it with the security deposit under the Lease and the law.`
        : t.depositCharged === false ? "No additional security deposit is charged. The security deposit held under the Lease stays as it is and covers every Tenant." : "Additional security deposit: ________",
    );
    paragraphs.push(
      t.feeCharged === true
        ? `${joining} will pay Landlord a one-time fee of ${t.feeAmount ? money(t.feeAmount) : "$________"} for this change by ${longDate(t.paymentDueDate)}.`
        : t.feeCharged === false ? "No fee is charged for this change." : "Fee for this change: ________",
    );
    if (t.otherTerms) paragraphs.push(...t.otherTerms.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean));
  } else if (addendum.kind === "RELEASE_TENANT") {
    const staying = signers.filter((s) => s.role !== "GUARANTOR" && s.name !== leaving).map((s) => s.name);
    paragraphs.push(`${leaving} will move out of the Property by ${longDate(t.leaveDate)} (the "Leaving Date"). ${list(staying) || "The other Tenants"} will stay, and the Lease stays in effect for ${staying.length === 1 ? "that Tenant" : "them"}, including the full rent.`);
    paragraphs.push(
      t.released === true
        ? `From the Leaving Date, Landlord releases ${leaving} from the Lease: ${leaving} is no longer a Tenant and owes nothing under the Lease for any period after the Leaving Date. ${leaving} remains responsible, with the other Tenants, for everything owed under the Lease through the Leaving Date, including damage caused by then.`
        : t.released === false
          ? `${leaving} is not released: ${leaving} remains a Tenant under the Lease, responsible with the other Tenants for all of it, through the end of its Term, after moving out.`
          : "Release: ________",
    );
    paragraphs.push(
      t.depositShare === "REFUNDED"
        ? `Landlord will refund ${t.refundAmount ? money(t.refundAmount) : "$________"} of the security deposit to ${leaving} by ${longDate(t.refundDueDate)}. The rest of the security deposit stays with Landlord under the Lease until the tenancy ends, for the Tenants then on the Lease, and ${leaving} has no further claim to it.`
        : t.depositShare === "STAYS"
          ? `The security deposit stays with Landlord under the Lease until the tenancy ends, and is returned as the Lease and the law provide to the Tenants then on the Lease. Any repayment of ${leaving}'s share of it is between ${leaving} and the remaining Tenants.`
          : "Security deposit: ________",
    );
    if (t.otherTerms) paragraphs.push(...t.otherTerms.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean));
  } else if (addendum.kind === "REFUND_SPLIT") {
    const names = new Map((lease.leaseTenants || []).map((lt) => [lt.tenantId, fullName(lt.tenant || {})]));
    const shares = (t.shares || []).map((s) => `${names.get(s.tenantId) || "________"}: ${s.percent == null ? "____" : s.percent}%`);
    paragraphs.push(`Landlord and every Tenant agree that whatever part of the security deposit, any pet deposit and any interest on them is owed back to Tenant when the tenancy ends will be paid to each Tenant separately, in these shares: ${shares.length ? list(shares) : "________"}.`);
    paragraphs.push("The shares are of the amount owed back after the deductions the Lease and the law allow; they don't change what may be deducted, or each Tenant's responsibility under the Lease.");
    paragraphs.push("Each Tenant's share will be paid to that Tenant, at the forwarding address or by the method that Tenant gives Landlord in writing. Paying each Tenant that Tenant's share satisfies Landlord's obligation to return the deposit to all of them, and Landlord may send the itemized statement to each Tenant.");
    paragraphs.push("This Addendum replaces any term of the Lease about paying the deposit refund in one payment to all Tenants.");
    if (t.otherTerms) paragraphs.push(...t.otherTerms.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean));
  } else {
    paragraphs.push(...(t.body || "________").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean));
  }
  const closing =
    addendum.kind === "TERMINATION"
      ? "Except as this Addendum says, the Lease stays in effect through the End Date. Where this Addendum and the Lease differ, this Addendum controls."
      : "Except as this Addendum says, the Lease stays the same. Where this Addendum and the Lease differ, this Addendum controls.";
  return { title, intro, paragraphs, closing, landlord, signers, address };
}

// A signed termination agreement on the Move-out card: the reason, the date
// it was signed and its end date. An existing move-out with another reason
// is left alone (the card notes the agreement). Returns the fields, or null.
function terminationMoveOut(addendum, moveOut, signedOn) {
  if (addendum.kind !== "TERMINATION" || !addendum.terms?.endDate) return null;
  if (moveOut?.reason && moveOut.reason !== "EARLY_AGREEMENT") return null;
  return {
    reason: "EARLY_AGREEMENT",
    noticeGivenOn: new Date(`${ymd(signedOn)}T00:00:00Z`),
    tenancyEndsOn: new Date(`${addendum.terms.endDate}T00:00:00Z`),
    addendumId: addendum.id,
  };
}

// A recorded victim protection notice from the only tenant on the Move-out
// card: "Tenant used a legal right", the notice date and the move-out date.
// An existing move-out with another reason is left alone. Returns the fields, or null.
function victimMoveOut(addendum, lease, moveOut) {
  const t = addendum.terms || {};
  if (addendum.kind !== "VICTIM_NOTICE" || !t.leaveDate || !t.noticeDate) return null;
  if (!victimOutcome(addendum, lease)?.soleTenant) return null;
  if (moveOut?.reason && moveOut.reason !== "TENANT_LEGAL_RIGHT") return null;
  return {
    reason: "TENANT_LEGAL_RIGHT",
    legalRight: "VICTIM",
    noticeGivenBy: "TENANT",
    noticeGivenOn: new Date(`${t.noticeDate}T00:00:00Z`),
    tenancyEndsOn: new Date(`${t.leaveDate}T00:00:00Z`),
    // The most rent the law allows, when it isn't simply the move-out date.
    ...(() => {
      const through = victimOutcome(addendum, lease)?.rentThrough;
      return through && through !== t.leaveDate ? { rentChargedThrough: new Date(`${through}T00:00:00Z`), rentChargedThroughNote: `The most the law allows (${victimRule(lease.property?.state, t)?.law})` } : {};
    })(),
    addendumId: addendum.id,
  };
}

// What signing an add or leave addendum does to the lease's tenant rows:
// { create } or { update: { where, data } }, or null.
function tenantChange(addendum, lease) {
  const t = addendum.terms || {};
  const at = (d) => new Date(`${d}T00:00:00Z`);
  if (addendum.kind === "ADD_TENANT" && t.tenantId && t.effectiveDate) {
    if ((lease.leaseTenants || []).some((lt) => lt.tenantId === t.tenantId)) return null;
    return { create: { leaseId: lease.id, tenantId: t.tenantId, role: "CO_TENANT", addedOn: at(t.effectiveDate), addedByAddendumId: addendum.id } };
  }
  if (addendum.kind === "RELEASE_TENANT" && t.tenantId && t.leaveDate) {
    const lt = (lease.leaseTenants || []).find((x) => x.tenantId === t.tenantId);
    if (!lt) return null;
    return { update: { where: { id: lt.id }, data: { leftOn: at(t.leaveDate), released: t.released === true, leftByAddendumId: addendum.id } } };
  }
  // The law releases the tenant after they move out while others stay. The
  // only tenant stays on the record: the Move-out card ends the tenancy, and
  // the Settlement card is theirs.
  if (addendum.kind === "VICTIM_NOTICE" && t.tenantId && t.leaveDate && othersWhoStay(lease, t.tenantId).length && !victimRule(lease.property?.state)?.allLeave) {
    const lt = (lease.leaseTenants || []).find((x) => x.tenantId === t.tenantId);
    if (!lt) return null;
    return { update: { where: { id: lt.id }, data: { leftOn: at(t.leaveDate), released: true, leftByAddendumId: addendum.id } } };
  }
  return null;
}

// A recorded victim protection notice's charge for losses from ending early,
// for the Settlement card's "Add charge": only the only tenant's, within the
// limit, with the written statement given in time.
function victimCharge(addendum, lease) {
  const t = addendum.terms || {};
  if (addendum.kind !== "VICTIM_NOTICE" || addendum.stage !== "SIGNED" || !(t.damagesAmount > 0)) return null;
  if (victimNoticeProblems({ addendum, lease }).refuse.length) return null;
  return { addendumId: addendum.id, description: "Losses from ending the lease early", amount: Number(t.damagesAmount), dueDate: victimOutcome(addendum, lease)?.dueBy || null, from: "from the tenant's victim protection notice" };
}

// Before a victim notice's charge goes to collections (Colorado: written notice
// N days before, C.R.S. 38-12-402(2)(d)): a warning for the Settlement card,
// or null. Everything warns, nothing blocks.
function victimCollectionsWarning(lease, settlement) {
  const ids = new Set((settlement?.charges || []).map((c) => c.addendumId).filter(Boolean));
  for (const a of lease.addenda || []) {
    if (a.kind !== "VICTIM_NOTICE" || !ids.has(a.id)) continue;
    const rule = victimRule(lease.property?.state, a.terms);
    if (!rule?.collectionsNoticeDays) continue;
    const sent = a.terms?.collectionsNoticeSentOn;
    if (!sent) return `The law (${rule.law}) bars sending the charge for ending early to a collection agency without ${rule.collectionsNoticeDays} days' written notice to the tenant. Record when you gave it on the tenant's notice record (Move-out or Addenda card).`;
    const from = addDays(sent, rule.collectionsNoticeDays);
    const today = new Date().toISOString().slice(0, 10);
    if (today < from) return `The written notice was given ${longDate(sent)}; the law (${rule.law}) lets the charge for ending early go to a collection agency from ${longDate(from)}.`;
  }
  return null;
}

// A signed termination agreement's fee, for the Settlement card's "Add charge".
function terminationFee(addendum) {
  const t = addendum.terms || {};
  if (addendum.kind !== "TERMINATION" || addendum.stage !== "SIGNED" || t.feeCharged !== true || !(t.feeAmount > 0)) return null;
  return { addendumId: addendum.id, description: `Early termination fee (Addendum ${addendum.number})`, amount: Number(t.feeAmount), dueDate: t.feeDueDate || null, from: "from the signed termination agreement" };
}

// A signed early possession agreement's rent, for Rent Tracker: its own row
// before the lease's first (or added to the row of the month it's due in).
function earlyPossessionRent(lease) {
  const a = (lease.addenda || []).find((x) => x.kind === "EARLY_POSSESSION" && x.stage === "SIGNED");
  const t = a?.terms || {};
  if (!a || !t.possessionDate) return null;
  return {
    addendumId: a.id,
    number: a.number,
    from: t.possessionDate,
    amount: t.rentCharged === true && t.rentAmount > 0 ? Number(t.rentAmount) : 0,
    dueDate: t.rentDueDate || t.possessionDate,
  };
}

// What a signed addendum changed, for the lease page: "Changed by Addendum N, effective [date]".
function addendumEffects(addendum, lease) {
  if (addendum.stage !== "SIGNED") return [];
  const t = addendum.terms || {};
  const effects = [];
  if (addendumPetRent(addendum)) effects.push({ term: "petRent", amount: Number(t.petRentAmount), from: ymd(firstDueOnOrAfter(t.effectiveDate, lease.rentDueDay)) });
  if (addendum.kind === "PET" && t.petDepositCharged === true && t.petDepositAmount > 0) effects.push({ term: "petDeposit", amount: Number(t.petDepositAmount), from: t.paymentDueDate || t.effectiveDate });
  if (addendum.kind === "PET" && t.petFeeCharged === true && t.petFeeAmount > 0) effects.push({ term: "petFee", amount: Number(t.petFeeAmount), from: t.paymentDueDate || t.effectiveDate });
  if (addendum.kind === "TERMINATION" && t.endDate) effects.push({ term: "endDate", date: t.endDate });
  if (addendum.kind === "EARLY_POSSESSION" && t.possessionDate) effects.push({ term: "possessionDate", date: t.possessionDate });
  if (addendum.kind === "ADD_TENANT" && t.tenantId) effects.push({ term: "tenantAdded", tenantId: t.tenantId, date: t.effectiveDate });
  if (addendum.kind === "ADD_TENANT" && t.depositCharged === true && t.depositAmount > 0) effects.push({ term: "securityDeposit", amount: Number(t.depositAmount), from: t.paymentDueDate || t.effectiveDate });
  if (addendum.kind === "ADD_TENANT" && t.feeCharged === true && t.feeAmount > 0) effects.push({ term: "changeFee", amount: Number(t.feeAmount), from: t.paymentDueDate || t.effectiveDate });
  if (addendum.kind === "RELEASE_TENANT" && t.tenantId) effects.push({ term: "tenantLeft", tenantId: t.tenantId, date: t.leaveDate, released: t.released === true });
  if (addendum.kind === "RELEASE_TENANT" && t.depositShare === "REFUNDED" && t.refundAmount > 0) effects.push({ term: "depositRefund", amount: Number(t.refundAmount), from: t.refundDueDate });
  if (addendum.kind === "VICTIM_NOTICE" && t.tenantId) {
    const o = victimOutcome(addendum, lease) || {};
    effects.push({ term: "tenantLeft", tenantId: t.tenantId, date: t.leaveDate, released: true, byLaw: true, soleTenant: o.soleTenant });
    if (o.soleTenant) effects.push({ term: "victimChargeLimit", amount: o.chargeLimit, statementBy: o.statementBy, dueBy: o.dueBy });
    else effects.push({ term: "victimNoCharge", tenantId: t.tenantId });
    if (o.proofDueBy && t.proofKind === "NOT_YET") effects.push({ term: "victimProofDue", date: o.proofDueBy });
    if (o.depositToVictim && t.refundAmount > 0) effects.push({ term: "depositRefund", amount: Number(t.refundAmount), from: t.refundDueDate });
  }
  return effects;
}

module.exports = {
  KINDS,
  kindsFor,
  victimOnMoveOut,
  FIELDS,
  normalizeTerms,
  questionsLeft,
  firstDueOnOrAfter,
  petRentProblem,
  addedPetRentOn,
  addendumProblems,
  renderAddendum,
  terminationMoveOut,
  terminationFee,
  victimMoveOut,
  victimCharge,
  victimCollectionsWarning,
  victimNoticeProblems,
  addendumEffects,
  earlyPossessionRent,
  refundSplit,
  tenantChange,
};
