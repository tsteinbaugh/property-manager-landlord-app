# [Court research] Continuance step after a closure: targeted fix (2026-12-10)

Drafter's report for a targeted fix to VERIFIED Colorado court rows. Nothing in the live files is changed: the edits are in `/tmp/claude-1000/s/073765674145/scratchpad/ct0/tools/edits-ct.json` (75 edits, 29 rows, `rule` and `notes` only; no `last_checked` or `verification_status` touched), applied with `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/bp1/tools/apply_r1.py RULES CONTACTS EDITS RULES_OUT CONTACTS_OUT`.

**More than 25 rows change: 29.** Most need only their closed-day step replaced by the general rule; Jackson, Mineral, Hinsdale and Sedgwick keep their own structure with narrower edits.

## What was read
- C.R.S. 24-11-110 (`~/local-corpus-build/CO/_state/statutes/crs2026-title-24.txt`): a filing, appearance or return due "on any day when the public office concerned is closed, or on a Saturday" "shall neither be abated nor defaulted, but the same shall stand continued to the next succeeding full business day at such public office at the same time and place."
- C.R.S. 24-11-101(1)-(2) (same file): the legal holidays (Cabrini Day, the first Monday in October, is on the list; Columbus Day isn't; "any day appointed or recommended by the governor of this state or the president of the United States as a day of fasting or prayer or thanksgiving" is). A Sunday holiday is observed on the Monday. A return or adjourned day on a holiday "shall stand continued to the next succeeding day at the same time and place, unless the next day is Sunday", then to "the next succeeding secular or business day".
- C.R.C.P. 306(a) (`~/court-corpus-build/CO/rules/lexis/crcp-306.txt`): its "legal holiday" list still names "the second Monday in October, observed as Columbus Day" and adds "any other day except Saturday or Sunday when the court is closed". This rule counts periods; it doesn't continue a set matter, so it bears here only through the readings below.
- The models: `crt-co-cheyenne-closures`, `crt-co-kiowa-closures`, `crt-co-phillips-closures`, `crt-co-baca-returns-not-published`, `crt-co-prowers-returns`, and the decision log's Cheyenne, Phillips, Kiowa (round 1: a weekday with no posted hours that isn't said to be closed is still attended) and Baca/Prowers sections.

## Inventory (`out/inventory.tsv`, 75 rows)
Every VERIFIED county court row (layer `court`) that gives a continuance step, or states where a matter on a closed day stands, with its wording and a verdict.
- **29 can fail and change** (list below). Each one sent the landlord to one day (or one day plus a second only after some named days). That misses the statute's day under at least one reading:
  - Columbus Day or the first Thursday in May is a legal holiday. Example: after a closure on Friday, October 8, 2027, the old step sends the landlord to Monday, October 11 only, while under that reading the matter stands on Tuesday, October 12.
  - A noon closing, or an unposted Thanksgiving Wednesday or Friday, December 24 or 31, or Friday before a Saturday holiday, isn't a full business day.
  - A further closure follows, as in Thanksgiving week: after a closure on Wednesday, November 24, 2027, Thanksgiving is Thursday, and if Friday, November 26 is closed without notice, the matter stands on Monday, November 29.
- **5 already carry the general rule** and pass the simulator unchanged: Cheyenne, Kiowa and Phillips closures, and Baca and Prowers returns.
- **10 defer to a closures row** and are right once that row is: Jackson civil returns; Kiowa returns and small claims; Hinsdale, San Juan and San Miguel returns; San Miguel small claims; Mineral civil returns. Two more are statements only (Park and Chaffee returns, below).
- **22 rows have only the day-of-prayer clause** ("be there at the set time, and if it isn't heard that day, also at the same time on the next day the court is open at that time"). It passes for every weekly pattern it appears with: Monday to Friday, Yuma's Friday half-day, and Ouray's and Dolores's posted closed days (0 misses for a return on the first Thursday in May under every reading). It would fail where the next day has no posted hours (Custer) or isn't a court day on one reading (Mineral), and both of those rows change.
- **9 are statements of the statute only**, with no attendance step: Routt eviction returns, Grand small claims Wednesday returns, Logan, Morgan, Montezuma, Kit Carson and Denver closures, Moffat returns, Teller clerk filing. Logan and Morgan tell the landlord not to ask for a return on a closure afternoon, but give no step for one the court sets anyway (see leads).

## The fix
The general rule (`crt-co-cheyenne-closures`, with Phillips's round 1 wording):
- Be at the courthouse at the original time on the next weekday that isn't a 24-11-101 legal holiday and isn't posted as closed at that time. A posted noon closing counts as closed for a time at noon or later.
- If the court is closed then, or the matter isn't heard or reset that day, come back at the same time on the next such weekday, and on each one after it, until the matter is heard or reset.
- In this step, the first Thursday in May, Columbus Day, the Wednesday before and Friday after Thanksgiving, December 24 and 31, and a Friday before a Saturday holiday are each such a weekday unless a closure is posted for it.

Each court's own posted closed days are named:
- Jackson and Ouray: Fridays.
- Dolores: Wednesdays, Fridays, and Thursdays from 11:30 a.m.
- San Juan: Wednesdays, Fridays, and Monday mornings.
- Yuma: Fridays from 1:00 p.m.
- Rangely: Mondays, Fridays, and Thursday afternoons.

Kiowa's lesson is applied:
- Custer: Fridays have no posted hours, so they are attended.
- San Miguel: the courthouse is closed to the public on Fridays, but the page allows Friday appearances, so Fridays are attended, with the page's call-ahead.

The "part of the day" sentence in 9 returns rows sent the landlord to one more day. It now points back to the general rule.

Narrower edits where a row has its own structure:
- **Sedgwick:** Columbus Day is added to its list of unposted days, with an example. Its step already repeats after the others.
- **Jackson:** its repeat list gains Columbus Day, the Wednesday before Thanksgiving and any early-closing day. Its full-hours Tuesday becomes "the next Tuesday not a legal holiday or posted closed at that time", repeated when that Tuesday is closed, a December 24 or 31, or an early-closing day. The general rule would have it attend up to 10 days, because only Tuesdays are full days on one reading; the narrow edit attends at most 4.
- **Mineral:** each of its three steps (next weekday, next Friday, next 2nd or 4th Friday) now repeats after those days. The general rule could mean weeks of daily attendance on the 2nd-and-4th-Friday reading.
- **Hinsdale:** same approach, with the third Friday as its second step.
- **Park, Custer, Gilpin:** their dated steps (December 24, 2026; December 10 and 11, 2026) gain "come back on each next open weekday" after the Monday they name.
- **Mineral small claims and Custer returns:** their day-of-prayer clause now defers to the Mineral step, or names the Friday and then each next weekday but Wednesdays.

Every changed row's notes gain one sentence recording the targeted fix, its date, why the old step could fail, and the test.

## Tests (own tools in `/tmp/claude-1000/s/073765674145/scratchpad/ct0/tools/`)
- `ccal.py`: my own calendar. It covers the 24-11-101 holidays with the Sunday rule, the National Day of Prayer (first Thursday in May), Columbus Day (second Monday in October), the 2027 Judicial Branch Friday closures, and the unposted classes: the Thanksgiving Wednesday and Friday from 2027, December 24 and 31 on weekdays in 2029 and 2030, and Friday, November 10, 2028.
- `sim.py`: the simulator.
  - Every weekday from December 10, 2026 through December 31, 2030 is taken as closed (or as a holiday), at each set time the court's hours allow (morning and afternoon; 8:20 a.m. too for Jackson).
  - The statute's day is computed under every combination of readings:
    - the National Day of Prayer and Columbus Day each a legal holiday or not;
    - a noon closing a full business day or not;
    - a regular short day (Jackson's 1:00 p.m. days, Dolores's and Rangely's Thursdays, Yuma's Friday, San Juan's Monday) a full business day or not;
    - a weekday with no posted hours open or closed (Custer and San Miguel Fridays, Hinsdale);
    - Mineral's three readings of its open days;
    - each unposted class within 40 days open, closing at noon or closed, posted or not;
    - no further closure, or an unposted all-day closure on any of the next four weekdays.
  - Method: the 24-11-101(2) "next succeeding day" for a holiday (then the next business day after a Sunday), otherwise 24-11-110's next full business day, repeated while that day is closed at the time.
- `policies.py` holds the courses as now worded: GEN, JACK, SEDG, MINE and HINS. `final.py` runs them; results are in `out/final-runs.tsv`:

  - ouray: cases 126640, misses 0, most days 2 (after Wednesday, May 5, 2027 at 9:30: Thursday, May 6, 2027; Monday, May 10, 2027)
  - dolores: cases 105280, misses 0, most days 6 (after Tuesday, December 18, 2029 at 9:30: Thursday, December 20, 2029; Monday, December 24, 2029; Thursday, December 27, 2029; Monday, December 31, 2029; Thursday, January 3, 2030; Monday, January 7, 2030)
  - san-juan: cases 105600, misses 0, most days 3 (after Tuesday, May 4, 2027 at 14:00: Thursday, May 6, 2027; Monday, May 10, 2027; Tuesday, May 11, 2027)
  - bent, saguache, costilla, conejos, huerfano, pitkin, elbert, lincoln, gunnison, rio-grande, grand, crowley, archuleta, park, rio-blanco (Meeker): cases 586160, misses 0, most days 3 (after Tuesday, November 23, 2027 at 9:30: Wednesday, November 24, 2027; Friday, November 26, 2027; Monday, November 29, 2027)
  - gilpin: cases 586120, misses 0, most days 3 (after Tuesday, November 23, 2027 at 9:30: Wednesday, November 24, 2027; Friday, November 26, 2027; Monday, November 29, 2027)
  - jackson: cases 191280, misses 0, most days 4 (after Tuesday, December 17, 2030 at 8:20: Wednesday, December 18, 2030; Tuesday, December 24, 2030; Tuesday, December 31, 2030; Tuesday, January 7, 2031)
  - washington (noon closing December 24, 2026): cases 586160, misses 0, most days 3 (after Tuesday, November 23, 2027 at 9:30: Wednesday, November 24, 2027; Friday, November 26, 2027; Monday, November 29, 2027)
  - rio-blanco (Rangely): cases 139360, misses 0, most days 6 (after Wednesday, December 18, 2030 at 9:30: Thursday, December 19, 2030; Tuesday, December 24, 2030; Thursday, December 26, 2030; Tuesday, December 31, 2030; Thursday, January 2, 2031; Tuesday, January 7, 2031)
  - san-miguel: cases 1172320, misses 0, most days 3 (after Wednesday, May 5, 2027 at 9:30: Thursday, May 6, 2027; Friday, May 7, 2027; Monday, May 10, 2027)
  - sedgwick (Columbus Day added): cases 586160, misses 0, most days 3 (after Tuesday, November 23, 2027 at 9:30: Wednesday, November 24, 2027; Friday, November 26, 2027; Monday, November 29, 2027)
  - custer closures and returns: cases 317440, misses 0, most days 3 (after Tuesday, May 4, 2027 at 9:30: Thursday, May 6, 2027; Friday, May 7, 2027; Monday, May 10, 2027)
  - yuma: cases 1062240, misses 0, most days 3 (after Wednesday, May 5, 2027 at 9:30: Thursday, May 6, 2027; Friday, May 7, 2027; Monday, May 10, 2027)
  - the same courts with no 2026 closure posted: cases 586160, misses 0, most days 3 (after Tuesday, November 23, 2027 at 9:30: Wednesday, November 24, 2027; Friday, November 26, 2027; Monday, November 29, 2027)
  - mineral closures and small claims: cases 1758480, misses 0, most days 5 (after Tuesday, November 23, 2027 at 9:30: Wednesday, November 24, 2027; Friday, November 26, 2027; Monday, November 29, 2027; Friday, December 3, 2027; Friday, December 10, 2027)
  - hinsdale: cases 1172320, misses 0, most days 4 (after Tuesday, November 23, 2027 at 9:30: Wednesday, November 24, 2027; Friday, November 26, 2027; Monday, November 29, 2027; Friday, December 17, 2027)
  - unchanged general-rule rows: cheyenne, phillips, baca, prowers: cases 586160, misses 0, most days 3 (after Tuesday, November 23, 2027 at 9:30: Wednesday, November 24, 2027; Friday, November 26, 2027; Monday, November 29, 2027)
  - unchanged general-rule rows: kiowa: cases 1172320, misses 0, most days 3 (after Wednesday, May 5, 2027 at 9:30: Thursday, May 6, 2027; Friday, May 7, 2027; Monday, May 10, 2027)
- **Statute's day always attended**, and the first day attended is never later than it.
- **Most days attended (no further closure):** 3 for Monday-to-Friday courts, Yuma, San Juan, San Miguel and Custer; 2 for Ouray; 4 for Jackson and Hinsdale; 5 for Mineral; 6 for Dolores and Rangely. Dolores and Rangely reach 6 only at year's end in 2029 or 2030, when their short Thursdays and a Monday or Tuesday December 24 and 31 are each doubtful on some reading.
- **Day-of-prayer clause rows, unchanged:** `t5.py` ran the clause on each weekly pattern it appears with: Monday to Friday, with or without the 2026 noon closing; Yuma; Ouray; Dolores; Rangely. 0 misses.
- **Every dated example the edits state** was checked with `checkex.py` against the course and the calendar.
  - All match. Yuma's July 4, 2030 example lists Monday, July 8 after a morning Friday, July 5 as a "then, if it isn't heard or reset" day, which the text now says. (A Jackson July 4, 2028 case in the checker is not stated in any row.)
  - Weekdays: May 6, 2027 is a Thursday; October 11, 2027 a Monday; November 24 and 26, 2027 a Wednesday and Friday; December 28, 2026 a Monday; December 31, 2026 a Thursday; December 14 and 16, 2026 a Monday and Wednesday.
- **Applied to scratch copies of the live files:** `apply_r1.py` prints "ok 75". Only `rule` and `notes` change, in exactly 29 rows; contacts are byte-identical.
- **Check scripts:** `check-court-research.py CO` ("CO: 151 courts, 1003 rule rows OK") and `check-court-contacts.py CO` (OK) both pass on the edited copies. They were run from a scratch tree whose research folder links to the live files, with the two edited CSVs in place.

## Questions for the checker
1. **Convention for times outside a day's hours.** A time outside a day's posted hours (after a noon closing, after a regular early close) is treated as the office closed at that time, as Cheyenne's model did. Two existing exceptions are kept: Rio Blanco's Thursday afternoon at Rangely after a Wednesday holiday, and Jackson attending Monday to Thursday whatever the time. Should any other row attend outside its hours?
2. **Custer Wednesdays.** The pages say the Clerk's Office "will be closed Wednesdays", so Wednesdays are treated as posted closures. Fridays, which the pages simply leave out, are attended. Is a Wednesday a posted closure of the court, or should it be attended too?
3. **San Miguel Fridays.** They are attended in the step, on the page's own Friday-appearance wording, though the courthouse is "closed to the public on Fridays". Agree?
4. **Sedgwick, Jackson, Mineral and Hinsdale** were fixed narrowly, not with the general rule (for Jackson, Mineral and Hinsdale, to keep the days attended small). Is that the right trade?
5. **Washington.** Its own noon-closing logic is replaced by the general rule plus the page's 2026 noon closings, and its Thanksgiving examples are restated. Please read them against the page.
6. **Part-day pointer.** The 9 rows' "part of the day" sentences now say "come back ... on each next such weekday, as above". Is "as above" clear in each row?

## Leads (not done here)
- **Logan, Morgan, Montezuma, Kit Carson and Denver closures** give no step for a matter the court sets on a closure day, only the statute and "don't ask for a return on a closure day". Whether to add the general rule there is a separate decision. The caller named Logan and Morgan as Ouray-shape rows, but they have no attendance step to fix.
- **"Next day the court is open" paraphrases.** Chaffee returns, Park returns and Gunnison returns (in its law part, outside the fixed step) still say a matter on a holiday or closed day "stands continued to the next day the court is open". That is narrower than 24-11-110's "next succeeding full business day" on the holiday readings. A notes-and-wording tidy would match the statute.
- **District order rows are out of scope.** For example, `crt-co-4jd-cjo-22-07-closures` says every case is "reset automatically to the same time on the next business day it is open". El Paso and Teller rows may rely on it.
- **Gilpin's dated steps** cover December 10 and 11, 2026, so the edit matters only if applied before Monday, December 14, 2026.
- **Hinsdale and Mineral weather closures.** A landlord at a courthouse with no posted hours can see a weather closure only if it is posted. The simulator treats an unposted closure as seen on the day.

## Every edit (old and new text)

### 1. `crt-co-bent-returns` (rule)
Old:

> so be at the courthouse at the original time on the first full business day after the closure (a return set on Wednesday, July 4, 2029

New:

> so be at the courthouse at the original time on the next weekday that isn't a legal holiday under 24-11-101 (a holiday that falls on a Sunday is observed on the Monday) and isn't posted as a day the court is closed at that time (a posted noon closing counts as closed for a time at noon or later), and if the court is closed then, or the matter isn't heard or reset that day, come back at the same time on the next such weekday, and again on each one after it, until the matter is heard or reset; in this step, even where counting back treats it as closed, each of these days is such a weekday unless a closure is posted for it: the first Thursday in May, the National Day of Prayer (whether a matter that comes on it stands continued to the next day under 24-11-101(2) is for the courts, co-rule-306-a-time-computation), Columbus Day, the second Monday in October, the Wednesday before or the Friday after Thanksgiving, December 24 or December 31, and a Friday before a Saturday holiday (as Friday, November 10, 2028, before Veterans Day) (after a closure on Wednesday, May 5, 2027, be there on Thursday, May 6, then Friday, May 7, 2027; after one on Friday, October 8, 2027, on Monday, October 11, then Tuesday, October 12, 2027; after one on Tuesday, November 23, 2027, on Wednesday, November 24, then Friday, November 26, then Monday, November 29, 2027; a return set on Wednesday, July 4, 2029

### 2. `crt-co-bent-returns` (rule)
Old:

> also be at the courthouse at the original time on the next full business day (in case the day counts as a closed day under 24-11-110)

New:

> also come back at the same time on each next such weekday, as above, until the matter is heard or reset (in case the day counts as a closed day under 24-11-110)

### 3. `crt-co-bent-returns` (notes)
Appended to the end of the notes:

> Targeted fix (2026-12-10, continuance step, fix-continuance-step-2026-12-10.md): the step for a return or hearing on a day the court turns out to be closed sent the landlord to one day only (the first full business day after the closure), which could miss the day the statute sets ('the next succeeding full business day' under C.R.S. 24-11-110, 'the next succeeding day' under 24-11-101(2)) if the first Thursday in May or Columbus Day is a legal holiday, a noon closing isn't a full business day, or the court closes again (as in Thanksgiving week, when the Thursday and a closed or half-day Friday follow each other); it now has the landlord come back at the original time on each weekday that isn't a 24-11-101 legal holiday or a posted closure until the matter is heard or reset (the general rule of crt-co-cheyenne-closures), those unposted days included. Tested with a continuance simulator: every weekday from December 10, 2026 through December 31, 2030 taken as closed, morning and afternoon, under every reading (a noon closing a full business day or not; the National Day of Prayer and Columbus Day legal holidays or not; each unposted Thanksgiving Wednesday or Friday, later December 24 or 31 and Friday before a Saturday holiday open, closing at noon or closed, posted or not; a further closure on any of the next four weekdays): the statute's day is always among the days attended (at most 3 days).

### 4. `crt-co-saguache-returns` (rule)
Old:

> so be at the courthouse at the original time on the first full business day after the closure (a return set on Friday, December 24, 2027

New:

> so be at the courthouse at the original time on the next weekday that isn't a legal holiday under 24-11-101 (a holiday that falls on a Sunday is observed on the Monday) and isn't posted as a day the court is closed at that time (a posted noon closing counts as closed for a time at noon or later), and if the court is closed then, or the matter isn't heard or reset that day, come back at the same time on the next such weekday, and again on each one after it, until the matter is heard or reset; in this step, even where counting back treats it as closed, each of these days is such a weekday unless a closure is posted for it: the first Thursday in May, the National Day of Prayer (whether a matter that comes on it stands continued to the next day under 24-11-101(2) is for the courts, co-rule-306-a-time-computation), Columbus Day, the second Monday in October, the Wednesday before or the Friday after Thanksgiving, December 24 or December 31, and a Friday before a Saturday holiday (as Friday, November 10, 2028, before Veterans Day) (after a closure on Wednesday, May 5, 2027, be there on Thursday, May 6, then Friday, May 7, 2027; after one on Friday, October 8, 2027, on Monday, October 11, then Tuesday, October 12, 2027; after one on Tuesday, November 23, 2027, on Wednesday, November 24, then Friday, November 26, then Monday, November 29, 2027; a return set on Friday, December 24, 2027

### 5. `crt-co-saguache-returns` (rule)
Old:

> also be at the courthouse at the original time on the next full business day (in case the day counts as a closed day under 24-11-110)

New:

> also come back at the same time on each next such weekday, as above, until the matter is heard or reset (in case the day counts as a closed day under 24-11-110)

### 6. `crt-co-saguache-returns` (notes)
Appended to the end of the notes:

> Targeted fix (2026-12-10, continuance step, fix-continuance-step-2026-12-10.md): the step for a return or hearing on a day the court turns out to be closed sent the landlord to one day only (the first full business day after the closure), which could miss the day the statute sets ('the next succeeding full business day' under C.R.S. 24-11-110, 'the next succeeding day' under 24-11-101(2)) if the first Thursday in May or Columbus Day is a legal holiday, a noon closing isn't a full business day, or the court closes again (as in Thanksgiving week, when the Thursday and a closed or half-day Friday follow each other); it now has the landlord come back at the original time on each weekday that isn't a 24-11-101 legal holiday or a posted closure until the matter is heard or reset (the general rule of crt-co-cheyenne-closures), those unposted days included. Tested with a continuance simulator: every weekday from December 10, 2026 through December 31, 2030 taken as closed, morning and afternoon, under every reading (a noon closing a full business day or not; the National Day of Prayer and Columbus Day legal holidays or not; each unposted Thanksgiving Wednesday or Friday, later December 24 or 31 and Friday before a Saturday holiday open, closing at noon or closed, posted or not; a further closure on any of the next four weekdays): the statute's day is always among the days attended (at most 3 days).

### 7. `crt-co-costilla-returns` (rule)
Old:

> so be at the courthouse at the original time on the first full business day after the closure (a return set on Monday, January 18, 2027

New:

> so be at the courthouse at the original time on the next weekday that isn't a legal holiday under 24-11-101 (a holiday that falls on a Sunday is observed on the Monday) and isn't posted as a day the court is closed at that time (a posted noon closing counts as closed for a time at noon or later), and if the court is closed then, or the matter isn't heard or reset that day, come back at the same time on the next such weekday, and again on each one after it, until the matter is heard or reset; in this step, even where counting back treats it as closed, each of these days is such a weekday unless a closure is posted for it: the first Thursday in May, the National Day of Prayer (whether a matter that comes on it stands continued to the next day under 24-11-101(2) is for the courts, co-rule-306-a-time-computation), Columbus Day, the second Monday in October, the Wednesday before or the Friday after Thanksgiving, December 24 or December 31, and a Friday before a Saturday holiday (as Friday, November 10, 2028, before Veterans Day) (after a closure on Wednesday, May 5, 2027, be there on Thursday, May 6, then Friday, May 7, 2027; after one on Friday, October 8, 2027, on Monday, October 11, then Tuesday, October 12, 2027; after one on Tuesday, November 23, 2027, on Wednesday, November 24, then Friday, November 26, then Monday, November 29, 2027; a return set on Monday, January 18, 2027

### 8. `crt-co-costilla-returns` (rule)
Old:

> also be at the courthouse at the original time on the next full business day (in case the day counts as a closed day under 24-11-110)

New:

> also come back at the same time on each next such weekday, as above, until the matter is heard or reset (in case the day counts as a closed day under 24-11-110)

### 9. `crt-co-costilla-returns` (notes)
Appended to the end of the notes:

> Targeted fix (2026-12-10, continuance step, fix-continuance-step-2026-12-10.md): the step for a return or hearing on a day the court turns out to be closed sent the landlord to one day only (the first full business day after the closure), which could miss the day the statute sets ('the next succeeding full business day' under C.R.S. 24-11-110, 'the next succeeding day' under 24-11-101(2)) if the first Thursday in May or Columbus Day is a legal holiday, a noon closing isn't a full business day, or the court closes again (as in Thanksgiving week, when the Thursday and a closed or half-day Friday follow each other); it now has the landlord come back at the original time on each weekday that isn't a 24-11-101 legal holiday or a posted closure until the matter is heard or reset (the general rule of crt-co-cheyenne-closures), those unposted days included. Tested with a continuance simulator: every weekday from December 10, 2026 through December 31, 2030 taken as closed, morning and afternoon, under every reading (a noon closing a full business day or not; the National Day of Prayer and Columbus Day legal holidays or not; each unposted Thanksgiving Wednesday or Friday, later December 24 or 31 and Friday before a Saturday holiday open, closing at noon or closed, posted or not; a further closure on any of the next four weekdays): the statute's day is always among the days attended (at most 3 days).

### 10. `crt-co-conejos-returns` (rule)
Old:

> so be at the hearing place at the original time on the first full business day after the closure (a return set on Tuesday, July 4, 2028

New:

> so be at the hearing place at the original time on the next weekday that isn't a legal holiday under 24-11-101 (a holiday that falls on a Sunday is observed on the Monday) and isn't posted as a day the court is closed at that time (a posted noon closing counts as closed for a time at noon or later), and if the court is closed then, or the matter isn't heard or reset that day, come back at the same time on the next such weekday, and again on each one after it, until the matter is heard or reset; in this step, even where counting back treats it as closed, each of these days is such a weekday unless a closure is posted for it: the first Thursday in May, the National Day of Prayer (whether a matter that comes on it stands continued to the next day under 24-11-101(2) is for the courts, co-rule-306-a-time-computation), Columbus Day, the second Monday in October, the Wednesday before or the Friday after Thanksgiving, December 24 or December 31, and a Friday before a Saturday holiday (as Friday, November 10, 2028, before Veterans Day) (after a closure on Wednesday, May 5, 2027, be there on Thursday, May 6, then Friday, May 7, 2027; after one on Friday, October 8, 2027, on Monday, October 11, then Tuesday, October 12, 2027; after one on Tuesday, November 23, 2027, on Wednesday, November 24, then Friday, November 26, then Monday, November 29, 2027; a return set on Tuesday, July 4, 2028

### 11. `crt-co-conejos-returns` (rule)
Old:

> also be at the hearing place at the original time on the next full business day (in case the day counts as a closed day under 24-11-110)

New:

> also come back at the same time on each next such weekday, as above, until the matter is heard or reset (in case the day counts as a closed day under 24-11-110)

### 12. `crt-co-conejos-returns` (notes)
Appended to the end of the notes:

> Targeted fix (2026-12-10, continuance step, fix-continuance-step-2026-12-10.md): the step for a return or hearing on a day the court turns out to be closed sent the landlord to one day only (the first full business day after the closure), which could miss the day the statute sets ('the next succeeding full business day' under C.R.S. 24-11-110, 'the next succeeding day' under 24-11-101(2)) if the first Thursday in May or Columbus Day is a legal holiday, a noon closing isn't a full business day, or the court closes again (as in Thanksgiving week, when the Thursday and a closed or half-day Friday follow each other); it now has the landlord come back at the original time on each weekday that isn't a 24-11-101 legal holiday or a posted closure until the matter is heard or reset (the general rule of crt-co-cheyenne-closures), those unposted days included. Tested with a continuance simulator: every weekday from December 10, 2026 through December 31, 2030 taken as closed, morning and afternoon, under every reading (a noon closing a full business day or not; the National Day of Prayer and Columbus Day legal holidays or not; each unposted Thanksgiving Wednesday or Friday, later December 24 or 31 and Friday before a Saturday holiday open, closing at noon or closed, posted or not; a further closure on any of the next four weekdays): the statute's day is always among the days attended (at most 3 days).

### 13. `crt-co-rio-blanco-returns-not-published` (rule)
Old:

> so be at the courthouse at the original time on the first full business day after the closure (a return set on Friday, December 24, 2027 stands continued to Monday, December 27, 2027, at the same time; for a return at Rangely, the next day the Rangely courthouse is open at that time, which for an afternoon return is a Tuesday or Wednesday, since Rangely closes at noon on Thursdays (but if the day it fell on was a legal holiday on a Wednesday, 24-11-101(2) continues it to 'the next succeeding day', so also be at the Rangely courthouse at the original time that Thursday); whether a Thursday, when Rangely is open only in the morning, is a 'full business day' there is for the courts, so if a morning return is continued to a Thursday and isn't heard or reset that day, also be there at the same time on the next Tuesday or Wednesday the Rangely courthouse is open

New:

> so be at the courthouse at the original time on the next weekday that isn't a legal holiday under 24-11-101 (a holiday that falls on a Sunday is observed on the Monday) and isn't posted as a day the court is closed at that time (a posted noon closing counts as closed for a time at noon or later; at Rangely, a Monday or Friday, and a Thursday for a time at noon or later, since Rangely closes at noon on Thursdays), and if the court is closed then, or the matter isn't heard or reset that day, come back at the same time on the next such weekday, and again on each one after it, until the matter is heard or reset; in this step, even where counting back treats it as closed, each of these days is such a weekday unless a closure is posted for it: the first Thursday in May, the National Day of Prayer (whether a matter that comes on it stands continued to the next day under 24-11-101(2) is for the courts, co-rule-306-a-time-computation), Columbus Day, the second Monday in October, the Wednesday before or the Friday after Thanksgiving, December 24 or December 31, and a Friday before a Saturday holiday (as Friday, November 10, 2028, before Veterans Day); whether a Thursday, when Rangely is open only in the morning, is a 'full business day' there is for the courts, so at Rangely a Thursday morning is such a weekday too (at Meeker, after a closure on Wednesday, May 5, 2027, be there on Thursday, May 6, then Friday, May 7, 2027; after one on Friday, October 8, 2027, on Monday, October 11, then Tuesday, October 12, 2027; after one on Tuesday, November 23, 2027, on Wednesday, November 24, then Friday, November 26, then Monday, November 29, 2027; at Rangely, after a closure on Wednesday, May 5, 2027, on Thursday, May 6 for a morning time, then Tuesday, May 11, 2027; a return set on Friday, December 24, 2027 stands continued to Monday, December 27, 2027, at the same time; but if the day a Rangely return fell on was a legal holiday on a Wednesday, 24-11-101(2) continues it to 'the next succeeding day', so also be at the Rangely courthouse at the original time that Thursday, afternoon included

### 14. `crt-co-rio-blanco-returns-not-published` (rule)
Old:

> also be at the courthouse at the original time on the next full business day (in case the day counts as a closed day under 24-11-110)

New:

> also come back at the same time on each next such weekday, as above, until the matter is heard or reset (in case the day counts as a closed day under 24-11-110)

### 15. `crt-co-rio-blanco-returns-not-published` (notes)
Appended to the end of the notes:

> Targeted fix (2026-12-10, continuance step, fix-continuance-step-2026-12-10.md): the step for a return or hearing on a day the court turns out to be closed sent the landlord to one day only (the first full business day after the closure) (at Rangely, the next day it is open at that time, with a second day only after a Thursday), which could miss the day the statute sets ('the next succeeding full business day' under C.R.S. 24-11-110, 'the next succeeding day' under 24-11-101(2)) if the first Thursday in May or Columbus Day is a legal holiday, a noon closing isn't a full business day, or the court closes again (as in Thanksgiving week, when the Thursday and a closed or half-day Friday follow each other); it now has the landlord come back at the original time on each weekday that isn't a 24-11-101 legal holiday or a posted closure until the matter is heard or reset (the general rule of crt-co-cheyenne-closures), those unposted days included. Tested with a continuance simulator: every weekday from December 10, 2026 through December 31, 2030 taken as closed, morning and afternoon, under every reading (a noon closing or a Rangely Thursday a full business day or not; the National Day of Prayer and Columbus Day legal holidays or not; each unposted Thanksgiving Wednesday or Friday, later December 24 or 31 and Friday before a Saturday holiday open, closing at noon or closed, posted or not; a further closure on any of the next four weekdays): the statute's day is always among the days attended (at most 3 at Meeker and 6 at Rangely days).

### 16. `crt-co-yuma-returns-not-published` (rule)
Old:

> so be at the courthouse at the original time on the first full business day after the closure (a return set on Friday, December 24, 2027 stands continued to Monday, December 27, 2027, at the same time); for a legal holiday, 24-11-101(2) continues the return to 'the next succeeding day at the same time and place', and when that day is a Friday (as after Independence Day, Thursday, July 4, 2030), or when the court is closed on a Thursday for any other reason (weather, for example) and the courthouse opens that Friday, whether a Friday, when the courthouse is open only from 8:00 a.m. to 1:00 p.m., is a 'full business day' under 24-11-110 is for the courts, so be at the courthouse at the original time that Friday if it is open then, and if the matter isn't heard or reset that day, also be there at the same time on the next Monday the court is open

New:

> and, for a legal holiday, 24-11-101(2) continues the return to 'the next succeeding day at the same time and place'; so be at the courthouse at the original time on the next weekday that isn't a legal holiday under 24-11-101 (a holiday that falls on a Sunday is observed on the Monday) and isn't posted as a day the court is closed at that time (a posted noon closing counts as closed for a time at noon or later, and a Friday for a time at 1:00 p.m. or later, when the courthouse closes), and if the court is closed then, or the matter isn't heard or reset that day, come back at the same time on the next such weekday, and again on each one after it, until the matter is heard or reset; in this step, even where counting back treats it as closed, each of these days is such a weekday unless a closure is posted for it: the first Thursday in May, the National Day of Prayer (whether a matter that comes on it stands continued to the next day under 24-11-101(2) is for the courts, co-rule-306-a-time-computation), Columbus Day, the second Monday in October, the Wednesday before or the Friday after Thanksgiving, December 24 or December 31, and a Friday before a Saturday holiday (as Friday, November 10, 2028, before Veterans Day); whether a Friday, when the courthouse is open only from 8:00 a.m. to 1:00 p.m., is a 'full business day' under 24-11-110 is for the courts, so a Friday morning is such a weekday too (a return set on Friday, December 24, 2027 stands continued to Monday, December 27, 2027, at the same time; one set on Independence Day, Thursday, July 4, 2030 goes to Friday, July 5 for a morning time (then Monday, July 8, 2030, if it isn't heard or reset that day), or to Monday, July 8 for a time at 1:00 p.m. or later; after a closure on Wednesday, May 5, 2027, be there on Thursday, May 6, then Friday, May 7 for a morning time, then Monday, May 10, 2027; after one on Friday, October 8, 2027, on Monday, October 11, then Tuesday, October 12, 2027; after one on Tuesday, November 23, 2027, on Wednesday, November 24, then Friday, November 26 for a morning time, then Monday, November 29, 2027)

### 17. `crt-co-yuma-returns-not-published` (rule)
Old:

> also be at the courthouse at the original time on the next full business day (in case the day counts as a closed day under 24-11-110)

New:

> also come back at the same time on each next such weekday, as above, until the matter is heard or reset (in case the day counts as a closed day under 24-11-110)

### 18. `crt-co-yuma-returns-not-published` (notes)
Appended to the end of the notes:

> Targeted fix (2026-12-10, continuance step, fix-continuance-step-2026-12-10.md): the step for a return or hearing on a day the court turns out to be closed sent the landlord to one day only (the first full business day after the closure), or a Friday and then the Monday, which could miss the day the statute sets ('the next succeeding full business day' under C.R.S. 24-11-110, 'the next succeeding day' under 24-11-101(2)) if the first Thursday in May or Columbus Day is a legal holiday, a noon closing isn't a full business day, or the court closes again (as in Thanksgiving week, when the Thursday and a closed or half-day Friday follow each other); it now has the landlord come back at the original time on each weekday that isn't a 24-11-101 legal holiday or a posted closure until the matter is heard or reset (the general rule of crt-co-cheyenne-closures), those unposted days included. Tested with a continuance simulator: every weekday from December 10, 2026 through December 31, 2030 taken as closed, morning and afternoon, under every reading (a noon closing or a Friday a full business day or not; the National Day of Prayer and Columbus Day legal holidays or not; each unposted Thanksgiving Wednesday or Friday, later December 24 or 31 and Friday before a Saturday holiday open, closing at noon or closed, posted or not; a further closure on any of the next four weekdays): the statute's day is always among the days attended (at most 3 days).

### 19. `crt-co-huerfano-returns` (rule)
Old:

> be at the courthouse at its original time on the next full business day, when C.R.S. 24-11-110 continues it (for a return set on Friday, December 24, 2027, Monday, December 27, 2027)

New:

> C.R.S. 24-11-110 continues it to the next full business day (for a return set on Friday, December 24, 2027, Monday, December 27, 2027), so be at the courthouse at the original time on the next weekday that isn't a legal holiday under 24-11-101 (a holiday that falls on a Sunday is observed on the Monday) and isn't posted as a day the court is closed at that time (a posted noon closing counts as closed for a time at noon or later), and if the court is closed then, or the matter isn't heard or reset that day, come back at the same time on the next such weekday, and again on each one after it, until the matter is heard or reset; in this step, even where counting back treats it as closed, each of these days is such a weekday unless a closure is posted for it: the first Thursday in May, the National Day of Prayer (whether a matter that comes on it stands continued to the next day under 24-11-101(2) is for the courts, co-rule-306-a-time-computation), Columbus Day, the second Monday in October, the Wednesday before or the Friday after Thanksgiving, December 24 or December 31, and a Friday before a Saturday holiday (as Friday, November 10, 2028, before Veterans Day) (after a closure on Wednesday, May 5, 2027, be there on Thursday, May 6, then Friday, May 7, 2027; after one on Friday, October 8, 2027, on Monday, October 11, then Tuesday, October 12, 2027; after one on Tuesday, November 23, 2027, on Wednesday, November 24, then Friday, November 26, then Monday, November 29, 2027)

### 20. `crt-co-huerfano-returns` (rule)
Old:

> also be at the courthouse at its original time on the next full business day (in case the day counts as a closed day under 24-11-110)

New:

> also come back at the same time on each next such weekday, as above, until the matter is heard or reset (in case the day counts as a closed day under 24-11-110)

### 21. `crt-co-huerfano-returns` (notes)
Appended to the end of the notes:

> Targeted fix (2026-12-10, continuance step, fix-continuance-step-2026-12-10.md): the step for a return or hearing on a day the court turns out to be closed sent the landlord to one day only (the next full business day), which could miss the day the statute sets ('the next succeeding full business day' under C.R.S. 24-11-110, 'the next succeeding day' under 24-11-101(2)) if the first Thursday in May or Columbus Day is a legal holiday, a noon closing isn't a full business day, or the court closes again (as in Thanksgiving week, when the Thursday and a closed or half-day Friday follow each other); it now has the landlord come back at the original time on each weekday that isn't a 24-11-101 legal holiday or a posted closure until the matter is heard or reset (the general rule of crt-co-cheyenne-closures), those unposted days included. Tested with a continuance simulator: every weekday from December 10, 2026 through December 31, 2030 taken as closed, morning and afternoon, under every reading (a noon closing a full business day or not; the National Day of Prayer and Columbus Day legal holidays or not; each unposted Thanksgiving Wednesday or Friday, later December 24 or 31 and Friday before a Saturday holiday open, closing at noon or closed, posted or not; a further closure on any of the next four weekdays): the statute's day is always among the days attended (at most 3 days).

### 22. `crt-co-pitkin-returns` (rule)
Old:

> be at the courthouse at its original time on the next full business day, when C.R.S. 24-11-110 continues it (for a return set on Friday, December 24, 2027, Monday, December 27, 2027)

New:

> C.R.S. 24-11-110 continues it to the next full business day (for a return set on Friday, December 24, 2027, Monday, December 27, 2027), so be at the courthouse at the original time on the next weekday that isn't a legal holiday under 24-11-101 (a holiday that falls on a Sunday is observed on the Monday) and isn't posted as a day the court is closed at that time (a posted noon closing counts as closed for a time at noon or later), and if the court is closed then, or the matter isn't heard or reset that day, come back at the same time on the next such weekday, and again on each one after it, until the matter is heard or reset; in this step, even where counting back treats it as closed, each of these days is such a weekday unless a closure is posted for it: the first Thursday in May, the National Day of Prayer (whether a matter that comes on it stands continued to the next day under 24-11-101(2) is for the courts, co-rule-306-a-time-computation), Columbus Day, the second Monday in October, the Wednesday before or the Friday after Thanksgiving, December 24 or December 31, and a Friday before a Saturday holiday (as Friday, November 10, 2028, before Veterans Day) (after a closure on Wednesday, May 5, 2027, be there on Thursday, May 6, then Friday, May 7, 2027; after one on Friday, October 8, 2027, on Monday, October 11, then Tuesday, October 12, 2027; after one on Tuesday, November 23, 2027, on Wednesday, November 24, then Friday, November 26, then Monday, November 29, 2027)

### 23. `crt-co-pitkin-returns` (rule)
Old:

> also be at the courthouse at its original time on the next full business day (in case the day counts as a closed day under 24-11-110)

New:

> also come back at the same time on each next such weekday, as above, until the matter is heard or reset (in case the day counts as a closed day under 24-11-110)

### 24. `crt-co-pitkin-returns` (notes)
Appended to the end of the notes:

> Targeted fix (2026-12-10, continuance step, fix-continuance-step-2026-12-10.md): the step for a return or hearing on a day the court turns out to be closed sent the landlord to one day only (the next full business day), which could miss the day the statute sets ('the next succeeding full business day' under C.R.S. 24-11-110, 'the next succeeding day' under 24-11-101(2)) if the first Thursday in May or Columbus Day is a legal holiday, a noon closing isn't a full business day, or the court closes again (as in Thanksgiving week, when the Thursday and a closed or half-day Friday follow each other); it now has the landlord come back at the original time on each weekday that isn't a 24-11-101 legal holiday or a posted closure until the matter is heard or reset (the general rule of crt-co-cheyenne-closures), those unposted days included. Tested with a continuance simulator: every weekday from December 10, 2026 through December 31, 2030 taken as closed, morning and afternoon, under every reading (a noon closing a full business day or not; the National Day of Prayer and Columbus Day legal holidays or not; each unposted Thanksgiving Wednesday or Friday, later December 24 or 31 and Friday before a Saturday holiday open, closing at noon or closed, posted or not; a further closure on any of the next four weekdays): the statute's day is always among the days attended (at most 3 days).

### 25. `crt-co-elbert-returns` (rule)
Old:

> so be at the courthouse from 8:00 a.m. (or its opening, if later) through the original time on the first business day after the closure (for a return set on Friday, December 24, 2027, Monday, December 27, 2027), and if the courthouse opens that day for only part of the day, be there again from 8:00 a.m. through the original time on the next full business day

New:

> so be at the courthouse from 8:00 a.m. (or its opening, if later) through the original time on the next weekday that isn't a legal holiday under 24-11-101 (a holiday that falls on a Sunday is observed on the Monday) and isn't posted as a day the court is closed at that time (a posted noon closing counts as closed for a time at noon or later), and if the court is closed then, or the matter isn't heard or reset that day, come back the same way on the next such weekday, and again on each one after it, until the matter is heard or reset; in this step, even where counting back treats it as closed, each of these days is such a weekday unless a closure is posted for it: the first Thursday in May, the National Day of Prayer (whether a matter that comes on it stands continued to the next day under 24-11-101(2) is for the courts, co-rule-306-a-time-computation), Columbus Day, the second Monday in October, the Wednesday before or the Friday after Thanksgiving, December 24 or December 31, and a Friday before a Saturday holiday (as Friday, November 10, 2028, before Veterans Day) (for a return set on Friday, December 24, 2027, Monday, December 27, 2027; after a closure on Wednesday, May 5, 2027, be there on Thursday, May 6, then Friday, May 7, 2027; after one on Friday, October 8, 2027, on Monday, October 11, then Tuesday, October 12, 2027; after one on Tuesday, November 23, 2027, on Wednesday, November 24, then Friday, November 26, then Monday, November 29, 2027)

### 26. `crt-co-elbert-returns` (rule)
Old:

> also be at the courthouse on the next full business day from 8:00 a.m. through the original time (in case the day counts as a closed day under 24-11-110 and the district's order)

New:

> also come back the same way on each next such weekday, as above, until the matter is heard or reset (in case the day counts as a closed day under 24-11-110 and the district's order)

### 27. `crt-co-elbert-returns` (notes)
Appended to the end of the notes:

> Targeted fix (2026-12-10, continuance step, fix-continuance-step-2026-12-10.md): the step for a return or hearing on a day the court turns out to be closed sent the landlord to one or two days only (the first business day after the closure, and the next full business day after a part-day), which could miss the day the statute sets ('the next succeeding full business day' under C.R.S. 24-11-110, 'the next succeeding day' under 24-11-101(2)) if the first Thursday in May or Columbus Day is a legal holiday, a noon closing isn't a full business day, or the court closes again (as in Thanksgiving week, when the Thursday and a closed or half-day Friday follow each other); it now has the landlord come back at the original time on each weekday that isn't a 24-11-101 legal holiday or a posted closure until the matter is heard or reset (the general rule of crt-co-cheyenne-closures), those unposted days included. Tested with a continuance simulator: every weekday from December 10, 2026 through December 31, 2030 taken as closed, morning and afternoon, under every reading (a noon closing a full business day or not; the National Day of Prayer and Columbus Day legal holidays or not; each unposted Thanksgiving Wednesday or Friday, later December 24 or 31 and Friday before a Saturday holiday open, closing at noon or closed, posted or not; a further closure on any of the next four weekdays): the statute's day is always among the days attended (at most 3 days).

### 28. `crt-co-lincoln-returns` (rule)
Old:

> so be at the courthouse from 8:00 a.m. (or its opening, if later) through the original time on the first business day after the closure (for a return set on Friday, December 24, 2027, Monday, December 27, 2027), and if the courthouse opens that day for only part of the day, be there again from 8:00 a.m. through the original time on the next full business day

New:

> so be at the courthouse from 8:00 a.m. (or its opening, if later) through the original time on the next weekday that isn't a legal holiday under 24-11-101 (a holiday that falls on a Sunday is observed on the Monday) and isn't posted as a day the court is closed at that time (a posted noon closing counts as closed for a time at noon or later), and if the court is closed then, or the matter isn't heard or reset that day, come back the same way on the next such weekday, and again on each one after it, until the matter is heard or reset; in this step, even where counting back treats it as closed, each of these days is such a weekday unless a closure is posted for it: the first Thursday in May, the National Day of Prayer (whether a matter that comes on it stands continued to the next day under 24-11-101(2) is for the courts, co-rule-306-a-time-computation), Columbus Day, the second Monday in October, the Wednesday before or the Friday after Thanksgiving, December 24 or December 31, and a Friday before a Saturday holiday (as Friday, November 10, 2028, before Veterans Day) (for a return set on Friday, December 24, 2027, Monday, December 27, 2027; after a closure on Wednesday, May 5, 2027, be there on Thursday, May 6, then Friday, May 7, 2027; after one on Friday, October 8, 2027, on Monday, October 11, then Tuesday, October 12, 2027; after one on Tuesday, November 23, 2027, on Wednesday, November 24, then Friday, November 26, then Monday, November 29, 2027)

### 29. `crt-co-lincoln-returns` (rule)
Old:

> also be at the courthouse on the next full business day from 8:00 a.m. through the original time (in case the day counts as a closed day under 24-11-110 and the district's order)

New:

> also come back the same way on each next such weekday, as above, until the matter is heard or reset (in case the day counts as a closed day under 24-11-110 and the district's order)

### 30. `crt-co-lincoln-returns` (notes)
Appended to the end of the notes:

> Targeted fix (2026-12-10, continuance step, fix-continuance-step-2026-12-10.md): the step for a return or hearing on a day the court turns out to be closed sent the landlord to one or two days only (the first business day after the closure, and the next full business day after a part-day), which could miss the day the statute sets ('the next succeeding full business day' under C.R.S. 24-11-110, 'the next succeeding day' under 24-11-101(2)) if the first Thursday in May or Columbus Day is a legal holiday, a noon closing isn't a full business day, or the court closes again (as in Thanksgiving week, when the Thursday and a closed or half-day Friday follow each other); it now has the landlord come back at the original time on each weekday that isn't a 24-11-101 legal holiday or a posted closure until the matter is heard or reset (the general rule of crt-co-cheyenne-closures), those unposted days included. Tested with a continuance simulator: every weekday from December 10, 2026 through December 31, 2030 taken as closed, morning and afternoon, under every reading (a noon closing a full business day or not; the National Day of Prayer and Columbus Day legal holidays or not; each unposted Thanksgiving Wednesday or Friday, later December 24 or 31 and Friday before a Saturday holiday open, closing at noon or closed, posted or not; a further closure on any of the next four weekdays): the statute's day is always among the days attended (at most 3 days).

### 31. `crt-co-gunnison-returns` (rule)
Old:

> be at the courthouse at its original time on the next full business day, when C.R.S. 24-11-110 continues it, and watch the mail

New:

> C.R.S. 24-11-110 continues it to the next full business day, so be at the courthouse at the original time on the next weekday that isn't a legal holiday under 24-11-101 (a holiday that falls on a Sunday is observed on the Monday) and isn't posted as a day the court is closed at that time (a posted noon closing counts as closed for a time at noon or later), and if the court is closed then, or the matter isn't heard or reset that day, come back at the same time on the next such weekday, and again on each one after it, until the matter is heard or reset; in this step, even where counting back treats it as closed, each of these days is such a weekday unless a closure is posted for it: the first Thursday in May, the National Day of Prayer (whether a matter that comes on it stands continued to the next day under 24-11-101(2) is for the courts, co-rule-306-a-time-computation), Columbus Day, the second Monday in October, the Wednesday before or the Friday after Thanksgiving, December 24 or December 31, and a Friday before a Saturday holiday (as Friday, November 10, 2028, before Veterans Day) (after a closure on Wednesday, May 5, 2027, be there on Thursday, May 6, then Friday, May 7, 2027; after one on Friday, October 8, 2027, on Monday, October 11, then Tuesday, October 12, 2027; after one on Tuesday, November 23, 2027, on Wednesday, November 24, then Friday, November 26, then Monday, November 29, 2027), and watch the mail

### 32. `crt-co-gunnison-returns` (notes)
Appended to the end of the notes:

> Targeted fix (2026-12-10, continuance step, fix-continuance-step-2026-12-10.md): the step for a return or hearing on a day the court turns out to be closed sent the landlord to one day only (the next full business day), which could miss the day the statute sets ('the next succeeding full business day' under C.R.S. 24-11-110, 'the next succeeding day' under 24-11-101(2)) if the first Thursday in May or Columbus Day is a legal holiday, a noon closing isn't a full business day, or the court closes again (as in Thanksgiving week, when the Thursday and a closed or half-day Friday follow each other); it now has the landlord come back at the original time on each weekday that isn't a 24-11-101 legal holiday or a posted closure until the matter is heard or reset (the general rule of crt-co-cheyenne-closures), those unposted days included. Tested with a continuance simulator: every weekday from December 10, 2026 through December 31, 2030 taken as closed, morning and afternoon, under every reading (a noon closing a full business day or not; the National Day of Prayer and Columbus Day legal holidays or not; each unposted Thanksgiving Wednesday or Friday, later December 24 or 31 and Friday before a Saturday holiday open, closing at noon or closed, posted or not; a further closure on any of the next four weekdays): the statute's day is always among the days attended (at most 3 days).

### 33. `crt-co-rio-grande-returns` (rule)
Old:

> so be at the courthouse then, and also follow

New:

> so be at the courthouse at the original time on the next weekday that isn't a legal holiday under 24-11-101 (a holiday that falls on a Sunday is observed on the Monday) and isn't posted as a day the court is closed at that time (a posted noon closing counts as closed for a time at noon or later), and if the court is closed then, or the matter isn't heard or reset that day, come back at the same time on the next such weekday, and again on each one after it, until the matter is heard or reset; in this step, each of these days is such a weekday unless a closure is posted for it: the first Thursday in May, the National Day of Prayer (whether a matter that comes on it stands continued to the next day under 24-11-101(2) is for the courts, co-rule-306-a-time-computation), Columbus Day, the second Monday in October, the Wednesday before or the Friday after Thanksgiving, December 24 or December 31, and a Friday before a Saturday holiday (as Friday, November 10, 2028, before Veterans Day) (after a closure on Wednesday, May 5, 2027, be there on Thursday, May 6, then Friday, May 7, 2027; after one on Friday, October 8, 2027, on Monday, October 11, then Tuesday, October 12, 2027; after one on Tuesday, November 23, 2027, on Wednesday, November 24, then Friday, November 26, then Monday, November 29, 2027), and also follow

### 34. `crt-co-rio-grande-returns` (notes)
Appended to the end of the notes:

> Targeted fix (2026-12-10, continuance step, fix-continuance-step-2026-12-10.md): the step for a return or hearing on a day the court turns out to be closed sent the landlord to one day only (the next full business day), which could miss the day the statute sets ('the next succeeding full business day' under C.R.S. 24-11-110, 'the next succeeding day' under 24-11-101(2)) if the first Thursday in May or Columbus Day is a legal holiday, a noon closing isn't a full business day, or the court closes again (as in Thanksgiving week, when the Thursday and a closed or half-day Friday follow each other); it now has the landlord come back at the original time on each weekday that isn't a 24-11-101 legal holiday or a posted closure until the matter is heard or reset (the general rule of crt-co-cheyenne-closures), those unposted days included. Tested with a continuance simulator: every weekday from December 10, 2026 through December 31, 2030 taken as closed, morning and afternoon, under every reading (a noon closing a full business day or not; the National Day of Prayer and Columbus Day legal holidays or not; each unposted Thanksgiving Wednesday or Friday, later December 24 or 31 and Friday before a Saturday holiday open, closing at noon or closed, posted or not; a further closure on any of the next four weekdays): the statute's day is always among the days attended (at most 3 days).

### 35. `crt-co-grand-returns` (rule)
Old:

> so be at the courthouse then unless the court's papers set another date

New:

> so be at the courthouse at the original time on the next weekday that isn't a legal holiday under 24-11-101 (a holiday that falls on a Sunday is observed on the Monday) and isn't posted as a day the court is closed at that time (a posted noon closing counts as closed for a time at noon or later), and if the court is closed then, or the matter isn't heard or reset that day, come back at the same time on the next such weekday, and again on each one after it, until the matter is heard or reset; in this step, each of these days is such a weekday unless a closure is posted for it: the first Thursday in May, the National Day of Prayer (whether a matter that comes on it stands continued to the next day under 24-11-101(2) is for the courts, co-rule-306-a-time-computation), Columbus Day, the second Monday in October, the Wednesday before or the Friday after Thanksgiving, December 24 or December 31, and a Friday before a Saturday holiday (as Friday, November 10, 2028, before Veterans Day) (after a closure on Wednesday, May 5, 2027, be there on Thursday, May 6, then Friday, May 7, 2027; after one on Friday, October 8, 2027, on Monday, October 11, then Tuesday, October 12, 2027; after one on Tuesday, November 23, 2027, on Wednesday, November 24, then Friday, November 26, then Monday, November 29, 2027), unless the court's papers set another date

### 36. `crt-co-grand-returns` (notes)
Appended to the end of the notes:

> Targeted fix (2026-12-10, continuance step, fix-continuance-step-2026-12-10.md): the step for a return or hearing on a day the court turns out to be closed sent the landlord to one day only (the next full business day), which could miss the day the statute sets ('the next succeeding full business day' under C.R.S. 24-11-110, 'the next succeeding day' under 24-11-101(2)) if the first Thursday in May or Columbus Day is a legal holiday, a noon closing isn't a full business day, or the court closes again (as in Thanksgiving week, when the Thursday and a closed or half-day Friday follow each other); it now has the landlord come back at the original time on each weekday that isn't a 24-11-101 legal holiday or a posted closure until the matter is heard or reset (the general rule of crt-co-cheyenne-closures), those unposted days included. Tested with a continuance simulator: every weekday from December 10, 2026 through December 31, 2030 taken as closed, morning and afternoon, under every reading (a noon closing a full business day or not; the National Day of Prayer and Columbus Day legal holidays or not; each unposted Thanksgiving Wednesday or Friday, later December 24 or 31 and Friday before a Saturday holiday open, closing at noon or closed, posted or not; a further closure on any of the next four weekdays): the statute's day is always among the days attended (at most 3 days).

### 37. `crt-co-crowley-returns` (rule)
Old:

> so be at the courthouse at the original time, morning or afternoon, on the next weekday the court is open (a return set on Monday, January 18, 2027, Martin Luther King Jr. Day, stands continued to Tuesday, January 19, 2027; one set on Wednesday, July 4, 2029, to Thursday, July 5, 2029; one set on Friday, December 24, 2027, a day the Judicial Branch's 2027 schedule closes the courts, to Monday, December 27, 2027; each at the same time); in this step, unlike the count back above, a day no posted closure covers isn't treated as closed: if that next weekday is a Friday before a Saturday holiday in a year whose closure schedule isn't posted yet (as Friday, November 10, 2028, before Veterans Day), be at the courthouse that day at the original time, and if the court is closed or the matter isn't heard or reset, also on the next weekday the court is open

New:

> so be at the courthouse at the original time, morning or afternoon, on the next weekday that isn't a legal holiday under 24-11-101 (a holiday that falls on a Sunday is observed on the Monday) and isn't posted as a day the court is closed at that time (a posted noon closing counts as closed for a time at noon or later), and if the court is closed then, or the matter isn't heard or reset that day, come back at the same time on the next such weekday, and again on each one after it, until the matter is heard or reset; in this step, unlike the count back above, each of these days is such a weekday unless a closure is posted for it: the first Thursday in May, the National Day of Prayer (whether a matter that comes on it stands continued to the next day under 24-11-101(2) is for the courts, co-rule-306-a-time-computation), Columbus Day, the second Monday in October, the Wednesday before or the Friday after Thanksgiving, December 24 or December 31, and a Friday before a Saturday holiday (as Friday, November 10, 2028, before Veterans Day) (a return set on Monday, January 18, 2027, Martin Luther King Jr. Day, stands continued to Tuesday, January 19, 2027; one set on Wednesday, July 4, 2029, to Thursday, July 5, 2029; one set on Friday, December 24, 2027, a day the Judicial Branch's 2027 schedule closes the courts, to Monday, December 27, 2027; each at the same time; after a closure on Wednesday, May 5, 2027, be there on Thursday, May 6, then Friday, May 7, 2027; after one on Friday, October 8, 2027, on Monday, October 11, then Tuesday, October 12, 2027; after one on Tuesday, November 23, 2027, on Wednesday, November 24, then Friday, November 26, then Monday, November 29, 2027)

### 38. `crt-co-crowley-returns` (rule)
Old:

> also be at the courthouse at the original time on the next weekday the court is open all day (in case the day counts as a closed day under 24-11-110)

New:

> also come back at the same time on each next such weekday, as above, until the matter is heard or reset (in case the day counts as a closed day under 24-11-110)

### 39. `crt-co-crowley-returns` (notes)
Appended to the end of the notes:

> Targeted fix (2026-12-10, continuance step, fix-continuance-step-2026-12-10.md): the step for a return or hearing on a day the court turns out to be closed sent the landlord to one day only, unless that day was a Friday before a Saturday holiday, which could miss the day the statute sets ('the next succeeding full business day' under C.R.S. 24-11-110, 'the next succeeding day' under 24-11-101(2)) if the first Thursday in May or Columbus Day is a legal holiday, a noon closing isn't a full business day, or the court closes again (as in Thanksgiving week, when the Thursday and a closed or half-day Friday follow each other); it now has the landlord come back at the original time on each weekday that isn't a 24-11-101 legal holiday or a posted closure until the matter is heard or reset (the general rule of crt-co-cheyenne-closures), those unposted days included. Tested with a continuance simulator: every weekday from December 10, 2026 through December 31, 2030 taken as closed, morning and afternoon, under every reading (a noon closing a full business day or not; the National Day of Prayer and Columbus Day legal holidays or not; each unposted Thanksgiving Wednesday or Friday, later December 24 or 31 and Friday before a Saturday holiday open, closing at noon or closed, posted or not; a further closure on any of the next four weekdays): the statute's day is always among the days attended (at most 3 days).

### 40. `crt-co-washington-returns` (rule)
Old:

> so be at the courthouse at the original time on the next weekday the court is open at that time (a return set on Friday, December 24, 2027 stands continued to Monday, December 27, 2027, at the same time); if that day is one the court closes at noon (the county page lists the Wednesday before Thanksgiving, the Friday after it and December 24 for 2026; in this step, unlike the count back above, a Wednesday before Thanksgiving, a Friday after it or a December 24 in any year for which no noon closing or other closure is posted isn't counted as one: it may be a full business day, so when this step leads to it, be at the courthouse that day at the original time, morning or afternoon, and, if the matter isn't heard or reset, also on the next weekday the court is open all day), whether it is a 'full business day' under 24-11-110 is for the courts, so go that day only if the original time is before noon, and if the original time is noon or later, or the matter isn't heard or reset that day, also be there at the original time on the next weekday the court is open all day (if the court closes at noon on Wednesday, November 24 and Friday, November 26, 2027, as the county page lists for those days in 2026, a 9:00 a.m. return set on Thanksgiving Day, Thursday, November 25, 2027 is attended on Friday, November 26 and, if not heard or reset, on Monday, November 29, 2027, and a 1:30 p.m. one on Monday, November 29; after a weather closure on Tuesday, November 23, 2027, a morning return goes to Wednesday, November 24 and, if not heard or reset, Monday, November 29, and an afternoon one to Monday, November 29; if no noon closing is posted for that Wednesday or Friday, it may be a full business day, so be at the courthouse that day at the original time, morning or afternoon, and, if the matter isn't heard or reset, also on Monday, November 29)

New:

> so be at the courthouse at the original time, morning or afternoon, on the next weekday that isn't a legal holiday under 24-11-101 (a holiday that falls on a Sunday is observed on the Monday) and isn't posted as a day the court is closed at that time (a posted noon closing counts as closed for a time at noon or later), and if the court is closed then, or the matter isn't heard or reset that day, come back at the same time on the next such weekday, and again on each one after it, until the matter is heard or reset; in this step, unlike the count back above, each of these days is such a weekday unless a closure is posted for it: the first Thursday in May, the National Day of Prayer (whether a matter that comes on it stands continued to the next day under 24-11-101(2) is for the courts, co-rule-306-a-time-computation), Columbus Day, the second Monday in October, the Wednesday before or the Friday after Thanksgiving, December 24 or December 31, and a Friday before a Saturday holiday (as Friday, November 10, 2028, before Veterans Day) (the county page listed noon closings on the Wednesday before Thanksgiving, the Friday after it and December 24 for 2026: on a day with a posted noon closing, a time before noon is attended that morning; a return set on Friday, December 24, 2027 stands continued to Monday, December 27, 2027, at the same time; a 9:00 a.m. return set on Thanksgiving Day, Thursday, November 25, 2027 is attended on Friday, November 26, then Monday, November 29, 2027, and a 1:30 p.m. one on Monday, November 29 if a noon closing is posted for that Friday, and otherwise on Friday, November 26 too; after a closure on Wednesday, May 5, 2027, be there on Thursday, May 6, then Friday, May 7, 2027; after one on Friday, October 8, 2027, on Monday, October 11, then Tuesday, October 12, 2027; after one on Tuesday, November 23, 2027, on Wednesday, November 24, then Friday, November 26, then Monday, November 29, 2027, skipping the Wednesday or Friday for a time at noon or later if a noon closing is posted for it)

### 41. `crt-co-washington-returns` (rule)
Old:

> also be at the courthouse at the original time on the next full business day (in case the day counts as a closed day under 24-11-110)

New:

> also come back at the same time on each next such weekday, as above, until the matter is heard or reset (in case the day counts as a closed day under 24-11-110)

### 42. `crt-co-washington-returns` (notes)
Appended to the end of the notes:

> Targeted fix (2026-12-10, continuance step, fix-continuance-step-2026-12-10.md): the step for a return or hearing on a day the court turns out to be closed sent the landlord to the next weekday the court is open at that time, with a second day only after a noon closing or an unposted Thanksgiving Wednesday or Friday or December 24, which could miss the day the statute sets ('the next succeeding full business day' under C.R.S. 24-11-110, 'the next succeeding day' under 24-11-101(2)) if the first Thursday in May or Columbus Day is a legal holiday, a noon closing isn't a full business day, or the court closes again (as in Thanksgiving week, when the Thursday and a closed or half-day Friday follow each other); it now has the landlord come back at the original time on each weekday that isn't a 24-11-101 legal holiday or a posted closure until the matter is heard or reset (the general rule of crt-co-cheyenne-closures), those unposted days included. Tested with a continuance simulator: every weekday from December 10, 2026 through December 31, 2030 taken as closed, morning and afternoon, under every reading (a noon closing a full business day or not; the National Day of Prayer and Columbus Day legal holidays or not; each unposted Thanksgiving Wednesday or Friday, later December 24 or 31 and Friday before a Saturday holiday open, closing at noon or closed, posted or not; a further closure on any of the next four weekdays): the statute's day is always among the days attended (at most 3 days).

### 43. `crt-co-archuleta-closures` (rule)
Old:

> be at the courthouse at its original time on the next full business day, when 24-11-110 continues it (Monday, December 28, 2026 for December 24 or 25; Monday, January 4, 2027 for January 1; Tuesday, January 19, 2027 for January 18), and go to the clerk's window that day to be added to the docket or rescheduled

New:

> 24-11-110 continues it to the next full business day (Monday, December 28, 2026 for December 24 or 25; Monday, January 4, 2027 for January 1; Tuesday, January 19, 2027 for January 18), so be at the courthouse at the original time on the next weekday that isn't a legal holiday under 24-11-101 (a holiday that falls on a Sunday is observed on the Monday) and isn't posted as a day the court is closed at that time (a posted noon closing counts as closed for a time at noon or later), and if the court is closed then, or the matter isn't heard or reset that day, come back at the same time on the next such weekday, and again on each one after it, until the matter is heard or reset; in this step, unlike the count back above, each of these days is such a weekday unless a closure is posted for it: the first Thursday in May, the National Day of Prayer (whether a matter that comes on it stands continued to the next day under 24-11-101(2) is for the courts, co-rule-306-a-time-computation), Columbus Day, the second Monday in October, the Wednesday before or the Friday after Thanksgiving, December 24 or December 31, and a Friday before a Saturday holiday (as Friday, November 10, 2028, before Veterans Day) (after a closure on Wednesday, May 5, 2027, be there on Thursday, May 6, then Friday, May 7, 2027; after one on Friday, October 8, 2027, on Monday, October 11, then Tuesday, October 12, 2027; after one on Tuesday, November 23, 2027, on Wednesday, November 24, then Friday, November 26, then Monday, November 29, 2027), and go to the clerk's window on the first of those days the court is open to be added to the docket or rescheduled

### 44. `crt-co-archuleta-closures` (notes)
Appended to the end of the notes:

> Targeted fix (2026-12-10, continuance step, fix-continuance-step-2026-12-10.md): the step for a return or hearing on a day the court turns out to be closed sent the landlord to one day only (the next full business day), which could miss the day the statute sets ('the next succeeding full business day' under C.R.S. 24-11-110, 'the next succeeding day' under 24-11-101(2)) if the first Thursday in May or Columbus Day is a legal holiday, a noon closing isn't a full business day, or the court closes again (as in Thanksgiving week, when the Thursday and a closed or half-day Friday follow each other); it now has the landlord come back at the original time on each weekday that isn't a 24-11-101 legal holiday or a posted closure until the matter is heard or reset (the general rule of crt-co-cheyenne-closures), those unposted days included. Tested with a continuance simulator: every weekday from December 10, 2026 through December 31, 2030 taken as closed, morning and afternoon, under every reading (a noon closing a full business day or not; the National Day of Prayer and Columbus Day legal holidays or not; each unposted Thanksgiving Wednesday or Friday, later December 24 or 31 and Friday before a Saturday holiday open, closing at noon or closed, posted or not; a further closure on any of the next four weekdays): the statute's day is always among the days attended (at most 3 days).

### 45. `crt-co-park-closures` (rule)
Old:

> be at the courthouse at its original time on Monday, December 28, 2026, the next full business day, when 24-11-110 continues it (December 25 is a legal holiday and December 26 and 27 a weekend), and go to the clerk's window that day

New:

> be at the courthouse at its original time on Monday, December 28, 2026, the next full business day, when 24-11-110 continues it (December 25 is a legal holiday and December 26 and 27 a weekend), and if the court is closed then too, or the matter isn't heard or reset that day, come back at the same time on each next weekday that isn't a legal holiday or a posted closure (Tuesday, December 29, then Wednesday, December 30, 2026) until it is heard or reset, and go to the clerk's window on the first of those days the court is open

### 46. `crt-co-park-closures` (notes)
Appended to the end of the notes:

> Targeted fix (2026-12-10, continuance step, fix-continuance-step-2026-12-10.md): the step for a return or hearing on a day the court turns out to be closed sent the landlord to Monday, December 28, 2026 only, which could miss the day the statute sets ('the next succeeding full business day' under C.R.S. 24-11-110, 'the next succeeding day' under 24-11-101(2)) if the court closes again that Monday; it now also has the landlord come back on each next weekday that isn't a legal holiday or a posted closure until the matter is heard or reset. Tested with a continuance simulator for the closures this step covers, under every reading and with a further closure on any of the next four weekdays: the statute's day is always among the days attended (one day unless the court closes again).

### 47. `crt-co-custer-closures` (rule)
Old:

> be at the courthouse at its original time on Monday, December 28, 2026, the next full business day, when 24-11-110 continues it (December 25 is a legal holiday and December 26 and 27 a weekend), and go to the clerk's window that day

New:

> be at the courthouse at its original time on Monday, December 28, 2026, the next full business day, when 24-11-110 continues it (December 25 is a legal holiday and December 26 and 27 a weekend), and if the court is closed then too, or the matter isn't heard or reset that day, come back at the same time on each next weekday that isn't a legal holiday, a Wednesday or a posted closure (Tuesday, December 29, then Thursday, December 31, 2026) until it is heard or reset, a Friday included, though the pages post no Friday hours, since whether the court is closed on a weekday with no posted hours is for the courts, and go to the clerk's window on the first of those days the court is open

### 48. `crt-co-custer-closures` (notes)
Appended to the end of the notes:

> Targeted fix (2026-12-10, continuance step, fix-continuance-step-2026-12-10.md): the step for a return or hearing on a day the court turns out to be closed sent the landlord to Monday, December 28, 2026 only, which could miss the day the statute sets ('the next succeeding full business day' under C.R.S. 24-11-110, 'the next succeeding day' under 24-11-101(2)) if the court closes again that Monday; it now also has the landlord come back on each next weekday that isn't a legal holiday, a Wednesday or a posted closure, Fridays included, until the matter is heard or reset. Tested with a continuance simulator for the closures this step covers, under every reading and with a further closure on any of the next four weekdays: the statute's day is always among the days attended (one day unless the court closes again).

### 49. `crt-co-gilpin-closures` (rule)
Old:

> don't ask for a return or hearing on a closure day;

New:

> for any of these, if the court is closed on Monday, December 14, 2026 too, or the matter isn't heard or reset that day, come back at the same time on each next weekday that isn't a legal holiday or a posted closure (Tuesday, December 15, then Wednesday, December 16, 2026) until it is heard or reset; don't ask for a return or hearing on a closure day;

### 50. `crt-co-gilpin-closures` (notes)
Appended to the end of the notes:

> Targeted fix (2026-12-10, continuance step, fix-continuance-step-2026-12-10.md): the step for a return or hearing on a day the court turns out to be closed sent the landlord to Monday, December 14, 2026 as the last day, which could miss the day the statute sets ('the next succeeding full business day' under C.R.S. 24-11-110, 'the next succeeding day' under 24-11-101(2)) if the court closes again that Monday; it now also has the landlord come back on each next weekday that isn't a legal holiday or a posted closure until the matter is heard or reset. Tested with a continuance simulator for the closures this step covers, under every reading and with a further closure on any of the next four weekdays: the statute's day is always among the days attended (one day unless the court closes again).

### 51. `crt-co-dolores-closures` (rule)
Old:

> (December 25 is a legal holiday and December 26 and 27 a weekend), unless the court's papers set another date;

New:

> (December 25 is a legal holiday and December 26 and 27 a weekend), unless the court's papers set another date, and if the court is closed then too, or the matter isn't heard or reset that day, come back as the next step says;

### 52. `crt-co-dolores-closures` (rule)
Old:

> and whether a Thursday, when the courthouse closes at 11:30 a.m., is a full business day is for the courts, so be at the courthouse at its original time on the next day it is open, and if that day is a Thursday, be there that Thursday if the original time is before 11:30 a.m., and if the court doesn't sit then (or the time is later), on the next Monday or Tuesday it is open;

New:

> so be at the courthouse at the original time on the next weekday that isn't a legal holiday under 24-11-101 (a holiday that falls on a Sunday is observed on the Monday) and isn't posted as a day the court is closed at that time (every Wednesday and Friday, a Thursday for a time at 11:30 a.m. or later, and a posted noon closing for a time at noon or later), and if the court is closed then, or the matter isn't heard or reset that day, come back at the same time on the next such weekday, and again on each one after it, until the matter is heard or reset; in this step, unlike the count back above, each of these days is such a weekday unless a closure is posted for it: the first Thursday in May, the National Day of Prayer (whether a matter that comes on it stands continued to the next day under 24-11-101(2) is for the courts, co-rule-306-a-time-computation), Columbus Day, the second Monday in October, December 24 or December 31 on a Monday, Tuesday or Thursday, and a Thursday for a time before 11:30 a.m. (whether a Thursday, when the courthouse closes at 11:30 a.m., is a full business day is for the courts) (after a closure on Tuesday, May 4, 2027, be there on Thursday, May 6 for a time before 11:30 a.m., then Monday, May 10, 2027; after one on Thursday, October 7, 2027, on Monday, October 11, then Tuesday, October 12, 2027);

### 53. `crt-co-dolores-closures` (notes)
Appended to the end of the notes:

> Targeted fix (2026-12-10, continuance step, fix-continuance-step-2026-12-10.md): the step for a return or hearing on a day the court turns out to be closed sent the landlord to Monday, December 28, 2026 only for December 24, 2026, and otherwise the next day it is open, with a second day only after a Thursday, which could miss the day the statute sets ('the next succeeding full business day' under C.R.S. 24-11-110, 'the next succeeding day' under 24-11-101(2)) if the first Thursday in May or Columbus Day is a legal holiday, a noon closing isn't a full business day, or the court closes again (as in Thanksgiving week, when the Thursday and a closed or half-day Friday follow each other); it now has the landlord come back at the original time on each weekday that isn't a 24-11-101 legal holiday or a posted closure until the matter is heard or reset (the general rule of crt-co-cheyenne-closures), those unposted days included. Tested with a continuance simulator: every weekday from December 10, 2026 through December 31, 2030 taken as closed, morning and afternoon, under every reading (a noon closing or a Thursday a full business day or not; the National Day of Prayer and Columbus Day legal holidays or not; each unposted Thanksgiving Wednesday or Friday, later December 24 or 31 and Friday before a Saturday holiday open, closing at noon or closed, posted or not; a further closure on any of the next four weekdays): the statute's day is always among the days attended (at most 6 days).

### 54. `crt-co-ouray-closures` (rule)
Old:

> so be at the courthouse at the original time, morning or afternoon, on the next weekday the court is open; while the county page posts the Friday closure, after a Thursday that is the Monday, or the Tuesday when that Monday is a legal holiday (a return set on Thursday, December 24, 2026 stands continued to Monday, December 28, 2026, since December 25 is a legal holiday; one set on Thanksgiving Day, Thursday, November 25, 2027, to Monday, November 29, 2027; one set on Martin Luther King Jr. Day, Monday, January 18, 2027, to Tuesday, January 19, 2027; each at the same time), and if the page no longer posts the Friday closure, the Friday is the next weekday the court is open; in this step, unlike the count back above, a day no posted closure covers isn't treated as closed: if that next weekday is a December 24 in a year whose closures aren't posted (as Monday, December 24, 2029, after a closure on Thursday, December 20, 2029), be at the courthouse that day at the original time, and if the court is closed or the matter isn't heard or reset, also on the next weekday the court is open (Wednesday, December 26, 2029); 

New:

> so be at the courthouse at the original time, morning or afternoon, on the next weekday that isn't a legal holiday under 24-11-101 (a holiday that falls on a Sunday is observed on the Monday) and isn't posted as a day the court is closed at that time (every Friday while the county page posts the Friday closure, and a posted noon closing for a time at noon or later), and if the court is closed then, or the matter isn't heard or reset that day, come back at the same time on the next such weekday, and again on each one after it, until the matter is heard or reset; in this step, unlike the count back above, each of these days is such a weekday unless a closure is posted for it: the first Thursday in May, the National Day of Prayer (whether a matter that comes on it stands continued to the next day under 24-11-101(2) is for the courts, co-rule-306-a-time-computation), Columbus Day, the second Monday in October, the Wednesday before Thanksgiving, and December 24 or December 31 on a Monday to Thursday; if the page no longer posts the Friday closure, a Friday is such a weekday too (a return set on Thursday, December 24, 2026 stands continued to Monday, December 28, 2026, since December 25 is a legal holiday; one set on Thanksgiving Day, Thursday, November 25, 2027, to Monday, November 29, 2027; one set on Martin Luther King Jr. Day, Monday, January 18, 2027, to Tuesday, January 19, 2027; each at the same time; after a closure on Wednesday, May 5, 2027, be there on Thursday, May 6, then Monday, May 10, 2027; after one on Thursday, October 7, 2027, on Monday, October 11, then Tuesday, October 12, 2027; after one on Tuesday, November 23, 2027, on Wednesday, November 24, then Monday, November 29, 2027; after one on Thursday, December 20, 2029, on Monday, December 24, then Wednesday, December 26, 2029); 

### 55. `crt-co-ouray-closures` (notes)
Appended to the end of the notes:

> Targeted fix (2026-12-10, continuance step, fix-continuance-step-2026-12-10.md): the step for a return or hearing on a day the court turns out to be closed sent the landlord to the next weekday the court is open, with a second day only after a December 24, which could miss the day the statute sets ('the next succeeding full business day' under C.R.S. 24-11-110, 'the next succeeding day' under 24-11-101(2)) if the first Thursday in May or Columbus Day is a legal holiday, a noon closing isn't a full business day, or the court closes again (as in Thanksgiving week, when the Thursday and a closed or half-day Friday follow each other); it now has the landlord come back at the original time on each weekday that isn't a 24-11-101 legal holiday or a posted closure until the matter is heard or reset (the general rule of crt-co-cheyenne-closures), those unposted days included. Tested with a continuance simulator: every weekday from December 10, 2026 through December 31, 2030 taken as closed, morning and afternoon, under every reading (a noon closing a full business day or not; the National Day of Prayer and Columbus Day legal holidays or not; each unposted Thanksgiving Wednesday or Friday, later December 24 or 31 and Friday before a Saturday holiday open, closing at noon or closed, posted or not; a further closure on any of the next four weekdays): the statute's day is always among the days attended (at most 2 days).

### 56. `crt-co-san-juan-closures` (rule)
Old:

> and whether a Monday, when the courthouse opens at noon, is a full business day is for the courts, so be at the courthouse at the original time on the next weekday the court is open at that time: for a time from noon on, that may be a Monday, and if the court doesn't sit that Monday or the matter isn't heard or reset, be there again at the original time on the next Tuesday or Thursday the court is open; for a morning time, the next Tuesday or Thursday the court is open, since the courthouse is closed on Monday mornings; so after a Monday, the Tuesday; after a Tuesday, the Thursday; and after a Thursday, the Monday for an afternoon time and the Tuesday for a morning time, in each case passing over a day that is a legal holiday or a posted closure (a return set at 1:30 p.m. on Thursday, December 24, 2026 goes to Monday, December 28, 2026 (the first weekday after it that the court is open in the afternoon; December 25 is a legal holiday and a Friday), and if the court doesn't sit then, be there Tuesday, December 29, at 1:30 p.m.; one set that morning, to Tuesday, December 29, 2026; one set on Thanksgiving Day, Thursday, November 25, 2027, to Monday, November 29, 2027 in the afternoon, or Tuesday, November 30, 2027 in the morning; one set on Thursday, January 14, 2027, when the courthouse closes for weather, to Tuesday, January 19, 2027, since Monday, January 18 is Martin Luther King Jr. Day; one set on Martin Luther King Jr. Day, Monday, January 18, 2027, to Tuesday, January 19, 2027; each at the same time); in this step, unlike the count back above, a day no posted closure covers isn't treated as closed: if that next weekday is a December 24 in a year whose closures aren't posted (as Monday, December 24, 2029, for an afternoon return after a closure on Thursday, December 20, 2029), be at the courthouse that day at the original time, and if the court is closed or the matter isn't heard or reset, also on the next weekday the court is open (Thursday, December 27, 2029); 

New:

> so be at the courthouse at the original time on the next weekday that isn't a legal holiday under 24-11-101 (a holiday that falls on a Sunday is observed on the Monday) and isn't posted as a day the court is closed at that time (every Wednesday and Friday, a Monday for a time before noon, since the courthouse opens at noon on Mondays, and a posted noon closing for a time at noon or later), and if the court is closed then, or the matter isn't heard or reset that day, come back at the same time on the next such weekday, and again on each one after it, until the matter is heard or reset; in this step, unlike the count back above, each of these days is such a weekday unless a closure is posted for it: the first Thursday in May, the National Day of Prayer (whether a matter that comes on it stands continued to the next day under 24-11-101(2) is for the courts, co-rule-306-a-time-computation), Columbus Day, the second Monday in October, December 24 or December 31 on a Monday, Tuesday or Thursday, and a Monday for a time from noon on (whether a Monday, when the courthouse opens at noon, is a full business day is for the courts) (a return set at 1:30 p.m. on Thursday, December 24, 2026 goes to Monday, December 28, then Tuesday, December 29, 2026; one set that morning, to Tuesday, December 29, 2026; one set on Thanksgiving Day, Thursday, November 25, 2027, to Monday, November 29, then Tuesday, November 30, 2027 in the afternoon, or Tuesday, November 30, 2027 in the morning; one set on Thursday, January 14, 2027, when the courthouse closes for weather, to Tuesday, January 19, 2027, since Monday, January 18 is Martin Luther King Jr. Day; one set on Martin Luther King Jr. Day, Monday, January 18, 2027, to Tuesday, January 19, 2027; after a closure on Tuesday, May 4, 2027, be there on Thursday, May 6, then, for an afternoon time, Monday, May 10, then Tuesday, May 11, 2027, or, for a morning time, Tuesday, May 11; after one on Thursday, October 7, 2027, on Monday, October 11 for an afternoon time, then Tuesday, October 12, 2027; each at the same time); 

### 57. `crt-co-san-juan-closures` (notes)
Appended to the end of the notes:

> Targeted fix (2026-12-10, continuance step, fix-continuance-step-2026-12-10.md): the step for a return or hearing on a day the court turns out to be closed sent the landlord to the next weekday the court is open at that time, with a second day only after a Monday or a December 24, which could miss the day the statute sets ('the next succeeding full business day' under C.R.S. 24-11-110, 'the next succeeding day' under 24-11-101(2)) if the first Thursday in May or Columbus Day is a legal holiday, a noon closing isn't a full business day, or the court closes again (as in Thanksgiving week, when the Thursday and a closed or half-day Friday follow each other); it now has the landlord come back at the original time on each weekday that isn't a 24-11-101 legal holiday or a posted closure until the matter is heard or reset (the general rule of crt-co-cheyenne-closures), those unposted days included. Tested with a continuance simulator: every weekday from December 10, 2026 through December 31, 2030 taken as closed, morning and afternoon, under every reading (a noon closing or a Monday afternoon a full business day or not; the National Day of Prayer and Columbus Day legal holidays or not; each unposted Thanksgiving Wednesday or Friday, later December 24 or 31 and Friday before a Saturday holiday open, closing at noon or closed, posted or not; a further closure on any of the next four weekdays): the statute's day is always among the days attended (at most 3 days).

### 58. `crt-co-san-miguel-closures` (rule)
Old:

> so be at the courthouse at the original time, morning or afternoon, on the next weekday that isn't a legal holiday or a posted closure (a Monday that is Columbus Day counts, since the courts are open that day); when that is a Friday (after a Thursday holiday or closure), do as the location page asks for a Friday appearance (contact the San Miguel Combined Courts at 970.369.3310) and, unless the court tells you otherwise, be at the courthouse at the original time; if the matter isn't heard or reset that day, be at the courthouse at the same time on the Monday, or the Tuesday when that Monday is a legal holiday; for example, a return set on Thursday, December 24, 2026 goes to Monday, December 28, 2026, since December 25 is a legal holiday; one set on Thanksgiving Day, Thursday, November 25, 2027, to Friday, November 26, as the page asks for a Friday appearance, and then Monday, November 29, 2027; one set on Martin Luther King Jr. Day, Monday, January 18, 2027, to Tuesday, January 19, 2027; each at the same time; if that next weekday is the first Thursday in May (the National Day of Prayer, for which no closure is posted; co-rule-306-a-time-computation), be there at the original time, and if the matter isn't heard that day, go on the same way to the Friday and then the Monday (a return set on Wednesday, May 5, 2027, if the court turns out to be closed that day, goes to Thursday, May 6, then Friday, May 7, then Monday, May 10, 2027); in this step, unlike the count back above, a day no posted closure covers isn't treated as closed: if a day this step sends you to is a December 24 in a year whose closures aren't posted (as Tuesday, December 24, 2030, after a closure on Monday, December 23, 2030, or Monday, December 24, 2029, the Monday after the Friday that follows a closure on Thursday, December 20, 2029), be at the courthouse that day at the original time, and if the court is closed or the matter isn't heard or reset, also on the next weekday the court is open (Thursday, December 26, 2030; Wednesday, December 26, 2029); 

New:

> so be at the courthouse at the original time, morning or afternoon, on the next weekday that isn't a legal holiday under 24-11-101 (a holiday that falls on a Sunday is observed on the Monday) and isn't posted as a day the court is closed at that time (a posted noon closing counts as closed for a time at noon or later), and if the court is closed then, or the matter isn't heard or reset that day, come back at the same time on the next such weekday, and again on each one after it, until the matter is heard or reset; in this step, unlike the count back above, each of these days is such a weekday unless a closure is posted for it: the first Thursday in May, the National Day of Prayer (whether a matter that comes on it stands continued to the next day under 24-11-101(2) is for the courts, co-rule-306-a-time-computation), Columbus Day, the second Monday in October, the Wednesday before or the Friday after Thanksgiving, December 24 or December 31, and a Friday before a Saturday holiday (as Friday, November 10, 2028, before Veterans Day); a Friday is such a weekday too: do as the location page asks for a Friday appearance (contact the San Miguel Combined Courts at 970.369.3310) and, unless the court tells you otherwise, be at the courthouse at the original time (a return set on Thursday, December 24, 2026 goes to Monday, December 28, 2026, since December 25 is a legal holiday; one set on Thanksgiving Day, Thursday, November 25, 2027, to Friday, November 26, as the page asks for a Friday appearance, then Monday, November 29, 2027; one set on Martin Luther King Jr. Day, Monday, January 18, 2027, to Tuesday, January 19, 2027; after a closure on Wednesday, May 5, 2027, be there on Thursday, May 6, then Friday, May 7, then Monday, May 10, 2027; after one on Friday, October 8, 2027, on Monday, October 11, then Tuesday, October 12, 2027; after one on Tuesday, November 23, 2027, on Wednesday, November 24, then Friday, November 26, then Monday, November 29, 2027; each at the same time); 

### 59. `crt-co-san-miguel-closures` (notes)
Appended to the end of the notes:

> Targeted fix (2026-12-10, continuance step, fix-continuance-step-2026-12-10.md): the step for a return or hearing on a day the court turns out to be closed sent the landlord to the next weekday that isn't a legal holiday or a posted closure, with a second day only after a Friday or the first Thursday in May, which could miss the day the statute sets ('the next succeeding full business day' under C.R.S. 24-11-110, 'the next succeeding day' under 24-11-101(2)) if the first Thursday in May or Columbus Day is a legal holiday, a noon closing isn't a full business day, or the court closes again (as in Thanksgiving week, when the Thursday and a closed or half-day Friday follow each other); it now has the landlord come back at the original time on each weekday that isn't a 24-11-101 legal holiday or a posted closure until the matter is heard or reset (the general rule of crt-co-cheyenne-closures), those unposted days included. Tested with a continuance simulator: every weekday from December 10, 2026 through December 31, 2030 taken as closed, morning and afternoon, under every reading (a noon closing a full business day or not; the National Day of Prayer and Columbus Day legal holidays or not; each unposted Thanksgiving Wednesday or Friday, later December 24 or 31 and Friday before a Saturday holiday open, closing at noon or closed, posted or not; a Friday a business day or not; a further closure on any of the next four weekdays): the statute's day is always among the days attended (at most 3 days).

### 60. `crt-co-sedgwick-closures` (rule)
Old:

> the first Thursday in May (the National Day of Prayer; whether a matter that comes on it stands continued to the next day under 24-11-101(2) is for the courts, co-rule-306-a-time-computation) or Friday, November 10, 2028 with no closure posted,

New:

> the first Thursday in May (the National Day of Prayer; whether a matter that comes on it stands continued to the next day under 24-11-101(2) is for the courts, co-rule-306-a-time-computation), the second Monday in October (Columbus Day, which Rule 306(a)(2) still names; whether a matter that comes on it stands continued to the next day is for the courts too) or Friday, November 10, 2028 with no closure posted,

### 61. `crt-co-sedgwick-closures` (rule)
Old:

> after a closure on Wednesday, May 5, 2027, Thursday, May 6, then Friday, May 7, 2027;

New:

> after a closure on Wednesday, May 5, 2027, Thursday, May 6, then Friday, May 7, 2027; after a closure on Friday, October 8, 2027, Monday, October 11, then Tuesday, October 12, 2027;

### 62. `crt-co-sedgwick-closures` (notes)
Appended to the end of the notes:

> Targeted fix (2026-12-10, continuance step, fix-continuance-step-2026-12-10.md): the step for a return or hearing on a day the court turns out to be closed sent the landlord to one day only when that day was Columbus Day, which could miss the day the statute sets ('the next succeeding full business day' under C.R.S. 24-11-110, 'the next succeeding day' under 24-11-101(2)) if Columbus Day is a legal holiday for holding court; it now names Columbus Day, the second Monday in October, among the unposted days after which the landlord comes back the next weekday the court is open all day. Tested with a continuance simulator: every weekday from December 10, 2026 through December 31, 2030 taken as closed, morning and afternoon, under every reading (a noon closing a full business day or not; the National Day of Prayer and Columbus Day legal holidays or not; each unposted Thanksgiving Wednesday or Friday, later December 24 or 31 and Friday before a Saturday holiday open, closing at noon or closed, posted or not; a further closure on any of the next four weekdays): the statute's day is always among the days attended (at most 3 days).

### 63. `crt-co-jackson-closures` (rule)
Old:

> (a Monday that is Columbus Day counts, since the courts are open that day, and so do the first Thursday in May, the noon closings on Thursday, December 24 and Thursday, December 31, 2026, and a December 24 or 31 in a year whose closures aren't posted); if the court is closed that day too, or the matter isn't heard that day and it is the first Thursday in May, a December 24 or a December 31, also on the next such weekday after it, and so on while each day you go to is one of these; and if the matter isn't heard or reset by then, also at the original time on the next Tuesday after the closed day that the court is open for its full posted hours (8:00 a.m. to 4:00 p.m.), since on other days the courthouse is open only until 1:00 p.m. (

New:

> (a Monday that is Columbus Day counts, since the courts are open that day, and so do the first Thursday in May, the Wednesday before Thanksgiving, the noon closings on Thursday, December 24 and Thursday, December 31, 2026, and a December 24 or 31 in a year whose closures aren't posted); if the court is closed that day too, or the matter isn't heard or reset that day and it is Columbus Day, the first Thursday in May, the Wednesday before Thanksgiving, a December 24, a December 31 or another day the court closes early, also on the next such weekday after it, and so on while each day you go to is one of these, since whether each is a full business day, or a legal holiday that carries a matter on to the next day, is for the courts; and if the matter isn't heard or reset by then, also at the original time on the next Tuesday after the closed day that isn't a legal holiday or posted as a day the court is closed at that time (a posted noon closing counts as closed for a time at noon or later), since on other days the courthouse is open only until 1:00 p.m., and if the court is closed that Tuesday too, or the matter isn't heard or reset and that Tuesday is a December 24, a December 31 or a day the court closes early, also on the Tuesday after it, and so on (

### 64. `crt-co-jackson-closures` (rule)
Old:

> one set on Thursday, December 20, 2029, if the court is closed that day, to Monday, December 24, then Wednesday, December 26, 2029 and Tuesday, January 8, 2030;

New:

> one set on Thursday, December 20, 2029, if the court is closed that day, to Monday, December 24, then Wednesday, December 26, 2029 and Tuesday, January 8, 2030; one set on Thursday, October 7, 2027, if the court is closed that day, to Monday, October 11 (Columbus Day), then Tuesday, October 12, 2027; after a closure on Tuesday, November 23, 2027, to Wednesday, November 24, then Monday, November 29 and Tuesday, November 30, 2027;

### 65. `crt-co-jackson-closures` (notes)
Appended to the end of the notes:

> Targeted fix (2026-12-10, continuance step, fix-continuance-step-2026-12-10.md): the step for a return or hearing on a day the court turns out to be closed sent the landlord to the next weekday other than a Friday, again only after the first Thursday in May or a December 24 or 31, and the next full-hours Tuesday, which could miss the day the statute sets ('the next succeeding full business day' under C.R.S. 24-11-110, 'the next succeeding day' under 24-11-101(2)) if Columbus Day or the first Thursday in May is a legal holiday, the Wednesday before Thanksgiving or another early-closing day isn't a full business day while a Monday open until 1:00 p.m. is, or a later Tuesday is itself a December 24 or 31 or closes at noon; it now carries the landlord on past Columbus Day, the Wednesday before Thanksgiving and any early-closing day as well, and on to the Tuesday after when the Tuesday is closed, a December 24 or 31 or an early-closing day. Tested with a continuance simulator: every weekday from December 10, 2026 through December 31, 2030 taken as closed, morning and afternoon, under every reading (a noon closing (or a 1:00 p.m. closing day) a full business day or not; the National Day of Prayer and Columbus Day legal holidays or not; each unposted Thanksgiving Wednesday or Friday, later December 24 or 31 and Friday before a Saturday holiday open, closing at noon or closed, posted or not; a further closure on any of the next four weekdays): the statute's day is always among the days attended (at most 4 days).

### 66. `crt-co-mineral-closures` (rule)
Old:

> be at the courthouse at the original time on the next weekday that isn't a legal holiday or a posted closure (the county page's hours), and if the court turns out to be closed that day too, on the next weekday after it that the court is open; if the matter isn't heard or reset that day, also at the original time on the next Friday the court is open (the location page's day); and if that Friday isn't the month's 2nd or 4th Friday and the matter still isn't heard or reset, also on the next 2nd or 4th Friday the court is open (2011-04's days)

New:

> be at the courthouse at the original time on the next weekday that isn't a legal holiday or a posted closure (the county page's hours), and if the court turns out to be closed that day too, or the matter isn't heard or reset that day and it is the first Thursday in May, the National Day of Prayer, Columbus Day, the second Monday in October, the Wednesday before or the Friday after Thanksgiving, December 24 or December 31, a Friday before a Saturday holiday, or a day the court closes early (whether each is a full business day, or a legal holiday that carries a matter on to the next day, is for the courts), on the next such weekday after it, and so on while each day you go to is one of these; if the matter isn't heard or reset by then, also at the original time on the next Friday after the closed day that isn't a legal holiday or a posted closure (the location page's day), and on the Friday after it too if the court is closed that Friday or it is one of those days; and if the matter still isn't heard or reset, also on the next 2nd or 4th Friday after the closed day that isn't a legal holiday or a posted closure (2011-04's days), and the one after it too if the court is closed that Friday or it is one of those days

### 67. `crt-co-mineral-closures` (rule)
Old:

> goes to Monday, June 21, then Friday, June 25, 2027, the fourth Friday, each at 9:30 a.m.)

New:

> goes to Monday, June 21, then Friday, June 25, 2027, the fourth Friday, each at 9:30 a.m.; one set on Tuesday, November 23, 2027, if the court is closed that day, goes to Wednesday, November 24, then Friday, November 26 and Monday, November 29, then Friday, December 3, then Friday, December 10, 2027, the second Friday)

### 68. `crt-co-mineral-closures` (notes)
Appended to the end of the notes:

> Targeted fix (2026-12-10, continuance step, fix-continuance-step-2026-12-10.md): the step for a return or hearing on a day the court turns out to be closed sent the landlord to the next weekday the court is open, the next Friday and the next 2nd or 4th Friday, one each, which could miss the day the statute sets ('the next succeeding full business day' under C.R.S. 24-11-110, 'the next succeeding day' under 24-11-101(2)) if the first Thursday in May or Columbus Day is a legal holiday or an unposted Thanksgiving Wednesday or Friday, December 24 or 31 or a noon closing isn't a full business day, under the Monday-to-Friday reading or on the Friday days; it now carries the landlord on to the next such day after any of those days at each of the three steps. Tested with a continuance simulator: every weekday from December 10, 2026 through December 31, 2030 taken as closed, morning and afternoon, under every reading (a noon closing a full business day or not; the National Day of Prayer and Columbus Day legal holidays or not; each unposted Thanksgiving Wednesday or Friday, later December 24 or 31 and Friday before a Saturday holiday open, closing at noon or closed, posted or not; the three readings of the open days (Monday to Friday, Fridays, 2nd and 4th Fridays); a further closure on any of the next four weekdays): the statute's day is always among the days attended (at most 5 days).

### 69. `crt-co-mineral-sc-not-published` (rule)
Old:

> be there at the set time, and if it isn't heard that day, also at the same time on the next day the court is open at that time;

New:

> be there at the set time, and if it isn't heard that day, also at the same time on the days the continuance step in crt-co-mineral-closures gives;

### 70. `crt-co-mineral-sc-not-published` (notes)
Appended to the end of the notes:

> Targeted fix (2026-12-10, continuance step, fix-continuance-step-2026-12-10.md): the step for a return or hearing on a day the court turns out to be closed sent the landlord to the next day the court is open after a trial on the first Thursday in May, which could miss the day the statute sets ('the next succeeding full business day' under C.R.S. 24-11-110, 'the next succeeding day' under 24-11-101(2)) if that Thursday is a legal holiday and the court counts only Fridays, or the 2nd and 4th Fridays, as its days; it now sends the landlord to the days of the continuance step in crt-co-mineral-closures. Tested with a continuance simulator: every weekday from December 10, 2026 through December 31, 2030 taken as closed, morning and afternoon, under every reading (a noon closing a full business day or not; the National Day of Prayer and Columbus Day legal holidays or not; each unposted Thanksgiving Wednesday or Friday, later December 24 or 31 and Friday before a Saturday holiday open, closing at noon or closed, posted or not; the three readings of the open days; a further closure on any of the next four weekdays): the statute's day is always among the days attended (at most 5 days).

### 71. `crt-co-hinsdale-closures` (rule)
Old:

> (if the court turns out to be closed that day too, the next such weekday after it; a second Monday in October, Columbus Day, is such a weekday here, since the courts are open that day; and if that weekday is the first Thursday in May, the National Day of Prayer, be there that day and also on the next weekday after it, since whether that Thursday is a legal holiday for holding court is for the courts, co-rule-306-a-time-computation)

New:

> (if the court turns out to be closed that day too, or the matter isn't heard or reset that day and it is the first Thursday in May, the National Day of Prayer, Columbus Day, the second Monday in October, the Wednesday before or the Friday after Thanksgiving, December 24 or December 31, a Friday before a Saturday holiday, or a day the court closes early, the next such weekday after it, and so on while each day you go to is one of these, since whether each is a full business day, or a legal holiday that carries a matter on to the next day, is for the courts, co-rule-306-a-time-computation; Columbus Day is such a weekday here, since the courts are open that day)

### 72. `crt-co-hinsdale-closures` (rule)
Old:

> one set on Thanksgiving Day, Thursday, November 25, 2027: Friday, November 26, then Friday, December 17, 2027;

New:

> one set on Thanksgiving Day, Thursday, November 25, 2027: Friday, November 26, then Monday, November 29, then Friday, December 17, 2027; one set on Friday, October 8, 2027, if the court is closed that day: Monday, October 11, then Tuesday, October 12, then Friday, October 15, 2027;

### 73. `crt-co-hinsdale-closures` (notes)
Appended to the end of the notes:

> Targeted fix (2026-12-10, continuance step, fix-continuance-step-2026-12-10.md): the step for a return or hearing on a day the court turns out to be closed sent the landlord to the next weekday (two days only after the first Thursday in May) and the next third Friday, which could miss the day the statute sets ('the next succeeding full business day' under C.R.S. 24-11-110, 'the next succeeding day' under 24-11-101(2)) if Columbus Day is a legal holiday or an unposted Thanksgiving Wednesday or Friday, December 24 or 31 or a noon closing isn't a full business day under the reading that every weekday counts; it now carries the landlord on to the next weekday after any of those days before the third Friday. Tested with a continuance simulator: every weekday from December 10, 2026 through December 31, 2030 taken as closed, morning and afternoon, under every reading (a noon closing a full business day or not; the National Day of Prayer and Columbus Day legal holidays or not; each unposted Thanksgiving Wednesday or Friday, later December 24 or 31 and Friday before a Saturday holiday open, closing at noon or closed, posted or not; weekdays with no posted hours open or closed; a further closure on any of the next four weekdays): the statute's day is always among the days attended (at most 4 days).

### 74. `crt-co-custer-returns-not-published` (rule)
Old:

> be there at the set time, and if it isn't heard that day, also at the same time on the next day the court is open at that time;

New:

> be there at the set time, and if it isn't heard that day, also at the same time on the next day, the Friday, though the pages post no Friday hours, and after that on each next weekday that isn't a legal holiday, a Wednesday or a posted closure until it is heard or reset;

### 75. `crt-co-custer-returns-not-published` (notes)
Appended to the end of the notes:

> Targeted fix (2026-12-10, continuance step, fix-continuance-step-2026-12-10.md): the step for a return or hearing on a day the court turns out to be closed sent the landlord to the next day the court is open after a return on the first Thursday in May, which skips the Friday, which could miss the day the statute sets ('the next succeeding full business day' under C.R.S. 24-11-110, 'the next succeeding day' under 24-11-101(2)) if that Thursday is a legal holiday and a Friday, for which the pages post no hours without saying the court is closed, is a business day (as crt-co-kiowa-closures found); it now sends the landlord to the Friday and then each next weekday that isn't a legal holiday, a Wednesday or a posted closure until the matter is heard or reset. Tested with a continuance simulator: every weekday from December 10, 2026 through December 31, 2030 taken as closed, morning and afternoon, under every reading (a noon closing a full business day or not; the National Day of Prayer and Columbus Day legal holidays or not; each unposted Thanksgiving Wednesday or Friday, later December 24 or 31 and Friday before a Saturday holiday open, closing at noon or closed, posted or not; a Friday a business day or not; a further closure on any of the next four weekdays): the statute's day is always among the days attended (at most 3 days).
