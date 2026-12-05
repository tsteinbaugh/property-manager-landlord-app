# Independent check, round 2: Prowers County Court, its Small Claims Division and the 15th JD

Staging file: `legal-tracker/research/staging/court-prowers.csv` (10 rows, all NEEDS_REVIEW), with round 1's fixes applied (`check-prowers-2026-12-05-r1.md`). It has 2 district rows for the 15th Judicial District, 7 rows for Prowers County Court (two of them statute-only sheriff rows) and 1 for its Small Claims Division. I checked it on 2026-12-05 from disk only. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I didn't draft the rows or do round 1. I read every row whole (`rule`, `quote`, `citation`, `notes`) and the 7 Prowers contacts (the last 7 lines of `court-contacts-CO.csv`).

**Counts: 10 checked. OK 6, MINOR 4, SERIOUS 0** (7 staging edits; 0 contact edits).

Round 1 added no error to the rule text. Its changes to `rule` all hold: the full holiday list, the July 4, 2028 week, the 24-11-110 continuance (13-40-115(1) is cited only for alias summonses, never for a closure), the small claims holidays and the October 2027 example, the fax/email wording, the appeal fallback, CJD 05-03 VI.D.3(a), the JDF 4 fallback, the 13-22-311 wording and the empty-listing wording. But two things are open:
- **Five round 1 edits were never applied.** All of them were labelled "Replace (quote):", "Replace (citation):" or "Replace (notes):". So the rows now state three things whose quote pieces aren't in their quotes:
  - the ADA case-by-case sentence (transcript row);
  - the compelling-reasons example (mediation row);
  - the 24-11-101 holiday list (small claims row), whose citation also lacks 24-11-101.
  The fourth missing edit is the which-orders Chrome note, which the row doesn't need (the log records the check). The three quote edits and the citation edit are proposed again below, checked against the current text.
- **Returns row, back-to-back Tuesday holidays.** December 25, 2029 and January 1, 2030 are both Tuesdays. A summons issued on any weekday from December 12 through December 24, 2029 has no working Tuesday in its window. That includes Tuesday, December 18, which the course's "file on the Tuesday a week before the holiday or later" allows when it is read for Christmas alone. The fix states the overlap and has the landlord count from the later holiday.
- **Also:** the returns quote has a spurious `[...]` between "Independence day;" and "the first Monday in September", which are next to each other in 24-11-101(1). Rio Grande round 2 fixed the same thing.

What I did:
- **Quotes.** My own scripts (`python3 -I`, paths as arguments, in `/tmp/claude-1000/s/955936699601/scratchpad/chk-prowers-r2/`), not the drafter's or round 1's.
  - **Normalization:** NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs and no-break spaces handled; whitespace collapsed. Each quote split on `[...]`. Each piece tried three ways: as is, with a lowercase hyphen at a line break joined, and with the hyphen kept ("victim-survivor").
  - **Sources:**
    - the Prowers `txt/` pages, with the search pages excluded;
    - the Eagle copy of `e-filing-non-attorneys.txt`;
    - every `rules/lexis/crcp-*` and `small-claims-*` file, cut at the "Annotations" line;
    - my own `pdftotext -layout` of `rules/cjd/CJD_05-03_amended_eff_2026-11-01.pdf`;
    - C.R.S. 2026 titles 13, 24, 30 and 38, with page headers removed and every ANNOTATION block cut to the next section or article heading.
  - **All 165 pieces are found, 0 missing.** Each is in the source its citation names: page pieces in their Prowers pages, the handout in `transcript-request-6588`, CJD pieces only in the CJD text, statutes in their titles, and small claims rules in `small-claims-5xx`.
  - **Planted negatives: 28 near misses, all caught.** Most are in round 1's text:
    - **CJD 05-03:** ADA requests "will be granted" and "shall be considered" case by case; parties may not "copy" recordings; audio copies "may be used" as the official record;
    - **the handout:** audio "will be provided"; a transcript started before the deposit;
    - **13-22-311:** compelling reasons "shall include"; costs "lower than" the relief; a hearing that "may be continued"; ten days to object;
    - **24-11-101 and 24-11-110:** "the third Thursday in November"; "the twenty-sixth day of December"; "the first Monday in October, commonly called Columbus day"; a Saturday holiday moved to "the Friday preceding"; "next succeeding business day" without "full"; "same time and courtroom";
    - **Rule 306:** "Indigenous Peoples Day";
    - **Rule 411 and 13-6-410:** a 35-day transcription period; 49 days; a tape recording "without the payment of a nominal fee";
    - **Rule 504(a):** fourteen days;
    - **13-40-111(1):** a default "on the day before";
    - **the pages:** Wednesday returns; 9:30 a.m. returns; a 4:30 p.m. close; a transposed fax; 8928 on the Judges and Staff page; a transposed Courtroom A code.
  - **Positive controls (6), all found:** the ADA sentence (only in the CJD text), the compelling-reasons sentence, 24-11-101's Thanksgiving and Christmas text, 24-11-110's continuance, the return line, and 24-11-101(2)'s return continuance.
  - **Inside `rule`:** of 47 passages in single quotes, one isn't in its row's own quote: the transcript row's 'will be considered on a case-by-case basis' (finding).
  - **With my edits applied to a scratch copy:** every old text occurs once in its row, the edits apply in order, and every piece of the edited quotes is found (166 pieces after the returns `[...]` is closed and the three pieces are added).
- **Round 1 applied?** I checked each round 1 edit against the current file, looking for its new text and its old text. All 13 unlabelled `rule` edits and the contact edit are in. The 5 labelled edits are not: the which-orders notes, the transcript quote, the mediation quote, the small claims quote and the small claims citation.
- **Pointers.** All 103 mentions of `crt-`, `co-` and `edu-` ids in `rule`, `notes` and `citation` resolve to `court-rules-CO.csv`, the staging file or `lease-clauses.csv` (machine-checked; "co-tenant", "co-tenants" and "co-sponsored" excluded).
- **Word diffs against the VERIFIED Las Animas rows** (`difflib`, by word):
  - **the two sheriff rows:** only the court names, the pointers, the first sentence and the Quick Links piece change;
  - **small claims:** the Prowers facts, the handout, the full holiday list, the October 2027 example and the appeal fallback. Las Animas's quote didn't need 24-11-101 because it pointed to its returns row's list; this row now lists the holidays itself;
  - **returns:** the Tuesday docket text replaces Las Animas's weekday docket and its 13-6-501(5) passage;
  - **remote, mediation and clerk filing:** the court facts, plus the 13-22-311 and empty-listing text.
- **Calendar** (`cal.py`): every open weekday issue date from 2026-12-01 to 2030-12-31.
  - **Holidays used:** 24-11-101(1), with (2)'s Sunday-to-Monday shift, and Rule 306(a)(2)'s second Monday in October. I ran it once more also closing the Friday before a Saturday holiday (the Judicial Branch's 2027 pattern: June 18, December 24, December 31). Both runs give the same results.
  - **For each issue date:** the latest working Tuesday in the 7-to-14-day window, then 7 days back, moved earlier past any closed day.
  - **Tuesday holidays in the span:** July 4, 2028, June 19, 2029, December 25, 2029 and January 1, 2030.
  - **Normal weeks:** 7, 6, 5, 4 and 1 days to serve for a summons issued Tuesday, Wednesday, Thursday, Friday and Monday, as the row says.
  - **The weeks before July 4, 2028 and June 19, 2029:** these match the row's statements exactly:
    - the Tuesday two weeks before leaves 0 days;
    - Wednesday to Monday have no working Tuesday;
    - in the week before, Tuesday to Friday leave 6, 5, 4 and 3 days, and Monday leaves 0.
    The 2028 dates in the row (June 20, June 21-26, June 27 to July 3, the July 11 return) are all right.
  - **December 2029:**
    - December 11 (Tuesday) leaves 0 days.
    - **December 12-24, Tuesday the 18th included, have no working Tuesday.**
    - December 26, 27, 28 and 31 use January 8, 2030, with service due Monday, December 31, so they leave 5, 4, 3 and 0 days (finding).
  - **Columbus Day and Thanksgiving** never touch a Tuesday deadline: the seventh day before a Tuesday is a Tuesday. The money case's 14 days are the same.
  - **Small claims example:** October 26, 2027 is a Tuesday. Its fifteenth day before, October 11, 2027, is the second Monday in October, so service is due Friday, October 8, as the row says.
- **Read whole or in the part a row states:**
  - C.R.S. 13-6-410; 13-22-311 (whole); 24-11-101 (whole); 24-11-110;
  - C.R.C.P. 306(a); 411 (whole);
  - CJD 05-03 VI.D (whole, with D.3(a), which follows D.3 across the page break);
  - the Prowers collections, location, county, Judges and Staff, virtual and holidays pages;
  - round 1's report, `docs/court-research.md`, and the decision-log sections named in the prompt (Las Animas, Rio Grande with all three rounds, every "Targeted fix" section, "Site search evidence void", Prowers).

## FINDINGS

### crt-co-15jd-which-orders-govern: OK

Round 1's course edit is in and is the right width: "the Prowers order page lists no 15th JD local rule or chief judge order ... (an empty listing doesn't show that no order exists)". Also right:
- the four counties and the Combined Court address;
- Divisions J and D, and the Court Executive and ADA Coordinator with her phone and email (machine-checked in `judges-staff`);
- the empty order page;
- the handout link;
- Rule 306(a)(1)-(2).

Round 1's notes edit (the Chrome confirmation) was not applied. The row doesn't need it: "lists no orders" already rests on the saved page, and the decision log records the Chrome check. No edit is proposed.

### crt-co-15jd-transcript-requests: MINOR (the ADA sentence is stated in `rule` but missing from `quote`)

Round 1's two `rule` edits are in and hold against the sources:
- **D.3(a):** CJD 05-03 has "a. Requests for copies of digital recordings made pursuant to the Americans with Disabilities Act will be considered on a case-by-case basis." right after D.3, across a page break. The row's "for a copy asked for as a disability accommodation, the directive controls" is right: the directive is the higher rule, and the handout's flat "will not be provided" leaves that exception out.
- **The JDF 4 fallback:** it is safe under both readings of VI.D.2(b) against 13-6-410.
  - If the recording serves, the extra request costs only time.
  - If it can't, the designated transcription is under way within the 42 days that 411(b) gives the clerk's office.
  - "Designating what must be transcribed" matches 411(b)'s "such part of the actual evidence and other proceedings as the parties may designate".

But round 1's quote edit wasn't applied, so the passage the row puts in single quotes, 'will be considered on a case-by-case basis', isn't in its quote. Everything else matches:
- the handout's four steps, the Prowers address and the email;
- VI.D, D.1(b), D.2, D.2(b)-(c) and D.3;
- 411(a), (b) and (d)(1);
- 519 and 13-6-410.

The statute-over-directive reading still matches the VERIFIED 14th JD row.

Replace (quote):
> Judicial districts shall not permit parties to listen to recorded proceedings as the recording is not the official record of the proceeding.
with:
> Judicial districts shall not permit parties to listen to recorded proceedings as the recording is not the official record of the proceeding. [...] Requests for copies of digital recordings made pursuant to the Americans with Disabilities Act will be considered on a case-by-case basis.

### crt-co-prowers-clerk-filing: OK

These all match their pages (machine grep):
- the address, phone and hours (8-12 and 1-5);
- the fax and its "NEW FAX NUMBER" line, published without a stated purpose and not used by the course;
- the Clerk of Court's three titles, email and 719-336-8947;
- the window's payment types, its 8-5 hours with the lunch closing, and pay-by-phone;
- the mailing-payment line;
- the Suite 100 Collections Investigator (719-336-8314);
- the $25 fee tied to sentencing;
- the three e-filing lines.

The collections page's "mailing address shown below" points to the same 301 S. Main St., Suite 300 address, so "no separate mailing address is published" is right.

The course follows the settled mail-filing fix:
- a new eviction at the counter (13-40-112(2));
- money and small claims complaints also by mail;
- fax and email "not published as accepted";
- with a fee waiver, later papers at the counter or by mail, and a new eviction still at the counter.

Whether the fee-waiver e-filing bar meshes with 13-40-113.5(1)(b) is left "for the courts", and the course works under either reading. No line sends the landlord to the clerk with questions.

### crt-co-prowers-returns: MINOR (back-to-back Tuesday holidays in December 2029; a spurious `[...]` in the 24-11-101 quote)

**Round 1's changes hold:**
- **The holiday list** is now complete: January 1, the third Mondays in January and February, the last Monday in May, June 19, July 4, the first Mondays in September and October, November 11, the fourth Thursday in November, December 25, and the appointed days. The five that can fall on a Tuesday are named correctly.
- **The July 4, 2028 week:** the 5, 4 and 3 days and the same-day Monday, July 3 are right (calendar above).
- **The continuance:** "if the court is closed on the return day, the return stands continued to the next full business day at the same time and place (24-11-110)" is 24-11-110 as it reads. Its quote piece is verbatim, and the row doesn't cite 13-40-115(1) for a closure; 115(1) is cited only for alias summonses, as in the VERIFIED Las Animas row (the Rio Grande round 3 lesson). For a return on a legal holiday itself, 24-11-101(2) gives a similar continuance. The course avoids holiday returns, so it doesn't need stating.

Everything else matches its source:
- the Tuesday 9:00 a.m. line, Judge Porter and Courtroom A;
- 13-40-110(3.5), 111(1), 112(1)-(3), 113(4)(a) and 115(1);
- Rules 303.1(b), 304(b)(2), (c), 306(a), 312(a) and 355(a)-(b);
- the money case's 14 days counted back.

**Gap 1 (December 2029).** December 25, 2029 and January 1, 2030 are both Tuesdays, one week apart. From Wednesday, December 12 through Monday, December 24, 2029, no issue date has a working Tuesday in its window. That includes Tuesday, December 18, whose window (December 25 to January 1) holds only the two holidays. The course's "in the two weeks before a Tuesday holiday file on the Tuesday a week before the holiday or later, so that a working Tuesday falls in the window" gives December 18 when it is read for Christmas alone, and the stated purpose then fails. Read for January 1, the same words give December 25 (closed) or later, that is, December 26 or later, which works: 5, 4 and 3 days for Wednesday to Friday, and 0 for Monday, December 31, which the course already says to avoid. A landlord filing on December 18 could put an out-of-window or holiday date on the summons. The fix states the overlap and says to count from the later holiday. The notes already name both dates as Tuesday holidays.

**Gap 2 (quote).** In 24-11-101(1), "the fourth day of July, commonly called Independence day;" is followed directly by "the first Monday in September". The `[...]` between them marks an omission that isn't there. Rio Grande round 2 removed the same spurious ellipsis.

Replace:
> and one issued Monday, July 3, 2028 can use only Tuesday, July 11, so service is due that same day.
with:
> and one issued Monday, July 3, 2028 can use only Tuesday, July 11, so service is due that same day. Two Tuesday holidays a week apart overlap: December 25, 2029 and January 1, 2030 are both Tuesdays, so a summons issued on any day from Wednesday, December 12 through Monday, December 24, 2029 (Tuesday, December 18 included, whose window holds only those two holidays) has no working Tuesday in its window, and one issued Wednesday, December 26, Thursday, December 27, Friday, December 28 or Monday, December 31, 2029 uses Tuesday, January 8, 2030, whose seventh day before is the January 1 holiday, so service is due by Monday, December 31, leaving 5, 4, 3 or 0 days.

Replace:
> so that a working Tuesday falls in the window;
with:
> so that a working Tuesday falls in the window (when two Tuesday holidays fall a week apart, as December 25, 2029 and January 1, 2030 do, count from the later one: file on Wednesday, December 26, 2029 or later);

Replace (quote):
> commonly called Independence day; [...] the first Monday in September
with:
> commonly called Independence day; the first Monday in September

### crt-co-prowers-remote: OK

These all match their sources:
- the prior-approval sentence and the livestream warning;
- Courtroom A's code 2599 570 6021 and the 720-650-7664 instruction;
- the county page's link sentence;
- 13-40-113(4)(c), 113.5(1)(a) and (2), and C.R.C.P. 343(i).

The conflict is quoted on both sides, with the statute controlling in a residential county court eviction. Apart from the court facts, the text is the VERIFIED Las Animas row's (word diff). The phone number is given only for reconnecting.

### crt-co-prowers-self-help: OK

719-336-8929 and the email are on both current pages (Judges and Staff; Sherlocks), and 719-336-8928 is on both the 2024 and 2023 lists (machine grep). The course uses 8929 and the email, and doesn't call the difference a conflict with a rule. The Important Links piece supports the statewide links, and the pointers exist.

### crt-co-prowers-mediation-not-published: MINOR (the compelling-reasons example is stated but not quoted)

Round 1's `rule` edits are in and match 13-22-311 as it reads:
- "where available" for (1)'s "subject to the availability";
- the compelling-reasons example, "(which may include, among others, ...)", which is no wider than "may include, but are not limited to";
- (3) as "if ... a pending hearing is continued to a date certain", with no "only";
- the five-day objection in the course.

The abuse bar, the choice of mediators and (4) match. (1)'s last sentence (no application where injunctive or similar equitable relief is the only remedy) doesn't touch a possession or money case, and the row doesn't need it. The 13-40-110(1)(a), (d) text is the VERIFIED Las Animas wording.

But round 1's quote edit wasn't applied, so the compelling-reasons example has no quote piece. In 13-22-311(1) the sentence sits between the two pieces the quote already has, so the fix joins them.

Replace (quote):
> compelling reasons why mediation should not be ordered. [...] Parties referred
with:
> compelling reasons why mediation should not be ordered. Compelling reasons may include, but are not limited to, that the costs of mediation would be higher than the requested relief and previous attempts to resolve the issues were not successful. Parties referred

### crt-co-prowers-sheriff-service-not-published: OK

The word diff against the VERIFIED `crt-co-las-animas-sheriff-service-not-published` changes only:
- the court names and the pointers;
- the first sentence ("the 15th JD's order page for Prowers lists no orders");
- the Quick Links and section menu pieces in place of 18-06's.

Every title 30, 13-40 and Rule 304 piece is found. The zone-fee wording and the 105.5(2) question are kept. The course points to the fee table posted in the sheriff's office (30-1-108) and the certified fee bill (30-1-109), not to the clerk.

### crt-co-prowers-sheriff-writ-not-published: OK

The word diff against the VERIFIED `crt-co-las-animas-sheriff-writ-not-published` changes only the court names, a pointer, and the added Quick Links piece and citation. All pieces are found in titles 13, 30 and 38 (the (a.5) victim-survivor piece with its line-break hyphen kept). These are kept as VERIFIED:
- the (gg) readings both ways;
- 122(4) quoted whole;
- the lien caution;
- the exempt list and the 38-20-116 steps.

### crt-co-prowers-sc-not-published: MINOR (the 24-11-101 holiday list is stated but neither quoted nor cited)

Round 1's `rule` edits are in and hold:
- **the full holiday list**, the Sunday-to-Monday shift and Columbus Day (24-11-101(1)-(2) and 306(a)(2) as they read);
- **the October 2027 example**: October 26, 2027 is a Tuesday; October 11, 2027 is the second Monday in October; October 8 is the Friday before;
- **the fax/email wording**: "no page says pleadings may be filed by fax or email", which is the clerk-filing row's width;
- **the appeal fallback**, which points to the transcript row's JDF 4 course.

Venue (13-6-411.5(1)-(2), with lesson 6's cautious course), 13-6-407(2)(b) and 410, Rules 504(a), 507, 511(b), 515(a) and 519, and (b.5) all match.

But round 1's quote and citation edits weren't applied, so the row's own holiday list has no 24-11-101 piece and no citation (Las Animas's row didn't need one because it pointed to its returns row's list). The fix adds the pieces, the same as the returns row's but without the spurious `[...]` (all machine-checked), and the citation.

Replace (quote):
> and any other day except Saturday or Sunday when the court is closed.
with:
> and any other day except Saturday or Sunday when the court is closed. [...] The first day of January, commonly called New Year's day; the third Monday in January, which shall be observed as the birthday of Dr. Martin Luther King, Jr.; the third Monday in February, commonly called Washington-Lincoln day; the last Monday in May, commonly called Memorial day; the nineteenth day of June, commonly called Juneteenth; the fourth day of July, commonly called Independence day; the first Monday in September, commonly called Labor day; the first Monday in October, commonly called Frances Xavier Cabrini day; the eleventh day of November, commonly called Veterans' day; the fourth Thursday in November, commonly called Thanksgiving day; the twenty-fifth day of December, commonly called Christmas day; and any day appointed or recommended by the governor of this state or the president of the United States as a day of fasting or prayer or thanksgiving, are hereby declared to be legal holidays [...] In case any of said holidays or any other legal holiday so designated falls upon a Sunday, then the Monday following shall be considered as the holiday,

Replace (citation):
> 13-6-411.5, 30-1-104(1)(b.5);
with:
> 13-6-411.5, 24-11-101(1)-(2), 30-1-104(1)(b.5);

---

## Contact edits

None. I checked the last 7 lines of `court-contacts-CO.csv` field by field against the saved pages (machine grep):
- **the phones:** 719-336-7424, 719-336-8947, 719-336-8946, 719-336-8929, 719-336-8314, 720-650-7664;
- **the fax:** 719-361-8022;
- **the emails:** becky.fletcher@, richard.chandler@, diane.crow@;
- **the codes:** Courtroom A 2599 570 6021, D 2598 395 4440, J 2596 349 6269, with D and J under Judges Davidson and Johnson;
- **the hours**, and the window's lunch closing.

Round 1's small claims clerk edit is in ("no page says pleadings may be filed by fax or email"). No line offers mail for a new eviction, and none sends the landlord to the clerk with questions. The email is published as a filing address only for transcript requests. The 8928/8929 difference is noted as the row notes it.

---

## Spot-check

Five high-stakes rules, read against the official text:
1. **C.R.S. 24-11-101(1)-(2), 24-11-110 and C.R.C.P. 306(a)(1)-(2).** Checked:
   - the eleven named days and the appointed days;
   - (2)'s Sunday-to-Monday shift, its return continuance, and "Nothing in this section shall prevent the issuing or serving of process";
   - 24-11-110's "shall neither be abated nor defaulted ... continued to the next succeeding full business day ... at the same time and place";
   - 306(a)(1)'s backward count, and 306(a)(2)'s list with Columbus Day and "any other day except Saturday or Sunday when the court is closed".

   With the calendar through 2030, the returns and small claims rows match, once the December 2029 overlap is stated.
2. **CJD 05-03 VI.D (amended effective November 1, 2026).** Checked:
   - each district posts its procedure "(if available)";
   - transcripts aren't started until payment is arranged;
   - districts "may sell" audio;
   - D.2(b): copies aren't the official record, only certified transcripts are;
   - D.2(c): parties in districts that don't sell request a transcript;
   - D.3: no listening;
   - D.3(a): ADA requests are considered case by case.

   The transcript row matches, with the quote completed.
3. **C.R.S. 13-6-410 with C.R.C.P. 411(a)-(b) and 519.** Checked:
   - the notice and bond within 14 days, the estimated record fee, and docketing within 35 days;
   - 411(b)'s designated transcription, prepared in or under the clerk's office within 42 days for recorded proceedings;
   - the small claims record, and the tape recording satisfying the transcript on a nominal fee.

   The transcript and small claims rows match, with the JDF 4 fallback.
4. **C.R.S. 13-22-311(1)-(4).** Checked:
   - discretionary referral "subject to the availability";
   - the abuse bar "at any time and regardless of prior participation";
   - the five-day objection, and "Compelling reasons may include, but are not limited to";
   - the choice of mediators;
   - (3)'s continuance to a date certain;
   - (4)'s no denial for failure to pay the mediator.

   The mediation row matches, with the quote completed.
5. **C.R.S. 13-40-111(1) and 13-40-112(1)-(3).** Checked:
   - a return "not less than seven days but not more than fourteen days after the day of issuing";
   - no default for possession before the close of business on the return day;
   - personal service only after victim-survivor notice, and posting only after diligent effort;
   - the mailing by the next business day after filing;
   - service at least seven days before the appearance.

   The returns, clerk-filing and sheriff-service rows match.
