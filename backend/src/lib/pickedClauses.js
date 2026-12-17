// Recommended and Optional clauses the answers pick (Taylor, 2026-11-28): the
// smoking clause matching the property's Smoking card, and the state's late fee
// clause once the lease says it charges a late fee, and the pet clause matching
// the property's Pets card (2026-11-29), and the answers in ANSWER_PICKS below
// (guarantor, deposit, parking and the rest, 2026-11-30). "Add my default clauses"
// adds the picked one; the landlord may remove it, and the builder then warns.
// The versions that don't match are hidden in the picker (pickerRules.js), and
// an unanswered card picks nothing. Oregon's and Maine's versions are Required
// and Legal duty clauses, so their rules are in factRules.js.
const { evaluate } = require("./ruleConditions");
const { PICKER_RULES, KEEPING_A_PET, NO_PET_BAN, AUTO_RENEWAL, ENDS_ON_LAST_DAY } = require("./pickerRules");
const { CLAUSE_RESEARCH_METADATA } = require("./clauseResearchMetadata");

// Each late fee clause, picked by its own picker rule (a Yes to "Do you charge
// a late fee?", plus Tennessee's county split between its two versions).
const LATE_FEE = Object.keys(PICKER_RULES).filter(
  (id) => CLAUSE_RESEARCH_METADATA[id]?.topicKey === "late-fee" && JSON.stringify(PICKER_RULES[id].condition).includes('"lease.lateFeeCharged"'),
);

const SMOKE_FREE = ["smoking-policy", ...["id", "mo", "mi", "mt", "ny", "wi", "ma", "nh", "vt", "hi", "ar", "ut"].map((s) => `smoking-policy-${s}`)];
const DESIGNATED = ["smoking-designated-areas", ...["id", "mo", "mi", "mt", "ny", "wi", "ma", "nh", "vt", "hi", "ar", "ut"].map((s) => `smoking-designated-areas-${s}`)];

// Answers that pick the clauses in a topic (Taylor, 2026-11-30): each clause in
// the topic whose picker rule reads the answer is picked by that same rule (or
// by `condition` and `unless`, when the pick isn't the hiding rule), so a Yes adds
// it and a No hides it. Required and Legal duty clauses in these topics are
// handled by their own rules.
const ANSWER_PICKS = [
  {
    topic: "deposit-last-month-rent",
    ids: ["last-month-rent", "last-month-rent-deposit", "last-month-rent-fl", "last-month-rent-ma", "last-month-rent-or", "last-month-rent-va", "last-month-rent-wa"],
    fact: "lease.lastMonthRent",
    warning: "You collect last month's rent up front, but the lease has no clause on it.",
    added: "Added because you collect last month's rent up front.",
  },
  { topic: "rent-installments", ids: ["partial-first-month"], fact: "lease.startsMidMonth", warning: "The lease starts partway through a rent period, but has no clause on the rent for those days.", added: "Added because the lease starts partway through a rent period." },
  { topic: "guarantor-renewal", fact: "lease.hasGuarantor", warning: "This lease has a guarantor, but no guaranty clause.", added: "Added because the lease has a guarantor." },
  { topic: "security-deposit-return", fact: "lease.depositTaken", warning: "This lease takes a security deposit, but has no clause on returning it.", added: "Added because the lease takes a security deposit." },
  { topic: "snow-removal", fact: "lease.snowRemoval", warning: "The tenant handles snow removal, but the lease has no snow removal clause.", added: "Added because the tenant handles snow removal." },
  // Picked when the tenant handles yard care, unless the property has no yard
  // (the clause hides then).
  {
    topic: "landscaping-irrigation",
    fact: null,
    condition: { fact: "lease.yardCare", op: "eq", value: "TENANT" },
    unless: { fact: "property.hasYard", op: "eq", value: false },
    warning: "The tenant handles yard care, but the lease has no landscaping clause.",
    added: "Added because the tenant handles yard care.",
  },
  { topic: "furnishings-included", fact: "property.furnished", warning: "The property is furnished, but the lease has no clause listing the furnishings.", added: "Added because the property is furnished." },
  { topic: "hoa-compliance", fact: "property.associationType", warning: "The property is in an association, but the lease has no clause on following its rules.", added: "Added because the property is in an association." },
  { topic: "pool-safety", fact: "property.waterFeatures", warning: "The property has a pool or spa, but the lease has no clause on using it.", added: "Added because the property has a pool or spa." },
  { topic: "parking", fact: "property.parkingTypes", warning: "The property has parking, but the lease has no parking clause.", added: "Added because the property has parking." },
  { topic: "assigned-parking-space", fact: "lease.parkingAssigned", warning: "This lease assigns parking spaces, but has no clause saying which.", added: "Added because the lease assigns parking spaces." },
  { topic: "storage-space", fact: "property.storage", warning: "The property has storage, but the lease has no storage clause.", added: "Added because the property has storage." },
  { topic: "smart-access", fact: "property.smartLock", warning: "The property has a smart lock, but the lease has no clause on it.", added: "Added because the property has a smart lock." },
  { topic: "tenant-portal", fact: "account.offersTenantPortal", warning: "You offer a tenant portal, but the lease has no portal clause.", added: "Added because you offer a tenant portal." },
  { topic: "tenant-employee-housing", fact: "lease.tenantIsEmployee", warning: "The tenant is your employee, but the lease has no employee housing clause.", added: "Added because the tenant is your employee and lives there through the job." },
  // Each place's e-mail notice clause (2026-12-11, lib/emailNotices.js); a separate addendum isn't picked here.
  // A shared clause is picked only in the places whose agreement names it (Mississippi has its own).
  { topic: "email-notices", ids: require("./emailNoticeAgreements").EMAIL_CLAUSE_IDS, onlyIn: (id) => Object.entries(require("./emailNoticeAgreements").AGREEMENTS).filter(([, a]) => a.clause === id).map(([st]) => st), fact: "lease.emailNotices", warning: "You and the tenants will send notices by e-mail, but the lease has no e-mail notices clause.", added: "Added because you and the tenants will send notices by e-mail." },
  { topic: "utility-transfer", fact: "property.utility.electric.whoPays", warning: "The tenant pays a utility directly, but the lease has no clause on putting it in their name.", added: "Added because the tenant pays a utility directly." },
];
const answerPickIds = (pick) =>
  pick.ids ? pick.ids.filter((id) => PICKER_RULES[id]) : Object.keys(PICKER_RULES).filter((id) => CLAUSE_RESEARCH_METADATA[id]?.topicKey === pick.topic && (!pick.fact || JSON.stringify(PICKER_RULES[id].condition).includes(`"${pick.fact}"`)));
const ANSWER_PICK_IDS = Object.fromEntries(ANSWER_PICKS.map((p) => [p.topic, answerPickIds(p)]));

const PICKED_RULES = {
  ...Object.fromEntries(
    SMOKE_FREE.map((id) => [id, { condition: { fact: "property.smokingAllowed", op: "eq", value: "SMOKE_FREE" }, warning: "This property is smoke-free, but the lease has no smoking clause.", added: "Added because the property is smoke-free." }]),
  ),
  ...Object.fromEntries(
    DESIGNATED.map((id) => [
      id,
      { condition: { fact: "property.smokingAllowed", op: "eq", value: "DESIGNATED" }, warning: "This property allows smoking only in designated areas, but the lease has no clause saying where.", added: "Added because the property allows smoking only in designated areas." },
    ]),
  ),
  ...Object.fromEntries(
    KEEPING_A_PET.filter((id) => id.startsWith("pet-policy")).map((id) => [
      id,
      { condition: { fact: "property.petsAllowed", op: "eq", value: true }, warning: "This property allows pets, but the lease has no pets clause.", added: "Added because the property allows pets." },
    ]),
  ),
  ...Object.fromEntries(
    ["rent-escalation-co", "rent-escalation-la", "rent-increase-terms-ma", "rent-escalation-me", "rent-escalation-vt", "rent-escalation-md", "rent-escalation-or", "rent-escalation-ca", "rent-escalation-dc", "rent-increase-midterm-ct", "rent-escalation-id", "rent-escalation-nv", "rent-escalation-nd", "rent-escalation-oh", "rent-increase-midterm-ri", "rent-escalation-va", "rent-escalation-mp", "rent-increase-notice-nv"].map((id) => [
      id,
      { condition: { fact: "lease.rentChanges", op: "eq", value: true }, warning: "The rent changes during this lease, but the lease has no clause listing the changes.", added: "Added because the rent changes during the lease." },
    ]),
  ),
  // The deposit carry-over clause on a renewal (Taylor, 2026-12-04).
  "deposit-carryover-renewal": {
    condition: { fact: "lease.isRenewal", op: "eq", value: true },
    warning: "This lease renews an earlier one, but has no clause carrying the deposit over.",
    added: "Added because this lease renews the earlier one, and the deposit carries over.",
  },
  "no-pets": {
    condition: { fact: "property.petsAllowed", op: "eq", value: false },
    // Not where the law bars a pet ban; an unanswered housing program doesn't stop it.
    unless: NO_PET_BAN,
    warning: "This property doesn't allow pets, but the lease has no clause saying so.",
    added: "Added because the property doesn't allow pets.",
  },
  // The Renewal card (Taylor, 2026-12-07): a Yes picks the automatic renewal
  // clause; in Washington a No picks the clause for a lease that simply ends.
  ...Object.fromEntries(
    AUTO_RENEWAL.map((id) => [id, { condition: PICKER_RULES[id].condition, warning: "This lease renews automatically, but has no automatic renewal clause.", added: "Added because the lease renews automatically." }]),
  ),
  ...Object.fromEntries(
    ENDS_ON_LAST_DAY.map((id) => [id, { condition: PICKER_RULES[id].condition, warning: "This lease ends on its last day, but has no clause saying so.", added: "Added because the lease doesn't renew automatically." }]),
  ),
  ...Object.fromEntries(LATE_FEE.map((id) => [id, { condition: PICKER_RULES[id].condition, warning: "This lease charges a late fee, but has no late fee clause.", added: "Added because the lease charges a late fee." }])),
  ...Object.fromEntries(
    ANSWER_PICKS.flatMap((p) =>
      ANSWER_PICK_IDS[p.topic].map((id) => [id, { condition: p.condition || PICKER_RULES[id].condition, unless: p.unless, warning: p.warning, added: p.added, onlyIn: p.onlyIn ? p.onlyIn(id) : null }]),
    ),
  ),
};

// True only once the property's answer picks this clause.
function picked(templateId, ctx) {
  return pickedState(templateId, ctx) === true;
}

// False once the property's answer rules this clause out; UNKNOWN while unanswered.
function pickedState(templateId, ctx) {
  const rule = PICKED_RULES[templateId];
  if (!rule) return null;
  if (rule.onlyIn && ctx?.property?.state && !rule.onlyIn.includes(ctx.property.state)) return null;
  if (rule.unless && evaluate(rule.unless, ctx || {}) === true) return false;
  return evaluate(rule.condition, ctx || {});
}

module.exports = { PICKED_RULES, ANSWER_PICK_IDS, picked, pickedState, LATE_FEE_IDS: LATE_FEE, SMOKE_FREE_IDS: SMOKE_FREE, DESIGNATED_IDS: DESIGNATED };
