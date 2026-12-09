# Independent check, round 3 (the last): Ouray County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-ouray.csv` (9 rows, all NEEDS_REVIEW): 8 rows for Ouray County Court (two of them statute-only sheriff rows) and 1 for its Small Claims Division. I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/ouray/CONTACTS-PROPOSED.csv`.

I checked on 2026-12-08 from disk only, after rounds 1 and 2 were applied. I didn't draft the rows or do rounds 1 and 2. I fetched nothing, didn't use Chrome, ran no backend tests, didn't use git and edited nothing but this report (plus my scratch folder). I read:
- every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`) and every contact whole;
- `docs/court-research.md`;
- the decision log's Ouray sections (drafting, round 1 applied, round 2 applied) and the Gunnison, Dolores, Crowley (and, for context, Washington) sections;
- `check-ouray-2026-12-08-r1.md` and `-r2.md`;
- the VERIFIED source rows in `court-rules-CO.csv`, word-diffed against the Ouray rows (`crt-co-gunnison-clerk-filing`, `-remote`, `-self-help`, `-mediation-not-published`, `-sheriff-service-not-published`, `-sheriff-writ-not-published`, `-sc-not-published`; `crt-co-dolores-returns-not-published`, `crt-co-dolores-closures`; `crt-co-7jd-ao-2016-05-closures`, `crt-co-7jd-efiling-paper-fax`).

I wrote my own quote checker and calendar model before opening `ouray/calc/`. I didn't open the drafter's tools or earlier rounds' scratch.

**Counts: 9 checked. OK 8, MINOR 1, SERIOUS 0. Contacts: 6 checked, 6 OK. Not a clean round only by one clarity edit:** 1 edit in `crt-co-ouray-closures` (`rule`). 0 contact edits. Rounds 1 and 2 added no error. Every stated date, count and tally is right; my model matches all of them.

| Row | Result |
|---|---|
| crt-co-ouray-clerk-filing | OK |
| crt-co-ouray-closures | MINOR (finding 1, clarity) |
| crt-co-ouray-returns-not-published | OK |
| crt-co-ouray-remote | OK |
| crt-co-ouray-self-help | OK |
| crt-co-ouray-mediation-not-published | OK |
| crt-co-ouray-sheriff-service-not-published | OK |
| crt-co-ouray-sheriff-writ-not-published | OK |
| crt-co-ouray-sc-not-published | OK |

The finding, in one line:
1. **MINOR (clarity), closures (rule), the continuance gloss "after a Thursday that is the Monday":** the general step ("the next weekday the court is open") is right, but the gloss states the Monday flatly; after a Thursday closure (weather, say) before a Monday legal holiday, 24-11-110 continues the matter to the Tuesday (27 such Thursdays, December 2026 to 2030, e.g. Thursday, January 14, 2027 → Tuesday, January 19). The edit adds "or the Tuesday when that Monday is a legal holiday". Rounds 1 and 2 saw the same shorthand and left it as a lead; I propose the edit because it is a categorical sentence a landlord could follow to a closed courthouse, and it costs nine words.

## What I did

**Quotes.** My own script (`python3 -I`, paths as arguments): `/tmp/claude-1000/s/247620952700/scratchpad/ouray-r3/tools/qc.py`.
- **Normalization:** NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs, no-break spaces and form feeds handled; whitespace collapsed; a space before closing punctuation dropped. HTML stripped by my own regex (scripts, styles, comments first). C.R.S. page headers cut and each ANNOTATION block cut to the next section, part or article heading (checked: 24-11-110's annotation "Public utilities commission is a ..." is in the raw title once and gone after the cut, while 24-11-110's own text stays). `rules/lexis/` files cut at their first Annotations line. Each quote split on `[...]`; each piece tried against each source as is, with line-break hyphens joined, and with them kept.
- **Sources:** every `ouray/*.html`; my own `pdftotext` (raw and `-layout`) of the six `ouray/media-*.pdf`; `montrose/txt/media-13120.txt` (2007-02's text layer); `eagle/txt/e-filing-non-attorneys.txt`; every `rules/lexis/` file; C.R.S. 2026 titles 13, 18, 24, 30 and 38 from `~/local-corpus-build/CO/_state/statutes/`.
- **Results:** 175/175 pieces found, 0 missing, none matched only without spaces. Inside `rule`, 53 single-quoted passages; all are in their row's own quote.
- **Planted negatives: 54 near misses, all caught**, each after its unaltered positive control was found (`tools/neg.tsv`, my own list): Monday-Friday hours; an 8:00 a.m. opening; a 4:30 close; Mondays closed; "until further notice" on the Friday closure; County Court "held daily" or "every Monday"; P.O. Box 436; transposed phone and fax; "541 N. 4th Street"; "Pay-by-Phone"; cash accepted by mail; a transposed collection investigator phone; Monday-Thursday investigator hours; online payments to midnight; Thomasson as Division G; Kail as Jury Commissioner; a transposed Courtroom F code and dial-in; virtual appearance without approval; 2007-02 reaching parties; e-filing with a fee waiver; an eviction started in CCE; transposed coordinator, Colorado Legal Services and UVLA phones; a noon (not all-day) 7th JD closure on December 24, 2026; Delta closed all day; Juneteenth observed June 19, 2027; Christmas 2027 observed on Monday, December 27; Veterans Day 2027 on a Friday; Columbus Day as the first Monday; "including Saturday or Sunday" in 306(a)(2); court closures added to 13-40-112(4)'s business days; "next succeeding business day" without "full" in 24-11-110; "full business day" in 24-11-101(2); five days in 13-40-111(1) and 112(3); ten homes in 13-40-110(1)(d); "a defense"; $45 service; "twice per location"; $300 writ expenses; a 45-day writ; the plaintiff's property in 13-6-411.5(2); ten days in Rule 504(a); a fee-free tape in 13-6-410; a paper-only answer in 2023-04; "District Judge" in 2008-06; a June date on 2026-03; a "sheriff civil division" in the courthouse; 35 days in Rule 312(a); posting allowed on a victim-survivor.
- `check-court-research.py CO` passes on the repo as it stands (151 courts, 922 rule rows). Every pointer in a `rule` field exists in `court-rules-CO.csv`, the staging file or the lease library (read through `library.py join`).

**Calendar: my own model** (`.../ouray-r3/tools/cal.py`, `checks.py`, `tallies.py`), written before I opened `ouray/calc/`.
- **Holidays:** C.R.S. 24-11-101(1) (read in the saved 2026 title 24), with (2)'s Sunday-to-Monday rule; Rule 306(a)(2)'s Columbus Day only in Rule 306 counts. The court is open on Columbus Day and closed on Cabrini Day (the 2027 list).
- **Closures:** every Friday (posted, or lifted in the continuance and forward tests); posted: December 24, 2026 and the 2027 Fridays June 18, December 24 and December 31; assumed: December 24, 2029 (Monday) and 2030 (Tuesday), counted when counting back, and in the continuance test happening or not.
- **Range:** December 7, 2026 through December 31, 2030.
- **Dated results, all right:**
  - 7 back from Monday, January 25, 2027: Thursday, January 14 (Friday, January 15 if Fridays were open); from Monday, October 18, 2027: Thursday, October 7; from Thursday, December 31, 2026, and 14 back from Thursday, January 7, 2027: Wednesday, December 23; from Monday, December 31, 2029: Thursday, December 20, 2029; from Tuesday, December 31, 2030: Monday, December 23, 2030.
  - 15 back from Monday, January 11, 2027: Wednesday, December 23, 2026; from Tuesday, October 26, 2027: Thursday, October 7, 2027; from Tuesday, January 8, 2030 and Wednesday, January 9, 2030: Thursday, December 20, 2029.
  - Mailing (13-40-112(4)): Wednesday, December 23, 2026 → Thursday, December 24; Thursday, December 31, 2026 → Monday, January 4, 2027; Thursdays June 17, December 23 and December 30, 2027 → the Friday (the cautious reading).
  - Continuances (statute vs. course, Friday closure posted or lifted, assumed December 24 closures happening or not): December 24, 2026 → Monday, December 28 (both readings); Thanksgiving, November 25, 2027 → Monday, November 29 (Friday, November 26 if the Friday closure is lifted); January 18, 2027 → Tuesday, January 19; a closure on Thursday, December 20, 2029 → Monday, December 24, 2029 if no closure happens that day, else Wednesday, December 26; a closure on Thursday, January 14, 2027 → Tuesday, January 19 (finding 1).
- **Returns-row tallies, all equal to the notes:** 808 filing days, 4 of them Columbus Days; open days in the 7-to-14-day window 3 on 11 filing days, 4 on 185, 5 on 612; with the latest open day, service due 7 days after issue on 730, 6 on 23, 5 on 2, 3 on 51 and 2 on 2 (Tuesday, December 11 and 18, 2029); with the earliest, 0 on 764 and -4 on the 4 Columbus Days.
- **Small claims, 15 back:** Monday trials 18 (178) or 19 (8); Tuesday 15 (178) or 19 (30, December 24, 2029 among them for January 8, 2030); Wednesday 15 (206), 16 (2) or 20 (1); Thursday 15 (204) or 16 (1). The row's weekday rules, as rounds 1-2 left them, give the right day for every trial (0 mismatches), and the Thursday the Tuesday rule sends you to is countable in every case.
- **Continuance test:** every weekday December 7, 2026 to December 31, 2030 as a day a return turns out closed, at 9:00 a.m. and 1:30 p.m., Friday closure posted or lifted, assumed December 24 closures happening or not: 8,496 cases. Statute day: 24-11-101(2) for a legal holiday (next succeeding day, past a Sunday), with 24-11-110 carrying a Saturday or a closed day to the next full business day; any other closure straight to 24-11-110. Course: next weekday open by what is posted, an unposted December 24 attended, then the next open day if closed. **0 misses.** No partial day is posted for Ouray, so morning and afternoon never differ.
- **The literal gloss "after a Thursday that is the Monday":** wrong in 27 Thursday cases (Monday a legal holiday); with the edit, 0 mismatches over 422 Thursday cases (December 24, 2029 is left to the row's own unposted-December-24 clause).
- **Forward deadlines:** every weekday as a paper's due day; Rule 306(a)'s last day computed with Fridays closed and open (the cautious deadline is the earlier), never relying on an assumed December 24 closure; compared with the rows' course (last open day before a Friday or a closed Thursday; the due day itself on an assumed December 24; else the due day or Rule 306's next day). **Never late**; earlier than needed in 10 safe cases (December 24 and 25, 2026; the 2027 holiday Fridays; the four Columbus Days).
- **Compared with `ouray/calc/ouray-calendar.out` afterwards:** every dated line and every tally agrees; the drafter's 4,248 continuance cases are a subset of mine.

**Word diffs against the VERIFIED source rows** (`rule`): mediation, the county name only; sheriff writ, the county name and pointer; sheriff service, the county name, the verbatim "located in or near the courthouse" clause and the pointers; remote, the court, Courtroom F, Thomasson, the code, the room headings and the phone; self-help, the Colorado Legal Services entry and the dropped forms-and-pamphlets sentence (Ouray's page has none); clerk, the court facts, hours, Friday closure, payment details, 2007-02 for 2008-04, the filing place, the P.O. box and the Friday step; small claims, the court facts, the "held weekly" pointer, the filing place and the closure count; returns, the court facts, the 7th JD sentences, the Friday-only closure clause, the answer-deadline, Columbus Day and continuance steps and the pointers. Every round 1-3 fix of the source rows is kept.

**Leftover facts:** no Gunnison, Dolores, Crowley, Washington or other unit's fact in any `rule` field beyond the allowed named phrases (the announcement's county list and Delta's noon closing; the Delta Combined Court as the collection investigator's office; Colorado Legal Services for "San Miguel and Ouray Counties"); weekday names appear only in computed dates.

**Clerk and process notes:** no row sends the landlord to the clerk with questions (phones are for filing, paying, reconnecting and the coordinator's procedural help; 2016-05's "contact the Clerk of Court" isn't a step). No research notes in a `rule` or `quote` field.

## crt-co-ouray-closures: MINOR (finding 1, clarity)

**What's wrong.** The continuance step reads: "be at the courthouse at the original time, morning or afternoon, on the next weekday the court is open; while the county page posts the Friday closure, after a Thursday that is the Monday (a return set on Thursday, December 24, 2026 ...". The general clause is right, but the gloss says flatly that after a Thursday it "is the Monday". When the court closes on a Thursday (weather, an outage) and the next Monday is a legal holiday (MLK Day, Presidents' Day, Memorial Day, Independence Day observed, Labor Day, Cabrini Day, Juneteenth 2028), 24-11-110 carries the matter to the "next succeeding full business day", the Tuesday. A landlord reading the gloss goes to a closed courthouse on the holiday. My model finds 27 such Thursdays in range (for example Thursday, January 14, 2027 → Tuesday, January 19, 2027). No dated example in the row is wrong.

Replace (rule):
> after a Thursday that is the Monday (a return set on Thursday, December 24, 2026

with:
> after a Thursday that is the Monday, or the Tuesday when that Monday is a legal holiday (a return set on Thursday, December 24, 2026

(The old text occurs once in the file. No quoted passage changes. The amended gloss matches the statutory day on all 422 Thursday cases in range, December 24, 2029 being left to the row's following unposted-December-24 clause.)

**Everything else in the row is right:**
- **Hours and Friday closure:** verbatim from the county and location pages; neither dates the closure; no order on the 176-item listing addresses it.
- **The announcement:** the 7th JD's Gunnison, Montrose, Ouray and San Miguel courts "closed all day" December 24, 2026; Delta at noon; all courts closed December 25, 2026 and January 1, 2027; no 7th JD closure December 31, 2026.
- **The 2027 list:** Veterans Day and Thanksgiving on Thursdays; June 18, December 24 and December 31 Fridays "(observed)" for Saturday holidays (June 19 and December 25, 2027 and January 1, 2028 are Saturdays).
- **2016-05's summary** matches the VERIFIED row; its "contact the Clerk of Court" line is rightly not a step.
- **The "for the courts" width:** Friday counted closed going back, never relied on to extend a deadline; 24-11-110's "public office concerned is closed" also reaches filings, which the course's file-early step covers.
- **Round 1's file-early step and round 2's December 25, 2026 parenthetical:** right; never late (forward test).
- **Round 2's limit on the assumed December 24:** "when counting back" and "file it by that day" are right; Rule 306(a) then carries a closed December 24, 2029 to Wednesday, December 26 and a closed December 24, 2030 to Thursday, December 26, both open.
- **The count-back course and all four examples; the December 31, 2029 and 2030 examples; the mailing course and its 2027 sentence (safe on both readings); the continuance step (0 misses in 8,496 cases).**
- **Readability:** the landlord sentence is long (one semicolon chain of about a dozen steps) but each step is self-contained and in a sensible order: the December 24, 2026 closure; file-early; count back (with the assumed later December 24 limited to it); mailing; continuance; watch. It is followable; the logged lead that the Legal Tracker should show such courses as steps applies here too.

## crt-co-ouray-clerk-filing: OK
- Address, box, phone, fax, email, clerk (Faith Kail, Clerk of Court and Probate Registrar), judge (Thomasson, Division F), hours, Friday closure: match the county, location and Judges and Staff pages.
- Payments: "541 S. 4th Street" and "Phone-by-Phone" verbatim and stated as differences, not conflicts; the payment types, no cash by mail, the P.O. Box 643 mailing address under the Ouray County Courthouse, the Delta collection investigator and the online payment line match the pages.
- 2007-02 at its width (attorneys, district court civil, "case" singular); the e-filing pieces verbatim; the fee-waiver question "for the courts" with a safe course.
- Round 1's file-early edit ("on a Friday, or on a Thursday the court is closed ... the last day before it that the court is open") is right and never late.

## crt-co-ouray-returns-not-published: OK
- No return day published; "County Court held weekly" read at its width, not guessed; the clerk-issued summons course, the "as soon as 7 days ... only that day" warning (0 days on 764 filing days) and the Columbus Day filing warning (-4 on all 4) are right.
- 2023-04, 2008-06 (amended July 15, 2026), 2026-03 (F to G), 13-6-501(5) and the empty Magistrate heading verbatim; Thomasson Division F on all three sources.
- The legal holiday list matches 24-11-101(1); the examples (January 25, 2027 → January 14; December 31, 2026 → December 23) and window tallies match my model; the assumed later December 24 is used only in a count back.

## crt-co-ouray-sc-not-published: OK
- Round 1's Tuesday wording and round 2's notes fix are in place and right; every weekday rule gives the right day for every trial; the three dated examples and all tallies match.
- Venue (13-6-411.5(1)-(2)) with the cautious course; 2008-06, Thomasson and the Rule 511(b) objection; the remote and recordings sentences; the filing place: as in the VERIFIED Gunnison row, with Ouray's facts.

## crt-co-ouray-remote, crt-co-ouray-self-help, crt-co-ouray-mediation-not-published: OK
Each is the VERIFIED Gunnison row with only Ouray's facts changed, each verbatim (Courtroom F, its code and the phone; the Colorado Legal Services entry, with the forms sentence rightly dropped; the county name). The statute controls in residential county court evictions; doubts are "for the courts" with cautious courses.

## crt-co-ouray-sheriff-service-not-published and crt-co-ouray-sheriff-writ-not-published: OK
The VERIFIED Gunnison rows with only the county name, the verbatim "in or near the courthouse" clause and the pointers changed. No fetched page links the sheriff; the rows state statutes only.

## Contacts: 6 OK
All 6 checked against the county, location, Judges and Staff, virtual and Collections pages, the announcement, 2007-02 and `crt-co-7jd-efiling-paper-fax` (AO 2008-05, 2010-04, 97-2): addresses, P.O. box, phones, fax, emails, meeting code and dial-in, hours, the Friday and December 24, 2026 closures, the courtroom location ("top of the front stairway near the main entrance"), the officers and payment details. Round 1's `how_to_file` edit is in place and right. The small claims contact's Monday 18-day line is right (the row carries the holiday exception). No contact edits.

## Leads (not findings)
- **National Day of Prayer (statewide lead already logged in the Washington and Crowley sections):** C.R.S. 24-11-101(1) makes "any day appointed or recommended by ... the president of the United States as a day of ... prayer" a legal holiday, and the President proclaims the National Day of Prayer each year (the first Thursday in May). Ouray is the first unit where this touches the course: the court sits on Thursdays, so if that Thursday is a legal holiday, 12 count-backs in range move a day earlier (7 back from Thursday returns May 13, 2027, May 11, 2028, May 10, 2029, May 9, 2030; 14 back from Thursday money appearances a week later; 15 back from Monday small claims trials May 24, 2027, May 22, 2028, May 21, 2029, May 20, 2030), each to the Wednesday. The rows' holiday list already names the appointment clause; whether a proclamation of that kind counts is for the courts. Best handled in the statewide targeted look rather than one unit.
- **Count-back "if its last day falls on a Friday, finish by the Thursday before":** literal only if that Thursday is open; no Ouray event (returns, appearances, trials Monday to Thursday) can land a 7-, 14- or 15-day count on a Friday, so no edit.
- **The decision log's Judgment calls** still give the small claims Tuesday rule without "or a closure" (rounds 1 and 2 noted it; superseded in the round-applied entries).
- **The drafter's leads still stand:** the Ouray County Sheriff (Chrome); "later unit" wording in `crt-co-7jd-which-orders-govern` and the 7th JD `courts-CO.csv` line; rechecking the undated Friday closure; Hinsdale and San Miguel.

## Fixed copy
`/tmp/claude-1000/s/247620952700/scratchpad/ouray-r3/fixed.csv` (made by `tools/edits.py`): an unedited round trip is byte-identical; the old text occurs once; only `crt-co-ouray-closures` `rule` differs from the staging file; 9 rows, LF endings; after the edit 175/175 pieces still pass and 54/54 negatives are still caught.
