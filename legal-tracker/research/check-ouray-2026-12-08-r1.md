# Independent check, round 1: Ouray County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-ouray.csv` (9 rows, all NEEDS_REVIEW): 8 rows for Ouray County Court (two of them statute-only sheriff rows) and 1 for its Small Claims Division. I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/ouray/CONTACTS-PROPOSED.csv`.

I checked on 2026-12-08 from disk only. I didn't draft the rows. I fetched nothing, didn't use Chrome, ran no backend tests, didn't use git and edited nothing but this report (plus my scratch folder). I read:
- every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`) and every contact whole;
- `docs/court-research.md`;
- the decision log's "Ouray: drafting (2026-12-08)" section, with its 7 questions, and the Gunnison, Dolores and Crowley sections;
- the VERIFIED source rows in `court-rules-CO.csv` (`crt-co-gunnison-*`, `crt-co-dolores-closures`, `crt-co-dolores-returns-not-published`, `crt-co-7jd-ao-2016-05-closures`, `crt-co-7jd-ao-2023-04-return-remote`, `crt-co-7jd-efiling-paper-fax`), word-diffed against the Ouray rows;
- `check-dolores-2026-12-08-r2.md`, `check-washington-2026-12-08-r1.md`, `-r2.md` and `check-crowley-2026-12-08-r1.md`, for the format and the kinds of errors found today.

I wrote my own quote checker and calendar model before opening `ouray/calc/`. I didn't open `ouray-calendar.py`, `build-ouray-staging.py`, `ouray-rows.py`, `ouray-qcheck.py` or the drafter's negatives.

**Counts: 9 checked. OK 6, MINOR 3, SERIOUS 0. Contacts: 6 checked, 5 OK, 1 MINOR. Not a clean round:** 3 staging edits (one each in `crt-co-ouray-sc-not-published`, `crt-co-ouray-closures` and `crt-co-ouray-clerk-filing`, all `rule`) and 1 contact edit. Every stated date, count and tally is right; my model matches all of them.

| Row | Result |
|---|---|
| crt-co-ouray-clerk-filing | MINOR (finding 2) |
| crt-co-ouray-closures | MINOR (finding 2) |
| crt-co-ouray-returns-not-published | OK |
| crt-co-ouray-remote | OK |
| crt-co-ouray-self-help | OK |
| crt-co-ouray-mediation-not-published | OK |
| crt-co-ouray-sheriff-service-not-published | OK |
| crt-co-ouray-sheriff-writ-not-published | OK |
| crt-co-ouray-sc-not-published | MINOR (finding 1) |

The findings, one line each:
1. **MINOR, small claims (rule), the Tuesday-trial rule:** it moves service back to the Thursday only "when that Monday is a holiday or Columbus Day". It leaves out a closure. For a Tuesday, January 8, 2030 trial, the Monday 15 days before is December 24, 2029, which the row itself counts as closed. The row's general sentence gives the right day (Thursday, December 20, 2029; my model and the drafter's tally agree), but the specific Tuesday rule says Monday, December 24. The edit adds "or a closure", with that example.
2. **MINOR, closures and clerk (rule), plus the clerk contact:** the "file early" step covers only a paper due on a Friday, and in the clerk row and contact always "by the Thursday before". It misses two cases:
   - A paper due by a forward count on a Thursday holiday or closure. Rule 306(a) carries it to the Friday, or to the Monday only if a Friday counts as a day the court is closed, which the row says is for the courts.
   - A Friday paper whose Thursday before is itself closed, such as the Friday after Thanksgiving. The closures row covers this case; the clerk row and the contact don't.

   The edits say "by the last day before it that the court is open", with Thanksgiving as the example.

## What I did

**Quotes.** I used my own script (`python3 -I`, paths as arguments): `/tmp/claude-1000/s/247620952700/scratchpad/ouray-r1/tools/qc.py`.
- **Normalization:**
  - NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs, no-break spaces and form feeds handled; whitespace collapsed; a space before closing punctuation dropped.
  - HTML stripped by my own regex (scripts, styles and comments first).
  - C.R.S. page headers cut, and each ANNOTATION block cut up to the next section heading. `rules/lexis/` files cut at their first Annotations line.
  - Each quote split on `[...]`. Each piece tried against three versions of each source: as is, with a line-break hyphen joined, and with the hyphen kept.
- **Sources:**
  - every `ouray/*.html`;
  - my own `pdftotext` (both raw and `-layout`) of the six `ouray/media-*.pdf`. The layout text is needed for 2026-03's attachment tables ("Division F Lane Thomasson"; "Division F Division G Division G Division F"), which raw mode splits into columns;
  - `washington/e-filing-non-attorneys.html` (the statewide E-Filing for Non-Attorneys page, raw HTML);
  - every `rules/lexis/` file;
  - C.R.S. 2026 titles 13, 18, 24, 30 and 38.
- **Results:**
  - 175/175 pieces found, 0 missing, none matched only without spaces.
  - Inside `rule`, 53 single-quoted passages (my regex skips ones with an apostrophe inside). All are in their row's own quote.
- **Planted negatives: 45 near misses, all caught.** Each had its unaltered positive control found first. The list is my own, in `.../ouray-r1/tools/neg.txt`:
  - Monday-Friday hours; an 8:00 a.m. opening; Mondays closed; "until further notice" added to the Friday closure;
  - County Court "held daily" or "every Wednesday";
  - P.O. Box 346; transposed phone and fax digits; "Pay-by-Phone" for the page's "Phone-by-Phone"; a transposed collection investigator phone; "Cash accepted by mail";
  - Thomasson as Division G; Faith Kail as "Jury Commissioner"; a transposed Courtroom F code; virtual appearance "allowed ... without prior approval"; a transposed dial-in number;
  - 2007-02 reaching "attorneys and parties", or effective January 1, 2009; "can E-File" with a fee waiver; an eviction "can be started in CCE";
  - a transposed coordinator phone; transposed legal aid phones;
  - the 7th JD "will close at noon" on December 24, 2026; Delta "closed all day";
  - wrong dates for the 2027 Christmas (observed), Juneteenth (observed) and Cabrini Day; Columbus Day as the first Monday in Rule 306(a)(2); "including Saturday or Sunday" in 306(a)(2);
  - court closures added to 13-40-112(4)'s business days; "next succeeding business day" (no "full") in 24-11-110; "full business day" in 24-11-101(2); five days in 13-40-112(3);
  - ten homes in 13-40-110(1)(d); "a defense" in 13-40-110; a sheriff civil division in the courthouse; "twice per location" in 30-1-104(1)(gg); the plaintiff's property in 13-6-411.5(2); a fee-free tape in 13-6-410;
  - 8 a.m.-5 p.m. online payments; "second floor" for the courtroom; "District Judge" in 2008-06; a paper-only answer in 2023-04.
- **Fixed copy:** I applied this report's three staging edits to a scratch copy (`/tmp/claude-1000/s/247620952700/scratchpad/ouray-r1/fixed.csv`, via `tools/edits.py`). Each old text occurs once in the file. The copy has 9 rows and LF endings, like the original; an unedited round trip is byte-identical. After the edits, 175/175 pieces still pass and 45/45 negatives are still caught.

**Calendar: my own model** (`.../ouray-r1/tools/cal.py`, `checks.py`, `tallies.py`, `cont.py`), written before I opened `ouray/calc/`.
- **Holidays:** C.R.S. 24-11-101(1), with a Sunday holiday moved to Monday under (2), plus Rule 306(a)(2)'s Columbus Day for counting back only. The court is open on Columbus Day and closed on Cabrini Day (the 2027 list).
- **Closures:**
  - every Friday;
  - posted: December 24, 2026, and the 2027 Friday closures (June 18, December 24 and December 31);
  - assumed: December 24, 2029 (Monday) and 2030 (Tuesday). These count when counting back, and in the continuance test they may happen or not.
- **Range:** December 7, 2026 through December 31, 2030.
- **Dated results, all right:**
  - 7 days back from Monday, January 25, 2027: Thursday, January 14. The other reading gives Friday, January 15.
  - 7 days back from Monday, October 18, 2027: Thursday, October 7.
  - 7 days back from Thursday, December 31, 2026, and 14 days back from Thursday, January 7, 2027: Wednesday, December 23.
  - 7 days back from Monday, December 31, 2029: Thursday, December 20, 2029. From Tuesday, December 31, 2030: Monday, December 23, 2030.
  - 15 days back from Monday, January 11, 2027: Wednesday, December 23, 2026. From Tuesday, October 26, 2027: Thursday, October 7, 2027. From Wednesday, January 9, 2030: Thursday, December 20, 2029.
  - Mailing under 13-40-112(4): after Wednesday, December 23, 2026, by Thursday, December 24; after December 31, 2026, by Monday, January 4, 2027; after June 17, December 23 and December 30, 2027, by the next day, Friday. If those Fridays count as holidays, the following Monday would also do, so the row's course (that day or by the Friday) is safe either way.
  - Continuances:
    - December 24, 2026 goes to Monday, December 28;
    - November 25, 2027 goes to Monday, November 29, or to Friday, November 26 if the Friday closure is lifted;
    - January 18, 2027 goes to Tuesday, January 19;
    - December 20, 2029 goes to Monday, December 24, 2029 if no closure happens that day, and to Wednesday, December 26 if it does.
  - Every weekday the rows name is right.
- **Window tallies (returns row), all equal to the row's:**
  - 808 filing days, 4 of them Columbus Days.
  - Open days in the 7-to-14-day window: 3 on 11 filing days, 4 on 185, 5 on 612.
  - With the latest open day, the service deadline is 7 days after issue on 730 filing days, 6 on 23, 5 on 2, 3 on 51, and 2 on 2 (Tuesday, December 11 and 18, 2029).
  - With the earliest open day: 0 days on 764; -4 on the 4 Columbus Days, so a 7-day return leaves no countable day.
- **Small claims, 15 days back:**
  - Monday trials: 18 days before (178), or 19 (8, every one a Thursday holiday: Thanksgiving, December 24 or July 4).
  - Tuesday trials: 15 (178), or 19 (30).
  - Wednesday trials: 15 (206), 16 (2) or 20 (1).
  - Thursday trials: 15 (204) or 16 (1).
  - The tallies match the notes. The row's weekday rules give the right day for every trial except Tuesday, January 8, 2030 (finding 1).
- **Continuance test:** I took every weekday from December 7, 2026 through 2030 as the day of a return or hearing that turns out to be closed. I ran each at 9:00 a.m. and 1:30 p.m., with the Friday closure posted or lifted, and with the assumed December 24 closures happening or not: 8,496 cases.
  - The statutory day comes from 24-11-101(2) for a legal holiday (the next succeeding day, or past a Sunday), with 24-11-110 carrying a Saturday or a day the office is closed to the next full business day. Any other closure goes straight to 24-11-110.
  - The course goes to the next weekday the court is open by what is posted, attends an unposted December 24, and goes on to the next open day if the court is closed that day.
  - Result: **0 misses.** No partial days are posted for Ouray (the noon closing is Delta's), so morning and afternoon never differ.
- **Compared with `ouray/calc/ouray-calendar.out` afterwards:** every dated line and every tally agrees. The drafter's 4,248 cases are a subset of mine.

**Word diffs against the VERIFIED source rows** (rule field):
- **Mediation (against Gunnison's):** only the county name.
- **Sheriff service (against Gunnison's):** the county name, the "located in or near the courthouse" clause and the returns pointer.
- **Sheriff writ (against Gunnison's):** the county name and the pointer only.
- **Remote (against Gunnison's):** the court name, Courtroom F, Thomasson, the code 2591 416 7917, "'Ouray County Courthouse' room headings" and the phone.
- **Self-help (against Gunnison's):** the Colorado Legal Services entry (San Miguel and Ouray, 970.385.7378, Durango) for Northwest Colorado Legal Services; the forms-and-pamphlets sentence and "the court's pamphlets" dropped. The Ouray page has no such paragraph.
- **Clerk (against Gunnison's):** the court facts, hours, Friday closure, payment details, the 2007-02 sentence for 2008-04, the filing place, the P.O. box and the Friday step. All of Gunnison's round 1-2 wording is kept.
- **Small claims (against Gunnison's):** the court facts, the "held weekly" sentence for Gunnison's Tuesday line, the filing place and the closure count with its three weekday rules.
- **Returns (against Dolores's):** the court facts, the 2023-04, 2008-06, 2026-03 and 13-6-501(5) sentences, the Friday-only closure clause, the answer-deadline, Columbus Day and continuance steps, and the pointers.

**Leftover facts:** I searched every `rule` field for Gunnison, Dolores, Crowley and other units' facts (names, phones, addresses, hours, divisions, days, orders). The only hits are the allowed ones:
- the announcement's "Gunnison, Montrose, Ouray and San Miguel Counties" and Delta's noon closing;
- the Delta Combined Court as the collection investigator's office;
- Colorado Legal Services for "San Miguel and Ouray Counties";
- weekday names in the computed dates.

Every pointer in a `rule` field exists in `court-rules-CO.csv` or the lease library (`edu-landlord-lien-co`).

**Clerk and process notes.** No row sends the landlord to the clerk with questions. Phone numbers are given for filing, paying, reconnecting after a disconnection and the coordinator (procedural help and forms). 2016-05's "contact the Clerk of Court" line isn't turned into a step. No research notes are in a `rule` or `quote` field.

## crt-co-ouray-sc-not-published: MINOR (finding 1)
**What's wrong.** The weekday rules read: "for a Tuesday trial, by the Monday fifteen days before, or, when that Monday is a holiday or Columbus Day, by the Thursday before it". The row's own general sentence counts "a December 24 in a later year whose closures aren't posted yet ... as closed too, the cautious course". For a Tuesday, January 8, 2030 trial, the fifteenth day before is Monday, December 24, 2029. The general rule gives Thursday, December 20, 2029 (19 days), and so does the drafter's own tally (2030-01-08 is among the 30 Tuesday 19s). The Tuesday rule as worded gives December 24. If the court does close that day, service then is late under Rule 306(a), and a default needs proof of service at least 15 days before the trial (C.R.C.P. 515(a)). The Monday, Wednesday and Thursday rules already say "holiday or closure".

Replace (rule):
> or, when that Monday is a holiday or Columbus Day, by the Thursday before it

with:
> or, when that Monday is a holiday, Columbus Day or a closure (Monday, December 24, 2029 is counted as one, so for a Tuesday, January 8, 2030 trial, by Thursday, December 20, 2029), by the Thursday before it

(The old text occurs once in the file. No quoted passage changes.)

**Everything else is right:**
- the venue course and the 13-6-411.5 pieces;
- 2008-06 and the magistrate objection;
- the remote and recordings sentences;
- the filing place (counter Monday to Thursday, or the P.O. box);
- the "held weekly" pointer;
- the Monday rule ("or earlier if that Thursday is a holiday or closure"; every one of the 8 exceptions is a Thursday holiday, and the Wednesday before is open in each);
- the Wednesday and Thursday rules;
- the three dated examples.

## crt-co-ouray-closures and crt-co-ouray-clerk-filing: MINOR (finding 2)
**What's wrong.** The closures row's step reads: "if a paper of yours is due on a Friday, file it by the Thursday before (or by the open day before that when that Thursday is a holiday or closure) rather than wait for the Monday after". It covers a Friday due date only.

A period counted forward that ends on a Thursday holiday or closure is a different case. Examples: Thanksgiving Day each year, Veterans Day on Thursday, November 11, 2027, Thursday, December 24, 2026, and July 4, 2030. Rule 306(a)(1) runs it to the next day that isn't a weekend or legal holiday. That is the Friday, unless a Friday counts as a day "the court is closed". The row rightly says that question is for the courts and never relies on a Friday to extend a deadline. So the cautious last day is that Friday, and with the building closed, the paper has to be in by the Wednesday before. The row says this nowhere. A landlord reading only "due on a Friday" can wait for the Monday.

The clerk row and the clerk contact say only "file it by the Thursday before". That is wrong for the Friday after Thanksgiving, when the Thursday before is closed.

Replace (crt-co-ouray-closures, rule):
> if a paper of yours is due on a Friday, file it by the Thursday before (or by the open day before that when that Thursday is a holiday or closure) rather than wait for the Monday after

with:
> if a paper of yours is due on a Friday, or on a Thursday that is a holiday or closure (Rule 306(a) then carries it to the Friday, or to the Monday only if a Friday counts as a day the court is closed), file it by the last day before it that the court is open (the Thursday before a Friday, or the Wednesday before Thanksgiving Day) rather than wait for the Monday after

Replace (crt-co-ouray-clerk-filing, rule):
> if a later paper of yours is due on a Friday, file it by the Thursday before (crt-co-ouray-closures);

with:
> if a later paper of yours is due on a Friday, or on a Thursday the court is closed, file it by the last day before it that the court is open (crt-co-ouray-closures);

(Each old text occurs once in the file. No quoted passage changes.)

**Everything else in the closures row is right:**
- **The hours and the Friday closure:** both are verbatim from the county and location pages. Neither page dates the closure, and no order on the listing (byte-identical to Gunnison's, 176 items) addresses it.
- **December 24, 2026 and December 31:** the 7th JD's Ouray courts are "closed all day" on December 24, 2026, Delta closes at noon, and no 7th JD closure is listed for December 31, 2026.
- **Holidays:** the 24-11-101(1) appointment exception and the 2027 list are right.
- **2016-05:** its summary matches the VERIFIED row.
- **The "for the courts" width (question 1):** the course counts every Friday as closed when counting back and never relies on one to extend a deadline. That is right at the pages' width.
- **The count-back course and all its examples** are right.
- **The mailing course (question 7):** 13-40-112(4) excludes only weekends and legal holidays. So a Thursday filing is mailed by the Friday, and a Wednesday, December 23, 2026 filing by Thursday, December 24, a closed day that isn't a legal holiday. The mailing is the plaintiff's act, not one at the public office, so 24-11-110 doesn't reach it.
- **The 2027 mailing sentence:** the change from Dolores's "there ... too" to "for the mailing" reads correctly, and the course (that day or by the Friday) is safe on both readings.
- **The continuance step (question 3):** it meets 24-11-110 and 24-11-101(2) for every weekday and time, with the Friday closure posted or lifted.
  - While the closure is posted, a Thursday holiday's "next succeeding day" is a Friday the office is closed, which 24-11-110 carries to the Monday.
  - If the closure is lifted, the step goes to the Friday.
  - An unposted December 24 is attended at the original time.
- **December 24, 2029 and 2030 (question 2):** assuming the closure when counting back but attending the day in the continuance is the cautious course both ways. The December 31, 2029 and 2030 examples are right.

## crt-co-ouray-returns-not-published: OK
- **No return day is published.** "County Court held weekly" is read at its width: an unnamed weekly court day, not guessed (question 4). The clerk-issued-summons course and the warning that the return may come 7 days after issue are right.
- **The Columbus Day warning is right:** a 7-day return then counts back past the filing day.
- **Judges and orders:** the 2023-04 answer-deadline reading, Thomasson (Division F on all three sources), the empty Magistrate heading, and 2008-06, 2026-03 (F to G) and 13-6-501(5) are all verbatim.
- **The examples:** January 25, 2027 → January 14, and December 31, 2026 → December 23.
- **The window counts** match my model exactly.
- **The statute and rule pieces** are verbatim, and all of the Dolores row's round 1-3 wording is kept.

## crt-co-ouray-clerk-filing: MINOR (finding 2); otherwise right
These all match the pages:
- the address, box, phone, fax, email, clerk and judge;
- the hours and the Friday closure;
- the payment types, mailing address and collection investigator;
- the online payment line.

The "541 S. 4th Street" and "Phone-by-Phone" entries are verbatim and stated as differences, not conflicts. The P.O. Box 643 mailing course is right (question 6). The 2007-02 sentence is at its own width (attorneys, district court civil cases; "case" singular in the order). The e-filing pieces are verbatim, and the fee-waiver question is "for the courts" with a safe course.

## crt-co-ouray-remote: OK
The prior-approval sentence, the Courtroom F code and the dial-in number are verbatim. The page is correctly read as a district template (the Courtroom A Zeerip piece shows it). The statute controls in residential county court evictions, as in the VERIFIED Gunnison row. The disconnection call is for reconnecting only.

## crt-co-ouray-self-help: OK
- The coordinator and the facilitator are as listed on the Judges and Staff page.
- The Pro Bono sheet is verbatim: Colorado Legal Services for San Miguel and Ouray, 970.385.7378, its Durango office; UVLA with no county named.
- The forms sentence is rightly dropped.

## crt-co-ouray-mediation-not-published: OK
The text is the VERIFIED Gunnison row's with only the county name changed. The county page's links are verbatim.

## crt-co-ouray-sheriff-service-not-published and crt-co-ouray-sheriff-writ-not-published: OK
These are the VERIFIED Gunnison rows with only the county name, the "in or near the courthouse" clause (verbatim) and the pointers changed. No fetched page links the sheriff. The open questions are "for the courts" with cautious courses.

## Contacts
I checked all 6 against the county, location, Judges and Staff, virtual and Collections pages, the announcement, 2007-02 and the VERIFIED `crt-co-7jd-efiling-paper-fax`. These all match:
- the addresses, P.O. box, phones, fax, emails, meeting code and dial-in;
- the hours, the Friday closure and the December 24, 2026 closure;
- the officers and their divisions;
- the payment details;
- the courtroom location ("top of the front stairway near the main entrance");
- the district clerk row's AO 2008-05, 2010-04, 2007-02 and 97-2 references;
- the small claims contact's Monday count (18 days).

**One contact edit (finding 2), the Ouray County Court clerk row, `how_to_file`.** Replace:
> A later paper due on a Friday: file it by the Thursday before (crt-co-ouray-closures).

with:
> A later paper due on a Friday, or on a Thursday the court is closed: file it by the last day before it that the court is open (crt-co-ouray-closures).

(The old text occurs once in the file.)

## Answers to the drafter's questions
1. **Yes, the width is right.** Counting every Friday as closed going back and never relying on one to extend a deadline is right for an undated closure. The continuance step ("while the county page posts the Friday closure ... the Monday; if the page no longer posts it, the Friday") is right under 24-11-110 and 24-11-101(2): 0 misses in 8,496 cases. Finding 2 extends the "never rely on a Friday" course to forward deadlines that land on a closed Thursday.
2. **Yes.** Count back with the assumed closures and attend the day in the continuance. The December 31, 2029 (→ December 20) and 2030 (→ December 23) examples are right.
3. **Yes.** Every count-back and continuance example is right, and the step meets both statutes for every weekday and time.
4. **Yes.** The row doesn't guess the day, and the Columbus Day warning is right.
5. **The figures and the three examples are right, but the Tuesday rule's wording misses a closure** (finding 1).
6. **Yes, on all three:** the P.O. box course, "541 S. 4th Street" and "Phone-by-Phone".
7. **Yes.**

## Leads (not findings)
- **The continuance shorthand:** "after a Thursday that is the Monday" is shorthand. After a Thursday closure that comes before a Monday holiday (for example, a weather closure on Thursday, January 14, 2027), the next open day is the Tuesday. The general wording ("the next weekday the court is open") already gives this, so I propose no edit.
- **The log's Judgment calls** describe the small claims Tuesday rule as "when that Monday is a holiday or Columbus Day". After finding 1 is applied, the log should also mention closures.
- **The drafter's own leads still stand:** the Ouray County Sheriff (Chrome); the "later unit" wording in `crt-co-7jd-which-orders-govern` and the 7th JD `courts-CO.csv` line; rechecking the undated Friday closure; and Hinsdale and San Miguel.
