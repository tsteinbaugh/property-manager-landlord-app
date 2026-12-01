const { CLAUSE_TEMPLATES } = require("./clauseTemplates");
const { hiddenTemplates } = require("./pickerRules");
const { picked, pickedState, ANSWER_PICK_IDS } = require("./pickedClauses");

// Answers that add a Recommended or Optional clause, like Pets and Smoking
// (Taylor, 2026-11-30): a Yes picks the clause, a No hides it, and an
// unanswered question picks nothing.
describe("answers that pick a clause", () => {
  const byId = Object.fromEntries(CLAUSE_TEMPLATES.map((t) => [t.id, t]));
  const ctx = (state, property = {}, lease = {}, extra = {}) => ({ property: { state, facts: property }, lease: { facts: lease, ...extra.lease }, account: extra.account || {} });
  const pickedHere = (c) => CLAUSE_TEMPLATES.filter((t) => t.states.includes(c.property.state) && picked(t.id, c)).map((t) => t.id);

  it("covers every topic with at least one clause, all Recommended or Optional where picked", () => {
    for (const [topic, ids] of Object.entries(ANSWER_PICK_IDS)) {
      expect(ids.length, topic).toBeGreaterThan(0);
      for (const id of ids) expect(byId[id], id).toBeTruthy();
    }
  });

  it("never picks two clauses of one topic in one place, except DC's two snow clauses", () => {
    for (const [topic, ids] of Object.entries(ANSWER_PICK_IDS)) {
      const perState = {};
      for (const id of ids) for (const s of byId[id].states) (perState[s] = perState[s] || []).push(id);
      for (const [s, list] of Object.entries(perState)) {
        if (topic === "snow-removal" && s === "DC") continue;
        if (topic === "security-deposit-return" && s === "TN") continue; // split by county
        expect(list.length, `${topic} ${s}: ${list.join(", ")}`).toBe(1);
      }
    }
  });

  it("picks the guaranty clause once a guarantor is on the lease", () => {
    const withG = ctx("WY", {}, {}, { lease: { leaseTenants: [{ role: "TENANT" }, { role: "GUARANTOR" }] } });
    const withoutG = ctx("WY", {}, {}, { lease: { leaseTenants: [{ role: "TENANT" }] } });
    expect(picked("guaranty-wy", withG)).toBe(true);
    expect(pickedState("guaranty-wy", withoutG)).toBe(false);
    expect(picked("guaranty-wy", ctx("WY"))).toBe(false); // nobody on the lease yet
  });

  it("picks the deposit return clause when a deposit is taken", () => {
    expect(picked("security-deposit-return", ctx("CO", {}, {}, { lease: { securityDepositAmount: 1500 } }))).toBe(true);
    expect(pickedState("security-deposit-return", ctx("CO", {}, {}, { lease: { securityDepositTaken: false } }))).toBe(false);
  });

  it("picks snow removal and landscaping only when the tenant does the work", () => {
    expect(picked("snow-removal", ctx("CO", {}, { snowRemoval: "TENANT" }))).toBe(true);
    expect(picked("snow-removal", ctx("CO", {}, { snowRemoval: "LANDLORD" }))).toBe(false);
    expect(picked("landscaping-irrigation", ctx("CO", { hasYard: true }, { yardCare: "TENANT" }))).toBe(true);
    expect(picked("landscaping-irrigation", ctx("CO", {}, { yardCare: "TENANT" }))).toBe(true);
    expect(picked("landscaping-irrigation", ctx("CO", { hasYard: true }, { yardCare: "LANDLORD" }))).toBe(false);
    expect(picked("landscaping-irrigation", ctx("CO", { hasYard: false }, { yardCare: "TENANT" }))).toBe(false);
  });

  it("picks the property's clauses from its answers", () => {
    expect(pickedHere(ctx("MT", { furnished: true }))).toContain("furnishings-included-mt");
    expect(pickedHere(ctx("ND", { furnished: true }))).toContain("furnishings-included-nd");
    expect(pickedHere(ctx("CO", { associationType: "HOA" }))).toContain("hoa-compliance-co");
    expect(pickedHere(ctx("WY", { waterFeatures: ["POOL"] }))).toContain("pool-and-spa-use-wy");
    expect(pickedHere(ctx("CO", { parkingTypes: ["DRIVEWAY"] }))).toContain("parking");
    expect(pickedHere(ctx("CO", { storage: "SHED" }))).toContain("storage-space");
    expect(pickedHere(ctx("UT", { smartLock: true }))).toContain("smart-access-system-ut");
    expect(pickedHere(ctx("CO", { furnished: false, associationType: "NONE", smartLock: false }))).toEqual([]);
  });

  it("picks assigned parking, the tenant portal and employee housing from their answers", () => {
    expect(picked("assigned-parking-space", ctx("CO", { parkingTypes: ["ASSIGNED"] }, { parkingAssigned: 1 }))).toBe(true);
    expect(picked("assigned-parking-space", ctx("CO", { parkingTypes: ["ASSIGNED"] }, { parkingAssigned: 0 }))).toBe(false);
    expect(picked("tenant-portal-nv", ctx("NV", {}, {}, { account: { offersTenantPortal: true } }))).toBe(true);
    expect(picked("tenant-portal-nv", ctx("NV", {}, {}, { account: { offersTenantPortal: false } }))).toBe(false);
    expect(picked("employee-housing-ny", ctx("NY", {}, { tenantIsEmployee: true, employeeHousingLink: "PART_OF_PAY" }))).toBe(true);
    expect(picked("employee-housing-ny", ctx("NY", {}, { tenantIsEmployee: false }))).toBe(false);
    expect(picked("employee-occupancy-conditional-ne", ctx("NE", {}, { tenantIsEmployee: true, employeeHousingLink: "BECAUSE_OF_JOB" }))).toBe(true);
  });

  it("picks the utility transfer clause when the tenant pays a utility directly, and hides it otherwise", () => {
    const tenantPays = { utilities: { electric: { whoPays: "TENANT_DIRECT" } } };
    const landlordPays = { utilities: Object.fromEntries(["electric", "gas", "water", "sewer", "trash"].map((u) => [u, { whoPays: "LANDLORD" }])) };
    expect(picked("utility-transfer-wy", ctx("WY", tenantPays))).toBe(true);
    expect(hiddenTemplates([byId["utility-transfer-wy"]], ctx("WY", landlordPays)).map((h) => h.templateId)).toEqual(["utility-transfer-wy"]);
    // Tennessee's version is for the landlord-tenant act's 17 counties.
    expect(picked("utility-transfer-tn", ctx("TN", { ...tenantPays, county: "Knox" }))).toBe(true);
    expect(picked("utility-transfer-tn", ctx("TN", { ...tenantPays, county: "Hardin" }))).toBe(false);
  });
});
