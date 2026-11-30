// Recommended and Optional clauses the answers pick (Taylor, 2026-11-28): the
// smoking clause matching the property's Smoking card, and the state's late fee
// clause once the lease says it charges a late fee, and the pet clause matching
// the property's Pets card (2026-11-29). "Add my default clauses"
// adds the picked one; the landlord may remove it, and the builder then warns.
// The versions that don't match are hidden in the picker (pickerRules.js), and
// an unanswered card picks nothing. Oregon's and Maine's versions are Required
// and Legal duty clauses, so their rules are in factRules.js.
const { evaluate } = require("./ruleConditions");
const { PICKER_RULES, KEEPING_A_PET, NO_PET_BAN } = require("./pickerRules");
const { CLAUSE_RESEARCH_METADATA } = require("./clauseResearchMetadata");

// Each late fee clause, picked by its own picker rule (a Yes to "Do you charge
// a late fee?", plus Tennessee's county split between its two versions).
const LATE_FEE = Object.keys(PICKER_RULES).filter(
  (id) => CLAUSE_RESEARCH_METADATA[id]?.topicKey === "late-fee" && JSON.stringify(PICKER_RULES[id].condition).includes('"lease.lateFeeCharged"'),
);

const SMOKE_FREE = ["smoking-policy", ...["id", "mo", "mi", "mt", "ny", "wi", "ma", "nh", "vt", "hi", "ar", "ut"].map((s) => `smoking-policy-${s}`)];
const DESIGNATED = ["smoking-designated-areas", ...["id", "mo", "mi", "mt", "ny", "wi", "ma", "nh", "vt", "hi", "ar", "ut"].map((s) => `smoking-designated-areas-${s}`)];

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
  "no-pets": {
    condition: { fact: "property.petsAllowed", op: "eq", value: false },
    // Not where the law bars a pet ban; an unanswered housing program doesn't stop it.
    unless: NO_PET_BAN,
    warning: "This property doesn't allow pets, but the lease has no clause saying so.",
    added: "Added because the property doesn't allow pets.",
  },
  ...Object.fromEntries(LATE_FEE.map((id) => [id, { condition: PICKER_RULES[id].condition, warning: "This lease charges a late fee, but has no late fee clause.", added: "Added because the lease charges a late fee." }])),
};

// True only once the property's answer picks this clause.
function picked(templateId, ctx) {
  return pickedState(templateId, ctx) === true;
}

// False once the property's answer rules this clause out; UNKNOWN while unanswered.
function pickedState(templateId, ctx) {
  const rule = PICKED_RULES[templateId];
  if (!rule) return null;
  if (rule.unless && evaluate(rule.unless, ctx || {}) === true) return false;
  return evaluate(rule.condition, ctx || {});
}

module.exports = { PICKED_RULES, picked, pickedState, LATE_FEE_IDS: LATE_FEE, SMOKE_FREE_IDS: SMOKE_FREE, DESIGNATED_IDS: DESIGNATED };
