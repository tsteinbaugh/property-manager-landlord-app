# Independent check, round 3: San Miguel County Court and its Small Claims Division (2026-12-09)

Checked: `legal-tracker/research/staging/court-san-miguel.csv` (9 rows, rounds 1 and 2 applied; LF; SHA-256 082f7924fb4c20f1e2e9e165dcac9c617eea920d37123d5cf922b32c76c91cf1, the same bytes as round 2's fixed copy) and `~/court-corpus-build/CO/courts/san-miguel/CONTACTS-PROPOSED.csv` (6 contacts; SHA-256 c2ab8464e93aa08059e47f93a7d9ccbbab3a67446c227fbcb3282a6a7fff2b69, the same bytes as round 2's fixed contacts). I didn't draft these rows or check them before. I used no Chrome and fetched nothing. I built my own quote checker and calendar model in `/tmp/claude-1000/s/073765674145/scratchpad/r3/tools/` before opening `san-miguel/calc/`; I never opened round 1's or round 2's scratch tools or the drafter's tools.

**Counts:** 9 rows checked: 8 OK, 1 MINOR, 0 SERIOUS. 6 contacts checked: 6 OK. 1 finding, minor. **This round isn't clean.** Every edit from rounds 1 and 2 is in place and right. Every stated date, count and tally matches my model, and no stated date changes.

| Row | Result |
|---|---|
| crt-co-san-miguel-clerk-filing | OK |
| crt-co-san-miguel-closures | MINOR (finding 1) |
| crt-co-san-miguel-returns-not-published | OK |
| crt-co-san-miguel-remote | OK |
| crt-co-san-miguel-self-help | OK |
| crt-co-san-miguel-mediation-not-published | OK |
| crt-co-san-miguel-sheriff-service-not-published | OK |
| crt-co-san-miguel-sheriff-writ-not-published | OK |
| crt-co-san-miguel-sc-not-published | OK |
| Contacts: county court clerk, self_help, courthouse, Small Claims Division clerk, district clerk, district courthouse | OK |

## Findings

1. **MINOR, closures (`rule`, `notes`): the count-back step's Friday shorthand, "if its last day falls on a Friday, finish by the Thursday before", stops at that Thursday even when the Thursday is itself a holiday or closure.**
   - **When it matters:** a 7-day eviction count or a 14-day money count ends on a Friday only when the event itself is on a Friday. In Ouray, where the sentence comes from, nothing is set on a Friday, so the shorthand was never reached. In San Miguel the court may set "a scheduled court appearance on a Friday", and the closures row keeps such a return, hearing or trial as set. The 15-day small claims count from a Friday ends on a Thursday, which the step's next clause already handles.
   - **Problem:** read literally, the shorthand puts the service deadline on a legal holiday, a closure or the first Thursday in May. Rule 306(a)(1)-(2) keeps counting back to the last earlier day that isn't one. A landlord who serves on that Thursday has served a day late by the rule's count. The returns row's general sentence ("the deadline moves back to the last earlier day that isn't one") and the small claims row are right. Only the closures row's shorthand falls short.
   - **How often (my model):** I took the 207 Fridays from December 7, 2026 through 2030 that aren't a legal holiday or posted closure. The shorthand gives the wrong day for 10 of them under the 7-day count and 12 under the 14-day count. In every case the Thursday is Thanksgiving Day, Veterans Day, July 4, 2030, the December 24, 2026 closure or a first Thursday in May, and the right day is the Wednesday before. Examples:
     - a Friday, December 3, 2027 return: Wednesday, November 24, 2027, not Thanksgiving;
     - a Friday, November 19, 2027 return: Wednesday, November 10, 2027;
     - a Friday, May 14, 2027 return: Wednesday, May 5, 2027;
     - a Friday, January 8, 2027 money appearance: Wednesday, December 23, 2026.
   - **Rating:** it's rare. The court has to set the event on a Friday, and the Thursday 7 or 14 days before has to be one of those days. It is the same kind of gap as round 2's finding 3 (the Monday-trial contact line), so I rate it minor.
   - Old (closures `rule`): `if its last day falls on a Friday, finish by the Thursday before, and if it falls on a legal holiday`
   - New: `if its last day falls on a Friday, finish by the Thursday before, or, when that Thursday is itself a legal holiday (the first Thursday in May included, as below) or a closure, by the last earlier day that isn't one (a 7- or 14-day count ends on a Friday only when the court sets the event on a Friday: for a Friday, December 3, 2027 eviction return, whose seventh day before is Friday, November 26, serve by Wednesday, November 24, 2027, since Thursday, November 25 is Thanksgiving Day), and if it falls on a legal holiday`
   - **Notes line** (insert before `Drafted 2026-12-09; no independent check yet.`): `Round 3 check (check-san-miguel-2026-12-09-r3.md): the count-back step's 'finish by the Thursday before' for a last day on a Friday now goes on back when that Thursday is itself a holiday, closure or first Thursday in May, as Rule 306(a) does; a 7- or 14-day count ends on a Friday only for a return, appearance or trial the court sets on a Friday, and of the Fridays from December 7, 2026 through 2030 that aren't a holiday or posted closure, the Thursday before the last day is one for 10 under the 7-day count and 12 under the 14-day count (for example a Friday, December 3, 2027 eviction return: Wednesday, November 24, 2027, past Thanksgiving Day; a Friday, January 8, 2027 money appearance: Wednesday, December 23, 2026, past the December 24 closure). `
   - **Not in the VERIFIED Ouray row:** `crt-co-ouray-closures` has the same sentence, but Ouray's building is closed on Fridays and no event is set then, so it has no effect there.

## Rounds 1 and 2's edits (each in place and right)

I diffed the staging file against round 1's applied copy (`git show e875086:`). The only changes are round 2's three edits, word for word as its report gives them. Every round 1 text is present once.

- **Round 2, finding 1 (returns and small claims rows):** a return, hearing or trial set on the first Thursday in May and not heard is attended on the Friday and then the Monday.
  - I tested it against the statute: on the reading that the day is a legal holiday, 24-11-101(2) continues the matter to the Friday "at the same time and place". If a Friday is a closed office, 24-11-110 carries it on to the Monday. On the other reading, it is heard that Thursday. All three days are on the course.
  - The Monday after a first Thursday in May is never a legal holiday or posted closure, 2027-2030.
  - "as the location page asks for a Friday appearance" is the closures row's own wording (its Thanksgiving example uses it). The pointer to the closures row carries the contact step and "unless the court tells you otherwise".
- **Round 2, finding 2 (returns filing step):** it now names a December 24 in a year whose closures aren't posted.
  - My model: a 7-day return from Monday, December 24, 2029 counts back to Thursday, December 20, 2029; one from Tuesday, December 24, 2030 counts back to Monday, December 23, 2030. Both fall before the filing.
  - The list is now complete. The only Monday-to-Thursday days that are open but counted as closed when counting back are Columbus Day, the first Thursday in May and the assumed December 24, 2029 and 2030.
- **Round 2, finding 3 (Small Claims Division clerk contact):** now gives the Monday, January 11, 2027 exception (Wednesday, December 23, 2026), matching my model's 12 Monday trials at 19 days.
- **Round 1's seven edits** are each present once and right:
  - the closures row's two Friday appearance steps;
  - the December 24 clause reaching any day the continuance step gives;
  - the returns filing step and its notes;
  - the clerk-filing sentence on which hours control;
  - the self-help forms, brochures and access steps;
  - the county clerk contact's e-filing source (`courts/douglas/e-filing-non-attorneys.html` contains "can't E-File if you have received a fee waiver");
  - the district clerk contact's "Montrose, Delta, Gunnison, Ouray and Hinsdale".
- **Notes lines:** round 2's lines are in the returns and small claims notes. The rows have no "Round 2 (... ) applied ... by Claude Code" tail and the decision log has no "San Miguel: round 2 applied" section; see the leads.

## The National Day of Prayer handling (decision log, 2026-12-08)

The rows follow the 2026-12-08 course in `co-rule-306-a-time-computation`:
- **Counted back as a legal holiday:**
  - the closures count-back clause (with finding 1, also when it is the Thursday before a Friday last day);
  - the returns legal-holiday list and filing step;
  - the small claims 15-day count;
  - the tallies.
- **Not chosen for a date the landlord fills in:** the returns row.
- **Never relied on going forward:** no forward step extends a deadline because of it.
- **Attended when something is set on it:**
  - the closures continuance step: the Thursday, then the Friday and the Monday;
  - the returns and small claims rows, for a matter set on it directly: the same three days.
- **36 U.S.C. 119:** cited in the returns row. "designating the first Thursday in May as a National Day of Prayer" is in `US/uscode-36-119/govinfo-sec119.htm`.

## Dates, counts and tallies (my model; every one matches the rows and notes)

- **My model** (`cal.py`):
  - **Legal holidays:** C.R.S. 24-11-101(1) as read in `crs2026-title-24.txt` (Cabrini Day the first Monday in October), with (2)'s Sunday-to-Monday rule.
  - **Posted closures:** December 24 and 25, 2026; January 1, 2027; the 2027 list in `san-miguel/txt/holidays.txt`.
  - **For counting back:** every Friday, Rule 306(a)(2)'s Columbus Day (read in `rules/lexis/crcp-306.txt`), the first Thursday in May and the assumed December 24, 2029 and 2030 are also treated as closed.
- **Count-backs:**
  - Eviction returns:
    - January 25, 2027 → January 14;
    - October 18, 2027 → October 7;
    - December 31, 2026 → December 23, 2026;
    - December 31, 2029 → December 20, 2029;
    - December 31, 2030 → December 23, 2030.
  - Money appearance: January 7, 2027 → December 23, 2026.
  - Small claims:
    - January 11, 2027 → December 23, 2026 (19 days);
    - January 8, 2030 → December 20, 2029 (19);
    - October 26, 2027 → October 7, 2027 (19);
    - January 9, 2030 → December 20, 2029 (20).
- **Window tallies** (filing days Monday to Thursday, December 7, 2026 through December 31, 2030, open, assumed closures out):
  - 808 filing days; 4 Columbus Days and 4 first Thursdays in May among them.
  - Open days in the 7-to-14-day window: 3 on 11, 4 on 185, 5 on 612. No open Tuesday on 15.
  - Latest open day: 7 days on 726, 6 on 27, 5 on 2 (Wednesday, December 11 and 18, 2030), 3 on 51 (all Mondays), 2 on 2 (Tuesday, December 11 and 18, 2029). With the first Thursday in May left out as a choice: 722 and 31.
  - Earliest open day: 0 on 760; -4 on the 4 Columbus Days; -1 on the 4 first Thursdays in May.
- **Small claims, 15 days counted back:**
  - Monday trials: 18 (174) or 19 (12).
  - Tuesday trials: 15 (178) or 19 (30).
  - Wednesday trials: 15 (206), 16 (2: July 19, 2028; January 16, 2030) or 20 (1: January 9, 2030).
  - Thursday trials: 15 (204) or 16 (1: July 19, 2029).
- **Continuance step** (`cont.py`):
  - **The test:** every weekday from December 7, 2026 through 2030 (1,062) taken as the closed day. Each ran with a Friday read as a closed office or ordinary, the first Thursday in May as a legal holiday or not (and if one, as a closed office or not), and the assumed December 24 closures happening or not: 12,744 cases.
  - **Result:** 0 misses. The course's first day is never later than the statute's day, and the statute's day is always among the days the course attends.
  - **Days attended:** 1 day after 843 closed weekdays, 2 after 214, 3 after 5 (the four Wednesdays before a first Thursday in May, and Thursday, December 20, 2029).
  - **Examples:**
    - December 24, 2026 → December 28;
    - Thanksgiving 2027 → November 26, then November 29;
    - January 18, 2027 → January 19;
    - May 5, 2027 → May 6, 7, 10;
    - December 23, 2030 → December 24, then December 26;
    - January 14, 2027 → January 15, then January 19;
    - December 30, 2027 → January 3, 2028.
- **Court-set Friday step** (`fri.py`):
  - **The test:** every Friday from December 2026 through 2030 that isn't a holiday or posted closure (207), each with a Friday read as closed or not and the assumed December 24 closures happening or not (828 cases).
  - **Result:** 0 misses. The course is the Friday, then the Monday (the Tuesday after a Monday holiday).
  - **The one case past the Monday:** Friday, December 21, 2029, with the court closed Monday, December 24, 2029. The statute's day is Wednesday, December 26. The landlord reaches it through the row's general step for "a day the court turns out to be closed", which sends them to the next weekday that isn't a legal holiday or posted closure. No text change is needed.
- **Forward and mailing:**
  - Papers due December 24 or 25, 2026 → December 23. Thanksgiving or Friday, November 26, 2027 → November 24. Friday, June 18, 2027 → June 17.
  - A filing on December 23, 2026 is mailed by December 24; one on December 31, 2026 by January 4, 2027.
- **The drafter's output:** after my model was built I opened `san-miguel/calc/san-miguel-calendar.out`. It agrees with every figure above. Its continuance count is 16,992 because it splits by time of day.

## The other points checked

- **Hours and the Friday arrangement:**
  - The rows and contacts state the county page's Monday-to-Friday hours and "Operating as normal." beside the location page's dated Monday-to-Thursday public hours, without saying which controls.
  - The course files at the counter Monday to Thursday only.
  - The "please contact the San Miguel Combined Courts at 970.369.3310" line is passed on only for a scheduled Friday appearance. No row sends the landlord to ask the clerk anything else.
- **Facts against the saved pages** (grep and the quote checker):
  - **The clerk's office:**
    - **Address and contact:** 305 W. Colorado Ave., P.O. Box 919, Telluride 81435; 970-369-3310; fax 970-728-6216; SanMiguelClerk@.
    - **Staff:** Bryan Yug ("Clerk of Court, Probate Registrar"), Jury Commissioner Tiffany Hall, Court Executive Leslie German.
    - **Building:** the second floor, and the lift "at the rear door".
    - **County page:** the first-floor county offices (Clerk and Recorder, District Attorney, Treasurer; no sheriff); the part-time judge, Tuesday interpreter, forms and brochures sentences; the parking paragraph; online payments 5:00 a.m. to 2:00 a.m.
  - **Judges and staff:** Morgan, Division G, on the Judges and Staff page, the virtual page (Courtroom G, 2593 279 8685; phone 720-650-7664) and 2026-03. The Magistrate heading is empty. Courtrooms 3, 4 and 5 show no code. Gastineau (07SRLC@, 970-252-4312) serves the six counties. Silverberg is the Family Court Facilitator.
  - **Pro Bono sheet:** 970.385.7378 (Durango) and 970.249.7202.
  - **Collections page:** "305 West Colorado", Monday to Friday 8:30 to 5, "Pay-by Phone: 970-369-3000", the investigator at 970-252-4355 or 970-399-2022, the payment types, and "(Cash not accepted by mail.)".
  - **Sheriff:** no saved San Miguel page mentions the sheriff (I searched every `txt/` file).
- **Rows carried from Ouray:** a word diff of the remote, self-help, mediation and both sheriff rows (`rule`, `quote`, `citation`) against their VERIFIED Ouray parents shows only San Miguel's facts, the pointers, round 1's self-help edits and the dropped "located in or near the courthouse" sentence. No `crt-co-ouray-` pointer remains.
- **Contacts' source fields:** every fact in each contact is in a file its `source_file` lists, or in a file the row it points to cites.
  - The Small Claims Division clerk contact, like the courthouse and district contacts (round 2's lead) and the VERIFIED Ouray contacts, states the December 24, 2026 closure in `hours` without listing the announcement in `source_file` (lead).
  - The self_help contact lists `media-11998.pdf` in `source_file` but not its URL, as in Ouray.
- **One subject per row; no research notes in landlord-facing fields:** both hold.

## What I did

- **Read:**
  - `docs/court-research.md`;
  - rounds 1 and 2's reports;
  - the decision log's National Day of Prayer fix and San Miguel sections (drafting, round 1 applied);
  - all 9 rows and 6 contacts in full;
  - the merged Ouray and Hinsdale rows and contacts, for comparison.
- **Sources:**
  - All 32 SHA-256 values in `SOURCES.txt` match.
  - The 9 files said to be byte-identical to Ouray's copies are.
  - `txt/cjo-index.tsv` is byte-identical to Ouray's.
- **Quote checker** (`norm.py`, `qcheck.py`; `python3 -I`, paths as arguments):
  - **How it reads:** its own regex HTML stripping and `pdftotext -layout`. It folds NFKC, curly quotes, dashes and whitespace, and tries line-break hyphens joined and kept.
  - **What it searched** (198 files):
    - every San Miguel HTML, PDF and `txt/` file;
    - the statewide e-filing page (Eagle text and Douglas HTML);
    - every `rules/lexis/` file;
    - C.R.S. titles 13, 18, 24, 30 and 38 (2026);
    - 36 U.S.C. 119.
  - **Result:** 177/177 quote pieces found, in the staging file and in `fixed.csv` alike. The only single-quoted passages in `rule` or `notes` not found are:
    - the row's own wording ("No closure is posted for any later year", "the court is open");
    - other units' known quotes ("contact the Clerk of Court", Ouray's "located in or near the courthouse");
    - passages shortened with "..." and false matches on apostrophes.
  - **Contacts:** every quoted passage was found.
- **Planted near misses (`neg.py`):** 33, all caught. They include:
  - the clerk's office open Monday through Friday, a 2021 start, closed on Mondays;
  - a transposed 970.369.3301, Pay-by Phone 970-369-3310, P.O. Box 991, a transposed fax;
  - a full-time judge, Thursday court days, an elevator, a first-floor clerk;
  - a transposed Courtroom G code, a transposed coordinator phone, Ouray's investigator number;
  - "a different time" in 24-11-110, Indigenous Peoples Day in Rule 306(a)(2), five days in 13-40-111;
  - "twice per location" and "three hours" in (gg), ten days in Rule 504(a), no fee in 13-6-410, the plaintiff's property in 13-6-411.5(2);
  - a June date on 2026-03, 12:00 a.m. online payments, Monday-Thursday collections hours, e-filing with a fee waiver;
  - December 24 as Christmas, Juneteenth as Independence Day, a noon 7th JD closure;
  - a transposed legal aid phone, two district judges, Division F for Morgan;
  - the first Friday in May in 36 U.S.C. 119.
- **Calendar model:** `cal.py`, `check1.py`, `check2.py`, `cont.py`, `fri.py` and `frishort.py`, written before I opened `calc/`.
- **Guards:** run in a scratch copy of the tree (`scripts/legal-tracker`, `scripts/clause-library`, `legal-tracker/research`, `lease-clause-library/clauses`), with `fixed.csv` as the staging file and the 6 contacts appended to `court-contacts-CO.csv`:
  - `check-court-research.py CO`: OK (151 courts, 958 rule rows; the count includes another unit's staging file now in the folder);
  - `check-court-contacts.py CO`: OK (393 rows).
  - Both also pass with the staging file unchanged.
- **Round trip:** both files round-trip byte for byte through the csv module (LF). The fix's old text occurs once in its field, and the drafting tail occurs once in each row's notes (9 in all).

## Passages edited (for Claude Code's rule 80 reads)

- **`crt-co-san-miguel-closures` `rule`:** the count-back step's Friday clause (finding 1). Read it against C.R.C.P. 306(a)(1)-(2) and the location page's Additional Info. Plus `notes`.

## Leads (not findings)

- **Round 2's applied record:**
  - The staging notes have no "Round 2 (check-san-miguel-2026-12-09-r2.md: 0 serious, 3 minor) applied 2026-12-09 by Claude Code." tail. Hinsdale's merged rows carry one for each round.
  - The decision log has no "San Miguel: round 2 applied" section; the commit 3dc6649 records it.
  - For Claude Code at merge.
- **Unit number:** the brief called this Phase 4 unit 55; the decision log and `phase4-order-CO.csv` give rank and unit 53.
- **Small Claims Division clerk contact:** it gives the December 24, 2026 closure in `hours` without `closures-christmas-new-year.html` in `source_file`. This is the same as round 2's lead on the courthouse and district contacts, and as the VERIFIED Ouray contacts.
- **The returns notes' tally wording:** "3 on 51 (Mondays two weeks before a Monday holiday or Columbus Day, and the Monday before one)" includes Monday, December 10 and 17, 2029. There the Monday is the assumed December 24, 2029 closure, not a holiday. The figures are right; only the description is loose.
- **Earlier rounds' leads stand:**
  - the merged Ouray Small Claims Division contact's Monday-trial line (round 2);
  - mailing after a Wednesday filing before the first Thursday in May (statewide);
  - an unposted December 24 as a return date the landlord fills in;
  - 7th JD order 2020-05;
  - the San Miguel County Sheriff (Chrome);
  - recheck the location page's Friday arrangement and 970-369-3000.

## Fixed copy

- `/tmp/claude-1000/s/073765674145/scratchpad/r3/fixed.csv` (LF, SHA-256 c1d0cfda7af7d387af3b86d7d6ffbcd965c6c86b4d2f9f3cd525b33024f7b5fa).
  - It is written by `/tmp/claude-1000/s/073765674145/scratchpad/r3/tools/apply.py` (`python3 -I apply.py STAGING.csv OUT.csv`), which holds the edit's exact old and new text and asserts each occurs once.
  - Only the closures row's `rule` and `notes` change.
- The contacts need no change.
- `last_checked` and `verification_status` are left for Claude Code.
