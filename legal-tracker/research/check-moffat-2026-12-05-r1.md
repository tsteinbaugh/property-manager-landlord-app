# Independent check, round 1: Moffat County Court, Small Claims Division, and the 14th JD

Staging file: `legal-tracker/research/staging/court-moffat.csv` (16 rows, all NEEDS_REVIEW): 4 district rows for the 14th Judicial District (Grand, Moffat, Routt) and 12 court rows. I checked it on 2026-12-05 from disk only. I fetched nothing, ran no backend tests and edited nothing but this report. I didn't draft the rows. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 16 checked. OK 11, MINOR 5, SERIOUS 0** (8 edits in staging; no contact edits).

No SERIOUS findings. The five MINOR findings:
- **crt-co-14jd-cjo-2025-02-filings:** C.R.C.P. 5 isn't on disk: `rules/lexis/` has no C.R.C.P. 5 file, and no saved rule quotes its filing sentence. So the district-court side of 2025-02's rejection grounds can't be measured. The row measures only county court papers, and rightly so. But its course tells the landlord to ask for acceptance only for "a county court paper". The course should ask for acceptance of any paper refused only for its form, and cite 305(e) for county court. That request is safe whatever C.R.C.P. 5 says. The notes should also say that no fit or conflict is stated for district court papers. A targeted read of C.R.C.P. 5 (Lexis, in Chrome) could settle it later.
- **crt-co-14jd-cjo-19-02-audio:** The appeal course leaves out C.R.C.P. 411(a)'s third step: docket the case in the district court and pay the docket fee within 35 days after the notice of appeal. It also doesn't say that a small claims appeal takes the same notice, bond and docketing steps (Rule 519, 411).
- **crt-co-moffat-sheriff-service-fees:** The course offers email to submit papers, but payment must be in advance. The page gives only two ways to pay: in the office, or by a check or money order sent by mail. The course should say so.
- **crt-co-moffat-sheriff-eviction-service:** The course says "if service hasn't been made at least 7 days before the return, use another adult who isn't a party". By then no one can serve in time, so the step can't be done. With the latest return, the last day to serve is 7 days after the summons issues, and the office generally takes up to two weeks. The course should say that another adult is the surer choice, and send the landlord to the alias-summons step if the return shows no service by the last day.
- **crt-co-moffat-sc-handout-2011:** The row says 13-6-411.5(2) applies "without limiting it to a claim against a landlord", and so counts the handbook's "(if the Defendant is the Landlord)" as a conflict. But the statute's "the defendant's property" can be read as limiting the exception to a landlord (owner) defendant. Under that reading the handbook's limit matches. That is the very reason the row leaves a landlord's own claim to the courts. The conflict should be sized to the texts: on this point the handbook matches one reading, and its deposit-only limit is narrower than the part 1 actions under either reading. The course is unchanged. Notes only: the handbook's "Judgment or dismissal" goes beyond Rule 515(d), which covers a default only.

What I did:
- **Quotes.** I wrote and ran my own script (`python3 -I`, paths as arguments, in the scratchpad), not the drafter's builder.
  - Normalization: each quote is split on `[...]`; NFKC folding; curly quotes and dashes folded; zero-width spaces, soft hyphens and BOMs dropped; whitespace collapsed. Each piece is tried in three forms: with a lowercase hyphen at a line break joined, with the hyphen kept and the line joined, and as is.
  - HTML is read straight from the saved pages with my own tag stripper. Inline tags are dropped without a space and block tags become a space. My first pass put a space at every tag, which split "Handout ." and "Codes :"; that was my parser, not the quotes. PDFs are read with my own `pdftotext` runs, plain and `-layout`, not the derived `txt/` copies.
  - Sources:
    - every `courts/moffat/*.html`;
    - the six order PDFs (`cjo-media-*`, `cjo-19-02.pdf`), `media-6701`, `small-claims-handout.pdf` and `sheriff-info-sheet.pdf`;
    - `txt/sheriff-fee-sheet-transcript.txt` (see below) and `chrome-county-sheriff-2026-12-05.txt`;
    - the Eagle unit's `txt/e-filing-non-attorneys.txt`;
    - every `rules/lexis/*.txt`, cut at its first "Annotations"/"ANNOTATION" line;
    - C.R.S. 2026 titles 13, 18, 24, 30 and 38, with every ANNOTATION block cut to the next section heading;
    - `federal/usc-15-9058.htm` and the 2023 CO 24 opinion PDF.
  - **All 309 pieces are found, none only in an annotation.**
  - Each piece's source matches its citation:
    - the county page, location page, Judges and Staff, virtual page, Collections D14, the listing and the searches, each in its own file;
    - each order in its own PDF;
    - the sheriff's lines in `sheriff-civil-services.html` (and the same text in `sheriff-records-civil.html`), the information sheet PDF, the fee transcript and the Chrome read of the county page;
    - 13-x only in title 13, 18-9-117 only in title 18, 24-11-110 only in title 24, 30-1 only in title 30, and 38-12-1502 only in title 38;
    - each C.R.C.P. piece in its own rule file (121 § 1-26, 303.1, 304, 305, 305.5, 312, 343, 355, 411, 503, 504, 507, 508, 509, 511, 512, 515, 519, 520);
    - 9058(c) in the U.S.C. file, and the "thirty days' notice" sentence only in the opinion.
  - **Planted negatives: 40 tests, all caught (37 near misses and 3 annotation-only pieces); 2 positive controls found.** None repeats the drafter's 35.
    - Annotation-only pieces, each found in the raw file and gone once annotations are cut:
      - title 13's "An actual appearance always cures a";
      - title 30's "The mileage fee prescribed for the";
      - title 13's 13-40-108 annotation "Acknowledgment of receipt of notice is".
    - Near misses:
      - Wednesday small claims returns; 8:00 for the civil return window; Courtroom B code 2595 101 2850; self-help meeting # 2591 679 6514#; Grand's PO Box 129; Pay-by-Phone opt #9;
      - 22-07 "ten business days"; 2025-02 "will be accepted" from represented parties; 2025-02 accepting "by fax"; Rule 305(e) "may refuse"; 2022-08 "filed when received"; 19-02 "does have necessary technology"; ERAP "8/13/22";
      - Rule 411(a) "21 days"; 13-6-410 "without any fee"; Rule 515(d) "sixty days"; 13-6-403 "five thousand dollars"; Rule 304(c) "twenty-one years"; 18-9-117 "class 3 misdemeanor"; 13-40-113(4)(a) "five days";
      - the Craig summons at $35; Dinosaur non-service $63; Craig garnishment $20; Craig writ $60; service "within one week"; "we always notarize Returns";
      - (gg) "three hundred dollars"; 13-52-111 "sixty days"; 13-6-411.5(2) "is located"; 13-40-108 "older than eighteen" and "residing on the premises" without "or in charge of"; 13-40-115(3) "forty-five days";
      - the handbook's "part- time student"; ¶ 17 "forty-five days'"; 1502 "March 27, 2021"; 9058(c) "within 60 days".
    - Two more negatives I first wrote ("within 35 days after the filing of the notice of appeal"; "but not more than thirty dollars;") turned out to be real text elsewhere: Rule 411(a)'s docketing period and 30-1-104(1)(m). I dropped them, and 411(a)'s 35 days feeds the 19-02 finding.
    - Positive controls: "Service & Return - Summons Craig | $40.00 | $20.00" and 13-52-111's "ninety days".
  - **Fee sheet.** I looked at `ocr/sheriff-fee-sheet-1.png` myself. Every line of the transcript matches the image:
    - the four civil blocks and their location figures, and the non-service column for summons and subpoena only;
    - the unfootnoted asterisk on "*Writ of Restitution & Order of Possession";
    - the criminal "Any Gov't Agency" lines (highlighted) and the records fees.
  - **SHA-256.** Every file in `moffat/SOURCES.txt` matches its recorded SHA-256.
  - With the 8 edits below applied to a scratch copy, every old text occurs exactly once in its row and field (machine-checked). The edits add no new id and touch no quote.
- **Higher law read today** (official 2026 text, annotations cut):
  - C.R.S. 13-40-104 (the notice periods the pointed rows carry), 108, 110, 111, 112, 113, 113.5, 115 and 122, each whole;
  - C.R.S. 13-6-403, 405, 406, 407, 410, 411.5 and 412;
  - C.R.S. 13-52-102(2)(b)(I) and 111, 13-1-120, 18-9-117 (whole) and 24-11-110;
  - C.R.S. 30-1-104 ((1)(a) to (gg), (1.5), (2)), 105.5, 106, 108, 109 and 116;
  - C.R.S. 38-12-1502 (whole);
  - C.R.C.P. 303.1 (as amended effective March 16, 2026), 304 and 305 (whole, rule text), 305.5(o), 121 § 1-26(13), 312(a), 343(i), 355 and 411 (whole);
  - C.R.C.P. 503, 504, 507, 508, 511, 512, 515, 519 and 520 (whole);
  - 15 U.S.C. 9058(c) as quoted.
- **Saved pages and orders read whole:**
  - the Moffat county page, location page, Judges and Staff, virtual page, Collections D14, the order listing (nine items, all three counties) and both searches;
  - orders 19-03 Amended, 2025-02, 2022-08, 22-07 Amended, 21-08 and 19-02;
  - Eviction Resources (3 pages) and the handbook (9 pages);
  - the sheriff's Civil Services, Records and Civil, and information sheet pages, the fee sheet image and the Chrome read of the county sheriff page.
- **C.R.C.P. 5.** It isn't on disk (no `crcp-5` file; `crcp-305.5`, `crcp-121-1-26` and `crcp-6` only cite it), so neither the drafter nor I could read it. Finding above.
- **Pointer ids.** Every `crt-`, `co-` and `edu-` id in `rule`, `notes`, `citation`, `quote` and `lease_row` exists: 132 references, machine-checked against the staging file, `court-rules-CO.csv` and the lease library. The only non-matches were the words "co-tenant(s)". Every id outside the staging file is VERIFIED, and no staging id is already merged. I read the rows the courses lean on: crt-co-lake-mediation-not-published (the same mediation wording), co-form-jdf248-venue-conflict, co-form-jdf248-service-15-days-not-self, crt-co-fed-appeal-stay-rent-deposit and crt-co-5jd-ao-2024-6-recordings. I also read the Lake rows this unit copies from. The CARES, 38-12-1502 and cautious 30-day wording in the eviction-service row matches the VERIFIED Lake and Teller rows.
- **No row sends the landlord to the clerk with questions or tells them to research the court.** The writ row's "ask before the execution whether the fee paid covers both" and the collection row's "ask the office before a levy what it will charge" are questions to the sheriff about its own fees, as in the VERIFIED Lake and Teller rows.

**The drafter's questions and open points:**
1. **2025-02's reach and 305(e).** Reading 2025-02 as reaching county court cases is sound. Its own grounds name the eviction summons and writ of restitution (items 7-8), and it singles out district court only in item 10. The course meets it either way. The 305(e) line is right for county court papers: it is sized to "solely because it is not presented in proper form", and the non-form grounds (wrong court or case, non-party filer, unopenable file, writ on a stayed judgment) are kept outside it. The district-court side needs the hedge above (MINOR).
2. **The minimum mileage figures in service fees** are computed right:
   - summons 40-35, 45-35, 55-35 and 93-35 = $5, $10, $20 and $58;
   - subpoena 70-60, 73-60, 85-60 and 123-60 = $10, $13, $25 and $63;
   - not served, 20-20, 23-20, 35-20 and 73-20 = $0, $3, $15 and $53;
   - garnishment 25-20, 28-20, 40-20 and 78-20 = $5, $8, $20 and $58.

   The non-service conclusion is the right width: "more than $20 besides mileage" doesn't fit (b.5)/(d.5), and the row doesn't claim the sheet does that. The (h.5)(II) two readings and the commissioners'-resolution condition are kept. 30-1-105.5(1)'s "Except as provided in subsection (2)" is respected, and the co-tenant sentence is right under both readings.
3. **19-02 with 13-6-410.** The conditional reading is right. The recording can serve as the transcript and go up with the record without a copy going to a party. Only so far as the order would bar that does the statute control. 411(b) (the clerk's office prepares the transcription of electronically recorded proceedings) fits the order. The course needs 411(a)'s docketing step (MINOR).
4. **The handbook's statements.** All those listed as fitting are measured right against 13-6-403(1)(a) and (2)(c), 405(4), Rules 504(a)-(c), 507, 508(c)(2), 511(b), 515(a), 520(b), 13-52-102(2)(b)(I) and 411(d)(1). The 515(d) "reasonable period" point is right. "Stricter and safe" is right for the server sentence: a person not involved and not a family member is a subset of 304(c)'s non-party adults, and the handbook itself says "Generally". The venue sizing needs the fix above (MINOR).
5. **Eviction resources.** Pointing to the statewide notice rows without restating the CARES and 1502 sentences is right. The document states no notice period, and the pointed rows carry those sentences.
6. **Emailed answers and 13-40-113.5(1)(e).** "physically instead of filing electronically through an e-filing system" doesn't say where email falls, so leaving it to the courts is right. The landlord isn't left blind in the meantime: 2022-08 item 3 and Rule 305(a) require a party's emailed paper to show service on the other side.
7. **The sheriff's two weeks.** No statute sets a speed, and the row says so. The timing is computed right: service must fall within 7 days of issue even with the latest return. One step of the course can't be done as worded (MINOR, eviction-service).
8. **The Steamboat payments address.** It is stated as the page gives it and flagged, and the course doesn't rely on it (phone, mail or online). That's right.

---

### crt-co-14jd-which-orders-govern: OK

The listing's nine items, dates, file names and tags match `cjo-list-p0.html`. 22-07 Amended is about judicial-misconduct complaints by members of the public (C.R.S. 13-5.3-106(4)), and the row's summary of it is right. 21-08 is the juvenile registry order. The three courthouse addresses match the county and Collections pages. Both "No results found." searches match. "None of the three titles names a landlord matter" is right. The course is safe.

### crt-co-14jd-cjo-2025-02-filings: MINOR (district court papers: course and notes)

Every listed ground matches the order's two-column text, including "within reason", the incarcerated-party exception and the case-by-case exception. So do 2022-08's four conditions and three addresses. 121 § 1-26(13), 305.5(o), 303.1(b), 305(a), (d), (e), 13-1-120 and 113.5(1)(b), (e) are stated rightly. The county court sizing of 305(e) is right (open point 1). C.R.C.P. 5 isn't on disk, so the district side can't be measured. The row's measurement already reads "in county court", but the course's acceptance request is limited to county court papers. Widened as below, it is safe under any reading of C.R.C.P. 5.

Replace:
> and if a county court paper is refused only for its form, ask that it be accepted under C.R.C.P. 305(e).
with:
> and if a paper is refused only for its form, ask that it be accepted (in county court, under C.R.C.P. 305(e)).

In `notes`, replace:
> C.R.C.P. 5 (district court filing) wasn't read; the C.R.C.P. 305(e) measurement is for county court papers.
with:
> C.R.C.P. 5 (district court filing) isn't among the saved rules (rules/lexis/ has no C.R.C.P. 5 file) and wasn't read; the C.R.C.P. 305(e) measurement is for county court papers only, and the row states no fit or conflict for district court papers; the course's request that a paper refused only for its form be accepted is safe whatever C.R.C.P. 5 says.

### crt-co-14jd-cjo-19-03-devices: OK

The scope, the county-government carve-out, the courtroom and other-area rules, the device bar with its phone, tablet, laptop and watch carve-back, the judicial officer's authority and the enforcement paragraph all match the order, which I read whole. 18-9-117(1), (2) and (3)(a) were read whole; (3)(b)-(c) are the fire and funeral exceptions and don't apply. The course is doable and keeps to the order, parking lots included. The notes rightly keep the media exception and the "Moffat County Courthouse" naming point out of `rule`.

### crt-co-14jd-cjo-19-02-audio: MINOR (411(a)'s 35-day docketing; small claims steps)

The order's text and the county page's "not available in this district" line match. 411(a) (14 days, bond, estimated record fee), 411(b) (42 days, clerk-supervised transcription), 411(d)(1), 13-6-410 and 519 are stated rightly, and the conditional reading is right (open point 3). The course omits the step that perfects the appeal in district court. 411(a): "The appellant shall also, within 35 days after the filing of the notice of appeal, docket the case in the district court and pay the docket fee." A small claims appeal goes through the same steps (Rule 519: "Appeal procedures shall be as provided by Section 13-6-410, C.R.S., and C.R.C.P. 411").

Replace:
> file the notice of appeal and the bond within 14 days, deposit the estimated record fee, and file the Transcript Request Form at once, designating what must be transcribed;
with:
> file the notice of appeal and the bond within 14 days, deposit the estimated record fee, file the Transcript Request Form at once, designating what must be transcribed, and within 35 days after filing the notice of appeal docket the case in the district court and pay the docket fee (C.R.C.P. 411(a));

Replace:
> and in a small claims appeal, pay the nominal fee and ask that the recording serve as the transcript under 13-6-410.
with:
> and in a small claims appeal, which follows the same notice, bond and docketing steps (C.R.C.P. 519, 411), pay the nominal fee and ask that the recording serve as the transcript under 13-6-410.

### crt-co-moffat-clerk-filing: OK

These match the county, location, Judges and Staff, virtual and Collections pages, and the statewide e-filing lines match their saved copy:
- the address, phone and ext. 7, the hours, and Maria Malatino;
- the email line and the self-represented guidelines;
- the three county addresses;
- the payment lines, including opt #7, "Cash not accepted by mail." and the Steamboat in-person line, which is stated and flagged;
- the Collections Investigator Office.

113.5(1)(b), (e) are stated rightly, and the fee-waiver line is left to the courts as in the VERIFIED Lake and Eagle rows. The course is doable: the counter or mail for a new case, email or e-filing for later papers, and payment by phone, mail or online.

### crt-co-moffat-returns: OK

The return-window line and the Settings Procedure match the county page, and the two windows are rightly kept apart. These were read and are stated rightly:
- 13-40-111(1), 112(3) and 113(4)(a), with "the statute's exceptions";
- 303.1(b) (the current text, effective March 16, 2026);
- 304(b)(2), 312(a) (with its Rule 312/312.5 opening), 355(a)-(b) and 24-11-110.

The course is safe: the summons controls, the published windows are used where the landlord fills in the return, and no default is asked for before the close of business.

### crt-co-moffat-remote: OK

The virtual page's prior-approval and livestream lines, Courtroom B's code and the phone line match. 113.5(1)(a), (2), 113(4)(c), 110(3)(a) and 343(i) are stated in full. The conflict is confined to residential county court evictions. The course uses the VERIFIED Lake wording: no claim that JDF 105 is the court's "approval" step, and an in-person fallback.

### crt-co-moffat-self-help: OK

The self-help program line, the three counties' Sherlock numbers, 14SelfHelp@, Stella Munoz, the shared meeting number, the no-legal-advice line, the CJD 13-01 reference, Northwest Colorado Legal Services, the forms and the Important Links match the county page. The Judges and Staff entry for Stella Munoz matches. The course is the VERIFIED Lake wording.

### crt-co-moffat-mediation-not-published: OK

The Important Links line, the Eviction Resources link and the nine-item listing (no mediation order) match. 13-40-110(1)(a)(I)-(III) and (d) were read today and are stated rightly. (1)(c) (the Office of Dispute Resolution schedules mediation "after the landlord requests the mediation") supports the course's request step. The wording matches the VERIFIED crt-co-lake-mediation-not-published.

### crt-co-moffat-eviction-resources: OK

Every statement matches `media-6701`, read whole:
- 3 pages, dated 8/13/21;
- the ERAP description and the application links for landlords and tenants;
- the FAQ topic list, which only names "Is the landlord required to participate in the program?" and doesn't answer it;
- the "As of 8/13/21" local programs;
- the Division of Housing and its COVID-19 page;
- the June 24, 2021 Gupta letter and its suggested steps for courts.

Treating the document as background, with the steps the law sets pointed to by row, is right (open point 5).

### crt-co-moffat-sheriff-service-fees: MINOR (paying in advance for papers sent by email)

These match their sources:
- the Chrome read of the county page (the address, phone and fax);
- the Civil Services page (services, submission routes, payment, the boundary and two weeks, no expedited service, hours, the two contacts);
- the information sheet;
- the fee transcript.

I checked the transcript against the image myself. Title 30 is quoted and stated rightly, and the figures and conditions are measured right (open point 2). The course lets the landlord email the papers but also has the fee paid in advance. The page gives only two ways to pay: "For payments made in the office, ..." and "Papers submitted by mail should include a check or money order ...". The course should say how to pay when emailing.

Replace:
> and the fee in advance: the summons total
with:
> and the fee in advance (in the office, or by a check or money order made out to Moffat County Sheriff sent by mail; the page gives no way to pay for papers sent by email): the summons total

### crt-co-moffat-sheriff-eviction-service: MINOR (a course step that comes too late)

The sheriff's lines and these were read and match:
- 13-40-108(1)-(2), 110(3.5), 111(1), 112(1)-(3), 115(1)-(2) and 1502(1);
- 9058(c) and ¶ 17;
- Rules 304(b)(2) (blank answer and blank JDF 108), (c), (d)(1), (g)(1), 355(a)-(b) and 515(a).

The CARES, 1502 and cautious 30-day wording matches the VERIFIED Lake and Teller rows. Part (4)'s arithmetic is right. The one step that can't be done: "if service hasn't been made at least 7 days before the return, use another adult" comes when no service can be timely any more.

Replace:
> deliver the papers with the fee the day the summons issues, and if service hasn't been made at least 7 days before the return, use another adult who isn't a party;
with:
> and deliver the papers with the fee the day the summons issues; since the last day to serve is 7 days before the return (7 days after the summons issues, with the latest return) and the office generally takes up to two weeks, another adult who isn't a party is the surer choice, and if the sheriff's return doesn't show service by that last day, have the tenant served on an alias summons as below;

(The sentence before it reads "if you use the sheriff, set the return as late as the statute allows (14 days after the summons issues), " so the joined text reads "..., and deliver the papers ...".)

### crt-co-moffat-sheriff-writ: OK

The Civil Services lines and the writ figures ($65, $75, $85, $123; asterisk without a footnote) match the image. The following were read whole today and are stated rightly:
- 13-40-122(1)(a)-(c), with the (a.5) opening kept and the exceptions attached to the SSI, SSDI and Colorado Works 30 days only;
- 122(1)(a.5), (2), (2.5) and (3)-(4), and 115(3);
- (gg), with both readings given;
- 30-1-104(2), 106(1), 109 and 116(1).

Each figure is under $200, so "within (gg)'s limit under either reading" is right, conditioned on actual expenses and transportation. The course is safe.

### crt-co-moffat-sheriff-collection-fees: OK

The garnishment line (no non-service figure) and the sale sentence match. 30-1-104(1)(g), (h.5), (i), (j), (k), (l), (x), (y), (z) (with "the plaintiff or any person making any settlement shall be liable"), (ee) and 13-52-111 were read and are stated rightly. The minimums are right (open point 2). Reading a writ of garnishment's service under (g) follows the VERIFIED Lake and Teller collection rows. The course matches them.

### crt-co-moffat-sc-tuesday-returns: OK

These match their sources:
- the county page's Tuesday line;
- Courtroom B (County Court Judge James Hesson) and the magistrate entry;
- the sheriff's two-week and fee lines.

These are stated rightly:
- 13-6-406, 410 and 411.5(1)-(3);
- Rules 504(a), (c)(1), 507, 511(b) ("at least seven days before", as the VERIFIED row has it), 512(a) and 515(a).

Venue is worded as 13-6-411.5 words it, with the cautious course and lesson 6, and leaves the landlord's own use of (2) to the courts. The course is doable: the clerk's certified mail goes out within three days of filing under 504(c)(1), and service may also be made by the sheriff or another adult.

### crt-co-moffat-sc-handout-2011: MINOR (the property-county exception sized wider than the statute's text)

Every handbook quote matches the 9-page PDF. The fitting statements and the 515(d) and server points are measured right (open point 4). 13-6-407(2)(a)(I) and (2)(b) are stated rightly for entity and property-manager representation.

The row says 13-6-411.5(2) reaches part 1 actions "without limiting it to a claim against a landlord", and lists the handbook's "(if the Defendant is the Landlord)" as a conflict. The statute's exception is for the county where "the defendant's property that is the subject of the action is situated". That wording can be read as reaching only a defendant who owns the property, which is the landlord in a deposit claim. On that reading the handbook's landlord limit matches the statute. That is why the row leaves the landlord's own claim to the courts. The conflict on this point should be conditional. Under either reading the handbook's "a security deposit paid by the Plaintiff" is narrower than the part 1 actions. The cautious course doesn't change.

Replace:
> (13-6-411.5(2)), without limiting it to a claim against a landlord;
with:
> (13-6-411.5(2)); its words don't name a landlord defendant, though 'the defendant's property' can be read that way, so the handbook's limit to a landlord defendant matches one reading, while its limit to a deposit the plaintiff paid is narrower than the statute's part 1 actions under either;

The handbook's set-aside sentence says "within 30 days of the Judgment or dismissal". Rule 515(d) covers only "an entry of default and the judgment entered thereon". The course ("promptly, within 30 days at the latest") is safe either way. Notes only:

In `notes`, replace:
> Its active-duty note ('See Rule 515') matches Rule 515(c) as worded;
with:
> Its set-aside sentence says 'within 30 days of the Judgment or dismissal'; Rule 515(d) speaks of an entry of default and the judgment on it, and no small claims rule read speaks of setting aside a dismissal of a plaintiff who didn't appear; the course's 'promptly, within 30 days at the latest' is safe either way. Its active-duty note ('See Rule 515') matches Rule 515(c) as worded;

---

## Contact edits

None. The 8 new rows (lines 203-210 of `court-contacts-CO.csv`) are identical, when parsed, to `moffat/CONTACTS-PROPOSED.csv`; only the CSV quoting of two notes fields differs. They match the saved pages:
- District clerk and courthouse: the address, 970-824-8254 (ext. 7 for the clerk), moffatclerk@, the hours, 2025-02 and 2022-08's terms, the Settings Procedure, Maria Malatino, Court Executive Peggy Gentles, Chief Judge Brittany A. Schneider, and the Webex codes for Judge Hoak (2598 324 6432), Courtroom A (2591 944 0121) and Courtroom C (2598 640 3482).
- Self-help (district and county): the three Sherlock numbers, 14SelfHelp@, meeting # 2591 679 6541#, Stella Munoz and Linda Manguso.
- County clerk and courthouse: the return windows, the email guidelines, the payment lines with the Steamboat address flagged, Courtroom B's code, and the Tuesday small claims line.
- Sheriff: 800 W. 1st St., Ste. 100; 970-824-4495; the two administrative assistants' emails; the hours; the submission and payment terms; every fee figure, checked against the image; and the fax (970-824-9780) noted as not a published filing route.
- Small claims clerk: JDF 250, the Tuesday returns and the handbook pointer.

Lead, not an edit: the drafter's lead for the VERIFIED `crt-co-22jd-ao-2026-02-paper-filings` (the same twelve grounds without the 305(e) sentence) stands. Any fix there should carry this round's hedge for district court papers.
