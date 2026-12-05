# Independent check, round 3 (final): Grand County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-grand.csv` (10 rows, all NEEDS_REVIEW): 8 rows for Grand County Court (two of them statute-only sheriff rows) and 2 for its Small Claims Division. I checked it on 2026-12-05 from disk only, after both rounds' edits were applied. I didn't draft the rows or do rounds 1 or 2. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I read every row whole (`rule`, `quote`, `citation`, `notes`) and the 5 Grand contacts (lines 254-258 of `court-contacts-CO.csv`).

**Counts: 10 checked. OK 9, MINOR 1, SERIOUS 0** (2 staging edits; 0 contact edits).

**Did round 2 add an error?** No.
- **"sell them" is restored correctly.** The small claims row now reads "parties in a district that doesn't sell them request a transcript". That matches D.2(c): "In those judicial districts that do not provide this service, parties shall request a transcript". "This service" is D.2's selling of audio copies (read in my own `pdftotext -layout` of the directive).
- **The 13-6-410 wording is now conditional:** "so far as that would keep a small claims appellant from using the recording itself as the transcript on the nominal fee, 13-6-410 controls". That is the VERIFIED rows' form, and it's correct. One small point remains: "that" points only to the row's paraphrase of D.2(b)'s first sentence. The directive's other statements that the recording isn't the official record (D.2(b)'s second sentence, D.3) are left outside the condition. The VERIFIED `crt-co-15jd-transcript-requests` says "so far as the handout or the directive would keep". The fix below widens "that" to "the directive". The course was safe either way.
- **The clerk row's notes** now say "(quoted; the course doesn't depend on a call)". That's true: the ext. 7 sentence is in `quote`, and the rule states the number only as a contact. The notes don't send the landlord to the clerk, and neither does the rule.

**Every edit from rounds 1 and 2 is in the current text** (machine-checked: each new text occurs exactly once in its field, and each replaced text is gone from the file):
- **Round 1, clerk row:** the ext. 7 sentence in `quote`.
- **Round 1, small claims row:**
  - the CJD 05-03 measurement in `rule`, as round 2 corrected it;
  - the Transcript Request Form and ADA steps in the course;
  - the four directive pieces and the Transcript Request Form line in `quote`;
  - the directive in `citation`.
- **Round 2:** the clerk row's notes, and the small claims sentence. "doesn't request a transcript", "controls over that last point" and "(not restated; ..." no longer occur anywhere in the file.

What I did:
- **Quotes.** I used my own scripts (`python3 -I`, paths as arguments, in `/tmp/claude-1000/s/955936699601/scratchpad/chk-grand-r3/`).
  - **Normalization:** NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs, no-break spaces and form feeds handled; whitespace collapsed. Each quote was split on `[...]`, and each piece was tried three ways: as is, with a hyphen at a line break joined, and with that hyphen kept.
  - **Sources:**
    - the Grand `txt/` pages, with the three search pages left out;
    - my own `pdftotext -layout` of the six Grand PDFs, CJD 05-03, CJDs 13-01 and 23-03, and 2023 CO 24;
    - the saved E-Filing for Non-Attorneys text (`eagle/txt/`);
    - every `rules/lexis/` file, cut at its "Annotations" line;
    - the `CO/federal/` files, tags stripped;
    - C.R.S. 2026 titles 13, 24, 30 and 38, with page headers removed and every ANNOTATION block cut to the next section, part or article heading.
  - **All 270 pieces found, 0 missing.** I mapped each piece to its source:
    - the CJD 05-03 pieces are only in the directive;
    - the ext. 7 sentence is only on the county page;
    - the statutes are in their titles (13-6, 13-22, 13-40 in title 13; 24-11 in 24; 30-1, 30-10 in 30; 38-12-1502 and 38-20 in 38);
    - the rules are in `crcp-*` and `small-claims-5xx`;
    - 9058 is in the federal text, and Garate's sentence is in the opinion;
    - the orders are in `cjo-19-03-amended`, `cjo-25-02`, `cjo-22-08` and `cjo-list-p0`, the closures in `holidays`, and the handbook pieces in `small-claims-handout`.
  - **Planted negatives: 22 near misses, all caught**, each with its unaltered positive control found first:
    - districts that "do provide" this service; districts "shall sell"; copies "may be used" as the official record; ADA requests "granted"; Clerk's Office ext. 3;
    - a tape recording "without the payment" of a nominal fee; a record of "all county court proceedings"; TUESDAYS for small claims;
    - PO Box 129; closed noon to 2pm; ext. 9 for phone payments; "can E-File" with a fee waiver; the "second" business day in 13-40-112(2);
    - a "full-time student" in 411.5(1); "the plaintiff's property" in 411.5(2); ten days in Rule 504(a); fourteen days in Rule 511(b);
    - "Christmas Eve (observed)"; Cabrini Day on October 11, 2027; 24-11-110 without "full";
    - a document "filed when received"; a continuance "for any reason" in Rule 512(a).
  - **Inside `rule`:** 72 passages in single quotes across the 10 rows. All are in their row's own quote.
  - **With my two edits applied to a scratch copy:**
    - each old text occurs once in its row;
    - all 271 pieces are found;
    - every passage in single quotes is still in its quote.
- **Pointers.** All 120 mentions of `crt-`, `co-` and `edu-` ids in `rule`, `notes`, `citation`, `lease_row` and `quote` resolve to `court-rules-CO.csv`, the staging file or `lease-clauses.csv` ("co-tenant", "co-tenants" and "co-sponsored" excluded).
- **Word diffs against the VERIFIED rows the drafter adapted:**
  - **the two sheriff rows (against Prowers):** only the court names, the pointers, the 14th JD listing and the 19-03 Amended sentence change. That sentence is right: the order lists "the Grand County Sheriff’s Department" among the agencies that enforce it.
  - **handbook (against Routt):** the title split, the 15-day count, and Routt's mediation sentence dropped.
  - **small claims (against Moffat's Tuesday row):** the Grand facts, the CJD 05-03 sentence, the 15-day count, and the transcript and ADA steps.
- **Calendar.** I spot-recomputed with my own `cal.py`:
  - **Holidays used:**
    - the 24-11-101(1) days, with (2)'s Sunday-to-Monday shift;
    - Rule 306(a)(2)'s Columbus Day;
    - a Friday closure before each Saturday holiday (published for 2027, assumed after).
  - **Two of the returns row's examples:**
    - **January 4, 2027 (a Monday):** January 18 is a holiday, so the latest return is Friday, January 15, and service is due by Friday, January 8 (4 days).
    - **December 18, 2029 (a Tuesday):** Tuesday, January 1, 2030 is a holiday, so the latest return is Monday, December 31. Its seventh day before is Tuesday, December 25, so service is due by Monday, December 24 (6 days).
  - **The other dated examples also match:**
    - January 11, 2027: return January 25, serve by January 15;
    - November 4, 2027: return November 18, serve by November 10;
    - December 11 and 18, 2028: returns December 22 and 29.
  - **Small claims:**
    - a Wednesday, July 19, 2028 trial serves by Monday, July 3, 2028;
    - January 9 and 16, 2030 trials serve by Monday, December 24 and Monday, December 31, 2029.
  - **The whole tally** for every open weekday from December 7, 2026 through 2030 reproduces 933 (7 days), 31 (6) and 49 (4).
- **Read whole or in the part a row states:**
  - C.R.S. 13-6-410 (whole); 13-40-111(1); 13-40-112 (whole); 24-11-110;
  - CJD 05-03 VI.D (whole, with D.3(a) after the page break);
  - C.R.C.P. 504 (whole);
  - 14th JD order 19-03 Amended's enforcement paragraph;
  - the Judges and Staff entries for Grand County;
  - the VERIFIED `crt-co-14jd-cjo-19-02-audio`, `crt-co-15jd-transcript-requests` and `crt-co-moffat-sc-tuesday-returns` rows;
  - `docs/court-research.md`, and the decision-log sections the prompt names ("Site search evidence void", the targeted fixes, and Grand's drafting and rounds 1-2).

## FINDINGS

### crt-co-grand-clerk-filing: OK

Round 1's quote addition and round 2's notes fix are right. The ext. 7 sentence is verbatim on the county page, between "Please note the guidelines below." and "Guidelines for Pro-Se e-mailed documents:". The notes' "(quoted; ...)" is now true.

These all match their pages:
- the address with PO Box 192;
- the three hour statements;
- 2025-02 and 22-08;
- the email guidelines;
- the three e-filing lines;
- the payment lines;
- 13-40-112(2) (read whole, with (4)'s "business days");
- 13-40-113.5(1)(b), (e).

The course follows the settled mail-filing fix:
- a new eviction at the counter, with the reason;
- a money or small claims complaint also by mail to the PO Box address;
- with a fee waiver, later papers at the counter, by mail or by email.

No step sends the landlord to the clerk with questions.

### crt-co-grand-returns: OK

Every statement has its quote and citation:
- the "Civil return dates are anytime" line;
- the judges;
- 2025-02's ground;
- 13-40-110(3.5), 111(1), 112(1)-(3), 113(4)(a) and 115(1);
- Rules 303.1(b), 304(b)(2), (c), 306(a)(1)-(2), 312(a) and 355(a)-(b);
- 24-11-101(1)-(2), 24-11-110 and the 2027 closures.

The counts and examples are right (calendar above).

The course is safe under every reading:
- the latest open weekday in the 7-to-14-day window;
- file on the Tuesday before a Monday holiday;
- another adult or a process server from the start;
- mailing by the next business day;
- in-hand service after victim-survivor notice;
- the alias summons;
- 14 days counted back in a money case;
- the 24-11-110 continuance.

### crt-co-grand-remote: OK

These match the virtual page and the county page:
- the prior-approval sentence;
- Courtroom 1 (Hoak, 2598 324 6432);
- Courtroom 2 (Catanzarite, no code);
- 720-650-7664;
- the livestream sentence;
- the appearing-virtually link;
- the Combined Courts ext. 7.

The 13-40-113.5 and 113(4)(c) pieces and Rule 343(i)'s sentence are verbatim. The statute controls over the page in a residential county court eviction. The course is safe:
- JDF 105 at least 48 hours ahead;
- be ready to appear in person;
- connect with the code the court gives;
- call the court to reconnect if disconnected (a contact for reconnecting, not a referral with questions).

### crt-co-grand-self-help: OK

These all match the county page and Judges and Staff:
- the Free Self Help line;
- the Sherlock number;
- 14SelfHelp@;
- Linda Manguso;
- meeting # 2591 679 6541#;
- the no-legal-advice sentence and CJD 13-01;
- Northwest Colorado Legal Services;
- the blank forms;
- Find a Mediator and Request an Interpreter;
- Susan Ritschard (Wednesdays, ext. 3).

### crt-co-grand-mediation-not-published: OK

The nine listed orders hold no mediation order, and the county page has only Find a Mediator. The 13-40-110(1)(a), (d) and 13-22-311(1), (3), (4) text is the VERIFIED Prowers wording, and its pieces are verbatim in title 13.

### crt-co-grand-eviction-resources: OK

The document pieces are verbatim in `eviction-resources-2023-09` (my own `pdftotext` and the saved text). The CARES/1502 pieces are found:
- 9058 in the federal text;
- Garate ¶ 17 in the opinion;
- 38-12-1502(1) in title 38.

The 30-day course is safe under every reading.

### crt-co-grand-sheriff-service-not-published: OK

This is the VERIFIED Prowers row with the court names, pointers and the 19-03 Amended sentence changed (word diff). The new sentence matches the order. The 30-1-104 to 116, 13-40-112 and Rule 304 pieces are verbatim. The open questions are left to the courts as settled.

### crt-co-grand-sheriff-writ-not-published: OK

This is the VERIFIED Prowers row with only the court names and pointers changed (word diff), and all its pieces are verbatim.

### crt-co-grand-sc-wednesday-returns: MINOR (13-6-410's record sentence is stated but not quoted, and the conditional's "that" is narrower than the VERIFIED form)

**Round 2's text is right.** "sell them" matches D.2(c), and the conflict is now conditional, as in the VERIFIED rows. The rest holds:
- the WEDNESDAYS line;
- 13-6-406, 410 and 411.5(1)-(3);
- Rules 504(a), (c)(1), 507, 511(b), 512(a) and 515(a);
- the counted-back 15 days and the dated Wednesday examples;
- 24-11-101(2) beside 24-11-110 for a Wednesday holiday;
- the transcript and ADA steps;
- the venue course and lesson 6.

**Two small gaps:**
- **The record sentence isn't quoted.** The rule says "A record is made of every small claims proceeding ... (C.R.S. 13-6-410)". The quote has only 13-6-410's tape recording sentence, not its first sentence ("A record shall be made of all small claims court proceedings ..."). The fix adds it; it's verbatim in title 13.
- **The conditional's "that" is narrow.** "so far as that would keep" reaches back only to the row's paraphrase of D.2(b)'s first sentence. Two other statements bear on using the recording as the transcript, and the row doesn't restate them:
  - D.2(b)'s second sentence: "Only certified transcripts by reporters or authorized transcribers pursuant to this CJD shall be used as the official records of court proceedings."
  - D.3: "the recording is not the official record of the proceeding."

  Saying "the directive" brings them under the same condition, as the VERIFIED `crt-co-15jd-transcript-requests` does ("so far as the handout or the directive would keep ...").

The course was safe either way, so this is MINOR.

In `quote`, replace:
> [...] A tape recording of the trial proceedings shall satisfy
with:
> [...] A record shall be made of all small claims court proceedings, and either the plaintiff or the defendant may appeal pursuant to county court rules. [...] A tape recording of the trial proceedings shall satisfy

In `rule`, replace:
> so far as that would keep a small claims appellant
with:
> so far as the directive would keep a small claims appellant

### crt-co-grand-sc-handout-2011: OK

This is the VERIFIED Routt row with:
- the court name;
- the title split ('Small Claims Handbook', subtitled 'A Guide for Non-Lawyers');
- the shared 15-day count with the holiday list;
- Routt's mediation sentence dropped.

Each conflict quotes both sides, with the higher rule controlling:
- venue, conditional on the reading;
- the 30-day set-aside against Rule 515(d);
- the stricter server sentence, safe to follow.

All its pieces are verbatim; the 16 handbook pieces are in `small-claims-handout`. The handbook's 13-6-410 appeal line points to the 19-02 row, and the record sentence is in this row's own quote.

---

## Contact edits

None. I checked lines 254-258 of `court-contacts-CO.csv` against the saved pages:
- **Addresses:** 307 Moffat Avenue, and the PO Box 192 mailing address.
- **Phones:** 970-725-3357 (ext. 7) and 720-650-7664.
- **Emails:** grandclerk@, 14SelfHelp@ and heather.harms@.
- **Hours:** all three statements.
- **Codes:** Courtroom 1's 2598 324 6432; none for Courtroom 2; meeting # 2591 679 6541#.
- **Judges:** Catanzarite (county court, Grand only); Hoak, Wright, Schneider (Chief) and Hertzke, each listed for all three counties on Judges and Staff.
- **Staff:** Heather J. Harms (Clerk of Court, Jury Commissioner, Probate Registrar); Linda Manguso; Susan Ritschard.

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
   - D.2(b), copies not the official record, and only certified transcripts as the official record;
   - D.2(c), a transcript "In those judicial districts that do not provide this service";
   - D.3, no listening;
   - D.3(a), ADA requests "considered on a case-by-case basis".

   The small claims row matches once the "the directive" fix is applied.
2. **C.R.S. 13-6-410:**
   - "A record shall be made of all small claims court proceedings";
   - appeal under the county court rules;
   - the tape recording satisfying the transcript "upon the payment of a nominal fee by the appellant".

   The small claims and handbook rows match. The small claims row's quote gains the first sentence with the fix.
3. **C.R.S. 13-40-111(1) and 13-40-112(1)-(4):**
   - a return "not less than seven days but not more than fourteen days after the day of issuing";
   - no default for possession before the close of business;
   - personal service only, after victim-survivor notice;
   - posting after diligent effort;
   - mailing "no later than the next business day following the day on which the plaintiff files the complaint";
   - service at least seven days before the appearance;
   - "business days" excluding legal holidays.

   The returns and clerk rows match.
4. **C.R.S. 24-11-110:** a filing, appearance or return on a closed day "shall neither be abated nor defaulted, but the same shall stand continued to the next succeeding full business day at such public office at the same time and place". The returns and small claims rows match.
5. **C.R.C.P. 504(a), (b), (c)(1):**
   - service "at least fifteen days prior to the trial date";
   - personal service under Rule 304(c), (d) and (e);
   - the clerk's certified mail within three days of filing.

   The small claims and handbook rows match. The Wednesday examples are counted back under 306(a) (calendar above).

**Lead (not an edit to this unit):** the VERIFIED `crt-co-moffat-sc-tuesday-returns` and `crt-co-routt-sc-returns-mediation` also say "A record is made of every small claims proceeding ... (C.R.S. 13-6-410)" without 13-6-410's first sentence in their quote. A targeted fix can add the same piece to each.
