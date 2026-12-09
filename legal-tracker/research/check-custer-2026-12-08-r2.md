# Independent check, round 2: Custer County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-custer.csv` (10 rows, all NEEDS_REVIEW): 9 rows for Custer County Court (two of them statute-only sheriff rows) and 1 for its Small Claims Division. I also checked the 7 proposed contacts in `~/court-corpus-build/CO/courts/custer/CONTACTS-PROPOSED.csv`.

I checked on 2026-12-08 from disk only, after round 1's seven staging edits and one contact edit were applied. I didn't draft the rows or do round 1. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I read:
- every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`);
- the decision log's "Custer: drafting (2026-12-08)" and "Custer: round 1 applied (2026-12-08)" sections;
- `check-custer-2026-12-08-r1.md`;
- `check-park-2026-12-05-r2.md`, for the format.

I wrote my own quote checker and calendar model before opening `custer/calc/`. I didn't open `custer-calendar.py`, `build-custer-staging.py`, `custer-qcheck.py` or round 1's scripts.

**Counts: 10 checked. OK 8, MINOR 2, SERIOUS 0. Not a clean round:** 2 staging edits, one in `crt-co-custer-returns-not-published` (rule) and one in `crt-co-custer-closures` (notes), and 0 contact edits. Every stated date is right; both findings are about wording.

| Row | Result |
|---|---|
| crt-co-custer-clerk-filing | OK |
| crt-co-custer-closures | MINOR (finding 2, notes only) |
| crt-co-custer-returns-not-published | MINOR (finding 1) |
| crt-co-custer-remote | OK |
| crt-co-custer-self-help | OK |
| crt-co-custer-mediation-not-published | OK |
| crt-co-custer-courthouse-security | OK |
| crt-co-custer-sheriff-service-not-published | OK |
| crt-co-custer-sheriff-writ-not-published | OK |
| crt-co-custer-sc-not-published | OK |

The findings, in one line each:
1. **MINOR, returns row (rule):** round 1's inserted sentence puts the colon after "for a return set on another day", so both examples (a Monday return and a Thursday return, each a holiday or closure case) read as if they were "another day" returns. The dates are right; only the order of the two clauses needs to change.
2. **MINOR, closures row (notes):** "it changes the small claims fifteen-day count for a Monday or Thursday trial" leaves out the 29 Tuesday trials whose Monday 15 days before is a holiday or Columbus Day. For those, the weekly closure moves the deadline from the Friday 18 days before to the Thursday 19 days before. The small claims row's rule already states the Tuesday exception correctly.

**Did round 1 add an error?** No error in any date, count or course. All eight edits are in place and word for word as proposed. The one slip is finding 1's clause order, which came from round 1's own proposed text.

## What I did

**Quotes.** I used my own script (`python3 -I`, paths as arguments): `/tmp/claude-1000/s/247620952700/scratchpad/r2/qc.py`.
- **Normalization:**
  - NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs, no-break spaces and form feeds handled; whitespace collapsed.
  - HTML stripped by regex (scripts and styles first).
  - Each quote split on `[...]`. Each piece tried as is, with a line-break hyphen joined, and with the hyphen kept. My first run lacked the hyphen-kept form and missed two `victim-survivor` pieces from title 13; the raw lines show the text is there.
- **Sources (199 files):**
  - every Custer file (`txt/`, the HTML pages, and the PDFs without a `txt/` copy through pdftotext; JDF 4 and `.links` files left out);
  - Chaffee's `cjo-02-02.txt`, `cjo-07-03.txt` and `cls-outreach-2026.txt`;
  - Fremont's `sh-media-16240.txt`;
  - `eagle/txt/e-filing-non-attorneys.txt`;
  - every `rules/lexis/` file, cut at its first "Annotations"/"ANNOTATION" line;
  - C.R.S. 2026 titles 13, 18, 24, 30 and 38, with page headers removed and each ANNOTATION block cut to the next section, part or article heading.
- **Results:**
  - 221/221 pieces found, 0 missing.
  - Inside `rule`, 71 single-quoted passages, all in their row's own quote.
  - Title 13's annotation-only "An actual appearance always cures a" is in the raw file once and not found after the cut, so the cut works.
- **Planted negatives: 47 near misses, all caught**, each with its unaltered positive control found first (my own list, `.../r2/neg.txt`):
  - Monday-Tuesday-Friday hours and 4:30 p.m. hours; a 12:00-1:00 lunch; Fridays and a 2025 start in the September 3 notice; a transposed fax; "email the forms"; "an email address" in the payment line; a December 31 Custer closure; PO Box 06; e-filing from 2022; "can be started in CCE"; "you can E-File" with a fee waiver; "Cash accepted by mail";
  - virtual appearance "allowed ... without prior approval"; the livestream "will count"; transposed Courtroom 1 and CPDV codes; last-Tuesday and first-Monday Sherlock hours; a transposed Sherlock code; Sherlocks who "can and do provide legal advice"; "Landlord/Tenant Disputes"; dates "not subject to change"; "Walk-ins Welcome"; 30-minute clinic sessions; 4:00-5:30 clinic hours;
  - "any replica" and "shall be subject to" screening in 18-05; "will subject the violator"; "county proceedings" in 18-12-105.3; "same business day" in 16-05;
  - "by the appellee" in 13-6-410; "conduct of business" and "the plaintiff's property" in 13-6-411.5; "once per day" and "three hours" in 30-1-104(1)(gg); "public property" only in 122(2.5); cooking utensils dropped and "houses" in 38-20-102(3)(a); "fifteen days" in 122(1)(a.5); "operational day" in (h.5)(II); "lesser sum" in 30-1-106(1); "to them directed" in 30-10-515; "supplemental documentation" in 113.5(1)(e); "video recording" in 13-6-410; and others.
- **Fixed copy:** I applied this report's two edits to a scratch copy (`.../r2/fixed.csv`, via `.../r2/edits.py`). Each old text occurs once in its row and field and once in the file. After the edits, 221/221 pieces, 71 passages and 47/47 negatives still pass.

**Calendar: my own model** (`.../r2/cal.py`, `.../r2/counts.py`), written before I opened `custer/calc/`.
- **Holidays:** C.R.S. 24-11-101(1), with a Sunday holiday moved to Monday under (2), plus Rule 306(a)(2)'s Columbus Day for counting.
- **Closures:** Custer's November 27 and December 24, 2026; the Judicial Branch's 2027 Friday closures (June 18, December 24, December 31); on the cautious reading, every Wednesday and Friday. A second run also closed later Fridays before Saturday holidays (2028-2030); it changed nothing.
- **Range:** every open Monday, Tuesday and Thursday from December 7, 2026 through December 31, 2030.
- **Weekdays, all as the rows state:** December 22, 23, 24, 28 and 31, 2026; January 4, 7, 11, 14, 15, 18 and 25, 2027; June 17 and 18, December 23 and December 30, 2027; November 11 and 25, 2027 (Thursdays); December 9, 2026 (Wednesday); and the Sherlock dates July 27, August 31, September 28, October 26, November 30 and December 28, 2026 (all last Mondays).
- **Dated results, all right:**
  - 7 days back from Thursday, December 31, 2026, and 14 days back from Thursday, January 7, 2027: Tuesday, December 22 (the other reading gives Wednesday, December 23).
  - 7 days back from Monday, January 25, 2027: Thursday, January 14 (the other reading gives Friday, January 15; the 7th day before is MLK Day, January 18).
  - 15 days back from Monday, January 11, 2027: Tuesday, December 22, 2026.
  - A last day from December 23 to 27, 2026 goes back to December 22; one from January 1 to 3, 2027, to Thursday, December 31, 2026, which is open (no 11th JD entry on the announcement's December 31 list).
  - Forward, December 24 and 25 go to Monday, December 28, and January 1 to Monday, January 4.
  - Mailing under 13-40-112(4): after December 22, 2026, by December 23; after December 31, 2026, by January 4, 2027; after June 17, December 23 and December 30, 2027, the next day (June 18, December 24, December 31).
- **Small claims, 15 days back (cautious reading):**
  - Monday trials: Thursday 18 days before (175, plus the four Columbus Day Mondays, when the court is open, for the row's 179), or Tuesday 20 days before (8): December 14, 2026; January 11, 2027; November 29 and December 13, 2027; December 11, 2028; December 10, 2029; July 22 and December 16, 2030.
  - Tuesday trials: Monday 15 days before (180), or Thursday 19 days before (29, each with a holiday or Columbus Day Monday).
  - Thursday trials: Tuesday 16 days before (201), or Monday 17 days before (4: July 20, 2028; July 5, 2029; January 10 and 17, 2030, each Tuesday a legal holiday).
  - **The row's rule, as worded after round 1, gives the right day for every one of these trials, and never a closed day.** I coded its three weekday rules with their exceptions and compared them with the count-back: 0 mismatches.
- **Where the weekly closure changes the result:**
  - 7- and 14-day counts: 32 and 36 dates, matching round 1 and the closures row's notes.
  - 15-day counts: 182 Monday, 204 Thursday and 29 Tuesday trials. The Tuesday figure is finding 2.
- **Compared with `custer/calc/custer-calendar.out` afterwards:** every dated line and the three small claims tallies agree. The comparison block's "Monday {17: 184, 18: 2, 19: 1}" is the discrepancy already logged in round 1 (no row states it). Its "Tuesday {15: 180, 18: 29}" confirms finding 2.

**Pages against the rows and contacts.** I read these and checked them against the rows and contacts:
- **County page:**
  - the hours and "except for State Holidays", the 12:00-12:30 lunch;
  - the September 3, 2024 notice, the "Our hours of operation" line, the Wednesday-or-Friday fax line and the phone-number line;
  - the November 27 and December 24, 2026 closures;
  - the Highlights (e-filing, Legal Resource Day, bond schedule, survey; no return day), the Quick Links (no sheriff);
  - the virtual proceedings section ("directed by the court", technical difficulties, the recording ban), the general-questions contacts and the collections line.
- **Location page:** Probation on the 2nd floor.
- **Judges and Staff:** Hunter (all four counties, 719-836-2940); Swan (Custer and Fremont, 719-269-0100); Halpin (Custer, 719-783-2274); Morando (Chaffee and Custer, 719-539-2561); Pryor; Garner (Fremont and Custer, 719-204-2222); Hale.
- **Virtual courtrooms:**
  - Courtroom 1 for Swan, Morando and Halpin (2663 881 9038);
  - CPDV for Robak, Division A (2664 037 2255);
  - 720-650-7664;
  - the prior-approval sentence and the livestream warning.
- **Self-Help page:** the link titles, including "Consultorios Jundicos Gratuitos" as the page spells it.
- **Sherlock sheet (`media-21132.txt`):** the last Monday, 12:30-2:30, July 27 to December 28, 2026, code 920 573 719, the phone line, and the "may give information ... cannot and do not provide legal advice" lines.
- **Virtual Pro Se Clinic flyer (`media-16793`):** "Free attorneys will meet with you virtually for 20 minutes" (whole in plain pdftotext output; the layout `txt/` copy splits it across columns), second Wednesdays January 14 to December 9, 4:00-5:20, "By Appointment Only", West Custer Library, 209 Main Street, (719) 783-9138. Round 1's self-help edit is right.
- **CLS memo:** Westcliffe, Wednesday, January 14, 9:00-11:00 a.m., Methodist Church Office, 206 S. 6th Street.
- **Ask an Attorney flyer:** "Free 15 minutes", "Landlord/Tenant", "Volunteer Attorneys ... via phone or zoom".
- **The December announcement:**
  - the lead-in (all courts closed December 25, 2026 and January 1, 2027; "closed all day, unless otherwise noted");
  - the 11th JD line under December 24 ("Combined Courts will be closed. Probation Offices will be open.");
  - no 11th JD line under December 31.
- **The 2027 holiday list,** including MLK Day on January 18 and the three Friday observances.

**Rules above, read whole:**
- **C.R.C.P. 306(a)(1)-(2)** (`rules/lexis/crcp-306.txt`, rule text): counting "backward when measured before an event"; "any other day except Saturday or Sunday when the court is closed"; Columbus Day still named.
- **C.R.S. 24-11-110:** "the public office concerned is closed, or on a Saturday"; "stand continued to the next succeeding full business day at such public office at the same time and place".
- **C.R.S. 24-11-101(1)-(2):** the holiday list with Cabrini Day on the first Monday in October; the fasting, prayer or thanksgiving exception; the Sunday-to-Monday move only.
- **C.R.S. 13-40-112(4):** "business days" excludes only "Saturdays, Sundays, and legal holidays".

The closures and returns rows state each of these at the right width. Whether a standing weekly closed day is a day "the court is closed" (306(a)(2)) or one "the public office concerned is closed" (24-11-110) is rightly left "for the courts". The course is safe under both readings: count those days as closed going back, and never rely on them going forward.

**Clerk and process notes.** No row sends the landlord to the clerk with questions. The contacts given are for filing, paying, reconnecting, 16-05's rescheduling call (as an addition to going to the window) and self-help. No process notes are in a `rule` or `quote` field.

## crt-co-custer-returns-not-published: MINOR (finding 1)
Round 1's replacement reads: "so this matters when that day is itself a holiday or closure, and for a return set on another day: for a Monday, January 25, 2027 return ... and for a Thursday, December 31, 2026 return ...".
- The colon follows "another day", so the Monday and Thursday examples read as returns "set on another day".
- Both are in fact examples of the first case: a Monday or Thursday return whose seventh day before is a holiday or closure.
- The operative instruction ("treat every Wednesday and Friday as closed too") and both dates are right. The fix only swaps the two clauses so the examples follow the case they illustrate.

Replace (rule):
> so this matters when that day is itself a holiday or closure, and for a return set on another day: for a Monday

with:
> so this matters for a return set on another day, and when that day is itself a holiday or closure: for a Monday

(The old text occurs once in the field and once in the file. No single-quoted passage is added.)

Everything else in the row is right:
- the Highlights comparison with Chaffee and Park;
- Gilpin's clerk-issued-summons course;
- the 7-to-14-day window, the 7-day service count and the mailing course (a Tuesday filing mailed Wednesday, a Thursday filing mailed Friday);
- the holiday list with Columbus Day for counting only, and the 2027 Friday closures;
- the 14-day money count and the 63-day limit;
- the victim-survivor personal service and disclosure;
- the alias summons.

## crt-co-custer-closures: MINOR (finding 2, notes only)
The notes say the weekly closure "changes the small claims fifteen-day count for a Monday or Thursday trial". It also changes the count for a Tuesday trial whose fifteenth day before, a Monday, is a legal holiday or Columbus Day:
- Counting back from that Monday, the other reading stops at the Friday 18 days before. The cautious reading goes on to the Thursday 19 days before.
- My model gives 29 such trials through 2030, and the drafter's own comparison block gives "Tuesday {15: 180, 18: 29}".
- The landlord-facing course in `crt-co-custer-sc-not-published` already states this exception, so only the notes are short.

Replace (notes):
> it changes the small claims fifteen-day count for a Monday or Thursday trial.

with:
> it changes the small claims fifteen-day count for a Monday or Thursday trial, and for a Tuesday trial when the Monday 15 days before is a holiday or Columbus Day.

(The old text occurs once in the field and once in the file.)

Everything else in the row is right:
- **Round 1's two edits:** the count-back course now covers a last day on a holiday, a weekend or another closure, with the January 25, 2027 example, and the notes' "when that day is a holiday or closure" sentence is in place.
- **December 2026:** the December 24 closure from both the county page and the announcement; the count-back to December 22; forward to December 28 and January 4; the December 24 return course under 24-11-110, plus 16-05's window and call; the 2027 Friday closures stated "for the courts"; the appointment exception in 24-11-101(1) kept.

## crt-co-custer-sc-not-published: OK
- **Round 1's edit:** the Monday and Thursday exceptions are in place. The rule gives the right day for every open-day trial through 2030 (see the calendar section), including Tuesday, December 22, 2026 for a January 11, 2027 trial.
- **Notes:** the tallies (179 with four Columbus Day Mondays, 8, 180, 29, 201, 4) match my model.
- **The Thursday exception's wording:** it says "when that Tuesday is a holiday" rather than "holiday or closure". All four cases through 2030 are legal holidays, and the parenthesis's general rule ("any other weekday the court is closed ... service must be made by the last earlier day that isn't one") covers a future Tuesday closure. No edit.
- **Everything else:** venue under 13-6-411.5(1)-(2) with the plaintiff's-claim doubt "for the courts" and the cautious course; Rule 504, 507, 511(b) and 515(a) as in the VERIFIED statewide rows; 13-6-410 against 18-03, with the statute controlling.

## crt-co-custer-self-help: OK
- **Round 1's edit:** "free 20-minute virtual sessions with attorneys" matches the flyer. The clinic is offered only if the library lists dates after December 9, 2026.
- **Facts:** the Sherlock hours, code and dates, the CLS Westcliffe date, the Ask an Attorney facts, and Garner's family-case role are right.
- **Lori Hale:** naming only her is right.

## crt-co-custer-clerk-filing: OK
- **Court facts:** the address, PO Box 60, phone, fax, email, Pryor, the hours, the lunch closing, the 2024 notice, the fax and phone-number lines, the closures, the payment details and the Collections Investigator all match the pages.
- **Friday:** the reading of Friday as closed is stated with its basis.
- **Fax course:** later papers only, keep the confirmation, the court's papers control; a new eviction stays at the counter.
- **E-filing:** the fee-waiver mesh with 13-40-113.5(1)(b) is "for the courts", with a safe course.
- **07-03:** read from its own text as not reaching Custer.

## crt-co-custer-remote, -mediation-not-published, -courthouse-security, -sheriff-service-not-published, -sheriff-writ-not-published: OK
Round 1 didn't change these rows.
- **Quotes and pages:** every piece is verbatim, and the court facts (courtrooms, codes, officers, phone, the order listing, 18-05's amended date and sign) match the pages.
- **Rules above:** where a page and a rule above don't mesh, both are quoted and the statute controls (13-40-113.5 for remote appearance in a residential county court eviction; 18-12-105.3 for the 18-05 sign).
- **Open questions:** the sheriff fee and lien questions are "for the courts", with cautious courses.

## Contacts: OK (no edit)
I checked all 7 against the county, location, Judges and Staff, virtual, Self-Help and Collections pages, the Sherlock sheet, the Pro Se flyer, the CLS memo and 07-03:
- the address, box, phones (including Garner's 719-204-2222 and the officers' numbers), fax, emails and extension;
- the hours, lunch, Wednesday and Friday closures and the December 24, 2026 closure;
- the courtrooms and codes, Robak's Division A, and Probation on the 2nd floor.

Round 1's edit to the Small Claims Division clerk row is in place and matches the small claims row's rule.

## Answer for the applier
Two minor edits. Each old text occurs once in the file, and neither changes a date, a quote or a course. With both applied, the round-1 and round-2 content of every row and contact is right as far as I can check from disk.
