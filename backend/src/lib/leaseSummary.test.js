const { moneyBlock, moneyLines } = require("./leaseSummary");

const lease = {
  startDate: "2027-01-01",
  monthlyRent: 1500,
  securityDepositAmount: 1500,
  lateFeeAmount: 50,
  lateFeeGraceDays: 5,
  petRentAmount: 35,
  facts: { chargesFees: true, rentChanges: true, rentSchedule: [{ start: "2027-07-01", amount: 1550 }] },
  fees: [
    { name: "trash fee", amount: 20, frequency: "MONTHLY", required: true, due: "WITH_RENT" },
    { name: "application fee", amount: 40, frequency: "ONE_TIME", required: true, due: "SIGNING" },
    { name: "garage storage", amount: 60, frequency: "MONTHLY", required: false, due: "WITH_RENT" },
    { name: "key replacement", amount: 25, frequency: "ONE_TIME", required: true, due: "IF_EVENT", dueNote: "a key is lost" },
  ],
};
const property = { state: "CO", facts: { utilities: { water: { whoPays: "CHARGED_BACK", method: "SUBMETER" }, trash: { whoPays: "CHARGED_BACK", method: "FLAT", flatAmount: 15 } } } };
const find = (lines, label) => lines.find((l) => l.label === label);

describe("first page money block", () => {
  it("breaks the monthly payment down, totals it for each rent period, and keeps optional and event charges out", () => {
    const lines = moneyLines(moneyBlock({ lease, property, context: { pet_deposit: "$200.00" } }));
    expect(find(lines, "Base rent").value).toBe("$1,500.00");
    expect(find(lines, "Pet rent").value).toBe("$35.00");
    expect(find(lines, "Trash fee").value).toBe("$20.00");
    expect(find(lines, "Trash charge").value).toBe("$15.00");
    // 1500 + 35 + 20 + 15
    expect(find(lines, "Total monthly payment")).toMatchObject({ value: "$1,570.00", strong: true });
    expect(find(lines, "From July 1, 2027").value).toBe("$1,620.00 (base rent $1,550.00)");
    expect(find(lines, "Water, billed each month from this unit's own meter")).toBeTruthy();
    expect(find(lines, "Application fee").value).toBe("$40.00");
    expect(find(lines, "Garage storage").value).toBe("$60.00 per month");
    expect(find(lines, "Key replacement")).toBeUndefined();
    expect(find(lines, "Pet deposit").value).toBe("$200.00");
    expect(find(lines, "Late fee").value).toMatch(/^\$50\.00 if the rent is not paid in full within 5 day/);
  });

  it("Nevada prints one Monthly Rent figure with the charges in it, never the base rent on its own", () => {
    const lines = moneyLines(moneyBlock({ lease, property: { ...property, state: "NV" } }), { rentMark: "*" });
    expect(find(lines, "Base rent")).toBeUndefined();
    expect(find(lines, "Monthly Rent from January 1, 2027 (the start of the Term)*")).toMatchObject({ value: "$1,570.00", strong: true });
    expect(find(lines, "Monthly Rent from July 1, 2027*").value).toBe("$1,620.00");
    expect(lines.filter((l) => l.label !== "Security deposit").some((l) => /\$1,500\.00|\$1,550\.00/.test(l.value || ""))).toBe(false);
  });

  it("a rent with no charges says so", () => {
    const lines = moneyLines(moneyBlock({ lease: { startDate: "2027-01-01", monthlyRent: 1200, facts: { chargesFees: false }, fees: [] }, property: { state: "CO" } }));
    expect(find(lines, "Total monthly payment (base rent only)").value).toBe("$1,200.00");
  });

  it("leaves California's unbundled parking fee out of the lease (Civ. Code § 1947.1(b)(1), 2026-12-07)", () => {
    const parked = { ...lease, facts: { ...lease.facts, parkingAssigned: 1, parkingCharged: true, parkingFeePerSpace: 75 } };
    const ca = { ...property, state: "CA" };
    expect(find(moneyLines(moneyBlock({ lease: parked, property: ca })), "Parking fee")).toBeTruthy();
    const unbundled = { ...parked, leaseClauses: [{ sourceTemplateId: "unbundled-parking-ca" }] };
    expect(find(moneyLines(moneyBlock({ lease: unbundled, property: ca })), "Parking fee")).toBeUndefined();
  });
});
