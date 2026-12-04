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

const KINDS = {
  PET: { label: "Pet approved after signing", heading: "Pet Addendum" },
  TERMINATION: { label: "Agreement to end the lease early", heading: "Early Termination Agreement" },
  CUSTOM: { label: "Your own addendum", heading: "Addendum" },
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
  // Colorado's pet deposit must be refundable (C.R.S. 38-12-106(1)); the
  // statute doesn't name a one-time pet fee, but a charge for letting the pet
  // live there risks being read as a deposit that isn't refunded.
  if (state === "CO" && t.petFeeCharged === true) {
    out.warn.push("Colorado requires a pet deposit to be refundable and caps it at $300. A nonrefundable pet fee charged for letting the pet live there risks being treated as a pet deposit that wasn't refunded.");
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

// Every problem with an addendum, for the page and before its PDF.
function addendumProblems(ctx) {
  const { addendum, lease } = ctx;
  if (addendum.kind === "PET") return petAddendumProblems(ctx);
  if (addendum.kind === "TERMINATION") {
    const p = terminationProblem(addendum, lease);
    return { refuse: p ? [p] : [], warn: [] };
  }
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
    addendum.kind === "TERMINATION" ? "It takes effect when Landlord and every Tenant have signed it." : `It takes effect on ${longDate(t.effectiveDate)}.`,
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

// What a signed addendum changed, for the lease page: "Changed by Addendum N, effective [date]".
function addendumEffects(addendum, lease) {
  if (addendum.stage !== "SIGNED") return [];
  const t = addendum.terms || {};
  const effects = [];
  if (addendumPetRent(addendum)) effects.push({ term: "petRent", amount: Number(t.petRentAmount), from: ymd(firstDueOnOrAfter(t.effectiveDate, lease.rentDueDay)) });
  if (addendum.kind === "PET" && t.petDepositCharged === true && t.petDepositAmount > 0) effects.push({ term: "petDeposit", amount: Number(t.petDepositAmount), from: t.paymentDueDate || t.effectiveDate });
  if (addendum.kind === "PET" && t.petFeeCharged === true && t.petFeeAmount > 0) effects.push({ term: "petFee", amount: Number(t.petFeeAmount), from: t.paymentDueDate || t.effectiveDate });
  if (addendum.kind === "TERMINATION" && t.endDate) effects.push({ term: "endDate", date: t.endDate });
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
};
