const { evaluate, resolve, UNKNOWN, factsIn } = require("./ruleConditions");

const ctx = (property = {}, lease = {}, extra = {}) => ({ property: { state: "NJ", facts: {}, ...property }, lease: { facts: {}, ...lease }, ...extra });
const multi = { fact: "property.unitsInBuilding", op: "gte", value: 3 };
const ownerIn = { fact: "property.ownerLivesInBuilding", op: "eq", value: true };

describe("ruleConditions", () => {
  it("is unknown when the answer is missing, and true or false once answered", () => {
    expect(evaluate(multi, ctx())).toBe(UNKNOWN);
    expect(evaluate(multi, ctx({ facts: { unitsInBuilding: 4 } }))).toBe(true);
    expect(evaluate(multi, ctx({ facts: { unitsInBuilding: 2 } }))).toBe(false);
  });

  it("combines the per-meter answers: any Yes is Yes, all No (or not provided) is No", () => {
    const any = (facts) => resolve("property.meterServesOutsideUnit", ctx({ facts }));
    expect(any({})).toBe(null);
    expect(any({ gasMeterOutsideUnit: true })).toBe(true);
    expect(any({ electricMeterOutsideUnit: false, gasMeterOutsideUnit: false })).toBe(null);
    expect(any({ electricMeterOutsideUnit: false, waterMeterOutsideUnit: false, utilities: { gas: { whoPays: "NOT_PROVIDED" } } })).toBe(false);
    expect(resolve("property.electricOrGasMeterOutsideUnit", ctx({ facts: { electricMeterOutsideUnit: false, gasMeterOutsideUnit: false } }))).toBe(false);
  });

  it("counts heat the tenant pays for in New York and Maine only (2026-11-30)", () => {
    const allNo = { electricMeterOutsideUnit: false, gasMeterOutsideUnit: false, waterMeterOutsideUnit: false };
    const any = (state, facts) => resolve("property.meterServesOutsideUnit", ctx({ state, facts }));
    expect(any("NJ", allNo)).toBe(false);
    expect(any("NY", allNo)).toBe(null);
    expect(any("NY", { ...allNo, heatMeterOutsideUnit: true })).toBe(true);
    expect(any("ME", { ...allNo, heatMeterOutsideUnit: false })).toBe(false);
    expect(any("ME", { ...allNo, heatMeterOutsideUnit: true })).toBe(true);
  });

  it("uses three-valued all / any / not", () => {
    const rule = { all: [multi, { not: ownerIn }] };
    expect(evaluate(rule, ctx({ facts: { unitsInBuilding: 2 } }))).toBe(false);
    expect(evaluate(rule, ctx({ facts: { unitsInBuilding: 4 } }))).toBe(UNKNOWN);
    expect(evaluate(rule, ctx({ facts: { unitsInBuilding: 4, ownerLivesInBuilding: false } }))).toBe(true);
    expect(evaluate({ any: [multi, ownerIn] }, ctx({ facts: { ownerLivesInBuilding: true } }))).toBe(true);
    expect(evaluate({ any: [multi, ownerIn] }, ctx({ facts: { unitsInBuilding: 1 } }))).toBe(UNKNOWN);
  });

  it("reads the fireplace Yes/No as unanswered until it's answered (2026-11-28: no longer a checkbox)", () => {
    expect(resolve("property.fireplace", ctx())).toBe(null);
    expect(resolve("property.fireplace", ctx({ facts: { fireplace: false } }))).toBe(false);
    expect(resolve("property.fireplace", ctx({ facts: { fireplace: true } }))).toBe(true);
  });

  it("derives the deposit, lease length and the people on the lease", () => {
    expect(resolve("lease.depositTaken", ctx({}, { securityDepositTaken: false }))).toBe(false);
    expect(resolve("lease.depositTaken", ctx({}, { securityDepositAmount: "500" }))).toBe(true);
    expect(resolve("lease.depositTaken", ctx())).toBe(null);
    expect(resolve("lease.termDays", ctx({}, { startDate: "2027-01-01", endDate: "2027-12-31" }))).toBe(364);
    const lease = {
      leaseTenants: [
        { role: "PRIMARY", tenant: { isStudent: false, occupants: [{ isStudent: true }] } },
        { role: "GUARANTOR", tenant: { isStudent: true, occupants: [] } },
      ],
    };
    expect(resolve("lease.anyStudent", ctx({}, lease))).toBe(true);
    expect(resolve("lease.peopleCount", ctx({}, lease))).toBe(2);
    expect(resolve("lease.hasGuarantor", ctx({}, lease))).toBe(true);
  });

  it("derives utility charge-backs, unknown until every utility is answered", () => {
    const some = { facts: { utilities: { water: { whoPays: "CHARGED_BACK", method: "SUBMETER" } } } };
    expect(resolve("property.anyUtilityChargedBack", ctx(some))).toBe(true);
    expect(resolve("property.chargeBackMethods", ctx(some))).toEqual(["SUBMETER"]);
    const none = { facts: { utilities: Object.fromEntries(["electric", "gas", "water", "sewer", "trash"].map((k) => [k, { whoPays: "TENANT_DIRECT" }])) } };
    expect(resolve("property.anyUtilityChargedBack", ctx(none))).toBe(false);
    expect(resolve("property.chargeBackMethods", ctx(none))).toEqual([]);
    expect(resolve("property.anyUtilityChargedBack", ctx())).toBe(null);
  });

  it("derives where the owner is: a person's home, a business's principal office", () => {
    const person = (facts) => ({ entityType: "PERSONAL", facts });
    const llc = (facts) => ({ entityType: "LLC", facts });
    expect(resolve("landlord.livesInPropertyState", ctx({ entity: person({ homeState: "NY" }) }))).toBe(false);
    expect(resolve("landlord.livesInPropertyState", ctx({ entity: person({ homeState: "NJ" }) }))).toBe(true);
    expect(resolve("landlord.livesInPropertyState", ctx({ entity: person({}) }))).toBe(null);
    // A business doesn't live anywhere: its home state is never read.
    expect(resolve("landlord.livesInPropertyState", ctx({ entity: llc({ homeState: "NJ" }) }))).toBe(null);
    expect(resolve("landlord.livesInPropertyState", ctx({ entity: llc({ officeState: "NJ" }) }))).toBe(true);
    // Your account's answers no longer decide it.
    expect(resolve("landlord.livesInPropertyState", ctx({}, {}, { account: { residenceState: "NJ" } }))).toBe(null);

    const hi = (entity) => ctx({ state: "HI", facts: { island: "Maui" }, entity });
    expect(resolve("landlord.sameIsland", hi(person({ homeState: "HI", homeIsland: "Oʻahu" })))).toBe(false);
    expect(resolve("landlord.sameIsland", hi(person({ homeState: "HI", homeIsland: "Maui" })))).toBe(true);
    expect(resolve("landlord.sameIsland", hi(llc({ officeState: "HI", officeIsland: "Maui" })))).toBe(true);
    expect(resolve("landlord.sameIsland", hi(llc({ homeState: "HI", homeIsland: "Maui" })))).toBe(null);
    expect(resolve("landlord.sameIsland", hi(llc({ officeState: "CA" })))).toBe(false);
  });

  it("matches county names regardless of case and a trailing County", () => {
    const c = { fact: "property.county", op: "matches", value: ["Davidson", "Knox"] };
    expect(evaluate(c, ctx({ facts: { county: "davidson county" } }))).toBe(true);
    expect(evaluate(c, ctx({ facts: { county: "Polk" } }))).toBe(false);
  });

  it("takes carpet from Property Specs unless the landlord answered, and derives the late fee", () => {
    expect(resolve("property.hasCarpet", ctx({ flooringSpecs: [{ type: "Carpet", active: true }] }))).toBe(true);
    expect(resolve("property.hasCarpet", ctx({ facts: { hasCarpet: false }, flooringSpecs: [{ type: "carpet" }] }))).toBe(false);
    expect(resolve("property.hasCarpet", ctx({ flooringSpecs: [{ type: "LVP" }] }))).toBe(null);
    expect(resolve("lease.lateFeeCharged", ctx({}, { lateFeeAmount: "50" }))).toBe(true);
    expect(resolve("lease.lateFeeCharged", ctx({}, { lateFeeCharged: false }))).toBe(false);
    expect(resolve("lease.lateFeeCharged", ctx())).toBe(null);
  });

  it("refuses an unknown fact", () => {
    expect(() => resolve("property.madeUp", ctx())).toThrow();
    expect(factsIn({ all: [multi, { not: ownerIn }] })).toEqual(["property.unitsInBuilding", "property.ownerLivesInBuilding"]);
  });
});
