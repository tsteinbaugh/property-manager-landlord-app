# [Court research] Year-end closures: independent check, round 1 (2026-12-10)

Checker's report on `fix-year-end-closures-2026-12-10.md` and its 44 edits (`/tmp/claude-1000/s/073765674145/scratchpad/ye0/tools/edits-ye.json`, 10 VERIFIED rows). Nothing in the live files was changed. The revised edits are in `/tmp/claude-1000/s/073765674145/scratchpad/ye1/tools/edits-ye-r1.json`.

**Result: 0 serious, 3 minor.** Every date, weekday and quote is right. No step misses the statute's day on any reading, and narrowed steps do miss. The minor findings are wording: the Teller rows leave out 2022-7's remote-hearing exception, the Teller and Las Animas rows state the afternoon continuance as settled law, and the notes describe a test run that wasn't the one made. Apply `edits-ye-r1.json`. It keeps all 44 edits and revises 10 of them.

## What I read

- **The statutes, whole**, in `~/local-corpus-build/CO/_state/statutes/crs2026-title-24.txt`:
  - **C.R.S. 24-11-101(1)-(3):** the list of legal holidays, including "any day appointed or recommended by the governor ... or the president ... as a day of fasting or prayer or thanksgiving". December 24 and 31 aren't on it.
  - **24-11-101(2):** a Sunday holiday moves to the Monday. A return or adjourned day on a holiday "shall stand continued to the next succeeding day at the same time and place, unless the next day is Sunday", and then "to the next succeeding secular or business day".
  - **24-11-110:** a filing, appearance or return due "on any day when the public office concerned is closed, or on a Saturday" "shall stand continued to the next succeeding full business day at such public office at the same time and place".
- **The Judicial Branch announcement**, "Closures during Christmas and New Year's weeks announced" (`courts/custer/txt/closures-christmas-new-year.txt`, fetched 2026-12-09 UTC; SHA-256 in `custer/SOURCES.txt`):
  - The body text (from "All Colorado state courts" to "All Alerts") is the same in all 14 saved copies. I compared the custer, mineral, kiowa, washington, dolores, phillips, crowley, cheyenne and sedgwick copies byte for byte. The san-miguel, ouray, san-juan, hinsdale and jackson copies have different page chrome but the same body.
  - The lines that matter here:
    - "3rd Judicial District (Huerfano and Las Animas counties) Courts and Probation Offices will close at 3 p.m." on both Thursdays.
    - "4th Judicial District, Teller County Courthouse only" on December 24 (all day, since "Courts and probation offices will be closed all day, unless otherwise noted"), and "... Teller County Courthouse only will close at noon" on December 31.
    - "7th Judicial District (Gunnison, Montrose, Ouray, and San Miguel counties) Courts and Probation Offices closed all day."
    - "11th Judicial District (Chaffee, Custer, Fremont, and Park counties) Combined Courts will be closed. Probation Offices will be open."
    - "12th Judicial District (Alamosa, Conejos, Costilla, Mineral, Rio Grande, and Saguache counties) Combined Courts and Probation Offices".
- **Rio Grande's county page** (saved 2026-12-05): "Courthouse Closures and Delays: The 12th Judicial District Courts and Probation Offices will be closed on December 24 and 25, 2026, in observance of the Christmas Holiday. Regular business hours will resume on Monday, December 28, 2026."
- **Custer's county and location pages:**
  - "Courthouse Hours: Monday, Tuesday & Thursday, 8:00 a.m. - 5:00 p.m. except for State Holidays."
  - "Beginning September 3rd, 2024, Custer County Clerk's Office will be closed Wednesdays."
  - "Our hours of operation will be 8:00 a.m. - 5:00 p.m. Monday, Tuesday & Thursday."
  - "If you need to file pleadings on Wednesday or Friday you may fax the forms to 719-735-1706."
  - The county page also lists the court as closed on "November 27, 2026" and "December 24, 2026".
- **The Teller, Gunnison, Huerfano and Las Animas pages:** none of the saved text posts December 24 or 31, 2026 or links the announcement. Two Gunnison hits are old order listings.
- **4th JD Chief Judge Order 2022-7** (`el-paso/txt/cjo-22-07-closures.txt`), read whole:
  - "If the El Paso or Teller County Courthouse is closed for the entire day, all scheduled cases shall automatically be reset to the same time on the next business day that the courthouse is open, subject to the following exception".
  - The exception: a judicial officer may hold proceedings virtually if, "no later than 4 p.m. on the business day before the anticipated closure", all parties and all attorneys agree to appear remotely, witnesses are available, and transport or Webex for an in-custody defendant is approved.
  - The order isn't limited to weather.
- **The 10 rows:** rule, notes, quote and citation in full, after the drafter's edits were applied to a scratch copy. Also: the decision-log sections on today's two fixes, the round 1 and round 2 continuance-step checks, the closure-steps check, and `docs/court-research.md`.

## My own calendar and simulator (written before I opened the drafter's tools)

`ye1/tools/cal.py` and `ye1/tools/sim.py`; results in `ye1/out/sim.txt`.

**Calendar** (24-11-101(1), with a Sunday holiday moved to the Monday):
- December 23 and 30, 2026 are Wednesdays.
- December 24 and 31, 2026 are Thursdays.
- December 25, 2026 and January 1, 2027 are Fridays and legal holidays.
- December 28, 2026 and January 4, 2027 are Mondays.
- January 18, 2027 (Martin Luther King Jr. Day) and February 15, 2027 are legal holidays.
- Seven days before December 31 is December 24, and seven days before January 7 is December 31. Fourteen days before January 7 is December 24, and fourteen days before January 14 is December 31.
- Fifteen days before Friday, January 8, 2027 is December 24, and fifteen days before Monday, January 11 is Sunday, December 27.
- Between 2024 and 2035, July 25 is a Thursday only in 2024 and 2030.

**Simulator:**
- **Courts and posted closures:**
  - Gunnison, Rio Grande and Custer: December 24 all day.
  - Teller: December 24 all day, December 31 from noon.
  - Huerfano and Las Animas: December 24 and 31 from 3:00 p.m.
- **Days and times:** every weekday from December 1, 2026 through January 29, 2027 is taken as the set day. Times are 8:00, 9:00, 10:00, 10:30 and 11:30 a.m., and 12:00, 1:30, 3:00 and 4:00 p.m.
- **Why the set day is closed:** a legal holiday, the posted closure, or a closure found on the day (all day, from noon or from 3:00 p.m.). A found closure can also land on a posted day.
- **Further closures found on the day:** none, one, or two (each all day, from noon or from 3:00 p.m.) on any of the next six weekdays that aren't holidays.
- **Readings, each either way:**
  - a short day open at that time is a full business day;
  - a day that 24-11-101(2) reaches, open but not a full business day, holds the matter;
  - a matter set on a holiday goes on under 24-11-101(2) or under 24-11-110;
  - a holiday reached along the way takes 24-11-101(2)'s next day;
  - Teller: Order 2022-7 applies (any day closed for the entire day, a holiday included, resets the matter to the next business day the courthouse is open, and a closed time that day then goes on under 24-11-110) or doesn't;
  - Custer: Wednesdays and Fridays are closed all day, or are full business days.
- **The statute's day:** found by following these rules. A Saturday always goes on under 24-11-110, and a Sunday next day under 24-11-101(2) goes to the next secular or business day.
- **The step as the rows state it:** each weekday after the set day that isn't a 24-11-101 holiday and isn't posted closed at that time, until the matter is heard. Teller's "next business day the courthouse is open", repeated, gives the same days. Custer attends Wednesdays and Fridays. The Las Animas clause is the same step for matters set on, or carried onto, the two Thursdays.
- **A miss:** the statute's day under some reading isn't a day the step attends.

**Results:**

| Court | Cases | Misses | Most days attended through the statute's day |
|---|---|---|---|
| Gunnison | 1,604,064 | 0 | 3 |
| Rio Grande | 1,604,064 | 0 | 3 |
| Teller | 3,227,840 | 0 | 4 |
| Huerfano | 1,591,744 | 0 | 4 |
| Las Animas | 1,591,744 | 0 | 4 |
| Custer (Wednesdays and Fridays closed or open) | 3,208,128 | 0 | 6 |

**Negative controls** (statute's days unchanged, step narrowed):

| Narrowed step | Court | Cases | Misses | First miss |
|---|---|---|---|---|
| Come back on one more day only (two days attended) | Gunnison | 1,604,064 | 72,392 | Tuesday, December 1, 2026 at 8:00 a.m., with further closures December 2 and 3: the statute's day is Friday, December 4 |
| The same | Teller | 3,227,840 | 131,704 | The same |
| The same | Huerfano | 1,591,744 | 83,304 | The same |
| The same | Custer | 3,208,128 | 398,440 | Tuesday, December 1, 2026 at 8:00 a.m., with Wednesdays and Fridays closed: the statute's day is Monday, December 7 |
| Attend only the first day | Gunnison | 1,604,064 | 419,968 | Tuesday, December 1, 2026 at 8:00 a.m., with a further closure December 2: the statute's day is December 3 |
| Skip December 24 and 31 at every time (as if closed all day) | Huerfano | 1,591,744 | 22,176 | Monday, December 21, 2026 at 8:00 a.m., with closures December 22 and 23: the statute's day is Thursday, December 24 (a short day counted as a full business day) |
| The same | Las Animas | 1,591,744 | 22,176 | The same |
| Skip posted days at every time | Huerfano | 1,591,744 | 22,176 | The same |
| Skip December 31 mornings | Teller | 3,227,840 | 18,480 | Monday, December 28, 2026 at 8:00 a.m., with closures December 29 and 30: 2022-7 resets it to Thursday, December 31 |
| Skip Wednesdays and Fridays | Custer | 3,208,128 | 591,848 | Tuesday, December 1, 2026 at 8:00 a.m., with Wednesdays and Fridays open: the statute's day is Wednesday, December 2 |

So the simulator finds misses when a step skips a day that the statute may pick, and the steps as edited skip none.

**The days the new text states, checked one by one with the simulator** (every reading):
- **Teller:**
  - December 24 at 9:00 a.m. or 1:30 p.m.: Monday, December 28.
  - December 31 at 1:30 p.m.: Monday, January 4, 2027.
  - December 30 closed all day without notice:
    - at 9:00 a.m.: December 31 or January 4, both attended;
    - at 1:30 p.m.: January 4.
- **Huerfano:**
  - December 24 at 3:30 p.m.: December 28.
  - December 31 at 4:00 p.m.: January 4.
  - December 23 closed without notice:
    - at 10:00 a.m.: December 24 or 28;
    - at 3:30 p.m.: December 28.
- **Gunnison, Rio Grande and Custer:** December 24 at any time goes to December 28.
- **Las Animas:** December 31 at 3:30 p.m. with January 4 closed without notice: January 5.

All match the text.

**Dates in the new text:** `ye1/tools/dates.py` found 85 weekday-and-date pairs in the drafter's added text, and 86 in the revised file. All are right. The one pair without a year ("Friday, December 25" in Gunnison's step) is 2026 in context.

**Quotes:** I split every new quote field into its pieces at "[...]" and found each piece word for word (whitespace normalized) in the saved announcement, Rio Grande's county page, or title 24. Every single-quoted phrase in the new rule and notes text is on its page too:
- 'closed all day', 'will close at noon', 'will close at 3 p.m.' and '4th Judicial District, Teller County Courthouse only': the announcement;
- 'The 12th Judicial District Courts and Probation Offices will be closed on December 24 and 25, 2026': Rio Grande's county page;
- 'closed for the entire day': 2022-7;
- 'full business day' and 'is closed': 24-11-110;
- 'the court is closed': Rule 306(a)(2), as the rows already quote it;
- Custer's 'Custer County Clerk's Office will be closed Wednesdays', 'Monday, Tuesday & Thursday' and 'on Wednesday or Friday': both Custer pages.

## Findings

### M1 (minor): Teller's December 24 reset leaves out 2022-7's remote-hearing exception
- **What's wrong:**
  - Edit 13 says a hearing set for December 24 "is reset by 2022-7 to the same time on Monday, December 28, 2026".
  - Edit 18 says a December 24 return "goes to Monday, December 28".
  - The order resets cases "subject to the following exception": a judicial officer may hold proceedings virtually if all parties agree by 4 p.m. on the business day before, which here is Wednesday, December 23.
  - The row states that exception earlier (the "Where this doesn't mesh" passage), but the new dated clauses read as unconditional.
- **Why it's minor:** the exception needs the landlord's own agreement, so a landlord it applies to would know. Still, as written, a landlord who had agreed could read the dated clause and skip December 24.
- **Revision:**
  - Edit 13 adds: "unless under the order's exception all parties agreed by 4 p.m. on Wednesday, December 23, 2026 to appear remotely and the court has said it will hold the hearing by Webex on December 24, in which case join it then".
  - Edit 18 now reads "unless the court resets it or holds it by Webex under the order's exception, a 1:30 p.m. return set for December 24 goes to ...", and adds "(or the next business day the courthouse is open, if it is closed that Monday too)", which the dated sentence also lacked.

### M2 (minor): the afternoon continuance on a part-day closing is stated as settled law (Teller, Las Animas)
- **What's wrong:**
  - **Teller, edit 13:** "a time at noon or later ... isn't reset by 2022-7 but stands continued under C.R.S. 24-11-110".
  - **Las Animas, edit 27:** "one at 3:00 p.m. or later falls when the court is closed and stands continued".
  - 24-11-110 applies "on any day when the public office concerned is closed". Whether a day the office is open in the morning is such a day, for a time after the closing, is a question for the courts like the others the rows already name.
  - The rows' "for the courts" sentences name only "full business day" and Rule 306(a)(2).
- **Why it's minor:** the attendance is the same under every reading. On the other reading nothing continues the matter, and the court resets it.
- **Revision:**
  - **Edit 11 (Teller)** now says whether a time after a noon closing falls on a day the office 'is closed' under 24-11-110, whether that day is a 'full business day', and whether it is a day 'the court is closed' under Rule 306(a)(2) "are for the courts".
  - **Edit 13** says "the cautious course treats it as continued under C.R.S. 24-11-110 to ... Monday, January 4, 2027".
  - **Edit 27 (Las Animas)** makes the same two changes for 3:00 p.m., with "is treated as continued".
  - **Huerfano** is left as is: its general step already treats "a posted noon closing" as closed for a time at noon or later, and that wording passed the earlier rounds.

### M3 (minor, notes only): the notes describe a test run that wasn't the one made
- **What's wrong:**
  - Six notes sentences (edits 5, 10, 17, 21, 26 and 31) say the drafter's simulator tested "every weekday from December 1, 2026 through January 29, 2027 ... at times from 8:00 a.m. to 4:00 p.m. ... with up to two further closures found on the day on any of the next six weekdays".
  - The drafter's report says that run "was stopped as too slow". The run actually made covered December 14, 2026 through January 22, 2027, eight times from 9:00 a.m., and further closures on the next four weekdays. Its `TIMES` list starts at 9:00 and `out/sim-*.txt` match this.
  - The decision log already flagged the same kind of mismatch once today ("The notes say 'four' further weekdays were tested; both rounds tested six").
- **Revision:** each sentence now gives the drafter's run as it was made and the checker's run (`ye1/tools/sim.py`), which covers the wider range.

**Dated notes:** edits 5, 10, 17, 21, 26 and 31 each also end with a "Check round 1 (check-year-end-closures-2026-12-10-r1.md): ..." sentence saying what this round changed in that row.

### Checked and right (no change)
- **Gunnison (edits 1-5):**
  - The new closure kind and its example (December 24, 2026 goes to Monday, December 28) are right, and the announcement's words are quoted exactly.
  - The mailing example (a Wednesday, December 23 filing is mailed that day or on December 24) is right: December 24 isn't a legal holiday.
  - December 24 is a Thursday, so the Tuesday return and service counts don't move.
- **Rio Grande (edits 6-10):**
  - The page's sentence is quoted exactly, and the example (December 28, then each such weekday) is right.
  - Wednesday counts are unaffected.
- **Teller (edits 11-21), apart from M1 and M2:**
  - The legal-holiday sentence is right, with 24-11-101(1)'s list read whole.
  - 2022-7 reaches December 24 ("closed for the entire day") but not December 31's afternoon.
  - A morning matter carried onto December 31 is attended that morning and on January 4.
  - The count back is right: a December 31 return is served by December 23, and a January 7 return by December 30. Money returns are Wednesdays and are unaffected.
  - The mailing example is right.
  - "A courthouse closure for the entire day" is the order's own condition.
- **Huerfano (edits 22-26):**
  - The 3:00 p.m. rule sits beside the noon rule in the general step, and the dated clause gives the right days for each kind of time.
  - The count-back examples are right:
    - eviction December 31, or money January 7: serve by December 23;
    - eviction January 7, or money January 14: serve by December 30.
  - "as the part-day step below says" points to the next clause, which is that step.
- **Las Animas (edits 27-31), apart from M2:** the dated clause and the count-back examples are right.
- **Custer (edits 32-44):**
  - Every restatement matches the pages' words. The pages close the clerk's office on Wednesdays, post courthouse and office hours for Monday, Tuesday and Thursday only, and name Friday only in the fax line.
  - The row no longer says Fridays are closed as fact.
  - The steps are unchanged: Fridays are still counted closed when counting back and still attended in the continuance step.
  - The returns row's unchanged "the Custer County page's courthouse hours leave out Wednesdays and Fridays" is accurate.
  - No Custer rule or notes text still says Fridays are closed. "The weekly closure" in two notes is the drafter's lead.
- **Plain reading:** I read each new passage as a landlord would. None can be read as the opposite of what it means. None goes beyond the saved pages, the order or the statute. The "for the courts" points are stated as open, not decided.

## Answers to the drafter's questions

1. **Teller, December 31 at noon: agree.** 2022-7's reset is for a courthouse "closed for the entire day", so a noon closing is outside it. The afternoon goes under 24-11-110 as the cautious course (M2 words it so), to Monday, January 4, 2027. Every reading gives the same attendance.
2. **Cautious count back: keep it.** Serving by the Wednesday before is on time under every reading of Rule 306(a)(2), and it matches the VERIFIED Jackson, Baca and Prowers rows.
3. **Kit Carson's fair notice: no edit now.** The row never mentions the notice, and its step skips only closures "posted" for the day. The notice can matter only in 2030, when July 25 is next a Thursday. The safe reading then is to attend: attending an extra day never misses, and skipping a stale notice's day could. Keep it as a lead for the next re-read of the Kit Carson page, rather than writing a stale page's text into the rule now.
4. **Las Animas scope: right for now.** The clause covers both Thursdays, matters carried onto them, and a closed Monday after ("until it is heard or reset"). The simulator finds no misses for it. Giving the row the general continuance step stays a lead.
5. **Teller returns, "A courthouse closure for the entire day resets ...": acceptable.** It is the order's own condition. With M1 the dated sentence that follows now also names the exception.

## Applying

- **Apply** `/tmp/claude-1000/s/073765674145/scratchpad/ye1/tools/edits-ye-r1.json` (44 edits, the same 10 rows; edits 5, 10, 11, 13, 17, 18, 21, 26, 27 and 31 revised), with `ye1/tools/make_r1.py`, which built it from the drafter's file.
- **Tested on scratch copies of the live files** (live `court-rules-CO.csv` SHA-256 `035b5c9f...0ad0` at 08:26 MST):
  - `python3 -I .../bp1/tools/apply_r1.py` printed "ok 44".
  - Ten rows changed, only in `rule`, `notes`, `quote` and `citation` (the Custer rows in `rule` and `notes` only).
  - The contacts copy is byte-identical to the live file.
- **Check scripts:** in a scratch mirror (the applied copies, with links to the repo's `scripts/`, `lease-clause-library/` and the other research files):
  - `check-court-research.py CO`: "CO: 151 courts, 1003 rule rows", OK.
  - `check-court-contacts.py CO`: OK.
- **Clean-up:** the scratch CSV copies and the mirror were deleted. `ye1/tools/` and `ye1/out/` are kept.

## For Claude Code's rule 80 read

- **Order 2022-7's exception paragraph** (`el-paso/txt/cjo-22-07-closures.txt`) against edit 13's new "unless under the order's exception ..." clause and edit 18's "unless the court resets it or holds it by Webex".
- **C.R.S. 24-11-110's opening words**, "on any day when the public office concerned is closed", against edits 11 and 27's new "for the courts" sentences.
- **The announcement's Teller lines** (December 24 under "closed all day, unless otherwise noted"; December 31 "will close at noon") and its 3rd JD lines ("will close at 3 p.m." on both days), against the Teller, Huerfano and Las Animas rules.
- **The announcement's 7th JD line** against Gunnison's 'closed all day', and **Rio Grande's "Courthouse Closures and Delays" sentence** against edit 7.
- **Custer's county page "Courthouse Hours" and "Courthouse Closures and Delays" lines** against edits 32, 34, 36 and 41-44.

## Leads (outside this fix; the drafter's leads stand)

- **The drafter's leads all stand:** Montrose, Delta, Larimer, Alamosa, Boulder, La Plata and Fremont have no step; Las Animas has no general step; Custer contacts; "the weekly closure"; Teller's one-repeat general wording; Larimer's own page.
- **Small claims at Huerfano and Las Animas:** besides the missing examples the drafter notes, these rows count back past "any other weekday the court is closed" without saying how a 3:00 p.m. closing counts. A trial on Friday, January 8, 2027 has December 24 as its fifteenth day before. The cautious course (serve by Wednesday, December 23) should be said there too.
- **Teller returns quote:** it carries 2022-7 but not 24-11-110, which its dated sentence now relies on for December 31. It points to `crt-co-teller-clerk-filing`, which quotes both, so this is optional.
