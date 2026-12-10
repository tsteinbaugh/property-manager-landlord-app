# [Court research] Targeted fix: Baca and Prowers rows and contacts miss the 15th JD's December 24 and 31, 2026 noon closings (2026-12-10)

Status: drafted for an independent check. No repo file other than this report was edited; the fixed copies, the edits and the
tools are in the scratchpad folder `bp0/` (paths at the end). `last_checked`, `verification_status` and `checked_date` are untouched.

## The problem
The VERIFIED `crt-co-baca-*` and `crt-co-prowers-*` rows and their contacts were read on December 5, 2026. The Judicial Branch then
posted "Closures during Christmas and New Year's weeks announced": under both "Thursday, Dec. 24, 2026 Closures" and "Thursday,
Dec. 31, 2026 Closures", "15th Judicial District (Baca, Cheyenne, Kiowa, and Prowers counties) Courts and Probation Offices will
close at noon"; all courts are closed Friday, December 25, 2026 and Friday, January 1, 2027. Saved copy read for this fix:
`~/court-corpus-build/CO/courts/cheyenne/closures-christmas-new-year.html` (fetched 2026-12-10 08:30:28 UTC; SHA-256
14a5c7caa814e7b1f87d7d65598d58f8bcaa042cbeb26b08071eda8c2af17413, recomputed and matching `cheyenne/SOURCES.txt`); text in
`cheyenne/txt/closures-christmas-new-year.txt`. No Baca or Prowers page saved on December 5 posts a closure (checked: only the
collections pages' lunch lines mention "closed").

## How the fix handles the closings (as the VERIFIED Cheyenne rows do)
- Same district, same Monday-to-Friday week. Baca's (12:00-12:30) and Prowers's (12:00-1:00) lunch closings don't change which days
  are open; the noon closing falls at the start of lunch, so on those days Baca is open 8:30 a.m. to noon and Prowers 8:00 a.m. to
  noon. Each county's own hours, return days (Prowers: Tuesdays at 9:00 a.m.; Baca: none published), addresses and phones are kept.
- Noon closings are stated as the announcement says ("will close at noon"). Counting back, a noon closing counts as closed; it is
  never chosen for a return or appearance; it is never relied on to extend the landlord's own deadline.
- December 24 and 31 on a weekday in later years are assumed noon closings only when counting back (in range: Monday, December 24
  and 31, 2029; Tuesday, December 24 and 31, 2030), as the cautious course, never to give the landlord more time. No
  Thanksgiving-week closing is assumed (no 15th JD page posts one).
- The continuance steps of `crt-co-baca-returns-not-published` (first full business day, plus a partial-day clause) and
  `crt-co-prowers-returns` (next full business day) are replaced by Cheyenne's general rule, with the Phillips round 1 wording
  "each of these days is such a weekday unless a closure is posted for it:". The old steps left a landlord unsure whether to attend
  the morning of a noon closing (or the National Day of Prayer) when a matter is continued onto it; the general rule attends it.
  Baca keeps Cheyenne's examples (the calendar is the same); Prowers gets 9:00 a.m. Tuesday examples (December 22 and 29, 2026;
  July 4, 2028).
- The December 2026 mailing dates are added (a filing on Wednesday, December 23 or 30, 2026 is mailed by Thursday, December 24 or
  31, which are business days under 13-40-112(4); a filing on Thursday, December 31, 2026 by Monday, January 4, 2027).

## Rows and contacts changed (16 rows, 44 fields, 69 edits)
| Row | Fields | What changes |
|---|---|---|
| crt-co-baca-clerk-filing | rule, quote, citation, notes | the announcement and a pointer; filing only 8:30 a.m.-noon on December 24 and 31, 2026 (or any posted noon closing) |
| crt-co-baca-returns-not-published | rule, quote, citation, notes | window counts restated; noon-closing count-back with examples; filing-day step; December 2026 mailing; money "open all day" and examples; general continuance rule; old counts in notes marked superseded, new counts added |
| crt-co-baca-sc-not-published | rule, quote, citation, notes | fifteen-day count-back counts the noon closings (and later assumed ones); examples; continuance pointer |
| crt-co-prowers-clerk-filing | rule, quote, citation, notes | as Baca's (8:00 a.m.-noon on those days) |
| crt-co-prowers-returns | rule, quote, citation, notes | noon closings excluded as return Tuesdays and counted back; the December 2029 example redone; the December 2030 Tuesdays added; filing-day step; mailing with 13-40-112(4); general continuance rule; 13-40-112(4) and 24-11-101(2) pieces and citation |
| crt-co-prowers-sc-not-published | rule, quote, citation, notes | as Baca's |
| 10 contacts: Baca County Court clerk and courthouse, its Small Claims Division clerk, 15th JD clerk and courthouse (Baca); Prowers County Court clerk and courthouse, its Small Claims Division clerk, 15th JD clerk and courthouse (Prowers) | hours, notes | "; closes at noon on Thursday, December 24 and Thursday, December 31, 2026 (Judicial Branch announcement)" (Prowers clerk: before its return-day line), as the Cheyenne contacts state it; a notes sentence |

Not changed: the remote, self-help, mediation and sheriff rows of both counties (nothing in them turns on a day's hours), the two
self-help contacts (no hours), and the 15th JD district rows (`crt-co-15jd-*`; see leads).

## Tallies before and after
Calendar: `bp0/tools/cal15.py` (written for this fix, the same rules as `cheyenne-calendar.py` coded separately), filing days
Monday, December 7, 2026 through Tuesday, December 31, 2030. Model B is the rows' course (posted and assumed noon closings counted
as closed and never a return day; the National Day of Prayer never a return day; Columbus Day allowed; both skipped when counting
back). Model A: only the posted 2026 noon closings, counted as open days.

**Baca (any open day; text and notes of `crt-co-baca-returns-not-published`):**
| | Before (2026-12-05, baca-calendar.py) | After, model B | After, model A |
|---|---|---|---|
| filing days | 1,017 | 1,017 (4 Columbus Days, 4 National Days of Prayer, 6 noon closings: 2 posted, 4 assumed) | 1,017 |
| return days in each 7-14-day window | 4 to 6 (4 on 5, 5 on 257, 6 on 755) | 3 to 6 (3 on 6, 4 on 26, 5 on 257, 6 on 728) | 4 to 6 (4 on 5, 5 on 257, 6 on 755) |
| latest return: days to serve | 7 on 937, 6 on 31, 4 on 49 | 7 on 920, 6 on 39, 5 on 4, 4 on 52, 3 on 2 | 7 on 933, 6 on 35, 4 on 49 |
| earliest return: no countable day | 4 (Columbus Days) | 11 (4 Columbus Days, 4 National Days of Prayer, December 31 of 2026, 2029, 2030) | 8 |
| earliest return: issue day only | 972 | 955 | 968 |
| money: days to serve with the latest day | 49/48/47/46/45 on 927/32/2/53/3 | 49/48/47/46/45 on 912/36/6/56/7 | 49/48/47/46/45 on 923/36/2/53/3 |
Rule text: "four to six days the court is open ... 4 or 6 days after it in some holiday weeks" becomes "three to six days the court is
open all day ... 3 to 6 days after it in some holiday weeks"; the money sentence ("49 days ... in most weeks and 45 to 48 days in
some holiday weeks") still holds. The model B figures equal those of `cheyenne-calendar.py` B in `cheyenne/calc/model-b.out` line
for line (same calendar). Part of the change from the drafted counts is the National Day of Prayer, which the 2026-12-08 targeted
fix named for counting without recounting (the drafted model treated it as an ordinary day); the recount takes it in.

**Prowers (Tuesday returns at 9:00 a.m.; notes of `crt-co-prowers-returns`; the row states no tallies, only examples):**
| | Model B (after) | Model A |
|---|---|---|
| filing days with no Tuesday in the window | 26 (the 17 of model A, around July 4, 2028, June 19, 2029 and December 25, 2029/January 1, 2030, plus Wednesday, December 11 through Monday, December 23, 2030) | 17 |
| latest Tuesday: days to serve | 7 on 200, 6 on 203, 5 on 198, 4 on 199, 3 on 3, 2 on 1, 1 on 178, 0 on 8, before the issue day on 1 (Monday, December 31, 2029) | 7/6/5/4/3/1/0 on 203/204/202/202/3/180/6 |
Examples: 2026 noon closings are Thursdays and never fall seven days before a Tuesday, so no 2026-2027 Prowers return example moves.
December 2029: a summons issued December 26, 27, 28 or 31, 2029 uses Tuesday, January 8, 2030; service was due by Monday,
December 31 (5, 4, 3 or 0 days); counting December 31 as a noon closing, by Friday, December 28 (2, 1 or 0 days; none for a
December 31 summons). December 2030: Tuesday, December 10, 2030 can use only December 17 (0 days); December 11-23 none; December 24
(before noon) uses January 7, 2031 with service by Monday, December 30 (6 days; 4, 3 or 0 for December 26, 27 or 30).

**Examples added (model B, each printed by cal15.py):** eviction returns Thursday, December 31, 2026 (serve by Wednesday, December 23);
Thursday, January 7, 2027 (Wednesday, December 30, 2026); Monday, January 7, 2030 (Friday, December 28, 2029); money appearances
Thursday, January 7 and 14, 2027 (Wednesday, December 23 and 30, 2026); small claims trials Friday, January 8 and 15, 2027
(Wednesday, December 23 and 30, 2026) and Tuesday, January 8 and 15, 2030 (Friday, December 21 and 28, 2029).

## Tests run
- `cal15.py A` and `B` (output `bp0/calc/model-a.out`, `model-b.out`); Baca model B and A equal Cheyenne's models line for line.
- `continuance15.py` (output `bp0/calc/continuance.out`): the general rule for a Monday-to-Friday court (both counties). Every
  weekday from December 7, 2026 through December 31, 2030 taken as a day the court turns out to be closed, at a morning and an
  afternoon time; the statute's day computed under every combination of: a noon closing a full business day for a morning time or
  not (never for an afternoon time); the National Day of Prayer a legal holiday or not; Columbus Day a legal holiday or not; each
  unposted class (Thanksgiving Wednesday and Friday; December 24 and 31 on a later weekday; the Friday before a later Saturday
  holiday) open, closing at noon or closed, and if closing, posted (the course knows it) or not; and a further unposted all-day
  closure (weather) on none or any one of the next four weekdays. **10,620,000 cases, 0 misses**: the statute's day is always a
  day the course attends, and the first day attended is never later. At most 3 days attended through the statute's day without a
  further closure (after an afternoon closure on Tuesday, November 23, 2027: November 24, 26, 29), 4 with one. Every continuance
  example in the two rows is printed by the script and matches.
- `qcheck.py` (output `bp0/calc/qcheck.out`), on the six changed rows: 160/160 quote pieces found in the saved sources (the Baca
  and Prowers folders, the announcement, C.R.S. titles 13, 24, 30 and 38, `rules/lexis/`, the Eagle e-filing text, 36 U.S.C. 119;
  whitespace, quotes and dashes folded, tags stripped); 12/12 planted near misses caught (a 3 p.m. or 1 p.m. 15th JD closing,
  December 23/30, "open all day", a January 4 closure, the 13th JD, a missing serial comma, a noon Presiding Judge line, a widened
  business-day definition, "business day" for "day" in 24-11-101(2), Baca's location hours with an 8:00 opening, Prowers's lunch hour beside Baca's phone); every phrase in
  single quotes in a rule field is in its row's quote; 199 weekday-and-date mentions checked, 1 flag, a pre-existing false
  positive in Prowers's notes ("June 21 a Wednesday, June 26 and July 3 Mondays", read by the regex as "Wednesday, June 26").
- `apply.py --dry-run` against the live files: 69/69 edits found exactly once, only the named fields of the 16 named rows differ,
  and each file round-trips byte for byte before editing; then `--out-dir` wrote the fixed copies.
- `check-court-research.py CO` against a scratch root with the fixed files in place: OK (151 courts, 1,003 rule rows, the Kiowa
  staging included). `check-court-contacts.py CO` against the same: OK (422 rows, 149 courts). Both also OK on the live files.
- Not run: backend tests (none apply; the routine never runs them).

## Questions for the checker
1. `crt-co-prowers-returns`: model B never puts a return on an assumed noon closing, so the Tuesday-only docket loses both
   December 24 and 31, 2030, leaving no Tuesday for summonses issued December 11-23, 2030 (and 0 days for December 10). Is avoiding
   an assumed (unposted) closing for a 9:00 a.m. return the right cautious course here, as Cheyenne's model does for a clerk-set
   return, or should assumed closings only move count-backs?
2. `crt-co-prowers-returns`: the December 2029 sentence now gives both service dates (Monday, December 31 as before; Friday,
   December 28 counting that Monday as a noon closing) and the course says to follow the latter. Clear enough, or should the
   Monday date go?
3. Both returns rows: is the general continuance rule right as worded for each county (Prowers's examples are 9:00 a.m. Tuesday
   returns; Baca keeps Cheyenne's)? In Prowers, "unlike the count back above" is kept though Prowers's count back doesn't name the
   National Day of Prayer (it does treat Columbus Day and the December noon closings differently).
4. `crt-co-baca-returns-not-published`: the recount and the filing-day step take in the National Day of Prayer, which the
   2026-12-08 fix named but didn't recount. Is folding that into this fix right, or should it be a separate note?
5. Notes: the drafted Baca counts are kept and marked "As drafted 2026-12-05 and superseded by the 2026-12-10 targeted fix below"
   rather than deleted. Acceptable?
6. Contacts: hours carry the noon closing as the Cheyenne contacts do; `source_file` is unchanged (the announcement is saved in the
   Cheyenne folder and named in the notes). Should `courts/cheyenne/closures-christmas-new-year.html` be added to `source_file`?
7. Are the clerk rows' "only between 8:30 a.m. (8:00 a.m. in Prowers) and noon" on those days right given the collections page's
   8 a.m. window in Baca (the course keeps the location page's 8:30)?

## Leads (not done here)
- `crt-co-15jd-which-orders-govern` says no 15th JD order "announces a Prowers closure"; still true (the announcement is the
  Judicial Branch's, not a district order), but a notes-only pointer to it, with the empty Baca and Cheyenne order pages (Cheyenne
  and Kiowa leads), could be added.
- The 15th JD Prowers clerk contact's notes still call Baca, Cheyenne and Kiowa "later units" (the Kiowa merge tidy).
- Recheck the 2027 announcement in November-December 2027: if the real 2027 noon closings are Thursday, December 23 and 30, 2027
  (Cheyenne's round 2 lead), the assumed-closing sentences and the "a return set on Friday, December 24, 2027" examples are revisited
  in Baca, Prowers, Cheyenne and Kiowa together.
- Prowers money: a Tuesday, January 7 or 14, 2031 appearance counts back to Monday, December 23 or 30, 2030 under model B (from
  filings in November 2030); not stated, since the row gives no money examples.
- The scratch disk: about 4.5 GB free when this fix started.

## How to apply (Claude Code, after the check)
`python3 -I bp0/tools/apply.py --repo /home/tsteinbaugh/property-manager-landlord-app --dry-run`, then without `--dry-run` (in
place). It refuses an edit whose old text isn't found exactly once, any change outside the named fields, a file that doesn't
round-trip byte for byte, the fields `last_checked`, `verification_status`, `checked_date` and `id`, and unrecognized arguments.

## Files
In `/tmp/claude-1000/s/073765674145/scratchpad/bp0/`: `out/court-rules-fixed.csv`, `out/court-contacts-fixed.csv` (full files);
`tools/edits.json` (69 edits), `tools/apply.py`, `tools/make_edits.py` (builds edits.json from the live files; quote pieces copied
from the VERIFIED Cheyenne closures and Baca returns rows), `tools/cal15.py`, `tools/continuance15.py`, `tools/qcheck.py`,
`tools/make_report.py`; outputs in `calc/` (`model-a.out`, `model-b.out`, `continuance.out`, `cont-summary.txt`, `qcheck.out`,
`check-court-research.out`, `check-court-contacts.out`).

## Every edit, old and new text
Each edit replaces the old text with the new text in the one named field, in the order listed.

### Edit 1: `crt-co-baca-clerk-filing`, rule (court-rules-CO.csv)
Old:

> and the order page for Baca County lists no orders (crt-co-15jd-which-orders-govern).

New:

> and the order page for Baca County lists no orders (crt-co-15jd-which-orders-govern); the Judicial Branch's December 2026 announcement has the 15th JD's courts close at noon on Thursday, December 24 and Thursday, December 31, 2026 (crt-co-baca-returns-not-published).

### Edit 2: `crt-co-baca-clerk-filing`, rule (court-rules-CO.csv)
Old:

> between 8:30 a.m. and noon or between 12:30 and 4:30 p.m. (the hours both pages give);

New:

> between 8:30 a.m. and noon or between 12:30 and 4:30 p.m. (the hours both pages give), and only between 8:30 a.m. and noon on Thursday, December 24 and Thursday, December 31, 2026, or any other day the court posts that it closes at noon;

### Edit 3: `crt-co-baca-clerk-filing`, quote (court-rules-CO.csv)
Old:

> lf of the defendant and shall not charge any fee or cost related to the service.

New:

> lf of the defendant and shall not charge any fee or cost related to the service. [...] * 15th Judicial District (Baca, Cheyenne, Kiowa, and Prowers counties) Courts and Probation Offices will close at noon * 20th Judicial District (Boulder County) Combined Courts and Probation Offices [...] In addition, the following Colorado state courts and probation offices will be closed on Thursday, Dec. 24 and Thursday, Dec. 31. Courts and probation offices will be closed all day, unless otherwise noted. [...] Thursday, Dec. 31, 2026 Closures * Office of the Presiding Judge will close at 3 p.m. * 2nd Judicial District Denver Juvenile Probation will close at 3 p.m. * 3rd Judicial District (Huerfano and Las Animas counties) Courts and Probation Offices will close at 3 p.m. * 4th Judicial District, Teller County Courthouse only will close at noon * 8th Judicial District (Jackson and Larimer counties) Combined Courts and Probation Offices will close at noon * 15th Judicial District (Baca, Cheyenne, Kiowa, and Prowers counties) Courts and Probation Offices will close at noon

### Edit 4: `crt-co-baca-clerk-filing`, citation (court-rules-CO.csv)
Old:

> Collections & Payments D15 page; 15th JD How to Request a Hearing Transcript (media/6588); statewide

New:

> Collections & Payments D15 page; 15th JD How to Request a Hearing Transcript (media/6588); Judicial Branch announcement 'Closures during Christmas and New Year's weeks announced' (December 2026); statewide

### Edit 5: `crt-co-baca-clerk-filing`, notes (court-rules-CO.csv)
Old:

> ; 13-40-112(2), (4); 24-11-101(1); 24-11-110; 13-6-410), all matching. VERIFIED.

New:

> ; 13-40-112(2), (4); 24-11-101(1); 24-11-110; 13-6-410), all matching. VERIFIED. Targeted fix 2026-12-10 (fix-baca-prowers-noon-2026-12-10.md): this row was read on December 5, before the Judicial Branch posted that the 15th Judicial District's courts and probation offices 'will close at noon' on Thursday, December 24 and Thursday, December 31, 2026 (read in the Cheyenne unit's saved copy, cheyenne/closures-christmas-new-year.html, fetched 2026-12-10 08:30:28 UTC, SHA-256 14a5c7caa814e7b1f87d7d65598d58f8bcaa042cbeb26b08071eda8c2af17413 in cheyenne/SOURCES.txt; no Baca page read on December 5 posts a closure). The noon closings and the filing hours on those days are added as the VERIFIED crt-co-cheyenne-clerk-filing row states them; Baca's morning hours (8:30 a.m. to noon on the location page) end at its lunch closing, so on those days the clerk's office is open 8:30 a.m. to noon. The announcement's three pieces are added to the quote and its citation. Nothing else in the row changes.

### Edit 6: `crt-co-baca-returns-not-published`, rule (court-rules-CO.csv)
Old:

> the 7-to-14-day window holds four to six days the court is open (counting the Judicial Branch's 2027 Friday closures, and a Friday before a later Saturday holiday as closed), so a return can always be set inside it; if the clerk sets the latest of them, service is due 7 days after the summons issues in most weeks and 4 or 6 days after it in some holiday weeks,

New:

> the 7-to-14-day window holds three to six days the court is open all day (counting the Judicial Branch's 2027 Friday closures, and a Friday before a later Saturday holiday, as closed, and leaving out the National Day of Prayer and the noon closings counted below), so a return can always be set inside it; if the clerk sets the latest of them, service is due 7 days after the summons issues in most weeks and 3 to 6 days after it in some holiday weeks,

### Edit 7: `crt-co-baca-returns-not-published`, rule (court-rules-CO.csv)
Old:

> so service is due by Thursday, June 17;

New:

> so service is due by Thursday, June 17; a weekday the court closes at noon counts the same way when counting back: the Judicial Branch's December 2026 announcement has the 15th JD's courts close at noon on Thursday, December 24 and Thursday, December 31, 2026, and whether the afternoon of such a day makes it a day the court 'is closed' under Rule 306(a)(2), or the public office 'is closed' under C.R.S. 24-11-110, and whether it is a 'full business day' under 24-11-110, is for the courts, so the course below never relies on a noon closing to extend a deadline, counts it as closed when counting back, never asks for a return on one, and attends at the set time when one may not count; as the cautious course this row also counts December 24 and December 31 as noon closings when either falls on a weekday the court would otherwise be open, in every year from 2027, though none is posted (in range, Monday, December 24 and 31, 2029 and Tuesday, December 24 and 31, 2030), but never relies on such an assumed closing to extend a paper of yours due that day: file it by noon that day (for a Thursday, December 31, 2026 return the seventh day before is the December 24 noon closing, so service is due by Wednesday, December 23, 2026; for a Thursday, January 7, 2027 return it is the December 31 noon closing, so service is due by Wednesday, December 30, 2026; for a Monday, January 7, 2030 return it is Monday, December 31, 2029, so service is due by Friday, December 28, 2029);

### Edit 8: `crt-co-baca-returns-not-published`, rule (court-rules-CO.csv)
Old:

> or a day the court is closed)

New:

> or a day the court is closed or closes at noon)

### Edit 9: `crt-co-baca-returns-not-published`, rule (court-rules-CO.csv)
Old:

> (to avoid this, file a new eviction on a day other than Columbus Day, the second Monday in October, when the courts are open)

New:

> (to avoid this, file a new eviction on a day other than Columbus Day, the second Monday in October, or the National Day of Prayer, the first Thursday in May, when the courts are open, and not on Thursday, December 24 or Thursday, December 31, 2026, or a day this row counts as a noon closing (December 24 and December 31 on a weekday in later years) or as closed (Friday, November 10, 2028, if the court is open that day), since a return set 7 days later would leave no day that counts for service)

### Edit 10: `crt-co-baca-returns-not-published`, rule (court-rules-CO.csv)
Old:

> since mailing that day is on time under every reading;

New:

> since mailing that day is on time under every reading; a filing on Wednesday, December 23 or Wednesday, December 30, 2026 is mailed by Thursday, December 24 or Thursday, December 31, days the court closes at noon but not legal holidays, and a filing on Thursday, December 31, 2026, by Monday, January 4, 2027, since January 1 is a legal holiday;

### Edit 11: `crt-co-baca-returns-not-published`, rule (court-rules-CO.csv)
Old:

> has, 14 to 63 days later, a day the court is open whose fourteenth day before

New:

> has, 14 to 63 days later, a day the court is open all day whose fourteenth day before

### Edit 12: `crt-co-baca-returns-not-published`, rule (court-rules-CO.csv)
Old:

> choose a day the court is open,

New:

> choose a day the court is open all day,

### Edit 13: `crt-co-baca-returns-not-published`, rule (court-rules-CO.csv)
Old:

> or a day the court is closed, by the last earlier day that isn't one)

New:

> or a day the court is closed or closes at noon, by the last earlier day that isn't one; for a Thursday, January 7, 2027 appearance, by Wednesday, December 23, 2026; for a Thursday, January 14, 2027 appearance, by Wednesday, December 30, 2026)

### Edit 14: `crt-co-baca-returns-not-published`, rule (court-rules-CO.csv)
Old:

> if a return or hearing in your case falls on a day the court turns out to be closed (a legal holiday, or a closure for weather, training or another reason) and the court's papers don't reset it, it doesn't fail but stands continued to the next full business day 'at the same time and place' (C.R.S. 24-11-110; the order page for Baca County lists no 15th JD order setting another time, crt-co-15jd-which-orders-govern), so be at the courthouse at the original time on the first full business day after the closure (a return set on Friday, December 24, 2027 stands continued to Monday, December 27, 2027, at the same time); follow any notice from the court resetting it; if the court or the clerk's office opens for only part of the day, appear at the set time if the court is open then, and if the matter isn't heard or reset that day, also be at the courthouse at the original time on the next full business day (in case the day counts as a closed day under 24-11-110); after any reset, watch the mail for the new date, and check that service still meets the days the statute or rule requires;

New:

> if a return or hearing in your case falls on a day the court turns out to be closed (a legal holiday, a closure the Judicial Branch posts, or a closure for weather, training or another reason) and the court's papers don't reset it, it doesn't fail but stands continued to the next full business day 'at the same time and place' (C.R.S. 24-11-110; for a legal holiday, 24-11-101(2) continues it to 'the next succeeding day at the same time and place', or the next business day if that day is a Sunday, and a Saturday or a day the court is closed goes on under 24-11-110; the order page for Baca County lists no 15th JD order setting another time, crt-co-15jd-which-orders-govern), so be at the courthouse at the original time on the next weekday that isn't a legal holiday under 24-11-101 (a holiday that falls on a Sunday is observed on the Monday) and isn't posted as a day the court is closed at that time (a posted noon closing counts as closed for a time at noon or later), and if the court is closed then, or the matter isn't heard or reset that day, come back at the same time on the next such weekday, and again on each one after it, until the matter is heard or reset; in this step, unlike the count back above, each of these days is such a weekday unless a closure is posted for it: the first Thursday in May, the National Day of Prayer (whether a matter that comes on it stands continued to the next day under 24-11-101(2) is for the courts, co-rule-306-a-time-computation), Columbus Day, the Wednesday before or the Friday after Thanksgiving, December 24 or December 31 in a year no noon closing is posted, and a Friday before a Saturday holiday with no closure posted (as Friday, November 10, 2028); and on a day with a posted noon closing, a time before noon is attended that morning (a return set on Martin Luther King Jr. Day, Monday, January 18, 2027 stands continued to Tuesday, January 19; one set on Friday, December 24, 2027 to Monday, December 27, 2027; one set for the afternoon of Thursday, December 24, 2026, or on Christmas Day, Friday, December 25, 2026, to Monday, December 28, 2026; one set for the afternoon of Thursday, December 31, 2026 to Monday, January 4, 2027; each at the same time; a morning return set on Wednesday, December 23, 2026, if the court turns out to be closed that day, goes to the morning of Thursday, December 24, then Monday, December 28, 2026, and an afternoon one to Monday, December 28; one set on Wednesday, December 30, 2026 goes the same way to Thursday, December 31, then Monday, January 4, 2027, or, in the afternoon, to Monday, January 4; after a closure on Wednesday, May 5, 2027, be there on Thursday, May 6, then Friday, May 7, 2027; after a closure on Tuesday, November 23, 2027, on Wednesday, November 24, then Friday, November 26, then Monday, November 29, 2027; after a closure on Thursday, November 9, 2028, on Friday, November 10, then Monday, November 13, 2028); follow any notice from the court resetting it; after any reset, watch the mail for the new date, and check that service still meets the days the statute or rule requires; watch the Baca County page and the Judicial Branch's announcements for later closures;

### Edit 15: `crt-co-baca-returns-not-published`, quote (court-rules-CO.csv)
Old:

> d before an event. [...] the second Monday in October, observed as Columbus Day;

New:

> d before an event. [...] the second Monday in October, observed as Columbus Day; [...] * 15th Judicial District (Baca, Cheyenne, Kiowa, and Prowers counties) Courts and Probation Offices will close at noon * 20th Judicial District (Boulder County) Combined Courts and Probation Offices [...] In addition, the following Colorado state courts and probation offices will be closed on Thursday, Dec. 24 and Thursday, Dec. 31. Courts and probation offices will be closed all day, unless otherwise noted. [...] Thursday, Dec. 31, 2026 Closures * Office of the Presiding Judge will close at 3 p.m. * 2nd Judicial District Denver Juvenile Probation will close at 3 p.m. * 3rd Judicial District (Huerfano and Las Animas counties) Courts and Probation Offices will close at 3 p.m. * 4th Judicial District, Teller County Courthouse only will close at noon * 8th Judicial District (Jackson and Larimer counties) Combined Courts and Probation Offices will close at noon * 15th Judicial District (Baca, Cheyenne, Kiowa, and Prowers counties) Courts and Probation Offices will close at noon [...] All Colorado state courts and probation offices will be closed on Friday, Dec. 25, 2026 for Christmas and Friday, Jan. 1, 2027 for New Year's Day.

### Edit 16: `crt-co-baca-returns-not-published`, citation (court-rules-CO.csv)
Old:

> 15th JD Chief Judge Orders and Directives page (Baca County); Judicial Branch Holiday Closures page (2027);

New:

> 15th JD Chief Judge Orders and Directives page (Baca County); Judicial Branch announcement 'Closures during Christmas and New Year's weeks announced' (December 2026); Judicial Branch Holiday Closures page (2027);

### Edit 17: `crt-co-baca-returns-not-published`, notes (court-rules-CO.csv)
Old:

> Counts (tools/baca-calendar.py,

New:

> As drafted 2026-12-05 and superseded by the 2026-12-10 targeted fix below: counts (tools/baca-calendar.py,

### Edit 18: `crt-co-baca-returns-not-published`, notes (court-rules-CO.csv)
Old:

>  first Thursday in May as a National Day of Prayer') on govinfo.gov; both match.

New:

>  first Thursday in May as a National Day of Prayer') on govinfo.gov; both match. Targeted fix 2026-12-10 (fix-baca-prowers-noon-2026-12-10.md): this row was read on December 5, before the Judicial Branch posted that the 15th Judicial District's courts and probation offices 'will close at noon' on Thursday, December 24 and Thursday, December 31, 2026 (read in the Cheyenne unit's saved copy, cheyenne/closures-christmas-new-year.html, fetched 2026-12-10 08:30:28 UTC, SHA-256 14a5c7caa814e7b1f87d7d65598d58f8bcaa042cbeb26b08071eda8c2af17413 in cheyenne/SOURCES.txt; no Baca page read on December 5 posts a closure). The noon closings are now handled as the VERIFIED crt-co-cheyenne-closures and crt-co-cheyenne-returns-not-published rows handle them (the same district and the same Monday-to-Friday week; Baca's lunch closing doesn't change which days are open): counted as closed when counting back, never chosen for a return, never relied on to extend a deadline, and assumed again on December 24 and 31 of later years only when counting back; no Thanksgiving-week closing is assumed (no 15th JD page posts one). Added: the noon-closing count with its examples (December 31, 2026; January 7, 2027; January 7, 2030; money appearances January 7 and 14, 2027), the filing-day step (the National Day of Prayer, December 24 and 31, 2026 and later years, Friday, November 10, 2028), the December 2026 mailing dates, 'open all day' for an appearance date the landlord fills in, and the general continuance rule of crt-co-cheyenne-closures (with the Phillips round 1 wording 'each of these days is such a weekday unless a closure is posted for it:') in place of the first-full-business-day step, which left a landlord unsure whether to attend the morning of a noon closing or the National Day of Prayer. Counts recomputed with tools/cal15.py (bp0; model B: the posted and assumed noon closings counted as closed and never a return day, the National Day of Prayer never a return day, Columbus Day allowed; Columbus Day and the National Day of Prayer skipped when counting back): 1,017 filing days, December 7, 2026 through December 31, 2030 (4 Columbus Days, 4 National Days of Prayer, 6 noon closings, two posted and four assumed); every 7-to-14-day window holds 3 to 6 return days (3 on 6 filing days: December 17 and 18 of 2026, 2029 and 2030); with the latest, service is due 7 days after issue on 920 filing days, 6 on 39, 5 on 4, 4 on 52 and 3 on 2 (Tuesday, December 11 and 18, 2029); with the earliest, 0 days on 955, and on 11 filing days (the 4 Columbus Days, the 4 National Days of Prayer, and December 31 of 2026, 2029 and 2030) a return 7 days later leaves no countable day; money: 49 days on 912 filing days, 48 on 36, 47 on 6, 46 on 56, 45 on 7. Model A (only the posted 2026 noon closings, as open days; any open day a return day): 4 to 6 return days; latest 7/6/4 days on 933/35/49; no countable day on 8; money 49/48/47/46/45 on 923/36/2/53/3. The figures match crt-co-cheyenne-returns-not-published's, as the calendars are the same. The new figures also count the National Day of Prayer, which the 2026-12-08 targeted fix named for counting without recounting (the drafted counts treated it as an ordinary day). Continuance test: tools/continuance15.py (bp0), every weekday from December 7, 2026 through December 31, 2030 as a day the court turns out to be closed, morning and afternoon, under every reading (a noon closing a full business day for a morning time or not; the National Day of Prayer and Columbus Day legal holidays or not; each unposted class open, closing at noon or closed, posted or not; a further unposted closure on none or any one of the next four weekdays): 10,620,000 cases with no miss: the statute's day is among the days attended in every case, and the first day attended is never later than it; without a further closure at most three days are attended through the statute's day (after an afternoon closure on Tuesday, November 23, 2027: November 24, 26 and 29), and four with one. The announcement's four pieces are added to the quote and its citation.

### Edit 19: `crt-co-baca-sc-not-published`, rule (court-rules-CO.csv)
Old:

> or a weekday the court is closed, by the last earlier day that isn't one;

New:

> or a weekday the court is closed or closes at noon, by the last earlier day that isn't one, counting Thursday, December 24 and Thursday, December 31, 2026, when the Judicial Branch's announcement has the 15th JD's courts close at noon, and, as crt-co-baca-returns-not-published does, December 24 and December 31 on a weekday in later years, as such days;

### Edit 20: `crt-co-baca-sc-not-published`, rule (court-rules-CO.csv)
Old:

> so serve by Friday, October 8; C.R.C.P. 306(a);

New:

> so serve by Friday, October 8; for a trial on Friday, January 8 or Friday, January 15, 2027, the fifteenth day before is the December 24 or December 31 noon closing, so serve by Wednesday, December 23 or Wednesday, December 30, 2026; for a trial on Tuesday, January 8 or Tuesday, January 15, 2030, the fifteenth day before is Monday, December 24 or Monday, December 31, 2029, so serve by Friday, December 21 or Friday, December 28, 2029; C.R.C.P. 306(a);

### Edit 21: `crt-co-baca-sc-not-published`, rule (court-rules-CO.csv)
Old:

> describes; and follow the court's notice of trial in your case.

New:

> describes; if the trial falls on a day the court turns out to be closed and the court's papers don't reset it, follow the continuance step in crt-co-baca-returns-not-published; and follow the court's notice of trial in your case.

### Edit 22: `crt-co-baca-sc-not-published`, quote (court-rules-CO.csv)
Old:

> lls upon a Sunday, then the Monday following shall be considered as the holiday,

New:

> lls upon a Sunday, then the Monday following shall be considered as the holiday, [...] * 15th Judicial District (Baca, Cheyenne, Kiowa, and Prowers counties) Courts and Probation Offices will close at noon * 20th Judicial District (Boulder County) Combined Courts and Probation Offices [...] In addition, the following Colorado state courts and probation offices will be closed on Thursday, Dec. 24 and Thursday, Dec. 31. Courts and probation offices will be closed all day, unless otherwise noted. [...] Thursday, Dec. 31, 2026 Closures * Office of the Presiding Judge will close at 3 p.m. * 2nd Judicial District Denver Juvenile Probation will close at 3 p.m. * 3rd Judicial District (Huerfano and Las Animas counties) Courts and Probation Offices will close at 3 p.m. * 4th Judicial District, Teller County Courthouse only will close at noon * 8th Judicial District (Jackson and Larimer counties) Combined Courts and Probation Offices will close at noon * 15th Judicial District (Baca, Cheyenne, Kiowa, and Prowers counties) Courts and Probation Offices will close at noon

### Edit 23: `crt-co-baca-sc-not-published`, citation (court-rules-CO.csv)
Old:

> 15th JD How to Request a Hearing Transcript (media/6588); C.R.S.

New:

> 15th JD How to Request a Hearing Transcript (media/6588); Judicial Branch announcement 'Closures during Christmas and New Year's weeks announced' (December 2026); C.R.S.

### Edit 24: `crt-co-baca-sc-not-published`, notes (court-rules-CO.csv)
Old:

>  first Thursday in May as a National Day of Prayer') on govinfo.gov; both match.

New:

>  first Thursday in May as a National Day of Prayer') on govinfo.gov; both match. Targeted fix 2026-12-10 (fix-baca-prowers-noon-2026-12-10.md): this row was read on December 5, before the Judicial Branch posted that the 15th Judicial District's courts and probation offices 'will close at noon' on Thursday, December 24 and Thursday, December 31, 2026 (read in the Cheyenne unit's saved copy, cheyenne/closures-christmas-new-year.html, fetched 2026-12-10 08:30:28 UTC, SHA-256 14a5c7caa814e7b1f87d7d65598d58f8bcaa042cbeb26b08071eda8c2af17413 in cheyenne/SOURCES.txt; no Baca page read on December 5 posts a closure). The fifteen-day count back now counts the December 24 and 31, 2026 noon closings, and December 24 and 31 on a weekday in later years, as crt-co-baca-returns-not-published does (as the VERIFIED crt-co-cheyenne-sc-not-published row does), with examples computed with tools/cal15.py (bp0): trials on Friday, January 8 and 15, 2027 (serve by Wednesday, December 23 and 30, 2026) and Tuesday, January 8 and 15, 2030 (serve by Friday, December 21 and 28, 2029); a trial on a day the court turns out to be closed follows the continuance step in crt-co-baca-returns-not-published. The announcement's three pieces are added to the quote and its citation.

### Edit 25: `crt-co-prowers-clerk-filing`, rule (court-rules-CO.csv)
Old:

> The 15th JD has no order on filing method, e-filing, fees or closures on the pages read (crt-co-15jd-which-orders-govern).

New:

> The 15th JD has no order on filing method, e-filing, fees or closures on the pages read (crt-co-15jd-which-orders-govern); the Judicial Branch's December 2026 announcement has the 15th JD's courts close at noon on Thursday, December 24 and Thursday, December 31, 2026 (crt-co-prowers-returns).

### Edit 26: `crt-co-prowers-clerk-filing`, rule (court-rules-CO.csv)
Old:

> in Lamar on a weekday between 8:00 a.m. and noon or between 1:00 and 5:00 p.m.;

New:

> in Lamar on a weekday between 8:00 a.m. and noon or between 1:00 and 5:00 p.m., and only between 8:00 a.m. and noon on Thursday, December 24 and Thursday, December 31, 2026, or any other day the court posts that it closes at noon;

### Edit 27: `crt-co-prowers-clerk-filing`, quote (court-rules-CO.csv)
Old:

> lf of the defendant and shall not charge any fee or cost related to the service.

New:

> lf of the defendant and shall not charge any fee or cost related to the service. [...] * 15th Judicial District (Baca, Cheyenne, Kiowa, and Prowers counties) Courts and Probation Offices will close at noon * 20th Judicial District (Boulder County) Combined Courts and Probation Offices [...] In addition, the following Colorado state courts and probation offices will be closed on Thursday, Dec. 24 and Thursday, Dec. 31. Courts and probation offices will be closed all day, unless otherwise noted. [...] Thursday, Dec. 31, 2026 Closures * Office of the Presiding Judge will close at 3 p.m. * 2nd Judicial District Denver Juvenile Probation will close at 3 p.m. * 3rd Judicial District (Huerfano and Las Animas counties) Courts and Probation Offices will close at 3 p.m. * 4th Judicial District, Teller County Courthouse only will close at noon * 8th Judicial District (Jackson and Larimer counties) Combined Courts and Probation Offices will close at noon * 15th Judicial District (Baca, Cheyenne, Kiowa, and Prowers counties) Courts and Probation Offices will close at noon

### Edit 28: `crt-co-prowers-clerk-filing`, citation (court-rules-CO.csv)
Old:

> Collections & Payments D15 page; statewide E-Filing

New:

> Collections & Payments D15 page; Judicial Branch announcement 'Closures during Christmas and New Year's weeks announced' (December 2026); statewide E-Filing

### Edit 29: `crt-co-prowers-clerk-filing`, notes (court-rules-CO.csv)
Old:

> 13-22-311; 13-6-410 with C.R.C.P. 411(b); 13-40-111(1)), all matching. VERIFIED.

New:

> 13-22-311; 13-6-410 with C.R.C.P. 411(b); 13-40-111(1)), all matching. VERIFIED. Targeted fix 2026-12-10 (fix-baca-prowers-noon-2026-12-10.md): this row was read on December 5, before the Judicial Branch posted that the 15th Judicial District's courts and probation offices 'will close at noon' on Thursday, December 24 and Thursday, December 31, 2026 (read in the Cheyenne unit's saved copy, cheyenne/closures-christmas-new-year.html, fetched 2026-12-10 08:30:28 UTC, SHA-256 14a5c7caa814e7b1f87d7d65598d58f8bcaa042cbeb26b08071eda8c2af17413 in cheyenne/SOURCES.txt; no Prowers page read on December 5 posts a closure). The noon closings and the filing hours on those days are added as the VERIFIED crt-co-cheyenne-clerk-filing row states them; Prowers's morning hours (8:00 a.m. to noon) end at its lunch closing, so on those days the counter is open 8:00 a.m. to noon. The announcement's three pieces are added to the quote and its citation. Nothing else in the row changes.

### Edit 30: `crt-co-prowers-returns`, rule (court-rules-CO.csv)
Old:

> except when the only Tuesday in the window is a legal holiday or a day the court is closed;

New:

> except when the only Tuesday in the window is a legal holiday or a day the court is closed or closes at noon;

### Edit 31: `crt-co-prowers-returns`, rule (court-rules-CO.csv)
Old:

> so for this count treat it as a holiday too;

New:

> so for this count treat it as a holiday too; a weekday the court closes at noon counts the same way when counting back: the Judicial Branch's December 2026 announcement has the 15th JD's courts close at noon on Thursday, December 24 and Thursday, December 31, 2026, and whether the afternoon of such a day makes it a day the court 'is closed' under Rule 306(a)(2), or the public office 'is closed' under C.R.S. 24-11-110, and whether it is a 'full business day' under 24-11-110, is for the courts, so the course below never relies on a noon closing to extend a deadline, counts it as closed when counting back, never puts a return on one, and attends at the set time when one may not count; as the cautious course this row also counts December 24 and December 31 as noon closings when either falls on a weekday the court would otherwise be open, in every year from 2027, though none is posted (in range, Monday, December 24 and 31, 2029 and Tuesday, December 24 and 31, 2030), but never relies on such an assumed closing to extend a paper of yours due that day: file it by noon that day (no 2026 noon closing falls seven days before a Tuesday, but the Monday ones of 2029 and the Tuesday ones of 2030 change the dates below);

### Edit 32: `crt-co-prowers-returns`, rule (court-rules-CO.csv)
Old:

> so service is due by Monday, December 31, leaving 5, 4, 3 or 0 days.

New:

> so service is due by Monday, December 31, leaving 5, 4, 3 or 0 days, or, counting Monday, December 31, 2029 as a noon closing as above, by Friday, December 28, leaving 2, 1 or 0 days for a summons issued December 26, 27 or 28 and none for one issued December 31 (a summons issued Wednesday, January 2, 2030 uses Tuesday, January 15, with service due by Tuesday, January 8, leaving 6 days). December 24 and 31, 2030 are Tuesdays; counted as noon closings, they leave a summons issued on any day from Wednesday, December 11 through Monday, December 23, 2030 no other Tuesday in its window, one issued Tuesday, December 10, 2030 can use only December 17, with service due that same December 10, and one issued Tuesday, December 24, 2030 (before noon) uses Tuesday, January 7, 2031, whose seventh day before is December 31, so service is due by Monday, December 30, 2030, leaving 6 days (4, 3 or 0 for a summons issued Thursday, December 26, Friday, December 27 or Monday, December 30).

### Edit 33: `crt-co-prowers-returns`, rule (court-rules-CO.csv)
Old:

> isn't a legal holiday under 24-11-101 or Rule 306(a)(2) or a day the court is closed; file on a Tuesday

New:

> isn't a legal holiday under 24-11-101 or Rule 306(a)(2) or a day the court is closed or closes at noon (counted as above); file on a Tuesday

### Edit 34: `crt-co-prowers-returns`, rule (court-rules-CO.csv)
Old:

> file on Wednesday, December 26, 2029 or later);

New:

> file on Wednesday, December 26, 2029 or later, and not on Monday, December 31, 2029, counted above as a noon closing; for the Tuesday noon closings of December 24 and 31, 2030, file on Tuesday, December 24, 2030, before noon, or later);

### Edit 35: `crt-co-prowers-returns`, rule (court-rules-CO.csv)
Old:

> (by the Monday before when the seventh day before is a legal holiday or a day the court is closed, and by the Friday before

New:

> (by the Monday before when the seventh day before is a legal holiday or a day the court is closed or closes at noon, and by the Friday before

### Edit 36: `crt-co-prowers-returns`, rule (court-rules-CO.csv)
Old:

> mail the summons and complaint first-class yourself by the next business day after filing;

New:

> mail the summons and complaint first-class yourself by the next business day after filing (the statute's 'business days' exclude only 'Saturdays, Sundays, and legal holidays' (13-40-112(4)), so a filing on Wednesday, December 23 or Wednesday, December 30, 2026 is mailed by Thursday, December 24 or Thursday, December 31, days the court closes at noon but not legal holidays, and a filing on Thursday, December 31, 2026, by Monday, January 4, 2027, since January 1 is a legal holiday);

### Edit 37: `crt-co-prowers-returns`, rule (court-rules-CO.csv)
Old:

> that isn't a legal holiday or a closed day

New:

> that isn't a legal holiday, a closed day or a noon closing

### Edit 38: `crt-co-prowers-returns`, rule (court-rules-CO.csv)
Old:

> or a day the court is closed, by the last earlier day that isn't one)

New:

> or a day the court is closed or closes at noon, by the last earlier day that isn't one)

### Edit 39: `crt-co-prowers-returns`, rule (court-rules-CO.csv)
Old:

> if the court is closed on the return day, the return stands continued to the next full business day at the same time and place (24-11-110), so be at the courthouse then unless the court's papers set another date;

New:

> if the court turns out to be closed on the return day or a later hearing day (a legal holiday, a closure the Judicial Branch posts, or a closure for weather or another emergency) and the court's papers don't reset it, the matter doesn't fail but stands continued to the next full business day at the same time and place (24-11-110; for a legal holiday, 24-11-101(2) continues it to 'the next succeeding day at the same time and place', or the next business day if that day is a Sunday, and a Saturday or a day the court is closed goes on under 24-11-110), so be at the courthouse at the original time on the next weekday that isn't a legal holiday under 24-11-101 (a holiday that falls on a Sunday is observed on the Monday) and isn't posted as a day the court is closed at that time (a posted noon closing counts as closed for a time at noon or later), and if the court is closed then, or the matter isn't heard or reset that day, come back at the same time on the next such weekday, and again on each one after it, until the matter is heard or reset; in this step, unlike the count back above, each of these days is such a weekday unless a closure is posted for it: the first Thursday in May, the National Day of Prayer (whether a matter that comes on it stands continued to the next day under 24-11-101(2) is for the courts, co-rule-306-a-time-computation), Columbus Day, the Wednesday before or the Friday after Thanksgiving, December 24 or December 31 in a year no noon closing is posted, and a Friday before a Saturday holiday with no closure posted (as Friday, November 10, 2028); and on a day with a posted noon closing, a time before noon is attended that morning (a 9:00 a.m. return set on Tuesday, December 22, 2026, if the court turns out to be closed that day, goes to Wednesday, December 23, then the morning of Thursday, December 24, then Monday, December 28, 2026; one set on Tuesday, December 29, 2026 to Wednesday, December 30, then the morning of Thursday, December 31, then Monday, January 4, 2027; one set on a Tuesday legal holiday, as Tuesday, July 4, 2028, to Wednesday, July 5, 2028; each at 9:00 a.m.); follow any notice from the court resetting it; after any reset, watch the mail for the new date, and check that service still meets the days the statute or rule requires; watch the Prowers County page and the Judicial Branch's announcements for later closures;

### Edit 40: `crt-co-prowers-returns`, quote (court-rules-CO.csv)
Old:

>  days before the appearance date, the judge may enter judgment for the plaintiff

New:

>  days before the appearance date, the judge may enter judgment for the plaintiff [...] * 15th Judicial District (Baca, Cheyenne, Kiowa, and Prowers counties) Courts and Probation Offices will close at noon * 20th Judicial District (Boulder County) Combined Courts and Probation Offices [...] In addition, the following Colorado state courts and probation offices will be closed on Thursday, Dec. 24 and Thursday, Dec. 31. Courts and probation offices will be closed all day, unless otherwise noted. [...] Thursday, Dec. 31, 2026 Closures * Office of the Presiding Judge will close at 3 p.m. * 2nd Judicial District Denver Juvenile Probation will close at 3 p.m. * 3rd Judicial District (Huerfano and Las Animas counties) Courts and Probation Offices will close at 3 p.m. * 4th Judicial District, Teller County Courthouse only will close at noon * 8th Judicial District (Jackson and Larimer counties) Combined Courts and Probation Offices will close at noon * 15th Judicial District (Baca, Cheyenne, Kiowa, and Prowers counties) Courts and Probation Offices will close at noon [...] All Colorado state courts and probation offices will be closed on Friday, Dec. 25, 2026 for Christmas and Friday, Jan. 1, 2027 for New Year's Day. [...] For purposes of this section, "business days" means any calendar day excluding Saturdays, Sundays, and legal holidays. [...] In case the return or adjourned day in any suit, matter, or hearing before any court comes on any day referred to in this section, such suit, matter, or proceeding, commenced or adjourned as aforesaid, shall not, by reason of coming on any such day, abate, but the same shall stand continued to the next succeeding day at the same time and place, unless the next day is Sunday, when in such case the same shall stand continued to the next succeeding secular or business day at the same time and place. Nothing in this section shall

### Edit 41: `crt-co-prowers-returns`, citation (court-rules-CO.csv)
Old:

> Prowers County Livestream and Virtual Courtrooms page; C.R.S.

New:

> Prowers County Livestream and Virtual Courtrooms page; Judicial Branch announcement 'Closures during Christmas and New Year's weeks announced' (December 2026); C.R.S.

### Edit 42: `crt-co-prowers-returns`, citation (court-rules-CO.csv)
Old:

> 13-40-112(1)-(3)

New:

> 13-40-112(1)-(4)

### Edit 43: `crt-co-prowers-returns`, notes (court-rules-CO.csv)
Old:

> 13-22-311; 13-6-410 with C.R.C.P. 411(b); 13-40-111(1)), all matching. VERIFIED.

New:

> 13-22-311; 13-6-410 with C.R.C.P. 411(b); 13-40-111(1)), all matching. VERIFIED. Targeted fix 2026-12-10 (fix-baca-prowers-noon-2026-12-10.md): this row was read on December 5, before the Judicial Branch posted that the 15th Judicial District's courts and probation offices 'will close at noon' on Thursday, December 24 and Thursday, December 31, 2026 (read in the Cheyenne unit's saved copy, cheyenne/closures-christmas-new-year.html, fetched 2026-12-10 08:30:28 UTC, SHA-256 14a5c7caa814e7b1f87d7d65598d58f8bcaa042cbeb26b08071eda8c2af17413 in cheyenne/SOURCES.txt; no Prowers page read on December 5 posts a closure). Added, as the VERIFIED crt-co-cheyenne-closures row handles the same closings (same district; Prowers's lunch closing doesn't change which days are open): the noon closings counted as closed when counting back and never used for a return, never relied on to extend a deadline, and assumed again on December 24 and 31 of later years only when counting back (no Thanksgiving-week closing assumed); the December 2029 example redone and the December 2030 Tuesdays added; the filing-day step for both; the December 2026 mailing dates with 13-40-112(4)'s business-day definition; and the general continuance rule of crt-co-cheyenne-closures (with the Phillips round 1 wording 'each of these days is such a weekday unless a closure is posted for it:') in place of the next-full-business-day step, which left a landlord unsure whether to attend a 9:00 a.m. return continued onto the morning of a noon closing. The 2026 noon closings are Thursdays, so no Tuesday count back from a 2026 or 2027 return changes. Counts with tools/cal15.py (bp0), Tuesday returns, model B (posted and assumed noon closings counted as closed and never a return day): of 1,017 filing days, December 7, 2026 through December 31, 2030, 26 have no Tuesday in the 7-to-14-day window (17 in model A, around the Tuesday holidays of July 4, 2028, June 19, 2029 and December 25, 2029 and January 1, 2030; the 9 more are Wednesday, December 11 through Monday, December 23, 2030); with the latest Tuesday, service is due 7 days after issue on 200 filing days, 6 on 203, 5 on 198, 4 on 199, 3 on 3, 2 on 1 (Wednesday, December 26, 2029), 1 on 178 (Mondays), 0 on 8, and before the issue day on 1 (Monday, December 31, 2029); model A: 7/6/5/4/3/1/0 days on 203/204/202/202/3/180/6. Continuance test: tools/continuance15.py (bp0), as for crt-co-baca-returns-not-published (both courts are open Monday to Friday): 10,620,000 cases with no miss: the statute's day is among the days attended in every case, and the first day attended is never later than it; without a further closure at most three days are attended through the statute's day (after an afternoon closure on Tuesday, November 23, 2027: November 24, 26 and 29), and four with one. The announcement's four pieces, 13-40-112(4)'s definition and 24-11-101(2)'s continuance sentence (both as quoted in the VERIFIED crt-co-baca-returns-not-published row) are added to the quote, and the announcement and 13-40-112(4) to the citation.

### Edit 44: `crt-co-prowers-sc-not-published`, rule (court-rules-CO.csv)
Old:

> or a weekday the court is closed, by the last earlier day that isn't one;

New:

> or a weekday the court is closed or closes at noon, by the last earlier day that isn't one, counting Thursday, December 24 and Thursday, December 31, 2026, when the Judicial Branch's announcement has the 15th JD's courts close at noon, and, as crt-co-prowers-returns does, December 24 and December 31 on a weekday in later years, as such days;

### Edit 45: `crt-co-prowers-sc-not-published`, rule (court-rules-CO.csv)
Old:

> so serve by Friday, October 8; C.R.C.P. 306(a);

New:

> so serve by Friday, October 8; for a trial on Friday, January 8 or Friday, January 15, 2027, the fifteenth day before is the December 24 or December 31 noon closing, so serve by Wednesday, December 23 or Wednesday, December 30, 2026; for a trial on Tuesday, January 8 or Tuesday, January 15, 2030, the fifteenth day before is Monday, December 24 or Monday, December 31, 2029, so serve by Friday, December 21 or Friday, December 28, 2029; C.R.C.P. 306(a);

### Edit 46: `crt-co-prowers-sc-not-published`, rule (court-rules-CO.csv)
Old:

> describes; and follow the court's notice of trial in your case.

New:

> describes; if the trial falls on a day the court turns out to be closed and the court's papers don't reset it, follow the continuance step in crt-co-prowers-returns; and follow the court's notice of trial in your case.

### Edit 47: `crt-co-prowers-sc-not-published`, quote (court-rules-CO.csv)
Old:

> lls upon a Sunday, then the Monday following shall be considered as the holiday,

New:

> lls upon a Sunday, then the Monday following shall be considered as the holiday, [...] * 15th Judicial District (Baca, Cheyenne, Kiowa, and Prowers counties) Courts and Probation Offices will close at noon * 20th Judicial District (Boulder County) Combined Courts and Probation Offices [...] In addition, the following Colorado state courts and probation offices will be closed on Thursday, Dec. 24 and Thursday, Dec. 31. Courts and probation offices will be closed all day, unless otherwise noted. [...] Thursday, Dec. 31, 2026 Closures * Office of the Presiding Judge will close at 3 p.m. * 2nd Judicial District Denver Juvenile Probation will close at 3 p.m. * 3rd Judicial District (Huerfano and Las Animas counties) Courts and Probation Offices will close at 3 p.m. * 4th Judicial District, Teller County Courthouse only will close at noon * 8th Judicial District (Jackson and Larimer counties) Combined Courts and Probation Offices will close at noon * 15th Judicial District (Baca, Cheyenne, Kiowa, and Prowers counties) Courts and Probation Offices will close at noon

### Edit 48: `crt-co-prowers-sc-not-published`, citation (court-rules-CO.csv)
Old:

> 15th JD How to Request a Hearing Transcript (media/6588); C.R.S.

New:

> 15th JD How to Request a Hearing Transcript (media/6588); Judicial Branch announcement 'Closures during Christmas and New Year's weeks announced' (December 2026); C.R.S.

### Edit 49: `crt-co-prowers-sc-not-published`, notes (court-rules-CO.csv)
Old:

>  first Thursday in May as a National Day of Prayer') on govinfo.gov; both match.

New:

>  first Thursday in May as a National Day of Prayer') on govinfo.gov; both match. Targeted fix 2026-12-10 (fix-baca-prowers-noon-2026-12-10.md): this row was read on December 5, before the Judicial Branch posted that the 15th Judicial District's courts and probation offices 'will close at noon' on Thursday, December 24 and Thursday, December 31, 2026 (read in the Cheyenne unit's saved copy, cheyenne/closures-christmas-new-year.html, fetched 2026-12-10 08:30:28 UTC, SHA-256 14a5c7caa814e7b1f87d7d65598d58f8bcaa042cbeb26b08071eda8c2af17413 in cheyenne/SOURCES.txt; no Prowers page read on December 5 posts a closure). The fifteen-day count back now counts the December 24 and 31, 2026 noon closings, and December 24 and 31 on a weekday in later years, as crt-co-prowers-returns does (as the VERIFIED crt-co-cheyenne-sc-not-published row does), with examples computed with tools/cal15.py (bp0): trials on Friday, January 8 and 15, 2027 (serve by Wednesday, December 23 and 30, 2026) and Tuesday, January 8 and 15, 2030 (serve by Friday, December 21 and 28, 2029); a trial on a day the court turns out to be closed follows the continuance step in crt-co-prowers-returns. The announcement's three pieces are added to the quote and its citation.

### Edit 50: `Baca County Court|clerk|Baca County Court, Clerk's Office`, hours (court-contacts-CO.csv)
Old:

> Monday-Friday 8:30 a.m.-12:00 p.m. and 12:30-4:30 p.m. (location page; the Collections & Payments D15 page gives the clerk's window as Monday-Friday 8 a.m.-4:30 p.m., closed 12-12:30 p.m.)

New:

> Monday-Friday 8:30 a.m.-12:00 p.m. and 12:30-4:30 p.m. (location page; the Collections & Payments D15 page gives the clerk's window as Monday-Friday 8 a.m.-4:30 p.m., closed 12-12:30 p.m.); closes at noon on Thursday, December 24 and Thursday, December 31, 2026 (Judicial Branch announcement)

### Edit 51: `Baca County Court|clerk|Baca County Court, Clerk's Office`, notes (court-contacts-CO.csv)
Old:

> , 301 S. Main Street, Suite 100, Lamar, 719-336-8314 (crt-co-baca-clerk-filing).

New:

> , 301 S. Main Street, Suite 100, Lamar, 719-336-8314 (crt-co-baca-clerk-filing). Targeted fix 2026-12-10 (fix-baca-prowers-noon-2026-12-10.md): the closing at noon on Thursday, December 24 and Thursday, December 31, 2026 added to the hours (the Judicial Branch's December 2026 announcement, posted after this row was checked on December 5; saved as cheyenne/closures-christmas-new-year.html); no other field changes.

### Edit 52: `Baca County Court|courthouse|Baca County Court`, hours (court-contacts-CO.csv)
Old:

> Monday-Friday 8:30 a.m.-12:00 p.m. and 12:30-4:30 p.m. (location page; the Collections & Payments D15 page gives the clerk's window as Monday-Friday 8 a.m.-4:30 p.m., closed 12-12:30 p.m.)

New:

> Monday-Friday 8:30 a.m.-12:00 p.m. and 12:30-4:30 p.m. (location page; the Collections & Payments D15 page gives the clerk's window as Monday-Friday 8 a.m.-4:30 p.m., closed 12-12:30 p.m.); closes at noon on Thursday, December 24 and Thursday, December 31, 2026 (Judicial Branch announcement)

### Edit 53: `Baca County Court|courthouse|Baca County Court`, notes (court-contacts-CO.csv)
Old:

> so no sheriff_civil row is proposed (crt-co-baca-sheriff-service-not-published).

New:

> so no sheriff_civil row is proposed (crt-co-baca-sheriff-service-not-published). Targeted fix 2026-12-10 (fix-baca-prowers-noon-2026-12-10.md): the closing at noon on Thursday, December 24 and Thursday, December 31, 2026 added to the hours (the Judicial Branch's December 2026 announcement, posted after this row was checked on December 5; saved as cheyenne/closures-christmas-new-year.html); no other field changes.

### Edit 54: `Baca County Court, Small Claims Division|clerk|Baca County Court, Clerk's Office`, hours (court-contacts-CO.csv)
Old:

> Monday-Friday 8:30 a.m.-12:00 p.m. and 12:30-4:30 p.m. (location page; the Collections & Payments D15 page gives the clerk's window as Monday-Friday 8 a.m.-4:30 p.m., closed 12-12:30 p.m.)

New:

> Monday-Friday 8:30 a.m.-12:00 p.m. and 12:30-4:30 p.m. (location page; the Collections & Payments D15 page gives the clerk's window as Monday-Friday 8 a.m.-4:30 p.m., closed 12-12:30 p.m.); closes at noon on Thursday, December 24 and Thursday, December 31, 2026 (Judicial Branch announcement)

### Edit 55: `Baca County Court, Small Claims Division|clerk|Baca County Court, Clerk's Office`, notes (court-contacts-CO.csv)
Old:

>  and time are set by the court's notice of trial (crt-co-baca-sc-not-published).

New:

>  and time are set by the court's notice of trial (crt-co-baca-sc-not-published). Targeted fix 2026-12-10 (fix-baca-prowers-noon-2026-12-10.md): the closing at noon on Thursday, December 24 and Thursday, December 31, 2026 added to the hours (the Judicial Branch's December 2026 announcement, posted after this row was checked on December 5; saved as cheyenne/closures-christmas-new-year.html); no other field changes.

### Edit 56: `15th Judicial District, District Court|clerk|Baca County Court, Clerk's Office (15th JD, Baca County)`, hours (court-contacts-CO.csv)
Old:

> Monday-Friday 8:30 a.m.-12:00 p.m. and 12:30-4:30 p.m. (location page; the Collections & Payments D15 page gives the clerk's window as Monday-Friday 8 a.m.-4:30 p.m., closed 12-12:30 p.m.)

New:

> Monday-Friday 8:30 a.m.-12:00 p.m. and 12:30-4:30 p.m. (location page; the Collections & Payments D15 page gives the clerk's window as Monday-Friday 8 a.m.-4:30 p.m., closed 12-12:30 p.m.); closes at noon on Thursday, December 24 and Thursday, December 31, 2026 (Judicial Branch announcement)

### Edit 57: `15th Judicial District, District Court|clerk|Baca County Court, Clerk's Office (15th JD, Baca County)`, notes (court-contacts-CO.csv)
Old:

> t-co-15jd-which-orders-govern). The Baca order page lists no chief judge orders.

New:

> t-co-15jd-which-orders-govern). The Baca order page lists no chief judge orders. Targeted fix 2026-12-10 (fix-baca-prowers-noon-2026-12-10.md): the closing at noon on Thursday, December 24 and Thursday, December 31, 2026 added to the hours (the Judicial Branch's December 2026 announcement, posted after this row was checked on December 5; saved as cheyenne/closures-christmas-new-year.html); no other field changes.

### Edit 58: `15th Judicial District, District Court|courthouse|Baca County Court`, hours (court-contacts-CO.csv)
Old:

> Monday-Friday 8:30 a.m.-12:00 p.m. and 12:30-4:30 p.m. (location page; the Collections & Payments D15 page gives the clerk's window as Monday-Friday 8 a.m.-4:30 p.m., closed 12-12:30 p.m.)

New:

> Monday-Friday 8:30 a.m.-12:00 p.m. and 12:30-4:30 p.m. (location page; the Collections & Payments D15 page gives the clerk's window as Monday-Friday 8 a.m.-4:30 p.m., closed 12-12:30 p.m.); closes at noon on Thursday, December 24 and Thursday, December 31, 2026 (Judicial Branch announcement)

### Edit 59: `15th Judicial District, District Court|courthouse|Baca County Court`, notes (court-contacts-CO.csv)
Old:

> ior approval from the court. Fax 719-931-0389 (not published as a filing route).

New:

> ior approval from the court. Fax 719-931-0389 (not published as a filing route). Targeted fix 2026-12-10 (fix-baca-prowers-noon-2026-12-10.md): the closing at noon on Thursday, December 24 and Thursday, December 31, 2026 added to the hours (the Judicial Branch's December 2026 announcement, posted after this row was checked on December 5; saved as cheyenne/closures-christmas-new-year.html); no other field changes.

### Edit 60: `15th Judicial District, District Court|clerk|Prowers County Combined Court, Clerk's Office (15th JD, Prowers County)`, hours (court-contacts-CO.csv)
Old:

> Monday-Friday 8:00 a.m.-12:00 p.m. and 1:00-5:00 p.m.

New:

> Monday-Friday 8:00 a.m.-12:00 p.m. and 1:00-5:00 p.m.; closes at noon on Thursday, December 24 and Thursday, December 31, 2026 (Judicial Branch announcement)

### Edit 61: `15th Judicial District, District Court|clerk|Prowers County Combined Court, Clerk's Office (15th JD, Prowers County)`, notes (court-contacts-CO.csv)
Old:

> o-15jd-which-orders-govern). The Prowers order page lists no chief judge orders.

New:

> o-15jd-which-orders-govern). The Prowers order page lists no chief judge orders. Targeted fix 2026-12-10 (fix-baca-prowers-noon-2026-12-10.md): the closing at noon on Thursday, December 24 and Thursday, December 31, 2026 added to the hours (the Judicial Branch's December 2026 announcement, posted after this row was checked on December 5; saved as cheyenne/closures-christmas-new-year.html); no other field changes.

### Edit 62: `15th Judicial District, District Court|courthouse|Prowers County Combined Court`, hours (court-contacts-CO.csv)
Old:

> Monday-Friday 8:00 a.m.-12:00 p.m. and 1:00-5:00 p.m.

New:

> Monday-Friday 8:00 a.m.-12:00 p.m. and 1:00-5:00 p.m.; closes at noon on Thursday, December 24 and Thursday, December 31, 2026 (Judicial Branch announcement)

### Edit 63: `15th Judicial District, District Court|courthouse|Prowers County Combined Court`, notes (court-contacts-CO.csv)
Old:

> -8022 (not published as a filing route). No email is published for the location.

New:

> -8022 (not published as a filing route). No email is published for the location. Targeted fix 2026-12-10 (fix-baca-prowers-noon-2026-12-10.md): the closing at noon on Thursday, December 24 and Thursday, December 31, 2026 added to the hours (the Judicial Branch's December 2026 announcement, posted after this row was checked on December 5; saved as cheyenne/closures-christmas-new-year.html); no other field changes.

### Edit 64: `Prowers County Court|clerk|Prowers County Combined Court, Clerk's Office`, hours (court-contacts-CO.csv)
Old:

> Monday-Friday 8:00 a.m.-12:00 p.m. and 1:00-5:00 p.m.

New:

> Monday-Friday 8:00 a.m.-12:00 p.m. and 1:00-5:00 p.m.; closes at noon on Thursday, December 24 and Thursday, December 31, 2026 (Judicial Branch announcement)

### Edit 65: `Prowers County Court|clerk|Prowers County Combined Court, Clerk's Office`, notes (court-contacts-CO.csv)
Old:

> , Suite 100, 719-336-8314 (crt-co-prowers-clerk-filing, crt-co-prowers-returns).

New:

> , Suite 100, 719-336-8314 (crt-co-prowers-clerk-filing, crt-co-prowers-returns). Targeted fix 2026-12-10 (fix-baca-prowers-noon-2026-12-10.md): the closing at noon on Thursday, December 24 and Thursday, December 31, 2026 added to the hours (the Judicial Branch's December 2026 announcement, posted after this row was checked on December 5; saved as cheyenne/closures-christmas-new-year.html); no other field changes.

### Edit 66: `Prowers County Court|courthouse|Prowers County Combined Court`, hours (court-contacts-CO.csv)
Old:

> Monday-Friday 8:00 a.m.-12:00 p.m. and 1:00-5:00 p.m.

New:

> Monday-Friday 8:00 a.m.-12:00 p.m. and 1:00-5:00 p.m.; closes at noon on Thursday, December 24 and Thursday, December 31, 2026 (Judicial Branch announcement)

### Edit 67: `Prowers County Court|courthouse|Prowers County Combined Court`, notes (court-contacts-CO.csv)
Old:

> no sheriff_civil row is proposed (crt-co-prowers-sheriff-service-not-published).

New:

> no sheriff_civil row is proposed (crt-co-prowers-sheriff-service-not-published). Targeted fix 2026-12-10 (fix-baca-prowers-noon-2026-12-10.md): the closing at noon on Thursday, December 24 and Thursday, December 31, 2026 added to the hours (the Judicial Branch's December 2026 announcement, posted after this row was checked on December 5; saved as cheyenne/closures-christmas-new-year.html); no other field changes.

### Edit 68: `Prowers County Court, Small Claims Division|clerk|Prowers County Combined Court, Clerk's Office`, hours (court-contacts-CO.csv)
Old:

> Monday-Friday 8:00 a.m.-12:00 p.m. and 1:00-5:00 p.m.

New:

> Monday-Friday 8:00 a.m.-12:00 p.m. and 1:00-5:00 p.m.; closes at noon on Thursday, December 24 and Thursday, December 31, 2026 (Judicial Branch announcement)

### Edit 69: `Prowers County Court, Small Claims Division|clerk|Prowers County Combined Court, Clerk's Office`, notes (court-contacts-CO.csv)
Old:

> d time are set by the court's notice of trial (crt-co-prowers-sc-not-published).

New:

> d time are set by the court's notice of trial (crt-co-prowers-sc-not-published). Targeted fix 2026-12-10 (fix-baca-prowers-noon-2026-12-10.md): the closing at noon on Thursday, December 24 and Thursday, December 31, 2026 added to the hours (the Judicial Branch's December 2026 announcement, posted after this row was checked on December 5; saved as cheyenne/closures-christmas-new-year.html); no other field changes.
