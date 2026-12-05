# Independent check, round 2: Moffat County Court, Small Claims Division, and the 14th JD

Staging file: `legal-tracker/research/staging/court-moffat.csv` (16 rows, all NEEDS_REVIEW): 4 district rows for the 14th Judicial District (Grand, Moffat, Routt) and 12 court rows. I checked it on 2026-12-05 from disk only. I fetched nothing, ran no backend tests and edited nothing but this report. I didn't draft the rows or run round 1. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 16 checked. OK 13, MINOR 3, SERIOUS 0** (3 edits in staging; no contact edits).

No SERIOUS findings. Round 1's 8 edits all hold and add no new error. The three MINOR findings:
- **crt-co-14jd-cjo-19-02-audio:** round 1 added C.R.C.P. 411(a)'s 35-day docketing step to `rule`, but that sentence isn't in `quote`. The fix below adds it.
- **crt-co-moffat-clerk-filing:** the rule states the county page's "ID included where required" guideline, but the course's list for emailed papers leaves it out. A paper without required ID is rejected.
- **crt-co-moffat-sc-handout-2011:** "an LLC or other entity appears through one of its active members or full-time employees" is wider than 13-6-407(2)(a)(I). A for-profit corporation appears through a full-time officer or full-time employee, not "active members". The VERIFIED co-rule-509-b1-small-claims-entity-rep keeps the two apart.

What I did:
- **Quotes.** I wrote and ran my own scripts (`python3 -I`, paths as arguments, in the scratchpad). I didn't use the drafter's builder or round 1's script.
  - Normalization: each quote is split on `[...]`; NFKC folding; curly quotes and dashes folded; zero-width spaces, soft hyphens and BOMs dropped; whitespace collapsed. Each piece is tried with a lowercase hyphen at a line break joined, with the hyphen kept and the line joined, and as is.
  - HTML is stripped by my own parser: block tags become a space and inline tags are dropped. PDFs (orders, media-6701, handbook, information sheet) are read with my own `pdftotext` runs, plain and `-layout`.
  - Other sources: the fee transcript and the Chrome read; the Eagle unit's `e-filing-non-attorneys.txt`; every `rules/lexis/*.txt` cut at its first "Annotations"/"ANNOTATION" line; C.R.S. 2026 titles 13, 18, 24, 30 and 38 with each ANNOTATION block cut to the next section heading; `federal/usc-15-9058.htm`; and the 2023 CO 24 opinion PDF.
  - **All 309 pieces are found, none only in an annotation.**
  - Each piece's source matches its citation: the order list and each order in its own file; the county, location, staff, virtual and Collections pages; the sheriff pages, info sheet, transcript and Chrome read; title 13, 18, 24, 30 and 38 pieces each in their own title; each C.R.C.P. piece in its own rule file; and 9058(c) and ¶ 17 in their files.
  - **Planted negatives: 56 caught, 2 positive controls found.** None repeats the drafter's 35 or round 1's 40.
    - 3 annotation-only pieces, each present in the raw annotation text and gone once annotations are cut: the C.R.C.P. 411 note on an indigent party and the judgment bond; the C.R.C.P. 304 note that an unsworn declaration proves service under 304(g); title 13's "The rules of substantive law apply in small claims actions."
    - 53 near misses:
      - Suite 200/202; PO Box 291; Unit 220; 8:30 a.m. hours; 19-03 dated 09/22/2026; 25-02 dated 05/10/2025;
      - 22-07 "three business days"; 2025-02 "by fax"; "Wrong font size, in any case"; 22-08 "filed when e-mailed" and "case caption" in the subject line;
      - 19-03 devices "turned off", and smart watches dropped from the carve-back; 18-9-117 "class 1 misdemeanor"; 19-02 copies "to the parties";
      - 411(a) 28 days; 411(b) transcription in 35 days; 13-6-410 "reasonable fee"; "ID included in all cases"; opt #8; "Cash accepted by mail"; return windows to 5:00 PM; settings to 4:00 PM;
      - 312(a) 49 days; 24-11-110 "next preceding"; 720-650-7646; 113.5 "seventy-two hours"; 113.5(2) "two weeks"; 13-40-110 "six or fewer"; ERAP 8/31/21; Gupta June 14;
      - 800 West 2nd Street; service in "three weeks"; Hamilton summons $47; Maybell subpoena $80; 105.5 "fifteen dollars"; (gg) "three hours"; 122 "seventy-two hours"; 115(3) "sixty days"; (z) "two hundred dollars"; Craig garnishment $28;
      - 13-40-108 "three separate days"; 9058 "45 days"; 1502 "April 27, 2020"; WEDNESDAYS; 1pm; 504(a) "ten days";
      - handbook $5,000, "ten years" and "fourteen (14) days"; 515(d) "forty-five days"; 13-52-102 "twenty years" for county judgments.
    - One negative I first wrote ("actual expenses, but not more than forty dollars;" for (a.5)) is real text in 30-1-104(1)(t), so I dropped it.
    - Positive controls: 13-6-411.5(3)'s waiver sentence, and "Dinosaur | $123.00".
  - **Fee sheet.** I compared `ocr/sheriff-fee-sheet-1.png` with the transcript myself, line by line. All four civil blocks match, including the non-service column for summons and subpoena only and the unfootnoted asterisk on the writ line. The criminal and records lines match too.
  - With the 3 edits below applied to a scratch copy, each old text occurs exactly once in its field (machine-checked), and the quote check passes on 310 pieces with none missing.
- **Round 1's fixes, read against the text:**
  - **C.R.C.P. 305(e)** (whole rule read): "solely because it is not presented in proper form". 2025-02's new course ("if a paper is refused only for its form, ask that it be accepted (in county court, under C.R.C.P. 305(e))") is safe in both courts. The notes' C.R.C.P. 5 hedge is right; no C.R.C.P. 5 file is on disk. I also read 305.5(o) and 121 § 1-26(13): a court may accept a paper filing where e-filing is mandatory. That fits 2025-02's limits.
  - **C.R.C.P. 411(a), 519 and 13-6-410:** the 35-day docketing sentence is verbatim 411(a). Rule 519 says "Appeal procedures shall be as provided by Section 13-6-410, C.R.S., and C.R.C.P. 411", and 13-6-410 applies "all provisions of law and rules concerning appeals from the county court". So "the same notice, bond and docketing steps" holds. The only gap is the missing quote (MINOR).
  - **Sheriff payment (30-1-116(1) read whole):** in-person payment or a mailed check or money order are the only routes the page gives. The course is right, and 116(1)'s "Except as provided in section 30-1-106" (billing accounts for attorneys and collection agencies) doesn't touch a self-represented landlord.
  - **Eviction service (13-40-111(1), 112(1)-(4) read whole):** with the latest return (14 days after issue), the last day to serve is day 7. Another adult is the surer choice from the start, and the alias-summons step ("as below") exists later in the same course. Doable, and no new error.
  - **Handbook venue (13-6-411.5(1)-(3) read whole, with Rule 503(a)):** the conditional sizing is right. Read as a landlord owner, "the defendant's property that is the subject of the action" makes the handbook's landlord-defendant limit match one reading. Its "deposit paid by the Plaintiff" is narrower than part 1 actions under either reading. The cautious course and lesson 6 are unchanged.
  - **Rule 515(d) (whole rule read):** "set aside an entry of default and the judgment entered thereon". The notes' "Judgment or dismissal" point is right, and the course is safe.
- **Other higher law read today** (official 2026 text, annotations cut):
  - C.R.S. 13-6-405, 406, 407, 410 and 412;
  - C.R.S. 13-40-108, 110 (whole), 115 and 122 (whole);
  - C.R.S. 13-52-111;
  - C.R.S. 30-1-104(1) (a) to (gg), (1.5) and (2) opening, plus 105.5, 106, 108 and 109;
  - C.R.C.P. 303.1, 304(b)-(h), 305 (whole) and 411 (whole);
  - C.R.C.P. 503, 504, 507, 508, 509, 511, 512, 515, 519 and 520 (whole).
- **Saved pages and orders read whole:**
  - the Moffat county page's main text, Collections D14, the virtual page, the location page, Judges and Staff;
  - orders 2025-02 and 2022-08, 19-03 Amended, 19-02, 22-07 Amended (heading and first pages) and 21-08;
  - the 9-page handbook;
  - the sheriff Civil Services page, the information sheet and the Chrome read.
- **Pointer ids.** Every `crt-`, `co-` and `edu-` id in `rule`, `notes`, `citation`, `quote` and `lease_row` exists: 100 distinct ids, 137 references, machine-checked against the staging file, `court-rules-CO.csv` and the lease library. The only non-matches are the words "co-tenant(s)". Every id outside the staging file is VERIFIED, and no staging id is already merged.
  - I read the pointed rows the courses lean on: crt-co-summons-timing (legal aid and rental assistance resources on the summons, as the eviction-resources row says), crt-co-cure-until-judgment, the two small claims venue rows, crt-co-judgment-execution-period, co-form-jdf102-return-date-meeting, co-cjd-23-03-trials-in-person, co-form-jdf109-writ-stay, crt-co-form-jdf105-remote-48-hours, co-rule-506-a-small-claims-forms-required, crt-co-cares-adopted-state and co-rule-509-b1-small-claims-entity-rep.
  - I also compared the VERIFIED Lake eviction-service, remote and clerk-filing courses.
- **No row sends the landlord to the clerk with questions or tells them to research the court.** The sheriff questions about its own fees match the VERIFIED Lake and Teller rows. Small claims venue is worded only as 13-6-411.5 words it.

---

### crt-co-14jd-which-orders-govern: OK

The nine listed items, dates, file names and tags match `cjo-list-p0.html`. The 22-07 Amended summary matches the order: complaints of judicial misconduct from people outside the Department, the five-business-day contact, and Attachment A. So does 21-08 (HB 21-1064 juvenile registry). The three courthouse addresses match the county and Collections pages, and both searches show "No results found." The course is safe.

### crt-co-14jd-cjo-2025-02-filings: OK

I read the order's two-column text whole. Every ground the row lists is there, including "within reason", the closed-and-consolidated case and the two exceptions; the PR-case and appellate-margin items aren't landlord matters. 2022-08's four conditions and three addresses match. 303.1(b), 305(a), (d), (e), 305.5(o), 121 § 1-26(13), 13-1-120 and 113.5(1)(b), (e) are stated rightly. Round 1's course and notes changes hold.

### crt-co-14jd-cjo-19-03-devices: OK

The order, read whole, matches: the scope (court portions of the Moffat County Courthouse, adjacent parking lots), the county-government carve-out, the courtroom and other-area rules, the device bar and the carve-back. Leaving out (d)'s law-enforcement exception and the media exception is right; neither is a landlord matter. 18-9-117(1), (2), (3)(a) are stated rightly. The course is doable and safe.

### crt-co-14jd-cjo-19-02-audio: MINOR (round 1's new step isn't quoted)

The order and the county page's line match, and the conditional reading with 13-6-410 is right. Round 1's 411(a) docketing step and the 519 sentence are right in `rule` (read above), but the 35-day sentence isn't in `quote`.

Replace:
> the deposit by the appellant of an estimated fee in advance for preparing the record,
with:
> the deposit by the appellant of an estimated fee in advance for preparing the record, [...] The appellant shall also, within 35 days after the filing of the notice of appeal, docket the case in the district court and pay the docket fee.

(In `quote`. The added piece is verbatim C.R.C.P. 411(a), found in `rules/lexis/crcp-411.txt` above its Annotations line.)

### crt-co-moffat-clerk-filing: MINOR (the emailed-paper list leaves out "ID where required")

These match their sources:
- the county, location, Judges and Staff, virtual and Collections pages: the address, phone and ext. 7, the hours, Maria Malatino, the email guidelines, opt #7, "Cash not accepted by mail.", the flagged Steamboat in-person line, and the Collections Investigator Office;
- the statewide e-filing lines.

The fee-waiver line is left to the courts. Rejection on the county page covers every criterion it lists, ID included. The course's list for emailed papers should carry that one too.

Replace:
> (signed, legible and complete, with the case number in the subject line and a certificate of service)
with:
> (signed, legible and complete, with the case number in the subject line, ID where required and a certificate of service)

### crt-co-moffat-returns: OK

The return-window line and the Settings Procedure match the county page, and the two windows are kept apart. 13-40-111(1), 112(3), 113(4)(a), 303.1(b) (amended effective March 16, 2026), 304(b)(2), 312(a), 355(a)-(b) and 24-11-110 are stated rightly. The course is safe.

### crt-co-moffat-remote: OK

The virtual page's prior-approval and livestream lines, Courtroom B's code and the phone line match. 13-40-113.5(1)(a), (2), 113(4)(c), 110(3)(a) and 343(i) are stated in full. The conflict is confined to residential county court evictions. The course matches the VERIFIED Lake wording.

### crt-co-moffat-self-help: OK

Every statement matches the county page and the Judges and Staff entry, including the shared meeting number 2591 679 6541. The course is safe.

### crt-co-moffat-mediation-not-published: OK

13-40-110(1)(a)-(d), read whole today, are stated rightly: the three affidavit grounds, no request needed from the tenant, and dismissal without prejudice. (1)(c) supports the request step. The listing has no mediation order.

### crt-co-moffat-eviction-resources: OK

The quotes match `media-6701`, the pointed rows say what this row says they do, and treating the document as background is right.

### crt-co-moffat-sheriff-service-fees: OK

These were read and match:
- the Civil Services page, the information sheet and the Chrome read;
- the transcript, checked against the image;
- 30-1-104(1)(a.5)-(d.5), (h.5)(I)-(II) and (2), plus 105.5(1)-(2), 106(1), 108, 109 and 116(1).

The minimum mileage figures are right ($5/$10/$20/$58; $10/$13/$25/$63; $0/$3/$15/$53). Round 1's payment change holds.

### crt-co-moffat-sheriff-eviction-service: OK

These were read and match:
- 13-40-108(1)-(2), 110(3.5), 111(1), 112(1)-(3), 115(1)-(2) and 1502(1);
- 9058(c) and ¶ 17;
- Rules 304(b)(2), (c), (d)(1), (g)(1), 355(a)-(b) and 515(a).

The CARES, 1502 and cautious 30-day wording matches the VERIFIED rows. Round 1's timing step is right and doable.

### crt-co-moffat-sheriff-writ: OK

13-40-122 and 115(3), read whole, are stated rightly:
- the (a.5) opening is kept;
- the exceptions attach to the SSI, SSDI and Colorado Works 30 days only;
- the pet steps follow (2.5)(a)(III) and (b).

(gg)'s two readings are kept, and the writ figures match the image.

### crt-co-moffat-sheriff-collection-fees: OK

(g), (h.5), (i), (j), (k), (l), (x), (y), (z) (with its liability clause) and (ee) are stated rightly, and so is 13-52-111 ("returnable ninety days after date"). The garnishment minimums are right ($5/$8/$20/$58).

### crt-co-moffat-sc-tuesday-returns: OK

The Tuesday line, Courtroom B and the magistrate entry match. 13-6-406, 410 and 411.5(1)-(3), and Rules 504(a), (c)(1), 507, 511(b), 512(a) and 515(a) are stated rightly. Venue is worded as 13-6-411.5 words it, with the cautious course and lesson 6.

### crt-co-moffat-sc-handout-2011: MINOR (entity representation wider than 13-6-407(2)(a)(I))

Every handbook quote matches the 9-page PDF, read whole. The fitting statements, round 1's conditional venue sizing, the 515(d) point and the server point are right. 13-6-407(2)(a)(I) separates a for-profit corporation ("full-time officers or full-time employees") from "any other kind of organization or entity" ("active members or full-time employees"). "An LLC or other entity" reads as if a corporation landlord could appear through "active members".

Replace:
> in small claims an LLC or other entity appears through one of its active members or full-time employees
with:
> in small claims an LLC (as 'any other kind of organization or entity') appears through one of its active members or full-time employees, and a for-profit corporation through one of its full-time officers or full-time employees

---

## Contact edits

None. I checked the 8 rows at lines 203-210 of `court-contacts-CO.csv` against the saved pages:
- the courthouse address, phones and ext. 7, emails and hours;
- 2025-02 and 2022-08's terms and the Settings Procedure;
- the Webex codes: Hoak 2598 324 6432, Courtroom A 2591 944 0121, B 2595 110 2850, C 2598 640 3482;
- self-help: the three numbers, 14SelfHelp@ and meeting # 2591 679 6541#;
- the payment lines, with the Steamboat address flagged;
- the sheriff: the address, phone, the two emails, hours, the submission and payment terms, and every fee figure (checked against the image); the fax is noted as not a filing route;
- the Tuesday small claims line.

All match.
