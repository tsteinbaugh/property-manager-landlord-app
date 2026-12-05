// Addenda to a signed lease (Taylor, 2026-11-29 and 2026-12-04). A signed
// lease never changes; a change after signing is an addendum with its own
// draft, lock for signing and signed copy. The first kinds: a pet approved
// after signing (the Pets clause says a later pet needs written approval,
// with any pet rent, fee or deposit stated in that writing), an agreement to
// end the lease early, and the landlord's own text. Adding or removing a
// tenant waits on research (backlog).
//
// Once signed, an addendum's terms reach the app's records from its date
// (Taylor, 2026-12-04): a pet addendum's pet rent in Rent Tracker, a
// termination agreement on the Move-out card and its fee on the Settlement
// card. Drafts and addenda out for signing change nothing.

const { depositCapProblem, lowestRent } = require("./depositCaps");
const { petFeeProblem } = require("./petFees");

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
};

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
function questionsLeft(kind, t = {}) {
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
const splitTenants = (lease) => (lease.leaseTenants || []).filter((lt) => lt.role !== "GUARANTOR");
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

// Every problem with an addendum, for the page and before its PDF.
function addendumProblems(ctx) {
  const { addendum, lease } = ctx;
  if (addendum.kind === "PET") return petAddendumProblems(ctx);
  if (addendum.kind === "TERMINATION") {
    const p = terminationProblem(addendum, lease);
    return { refuse: p ? [p] : [], warn: [] };
  }
  if (addendum.kind === "REFUND_SPLIT") return refundSplitProblems(addendum, lease);
  if (addendum.kind === "EARLY_POSSESSION") return earlyPossessionProblems(addendum, lease, ctx.others || []);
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
function renderAddendum({ addendum, lease, entity }) {
  const t = addendum.terms || {};
  const property = lease.property || {};
  const signers = (lease.leaseTenants || []).map((lt) => ({ name: fullName(lt.tenant || {}), role: lt.role }));
  const tenants = signers.filter((s) => s.role !== "GUARANTOR").map((s) => s.name);
  const landlord = entity?.legalName || "Landlord";
  const address = [[property.address1, property.address2].filter(Boolean).join(", "), [property.city, [property.state, property.zip].filter(Boolean).join(" ")].filter(Boolean).join(", ")].filter(Boolean).join(", ");
  const heading = addendum.kind === "CUSTOM" && t.title ? t.title : KINDS[addendum.kind].heading;
  const title = `Addendum ${addendum.number}: ${heading}`;
  const intro = [
    `This Addendum ${addendum.number} changes the Residential Lease Agreement between ${landlord} ("Landlord") and ${list(tenants) || "Tenant"} ("Tenant") for ${address || "the Property"}, which began on ${longDate(lease.startDate)} (the "Lease").`,
    ["TERMINATION", "REFUND_SPLIT", "EARLY_POSSESSION"].includes(addendum.kind) ? "It takes effect when Landlord and every Tenant have signed it." : `It takes effect on ${longDate(t.effectiveDate)}.`,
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

// A signed termination agreement's fee, for the Settlement card's "Add charge".
function terminationFee(addendum) {
  const t = addendum.terms || {};
  if (addendum.kind !== "TERMINATION" || addendum.stage !== "SIGNED" || t.feeCharged !== true || !(t.feeAmount > 0)) return null;
  return { addendumId: addendum.id, description: `Early termination fee (Addendum ${addendum.number})`, amount: Number(t.feeAmount), dueDate: t.feeDueDate || null };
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
  return effects;
}

module.exports = {
  KINDS,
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
  addendumEffects,
  earlyPossessionRent,
  refundSplit,
};
