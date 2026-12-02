# [Court research] Kit Carson County Court / 13th JD: independent check, round 3 (SOP rule 80, last round)

Checked 2026-12-02 by a fresh agent that drafted no rows and did no earlier round. Rows: the five rows in `legal-tracker/research/staging/court-kit-carson.csv` edited after round 2 (all prefixed `crt-co-kc-`): in-person-unless-permission, closures, free-legal-clinic, ao-2016-a-2-transcripts, ao-2021-e-transcripts-sealed. Read only: no fetches, no commits, no tests.

Sources read whole: `court-corpus-build/CO/courts/kit-carson/` kit-carson-county.html (appearances, closures, Free Legal Help), virtual-courtrooms.html, self-help-clinic-6726.pdf (1 page, text layer), policy-2016-a-2-audio-transcripts.pdf (2 pages), ao-2021-e-amended-court-reporting.pdf (2 pages); CJD_23-03_eff_2023-08-01.pdf (whole); C.R.S. 13-40-113.5, 13-6-311, 13-6-410 (crs2026-title-13.txt); 24-11-101 (with its cross references) and 24-11-110 (with annotations) (crs2026-title-24.txt). Every row id these rows point to exists in staging; `check-court-research.py` passes (CO: 151 courts, 235 rows). Every quote matches its saved source (whitespace and curly quotes aside). Each round 2 fix was applied as the log says.

## Findings, row by row

**crt-co-kc-closures: serious (missed statute). Lexis (C.R.C.P. 6/306) unchanged.**
The rule says "A closure that isn't a legal holiday isn't covered by the continuance." That is true only of 24-11-101(2). C.R.S. 24-11-110 does reach it: "If, on any day when the public office concerned is closed, or on a Saturday, any document is required to be filed with any public office of the state ..., or any appearance or return is required to be made at any such public office, ... then any such filing, appearance, return, act, or duty so required or scheduled shall neither be abated nor defaulted, but the same shall stand continued to the next succeeding full business day at such public office at the same time and place." Denver's row had the same error, which was marked serious in round 1 and fixed (`crt-co-den-closures-vs-legal-holidays`).
- Fix (rule), old: "A closure that isn't a legal holiday isn't covered by the continuance."
- New: "On a day the court is closed that isn't a legal holiday, C.R.S. 24-11-110 continues a filing, appearance or return due at the court to its next full business day at the same time and place. Whether a half-day closure (November 25, December 24) or a day the office answers only by phone (November 27) is a day the office \"is closed\" is for the courts."
- Fix (notes, add): quote 24-11-110 as above. Add its annotations as annotations: Banos v. El Paso County Court (a summons that mistakenly sets an appearance on a Sunday doesn't excuse appearing), and Morin v. ISS Facility Servs., 2021 COA 55 (the section doesn't expand a limitations period). Point to crt-co-den-closures-vs-legal-holidays.
- The cautious course stays as is. The rest of the row checks out: the page's dates and days are right for 2026 (Thanksgiving is the fourth Thursday, November 26), the Sunday exception is kept, and the process sentence matches (2).

**crt-co-kc-in-person-unless-permission: minor (dropped exception). Lexis (C.R.C.P. 343, 369) unchanged.**
The rule says trials, Rule 69 hearings, show cause and contempt hearings "are presumptively in person". IV.A.1 keeps its own exception: "require an In-Person appearance unless the court finds good cause pursuant to Section VI of this Directive and adheres to the restrictions of C.R.C.P. 43, C.R.C.P. 343, and Crim. P. 43". Section V gives the party's route: "Any party seeking to appear by means other than those set forth in this Directive shall file a motion with the court in advance of the proceeding." The IV.D sentence covers the judge changing a hearing type on notice. It doesn't cover a party's motion, which is the step a landlord in a small claims or money case would take.
- Fix (rule), old: "trials, Civil Rule of Procedure 69 hearings (read here as reaching their county court counterpart, C.R.C.P. 369), show cause and contempt hearings are presumptively in person;"
- New: "trials, Civil Rule of Procedure 69 hearings (read here as reaching their county court counterpart, C.R.C.P. 369), show cause and contempt hearings are in person unless the court finds good cause under the directive's factors, subject to C.R.C.P. 43 and 343 (CJD 23-03 IV.A.1, VI); a party who wants to appear another way files a motion before the proceeding (CJD 23-03 V);"
- Fix (notes, add): quote IV.A.1's opening and V.
- Everything else matches the statute and CJD 23-03: 13-40-113.5(1)(a), III.B, IV.B.1(a), (b), (g), (k), IV.D, IV.E and VIII.B. The statute and the CJD are rightly stated as controlling over the page's practice.

**crt-co-kc-ao-2016-a-2-transcripts: minor.**
1. 13-6-311(2)(a) has a second branch, and the row leaves it out: "If a stenographic record has been maintained or the parties agree to stipulate, the party appealing shall lodge with the clerk of the court the reporter's transcript of the designated evidence or proceedings or a stipulation covering such items within forty-two days after the filing of the notice of appeal." This is a duty on the appellant, with a deadline. It matters here because the district uses court reporters (AO 2021-E).
   - Fix (rule), after "...once the appellant has deposited the estimated record fee (13-6-311(1)(b), (2)(a))", add: "; if a stenographic record was kept, or the parties stipulate, the appellant must lodge the reporter's transcript of the designated parts (or the stipulation) with the clerk within 42 days after the notice of appeal (13-6-311(2)(a))".
   - Fix (cautious course), add at the end: "; where a court reporter took the proceeding, order the reporter's transcript at once so it can be lodged within 42 days".
   - Fix (notes, add): quote that sentence.
2. The objections sentence compresses (2)(b). The statute gives the parties 14 days to file objections, and if objections are made, the county judge settles them at a hearing.
   - Fix (rule), old: "objections to the record go to the county judge within 14 days of the clerk's written notice that the record is complete (C.R.S. 13-6-311(2)(b))"
   - New: "the parties have 14 days from the clerk's written notice that the record is complete to file objections, which the county judge settles at a hearing (C.R.S. 13-6-311(2)(b))".

The policy text, dates, county list, C.A.R. 10(e) and 13-6-410 all match. The statutes are rightly stated as controlling.

**crt-co-kc-free-legal-clinic: OK.** The page sentence and the flyer text are verbatim, and the notes now say which part of the quote comes from which source. The address, sign-up phone number and "information only" line match the flyer, and the 2023-only schedule is flagged. Optional: add "call the library to confirm the clinic still runs" (the flyer lists only 2023 dates).

**crt-co-kc-ao-2021-e-transcripts-sealed: OK.** Paras. 2-3 were read whole. The sealed setting and its two exceptions, distribution through the preparer or the Managing Court Reporter, the no-redistribution rule, and the split copy-fee sentences ("is responsible for paying" and the permissive "could result") all match. Dates: June 22, 2021, amended November 3, 2025, "effective immediately". The order's own clause on its relation to prior orders is noted.

## Summary
- Serious: closures (24-11-110 missed; the rule wrongly says a non-holiday closure has no continuance) (1).
- Minor: in-person-unless-permission (IV.A.1 good-cause exception and the V motion), ao-2016-a-2-transcripts (the stenographic-record branch of 13-6-311(2)(a); objections wording) (2).
- OK: free-legal-clinic, ao-2021-e-transcripts-sealed (2).
- Waiting on Lexis: closures (C.R.C.P. 6/306), in-person-unless-permission (C.R.C.P. 343, 369).
- This is round 3, the last allowed (SOP rule 80). The three rows above are edited after the last check, so they go in the log's §13 for Claude Code to read against the statute and CJD at sync.
