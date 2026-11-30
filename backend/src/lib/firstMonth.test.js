const { firstPartialPeriod, firstPartialRent, lastPartialPeriod } = require("./firstMonth");

const iso = (d) => d.toISOString().slice(0, 10);

describe("firstPartialPeriod", () => {
  it("rent due on the 1st: the start date to the end of that month, over the month's days", () => {
    const p = firstPartialPeriod({ startDate: "2027-06-10T00:00:00.000Z", monthlyRent: "3000.00" });
    expect(p.partial).toBe(true);
    expect(iso(p.lastDay)).toBe("2027-06-30");
    expect(iso(p.nextDue)).toBe("2027-07-01");
    expect(p.days).toBe(21);
    expect(p.periodDays).toBe(30);
    expect(p.prorated).toBe(2100);
  });

  it("starting on the due day is a full month", () => {
    expect(firstPartialPeriod({ startDate: "2027-06-15T00:00:00.000Z", rentDueDay: 15, monthlyRent: 1000 }).partial).toBe(false);
    expect(firstPartialPeriod({ startDate: "2027-06-01T00:00:00.000Z", monthlyRent: 1000 }).partial).toBe(false);
  });

  it("rent due the 15th, starting the 20th: runs to the 14th of next month", () => {
    const p = firstPartialPeriod({ startDate: "2027-06-20T00:00:00.000Z", rentDueDay: 15, monthlyRent: "3000.00" });
    expect(iso(p.lastDay)).toBe("2027-07-14");
    expect(p.days).toBe(25);
    expect(p.periodDays).toBe(30); // June 15 to July 15
    expect(p.prorated).toBe(2500);
  });

  it("rent due the 15th, starting the 10th: runs to the 14th of the same month", () => {
    const p = firstPartialPeriod({ startDate: "2027-07-10T00:00:00.000Z", rentDueDay: 15, monthlyRent: "3000.00" });
    expect(iso(p.lastDay)).toBe("2027-07-14");
    expect(p.days).toBe(5);
    expect(p.periodDays).toBe(30); // June 15 to July 15
    expect(p.prorated).toBe(500);
  });

  it("firstPartialRent follows the First month answer", () => {
    const lease = { startDate: "2027-06-10T00:00:00.000Z", monthlyRent: "3000.00" };
    expect(firstPartialRent({ ...lease, facts: { firstMonthRent: "PRORATED" } })).toBe(2100);
    expect(firstPartialRent({ ...lease, facts: { firstMonthRent: "PRORATED", firstMonthAmount: 2000 } })).toBe(2000);
    expect(firstPartialRent({ ...lease, facts: { firstMonthRent: "WAIVED" } })).toBe(0);
    expect(firstPartialRent({ ...lease, facts: { firstMonthRent: "FULL" } })).toBe(3000);
    expect(firstPartialRent({ ...lease, facts: {} })).toBe(null);
  });
});

describe("lastPartialPeriod", () => {
  it("from the last due day through the end date", () => {
    const p = lastPartialPeriod({ startDate: "2027-06-10T00:00:00.000Z", endDate: "2028-05-19T00:00:00.000Z" });
    expect(p).toMatchObject({ partial: true, days: 19, periodDays: 31 });
  });
  it("ending the day before a due day is a full period; month-to-month has none", () => {
    expect(lastPartialPeriod({ startDate: "2027-07-15T00:00:00.000Z", endDate: "2028-07-14T00:00:00.000Z", rentDueDay: 15 }).partial).toBe(false);
    expect(lastPartialPeriod({ startDate: "2027-07-15T00:00:00.000Z", endDate: "2028-07-20T00:00:00.000Z", leaseType: "MONTH_TO_MONTH" })).toBe(null);
  });
});

