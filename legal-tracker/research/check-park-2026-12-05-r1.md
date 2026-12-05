# Independent check, round 1: Park County Court and its Small Claims Division (plus a targeted fix to crt-co-archuleta-closures)

Staging file: `legal-tracker/research/staging/court-park.csv` (10 rows, all NEEDS_REVIEW): 9 rows for Park County Court (two of them statute-only sheriff rows) and 1 for its Small Claims Division. No district rows: the `crt-co-11jd-*` rows are VERIFIED from the Fremont unit. I also checked the 7 proposed contacts in `~/court-corpus-build/CO/courts/park/CONTACTS-PROPOSED.csv` and, as Task B, the 2026-12-05 targeted fix to the VERIFIED `crt-co-archuleta-closures` in `court-rules-CO.csv`. I checked on 2026-12-05 from disk only: I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I didn't draft the rows. I read every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`), the drafter's "Park: drafting (2026-12-05)" section and the "Targeted fix: Archuleta closures" entry in `decision-log-CO.md`, and the Gilpin round 1-3 reports.

**Counts. Task A: 10 checked; OK 9, MINOR 1, SERIOUS 0** (1 staging edit; 1 contact edit). **Task B: 1 checked; MINOR 1, SERIOUS 0** (the changed sentences are right; 1 addition).

The findings:
- **Returns (MINOR).** The Thursday counts, the dated examples and the course are right (see question 1). One step lags behind the closures row. The mailing step is the general "by the next business day after filing", with no pointer to the December 23, 2026 filing, whose mailing is due December 24 even though the court is closed. Gilpin round 3 made the same fix to `crt-co-gilpin-returns-not-published`.
- **Closures (OK).** These are all right:
  - the forward days (December 28, January 4);
  - the count-back days through the adjacent weekends (December 24-27 back to December 23; January 1-3 back to December 31);
  - the December 23 filing's mailing by December 24, under C.R.S. 13-40-112(2), (4);
  - the 24-11-110 course for a return set on December 24 (be present at the original time on Monday, December 28, and go to the window).
  
  The Gilpin rounds' serious points are all handled.
- **Archuleta fix (MINOR).** The recomputed dates, the weekdays, the mailing sentence and the added quote pieces are right (15 of 15 pieces found). The course still lacks the 24-11-110 step for a return or hearing set on a closure day (the Gilpin round 1 point 2), which the Park and Gilpin rows now carry. It's a MINOR addition, not a fault in the changed sentences: Archuleta publishes no return day, and the clerk sets returns.
- **Log only, no row edit.** The drafter's "990 dates" doesn't match the drafter's own counts, which add up to 1,016 (Thursday 205, Friday 206, Monday 187, Tuesday 209, Wednesday 209). My own count gives the same per-weekday figures and the same 1,016. No row states the total.

What I did:
- **Quotes.** I used my own script (`python3 -I`, paths as arguments: `/tmp/claude-1000/s/688424418302/scratchpad/pchk/qc.py`).
  - **Normalization:** NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs, no-break spaces and form feeds handled; whitespace collapsed. Each quote was split on `[...]`, and each piece was tried three ways: as is, with a hyphen at a line break joined, and with that hyphen kept.
  - **Sources:**
    - the Park `txt/` pages (the two search pages left out);
    - the Chaffee and Fremont `txt/` copies (the 11th JD directives, 02-02, 07-03, 18-05, 16-04, the CLS memo, the Ask an Attorney flyer);
    - `eagle/txt/e-filing-non-attorneys.txt` and `grand/txt/holidays.txt`;
    - every `rules/lexis/` file, cut at "Annotations";
    - C.R.S. 2026 titles 13, 18, 24, 30 and 38, with page headers removed and each ANNOTATION block cut to the next section heading;
    - the `federal/` copies.
  - **Task A: all 212 pieces found, 0 missing.** The two pieces with "victim-survivor" match only with the line-break hyphen kept, and they're right as quoted.
  - **Task B: all 15 pieces of `crt-co-archuleta-closures` found** against `archuleta/txt/archuleta-county.txt`, the holidays page, Rule 306 and titles 13 and 24.
  - **Inside `rule`:** every passage in single quotes is in its row's own quote (machine-checked, both tasks).
  - **Planted negatives: 20, all caught:**
    - 5:00 p.m. courthouse hours; a December 31 closure;
    - Wednesday returns; 9:00 a.m. returns;
    - "same business day" in 16-05; 24-11-110 at "a different time and place"; Saturdays dropped from 13-40-112(4); the "second business day" mailing; Rule 306(a)(2) "when the court is open";
    - Christmas Eve on the 2027 list; Thanksgiving on November 18, 2027;
    - five days in 13-40-111(1); 21 days in Rule 312(a); "Brian Gray" in 16-04; a transposed Courtroom A code; P.O. Box 109; a transposed phone number; ten days in 13-40-112(3);
    - two annotation-only pieces (title 13's "An actual appearance always cures a", title 30's "This section is penal and must be"), each present once in the raw file and not found after the cut.
- **Thursday returns, recomputed independently** (`.../pchk/thu.py`). Every weekday the court is open from December 7, 2026 through December 31, 2030. For each one I took the latest Thursday in days 7-14 that isn't a 24-11-101 legal holiday (Sunday rule applied), a 2027 Judicial Branch closure, a Park closure (November 27 and December 24, 2026) or an assumed Friday closure before a later Saturday holiday. I then counted the seventh day before back under Rule 306(a) past weekends, holidays and closures. Columbus Day counts as a holiday for the counting but not as a filing-closed day.
  - **Results:** Thursday 7 (192), 6 (7), 0 (6); Friday 6 (193), 5 (7), none (6); Monday 3 (174), 2 (7), none (6); Tuesday 2 (195), 1 (7), none (7); Wednesday 1 (195), 0 (7), none (7). This matches the drafter's counts exactly.
  - **The 26 "none" dates and the six 0-day Thursdays** (December 10, 2026; October 28, 2027; November 9, 2028; November 8, 2029; June 20 and November 14, 2030) are the ones the log and notes list.
- **Dates and weekdays checked:**
  - 2026: Wednesday, December 23; Thursday, December 24 and 31; Friday, December 25; Saturday and Sunday, December 26-27; Monday, December 28.
  - 2027: Friday, January 1; Saturday and Sunday, January 2-3; Monday, January 4; Thursday, January 7; Monday, January 11; Friday, January 15; Saturday and Sunday, January 16-17; Monday, January 18 (third Monday); Tuesday, January 19; Friday, June 18, December 24 and December 31; Thursday, November 11 and November 25 (fourth Thursday).
- **Word diffs** against the VERIFIED source rows:
  - Gilpin sheriff service and writ: only the court names, "11th"/"directives" and the pointers changed.
  - Chaffee mediation: the listing sentence changed.
  - Chaffee courthouse security: the 02-02 conflict was replaced by the scope sentence, and the sign is quoted in capitals.
  - Chaffee small claims: the court facts, Fairplay and P.O. Box 190, and the December 24 closure example changed.
  - Chaffee returns: Monday became Thursday, and the holiday list, the Columbus Day sentence and the course were rewritten.
  
  Nothing else changed.
- **Page facts.** I checked these against the saved pages:
  - the county, location and Judges and Staff pages: address, P.O. Box 190, phone, fax, email, the hours "except for State Holidays", the closures, the return dates, Julie Akers x30205, Danica Turner x 30233, Lori Hale's counties (SRL coordinator for Chaffee, Custer and Park; facilitator for Chaffee and Park), Judge Green, no Magistrate entry, and Chief Judge Hunter;
  - the virtual page's codes, the bridge and the prior-approval sentence;
  - the Collections page (Park 8-5, Apple Pay, phone pay, no cash by mail, Collections Investigator 719-204-2205);
  - the Self-Help link titles;
  - the Virtual Pro Se flyer (heading "Second Thursday", dates first Thursdays, last December 3; Fairplay Library);
  - 02-02's text (Chaffee facility, Chaffee County Sheriff) and its Park tag on listing page 6;
  - the listing keyword scan (only 08-02, 16-05, 17-01, 18-03, 18-05, 02-02 and 19-01 bear on these topics, and all are accounted for in the rows or the VERIFIED district rows).
- **Clerk and process notes.** No row sends the landlord to the clerk with questions. The contacts given are for filing, payment, reconnecting a remote hearing, 16-05's rescheduling call (as an addition to being present) and coordinator help with forms. No process notes are in a `rule` or `quote` field.

## Answers to the drafter's questions
1. **Returns counts.** Yes, all of them:
   - **By filing weekday:** 7/6/3/2/1 days.
   - **The 0-day Thursdays:** six, the Thursday two weeks before a Thursday holiday or closure.
   - **The "no working Thursday" weeks:** Friday to Wednesday, 26 dates.
   - **December 10, 2026:** window December 17-24, with December 24 closed, so the return is December 17 and service is due December 10.
   - **December 17, 2026:** return December 31; the seventh day before is the closed December 24, so service is due Wednesday, December 23.
   
   The only slip is the log's "990" total, which should be 1,016. "File on a Thursday or Friday when you can", with the server ready the day the summons issues otherwise, is a sound course, safe under every reading. The court's papers control.
2. **Closures.** Right:
   - **Forward:** to December 28 and January 4.
   - **Backward:** to December 23 (last days December 24-27) and December 31 (January 1-3).
   - **The December 23 filing's mailing:** by December 24, at the right width. Under 13-40-112(4)'s text, December 24 is a business day; whether the closure changes that is left to the courts; and mailing by December 24 is safe under both readings.
   - **A return set on December 24:** "Be present Monday, December 28 at the original time" is right under 24-11-110. December 25 is a legal holiday and December 26-27 a weekend, so December 28 is the next full business day. 16-05's call stays as an addition.
3. **02-02.** Right. Its text is for "the Chaffee County Judicial Facility" and the Chaffee County Sheriff. The Park tag on the listing doesn't widen it, and 18-05 reaches every courthouse in the district.
4. **Self-help.** Right on all three points:
   - The memo's January-April 2026 Fairplay intake and the flyer's December 3 date are stated as ended or passed, with CLS's office number for tenants who ask about legal help.
   - Danica Turner's x 30233 (Judges and Staff page) beside the county page's main number is accurate.
   - Reporting the flyer's "Second Thursday" heading only in the notes is right.
5. **Mail filing.** Right. P.O. Box 190 is the county page's and location page's mailing address and the Collections page's mail-payment address. The Chaffee, Gilpin and Archuleta VERIFIED handling is the same, and a new eviction stays at the counter.

### crt-co-park-clerk-filing: OK
The address, box, phone, fax, email (given for "general questions"), Julie Akers x30205, hours, closures, Collections details (8-5, Apple Pay, phone pay, "Cash not accepted by mail."), the Collections Investigator, the county page's e-filing line, the statewide e-filing lines, 07-03's scope and 13-40-112(2), 113.5(1)(b), (e) all match. The fee-waiver question is "for the courts" with a safe course. The new-eviction counter filing and the P.O. Box 190 mail route for money and small claims cases are right. The December 24 exception is stated.

### crt-co-park-closures: OK
Everything is as stated in question 2. The 2027 list (Thursdays November 11 and 25; Fridays June 18, December 24 and 31) and the 16-05 pieces match. The 24-11-101(1) appointment exception is kept. The course is safe under every reading. It carries both Gilpin lessons: the weekend count-back past a closure under Rule 306(a)(1), and being present on the 24-11-110 continued day rather than only phoning. It also carries the Archuleta mailing lesson (mail by December 24, since 13-40-112(4) excludes only weekends and legal holidays). The notes' statement that a December 31 filing's mailing is due Monday, January 4, 2027 is right.

### crt-co-park-returns: MINOR (the mailing step needs the pointer for a December 23, 2026 filing)
The facts, the counts, both dated examples, the statute and rule pieces (13-6-501(5), 13-40-110(3.5), 111(1), 112(1)-(3), 113(4)(a), 24-11-101(1)-(2), 24-11-110, C.R.C.P. 303.1(b), 304(b)(2), (c), 306(a), 312(a), 355(a)-(b)) and the course are right. Leaving out the Columbus Day sentence is right too, since no 7- or 14-day count back from a Thursday lands on a Monday. The mailing step is the general one:

Replace (rule):
> mail the summons and complaint first-class yourself by the next business day after filing;

with:
> mail the summons and complaint first-class yourself by the next business day after filing (if you file on Wednesday, December 23, 2026, by Thursday, December 24, even though the court is closed that day, crt-co-park-closures);

(The old text occurs once in this row's `rule` and once in the file. The new text adds no single-quoted passage.)

### crt-co-park-remote: OK
These match the pages: the prior-approval sentence, the Courtroom A, B and CPDV codes and officers, the bridge 720-650-7664, the livestream warning, the county page's "directed by the court to participate remotely", the technical-difficulties line and the recording prohibition. Below "Where these don't mesh", the row is the VERIFIED Chaffee text, with the statute controlling in residential county court evictions. The disconnection call is for reconnecting, not a referral with questions.

### crt-co-park-self-help: OK
See question 4. The Ask an Attorney and memo pieces, Lori Hale's counties and extension, and the Self-Help link titles match. The course sends the landlord to the coordinator for forms and procedure and to an attorney for legal questions.

### crt-co-park-mediation-not-published: OK
Park's listing (64 distinct titles across 73 entries) has no civil mediation order. The county and Self-Help pages link only Find a Mediator. The 13-40-110(1)(a), (d) text is the VERIFIED Chaffee wording, and every piece is verbatim.

### crt-co-park-courthouse-security: OK
The 18-05 pieces (title, amended 4/29/2025, the sign in capitals), the scope sentence for 02-02 and 19-01, and 18-12-105.3(1)(c), (2), (3), (5) and 18-12-114.5(1)-(2) match. Where the sign and the statute don't mesh, the row says the statute controls. Answer 3 covers 02-02.

### crt-co-park-sheriff-service-not-published: OK
This is the VERIFIED Gilpin row with the court names, "11th JD directives" and the returns pointer changed (word diff). Every piece of 30-1-104, 105.5, 106, 108, 109, 116, 30-10-515, 13-40-112 and C.R.C.P. 304 is verbatim with the annotations cut. No listing title is about civil service of process. The open questions are "for the courts", each with a cautious course.

### crt-co-park-sheriff-writ-not-published: OK
This is the VERIFIED Gilpin row with the court names and the service pointer changed (word diff). 13-40-115(3), 122(1)-(4), (2.5), 30-1-104(1)(gg), (1.5), (2), 38-20-102(3)(a) and 38-20-116(1)-(2) are verbatim.

### crt-co-park-sc-not-published: OK
These are right:
- the magistrate wording (Judges and Staff lists no one under Magistrate, while the virtual page lists Morando in Courtroom B; 511(b) is conditional);
- the 18-03 recordings sentence, with 13-6-410 controlling;
- the venue pieces of 13-6-411.5(1)-(2), with the landlord's own claim "for the courts" and the cautious course;
- 504(a)-(c), 507 and 515(a);
- the count-back sentence, which names December 24, 2026 as a closed weekday and so also handles a 15-day last day on December 26-27 through the general method.

### crt-co-archuleta-closures: MINOR (the changed sentences are right; the course still lacks the 24-11-110 step for a return set on a closure day)
**The changed sentences are right:**
- **Weekdays:** December 24 (Thursday), 25 (Friday), 26-27 (Saturday-Sunday) and 28 (Monday), 2026; January 1 (Friday), 2-3 (weekend), 4 (Monday), 15 (Friday), 16-17 (weekend), 18 (Monday, the third Monday) and 19 (Tuesday), 2027.
- **Count-back:** last days December 24-27 go back to Wednesday, December 23; January 1-3 to Thursday, December 31, 2026 (open: Archuleta's page doesn't list it); January 16-18 to Friday, January 15. This is right under Rule 306(a)(1)'s "continuing to count ... backward" with 306(a)(2)'s closed-day clause.
- **Forward:** January 18 goes to Tuesday, January 19.
- **Mailing:** the December 23 filing's mailing by December 24 is right under 13-40-112(2), (4). Whether the closure matters is for the courts, and the course is safe under both readings.
- **Notes:** "a December 31 filing's next business day is Monday, January 4" is right.
- **Quote pieces:** the two added 13-40-112 pieces are verbatim in the 2026 title 13, and the citation adds 13-40-112(2), (4).

**The gap:** the course still says only "don't ask for a return or hearing on a closure day". It gives no step for one the court has set on such a day. The row quotes and states 24-11-110 (continued "to the next succeeding full business day ... at the same time and place"), and the Park and Gilpin rows now turn that into a step. Archuleta publishes no return day and the clerk sets returns, so this is unlikely in practice. That's why it's MINOR, not SERIOUS. Fix (24-11-110 is already in the quote):

Replace (rule):
> don't ask for a return or hearing on a closure day;

with:
> don't ask for a return or hearing on a closure day; if a return or hearing in your case was set for a closure day and the court's papers don't reset it, be at the courthouse at its original time on the next full business day, when 24-11-110 continues it (Monday, December 28, 2026 for December 24 or 25; Monday, January 4, 2027 for January 1; Tuesday, January 19, 2027 for January 18), and go to the clerk's window that day to be added to the docket or rescheduled; after any reset, watch the mail for the new date;

(The old text occurs once in this row's `rule`; it also occurs in two other rows, so the applier should edit by row. The new text adds no single-quoted passage. If applied, the notes' "Independent check of this fix pending." can become this check's result.)

## Contacts
I checked all 7 against the county, location, Judges and Staff, virtual, Collections and Self-Help pages and against 07-03. These all match:
- the addresses, the P.O. Box 190 mailing address, the phones, the fax, the emails and the extensions (x30205, x 30233, 30434);
- the hours and the closures;
- the judges and courtrooms with their codes (2660 762 5286, 2661 223 9575, 2664 037 2255);
- the payment details and the Collections Investigator;
- the CLS office number;
- 07-03's scope.

The district rows' note that the Judges and Staff page lists no District Court Judge or Magistrate for Park is right. One edit, so the clerk row doesn't overstate the service time in the weeks before a Thursday holiday or closure:

Replace (how_to_file, Park County Court clerk row):
> (filing on a Thursday or Friday leaves 6-7 days to serve)

with:
> (filing on a Thursday or Friday usually leaves 6-7 days to serve; less in the weeks before a Thursday holiday or closure, crt-co-park-returns)
