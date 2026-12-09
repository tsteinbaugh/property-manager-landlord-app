const { CLAUSE_TEMPLATES } = require("./clauseTemplates");
const { CATALOG, isVisible } = require("./factCatalog");
const { DERIVE } = require("./clauseVariables");
const { ruleApplies, ruleState } = require("./clauseApplicability");
const { UNKNOWN } = require("./ruleConditions");
const { hiddenTemplates } = require("./pickerRules");
const { picked, SMOKE_FREE_IDS, DESIGNATED_IDS } = require("./pickedClauses");

// The property's Smoking card picks each lease's smoking clause (Taylor, 2026-11-28).
describe("smoking policy from the property's Smoking card", () => {
  const byId = Object.fromEntries(CLAUSE_TEMPLATES.map((t) => [t.id, t]));
  const ctx = (state, facts = {}) => ({ property: { state, facts }, lease: { facts: {} } });
  const JURISDICTIONS = ["AL","AK","AZ","AR","CA","CO","CT","DE","DC","FL","GA","HI","ID","IL","IN","IA","KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ","NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT","VA","WA","WV","WI","WY","PR","GU","VI","AS","MP"];

  it("has a smoke-free and a designated-areas version in every jurisdiction, one pick-one group each", () => {
    for (const st of JURISDICTIONS) {
      const here = CLAUSE_TEMPLATES.filter((t) => t.states.includes(st) && /^smoking-(policy|designated-areas|limited-areas|allowed)/.test(t.id));
      expect(here.length, st).toBeGreaterThanOrEqual(2);
      expect(new Set(here.map((t) => t.choiceGroup)).size, st).toBe(1);
      expect(here.filter((t) => t.choiceGroupDefault).length, st).toBe(1);
      expect(here.some((t) => (t.bodyText || "").includes("{{smoking_allowed_areas}}")), st).toBe(true);
    }
  });

  it("asks the policy once on the property, and the areas only for designated areas", () => {
    const q = (id) => CATALOG.property.find((x) => x.id === id);
    expect(q("smokingAllowed").place).toBe("property.smoking");
    expect(isVisible(q("smokingAreas"), ["CO"], { smokingAllowed: "SMOKE_FREE" })).toBe(false);
    expect(isVisible(q("smokingAreas"), ["CO"], { smokingAllowed: "DESIGNATED" })).toBe(true);
  });

  it("picks the matching Recommended version, and hides the others in the picker", () => {
    expect(picked("smoking-policy", ctx("CO", { smokingAllowed: "SMOKE_FREE" }))).toBe(true);
    expect(picked("smoking-policy", ctx("CO"))).toBe(false);
    expect(picked("smoking-designated-areas", ctx("CO", { smokingAllowed: "DESIGNATED" }))).toBe(true);
    for (const id of [...SMOKE_FREE_IDS, ...DESIGNATED_IDS]) expect(byId[id]?.tag, id).toBe("RECOMMENDED");
    const hidden = (facts) => hiddenTemplates(CLAUSE_TEMPLATES.filter((t) => t.states.includes("CO")), ctx("CO", facts)).map((h) => h.templateId);
    expect(hidden({})).not.toContain("smoking-policy");
    expect(hidden({ smokingAllowed: "ALLOWED" })).toEqual(expect.arrayContaining(["smoking-policy", "smoking-designated-areas"]));
    expect(hidden({ smokingAllowed: "DESIGNATED" })).toContain("smoking-policy");
    expect(hidden({ smokingAllowed: "DESIGNATED" })).not.toContain("smoking-designated-areas");
  });

  it("keeps Wyoming's smoke-drift clause where smoking is allowed, with its own passage (2026-11-30)", () => {
    const { buildVariableContext, substituteVariables } = require("./clauseVariables");
    const wy = CLAUSE_TEMPLATES.filter((t) => t.states.includes("WY"));
    expect(hiddenTemplates(wy, ctx("WY", { smokingAllowed: "ALLOWED" })).map((h) => h.templateId)).not.toContain("smoke-drift-waiver-wy");
    expect(DERIVE.smokingPolicy.get({ property: { facts: { smokingAllowed: "ALLOWED" } } })).toBe("allowed");
    const text = (smokingAllowed) => substituteVariables(byId["smoke-drift-waiver-wy"].bodyText, buildVariableContext({ lease: { facts: {} }, property: { state: "WY", facts: { smokingAllowed } }, entity: null, tenants: [] }));
    expect(text("ALLOWED")).toContain("Smoking is permitted inside the dwelling");
    expect(text("ALLOWED")).not.toContain("Smoking is prohibited everywhere");
    expect(text("SMOKE_FREE")).toContain("Smoking is prohibited everywhere");
    expect(text("SMOKE_FREE")).not.toContain("Smoking is permitted inside the dwelling");
  });

  it("requires Oregon's and Maine's statement, smoke-free until answered", () => {
    for (const st of ["OR", "ME"]) {
      const [free, areas, allowed] = st === "OR" ? ["smoking-policy-or", "smoking-limited-areas-or", "smoking-allowed-or"] : ["smoking-policy-me", "smoking-designated-areas-me", "smoking-allowed-me"];
      expect(ruleApplies(free, ctx(st))).toBe(true);
      expect(ruleState(free, ctx(st))).toBe(UNKNOWN);
      expect(ruleApplies(areas, ctx(st))).toBe(false);
      expect(ruleApplies(areas, ctx(st, { smokingAllowed: "DESIGNATED" }))).toBe(true);
      expect(ruleApplies(free, ctx(st, { smokingAllowed: "DESIGNATED" }))).toBe(false);
      expect(ruleApplies(allowed, ctx(st, { smokingAllowed: "ALLOWED" }))).toBe(true);
    }
  });

  it("fills the areas from the card, except West Virginia's drift notice", () => {
    const facts = { smokingAllowed: "DESIGNATED", smokingAreas: " the back patio and the side yard. " };
    expect(DERIVE.smokingAllowedAreas.get({ property: { state: "OR", facts } })).toBe("the back patio and the side yard");
    expect(DERIVE.smokingAllowedAreas.get({ property: { state: "WV", facts } })).toBeNull();
    expect(DERIVE.smokingAllowedAreas.get({ property: { state: "OR", facts: { smokingAllowed: "SMOKE_FREE", smokingAreas: "x" } } })).toBeNull();
    expect(DERIVE.smokingPolicy.get({ property: { facts: { smokingAllowed: "SMOKE_FREE" } } })).toBe("smokefree");
    expect(DERIVE.smokingArea.get({ property: { state: "WY", facts } })).toBe("in these areas: the back patio and the side yard");
  });

  it("keeps each smoke-free version's own terms in its designated-areas version", () => {
    for (const id of DESIGNATED_IDS) {
      const parent = byId[id.replace("smoking-designated-areas", "smoking-policy")];
      // Compared with whitespace collapsed: paragraph breaks (2026-12-08 layout) may fall differently.
      const flat = (t) => t.replace(/\s+/g, " ");
      const last = flat(parent.bodyText).split(". ").slice(-1)[0];
      expect(flat(byId[id].bodyText), id).toContain(last);
      expect(flat(byId[id].bodyText), id).toContain("Smoking in a listed area is still not permitted where the law prohibits it.");
    }
  });
});
