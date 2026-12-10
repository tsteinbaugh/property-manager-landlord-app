# Independent check, round 2: Jackson County Court and its Small Claims Division (2026-12-09)

Checked: `legal-tracker/research/staging/court-jackson.csv` (9 rows, NEEDS_REVIEW; LF; SHA-256 13317f8362e77e95ea21652543edf3ca70ad94eb5fef3bf3419f0c91ecfb36f1, the same bytes as round 1's fixed copy) and `~/court-corpus-build/CO/courts/jackson/CONTACTS-PROPOSED.csv` (6 contacts; LF; SHA-256 45543c376436446b3ffd57f97a0c18af82af64c9fbdf66bb11f43f605026050c, the same bytes as round 1's fixed contacts). I didn't draft these rows or run round 1. I used no Chrome and fetched nothing. I built my own quote checker and calendar model in `/tmp/claude-1000/s/073765674145/scratchpad/jk2/tools/` before reading round 1's figures or the drafter's `calc/` output.

**Counts:** 9 rows checked: 8 OK, 1 MINOR, 0 SERIOUS. 6 contacts checked: 6 OK. 1 finding, minor. **This round isn't clean.** Every stated date, count and tally matches my model, and no stated date changes.

| Row | Result |
|---|---|
| crt-co-jackson-clerk-filing | OK |
| crt-co-jackson-closures | MINOR (finding 1) |
| crt-co-jackson-civil-returns | OK |
| crt-co-jackson-remote | OK |
| crt-co-jackson-self-help | OK |
| crt-co-jackson-mediation | OK |
| crt-co-jackson-sheriff-service-not-published | OK |
| crt-co-jackson-sheriff-writ-not-published | OK |
| crt-co-jackson-sc-not-published | OK |
| Contacts (all 6) | OK |

## Round 1's edits: all in place word for word, and right

- **In place:** a field-by-field diff of the staging file against the drafted copy (`git show 022a152:`) changes only the six fields round 1 named (clerk-filing, closures and civil-returns `rule` and `notes`). Each of round 1's 11 new texts (the step, the examples, the three notes lines, the two civil-returns passages, the two clerk-filing passages, the contact's `source_file` and `source_url`) occurs exactly once, and none of its 8 old texts remains. Both files equal round 1's fixed copies byte for byte.
- **Finding 1 (the continuance step), tested on my own model** (`cont.py`):
  - **Cases:** every weekday from December 7, 2026 through 2030 as the day set and closed, at 9:00 a.m., 11:00 a.m. and 2:00 p.m.
  - **Variations:** the first Thursday in May a legal holiday or not; the assumed 2029 and 2030 noon closings happening or not; the step's first day closed too or not; the day after it closed too or not; the full-hours Tuesday closed too or not.
  - **Readings:** "next succeeding full business day" read four ways (any open day; a full-hours Tuesday; a day open at that time; a day open for its full posted hours and not closed early). A legal holiday is read two ways: 24-11-101(2)'s next day first, then 24-11-110 if that day is closed; or 24-11-110 alone.
  - **Result:** 815,616 cases and 0 misses. The statute's day is always one the step attends before it stops.
  - **The new examples check:**
    - Wednesday, December 23, 2026 → Thursday, December 24, then Monday, December 28 and Tuesday, December 29, 2026.
    - Thursday, December 20, 2029 → Monday, December 24, then Wednesday, December 26, 2029 (December 25 is Christmas) and Tuesday, January 8, 2030 (January 1 is a holiday).
    - The three older examples are unchanged.
- **Finding 2 (National Day of Prayer, civil returns):** right. A return set on the first Thursday in May and not heard is attended that day, then the Monday, then the Tuesday. 24-11-101(2) carries it to the Friday, a closed day, and 24-11-110 then carries it on. Both are covered by the test above.
- **Finding 3 (posted dates, civil returns):** right, and within 13-40-111(1). My count also gives 83 of 187 filing days from January 5 to December 8, 2026 with no posted date in the window, the first Monday, January 5. No filing day from December 9, 2026 has a posted date 7 to 14 days out.
- **Finding 4 (lunch hour):** right. The collections page lists "Closed 12 - 1 p.m. for lunch" under "Monday-Friday: 8 a.m. - 5 p.m." with no day named. On a Monday, Wednesday or Thursday that leaves 9:00 a.m. to noon, and before noon on December 24 and 31, 2026 as well.
- **Finding 5 (contact sources):** right. `media-6422.pdf` and `media-6385.pdf` are in `SOURCES.txt` with the URLs given, and both files exist.

## Finding

1. **MINOR, closures (`rule`, `notes`): the count-back step's Friday shorthand, "if its last day falls on a Friday, finish by the Thursday before", stops at that Thursday even when the Thursday is a holiday, a closure or a noon closing.**
   - **Where it comes from:** the sentence is the VERIFIED Ouray wording. San Miguel round 3 (finding 1) fixed it there. Jackson's row came from Ouray's before that fix.
   - **Why it can be reached here:** the closures row keeps any return, hearing or trial the court sets "on a day or at a time outside the posted hours" as set. A Friday event therefore stays on the course, even though the courthouse is "CLOSED" on Fridays.
   - **The conflict:** Jackson's own sentence counts the 2026 noon closings as closed days. Yet for a Friday, January 8, 2027 event, the 7-day count ends on Friday, January 1, and the shorthand gives Thursday, December 31, 2026, a noon closing. Rule 306(a)(1)-(2), counted back with the row's own cautious course, gives Wednesday, December 30.
   - **How often (my model, `friday.py`):** I took the 207 Fridays from December 7, 2026 through 2030 that aren't a legal holiday or posted closure. The shorthand gives the wrong day for:
     - 11 Fridays under the 7-day count;
     - 13 under the 14-day count (12 if you leave out Friday, December 11, 2026, whose deadline has already passed).
     
     Each time, the Thursday is Thanksgiving Day, Veterans Day (November 11, 2027), July 4, 2030, the December 24 or 31, 2026 noon closing, or a first Thursday in May, and the right day is the Wednesday before. The 15-day small claims count from a Friday ends on a Thursday, which the step's next clause already handles.
   - **Rating:** minor, as in San Miguel. The court has to set the event on a Friday, which no Jackson page says it does.
   - Old (`rule`): `if its last day falls on a Friday, finish by the Thursday before, and if it falls on a legal holiday`
   - New: `if its last day falls on a Friday, finish by the Thursday before, or, when that Thursday is itself a legal holiday (the first Thursday in May included, as below), a closure or a noon closing, by the last earlier day that isn't one (a 7- or 14-day count ends on a Friday only when the court sets the event on a Friday: for a Friday, December 3, 2027 eviction return, whose seventh day before is Friday, November 26, serve by Wednesday, November 24, 2027, since Thursday, November 25 is Thanksgiving Day; for a Friday, January 8, 2027 eviction return, by Wednesday, December 30, 2026, past the December 31 noon closing), and if it falls on a legal holiday`
   - **Notes line** (insert before `Drafted 2026-12-09; no independent check yet.`): `Round 2 check (check-jackson-2026-12-09-r2.md): the count-back step's 'finish by the Thursday before' for a last day on a Friday now goes on back when that Thursday is itself a holiday, closure, noon closing or first Thursday in May, as Rule 306(a) does (the San Miguel round 3 fix); a 7- or 14-day count ends on a Friday only for an event the court sets on a Friday, which the row keeps as set, and of the 207 Fridays from December 7, 2026 through 2030 that aren't a holiday or posted closure, the Thursday before the last day is one for 11 under the 7-day count and 13 under the 14-day count (for example a Friday, December 3, 2027 eviction return: Wednesday, November 24, 2027, past Thanksgiving Day; a Friday, January 8, 2027 eviction return: Wednesday, December 30, 2026, past the December 31 noon closing). `
   - **Checked:** the old text occurs once in the field. The two new examples match my model: December 3, 2027, 7 days back, gives November 24, 2027, and January 8, 2027, 7 days back, gives December 30, 2026.

## The other points checked

- **Quotes** (`qcheck.py`, `python3 -I`, paths as arguments):
  - **How it reads:** its own HTML stripping, `pdftotext` (layout and raw) of all 11 saved PDFs, `jackson/txt/`, `rules/lexis/`, C.R.S. titles 13, 18, 24, 30 and 38, `eagle/txt/e-filing-non-attorneys.txt` and `US/uscode-36-119/`. It folds NFKC, quotes, dashes and whitespace, and tries line-break hyphens joined and kept.
  - **`quote` fields:** 183 of 183 pieces found.
  - **Single-quoted passages:** 86 of 89 in `rule` fields are found. The other 3 are possessive apostrophes my pattern mis-split ("rule's Columbus Day", "(1)'s mileage", "(a.5)'s $35"); I read them by eye and the quoted words ("other writ of process" and the rest) are in the text. In the contacts, 20 of 20 are found.
- **Planted near misses** (`neg.py`): 35 planted, 35 caught; 5 true controls found. The near misses:
  - **Hours:** Friday hours; a 5:00 p.m. Tuesday; a noon Monday.
  - **Address and numbers:** PO Box 380; phone and fax transposed; pay-by-phone 970-494-3503; Madden at 970-494-3510.
  - **Payments:** an 11-12 lunch; card payments by phone accepted; "Clerk of Court" for "Clerk of Courts".
  - **Returns and the judge:** 9:00 civil and 11:00 traffic returns; "Tuesdays in 2027"; Thursday mornings; a 0.50 FTE judge; meeting code 2597 292 7659; Lammons in Jackson's room.
  - **Limits and closures:** $15,000 small claims; a 3 p.m. or all-day 8th JD closure.
  - **Orders and rules:** Routt in 2019-12 and 2022-7; same-day rescheduling in 2016-7; "half business day" in 24-11-110; "open" in Rule 306(a)(2); five days in 13-40-111; ten days in Rule 504; fourteen days in Rule 511; 35 days in Rule 312.
  - **Sheriff and writ:** $45 in 30-1-104(1)(a.5); $300 in (gg); 42 days in 13-40-115(3); seven days in 13-40-122.
  - **2027 list:** Columbus Day on it; Thanksgiving on November 18, 2027; Juneteenth observed on June 19, 2027.
- **SHA-256:** all 28 files in `jackson/SOURCES.txt` match.
- **Dates:** every "weekday, month day[, year]" in the 9 rows and 6 contacts (148) falls on the weekday stated. The 4 my script flagged were its own year guesses (January 14, June 17 and October 7, 2027 are Thursdays) and the phrase "Monday to Thursday, December 7, 2026".
- **My calendar model** (`cal.py`):
  - **Legal holidays:** 24-11-101(1) with (2)'s Sunday rule (Cabrini day included; July 5, 2027 observed).
  - **Days that don't count when counting back:** Rule 306(a)(2)'s Columbus Day, the first Thursday in May, every Friday, the posted closures, the 2026 noon closings, and the assumed Monday-to-Thursday December 24 and 31 in 2029 and 2030.
  - **Count-backs that match the rows:**
    - eviction returns: January 25, 2027 → January 14; October 18, 2027 → October 7; December 31, 2026 → December 23; January 7, 2027 → December 30, 2026; July 11, 2028 → July 3; December 31, 2029 → December 20; January 8, 2030 → December 27, 2029; December 31, 2030 → December 23;
    - money appearances: July 18, 2028 → July 3; January 15, 2030 → December 27, 2029;
    - small claims: January 11, 2027 → December 23, 2026; October 26, 2027 → October 7; January 8, 2030 → December 20, 2029; January 15, 2030 → December 27, 2029; January 9, 2030 → December 20, 2029.
  - **Forward and mailing dates:** all match.
- **Tallies** (`tally.py`), all matching the notes:
  - **Filing days:** 809 (811 with the two 2026 noon Thursdays).
  - **Latest return Tuesday:** Tuesday 7 (200), 6 (3), 0 (4); Wednesday 6 (200), 5 (2), 1 (1); Thursday 5 (194), 4 (3), 0 (1); Monday 1 (177), 0 (3), none (1).
  - **Earliest return Tuesday:** a Tuesday filing gives 0 on 203.
  - **No return Tuesday in the window:** 20 days (the dates round 1 lists).
  - **Any open day as the return:** 3 to 5 open days in every window; the earliest leaves only the issue day on 760.
  - **Money appearances:** 14 days (203), 15 (2: July 18, 2028; July 3, 2029), 19 (2: January 8 and 15, 2030).
  - **Small claims:** Monday 18 (175) or 19 (12); Tuesday 15 (178) or 19 (31); Wednesday 15 (206), 16 (1) or 20 (2); Thursday 15 (203) or 16 (1). These figures are reproduced only with the 2026 noon Thursdays left out as trial days (round 1's lead).
- **Exceptions kept:**
  - 13-40-112(1)'s victim-survivor personal-service rule;
  - 13-40-122(1)(a.5) and the 30-day exceptions attached to the SSI wait only;
  - 13-6-411.5(2)'s property-county venue, stated as for the courts;
  - Rule 312's "except as otherwise provided";
  - 13-40-110(1)(a), (d)'s no-mediation grounds;
  - 13-40-113.5's 48-hour discretion.
- **Plain language:** the `rule` fields carry no research notes; file and tool names are only in `notes`. Every pointer resolves (guard below).

## Guards

I ran both in a scratch copy of the tree (`scripts/`, `lease-clause-library/`, `legal-tracker/research/`), with `out/fixed.csv` as the staging file and the contacts appended to `court-contacts-CO.csv`:
- `check-court-research.py CO`: OK (151 courts, 967 rule rows; another unit's staging file is present).
- `check-court-contacts.py CO`: OK.

The staging file round-trips byte for byte through the csv module (LF). A field-by-field diff of `fixed.csv` against the staging file shows only `crt-co-jackson-closures` `rule` and `notes`.

## Passages edited (for Claude Code's rule 80 read)

- **`crt-co-jackson-closures` `rule`:** the count-back step's Friday clause and its two examples. Read them against C.R.C.P. 306(a)(1)-(2), C.R.S. 24-11-101(1), the 2027 holiday list and the December 2026 announcement's 8th JD line.
- **`crt-co-jackson-closures` `notes`:** the new line.

## Leads (not findings)

- **Round 1's leads stand:**
  - the notes' tally wording ("15 on 2, 19 on 2" names one date of each pair; the Tuesday "earliest" figure leaves out 3 + 1);
  - the 2026 noon Thursdays left out of the filing-day and small claims trial tallies;
  - the contacts' `closures-christmas-new-year.html` gap on the courthouse, small claims and district contacts, and the self_help contact's "Suite 100";
  - 2019-2's blank date line;
  - Rengel and Ryan.
- **C.R.C.P. 377** ("deemed always open"; clerk's office hours "as may be provided by law, and by local rule"), quoted in the VERIFIED Hinsdale closures row beside its two readings. Jackson, like the VERIFIED Ouray row, treats every Friday as closed only as the cautious course and never relies on it, so nothing changes. A statewide pass could add 377 to the Friday-closed units' "for the courts" sentence.
- **Statewide:**
  - mailing after a Wednesday filing before the first Thursday in May;
  - the Jackson County Sheriff (Chrome);
  - 2027 County Court dates and any change to the hours (recheck).

## Fixed copy

- `/tmp/claude-1000/s/073765674145/scratchpad/jk2/out/fixed.csv` (LF, SHA-256 5b2892424cbbf8a11e627e9bef584885c40ca0367878adf74612cb65f65fd9e8).
- `/tmp/claude-1000/s/073765674145/scratchpad/jk2/out/fixed-contacts.csv` (unchanged; SHA-256 45543c376436446b3ffd57f97a0c18af82af64c9fbdf66bb11f43f605026050c).
- Both are written by `/tmp/claude-1000/s/073765674145/scratchpad/jk2/tools/apply.py` (`python3 -I apply.py STAGING CONTACTS OUT_DIR`). It holds both edits' exact old and new text and refuses unless each old text occurs exactly once in its field.
- `last_checked` and `verification_status` are left for Claude Code.
