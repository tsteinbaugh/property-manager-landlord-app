# Independent check, round 3 (last): Moffat County Court, Small Claims Division, and the 14th JD

Staging file: `legal-tracker/research/staging/court-moffat.csv` (16 rows, all NEEDS_REVIEW): 4 district rows for the 14th Judicial District (Grand, Moffat, Routt) and 12 court rows. I checked it on 2026-12-05 from disk only. I fetched nothing, ran no backend tests and edited nothing but this report. I didn't draft the rows or run rounds 1 and 2. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 16 checked. OK 13, MINOR 3, SERIOUS 0** (4 edits in staging; no contact edits).

No SERIOUS findings. Round 2's three fixes hold and add no new error. The three MINOR findings:
- **crt-co-moffat-clerk-filing:** the county page says an emailed paper "must have case number (if filing into an existing case)". The course puts the case number only in the email's subject line (22-08's condition). A paper without the number on it can still be rejected.
- **crt-co-moffat-sheriff-service-fees:** the course has the landlord pay $10 in advance for a co-tenant "served ... at the same time and place". The landlord can't know that ahead of time. The rule says co-tenants served at different times are separate services, but the course leaves that out. The VERIFIED Lake and Teller courses keep it.
- **crt-co-moffat-sheriff-collection-fees:** the course's "(one elsewhere is served by that county's sheriff or another adult who isn't a party)" follows "a writ of garnishment ... or execution". It can be read as letting any adult levy a writ of execution. Garnishment writs are served under C.R.C.P. 304 (Rule 403), so the adult option is right for a garnishee. But a writ of execution binds property only once it "is delivered to the sheriff or other officer for execution" (C.R.S. 13-52-111).

What I did:
- **Quotes.** I wrote and ran my own scripts (`python3 -I`, paths as arguments, in the scratchpad). I didn't use the drafter's builder or the earlier rounds' scripts.
  - Normalization: each quote is split on `[...]`; NFKC folding; curly quotes and dashes folded; soft hyphens, zero-width spaces and BOMs dropped; whitespace collapsed. Each piece is tried with a lowercase hyphen at a line break joined, with the hyphen kept and the line joined, and as is. Matching is case-sensitive.
  - HTML goes through my own stripper (script and style dropped; inline tags dropped without a space, block tags become a space; entities unescaped). Every PDF goes through my own `pdftotext` runs, plain and `-layout`.
  - Sources:
    - every `courts/moffat/*` page and PDF;
    - the fee transcript and the Chrome read;
    - `eagle/txt/e-filing-non-attorneys.txt` (the same text as the Douglas copy);
    - every `rules/lexis/*.txt`, cut at its first "Annotations"/"ANNOTATION" line;
    - C.R.S. 2026 titles 13, 18, 24, 30 and 38, with page headers dropped and every ANNOTATION block cut to the next section heading;
    - `federal/usc-15-9058.htm` and the 2023 CO 24 opinion.
  - **All 310 pieces are found, none only in an annotation.** Each piece's source matches its citation (each order in its own PDF, each county page in its own file, the sheriff lines in the sheriff pages, info sheet and transcript, each title's sections in that title, each C.R.C.P. piece in its own rule file, and 9058(c) and ¶ 17 in theirs).
  - **Planted negatives: 78 tests, all caught; 2 positive controls found.** None repeats the drafter's 35, round 1's 40 or round 2's 56.
    - 3 annotation-only pieces, each found in the raw file and gone once annotations are cut: C.R.C.P. 312's "Applied in Abts v. Bd. of Educ., 622 P.2d 518"; title 13's 13-40-112 annotation "Landlord properly can take possession"; title 30's 30-1-104 annotation "Elevator Co. v. Smith, 79 Colo. 277".
    - 75 near misses:
      - 1198 E. Victory Way; Grand PO Box 129; Routt ZIP 80477; 24-02 dated 02/02/2024; HB21-1351; 22-07 "ten business days";
      - 2025-02 "will be accepted" from represented parties; "Wrong font size, without reason"; a writ when "the judgment was affirmed"; 22-08 "represented parties"; "moffatclerks@"; 121 § 1-26 "shall exclude pro se parties"; 305(e) "The clerk may refuse"; 303.1(b) "14 days in advance";
      - 19-03 "Grand County Courthouse", devices "permitted", "22nd day of September"; 18-9-117 "class 3 misdemeanor";
      - 19-02 copies "will be provided"; 411(a) notice filed "in the district court" and docketing "within 42 days"; 13-6-410 "without the payment of any fee";
      - "Document must be notarized"; opt #6; "Probate Judge"; "An Eviction case can be started in CCE"; settings from 9:00 AM; "We can 'float' dates";
      - 113(4)(a) "five days"; 312(a) "49 days"; 24-11-110 "shall be abated"; virtual appearance "without prior approval" allowed; code 2595 110 2580; 113.5 "twenty-four hours" and "two weeks"; self-help meeting # 2591 679 6451#; "Self Help Personnel can provide legal advice";
      - 13-40-110 "ten total rental units" and "with prejudice"; Gupta "June 21, 2021"; "apply for rental assistance after filing";
      - sheriff "within three days", "There are provisions for 'expedited service'", Craig summons $45, Hamilton subpoena $73/$33, Craig writ $56, Hamilton garnishment $82, "we always notarize Returns";
      - 13-40-108 "older than eighteen", "after two attempts"; 9058 "60 days"; Garate "ten days' notice"; 304(c) "sixteen years"; 112(2) "third business day"; 115(3) "ninety days"; 122 "seventy-two hours";
      - (gg) "three hundred dollars" and transportation "charged twice"; (a.5) "forty dollars"; (g) "twenty-five dollars"; 105.5 "additional twenty dollars"; (ee) "thirty dollars"; 13-52-111 "sixty days";
      - MONDAYS; Courtroom A; 511(b) "fourteen days"; 504(a) "ten days"; 504(c)(1) "five days"; 507 "at least seven days before"; handbook "Spring 2012" and "twenty years"; 13-6-407 "one of its managers"; 515(d) "sixty days"; 13-6-411.5 "part 2 of article 12"; 520(b) "fourteen days".
    - Positive controls: "Maybell | $85.00 | $35.00" (transcript) and 515(d)'s "within a reasonable period and in any event not more than thirty days after the entry of judgment".
  - **Fee sheet.** I compared `ocr/sheriff-fee-sheet-1.png` with the transcript myself, line by line. The four civil blocks match: the non-service column for summons and subpoena only, the garnishment and writ lines without one, and the unfootnoted asterisk. The criminal and records lines match too.
  - **Fixes checked.** With the 4 edits below applied to a scratch copy, each old text occurs exactly once in its field (machine-checked). The quote check passes on 310 pieces with none missing.
- **Round 2's fixes, read against the text:**
  - **C.R.C.P. 411(a)** (whole rule read): "The appellant shall also, within 35 days after the filing of the notice of appeal, docket the case in the district court and pay the docket fee." It is now in `quote`, verbatim and above the Annotations line. The course's steps match 411(a)-(b), and the small claims sentence matches 519 and 13-6-410. No new error.
  - **County page email guidelines** (read in the saved page): "legible and complete", "signed", "must have case number (if filing into an existing case)", "ID included where required", "will be rejected", and "not filed until accepted". The added "ID where required" is right. The case-number guideline isn't fully carried (MINOR below).
  - **C.R.S. 13-6-407(2)** (read whole): (a)(I) separates a for-profit corporation ("full-time officers or full-time employees") from "any other kind of organization or entity" ("active members or full-time employees"). (b) is the part 1 property-manager provision. The new wording matches the statute and the VERIFIED co-rule-509-b1-small-claims-entity-rep ("which on its terms covers an LLC"). No new error.
- **Higher law read today** (official 2026 text, annotations cut):
  - C.R.S. 13-1-120; 13-6-403, 405, 406, 407, 410, 411.5, 412;
  - C.R.S. 13-40-108, 110, 111, 112, 113, 113.5, 115, 122 (whole);
  - C.R.S. 13-52-102 (whole) and 13-52-111;
  - C.R.S. 30-1-104 (whole), 105.5, 106, 108, 109, 116; 38-12-1502;
  - C.R.C.P. 305 and 411 (whole); 403 (service paragraphs); 503, 504, 507, 508, 511, 512, 515, 519, 520 (whole).
- **Saved pages and orders read:**
  - 2025-02 and 2022-08 whole; 19-03 Amended (opening and scope);
  - the county page around the filing, return, settings, small claims, self-help and forms text;
  - the sheriff Civil Services page and the Chrome read.
- **Pointer ids.** Every `crt-`, `co-` and `edu-` id in `rule`, `notes`, `citation`, `quote` and `lease_row` exists: 100 distinct ids, 142 references, machine-checked against the staging file, `court-rules-CO.csv` and `lease-clauses.csv`. The only non-matches are the words "co-tenant(s)". Every id outside the staging file is VERIFIED, and no staging id is already merged. `check-court-research.py CO` passes.
- **No row sends the landlord to the clerk with questions or tells them to research the court.** Research notes are only in `notes`. Small claims venue is worded only as 13-6-411.5 words it, with the cautious course and lesson 6, as in the VERIFIED crt-co-lake-sc-not-published.

---

### crt-co-14jd-which-orders-govern: OK

The nine items, dates, file names and county tags match `cjo-list-p0.html`. The 22-07 Amended and 21-08 summaries match the orders. The three courthouse addresses match the county and Collections pages, and both searches show "No results found." The course is safe.

### crt-co-14jd-cjo-2025-02-filings: OK

I read 2025-02 and 2022-08 whole. The twelve grounds, the two exceptions and 22-08's four conditions and three addresses are stated rightly. The incarcerated-party forwarding and PR-case items aren't landlord matters.

The 305(e) measurement is sized to county court papers and to rejection "solely because it is not presented in proper form". The other measurements are stated rightly: 305(a) and (d), 303.1(b), 305.5(o), 121 § 1-26(13), 13-1-120 and 13-40-113.5(1)(b), (e). The notes keep the C.R.C.P. 5 hedge. The course is safe under every reading.

### crt-co-14jd-cjo-19-03-devices: OK

The scope (including adjacent parking lots), the county-government carve-out, the courtroom and other-area rules, the device bar and carve-back, and the enforcement paragraph all match the order. 18-9-117(1), (2), (3)(a) are stated rightly. The course is safe.

### crt-co-14jd-cjo-19-02-audio: OK

Round 2's fix holds. The 35-day sentence is verbatim 411(a) and now quoted. 411(b)'s 42-day transcription, 411(d)(1), 13-6-410 and 519 are stated rightly. The conditional reading with 13-6-410 is sized to the texts.

### crt-co-moffat-clerk-filing: MINOR (the course drops the county page's "case number" on the paper)

The address, phone, hours, Clerk of Court, the email guidelines, opt #7, "Cash not accepted by mail." and the flagged Steamboat line match the saved pages. Round 2's "ID where required" holds. But the county page's guideline is "Document must have case number (if filing into an existing case)", and the course gives the case number only for the subject line.

Replace:
> (signed, legible and complete, with the case number in the subject line, ID where required and a certificate of service)
with:
> (signed, legible and complete, with the case number on the paper and in the subject line, ID where required and a certificate of service)

### crt-co-moffat-returns: OK

The return-window and Settings Procedure lines match the county page, and the two windows are kept apart. 13-40-111(1), 112(3), 113(4)(a) (with its exceptions noted), 303.1(b), 304(b)(2), 312(a), 355(a)-(b) and 24-11-110 are stated rightly. The course is safe.

### crt-co-moffat-remote: OK

The virtual page's prior-approval, livestream, Courtroom B code and phone lines match. 13-40-113.5(1)(a) and (2), 113(4)(c) and 343(i) are stated in full. The conflict is confined to residential county court evictions. The course is the VERIFIED Lake course, and it is safe under every reading.

### crt-co-moffat-self-help: OK

Every statement matches the county page and the Judges and Staff entry, including the shared meeting number 2591 679 6541. The course is safe.

### crt-co-moffat-mediation-not-published: OK

13-40-110(1)(a)-(d), read whole, are stated rightly, with both exemptions and dismissal without prejudice. The listing has no mediation order.

### crt-co-moffat-eviction-resources: OK

The quotes match `media-6701`. Treating the document as background, and pointing to the statewide notice rows rather than restating CARES and 1502, is right for a document that states no notice period.

### crt-co-moffat-sheriff-service-fees: MINOR (a co-tenant served at another time)

The page, information sheet, Chrome read and transcript (checked against the image) match the row. 30-1-104(1)(a.5)-(d.5), (h.5), (2), 105.5, 106, 108, 109 and 116(1), all read, are stated rightly, and the minimum mileage figures are right:
- summons: $5, $10, $20, $58;
- subpoena: $10, $13, $25, $63;
- not served: $0, $3, $15, $53.

Under 105.5 the $10 figure holds only for a co-tenant served at the same time and place, which the landlord can't know when paying in advance. The rule already says "co-tenants served at different times are separate services". The course should say it too, as the VERIFIED Lake and Teller courses do.

Replace:
> the summons total for the tenant's location, and $10 for each other paper served on the same person, or on another tenant at the same time and place;
with:
> the summons total for the tenant's location, and $10 for each other paper served on the same person, or on another tenant at the same time and place (a tenant served at another time is a separate service, at the full summons total for that location);

### crt-co-moffat-sheriff-eviction-service: OK

These were read and match:
- 13-40-108(1)-(2), 110(3.5), 111(1), 112(1)-(4), 115(1)-(2) and 38-12-1502(1);
- 9058(c) and ¶ 17;
- Rules 304(b)(2), (c), (d)(1), (g)(1), 355(a)-(b) and 515(a).

The victim-survivor limits are kept on both the notice and the summons. Round 1's timing step stands: the last day to serve is 7 days after issue with the latest return, another adult is the surer choice, and an alias summons follows a failed return. It is doable and safe. The CARES, 1502 and cautious 30-day wording matches the VERIFIED rows.

### crt-co-moffat-sheriff-writ: OK

13-40-115(3) and 122 (whole) are stated rightly:
- the (a.5) opening is kept;
- the exceptions attach only to the SSI, SSDI and Colorado Works 30 days;
- the pet steps follow (2.5).

(gg)'s two readings are kept, and the figures ($65, $75, $85, $123) match the image.

### crt-co-moffat-sheriff-collection-fees: MINOR (a writ of execution isn't served by "another adult")

These are stated rightly:
- (g), (h.5), (i), (j), (k), (l), (x), (y), (z) and (ee);
- 13-52-111's 90 days;
- the garnishment minimums ($5, $8, $20, $58).

The course's parenthetical after "a writ of garnishment ... or execution" can be read as letting any adult who isn't a party carry out an execution. A garnishment writ is served under C.R.C.P. 304 (C.R.C.P. 403, read). A writ of execution binds property only once it "is delivered to the sheriff or other officer for execution" (C.R.S. 13-52-111).

Replace:
> (one elsewhere is served by that county's sheriff or another adult who isn't a party)
with:
> (a garnishee elsewhere is served by that county's sheriff or another adult who isn't a party; a writ of execution is delivered to the sheriff or other officer for execution, C.R.S. 13-52-111)

In `quote`, replace:
> All executions shall be made returnable ninety days after date,
with:
> All executions shall be made returnable ninety days after date, and no writ of execution shall bind the personal property, goods, or chattels of any person against whom such writ is issued until the writ is delivered to the sheriff or other officer for execution.

(The added text is verbatim 13-52-111, the sentence that follows in the official 2026 text, above any annotation.)

### crt-co-moffat-sc-tuesday-returns: OK

The Tuesday line, Courtroom B and the magistrate entry match. These are stated rightly: 13-6-406, 410 and 411.5(1)-(2); Rules 504(a), (c)(1), 507, 511(b), 512(a) and 515(a). Venue is worded as 13-6-411.5 words it, with the cautious course and lesson 6, the same course as the VERIFIED Lake row.

### crt-co-moffat-sc-handout-2011: OK

Round 2's entity fix holds (13-6-407(2)(a)(I), (2)(b) read). The fitting statements check out against 13-6-403(1)(a), (2)(c), 405(4), 13-52-102(2)(b)(I) and Rules 504, 507, 508(c)(2), 511(b), 515(a), (d) and 520(b). The conditional venue sizing is right, and so are the 515(d) point and the stricter-and-safe server point. The course is safe.

---

## Contact edits

None. I checked the 8 rows at lines 203-210 of `court-contacts-CO.csv` against the saved pages:
- the courthouse address, phones, ext. 7, emails and hours;
- the email guidelines and 2025-02 and 2022-08 terms, and the Settings Procedure;
- the Webex codes and self-help numbers;
- the payment lines, with the Steamboat address flagged;
- the sheriff's address, mailing address, phone, the two emails, "Closed Weekends and Holidays", the submission and payment terms, and every fee figure (checked against the image);
- the Tuesday small claims line.

All match.

## Spot-check

1. **Eviction summons timing and who serves** (crt-co-moffat-sheriff-eviction-service, crt-co-moffat-returns): read C.R.S. 13-40-111(1), 13-40-112(1)-(3) and C.R.C.P. 304(c), (d)(1). Check that the summons must be served within 7 days after issue even with the latest return.
2. **Remote appearance in a residential eviction** (crt-co-moffat-remote): read C.R.S. 13-40-113.5(1)(a) and (2) and C.R.C.P. 343(i). Check that the court "shall allow" the choice, the 48-hour discretion and no default on a disconnection.
3. **Appeal steps and the recording** (crt-co-14jd-cjo-19-02-audio): read C.R.C.P. 411(a)-(b), 519 and C.R.S. 13-6-410. Check the 14-day notice and bond, the 35-day docketing and the tape recording as transcript on a nominal fee.
4. **Sheriff civil fees and several papers** (crt-co-moffat-sheriff-service-fees): read C.R.S. 30-1-104(1)(a.5)-(d.5), (h.5), (2) and 30-1-105.5(1)-(2). Check the $35, $20 and $60 caps, that actual expenses exclude mileage, and the $10 for each later paper at the same time and place.
5. **Small claims venue for a former tenant** (crt-co-moffat-sc-tuesday-returns, crt-co-moffat-sc-handout-2011): read C.R.S. 13-6-411.5(1)-(3) and C.R.C.P. 503(a) and 515(a). Check the defendant-county rule, the property-county exception's words, and venue checked before a default.
