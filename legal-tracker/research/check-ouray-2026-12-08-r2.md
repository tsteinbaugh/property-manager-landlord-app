# Independent check, round 2: Ouray County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-ouray.csv` (9 rows, all NEEDS_REVIEW): 8 rows for Ouray County Court (two of them statute-only sheriff rows) and 1 for its Small Claims Division. I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/ouray/CONTACTS-PROPOSED.csv`.

I checked on 2026-12-08 from disk only, after round 1's three staging edits and one contact edit were applied. I didn't draft the rows or do round 1. I fetched nothing, didn't use Chrome, ran no backend tests, didn't use git and edited nothing but this report (plus my scratch folder). I read:
- every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`) and every contact whole;
- `docs/court-research.md`;
- the decision log's "Ouray: drafting (2026-12-08)" and "Ouray: round 1 applied (2026-12-08)" sections, and the Gunnison, Dolores and Crowley sections;
- `check-ouray-2026-12-08-r1.md`, `check-dolores-2026-12-08-r2.md` and `check-washington-2026-12-08-r2.md`;
- the VERIFIED source rows in `court-rules-CO.csv` (`crt-co-gunnison-*`, `crt-co-dolores-closures`, `crt-co-dolores-returns-not-published`, `crt-co-7jd-efiling-paper-fax`), word-diffed against the Ouray rows.

I wrote my own quote checker and calendar model before opening `ouray/calc/`. I didn't open `ouray-calendar.py`, `build-ouray-staging.py`, `ouray-rows.py`, `ouray-qcheck.py`, the drafter's negatives or round 1's scripts.

**Counts: 9 checked. OK 7, MINOR 2, SERIOUS 0. Contacts: 6 checked, 6 OK. Not a clean round:** 3 edits in `crt-co-ouray-closures` (rule) and 1 in `crt-co-ouray-sc-not-published` (notes only). 0 contact edits. Every stated date, count and tally is right; my model matches all of them.

| Row | Result |
|---|---|
| crt-co-ouray-clerk-filing | OK (round 1's edit checked) |
| crt-co-ouray-closures | MINOR (findings 1 and 2); round 1's edit checked |
| crt-co-ouray-returns-not-published | OK |
| crt-co-ouray-remote | OK |
| crt-co-ouray-self-help | OK |
| crt-co-ouray-mediation-not-published | OK |
| crt-co-ouray-sheriff-service-not-published | OK |
| crt-co-ouray-sheriff-writ-not-published | OK |
| crt-co-ouray-sc-not-published | MINOR (finding 3, notes only); round 1's edit checked |

The findings, one line each:
1. **MINOR, closures (rule), round 1's parenthetical:** "Rule 306(a) then carries it to the Friday, or to the Monday only if a Friday counts as a day the court is closed" is wrong for the one Thursday closure the row names. For a paper due Thursday, December 24, 2026, the Friday is Christmas Day, a legal holiday, so Rule 306(a) carries it to Monday, December 28, 2026 on every reading. The course (file by Wednesday, December 23) is safe, only earlier than needed. The edit makes the parenthetical say so.
2. **MINOR, closures (rule), the assumed December 24 closure:** the clause "count December 24 as a day the court is closed in a later year whose closures aren't posted yet ... the cautious course" stands as its own step. It is cautious only when counting back. For a paper counted forward and due Monday, December 24, 2029 or Tuesday, December 24, 2030, treating the day as closed would carry the deadline to the Wednesday or Thursday after Christmas. If the court is in fact open that day, the paper is late. The edit limits the assumption to counting back and says to file a paper due on such a day by that day.
3. **MINOR, small claims (notes only):** the notes still describe the 30 Tuesday 19-day cases as "when the Monday fifteen days before is a holiday or Columbus Day". Round 1 added "or a closure" to the rule (December 24, 2029, for a Tuesday, January 8, 2030 trial, is one of the 30). The edit brings the notes into line.

**Did round 1 add an error?** Partly. Round 1's three rule edits and its contact edit are in place word for word, and each course is right. But finding 1 is in round 1's own new parenthetical.

## What I did

**Quotes.** I used my own script (`python3 -I`, paths as arguments): `/tmp/claude-1000/s/247620952700/scratchpad/ouray-r2/tools/qc.py`.
- **Normalization:**
  - NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs, no-break spaces and form feeds handled; whitespace collapsed; a space before closing punctuation dropped.
  - HTML stripped by my own regex (scripts, styles and comments first).
  - C.R.S. page headers (`-NNN-`, "Colorado Revised Statutes 2026", "Title NN - ...") cut, and each ANNOTATION block cut up to the next section, part or article heading. `rules/lexis/` files cut at their first Annotations line.
  - Each quote split on `[...]`. Each piece tried against three versions of each source: as is, with a line-break hyphen joined, and with the hyphen kept.
- **Sources:**
  - every `ouray/*.html`;
  - my own `pdftotext` (raw and `-layout`) of the six `ouray/media-*.pdf`;
  - `montrose/txt/media-13120.txt` and `.ocr.txt` (2007-02);
  - `eagle/txt/e-filing-non-attorneys.txt`;
  - every `rules/lexis/*.txt`;
  - C.R.S. 2026 titles 13, 18, 24, 30 and 38 from `~/local-corpus-build/CO/_state/statutes/`.
- **Results:**
  - 175/175 pieces found, 0 missing, none matched only without spaces.
  - Inside `rule`, 53 single-quoted passages (my regex skips the ones with an apostrophe inside). All are in their row's own quote.
- **Annotation cut:** title 24's "Public utilities commission is a 'public office'" (the 24-11-110 annotation) is in the raw file once. After the cut it isn't found, which shows the cut works.
- **Planted negatives: 50 near misses, all caught.** Each had its unaltered positive control found first. The list is my own, in `.../ouray-r2/tools/neg.tsv`:
  - **Hours and closures:** Monday-Friday hours; an 8:00 a.m. opening; "Fridays and Mondays" closed; "until further notice" added to the Friday closure; County Court "held daily" or "every Thursday".
  - **Addresses and phones:** P.O. Box 463; transposed fax and phone; "Pay-by-Phone" for "Phone-by-Phone"; "Cash accepted by mail"; a transposed collection investigator phone; "541 N. 4th Street".
  - **Judges, rooms and orders:**
    - Thomasson as Division G; Kail as "Jury Commissioner"; a transposed Courtroom F code and dial-in; virtual appearance "will be allowed" without approval;
    - 2007-02 reaching "attorneys and parties"; "can E-File" with a fee waiver; an eviction "can be started in CCE";
    - a paper-only answer in 2023-04; "District Judge" in 2008-06; a Division F-to-A reassignment in 2026-03.
  - **Help lines:** a transposed coordinator phone; transposed Colorado Legal Services and UVLA phones.
  - **The announcement and holiday list:**
    - the 7th JD "will close at noon" on December 24, 2026; Delta "closed all day";
    - Juneteenth observed June 19, 2027; the 2027 Christmas observed on Monday, December 27; a Friday after Thanksgiving 2027 added;
    - Columbus Day as the first Monday; "including Saturday or Sunday" in 306(a)(2); December 24 as "Christmas Eve" in 306(a)(2).
  - **Statutes:**
    - court closures added to 13-40-112(4)'s business days; "next succeeding business day" (no "full") in 24-11-110; "full business day" in 24-11-101(2);
    - five days in 13-40-111(1) and 112(3); ten homes in 13-40-110(1)(d); "a defense"; $45 service; $300 writ expenses; "twice per location"; 45 days for the writ;
    - the plaintiff's property in 13-6-411.5(2); ten days in Rule 504(a); a fee-free tape in 13-6-410; a "sheriff civil division" in the courthouse.
- **Fixed copy:** `/tmp/claude-1000/s/247620952700/scratchpad/ouray-r2/fixed.csv`, made by `tools/edits.py`.
  - An unedited round trip is byte-identical, and each old text occurs once in the file.
  - Only `crt-co-ouray-closures` `rule` and `crt-co-ouray-sc-not-published` `notes` differ from the staging file. The copy has 9 rows and LF endings.
  - After the edits, 175/175 pieces still pass and 50/50 negatives are still caught.
- `check-court-research.py CO` passes on the repo as it stands (151 courts, 922 rule rows). The edits add no ids or pointers.

**Calendar: my own model** (`.../ouray-r2/tools/cal.py`, `cont.py`, `fwd.py`), written before I opened `ouray/calc/`.
- **Holidays:** C.R.S. 24-11-101(1), with a Sunday holiday moved to Monday under (2). The court is closed on Cabrini Day and open on Columbus Day. Rule 306(a)(2)'s Columbus Day counts only when counting back.
- **Closures:**
  - every Friday;
  - posted: December 24, 2026, and the statewide 2027 Friday closures (June 18, December 24 and December 31);
  - assumed: December 24, 2029 (Monday) and 2030 (Tuesday). These count when counting back, and in the continuance test they may happen or not.
- **Range:** December 7, 2026 through December 31, 2030.
- **Dated results, all right:**
  - 7 days back from Monday, January 25, 2027: Thursday, January 14 (Friday, January 15 if Fridays weren't closed).
  - 7 days back from Monday, October 18, 2027: Thursday, October 7.
  - 7 days back from Thursday, December 31, 2026, and 14 days back from Thursday, January 7, 2027: Wednesday, December 23.
  - 7 days back from Monday, December 31, 2029: Thursday, December 20, 2029. From Tuesday, December 31, 2030: Monday, December 23, 2030.
  - 15 days back from Monday, January 11, 2027: Wednesday, December 23, 2026. From Tuesday, October 26, 2027: Thursday, October 7, 2027. From Tuesday, January 8, 2030 and Wednesday, January 9, 2030: Thursday, December 20, 2029.
  - Mailing under 13-40-112(4):
    - after Wednesday, December 23, 2026, by Thursday, December 24;
    - after Thursday, December 31, 2026, by Monday, January 4, 2027;
    - after a Thursday, by the Friday;
    - after June 17, December 23 and December 30, 2027, by that Friday on the cautious reading.
  - Continuances:
    - December 24, 2026 goes to Monday, December 28;
    - November 25, 2027 goes to Monday, November 29, or to Friday, November 26 if the Friday closure is lifted;
    - January 18, 2027 goes to Tuesday, January 19;
    - a closure on Thursday, December 20, 2029 goes to Monday, December 24, 2029 if no closure happens that day, and to Wednesday, December 26 if it does;
    - a closure on Thursday, January 14, 2027 goes to Tuesday, January 19.
- **Window tallies (returns row), all equal to the row's:**
  - 808 filing days, 4 of them Columbus Days.
  - Open days in the 7-to-14-day window: 3 on 11 filing days, 4 on 185, 5 on 612.
  - With the latest open day, the service deadline is 7 days after issue on 730 filing days, 6 on 23, 5 on 2, 3 on 51, and 2 on 2 (Tuesday, December 11 and 18, 2029).
  - With the earliest open day: 0 days on 764 and -4 on the 4 Columbus Days. The other 40 days give 1, 2 or 4; the row states only the 0 and Columbus Day figures, which are right.
- **Small claims, 15 days back:**
  - Monday trials: 18 days before (178), or 19 (8, every one a Thursday holiday or closure, served the Wednesday).
  - Tuesday trials: 15 (178), or 19 (30). In each of the 30, the Monday 15 days before is a holiday, Columbus Day or the assumed December 24, 2029 closure, and the Thursday before it is open.
  - Wednesday trials: 15 (206), 16 (2) or 20 (1).
  - Thursday trials: 15 (204) or 16 (1).
  - Each weekday rule, as round 1 reworded it, gives the right day for every trial.
- **Continuance test (`cont.py`):** I took every weekday from December 7, 2026 through 2030 as the day of a return or hearing that turns out to be closed. I ran each at 9:00 a.m. and 1:30 p.m., with the Friday closure posted or lifted, and with the assumed December 24 closures happening or not: 8,496 cases.
  - The statutory day comes from 24-11-101(2) for a legal holiday (the next succeeding day, or past a Sunday), with 24-11-110 carrying a Saturday or a day the office is closed to the next full business day. Any other closure goes straight to 24-11-110.
  - The course goes to the next weekday the court is open by what is posted, attends an unposted December 24, and goes on to the next open day if the court is closed that day.
  - Result: **0 misses.** No partial day is posted for Ouray (the noon closing is Delta's), so morning and afternoon never differ.
- **Forward deadlines (`fwd.py`):** I took every weekday from December 7, 2026 through 2030 as the day a forward-counted paper is due.
  - **Method:**
    - I computed Rule 306(a)'s last day twice: with Fridays counted as closed, and without.
    - The cautious deadline is the earlier of the two. The cautious filing day is the last day on or before it that the court is open.
    - I compared that with the rows' course: the last open day before a Friday or a closed Thursday, or the due day itself when the court is open.
  - **Results:**
    - The course is never late.
    - It is earlier than needed in 10 cases, all safe:
      - Thursday, December 24, 2026 (finding 1) and Friday, December 25, 2026. Both run to Monday, December 28 on every reading, and the course says Wednesday, December 23.
      - Fridays January 1, June 18, December 24 and December 31, 2027. Each is a legal holiday or a posted statewide closure, so each runs to the Monday on every reading.
      - The four Columbus Days, which Rule 306(a)(2) carries to the Tuesday.
    - A paper due on a Monday, Tuesday or Wednesday holiday or closure always runs to the next day, which is open, so no Friday question arises. A Monday due date after a closed Friday is filed that Monday, or the Tuesday if the Monday is a holiday. Neither needs a step of its own.
    - The only gap is a forward paper due on the assumed December 24 in 2029 or 2030 (finding 2).
- **Compared with `ouray/calc/ouray-calendar.out` afterwards:** every dated line and every tally agrees. The drafter's 4,248 continuance cases are a subset of mine.

**Word diffs against the VERIFIED source rows** (rule field):
- **Mediation:** only the county name.
- **Sheriff service:** the county name, the "located in or near the courthouse" clause and the returns pointer.
- **Sheriff writ:** the county name and the pointer.
- **Remote:** the court name, Courtroom F, Thomasson, the code, the room headings and the phone.
- **Self-help:**
  - the Colorado Legal Services entry for San Miguel and Ouray Counties for Gunnison's Northwest Colorado Legal Services entry;
  - the forms-and-pamphlets sentence dropped. The Ouray page has no such paragraph.
  - I read the Pro Bono sheet whole. "among others" is right; it also lists the Montrose and Delta office and the Gunnison and Hinsdale project.
- **Small claims:** the court facts, the "held weekly" pointer, the filing place and the closure count.

Every pointer in a `rule` field exists.

**Other facts read against the files:**
- **Judges and orders:**
  - 2026-03's Attachment A gives "Division F Lane Thomasson", and its Attachment B reassigns Division F to G (layout text).
  - 2008-06 is "AMENDED AND EFFECTIVE July 15, 2026".
- **The Collections page:** the Ouray block reads in the page's own order (in-person address, "Phone-by-Phone", the Collection Investigator at Delta, then the "Ouray County Court Collections" label, the same pattern as every other county). It gives no Ouray hours.
- **The order listing:** 176 items, byte-identical to Gunnison's. No order touches the Friday closure; 2016-05 is the district closure order and 2020-05 is from 2020.
- **The courthouse:** the courtroom "at the top of the front stairway near the main entrance" (county page). Jury Commissioner Tiffany Hall and Court Executive Leslie German are on the Judges and Staff page.

**Leftover facts:** I found no Gunnison, Dolores, Crowley or other unit's fact in a `rule` field beyond the allowed ones:
- the announcement's county list and Delta's noon closing;
- the Delta Combined Court as the collection investigator's office;
- Colorado Legal Services for "San Miguel and Ouray Counties".

**Clerk and process notes:**
- No row sends the landlord to the clerk with questions. Phone numbers are given for filing, paying, reconnecting and the coordinator.
- No research notes are in a `rule` or `quote` field.

## crt-co-ouray-closures: MINOR (findings 1 and 2)

**Finding 1, what's wrong.** Round 1's step reads: "if a paper of yours is due on a Friday, or on a Thursday that is a holiday or closure (Rule 306(a) then carries it to the Friday, or to the Monday only if a Friday counts as a day the court is closed), file it by the last day before it that the court is open". The parenthetical is true for Thanksgiving, Veterans Day (Thursday, November 11, 2027) and July 4, 2030. It isn't true for the row's own named closure, Thursday, December 24, 2026. There the Friday is Christmas Day, a legal holiday under 24-11-101(1) and Rule 306(a)(2), so the period runs to Monday, December 28 whether or not Fridays count as closed. The course itself (file by Wednesday, December 23) is safe, only early. The same is true of a paper due on Friday, January 1, 2027 or on the 2027 Friday closures, but there the row states no rule, so I propose no edit for them.

Replace (rule):
> (Rule 306(a) then carries it to the Friday, or to the Monday only if a Friday counts as a day the court is closed)

with:
> (Rule 306(a) then carries it to the Friday, or to the Monday if that Friday is a legal holiday, as Christmas Day, Friday, December 25, 2026 is, or if a Friday counts as a day the court is closed)

**Finding 2, what's wrong.** The count-back step is followed by: "count December 24 as a day the court is closed in a later year whose closures aren't posted yet when it falls on a weekday the courthouse is open (Monday, December 24, 2029; Tuesday, December 24, 2030), the cautious course (so for a Monday, December 31, 2029 eviction return, ...)". Between semicolons, this reads as a step of its own, not limited to counting back. Its examples are all count-backs, and there it is the cautious course. Counted forward, it is the opposite. A paper due on Monday, December 24, 2029, with that day treated as closed, runs under Rule 306(a) to Wednesday, December 26 (Christmas is the Tuesday). If the court is open on December 24, which nothing yet says it won't be, the paper was due that Monday and is late. The continuance step already says "a day no posted closure covers isn't treated as closed"; forward paper deadlines have no such line. The small claims and returns rows use the assumption only when counting back, so they are fine.

Replace (rule):
> the small claims count is in crt-co-ouray-sc-not-published); count December 24 as a day the court is closed in a later year

with:
> the small claims count is in crt-co-ouray-sc-not-published); when counting back, count December 24 as a day the court is closed in a later year

and replace (rule):
> and for a Tuesday, December 31, 2030 return, by Monday, December 23, 2030);

with:
> and for a Tuesday, December 31, 2030 return, by Monday, December 23, 2030), but never rely on that assumed closure to extend a paper of yours due on such a December 24: file it by that day (if the court turns out to be closed, Rule 306(a) carries it to the next day the court is open);

(Each old text occurs once in the file. No quoted passage changes. On both Friday readings, the next day after a closed December 24, 2029 is Wednesday, December 26, and after a closed December 24, 2030 it is Thursday, December 26. The court is open on both.)

**Round 1's edit is right otherwise.** For a Friday, or a Thursday holiday or closure whose Friday isn't a holiday, "the last day before it that the court is open" gives the Thursday, or the Wednesday before Thanksgiving Day, Veterans Day 2027 and July 4, 2030. That is the cautious last day on both readings (`fwd.py`, never late).

**Everything else in the row is right:**
- the hours and the Friday closure (verbatim, undated, no order on the listing);
- the December 24, 2026 closure and no December 31 closure for the 7th JD;
- the 24-11-101(1) appointment exception;
- the 2027 list, and the "for the courts" width with its count-back course;
- every count-back example;
- the mailing course and its 2027 sentence;
- the continuance step for every weekday and time (0 misses in 8,496 cases).

## crt-co-ouray-sc-not-published: MINOR (finding 3, notes only)

**What's wrong.** The rule now covers a closure (round 1). The notes still read "Tuesday 15 (178) or 19 (30, when the Monday fifteen days before is a holiday or Columbus Day)". One of the 30 is Tuesday, January 8, 2030, whose Monday 15 days before is the assumed December 24, 2029 closure.

Replace (notes):
> 19 (30, when the Monday fifteen days before is a holiday or Columbus Day)

with:
> 19 (30, when the Monday fifteen days before is a holiday, Columbus Day or a closure: Monday, December 24, 2029 is counted as one, for a Tuesday, January 8, 2030 trial)

(The old text occurs once in the file.)

**Everything else is right:**
- round 1's Tuesday wording (all 30 Tuesday cases give the Thursday, each open);
- the Monday, Wednesday and Thursday rules and the three dated examples;
- venue and its statute pieces;
- 2008-06, Thomasson and the magistrate objection;
- the remote and recordings sentences;
- the filing place.

## crt-co-ouray-clerk-filing: OK
- **Round 1's edit:** "if a later paper of yours is due on a Friday, or on a Thursday the court is closed, file it by the last day before it that the court is open" is right. It has no parenthetical, so finding 1 doesn't reach it.
- **Courthouse facts and payments** match the pages: the address, box, phone, fax, email, clerk, judge, hours and Friday closure; the payment types, mailed payments and collection investigator; the online payment hours.
- **The two differences** ("541 S. 4th Street" and "Phone-by-Phone") are verbatim and stated as differences, not conflicts.
- **The P.O. Box 643 mailing course** is right.
- **2007-02** is stated at its width (attorneys, district court civil).
- **The e-filing pieces** are verbatim, and the fee-waiver question is "for the courts" with a safe course.

## crt-co-ouray-returns-not-published: OK
- **No return day is published.** "County Court held weekly" is read at its width and not guessed.
- **The course:** the clerk-issued summons, the warning that the return may come 7 days after issue, and the Columbus Day filing warning are right.
- **Judges and orders:** 2023-04, 2008-06, 2026-03 and 13-6-501(5) are verbatim.
- **The examples and window counts** match my model.
- **The assumed later December 24** is used only in a count-back ("counts a later December 24 the same way"), so finding 2 doesn't reach this row.

## crt-co-ouray-remote, crt-co-ouray-self-help, crt-co-ouray-mediation-not-published: OK
Each is the VERIFIED Gunnison row with only Ouray's facts changed, each verbatim:
- remote: Courtroom F, the code and the phone;
- self-help: the Colorado Legal Services entry, with the forms sentence rightly dropped;
- mediation: the county name.

The statute controls in residential county court evictions, and doubts are "for the courts" with cautious courses.

## crt-co-ouray-sheriff-service-not-published and crt-co-ouray-sheriff-writ-not-published: OK
These are the VERIFIED Gunnison rows with only the county name, the verbatim "in or near the courthouse" clause and the pointers changed. No fetched page links the sheriff.

## Contacts: 6 OK
- **What I checked:** all 6, against the county, location, Judges and Staff, virtual and Collections pages, the announcement, 2007-02 and the VERIFIED `crt-co-7jd-efiling-paper-fax` (AO 2008-05, 2010-04, 97-2).
- **Round 1's `how_to_file` edit** on the Ouray County Court clerk row is in place and right. It has no parenthetical, and it isn't about December 24.
- **The small claims contact's** "serve by the Thursday 18 days before" for a Monday trial is right.
- **No contact edits.**

## Leads (not findings)
- **The decision log's Judgment calls** still describe the small claims Tuesday rule as "when that Monday is a holiday or Columbus Day" (round 1's lead). After finding 3, the notes and the log line both need "or a closure"; the log is outside this check.
- **The continuance shorthand** "after a Thursday that is the Monday" (round 1's lead) still stands. The general wording gives the Tuesday after a Thursday closure before a Monday holiday (January 14, 2027 → January 19). No edit.
- **The drafter's own leads still stand:**
  - the Ouray County Sheriff (Chrome);
  - the "later unit" wording in `crt-co-7jd-which-orders-govern` and the 7th JD `courts-CO.csv` line;
  - rechecking the undated Friday closure;
  - Hinsdale and San Miguel.
