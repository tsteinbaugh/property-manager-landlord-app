// A tenant's notice to move out (portal part 6, 2026-12-09): every place has a
// rule, and the earliest end dates follow each place's counting.
const { RULES, noticeGuide, followUp, timing, isEarly, suggestedDay } = require("./tenantNotice");

const PLACES = "AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY PR GU VI AS MP".split(" ");
const m2m = { leaseType: "MONTH_TO_MONTH", rentDueDay: 1, facts: {} };
const end = (state, given, extra = {}) => noticeGuide({ state, lease: m2m, given, ...extra }).earliestEnd;

describe("tenant notice rules", () => {
  it("accounts for all 56 places, each with its writing and electronic answers and a citation where it sets a period", () => {
    expect(Object.keys(RULES).sort()).toEqual([...PLACES].sort());
    for (const st of PLACES) {
      const r = RULES[st];
      expect(["ALLOWED", "BY_AGREEMENT", "NOT_ALLOWED", "SILENT"]).toContain(r.electronic.status);
      expect(r.monthly.text).toBeTruthy();
      if (r.monthly.days || r.monthly.periods || r.monthly.months) expect(r.monthly.cite).toBeTruthy();
      // Landlord-facing words never carry research notes.
      expect(JSON.stringify([r.monthly.text, r.writing.text, r.electronic.text, r.methods?.text])).not.toMatch(/\blibrary\b|\bpacket\b|\brow\b/i);
    }
  });

  it("counts each way the law sets the end date", () => {
    expect(end("WA", "2026-12-09")).toBe("2026-12-31"); // 20 days before the end of a rental period
    expect(end("FL", "2026-12-09")).toBe("2027-01-31"); // 30 days before the end of a monthly period
    expect(end("NE", "2026-12-09")).toBe("2027-02-01"); // 30 days before a rent due date
    expect(end("TX", "2026-12-09")).toBe("2027-01-09"); // one month after the notice
    expect(end("MA", "2026-12-09")).toBe("2027-01-31"); // a full rental period and 30 days
    expect(end("DC", "2026-12-09")).toBe("2027-02-01"); // the first of the first month 30 days on
    expect(end("DE", "2026-12-09")).toBe("2027-03-02"); // 60 days from the first of the next month
    expect(end("IL", "2026-12-09")).toBeNull(); // the lease sets it
    // Colorado: the cautious reading counts how long the tenancy has lasted.
    expect(end("CO", "2026-12-09", { tenancyStart: "2026-10-01" })).toBe("2026-12-31");
    expect(end("CO", "2026-12-09", { tenancyStart: "2025-06-01" })).toBe("2027-03-31");
  });

  it("ends a fixed term on its end date, unless notice comes too late where the law asks for it", () => {
    const lease = { leaseType: "FIXED", endDate: "2027-01-31", rentDueDay: 1, facts: {} };
    expect(noticeGuide({ state: "WA", lease, given: "2027-01-05" })).toMatchObject({ inTerm: true, noticeBy: "2027-01-11", earliestEnd: "2027-01-31" });
    expect(noticeGuide({ state: "WA", lease, given: "2027-01-20" })).toMatchObject({ late: true, earliestEnd: "2027-02-28" });
    expect(noticeGuide({ state: "CO", lease, given: "2027-01-20" })).toMatchObject({ noticeBy: null, earliestEnd: "2027-01-31" });
    expect(noticeGuide({ state: "CO", lease, given: "2027-01-20", autoRenewalBy: "2026-12-31" })).toMatchObject({ late: true });
  });

  it("tells the tenant the click is intent, and that only the written notice counts where the law requires writing", () => {
    expect(followUp(noticeGuide({ state: "OK", lease: m2m, given: "2026-12-09" }))).toMatch(/intend to move out\. It doesn't end your lease.*requires written notice.*only the written notice is the true notice.*certified mail.*receives it.*doesn't count/);
    expect(followUp(noticeGuide({ state: "GA", lease: m2m, given: "2026-12-09" }))).toMatch(/It doesn't end your lease.*doesn't require written notice.*we recommend.*best proof/);
  });

  it("says where a move-out day falls, and starts the date box on the day the tenant may leave", () => {
    const term = { termEnds: "2027-12-31", earliestEnd: "2027-12-31" };
    // Before a signed lease starts: backing out.
    expect(timing("2026-12-20", { ...term, notStarted: "2027-01-01" })).toBe("BEFORE_START");
    expect(timing("2027-12-31", { ...term, notStarted: "2027-01-01" })).toBe("ON_TIME");
    expect(timing("2027-06-30", { ...term, notStarted: "2027-01-01" })).toBe("BEFORE_END");
    // A fixed term: early, on its end, or after it (holdover).
    expect(timing("2027-06-30", term)).toBe("BEFORE_END");
    expect(timing("2027-12-31", term)).toBe("ON_TIME");
    expect(timing("2028-01-15", term)).toBe("AFTER_END");
    // Past the deadline: the law carries the tenancy on (Washington) ...
    const wa = noticeGuide({ state: "WA", lease: { leaseType: "FIXED", endDate: "2027-01-31", rentDueDay: 1, facts: {} }, given: "2027-01-20" });
    expect(timing("2027-01-31", wa)).toBe("SHORT_NOTICE");
    expect(timing("2027-02-10", wa)).toBe("SHORT_NOTICE");
    expect(timing("2027-02-28", wa)).toBe("ON_TIME");
    expect(suggestedDay(wa)).toBe("2027-02-28");
    // ... or a self-renewing lease renews, which is the landlord's to waive.
    const renews = { ...term, late: true, autoRenews: true, earliestEnd: "2028-01-31" };
    expect(timing("2027-12-31", renews)).toBe("SHORT_NOTICE");
    expect(timing("2028-01-31", renews)).toBe("AFTER_END");
    expect(suggestedDay(renews)).toBe("2027-12-31");
    // A periodic tenancy: the law's or the lease's earliest end.
    expect(timing("2027-01-09", { earliestEnd: "2027-01-09" })).toBe("ON_TIME");
    expect(timing("2027-02-09", { earliestEnd: "2027-01-09" })).toBe("ON_TIME");
    expect(timing("2027-01-08", { earliestEnd: "2027-01-09" })).toBe("SHORT_NOTICE");
    expect(timing("2027-01-09", {})).toBe("UNKNOWN");
    expect(isEarly("BEFORE_START") && isEarly("BEFORE_END") && !isEarly("SHORT_NOTICE") && !isEarly("AFTER_END")).toBe(true);
    // Illinois sets no tenant notice: the lease's own 30 days decide.
    const g = noticeGuide({ state: "IL", lease: { ...m2m, facts: { tenantMonthlyNoticeDays: 30 } }, given: "2026-12-09" });
    expect(g).toMatchObject({ earliestEnd: null, leaseDays: 30, leaseEarliest: "2027-01-08" });
    expect(timing("2027-01-08", g)).toBe("ON_TIME");
    expect(suggestedDay(g)).toBe("2027-01-08");
  });

  it("answers for every place whether one tenant's notice ends a periodic tenancy for the others", () => {
    for (const p of PLACES) {
      const c = RULES[p].coTenant;
      expect(["SILENT", "ONE_ENDS_ALL", "ONLY_GIVER", "ALL_MUST_JOIN", "COULD_NOT_READ"], p).toContain(c?.rule);
      if (c.rule !== "COULD_NOT_READ") expect([c.text, c.tenantText].every((x) => typeof x === "string" && x.length > 20) && /\d/.test(c.cite), p).toBe(true);
    }
  });

  it("gives the tenant every law text in plain words, without the legal labels", () => {
    for (const p of PLACES)
      for (const k of ["monthly", "weekly", "fixedTermEnd", "methods", "coTenant"]) {
        const e = RULES[p][k];
        if (!e?.text) continue;
        expect(e.tenantText, `${p} ${k}`).toEqual(expect.any(String));
        expect(e.tenantText, `${p} ${k}`).not.toMatch(/\b(statute|provision|sufferance|holdover|holding over|tenancy at will|the lease controls|for the courts|this row|library)\b/i);
      }
  });

  it("agrees with the portal's own copy of where a day falls (frontend/src/lib/noticeTiming.js)", async () => {
    const { noticeTiming, isEarly: isEarlyFront } = await import("../../../frontend/src/lib/noticeTiming.js");
    const days = ["2026-12-20", "2027-01-01", "2027-01-31", "2027-02-10", "2027-02-28", "2027-06-30", "2027-12-31", "2028-01-15", "2028-01-31"];
    const shapes = [
      {},
      { earliestEnd: "2027-01-31" },
      { leaseEarliest: "2027-02-10" },
      { termEnds: "2027-12-31", earliestEnd: "2027-12-31" },
      { termEnds: "2027-12-31", earliestEnd: "2027-12-31", notStarted: "2027-01-01" },
      { termEnds: "2027-01-31", late: true, earliestEnd: "2027-02-28" },
      { termEnds: "2027-01-31", late: true, earliestEnd: null },
      { termEnds: "2027-12-31", late: true, autoRenews: true, earliestEnd: "2028-01-31" },
    ];
    for (const shown of shapes)
      for (const d of days) {
        expect(noticeTiming(d, shown), `${d} ${JSON.stringify(shown)}`).toBe(timing(d, shown));
        expect(isEarlyFront(timing(d, shown))).toBe(isEarly(timing(d, shown)));
      }
    expect(noticeTiming(null, {})).toBe(timing(null, {}));
  });
});
