# Independent check, round 1: Mineral County Court and its Small Claims Division (2026-12-09)

Checked: `legal-tracker/research/staging/court-mineral.csv` (9 rows, NEEDS_REVIEW; LF; SHA-256 7ff84ea651ed99c3f8c5316fbcb8c5bc87c9d876ec68bf154328a1a0d8049a7d) and `~/court-corpus-build/CO/courts/mineral/CONTACTS-PROPOSED.csv` (5 contacts; LF; SHA-256 ee0a35d7c1e7b1b4b24f8abec5cedf41022c6dac6e30af30a96de029de220314). I didn't draft these rows. I used no Chrome and fetched nothing. I built my own quote checker and calendar model in `/tmp/claude-1000/s/073765674145/scratchpad/mn1/tools/` (`qcheck.py`, `cal.py`) before opening `mineral/calc/` or the drafter's `tools/mineral-*`.

**Counts:** 9 rows checked: 5 OK, 4 MINOR, 0 SERIOUS. 5 contacts checked: 5 OK. 7 findings, all minor. **This round isn't clean.** Every stated date, count and tally matches my model. No stated date or count changes; findings 5 and 6 move or add words around them.

| Row | Result |
|---|---|
| crt-co-mineral-clerk-filing | MINOR (finding 1) |
| crt-co-mineral-closures | MINOR (findings 1, 2, 3) |
| crt-co-mineral-civil-returns | MINOR (findings 5, 6, 7) |
| crt-co-mineral-remote | OK |
| crt-co-mineral-self-help | OK |
| crt-co-mineral-mediation-not-published | OK |
| crt-co-mineral-sheriff-service-not-published | OK |
| crt-co-mineral-sheriff-writ-not-published | OK |
| crt-co-mineral-sc-not-published | MINOR (finding 4) |
| Contacts: clerk, self_help, courthouse, Small Claims Division clerk, 12th JD courthouse | OK |

## What I checked, and what held

- **SHA-256:** all 32 files in `mineral/SOURCES.txt` match their recorded hashes. The 7 orders, `transcript-policy.pdf` and `fed-clinic-slides.pdf` are byte-identical to the `alamosa/` copies, and `jdf4-2025-09.pdf` to the `saguache/` copy. `txt/media-17341.ocr.txt` is the same as the Alamosa OCR text. `webex-links-mineral.html` and `virtual-courtrooms.html` share one hash.
- **AO 2011-04's ordinals:** I rendered page 1 of `media-17341.pdf` myself at 200 dpi and read item 3: "The Mineral Combined Courts shall be open on the 2nd and 4th Friday of every month. On other days, business may be conducted at the Rio Grande Combined Courts." The OCR's `2 and 4"` is wrong. The rows cut the quote around the ordinals and give them outside the quote marks, which is right. Item 4 ("This order does not apply to Collections Investigators") and item 5 (no routine court business between noon and 1:00 p.m. or after 4:00 p.m.) don't change any row.
- **Quotes:** 209 quote pieces, 209 found in the unit's own files. The files: the Mineral `txt/` and OCR texts, my own `pdftotext` of `fed-clinic-slides.pdf`, the Eagle unit's e-filing text, `rules/lexis/` and C.R.S. titles 13, 18, 24, 30 and 38. Curly quotes and line-end hyphens are normalized; nothing else is. I planted 164 near-miss negatives: one per piece with a digit or a word changed, plus 19 by hand (for example "2nd and 4th Friday" in the returns sentence, "Location Hours Friday 8:00", "Meeting Codes: 920 745 951", Mineral pay-by-phone as 719-658-2575, Saguache's address with Box 337, "Juneteenth" on June 19). All 164 were caught (`tools/negatives.txt`). The 82 single-quoted passages in `rule` are all in their row's quote.
- **No Saguache detail survives:** I compared each Mineral row's names, numbers and addresses with its VERIFIED `crt-co-saguache-*` twin. No Saguache fact is in any `rule`, `citation` or `source_url`: no Saguache, 501 4th Street, Box 197, 81149, 719-655-2522, Judge Schuenemann, Brandie Taylor or 10:30. Saguache appears only in the six-county lists quoted from the pages and in `notes`.
- **Page facts:** I re-read them in the saved text. The facts: the returns sentence; the county page's Monday-to-Friday hours; the location page's Friday-only hours; the judges, Clerk of Court and Jury Commissioner; the virtual rooms and codes (no room for Judge Acheson; Judge Kelly's 2598 753 7910 is also "for Advisements" on the county page); the collections page's Mineral and Rio Grande lines; the December 24 and 25, 2026 closures; the 2027 list; 2021-01's "applies to all courthouses"; and 2016-06's steps. No saved page links a Mineral County sheriff or county site. No order title is on mediation. Both small claims orders name small claims (2017-02's item 2 lists "SMALL CLAIMS").
- **My calendar model** (`cal.py`, built before reading `calc/`):
  - **Legal holidays:** C.R.S. 24-11-101(1), with (2)'s Sunday-to-Monday rule.
  - **Posted closures:** December 24 and 25, 2026; January 1, 2027; and the 2027 Fridays.
  - **Assumed closures:** a Friday before a Saturday holiday from 2028 (only Friday, November 10, 2028 in range); December 24, 2029 and 2030; and in model B the Friday after Thanksgiving.
  - **Counting back:** also skips Columbus Day and the first Thursday in May.
  - **Return days:** open Fridays dated the 8th to the 21st.

  Results, all matching the row and the drafter's `calc/`:
  - **Model B:** 1,010 open days, 501 with a return day in the window (456 with one, 45 with two) and 509 with none. Model A: 1,014, 504 and 510.
  - **Days with none:** the stated pattern plus exactly June 7-11, 2027 and October 27-November 2, 2028.
  - **Friday filings:** 202 in model B, 65 with no return day. With the latest return day, a Friday filing leaves 7 days on 88 dates (91 in A), 6 on 1 (November 3, 2028) and 0 on 48 (the 2nd Fridays).
  - **Monday to Thursday filings:** Monday 4, Tuesday 3, Wednesday 2, Thursday 1. Each is one fewer in the weeks of December 28, 2026 and November 6, 2028.
  - **Money case:** at most Friday 49, Monday 46, Tuesday 45, Wednesday 44, Thursday 43 days to serve; at least 28, 24, 23, 22, 21.
  - **Worked examples:** January 8, 2027 (7 days back: Thursday, December 31, 2026; 14 days: Wednesday, December 23, 2026); November 17, 2028 (Thursday, November 9); December 10, 2027 (Wednesday, November 24 in B); small claims January 10, 2028 (Thursday, December 23, 2027; the Saguache example holds for Mineral, question 5).
- **Continuance:** 48 closed weekdays in model A and 52 in model B (December 7, 2026 through 2030). I ran each against three readings of the next full business day: any open weekday, Fridays only, and 2nd and 4th Fridays only. In each, 24-11-101(2)'s next day came first and 24-11-110 carried it on. The June 18, 2027 example is right (Monday, June 21, then Friday, June 25, the 4th Friday), and so are the November 10, 2028 notes. See finding 2 for the one gap.
- **Exceptions kept:** 13-40-111(1)'s default bar, 13-40-112's victim-survivor rule, 13-40-110(1)(a)'s three mediation grounds, 13-40-122's 10- and 30-day waits with their exceptions, 13-6-411.5(2), and 13-6-407(2)(b) all keep their conditions. The questions only a court could settle are stated as for the courts, each with a cautious course. No research notes are in `rule`.
- **Questions for the checkers:**
  1. "For the courts" is the right width, and counting back by the county page's hours is the cautious course; see findings 1 to 3.
  2. The counts and examples are right; see findings 5 and 6 for wording.
  3. 2011-04 is quoted at the right width. The Rio Grande pay-by-phone number is stated without overreach.
  4. "Use the connection information the court gives you" is enough for Judge Acheson.
  5. Yes, the Saguache small claims example holds for Mineral.

## Findings

1. **MINOR, clerk-filing and closures (`rule`): "the hours every source shares, a Friday" and "the only weekday and hours every published source has the court open" overstate the sources.** AO 2011-04 opens the Mineral court only on the 2nd and 4th Fridays. A 1st, 3rd or 5th Friday isn't a day it names. The course already says to prefer a 2nd or 4th Friday, and its fallbacks cover a closed counter, so only the description changes.
   - clerk-filing: replace `the course uses the hours every source shares, a Friday from 9:00 a.m. to noon and 1:00 to 4:00 p.m.` with `the course uses a Friday from 9:00 a.m. to noon and 1:00 to 4:00 p.m., the only weekday the county page, the location page and 2021-01 all have the court open (2011-04 names only the 2nd and 4th Fridays), in the hours every source shares.`
   - closures: replace `the only weekday and hours every published source has the court open, and on the 2nd or 4th Friday of the month when the step can wait for it;` with `the only weekday the county page, the location page and 2021-01 all have the court open, in the hours every published source shares, and on the 2nd or 4th Friday of the month, the only Fridays 2011-04 names, when the step can wait for it;`
2. **MINOR, closures (`rule`): the continuance step's first day can skip the day the matter stands continued to.**
   - **The problem:** step 1 is "the next weekday that isn't a legal holiday or a posted closure". If that day turns out to be closed, the step goes straight to "the next Friday the court is open", past any Monday to Thursday that is open in between.
   - **My test:** I read "posted" literally. With the Friday after Thanksgiving closed but not posted (model B, which the row's own count-back assumes), a return on Thanksgiving Day goes by 24-11-101(2) to that Friday, then by 24-11-110 to the Monday. On the any-open-weekday reading, the course misses that Monday 4 times: November 29, 2027; November 27, 2028; November 26, 2029; December 2, 2030. The same happens after any closure that isn't posted ahead, such as a second day of weather closure.
   - **The drafter's test:** it reports 0 misses because its step 1 is "the next open weekday", not the row's words.
   - **With the edit:** 0 misses in both models on all three readings.
   - **Fix:** replace `be at the courthouse at the original time on the next weekday that isn't a legal holiday or a posted closure (the county page's hours); if the matter isn't heard or reset that day,` with `be at the courthouse at the original time on the next weekday that isn't a legal holiday or a posted closure (the county page's hours), and if the court turns out to be closed that day too, on the next weekday after it that the court is open; if the matter isn't heard or reset that day,`
3. **MINOR, closures (`rule`): the count-back list of assumed closures leaves out the Friday before a later Saturday holiday.** The civil-returns row and both calendar models count Friday, November 10, 2028 (Veterans Day is on Saturday, November 11) as closed. The closures row, which the other rows point to for counting back, lists only the Friday after Thanksgiving and December 24 in 2029 and 2030. A landlord reading only it would serve on November 10, 2028, one day late if the courts close that day (for example, a small claims trial on Monday, November 27, 2028: the fifteenth day before is Sunday, November 12, and counting back passes Saturday, November 11).
   - **Fix:** replace `each Friday after Thanksgiving and a December 24 that falls on a Monday to Thursday in a later year (Monday, December 24, 2029; Tuesday, December 24, 2030),` with `each Friday after Thanksgiving, a Friday before a legal holiday that falls on a Saturday in a year whose closure list isn't posted yet (Friday, November 10, 2028, before Veterans Day), and a December 24 that falls on a Monday to Thursday in a later year (Monday, December 24, 2029; Tuesday, December 24, 2030),`
4. **MINOR, sc-not-published (`rule`): the same gap in its count-back list** (inherited from the Saguache row).
   - **Fix:** replace `(count the Friday after Thanksgiving as closed too, as crt-co-mineral-closures does, though no 12th JD page lists it)` with `(count the Friday after Thanksgiving and a Friday before a later Saturday holiday, such as Friday, November 10, 2028, as closed too, as crt-co-mineral-closures does, though no 12th JD page lists them)`.
   - The January 10, 2028 example doesn't change.
5. **MINOR, civil-returns (`rule`): the 509 sits on the pattern sentence, but it includes the two exception weeks.** The pattern alone accounts for 499 days. The other 10 are June 7-11, 2027 and October 27-November 2, 2028. The decision log's "509 ... have none, plus June 7-11 ..." has the same slip (see leads).
   - **Fix:** replace `has no published return day in the window at all (509 of the 1,010 days the court is open from Monday, December 7, 2026 through 2030, counting the Friday after Thanksgiving as closed), and neither has one issued from Monday, June 7 through Friday, June 11, 2027 (the third Friday, June 18, 2027, is a closure) or, if the courts close Friday, November 10, 2028 for Veterans Day (Saturday, November 11), from Friday, October 27 through Thursday, November 2, 2028;` with the same text, the parenthetical moved to the end as `(in all, 509 of the 1,010 days the court is open from Monday, December 7, 2026 through 2030, counting the Friday after Thanksgiving as closed);` (exact text in `tools/fixes.py`).
6. **MINOR, civil-returns (`rule`): the Monday-to-Thursday counts don't say they drop by one in two weeks.** In those weeks a Thursday filing leaves only the day it issues: December 28-31, 2026 (New Year's Day moves the deadline back) and November 6-9, 2028 (if the courts close November 10). The row states the Monday exceptions only. The notes and my model both have the rest.
   - **Fix:** replace `leaves 4 days on a Monday, 3 on a Tuesday, 2 on a Wednesday and 1 on a Thursday;` with `leaves 4 days on a Monday, 3 on a Tuesday, 2 on a Wednesday and 1 on a Thursday (one day fewer from Monday, December 28 through Thursday, December 31, 2026, since New Year's Day moves the deadline back, and from Monday, November 6 through Thursday, November 9, 2028 if the courts close Friday, November 10, so a filing on either Thursday leaves only the day it issues);`
7. **MINOR, civil-returns (`rule`): "the virtual page's 'Mineral Combined Court' room is Judge Wheelwright's".** Four rooms carry that label: Wheelwright, Gonzales, Hopkins and the Visiting Judges.
   - **Fix:** replace `(Mineral County; the virtual page's 'Mineral Combined Court' room is Judge Wheelwright's)` with `(Mineral County; the virtual page lists a 'Mineral Combined Court' room for Judge Wheelwright and none for Judge Acheson)`.

## Fixed files and checks

- **Fixed rows:** `/tmp/claude-1000/s/073765674145/scratchpad/mn1/out/fixed.csv` (9 rows, LF, SHA-256 fd1470cbef73301f36cd57aee0792246ab99090f1639842c60222d1ce26eaca6). Only `rule` fields change, in 4 rows; `last_checked` and `verification_status` are untouched.
- **Apply script:** `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/mn1/tools/apply_fixes.py IN.csv OUT.csv` (edits in `tools/fixes.py`). It refuses, writing nothing, if any old text isn't found exactly once in its row's field and in the whole file.
- **Contacts:** `/tmp/claude-1000/s/073765674145/scratchpad/mn1/out/fixed-contacts.csv` is unchanged from the proposal (same SHA-256); no contact fixes.
- **Scratch copy:** with `fixed.csv` in staging and the 5 contacts appended, `check-court-research.py CO` gives OK (151 courts, 967 rule rows) and `check-court-contacts.py CO` gives OK (398 rows).
- **Quotes after the fixes:** my quote check on `fixed.csv` finds 209/209 pieces and catches 164/164 negatives.

## Leads (not done in this round)

- **Decision log, Mineral section, "Where a practice ... don't mesh" item 1:** "509 of 1,010 open days ... have none, plus June 7-11, 2027 ... and ... October 27-November 2, 2028". The 509 already includes those 10 days (finding 5). Fix the log at sync.
- **Other 12th JD small claims rows:** `crt-co-saguache-sc-not-published` (VERIFIED) has the same count-back list as finding 4, and the Conejos, Costilla and Rio Grande rows may too. Name the Friday before a later Saturday holiday there as a targeted fix, after checking each unit's own returns row.
- **5th Fridays:** in a month with five Fridays, the course's "last Friday of a month" is a 5th Friday, which 2011-04 doesn't name. The row's fallback (if the counter is closed, the next weekday, then the next open Friday) covers it, so no edit is needed. Recheck if 2011-04 turns out to govern.
- **Drafter's continuance test:** its step 1 should follow the row's wording, so that a later edit can't open the gap in finding 2 again.
- **Carried over from the drafter:** the Mineral County Sheriff's civil practice (Chrome); whether 2011-04 or the county page's hours govern; whether the 12th JD closes the Friday after Thanksgiving.
