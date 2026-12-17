const fs = require("fs");
const path = require("path");
const RULES = require("./courtTimelineRules");
const { noticeTimeline, stepTimeline, hasCourtTimeline } = require("./courtTimeline");

describe("the three-case test (docs/legal-tracker.md)", () => {
  it("Arapahoe: unpaid rent, from notice to the sheriff", () => {
    const notice = noticeTimeline("CO", "UNPAID_RENT", "2027-01-04");
    expect(notice).toMatchObject({ days: 10, ends: "2027-01-14", fileFrom: "2027-01-15", canFix: true });
    expect(notice).toMatchObject({ safeDays: 30, safe: { ends: "2027-02-03", fileFrom: "2027-02-04" } });
    // Not covered by the CARES Act: Colorado's own 10 days (38-12-1502 reaches covered properties only).
    expect(noticeTimeline("CO", "UNPAID_RENT", "2027-01-04", { federallyCovered: false })).toMatchObject({ safeDays: 10, safe: { fileFrom: "2027-01-15" } });
    expect(stepTimeline("CO", "EVICTION_RETURN_DATE", "2027-02-04")).toMatchObject({ earliest: "2027-02-11", latest: "2027-02-18" });
    expect(stepTimeline("CO", "EVICTION_SERVE_BY", "2027-02-18").latest).toBe("2027-02-11");
    expect(stepTimeline("CO", "EVICTION_TRIAL", "2027-02-18")).toMatchObject({ earliest: "2027-02-25", latest: "2027-03-01", setBy: "COURT" });
    expect(stepTimeline("CO", "WRIT_ISSUED", "2027-02-25").earliest).toBe("2027-03-01");
    expect(stepTimeline("CO", "SHERIFF_EVICTION", "2027-02-25", { benefits: null })).toMatchObject({ earliest: "2027-03-09", maybe: "2027-03-30" });
    expect(stepTimeline("CO", "WRIT_EXPIRES", "2027-03-01").latest).toBe("2027-04-19");
  });

  it("Kiowa: a substantial violation, at a courthouse with no Friday hours", () => {
    const court = { closedWeekdays: [5] };
    const notice = noticeTimeline("CO", "SUBSTANTIAL_VIOLATION", "2027-01-04", { federallyCovered: false }, court);
    expect(notice).toMatchObject({ days: 3, ends: "2027-01-07", fileFrom: "2027-01-11", canFix: false, safeDays: 3 });
    expect(stepTimeline("CO", "EVICTION_TRIAL", "2027-01-21", { violation: "SUBSTANTIAL_VIOLATION" })).toMatchObject({ earliest: null, noFixedTime: true });
    expect(stepTimeline("CO", "SHERIFF_EVICTION", "2027-02-01", { violation: "SUBSTANTIAL_VIOLATION", benefits: true, victimDefense: false })).toMatchObject({ earliest: "2027-02-12" });
  });

  it("Weld: small claims service, refiling and time limits", () => {
    expect(stepTimeline("CO", "SMALL_CLAIMS_SERVE_BY", "2027-03-16").latest).toBe("2027-03-01");
    expect(stepTimeline("CO", "REFILE_AFTER_VENUE_DISMISSAL", "2026-10-15").latest).toBe("2027-01-13");
    expect(stepTimeline("CO", "SUE_FOR_RENT", "2024-02-29").latest).toBe("2030-02-28");
  });
});

describe("courts open only certain weeks", () => {
  const facts = { federallyCovered: false };
  it("Hinsdale takes filings on the third Friday, and not on June 18, 2027", () => {
    const court = { closedWeekdays: [1, 2, 3, 4], openWeeks: { 5: [3] }, closedDates: ["2027-06-18"] };
    // Three days from January 4 end Friday, January 8 (the first open weekday).
    expect(noticeTimeline("CO", "SUBSTANTIAL_VIOLATION", "2027-01-04", facts, court)).toMatchObject({ ends: "2027-01-08", fileFrom: "2027-01-15" });
    expect(noticeTimeline("CO", "SUBSTANTIAL_VIOLATION", "2027-06-07", facts, court).fileFrom).toBe("2027-07-16");
  });
  it("Mineral takes filings on the second and fourth Fridays", () => {
    const court = { closedWeekdays: [1, 2, 3, 4], openWeeks: { 5: [2, 4] } };
    expect(noticeTimeline("CO", "SUBSTANTIAL_VIOLATION", "2027-01-11", facts, court).fileFrom).toBe("2027-01-22");
  });
});

describe("notice periods", () => {
  it("uses the shorter periods only on a Yes, and 30 days at a federally covered home", () => {
    const days = (facts) => noticeTimeline("CO", "LEASE_VIOLATION", "2027-01-04", facts);
    expect(days({}).days).toBe(10);
    expect(days({}).safeDays).toBe(30);
    expect(days({ federallyCovered: false }).safeDays).toBe(10);
    expect(days({ exemptAgreement: true, federallyCovered: false }).days).toBe(5);
    expect(days({ employerHousing: true, federallyCovered: false }).days).toBe(3);
    expect(days({ exemptAgreement: true, federallyCovered: true }).days).toBe(30);
  });
  it("only a lease violation notice supports a repeat notice", () => {
    const { notices } = RULES.CO;
    expect(notices[notices.REPEAT_VIOLATION.needsEarlier].allowsRepeatNotice).toBe(true);
    expect(notices.NUISANCE_OR_DAMAGE.allowsRepeatNotice).toBeUndefined();
  });
});

describe("weekends, holidays and unsettled days", () => {
  it("a count back from an event moves to the earlier open day", () => {
    // 7 days before June 7, 2027 is Memorial Day; the Friday before is open.
    expect(stepTimeline("CO", "EVICTION_SERVE_BY", "2027-06-07").latest).toBe("2027-05-28");
    // 7 days before May 13 is the National Day of Prayer.
    expect(stepTimeline("CO", "EVICTION_SERVE_BY", "2027-05-13").latest).toBe("2027-05-05");
  });
  it("the landlord's own deadline moves past a settled holiday, never an unsettled one", () => {
    expect(stepTimeline("CO", "APPEAL", "2027-05-17").latest).toBe("2027-06-01");
    expect(stepTimeline("CO", "APPEAL", "2027-04-22").latest).toBe("2027-05-06");
  });
  it("the mailing after posting is due the next business day", () => {
    expect(stepTimeline("CO", "EVICTION_MAIL_PAPERS", "2027-02-05").latest).toBe("2027-02-08");
    expect(stepTimeline("CO", "EVICTION_MAIL_PAPERS", "2027-07-02").latest).toBe("2027-07-06");
    // Columbus Day isn't on the statute's list, so it counts as a business day.
    expect(stepTimeline("CO", "EVICTION_MAIL_PAPERS", "2027-10-08").latest).toBe("2027-10-11");
  });
  it("counts a court's one-off closures as closed", () => {
    const court = { closedDates: ["2026-12-24"] };
    expect(stepTimeline("CO", "EVICTION_SERVE_BY", "2026-12-31").latest).toBe("2026-12-24");
    expect(stepTimeline("CO", "EVICTION_SERVE_BY", "2026-12-31", {}, court).latest).toBe("2026-12-23");
    expect(noticeTimeline("CO", "LEASE_VIOLATION", "2026-12-14", {}, court)).toMatchObject({ ends: "2026-12-28", fileFrom: "2026-12-29" });
  });
  it("never gives a window whose end comes before its start", () => {
    expect(stepTimeline("CO", "EVICTION_TRIAL", "2027-01-08", {}, { closedWeekdays: [5] })).toMatchObject({ earliest: "2027-01-19", latest: "2027-01-19" });
  });
  it("time limits to sue and refile are never stretched", () => {
    // Saturday, January 2, 2027 is the 90th day; January 1 is a holiday.
    expect(stepTimeline("CO", "REFILE_AFTER_VENUE_DISMISSAL", "2026-10-04").latest).toBe("2026-12-31");
    // May 1, 2027 is a Saturday.
    expect(stepTimeline("CO", "SUE_FOR_DAMAGE", "2025-05-01").latest).toBe("2027-04-30");
  });
  it("a repayment plan offer skips only holidays on both lists", () => {
    expect(stepTimeline("CO", "REPAYMENT_PLAN_OFFER", "2027-10-01").latest).toBe("2027-10-06");
  });
  it("a possible victim's 30 days shows even where the benefits rule is out", () => {
    const facts = { violation: "SUBSTANTIAL_VIOLATION", benefits: false };
    expect(stepTimeline("CO", "SHERIFF_EVICTION", "2027-02-01", facts).maybe).toBe("2027-03-04");
    expect(stepTimeline("CO", "SHERIFF_EVICTION", "2027-02-01", { ...facts, victimDefense: false }).maybe).toBeUndefined();
    expect(stepTimeline("CO", "EVICTION_TRIAL", "2027-02-01", { ...facts, victimDefense: true }).earliest).toBe("2027-02-08");
  });
  it("a writ's 49 days never stretch", () => {
    expect(stepTimeline("CO", "WRIT_EXPIRES", "2027-01-02").latest).toBe("2027-02-20");
  });
});

describe("the rules file", () => {
  it("cites research rows that exist", () => {
    const dir = path.join(__dirname, "../../../legal-tracker/research");
    for (const [state, rule] of Object.entries(RULES)) {
      const csv = fs.readFileSync(path.join(dir, `court-rules-${state}.csv`), "utf8");
      const all = [rule.counting, ...Object.values(rule.notices), ...Object.values(rule.steps)];
      for (const entry of all) {
        expect(entry.cite).toBeTruthy();
        expect(entry.rowIds.length).toBeGreaterThan(0);
        for (const id of entry.rowIds) expect(csv.includes(`\n${id},`), id).toBe(true);
      }
    }
  });
  it("returns nothing for a state not researched yet", () => {
    expect(hasCourtTimeline("TX")).toBe(false);
    expect(noticeTimeline("TX", "UNPAID_RENT", "2027-01-04")).toBeNull();
    expect(stepTimeline("TX", "APPEAL", "2027-01-04")).toBeNull();
  });
});
