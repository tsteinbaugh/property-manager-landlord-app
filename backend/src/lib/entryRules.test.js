const ENTRY = require("./entryRules");
const TENANT_NOTICE = require("./tenantNoticeRules");

const TEAM_WORDS =
  /\b(library|rows?|Lexis|Justia|SOP|needsChrome|protective reading|used here|Claude|Taylor|was read|we read)\b/i;

describe("entry rules", () => {
  it("covers the same 56 places as the other rule files", () => {
    expect(Object.keys(ENTRY).sort()).toEqual(Object.keys(TENANT_NOTICE).sort());
    expect(Object.keys(ENTRY)).toHaveLength(56);
  });

  it("gives every place a source, a read date and landlord-facing text without team notes", () => {
    for (const [st, e] of Object.entries(ENTRY)) {
      expect(e.cite, st).toBeTruthy();
      expect(e.read, st).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(e.text, st).toBeTruthy();
      const shown = [e.text, e.showings, e.repairRequest, e.periodicServices, e.absence, e.lease, e.consent?.how, e.emergency?.after, ...(e.limits || [])]
        .filter(Boolean)
        .join(" ");
      expect(shown, st).not.toMatch(TEAM_WORDS);
    }
  });

  it("keeps the notice figures consistent", () => {
    for (const [st, e] of Object.entries(ENTRY)) {
      for (const f of ["noticeHours", "noticeDays"]) expect(e[f] == null || (Number.isInteger(e[f]) && e[f] > 0), `${st} ${f}`).toBe(true);
      if (e.noStatute) expect(e.noticeHours ?? e.noticeDays ?? null, st).toBeNull();
      if (e.reasonableOnly) expect(e.noticeHours ?? e.noticeDays ?? null, st).toBeNull();
      expect(typeof e.emergency, st).toBe("object");
    }
  });

  it("matches statutes read on 2026-12-12", () => {
    expect(ENTRY.VT).toMatchObject({ noticeHours: 48, times: { from: "09:00", to: "21:00" } });
    expect(ENTRY.PR.noticeDays).toBe(7);
    expect(ENTRY.AL.noticeDays).toBe(2);
    expect(ENTRY.CA).toMatchObject({ reasonableOnly: true, presumed: { hours: 24 }, writing: true, mailAddsDays: 6 });
    expect(ENTRY.SD).toMatchObject({ presumed: { hours: 24 }, writing: true });
    for (const st of ["GA", "MS", "PA", "TX", "VI"]) expect(ENTRY[st].noStatute, st).toBe(true);
    expect(ENTRY.MA.byPurpose[0].noticeHours).toBe(48);
  });
});
