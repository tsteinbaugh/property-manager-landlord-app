# [Court research] Independent check, round 2: Baca and Prowers noon-closing fix (2026-12-10)

Checker: a fresh agent, round 2 of at most 3 (SOP rule 80). It checked the live files at commit 50068ff, which holds the drafter's fix and round 1's 14 edits together. Apart from this report, the checker wrote no repo file. The tools, outputs and the edits file are in the scratchpad folder `bp2/` (paths at the end).

**Result: 0 serious, 1 minor.**
- 5 of the 6 rows are OK as they stand: `crt-co-baca-clerk-filing`, `crt-co-baca-returns-not-published`, `crt-co-baca-sc-not-published`, `crt-co-prowers-clerk-filing` and `crt-co-prowers-sc-not-published`.
- All 10 contacts are OK.
- `crt-co-prowers-returns` needs 2 edits: one to the rule and one to the notes.

**The fix can stand, and the rows stay VERIFIED.**

## What was checked

### Scope
The checker diffed the commit field by field against HEAD~1.
- Only the 6 named rows changed, in rule, quote, citation and notes.
- Only the 10 named contacts changed, in hours and notes. That is 5 Prowers and 5 Baca contacts, the 15th JD district-court clerk and courthouse entries included.
- `last_checked`, `verification_status` and `checked_date` are untouched.

### Calendar
The checker built its own calendar model, `tools/mycal.py`, before opening any earlier tool. It covers all 1,017 filing days from December 7, 2026 through December 31, 2030, under both readings. The model includes:
- C.R.S. 24-11-101(1) and its Sunday rule;
- the 2027 closure list (Friday, June 18, December 24 and December 31, 2027);
- Friday, November 10, 2028 as an assumed closure;
- Columbus Day and the National Day of Prayer;
- the posted noon closings (December 24 and 31, 2026) and the assumed ones (Monday, December 24 and 31, 2029; Tuesday, December 24 and 31, 2030).

Every tally in the notes was reproduced exactly:
- **Prowers, clerk-set Tuesday:**
  - 17 filing days have no Tuesday in the window.
  - Days to serve: 7/6/5/4/3/2/1/0 days on 201/205/200/201/4/1/179/8 filing days, and before the issue day on 1.
- **Prowers, model A:** 7/6/5/4/3/1/0 days on 203/204/202/202/3/180/6 filing days.
- **Baca, model B:**
  - Windows hold 3 to 6 return days. The 3-day windows are December 17 and 18 of 2026, 2029 and 2030.
  - Latest return: 7/6/5/4/3 days on 920/39/4/52/2 filing days.
  - Earliest return: 0 days on 955 filing days. On 11 filing days a return 7 days later leaves no countable day.
  - Money cases: 49/48/47/46/45 days on 912/36/6/56/7 filing days.
- **Baca, model A:**
  - Latest return: 933/35/49.
  - No countable day on 8 filing days.
  - Money cases: 923/36/2/53/3.
- **Baca, a model where the clerk may set a return on any day the court is open even part of the day:** 14 filing days can leave no countable day. Baca's filing-day step names all 14: the 4 Columbus Days, the 4 National Days of Prayer, and December 24 and 31 of 2026, 2029 and 2030.

Every dated example in the 6 rows was recomputed by hand and with the model, and all of them match:
- **Prowers:**
  - March 1 and 9, 2027.
  - The July 4, 2028 run, from June 20 through July 11.
  - The December 2029 run (December 26 to 28: 2, 1, 0 days; December 31: before the issue day; January 2, 2030: 6 days).
  - The December 2030 run (December 11 to 16: 6, 5, 4, 1 days; December 17: 6 days; December 18 to 23: 5, 4, 3, 0 days; December 24 and 31: none a week later, 6 or 7 days two weeks later; December 26, 27 and 30: 4, 3, 0 days).
- **Baca:**
  - The count-backs from December 31, 2026, January 7, 2027 and January 7, 2030.
  - The money appearances on January 7 and 14, 2027.
  - October 18 and June 25, 2027.
- **Both small claims rows:** the trials on January 8 and 15, 2027 and on January 8 and 15, 2030.

### Continuance
The checker wrote its own simulator, `tools/cont.py`. It covers:
- every weekday from December 7, 2026 through December 31, 2030 as a day the court turns out to be closed, at a morning and an afternoon time;
- a noon closing counted as a full business day or not;
- the National Day of Prayer and Columbus Day each counted as a legal holiday or not;
- each unposted day open, closing at noon or closed, posted or not (the Wednesday before and Friday after Thanksgiving, the assumed December 24 and 31, Friday, November 10, 2028, the National Day of Prayer and Columbus Day);
- a further unposted closure on none of the next four weekdays or on any one of them.

Result:
- 256,960 cases, 0 misses: the statute's day is always among the days the landlord attends.
- Without a further closure, the landlord attends at most 3 days (after Tuesday, November 23, 2027: November 24, 26 and 29), as the notes say.
- Every continuance example in both returns rows was checked by hand against 24-11-101(2) and 24-11-110, and all are right.

### Quotes
`tools/quotes.py` searched each of the 160 quote pieces in the 6 rows, with whitespace normalized, in:
- the announcement (`cheyenne/txt/closures-christmas-new-year.txt`);
- the Baca and Prowers saved text;
- C.R.S. titles 13 and 24;
- the Lexis rules.

What it found:
- **Every piece this fix added is found.** That covers the announcement's December 24 and December 31 lists, its opening sentences, 13-40-112(4) and 24-11-101(2).
- **10 pieces are not found in that set, and none of them is from this fix.** All 10 are earlier text, in the shared statewide pieces:
  - The 13-40-110(3.5) piece is in title 13, split across a line break at "victim-/survivor".
  - The e-filing pieces are on the saved e-filing pages of other courts.
  - The sheriff's fee piece is in title 30.
- **14 planted near misses were all caught.** The plants were:
  - 3 p.m. for noon in the 15th JD line;
  - a dropped serial comma in "Kiowa, and Prowers";
  - Dec. 30 for Dec. 31;
  - "except as noted";
  - "or" for "and" in 13-40-112(4);
  - "next succeeding business day";
  - Jan. 2 for Jan. 1;
  - the Presiding Judge at noon on December 31;
  - Teller without "only";
  - "(Jackson, Larimer counties)";
  - 9:30 for 9:00 a.m.;
  - "Saturday" for "Sunday";
  - "fifteen" for "fourteen";
  - "Colorado courts" for "Colorado state courts".
- Every phrase in single quotes in the rule fields is in its row's quote.

### Each county's own facts
- **Baca:**
  - 8:30 a.m. to noon (location page) on the noon-closing days.
  - The collections page's 8 a.m. window is kept in the contacts.
  - Springfield, and the clerk sets the return date.
- **Prowers:**
  - 8:00 a.m. to noon on the noon-closing days.
  - "Civil return dates are set on Tuesdays at 9:00 a.m."
  - The collections page's window (8 a.m. to 5 p.m., closed 12 to 1) agrees.
- **The announcement:** "will close at noon" on both Thursdays for the 15th JD, and Christmas Day and New Year's Day closed for all courts.
- **Nothing beyond the sources:**
  - Later years' closings are stated as assumed ("though none is posted").
  - Every reading the statutes leave open is left "for the courts".

### Working words in `rule`
- None of these appear: "this row", "in range", "model", "bp", "tools/", "checker" or "round".
- "Counted above" (only in these two rows) and "the course below" (13 other rows) are ordinary landlord-facing cross-references.

### Round 1's edits, read one by one
- **Prowers, a 9:00 a.m. return on the morning of a noon closing (edits 1-2):** right. 13-40-111(1) asks only for a day 7 to 14 days out.
- **The December 2030 sentence (edit 3):** every date and count is right.
- **"Don't file on December 24 or 31, 2030" (edit 4):** right for a return the clerk sets. See the finding for a return you fill in.
- **The December 2029 example with one date (edit 5):** right.
- **"It" and "counted above" (edits 6-8):** read plainly.
- **The Baca mailing step around the National Day of Prayer (edit 9):** right, and on time under both readings. It matches `crt-co-cheyenne-closures` and `crt-co-kiowa-closures`.
- **"Through 2030" (edits 13-14):** fine.
- **The notes (edits 10-12):** accurate.

## Finding

### 1. Minor: `crt-co-prowers-returns` leaves a landlord who fills in the return date with no Tuesday for filings from December 11 through 23, 2030
The row's return-date step for a date the landlord fills in says to use the latest Tuesday 7 to 14 days out that "isn't ... a day the court is closed or closes at noon (counted as above)". In 2030, December 24 and 31 are assumed noon closings.

- **The gap.** For a summons issued from Wednesday, December 11 through Monday, December 23, 2030, every Tuesday in the window is December 24 or December 31. That is 9 filing days.
- **Where it came from.** The drafted text covered this case: "file on Tuesday, December 24, 2030, before noon, or later". Round 1 rightly replaced that, because of the clerk-set case. But its replacement ("don't file on December 24 or 31, 2030") speaks only to a return set a week later. Nothing now tells a fill-in landlord what to do on those 9 days.
- **Why it matters.** The text bars the only Tuesdays in the window without saying what to do instead. A literal reader could leave the window or freeze.
- **Why it is only minor.** No step tells the landlord to do something unlawful: a 9:00 a.m. return on either morning "still fits", as the row itself says.
- **The tallies.** The checker's model gives 26 filing days with no Tuesday a landlord may fill in. That is exactly the drafted count the notes mark "superseded". So 26 is the right figure for a date the landlord fills in, and 17 for a date the clerk sets.
- **Filing on December 24 or 31, 2030 itself** is safe for a fill-in landlord: they would fill in January 7 or January 14, 2031, leaving 6 or 7 days. The blanket "don't file" is only extra caution, and it stays.

Fix (`bp2/tools/edits-r2.json`, 2 edits):
1. **The rule.** "since a return set a week later would leave no day that counts for service);" becomes "since a return set a week later would leave no day that counts for service; and where the return date is yours to fill in, don't file from Wednesday, December 11 through Monday, December 23, 2030 either, since every Tuesday in those windows is December 24 or 31, 2030);".
2. **The notes.** A sentence for checker round 2 is appended: 26 days is the count where the landlord fills in the date and 17 where the clerk sets it, and the filing-day step is added.

The checker tested the edits on scratch copies of the live files with the round 1 apply script (`bp2/tools/apply_r2.py`, a copy of `bp1/tools/apply_r1.py`):
- Only the rule and notes of `crt-co-prowers-returns` change. The contacts are byte-identical.
- `check-court-research.py CO`: "CO: 151 courts, 1003 rule rows", OK.
- `check-court-contacts.py CO`: OK.
- The scratch CSV copies were then deleted.

## Kiowa lead (no edits)
**No. Kiowa's merged rows don't have Prowers's clerk-set-return problem.**
- Kiowa publishes no return day. Its clerk may set any day, a Friday included ("it stands as set").
- The checker's model for Kiowa counts Fridays as closed when counting back and lets a return fall on any day the court is open even in part. Under it, 14 filing days can leave no countable day:
  - the 4 Columbus Days;
  - the 4 National Days of Prayer;
  - December 24 and 31 of 2026, 2029 and 2030.
- `crt-co-kiowa-returns-not-published`'s filing-day step names all 14, and no Kiowa row advises filing on any of them.
- The Kiowa count-back examples for December 31, 2029 and January 7, 2030 (serve by Thursday, December 20 and Thursday, December 27, 2029) are right.

## Other lead (earlier text, not part of this fix)
`crt-co-prowers-returns`'s mailing step (VERIFIED December 5) doesn't say what to do around:
- the 2027 Friday closures;
- Columbus Day;
- the National Day of Prayer;
- a weekday closure after filing.

The Baca, Cheyenne and Kiowa rows all say "mail that day or at the latest the next day". So a Prowers landlord filing on Thursday, June 17, 2027 isn't told to mail by Friday, June 18. This would be a separate targeted fix.

## Text for the rule 80 read
- **If the edits are applied:** the new clause in `crt-co-prowers-returns`'s rule and its notes sentence.
  - Read the clause against the Prowers County page ("Civil return dates are set on Tuesdays at 9:00 a.m.") and C.R.S. 13-40-111(1) ("not less than seven days but not more than fourteen days after the day of issuing").
  - Recheck the dates: December 11, 2030 is a Wednesday, December 23 a Monday, and December 24 and 31 are Tuesdays.
- **Round 1's edits:** this round checked them all (above), so none of them needs a rule 80 read.

## Five spot-check rules (proposed)
1. **The announcement** (`cheyenne/closures-christmas-new-year.html`). Under both Thursday lists: "15th Judicial District (Baca, Cheyenne, Kiowa, and Prowers counties) Courts and Probation Offices will close at noon". Also: all courts closed on Friday, Dec. 25, 2026 and Friday, Jan. 1, 2027.
2. **C.R.S. 13-40-111(1):** "not less than seven days but not more than fourteen days after the day of issuing". This underlies the Prowers 9:00 a.m. morning return and the December 2030 filing-day step.
3. **C.R.C.P. 306(a)(1)-(2):** the "next day" is counted backward for a period before an event, and the rule's list includes "any other day except Saturday or Sunday when the court is closed" and Columbus Day. This underlies every count-back example.
4. **C.R.S. 13-40-112(2), (4):** mail "no later than the next business day following the day on which the plaintiff files the complaint", where "business days" excludes only "Saturdays, Sundays, and legal holidays". This underlies the December 23 and 30, 2026 mailing dates and Baca's National Day of Prayer step.
5. **C.R.S. 24-11-101(2) and 24-11-110:** "the next succeeding day at the same time and place, unless the next day is Sunday", and "the next succeeding full business day ... at the same time and place". These underlie the continuance examples: Christmas Day 2026 to December 28, the afternoon of December 31, 2026 to January 4, 2027, and July 4, 2028 to July 5.

## Recommendation
The fix stands, and the 6 rows and 10 contacts stay VERIFIED. Apply `bp2/tools/edits-r2.json` (2 edits) to the live court-rules file with `bp2/tools/apply_r2.py`. Don't copy any full file over the live files. Then either:
- do the rule 80 read of the one new clause, or
- run a short round 3 on that sentence alone.

## Files
- In `/tmp/claude-1000/s/073765674145/scratchpad/bp2/`:
  - `tools/`: `mycal.py`, `prowers.py`, `baca.py`, `kiowa.py`, `cont.py`, `quotes.py`, `wdiff.py`, `make_edits_r2.py`, `edits-r2.json` and `apply_r2.py`.
  - `out/`: `prowers.out`, `baca.out`, `kiowa.out`, `cont.out`, `quotes.out`, plus text dumps of the Baca returns and Kiowa rows.
- Report: `legal-tracker/research/check-baca-prowers-noon-2026-12-10-r2.md`.
