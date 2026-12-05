# Independent check, round 2: Grand County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-grand.csv` (10 rows, all NEEDS_REVIEW): 8 rows for Grand County Court (two of them statute-only sheriff rows) and 2 for its Small Claims Division. I checked it on 2026-12-05 from disk only, after round 1's five edits were applied. I didn't draft the rows or do round 1. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I read every row whole (`rule`, `quote`, `citation`, `notes`) and the 5 Grand contacts (the last 5 lines of `court-contacts-CO.csv`).

**Counts: 10 checked. OK 8, MINOR 2, SERIOUS 0** (2 staging edits; 0 contact edits).

**Did round 1 add an error?** No serious one. Its pieces all check out:
- the four CJD 05-03 quote pieces are verbatim in VI.D.2, D.2(b), D.2(c) and D.3(a), and the labels are right;
- the D.3(a) ADA step is safe;
- the Transcript Request Form is on the county page, in the line just before the recordings line;
- the clerk row's ext. 7 sentence is verbatim on the county page.

Two small slips came in with it:
- **Small claims row:** the inserted sentence reads "parties in a district that doesn't request a transcript", which drops "sell them" and so says the opposite of D.2(c). It also states flatly that 13-6-410 "controls over" D.2(b). The VERIFIED `crt-co-14jd-cjo-19-02-audio` and `crt-co-15jd-transcript-requests` rows state that conditionally.
- **Clerk row:** its notes still say the ext. 7 sentence is "not restated", but it is now quoted and stated in the row.

What I did:
- **Quotes.** I used my own scripts (`python3 -I`, paths as arguments, in `/tmp/claude-1000/s/955936699601/scratchpad/chk-grand-r2/`).
  - **Normalization:** NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs, no-break spaces and form feeds handled; whitespace collapsed. Each quote was split on `[...]`, and each piece was tried three ways: as is, with a hyphen at a line break joined, and with that hyphen kept ("victim-survivor").
  - **Sources:**
    - the Grand `txt/` pages, with the three search pages left out;
    - the Eagle copy of `e-filing-non-attorneys.txt`;
    - every `rules/lexis/` file, cut at the "Annotations" line;
    - my own `pdftotext -layout` of `rules/cjd/CJD_05-03_amended_eff_2026-11-01.pdf` and of 2023 CO 24;
    - the `CO/federal/` files, tags stripped;
    - C.R.S. 2026 titles 13, 24, 30 and 38, with page headers removed and every ANNOTATION block cut to the next section, part or article heading.
  - **All 270 pieces found, 0 missing.** Each is in the source its citation names (mapped piece by piece):
    - the 4 directive pieces only in CJD 05-03;
    - Garate's sentence in the opinion;
    - the order listing pieces in `cjo-list-p0`;
    - the closures in `holidays`;
    - the handbook pieces in `small-claims-handout`;
    - the statutes in their titles and the rules in `crcp-*` and `small-claims-5xx`.
  - **Planted negatives: 27 near misses, all caught**, each with its unaltered positive control found first:
    - ext. 3 for the Clerk's Office; recordings "are available"; districts "shall sell"; copies "may be used" as the official record; parties "may request" a transcript; ADA requests "granted"; TUESDAYS for small claims; returns to 4:00 PM; PO Box 129; closed noon to 2pm; ext. 9 for phone payments; "can E-File" with a fee waiver;
    - a transposed Courtroom 1 code; Stella Munoz with a transposed meeting number; Stella Munoz for Grand; a tape recording "without the payment"; a "full-time student" in 13-6-411.5(1); "the plaintiff's property" in 411.5(2); Juneteenth observed June 19, 2027; Cabrini Day October 11, 2027;
    - "two weeks" in 13-40-113.5(2); seven days to object in 13-22-311(1); Thanksgiving on the fourth Friday; 24-11-110 without "full"; 2025-02 filings "by mail"; mailing by the "second" business day; rental assistance "after filing".
  - **Inside `rule`:** 62 passages in single quotes. All are in their row's own quote, after possessive apostrophes are excluded.
  - **With my two edits applied to a scratch copy:** each old text occurs once in its field and once in its row. The edited `rule` puts no new passage in single quotes, and "nominal fee" is in the row's 13-6-410 quote.
- **Pointers.** All 120 mentions of `crt-`, `co-` and `edu-` ids in `rule`, `notes`, `citation` and `lease_row` resolve to `court-rules-CO.csv`, the staging file or `lease-clauses.csv` (machine-checked; "co-tenant", "co-tenants" and "co-sponsored" excluded).
- **Calendar** (`cal.py`, my own):
  - **Issue dates:** every open weekday from December 7, 2026 through December 31, 2030.
  - **Holidays:** the 24-11-101(1) days, with (2)'s Sunday-to-Monday shift; Rule 306(a)(2)'s Columbus Day; and a Friday closure before each Saturday holiday. Those closures are published for 2027 and assumed after that.
  - **Latest return:** 7 to 14 days out, on an open weekday. Service is due 7 days before it, moved back past any closed day.
  - **Results:**
    - **Tally: 7 days for 933, 6 for 31, 4 for 49**, exactly as the notes say.
    - **The 49 four-day cases** are all Mondays one or two weeks before a Monday holiday, observed holidays included (July 5, 2027; November 12, 2029). The notes' 2027 list is right.
    - **Filing on the Tuesday instead** gives 7 days in all 49 cases, and none of those Tuesdays is closed.
    - **Every dated example in `rule` is right:**
      - January 4, 2027: return January 15, serve by January 8;
      - January 11, 2027: return January 25, serve by January 15;
      - December 11 and 18, 2028: returns December 22 and 29;
      - November 4, 2027: return November 18, serve by November 10;
      - December 18, 2029: return December 31, serve by December 24.
    - **The 6-day cases** all fall around a holiday or closure on another weekday (including the Friday closures).
  - **Wednesday small claims** (every Wednesday from December 9, 2026 through 2030):
    - The fifteenth day before is always a Tuesday. It moves only for July 19, 2028 (to Monday, July 3), July 4, 2029 (to June 18), and January 9 and 16, 2030 (to Monday, December 24 and Monday, December 31, 2029).
    - The Wednesday holidays are July 4, 2029, June 19, 2030 and December 25, 2030, as the row says.
- **Read whole or in the part a row states:**
  - C.R.S. 13-6-410; 13-6-411.5 (whole); 13-22-311 (whole); 13-40-110(3.5); 13-40-112 (whole); 38-12-101 to 106 (headings, for "part 1");
  - CJD 05-03 VI.D (whole, with D.3(a) after the page break);
  - the county page's Highlights, filing, Frequently Requested Forms, self-help and Combined Courts lines, with its links;
  - the Judges and Staff entries;
  - the 2027 closure list;
  - the VERIFIED `crt-co-14jd-cjo-19-02-audio` (as it stands now, with its D.3(a) sentence), `crt-co-15jd-transcript-requests` and `crt-co-prowers-returns` rows;
  - `docs/court-research.md` and the decision-log sections the prompt names.

## FINDINGS

### crt-co-grand-clerk-filing: MINOR (notes still call the ext. 7 sentence "not restated")

Round 1's quote addition is right:
- "If you have questions, you can contact the Clerk’s Office at 970-725-3357 ext. 7 during regular business hours." is verbatim on the county page, between "Please note the guidelines below." and "Guidelines for Pro-Se e-mailed documents:".
- The rule's "the Clerk's Office at ext. 7" now has its quote.
- The rule gives the number only as a contact and doesn't send the landlord to the clerk with questions.

The rest holds:
- the address with PO Box 192;
- the three hour statements;
- 2025-02 and 22-08;
- the three e-filing lines;
- 13-40-112(2)'s next-business-day mailing (read whole, with (4)'s "business days");
- 13-40-113.5(1)(b), (e);
- the counter for a new eviction;
- mail for a money or small claims complaint to the PO Box address the Collections page gives;
- the fee-waiver course.

The notes still say of that sentence "(not restated; the course doesn't depend on a call)". Since round 1 it is quoted and stated, so the note is now untrue. The fix corrects the fact. It doesn't record the round.

In `notes`, replace:
> (not restated; the course doesn't depend on a call)
with:
> (quoted; the course doesn't depend on a call)

### crt-co-grand-returns: OK

**Every statement matches its quote:**
- the "Civil return dates are anytime" line, Judge Catanzarite and Magistrate Wright;
- 2025-02;
- 13-40-110(3.5) (read: disclose "on the complaint or with the return of service" with the tenant's consent);
- 111(1), 112(1)-(3), 113(4)(a) and 115(1);
- Rules 303.1(b), 304(b)(2), (c), 306(a)(1)-(2), 312(a) and 355(a)-(b);
- 24-11-101(1)-(2) and 24-11-110;
- the 2027 closures.

**The counts and dated examples are right** (calendar above). The course is safe under every reading:
- the latest open weekday;
- file on the Tuesday before a Monday holiday;
- another adult or a process server from the start;
- mailing by the next business day;
- in-hand service after victim-survivor notice;
- the alias summons;
- the money case's 14 days counted back;
- the 24-11-110 continuance.

Assuming the Friday closures after 2027 only shortens counts, and no `rule` statement depends on it.

The posting clause's "(13-40-112(1))" follows the victim-survivor clause, which is (1), and the citation field carries (1)-(3). The wording is the VERIFIED Prowers row's, unchanged.

### crt-co-grand-remote: OK

These all match the virtual page and county page:
- the prior-approval sentence;
- Courtroom 1 (Hoak, 2598 324 6432);
- Courtroom 2 (Catanzarite, no code under "Instructions for joining by phone");
- 720-650-7664;
- the livestream sentence;
- "Click Here if you are Appearing Virtually";
- the Combined Courts number.

The statute pieces match:
- 13-40-113.5(2)'s "no later than one week after ... to the extent practicable" (rendered "within about a week");
- the 48-hour discretion.

The statute controls over the page in a residential county court eviction, as settled. The course is safe:
- JDF 105 at least 48 hours ahead;
- be ready to appear in person;
- the code the court gives;
- the number for reconnecting.

### crt-co-grand-self-help: OK

These all match the county page and Judges and Staff:
- the "Free Self Help program" line;
- the Sherlock numbers;
- 14SelfHelp@;
- Linda Manguso (Self-Represented Litigant Coordinator, Grand County);
- meeting # 2591 679 6541#;
- the no-legal-advice sentence and CJD 13-01;
- Northwest Colorado Legal Services;
- Susan Ritschard (Wednesdays, ext. 3).

No step sends the landlord to the clerk with questions.

### crt-co-grand-mediation-not-published: OK

The nine listed orders hold no mediation order. The county page has only Find a Mediator, and its small claims line names none. 13-22-311 was read whole, and the row matches (1), (3) and (4):
- the abuse bar;
- the five-day objection with "compelling reasons", which "may include, but are not limited to" cost and failed earlier attempts;
- the choice of mediators;
- the continuance to a date certain;
- no denial for failing to pay the mediator.

The 13-40-110(1)(a), (d) text is the VERIFIED wording.

### crt-co-grand-eviction-resources: OK

The document pieces are verbatim in `eviction-resources-2023-09` ("8/13/21", the ERAP sentence, the FAQ topic, "should consider", "Require landlords to apply for rental assistance before filing").

The CARES/1502 sentence's pieces are all present:
- 9058(a)(2) and (c)(1) in the federal text;
- Garate ¶ 17 in the opinion;
- 38-12-1502(1) in title 38.

The 30-day course is safe under every reading.

### crt-co-grand-sheriff-service-not-published: OK

The 30-1-104 pieces are all verbatim in title 30:
- (a.5), (b.5), (h.5)(I)-(II) and (2);
- 105.5(1)-(2), 106(1), 108, 109 and 116(1);
- 30-10-515.

13-40-112(1)-(3) and Rule 304(c), (d)(1) are verbatim too.

19-03 Amended names the "Grand County Sheriff’s Department" only among the enforcing agencies. The open questions ((h.5)(II), 105.5(2)'s $35, (a.5) for a notice to quit) are left to the courts as settled. The course is safe:
- a process server or another adult from the day the summons issues;
- the fee figures as upper limits;
- the certified fee bill;
- the alias summons.

### crt-co-grand-sheriff-writ-not-published: OK

These pieces are all verbatim:
- 13-40-115(3) and 122(1)(a)-(c), (a.5), (2), (2.5), (3), (4) (quoted whole);
- 30-1-104(1)(gg), (1.5), (2), 106(1) and 116(1);
- 38-20-102(3)(a) and 116(1)-(2).

The settled cautions are all there:
- the whole-house lien;
- (gg) read both ways;
- the fifteen-day notice and the publication step.

### crt-co-grand-sc-wednesday-returns: MINOR (round 1's directive sentence drops "sell them", and states the 13-6-410 conflict flatly)

**What round 1 added is sourced right:**
- the four CJD 05-03 pieces are verbatim in VI.D.2, D.2(b), D.2(c) and D.3(a) (the last after the page break following D.3);
- the citation's "VI.D.2, 2(b)-(c), 3(a)" labels are right;
- the Transcript Request Form is on the county page, directly before the recordings line, under Frequently Requested Forms;
- the ADA step ("ask for it as an Americans with Disabilities Act request") is safe, and matches the VERIFIED `crt-co-14jd-cjo-19-02-audio` course.

**Two problems in the inserted sentence:**
- **"parties in a district that doesn't request a transcript":** with "sell them" missing, this reads as if parties in a district that doesn't request a transcript do something unnamed, or as if the district requests transcripts. D.2(c) says "In those judicial districts that do not provide this service, parties shall request a transcript".
- **"for a small claims appeal 13-6-410 controls over that last point":** this states a conflict flatly. D.2(b) speaks of copies, and 13-6-410 of the tape recording itself, so read together they may fit. The VERIFIED `crt-co-14jd-cjo-19-02-audio` and `crt-co-15jd-transcript-requests` rows say "so far as ... would keep a small claims appellant from using the recording itself as the transcript on the nominal fee, the statute controls".

The course was safe either way, so this is MINOR.

**The rest matches:**
- the WEDNESDAYS line;
- 13-6-406, 410 and 411.5(1)-(3) (read whole);
- Rules 504(a), (c)(1), 507, 511(b), 512(a) and 515(a);
- 24-11-101(2) beside 24-11-110 for a Wednesday holiday (both give the Thursday);
- the venue course and lesson 6;
- "part 1 of article 12 of title 38" (38-12-101 to 106: deposits, late fees, pet deposits and pet rent).

In `rule`, replace:
> parties in a district that doesn't request a transcript, and audio copies aren't the official record for an appeal (CJD 05-03 VI.D.2, 2(b)-(c)); for a small claims appeal 13-6-410 controls over that last point;
with:
> parties in a district that doesn't sell them request a transcript, and audio copies aren't the official record for an appeal (CJD 05-03 VI.D.2, 2(b)-(c)); so far as that would keep a small claims appellant from using the recording itself as the transcript on the nominal fee, 13-6-410 controls;

### crt-co-grand-sc-handout-2011: OK

Unchanged by round 1. The VERIFIED Routt row's measurements hold, read again against 13-6-411.5 whole and Rule 515(d):
- venue (conditional on the reading of "the defendant's property");
- the 30-day set-aside;
- the stricter server sentence;
- entity representation;
- the fits.

The shared 15-day count is right (calendar above). The handbook title in `rule` is split as on the page. The `citation` field's "Small Claims Handbook, A Guide for Non-Lawyers" is a citation, not a quotation.

---

## Contact edits

None. I checked the last 5 lines of `court-contacts-CO.csv` against the saved pages:
- **Addresses:** 307 Moffat Avenue, and the PO Box 192 mailing address.
- **Phones:** 970-725-3357 (ext. 7) and 720-650-7664.
- **Emails:** grandclerk@, 14SelfHelp@ and heather.harms@.
- **Hours:** all three statements.
- **Codes:** Courtroom 1's 2598 324 6432; none for Courtroom 2; meeting # 2591 679 6541#.
- **Judges:** Catanzarite, Hoak, Wright, Schneider (Chief) and Hertzke, each listed for Grand County on Judges and Staff.
- **Staff:** Linda Manguso and Susan Ritschard.

**Filing routes:**
- No line offers mail for a new eviction. The clerk line puts it at the counter, with the 13-40-112(2) reason.
- Money and small claims go to the counter or by mail to the PO Box.
- No line sends the landlord to the clerk with questions.
- There is no sheriff_civil row, and the clerk line says why.

---

## Spot-check

Five high-stakes rules, read against the official text:
1. **CJD 05-03 VI.D (amended effective November 1, 2026):**
   - D.2's "may sell ... if available";
   - D.2(b), copies not the official record "for purposes of appeal, motions or other court proceedings";
   - D.2(c), "parties shall request a transcript" where copies aren't sold;
   - D.3, no listening;
   - D.3(a), ADA requests "considered on a case-by-case basis".

   The small claims row matches once the fix above is applied.
2. **C.R.S. 13-6-410 and 13-6-411.5(1)-(3):**
   - a record of all small claims proceedings, and the tape recording satisfying the transcript "upon the payment of a nominal fee";
   - venue where a defendant "resides, is regularly employed, is a student at an institution of higher education, or has an office for the transaction of business";
   - (2)'s "defendant's property" exception for part 1 actions;
   - (3)'s waiver by defending on the merits.

   The small claims and handbook rows match. Their course files in the defendant's county, which (3) doesn't change.
3. **C.R.S. 13-40-112(1)-(4) with 13-40-110(3.5):**
   - personal service only after victim-survivor notice;
   - posting after diligent effort;
   - mailing "no later than the next business day following the day on which the plaintiff files the complaint";
   - service at least seven days before the appearance;
   - "business days" excluding legal holidays;
   - disclosure with the tenant's consent.

   The returns, clerk and service rows match.
4. **C.R.S. 13-22-311(1), (3), (4):** the abuse bar, the five-day objection, the date-certain continuance and the no-denial-for-nonpayment rule. The mediation row matches.
5. **C.R.S. 24-11-101(1)-(2), 24-11-110 and C.R.C.P. 306(a)(1)-(2), with the calendar through 2030:**
   - the eleven named days and the Sunday rule;
   - the continuance to "the next succeeding full business day ... at the same time and place";
   - the backward count with Columbus Day and closed days.

   The 933/31/49 tally, the dated return examples and the Wednesday dates all match.

**Lead (not an edit to this unit):** `crt-co-14jd-cjo-19-02-audio` now carries the D.3(a) sentence, as round 1's lead asked, so `crt-co-moffat-sc-tuesday-returns` and `crt-co-routt-sc-returns-mediation` are covered through that pointer.
