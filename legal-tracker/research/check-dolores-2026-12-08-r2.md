# Independent check, round 2: Dolores County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-dolores.csv` (10 rows, all NEEDS_REVIEW): 9 rows for Dolores County Court (two of them statute-only sheriff rows) and 1 for its Small Claims Division. I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/dolores/CONTACTS-PROPOSED.csv`.

I checked on 2026-12-08 from disk only, after round 1's two staging edits were applied. I didn't draft the rows or do round 1. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I read:
- every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`) and every contact whole;
- `docs/court-research.md`;
- the decision log's "Dolores: drafting (2026-12-08)" and "Dolores: round 1 applied (2026-12-08)" sections;
- `check-dolores-2026-12-08-r1.md`;
- `check-custer-2026-12-08-r2.md`, for the format.

I wrote my own quote checker and calendar model before opening `dolores/calc/`. I didn't open `dolores-calendar.py`, `build-dolores-staging.py`, `dolores-rows.py`, `dolores-qcheck.py`, the drafter's negatives or round 1's scripts.

**Counts: 10 checked. OK 9, MINOR 0, SERIOUS 1. Not a clean round:** 1 staging edit, in `crt-co-dolores-closures` (rule), and 0 contact edits. Every stated date and tally is right.

| Row | Result |
|---|---|
| crt-co-dolores-clerk-filing | OK |
| crt-co-dolores-closures | SERIOUS (finding 1) |
| crt-co-dolores-returns-not-published | OK |
| crt-co-dolores-remote | OK |
| crt-co-dolores-self-help | OK |
| crt-co-dolores-mediation-not-published | OK |
| crt-co-dolores-courthouse-security | OK (round 1's edit checked) |
| crt-co-dolores-sheriff-service-not-published | OK |
| crt-co-dolores-sheriff-writ-not-published | OK |
| crt-co-dolores-sc-not-published | OK |

The finding, in one line:
1. **SERIOUS, closures row (rule):** round 1's new course for another closure says to appear "on the next Thursday" if the original time is before 11:30 a.m. That is right only after a Tuesday closure. After a Monday closure, 24-11-110 continues the return to Tuesday, a full business day, and a landlord following the course would skip it and miss the return. After a Thursday closure it would send the landlord to the Thursday a week later instead of the Monday. The fix is to say "the next day it is open", and keep the Thursday caveat for when that day is a Thursday.

**Did round 1 add an error?** Yes, finding 1. It comes from round 1's own proposed text and is word for word as applied. Round 1's other edit, in the security row, is right (below).

## What I did

**Quotes.** I used my own script (`python3 -I`, paths as arguments): `/tmp/claude-1000/s/247620952700/scratchpad/dolores-r2/tools/qc.py`.
- **Normalization:**
  - NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs, no-break spaces and form feeds handled; whitespace collapsed; a space before closing punctuation dropped.
  - HTML stripped by my own regex (scripts, styles and comments first).
  - Each quote split on `[...]`. Each piece tried against three versions of each source: as is, with a line-break hyphen joined, and with the hyphen kept.
- **Sources (168 files):**
  - every `dolores/*.html`;
  - the Montezuma unit's OCR of 2026-02, 2010-04, 2024-09, 2018-03, 2018-04, 2019-01 and 2023-05;
  - `montezuma/montezuma-county.html`;
  - `eagle/txt/e-filing-non-attorneys.txt`;
  - every `rules/lexis/` file, cut at its first "Annotations"/"ANNOTATION" line;
  - C.R.S. 2026 titles 13, 18, 24, 30 and 38, with each ANNOTATION block cut to the next section, part or article heading.
- **Results:**
  - 186/186 pieces found, 0 missing.
  - Inside `rule`, 49 single-quoted passages (my regex skips the ones with an apostrophe inside), all in their row's own quote, including round 1's 'next succeeding full business day' and 'to enter a court facility with any weapon'.
- **Annotation cut:** title 13's "An actual appearance always cures a" and title 30's "This section is penal and must be" are each in the raw file once. Neither is found after the cut.
- **Planted negatives: 51 near misses, all caught.** Each had its unaltered positive control found first. The list is my own, in `.../dolores-r2/neg.txt`:
  - P.O. Box 517; a transposed fax; Thursday to 12:30; Wednesday open; Friday morning hours; a March 2 resumption;
  - 2026-02's "must accept" and "at any time"; 2010-04's "will be accepted"; 2026-02 dated 03/09;
  - Dolores payments to 5 p.m.; "Cash accepted by mail"; Martinez; Maestas on the Dolores coordinator line; Cortez and Dove Creek swapped in that line; a transposed collections phone;
  - transposed Courtroom A and Courtroom 2 codes; 24 hours in the Webex line; "with or without prior approval"; eviction jury trials "including";
  - Juneteenth observed June 19, 2027; Veterans Day on November 18, 2027; "close at noon" in the announcement; "Indigenous Peoples Day"; Sundays and holidays only in 13-40-112(4);
  - five days in 13-40-111(1) and 112(3); five days in 13-40-113(4)(a); 35 days in Rule 312(a);
  - 2018-03 for a "Dolores County" building; the permit sentence reversed; 2018-04's food "permitted"; a class 2 misdemeanor; storage as a misdemeanor; the glove compartment "not" a locked container;
  - 2023-05 retitled for evictions; ten homes in 13-40-110(1)(d); cooking utensils dropped from 38-20-102(3)(a);
  - ten days in Rule 504(a); seven days in 504(b); fourteen days in Rule 511(b); the plaintiff's property in 13-6-411.5(2);
  - "can E-File" with a fee waiver; "can be started in CCE"; Tarrin as "County Court Magistrate"; Suite 110 and 7:30 a.m. in Cortez; a wrong case number;
  - posting allowed for a victim-survivor; two weeks in 13-40-113.5(2).
- **Fixed copy:** I applied this report's edit to a scratch copy (`.../dolores-r2/fixed.csv`, via `tools/edits.py`). The old text occurs once in the file. After the edit, 186/186 pieces still pass, and so do 51/51 negatives.

**Page images** (the OCR the rows rely on, and the text behind round 1's security edit):
- 2018-03, page 1: the screening sentence names "the Combined Court facilities of the 22nd Judicial District in Montezuma County located at 865 N. Park St. in Cortez, Colorado".
- 2018-03, page 2: "No person other than as exempted below, may enter the Montezuma County Combined Courts building with any type of weapon." The next paragraph reads "Possession of a concealed weapons permit does not give the possessor any right to enter a court facility with any weapon." It names no building.
- 2026-02, page 2: "Montezuma County can accept Dolores County filings if the Dolores County Court is closed" is a bullet in the rejection table.
- 2010-04 (OCR read whole): filings in Dolores County District Court cases are e-filed or filed at 409 North Main, Dove Creek, and "will not be accepted at the Montezuma District Court location in Cortez, Colorado."
- 2024-09 (OCR read whole): paragraph B requires a written request 48 hours ahead except for the proceedings paragraph E lists. That list names eviction hearings and trials (except jury trials) but not small claims trials. So the small claims row's "2024-09 and the county's virtual page require a written request and the court's approval" is right.

**Calendar: my own model** (`.../dolores-r2/tools/cal.py`), written before I opened `dolores/calc/`.
- **Holidays:** C.R.S. 24-11-101(1), with a Sunday holiday moved to Monday under (2), plus Rule 306(a)(2)'s Columbus Day for counting.
- **Closures:** December 24, 2026; the 2027 Friday closures (June 18, December 24 and December 31); on the cautious reading, every Wednesday and Friday.
- **Range:** every open Monday, Tuesday and Thursday from December 7, 2026 through December 31, 2030.
- **Dated results, all right:**
  - 7 days back from Monday, January 25, 2027: Thursday, January 14 (the other reading gives Friday, January 15).
  - 7 days back from Monday, October 18, 2027: Thursday, October 7. The seventh day before is Columbus Day, October 11.
  - 7 days back from Thursday, December 31, 2026, and 14 days back from Thursday, January 7, 2027: Tuesday, December 22.
  - 15 days back from Monday, January 11, 2027: Tuesday, December 22, 2026.
  - A last day from December 23 to 27, 2026 goes back to December 22; one from January 1 to 3, 2027, to Thursday, December 31, 2026.
  - Forward, December 24 and 25 go to Monday, December 28, and January 1 to Monday, January 4.
  - Mailing under 13-40-112(4):
    - after December 22, 2026, by December 23;
    - after December 31, 2026, by January 4, 2027;
    - after June 17, December 23 and December 30, 2027, by the next day, Friday. If those Fridays count as holidays, the following Monday would also do. The row's course, to mail that day or by the Friday, is safe either way.
  - Every weekday the rows name.
- **Small claims, 15 days back (cautious reading):**
  - Monday trials: the Thursday 18 days before (179, counting the four Columbus Day Mondays: October 11, 2027, October 9, 2028, October 8, 2029 and October 14, 2030), or the Tuesday 20 days before (8: December 14, 2026; January 11, 2027; November 29 and December 13, 2027; December 11, 2028; December 10, 2029; July 22 and December 16, 2030).
  - Tuesday trials: the Monday 15 days before (180), or the Thursday 19 days before (29).
  - Thursday trials: the Tuesday 16 days before (201), or the Monday 17 days before (4: July 20, 2028; July 5, 2029; January 10 and 17, 2030).
  - **The row's three weekday rules with their exceptions give the count-back day for every trial, never a closed day: 0 mismatches.**
- **Compared with `dolores/calc/dolores-calendar.out` afterwards:** every dated line and all three tallies agree.
- **Closure continuance (finding 1):** for a closure on a Monday, the next open day is Tuesday (a full day). After a Tuesday closure it is Thursday (a half day), and after a Thursday closure, Monday. For example, closures on March 8, 9 and 11, 2027 continue to March 9, March 11 and March 15.

**Word diffs against the VERIFIED source rows** in `court-rules-CO.csv`, rule and quote:
- **Sheriff service and writ rows (against Custer's):** only Custer → Dolores, 11th → 22nd, "directives" → "orders", the pointers, and the Quick Links piece.
- **Mediation (against Montezuma's):** only the county name.
- **Self-help (against Montezuma's):** only the coordinator facts (Amy Harris, the 7:30 a.m. hours, the Dove Creek line), the pointer to the Montezuma row and the facilitator's hours. All are verbatim from the Dolores county page and the Judges and Staff page.
- **Clerk (against Montezuma's) and remote (against Montezuma's):** only the court facts, the 2026-02 and 2010-04 sentences, the collections sentence, the Dove Creek course and the rooms and codes (Courtroom A, Tarrin, 2590 406 3173; Courtroom 2, Plewe, 2598 397 5243).
- **Closures, returns and small claims (against Custer's):** only the court facts, the 16-05 and fax material replaced by 24-11-110 alone and the Cortez fallback, the Thursday 11:30 a.m. sentences, round 1's insertion, and the remote and recordings sentences. All of Custer's round 1-3 fixes are present.

**Clerk and process notes.** No row sends the landlord to the clerk with questions. The phone numbers given are for filing, paying, reconnecting after a disconnection, the coordinator (forms and procedure) and asking when she is in Dove Creek. No research notes are in a `rule` or `quote` field.

## crt-co-dolores-closures: SERIOUS (finding 1)
**What's wrong.** Round 1's inserted course reads: "if another closure (a weather closure, say) falls on the day of your return or hearing and the court's papers don't reset it, 24-11-110 continues it to the 'next succeeding full business day', and whether a Thursday, when the courthouse closes at 11:30 a.m., is a full business day is for the courts, so be at the courthouse at its original time on the next Thursday if that time is before 11:30 a.m., and if the court doesn't sit then (or the time is later), on the next Monday or Tuesday it is open".

The Thursday question arises only when the next open day is a Thursday, which is after a Tuesday closure. But the course sends the landlord to "the next Thursday" whatever day the closure fell on:
- **Monday closure.** The next succeeding full business day is Tuesday (7:30 a.m. to 4:00 p.m.). Read as written, the course skips it. A landlord who follows it misses the continued return or hearing. A plaintiff who misses the return risks dismissal, and in a money case or small claims trial, losing the setting.
- **Thursday closure.** The course points to the Thursday a week later. The next full business day is the Monday.

Round 1 proposed this text, so round 1 introduced the error.

Replace (rule):
> so be at the courthouse at its original time on the next Thursday if that time is before 11:30 a.m., and if the court doesn't sit then (or the time is later), on the next Monday or Tuesday it is open;

with:
> so be at the courthouse at its original time on the next day it is open, and if that day is a Thursday, be there that Thursday if the original time is before 11:30 a.m., and if the court doesn't sit then (or the time is later), on the next Monday or Tuesday it is open;

(The old text occurs once in its field and once in the file. No quoted passage changes.)

**Everything else in the row is right:**
- the hours, and the reading of Thursday as an open day;
- the December 24, 2026 closure and December 31 non-closure;
- the 24-11-101(1) appointment exception;
- the "for the courts" width for the weekly Wednesday and Friday closure;
- the count-back course with the Columbus Day and Martin Luther King Jr. Day examples;
- the December 2026 ranges;
- the mailing course;
- the 2027 Friday sentences;
- the December 24, 2026 continuance to Monday, December 28;
- the Cortez fallback.

## crt-co-dolores-courthouse-security: OK (round 1's edit)
The new wording matches the scan. The screening sentence (page 1) and the weapons ban (page 2) name the Cortez facility and "the Montezuma County Combined Courts building". The permit sentence names none. So the order's reach in Dove Creek is "for the courts", and the course (follow it there) is the cautious one. The sentence that follows, "no Dolores page or order publishes a security notice, screening or a weapons rule for that building", is still accurate: no order names the Dove Creek building. The statute sentences are word for word the VERIFIED Custer row's, and 18-12-105.3 and 114.5 are verbatim. 2018-04 and 2019-01 are stated at the right width. The contacts' "written for the Cortez building" remains accurate.

## crt-co-dolores-clerk-filing: OK
These all match the pages:
- the address, box, phone, fax, email, clerk and judge;
- the hours and the ended temporary schedule ("Current Hours to Resume March 9, 2026");
- the payment line, payment types and mailing address.

2026-02's Cortez bullet and 2010-04's sentence match the scans. 2010-04 is read at its own width: district court cases, 2010. The e-filing pieces are verbatim, and the fee-waiver question is "for the courts" with a safe course.

The course is safe:
- a new eviction at the Dove Creek counter;
- a mailed money or small claims complaint;
- Cortez only as a same-day fallback for a later paper, keeping the file-stamped copy and following the court's papers;
- no fax or email.

## crt-co-dolores-returns-not-published: OK
- No return day is published.
- The officer facts are right, including Tarrin's two posts.
- The statute and rule pieces are verbatim.
- Both examples are right: January 25, 2027 → January 14; December 31, 2026 → December 22.
- The clause order, "this matters for a return set on another day, and when that day is itself a holiday or closure: ...", reads correctly. Custer's round 2 point is already handled.

## crt-co-dolores-remote: OK
- The virtual page's prior-approval sentence, the rooms and codes, and the county page's 48-hour line are verbatim.
- 2024-09 paragraph E's eviction exception is read correctly.
- The statute controls in residential county court evictions, as in the VERIFIED Montezuma row.
- The disconnection call is for reconnecting only.

## crt-co-dolores-self-help: OK
- Amy Harris is on both Dolores pages (amelia.harris, 970-565-1328), with the 7:30 a.m. hours and "In Cortez - please call for times and availability in Dove Creek".
- The Maestas difference is pointed to at the right width.
- The facilitator, the Collections Investigator and the Important Links are verbatim.

## crt-co-dolores-mediation-not-published: OK
The text is the VERIFIED Montezuma row's with only the county name changed. 2023-05 is post-decree only. The county page links only Find a Mediator.

## crt-co-dolores-sheriff-service-not-published and crt-co-dolores-sheriff-writ-not-published: OK
These are the VERIFIED Custer rows with only the county names, district, "orders" and pointers changed. No fetched Dolores page links a sheriff, and the Quick Links piece shows none. The open questions are "for the courts" with cautious courses.

## crt-co-dolores-sc-not-published: OK
- The court facts, the filing place and hours, and the remote sentence are right (2024-09 paragraph E doesn't list small claims, so a written request is required). The recordings sentence is 13-6-410 alone.
- The venue course and the 15-day course with every exception, including the January 11, 2027 example, are right.
- The tallies in the notes match my model exactly.

## Contacts
I checked all 6 against the county, location, Judges and Staff, virtual and Collections pages, the announcement, and 2010-04 and 2026-02. These all match, with each fact found on the page the contact cites:
- the addresses, box, phones, fax, emails and meeting codes;
- the hours and the December 24, 2026 closure;
- the officers and their divisions;
- the payment details;
- the district clerk row's 2010-04 and 2026-02 sentences.

The small claims contact's count summary names Monday and Thursday trials but not the Tuesday exception. That is the same wording as the merged Custer contact, and it points to the row, which states every case. It is not a finding.

No edits.

## Leads (not findings)
- The decision log's "Dolores: round 1 applied" summary repeats the "next Thursday" course. After this edit is applied, the summary should say "the next day it is open (a Thursday only after a Tuesday closure)".
- Round 1's lead on county court e-filing timing (whether Rule 121 § 1-26(5)'s 11:59 p.m. cutoff applies in county court) and the drafter's leads still stand: the Dolores sheriff in Chrome, and the "later unit" wording in the 22nd JD queue line, `crt-co-22jd-which-orders-govern` and the Montezuma district contacts.
