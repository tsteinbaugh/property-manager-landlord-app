const { defaultRentThrough, rentThrough, billingLease, validateMoveOut, moveOutLeft, moveOutView } = require("./moveOut");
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
  ...over,
});
const iso = (d) => (d ? d.toISOString().slice(0, 10) : null);

describe("the rent charged through date follows the reason (Taylor, 2026-12-01)", () => {
  it("a completed term bills to the lease's end date", () => {
    expect(iso(defaultRentThrough(lease(), { reason: "TERM_COMPLETED", movedOutOn: "2026-06-28" }).date)).toBe("2026-06-30");
  });

  it("notice, agreement, the early termination terms, a legal right and a death bill to the date the tenancy ends, asked when missing", () => {
    for (const reason of ["TENANT_NOTICE", "LANDLORD_NOTICE", "EARLY_TERMINATION_TERMS", "EARLY_BY_AGREEMENT", "TENANT_LEGAL_RIGHT", "TENANT_DIED"]) {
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

  it("holdover and eviction bill to the day possession came back, even after the lease's end", () => {
    expect(iso(defaultRentThrough(lease(), { reason: "HOLDOVER", movedOutOn: "2026-07-10" }).date)).toBe("2026-07-10");
    expect(validateMoveOut(lease(), { reason: "HOLDOVER", rentChargedThrough: "2026-07-10" })).toBeNull();
  });

  it("the landlord's own date wins (new tenants found)", () => {
    expect(iso(rentThrough(lease(), { reason: "TENANT_LEFT", rentOwedAfterMoveOut: true, rentChargedThrough: "2026-04-14" }))).toBe("2026-04-14");
  });

  it("refuses rent after the lease's end except for a holdover or an eviction, and dates before the start", () => {
    expect(validateMoveOut(lease(), { reason: "TENANT_LEFT", rentChargedThrough: "2026-07-31" })).toMatch(/only for a tenant who stayed past it or an eviction/);
    expect(validateMoveOut(lease(), { reason: "TENANT_LEFT", movedOutOn: "2025-12-01" })).toMatch(/before the lease starts/);
    expect(validateMoveOut(lease(), { reason: "NOPE" })).toMatch(/reason must be one of/);
  });

  it("drops answers the reason doesn't use", () => {
    const next = { reason: "HOLDOVER", rentOwedAfterMoveOut: true, tenancyEndsOn: "2026-05-01", keysReturned: false, keysReturnedOn: "2026-07-01" };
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
    expect(moveOutView(l, { reason: "TERM_COMPLETED" })).toMatchObject({ statusFor: "EXPIRED", asksRentAfterLeaving: false });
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
    const l = lease({ moveOut: { reason: "HOLDOVER", movedOutOn: "2026-07-10" } });
    const rows = buildRentTracker({ lease: l, incomes: [], today });
    expect(rows.at(-1).period.slice(0, 7)).toBe("2026-07");
    expect(rows.at(-1).expectedRent).toBe(483.87); // 10 of July's 31 days
  });

  it("no move-out leaves the lease as it was", () => {
    const l = lease();
    expect(billingLease(l)).toBe(l);
  });
});
