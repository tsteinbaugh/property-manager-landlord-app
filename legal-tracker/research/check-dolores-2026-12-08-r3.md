# Independent check, round 3 (final): Dolores County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-dolores.csv` (10 rows, all NEEDS_REVIEW): 9 rows for Dolores County Court (two of them statute-only sheriff rows) and 1 for its Small Claims Division. I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/dolores/CONTACTS-PROPOSED.csv`.

I checked on 2026-12-08 from disk only, after round 1's two edits and round 2's one edit were applied. I didn't draft the rows or do rounds 1 or 2. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I read:
- every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`) and every contact whole;
- `docs/court-research.md`;
- the decision log's three Dolores sections (drafting, round 1 applied, round 2 applied);
- `check-dolores-2026-12-08-r1.md` and `-r2.md`, and `check-custer-2026-12-08-r3.md` for the format.

I wrote my own quote checker and calendar model before opening `dolores/calc/`. I didn't open `dolores-calendar.py`, `build-dolores-staging.py`, `dolores-rows.py`, `dolores-qcheck.py`, the drafter's negatives or either earlier round's scripts.

**Counts: 10 checked. OK 10, MINOR 0, SERIOUS 0. A clean round:** no staging edits and no contact edits. Every date, tally and course the rows state is right.

| Row | Result |
|---|---|
| crt-co-dolores-clerk-filing | OK |
| crt-co-dolores-closures | OK (round 1 and 2 edits checked) |
| crt-co-dolores-returns-not-published | OK |
| crt-co-dolores-remote | OK |
| crt-co-dolores-self-help | OK |
| crt-co-dolores-mediation-not-published | OK |
| crt-co-dolores-courthouse-security | OK (round 1 edit checked) |
| crt-co-dolores-sheriff-service-not-published | OK |
| crt-co-dolores-sheriff-writ-not-published | OK |
| crt-co-dolores-sc-not-published | OK |

**Did rounds 1 and 2 add an error?** No. All three edits are in the current text word for word. Round 2's fix to the closures row's course for other closures is right after a closure on each open weekday, including when the next open day is a holiday (below). Round 1's security wording matches the scan. No stale "next Thursday" or "by its words" wording is left in any row, and each row's notes record rounds 1 and 2.

## What I did

**Quotes.** I used my own script (`python3 -I`, paths as arguments): `/tmp/claude-1000/s/247620952700/scratchpad/dolores-r3/tools/qc.py`.
- **Normalization:** NFKC; curly quotes and dashes folded; soft hyphens, zero-width characters, BOMs, no-break spaces and form feeds handled; whitespace collapsed; a space before closing punctuation dropped. HTML stripped by my own regex (comments, scripts and styles first). Each quote split on `[...]`. Each piece tried as is, with a line-break hyphen joined, and with the hyphen kept.
- **Sources:** every `dolores/*.html`; the Montezuma unit's OCR of 2026-02 (media-20011), 2010-04 (14210), 2024-09 (16287), 2018-03 (5708), 2018-04 (5514), 2019-01 (14207) and 2023-05 (14202); `montezuma/montezuma-county.html`; `eagle/txt/e-filing-non-attorneys.txt`; every `rules/lexis/` file, cut at its first "Annotations"/"ANNOTATION" line; C.R.S. 2026 titles 13, 18, 24, 30 and 38, with each ANNOTATION block cut to the next section, part or article heading.
- **Results:** 186/186 pieces found, 0 missing. Every piece about a Dolores court fact is found in a Dolores file. The pieces found only outside Dolores files are the ones the rows attribute there: the 22nd JD orders (Montezuma OCR), the Cortez hours (the Montezuma county page) and the statewide e-filing page.
- **Single-quoted passages in `rule`:** 49 (my regex skips those with an apostrophe inside), all in their row's own quote. This includes round 1's 'next succeeding full business day' and 'to enter a court facility with any weapon'.
- **Planted negatives: 45 near misses, all caught,** each with its unaltered control found first. My own list is in `.../dolores-r3/neg.txt`. It aims hardest at the round 1 and 2 text and the facts the courses rest on:
  - 24-11-110's "next succeeding business day" (without "full"); "closed for part of the day";
  - 2018-03 for a "Dolores County" building and for 409 N. Main in Dove Creek; the permit sentence reversed;
  - 2026-02's "will accept" and "at any time"; 2010-04 for "County Court" cases;
  - Thursday to 1:30; Wednesday open; a March 16 resumption; "Closed until further notice";
  - P.O. Box 519; a transposed fax; Martinez; Maestas in Dove Creek; Cortez and Dove Creek swapped; Bueno-Valdes;
  - "Cash accepted by mail"; 7:30-4:00 Dolores payments; "can E-File" with a fee waiver;
  - the 22nd JD closing at noon; all courts closed December 24 "for Christmas"; Juneteenth observed June 21, 2027; Veterans Day on Friday, November 12, 2027;
  - a Sunday holiday moved to "the Friday before"; Columbus Day on the first Monday; Rule 306(a)(2) naming part-day closures; "business days" excluding court closures;
  - five days in 13-40-111(1); ten days in 112(3); virtual appearance allowed without approval; transposed Courtroom A and Courtroom 2 codes; 72 hours;
  - 2023-05 retitled for evictions; food "permitted"; a class 2 misdemeanor for vehicle storage; an "unlocked" glove compartment;
  - a 45-day writ; cooking utensils dropped from 38-20-102(3)(a); ten days in 38-20-116; five days in Rule 504(c); a recording that "shall not" satisfy 13-6-410; a "Sheriff Civil Process" quick link.
  
  The two annotation-only pieces (title 13's "An actual appearance always cures a" and title 30's "This section is penal and must be") are each in the raw file once and not found after the cut.

**Page images** (where the rows rely on OCR, and the text behind the round 1 and 2 edits):
- 2026-02, page 2: "Montezuma County can accept Dolores County filings if the Dolores County Court is closed" is a bullet in the rejection table, under reason 2's list.
- 2018-03, page 2: "No person other than as exempted below, may enter the Montezuma County Combined Courts building with any type of weapon." The next paragraph, "Possession of a concealed weapons permit does not give the possessor any right to enter a court facility with any weapon.", names no building. Round 1's wording is right.
- 2010-04 (Administrative Order 2010-004, October 2010): Dolores County District Court filings are e-filed or filed at 409 North Main, and "will not be accepted at the Montezuma District Court location in Cortez, Colorado." The clerk row and the district clerk contact state it at that width.

**Calendar: my own model** (`.../dolores-r3/tools/cal.py`, `sc.py`), written before I opened `dolores/calc/`.
- **Holidays:** C.R.S. 24-11-101(1), with a Sunday holiday moved to Monday under (2). A Saturday holiday is observed the Friday before, as the Judicial Branch's 2027 list shows (June 18, December 24 and December 31, 2027). Rule 306(a)(2)'s Columbus Day (the second Monday in October) is added for counting only. The courthouse is open that day.
- **Closures:** December 24, 2026; on the cautious reading, every Wednesday and Friday. Thursday counts as open until 11:30 a.m., but not as a full business day.
- **Range:** every open Monday, Tuesday and Thursday from December 7, 2026 through December 31, 2030.
- **Dated results, all as the rows state:**
  - 7 days back from Monday, January 25, 2027: Thursday, January 14 (Friday, January 15 on the other reading).
  - 7 days back from Monday, October 18, 2027: Thursday, October 7.
  - 7 days back from Thursday, December 31, 2026, and 14 days back from Thursday, January 7, 2027: Tuesday, December 22.
  - 15 days back from Monday, January 11, 2027: Tuesday, December 22, 2026.
  - A last day from December 23 to 27, 2026 goes back to December 22. One from January 1 to 3, 2027 goes back to Thursday, December 31, 2026.
  - Forward, December 24 and 25 go to Monday, December 28, and January 1 to Monday, January 4.
  - December 24, 2026's next full business day is Monday, December 28.
  - Mailing under 13-40-112(4): after December 22, 2026, by December 23; after December 31, 2026, by January 4, 2027; after June 17, December 23 and December 30, 2027, that day or the Friday.
- **Small claims, 15 days back:**
  - Monday trials: 18 days back (179) or 20 (8).
  - Tuesday trials: 15 days back (180) or 19 (29).
  - Thursday trials: 16 days back (201) or 17 (4).
  
  I ran the row's three weekday rules with their exceptions against every trial day: 0 mismatches, never a closed day.
- **Compared with `dolores/calc/dolores-calendar.out` afterwards:** every dated line and all three tallies agree.

**The closures row's course for other closures (rounds 1 and 2), tested.** A closure on each open weekday from December 7, 2026 through 2030, with my model's next open day and next full business day (Monday or Tuesday):

| Closure on | Next open day | Next full business day | Cases | The row's course gives |
|---|---|---|---|---|
| Monday | Tuesday | Tuesday | 183 | Tuesday, original time: right |
| Monday (Tuesday a holiday) | Thursday | the following Monday | 4 | Thursday if before 11:30 a.m., else or if no sitting the Monday: covers both readings |
| Tuesday | Thursday | Monday | 176 | Thursday if before 11:30 a.m., else or if no sitting the Monday: covers both readings |
| Tuesday (Monday after a holiday) | Thursday | the following Tuesday | 26 | Thursday, else "the next Monday or Tuesday it is open", the Tuesday: right |
| Tuesday (Thursday a holiday) | Monday | Monday | 7 | Monday: right |
| Thursday | Monday | Monday | 179 | Monday: right |
| Thursday (Monday a holiday) | Tuesday | Tuesday | 26 | Tuesday: right |

Examples:
- Closures on March 8, 9 and 11, 2027 go to March 9, March 11 (else March 15) and March 15.
- A closure on Tuesday, November 9, 2027 goes to Monday, November 15 (Veterans Day is Thursday, November 11).
- A closure on Thursday, May 27, 2027 goes to Tuesday, June 1 (Memorial Day).
- A closure on Tuesday, December 21, 2027 goes to Thursday, December 23 (else Monday, December 27).

The course never sends the landlord past the earliest day 24-11-110 could continue the case to, on either reading of Thursday. "Unless the court's papers set another date" and "watch the mail for the new date" keep the court's own reset first. A court that sat on a Thursday afternoon after a closure would be outside every published hour, so sending the landlord to the next Monday or Tuesday for a later original time is the reasonable course. 24-11-101(2)'s different continuance for a return that falls on a legal holiday ("the next succeeding day") isn't engaged: December 24, 2026 is a closure, not a legal holiday, and the row says so.

**Statutes re-read for this round:**
- C.R.S. 24-11-101(1)-(2) and 24-11-110 (title 24, 2026 text);
- 13-40-113.5(1)(a), (b), (e) and (2), which cover the 48-hour discretion, free service of a tenant's paper filing, and the in-person reset "no later than one week after", read as "within about a week" in the remote row;
- C.R.C.P. 306(a) (Lexis, rule text).

All are stated at their width.

**Pages.** I checked the hours, the temporary schedule, "Closed for State Holidays.", "Operating as normal", the Highlights and Quick Links (no sheriff), and the officers, rooms and codes against the county, location, Judges and Staff, virtual and Collections pages. Plewe and Furse are both listed at 970-565-1111, as the district clerk contact says. The December announcement and the 2027 holiday list match the rows.

**Clerk and process notes.** No row sends the landlord to the clerk or the court with questions about practice. The numbers given are for filing, paying, reconnecting after a disconnection, the coordinator (forms and procedure) and asking when she is in Dove Creek. No research or process notes are in a `rule` or `quote` field.

## Rows

- **clerk-filing: OK.** The court facts, hours and payment lines are verbatim. 2026-02's Cortez bullet is read as allowing, not requiring, and 2010-04 at its own width (district cases, 2010). The fee-waiver e-filing question is "for the courts", with a safe course (counter or mail). There is no fax or email route.
- **closures: OK.** It covers:
  - the hours, and Thursday read as an open day;
  - the December 24, 2026 closure and no December 31 closure for the 22nd JD;
  - the 24-11-101(1) appointment exception;
  - Wednesday and Friday "for the courts", with a course that is safe on both readings;
  - the count-back course with its Columbus Day and Martin Luther King Jr. Day examples;
  - the December 2026 ranges;
  - the mailing course and the 2027 Friday sentences;
  - the December 28, 2026 continuance;
  - the course for other closures (table above);
  - the Cortez fallback.
  
  The rule above (24-11-110, Rule 306) is quoted and controls throughout.
- **returns-not-published: OK.** No return day is published. The officers are right, the statute and rule pieces are verbatim, and both examples are right.
- **remote: OK.** The page's prior approval and the 48-hour motion are quoted, and so is the statute. 13-40-113.5 controls in residential county court evictions. 2024-09's eviction exception is read correctly.
- **self-help: OK.** Amy Harris appears on both Dolores pages. The Maestas difference is pointed to at the right width. The help offered is forms and procedure only.
- **mediation-not-published: OK.** This is the VERIFIED Montezuma text with the county changed. 2023-05 is post-decree only.
- **courthouse-security: OK.** 2018-03's reach in Dove Creek is "for the courts" (matches the scan), with the cautious course. 2018-04 and 2019-01 are stated at their width. The statute sentences are verbatim.
- **sheriff-service and sheriff-writ: OK.** These are the VERIFIED Custer rows with the county, district, "orders" and pointers changed. No fetched Dolores page links a sheriff. The open questions are "for the courts", with cautious courses.
- **sc-not-published: OK.** It covers:
  - the filing place and hours;
  - the remote sentence (2024-09 paragraph E doesn't list small claims);
  - the recordings sentence;
  - venue, with the cautious course for 13-6-411.5(2);
  - the 15-day course, whose tallies and exceptions match my model.

## Contacts
I checked all 6 against the pages and orders they cite. The addresses, box, phones, fax, emails, meeting codes, hours, the December 24, 2026 closure, the officers and divisions, the payment details and the 2010-04 and 2026-02 sentences all match. The small claims contact's short count summary leaves out the Tuesday-trial case; as round 2 noted, it points to the row, which has every case. Not a finding. No edits.

## Leads (not findings)
- Round 1's lead stands: does county court e-filing carry Rule 121 § 1-26(5)'s 11:59 p.m. same-day cutoff? If it does, an e-filing course could be added for a Thursday-afternoon paper.
- The drafter's leads stand: the Dolores sheriff's pages in Chrome; the "later unit" wording in the 22nd JD queue line, `crt-co-22jd-which-orders-govern` and the Montezuma district contacts; and later December 24ths that fall on a Monday, Tuesday or Thursday.
