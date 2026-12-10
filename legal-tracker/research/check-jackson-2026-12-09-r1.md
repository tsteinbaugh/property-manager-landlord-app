# Independent check, round 1: Jackson County Court and its Small Claims Division (2026-12-09)

Checked: `legal-tracker/research/staging/court-jackson.csv` (9 rows, NEEDS_REVIEW; LF; SHA-256 3de7ed4e730bc38ca5aba4b98ae2313f736ba6712aadc1b1ec4880c18f6cbd96) and `~/court-corpus-build/CO/courts/jackson/CONTACTS-PROPOSED.csv` (6 contacts; LF; SHA-256 4bc7ced011945c7e2cdb51d0ccba24e09580198348bcbc816bcad01371362395). I didn't draft these rows. I used no Chrome and fetched nothing. I built my own quote checker and calendar model in `/tmp/claude-1000/s/073765674145/scratchpad/jk/tools/` before opening `jackson/calc/` or the drafter's `tools/jackson-*`.

**Counts:** 9 rows checked: 6 OK, 3 MINOR, 0 SERIOUS. 6 contacts checked: 5 OK, 1 MINOR. 5 findings, all minor. **This round isn't clean.** Every stated date, count and tally matches my model. No stated date changes; finding 1 adds two continuance examples.

| Row | Result |
|---|---|
| crt-co-jackson-clerk-filing | MINOR (finding 4) |
| crt-co-jackson-closures | MINOR (finding 1) |
| crt-co-jackson-civil-returns | MINOR (findings 2, 3) |
| crt-co-jackson-remote | OK |
| crt-co-jackson-self-help | OK |
| crt-co-jackson-mediation | OK |
| crt-co-jackson-sheriff-service-not-published | OK |
| crt-co-jackson-sheriff-writ-not-published | OK |
| crt-co-jackson-sc-not-published | OK |
| Contacts: Jackson County Court clerk | MINOR (finding 5) |
| Contacts: self_help, courthouse, Small Claims Division clerk, district clerk, district courthouse | OK |

## Findings

1. **MINOR (closest to serious), closures (`rule`, `notes`): the continuance step misses the day the matter stands continued to around the noon closings, on readings of 24-11-110 that the saved text leaves open.**
   - **What the step says:** after a closed day, be there at the original time on "the next weekday other than a Friday that isn't a legal holiday or a posted closure (... and so do the first Thursday in May and a December 24 or 31 in a year whose closures aren't posted)"; go on to the next such weekday only "if the court is closed that day too, or it is the first Thursday in May and the matter isn't heard"; then the next full-hours Tuesday.
   - **Problem 1, the 2026 noon closings:** read naturally, "a posted closure" includes Thursday, December 24 and Thursday, December 31, 2026, which the row calls "the December 24 noon closing" throughout. The step then skips them. Suppose the court turns out to be closed on Wednesday, December 23 (or 30), 2026, a weather closure in Walden in late December. On the drafter's own readings (A) "any day the office is open" and (C) "a day the office is open at that time" (for a 9:00 or 11:00 a.m. matter), 24-11-110 continues the matter to Thursday, December 24 (or 31) in the morning. The step's first day is Monday, December 28, 2026 (or January 4, 2027). The drafter's model (`jackson-calendar.py`, `course_skip`) attends the 2026 noon closings, so it reports 0 misses. The text doesn't say to attend them.
   - **Problem 2, a fourth reading:** "next succeeding full business day" most literally means a day the office keeps its full hours, not a day it closes early. On that reading a Monday, Wednesday or Thursday (9:00 a.m. to 1:00 p.m., its regular hours) counts, but a noon closing doesn't. Then:
     - Wednesday, December 23, 2026 closed → Monday, December 28, 2026;
     - Thursday, December 20, 2029 closed (or a court-set Friday, December 21) → Wednesday, December 26, 2029;
     - Monday, December 23, 2030 closed → Thursday, December 26, 2030.
     
     The drafted step attends the noon-closing day (unposted in 2029 and 2030; explicitly attended), and goes on only "if the court is closed that day too". For a morning matter it isn't closed, so the landlord's next day is the full-hours Tuesday (January 8, 2030; January 7, 2031), and they miss the statute's day. The drafter's three readings leave this one out.
   - **Also:** "if the court is closed that day too, or it is the first Thursday in May ..." goes one step only. After a closure on Tuesday, May 4, 2027 and another on Wednesday, May 5, the step reaches Thursday, May 6 (the first Thursday in May), and stops there if the matter isn't heard. Reading (A) then puts it on Monday, May 10, and the step goes on only to Tuesday, May 11. The same happens in 2028, 2029 and 2030. The drafter's model chains past each closed day; the text should too.
   - **My test** (`cont.py`):
     - **Cases:** every weekday from December 7, 2026 through 2030 taken as the closed day, at 9:00 a.m., 11:00 a.m. and 2:00 p.m. Each was run with the first Thursday in May a legal holiday or not, the assumed noon closings happening or not, and the first day and the next Tuesday also closed or not.
     - **Readings:** "full business day" read four ways: any day open; a full-hours Tuesday; a day open at that time; a day open for its full posted hours, not closed early. Legal holidays go by 24-11-101(2) first.
     - **As drafted:** 203,904 cases.
       - Reading "posted closure" as including the 2026 noon closings: 192 misses (A), 128 (C) and 168 (the fourth reading).
       - Reading it as attending them, as the drafter's model does: 48 (A, the double-closure May cases), 32 (C) and 248 (fourth).
     - **With the edit:** 0 misses on every reading.
   - **Rating:** this is the same kind of gap as San Miguel round 1's finding 2 (a December 24 day the step reaches but doesn't go past when the matter isn't heard). That was rated minor. The 2016-7 instruction to call the court on the first business day after the closure would also bring most landlords to the right day. So I rate it minor, closest to serious; the 2026 dates are two weeks away.
   - Old (`rule`): `be at the courthouse at the original time on the next weekday other than a Friday that isn't a legal holiday or a posted closure (a Monday that is Columbus Day counts, since the courts are open that day, and so do the first Thursday in May and a December 24 or 31 in a year whose closures aren't posted); if the court is closed that day too, or it is the first Thursday in May and the matter isn't heard, also on the next such weekday after it;`
   - New: `be at the courthouse at the original time on the next weekday other than a Friday that isn't a legal holiday or an all-day closure (a Monday that is Columbus Day counts, since the courts are open that day, and so do the first Thursday in May, the noon closings on Thursday, December 24 and Thursday, December 31, 2026, and a December 24 or 31 in a year whose closures aren't posted); if the court is closed that day too, or the matter isn't heard that day and it is the first Thursday in May, a December 24 or a December 31, also on the next such weekday after it, and so on while each day you go to is one of these;`
   - Old (`rule`, the examples): `one set on Tuesday, July 4, 2028 to Wednesday, July 5, then Tuesday, July 11, 2028; each at the same time)`
   - New: `one set on Tuesday, July 4, 2028 to Wednesday, July 5, then Tuesday, July 11, 2028; one set on Wednesday, December 23, 2026, if the court turns out to be closed that day, to Thursday, December 24, then Monday, December 28 and Tuesday, December 29, 2026; one set on Thursday, December 20, 2029, if the court is closed that day, to Monday, December 24, then Wednesday, December 26, 2029 and Tuesday, January 8, 2030; each at the same time)`
   - **The existing examples are unchanged under the edit:**
     - January 18, 2027 → January 19;
     - Thanksgiving 2027 → November 29, then November 30;
     - July 4, 2028 → July 5, then July 11.
   - **Notes line** (insert before `Drafted 2026-12-09; no independent check yet.`): `Round 1 check (check-jackson-2026-12-09-r1.md): the continuance step now names the 2026 noon closings as days to attend and goes on past each noon closing, December 24 or 31, or first Thursday in May on which the matter isn't heard. As drafted, 'a posted closure' read as including the 2026 noon closings skipped Thursday, December 24 (or 31), 2026, the day 24-11-110 gives a matter from a closure on Wednesday, December 23 (or 30), 2026 if 'full business day' means any day the office is open or a day it is open at that time; and attending a noon closing without going on missed the reading that a day closed early isn't a 'full business day' (Monday, December 28, 2026; Wednesday, December 26, 2029; Thursday, December 26, 2030); the drafter's test attended the 2026 noon closings and didn't test that reading. The checker's test (every weekday December 7, 2026 through 2030 as the closed day, at 9:00 a.m., 11:00 a.m. and 2:00 p.m.; the first Thursday in May a legal holiday or not; the assumed noon closings happening or not; the first day and the next Tuesday also closed or not; 'full business day' read four ways: any day open, a full-hours Tuesday, a day open at that time, a day open for its full posted hours and not closed early) has 0 misses with the edit (203,904 cases). `
   - **Not changed:** the notes' existing sentence on the drafter's test ("read three ways ... (0 misses)") stays as the drafter's record; the new line corrects it.

2. **MINOR, civil-returns (`rule`): the National Day of Prayer parenthetical sends an unheard matter only to "the next day the court is open at that time".**
   - **Problem:** on the reading that the first Thursday in May is a legal holiday, 24-11-101(2) continues the matter to "the next succeeding day at the same time and place". That is the Friday, a day the courthouse is "CLOSED", so 24-11-110 carries it to the next full business day. On the reading that only a full-hours Tuesday is one, that is the Tuesday. For an 11:00 a.m. matter, "the next day the court is open at that time" is the Monday only.
   - **The fix:** the closures row's continuance step already covers that day: it attends the Monday and then the next full-hours Tuesday (finding 1's test covers the first Thursday in May as the closed day). Hinsdale's and San Miguel's returns rows tie this clause to the closures row the same way (San Miguel round 2, finding 1).
   - **How often:** rare, since it needs a court-set return on a Thursday.
   - Old: `but if a return or hearing is set on it, be there at the set time, and if it isn't heard that day, also at the same time on the next day the court is open at that time; co-rule-306-a-time-computation)`
   - New: `but if a return or hearing is set on it, be there at the set time, and if it isn't heard that day, go on as the continuance step in crt-co-jackson-closures describes, at the same time; co-rule-306-a-time-computation)`
   - **Notes:** covered by finding 3's line.

3. **MINOR, civil-returns (`rule`): posted County Court dates with none in the window.**
   - **Problem:** the fill-in step says "(if the county page posts County Court dates for that time, a posted date in the window)". It doesn't say what to do when posted dates exist but none falls 7 to 14 days after the summons issues. The 2026 list (24 Tuesdays) has gaps of 21 and 28 days, so this happens often: 83 of the 187 Monday-to-Thursday days from January 5 to December 8, 2026 that weren't legal holidays had no posted date in their window (the first, Monday, January 5, 2026: window January 12 to 19; posted dates January 6 and 27).
   - **Why it matters:** if a 2027 list is posted in the same pattern, a landlord or attorney filling in the return could put a posted date outside the window, which 13-40-111(1) forbids. The row's own rule is that the statute controls.
   - Old: `(if the county page posts County Court dates for that time, a posted date in the window)`
   - New: `(if the county page posts County Court dates for that time, a posted date in the window, and if none falls in it, the latest such Tuesday all the same, since the 7-to-14-day window in 13-40-111(1) controls)`
   - **Notes line** (insert before the drafting tail): `Round 1 check (check-jackson-2026-12-09-r1.md): a return or hearing set on the first Thursday in May and not heard goes on by the continuance step in crt-co-jackson-closures, not only to 'the next day the court is open at that time' (on the reading that the day is a legal holiday, 24-11-101(2) continues it to the Friday, a day the courthouse is closed, and 24-11-110 then to the next full business day, which on one reading is only the next Tuesday with its full hours); where posted County Court dates leave none in the window, the latest open Tuesday in it is used, since 13-40-111(1) controls (in 2026, 83 of the 187 Monday-to-Thursday days from January 5 to December 8 that weren't legal holidays had no posted date 7 to 14 days out, the first Monday, January 5, 2026). `

4. **MINOR, clerk-filing (`rule`, `notes`): the lunch closing is applied to Tuesdays only.**
   - **Problem:** the collections page lists Jackson in-person payments as "Monday-Friday: 8 a.m. - 5 p.m." and "Closed 12 - 1 p.m. for lunch", without naming a day. The course says "if you pay the fee in person on a Tuesday, not between noon and 1:00 p.m.". On a Monday, Wednesday or Thursday the courthouse is open 9:00 a.m. to 1:00 p.m., so noon to 1:00 p.m. is its last hour and inside the lunch closing too.
   - **The risk:** a landlord who arrives at 12:30 p.m. on a Wednesday to file and pay may find payments closed. The cautious course the row already chose (avoid the lunch hour) should apply every day.
   - Old (`rule`): `and if you pay the fee in person on a Tuesday, not between noon and 1:00 p.m., when the collections page closes in-person payments for lunch;`
   - New: `and if you pay the fee in person, not between noon and 1:00 p.m., when the collections page closes in-person payments for lunch (so before noon on a Monday, Wednesday or Thursday);`
   - Old (`notes`): `the course files and pays within the courthouse hours only, and avoids the lunch hour on a Tuesday. No page says whether the clerk's counter itself closes from noon to 1:00 p.m. on a Tuesday.`
   - New: `the course files and pays within the courthouse hours only, and avoids the lunch hour (noon to 1:00 p.m.) on every day. No page says whether the clerk's counter itself closes from noon to 1:00 p.m.`
   - **Notes line** (insert before the drafting tail): `Round 1 check (check-jackson-2026-12-09-r1.md): the collections page gives 'Closed 12 - 1 p.m. for lunch' under 'Monday-Friday', so in-person payments avoid noon to 1:00 p.m. on every day, which on a Monday, Wednesday or Thursday leaves 9:00 a.m. to noon (as drafted, only Tuesday). `

5. **MINOR, Jackson County Court clerk contact (`source_file`, `source_url`): the notes cite AO 2019-12 and AO 2022-7, which neither the contact's sources nor the row it points to (crt-co-jackson-clerk-filing) cite.**
   - The contact's notes say Larimer County Court judges may act on Jackson filings (AO 2019-12) and district judges may hear its county cases (AO 2022-7). Both are in `media-6422.pdf` and `media-6385.pdf`, cited only by the civil-returns and sc rows.
   - The test I used, as in San Miguel's rounds: every fact is in a file the contact's `source_file` lists, or in one the row it points to cites.
   - Old (`source_file`): `courts/jackson/media-6418.pdf ; courts/eagle/txt/e-filing-non-attorneys.txt`
   - New: `courts/jackson/media-6418.pdf ; courts/jackson/media-6422.pdf ; courts/jackson/media-6385.pdf ; courts/eagle/txt/e-filing-non-attorneys.txt`
   - Old (`source_url`): `https://www.coloradojudicial.gov/courts/trial-courts/collections-payments-d08 ; https://www.coloradojudicial.gov/e-filing-non-attorneys`
   - New: `https://www.coloradojudicial.gov/courts/trial-courts/collections-payments-d08 ; https://www.coloradojudicial.gov/media/6422 ; https://www.coloradojudicial.gov/media/6385 ; https://www.coloradojudicial.gov/e-filing-non-attorneys`
   - The URLs are the ones `jackson/SOURCES.txt` records.

## The drafter's questions

1. **Noon closings and "for the courts" (closures):**
   - **Counting back:** counting the 2026 noon closings, and the assumed Monday-to-Thursday December 24ths and 31sts in 2029 and 2030, as closed when counting back is the cautious course, at the right width. Every count-back example checks.
   - **"For the courts":** both points are genuinely open in the saved text:
     - Rule 306(a)(2) says "any other day except Saturday or Sunday when the court is closed", and nothing saved says whether a noon closing is such a day.
     - 24-11-110 says "next succeeding full business day", and nothing saved defines "full".
     - The announcement says only "will close at noon".
   - **The second point also affects the continuance step:** finding 1.
2. **Continuance (closures):**
   - The three examples are right: January 18, 2027 → January 19; November 25, 2027 → November 29, then 30; July 4, 2028 → July 5, then July 11.
   - The step meets 24-11-101(2) and 24-11-110 except as finding 1 describes.
3. **Civil returns:**
   - **"Civil returns" as including evictions:** a fair reading. The course follows the date on the issued summons and doesn't rely on that reading.
   - **The latest-open-Tuesday fill-in:** right, with finding 3's addition.
   - **The weekday advice:** Wednesday or Thursday; Tuesday with the server ready; not Monday. It is right whatever Tuesday the clerk chooses, because a Wednesday, Thursday or Monday window holds only one Tuesday.
   - **The counts all match my model:**
     - 809 filing days;
     - Tuesday 200/3/4;
     - Wednesday 200/2/1;
     - Thursday 194/3/1;
     - Monday 177/3/1;
     - 20 days with no return Tuesday;
     - 3 to 5 open days in any window, with 760 leaving only the issue day;
     - money appearances 203/2/2.
4. **Clerk-filing, payments:** the hours differences and the pay-by-phone number beside 2019-2's "The court does not accept any credit card payments by phone." are stated at the right width, and the course doesn't rely on paying by phone. The lunch hour is finding 4.
5. **Small claims, fifteen days counted back:**
   - Monday 18 (175) or 19 (12); Tuesday 15 (178) or 19 (31); Wednesday 15 (206), 16 (1) or 20 (2); Thursday 15 (203) or 16 (1).
   - The examples: January 11, 2027 → December 23, 2026; October 26, 2027 → October 7; January 8, 2030 → December 20, 2029; January 15, 2030 → December 27, 2029; January 9, 2030 → December 20, 2029.
   - All match.
6. **Mediation:** the width is right.
   - 2025-02 is captioned "EIGHTH JUDICIAL DISTRICT", names no county, and is on Jackson's listing.
   - The row says no Jackson page or order says whether the program takes Jackson cases, and makes taking part conditional on the court's papers.

## The other points checked

- **Part-time hours and Fridays:**
  - Every count back passes over every Friday.
  - A 1:00 p.m. day is never treated as closed when counting back. That's right: Rule 306(a)(2) is about a day the court is closed, and a Monday, Wednesday or Thursday is open.
  - Forward steps file by 1:00 p.m. (noon on December 24 and 31, 2026) on the last open day before the due day, and never rely on Rule 306(a)'s carry.
  - Mailing under 13-40-112(2), (4) ignores the Friday closing ("business days" exclude only Saturdays, Sundays and legal holidays; read in title 13).
  - The 2027 Friday closures' holiday status for the mailing is stated as for the courts, with the cautious course. That's right: 24-11-101(2) moves only a Sunday holiday.
- **Tuesday 11:00 a.m. returns:** the 11:00 a.m. time is inside every day's hours, so an 11:00 a.m. matter carried to a Monday, Wednesday or Thursday falls within that day's hours.
- **The AO 2022-7 judge-name point:** 2022-7 (October 4, 2022) names "Judge Chelsea Rengel" as the acting Jackson County Court judge. The Judges and Staff page lists Chelsea W. Ryan. The rows quote 2022-7 only for "all district court judges ... are authorized to hear county court cases in Larimer and Jackson Counties", and assert nothing about the name. That's right.
- **2019-12:** the order is titled for warrants and production of records, but its operative sentence reaches "any county court filings in Jackson County". The rows quote that sentence. Its date: "Dated this 10th day of June, 2019"; the listing says "(Amended June 10, 2019)".
- **Statutes and rules read in the saved text:**
  - **C.R.S.:** 24-11-101(1)-(2), including Frances Xavier Cabrini day, the first Monday in October, in the civil-returns list; 24-11-110; 13-40-111(1); 13-40-112(3), (4); 13-40-110(3.5); 13-6-501(5).
  - **C.R.C.P.:** 306(a)(1)-(2), with Columbus Day and "any other day except Saturday or Sunday when the court is closed".
  - Each is stated with its exceptions.
- **Facts against the saved pages:**
  - **County page:** the address, PO Box 308, 970-723-4363 and fax 970-723-4337; the hours and "except for State Holidays"; the 24 County Court dates (all Tuesdays, none a holiday; the stray ", ," quoted as it stands); the civil-returns lines on the county and location pages; the Highlights' Court Resource Center and Kathleen Madden lines.
  - **Judges and Staff page:**
    - Judge Ryan, "County Court Judge, Magistrate", Division 1, with the Magistrate heading empty;
    - Chief Judge Lammons, 5B; Judge Findley, 3A;
    - Utley, "Clerk of Court, Jury Commissioner, Probate Registrar";
    - Hong, "Court Executive, Local ADA Coordinator";
    - Heft and Lamb, 970-494-3581, with the Family Court Facilitator heading empty.
  - **Virtual page:** Courtroom 1, 2597 292 7695, 720-650-7664, "used for Judge Ryan and Judge Findley in Jackson County".
  - **Collections page:** 396 LaFever Street, Monday-Friday 8-5, the lunch closing, 970-494-3530, the payment types, "payable to Clerk of Courts", "(Cash not accepted by mail.)".
  - **Location page:** Monday-Friday 8-5 in-person pay; 08Collections@; the $7,500 and $25,000 limits.
  - **Announcement:** the 8th JD's noon closings on both Thursdays.
  - **2027 list:** including Frances Cabrini Day, October 4, 2027.
  - **Orders:**
    - 2016-7's rescheduling lines (II.A, II.B);
    - 2019-16's "all Larimer and Jackson County Court Civil filings" and paragraph 3;
    - 2025-06 (December 13, 2025);
    - 2025-02 (June 30, 2025);
    - amended 2023-1 (May 26, 2026) and its small claims audio exception.
  - **Overview:** "0.20 FTE", and the coordinator's phone and email.
- **Sheriff rows:** no saved Jackson HTML, text or PDF file mentions a sheriff (searched). A word diff against the VERIFIED Ouray sheriff rows shows only Jackson's names, the district, the pointers, and the removal of Ouray's "located in or near the courthouse" line.
- **Inherited rows:** a word diff of remote, mediation and small claims against their VERIFIED Ouray parents shows only Jackson's facts, the 8th JD orders, and the pointers. No `crt-co-ouray-` pointer remains. Every `crt-`/`co-` pointer in the 9 rows exists in `court-rules-CO.csv` or the staging file.
- **One subject per row; no research notes in landlord-facing fields:** both hold.
- **Contacts:**
  - Every fact is in a file the contact's `source_file` lists, or in one its pointed row cites, except finding 5.
  - The Small Claims Division clerk's Monday-trial line already has the "or earlier" exception, with January 11, 2027 → December 23, 2026 (the San Miguel round 2 lesson).
  - The district clerk's Lammons (5B) and Findley (3A) are on the Judges and Staff page.

## Dates, counts and tallies (my model; every one matches the rows and notes)

- **Model** (`cal.py`, `tally.py`, `tally2.py`, `cont.py`):
  - **Legal holidays:** 24-11-101(1), with (2)'s Sunday-to-Monday rule, Cabrini day included.
  - **Count-back extras:** Rule 306(a)(2)'s Columbus Day; the first Thursday in May; every Friday.
  - **Posted closures:** December 25, 2026; January 1, 2027; the 2027 list.
  - **Noon closings:** December 24 and 31, 2026 posted; December 24 and 31, 2029 (Mondays) and 2030 (Tuesdays) assumed.
- **Count-backs:**
  - Eviction returns:
    - January 25, 2027 → January 14;
    - October 18, 2027 → October 7;
    - December 31, 2026 → December 23;
    - January 7, 2027 → December 30, 2026;
    - July 11, 2028 → July 3;
    - December 31, 2029 → December 20;
    - January 8, 2030 → December 27, 2029;
    - December 31, 2030 → December 23.
  - Money appearances: July 18, 2028 → July 3; January 15, 2030 → December 27, 2029.
  - Small claims: as in question 5.
- **Forward and mailing:**
  - Papers due:
    - January 15, 2027 → January 14 at 1:00 p.m.;
    - December 25, 2026 or January 1, 2027 → noon on December 24 or 31;
    - November 25 or 26, 2027 → November 24;
    - June 18, 2027 → June 17.
  - Mailing after a filing:
    - December 23, 2026 → by December 24;
    - December 24, 2026 → by December 28;
    - December 31, 2026 → by January 4, 2027.
- **Window tallies:**
  - **Filing days:** 809 Monday-to-Thursday filing days, December 7, 2026 through 2030. The drafter left out the two 2026 noon Thursdays and kept the assumed 2029 and 2030 days; 811 with them.
  - **Latest return Tuesday:**
    - Tuesday filings 7 days (200), 6 (3), 0 (4);
    - Wednesday 6 (200), 5 (2), 1 (1);
    - Thursday 5 (194), 4 (3), 0 (1);
    - Monday 1 (177), 0 (3), none (1: Monday, December 31, 2029).
  - **No return Tuesday in the window:** 20 days. 2028: June 21, 22, 26. 2029: June 6, 7, 11; December 12, 13, 17, 18, 19, 20, 24. 2030: December 11, 12, 16, 17, 18, 19, 23.
  - **Any open day as the return:** 3 to 5 open days in every window; the earliest leaves only the issue day on 760.
  - **Money appearances on return Tuesdays:** 14 days (203), 15 (2: July 18, 2028; July 3, 2029), 19 (2: January 8 and 15, 2030).
- **2026 posted dates:**
  - 24, all Tuesdays, none a legal holiday.
  - None falls 7 to 14 days after any filing from December 9, 2026 (December 15 is 7 days after December 8).
  - 83 of 187 earlier filing days had none in the window (finding 3).
- **Continuance:** finding 1. The drafter's 50,976 = 1,062 weekdays × 3 times × 2 × 2 × 2 × 2.
- **The drafter's output:** after my model was built I opened `jackson/calc/jackson-calendar.out` and `tools/jackson-calendar.py`. The output agrees with every figure above. Its continuance model attends the 2026 noon closings and chains past closed days, which the drafted text doesn't say (finding 1).

## What I did

- **Read:**
  - `docs/court-research.md`;
  - the decision log's Jackson drafting section and the National Day of Prayer fix;
  - `check-san-miguel-2026-12-09-r1.md` and `-r2.md` (format, severity precedent);
  - all 9 rows and 6 contacts in full;
  - the VERIFIED Ouray parents, by word diff;
  - the merged Larimer self_help contact.
- **Sources:**
  - All 28 SHA-256 values in `jackson/SOURCES.txt` match.
  - Statutes from `~/local-corpus-build/CO/_state/statutes/crs2026-title-{13,18,24,30,38}.txt`; rules from `~/court-corpus-build/CO/rules/lexis/`; 36 U.S.C. 119 from `~/court-corpus-build/US/uscode-36-119/`; the statewide e-filing page from `eagle/txt/`.
- **Quote checker** (`qcheck.py`, `python3 -I`, paths as arguments):
  - **How it reads:** its own regex HTML stripping, `pdftotext` (layout and raw). It folds NFKC, quotes, dashes and whitespace, and tries line-break hyphens joined, kept, and kept without the space.
  - **Result:** 183/183 quote pieces found. 86/89 single-quoted passages in `rule` fields are found; the other 3 are possessive apostrophes my pattern mis-split, read by eye. The unfound passages in `notes` are the rows' own wording. All quoted passages in the contacts were found. The fixed copies pass the same checks.
  - **Planted near misses** (`neg.py`): 30, all caught. They include Friday hours, a 5:00 p.m. Tuesday, a noon Monday, 369 Lafever, PO Box 380, transposed phone and fax, an 11-12 lunch, card payments by phone, 9:00 civil returns, 11:00 traffic returns, 2027 dates, Thursday mornings, a 0.50 FTE judge, a transposed meeting code, $15,000 limits, a 3 p.m. or all-day 8th JD closure, Routt in 2019-12 and 2022-7, same-day rescheduling in 2016-7, "half business day" in 24-11-110, "open" in Rule 306(a)(2), five days in 13-40-111, a transposed pay-by-phone number, "Clerk of Court" for "Clerk of Courts", Lammons in Jackson's room, Columbus Day on the 2027 list, and Thanksgiving on November 18, 2027.
- **Guards:** I ran them in a scratch copy of the tree (`scripts/`, `lease-clause-library/`, `legal-tracker/research/`), with `fixed.csv` as the staging file and the fixed contacts appended to `court-contacts-CO.csv`. `check-court-research.py CO`: OK (151 courts, 958 rule rows). `check-court-contacts.py CO`: OK (399 rows).
- **Round trip:** both files round-trip byte for byte through the csv module (LF). Each old text above occurs once in its field. A field-by-field diff of `fixed.csv` against the staging file shows only the six fields named (clerk-filing, closures and civil-returns `rule` and `notes`).

## Passages edited (for Claude Code's rule 80 reads)

- **`crt-co-jackson-closures` `rule`:** the continuance step's first-day and go-on clauses, and the two new examples (finding 1). Read them against C.R.S. 24-11-110, 24-11-101(2), the December 2026 announcement's 8th JD line and the county page's hours. Plus `notes`.
- **`crt-co-jackson-civil-returns` `rule`:**
  - the National Day of Prayer parenthetical (finding 2): read against 24-11-101(1)-(2) and 24-11-110;
  - the fill-in step's posted-dates parenthetical (finding 3): read against C.R.S. 13-40-111(1) and the county page's Schedule Information.
  - Plus `notes`.
- **`crt-co-jackson-clerk-filing` `rule`:** the payment step (finding 4), against the Collections & Payments D08 page's Jackson entry. Plus `notes`.
- **Contacts:** the Jackson County Court clerk's `source_file` and `source_url` (finding 5).

## Leads (not findings)

- **Tallies in the notes:**
  - The civil-returns notes' "with the earliest, a Tuesday filing leaves 0 (203 ...)" leaves out 3 Tuesday filings whose earliest return Tuesday is the later one (6 days: June 27, 2028; June 12, 2029; December 24, 2030).
  - "15 on 2, 19 on 2 (July 18, 2028; January 15, 2030)" names one date of each pair.
  - The filing-day and small claims trial tallies leave out the two 2026 noon Thursdays but keep the 2029 and 2030 assumed ones. The calc output says so for filing days; the sc notes don't.
- **The closures row's "don't ask for a return or hearing on ..." list** doesn't name the first Thursday in May. The returns row and `co-rule-306-a-time-computation` do, so I left it.
- **Contacts:**
  - The courthouse, Small Claims Division and district contacts give the 2026 noon closings in `hours` without `closures-christmas-new-year.html` in `source_file`, as in the VERIFIED Ouray and San Miguel contacts.
  - The self_help contact's "201 LaPorte Ave, Suite 100" is the Larimer contact's address. The overview gives "201 Laporte Avenue" without the suite.
- **2019-2's date line is blank** ("SO ORDERED this ___ ,2019"). The listing dates it January 11, 2019.
- **Judge Rengel (2022-7) and Judge Ryan:** a recheck of the Judges and Staff page or a later order may settle whether they are the same person. No row needs it.
- **The statewide leads stand:**
  - mailing after a Wednesday filing before the first Thursday in May (San Miguel round 2);
  - the Jackson County Sheriff (Chrome);
  - 2027 County Court dates and any change to the hours (recheck).

## Fixed copy

- `/tmp/claude-1000/s/073765674145/scratchpad/jk/out/fixed.csv` (LF, SHA-256 13317f8362e77e95ea21652543edf3ca70ad94eb5fef3bf3419f0c91ecfb36f1).
- `/tmp/claude-1000/s/073765674145/scratchpad/jk/out/fixed-contacts.csv` (LF, SHA-256 45543c376436446b3ffd57f97a0c18af82af64c9fbdf66bb11f43f605026050c).
- Both are written by `/tmp/claude-1000/s/073765674145/scratchpad/jk/tools/apply.py`, which holds every edit's exact old and new text and refuses unless each old text occurs exactly once in its field. `last_checked` and `verification_status` are left for Claude Code.
