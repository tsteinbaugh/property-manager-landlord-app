# Independent check, round 1: Dolores County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-dolores.csv` (10 rows, all NEEDS_REVIEW):
- 9 rows for Dolores County Court (two of them statute-only sheriff rows);
- 1 row for its Small Claims Division.

There are no district rows: the `crt-co-22jd-*` rows are VERIFIED from the Montezuma unit. I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/dolores/CONTACTS-PROPOSED.csv`.

I checked on 2026-12-08 from disk only. I fetched nothing, ran no backend tests, didn't use git, and edited nothing but this report. I didn't draft the rows. I read:
- every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`) and every contact whole;
- `docs/court-research.md`;
- the drafter's "Dolores: drafting (2026-12-08)" section in `decision-log-CO.md`, and the VERIFIED Montezuma and Custer rows the drafter reused;
- `check-custer-2026-12-08-r1.md` and `-r3.md` for the format.

I built my own calendar model before opening `dolores/calc/`. I didn't open `dolores-calendar.py`, `build-dolores-staging.py`, `dolores-qcheck.py` or the drafter's negatives.

**Counts: 10 checked. OK 8, MINOR 2, SERIOUS 0. Not a clean round:** 2 staging edits (one in `crt-co-dolores-closures`, one in `crt-co-dolores-courthouse-security`, both in `rule`), and 0 contact edits. Every date and tally the rows state is right.

| Row | Result |
|---|---|
| crt-co-dolores-clerk-filing | OK |
| crt-co-dolores-closures | MINOR (finding 1) |
| crt-co-dolores-returns-not-published | OK |
| crt-co-dolores-remote | OK |
| crt-co-dolores-self-help | OK |
| crt-co-dolores-mediation-not-published | OK |
| crt-co-dolores-courthouse-security | MINOR (finding 2) |
| crt-co-dolores-sheriff-service-not-published | OK |
| crt-co-dolores-sheriff-writ-not-published | OK |
| crt-co-dolores-sc-not-published | OK |

The findings, in one line each:
1. **MINOR, closures row (rule):** 24-11-110 continues a return or hearing to the "next succeeding full business day". The row gives a course for December 24, 2026 (Monday, December 28) but none for another closure, such as a weather closure on a Monday or Tuesday. In Dove Creek the next open day may be a Thursday, when the courthouse closes at 11:30 a.m., and whether that counts as a "full business day" is open.
2. **MINOR, security row (rule):** "by its words it doesn't reach the Dolores Combined Court" is firmer than 2018-03 supports. Its screening and weapons ban name only the Cortez building, but its permit sentence ("any right to enter a court facility with any weapon") names no building. The row's course is already the cautious one, so only the statement changes.

## What I did

**Quotes.** I used my own script (`python3 -I`, paths as arguments): `/tmp/claude-1000/s/247620952700/scratchpad/dolores-r1/tools/qc.py`.
- **Normalization:**
  - NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs, no-break spaces and form feeds handled; whitespace collapsed; a space before closing punctuation dropped (the county page splits "Closed for State Holidays" and its "." into separate elements).
  - HTML stripped by my own regex (scripts and styles first).
  - Each quote split on `[...]`. Each piece tried against three versions of the source: as is, with a line-break hyphen joined, and with that hyphen kept ("victim-\nsurvivor" in 13-40-110(3.5) and 122(1)(a.5) needs the kept form).
- **Sources:**
  - every `dolores/*.html`;
  - the Montezuma unit's OCR of 2026-02, 2010-04, 2024-09, 2018-03, 2018-04, 2019-01 and 2023-05;
  - `montezuma/montezuma-county.html`;
  - `eagle/txt/e-filing-non-attorneys.txt`;
  - every `rules/lexis/` file, cut at its first "Annotations"/"ANNOTATION" line;
  - C.R.S. 2026 titles 13, 18, 24, 30 and 38, with every ANNOTATION block cut to the next section heading.
- **Result: 186/186 pieces found, 0 missing.**
- **Single-quoted passages in `rule`:** every one is in its row's quote.
- **Attribution by file:**
  - Every court-fact piece is found in a Dolores file, except the ones the rows attribute elsewhere: the 22nd JD orders (Montezuma OCR, as cited), the Cortez hours (the Montezuma page, as cited) and the e-filing page.
  - Four pieces appear on both the Dolores and Montezuma pages: the 2024-09 line, the facilitator and collections lines, and Important Links. Each is also on the Dolores page.
  - The coordinator's 7:30 a.m. line is on the Dolores page only. The Montezuma page's version says 8:00 and names Maestas.
- **Planted negatives: 44 valid, all caught.** My own list (`.../dolores-r1/neg.txt`, `neg2.txt`), not the drafter's:
  - P.O. Box 513; transposed phone and fax; Thursday to 12:30; Wednesday open; Friday morning hours; a March 2 resumption;
  - 2026-02's "will accept" and "at any time"; 2010-04 "will be accepted";
  - Dolores payments to 5 p.m.; Maestas on the Dolores page; a transposed coordinator number; Martinez for Martin;
  - a transposed Courtroom A code; a "Courtroom 1"; 24 hours in the Webex line; virtual appearance "allowed" without approval;
  - the 22nd JD closing at noon on December 24; Veterans Day on November 18, 2027; Juneteenth observed June 19, 2027; "Indigenous Peoples Day" in Rule 306; Saturdays and Sundays only in 13-40-112(4);
  - five days in 13-40-111(1); eviction jury trials "including"; a class 2 misdemeanor; food "at any time"; 2018-03 rewritten for Dove Creek;
  - $45 service; a 45-day writ; cooking utensils dropped from 38-20-102(3)(a); ten days in Rule 504(a); the plaintiff's property in 13-6-411.5(2);
  - 2023-05 retitled for evictions; a wrong case number; Tarrin as "County Court Magistrate"; Cortez hours from 7:30;
  - "can E-File" with a fee waiver; two weeks in 13-40-113.5(2); cash by mail; ten units in 13-40-110; protection orders "must";
  - the two annotation-only pieces ("An actual appearance always cures a", "This section is penal and must be"), each present in the raw title and not found after the cut.
  
  A 45th negative of mine (Montezuma's 8:00 a.m. coordinator line) matched the Montezuma page. That's a fault in my test, not in the rows; I replaced it with an attribution check (above).
- **Page images** for the OCR the rows rely on:
  - 2026-02, page 1 (the "22nd District court cases" sentence) and page 2 (item 2's "Montezuma County can accept Dolores County filings if the Dolores County Court is closed", a bullet under "Document filed in the wrong court or wrong case");
  - 2010-04 ("will not be accepted at the Montezuma District Court location in Cortez");
  - 2018-03, page 1 (the Cortez address and "Montezuma County Combined Courts building").
  
  All read as quoted.
- **Fixed copy:** I applied this report's two edits to a scratch copy (`.../dolores-r1/fixed.csv`, via `tools/edits.py`). Each old text occurs exactly once in the file. All 186 pieces are still found, and the new single-quoted passages ('next succeeding full business day', 'to enter a court facility with any weapon') are in their rows' quotes.

**Calendar, my own model** (`.../dolores-r1/tools/cal.py`), written before I opened `dolores/calc/`:
- **Holidays:** 24-11-101(1)-(2), with a Sunday holiday moving to Monday; Columbus Day added for Rule 306(a)(2) counting only.
- **Closures:** December 24, 2026; and, on the cautious reading, every Wednesday and Friday. Thursday counts as open.
- **Range:** every open Monday, Tuesday and Thursday from December 7, 2026 through December 31, 2030 (601 days).
- **Small claims (15 days back):**
  - Monday trials: Thursday 18 days before (179, four of them Columbus Day Mondays: October 11, 2027, October 9, 2028, October 8, 2029, October 14, 2030), or Tuesday 20 days before (8).
  - Tuesday trials: Monday 15 days before (180), or Thursday 19 days before (29).
  - Thursday trials: Tuesday 16 days before (201), or Monday 17 days before (4).
  - **This matches the row's notes and `dolores-calendar.out` exactly.**
- **Dated checks, all right:**
  - Monday, January 25, 2027 return: Thursday, January 14 (Friday, January 15 on the other reading).
  - Monday, October 18, 2027 return: Thursday, October 7 (Columbus Day, October 11).
  - Thursday, December 31, 2026 return and Thursday, January 7, 2027 money appearance: Tuesday, December 22.
  - Monday, January 11, 2027 small claims trial: Tuesday, December 22, 2026.
  - A last day from December 23 to 27 goes back to December 22; from January 1 to 3, back to Thursday, December 31 (the 22nd JD isn't on the December 31 list).
  - Forward, December 24 and 25 go to Monday, December 28, and January 1 to Monday, January 4.
  - Mailing after a December 22 filing is due Wednesday, December 23; after a December 31 filing, Monday, January 4; after June 17, December 23 and December 30, 2027 filings, the next day (Friday).
  - Every weekday the rows name.
- **Log only, no row edit:** my count of returns where the cautious reading changes the 7- and 14-day deadline (36 and 36) differs from the calc file's "{14: 40, 7: 39}". The calc file counts any return whose seventh or fourteenth day is a holiday or closure, including ones where the result is the same. No row states either figure.

**Pages against the rows and contacts.** I read these with my own HTML stripping and checked them against the rows and contacts:
- **County page:**
  - the address and box;
  - the temporary schedule (Monday 1:00-4:00, Tuesday 8:00-4:00, Thursday "7:30 am – 11:30 pm") and the current hours;
  - "Closed for State Holidays"; "Operating as normal";
  - the Highlights (survey and Weekend Bond Hearing Schedule only) and Quick Links (no sheriff);
  - the 2024-09 line;
  - the Protection Orders paragraph (3:00 p.m. same-day cutoff; "may be filed in Montezuma County"; not a landlord matter);
  - the coordinator, the facilitator and the Collections Investigator;
  - the Important Links.
- **Location page:** the phone, fax, email and the same hours. It doesn't say "Closed for State Holidays"; the rows attribute that line to the county page only.
- **Judges and Staff:**
  - Plewe (2) and Furse (4), both counties;
  - Tarrin as County Court Judge (A, Dolores) and District Court Magistrate (3, both counties);
  - Martin as Clerk and Jury Commissioner;
  - Gallegos;
  - Amy Harris (amelia.harris, 970-565-1328, both counties).
- **Virtual page:** the facilitator's code 922 817 380, Courtroom 2 (Plewe, 2598 397 5243), Courtroom A (Tarrin, 2590 406 3173), the livestream warning and the prior-approval sentence.
- **Collections D22:**
  - Dolores in-person payments at 409 Main Street, "Monday - Friday: 8 a.m. - 4:30 p.m.";
  - Montezuma's to 5 p.m.;
  - mail to Cortez, "Cash not accepted by mail.";
  - 22Collections@.
- **The December announcement:** the 22nd JD's combined courts and probation offices on the December 24 list with no time noted; no 22nd JD entry on December 31.
- **The 2027 holiday list.**
- **The order listing:** 17 items, as the drafter says. None is about civil service, return days, mediation of civil cases or closures. 2024-08 (MacLaren as acting district judge) is a Montezuma judge and changes nothing here.

**Word diffs against the VERIFIED source rows.** Beyond the court facts, pointers and the new Dolores sentences named in the notes, nothing changed:
- **Sheriff service and writ rows (from Custer's):** only "Custer" → "Dolores", "11th" → "22nd", "directives" → "orders", the pointers, and the Quick Links piece.
- **Small claims, returns and closures rows (from Custer's):**
  - the court facts, the filing place and hours, and the remote sentence;
  - the recordings sentence (Custer's 18-03 clause dropped);
  - 16-05's rescheduling course dropped; the fax offer replaced by the Cortez line; the Thursday 11:30 a.m. sentences added.
  
  All of Custer's round 1-3 fixes are present: the 20/17-day exceptions, the January 25 and October 18 examples, and Columbus Day in the closures count-back.
- **Clerk, remote, self-help and mediation rows (from Montezuma's):** only the court facts, the 2026-02/2010-04 sentences, the collections sentence and the Dove Creek course. Mediation changes only the county name.

**Clerk and process notes.** No row sends the landlord to the clerk with questions. The contacts given are for:
- filing and paying;
- reconnecting after a disconnection;
- the coordinator, for forms and procedure;
- the 2024-09 request.

No process notes are in a `rule` or `quote` field.

## Answers to the drafter's questions (and the caller's points)
1. **Thursday mornings; "for the courts".**
   - **Thursday as an open day:** right for Rule 306(a)(2). A day the court is open for part of the day isn't "any other day except Saturday or Sunday when the court is closed".
   - **A paper due Thursday:** filed at the counter by 11:30 a.m., with the Cortez counter as the fallback that afternoon. That is a safe course and needs nothing more.
   - **E-filing:** Rule 121 § 1-26(5) deems an e-filed paper filed that day if sent by 11:59 p.m., so a landlord e-filing a later paper (no fee waiver) isn't held to 11:30. The row's "must reach the Dove Creek counter by 11:30 a.m." is said of counter filing and errs early, so it's not a finding. § 1-26 is the district court practice rule; I didn't read county court e-filing timing.
   - **Wednesday and Friday "for the courts":** the right width, as in Custer's VERIFIED rows. The course (closed going back, never relied on going forward) is safe under both readings.
   - **One open point:** whether a Thursday is a "full business day" under 24-11-110 when a closure continues a hearing (finding 1).
2. **Cortez under 2026-02 vs 2010-04.** Right.
   - The Cortez sentence is a bullet under rejection reason 2 ("Document filed in the wrong court or wrong case"). So it is an exception to rejection for a wrong location, and "can accept" is properly read as allowing, not requiring, the Montezuma clerks to take the paper. That is why the course is right to:
     - use it only as a fallback, on a day Dolores is closed;
     - keep the file-stamped copy;
     - follow the court's papers on whether and when the paper was filed;
     - keep a new eviction at the Dove Creek counter.
   - **Is a Thursday afternoon "closed" for 2026-02?** Yes. On the hours the pages give, the Dolores County Court is closed after 11:30 a.m. The course offers Cortez on a Thursday afternoon only after a missed 11:30.
   - **2010-04:** read at the right width. It speaks of district court cases only and was signed in 2010; 2026-02 (2026) is later and doesn't repeal it in words. "2026-02 is the later order" states a fact, not a repeal. For a county court case the course doesn't depend on 2010-04.
   - **Scope of 2026-02:** its opening line says "22nd District court cases". The VERIFIED `crt-co-22jd-ao-2026-02-paper-filings` row already reads it as reaching both courts, since its list names county court papers and "Dolores County Court". That reading holds here.
3. **December 24, 2026 under 24-11-110.** Right. Without a 22nd JD closures order, 24-11-110 continues a return or hearing set on the closed day to the "next succeeding full business day at such public office at the same time and place": Friday, December 25 is Christmas, the 26th and 27th a weekend, and Monday, December 28 a full day in Dove Creek (7:30-4:00). "Unless the court's papers set another date" keeps the court's own reset first. The same question for other closures is finding 1.
4. **Custer's counts and examples.** They carry over unchanged. Same open weekdays, same December 24, 2026 closure, and the 22nd JD isn't closed December 31, the same as Custer, which wasn't either. My tallies and every dated example match.
5. **Security.** The cautious course is right:
   - follow 2018-03's weapons rule and 2018-04's food rule in Dove Creek, with the statute stated for firearms;
   - 2019-01 reaches Dove Creek's courtroom by its title ("the Courtrooms of the Twenty-Second Judicial District").
   
   Only the statement of 2018-03's reach is a little firm (finding 2).
6. **Coordinator.** Right width. Both Dolores pages, and the Montezuma unit's Judges and Staff page, name Amy Harris (amelia.harris, 970-565-1328). Only the Montezuma county page names Amanda Maestas, with 8:00 a.m. hours. The row relies on the Dolores pages and the shared number, and points to the Montezuma row for the difference.
7. **Collections hours vs courthouse hours.** Handled right. The row quotes the page's Monday-Friday 8-4:30 line, says it doesn't match the courthouse hours, and gives the course in courthouse hours. The contacts say the same.

## crt-co-dolores-closures: MINOR (finding 1)
**What's missing.** The row states 24-11-110 (a return or appearance on a day the office "is closed" stands continued to the next full business day). It then gives a course only for December 24, 2026, where the next day is a Monday.

Dove Creek closes for weather like any rural courthouse, and the row already tells the landlord to "watch the Dolores County page ... for later closures". For a Monday or Tuesday closure the next open day is often a Thursday, when the courthouse closes at 11:30 a.m. Whether that half day is the "next succeeding full business day" is unsettled. A landlord who reads only the December 24 course has no guidance for that case. If the return was continued to Thursday, failing to appear could mean a missed return.

Replace (rule):
> unless the court's papers set another date; after any reset

with:
> unless the court's papers set another date; if another closure (a weather closure, say) falls on the day of your return or hearing and the court's papers don't reset it, 24-11-110 continues it to the 'next succeeding full business day', and whether a Thursday, when the courthouse closes at 11:30 a.m., is a full business day is for the courts, so be at the courthouse at its original time on the next Thursday if that time is before 11:30 a.m., and if the court doesn't sit then (or the time is later), on the next Monday or Tuesday it is open; after any reset

(The old text occurs once in its field and once in the file. 'next succeeding full business day' is in the row's quote.)

**Everything else in the row is right:**
- the hours and the reading of Thursday;
- the December 24, 2026 closure and December 31 non-closure;
- the 24-11-101(1) appointment exception;
- the count-back course with the Columbus Day and Martin Luther King Jr. Day examples;
- the December 2026 ranges;
- the mailing course under 13-40-112(2), (4);
- the 2027 Friday sentences (moot in Dove Creek, which is closed Fridays anyway, but harmless and right for mailing);
- the Cortez fallback.

## crt-co-dolores-courthouse-security: MINOR (finding 2)
**What's wrong.** 2018-03's screening sentence names "the Combined Court facilities of the 22nd Judicial District in Montezuma County located at 865 N. Park St. in Cortez", and its weapons ban names "the Montezuma County Combined Courts building". Its next sentence is general: "Possession of a concealed weapons permit does not give the possessor any right to enter a court facility with any weapon". The order's title also speaks of "Court Facilities".

So "by its words it doesn't reach" Dove Creek is firmer than the text. The order's operative rules name only Cortez, but whether a court would apply it in the district's other building is open. The course doesn't change, since it already follows the order as the cautious course.

Replace (rule):
> by its words it doesn't reach the Dolores Combined Court in Dove Creek, and no Dolores page

with:
> its screening and weapons ban name only that building (its sentence that a concealed weapons permit gives no right 'to enter a court facility with any weapon' names none), so whether it reaches the Dolores Combined Court in Dove Creek is for the courts, and no Dolores page

(The old text occurs once in its field and once in the file. The new single-quoted passage is in the row's quote.)

**Everything else in the row is right:**
- 2018-04's "the Courthouse building" without naming one, with the notes' picnic-table and sheriff-copy reading;
- 2019-01 for the district's courtrooms;
- the statute sentences (word-identical to Custer's VERIFIED row);
- the course.

The contacts' "AO 2018-03's screening and weapons ban is written for the Cortez building" and "AO 2018-03's screening is written for the Cortez building only" stay accurate.

## crt-co-dolores-clerk-filing: OK
These all match the county, location, Judges and Staff and Collections pages:
- the address, box, phone, fax and email, and Cheyenne Martin;
- the hours and the temporary schedule;
- "Closed for State Holidays." (county page);
- the payment line, types and mail address.

**Rules above:** 2026-02's pieces and the Cortez bullet are verbatim (page images checked). The e-filing and 13-40-113.5 pieces are verbatim. The fee-waiver question is "for the courts", with a safe course.

**The course:**
- a new eviction at the Dove Creek counter on the open days and hours;
- a mailed money or small claims complaint to P.O. Box 511;
- Cortez only as a same-day fallback for a later paper, with the caption, the file-stamped copy and the court's papers;
- no fax or email.

**Mailed payments:** the course's "by mail by check or money order" gives no address. The address (Cortez) is stated earlier in the row, and a filing fee sent with a mailed complaint naturally goes with it. Not a finding.

## crt-co-dolores-returns-not-published: OK
- No return day is published, which I confirmed on the county page and the listing.
- The officer facts are right, including Tarrin's two posts.
- The statute and rule pieces are verbatim.
- The examples are right: January 25, 2027 → January 14; December 31, 2026 → December 22.
- The text is Custer's VERIFIED text with the court facts changed. The clerk-issued-summons course is the right width for a court that sits two and a half days a week.

## crt-co-dolores-remote: OK
- The virtual page's prior-approval sentence, the rooms and codes, and the county page's 48-hour line are verbatim.
- 2024-09's eviction exception is quoted from the Montezuma OCR, as the VERIFIED row does.
- Below "Where this doesn't mesh", the text is the VERIFIED Montezuma wording; the statute controls in residential county court evictions.
- The disconnection call is for reconnecting. The notes' Wednesday/Friday/Thursday-afternoon caveat about the call is accurate.

## crt-co-dolores-self-help: OK
- The coordinator line (7:30 a.m., "In Cortez - please call for times and availability in Dove Creek"), the Judges and Staff entry, the facilitator, the Collections Investigator and the Important Links are verbatim.
- The Maestas difference is stated at the right width.
- "Ask when she is in Dove Creek" follows the page's own "call for times and availability in Dove Creek". It is help with forms and procedure, not a question about practice.

## crt-co-dolores-mediation-not-published: OK
- The text is the VERIFIED Montezuma row's with only the county name changed.
- 2023-05 is post-decree only (title on the listing; OCR read in the Montezuma unit).
- The Important Links show only Find a Mediator.

## crt-co-dolores-sheriff-service-not-published and crt-co-dolores-sheriff-writ-not-published: OK
These are the VERIFIED Custer rows (themselves Park's) with only the county names, "11th" → "22nd", "directives" → "orders" and the pointers changed (word diff).
- The Quick Links piece shows no sheriff link, and no fetched Dolores page links one (checked).
- The open questions are "for the courts" with cautious courses.
- Not relying on the Montezuma County Sheriff's pages is right.

## crt-co-dolores-sc-not-published: OK
- The court facts are right.
- The filing place and hours (Monday or Tuesday 7:30-4:00, Thursday by 11:30 a.m., or P.O. Box 511) are right.
- The remote sentence (2024-09 plus the virtual page, CJD 23-03) is right.
- The recordings sentence is 13-6-410 alone (the 11th JD's 18-03 dropped).
- The 15-day course has every exception, including the January 11, 2027 example. Its tallies match my model exactly.

Venue, Rule 511(b) "at least seven days" (as the VERIFIED statewide row), and the service and default pieces are verbatim.

## Contacts
I checked all 6 against the county, location, Judges and Staff, virtual and Collections pages, the announcement and 2010-04/2026-02. These all match:
- the addresses, box, phones, fax, emails and codes;
- the hours and the December 24, 2026 closure;
- the officers and their divisions;
- the payment details and 22Collections@;
- the small claims count text (with Custer's round 1 exceptions).

**Hours fields:** "closed ... state holidays (county and location pages)" rests on the county page's line. The location page gives only the weekday hours. That's acceptable as written.

**District clerk row:** its how_to_file (2010-04, then 2026-02 "the later order") states both orders at the right width.

No edits.

## Leads (not findings)
- **County court e-filing timing:** C.R.C.P. 121 § 1-26(5)'s 11:59 p.m. e-filing rule is the district court practice rule. Whether county court e-filing (Rule 305.5) carries the same time wasn't read in this unit. If it does, a Thursday-afternoon course could also name e-filing for a landlord in an open eviction without a fee waiver.
- **Drafter's leads:** I agree with them: the Dolores sheriff in Chrome, the notes-only "later unit" fixes in the 22nd JD queue line, `crt-co-22jd-which-orders-govern` and the Montezuma district contacts, and later December 24ths that fall on a Monday, Tuesday or Thursday.
