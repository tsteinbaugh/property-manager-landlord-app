const { earliestEnd, aligned, addMonths, monthsBetween } = require("./periodicEnd");

describe("the earliest end of a month-to-month tenancy", () => {
  it("ends on the last day of a rental period at least the notice period out", () => {
    const rule = { days: 30, align: "RENT_DUE" };
    // Given Dec 12, 30 days is Jan 11; rent due the 1st, so the period ends Jan 31.
    expect(earliestEnd(rule, { given: "2026-12-12", rentDueDay: 1 }).earliest).toBe("2027-01-31");
    // Rent due the 15th: the period ending Jan 14 is already past Jan 11.
    expect(earliestEnd(rule, { given: "2026-12-12", rentDueDay: 15 }).earliest).toBe("2027-01-14");
    expect(aligned(rule, "2027-01-14", 15)).toBe(true);
    expect(aligned(rule, "2027-01-15", 15)).toBe(false);
  });

  it("any day where the law has no alignment rule; calendar months; the month's end", () => {
    expect(earliestEnd({ days: 30, align: "ANY_DAY" }, { given: "2026-12-12" }).earliest).toBe("2027-01-11");
    expect(earliestEnd({ months: 1, align: "ANY_DAY" }, { given: "2027-01-31" }).earliest).toBe("2027-02-28");
    expect(earliestEnd({ days: 10, align: "MONTH_END" }, { given: "2027-01-25" }).earliest).toBe("2027-02-28");
  });

  it("scales by how long the tenant has lived there, and counts from the next month where the law says", () => {
    const ca = { tiers: [{ minMonths: 0, days: 30 }, { minMonths: 12, days: 60 }], align: "ANY_DAY" };
    expect(earliestEnd(ca, { given: "2026-12-12", tenancyStart: "2026-03-01" }).earliest).toBe("2027-01-11");
    expect(earliestEnd(ca, { given: "2026-12-12", tenancyStart: "2025-12-12" }).earliest).toBe("2027-02-10");
    expect(earliestEnd({ days: 60, fromNextMonth: true, align: "ANY_DAY" }, { given: "2026-12-12" }).earliest).toBe("2027-03-02");
    expect(monthsBetween("2025-12-13", "2026-12-12")).toBe(11);
    expect(addMonths("2027-03-31", 1)).toBe("2027-04-30");
  });
});

describe("cautious alignment and two periods", () => {
  it("computes with cautiousAlign, and the longer of a month and days", () => {
    expect(earliestEnd({ days: 30, align: "ANY_DAY", cautiousAlign: "PERIOD_END" }, { given: "2026-12-12", rentDueDay: 1 }).earliest).toBe("2027-01-31");
    // Feb 1 + 1 month = Mar 1; + 30 days = Mar 3: the longer.
    expect(earliestEnd({ days: 30, months: 1, align: "ANY_DAY" }, { given: "2027-02-01" }).earliest).toBe("2027-03-03");
  });
});
