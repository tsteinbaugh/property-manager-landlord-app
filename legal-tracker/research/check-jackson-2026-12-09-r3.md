# Independent check, round 3 (last, SOP rule 80): Jackson County Court and its Small Claims Division (2026-12-09)

Checked: `legal-tracker/research/staging/court-jackson.csv` (9 rows, NEEDS_REVIEW; LF; SHA-256 5b2892424cbbf8a11e627e9bef584885c40ca0367878adf74612cb65f65fd9e8, the same bytes as round 2's fixed copy) and `~/court-corpus-build/CO/courts/jackson/CONTACTS-PROPOSED.csv` (6 contacts; LF; SHA-256 45543c376436446b3ffd57f97a0c18af82af64c9fbdf66bb11f43f605026050c, unchanged since round 1). I didn't draft these rows or run rounds 1 or 2. I used no Chrome and fetched nothing. I built my own calendar model (`/tmp/claude-1000/s/073765674145/scratchpad/jk3/tools/cal.py`) and checked every example against it before reading the earlier rounds' reports, their tools or the drafter's `calc/` output. My quote checker, near-miss list, tally and weekday scripts are my own (same folder).

**Counts:** 9 rows checked: 9 OK, 0 MINOR, 0 SERIOUS. 6 contacts checked: 6 OK. **0 findings. This round is clean.** No fixed copy or apply script, since nothing changes.

| Row | Result |
|---|---|
| crt-co-jackson-clerk-filing | OK |
| crt-co-jackson-closures | OK |
| crt-co-jackson-civil-returns | OK |
| crt-co-jackson-remote | OK |
| crt-co-jackson-self-help | OK |
| crt-co-jackson-mediation | OK |
| crt-co-jackson-sheriff-service-not-published | OK |
| crt-co-jackson-sheriff-writ-not-published | OK |
| crt-co-jackson-sc-not-published | OK |
| Contacts (all 6) | OK |

## Round 2's edit: in place word for word, and right

- **Field-by-field diff** of the staging file against commit 0e05a4e (round 1 applied) (`fdiff.py`): only `crt-co-jackson-closures` `rule` and `notes` changed. Each is one insertion, and each matches round 2's new text exactly:
  - `rule`: after "finish by the Thursday before", the inserted ", or, when that Thursday is itself a legal holiday (the first Thursday in May included, as below), a closure or a noon closing, by the last earlier day that isn't one (a 7- or 14-day count ends on a Friday only when the court sets the event on a Friday: for a Friday, December 3, 2027 eviction return, whose seventh day before is Friday, November 26, serve by Wednesday, November 24, 2027, since Thursday, November 25 is Thanksgiving Day; for a Friday, January 8, 2027 eviction return, by Wednesday, December 30, 2026, past the December 31 noon closing)".
  - `notes`: the round 2 line, placed before "Drafted 2026-12-09; no independent check yet."
- **The examples, on my model:**
  - Friday, December 3, 2027, counted 7 days back, gives Friday, November 26 (a Friday). Thursday, November 25 is Thanksgiving, so the answer is **Wednesday, November 24, 2027**.
  - Friday, January 8, 2027, counted 7 days back, gives Friday, January 1 (New Year's Day). Thursday, December 31, 2026 is a noon closing, counted as closed, so the answer is **Wednesday, December 30, 2026**.
- **The tally in the notes:** my count gives 207 Fridays (December 7, 2026 through 2030) that aren't a legal holiday or posted closure. The Thursday before the Friday last day is a closed day for 11 of them under the 7-day count and 13 under the 14-day count. These match the notes. All the Thursdays are Thanksgiving Day, Veterans Day 2027, July 4, 2030, the 2026 noon closings or a first Thursday in May.
- **Consistency:** the wording is San Miguel round 3's merged wording, with "or a noon closing" added for the 8th JD's 2026 noon closings. That is right here, because Jackson's row already counts those closings as closed when counting back.

## The other points checked

- **SHA-256:** all 28 files in `jackson/SOURCES.txt` match (`sha256sum -c`).
- **Quotes** (`q3.py`, `python3 -I`):
  - **Sources searched:** my own HTML stripping of the saved pages, `pdftotext` (layout and raw) of all 11 saved PDFs, `jackson/txt/`, `rules/lexis/`, C.R.S. titles 0-43 (`local-corpus-build/CO/_state/statutes/`), the Eagle unit's e-filing text and `US/uscode-36-119/`. Text is NFKC-folded, with quotes, dashes and whitespace folded too.
  - **`quote` fields:** 183 pieces. 180 were found as they stand. The other 3 break across a line at a real hyphen, and I read each by eye:
    - the overview's "(970) 723-/4363";
    - 13-40-110(3.5)'s "victim-/survivor";
    - 13-40-122(1)(a.5)'s "victim-/survivor".
    
    So all 183 are present.
  - **Single-quoted passages:** 101 in the `rule` fields and contacts, all found.
- **Planted near misses** (`neg3.py`): I planted 45, and all 45 were caught. I also ran 7 true controls, and all were found. The near misses:
  - **Hours:** Thursday to 4:00 p.m.; Friday open.
  - **Address and numbers:** PO Box 380; phone and fax swapped; pay-by-phone 970-494-3503; Madden at 970-494-3510.
  - **Payments:** an 11-12 lunch; card payments by phone accepted; "Clerk of Court" for "Clerk of Courts".
  - **Returns and the judge:** 9:00 civil returns; "Tuesdays in 2027"; a 0.50 FTE judge; meeting code 2597 292 7659; Lammons in Jackson's room; Thursday court mornings; District Court two Tuesdays a month.
  - **Limits and closures:** $15,000 small claims; a 3 p.m. 8th JD closing.
  - **Orders:** Routt in 2019-12; "same business day" in 2016-7; 2019-16 making pro se parties e-file.
  - **E-filing page:** e-filing in all civil cases; an eviction started in CCE.
  - **Statutes and rules:** "half business day" in 24-11-110; "open" in Rule 306(a)(2); five days in 13-40-111; ten days in Rule 504; fourteen days in Rule 511; 35 days in Rule 312; "deny" in 13-40-113.5's 48-hour clause; two weeks in 113.5(2); "summons" in 13-40-110(3.5); ten units in the mediation exception; the sheriff instead of animal control in 122(2.5); first-class mail in 38-20-116; December 24 in 24-11-101.
  - **Sheriff and writ:** $45 in (a.5); $300 in (gg); 42 days in 115(3); seven days in 122(1)(b).
  - **2027 list:** Columbus Day on it; Thanksgiving on November 18; Juneteenth observed on Saturday, June 19.
  - **Other:** a wrong-weekday date (Wednesday, December 31, 2026).
- **Weekdays** (`wd3.py`): I checked 145 weekday-and-date pairs in the rows and contacts. Every one is the weekday stated. The only flag is the notes' range "Monday to Thursday, December 7, 2026", which is a range, not a date.
- **My calendar model** (`cal.py`):
  - **Legal holidays:** those in 24-11-101(1), with (2)'s Sunday-to-Monday rule (Cabrini Day; July 5, 2027 observed).
  - **Days that don't count when counting back:** Rule 306(a)(2)'s Columbus Day, the first Thursday in May, every Friday, the 2027 Friday closures, the 2026 noon closings, and an assumed closing on December 24 and 31 when either falls Monday to Thursday in 2029-2030.
  - **The saved pages agree:** the 2027 holiday list doesn't have Columbus Day, has Cabrini Day, Monday, July 5, Thursday, November 11 and 25, and Friday, June 18, December 24 and 31. The announcement's 8th JD line says "will close at noon" on both Thursdays.
  - **Count-backs:** every one in the rows matches.
    - Eviction returns: December 3, 2027 → November 24; January 8, 2027 → December 30, 2026; January 25, 2027 → January 14; October 18, 2027 → October 7; December 31, 2026 → December 23; January 7, 2027 → December 30, 2026; July 11, 2028 → July 3; December 31, 2029 → December 20; January 8, 2030 → December 27, 2029; December 31, 2030 → December 23.
    - Money appearances: July 18, 2028 → July 3; January 15, 2030 → December 27, 2029.
    - Small claims trials: January 11, 2027 → December 23, 2026; January 8, 2030 → December 20, 2029; January 15, 2030 → December 27, 2029; October 26, 2027 → October 7; January 9, 2030 → December 20, 2029.
  - **Forward, mailing and continuance dates:** all match, including the five continuance examples (January 18, 2027; November 25, 2027; July 4, 2028; December 23, 2026; December 20, 2029). So do the 2028 no-Tuesday window (Wednesday, June 21 to Monday, June 26) and June 28, 2028 → July 3.
  - **The 2026 County Court dates:** all 24 are Tuesdays. The last, December 15, is 7 days after December 8, so nothing posted is in the window from December 9.
- **Tallies** (`tally3.py`): all match the notes.
  - **Filing days:** 809.
  - **Latest return Tuesday:** a Tuesday filing leaves 7 days (200), 6 (3) or 0 (4). A Wednesday leaves 6 (200), 5 (2) or 1 (1). A Thursday leaves 5 (194), 4 (3) or 0 (1). A Monday leaves 1 (177) or 0 (3), and on Monday, December 31, 2029 none.
  - **Earliest return Tuesday:** a Tuesday filing leaves 0 on 203 days.
  - **No return Tuesday in the window:** 20 filing days.
  - **Money appearances:** service is due 14 days before on 203 days, 15 on 2 and 19 on 2.
  - **Fridays:** 207, of which 11 (7-day count) and 13 (14-day count) need the new clause.
  - **Small claims:** Monday 18 (175) or 19 (12); Tuesday 15 (178) or 19 (31); Wednesday 15 (206), 16 (1) or 20 (2); Thursday 15 (203) or 16 (1). This holds with Columbus Day, the first Thursday in May and the assumed December 24 and 31 closings counted as trial days, as the notes say.
- **Exceptions kept** (each read against the statute):
  - 13-40-112(1): the victim-survivor tenant is served personally only.
  - 13-40-112(2): posting only after diligent effort.
  - 13-40-122(1)(a): its "Except as provided in (1)(a.5)". The (a.5) statement in the filing. The two 30-day exceptions, attached to the SSI wait only.
  - 13-40-110(1)(a)(I)-(III), (d): the affidavit's grounds and the dismissal without prejudice.
  - 13-6-411.5(2): stated as for the courts.
  - Rule 312(a): "Except as otherwise provided".
  - 13-40-113.5(1)(a): the 48-hour discretion. (2): the in-person reset within a week "to the extent practicable".
  - 24-11-101(2): "Nothing in this section shall ... prevent the issuing or serving of process".
  - 2019-16: "except as otherwise authorized".
  - 2016-7: its two rescheduling routes.
  - 2019-12: its stated reason (a .2 FTE judge "often not on duty").
  - 2022-07: limited to "Larimer and Jackson Counties".
- **Nothing beyond the sources:**
  - **Order dates:** 2019-12 is dated June 10, 2019 and 2022-07 October 4, 2022. 2025-02 is June 30, 2025, 2025-06 is December 13, 2025, and 2023-1 (amended) is May 26, 2026. 2019-2's date line is blank, and the rows give it no date.
  - **Judges and staff:** Lammons (5B), Findley (3A), Ryan (Division 1, "County Court Judge, Magistrate"), Hong and Utley match the Judges and Staff page.
  - **Self-help:** the Resource Center's description matches the overview.
  - **Order titles:** none of the 79 listing titles concerns civil service of process.
- **Plain language:** the `rule` fields carry no research notes. Tool, file and round names are only in `notes`. The pointers resolve (guard below).
- **Contacts:** I checked each address, PO box, phone, fax, email, hours line, quoted phrase and source file against the saved pages. All 6 are right.

## Guards

I ran both in a scratch copy of the tree (`scripts/`, `lease-clause-library/`, `legal-tracker/research/`) at `/tmp/claude-1000/s/073765674145/scratchpad/jk3/tree/`. The staging file was unchanged (there are no fixes). The 6 proposed contacts were appended to `court-contacts-CO.csv`. I took the other unit's staging file (Mineral) out of the scratch copy only, so this unit is checked alone.
- `check-court-research.py CO`: OK (151 courts, 958 rule rows).
- `check-court-contacts.py CO`: OK (399 rows).
- The staging file round-trips byte for byte through the csv module (LF, 9 rows).

## Passages edited (for Claude Code's rule 80 read)

There are none in this round. Round 2's edit (`crt-co-jackson-closures` `rule`, the Friday clause and its two examples, and its `notes` line) is the last edited passage. It still needs Claude Code's read against C.R.C.P. 306(a)(1)-(2), C.R.S. 24-11-101(1), the 2027 holiday list and the announcement's 8th JD line. I read it against all four and found it right.

## Leads (not findings)

- **Earlier rounds' leads stand:**
  - The tally wording in the civil-returns notes ("15 on 2, 19 on 2"; the "earliest" figure leaves out 3 + 1).
  - The 2026 noon Thursdays are left out of the filing-day and trial tallies.
  - The courthouse, small claims and district contacts state the 2026 noon closings, but `closures-christmas-new-year.html` isn't in their `source_file`. Merged units (Ouray, San Miguel) do the same.
  - The self_help contact's "Suite 100" and ZIP come from the collections page's Justice Center entry, not its listed sources. This matches the merged Larimer contacts.
  - 2019-2's blank date line.
  - Rengel and Ryan.
  - C.R.C.P. 377 for the Friday-closed units.
  - The Jackson County Sheriff (Chrome).
  - 2027 County Court dates and any change to the hours (recheck).
- **Mediation (statewide, not Jackson-specific):** 13-40-110(1)(b) lets a tenant waive mandatory mediation voluntarily (never in the lease), but none of (1)(a)'s affidavit grounds names a waiver. The row's course ("unless the affidavit can truthfully state one of the no-mediation grounds above, request mediation") is still safe. A statewide look could say how a waiver fits the affidavit.
- **2016-7's scope:** the preamble frames the order around unforeseen closures (weather, utilities). Its part II rescheduling applies "in the event of a courthouse closure" without limit, so the row's use of it for any closure holds.
- **Mailing before the first Thursday in May** (statewide, round 2's lead): the closures row's "the next weekday that isn't a legal holiday" leaves open whether a Wednesday filing is mailed by that Thursday. Mailing on the Thursday is safe under either reading.

## Files

- Report: `legal-tracker/research/check-jackson-2026-12-09-r3.md` (this file).
- My tools: `/tmp/claude-1000/s/073765674145/scratchpad/jk3/tools/`:
  - `cal.py`: the calendar model;
  - `q3.py`: quotes;
  - `neg3.py`: the near misses;
  - `tally3.py`: the tallies;
  - `wd3.py`: the weekdays;
  - `fdiff.py`: the field diff.
- PDF text for the quote checks: `/tmp/claude-1000/s/073765674145/scratchpad/jk3/corp/`.
- No `out/fixed.csv`, `out/fixed-contacts.csv` or apply script: there is nothing to apply.
- `last_checked` and `verification_status` are left for Claude Code.
