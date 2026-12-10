# [Court research] Check round 1: closure leads (2026-12-10)

Independent checker, round 1 of at most 3, of `fix-closure-leads-2026-12-10.md` and its edits `lz0/tools/edits-lz.json` (78 edits: 23 rule rows, 2 contact rows). The closures it serves are Thursday, December 24 and Thursday, December 31, 2026.

**Result: 0 serious, 4 minor.** Revised edits: `/tmp/claude-1000/s/073765674145/scratchpad/lz1/tools/edits-lz-r1.json` (79 edits: the drafter's 78, seven of them changed, plus 1 new; built by `lz1/tools/make_lz1_r1.py` from the drafter's file). **Apply that file, not `edits-lz.json`.** The live files weren't changed (SHA-256 the same before and after).

## What I read
- **Statutes and rules, read whole:**
  - C.R.S. 13-40-112 (`crs2026-title-13.txt`). (2): "the plaintiff shall mail, no later than the next business day following the day on which the plaintiff files the complaint". (4): "'business days' means any calendar day excluding Saturdays, Sundays, and legal holidays".
  - 24-11-101 (`crs2026-title-24.txt`). (1) lists "The first day of January" and "the twenty-fifth day of December", plus days "appointed or recommended by the governor ... or the president ... as a day of fasting or prayer or thanksgiving". (2) moves a holiday only when it "falls upon a Sunday".
  - 24-11-110: a filing, appearance or return due on a day the office "is closed", or on a Saturday, "shall stand continued to the next succeeding full business day".
  - C.R.C.P. 306(a) (`rules/lexis/crcp-306.txt`): its list names Columbus Day and adds "any other day except Saturday or Sunday when the court is closed".
- **Saved pages:**
  - The announcement (`custer/txt/closures-christmas-new-year.txt`): "Courts and probation offices will be closed all day, unless otherwise noted".
    - 3rd JD: "(Huerfano and Las Animas counties) Courts and Probation Offices will close at 3 p.m." on both Thursdays.
    - 4th JD: "Teller County Courthouse only" on December 24 (no time given); "only will close at noon" on December 31.
    - 22nd JD: "(Dolores and Montezuma counties) Combined Courts and Probation Offices" on December 24 only, with no time given. The 9th JD (Rio Blanco) isn't listed.
  - Holiday Closures page (`custer/txt/holidays.txt` and `kiowa/txt/holidays.txt`; they differ only by one navigation line): "2027 Calendar Year Holiday Closure Schedule", "The following are the legal holidays for the 2027 calendar year.", and the three Fridays (June 18, December 24 and December 31, 2027), each marked "(observed)".
  - Montezuma county page, lines 120-137. "Monday-Friday: 8:00 a.m. - 4:30 p.m. except for State Holidays." Then "Montezuma Combined Courts and Probation will be closed: Thursday, December 24-Friday, December 25, 2026 in observance of Christmas Friday, January 1, 2027 in observance of New Year's Day".
  - Rio Blanco pages:
    - The county page (lines 138-145) gives "Rio Blanco County Associate Court - Rangely, CO Tuesday - Wednesday 8:00 a.m. - 12:00 p.m. and 1:00 p.m. - 5:00 p.m. Thursday 8:00 a.m. - 12:00 p.m.", then "Courthouse Closures and Delays: Operating as normal. Closed on State Holidays. The Court will be closed on Friday, November 27th."
    - The Rangely location page (lines 114-122) gives the same hours and the October 13, October 14 (9 am to 4 pm), November 11 and November 26, 2026 entries.
  - Huerfano and Las Animas location pages: the hours, and "Fax: 719-738-5717" and "Fax: 719-497-8267".
- **The record:** today's decision-log sections, from the Baca and Prowers noon fix to "Targeted fix: mailing lines, Las Animas and Custer contacts". Also `check-mailing-contacts-2026-12-10-r1.md`, and `check-continuance-step-2026-12-10-r1.md` and `-r2.md` (for the Rio Blanco note).

## My own tools, written before opening the drafter's (`lz1/tools/`, outputs in `lz1/out/`)
- **`cal_lz1.py` (`out/cal.out`):** the 24-11-101(1) holidays (only a Sunday holiday moves), and the 13-40-112(4) next business day.
  - December 24 and 31, 2026, June 18, December 24 and December 31, 2027 are not legal holidays.
  - Friday, December 25, 2026 and Friday, January 1, 2027 are legal holidays. Neither falls on a Sunday, so neither moves.
  - June 19 and December 25, 2027, and January 1, 2028, fall on a Saturday.
  - **Mailing, whatever the closure:**
    - filed Wednesday, December 23, 2026: mail by Thursday, December 24;
    - filed Wednesday, December 30: by Thursday, December 31;
    - filed Thursday, December 31: by Monday, January 4, 2027 (January 1 is a holiday);
    - filed Thursday, December 24: by Monday, December 28.
  - **Negative control:** counting the closed Thursdays as holidays gives Monday, December 28 and Monday, January 4 for the Wednesday filings, a day late.
- **`check_lz1.py`:**
  - **Quote pieces:** every added piece, split at "[...]" and with whitespace normalized, against the saved announcement, both Holiday Closures copies, Montezuma's county page, titles 13 and 24 and Rule 306. The drafter's file has 75 pieces and all are found. My revised file has 78 and all are found (`out/check-drafter.out`, `out/check-r1.out`).
  - **Dates:** every weekday-and-date pair in the new text. The drafter's file has 112 and my revised file 118, all right. The few pairs with no year next to them ("Thursday, Dec. 24 and Thursday, Dec. 31" in the announcement's own lines, and "Thursday, December 24 or December 31" in notes) are 2026 by context, and both days are Thursdays in 2026.
- **`show_lz1.py`:** prints each changed row before and after, so each changed sentence can be read in its row.

## Findings

### M1 (minor): Huerfano and Las Animas clerk-filing, "It lists a fax number" now points to the announcement
- **The issue:** the new announcement sentence is inserted between "The location page gives the hours as ..." and "It lists a fax number (719-738-5717)" (Las Animas: 719-497-8267). "It" now reads as the announcement. The fax numbers are on the location pages, and the announcement lists none.
- **The fix (edits 59 and 64):** the sentence now begins "The location page lists a fax number". The two notes get a dated round 1 sentence.

### M2 (minor): Montezuma clerk-filing, "closed all day" isn't the county page's words, and the row didn't cite the source that says it
- **The issue:** the new counter step says "the court is closed all day on Thursday, December 24, 2026", and the mailing gloss already said "when the court is closed all day".
  - Montezuma's page says only that the courts "will be closed: Thursday, December 24-Friday, December 25, 2026 in observance of Christmas". No hours are given, so "all day" is the plain reading, but the words aren't there.
  - The words are in the Judicial Branch announcement: "Courts and probation offices will be closed all day, unless otherwise noted", with the 22nd JD listed for December 24 and no time noted. This row neither cites nor quotes the announcement; only `crt-co-22jd-ao-2026-02-paper-filings` and the closures rows elsewhere do.
- **The fix (edits 71-73):**
  - The citation adds the announcement.
  - The quote adds its "closed all day, unless otherwise noted" sentence, the "Thursday, Dec. 24, 2026 Closures" heading and the 22nd JD line.
  - The notes say why.
  - The step's wording is kept. It is right, and now sourced.

### M3 (minor): Teller clerk-filing's counter step names no closing
- **The issue:** this is the drafter's own lead, in a row this unit already edits. The counter step still says "on a weekday between 8:00 a.m. and 4:00 p.m." with no closing, though the row's year-end paragraph and its new mailing gloss name them. It is the same fault item 3 fixed for Huerfano, Las Animas and Montezuma.
- **The fix:** one new edit (after edit 54) adds "(not on Thursday, December 24, 2026, when the courthouse is closed all day, and on Thursday, December 31, 2026, only until noon, when it closes)". The notes (edit 58) get a dated round 1 sentence.
  - The source is the announcement, which the row already quotes: "Teller County Courthouse only" with no time given on December 24, and "will close at noon" on December 31.
  - "Pay at the window during the courthouse's 8:00 to 4:00 hours" is left as it is. The payment window posts its own 7:30 a.m. to 5 p.m. hours, and the closings now sit beside it in the same step.

### M4 (minor): the Rio Blanco note overstates round 1
- **The issue:** edit 78 says both continuance check rounds "tested a further closure on any of the next six weekdays (two in the holiday seasons) and found no misses at Meeker or Rangely".
  - Round 1's finding S1 was that the step **as drafted** missed at Rangely, because it skipped Mondays and Fridays. Round 1 found no misses only with its own revision.
  - Round 2's second closure was "for closed days in May, November and December", not only the holiday seasons.
- **The fix (edit 78):** the note now says "(round 1 two more in the holiday seasons; round 2 two among those six for a closed day in May, November or December)". It adds "with the step as round 1 revised it (round 1 found the step as first drafted missed at Rangely, where it skipped Mondays and Fridays)".

### Checked and right (no change)
- **Las Animas returns and Teller clerk-filing mailing glosses (edits 52, 54):**
  - Each gives a Wednesday, December 23 or December 30, 2026 filing as mailed that day or at the latest Thursday, December 24 or December 31. This matches my calendar whatever the closure (3:00 p.m., noon or all day), since 13-40-112(4) excludes only Saturdays, Sundays and legal holidays.
  - Neither says a closed day is a holiday or tells the landlord to wait.
  - No contradiction in either row. Las Animas's later "when counting back, treat both Thursdays as days the court is closed" is the Rule 306 count-back for service, not the mailing. Its "Friday, December 25, 2026 and Friday, January 1, 2027 are legal holidays" agrees. Teller's "December 24 and 31 aren't legal holidays under C.R.S. 24-11-101(1)" and its count-back paragraph agree.
  - Teller's gloss matches `crt-co-teller-sheriff-eviction-overview` word for word in the closure clause.
- **Huerfano and Las Animas counter hours (edits 59-60, 64-65):**
  - 'Courts and Probation Offices will close at 3 p.m.' is the announcement's 3rd JD line, word for word, for both Thursdays. "Only until 3:00 p.m., when the court closes" says no more.
  - Neither location page or county page posts a closure of its own. The rows' "The 3rd JD has no order on ... closures" stays true, since the announcement isn't an order.
- **Montezuma (edits 69-70):**
  - The two single-quoted passages are the county page's words exactly, split only between the two lines.
  - "Legal holidays Friday, December 25, 2026 and Friday, January 1, 2027" holds under 24-11-101(1), and neither date moves under (2). The row quotes both holiday lines.
- **The Holiday Closures page in 21 rows (edits 1-51 and the three clerk-filing rows):**
  - Every one of the 21 names "June 18, December 24 and December 31, 2027" in its mailing step, and only there. My scan confirms it.
  - Each such use is the row's list of days the court is closed, counted as business days for the mailing. It matches the page, which lists those Fridays as the "(observed)" days.
  - Each row's added note describes its own change accurately: the mailing step, the citation and quote additions, "no step changes" (true; only quote, citation and notes change in those 17 rows).
  - The 27 other rows that name the Fridays without citing the page are the drafter's list. They are left for a consistency pass (lead below).
- **Rangely contacts (edits 74-77):**
  - The hours ("Tuesday-Wednesday 8:00 a.m.-12:00 p.m. and 1:00-5:00 p.m.; Thursday 8:00 a.m.-12:00 p.m.") match both pages.
  - "Post no hours for Monday or Friday, without saying the location is closed then" is right: neither page says closed.
  - 'Closed on State Holidays.' is the county page's line word for word. It sits under the county page's "Courthouse Closures and Delays", which follows both locations' hours.
  - No closure is claimed that a page doesn't post. The announcement doesn't list the 9th JD, and the past October-November entries stay as "listed".
  - The notes' quotes are word for word.
- **Only intended fields change:** applying my revised file to scratch copies changes rules `rule` 5, `quote` 21, `citation` 21, `notes` 23 (23 rows), and contacts `hours` 2, `notes` 2. Row order, row counts and every other field are unchanged. `last_checked`, `verification_status` and `checked_date` are untouched.

## Answers to the drafter's questions
1. **The quote additions in the 21 rows: keep them.**
   - A cited page should have its quote piece. That is the precedent the mailing-contacts checker set for Las Animas returns, and Huerfano's returns row is the model.
   - The piece is short (about 300 characters) and the same in every row.
   - The line "The following are the legal holidays for the 2027 calendar year" is the page's own claim. Next to it each row says whether those Fridays are legal holidays "for the mailing is for the courts" and counts them as business days, the cautious course. So the quote supports the step and can't be read as its opposite.
   - Dropping it would leave a citation with nothing quoted. That isn't bloat removed but support removed.
2. **Item 3: enough.** The closings in the hours sentence (quoted) and in the counter step carry "pay at the window in those hours". The step's "in those hours" refers back to the counter step and its parenthesis. Teller's counter step needed the same, and M3 adds it.
3. **Montezuma's December 25 and January 1: keep them.** Both are 24-11-101(1) legal holidays that don't move. The page closes the court on both, and naming them stops a landlord from reading "on a weekday" as including them. The row quotes both statute lines. The only gap was the "all day" source (M2).
4. **Teller's citation and the other model rows:** Teller's "(2), (4)" and the added (4) quote are right, since its gloss cites "(2), (4)". The others shouldn't be done in this unit.
   - Rows citing less than their gloss are widespread. My scan finds about 25 clerk-filing rows citing 13-40-112(2) only, most without 24-11-101, though their glosses cite (2), (4) and name the holidays.
   - That is one consistency pass, not three rows here. Added to the leads.
5. **Rangely hours: not too long.** At 368 characters it is above the median contacts `hours` field (127) but well under the longest (556). Every clause carries something the landlord needs: no Monday or Friday hours, not posted as closed, closed on state holidays. It matches `crt-co-rio-blanco-clerk-filing`.

## Tests of the revised file
- **Apply:** `python3 -I bp1/tools/apply_r1.py` on scratch copies of the live files: "ok 79". The live files' SHA-256 was the same before and after (`out/live-sha-before.txt`, `sha256sum -c` OK).
- **Check scripts,** run from a mirror tree holding the edited copies (the lease library linked read-only):
  - `check-court-research.py CO`: "CO: 151 courts, 1003 rule rows", OK.
  - `check-court-contacts.py CO`: OK.
- **Dates and quotes:** 118 weekday-and-date pairs, all right. 78 quote pieces, all found.
- **Clean-up:** the scratch CSV copies and the mirror are deleted. `lz1/tools/` and `lz1/out/` are kept. No background work is running.

## For Claude Code's rule 80 read
1. **13-40-112(2), (4)** against Teller clerk-filing's new gloss: "Thursday, December 24, 2026, when the courthouse is closed all day, and Thursday, December 31, 2026, when it closes at noon ... for an eviction filed on Wednesday, December 23 or Wednesday, December 30, 2026, mail that day or at the latest the next day". Also against Las Animas returns' gloss.
2. **The announcement's 3rd JD lines** ("will close at 3 p.m.", both Thursdays) against Huerfano and Las Animas clerk-filing's new hours sentence and counter parenthesis. Also the "The location page lists a fax number" sentence (M1) against `location-huerfano.txt` line 114 and `location-las-animas.txt` line 114.
3. **Montezuma:**
   - the county page, lines 135-137, against the two quoted passages;
   - the announcement's "closed all day, unless otherwise noted" sentence and 22nd JD line against "closed all day" (M2);
   - 24-11-101(1)-(2) against "the legal holidays Friday, December 25, 2026 and Friday, January 1, 2027".
4. **Teller's new counter parenthesis (M3)** against the announcement's "4th Judicial District, Teller County Courthouse only" (December 24) and "only will close at noon" (December 31).
5. **The Holiday Closures page,** lines 106-120, against the added quote piece, in one of the 21 rows (for example `crt-co-montrose-sheriff-eviction-service`).
6. **Rangely:** the county page, lines 141-145, and the location page, lines 114-122, against the new `hours`.

## Leads (not done in this round)
- **Citations narrower than their steps:** about 25 clerk-filing rows (Chaffee, Rio Grande, Prowers, Archuleta, Gilpin, Park, Gunnison, Jackson, Bent, Baca, Cheyenne, Kiowa, Rio Blanco, Saguache, Conejos, Costilla, Mineral, Custer, Dolores, Ouray, San Juan, Hinsdale, San Miguel) cite 13-40-112(2) only and no 24-11-101(1), though their mailing glosses cite "(2), (4)" and name the legal holidays. Alamosa's sheriff row cites (1)-(3). This could go in the same consistency pass as the 27 rows that don't cite the Holiday Closures page.
- **The drafter's leads stand:**
  - contact hours for Huerfano, Las Animas, Teller and Montezuma (4 of 5) without the December closings;
  - "next four weekdays" in 32 other continuance notes;
  - the statewide gloss on `crt-co-summons-service` and `co-form-jdf100-posting-no-money-judgment`.
- **Montezuma's other rows:** `crt-co-montezuma-sheriff-eviction-papers`'s mailing gloss also says "when the court is closed all day" on December 24, 2026. Its citation doesn't name the announcement, and its quote doesn't carry the 22nd JD line; `crt-co-montezuma-closures` quotes only the county page. The 22nd JD order row carries the announcement. A consistency pass could cite the announcement where "all day" appears.
