const { CLAUSE_TEMPLATES } = require("./clauseTemplates");
const { hiddenTemplates } = require("./pickerRules");
const { picked, pickedState, ANSWER_PICK_IDS, PICKED_RULES } = require("./pickedClauses");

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
      for (const id of ids) for (const s of byId[id].states) if (!PICKED_RULES[id].onlyIn || PICKED_RULES[id].onlyIn.includes(s)) (perState[s] = perState[s] || []).push(id);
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

// The Renewal card (Taylor, 2026-12-07): "Does the lease renew automatically?"
// picks the place's automatic renewal clause, and the clause's terms are asked
// on the card while it's on the lease, never under the clause.
describe("the Renewal card's automatic renewal question", () => {
  const { LEASE_FIELDS, ALL_JURISDICTIONS } = require("./clauseFields");
  const year = { leaseType: "FIXED", startDate: "2027-01-01T00:00:00.000Z", endDate: "2027-12-31T00:00:00.000Z" };
  const ctx = (state, answer) => ({ property: { state, facts: {} }, lease: { facts: { automaticRenewal: answer }, ...year }, account: {} });
  const pickedIn = (state, answer) => CLAUSE_TEMPLATES.filter((t) => t.states.includes(state) && picked(t.id, ctx(state, answer))).map((t) => t.id);

  it("picks one renewal clause in every place but Puerto Rico and Wyoming (whose one clause covers both answers)", () => {
    for (const st of ALL_JURISDICTIONS.filter((s) => !["PR", "WY"].includes(s))) {
      const renewing = pickedIn(st, "yes").filter((id) => /renew|continuation/.test(id));
      expect(renewing.length, `${st}: ${renewing.join(", ")}`).toBe(1);
    }
  });

  it("hides them on a No, where Washington's lease simply ends", () => {
    expect(pickedState("automatic-renewal-ks", ctx("KS", "no"))).toBe(false);
    expect(hiddenTemplates([{ id: "automatic-renewal-ca" }], ctx("CA", "no")).map((h) => h.templateId)).toEqual(["automatic-renewal-ca"]);
    expect(picked("fixed-term-end-without-cause-wa", ctx("WA", "no"))).toBe(true);
    expect(pickedState("lease-end-continuation-wa", ctx("WA", "no"))).toBe(false);
    expect(pickedState("automatic-renewal-ks", ctx("KS", undefined))).not.toBe(true);
  });

  it("asks it everywhere but Puerto Rico, with the clause's terms on the card", () => {
    const q = (id) => LEASE_FIELDS.find((f) => f.id === id);
    expect(q("automaticRenewal").place).toBe("lease.renewal");
    expect(q("automaticRenewal").states).not.toContain("PR");
    expect(q("automaticRenewal").states).toContain("CO");
    for (const id of ["renewalPeriodType", "renewalTerm", "tenantNonrenewalNoticeDays", "renewalCancelMethod"]) {
      expect(q(id).place, id).toBe("lease.renewal");
      expect(q(id).withClause, id).toBe(true);
    }
  });
});

describe("renewal questions under the clause and on the card (2026-12-07)", () => {
  const { clauseTerms } = require("./clauseVariables");
  const body = (id) => CLAUSE_TEMPLATES.find((t) => t.id === id).bodyText;
  it("asks the card's questions under the clause, only those the clause uses", () => {
    expect(clauseTerms(body("automatic-renewal-ks"), "KS", ["automaticRenewal"]).map((q) => q.id)).toEqual(["automaticRenewal", "renewalPeriodType", "renewalNoticeDays", "renewalTerm"]);
    expect(clauseTerms(body("automatic-renewal-ks"), "KS").map((q) => q.id)).not.toContain("renewalChangeNoticeDays");
    expect(clauseTerms(body("lease-renewal-and-holdover-wy"), "WY").map((q) => q.id)).toContain("renewalChangeNoticeDays");
  });
});
