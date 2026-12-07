const { RULES, throughDate, victimOutcome } = require("./victimNotice");

// Each place's victim protection rule (2026-12-06): read from its statute; this
// checks the table is well formed, not the law.
describe("victim protection rules", () => {
  it("covers the places with a notice-based right, and none where only a court decides", () => {
    expect(Object.keys(RULES)).toHaveLength(37);
    for (const st of ["IL", "MO", "WY", "FL", "OH", "PA", "AL", "ID"]) expect(RULES[st]).toBeUndefined();
  });

  it("gives every place what the screens and the record need", () => {
    const t = { noticeDate: "2026-12-01", leaveDate: "2026-12-20" };
    for (const [st, r] of Object.entries(RULES)) {
      expect(r.law, st).toBeTruthy();
      expect(Object.keys(r.proofs).length, st).toBeGreaterThan(0);
      for (const label of Object.values(r.proofs)) expect(label.length, `${st}: ${label}`).toBeLessThanOrEqual(60);
      expect(r.endsText || r.rentText, st).toBeTruthy();
      if (r.rentThrough) expect(throughDate(r.rentThrough, t), st).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      if (r.charge) expect(r.charge.months, st).toBeGreaterThan(0);
      for (const n of r.notes || []) expect(n, st).not.toMatch(/\b(rule \d|row|SOP|research)\b/);
    }
  });

  it("works out the rent dates", () => {
    const t = { noticeDate: "2026-12-10", leaveDate: "2026-12-20" };
    expect(throughDate("LEAVE", t)).toBe("2026-12-20");
    expect(throughDate({ notice: 14 }, t)).toBe("2026-12-24");
    expect(throughDate({ leave: 30 }, t)).toBe("2027-01-19");
    expect(throughDate({ endOfMonth: "LEAVE" }, t)).toBe("2026-12-31");
    expect(throughDate({ endOfMonth: "NOTICE", plus: 1 }, t)).toBe("2027-01-31");
    expect(throughDate({ later: [{ leave: 30 }, { endOfMonth: "LEAVE", plus: 1 }] }, t)).toBe("2027-01-31");
    expect(throughDate({ earlier: ["LEAVE", { notice: 30 }] }, t)).toBe("2026-12-20");
    expect(throughDate({ notice: 14 }, { leaveDate: "2026-12-20" })).toBeNull();
  });

  it("ends the lease for every tenant where the law does, and only the victim's elsewhere", () => {
    const lease = (state) => ({ property: { state }, monthlyRent: 1000, leaseTenants: [{ tenantId: "a" }, { tenantId: "b" }] });
    const a = { terms: { tenantId: "a", noticeDate: "2026-12-01", leaveDate: "2026-12-20" } };
    for (const st of ["AZ", "MN", "NJ", "LA"]) expect(victimOutcome(a, lease(st)).soleTenant, st).toBe(true);
    for (const st of ["CO", "WA", "OR", "NY"]) expect(victimOutcome(a, lease(st)).soleTenant, st).toBe(false);
    // Colorado charges nothing when others stay; Utah's fee applies either way.
    expect(victimOutcome(a, lease("CO")).chargeLimit).toBe(0);
    expect(victimOutcome(a, { ...lease("CO"), leaseTenants: [{ tenantId: "a" }] }).chargeLimit).toBe(1000);
    expect(victimOutcome(a, lease("UT")).chargeLimit).toBe(1000);
    expect(victimOutcome(a, lease("WA")).chargeLimit).toBe(0);
  });
});
