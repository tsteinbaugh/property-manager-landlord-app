const { RULES, depositReturnDeadline, depositReturnGuide, deliveryWarnings, addBusinessDays } = require("./depositReturn");

const lease = { endDate: "2026-06-30", leaseType: "FIXED", status: "EXPIRED", facts: {} };
const moveOut = { reason: "TERM_ENDED", movedOutOn: "2026-06-28" };
const none = { totalOwed: 0, depositsHeld: 1000, charges: [] };
const kept = { totalOwed: 200, depositsHeld: 1000, charges: [{ amount: 200 }] };
const due = (state, over = {}) => depositReturnDeadline({ state, lease, moveOut, settlement: {}, figures: none, ...over });

describe("depositReturnDeadline", () => {
  it("has a rule for every one of the 56 places", () => {
    expect(Object.keys(RULES)).toHaveLength(56);
  });

  it("counts from the end of the tenancy (the lease's end when the term ended)", () => {
    expect(due("CO").dueOn).toBe("2026-07-30");
    expect(due("NE").dueOn).toBe("2026-07-14");
  });

  it("waits for both the end and possession where the law does (Arkansas, read 2026-12-04)", () => {
    expect(due("AR", { moveOut: { reason: "TERM_ENDED", movedOutOn: "2026-07-10" } }).dueOn).toBe("2026-09-08");
  });

  it("counts from move-out where the law does", () => {
    expect(due("CA").dueOn).toBe("2026-07-19");
  });

  it("uses the later date when the tenant stayed past the end", () => {
    expect(due("CO", { moveOut: { reason: "TERM_ENDED", movedOutOn: "2026-07-10" } }).dueOn).toBe("2026-08-09");
  });

  it("waits on the tenant's demand or forwarding address where the law starts there", () => {
    const az = due("AZ");
    expect(az.dueOn).toBeNull();
    expect(az.waitingOn.map((w) => w.key)).toEqual(["DEMAND"]);
    expect(due("IA").waitingOn.map((w) => w.key)).toEqual(["ADDRESS"]);
  });

  it("counts Arizona's business days, skipping weekends and holidays", () => {
    // Demand on Friday 2026-07-03; July 4 is observed that day, so counting starts Monday.
    const d = due("AZ", { settlement: { depositDemandedOn: "2026-07-03" } });
    expect(d.dueOn).toBe(addBusinessDays(new Date("2026-07-03T00:00:00Z"), 14).toISOString().slice(0, 10));
    expect(d.dueOn).toBe("2026-07-23");
  });

  it("takes the later of two deadlines (Connecticut: 21 days, or 15 after the address)", () => {
    expect(due("CT").dueOn).toBeNull();
    expect(due("CT", { settlement: { forwardingAddressReceivedOn: "2026-07-01" } }).dueOn).toBe("2026-07-21");
    expect(due("CT", { settlement: { forwardingAddressReceivedOn: "2026-07-20" } }).dueOn).toBe("2026-08-04");
  });

  it("takes the earlier start where the law does (Pennsylvania)", () => {
    expect(due("PA").dueOn).toBe("2026-07-28");
  });

  it("shortens Montana's to 10 days when nothing is kept", () => {
    expect(due("MT").dueOn).toBe("2026-07-08");
    expect(due("MT", { figures: kept }).dueOn).toBe("2026-07-28");
  });

  it("follows Florida's two steps", () => {
    expect(due("FL").dueOn).toBe("2026-07-15");
    const f = due("FL", { figures: kept, settlement: { noticeSentOn: "2026-07-20" } });
    expect(f.dueOn).toBe("2026-07-30");
    expect(f.second.dueOn).toBe("2026-08-19");
  });

  it("adds Virginia's 15 days after a contractor notice", () => {
    expect(due("VA", { settlement: { noticeSentOn: "2026-07-01" } }).second.dueOn).toBe("2026-08-29");
  });

  it("uses the lease's days within the law's limit (Colorado up to 60)", () => {
    expect(due("CO", { lease: { ...lease, facts: { depositReturnDays: 45 } } }).dueOn).toBe("2026-08-14");
    expect(due("CO", { lease: { ...lease, facts: { depositReturnDays: 90 } } }).dueOn).toBe("2026-08-29");
  });

  it("uses Maine's 21 days for a tenancy at will", () => {
    expect(due("ME", { lease: { ...lease, leaseType: "MONTH_TO_MONTH", endDate: null }, moveOut: { reason: "MONTH_TO_MONTH_NOTICE", tenancyEndsOn: "2026-06-30", movedOutOn: "2026-06-30" } }).dueOn).toBe("2026-07-21");
  });

  it("adds Wyoming's 30 days for damage", () => {
    expect(due("WY", { figures: kept, settlement: { forwardingAddressReceivedOn: "2026-07-01" } }).dueOn).toBe("2026-08-29");
  });

  it("uses the lease's own clause where no statute sets a time", () => {
    expect(due("PR").noDeadline).toMatch(/return clause/);
    expect(due("PR", { lease: { ...lease, facts: { depositReturnDays: 30 } } }).dueOn).toBe("2026-07-30");
    expect(due("KY").noDeadline).toMatch(/no deadline/);
  });
});

describe("deliveryWarnings", () => {
  it("warns when a required mail service isn't used", () => {
    expect(deliveryWarnings("FL", { method: "MAIL", mailService: "FIRST_CLASS" })[0]).toMatch(/certified mail/);
    expect(deliveryWarnings("FL", { method: "MAIL", mailService: "CERTIFIED" })).toEqual([]);
    expect(deliveryWarnings("NJ", { method: "HAND" })).toEqual([]);
    expect(deliveryWarnings("OK", { method: "MAIL", mailService: "CERTIFIED" })[0]).toMatch(/return receipt/);
  });

  it("offers e-mail everywhere, warning where it doesn't count", () => {
    expect(deliveryWarnings("CO", { method: "EMAIL" })).toEqual([]);
    expect(deliveryWarnings("NY", { method: "EMAIL" })[0]).toMatch(/doesn't count/);
    expect(deliveryWarnings("TX", { method: "EMAIL" })[0]).toMatch(/e-mailed each other/);
  });
});

describe("depositReturnGuide", () => {
  it("names the payee rule and required text", () => {
    expect(depositReturnGuide("CA").payee).toBe("ALL");
    expect(depositReturnGuide("MI").requiredText).toMatch(/^You must respond to this notice by mail within 7 days/);
  });
  it("follows Tennessee's county: the Act's rules in its 17 counties, the lease elsewhere", () => {
    expect(due("TN", { county: "Knox County" }).noDeadline).toMatch(/^Tennessee's deposit law sets no deadline/);
    expect(depositReturnGuide("TN", "Knox").statement[0]).toMatch(/damage list/);
    const out = due("TN", { county: "Hardin", leaseDays: 30 });
    expect(out.dueOn).toBe("2026-07-30");
    expect(out.cite).toBe("Tenn. Code § 66-28-102(a)");
    expect(due("TN", { county: "Hardin" }).noDeadline).toMatch(/return clause/);
    expect(depositReturnGuide("TN", "Hardin").note).toMatch(/not Hardin County/);
    expect(depositReturnGuide("TN", "Hardin").penalty).toBeNull();
    expect(due("TN").noDeadline).toMatch(/17 Act counties/);
  });
});
