# [Court research] Check round 1: bare mailing lines, Las Animas's continuance step, Custer's contact hours (2026-12-10)

Independent checker, round 1 of at most 3, of `fix-mailing-contacts-2026-12-10.md` and its edits `ml0/tools/edits-mc.json` (69 edits: 15 rule rows, 5 contact rows).

**Result: 0 serious, 2 minor.** Revised edits: `/tmp/claude-1000/s/073765674145/scratchpad/mc1/tools/edits-mc-r1.json` (71 edits: the drafter's 69, three of them reworded, plus 2 new; built by `mc1/tools/make_r1.py`). **Apply that file, not `edits-mc.json`.** Nothing in the live files was changed.

## What I read
- **Statutes and rules, whole:**
  - C.R.S. 13-40-112 (`crs2026-title-13.txt`): (2)'s mailing sentence; (4) "'business days' means any calendar day excluding Saturdays, Sundays, and legal holidays".
  - 24-11-101 (`crs2026-title-24.txt`): (1)'s list (Cabrini day, no Columbus Day; Juneteenth; the fasting, prayer or thanksgiving clause); (2), where only a Sunday holiday moves, and a return or adjourned day on a holiday "shall stand continued to the next succeeding day at the same time and place, unless the next day is Sunday".
  - 24-11-110: a filing, appearance or return due on a day the office "is closed", or a Saturday, "shall stand continued to the next succeeding full business day".
  - C.R.C.P. 306(a) (`rules/lexis/crcp-306.txt`): the list names Columbus Day and adds "any other day except Saturday or Sunday when the court is closed".
- **The Judicial Branch announcement** ("Closures during Christmas and New Year's weeks announced"; the three saved versions have the same closure text):
  - 3rd JD: "will close at 3 p.m." on both Thursdays.
  - 4th JD: "Teller County Courthouse only" on December 24, with no time given, so closed all day under the list's "closed all day, unless otherwise noted"; it "will close at noon" on December 31.
  - 7th JD: "closed all day"; "Delta County Courts and Probation will close at noon".
  - 8th JD (Jackson and Larimer): "will close at noon" both days.
  - 13th JD: "will close at noon" on December 24.
  - 20th JD (Boulder) and 22nd JD (Dolores and Montezuma): no time given, so closed all day.
  - 16th JD (Otero): not listed.
- **County pages:**
  - Logan: "Thursday, December 24, from 12:00 p.m. - 4:00 p.m.".
  - Morgan: the same, plus "Friday, December 11, Clerk's Office from 12:00 p.m. - 4:00 p.m.".
  - Larimer: "Thursday, December 24, 2026 - Closed beginning at 12 PM", and the clerk's offices close early on December 11 (12:30 p.m.; Loveland noon).
  - Montezuma: "will be closed: Thursday, December 24-Friday, December 25, 2026".
  - Montrose, Delta, Boulder, Dolores: "Operating as normal".
  - Otero: the December 4 closure only.
  - Las Animas: no closures section at all; the location page gives hours Monday to Friday 8:00 to 12:00 and 1:00 to 4:00.
  - Holiday Closures (2027): June 18, December 24 and December 31, 2027 listed as "(observed)".
- **Custer** (`custer/txt/custer-county.txt`, `location-custer.txt`), word for word:
  - "Monday, Tuesday & Thursday, 8:00 a.m. - 5:00 p.m. except for State Holidays."
  - "The Clerk's Office is closed for lunch daily from 12:00 - 12:30 p.m."
  - "Beginning September 3rd, 2024, Custer County Clerk's Office will be closed Wednesdays. Our hours of operation will be 8:00 a.m. - 5:00 p.m. Monday, Tuesday & Thursday. If you need to file pleadings on Wednesday or Friday you may fax the forms to 719-735-1706."
  - "The Custer County Combined Court will be closed: November 27, 2026 December 24, 2026".
- **Today's decision-log sections and reports** on the mailing step, the continuance step, closure steps, year-end closures and the seven counties, for the model wording and the faults found.

## My own tools, written before opening the drafter's (`mc1/tools/`, outputs in `mc1/out/`)
- **`cal.py`, `test_cal.py` (`out/cal.out`, 0 failures):**
  - 24-11-101(1)-(2) holidays (only a Sunday holiday moves); Columbus Day; the first Thursday in May; Fridays before Saturday holidays (2027: June 18 and December 24; December 31, 2027 for New Year's 2028; November 10, 2028).
  - The 13-40-112(4) next business day: a December 23, 2026 filing is mailed by December 24; December 30 by December 31; December 31 by Monday, January 4, 2027; June 17, December 23 and December 30, 2027 by the next Friday.
  - **Negative control:** counting December 24 or 31, 2026 as a holiday gives Monday, December 28 or Monday, January 4, which is late.
- **`dates.py` (`out/dates-mc.out`):** every weekday-and-date pair in the new text. The drafter's file has 96, all right; my revised file has 99, all right.
- **`quotes.py`:** every added quote piece, split at "[...]", against the saved statute and rule text (whitespace normalized). The drafter's file has 44 pieces, all found; my revised file has 49, all found (my 5 against the saved Holiday Closures page as well).
- **`sim.py`, the Las Animas step simulator:**
  - **The statute's day:** 24-11-110 and 24-11-101(2), under 64 combinations of readings:
    - the Day of Prayer a legal holiday or not;
    - Columbus Day one or not;
    - a part-closed day a "full business day" or not;
    - a morning matter on a part-closed day on a day the office "is closed" or not;
    - a holiday handled under 101(2) or 110;
    - a part-closed next day holding a 101(2) matter or not.
  - **The step:** the row's own words. Attend the set day and each later weekday that isn't a 24-11-101 holiday and isn't *posted* closed at the set time, until the matter is heard.
  - **Closures:**
    - posted: December 24 and 31, 2026 at 3:00 p.m., and the 2027 Fridays all day;
    - the set day closed or not by a closure found that day (all day, from noon, from 3:00 p.m.);
    - further closures on the next six weekdays (up to two in the December-January run, one in the 2027 run), each all day, from noon or from 3:00 p.m., each posted or only found on the day.
  - **Times:** 8:00, 9:00, 10:30, 11:59, 12:00, 1:30, 2:59, 3:00 and 4:00.
  - **Every weekday, December 1, 2026 to January 29, 2027:** 55,943,424 scenario-and-reading combinations, **0 misses**. Negative controls miss:
    - one return day after the set day only: 168,888 (for example, set Tuesday, December 1 at 8:00 with December 1 and 2 closed; the statute's day is December 3);
    - December 24 and 31 skipped for every time: 40,564 (set Monday, December 21 at 8:00, closed December 21-23, a part-closed day a full business day: December 24 at 8:00);
    - skipping days with an unposted found closure: 21,612.
  - **Every weekday of 2027:** 22,040,064 combinations, **0 misses**. Skipping the first Thursday in May and Columbus Day misses 3,534 (set Tuesday, May 4, closed May 4-5: Thursday, May 6).

## Findings

### 1. Logan and Morgan's closure phrase (minor; question 4)
**The issue:** the three Logan and Morgan edits say "when the court closes at noon". That is the announcement's "will close at noon". But the rows they point to (`crt-co-logan-closures`, `crt-co-morgan-closures`) quote only the county pages, "from 12:00 p.m. - 4:00 p.m.", and neither quotes or names the 13th JD announcement line. A landlord following the pointer finds no "noon".

**The fix:** the gloss now uses the pointed rows' words: "when the court is closed from 12:00 to 4:00 p.m.". This changes the 3 rule edits (`crt-co-logan-sheriff-eviction-papers`, `crt-co-morgan-service-and-returns`, `crt-co-morgan-sheriff-eviction-papers`), and nothing else. It is the same fact: the courthouse's hours end at 4:00 p.m.

### 2. Las Animas returns: the new step's sources (minor; part of question 6)
**The issue:** the general step names "a day the Judicial Branch's 2027 holiday closure schedule closes the courts" (Friday, December 24, 2027). It also relies on 24-11-101(2)'s continuance ("whether a matter that comes on it stands continued to the next day under 24-11-101(2) is for the courts").

The row has neither in its sources:
- its citation doesn't name the Holiday Closures page;
- its quote has 24-11-101(2)'s Sunday sentence but not the continuance sentence;
- its citation says 13-40-112(1)-(3), though its mailing step cites "(2), (4)".

Huerfano's model row cites and quotes all three, and today's closure-steps round 1 added 24-11-101(2) to the quotes for the same reason.

**The fix:** 2 new edits and a longer notes edit for `crt-co-las-animas-returns`.
- **Citation:** adds "Judicial Branch Holiday Closures page (2027)" and changes 13-40-112(1)-(3) to (1)-(4).
- **Quote:** adds 24-11-101(2)'s continuance sentence, 13-40-112(4)'s definition, and the page's "2027 Calendar Year Holiday Closure Schedule The following are the legal holidays for the 2027 calendar year. [...] Friday, June 18, 2027 - Juneteenth (observed) [...] Friday, December 24, 2027 - Christmas Day (observed) Friday, December 31, 2027 - New Year's Day (observed)", read in `custer/txt/holidays.txt`.
- **Notes:** a dated round 1 sentence.

### Checked and right (no change)
- **The 14 mailing edits:**
  - Each gives the mailing day for a December 23 filing as that day or December 24. Larimer, Teller, Huerfano and Las Animas also give a December 30 filing as that day or December 31.
  - These days are right whatever the closure, since 13-40-112(4) excludes only Saturdays, Sundays and legal holidays.
  - None says a closed day is a holiday or tells the landlord to wait.
- **Each county's closure,** against its saved page or the announcement:
  - Montrose, Boulder, Montezuma and the 22nd JD: closed all day. Montezuma's page says "will be closed" for the day.
  - Delta and Larimer: noon, and Larimer on both days.
  - Teller: all day on December 24 and noon on December 31.
  - Huerfano and Las Animas: 3:00 p.m. on both days.
  - Each pointer names a VERIFIED row that states the closure. The rows pointed to for Montrose, Delta, Larimer, Boulder, Dolores, Teller, Huerfano and Las Animas quote the announcement line, and Montezuma's quotes its county page.
- **No contradictions in the rows:** I read each row's other sentences on business days, closures and counting (with the gloss masked out). None conflicts with the gloss. Each row's statement of the law ("no later than the next business day after filing") is left as the mailing-step fix left it.
- **Notes:** each row's dated note describes its own quote and citation additions accurately (checked by script for all 14).
- **Custer, all five contact rows:** the new `hours` text matches the pages word for word: 'Clerk's Office will be closed Wednesdays'; 'Monday, Tuesday & Thursday'; "on Wednesday or Friday"; lunch 12:00-12:30 p.m.; since September 3, 2024. No row still says the office is closed Fridays (I scanned every Custer rule and contact row). The small claims note's "with Wednesdays and Fridays counted as closed" describes the counting course, not the office, so it stays.
- **Only intended fields change:** applying the edits to scratch copies changes rules `rule`, `quote`, `citation` and `notes` (15 rows each), and contacts `hours` and `notes` (5 rows). Row counts, line endings (LF) and every other field are unchanged.

## Answers to the drafter's questions
1. **Scope:** all fourteen belong. Each is in a county whose court posts a weekday closure that isn't a legal holiday in the next three weeks (the announcement, or the Logan, Morgan and Montezuma pages). A bare "by the next business day" there can be read as "after the court reopens".
   - My own scan of every VERIFIED bare row found none missing. Jackson, Ouray and San Miguel point to closures rows that give the December 23 example, and Gunnison has it in its own row. Hinsdale's points to its closures row's full day rule, and the announcement doesn't list Hinsdale. The rest are in counties with no posted closure, under the standing statewide lead.
2. **The 22nd JD row:** the right shape. It is a district row, the announcement names the district, and pointing to both counties' closures rows lets either county's landlord find the closure.
3. **Otero:** agree. Its only non-holiday closure (December 4) is past, and the 16th JD isn't in the announcement.
4. **Logan and Morgan:** use the page's hours. See finding 1.
5. **Morgan's December 11:** agree. The gloss's "even if the court is closed or closes early that day" covers it, and a dated example would be stale in a day. Larimer's December 11 early clerk's-office closings (12:30 p.m., Loveland noon) are the same case.
6. **Las Animas wording:** fine. "A closure the Judicial Branch or the county page posts, or a closure for weather or another emergency" lists kinds of closure; it doesn't say any page posts one. It matches the Logan, Morgan and Montezuma model, and it says no more than the pages. Its sources needed completing (finding 2).
7. **Quote additions:** enough. The shortened 24-11-101(1) piece carries what the gloss relies on: December 25 and January 1 are holidays, and the fasting or prayer clause. It is word for word with "[...]", as in `crt-co-larimer-fed-return-date`.

## Tests of the revised file
- **Apply:** `python3 -I bp1/tools/apply_r1.py` on scratch copies of the live files, "ok 71". The live files were byte-identical before and after (`cmp`).
- **Check scripts,** run from a mirror tree holding the edited copies:
  - `check-court-research.py CO`: "CO: 151 courts, 1003 rule rows", OK.
  - `check-court-contacts.py CO`: OK.
- **Clean-up:** the scratch CSV copies and the mirror were deleted. `mc1/tools/` and `mc1/out/` are kept.

## For Claude Code's rule 80 read
1. **13-40-112(2), (4):** "no later than the next business day following the day on which the plaintiff files the complaint" and "'business days' means any calendar day excluding Saturdays, Sundays, and legal holidays". Read them against one revised sentence, for example `crt-co-logan-sheriff-eviction-papers`'s parenthesis.
2. **Logan and Morgan county pages:** "Thursday, December 24, from 12:00 p.m. - 4:00 p.m.", against the revised phrase "closed from 12:00 to 4:00 p.m.".
3. **The announcement:** the 3rd JD ("will close at 3 p.m.", both days) and the 22nd JD lines, against the Huerfano, Las Animas, Montezuma and 22nd JD glosses.
4. **`crt-co-las-animas-returns`:** the new general step in its sentence, with 24-11-110 and 24-11-101(2) in the saved title 24. Also the Holiday Closures page's 2027 lines against the new quote.
5. **Custer:** the county page's lines 123-129 against the new `hours` text.

## Leads (not done in this round)
- **Las Animas returns:** its mailing gloss names only the 2027 Fridays, not the December 24 and 31, 2026 3:00 p.m. closings, and it gives no December 23 or 30 example. The drafter's lead; the row states the closings later, so there is no contradiction.
- **Teller clerk-filing (the model row):** its gloss names only December 24, not December 31's noon closing, and it gives no December 30 example. Teller's sheriff row now gives both.
- **Clerk-filing rows:** Huerfano's and Las Animas's give counter hours "1:00 to 4:00 p.m." every weekday without the 3:00 p.m. closings on December 24 and 31, and Montezuma's gives "Monday to Friday" without December 24 (it points to its closures row). The new glosses name the closings, but a filing-hours clause could too.
- **The 2027 Fridays:** none of the 14 rows, nor the model rows from this morning's mailing-step fix, cites the Holiday Closures page for the gloss's 2027 Fridays. That follows the earlier checkers' precedent; a consistency pass could add it.
- **The standing lead:** the statewide gloss on `crt-co-summons-service` and `co-form-jdf100-posting-no-money-judgment`.
