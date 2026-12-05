# Independent check, round 1: Grand County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-grand.csv` (10 rows, all NEEDS_REVIEW): 8 rows for Grand County Court (two of them statute-only sheriff rows) and 2 for its Small Claims Division. No district rows: the `crt-co-14jd-*` rows are VERIFIED from the Moffat unit. I checked it on 2026-12-05 from disk only. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I didn't draft the rows. I read every row whole (`rule`, `quote`, `citation`, `notes`) and the 5 Grand contacts (the last 5 lines of `court-contacts-CO.csv`).

**Counts: 10 checked. OK 8, MINOR 2, SERIOUS 0** (5 staging edits; 0 contact edits).

The two findings:
- **Small claims, the recordings line against CJD 05-03 VI.D.** The row measures the county page's "Digital recordings of court proceedings are not available in this district" against 13-6-410 but not against the directive 19-02 rests on. The line fits VI.D.2 and 2(c), but it leaves out VI.D.3(a): "Requests for copies of digital recordings made pursuant to the Americans with Disabilities Act will be considered on a case-by-case basis." The VERIFIED `crt-co-15jd-transcript-requests` measures the same kind of flat line that way, with the directive controlling. The fix adds the directive's pieces, the D.3(a) exception, and an ADA step in the course.
- **Clerk filing, one statement without its quote.** The rule gives "the Clerk's Office at ext. 7", but the quote has only "Pay-by-Phone: 970-725-3357 ext. 7". The county page's Clerk's Office sentence is quoted in notes, not in `quote`. The VERIFIED Moffat clerk row quotes its own page's sentence. The fix adds it to `quote` (the rule still doesn't send the landlord to the clerk).

What I did:
- **Quotes.** I used my own scripts (`python3 -I`, paths as arguments, in `/tmp/claude-1000/s/955936699601/scratchpad/chk-grand-r1/`), not the drafter's.
  - **Normalization:** NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs, no-break spaces and form feeds handled; whitespace collapsed. Each quote was split on `[...]`, and each piece was tried three ways: as is, with a hyphen at a line break joined, and with that hyphen kept ("victim-survivor").
  - **Sources:**
    - the Grand `txt/` pages, with the three search pages left out;
    - the Eagle copy of `e-filing-non-attorneys.txt`;
    - every `rules/lexis/` file, cut at the "Annotations" line;
    - my own `pdftotext -layout` of `CJD_05-03_amended_eff_2026-11-01.pdf` and of 2023 CO 24;
    - 15 U.S.C. 9058 and 50 U.S.C. 3958 from `CO/federal/`, tags stripped;
    - C.R.S. 2026 titles 13, 24, 30 and 38, with page headers removed and every ANNOTATION block cut to the next section or article heading.
  - **All 267 pieces found, 0 missing.** Each is in the source its citation names:
    - page pieces in their Grand pages (the eviction resources pieces in `eviction-resources-2023-09`, the handbook in `small-claims-handout`, order pieces in `cjo-25-02`, `cjo-22-08` and `cjo-19-03-amended`, the order listing in `cjo-list-p0`, the closures in `holidays`);
    - statutes in their titles;
    - rules in `crcp-*` and `small-claims-5xx`;
    - 9058 in the federal text, and Garate's sentence only in the opinion.
    - The one `[...]` inside 24-11-101(2) ("Nothing in this section shall [...] prevent the issuing") steps over a page header (-514-), not a gap in the text.
  - **Planted negatives: 30 near misses, all caught**, at least one in every row:
    - PO Box 129; ext. 9 for phone payments; a close from noon to 2 p.m.; a document "filed when received"; e-filing allowed with a fee waiver; mailing by the "second" business day;
    - returns Monday through Thursday; 9:00 to noon and 1 to 4:00; five days in 13-40-111(1); "Indigenous Peoples Day" in Rule 306(a)(2); "Freedom Day" on the 2027 list; 24-11-110 without "full";
    - virtual appearance "with" prior approval; a transposed Courtroom 1 code; a transposed self-help meeting number; Stella Munoz for Grand;
    - the ERAP document dated 8/13/22; rental assistance "after filing"; 60 days in 9058(c);
    - fourteen days to object in 13-22-311; fifteen dollars in (a.5); forty-five days in 13-40-115(3); three hundred dollars in (gg);
    - THURSDAYS for small claims; recordings "available in this district on request"; a tape recording "without the payment of any fee";
    - a 2016 handbook; sixty days in Rule 515(d); a "full-time" student in 13-6-411.5(1); judgments for ten years.
  - **Every unaltered piece was found first (positive controls).** Two pieces that are only in annotations (title 13's "An actual appearance always cures a", title 30's "This section is penal and must be") are in the raw files and not found after the cut.
  - **Inside `rule`:** 70 passages in single quotes. All are in their row's own quote. Three apparent misses were possessive apostrophes ("(1)'s", "(a.5)'s", "306(a)(2)'s"), not quotations.
  - **With my edits applied to a scratch copy:** every old text occurs once in its row (and in its field), the edits apply in order, and every piece of the edited quotes is found (270 pieces: one join in the clerk row, four directive pieces added in the small claims row), and every passage the new `rule` text puts in single quotes is in its quote.
- **Pointers.** All 120 mentions of `crt-`, `co-` and `edu-` ids in `rule`, `notes`, `citation` and `lease_row` resolve to `court-rules-CO.csv`, the staging file or `lease-clauses.csv` (machine-checked; "co-tenant", "co-tenants" and "co-sponsored" excluded).
- **Word diffs against the VERIFIED rows the drafter adapted** (`difflib`, by word):
  - **the two sheriff rows (against Prowers):** only the court names, the pointers, and the 19-03 Amended sentence and its quote piece change;
  - **mediation (against Prowers):** only the 14th JD listing, the court name, and "its small claims line says nothing of mediation";
  - **eviction resources (against Moffat):** the Grand link, plus the CARES Act and 38-12-1502 sentence and the 30-day course;
  - **small claims (against Moffat's Tuesday row):** the Grand facts, the 15-day count with the full holiday list, the Wednesday dates, and the appeal step;
  - **handbook (against Routt):** the title split, the 15-day count, and Routt's mediation sentence dropped;
  - **clerk filing (against Moffat):** the Grand facts, the PO Box, the hours, and the fee-waiver clause.
- **The CARES/1502 sentence** in `crt-co-grand-eviction-resources` matches the VERIFIED `crt-co-teller-sheriff-eviction-overview` word for word, from "30 days before filing at a property covered by the federal CARES Act" through "(C.R.S. 38-12-1502(1); crt-co-cares-adopted-state)". Its course ("at a property that may be covered by the CARES Act, and in any nonpayment case ... give at least 30 days' notice before filing") is at least as wide as Teller's "file no sooner than 30 days after serving the demand", so it's safe under every reading.
- **Calendar** (`cal.py`): every open weekday issue date from December 7, 2026 through December 31, 2030.
  - **Holidays used:** 24-11-101(1), with (2)'s Sunday-to-Monday shift, Rule 306(a)(2)'s Columbus Day, and a Friday closure before each Saturday holiday. Those closures are published for 2027 (June 18, December 24 and December 31) and assumed after that, as the notes say.
  - **For each date:** every return in the 7-to-14-day window that isn't a weekend, holiday or closed day, with service due 7 days before, moved back past any closed day. The latest return always gives the most days to serve.
  - **Tally:** 1,013 dates: **7 days for 933, 6 for 31, 4 for 49**, exactly as the notes say.
    - Without the assumed closures after 2027: 943, 25 and 49. Assuming them only shortens counts, so it's safe, and no statement in `rule` depends on it.
  - **The 49 four-day dates:**
    - Every one is a Monday one or two weeks before a Monday holiday, observed holidays included (November 12, 2029; July 5, 2027).
    - The notes' 2027 list (January 4 and 11, February 1 and 8, May 17 and 24, June 21 and 28, August 23 and 30, September 20 and 27) is right.
    - Filing on the Tuesday instead gives 7 days in all 49 cases (computed).
  - **The 6-day dates:** all fall around a holiday or closure on another weekday.
  - **The dated examples are all right:**
    - January 4, 2027: return January 15, serve by January 8;
    - January 11, 2027: return January 25, serve by January 15;
    - December 11 and 18, 2028, for the Monday Christmas and New Year's Day;
    - November 4, 2027: return November 18, serve by November 10;
    - December 18, 2029: return December 31, serve by December 24.
  - **Money cases:** the 14-to-63-day window (Rule 312(a)) always leaves room, and the backward count is the same.
- **Small claims, Wednesday trials** (every Wednesday from December 9, 2026 through 2030, run with and without the assumed closures): the fifteenth day before is always a Tuesday.
  - Moved only by Tuesday holidays: July 19, 2028 serves by Monday, July 3; January 9 and 16, 2030 serve by Monday, December 24 and Monday, December 31, 2029; a July 4, 2029 date would count back past June 19 to June 18.
  - Wednesday holidays: July 4, 2029, June 19, 2030 and December 25, 2030, as the row says.
  - **24-11-101(2) beside 24-11-110 is right for these dates.** 101(2) continues a return on a holiday to "the next succeeding day", and 110 continues one on a closed day to the next full business day. For a Wednesday holiday both give the Thursday.
- **Read whole or in the part a row states:**
  - C.R.S. 13-6-410; 13-40-111(1); 24-11-101 (whole); 24-11-110;
  - C.R.C.P. 303.1(b); 306(a) (with its comment on backward counting); 312(a); 355(b);
  - CJD 05-03 VI.D (whole, with D.3(a), which follows D.3 across the page break);
  - the Grand county, location, Judges and Staff, virtual, collections, holidays and order-listing pages; orders 2025-02, 22-08 and 19-03 Amended; the eviction resources document; the handbook's first page;
  - `docs/court-research.md`, and the decision-log sections named in the prompt: Moffat and the 14th JD (all rounds), Routt (both batches, all rounds), Rio Grande and Prowers (all rounds), every "Targeted fix" section (with "counter filing in the contacts"), "Site search evidence void", and "Grand: drafting".

## FINDINGS

### crt-co-grand-clerk-filing: MINOR (the Clerk's Office extension is stated but not quoted)

These all match their pages (machine grep):
- the address with PO Box 192 (the county, location and Collections pages);
- the phone, and Clerk of Court Heather J. Harms;
- the three hour statements: the county page's Courthouse Hours and Court Clerk office hours (8-12 and 1-5), the location page's 8-5 "Closed from Noon to 1pm", and the Collections page's 8-5 closed 12-1;
- the email address and the guidelines for self-represented parties;
- the 2025-02 and 22-08 lines;
- the three e-filing lines;
- the payment lines.

**The course follows the settled mail-filing fix:**
- a new eviction at the counter (13-40-112(2), quoted);
- a money or small claims complaint also by mail.

**Mail to PO Box 192 (question 4):** the PO Box is published as part of the courthouse's address on the county and location pages, and the Collections page directs mail "to the courthouse at the mailing address shown below", which is the PO Box address. So mailing a complaint there is the published route, and the course gives the full address. The course also says to mail early enough to arrive before any deadline, which is safe.

**"With a fee waiver, later papers at the counter, by mail or by email":** this is safe. 2025-02 accepts emailed filings from every party not required to e-file, and the statewide page bars only e-filing with a fee waiver. A new eviction stays at the counter.

Whether the fee-waiver bar meshes with 13-40-113.5(1)(b) is left "for the courts", and the course works either way. 305(e) is reached through the VERIFIED 14th JD row.

**The gap:** the rule says "(phone 970-725-3357, the Clerk's Office at ext. 7; ...)". The quote has "Pay-by-Phone: 970-725-3357 ext. 7" (payments) and "Phone: 970-725-3357", but not the Clerk's Office extension. The county page's sentence is quoted only in notes. The VERIFIED `crt-co-moffat-clerk-filing` quotes its own page's sentence.

In `quote`, replace:
> Please note the guidelines below. [...] Guidelines for Pro-Se
with:
> Please note the guidelines below. If you have questions, you can contact the Clerk’s Office at 970-725-3357 ext. 7 during regular business hours. Guidelines for Pro-Se

### crt-co-grand-returns: OK

**Everything matches its source:**
- the "Civil return dates are anytime" line, Judge Catanzarite (Courtroom 2) and Magistrate Wright;
- 2025-02's ground 7, in its printed capitals;
- 13-40-110(3.5), 111(1) (with the default-for-possession sentence), 112(1)-(3), 113(4)(a) and 115(1);
- Rules 303.1(b) (the 7-day filing of an attorney-issued summons), 304(b)(2), (c), 306(a)(1)-(2), 312(a) and 355(a)-(b);
- the full 24-11-101(1)-(2) list, Columbus Day, closed days, and the three 2027 Friday closures with their "(observed)" lines;
- 24-11-110's continuance.

**Question 1:**
- **The counts are right:** 7, 6 and 4 days; 933/31/49; every dated example (calendar above).
- **"File on the Tuesday instead"** is the right course: it gives 7 days in every 4-day case.
- **Assuming Friday closures after 2027** only shortens counts, is stated as assumed in notes only, and no statement in `rule` depends on it.

**The course is safe:**
- the latest open weekday in the 7-to-14-day window;
- another adult or a process server from the start;
- mailing by the next business day;
- in-hand service after victim-survivor notice;
- the 13-40-110(3.5) disclosure;
- the alias summons;
- the money case's 14 days counted back;
- the 24-11-110 continuance.

"Civil return dates" read as county court civil cases, evictions included, is safe: the summons sets the date and time, and the court's papers control.

### crt-co-grand-remote: OK

**These all match their sources:**
- the prior-approval sentence;
- Courtroom 1 (Judge Hoak, 2598 324 6432) and Courtroom 2 (Judge Catanzarite, "Instructions for joining by phone" with nothing under it on the saved page);
- the 720-650-7664 line;
- "will not count as your Court appearance";
- the county page's "Click Here if you are Appearing Virtually" and its Combined Courts number.

The statute and rule text is the VERIFIED Routt row's.

**Question 5:** with no Courtroom 2 code published, relying on the connection information the court gives is the right course. The row says so, and its "be ready to appear in person if no connection information has reached you by the day before" keeps it safe. The statute-over-page measurement is the settled one from Moffat, Routt and Prowers.

### crt-co-grand-self-help: OK

**These all match the county page and Judges and Staff:**
- the "Free Self Help program" line;
- the Sherlock numbers, the 14SelfHelp inbox and Linda Manguso;
- the Webex meeting 2591 679 6541;
- the no-legal-advice sentence and CJD 13-01;
- Northwest Colorado Legal Services and the blank forms;
- Susan Ritschard (Wednesdays, ext. 3, family cases).

No step sends the landlord to the clerk with questions.

### crt-co-grand-mediation-not-published: OK

The nine listed orders hold no mediation order, and the county page has only the statewide Find a Mediator link. Its small claims line says nothing of mediation, unlike Routt's.

The 13-40-110(1)(a), (d) and 13-22-311(1), (3), (4) text is the VERIFIED Prowers row's, unchanged.

### crt-co-grand-eviction-resources: OK

**The document matches:**
- the Grand link's target (`grand-county.links`, sites/default/files/2023-09/...), 3 pages;
- its text is identical to Moffat's media/6701 after whitespace folding.

The FAQ topic "Is the landlord required to participate in the program?" is listed and isn't answered, as the row says.

**Question 3:** adding the CARES Act and 38-12-1502 sentence is right. Moffat's pointer-only form was accepted for that row, but the sentence here is Teller's VERIFIED wording verbatim, with its quote pieces:
- 9058(a)(2) and (c)(1);
- Garate ¶ 17;
- 38-12-1502(1).

The 30-day course is as wide as the cautious course requires, or wider. Process words: "safe under every reading" is the wording the VERIFIED remote rows use.

### crt-co-grand-sheriff-service-not-published: OK

**"No page or document read ... links the Grand County Sheriff's Office" is right.** The only sheriff mentions in the saved Grand texts are:
- 19-03 Amended's list of enforcing agencies ("the Grand County Sheriff’s Department");
- the handbook's generic "a sheriff or a private process server".

The statute text is the VERIFIED Prowers row's, with only the court names, the pointers and the 19-03 sentence changed (word diff). The open questions ((h.5)(II), 105.5(2), (a.5)) are stated for the courts, as settled.

### crt-co-grand-sheriff-writ-not-published: OK

This is the VERIFIED Prowers row with only the court names and pointers changed (word diff). That includes:
- the whole-house lien caution;
- 38-20-102(3)(a), 116(1)-(2) and 13-40-122(4) whole;
- (gg) both ways.

### crt-co-grand-sc-wednesday-returns: MINOR (the recordings line isn't measured against CJD 05-03 VI.D, and its D.3(a) ADA exception is missing)

**Question 2:**
- **The Wednesday counts and dates are right** (calendar above).
- **Citing 24-11-101(2) beside 24-11-110 is right:** for a Wednesday holiday both give the Thursday.

**The rest matches:**
- 13-6-406, 410 and 411.5(1)-(3);
- Rules 504(a), (c)(1), 507, 511(b), 512(a) and 515(a);
- the venue course and lesson 6.

**The gap:** the row measures the county page's "Digital recordings of court proceedings are not available in this district" only against 13-6-410, through `crt-co-14jd-cjo-19-02-audio`. The line and 19-02 rest on CJD 05-03 VI.D, which the row doesn't state:
- **VI.D.2:** districts "may sell" audio copies "if available".
- **VI.D.2(b):** copies "shall not be used as the official record for purposes of appeal". For a small claims appeal, 13-6-410's tape recording controls over that.
- **VI.D.2(c):** parties in districts that don't sell copies request a transcript. The page's line fits that.
- **VI.D.3(a):** "Requests for copies of digital recordings made pursuant to the Americans with Disabilities Act will be considered on a case-by-case basis." The page's flat line leaves this out, and the directive controls for such a request.

The VERIFIED `crt-co-15jd-transcript-requests` measures the 15th JD handout's "audio ... will not be provided" the same way. The page also links a Transcript Request Form beside that line, which the course's "request a transcript under the court's procedure" can name. The fix adds the directive's pieces and citation, the measurement, and an ADA step in the course. Nothing in the course was unsafe before; it's a missing exception.

Replace:
> whatever the county page's 'Digital recordings of court proceedings are not available in this district' and 14th JD order 19-02 say about copies (crt-co-14jd-cjo-19-02-audio).
with:
> whatever the county page's 'Digital recordings of court proceedings are not available in this district' and 14th JD order 19-02 say about copies (crt-co-14jd-cjo-19-02-audio). The page's line fits Chief Justice Directive 05-03, under which a district 'may sell' audio copies if available, parties in a district that doesn't request a transcript, and audio copies aren't the official record for an appeal (CJD 05-03 VI.D.2, 2(b)-(c)); for a small claims appeal 13-6-410 controls over that last point; and the directive's 'Requests for copies of digital recordings made pursuant to the Americans with Disabilities Act will be considered on a case-by-case basis' (VI.D.3(a)) is an exception the page's line leaves out, so for such a request the directive controls.

Replace:
> if you will want to appeal, request a transcript under the court's procedure unless the court accepts the recording itself;
with:
> if you will want to appeal, request a transcript under the court's procedure (the county page links a Transcript Request Form) unless the court accepts the recording itself; if you need a copy of a recording as a disability accommodation, ask for it as an Americans with Disabilities Act request;

In `quote`, replace:
> Digital recordings of court proceedings are not available in this district - Click here for Chief Judge Order 19-02 [...]
with:
> Transcript Request Form - PDF Digital recordings of court proceedings are not available in this district - Click here for Chief Judge Order 19-02 [...] Judicial districts may sell a whole or partial audio recorded proceeding if available to the public at the prevailing rate prescribed by this CJD. [...] Copies of audio recorded proceedings shall not be used as the official record for purposes of appeal, motions or other court proceedings. [...] In those judicial districts that do not provide this service, parties shall request a transcript using the procedure outlined in VI.D.1. above. [...] Requests for copies of digital recordings made pursuant to the Americans with Disabilities Act will be considered on a case-by-case basis. [...]

In `citation`, replace:
> C.R.C.P. 306(a)(1)-(2), 504(a), (c)(1), 507, 511(b), 512(a), 515(a)
with:
> C.R.C.P. 306(a)(1)-(2), 504(a), (c)(1), 507, 511(b), 512(a), 515(a); Chief Justice Directive 05-03 (amended effective November 1, 2026) VI.D.2, 2(b)-(c), 3(a)

### crt-co-grand-sc-handout-2011: OK

This is the VERIFIED Routt row with:
- the court name;
- the title split ('Small Claims Handbook', subtitled 'A Guide for Non-Lawyers'), which fixes the comma lead;
- the shared 15-day count;
- Routt's mediation sentence dropped (Grand states none).

**The 2011 conflicts are the settled ones, and each quotes both sides with the higher rule controlling:**
- venue: "full- time student" against "a student at an institution of higher education", and the landlord-defendant and deposit-paid limits against 13-6-411.5(2)'s part 1 actions, conditional on the reading;
- the 30-day set-aside against Rule 515(d);
- the stricter server sentence, safe to follow;
- entity representation under 13-6-407(2).

**The fits are right:**
- $7,500 ("less than" against "does not exceed", noted);
- no evictions;
- the magistrate objection;
- the clerk's certified mail;
- 15 days counted back;
- the response;
- counterclaim removal;
- attorney notice;
- six years;
- appeal on the record.

The handbook is 9 pages and byte-identical to the Moffat and Routt copies, per the notes. Its first page reads "Spring 2011 Revision".

---

## Contact edits

None. I checked the last 5 lines of `court-contacts-CO.csv` field by field against the saved pages (machine grep):
- **the addresses:** 307 Moffat Avenue, with the PO Box 192 mailing address;
- **the phones:** 970-725-3357 (ext. 7), 720-650-7664;
- **the emails:** grandclerk@, 14SelfHelp@, heather.harms@;
- **the hours:** all three statements;
- **the codes:** Courtroom 1 2598 324 6432, none for Courtroom 2, the self-help meeting 2591 679 6541;
- **the judges:** Catanzarite, Hoak, Wright, Schneider (Chief) and Hertzke, all listed for Grand County on the Judges and Staff page;
- **the people:** Linda Manguso and Susan Ritschard.

**Filing routes:**
- No line offers mail for a new eviction. The clerk row has a new eviction at the counter with the 13-40-112(2) reason, and money and small claims at the counter or by mail to PO Box 192, as the settled counter-filing fix requires.
- No line sends the landlord to the clerk with questions.
- There is no sheriff_civil row, and the clerk row says why.

---

## Spot-check

Five high-stakes rules, read against the official text:
1. **C.R.S. 13-40-111(1) and C.R.C.P. 303.1(b) and 355(b).** Checked:
   - the summons return "not less than seven days but not more than fourteen days after the day of issuing";
   - no default for possession before the close of business on the appearance date;
   - an attorney-issued summons filed "no later than 7 days in advance of the return date";
   - 355(b)'s "satisfied that service is complete pursuant to C.R.S. 13-40-112".

   The returns row matches.
2. **C.R.S. 24-11-101(1)-(2), 24-11-110 and C.R.C.P. 306(a)(1)-(2).** Checked:
   - the eleven named days, with Cabrini Day on the first Monday in October, and the appointed days;
   - (2)'s Sunday-to-Monday shift, its continuance to "the next succeeding day", and process still served on holidays;
   - 110's "next succeeding full business day ... at the same time and place";
   - 306(a)(1)'s count and 306(a)(2)'s Columbus Day and closed days.

   With the calendar through 2030, the returns, small claims and handbook rows match.
3. **CJD 05-03 VI.D (amended effective November 1, 2026) and C.R.S. 13-6-410.** Checked:
   - VI.D's posted district policy "(if available)";
   - D.1(b): no transcript before payment arrangements;
   - D.2: "may sell";
   - D.2(b): copies aren't the official record;
   - D.2(c): a transcript where copies aren't sold;
   - D.3: no listening;
   - D.3(a): ADA requests considered case by case;
   - 13-6-410's tape recording satisfying the transcript "upon the payment of a nominal fee".

   The small claims row matches once the fix above is applied.
4. **15 U.S.C. 9058(a)(2), (c)(1), 2023 CO 24 ¶ 17 and C.R.S. 38-12-1502(1).** Checked:
   - the covered-property definition;
   - the 30-day notice to vacate;
   - Garate's "must give thirty days’ notice before filing for FED in Colorado";
   - 1502(1)'s "notwithstanding any changes in federal law".

   The eviction resources row matches, worded as the VERIFIED Teller row.
5. **C.R.C.P. 312(a) and Rule 504(a).** Checked:
   - the money-case appearance date "not ... more than 63 days" after issuance, with service at least 14 days before;
   - small claims service at least 15 days before trial.

   The returns and small claims rows match, counted back under 306(a).

**Leads (not edits to this unit):**
- The VERIFIED `crt-co-14jd-cjo-19-02-audio` row doesn't mention CJD 05-03 VI.D.3(a)'s ADA exception either. A targeted fix could add the same sentence there, reaching Moffat and Routt.
- The VERIFIED `crt-co-moffat-sc-tuesday-returns` and `crt-co-routt-sc-returns-mediation` measure the same page line. They point to that row, so the fix there would cover them.
