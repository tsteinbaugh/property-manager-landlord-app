const { computeSettlement, depositUpdates } = require("./settlement");

describe("the move-out settlement's figures (Taylor, 2026-12-01)", () => {
  const deposits = [
    { id: "p", type: "PET", amountHeld: "300.00", deductions: [] },
    { id: "s", type: "SECURITY", amountHeld: "1000.00", deductions: [{ id: "d1", description: "Broken blind", amount: "40.00" }] },
  ];
  const rows = [{ rentBalance: 900, feeBalance: 50 }, { rentBalance: 0, feeBalance: 0 }];

  it("late fees on their own line, deposit-card deductions counted, the security deposit applied before the pet deposit", () => {
    const f = computeSettlement({ rows, deposits, settlement: { charges: [{ id: "c1", description: "Cleaning", amount: "200.00" }], payments: [], depositInterest: null } });
    expect(f).toMatchObject({ rentOwed: 900, lateFeesOwed: 50, chargesTotal: 240, totalOwed: 1190, depositsHeld: 1300, refundDue: 110, balanceOwed: 0 });
    expect(f.charges.map((c) => c.from)).toEqual(["SETTLEMENT", "SECURITY_DEPOSIT"]);
    expect(f.deposits).toEqual([
      { id: "s", type: "SECURITY", amountHeld: 1000, kept: 1000, returned: 0 },
      { id: "p", type: "PET", amountHeld: 300, kept: 190, returned: 110 },
    ]);
    expect(depositUpdates(f, { refundPaidOn: "2026-02-01" }).map((u) => u.data.status)).toEqual(["FORFEITED", "PARTIALLY_RETURNED"]);
  });

  it("payments toward the balance reduce what the deposits must cover", () => {
    const f = computeSettlement({ rows, deposits: [], settlement: { charges: [], payments: [{ id: "i", amount: "950.00", date: "2026-02-01" }] } });
    expect(f).toMatchObject({ totalOwed: 950, paymentsTotal: 950, balanceOwed: 0, refundDue: 0 });
  });
});
