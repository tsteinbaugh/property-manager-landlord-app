const { gateConditions, stampFactDates, RECHECK_IDS } = require("./conditionChecks");

describe("Known conditions gate (Taylor, 2026-11-28)", () => {
  const lease = (extra = {}) => ({
    createdAt: "2027-01-01T00:00:00.000Z",
    confirmedConditions: {},
    property: { state: "ME", facts: { bedBugs: false, yearBuilt: 1950 }, factDates: { bedBugs: "2026-03-01T00:00:00.000Z" } },
    ...extra,
  });

  it("hides an unconfirmed changeable answer from the lease, but keeps lasting ones", () => {
    const g = gateConditions(lease());
    expect(g.property.facts.bedBugs).toBeUndefined();
    expect(g.property.facts.yearBuilt).toBe(1950);
  });

  it("keeps it once confirmed", () => {
    expect(gateConditions(lease({ confirmedConditions: { bedBugs: "2027-01-02T00:00:00.000Z" } })).property.facts.bedBugs).toBe(false);
  });

  it("stamps only changed changeable answers", () => {
    const d = stampFactDates({ bedBugs: true, county: "A" }, { bedBugs: false, county: "B" }, {}, new Date("2027-02-01T00:00:00.000Z"));
    expect(d).toEqual({ bedBugs: "2027-02-01T00:00:00.000Z" });
    expect(RECHECK_IDS.has("certifiedLeadFree")).toBe(false);
  });
});
