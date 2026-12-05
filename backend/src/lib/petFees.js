// A one-time nonrefundable pet fee, by place (2026-12-04). Pet deposits are
// checked in depositCaps.js and pet rent in addenda.js (PET_RENT_LIMITS);
// this is the third pet charge. Each place's rule comes from its VERIFIED
// pet fee row; every refusal was read against the statute itself:
//   CA Civ. Code 1950.5(b), (n); OR ORS 90.302(1); NY Real Prop. Law
//   238-a(1)(a); CT Gen. Stat. 47a-4d(b); MA G.L. c. 186, 15B(1)(b);
//   HI HRS 521-44(b); GU 21 GCA 48201; ME 14 M.R.S. 6022-A(1).
// `when`: "any" applies to a fee charged at any time (the lease or a later
// pet addendum); "start" only to one due at or before the start of the
// tenancy, which those statutes bar and a later addendum isn't.
// `level`: refuse where no reading allows the fee; warn where the row's
// cautious course avoids it, or where the law allows it on a condition the
// app can't check.

const { feeUpfrontProblem } = require("./upfrontFees");

const PET_FEE_RULES = {
  CA: { when: "any", level: "refuse", why: "California counts every fee for a pet, at the start or later, as security that can't be nonrefundable (Civ. Code § 1950.5(b), (n)). Take a refundable pet deposit within the deposit limit, or pet rent, instead." },
  OR: { when: "any", level: "refuse", why: "Oregon allows only the fees its statute lists, and a pet fee isn't one (ORS 90.302(1)). Take a refundable pet deposit, or pet rent, instead." },
  NY: { when: "start", level: "refuse", why: "New York bars any fee at or before the start of a tenancy other than background and credit checks (Real Prop. Law § 238-a(1)(a)). Take a refundable pet deposit within the one-month limit, or pet rent, instead." },
  CT: { when: "start", level: "refuse", why: "Connecticut bars any fee at or before the start of a tenancy other than the security deposit, the first month's rent, a key or special-equipment deposit and the screening report fee (Gen. Stat. § 47a-4d(b)). Take any pet deposit as part of the security deposit, or pet rent, instead." },
  MA: { when: "start", level: "refuse", why: "Massachusetts allows only the first and last month's rent, a security deposit of no more than the first month's rent and the cost of a lock and key at or before the start of a tenancy (G.L. c. 186, § 15B(1)(b))." },
  HI: { when: "start", level: "refuse", why: "Hawaii allows only the first month's rent and the security deposit (with any pet deposit) at the beginning of a rental agreement (HRS § 521-44(b))." },
  GU: { when: "start", level: "refuse", why: "Guam allows only the first month's rent and the security deposit (with any pet deposit) when a lease begins (21 GCA § 48201)." },
  ME: { when: "start", level: "refuse", why: "Maine allows only the first full month's rent, the security deposit and properly disclosed recurring fees when a tenancy begins (14 M.R.S. § 6022-A(1)). A monthly pet charge, disclosed, is allowed." },
  CO: { when: "any", level: "warn", why: "Colorado requires a pet deposit to be refundable and caps it at $300. The statute doesn't name a one-time pet fee, but a nonrefundable charge for letting the pet live there risks being treated as a pet deposit that wasn't refunded." },
  KS: { when: "any", level: "warn", why: "Kansas counts any sum the tenant must pay to move in and may forfeit, however it's labeled, as a security deposit. A nonrefundable pet fee risks being one: the cautious course is a refundable pet deposit within the half-month pet allowance, or pet rent." },
  NH: { when: "any", level: "warn", why: "New Hampshire counts all money beyond the monthly rent, paid for any purpose, as a security deposit, which is returned under the deposit rules, so a nonrefundable pet fee isn't allowed. The deposit law doesn't cover someone renting a single-family home who owns no other rental property, or renting in an owner-occupied building of five units or fewer (except a unit with someone 60 or older)." },
  NV: { when: "any", level: "warn", why: "Nevada counts any fee used for damage or cleaning as a security deposit, so a nonrefundable pet fee is lawful only as a reasonable cleaning charge." },
  MT: { when: "any", level: "warn", why: "Montana presumes a fee for cleaning and damages, however it's labeled, is a security deposit, which must be refundable. A pet fee for anything else should say what it pays for." },
  MD: { when: "start", level: "warn", why: "Maryland bars requiring more than the security deposit and the first month's rent to start the lease. Whether a nonrefundable pet fee counts is unsettled, so the cautious course is not to require one to move in." },
  DE: { when: "any", level: "warn", why: "Delaware bars a nonrefundable fee as a condition of occupancy, except an optional fee for actual services. Whether a pet fee fits is unsettled, so the cautious course is a refundable pet deposit." },
  DC: { when: "any", level: "warn", why: "In D.C. a one-time pet charge paid as a condition of the tenancy risks being treated as a returnable security deposit. The cautious course is a refundable pet deposit, or pet rent." },
  NE: { when: "any", level: "warn", why: "Nebraska doesn't say whether a one-time nonrefundable pet fee is security that must be returned; that's for the courts. The cautious course is a refundable pet deposit within the quarter-month allowance, or pet rent." },
  ND: { when: "any", level: "warn", why: "North Dakota counts money held as security, however it's labeled, as a deposit, with treble damages for one withheld without reason. A nonrefundable pet fee invites that argument: the cautious course is a pet deposit, or pet rent." },
  AK: { when: "any", level: "warn", why: "Alaska treats money held as security for pet damage as a deposit whatever it's called, so treat a pet fee as refundable (where the rent is $2,000 a month or less)." },
};

// Conditions on a pet fee the law does allow, as reminders.
const PET_FEE_CONDITIONS = {
  AZ: "Arizona allows a nonrefundable fee only if its purpose is stated in writing: say what the pet fee pays for.",
  WY: "Wyoming requires the lease to say the fee is nonrefundable and a separate written notice saying so when you take it.",
};

// The rule for a nonrefundable pet fee in `state`, charged at the start of
// the tenancy (`atStart`) or later: { refuse } or { warn }, or null.
function petFeeProblem({ state, atStart }) {
  const rule = PET_FEE_RULES[state];
  if (rule && (rule.when === "any" || atStart)) return { [rule.level]: rule.why };
  if (PET_FEE_CONDITIONS[state]) return { warn: PET_FEE_CONDITIONS[state] };
  return null;
}

// A one-time fee on the Fees card that is for a pet, by its name.
const PET_WORDS = /\b(pet|pets|animal|animals|dog|dogs|cat|cats)\b/i;
const isPetFee = (fee) => PET_WORDS.test(fee?.name || "");
const atStartDue = (due) => due === "SIGNING" || due === "MOVE_IN";

// A Fees card fee against the rules: a one-time nonrefundable fee for a pet.
function feePetProblem(fee, state) {
  if (!fee || fee.frequency !== "ONE_TIME" || fee.refundable !== false || !isPetFee(fee)) return null;
  const p = petFeeProblem({ state, atStart: atStartDue(fee.due) });
  if (p?.warn && state === "AZ" && fee.purpose && String(fee.purpose).trim()) return null;
  return p;
}

// A Fees card fee against every fee rule: a pet fee's own rule first, then
// the places that bar up-front fees (upfrontFees.js).
function feeProblem(fee, state) {
  return feePetProblem(fee, state) || feeUpfrontProblem(fee, state);
}

// Every fee on a lease (its Fees card and the nonrefundable pet fee asked
// under a clause) against the rules: { refuse: [], warn: [] }, one line each.
function leaseFeeProblems(lease, state, fees = lease?.fees || []) {
  const out = { refuse: [], warn: [] };
  const add = (p, label) => {
    if (p?.refuse) out.refuse.push(`${label}: ${p.refuse}`);
    else if (p?.warn) out.warn.push(`${label}: ${p.warn}`);
  };
  for (const f of fees) add(feeProblem(f, state), `The ${f.name} on the Fees card`);
  if (Number(lease?.facts?.nonrefundablePetFee) > 0) add(petFeeProblem({ state, atStart: true }), "The nonrefundable pet fee");
  const il = illinoisFeeWarning(lease, state, fees);
  if (il) out.warn.push(il);
  return out;
}

// Illinois, 765 ILCS 705/35 (P.A. 104-479), read 2026-12-05 from ilga.gov:
// for a lease "entered into after" January 1, 2027, every non-optional fee
// "shall be explicitly contained on the first page of a lease agreement", or
// "a tenant shall not be liable for payment of such fee"; subsection (c) bans
// listed fees (renewal or modification, an eviction notice, after-hours or
// routine maintenance, a move-in or move-out walk-through, and others), and a
// fee can't be renamed to avoid it. Not for owner-occupied premises of 6 units
// or fewer. A warning: the lease PDF doesn't yet put the fees on page 1
// (docs/pdf-formatting.md), and naming a banned fee is the landlord's call.
const IL_FEE_LAW_START = "2027-01-01";
function illinoisFeeWarning(lease, state, fees) {
  if (state !== "IL" || !fees.length) return null;
  const made = (lease?.signedAt ? new Date(lease.signedAt) : new Date()).toISOString().slice(0, 10);
  const starts = lease?.startDate ? new Date(lease.startDate).toISOString().slice(0, 10) : made;
  if (made < IL_FEE_LAW_START && starts < IL_FEE_LAW_START) return null;
  const f = lease?.property?.facts || {};
  if (f.ownerLivesInBuilding === true && typeof f.unitsInBuilding === "number" && f.unitsInBuilding <= 6) return null;
  if (!fees.some((x) => x.required !== false)) return null;
  return "Illinois, for leases made from January 1, 2027: every required fee must appear on the lease's first page, or the tenant doesn't owe it (765 ILCS 705/35). The lease PDF lists fees in its Fees section, not on page 1, so put them on the first page yourself until it does. Fees for renewing or changing the lease, an eviction notice, routine or after-hours maintenance, contacting you, travel for repairs, pest removal the tenant didn't cause, and a move-in or move-out walk-through are banned.";
}

module.exports = { PET_FEE_RULES, petFeeProblem, feePetProblem, feeProblem, leaseFeeProblems, isPetFee };
