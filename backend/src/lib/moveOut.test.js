const { defaultRentThrough, rentThrough, billingLease, validateMoveOut, moveOutLeft, moveOutView, hasEarlyTerminationClause } = require("./moveOut");
const { buildRentTracker } = require("./rentTracker");

const lease = (over = {}) => ({
  id: "lease-1",
  startDate: "2026-01-01T00:00:00.000Z",
  endDate: "2026-06-30T00:00:00.000Z",
  leaseType: "FIXED",
  status: "ACTIVE",
  monthlyRent: "1500.00",
  lateFeeAmount: null,
  lateFeeGraceDays: 0,
  moveOut: null,
  addenda: [],
  ...over,
});
const iso = (d) => (d ? d.toISOString().slice(0, 10) : null);

describe("the rent charged through date follows the reason (Taylor, 2026-12-01)", () => {
  it("a completed term bills to the lease's end date", () => {
    expect(iso(defaultRentThrough(lease(), { reason: "TERM_ENDED", movedOutOn: "2026-06-28" }).date)).toBe("2026-06-30");
  });

  it("notice, agreement, the early termination terms, a legal right and a death bill to the date the tenancy ends, asked when missing", () => {
    for (const reason of ["MONTH_TO_MONTH_NOTICE", "EARLY_CLAUSE", "EARLY_AGREEMENT", "TENANT_LEGAL_RIGHT", "TENANT_DIED"]) {
      expect(iso(defaultRentThrough(lease(), { reason, tenancyEndsOn: "2026-04-14" }).date)).toBe("2026-04-14");
      expect(defaultRentThrough(lease(), { reason }).basis).toBe("TENANCY_ENDS_MISSING");
    }
  });

  it("a tenant who left without notice: the app never decides; rent stops at move-out until the landlord answers", () => {
    const mo = { reason: "TENANT_LEFT", movedOutOn: "2026-03-15" };
    expect(defaultRentThrough(lease(), mo)).toMatchObject({ basis: "UNDECIDED" });
    expect(iso(defaultRentThrough(lease(), mo).date)).toBe("2026-03-15");
    expect(iso(defaultRentThrough(lease(), { ...mo, rentOwedAfterMoveOut: true }).date)).toBe("2026-06-30");
    expect(iso(defaultRentThrough(lease(), { ...mo, rentOwedAfterMoveOut: false }).date)).toBe("2026-03-15");
  });

  it("staying past the lease's end isn't a reason: the dates show it, and rent runs to the day possession came back", () => {
    for (const reason of ["TERM_ENDED", "EVICTION", "LANDLORD_VIOLATION_NOTICE"]) {
      expect(defaultRentThrough(lease(), { reason, movedOutOn: "2026-07-10" })).toMatchObject({ basis: "STAYED_PAST_END" });
    }
    expect(moveOutView(lease(), { reason: "TERM_ENDED", movedOutOn: "2026-07-10" }).daysPastEnd).toBe(10);
    expect(validateMoveOut(lease(), { reason: "TERM_ENDED", movedOutOn: "2026-07-10", rentChargedThrough: "2026-07-10" })).toBeNull();
    expect(validateMoveOut(lease(), { reason: "TERM_ENDED", movedOutOn: "2026-07-10", rentChargedThrough: "2026-07-20" })).toMatch(/past the day the tenant gave the home back/);
  });

  it("the early termination clause option needs the clause on the lease (unknown for a lease made outside the app)", () => {
    expect(validateMoveOut(lease(), { reason: "EARLY_CLAUSE" }, { earlyClause: false })).toMatch(/no early termination clause/);
    expect(validateMoveOut(lease(), { reason: "EARLY_CLAUSE" }, { earlyClause: null })).toBeNull();
    // A lease made outside the app: the landlord's answer decides (2026-12-05).
    expect(validateMoveOut(lease(), { reason: "EARLY_CLAUSE", leaseHasEarlyClause: false }, { earlyClause: null })).toMatch(/no early termination clause/);
    expect(validateMoveOut(lease(), { reason: "EARLY_CLAUSE", leaseHasEarlyClause: true }, { earlyClause: null })).toBeNull();
    const kept = { reason: "TERM_ENDED", leaseHasEarlyClause: true };
    validateMoveOut(lease(), kept, { earlyClause: null });
    expect(kept.leaseHasEarlyClause).toBeNull();
    expect(moveOutLeft({ ...lease(), leaseClauses: [] }, { reason: "EARLY_CLAUSE", noticeGivenBy: "TENANT", movedOutOn: "2026-03-01", tenancyEndsOn: "2026-03-31", keysReturned: true, belongingsLeft: false })).toEqual(["leaseHasEarlyClause"]);
    const topic = (c) => c.topic;
    expect(hasEarlyTerminationClause({ leaseClauses: [] }, topic)).toBeNull();
    expect(hasEarlyTerminationClause({ leaseClauses: [{ sourceTemplateId: "x", topic: "pets" }] }, topic)).toBe(false);
    expect(hasEarlyTerminationClause({ leaseClauses: [{ sourceTemplateId: "x", topic: "early-termination" }] }, topic)).toBe(true);
    expect(hasEarlyTerminationClause({ leaseClauses: [{ title: "Early Termination (my own)" }] }, topic)).toBe(true);
  });

  it("asks who gave the notice or used the clause, and drops it where the reason doesn't ask", () => {
    expect(moveOutLeft(lease(), { reason: "EARLY_CLAUSE", movedOutOn: "2026-03-01", tenancyEndsOn: "2026-03-31", keysReturned: true, belongingsLeft: false })).toEqual(["noticeGivenBy"]);
    expect(validateMoveOut(lease(), { reason: "EARLY_CLAUSE", noticeGivenBy: "NEIGHBOR" })).toMatch(/noticeGivenBy/);
    const next = { reason: "EVICTION", noticeGivenBy: "LANDLORD" };
    validateMoveOut(lease(), next);
    expect(next.noticeGivenBy).toBeNull();
  });

  it("the landlord's own date wins (new tenants found)", () => {
    expect(iso(rentThrough(lease(), { reason: "TENANT_LEFT", rentOwedAfterMoveOut: true, rentChargedThrough: "2026-04-14" }))).toBe("2026-04-14");
  });

  it("refuses rent after the lease's end except for a holdover or an eviction, and dates before the start", () => {
    expect(validateMoveOut(lease(), { reason: "TENANT_LEFT", rentChargedThrough: "2026-07-31" })).toMatch(/only when the tenant stayed past it/);
    expect(validateMoveOut(lease(), { reason: "TENANT_LEFT", movedOutOn: "2025-12-01" })).toMatch(/before the lease starts/);
    expect(validateMoveOut(lease(), { reason: "NOPE" })).toMatch(/reason must be one of/);
  });

  it("drops answers the reason doesn't use", () => {
    const next = { reason: "EVICTION", rentOwedAfterMoveOut: true, tenancyEndsOn: "2026-05-01", keysReturned: false, keysReturnedOn: "2026-07-01" };
    validateMoveOut(lease(), next);
    expect(next).toMatchObject({ rentOwedAfterMoveOut: null, tenancyEndsOn: null, keysReturnedOn: null });
    const left = { reason: "TENANT_LEFT", noticeGivenOn: "2026-03-01" };
    validateMoveOut(lease(), left);
    expect(left.noticeGivenOn).toBeNull();
  });
});

describe("what the Move-out card still needs", () => {
  it("counts the reason's questions and each tenant's forwarding address", () => {
    const l = lease({ leaseTenants: [{ tenantId: "t1", role: "PRIMARY", tenant: {} }, { tenantId: "g1", role: "GUARANTOR", tenant: {} }] });
    expect(moveOutLeft(l, { reason: "TENANT_LEFT" })).toEqual(["movedOutOn", "rentOwedAfterMoveOut", "keysReturned", "belongingsLeft", "forwardingAddress:t1"]);
    expect(moveOutLeft(l, null)).toEqual([]);
    expect(moveOutView(l, { reason: "TERM_ENDED" })).toMatchObject({ statusFor: "EXPIRED", asksRentAfterLeaving: false });
  });
});

describe("Rent Tracker bills through the move-out's date", () => {
  const today = new Date("2026-09-01T00:00:00.000Z");
  it("an early departure with new tenants found: rent stops the day before they start, the last period by the days", () => {
    const l = lease({ moveOut: { reason: "TENANT_LEFT", movedOutOn: "2026-03-15", rentOwedAfterMoveOut: true, rentChargedThrough: "2026-04-14" } });
    const rows = buildRentTracker({ lease: l, incomes: [], today });
    expect(rows.map((r) => r.period.slice(0, 7))).toEqual(["2026-01", "2026-02", "2026-03", "2026-04"]);
    expect(rows[3].expectedRent).toBe(700); // 14 of April's 30 days
  });

  it("a holdover bills past the lease's end, through the day possession came back", () => {
    const l = lease({ moveOut: { reason: "TERM_ENDED", movedOutOn: "2026-07-10" } });
    const rows = buildRentTracker({ lease: l, incomes: [], today });
    expect(rows.at(-1).period.slice(0, 7)).toBe("2026-07");
    expect(rows.at(-1).expectedRent).toBe(483.87); // 10 of July's 31 days
  });

  it("no move-out leaves the lease as it was", () => {
    const l = lease();
    expect(billingLease(l)).toBe(l);
  });
});

describe("a new lease on the property asks to stop the earlier tenants' rent (Taylor, 2026-12-01)", () => {
  const { rentOverlaps } = require("./moveOut");
  const mine = { id: "new", startDate: "2026-04-15T00:00:00.000Z", leaseTenants: [{ tenantId: "t2" }] };
  const old = (over = {}) => lease({ leaseTenants: [{ tenantId: "t1", role: "PRIMARY", tenant: { firstName: "Jane", lastName: "Old" } }], ...over });

  it("offers the day before the new lease starts, and only once a move-out is recorded can it be set", () => {
    expect(rentOverlaps(mine, [old()])).toEqual([{ leaseId: "lease-1", tenants: ["Jane Old"], billedThrough: "2026-06-30", stopOn: "2026-04-14", hasMoveOut: false }]);
    const left = old({ moveOut: { reason: "TENANT_LEFT", movedOutOn: "2026-03-15", rentOwedAfterMoveOut: true } });
    expect(rentOverlaps(mine, [left])[0]).toMatchObject({ hasMoveOut: true, billedThrough: "2026-06-30" });
  });

  it("stays quiet once rent stops before the new start, for a renewal (shared tenants), and for a closed settlement", () => {
    expect(rentOverlaps(mine, [old({ moveOut: { reason: "TENANT_LEFT", movedOutOn: "2026-03-15", rentChargedThrough: "2026-04-14" } })])).toEqual([]);
    expect(rentOverlaps(mine, [old({ leaseTenants: [{ tenantId: "t2" }] })])).toEqual([]);
    expect(rentOverlaps(mine, [old({ settlement: { closedAs: "SETTLED" } })])).toEqual([]);
    expect(rentOverlaps(mine, [old({ leaseType: "MONTH_TO_MONTH", endDate: null })])[0].billedThrough).toBeNull();
  });
});

describe("Rent Tracker fixes (2026-12-01)", () => {
  const today = new Date("2026-09-01T00:00:00.000Z");
  it("an ended lease with no end date and no move-out bills through the last month a payment went to, not to today", () => {
    const l = lease({ status: "TERMINATED", endDate: null });
    const incomes = [{ id: "i", leaseId: "lease-1", category: "RENT", amount: 1500, appliesToPeriod: "2026-03-01T00:00:00.000Z", date: "2026-03-01" }];
    expect(buildRentTracker({ lease: l, incomes, today }).map((r) => r.period.slice(0, 7))).toEqual(["2026-01", "2026-02", "2026-03"]);
  });

  it("a month-to-month lease type grows to today even with an old end date on file", () => {
    const rows = buildRentTracker({ lease: lease({ leaseType: "MONTH_TO_MONTH" }), incomes: [], today });
    expect(rows.at(-1).period.slice(0, 7)).toBe("2026-09");
  });
});
