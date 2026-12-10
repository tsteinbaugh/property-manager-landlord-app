# [Court research] Independent check, round 1: Baca and Prowers noon-closing fix (2026-12-10)

Checker: a fresh agent, round 1 of at most 3 (SOP rule 80). The checker wrote no repo file other than this report. The corrected copies, the edits and the tools are in the scratchpad folder `bp1/` (paths at the end).

**Result: 1 serious, 3 minor.** 4 of the 6 rows are OK as drafted (`crt-co-baca-clerk-filing`, `crt-co-baca-sc-not-published`, `crt-co-prowers-clerk-filing`, `crt-co-prowers-sc-not-published`). All 10 contacts are OK. The two returns rows need the 14 edits below.

## Before applying: the live files have changed
Kiowa was merged at commit cb64daf (03:16) after bp0 was made. The merge added 9 rows to `court-rules-CO.csv` and 6 contacts to `court-contacts-CO.csv`.

- Neither the bp0 copies nor the bp1 copies have those rows. **Don't copy either full file over the live files.**
- Apply the fix as edits instead:
  - First the drafter's `bp0/tools/edits.json` (69 edits, with `bp0/tools/apply.py`; its anchors are still found exactly once).
  - Then the checker's `bp1/tools/edits-r1.json` (14 edits, same format: file, key, field, old, new).
- `bp0/tools/apply.py --edits bp1/tools/edits-r1.json` applies it, because the format is the same.
- The checker ran this chain on a scratch copy of the current live files:
  - Every row the copies share matches `bp1/out/` exactly (994 rules, 422 contacts).
  - All 9 Kiowa rows and 6 Kiowa contacts are untouched.
  - The only changes are the named fields of the 6 rows and 10 contacts.

## What was checked
- **Scope.** The checker diffed bp0's copies against the live files field by field, before the Kiowa merge and again after it.
  - Only the 6 named rows changed, and only in rule, quote, citation and notes.
  - Only the 10 named contacts changed, and only in hours and notes.
  - Row order is kept, and the files round-trip.
  - `last_checked`, `verification_status` and `checked_date` are untouched.
  - The `apply.py` code was read; its refusals work as described. It was not run on the live files.
- **Sources.**
  - SHA-256 of every file in the `baca/`, `prowers/` and `cheyenne/` `SOURCES.txt`: all match, the announcement included (14a5c7ca...).
  - The Baca and Prowers pages were fetched on December 5. None of them mentions Christmas closings; only the 2027 holiday list does. Each county's own facts are kept:
    - Baca: 8:30 a.m.-12:00 p.m. and 12:30-4:30 p.m. on the location page, and the 8 a.m. window with the 12-12:30 lunch on the collections page; 741 Main Street, Suite 5, Springfield; 719-361-7020; no return day published.
    - Prowers: 8:00 a.m.-12:00 p.m. and 1:00-5:00 p.m.; "Civil return dates are set on Tuesdays at 9:00 a.m."; 301 S. Main, Suite 300, Lamar; 719-336-7424.
  - The noon closings are stated as the announcement says them ("will close at noon"; Christmas and New Year's Day closed for all courts).
- **Calendar.** The checker built its own model before opening the drafter's tools: `bp1/tools/cal.py`, covering all 1,017 filing days from December 7, 2026 through December 31, 2030.
  - It reproduces exactly every Baca model A and model B tally in the notes and the report, and every Prowers model A and B tally.
  - It also reproduces the three-day windows (December 17 and 18 of 2026, 2029 and 2030), the 11 days with no countable day, and the money figures.
  - All examples in the six rows were recomputed and match: the eviction, money and small claims count-backs, and the 2026 mailing dates.
  - The model takes in C.R.S. 24-11-101(1) and its Sunday rule, the 2027 closure list, Friday, November 10, 2028, the National Day of Prayer and Columbus Day.
- **A third model** (`bp1/tools/modelc.py`, `prowersC.py`). Count-backs are as in model B, but a return the clerk sets may fall on the morning of any noon closing or on the National Day of Prayer, because nothing posted stops the clerk.
  - In Baca, it finds 14 filing days where a possible clerk-set return leaves no countable day. Baca's filing-day step names all 14.
  - In Prowers, it finds 3. The drafted rule advises filing on 2 of them (finding 1).
- **Continuance.** The checker's own simulator (`bp1/tools/cont.py`) covers:
  - every weekday from December 7, 2026 through December 31, 2030, morning and afternoon;
  - a noon closing counted as a full business day or not; the National Day of Prayer and Columbus Day counted as legal holidays or not;
  - each unposted class (the Wednesday and Friday of Thanksgiving week, December 24 and 31 of later years, November 10, 2028) open, closing at noon or closed, each posted or not;
  - a further unposted closure on none of the next four weekdays or on any one of them;
  - 24-11-101(2)'s "next succeeding day" (and its Sunday rule) for a holiday, and 24-11-110's next full business day.
  - Result: 145,760 cases and 0 misses. At most 3 days are attended without a further closure (after November 23, 2027: November 24, 26 and 29), the same as the drafter's.
  - Every continuance example in both rows was checked by hand against the statutes.
- **Quotes.**
  - Every quote piece the fix added was found in the saved text: the announcement, 13-40-112(4) and 24-11-101(2).
  - The checker planted 12 near misses in the quote pieces and all 12 were caught: a 3 p.m. 15th JD closing, a dropped serial comma, Dec. 30 for Dec. 31, December 23 and 30, "open all day", a dropped "and" in "Saturdays, Sundays, and legal holidays", "next succeeding business day", January 4 for January 1, the Presiding Judge's noon closing on December 31, "Jackson, Larimer", Teller without "only", and "Saturday" for "Sunday".
  - Every phrase in single quotes in the rule fields is in its row's quote.
  - The pieces are out of order compared with the announcement, as in the VERIFIED Cheyenne rows. This is left alone because every piece is verbatim.
- **Statutes read** (`~/local-corpus-build/CO/_state/statutes/`): 24-11-101(1)-(2), 24-11-110, 13-40-111(1) and 13-40-112(1)-(4).
- **Research notes in `rule`.** The rule fields carried "this row" (three times) and "in range" (twice), working words that appear in no other live rule field. They are fixed in finding 3.

## Findings

### 1. Serious: `crt-co-prowers-returns` tells the landlord to file on the two December 2030 days that can leave no day for service
The drafted course never put a return on an assumed noon closing, even one the clerk sets (the drafter's model B). It is right never to pick one yourself. But Prowers's returns are set by the clerk ("set on Tuesdays at 9:00 a.m."). In 2026, nothing stops the clerk from putting a 9:00 a.m. return on Tuesday, December 24 or 31, 2030, and those mornings would be open even if a noon closing were later posted. Because of that, the drafted text:

- **Advised the risky days.** It said to "file on Tuesday, December 24, 2030, before noon, or later" (and "or later" includes December 31). Suppose the clerk sets the Tuesday a week later (December 31, 2030 or January 7, 2031). Its seventh day before is the issue day itself, which the row's own count-back treats as a noon closing. That leaves **no day that counts for service**.
  - Baca's filing-day step, and Cheyenne's ("don't ask for a return or hearing on either day"), say the opposite for their noon closings.
  - The checker's model C finds exactly 3 such Prowers filing days: December 31, 2029, which the row already excludes, and December 24 and 31, 2030.
- **Overstated the gap.** It said a summons issued December 11-23, 2030 has "no other Tuesday in its window". In fact December 24 or December 31 at 9:00 a.m. is available, with 6, 5, 4 or 1 days, or 5, 4, 3 or 0 days, to serve. Followed, it would make a landlord wait up to two weeks for nothing.
- **Overstated the law.** It said a Tuesday return doesn't "fit" when that Tuesday "closes at noon". But 13-40-111(1) asks only for a day 7 to 14 days out, and a 9:00 a.m. return fits the morning.

Fix (edits 1-4): a 9:00 a.m. return fits the morning of a noon closing. The landlord avoids one only for a date they fill in, and the clerk may still set one. The December 2030 examples are recomputed, and the filing-day step now says not to file on December 24 or 31, 2030. The notes' Prowers tallies are restated under this course (edits 11 and 12):

| Prowers tallies (latest Tuesday) | Drafted (model B) | After the fix |
|---|---|---|
| Filing days with no Tuesday in the window | 26 | 17 (the same as model A) |
| 7 days to serve | 200 | 201 |
| 6 days | 203 | 205 |
| 5 days | 198 | 200 |
| 4 days | 199 | 201 |
| 3 days | 3 | 4 |
| 2 days | 1 | 1 |
| 1 day | 178 | 179 |
| 0 days | 8 | 8 |
| Due before the issue day | 1 | 1 |

### 2. Minor: Prowers's December 2029 example gave two service dates (drafter's question 2)
"so service is due by Monday, December 31, leaving 5, 4, 3 or 0 days, or, counting Monday, December 31, 2029 as a noon closing as above, by Friday, December 28" reads as a choice between the two dates. Under the row's own course, only the Friday applies. It now reads "whose seventh day before is the January 1 holiday, and the day before that, Monday, December 31, 2029, is counted above as a noon closing, so service is due by Friday, December 28, leaving 2, 1 or 0 days ...". (Edit 5.)

### 3. Minor: working words in landlord-facing text
"as the cautious course this row also counts" (both returns rows), "a day this row counts as a noon closing" (Baca) and "(in range, Monday, ..." (both). They now read:
- "as the cautious course, it also counts" (it is the course below);
- "a day counted above as a noon closing";
- "(through 2030: Monday, ...", as other rows say "through 2030".

(Edits 6-8, 13-14.)

### 4. Minor: Baca's mailing step left out the National Day of Prayer
The Baca row names the National Day of Prayer as a possible legal holiday ("count it as one when counting back"). Its mailing step says when to mail before Columbus Day and before closures, but not when the day after filing is the National Day of Prayer. A landlord filing on the Wednesday before it might wait until Friday, which is late if that Thursday is a business day.
- The VERIFIED `crt-co-cheyenne-closures` handles this case ("mail that day").
- Added: "and whether the first Thursday in May, the National Day of Prayer, is a legal holiday for the mailing is for the courts, so if you file on the Wednesday before it, mail that day or at the latest the Thursday" (edit 9; notes, edit 10).
- Prowers's row doesn't name the National Day of Prayer, and its count-backs are Tuesday to Tuesday, so nothing changes there.

## The checker's edits (`bp1/tools/edits-r1.json`, applied after the drafter's 69)
| # | Row, field | Old, then new |
|---|---|---|
| 1 | prowers-returns, rule | "...a legal holiday or a day the court is closed or closes at noon;" becomes "...a legal holiday or a day the court is closed (a 9:00 a.m. return still fits on the morning of a day the court closes at noon);" |
| 2 | prowers-returns, rule | "never puts a return on one," becomes "never puts a return you fill in on one (the clerk may still set a 9:00 a.m. return on one)," |
| 3 | prowers-returns, rule | The December 2030 sentence is replaced. It now covers: December 11-16 use December 24 (service by December 17: 6, 5, 4 or 1 days); December 18-23 use December 31 (service by December 23: 5, 4, 3 or 0 days; December 17 can use it too, 6 days); December 24 or 31 leave no day if the clerk sets the Tuesday a week later, though January 7 or 14, 2031 leave 6 or 7 days; December 26, 27 and 30 use January 7 (4, 3 or 0 days). |
| 4 | prowers-returns, rule | "; for the Tuesday noon closings of December 24 and 31, 2030, file on Tuesday, December 24, 2030, before noon, or later);" becomes "; and don't file on Tuesday, December 24 or Tuesday, December 31, 2030, also counted above as noon closings, since a return set a week later would leave no day that counts for service);" |
| 5 | prowers-returns, rule | The December 2029 example has one service date (finding 2). |
| 6 | prowers-returns, rule | "as the cautious course this row also counts" becomes "as the cautious course, it also counts". |
| 7 | baca-returns, rule | The same change as edit 6. |
| 8 | baca-returns, rule | "or a day this row counts as a noon closing" becomes "or a day counted above as a noon closing". |
| 9 | baca-returns, rule | The National Day of Prayer mailing clause, appended after Columbus Day's "at the latest the Monday" (finding 4). |
| 10 | baca-returns, notes | A checker round 1 sentence is appended (wording and mailing; counts unchanged). |
| 11 | prowers-returns, notes | The tally sentence is restated (the table above), with the drafted 26 marked superseded. |
| 12 | prowers-returns, notes | A checker round 1 sentence is appended (finding 1's cause and fix, findings 2 and 3). |
| 13 | prowers-returns, rule | "though none is posted (in range, Monday" becomes "though none is posted (through 2030: Monday". |
| 14 | baca-returns, rule | The same change as edit 13. |

The bp1 copies differ from the bp0 copies only in: `crt-co-prowers-returns` rule and notes, and `crt-co-baca-returns-not-published` rule and notes. The contacts file is byte-identical to bp0's.

## Check scripts
The checker ran both scripts on a scratch root holding the current live files with all 83 edits applied (the Kiowa rows included):
- `check-court-research.py CO`: "CO: 151 courts, 1003 rule rows", OK.
- `check-court-contacts.py CO`: OK.

The scratch CSV copies were then deleted.

## Answers to the drafter's questions
1. **No.** For a return the clerk sets (Prowers's Tuesdays), an assumed noon closing should move only count-backs, and the filing-day step should avoid filing on one. Avoiding it as a return day is right only for a date the landlord fills in. See finding 1.
2. **Drop the Monday date** (finding 2).
3. **Yes.** The general continuance rule is right as worded for both counties: 0 misses under every reading, with morning and afternoon times. The Prowers 9:00 a.m. Tuesday examples are right (December 22 and 29, 2026; July 4, 2028), and so are Baca's examples carried over from Cheyenne. "Unlike the count back above" is accurate for Prowers, because its count-back closes Columbus Day and the noon closings while the continuance step attends them. It can stay.
4. **Folding it in is right.** The 2026-12-08 fix named the National Day of Prayer for counting, and the recount only applies that. The notes say so plainly.
5. **Acceptable.** Keeping the drafted counts, marked "As drafted 2026-12-05 and superseded by the 2026-12-10 targeted fix below", matches the log's practice for superseded figures.
6. **Not needed now.** The Cheyenne contacts that state the same closing don't list the announcement in `source_file`, and the notes name the saved copy. The Dolores contacts do list their announcement file in `source_file`, so a later notes-only tidy could add `courts/cheyenne/closures-christmas-new-year.html` to all 15th JD contacts with the noon closing (Cheyenne, Kiowa, Baca, Prowers) together.
7. **Yes.** "8:30 a.m. and noon" is right: it is the window both Baca pages cover. The collections page's 8 a.m. start is kept in the contact's hours as a note.

## Text for the rule 80 read (rows edited after this check)
- `crt-co-prowers-returns` rule, edits 1-5 and 13. Read them against:
  - C.R.S. 13-40-111(1): "at a time and on a day not less than seven days but not more than fourteen days after the day of issuing";
  - the Prowers County page: "Prowers County Court Civil return dates are set on Tuesdays at 9:00 a.m.";
  - C.R.C.P. 306(a)'s count-back (the row's quote);
  - the December 2030 dates, recomputed: December 24 and 31, 2030 and January 7 and 14, 2031 are Tuesdays.
- `crt-co-baca-returns-not-published` rule, edits 7-9 and 14. Read edit 9 against C.R.S. 13-40-112(2) and (4) ("no later than the next business day following the day on which the plaintiff files the complaint"; "'business days' means any calendar day excluding Saturdays, Sundays, and legal holidays") and 24-11-101(1) ("any day appointed or recommended by ... the president of the United States as a day of fasting or prayer or thanksgiving").

## Five spot-check rules (proposed)
1. The announcement (cheyenne/closures-christmas-new-year.html): under both "Thursday, Dec. 24, 2026 Closures" and "Thursday, Dec. 31, 2026 Closures", "15th Judicial District (Baca, Cheyenne, Kiowa, and Prowers counties) Courts and Probation Offices will close at noon"; all courts closed Friday, Dec. 25, 2026 and Friday, Jan. 1, 2027.
2. C.R.S. 13-40-112(4): "business days" excludes only Saturdays, Sundays and legal holidays. This supports the December 23 and 30, 2026 mailing dates (mail on the noon-closing Thursdays).
3. C.R.S. 24-11-110: "next succeeding full business day ... at the same time and place". This underlies the continuance step and the afternoon examples on December 24 and 31, 2026.
4. C.R.S. 24-11-101(2): "the next succeeding day at the same time and place, unless the next day is Sunday". This underlies the Christmas Day example (December 25, 2026 to Monday, December 28) and the July 4, 2028 to July 5 example.
5. The Prowers County page: "Civil return dates are set on Tuesdays at 9:00 a.m.". And the Baca location page: "Monday - Friday 8:30 a.m. - 12:00 p.m.; 12:30 p.m. - 4:30 p.m.", which supports "8:30 a.m. to noon" on the noon-closing days.

## Leads (not done here)
- The same clerk-set-return question applies to any other Tuesday-only (or one-weekday) docket with an assumed closing on its return weekday. Kiowa was just merged; check whether its rows put returns on assumed noon closings the clerk sets.
- The drafter's leads stand: the `crt-co-15jd-which-orders-govern` pointer, the "later units" phrase in the 15th JD Prowers clerk contact's notes, and the 2027 announcement recheck.

## Files
- In `/tmp/claude-1000/s/073765674145/scratchpad/bp1/`:
  - `out/`: `court-rules-fixed.csv` and `court-contacts-fixed.csv` (full copies based on bp0, without the Kiowa rows; not for copying over the live files).
  - `tools/`: `edits-r1.json` (14 edits), `make_edits_r1.py`, `apply_r1.py`, `cal.py`, `cont.py`, `modelc.py`, `prowersC.py`, `diff.py`, `diff2.py`, `q.py`.
  - `calc/`: `A.out`, `B.out`, `modelC.out`, `prowersC.out`, `cont.out`, `check-court-research.out`, `check-court-contacts.out`.
- Report: `legal-tracker/research/check-baca-prowers-noon-2026-12-10-r1.md`.
