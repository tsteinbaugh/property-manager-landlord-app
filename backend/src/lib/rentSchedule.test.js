const { scheduleText, scheduleProblems, rentOn } = require("./rentSchedule");
const { validateFacts } = require("./factCatalog");
const { buildRentTracker } = require("./rentTracker");

// Variable rent (Taylor, 2026-11-29), Colorado's limits read from the official 2026 C.R.S.
describe("the Rent card's rent changes", () => {
  const lease = (end, rows, rent = "1400.00") => ({ startDate: "2027-01-01", endDate: end, monthlyRent: rent, facts: { rentChanges: true, rentSchedule: rows } });

  it("prints every period, the first at the lease's start and Monthly Rent", () => {
    expect(scheduleText(lease("2028-06-30", [{ start: "2028-01-01", amount: 1450 }]))).toBe("from January 1, 2027 (the start of the Term), $1,400.00; from January 1, 2028, $1,450.00");
    expect(scheduleText({ ...lease("2028-06-30", [{ start: "2028-01-01", amount: 1450 }]), facts: { rentChanges: false, rentSchedule: [{ start: "2028-01-01", amount: 1450 }] } })).toBe(null);
  });

  it("knows the rent in effect on a date", () => {
    const l = lease("2028-06-30", [{ start: "2028-01-01", amount: 1450 }]);
    expect(rentOn(l, "2027-12-01")).toBe(1400);
    expect(rentOn(l, "2028-01-01")).toBe(1450);
  });

  it("allows one Colorado increase a year in a lease longer than a year", () => {
    expect(scheduleProblems(lease("2028-06-30", [{ start: "2028-01-01", amount: 1450 }]), "CO")).toEqual([]);
  });

  it("refuses two Colorado increases less than 12 months apart (C.R.S. § 38-12-702)", () => {
    const p = scheduleProblems(lease("2029-06-30", [{ start: "2027-07-01", amount: 1420 }, { start: "2028-01-01", amount: 1450 }]), "CO");
    expect(p.join(" ")).toMatch(/at most one rent increase in any 12 months/);
  });

  it("counts a renewal's increase from the tenant's earlier lease", () => {
    const prior = { startDate: "2026-01-01", endDate: "2026-12-31", monthlyRent: "1350.00", facts: {} };
    const p = scheduleProblems(lease("2028-06-30", [{ start: "2027-07-01", amount: 1450 }]), "CO", prior);
    expect(p.join(" ")).toMatch(/January 1, 2027 and July 1, 2027 are less than 12 months apart/);
  });

  it("keeps a Colorado lease of a year or less within 2% (C.R.S. § 6-1-737(4)(b), the cautious reading)", () => {
    expect(scheduleProblems(lease("2027-12-31", [{ start: "2027-07-01", amount: 1428 }]), "CO")).toEqual([]);
    expect(scheduleProblems(lease("2027-12-31", [{ start: "2027-07-01", amount: 1450 }]), "CO").join(" ")).toMatch(/the most this lease's rent can reach is \$1,428\.00/);
    // An open-ended lease is treated as one year or less; a decrease is fine.
    expect(scheduleProblems(lease(null, [{ start: "2027-07-01", amount: 1500 }]), "CO")).toHaveLength(1);
    expect(scheduleProblems(lease("2027-12-31", [{ start: "2027-07-01", amount: 1300 }]), "CO")).toEqual([]);
  });

  it("refuses a change outside the term", () => {
    expect(scheduleProblems(lease("2027-12-31", [{ start: "2028-02-01", amount: 1400 }]), "CO").join(" ")).toMatch(/after the lease ends/);
  });

  it("saves only whole rows, sorted", () => {
    expect(validateFacts("lease", { rentSchedule: [{ start: "2028-01-01", amount: 1450.004 }, { start: "2027-07-01", amount: 1420 }] }).facts.rentSchedule).toEqual([
      { start: "2027-07-01", amount: 1420 },
      { start: "2028-01-01", amount: 1450 },
    ]);
    expect(validateFacts("lease", { rentSchedule: [{ start: "2028-01-01" }] }).error).toBeTruthy();
  });

  it("Rent Tracker expects each period's rent", () => {
    const l = { id: "l1", status: "ACTIVE", rentDueDay: 1, lateFeeGraceDays: 0, ...lease("2028-06-30", [{ start: "2028-01-01", amount: 1450 }]) };
    const rows = buildRentTracker({ lease: l, incomes: [], waivers: [], today: new Date("2028-02-15T00:00:00Z") });
    const byMonth = Object.fromEntries(rows.map((r) => [new Date(r.period).toISOString().slice(0, 7), r.expectedRent]));
    expect(byMonth["2027-12"]).toBe(1400);
    expect(byMonth["2028-01"]).toBe(1450);
  });
});
