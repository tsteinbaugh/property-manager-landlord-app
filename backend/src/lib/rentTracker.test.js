const { buildRentTracker, suggestPaymentAllocation, summarizeRentStatus } = require("./rentTracker");

const LEASE_ID = "lease-1";

function baseLease(overrides = {}) {
  return {
    id: LEASE_ID,
    startDate: "2026-01-01T00:00:00.000Z",
    endDate: "2026-12-31T00:00:00.000Z",
    status: "ACTIVE",
    monthlyRent: "3000.00",
    petPolicy: false,
    petRentAmount: null,
    lateFeeAmount: "150.00",
    lateFeeGraceDays: 5,
    moveOut: null,
    addenda: [],
    ...overrides,
  };
}

function income({ category, amount, date, appliesToPeriod, leaseId = LEASE_ID, id = "income-1", method = null }) {
  return { id, leaseId, category, amount, date, appliesToPeriod, method };
}

describe("buildRentTracker", () => {
  it("marks a future period as UPCOMING with no charges collected", () => {
    const today = new Date("2026-01-15T00:00:00.000Z");
    const rows = buildRentTracker({ lease: baseLease(), incomes: [], waivers: [], today });
    const march = rows.find((r) => r.period.startsWith("2026-03"));
    expect(march.status).toBe("UPCOMING");
    expect(march.totalExpected).toBe(3000);
    expect(march.totalCollected).toBe(0);
  });

  it("marks the current period DUE while still inside the grace window", () => {
    const today = new Date("2026-01-03T00:00:00.000Z"); // grace is 5 days
    const rows = buildRentTracker({ lease: baseLease(), incomes: [], waivers: [], today });
    const jan = rows.find((r) => r.period.startsWith("2026-01"));
    expect(jan.status).toBe("DUE");
    expect(jan.expectedLateFee).toBe(0);
  });

  it("triggers the late fee once the grace deadline passes unpaid, and marks OVERDUE", () => {
    const today = new Date("2026-01-10T00:00:00.000Z"); // past Jan 6 deadline
    const rows = buildRentTracker({ lease: baseLease(), incomes: [], waivers: [], today });
    const jan = rows.find((r) => r.period.startsWith("2026-01"));
    expect(jan.status).toBe("OVERDUE");
    expect(jan.expectedLateFee).toBe(150);
    expect(jan.balance).toBe(3150);
  });

  it("does not trigger a late fee for a period paid before its deadline, and marks it PAID", () => {
    const today = new Date("2026-01-20T00:00:00.000Z");
    const incomes = [income({ category: "RENT", amount: "3000.00", date: "2026-01-02T00:00:00.000Z", appliesToPeriod: "2026-01-01T00:00:00.000Z" })];
    const rows = buildRentTracker({ lease: baseLease(), incomes, waivers: [], today });
    const jan = rows.find((r) => r.period.startsWith("2026-01"));
    expect(jan.status).toBe("PAID");
    expect(jan.expectedLateFee).toBe(0);
    expect(jan.balance).toBe(0);
  });

  it("marks a period PAID_LATE when rent arrives after the deadline, and keeps the late fee even once the balance is settled", () => {
    const today = new Date("2026-02-01T00:00:00.000Z");
    const incomes = [
      income({ category: "RENT", amount: "3000.00", date: "2026-01-20T00:00:00.000Z", appliesToPeriod: "2026-01-01T00:00:00.000Z" }),
      income({ category: "LATE_FEE", amount: "150.00", date: "2026-01-20T00:00:00.000Z", appliesToPeriod: "2026-01-01T00:00:00.000Z" }),
    ];
    const rows = buildRentTracker({ lease: baseLease(), incomes, waivers: [], today });
    const jan = rows.find((r) => r.period.startsWith("2026-01"));
    expect(jan.status).toBe("PAID_LATE");
    expect(jan.balance).toBe(0);
  });

  it("a waived period never accrues a late fee even past the deadline", () => {
    const today = new Date("2026-01-10T00:00:00.000Z");
    const waivers = [{ period: "2026-01-01T00:00:00.000Z" }];
    const rows = buildRentTracker({ lease: baseLease(), incomes: [], waivers, today });
    const jan = rows.find((r) => r.period.startsWith("2026-01"));
    expect(jan.isLateFeeWaived).toBe(true);
    expect(jan.expectedLateFee).toBe(0);
    expect(jan.balance).toBe(3000);
  });

  it("PARTIAL status when some but not all of an overdue period is collected", () => {
    const today = new Date("2026-01-10T00:00:00.000Z");
    const incomes = [income({ category: "RENT", amount: "1000.00", date: "2026-01-09T00:00:00.000Z", appliesToPeriod: "2026-01-01T00:00:00.000Z" })];
    const rows = buildRentTracker({ lease: baseLease(), incomes, waivers: [], today });
    const jan = rows.find((r) => r.period.startsWith("2026-01"));
    expect(jan.status).toBe("PARTIAL");
    expect(jan.balance).toBe(2150); // 3000 + 150 fee - 1000 collected
  });

  it("includes pet rent as its own expected/collected amount when the lease has a pet policy", () => {
    const today = new Date("2026-01-04T00:00:00.000Z"); // still inside the 5-day grace window
    const lease = baseLease({ petPolicy: true, petRentAmount: "50.00" });
    const incomes = [income({ category: "RENT", amount: "3000.00", date: "2026-01-02T00:00:00.000Z", appliesToPeriod: "2026-01-01T00:00:00.000Z" })];
    const rows = buildRentTracker({ lease, incomes, waivers: [], today });
    const jan = rows.find((r) => r.period.startsWith("2026-01"));
    expect(jan.expectedPetRent).toBe(50);
    expect(jan.totalExpected).toBe(3050);
    expect(jan.balance).toBe(50);
  });

  it("unpaid pet rent past the deadline triggers the same late fee as unpaid base rent, since both are lease-tied charges", () => {
    const today = new Date("2026-01-20T00:00:00.000Z");
    const lease = baseLease({ petPolicy: true, petRentAmount: "50.00" });
    const incomes = [income({ category: "RENT", amount: "3000.00", date: "2026-01-02T00:00:00.000Z", appliesToPeriod: "2026-01-01T00:00:00.000Z" })];
    const rows = buildRentTracker({ lease, incomes, waivers: [], today });
    const jan = rows.find((r) => r.period.startsWith("2026-01"));
    expect(jan.expectedLateFee).toBe(150);
    expect(jan.balance).toBe(200); // $50 pet rent + $150 late fee
  });

  it("a MONTH_TO_MONTH lease's table grows to the current month, ignoring endDate", () => {
    const today = new Date("2027-02-15T00:00:00.000Z");
    const lease = baseLease({ status: "MONTH_TO_MONTH", endDate: "2026-12-31T00:00:00.000Z" });
    const rows = buildRentTracker({ lease, incomes: [], waivers: [], today });
    expect(rows[rows.length - 1].period.startsWith("2027-02")).toBe(true);
  });

  it("reports which Income row(s) contributed to a period's collected total, for linking back to the Ledger", () => {
    const today = new Date("2026-01-20T00:00:00.000Z");
    const incomes = [
      income({ id: "income-a", category: "RENT", amount: "1000.00", date: "2026-01-05T00:00:00.000Z", appliesToPeriod: "2026-01-01T00:00:00.000Z", method: "cash" }),
      income({ id: "income-b", category: "RENT", amount: "2000.00", date: "2026-01-10T00:00:00.000Z", appliesToPeriod: "2026-01-01T00:00:00.000Z", method: "check" }),
    ];
    const rows = buildRentTracker({ lease: baseLease(), incomes, waivers: [], today });
    const jan = rows.find((r) => r.period.startsWith("2026-01"));
    expect(jan.payments).toEqual([
      { incomeId: "income-a", category: "RENT", amount: 1000, paidBy: null, method: "cash" },
      { incomeId: "income-b", category: "RENT", amount: 2000, paidBy: null, method: "check" },
    ]);
  });

  it("a split payment's allocation line items all report back the same shared incomeId", () => {
    const today = new Date("2026-02-01T00:00:00.000Z");
    const incomes = [
      income({ id: "income-shared", category: "LATE_FEE", amount: "150.00", date: "2026-01-20T00:00:00.000Z", appliesToPeriod: "2026-01-01T00:00:00.000Z", method: "check" }),
      income({ id: "income-shared", category: "RENT", amount: "3000.00", date: "2026-01-20T00:00:00.000Z", appliesToPeriod: "2026-01-01T00:00:00.000Z", method: "check" }),
    ];
    const rows = buildRentTracker({ lease: baseLease(), incomes, waivers: [], today });
    const jan = rows.find((r) => r.period.startsWith("2026-01"));
    expect(jan.payments.map((p) => p.incomeId)).toEqual(["income-shared", "income-shared"]);
    expect(jan.payments.map((p) => p.category).sort()).toEqual(["LATE_FEE", "RENT"]);
  });

  it("an ignores income logged for a different lease", () => {
    const today = new Date("2026-01-20T00:00:00.000Z");
    const incomes = [income({ category: "RENT", amount: "3000.00", date: "2026-01-02T00:00:00.000Z", appliesToPeriod: "2026-01-01T00:00:00.000Z", leaseId: "some-other-lease" })];
    const rows = buildRentTracker({ lease: baseLease(), incomes, waivers: [], today });
    const jan = rows.find((r) => r.period.startsWith("2026-01"));
    expect(jan.totalCollected).toBe(0);
  });
});

describe("buildRentTracker — rent first, a fee is never rent", () => {
  // Taylor's scenario: $3000 rent + $150 late fee owed, $3000 paid. However
  // the ledger recorded it, rent is paid and only the fee is outstanding.
  const today = new Date("2026-01-20T00:00:00.000Z");
  const late = "2026-01-15T00:00:00.000Z";
  const jan = (incomes) => buildRentTracker({ lease: baseLease(), incomes, waivers: [], today }).find((r) => r.period.startsWith("2026-01"));

  it("shows FEE_DUE, not a rent shortfall, when the rent amount is paid", () => {
    const row = jan([income({ category: "RENT", amount: "3000.00", date: late, appliesToPeriod: "2026-01-01T00:00:00.000Z" })]);
    expect(row.status).toBe("FEE_DUE");
    expect(row.rentBalance).toBe(0);
    expect(row.feeBalance).toBe(150);
    expect(row.balance).toBe(150);
    expect(row.daysLate).toBe(0);
  });

  it("reads a payment recorded fees-first as rent paid, fee outstanding", () => {
    const row = jan([
      income({ category: "LATE_FEE", amount: "150.00", date: late, appliesToPeriod: "2026-01-01T00:00:00.000Z" }),
      income({ category: "RENT", amount: "2850.00", date: late, appliesToPeriod: "2026-01-01T00:00:00.000Z" }),
    ]);
    expect(row.status).toBe("FEE_DUE");
    expect(row.rentBalance).toBe(0);
    expect(row.feeBalance).toBe(150);
  });

  it("reports rent and fees separately while rent is still short", () => {
    const row = jan([income({ category: "RENT", amount: "1000.00", date: late, appliesToPeriod: "2026-01-01T00:00:00.000Z" })]);
    expect(row.status).toBe("PARTIAL");
    expect(row.rentBalance).toBe(2000);
    expect(row.feeBalance).toBe(150);
  });
});

describe("suggestPaymentAllocation — Taylor's real scenario", () => {
  // Month 1 rent $3000 unpaid -> $150 late fee. Month 2 rent $3000 unpaid ->
  // $150 late fee. Total owed: $6300. Payments arrive as $2500, $1500,
  // $1000, $1300 (in that order) and should exactly zero out the balance,
  // rent paid off first (oldest period first), then fees.
  const lease = baseLease({ startDate: "2026-01-01T00:00:00.000Z", endDate: "2026-02-28T00:00:00.000Z" });
  const today = new Date("2026-03-01T00:00:00.000Z"); // both periods well past their deadlines, unpaid

  function rowsAfter(incomes) {
    return buildRentTracker({ lease, incomes, waivers: [], today });
  }

  it("applies the first $2500 to Jan rent, not to the late fees", () => {
    const rows = rowsAfter([]);
    const { allocations, unapplied } = suggestPaymentAllocation({ rows, amount: 2500 });
    expect(unapplied).toBe(0);
    expect(allocations).toEqual([{ period: rows[0].period, category: "RENT", amount: 2500 }]);
  });

  it("reaches the late fees only after every period's rent is covered", () => {
    const rows = rowsAfter([]);
    const { allocations } = suggestPaymentAllocation({ rows, amount: 6100 });
    expect(allocations).toEqual([
      { period: rows[0].period, category: "RENT", amount: 3000 },
      { period: rows[1].period, category: "RENT", amount: 3000 },
      { period: rows[0].period, category: "LATE_FEE", amount: 100 },
    ]);
  });

  it("walks through all four payments and lands on exactly $0 owed, matching the real numbers", () => {
    let incomes = [];
    let runningTotal = 0;
    for (const amount of [2500, 1500, 1000, 1300]) {
      const rows = rowsAfter(incomes);
      const { allocations, unapplied } = suggestPaymentAllocation({ rows, amount });
      expect(unapplied).toBe(0);
      for (const a of allocations) {
        incomes.push(income({ category: a.category, amount: String(a.amount), date: "2026-03-05T00:00:00.000Z", appliesToPeriod: a.period }));
        runningTotal += a.amount;
      }
    }
    expect(runningTotal).toBe(6300);
    const finalRows = rowsAfter(incomes);
    expect(finalRows.every((r) => r.balance === 0)).toBe(true);
    expect(finalRows.every((r) => r.status === "PAID" || r.status === "PAID_LATE")).toBe(true);
  });

  it("leaves `unapplied` set when a payment overshoots everything owed", () => {
    const rows = rowsAfter([]);
    const { unapplied, allocations } = suggestPaymentAllocation({ rows, amount: 10000 });
    const totalOwed = rows.reduce((sum, r) => sum + r.balance, 0);
    const totalAllocated = allocations.reduce((sum, a) => sum + a.amount, 0);
    expect(totalAllocated).toBe(totalOwed);
    expect(unapplied).toBe(Math.round((10000 - totalOwed) * 100) / 100);
  });
});

describe("summarizeRentStatus", () => {
  it("returns NONE for an empty table", () => {
    expect(summarizeRentStatus([])).toBe("NONE");
  });

  it("OVERDUE outranks a since-caught-up PARTIAL elsewhere in the history", () => {
    const rows = [{ status: "PARTIAL" }, { status: "OVERDUE" }, { status: "PAID" }];
    expect(summarizeRentStatus(rows)).toBe("OVERDUE");
  });

  it("FEE_DUE ranks below PARTIAL but above DUE", () => {
    expect(summarizeRentStatus([{ status: "FEE_DUE" }, { status: "PARTIAL" }])).toBe("PARTIAL");
    expect(summarizeRentStatus([{ status: "DUE" }, { status: "FEE_DUE" }])).toBe("FEE_DUE");
  });

  it("PARTIAL outranks DUE", () => {
    expect(summarizeRentStatus([{ status: "DUE" }, { status: "PARTIAL" }])).toBe("PARTIAL");
  });

  it("returns PAID when every period is settled", () => {
    expect(summarizeRentStatus([{ status: "PAID" }, { status: "PAID_LATE" }, { status: "UPCOMING" }])).toBe("PAID");
  });
});

describe("rent due day (Taylor, 2026-11-28)", () => {
  const { buildRentTracker } = require("./rentTracker");
  it("dates each period's due date on the lease's due day", () => {
    const lease = { id: "l1", startDate: new Date("2027-01-01"), endDate: new Date("2027-02-28"), monthlyRent: "1000", rentDueDay: 5, lateFeeGraceDays: 0, status: "ACTIVE", moveOut: null, addenda: [] };
    const rows = buildRentTracker({ lease, incomes: [], today: new Date("2027-03-01") });
    // January 1 to 4 is the partial first period, its own row due on the start date.
    expect(rows[0].firstPeriod.ownRow).toBe(true);
    expect(rows[0].dueDate).toBe("2027-01-01T00:00:00.000Z");
    expect(rows[1].dueDate).toBe("2027-01-05T00:00:00.000Z");
  });
});

describe("buildRentTracker: the partial first period (2026-11-30)", () => {
  const today = new Date("2027-09-01T00:00:00.000Z");
  const lease = (o) => baseLease({ startDate: "2027-06-10T00:00:00.000Z", endDate: "2028-05-31T00:00:00.000Z", ...o });

  it("prorated, rent due the 1st: the first row is the prorated amount, due on the start date", () => {
    const rows = buildRentTracker({ lease: lease({ facts: { firstMonthRent: "PRORATED" } }), incomes: [], today });
    expect(rows[0].expectedRent).toBe(2100);
    expect(rows[0].dueDate.slice(0, 10)).toBe("2027-06-10");
    expect(rows[0].firstPeriod).toMatchObject({ choice: "PRORATED", amount: 2100, ownRow: false });
    expect(rows[1].expectedRent).toBe(3000);
    expect(rows[1].firstPeriod).toBe(null);
  });

  it("paid on the start date is on time, with no late fee", () => {
    const incomes = [income({ category: "RENT", amount: "2100.00", date: "2027-06-10T00:00:00.000Z", appliesToPeriod: "2027-06-01T00:00:00.000Z" })];
    const rows = buildRentTracker({ lease: lease({ facts: { firstMonthRent: "PRORATED" } }), incomes, today });
    expect(rows[0].status).toBe("PAID");
    expect(rows[0].expectedLateFee).toBe(0);
  });

  it("waived: nothing owed for the first row", () => {
    const rows = buildRentTracker({ lease: lease({ facts: { firstMonthRent: "WAIVED" } }), incomes: [], today });
    expect(rows[0].expectedRent).toBe(0);
    expect(rows[0].status).toBe("PAID");
  });

  it("unanswered: the suggested prorated amount, not due before the lease starts", () => {
    const rows = buildRentTracker({ lease: lease({ facts: {} }), incomes: [], today });
    expect(rows[0].expectedRent).toBe(2100);
    expect(rows[0].dueDate.slice(0, 10)).toBe("2027-06-10");
    expect(rows[0].firstPeriod.choice).toBe(null);
  });

  it("rent due the 15th, starting the 10th: the partial days are their own row, due on the start date", () => {
    const rows = buildRentTracker({ lease: lease({ rentDueDay: 15, startDate: "2027-07-10T00:00:00.000Z", endDate: "2028-07-09T00:00:00.000Z", facts: { firstMonthRent: "PRORATED" } }), incomes: [], today });
    expect(rows[0].expectedRent).toBe(500);
    expect(rows[0].dueDate.slice(0, 10)).toBe("2027-07-10");
    expect(rows[0].firstPeriod.ownRow).toBe(true);
    expect(rows[1].period.slice(0, 7)).toBe("2027-07");
    expect(rows[1].expectedRent).toBe(3000);
    expect(rows[1].dueDate.slice(0, 10)).toBe("2027-07-15");
    // Its own late fee: unpaid by July 10 + 5 days.
    expect(rows[0].expectedLateFee).toBe(150);
  });

  it("pet rent is prorated with the rent, and waived with it", () => {
    let rows = buildRentTracker({ lease: lease({ petRentAmount: "60.00", facts: { firstMonthRent: "PRORATED" } }), incomes: [], today });
    expect(rows[0].expectedPetRent).toBe(42); // 21 of 30 days
    expect(rows[1].expectedPetRent).toBe(60);
    rows = buildRentTracker({ lease: lease({ petRentAmount: "60.00", facts: { firstMonthRent: "WAIVED" } }), incomes: [], today });
    expect(rows[0].expectedPetRent).toBe(0);
  });

  it("the last period is billed by the days; nothing is billed after the end date", () => {
    const later = new Date("2028-09-01T00:00:00.000Z");
    // Rent due the 1st, ending May 19: May is 19 of 31 days.
    let rows = buildRentTracker({ lease: lease({ endDate: "2028-05-19T00:00:00.000Z", petRentAmount: "62.00", facts: { firstMonthRent: "PRORATED" } }), incomes: [], today: later });
    const may = rows[rows.length - 1];
    expect(may.period.slice(0, 7)).toBe("2028-05");
    expect(may.expectedRent).toBe(1838.71);
    expect(may.expectedPetRent).toBe(38);
    expect(may.lastPeriod.to.slice(0, 10)).toBe("2028-05-19");
    // Rent due the 15th, starting June 20, ending June 19 a year later: the last period is June 15 to 19.
    rows = buildRentTracker({ lease: lease({ rentDueDay: 15, startDate: "2027-06-20T00:00:00.000Z", endDate: "2028-06-19T00:00:00.000Z", facts: { firstMonthRent: "PRORATED" } }), incomes: [], today: later });
    expect(rows[rows.length - 1].expectedRent).toBe(500); // 5 of 30 days
    // Rent due the 15th, ending July 14: the June 15 period is full and nothing is due July 15.
    rows = buildRentTracker({ lease: lease({ rentDueDay: 15, startDate: "2027-07-15T00:00:00.000Z", endDate: "2028-07-14T00:00:00.000Z" }), incomes: [], today: later });
    expect(rows[rows.length - 1].period.slice(0, 7)).toBe("2028-06");
    expect(rows[rows.length - 1].expectedRent).toBe(3000);
    expect(rows.length).toBe(12);
  });

  it("a lease ending on the last day of the month has no partial last period", () => {
    const rows = buildRentTracker({ lease: lease({ facts: { firstMonthRent: "PRORATED" } }), incomes: [], today: new Date("2028-07-01T00:00:00.000Z") });
    expect(rows[rows.length - 1].expectedRent).toBe(3000);
    expect(rows[rows.length - 1].lastPeriod).toBe(null);
  });

  it("a lease starting on its due day is unchanged", () => {
    const rows = buildRentTracker({ lease: lease({ startDate: "2027-06-01T00:00:00.000Z", facts: { firstMonthRent: "FULL" } }), incomes: [], today });
    expect(rows[0].expectedRent).toBe(3000);
    expect(rows[0].firstPeriod).toBe(null);
  });
});


describe("Minnesota's last partial period (Minn. Stat. § 504B.116(b), 2026-12-07)", () => {
  const { lastPartialPeriod } = require("./firstMonth");
  it("uses the calendar days of the month the lease expires in, whatever the rent due day", () => {
    // Rent due the 15th, ending March 10, 2028: the last period is February 15 to March 10, 25 days.
    const lease = { startDate: "2027-01-15", endDate: "2028-03-10", rentDueDay: 15, leaseType: "FIXED" };
    // Elsewhere, over that rent period's days (February 15 to March 15, 2028: 29).
    expect(lastPartialPeriod(lease)).toMatchObject({ partial: true, days: 25, periodDays: 29 });
    // Minnesota: over March's 31 days, the month the lease expires in.
    expect(lastPartialPeriod({ ...lease, property: { state: "MN" } })).toMatchObject({ partial: true, days: 25, periodDays: 31 });
    // Rent due the 1st: the two are the same.
    const first = { startDate: "2027-01-01", endDate: "2028-02-20", leaseType: "FIXED" };
    expect(lastPartialPeriod(first).periodDays).toBe(29);
    expect(lastPartialPeriod({ ...first, property: { state: "MN" } }).periodDays).toBe(29);
  });
});
