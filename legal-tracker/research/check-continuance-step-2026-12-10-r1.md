# [Court research] Continuance step after a closure: independent check, round 1 (2026-12-10)

Checker's report on `fix-continuance-step-2026-12-10.md` (75 edits to 29 VERIFIED Colorado court rows). Nothing in the live files is changed. The revised edits are in `/tmp/claude-1000/s/073765674145/scratchpad/ct1/tools/edits-ct-r1.json` (same format; built by `ct1/tools/make_r1.py` from the drafter's file).

**Result: 3 serious, 7 minor.** Rio Blanco, Sedgwick and Mineral need a change before merging; the other 26 rows' new text is right apart from the minor wording and note fixes below. Gilpin's dated step is right and should go in now.

## What was read

- **The statutes and the rule, read whole:** C.R.S. 24-11-110 and 24-11-101(1)-(3) (`~/local-corpus-build/CO/_state/statutes/crs2026-title-24.txt`) and C.R.C.P. 306 (`~/court-corpus-build/CO/rules/lexis/crcp-306.txt`). The drafter's summary of each is right:
  - 24-11-110: a filing, appearance or return due "on any day when the public office concerned is closed, or on a Saturday" "shall neither be abated nor defaulted, but the same shall stand continued to the next succeeding full business day at such public office at the same time and place".
  - 24-11-101(1) lists Cabrini Day (the first Monday in October), not Columbus Day. It also makes a legal holiday of "any day appointed or recommended by the governor of this state or the president of the United States as a day of fasting or prayer or thanksgiving".
  - 24-11-101(2): a Sunday holiday is kept on the Monday. A return on a holiday "shall stand continued to the next succeeding day at the same time and place, unless the next day is Sunday", and then to "the next succeeding secular or business day".
  - Rule 306(a)(2) defines "legal holiday" only "As used in this Rule". Its list still names "the second Monday in October, observed as Columbus Day" and adds "any other day except Saturday or Sunday when the court is closed".
- **The courts' own pages:** the saved county and location pages for all 27 courts the fix changes (hours, docket days, posted closures), and the Judicial Branch's December 2026 closure announcement (two saved copies, with the same lists).
- **Earlier work:** the model rows (`crt-co-cheyenne-closures`, `crt-co-kiowa-closures`) and today's decision-log sections (Cheyenne, Phillips, Kiowa rounds 1-3, Baca and Prowers).
- **The fix itself:** each of the 75 edits, read in its own sentence and row.

## How the step was tested

I wrote my own calendar and continuance simulator (`ct1/tools/cal1.py`, `sim1.py`, `courts1.py`) before opening the drafter's.

- **What it tries:** every weekday from December 10, 2026 through December 31, 2030 is taken as a closed day, for every time the row's courts use (morning, early afternoon, mid-afternoon).
- **The readings it tries:**
  - the National Day of Prayer and Columbus Day are legal holidays, or not;
  - a noon closing is a full business day, or not;
  - a court's own short day (Rangely's Thursday, Jackson's 1:00 p.m. days, Pitkin's 3:00 p.m. days) is a full business day, or not;
  - a weekday with no posted hours is open, or closed.
- **Unposted days from 2027:** each one (the Thanksgiving Wednesday and Friday; December 24 and 31 on a weekday; Friday, November 10, 2028) may be open, close at noon or be closed all day, and that may be posted or not.
- **Mineral's three readings of its open days:** Monday to Friday, Fridays only, or the 2nd and 4th Fridays.
- **Another closure** on any of the next six weekdays, and two more in the holiday seasons.
- **Where the statute leaves the matter:** worked out three ways.
  - (A) 24-11-110's next full business day, with 24-11-101(2)'s next day when the closed day is itself a holiday;
  - (B) the same, but a holiday reached along the way also takes 24-11-101(2)'s next day;
  - (C) after a Sunday, the next weekday that isn't a holiday.
- **The test:** the policy passes only if it attends every day the statute could leave the matter on, under every one of those readings.

**Results for the rows as fixed in this round:**

- **With the revised edits, no misses on any reading** at any of the changed courts (865,032 to 3,460,128 cases a court), apart from Jackson's on reading B.
- **Jackson:** no misses on readings A and C. It misses only on reading B, which I don't accept: 24-11-110 carries a matter to a full business day, so it never "stands" on a holiday along the way.
- **Rio Blanco, Sedgwick and Mineral** miss as drafted and pass as revised (findings S1-S3).

**Most days attended** (no further closure / one further closure):

| Court | Days |
|---|---|
| Bent, Saguache, Costilla, Conejos, Huerfano, Rio Grande, Elbert, Lincoln, Gunnison, Grand, Crowley, Washington, Archuleta, Meeker, Yuma, San Miguel, Sedgwick | 3 / 4 (Thanksgiving week 2027) |
| Pitkin | 3 / 4 if its regular Wednesday-Friday hours (to 3:00 p.m.) make full business days; 12 / 13 over Christmas 2029 if they don't |
| Ouray | 2 / 3 |
| San Juan | 3 / 6 |
| Dolores | 6 / 7 |
| Rangely (as revised) | 12 / 13 over Christmas 2030 (a Rangely Thursday and the unposted December 24 and 31 not full business days, and Monday and Friday attended) |
| Jackson | 4 / 5 |
| Mineral | 5 / 6 |
| Hinsdale | 4 / 5 |
| Park (dated step) | 1 / 3 |
| Custer returns | 3 / 4 (the day-of-prayer step); the closures row's dated step 1, or 4 if the court closes again |

**Dates:** every one of the 331 dates the edits state was checked by my own calendar: weekday, holiday and year. All are right. Every worked example matches the course its row gives.

## Findings

### S1 (serious): Rio Blanco, Rangely treated as closed on Mondays and Fridays

**What's wrong.**
- The new step's parenthesis treats "at Rangely, a Monday or Friday" as posted closed, so the landlord isn't sent there on those days.
- The Rangely pages post hours only for Tuesday, Wednesday and Thursday morning. They never say Rangely is closed on Monday or Friday.
- The row's own count-back says "whether a Monday or Friday (when Rangely is closed and Meeker is open) is a day 'the court is closed' ... is for the courts". That is the Kiowa issue again.
- The row's unchanged day-of-prayer clause has the same gap: "the next day the court is open at that time" skips the Friday.

**How it misses.** The National Day of Prayer, Thursday, May 6, 2027, at 9:30 a.m.: if the day is a legal holiday and Friday counts as a business day, the statute's day is Friday, May 7. The step sends the landlord to May 6 and then Tuesday, May 11. The day-of-prayer clause as drafted misses in 160 of 640 cases.

**Revised (edits 13 and 15, and one new edit):**
- The parenthesis keeps only "a Thursday for a time at noon or later".
- After "so at Rangely a Thursday morning is such a weekday too" it adds: a Monday or Friday is such a weekday as well, so be at the Rangely courthouse at the original time. The Rangely pages post no hours for either day, but whether Rangely is closed on them is for the courts, as the count back above says.
- The Rangely example becomes Thursday, May 6 (morning), Friday, May 7, Monday, May 10, then Tuesday, May 11, 2027.
- The day-of-prayer clause now sends the landlord to "the next day, the Friday (at Rangely too, though the Rangely pages post no Friday hours), and after that as the continuance step below says".
- The note's garbled "(at most 3 at Meeker and 6 at Rangely days)" is replaced with the counts above.

**Result:** no misses on any reading (3,460,128 cases).

### S2 (serious): Sedgwick, "the next weekday the court is open all day"

**What's wrong.** After an unposted day (the Wednesday before or the Friday after Thanksgiving, and so on) or a noon closing, the step sends the landlord to "the next weekday the court is open all day". That skips a weekday with a posted noon closing, even for a morning time.

**How it misses, with no further closure.**
- Tuesday, November 23, 2027 is closed; the Wednesday turns out to be closed all day without notice; a noon closing is posted for Friday, November 26.
- If a noon closing is a full business day (a reading the row leaves to the courts), the statute's day is Friday morning.
- The step goes from Wednesday straight to Monday, November 29.
- In total, 176 misses on readings A and C. The 13th district posted exactly such Thanksgiving noon closings in 2026 (Washington's page), so this is likely to come up.

**Also (minor, folded in here):** the list of unposted days names "a December 24 with no noon closing posted" but not December 31. The general rule and every other row name both, and December 31, 2029 and 2030 fall on weekdays with nothing posted.

**Revised (two new edits, one added edit; edits 61 and 62 changed):**
- Both uses of "the next weekday the court is open all day" become "the next weekday that isn't a legal holiday or posted as closed at that time, a posted noon closing counting as closed for a time at noon or later". This is the general rule's wording, so the noon-closing branch still covers an afternoon time.
- "or a December 31" is added to the unposted days, with Monday, December 31, 2029 as an example.
- One worked example is added to edit 61 (after a closure on Friday, December 28, 2029: Monday, December 31, 2029, then Wednesday, January 2, 2030), and the note (62) says what changed.

**Result:** no misses on any reading (576,688 cases).

### S3 (serious): Mineral, one more Friday only

**What's wrong.** Steps B (the next Friday) and C (the next 2nd or 4th Friday) each allow one more Friday "if the court is closed that Friday or it is one of those days", and stop there.

**How it misses, with one further closure.**
- On the 2nd and 4th Fridays reading, take a closure on Friday, November 5, 2027 and another on Friday, November 12.
- If Friday, November 26 (after Thanksgiving) isn't a full business day, the statute's day is Friday, December 10.
- Step C stops at November 26.
- In total, 36,544 misses when a closed day is one with a closure, not one where the court simply doesn't sit under a reading. The clerk's office is open Monday to Friday, so that is how a landlord sees it.

**Revised (edits 66 and 68):** "on the Friday after it too if ..." becomes "on each Friday after it too while the court is closed on the Friday you go to or it is one of those days". Step C gets the same "each ... while" wording. The note says what changed, with the example.

**Result:** no misses on any reading (1,730,064 cases), and none with two further closures in the holiday seasons (6,082,944 cases). The Mineral small-claims row (70) sends the landlord to this row's step, so the fix covers it too.

### M1 (minor): Custer, Wednesdays skipped

- **The pages:** Custer's courthouse hours list "Monday, Tuesday & Thursday", leaving out both Wednesday and Friday, and the page says the "Clerk's Office will be closed Wednesdays".
- **The row:** it treats the status of a Wednesday and of a Friday alike as a question for the courts. Yet the new step attends Fridays and skips Wednesdays ("a weekday that isn't a legal holiday, a Wednesday or a posted closure").
- **Why minor:** a miss needs the Monday, December 28, 2026 step to fail twice (the closures row's dated step covers only December 24, 2026), and the returns row's day-of-prayer step only reaches a Wednesday after two more closures.
- **Revised (edits 47, 48, 74, 75):** Wednesdays are attended too ("a Wednesday or Friday included, though the courthouse hours leave both out ..."). The dated example becomes Tuesday, December 29, then Wednesday, December 30, then Thursday, December 31, 2026.

### M2 (minor): the notes' "(at most N days)"

- Each note's day count is the most with no further closure, but it closes a sentence that describes a test with one.
- The drafter's Rio Blanco count is garbled, and Rangely, Pitkin and the revised Custer, Sedgwick and Mineral counts change.
- **Revised:** each count now reads "(at most N days, or M if the court closes again)", with my simulator's figures.

### M3 (minor): Washington, "listed"

"The county page listed noon closings" should be "lists". December 24, 2026 is still ahead, and the page still lists it (edit 40).

### M4 (minor): the openers of the Mineral small-claims and Custer returns notes (70, 75)

- Both notes open "the step for a return or hearing on a day the court turns out to be closed", but what changed is the day-of-prayer step.
- Edit 75 also has "which skips the Friday, which could miss".
- **Revised:** "the day-of-prayer step for a trial (return or hearing) set on the first Thursday in May sent the landlord to the next day the court is open, which skips the Friday and could miss ...".

### M5 (minor): the San Miguel returns and small-claims rows (unchanged)

- These rows defer to `crt-co-san-miguel-closures` but name its days: "and then on the Monday", and "on the Friday and then the Monday".
- The closures row now goes on past the Monday while the matter isn't heard or reset, so these rows understate it.
- **Revised (two new edits):** "and after that as the continuance step in crt-co-san-miguel-closures says".

### M6 (minor, note only): Columbus Day "is for the courts"

- In Sedgwick, Jackson, Mineral and Hinsdale this is a little generous: Rule 306(a)(2)'s list applies only "As used in this Rule", and 24-11-101 doesn't list Columbus Day.
- Treating it as a doubtful day only adds a day of attendance, so it can't cause a miss. No edit.

### M7 (minor, note only): Jackson on reading B

- Jackson misses only on reading B, where a holiday reached on the way to the next full business day sends the matter on to "the next succeeding day".
- I don't think 24-11-110 allows that reading, and every other row passes on it anyway, because it attends every weekday.
- No edit. A later round could add "a Wednesday after a Tuesday holiday" to Jackson's list if the courts ever read the statutes that way.

## The drafter's six questions

1. **A time outside a day's posted hours as closed at that time:** keep it. Yuma's "building hours 8:00-4:30 Monday-Friday" don't change this: its courthouse hours govern. The only place the convention can't be used is a weekday with no posted hours that the pages don't say is closed. Those days are attended, as at Kiowa: Rangely's Monday and Friday (S1), Custer's Wednesday and Friday (M1) and San Miguel's Friday.
2. **Custer Wednesdays:** attend them (M1). The row treats a Wednesday and a Friday the same way, and the clerk's office being closed doesn't post the court closed.
3. **San Miguel Fridays:** agreed, they are attended. The two deferring rows are tidied (M5).
4. **The narrow fixes for Jackson, Mineral, Hinsdale and Sedgwick:**
   - Jackson and Hinsdale are right as drafted.
   - Mineral needs "each" Friday (S3).
   - Sedgwick needs the general rule's "next weekday" wording and December 31 (S2).
5. **Washington's noon closings:** right; they match the page (Wednesday, November 25, Friday, November 27 and Thursday, December 24, 2026, closed 12:00-4:00, and returns on Wednesdays at 1:30 p.m.). Only "listed" should be "lists" (M3).
6. **"As above":** clear in all nine rows that use it; Elbert and Lincoln say "the same way", which is clear too.

## Rows left unchanged

- **The 10 rows that defer to a closures row:** right to stay unchanged. Each sends the landlord to a step that is right after this round. The one exception is the San Miguel pair's wording (M5).
- **The 22 rows changed only in their day-of-prayer clause:** I simulated every day-of-prayer clause against its court's hours (640 cases each). All pass except Rio Blanco's. That clause sits in a row this fix changes, and it is corrected under S1.

## Gilpin's December 10-11, 2026 step

Apply it now. The courthouse opens at noon on December 10 and is closed December 11, and the dated step attends every day the statute could leave a matter on: 1,776 cases with up to two further closures, no misses, at most 4 days. It matters only through about Monday, December 14, 2026, and is harmless after that.

## Testing the revised edits

- **Edits file:** `edits-ct-r1.json` has 81 edits (75 drafter edits, of which 33 are changed, plus 6 new).
- **Applier:** `apply_r1.py` applied them to scratch copies of the live `court-rules-CO.csv` and `court-contacts-CO.csv`: "ok 81".
- **Check scripts** against those copies: `check-court-research.py CO`: "CO: 151 courts, 1003 rule rows", OK. `check-court-contacts.py CO`: OK.
- **Scratch copies** have been deleted (`ct1/tools/` and `ct1/out/` kept).

## Leads (outside this fix)

- **Huerfano and Las Animas:** the rows don't mention the 3rd district's 3:00 p.m. closings on December 24 and 31, 2026.
- **Other December 24, 2026 closures:** no county-court row mentions them for Gunnison, Rio Grande, Montrose, Delta, Larimer, Alamosa, Kit Carson, Morgan, Boulder or Teller. I didn't check the district rows.
- **The 23rd district's order row:** it gives a single "next full business day" step.
- **Park and Custer closures rows:** they give a dated step only for December 24, 2026.
- **The Rio Blanco row:** it elsewhere states as fact that "Rangely is closed Mondays/Fridays".
- **Other days of prayer:** a governor or President may have named others; I haven't checked.
- **The drafter's own leads:** Logan, Morgan, Montezuma, Kit Carson and Denver have no attendance step, and the Chaffee, Park and Gunnison returns rows paraphrase "the next day the court is open".
