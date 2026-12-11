const { COURT_DECIDED, RULES, throughDate, victimOutcome, victimRule, periodEnd } = require("./victimNotice");

// Each place's victim protection rule (2026-12-06): read from its statute; this
// checks the table is well formed, not the law.
describe("victim protection rules", () => {
  it("accounts for every place: a rule, or a decision that there's none", () => {
    // Only a court decides (no notice to record), or no right at all (2026-12-06).
    const COURT = ["IL", "MO", "WY"];
    expect(COURT_DECIDED).toEqual(COURT);
    const NONE = ["AK", "AL", "AR", "FL", "IA", "ID", "MS", "MT", "NM", "OH", "PA", "WV", "PR", "AS", "MP"];
    const ALL = "AL AK AZ AR CA CO CT DE FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY DC PR GU VI AS MP".split(" ");
    for (const st of ALL) expect(Boolean(RULES[st]), st).toBe(!COURT.includes(st) && !NONE.includes(st));
    expect(Object.keys(RULES)).toHaveLength(ALL.length - COURT.length - NONE.length);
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

  it("follows the lease's rent due day where the law counts rent periods", () => {
    expect(periodEnd("2026-12-10", 1)).toBe("2026-12-31");
    expect(periodEnd("2026-12-10", 15)).toBe("2026-12-14");
    expect(periodEnd("2026-12-20", 15)).toBe("2027-01-14");
    expect(periodEnd("2026-12-20", 15, 1)).toBe("2027-02-14");
    expect(periodEnd("2027-01-31", 31)).toBe("2027-02-27");
    const lease = (rentDueDay) => ({ property: { state: "NV" }, rentDueDay, leaseTenants: [{ tenantId: "a" }] });
    const a = { terms: { tenantId: "a", noticeDate: "2026-12-10", leaveDate: "2026-12-20" } };
    expect(victimOutcome(a, lease(1)).rentThrough).toBe("2026-12-31");
    expect(victimOutcome(a, lease(15)).rentThrough).toBe("2026-12-14");
  });

  it("counts Delaware's 30 days from the first of the next month, and Hawaii's 104 days from the act", () => {
    const one = (state, terms) => victimOutcome({ terms: { tenantId: "a", ...terms } }, { property: { state }, leaseTenants: [{ tenantId: "a" }] });
    expect(one("DE", { noticeDate: "2027-01-10", leaveDate: "2027-03-02" })).toMatchObject({ earliestEnd: "2027-03-02", rentThrough: "2027-03-02" });
    const hi = one("HI", { noticeDate: "2026-12-01", leaveDate: "2027-01-31", actDate: "2026-10-01" });
    expect(hi.latestEnd).toBe("2027-01-13");
    expect(hi.actBy).toBe("2026-09-02");
  });

  it("applies a second route where the law has one", () => {
    expect(victimRule("TX", { variant: "HOUSEHOLD" }).minNoticeDays).toBeNull();
    expect(victimRule("TX").minNoticeDays).toBe(30);
    expect(Object.keys(victimRule("AZ", { variant: "OFFICER" }).proofs)).toEqual(["HARASSMENT_INJUNCTION"]);
    expect(victimRule("AZ", { variant: "OFFICER" }).notes[0]).toMatch(/repaid/);
    expect(victimRule("AZ", { variant: "OFFICER" }).allLeave).toBe(true);
    const wa = victimOutcome({ terms: { tenantId: "a", variant: "LANDLORD", noticeDate: "2026-12-01", leaveDate: "2026-12-05", proofKind: "NOT_YET" } }, { property: { state: "WA" }, leaseTenants: [{ tenantId: "a" }] });
    expect(wa).toMatchObject({ proofDueBy: "2026-12-12", rentThrough: "2026-12-05" });
    expect(victimRule("WA", { variant: "NOPE" })).toBe(RULES.WA);
  });
});
