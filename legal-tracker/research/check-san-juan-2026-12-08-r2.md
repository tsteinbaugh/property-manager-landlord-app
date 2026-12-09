# [Court research] San Juan County Court: independent check, round 2 (2026-12-08)

Staging file: `legal-tracker/research/staging/court-san-juan.csv` (9 rows, all NEEDS_REVIEW). I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/san-juan/CONTACTS-PROPOSED.csv`.

I checked from disk only, after round 1's four edits were applied. I didn't draft these rows or do round 1. I fetched nothing, didn't use Chrome, ran no backend tests, didn't use git, and edited nothing but this report and my scratch folder. I read:
- every row whole and every contact whole;
- `docs/court-research.md`;
- the decision log's "San Juan: drafting" and "San Juan: round 1 applied" sections, and the Dolores and Ouray sections;
- `check-san-juan-2026-12-08-r1.md` and `check-ouray-2026-12-08-r2.md` / `-r3.md`.

My quote checker and calendar model were written before I opened `san-juan/calc/`. I didn't open the drafter's tools or round 1's scratch.

**Counts: 9 checked. OK 8, MINOR 1 (2 findings, 3 edits, all in `crt-co-san-juan-closures` `rule`), SERIOUS 0. Contacts: 6 checked, 6 OK. Not a clean round.** Every stated date, count and tally is right; my model matches all of them. Round 1's four edits are in place and their courses are right. Finding 1 is in round 1's own parenthetical, and the same imprecision appears once more in the row.

| Row | Result |
|---|---|
| crt-co-san-juan-clerk-filing | OK |
| crt-co-san-juan-closures | MINOR (findings 1 and 2) |
| crt-co-san-juan-returns-not-published | OK (round 1's notes edit checked) |
| crt-co-san-juan-remote | OK |
| crt-co-san-juan-self-help | OK |
| crt-co-san-juan-mediation-not-published | OK |
| crt-co-san-juan-sheriff-service-not-published | OK |
| crt-co-san-juan-sheriff-writ-not-published | OK |
| crt-co-san-juan-sc-not-published | OK |

The findings, one line each:
1. **MINOR, closures (rule), Rule 306(a)'s forward carry stated for one reading only (2 places):**
   - Round 1's parenthetical says Rule 306(a) "carries a paper due on a holiday or closure to the next day the court is open". That holds only if Wednesdays and Fridays count as closed, which the row has just left to the courts.
   - On the other reading, 306(a) carries a paper due on Thanksgiving to Friday, November 26, 2027, and one due Tuesday, December 25, 2029 to Wednesday, December 26, 2029. Both are days the courthouse is closed.
   - The assumed-December 24 clause says the same: "carries it to the next day the court is open". For Monday, December 24, 2029 on the open reading, 306(a) carries the paper to Wednesday, December 26.
   - The course (file earlier) is safe and doesn't rely on either sentence.
2. **MINOR (clarity), closures (rule), round 1's July 20, 2028 example:** "whose fifteenth day before is Wednesday, July 5, past Independence Day, Tuesday, July 4, by Monday, July 3, 2028" reads as a run of appositions. The date is right (17 days back); the edit only rewords it.

Fixed copy: `/tmp/claude-1000/s/247620952700/scratchpad/san-juan-r2/fixed.csv`.
- Made by `tools/edits.py`, which asserts that each old text occurs once in the file.
- 9 rows, LF line endings, UTF-8. Only `crt-co-san-juan-closures` `rule` differs from the staging file.
- After the edits, 224/224 pieces still pass and 40/40 negatives are still caught.

The contacts need no change.

## crt-co-san-juan-closures: MINOR

**Finding 1, edit a.** Old (occurs once):
> (Rule 306(a) then carries a paper due on a holiday or closure to the next day the court is open, and one due on a Wednesday or Friday as well if those days count as closed, which is for the courts)

New:
> (Rule 306(a) then carries a paper due on a holiday or closure to the next weekday that isn't one, which may be a Wednesday or Friday unless those days count as closed, and carries one due on a Wednesday or Friday only if they do, which is for the courts)

**Finding 1, edit b.** Old (occurs once):
> (if the court turns out to be closed, Rule 306(a) carries it to the next day the court is open)

New:
> (if the court turns out to be closed, Rule 306(a) carries it forward as above)

**Finding 2.** Old (occurs once):
> for a Thursday, July 20, 2028 small claims trial, whose fifteenth day before is Wednesday, July 5, past Independence Day, Tuesday, July 4, by Monday, July 3, 2028

New:
> for a Thursday, July 20, 2028 small claims trial, the fifteenth day before is Wednesday, July 5, and the Tuesday before it is Independence Day, so by Monday, July 3, 2028

**Is the row still followable? Yes.** It is long, but each step is a separate semicolon clause, in this order:
1. the December 24, 2026 closure;
2. forward filing;
3. Monday's counter hours;
4. counting back (Wednesday or Friday, then holiday, weekend or closure);
5. the assumed December 24s;
6. mailing;
7. the 2027 mailing Fridays;
8. continuance;
9. watching for notices.

Round 1's three edits read cleanly in place, apart from finding 2. Everything else in the row is right, as tested below.

## What I did

**Quotes.** My own script: `/tmp/claude-1000/s/247620952700/scratchpad/san-juan-r2/tools/qc.py` (`python3 -I`, paths as arguments).
- **Normalization:** NFKC; curly quotes and dashes folded; soft hyphen, zero-width space, BOM, no-break space and form feed handled; whitespace collapsed; a space before closing punctuation dropped. HTML stripped by my own regex (scripts, styles and comments first). C.R.S. page headers cut. `rules/lexis/` files cut at "Annotations".
- **Line-break hyphens:** each source tried four ways: joined, kept with a space, kept with no space, and as is. The no-space version is needed for "victim-\nsurvivor" in 13-40-110(3.5) and 122(1)(a.5). I read both passages in title 13.
- **Sources** (195 files, listed in `.../san-juan-r2/srcs.txt`):
  - every `san-juan/*.html` and `san-juan/txt/*`;
  - my own `pdftotext` (raw and `-layout`) of the six `san-juan/media-*.pdf`;
  - `eagle/txt/e-filing-non-attorneys.txt`;
  - `search-redo/txt/doc-06-overview-2026-01.txt`;
  - every `rules/lexis/*.txt`;
  - C.R.S. 2026 titles 13, 18, 24, 30 and 38.
- **Results:** 224/224 pieces found. 56 single-quoted passages in `rule` fields, all in their row's own quote.
- **Planted negatives: 40 near misses, all caught**, each after its unaltered positive control was found (my own list, `tools/neg.tsv`):
  - **Hours:** Monday from 8:00; Monday to 5 p.m.; Wednesday and Friday "OPEN".
  - **Address and phones:** 1575 Greene Street; P O Box 909; a transposed La Plata urgent line; a transposed Pay-by-Phone number.
  - **Docket:** "first Tuesdays"; an "eviction docket".
  - **Access and interpreters:** interpreters "in person"; "stairs or lift".
  - **Virtual courtrooms:** transposed Courtroom A and 1 codes and phone bridge; virtual appearance "allowed" without approval.
  - **Help and fees:** a transposed coordinator phone; help "for a small fee"; full-time county judges; cash accepted by mail; a $35 processing fee.
  - **Orders and e-filing:** 2021-21 reaching "civil cases"; e-filing with a fee waiver; copies of tapes "upon request" in 2005-8.
  - **Closures and holidays:** a 6th JD closure "at noon" on December 24, 2026; Veterans Day on November 18, 2027; the 2027 Christmas observed on Monday, December 27.
  - **24-11-110, Rule 306 and the mailing statute:** "next succeeding business day" without "full" in 24-11-110; "full business day" in 24-11-101(2); Indigenous Peoples Day in Rule 306(a)(2); court closures added to 13-40-112(4)'s business days.
  - **Eviction, mediation and small claims statutes:** five days in 13-40-111(1); "a defense" in 13-40-110; posting allowed on a victim-survivor; ten days in Rule 504(a); the plaintiff's property in 13-6-411.5(2).
  - **Sheriff:** $45 service; a 45-day writ.
  - **Other:** the wrong ODR URL; Division B for Judge Tompkins; "Probate Registrar" for the clerk.
- **Checks on the repo:**
  - `check-court-research.py CO` passes (151 courts, 931 rule rows).
  - Every row pointer in a `rule` field exists in `court-rules-CO.csv`, the staging file or the lease library (read through `library.py join`).
  - `check-court-contacts.py CO` passes on a scratch copy with the 6 contacts appended.

**Calendar: my own model** (`.../san-juan-r2/tools/cal.py`, `ex.py`, `tallies.py`, `cont.py`, `cont2.py`, `words.py`), written before I opened `san-juan/calc/`.
- **Open hours:** Monday noon-4; Tuesday and Thursday 8-12 and 1-4; closed Wednesday, Friday and weekends.
- **Holidays:** C.R.S. 24-11-101(1), with (2)'s Sunday-to-Monday rule, read in the saved title 24. Rule 306(a)(2)'s Columbus Day counts only in a Rule 306 count; the court is open that day (it isn't on the 2027 list, and Cabrini Day is).
- **Closures:**
  - posted: December 24, 2026 (all day: the announcement notes no time for the 6th JD), and the 2027 list;
  - assumed: Monday, December 24, 2029 and Tuesday, December 24, 2030, counted when counting back, and in the continuance test happening or not.
- **Range:** December 7, 2026 through December 31, 2030.

**Dated results, all right:**
- **Eviction count-backs:**
  - Monday, January 25, 2027 → Thursday, January 14;
  - Monday, October 18, 2027 → Thursday, October 7;
  - Thursday, December 31, 2026 → Tuesday, December 22;
  - Monday, December 31, 2029 → Thursday, December 20, 2029;
  - Tuesday, December 31, 2030 → Monday, December 23, 2030.
- **Money appearance:** Thursday, January 7, 2027 (14 days) → Tuesday, December 22, 2026.
- **Small claims (15 days):**
  - Monday, January 11, 2027 → Tuesday, December 22, 2026 (20 days);
  - Thursday, July 20, 2028 → Monday, July 3 (17);
  - Thursday, July 5, 2029 → Monday, June 18 (17);
  - Thursday, January 17, 2030 → Monday, December 31, 2029 (17);
  - Thursday, January 10, 2030 → Thursday, December 20, 2029 (21);
  - Tuesday, January 8, 2030 → Thursday, December 20, 2029 (19).
- **Forward examples:**
  - the Tuesday before Thanksgiving 2027;
  - December 22, 2026 for a paper due December 23-25;
  - January 14, 2027 for one due on Martin Luther King Jr. Day.
- **Mailing:**
  - Tuesday, December 22, 2026 → Wednesday, December 23;
  - Thursday, December 31, 2026 → Monday, January 4, 2027;
  - the 2027 Thursdays → that day or the Friday, right on both readings of the Friday closures.
- **Continuance examples:**
  - December 24, 2026: 1:30 p.m. → Monday, December 28, then Tuesday, December 29; morning → Tuesday, December 29;
  - Thanksgiving 2027 → Monday, November 29 (afternoon) or Tuesday, November 30 (morning);
  - a weather closure on Thursday, January 14, 2027 → Tuesday, January 19;
  - Martin Luther King Jr. Day 2027 → Tuesday, January 19;
  - a closure on Thursday, December 20, 2029, afternoon → Monday, December 24, 2029 attended, then Thursday, December 27.

**Tallies, all equal to the rows and notes:**
- 599 open (filing) days, 4 of them Columbus Days.
- Open days in the 7-to-14-day window: 4 on 454 filing days, 3 on 140, 2 on 5.
- **Latest open day:** service is due 7 days after the summons issues on 527 filing days, 6 on 6, 5 on 13, 3 on 51 and 2 on 2 (Tuesday, December 11 and 18, 2029).
  - The 51 are all Mondays, and round 1's description of them holds. Among them are December 10 and 17, 2029, and September 27, 2027, whose count-back falls on Cabrini Day.
- **Earliest open day:** 0 days on 558, and -4 on the 4 Columbus Days.
- **Small claims:**
  - Monday trials: 18 days on 178, 20 on 8;
  - Tuesday trials: 15 on 178, 19 on 30;
  - Thursday trials: 16 on 201, 17 on 3, 21 on 1.

**Count-backs as the row words them.**
- **The test:** I coded the row's count-back words as a separate function:
  - if the counted day is a Wednesday or Friday, take the Tuesday or Thursday before; if that day is a holiday or closure too, take the last open day before it;
  - else, if the counted day is a legal holiday (Columbus Day included), a weekend or a closure, keep counting back past every Wednesday and Friday.
- **Cases:** every open event day from December 2026 through 2030, at 7, 14 and 15 days, compared with the Rule 306(a) model (Wednesdays and Fridays closed): 1,797 cases.
- **Counted-day kinds covered:** a holiday Monday (Martin Luther King Jr. Day, Memorial Day and others), a holiday Thursday (Thanksgiving, November 11, 2027, July 4, 2030), a holiday Tuesday (July 4, 2028, December 25, 2029, January 1, 2030), Columbus Day, the December 24 closures and the 2027 Fridays.
- **Result: 0 differences.**

**Continuance test.**
- **Cases:** every weekday from December 7, 2026 through 2030 taken as a day the court turns out to be closed, at 9:00 a.m. and 1:30 p.m. Each was run with the assumed December 24s happening or not, and with a Monday read as a full business day or not: 8,496 cases.
- **The law's day:**
  - for a legal holiday, 24-11-101(2): the next day, or past a Sunday;
  - for a closure, or if that next day is closed, 24-11-110: the next full business day.
- **The course's days:** the next Monday afternoon (afternoon times only), Tuesday or Thursday that isn't a holiday or posted closure. A Monday is followed by the next Tuesday or Thursday, and an unposted December 24 is attended and then followed by the next open day.
- **Result: 0 misses.** In every case the law's day is among the course's days and the course's first day is never later, except 770 cases of one known kind. They arise when a Monday is read as a full business day and the original time is in the morning: the law's day is then Monday at that morning hour, when the courthouse is closed.
  - Round 1 noted this, and the row's Tuesday-or-Thursday course for a morning time is the only workable one. No change.

**Forward deadlines.** The course files on or before the due day (on a closed weekday, by the last open day before it) and never relies on an assumed December 24. So it is never later than Rule 306(a) on either reading of Wednesdays and Fridays, or than 24-11-110.

**Compared with `san-juan/calc/san-juan-calendar.out` afterwards:** every dated line agrees. Its forward lines compute Rule 306(a) only with Wednesdays and Fridays closed, which is the reading finding 1 says the row shouldn't state as settled.

**Word diffs against the VERIFIED source rows** (`rule`):
- **Sheriff service and writ (against Archuleta's):** the county name and the pointers only.
- **Mediation (against Archuleta's):** the 20-order listing, the dropped 2016-9 pointer, and the media/153 sentence. Read: media/153 gives only the ODR Find a Mediator URL and names no mediator; its named people are parenting class providers.
- **Small claims (against Dolores's):**
  - the San Juan facts;
  - the first-Thursday docket clause;
  - Archuleta's recordings sentence and appeal step;
  - the extended Thursday and Tuesday count sentences.

**Other unit's facts:** none in any `rule` field beyond the allowed named phrases:
- the overview's part-time sentence;
- the announcement's county list;
- the coordinator's three counties;
- media/153's words;
- the 2016-9 sentence and pointer;
- the La Plata urgent line.

**No row sends the landlord to ask the clerk.** The virtual page's "email ... if you have questions" line is quoted, not a step.

## The points the brief asked about
- **The two readings of the Wednesday and Friday closures under Rule 306(a):**
  - Stated as for the courts in the row's own sentence and in round 1's parenthetical.
  - The course counts them closed going back and never relies on them going forward; for mailing under 13-40-112(4) they are business days. All right.
  - Finding 1 makes the two Rule 306(a) carry statements match that doubt.
- **The holiday-Tuesday count-back step (round 1):** right on every case. It is needed on exactly the 3 Thursday trials of the 17-day kind; no other period or weekday reaches it. Finding 2 is wording only.
- **"goes to Monday, December 28, 2026":** right, and it no longer states the full-business-day reading as settled. The Tuesday, December 29 fallback follows.
- **Clerk-filing:**
  - 2021-21 is stated at the right width (OCR text: "domestic relations cases by pro se parties").
  - 2016-9 isn't on San Juan's 20-item listing (checked: listing titles, 0 hits for 2016-9).
- **The La Plata urgent number for reconnecting:** within the location page's "If your matter is urgent" line. The clerk row and the contacts say it isn't a filing route.
- **The first-Thursday docket:** I agree with not reading it as the eviction return day or the small claims trial day.
- **The National Day of Prayer:** left as a lead, as asked. The notes' dates (May 6, 2027; May 4, 2028; May 3, 2029; May 2, 2030) are first Thursdays.

**Noted, no change:**
- **The Friday in the 2027 mailing sentence ("at the latest the next day, Friday, June 18, December 24 or December 31, 2027"):** it is the outer limit on the reading that those Fridays aren't legal holidays.
  - Mailing on the Thursday filing day is the surer course.
  - Nothing in the sources read says whether mail is collected on those Fridays, so I propose no edit.
  - The VERIFIED Ouray row uses the same wording.
- **Shorthands that land on a holiday:** "a Tuesday filing by Wednesday" sometimes names a Wednesday that is a legal holiday (June 19, 2030; December 25, 2030). It is then earlier than the true deadline, never later.

## Contacts (6): all OK
- The clerk, small claims clerk, district clerk and both courthouse rows match the county, location, Judges and Staff, virtual and Collections pages: address, P O Box 900, phone, email, hours, the December 24, 2026 closure, the courtroom codes and the judges.
- The self_help row shows "Not published" for the address and hours.
- No sheriff_civil row, rightly.
- `crt-co-6jd-ao-2021-24-devices` exists.
