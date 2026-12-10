# [Court research] Closure steps: targeted fix (2026-12-10)

Drafter's report for a targeted fix to VERIFIED Colorado court rows, following the continuance-step fix (`fix-continuance-step-2026-12-10.md`, checks r1 and r2). It covers the four leads those checkers left. Nothing in the live files is changed. The edits are in `/tmp/claude-1000/s/073765674145/scratchpad/cs0/tools/edits-cs.json`: 31 edits to 13 rows, `rule` and `notes` only, every `old` matching the live text exactly once. They are built by `cs0/tools/build.py` and applied with `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/bp1/tools/apply_r1.py RULES CONTACTS EDITS RULES_OUT CONTACTS_OUT`.

## What was read
- **The statutes**, in `~/local-corpus-build/CO/_state/statutes/crs2026-title-24.txt`:
  - C.R.S. 24-11-110, read whole: a filing, appearance or return due "on any day when the public office concerned is closed, or on a Saturday" "shall stand continued to the next succeeding full business day at such public office at the same time and place". It reaches "any public office of the state ... or ... of any political subdivision".
  - C.R.S. 24-11-101(1)-(3). Cabrini day is a legal holiday; Columbus Day isn't. So is "any day appointed or recommended ... as a day of fasting or prayer or thanksgiving", "for the holding of courts". Under (2), a return on a holiday stands continued to "the next succeeding day at the same time and place, unless the next day is Sunday", and then to "the next succeeding secular or business day".
- **The models:** `crt-co-phillips-closures` (read whole) and the continuance-step general rule in Cheyenne, Kiowa, Baca and Prowers. Also the fix report, both check reports and the decision-log section.
- **The saved court pages:**
  - Logan: county and location pages. Courthouse hours 8:00 a.m. to noon and 1:00 to 4:00 p.m.; 2026 closures from noon on November 25, November 27 and December 24.
  - Morgan: county page (Clerk's Office closed from noon on December 11; closed from noon on December 24; closed December 25 and January 1; Clerk's Office closed daily from noon to 1:00 p.m.) and location page (Monday, Wednesday, Thursday and Friday 8:00 a.m. to 4:00 p.m.; Tuesday 8:30 a.m. to 4:00 p.m.).
  - Montezuma: county page (Monday to Friday 8:00 a.m. to 4:30 p.m.; closed December 24-25, 2026 and January 1, 2027) and location page.
  - Kit Carson: county page (the posted 2026 closures; civil returns "the second Tuesday of the month at 1:30 P.M.") and location page.
  - Custer, Park, Chaffee and Gunnison: county and location pages.
  - Rio Blanco: the Rangely and Meeker location pages.
  - The Judicial Branch's December 2026 closure announcement (`custer/closures-christmas-new-year.html`) and 2027 holiday list (`grand/holidays.html`).
- **Denver:** `contact.html` (the "Holiday Schedule & Court Closures" list, 2026 only, and the civil clerk's office hours), `court.html` and `civil.html`. The Denver local rules are in `rules/lexis/denver-county-local-*.txt`; the only text matching holiday, closed or continue is Rule 22, which covers continuances in municipal ordinance infraction cases.
- **The rows in scope, read whole:** the Logan, Morgan, Montezuma, Kit Carson and Denver closures rows; the Chaffee, Park and Gunnison returns rows; the Park and Custer closures rows; and every Rio Blanco row that mentions Rangely.

## Inventory and verdicts
| Lead | Row | Finding | Edit |
|---|---|---|---|
| 1 | `crt-co-logan-closures` | States the statutes and says not to ask for a return on a closure afternoon; no step for a matter the court sets on a closed day, or leaves there | General step added (13th JD examples) |
| 1 | `crt-co-morgan-closures` | Same | General step, plus the Dec 11, 2026 Clerk's-Office-only afternoon and a Tuesday before 8:30 a.m. attended |
| 1 | `crt-co-kc-closures` | Statement and cautious course only | General step added |
| 1 | `crt-co-montezuma-closures` | Statement only (24-11-101(2) was only in its notes) | General step added (closed-all-day examples) |
| 1 | `crt-co-den-closures-vs-legal-holidays` | Statement only | General step, with Denver's own list as the posted list (see below) |
| 2 | `crt-co-chaffee-returns` | Paraphrase "the next day the court is open"; no continuance step anywhere for Chaffee | Paraphrase now in the statutes' words; general step added to the course, with 16-05's clerk's window and call |
| 2 | `crt-co-park-returns` | Paraphrase (the second use; the day-of-prayer clause's use passed round 1's test and is kept) | Paraphrase in the statutes' words, pointing to `crt-co-park-closures` |
| 2 | `crt-co-gunnison-returns` | Paraphrase in the law part; the row's own general step is right | Paraphrase in the statutes' words, pointing to the course |
| 3 | `crt-co-park-closures` | Step only for December 24, 2026 | Now the general step; the December 24 dates kept as an example |
| 3 | `crt-co-custer-closures` | Step only for December 24, 2026 | Now the general step, with Wednesdays and Fridays attended; the December 24 dates kept as an example |
| 4 | `crt-co-rio-blanco-clerk-filing` | "a Monday or Friday when the Rangely location is closed" | "for which the Rangely pages post no hours" |
| 4 | `crt-co-rio-blanco-sc-not-published` | "a Monday or Friday, when Rangely is closed"; note "the Rangely closed days" | Pages' words in both |
| 4 | `crt-co-rio-blanco-returns-not-published` | "which is open only Tuesday, Wednesday and Thursday morning", "Rangely's closed Monday and Friday", "Rangely's closed days", and the same in the notes | Pages' words |

**Checked and left alone:**
- The Logan, Morgan, Montezuma and Kit Carson returns and small claims rows say nothing about closed days.
- Rangely's "Thursday morning" and "closes at noon on Thursdays" are its posted hours.
- The other Rio Blanco rows don't mention Rangely.

## The step
This is the general rule of `crt-co-phillips-closures`, with its legal statement and course. If a return or hearing falls on a day the court turns out to be closed and the court's papers don't reset it, it stands continued as 24-11-110 and 24-11-101(2) say. The landlord:
- goes back at the original time on the next weekday that isn't a 24-11-101 legal holiday and isn't posted as closed at that time (a posted noon closing counts as closed for a time at noon or later);
- comes back on each such weekday until the matter is heard or reset.

The doubtful days are named as attended unless a closure is posted for them: the first Thursday in May, Columbus Day, the Thanksgiving Wednesday and Friday, December 24 and 31, and a Friday before a Saturday holiday.

**Per row:**
- **"In this step"** replaces the model's "unlike the count back above". None of these rows' count-backs treat those days as closed in the same way.
- **13th JD rows:** use Phillips's examples (the December 24, 2026 noon closing).
- **Montezuma:** uses closed-all-day examples (December 24-25, 2026 and January 1, 2027). It also cites 2025-01's warning of unplanned closures.
- **Morgan:** the afternoon of December 11, 2026 names only the Clerk's Office, so it is attended. A Tuesday is attended for a time before 8:30 a.m., when the location page's Tuesday hours start. Without these two, the simulator found misses (below).
- **Custer:** a Wednesday or Friday is attended, as the r1 and r2 checks found. The row's existing reading of the clerk's office is kept.
- **Chaffee, Park and Custer:** keep 11th JD Directive 16-05's clerk's window and call.

**Denver:** it is a home-rule court, so its pages and rules were read first. The rule is the same; the posted list differs.
- **No procedure of its own.** Nothing in Denver's saved pages or local rules sets a closure or continuance procedure for civil cases.
- **Why the statutes reach it.** 24-11-101 ("for the holding of courts") and 24-11-110 (a public office of the state or of a political subdivision) both apply. `crt-co-den-status-charter-rules` says the court must do everything state law requires county courts to do.
- **Its own closure list.**
  - Denver County Court posts its own list, and only 2026's is posted.
  - The Judicial Branch's December 2026 announcement names no Denver County Court closure. So "posted" means Denver's list, and the step points the landlord to it.
  - Denver's 2026 closures that aren't legal holidays (César Chávez Day, Indigenous Peoples' Day, the day after Thanksgiving, the Friday before a Saturday Independence Day) are attended in a later year unless posted.
- **Cabrini Day** is a 24-11-101 legal holiday, so it is skipped, though Denver's list marks it "Judges Only".
- **No noon-closing text.** Denver posts no partial-day closures, so the noon-closing parenthesis is left out.

## Tests (own tools in `/tmp/claude-1000/s/073765674145/scratchpad/cs0/tools/`)
- **`cal.py`, my own calendar:**
  - the 24-11-101(1) holidays with (2)'s Sunday-to-Monday rule (Saturday holidays don't move);
  - the National Day of Prayer and Columbus Day;
  - the Judicial Branch's 2027 Friday closures (June 18, December 24 and December 31, 2027; these don't count as posted for Denver);
  - the unposted days: the Thanksgiving Wednesday and Friday from 2027; December 24 and 31 on a weekday, including December 31, 2026; Friday, November 10, 2028.
- **`sim.py`, my own simulator:**
  - Every weekday from December 10, 2026 through December 31, 2030 is taken as a closed day (or a holiday), at each court's times: Logan and Kit Carson 9:30 a.m. and 1:30 p.m.; Morgan and Denver 8:00 and 9:30 a.m. and 1:30 p.m.; Montezuma and Custer 9:30 a.m. and 1:30 p.m.; Park and Chaffee 10:00 a.m. and 1:30 p.m.; Gunnison 9:30 a.m. and 4:00 p.m.
  - Readings, each either way:
    - the Day of Prayer is a legal holiday;
    - Columbus Day is a legal holiday;
    - a noon closing is a full business day;
    - a day 24-11-101(2) reaches that is open but not a full business day holds the matter;
    - a holiday reached on the way takes 24-11-101(2)'s next day (round 1's reading B);
    - at Custer, a Wednesday or Friday is a day the court is open;
    - at Morgan, a Tuesday before 8:30 a.m. counts as open, and the December 11 Clerk's Office afternoon closes the court.
  - Each unposted day within 24 days is tried five ways: open, noon closing posted or found on the day, closed posted or found on the day. For Denver this covers its 2026-type closures in later years, the Thanksgiving Wednesday, December 24 and 31, and the Fridays before Saturday holidays.
  - Further closures: none, or one unposted all-day closure on any of the next six weekdays; for closed days in May, November and December, also two among them.
  - The statute's day is worked out from 24-11-101(2) for a holiday, otherwise 24-11-110's next full business day. The step passes only if it attends that day.
- **Results (`cs0/out/sim-gen-*.txt`):**

| Court | Cases | Misses | Most days attended (no further closure / one) |
|---|---|---|---|
| Logan | 4,892,736 | 0 | 3 / 4 (Thanksgiving week 2027) |
| Kit Carson | 4,892,736 | 0 | 3 / 4 |
| Montezuma | 4,892,736 | 0 | 3 / 4 |
| Morgan | 29,356,416 | 0 | 4 / 6 (an 8:00 a.m. matter, Tuesday attended) |
| Denver | 8,939,616 | 0 | 3 / 4 |
| Park | 4,892,736 | 0 | 3 / 4 |
| Chaffee | 4,892,736 | 0 | 3 / 4 |
| Gunnison (its existing step) | 4,892,736 | 0 | 3 / 4 |
| Custer | 9,785,472 | 0 | 4 / 8 (Wednesdays and Fridays attended) |

- **Negative controls (the simulator catches misses):**
  - The old one-day step at Kit Carson: 1,424,832 misses.
  - Skipping Morgan's Tuesday before 8:30 a.m. and its December 11 Clerk's Office afternoon: 1,010,528 misses.
  - Skipping Custer's Wednesdays and Fridays: 1,885,120 misses.
- **Worked examples (`ex.py`):** each example the edits state, checked for the statute's possible days on every reading and the days the step attends. All 28 match, for example:
  - Tuesday, November 23, 2027: Wednesday, November 24, Friday, November 26, then Monday, November 29, 2027;
  - Denver, Cabrini Day, Monday, October 4, 2027: Tuesday, October 5;
  - Chaffee, Friday, October 8, 2027: Monday, October 11, then Tuesday, October 12.
- **Dates (`dates.py`):** all 90 weekday-and-date pairs in the new text match my calendar.
- **Applier and check scripts:**
  - `apply_r1.py` on the live files, written to a scratch mirror: "ok 31". Exactly 13 rows changed, in `rule` and `notes` only; the contacts file is byte-identical.
  - `check-court-research.py CO`: "CO: 151 courts, 1003 rule rows", OK.
  - `check-court-contacts.py CO`: OK.
  - The scratch CSV copies were deleted afterwards.

## Every edit (old and new text)
### 1. `crt-co-logan-closures` (rule)

Old:

> don't ask for a return or hearing on a closure afternoon; and if service was counted to a return that moves, check that the new date still leaves the days the statute or rule requires.

New:

> don't ask for a return or hearing on a closure afternoon; if a return or hearing in your case falls on a day the court turns out to be closed (a legal holiday, a closure the county page or the Judicial Branch posts, or a closure for weather or another emergency) and the court's papers don't reset it, it doesn't fail but stands continued to the next full business day 'at the same time and place' (C.R.S. 24-11-110; for a legal holiday, 24-11-101(2) continues it to 'the next succeeding day at the same time and place', or the next business day if that day is a Sunday, and a Saturday or a day the court is closed goes on under 24-11-110), so be at the courthouse at the original time on the next weekday that isn't a legal holiday under 24-11-101 (a holiday that falls on a Sunday is observed on the Monday) and isn't posted as a day the court is closed at that time (a posted noon closing counts as closed for a time at noon or later), and if the court is closed then, or the matter isn't heard or reset that day, come back at the same time on the next such weekday, and again on each one after it, until the matter is heard or reset; in this step, each of these days is such a weekday unless a closure is posted for it: the first Thursday in May, the National Day of Prayer (whether a matter that comes on it stands continued to the next day under 24-11-101(2) is for the courts, co-rule-306-a-time-computation), Columbus Day, the second Monday in October, the Wednesday before or the Friday after Thanksgiving, December 24 or December 31 in a year no closing is posted for it, and a Friday before a Saturday holiday with no closure posted (as Friday, November 10, 2028, before Veterans Day); and on a day with a posted noon closing, a time before noon is attended that morning (a return set on Martin Luther King Jr. Day, Monday, January 18, 2027 stands continued to Tuesday, January 19, 2027; one set for the afternoon of Thursday, December 24, 2026, or on Christmas Day, Friday, December 25, 2026, to Monday, December 28, 2026; each at the same time; a morning one set on Wednesday, December 23, 2026, if the court turns out to be closed that day, goes to the morning of Thursday, December 24, then Monday, December 28, 2026, and an afternoon one to Monday, December 28; after a closure on Tuesday, November 23, 2027, be there on Wednesday, November 24, then Friday, November 26, then Monday, November 29, 2027); follow any notice from the court resetting it, and after any reset, watch the mail for the new date; watch the Logan County page and the Judicial Branch's announcements for later closures; and if service was counted to a return that moves, check that the new date still leaves the days the statute or rule requires.

### 2. `crt-co-logan-closures` (notes)

Old:

> Claude Code against their sources, and a spot-check of 5 rows against the statutes, C.R.C.P. 304(d) and the second amended 13th JD 2021-17; VERIFIED 2026-12-04.

New:

> Claude Code against their sources, and a spot-check of 5 rows against the statutes, C.R.C.P. 304(d) and the second amended 13th JD 2021-17; VERIFIED 2026-12-04. Targeted fix (2026-12-10, continuance step, fix-closure-steps-2026-12-10.md): the row stated the statutes but gave no step for a return or hearing the court sets, or leaves, on a day it turns out to be closed; it now has the general rule of crt-co-phillips-closures (the 13th JD's other model row): come back at the original time on each weekday that isn't a 24-11-101 legal holiday or posted as closed at that time, until the matter is heard or reset, with the unposted days named. Tested with the drafter's own calendar and continuance simulator: every weekday from December 10, 2026 through December 31, 2030 taken as a closed day, at the court's times, under every reading (the National Day of Prayer and Columbus Day legal holidays or not; a noon closing a full business day or not; a day 24-11-101(2) reaches that is open but not a full business day holding the matter or not; a holiday reached along the way taking 24-11-101(2)'s next day or not; each unposted Wednesday before or Friday after Thanksgiving, December 24 or 31 on a weekday, and Friday before a Saturday holiday open, closing at noon or closed, posted or not; a further unposted closure on any of the next six weekdays, and two in May, November and December): the statute's day is always among the days attended (at most 3 days, or 4 if the court closes again).

### 3. `crt-co-morgan-closures` (rule)

Old:

> don't ask for a return or hearing on a closure afternoon; and if service was counted to a return that moves, check that the new date still leaves the days the statute or rule requires.

New:

> don't ask for a return or hearing on a closure afternoon; if a return or hearing in your case falls on a day the court turns out to be closed (a legal holiday, a closure the county page or the Judicial Branch posts, or a closure for weather or another emergency) and the court's papers don't reset it, it doesn't fail but stands continued to the next full business day 'at the same time and place' (C.R.S. 24-11-110; for a legal holiday, 24-11-101(2) continues it to 'the next succeeding day at the same time and place', or the next business day if that day is a Sunday, and a Saturday or a day the court is closed goes on under 24-11-110), so be at the courthouse at the original time on the next weekday that isn't a legal holiday under 24-11-101 (a holiday that falls on a Sunday is observed on the Monday) and isn't posted as a day the court is closed at that time (a posted noon closing counts as closed for a time at noon or later), and if the court is closed then, or the matter isn't heard or reset that day, come back at the same time on the next such weekday, and again on each one after it, until the matter is heard or reset; in this step, each of these days is such a weekday unless a closure is posted for it: the first Thursday in May, the National Day of Prayer (whether a matter that comes on it stands continued to the next day under 24-11-101(2) is for the courts, co-rule-306-a-time-computation), Columbus Day, the second Monday in October, the Wednesday before or the Friday after Thanksgiving, December 24 or December 31 in a year no closing is posted for it, and a Friday before a Saturday holiday with no closure posted (as Friday, November 10, 2028, before Veterans Day); so is the afternoon of Friday, December 11, 2026, since that closing names only the Clerk's Office, and so is a Tuesday for a time before 8:30 a.m., though the location page's Tuesday hours start then; and on a day with a posted noon closing, a time before noon is attended that morning (a return set on Martin Luther King Jr. Day, Monday, January 18, 2027 stands continued to Tuesday, January 19, 2027; one set for the afternoon of Thursday, December 24, 2026, or on Christmas Day, Friday, December 25, 2026, to Monday, December 28, 2026; each at the same time; a morning one set on Wednesday, December 23, 2026, if the court turns out to be closed that day, goes to the morning of Thursday, December 24, then Monday, December 28, 2026, and an afternoon one to Monday, December 28; after a closure on Tuesday, November 23, 2027, be there on Wednesday, November 24, then Friday, November 26, then Monday, November 29, 2027); follow any notice from the court resetting it, and after any reset, watch the mail for the new date; watch the Morgan County page and the Judicial Branch's announcements for later closures; and if service was counted to a return that moves, check that the new date still leaves the days the statute or rule requires.

### 4. `crt-co-morgan-closures` (notes)

Old:

> ied 2026-12-05: 3 independent check rounds (check-morgan-2026-12-05-r1..r3.md), Claude Code's rule 80 reads of round 3's changes and a spot-check of five rules.

New:

> ied 2026-12-05: 3 independent check rounds (check-morgan-2026-12-05-r1..r3.md), Claude Code's rule 80 reads of round 3's changes and a spot-check of five rules. Targeted fix (2026-12-10, continuance step, fix-closure-steps-2026-12-10.md): the row stated the statutes but gave no step for a return or hearing the court sets, or leaves, on a day it turns out to be closed; it now has the general rule of crt-co-phillips-closures: come back at the original time on each weekday that isn't a 24-11-101 legal holiday or posted as closed at that time, until the matter is heard or reset, with the unposted days named; the December 11, 2026 afternoon (a Clerk's Office closing only) and a Tuesday before 8:30 a.m. (saved location-morgan.html: 'Monday, Wednesday, Thursday and Friday: 8:00 a.m. - 4:00 p.m. Tuesday: 8:30 a.m. - 4:00 p.m.') are attended, since neither is posted as a court closure. Tested with the drafter's own calendar and continuance simulator: every weekday from December 10, 2026 through December 31, 2030 taken as a closed day, at the court's times, under every reading (the National Day of Prayer and Columbus Day legal holidays or not; a noon closing a full business day or not; a day 24-11-101(2) reaches that is open but not a full business day holding the matter or not; a holiday reached along the way taking 24-11-101(2)'s next day or not; the December 11, 2026 afternoon a court closure or not; a Tuesday before 8:30 a.m. open or closed; each unposted Wednesday before or Friday after Thanksgiving, December 24 or 31 on a weekday, and Friday before a Saturday holiday open, closing at noon or closed, posted or not; a further unposted closure on any of the next six weekdays, and two in May, November and December): the statute's day is always among the days attended (at most 4 days, or 6 if the court closes again).

### 5. `crt-co-kc-closures` (rule)

Old:

> Cautious course: don't set a return date, filing deadline or trial on a posted closure, and check the page (and the clerk) before picking a date.

New:

> Cautious course: don't set a return date, filing deadline or trial on a posted closure, and check the page (and the clerk) before picking a date; if a return or hearing in your case falls on a day the court turns out to be closed (a legal holiday, a closure the county page or the Judicial Branch posts, or a closure for weather or another emergency) and the court's papers don't reset it, it doesn't fail but stands continued to the next full business day 'at the same time and place' (C.R.S. 24-11-110; for a legal holiday, 24-11-101(2) continues it to 'the next succeeding day at the same time and place', or the next business day if that day is a Sunday, and a Saturday or a day the court is closed goes on under 24-11-110), so be at the courthouse at the original time on the next weekday that isn't a legal holiday under 24-11-101 (a holiday that falls on a Sunday is observed on the Monday) and isn't posted as a day the court is closed at that time (a posted noon closing counts as closed for a time at noon or later), and if the court is closed then, or the matter isn't heard or reset that day, come back at the same time on the next such weekday, and again on each one after it, until the matter is heard or reset; in this step, each of these days is such a weekday unless a closure is posted for it: the first Thursday in May, the National Day of Prayer (whether a matter that comes on it stands continued to the next day under 24-11-101(2) is for the courts, co-rule-306-a-time-computation), Columbus Day, the second Monday in October, the Wednesday before or the Friday after Thanksgiving, December 24 or December 31 in a year no closing is posted for it, and a Friday before a Saturday holiday with no closure posted (as Friday, November 10, 2028, before Veterans Day); and on a day with a posted noon closing, a time before noon is attended that morning (a return set on Martin Luther King Jr. Day, Monday, January 18, 2027 stands continued to Tuesday, January 19, 2027; one set for the afternoon of Thursday, December 24, 2026, or on Christmas Day, Friday, December 25, 2026, to Monday, December 28, 2026; each at the same time; a morning one set on Wednesday, December 23, 2026, if the court turns out to be closed that day, goes to the morning of Thursday, December 24, then Monday, December 28, 2026, and an afternoon one to Monday, December 28; after a closure on Tuesday, November 23, 2027, be there on Wednesday, November 24, then Friday, November 26, then Monday, November 29, 2027); follow any notice from the court resetting it, and after any reset, watch the mail for the new date; watch the Kit Carson County page and the Judicial Branch's announcements for later closures; and if service was counted to a return that moves, check that the new date still leaves the days the statute or rule requires.

### 6. `crt-co-kc-closures` (notes)

Old:

> by Claude Code after reading 24-11-110. Lexis review C (lexis-review-2026-12-02-c.md): fixes applied 2026-12-02 after reading each against the source (rule 80).

New:

> by Claude Code after reading 24-11-110. Lexis review C (lexis-review-2026-12-02-c.md): fixes applied 2026-12-02 after reading each against the source (rule 80). Targeted fix (2026-12-10, continuance step, fix-closure-steps-2026-12-10.md): the row stated the statutes and a cautious course for choosing dates but gave no step for a return or hearing the court sets, or leaves, on a day it turns out to be closed; it now has the general rule of crt-co-phillips-closures: come back at the original time on each weekday that isn't a 24-11-101 legal holiday or posted as closed at that time, until the matter is heard or reset, with the unposted days named (the county page's civil returns are 'the second Tuesday of the month at 1:30 P.M.', so the afternoon examples apply). Tested with the drafter's own calendar and continuance simulator: every weekday from December 10, 2026 through December 31, 2030 taken as a closed day, at the court's times, under every reading (the National Day of Prayer and Columbus Day legal holidays or not; a noon closing a full business day or not; a day 24-11-101(2) reaches that is open but not a full business day holding the matter or not; a holiday reached along the way taking 24-11-101(2)'s next day or not; each unposted Wednesday before or Friday after Thanksgiving, December 24 or 31 on a weekday, and Friday before a Saturday holiday open, closing at noon or closed, posted or not; a further unposted closure on any of the next six weekdays, and two in May, November and December): the statute's day is always among the days attended (at most 3 days, or 4 if the court closes again).

### 7. `crt-co-montezuma-closures` (rule)

Old:

> don't ask for a return or hearing on a closure day; watch the county page for weather closures; and if a return moves because of a closure, check that service still meets the days the statute or rule requires.

New:

> don't ask for a return or hearing on a closure day; watch the county page and the Judicial Branch's announcements for weather and other closures; if a return or hearing in your case falls on a day the court turns out to be closed (a legal holiday, a closure the county page or the Judicial Branch posts, as for December 24, 2026, or an unplanned closure for weather or another reason, which 2025-01 says may happen) and the court's papers don't reset it, it doesn't fail but stands continued to the next full business day 'at the same time and place' (C.R.S. 24-11-110; for a legal holiday, 24-11-101(2) continues it to 'the next succeeding day at the same time and place', or the next business day if that day is a Sunday, and a Saturday or a day the court is closed goes on under 24-11-110), so be at the courthouse at the original time on the next weekday that isn't a legal holiday under 24-11-101 (a holiday that falls on a Sunday is observed on the Monday) and isn't posted as a day the court is closed at that time (a posted noon closing counts as closed for a time at noon or later), and if the court is closed then, or the matter isn't heard or reset that day, come back at the same time on the next such weekday, and again on each one after it, until the matter is heard or reset; in this step, each of these days is such a weekday unless a closure is posted for it: the first Thursday in May, the National Day of Prayer (whether a matter that comes on it stands continued to the next day under 24-11-101(2) is for the courts, co-rule-306-a-time-computation), Columbus Day, the second Monday in October, the Wednesday before or the Friday after Thanksgiving, December 24 or December 31 in a year no closing is posted for it, and a Friday before a Saturday holiday with no closure posted (as Friday, November 10, 2028, before Veterans Day) (a return set on Thursday, December 24 or Friday, December 25, 2026 stands continued to Monday, December 28, 2026, and one set on Friday, January 1, 2027 to Monday, January 4, 2027, each at the same time; after a closure on Tuesday, November 23, 2027, be there on Wednesday, November 24, then Friday, November 26, then Monday, November 29, 2027); follow any notice from the court resetting it, and after any reset, watch the mail for the new date; and if a return moves because of a closure, check that service still meets the days the statute or rule requires.

### 8. `crt-co-montezuma-closures` (notes)

Old:

>  2026-12-05: 3 independent check rounds (check-montezuma-2026-12-05-r1..r3.md), Claude Code's rule 80 reads of round 3's changes and a spot-check of five rules.

New:

>  2026-12-05: 3 independent check rounds (check-montezuma-2026-12-05-r1..r3.md), Claude Code's rule 80 reads of round 3's changes and a spot-check of five rules. Targeted fix (2026-12-10, continuance step, fix-closure-steps-2026-12-10.md): the row stated 24-11-110 but gave no step for a return or hearing the court sets, or leaves, on a day it turns out to be closed (24-11-101(2) was in the notes only); it now has the general rule of crt-co-phillips-closures: come back at the original time on each weekday that isn't a 24-11-101 legal holiday or posted as closed at that time, until the matter is heard or reset, with the unposted days named. Tested with the drafter's own calendar and continuance simulator: every weekday from December 10, 2026 through December 31, 2030 taken as a closed day, at the court's times, under every reading (the National Day of Prayer and Columbus Day legal holidays or not; a noon closing a full business day or not; a day 24-11-101(2) reaches that is open but not a full business day holding the matter or not; a holiday reached along the way taking 24-11-101(2)'s next day or not; each unposted Wednesday before or Friday after Thanksgiving, December 24 or 31 on a weekday, and Friday before a Saturday holiday open, closing at noon or closed, posted or not; a further unposted closure on any of the next six weekdays, and two in May, November and December): the statute's day is always among the days attended (at most 3 days, or 4 if the court closes again).

### 9. `crt-co-den-closures-vs-legal-holidays` (rule)

Old:

> Cautious course: don't plan a filing, service deadline or return date on any day on either list, and file before it.

New:

> Cautious course: don't plan a filing, service deadline or return date on any day on either list, and file before it. If a return or hearing in your case falls on a day the court turns out to be closed (a legal holiday, a day on Denver County Court's closure list, or a closure for weather or another emergency) and the court's papers don't reset it, it doesn't fail but stands continued to the next full business day 'at the same time and place' (C.R.S. 24-11-110; for a legal holiday, 24-11-101(2) continues it to 'the next succeeding day at the same time and place', or the next business day if that day is a Sunday, and a Saturday or a day the court is closed goes on under 24-11-110), so be at the court at the original time on the next weekday that isn't a legal holiday under 24-11-101 (a holiday that falls on a Sunday is observed on the Monday, and Cabrini Day, the first Monday in October, is one, though the court's list marks it 'Judges Only') and isn't a day the court has posted as closed, and if the court is closed then, or the matter isn't heard or reset that day, come back at the same time on the next such weekday, and again on each one after it, until the matter is heard or reset. Denver County Court posts its own closures (the list read is for 2026 only, and the Judicial Branch's December 2026 closure announcement names no Denver County Court closure), so in this step each of these days is such a weekday unless the court posts it as closed that year: the first Thursday in May, the National Day of Prayer (whether a matter that comes on it stands continued to the next day under 24-11-101(2) is for the courts, co-rule-306-a-time-computation), and each weekday the 2026 list closes that isn't a legal holiday (César Chávez Day, Indigenous Peoples' Day, the second Monday in October, the day after Thanksgiving, and a Friday before a Saturday Independence Day). For example, a return set on Christmas Day, Friday, December 25, 2026 stands continued to Monday, December 28, 2026, and one set on Cabrini Day, Monday, October 4, 2027 to Tuesday, October 5, 2027, each at the same time; after a closure on Wednesday, November 24, 2027, be there on Friday, November 26, then Monday, November 29, 2027. Follow any notice from the court resetting it; after any reset, watch the mail for the new date; watch the court's 'Holiday Schedule & Court Closures' list for later closures; and if a return moves, check that service still meets the days the statute or rule requires.

### 10. `crt-co-den-closures-vs-legal-holidays` (notes)

Old:

> wide courts' closures weren't compared. Lexis review C (lexis-review-2026-12-02-c.md): fixes applied 2026-12-02 after reading each against the source (rule 80).

New:

> wide courts' closures weren't compared. Lexis review C (lexis-review-2026-12-02-c.md): fixes applied 2026-12-02 after reading each against the source (rule 80). Targeted fix (2026-12-10, continuance step, fix-closure-steps-2026-12-10.md): the row stated the statutes but gave no step for a return or hearing the court sets, or leaves, on a day it turns out to be closed; it now has the general rule of crt-co-phillips-closures. Denver County Court's own pages and local rules were read first (saved contact.html, the 'Holiday Schedule & Court Closures' list, 2026 only, and the civil clerk's office hours, 'Monday – Friday: 8:00AM – 4:00PM'; court.html, civil.html and the other saved pages; the local rules in rules/lexis/denver-county-local-*.txt, whose only continuance rule, Rule 22, is for municipal ordinance infractions): nothing in them sets a closure or continuance procedure for civil cases, and C.R.S. 24-11-101 ('for the holding of courts') and 24-11-110 (a 'public office of the state ... or ... of any political subdivision') reach Denver County Court as they do the state's county courts (crt-co-den-status-charter-rules: it must do everything state law requires county courts to do). So the rule is the same; what differs is the posted list: the court's own (its 2026 closures that aren't legal holidays are attended in a later year unless posted), not the Judicial Branch's, whose December 2026 announcement names no Denver County Court closure; Cabrini Day, a legal holiday, is skipped though the list marks it 'Judges Only'. Tested with the drafter's own calendar and continuance simulator: every weekday from December 10, 2026 through December 31, 2030 taken as a closed day, at the court's times, under every reading (the National Day of Prayer and Columbus Day legal holidays or not; a noon closing a full business day or not; a day 24-11-101(2) reaches that is open but not a full business day holding the matter or not; a holiday reached along the way taking 24-11-101(2)'s next day or not; each of these, unposted for Denver, open, closing at noon or closed, posted or not: in a later year a day the 2026 list closes that isn't a legal holiday (César Chávez Day, Indigenous Peoples' Day, the day after Thanksgiving), the Wednesday before Thanksgiving, December 24 or 31 on a weekday (December 2026's included) and a Friday before a Saturday holiday (the Judicial Branch's 2027 Friday closures included); a further unposted closure on any of the next six weekdays, and two in May, November and December): the statute's day is always among the days attended (at most 3 days, or 4 if the court closes again).

### 11. `crt-co-chaffee-returns` (rule)

Old:

> stands continued to the next day the court is open, at the same time and place (24-11-101(2), 24-11-110), which may be outside the window and off the Monday docket.

New:

> stands continued to the next full business day at the same time and place (24-11-110; for a legal holiday, 24-11-101(2) continues it to 'the next succeeding day at the same time and place', or the next business day if that day is a Sunday, and a Saturday or a day the court is closed goes on under 24-11-110), which may be outside the window and off the Monday docket (the course below says which days to attend).

### 12. `crt-co-park-returns` (rule)

Old:

> stands continued to the next day the court is open, at the same time and place (24-11-101(2), 24-11-110), which may be outside the window and off the Thursday docket.

New:

> stands continued to the next full business day at the same time and place (24-11-110; for a legal holiday, 24-11-101(2) continues it to 'the next succeeding day at the same time and place', or the next business day if that day is a Sunday, and a Saturday or a day the court is closed goes on under 24-11-110), which may be outside the window and off the Thursday docket (crt-co-park-closures says which days to attend).

### 13. `crt-co-gunnison-returns` (rule)

Old:

> stands continued to the next day the court is open, at the same time and place (24-11-101(2), 24-11-110), which may be outside the window and off the Tuesday docket.

New:

> stands continued to the next full business day at the same time and place (24-11-110; for a legal holiday, 24-11-101(2) continues it to 'the next succeeding day at the same time and place', or the next business day if that day is a Sunday, and a Saturday or a day the court is closed goes on under 24-11-110), which may be outside the window and off the Tuesday docket (the course below says which days to attend).

### 14. `crt-co-park-returns` (notes)

Old:

>  is closed, Columbus Day and the National Day of Prayer as business days as the cautious course (13-40-112(4); 24-11-101(1)); last_checked and status unchanged.

New:

>  is closed, Columbus Day and the National Day of Prayer as business days as the cautious course (13-40-112(4); 24-11-101(1)); last_checked and status unchanged. Targeted fix (2026-12-10, continuance step, fix-closure-steps-2026-12-10.md): the law part said a return on a legal holiday or a day the court is closed stands continued to 'the next day the court is open', narrower than the statutes ('the next succeeding full business day' under C.R.S. 24-11-110; 'the next succeeding day', or after a Sunday 'the next succeeding secular or business day', under 24-11-101(2)) on the readings where a noon closing or another short day isn't a full business day; it now states them in their own words and points to the step that says which days to attend (crt-co-park-closures, given a general step the same day).

### 15. `crt-co-gunnison-returns` (notes)

Old:

>  not; a further closure on any of the next four weekdays): the statute's day is always among the days attended (at most 3 days, or 4 if the court closes again).

New:

>  not; a further closure on any of the next four weekdays): the statute's day is always among the days attended (at most 3 days, or 4 if the court closes again). Targeted fix (2026-12-10, continuance step, fix-closure-steps-2026-12-10.md): the law part said a return on a legal holiday or a day the court is closed stands continued to 'the next day the court is open', narrower than the statutes ('the next succeeding full business day' under C.R.S. 24-11-110; 'the next succeeding day', or after a Sunday 'the next succeeding secular or business day', under 24-11-101(2)) on the readings where a noon closing or another short day isn't a full business day; it now states them in their own words and points to the step that says which days to attend (the row's own continuance step, unchanged).

### 16. `crt-co-chaffee-returns` (rule)

Old:

> ask for a default only after the close of business on the return day; and follow the court's orders in your case.

New:

> ask for a default only after the close of business on the return day; if a return or hearing in your case falls on a day the court turns out to be closed (a legal holiday, a closure the county page or the Judicial Branch posts, as for Thursday, December 24, 2026, or a closure for weather or another emergency) and the court's papers don't reset it, it doesn't fail but stands continued to the next full business day 'at the same time and place' (C.R.S. 24-11-110; for a legal holiday, 24-11-101(2) continues it to 'the next succeeding day at the same time and place', or the next business day if that day is a Sunday, and a Saturday or a day the court is closed goes on under 24-11-110), so be at the courthouse at the original time on the next weekday that isn't a legal holiday under 24-11-101 (a holiday that falls on a Sunday is observed on the Monday) and isn't posted as a day the court is closed at that time (a posted noon closing counts as closed for a time at noon or later), and if the court is closed then, or the matter isn't heard or reset that day, come back at the same time on the next such weekday, and again on each one after it, until the matter is heard or reset; in this step, each of these days is such a weekday unless a closure is posted for it: the first Thursday in May, the National Day of Prayer (whether a matter that comes on it stands continued to the next day under 24-11-101(2) is for the courts, co-rule-306-a-time-computation), Columbus Day, the second Monday in October, the Wednesday before or the Friday after Thanksgiving, December 24 or December 31 in a year no closing is posted for it, and a Friday before a Saturday holiday with no closure posted (as Friday, November 10, 2028, before Veterans Day) (a return set on Martin Luther King Jr. Day, Monday, January 18, 2027 stands continued to Tuesday, January 19, 2027, at the same time; after a closure on Friday, October 8, 2027, be there on Monday, October 11, then Tuesday, October 12, 2027; after one on Tuesday, November 23, 2027, on Wednesday, November 24, then Friday, November 26, then Monday, November 29, 2027), and go to the clerk's window on the first of those days the court is open to be added to that day's docket or rescheduled (you may also call the clerk that morning to reschedule, after conferring with the tenant on alternative dates, as 11th JD Directive 16-05 asks, crt-co-11jd-cjd-16-05-closures); after any reset, watch the mail for the new date, and check that service still meets the days the statute or rule requires; and follow the court's orders in your case.

### 17. `crt-co-chaffee-returns` (notes)

Old:

>  is closed, Columbus Day and the National Day of Prayer as business days as the cautious course (13-40-112(4); 24-11-101(1)); last_checked and status unchanged.

New:

>  is closed, Columbus Day and the National Day of Prayer as business days as the cautious course (13-40-112(4); 24-11-101(1)); last_checked and status unchanged. Targeted fix (2026-12-10, continuance step, fix-closure-steps-2026-12-10.md): the law part said a return on a legal holiday or a day the court is closed stands continued to 'the next day the court is open', narrower than the statutes ('the next succeeding full business day' under C.R.S. 24-11-110; 'the next succeeding day', or after a Sunday 'the next succeeding secular or business day', under 24-11-101(2)) on the readings where a noon closing or another short day isn't a full business day; it now states them in their own words and points to the step that says which days to attend; and the course, which gave no step for a return or hearing on a day the court turns out to be closed (the county page posts November 27 and December 24, 2026), now has the general rule of crt-co-park-closures, with 16-05's clerk's window and call. Tested with the drafter's own calendar and continuance simulator: every weekday from December 10, 2026 through December 31, 2030 taken as a closed day, at the court's times, under every reading (the National Day of Prayer and Columbus Day legal holidays or not; a noon closing a full business day or not; a day 24-11-101(2) reaches that is open but not a full business day holding the matter or not; a holiday reached along the way taking 24-11-101(2)'s next day or not; each unposted Wednesday before or Friday after Thanksgiving, December 24 or 31 on a weekday, and Friday before a Saturday holiday open, closing at noon or closed, posted or not; a further unposted closure on any of the next six weekdays, and two in May, November and December): the statute's day is always among the days attended (at most 3 days, or 4 if the court closes again).

### 18. `crt-co-park-closures` (rule)

Old:

> if a return or hearing in your case was set for December 24, 2026 and the court's papers don't reset it, be at the courthouse at its original time on Monday, December 28, 2026, the next full business day, when 24-11-110 continues it (December 25 is a legal holiday and December 26 and 27 a weekend), and if the court is closed then too, or the matter isn't heard or reset that day, come back at the same time on each next weekday that isn't a legal holiday or a posted closure (Tuesday, December 29, then Wednesday, December 30, 2026) until it is heard or reset, and go to the clerk's window

New:

> if a return or hearing in your case falls on a day the court turns out to be closed (a legal holiday, a closure the county page or the Judicial Branch posts, as for December 24, 2026, or a closure for weather or another emergency) and the court's papers don't reset it, it doesn't fail but stands continued to the next full business day 'at the same time and place' (C.R.S. 24-11-110; for a legal holiday, 24-11-101(2) continues it to 'the next succeeding day at the same time and place', or the next business day if that day is a Sunday, and a Saturday or a day the court is closed goes on under 24-11-110), so be at the courthouse at the original time on the next weekday that isn't a legal holiday under 24-11-101 (a holiday that falls on a Sunday is observed on the Monday) and isn't posted as a day the court is closed at that time (a posted noon closing counts as closed for a time at noon or later), and if the court is closed then, or the matter isn't heard or reset that day, come back at the same time on the next such weekday, and again on each one after it, until the matter is heard or reset; in this step, each of these days is such a weekday unless a closure is posted for it: the first Thursday in May, the National Day of Prayer (whether a matter that comes on it stands continued to the next day under 24-11-101(2) is for the courts, co-rule-306-a-time-computation), Columbus Day, the second Monday in October, the Wednesday before or the Friday after Thanksgiving, December 24 or December 31 in a year no closing is posted for it, and a Friday before a Saturday holiday with no closure posted (as Friday, November 10, 2028, before Veterans Day) (one set for December 24, 2026 is attended on Monday, December 28, 2026, the next full business day, when 24-11-110 continues it (December 25 is a legal holiday and December 26 and 27 a weekend), and if it isn't heard or reset then, on Tuesday, December 29, then Wednesday, December 30, 2026, and each such weekday after; one set on Martin Luther King Jr. Day, Monday, January 18, 2027 stands continued to Tuesday, January 19, 2027; after a closure on Tuesday, November 23, 2027, be there on Wednesday, November 24, then Friday, November 26, then Monday, November 29, 2027), and go to the clerk's window

### 19. `crt-co-park-closures` (notes)

Old:

> eading and with a further closure on any of the next four weekdays: the statute's day is always among the days attended (one day unless the court closes again).

New:

> eading and with a further closure on any of the next four weekdays: the statute's day is always among the days attended (one day unless the court closes again). Targeted fix (2026-12-10, continuance step, fix-closure-steps-2026-12-10.md): the step covered only a return or hearing set for December 24, 2026; it now covers any day the court turns out to be closed, with the general rule of crt-co-phillips-closures (each weekday that isn't a 24-11-101 legal holiday or posted as closed at that time, until the matter is heard or reset, with the unposted days named) and the December 24, 2026 dates kept as an example. Tested with the drafter's own calendar and continuance simulator: every weekday from December 10, 2026 through December 31, 2030 taken as a closed day, at the court's times, under every reading (the National Day of Prayer and Columbus Day legal holidays or not; a noon closing a full business day or not; a day 24-11-101(2) reaches that is open but not a full business day holding the matter or not; a holiday reached along the way taking 24-11-101(2)'s next day or not; each unposted Wednesday before or Friday after Thanksgiving, December 24 or 31 on a weekday, and Friday before a Saturday holiday open, closing at noon or closed, posted or not; a further unposted closure on any of the next six weekdays, and two in May, November and December): the statute's day is always among the days attended (at most 3 days, or 4 if the court closes again).

### 20. `crt-co-custer-closures` (rule)

Old:

> if a return or hearing in your case was set for December 24, 2026 and the court's papers don't reset it, be at the courthouse at its original time on Monday, December 28, 2026, the next full business day, when 24-11-110 continues it (December 25 is a legal holiday and December 26 and 27 a weekend), and if the court is closed then too, or the matter isn't heard or reset that day, come back at the same time on each next weekday that isn't a legal holiday or a posted closure (Tuesday, December 29, then Wednesday, December 30, then Thursday, December 31, 2026) until it is heard or reset, a Wednesday or Friday included: the clerk's office is closed on both every week, but whether the court is closed on them is for the courts, and go to the clerk's window

New:

> if a return or hearing in your case falls on a day the court turns out to be closed (a legal holiday, a closure the county page or the Judicial Branch posts, as for December 24, 2026, or a closure for weather or another emergency) and the court's papers don't reset it, it doesn't fail but stands continued to the next full business day 'at the same time and place' (C.R.S. 24-11-110; for a legal holiday, 24-11-101(2) continues it to 'the next succeeding day at the same time and place', or the next business day if that day is a Sunday, and a Saturday or a day the court is closed goes on under 24-11-110), so be at the courthouse at the original time on the next weekday that isn't a legal holiday under 24-11-101 (a holiday that falls on a Sunday is observed on the Monday) and isn't posted as a day the court is closed at that time (a posted noon closing counts as closed for a time at noon or later), and if the court is closed then, or the matter isn't heard or reset that day, come back at the same time on the next such weekday, and again on each one after it, until the matter is heard or reset, a Wednesday or Friday included: the clerk's office is closed on both every week, but whether the court is closed on them is for the courts; in this step, each of these days is such a weekday unless a closure is posted for it: the first Thursday in May, the National Day of Prayer (whether a matter that comes on it stands continued to the next day under 24-11-101(2) is for the courts, co-rule-306-a-time-computation), Columbus Day, the second Monday in October, the Wednesday before or the Friday after Thanksgiving, December 24 or December 31 in a year no closing is posted for it, and a Friday before a Saturday holiday with no closure posted (as Friday, November 10, 2028, before Veterans Day) (one set for December 24, 2026 is attended on Monday, December 28, 2026, the next full business day, when 24-11-110 continues it (December 25 is a legal holiday and December 26 and 27 a weekend), and if it isn't heard or reset then, on Tuesday, December 29, then Wednesday, December 30, then Thursday, December 31, 2026, and each such weekday after; after a closure on Tuesday, November 23, 2027, be there on Wednesday, November 24, then Friday, November 26, then Monday, November 29, 2027), and go to the clerk's window

### 21. `crt-co-custer-closures` (notes)

Old:

> eading and with a further closure on any of the next four weekdays: the statute's day is always among the days attended (one day unless the court closes again).

New:

> eading and with a further closure on any of the next four weekdays: the statute's day is always among the days attended (one day unless the court closes again). Targeted fix (2026-12-10, continuance step, fix-closure-steps-2026-12-10.md): the step covered only a return or hearing set for December 24, 2026; it now covers any day the court turns out to be closed, with the general rule of crt-co-phillips-closures (each weekday that isn't a 24-11-101 legal holiday or posted as closed at that time, until the matter is heard or reset, Wednesdays and Fridays included, with the unposted days named) and the December 24, 2026 dates kept as an example. Tested with the drafter's own calendar and continuance simulator: every weekday from December 10, 2026 through December 31, 2030 taken as a closed day, at the court's times, under every reading (the National Day of Prayer and Columbus Day legal holidays or not; a noon closing a full business day or not; a day 24-11-101(2) reaches that is open but not a full business day holding the matter or not; a holiday reached along the way taking 24-11-101(2)'s next day or not; a Wednesday or Friday a day the court is open or closed; each unposted Wednesday before or Friday after Thanksgiving, December 24 or 31 on a weekday, and Friday before a Saturday holiday open, closing at noon or closed, posted or not; a further unposted closure on any of the next six weekdays, and two in May, November and December): the statute's day is always among the days attended (at most 4 days, or 8 if the court closes again).

### 22. `crt-co-rio-blanco-clerk-filing` (rule)

Old:

> and a Monday or Friday when the Rangely location is closed is still a business day for that mailing

New:

> and a Monday or Friday, for which the Rangely pages post no hours, is still a business day for that mailing

### 23. `crt-co-rio-blanco-clerk-filing` (notes)

Old:

>  is closed, Columbus Day and the National Day of Prayer as business days as the cautious course (13-40-112(4); 24-11-101(1)); last_checked and status unchanged.

New:

>  is closed, Columbus Day and the National Day of Prayer as business days as the cautious course (13-40-112(4); 24-11-101(1)); last_checked and status unchanged. Targeted fix (2026-12-10, continuance step, fix-closure-steps-2026-12-10.md): the row no longer says as fact that the Rangely location is closed on Mondays and Fridays, only that its pages post no hours for them (saved location-rangely.html: 'Tuesday - Wednesday 8:00 a.m. - 12:00 p.m. and 1:00 p.m. - 5:00 p.m. Thursday 8:00 a.m. - 12:00 p.m.'), as crt-co-rio-blanco-returns-not-published has said since check round 2 of the continuance-step fix; no course changes.

### 24. `crt-co-rio-blanco-sc-not-published` (rule)

Old:

> a Monday or Friday, when Rangely is closed (whether those days count is for the courts, so count them)

New:

> a Monday or Friday, for which the Rangely pages post no hours (whether those days count is for the courts, so count them)

### 25. `crt-co-rio-blanco-sc-not-published` (notes)

Old:

> and the Rangely closed days added to the count back

New:

> and Rangely's Mondays and Fridays (no posted hours) added to the count back

### 26. `crt-co-rio-blanco-sc-not-published` (notes)

Old:

>  U.S.C. 119 ('The President shall issue each year a proclamation designating the first Thursday in May as a National Day of Prayer') on govinfo.gov; both match.

New:

>  U.S.C. 119 ('The President shall issue each year a proclamation designating the first Thursday in May as a National Day of Prayer') on govinfo.gov; both match. Targeted fix (2026-12-10, continuance step, fix-closure-steps-2026-12-10.md): the row no longer says as fact that the Rangely location is closed on Mondays and Fridays, only that its pages post no hours for them (saved location-rangely.html: 'Tuesday - Wednesday 8:00 a.m. - 12:00 p.m. and 1:00 p.m. - 5:00 p.m. Thursday 8:00 a.m. - 12:00 p.m.'), as crt-co-rio-blanco-returns-not-published has said since check round 2 of the continuance-step fix; no course changes.

### 27. `crt-co-rio-blanco-returns-not-published` (rule)

Old:

> For a return at the Rangely Associate Court, which is open only Tuesday, Wednesday and Thursday morning,

New:

> For a return at the Rangely Associate Court, whose pages post hours only for Tuesday, Wednesday and Thursday morning,

### 28. `crt-co-rio-blanco-returns-not-published` (rule)

Old:

> if Rangely's closed Monday and Friday count;

New:

> if Rangely's Monday and Friday count as closed;

### 29. `crt-co-rio-blanco-returns-not-published` (rule)

Old:

> if Rangely's closed days count, a return at Rangely

New:

> if Rangely's Mondays and Fridays count as closed, a return at Rangely

### 30. `crt-co-rio-blanco-returns-not-published` (notes)

Old:

> under the reading that counts Rangely's closed days

New:

> under the reading that counts Rangely's Mondays and Fridays as closed

### 31. `crt-co-rio-blanco-returns-not-published` (notes)

Old:

> he next four weekdays): the statute's day is always among the days attended (at most 3 days at Meeker and 12 at Rangely, or 4 and 13 if the court closes again).

New:

> he next four weekdays): the statute's day is always among the days attended (at most 3 days at Meeker and 12 at Rangely, or 4 and 13 if the court closes again). Targeted fix (2026-12-10, continuance step, fix-closure-steps-2026-12-10.md): the row no longer says as fact that the Rangely location is closed on Mondays and Fridays, only that its pages post no hours for them (saved location-rangely.html: 'Tuesday - Wednesday 8:00 a.m. - 12:00 p.m. and 1:00 p.m. - 5:00 p.m. Thursday 8:00 a.m. - 12:00 p.m.') (the opening of the count back and two of its readings, after check round 2 of the continuance-step fix fixed three others); no course changes.


## Questions for the checker
1. **Morgan.** Is attending the December 11, 2026 afternoon (a Clerk's Office closing only) and a Tuesday before 8:30 a.m. right? Both are attended because neither is a posted court closure, and skipping them misses on some readings. December 11 matters only for a matter carried from December 10.
2. **Lunch hours.** Logan's and Kit Carson's courthouse hours break from noon to 1:00 p.m. The clerk's offices at Morgan (noon to 1:00 p.m.), Custer and Chaffee (noon to 12:30 p.m.) close for lunch. None is treated as "posted as closed at that time", so the step attends. Should a row say so?
3. **Denver.**
   - Is it right to apply the general rule with Denver's own list as the posted list?
   - Is it right to attend its 2026 non-holiday closures in later years unless posted?
   - Is it right to skip Cabrini Day as a legal holiday although the clerk's office may be open ("Judges Only")?
4. **Chaffee.** It has no closures row, so the step went into the returns row's course. Is that the right home, or should a `crt-co-chaffee-closures` row be drafted instead?
5. **Park returns.** The day-of-prayer clause still says "the next day the court is open at that time" (round 1 tested it: 0 misses). Only the law part's paraphrase was changed. Agree?

## Leads (outside this fix)
- **Custer, Friday as a clerk's-office closed day.** Several Custer rows still say as fact that the clerk's office is closed on Fridays:
  - the closures row's opening, and its step's "closed on both every week";
  - `crt-co-custer-clerk-filing`;
  - `crt-co-custer-sc-not-published`.

  The pages close it on Wednesdays and post no Friday hours. The clerk-filing notes record this as a reading of the pages. Same kind of issue as Rangely's.
- **Rows that state only the statute and give no attendance step** (round 1's inventory): Routt eviction returns, Grand small claims Wednesday returns, Moffat returns, Teller clerk filing.
- **Round 1's other leads:** district order rows (the 23rd JD's single "next full business day" step), the 3rd JD's 3:00 p.m. closings, and the December 24, 2026 closures not mentioned in 10 counties' rows.
- **Morgan county page.** It lists the December 11 and December 24 afternoons under "closed on State Holidays" (already noted in the row).
