// Recommended clauses a property's answers pick (Taylor, 2026-11-28): the
// smoking clause matching the property's Smoking card. "Add my default clauses"
// adds the picked one; the landlord may remove it, and the builder then warns.
// The versions that don't match are hidden in the picker (pickerRules.js), and
// an unanswered card picks nothing. Oregon's and Maine's versions are Required
// and Legal duty clauses, so their rules are in factRules.js.
const { evaluate } = require("./ruleConditions");

const SMOKE_FREE = ["smoking-policy", ...["id", "mo", "mi", "mt", "ny", "wi", "ma", "nh", "vt", "hi", "ar", "ut"].map((s) => `smoking-policy-${s}`)];
const DESIGNATED = ["smoking-designated-areas", ...["id", "mo", "mi", "mt", "ny", "wi", "ma", "nh", "vt", "hi", "ar", "ut"].map((s) => `smoking-designated-areas-${s}`)];

const PICKED_RULES = {
  ...Object.fromEntries(
    SMOKE_FREE.map((id) => [id, { condition: { fact: "property.smokingAllowed", op: "eq", value: "SMOKE_FREE" }, warning: "This property is smoke-free, but the lease has no smoking clause." }]),
  ),
  ...Object.fromEntries(
    DESIGNATED.map((id) => [
      id,
      { condition: { fact: "property.smokingAllowed", op: "eq", value: "DESIGNATED" }, warning: "This property allows smoking only in designated areas, but the lease has no clause saying where." },
    ]),
  ),
};

// True only once the property's answer picks this clause.
function picked(templateId, ctx) {
  const rule = PICKED_RULES[templateId];
  return Boolean(rule && evaluate(rule.condition, ctx || {}) === true);
}

// False once the property's answer rules this clause out; UNKNOWN while unanswered.
function pickedState(templateId, ctx) {
  const rule = PICKED_RULES[templateId];
  return rule ? evaluate(rule.condition, ctx || {}) : null;
}

module.exports = { PICKED_RULES, picked, pickedState, SMOKE_FREE_IDS: SMOKE_FREE, DESIGNATED_IDS: DESIGNATED };
