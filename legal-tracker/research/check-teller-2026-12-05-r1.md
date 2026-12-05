# Independent check, round 1: Teller County Court, Small Claims Division (4th JD)

Staging file: `legal-tracker/research/staging/court-teller.csv` (11 rows, all NEEDS_REVIEW). I checked it on 2026-12-05 from disk only. I fetched nothing and edited nothing but this report. I didn't draft the rows. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 11 checked. OK 7, MINOR 4, SERIOUS 0** (8 edits in staging; 2 contact edits).

No SERIOUS findings. The four MINOR findings:
- **crt-co-teller-sheriff-eviction-overview:** The sentence summing up the notice periods says the page's "10 days" "is right only for a residential rent demand or compliance notice at a property the CARES Act doesn't cover". Two problems:
  - Under the broad reading of 38-12-1502(1), which the row itself leaves to the courts two clauses earlier, ten days isn't enough for a nonpayment eviction at an uncovered property either. The sentence contradicts the row's own hedge. This is the round 2 Eagle pattern (a summary sentence that closes a question the row leaves open). The course is still safe, since it already gives the cautious 30 days in any nonpayment eviction, so this is MINOR.
  - "Only" is too narrow. The row itself gives ten days for a residential repeat violation ((e.5)), and 13-40-104(1)(j) also sets ten days for a residential notice about disturbing others, a nuisance or negligent damage. The row never mentions (j).
- **crt-co-teller-clerk-filing:**
  - The closure course has the landlord join by Webex and ask for a reset. It never says what CJO 2022-7 does when no hearing is held: the case is "automatically" reset to the same time on the next business day the courthouse is open. The VERIFIED `crt-co-4jd-cjo-22-07-closures` says this happens without a new notice. A landlord who doesn't know it could miss the reset hearing.
  - "The county and location pages give the hours ... 'except for State Holidays'": only the county page has those words.
- **crt-co-teller-fed-cmo-exhibits:** The row says 2025-06 is "captioned for the 'EL PASO COUNTY COMBINED COURT'". The full caption is "EL PASO COUNTY COMBINED COURT, FOURTH JUDICIAL DISTRICT, STATE OF COLORADO", which the row's own quote has. Since the row leaves 2025-06's reach to Teller open, it should give the caption's district words too, which point the other way.
- **crt-co-teller-sheriff-service-fees:**
  - "for a paper not served" stretches (b.5), which covers only "a return on a summons ... not served" ((d.5) covers a subpoena). The course rightly says "if a summons isn't served".
  - The course has the landlord prepay $10 for each other tenant "to be served at the same time and address". The landlord can't know that ahead of time, and the row itself says co-tenants served at different times are separate services. The course should say what a separate service costs.

What I did:
- **Quotes.** I wrote and ran my own script (`python3 -I`, paths as arguments, in the scratchpad), not the drafter's builder.
  - Normalization: each quote split on `[...]`; NFKC folding; curly quotes and dashes folded; zero-width spaces, soft hyphens and BOMs dropped; whitespace collapsed. Each piece is tried as is, with a hyphen at a line break joined, and with the hyphen kept and the line joined.
  - HTML is read straight from the saved pages with my own tag stripper (block tags break lines; inline tags add nothing). PDFs are read with `pdftotext -layout`.
  - Sources:
    - every `courts/teller/*.html`, `*.pdf` and `txt/*.txt`;
    - every `courts/el-paso/txt/*.txt` (not `.raw.txt`) and `cjo-listing-p*.html`;
    - `courts/eagle/txt/e-filing-non-attorneys.txt`;
    - every `rules/lexis/*.txt`, cut at its first "Annotations"/"ANNOTATION" line;
    - C.R.S. 2026 titles 2, 13, 24, 30 and 38, with page headers removed and every ANNOTATION block cut to the next section heading;
    - `federal/usc-15-9058.htm`;
    - the 2023 CO 24 opinion PDF.
  - **All 221 pieces are found, none only in an annotation.** Each piece's source matches its citation:
    - the Teller pages and PDFs, CMO media-18360, and 2018-03, 2025-06, 2022-7 and 2022-16 in their own files;
    - the listing tags in `cjo-list-p0.html` and El Paso listing pages 1, 4, 5 and 6;
    - 13-x only in title 13, 24-11-110 only in title 24, 30-1 only in title 30, and 38-12 only in title 38;
    - each C.R.C.P. piece in its own rule file;
    - 9058 in the U.S.C. file, and ¶ 17 only in the opinion.

    My first run lost 3 pieces because my parser put a space at inline tags. With that fixed, every piece is found.
  - **Planted negatives: 40 pieces, all caught; 2 positive controls found.** None repeats the drafter's 33.
    - Three annotation-only pieces, each found in the raw file and gone once annotations are cut: title 13's 13-40-122 annotation "No duty to safeguard property", title 30's "Assumed to be classified by population.", and Rule 355's "Applied in Bachman v. County Court, 43 Colo. App. 175, 602 P.2d 899 (1979)."
    - A made-up sentence (the sheriff takes papers at the courthouse counter).
    - Near misses:
      - writ serve/post $65; Victor mileage $15; garnishment $25; sale deposit $250;
      - (gg) "one hundred dollars"; 105.5 "an additional twenty dollars";
      - 122(1)(b) "seven days"; 112(3) "ten days"; 108(1) "older than eighteen" and "three separate days";
      - Courtroom T code 2591 215 3026; the CMO's "4 copies" and plaintiffs marking with letters;
      - money demand returns on Thursdays; the coordinator at 719-689-6921; the Teller window "8 a.m. - 5 p.m.";
      - 2022-7 "exceptions" (plural) and "no later than noon"; 2025-06 "within 14 days"; 2022-16 "conducted in person"; county civil mediation "$150";
      - 13-6-411.5(1) without the student clause; 13-52-111 "one hundred eighty days"; 110(3.5) "on the summons";
      - 9058(c) "45 days"; 1502 "March 27, 2021"; Rule 306(a)(1) with forward and backward swapped; 24-11-110 without "full";
      - Rule 504(a) "ten days"; the e-filing page's "you can E-File" with a fee waiver; fax 719-284-4624;
      - the December 3 notice's "Court hearings will be delayed."; 113(4)(a) "five days"; (h.5)(II) "within the county".
    - Positive controls: "Garnishments 20.00" and 1502's "as enacted into law on March 27, 2020".
  - With the 8 edits below applied to a scratch copy, every old text occurs exactly once in its row and field (machine-checked). All 222 pieces are found. The one new piece is 13-40-104(1)(j), found in title 13 only.
- **Higher law read today** (official 2026 text, annotations cut):
  - C.R.S. 13-40-104 (whole), 107.5 (whole), 108, 110, 111, 112, 113, 113.5, 115 and 122, each whole;
  - C.R.S. 13-52-111, 13-6-410 and 13-6-411.5, 24-11-110;
  - C.R.S. 30-1-104 (whole, (1)(a)-(gg), (1.5), (2)), 105.5, 106, 108, 109 and 116;
  - C.R.S. 38-12-1303(1)-(3)(c) and 38-12-1502 (whole);
  - C.R.C.P. 304(a)-(d), 306(a), 312(a), 355, rule text only;
  - 4th JD orders 2022-7, 2022-16, 2018-03 and 2025-06, read whole; the Mediation Office request form and instructions.

  The El Paso unit's copy of 2025-05 is in the corpus, but no Teller row rests on it (the small claims recording sentence rests on 13-6-410). I didn't re-read it beyond its listing tag.
- **Listings.**
  - Teller's page 0 runs 2024-07 (Amended, 06/15/2026), 2026-01 (03/30/2026), 2025-07 (10/28/2025), then 2025-03 Amended (02/03/2025). It has no 2025-06 or 2025-05 (05/22/2025) between them.
  - El Paso page 1 tags 2025-05 and 2025-06 "El Paso County" only.
  - Pages 4, 5 and 6 tag 2022-16, 2022-13, 2022-07, 2018-03 and 2018-02 for both counties.
- **Pointer ids.** Every `crt-`, `co-` and `edu-` id in `rule`, `notes`, `citation` and `lease_row` exists (machine-checked against the staging file, `court-rules-CO.csv` and `lease-clauses.csv`). Every one outside the staging file is VERIFIED ("co-tenants" is a word). I read the statewide and 4th JD rows the courses lean on: 2022-7, 2025-06, 2022-16, the mediation fees, transcripts, 2022-13, the El Paso small claims mediation fee, CJD 23-03, JDF 105, the CJD 06-03 interpreters row, and the Eagle self-help and writ rows.

**The drafter's open points:**
1. **Does 2025-06 reach Teller?** Stating it as unsettled is no wider than the texts:
   - 2025-06 is tagged for El Paso only and missing from Teller's listing, but its caption also names the Fourth Judicial District.
   - It "supersedes" 2018-03, which is captioned for the district and still tagged for both counties.

   The only gap is the caption (MINOR above). "Two business days" is never later than Rule 306(a)(1)'s backward count from "at least two days prior to the trial". A Saturday, Sunday or holiday on day two moves the count back under both. So the course is safe.
2. **The closure notice vs. 2022-7.** Measuring a same-day court notice against a district chief judge order is right, sized as conditional ("whether a particular hearing went ahead lawfully is for the court"). The course is right under both readings once the automatic-reset step is added (MINOR above).
3. **ZIP mileage under (gg).** Leaving it to the courts is right. (f), (j) and (k) each charge "mileage, as described in paragraph (h.5)", but (gg) instead allows "actual transportation costs necessarily incurred", "only ... once per location for each service or execution". A flat ZIP fee isn't on its face an actual cost, and the row's once-for-posting, once-for-execution condition matches (gg)'s last sentence.
4. **The non-service conclusion.** Right for a summons under (b.5). The wording fix limits it to a summons.
5. **The $500 sale deposit.** Measured no wider than 30-1-116(1) and 30-1-106(1). The deposit fits only as an advance toward the listed fees and the actual cost of advertising, and keeping any unused part is the "greater sum" 106(1) bars. 116(1) itself starts "Except as provided in section 30-1-106". The row's reading doesn't turn on that, since 106(2)-(3) concern billing accounts. OK.

**Fresh checks:**
- **Conflicts.** Each stated conflict quotes both sides, has the rule above controlling, and is sized no wider than both texts:
  - prior approval vs. 113.5(1)(a), limited to residential county court evictions;
  - the closure notice vs. 2022-7 and 113.5(1)(a);
  - the fee-waiver e-filing bar, for the courts;
  - "can post this notice" vs. 13-40-108;
  - the notice periods, apart from the summary sentence (MINOR);
  - the 10-day writ wait vs. the 30-day cases;
  - "to the curb" vs. 122(2.5);
  - (b.5), (h.5)(II), 105.5, (gg) and the $500 deposit, each conditional.
- **13-40-122.** (1)(a)-(b)'s exceptions attach to the SSI/SSDI/Colorado Works 30 days only, not to (a.5)'s victim-survivor 30 days. The writ row and its notes say so.
- **13-40-113(4)(a).** The trial setting's waiver, extension and substantial-violation exceptions are covered by "with the statute's exceptions".
- **Small claims venue.** Stated only as 13-6-411.5 words it:
  - (1) is read whole;
  - (2) is stated with "the defendant's property";
  - a landlord's own use of (2) is left to the courts, with the cautious course;
  - the moved-away sentence and the no-Colorado-county sentence are there.
- **The clerk; researching the court.** No row sends the landlord to the clerk for an answer or tells them to research the court:
  - the self-help row offers the coordinator for forms and procedure;
  - "ask the court's approval" for Webex outside evictions follows the page;
  - asking the sheriff for a fee bill or what the deposit covers follows 30-1-109.
- **Plain words.** `rule` carries only plain statements, row ids and the site-search sentences, as the VERIFIED rows do. Research notes are in `notes`.
- **Courses.** Apart from the MINOR points, each course is doable and safe under every reading the row admits. That includes:
  - the exhibit course (file and serve two business days ahead however you appear);
  - the 30-day cautious course in any nonpayment eviction;
  - the writ course (10 or 30 days, daylight, inside 49 days, pets);
  - the small claims course (venue first, 15 days' service, appear in person).

---

## FINDINGS

### crt-co-teller-clerk-filing: MINOR (2022-7's automatic reset missing from the closure course; "except for State Holidays" is on one page only)

The address, P.O. box, phone, fax, hours, Clerk of Court and general-questions email match the county, location and Judges and Staff pages. So do the window hours and payment types, Options 3 and 4, and the e-filing lines. The December 3 notice, 2022-7, 113.5(1)(a), (b) and (e), Rule 306(a)(1)-(2) and 24-11-110 are stated rightly, with the direction of the count.

2022-7 says a full-day closure means "all scheduled cases shall automatically be reset to the same time on the next business day that the courthouse is open". The course covers a hearing that goes ahead by Webex and a landlord who wants a reset. It doesn't cover the case where no hearing is held, the one the order itself governs.

Replace:
> The county and location pages give the hours as Monday to Friday 8:00 a.m. to 4:00 p.m., 'except for State Holidays'.

with:
> The county and location pages give the hours as Monday to Friday 8:00 a.m. to 4:00 p.m. (the county page adds 'except for State Holidays').

Replace:
> ask that it be reset to the next open business day under Chief Judge Order 2022-7; and file anything due

with:
> ask that it be reset to the next open business day under Chief Judge Order 2022-7; if no hearing is held that day, appear at the same time on the next business day the courthouse is open, since the order resets it automatically; and file anything due

### crt-co-teller-fed-cmo-exhibits: MINOR (2025-06's caption given in part)

The Division T order matches `txt/media-18360.txt`:
- in person or Webex under 13-40-113.5;
- 3 copies in person;
- by Webex, exhibits filed and copies to the other side at least two days before trial;
- plaintiffs number, defendants letter;
- the Webex code;
- 09 June 2026.

2018-03 and 2025-06 match their files. Both have the Clerk's Office upload a pro se party's exhibits filed before the hearing, CDs or DVDs before or within 21 days after, and the 21-day photographs of returned originals. 113(4)(a)-(b), 113.5(1)(a)-(b) and Rule 306(a)(1) are stated rightly.

Replace:
> captioned for the 'EL PASO COUNTY COMBINED COURT', tagged for El Paso County only

with:
> captioned 'EL PASO COUNTY COMBINED COURT, FOURTH JUDICIAL DISTRICT', tagged for El Paso County only

### crt-co-teller-remote: OK

The virtual page's prior-approval and livestream lines, Courtroom T's code and the phone line match. So does the CMO's paragraph 1. 113.5(1)(a) and (2) are stated in full, and 113(4)(c) applies "after an answer". The conflict is confined to residential county court evictions. Outside them, the page and CJD 23-03 apply. The course follows JDF 105 and the 48 hours.

### crt-co-teller-returns: OK

These match their sources:
- the Thursday 1:30 p.m. and Wednesday 9:00 a.m. lines;
- one county judge and no one under the Magistrate heading;
- both "No results found." searches;
- 13-40-111(1), 112(3) and 113(4)(a);
- Rules 304(b)(2), 312(a) (with "Except as otherwise provided") and 355(a)-(b);
- 2022-7.

Any 7-to-14-day window holds eight consecutive days and so a Thursday. The course (the summons controls; no default before close of business) is safe.

### crt-co-teller-self-help: OK

The coordinator's name, phone, email and walk-in hours match the county page, and the Judges and Staff page lists her for Teller at the same number. The Important Links list matches. The interpreter course matches the VERIFIED Eagle wording.

### crt-co-teller-mediation-not-published: OK

2022-16's policy sentences, its listing tag, the Mediation Office's "mandatory" sentence, "C – Eviction" and the $100 county civil fee match their files. 13-40-110(1)(a)(I)-(III) and (d), read today, are stated rightly. The course is doable for exempt and non-exempt landlords. "Paying the mediator in advance" matches the instructions' 10 days.

### crt-co-teller-sheriff-service-fees: MINOR ((b.5) stretched to "a paper"; co-tenant prepayment)

The mail-in instructions, the schedule lines, the $10 additional-person sentence, the mileage chart, the form's lines and Title 30 (104(1)(a.5), (b.5), (c.5), (h.5), (2), 105.5(1)-(2), 106(1), 108, 109, 116(1)) match. The (h.5)(II) and 105.5 conditions are sized right.

(b.5) is "For making a return on a summons in other than a criminal action not served". The course already says "summons".

Replace:
> so keeping more than $20 of the $35 (besides mileage) for a paper not served doesn't fit

with:
> so keeping more than $20 of the $35 (besides mileage) for a summons not served doesn't fit

Replace:
> $10 for each other tenant to be served at the same time and address, and the ZIP code's mileage fee once;

with:
> $10 for each other tenant to be served at the same time and address, and the ZIP code's mileage fee once (a tenant served at another time is a separate service, at $35 and mileage);

### crt-co-teller-sheriff-eviction-overview: MINOR (the "10 days" summary closes the 1502 question the row leaves open, and leaves out (e.5) and (j))

The overview's three steps, the form's return line, 13-40-108(1)-(2), 104(1)(d)-(e.5), 107.5(4), 110(3.5), 111(1), 112(1)-(3), 115(1)-(2), 38-12-1303(1), (3) and 1502(1), 9058(c), ¶ 17 and Rules 304(b)(2), (c), (d)(1), 355(a)-(b) and 515(a) all match. The CARES, 1502 and cautious 30-day wording matches the VERIFIED Eagle rows.

The summing-up sentence says ten days "is right" for a rent demand at any property the CARES Act doesn't cover. That holds only under the narrow reading of 1502(1). The row's own previous clause leaves the broad reading open, and the course follows it.

"Only" also drops two ten-day notices:
- the residential repeat-violation notice, which the row itself states;
- 13-40-104(1)(j): "and ten days' notice in writing has been duly served upon the tenant or lessee, which notice contains a description of the specific conduct that disturbed others or caused a nuisance" (three and five days for the same exceptions).

Replace:
> so the page's '10 days' is right only for a residential rent demand or compliance notice at a property the CARES Act doesn't cover, and the statutes control;

with:
> so the page's '10 days' fits only a residential tenancy's notice for unpaid rent, a breach, a repeat violation, or disturbing others, a nuisance or negligent damage (13-40-104(1)(j) also sets ten days), only at a property the CARES Act doesn't cover, and for unpaid rent only if 38-12-1502(1) doesn't reach it; the statutes control;

In `quote`, replace:
> The termination of a residential tenancy is effective ten days after service of written notice to terminate tenancy.

with:
> The termination of a residential tenancy is effective ten days after service of written notice to terminate tenancy. [...] and ten days' notice in writing has been duly served upon the tenant or lessee, which notice contains a description of the specific conduct that disturbed others or caused a nuisance

In `citation`, replace:
> C.R.S. 13-40-104(1)(d)-(e.5), 13-40-107.5(4)

with:
> C.R.S. 13-40-104(1)(d)-(e.5), (j), 13-40-107.5(4)

### crt-co-teller-sheriff-writ: OK

The overview's writ lines (48 hours, brought to the Civil Division, posted 48 hours ahead, 10 days from June 28, 2021, crew and locks), the two $60 lines and the mileage chart match.

These are stated rightly, each read whole today:
- 13-40-122(1)(a)-(c), (a.5), (2), (2.5), (3) and (4), with the exceptions attached to the SSI 30 days only;
- 115(3)'s 49 days;
- (gg) with its $200, two-hour, detailed-accounting and once-per-location terms;
- 30-1-104(2), 106(1) and 109.

The ZIP-mileage point is rightly left to the courts (open point 3). The course is safe in a 10- and a 30-day case.

### crt-co-teller-sheriff-collection-fees: OK

The schedule lines match. (f), (g), (i), (j), (k), (l), (m), (r), (s), (t), (x), (y), (z), (ee) and (gg) are each stated as worded. Replevin's "(Order of Possession)" is rightly read as replevin of personal property: (gg) speaks of "order of possession of premises". 13-52-111's ninety days, with its "unless sale is pending under levy made" in the last sentence, doesn't change the course. The $500 deposit is sized right (open point 5).

### crt-co-teller-sc-not-published: OK

The county page's two return lines and the "No results found." search match. So do the Judges and Staff headings, the $60 small claims mediation fee and the Mediation Office's sentence. These are stated rightly:
- 13-6-410;
- 13-6-411.5(1)-(2), as worded;
- Rules 504(a), 507 and 515(a), and 511(b) as the VERIFIED row words it;
- the sheriff's $35 and return lines.

The venue course, the no-Colorado-county sentence and "plan to appear in person" are safe.

---

## Contact edits

The 5 new Teller rows (lines 193-197) match the saved pages: the county, location and Judges and Staff pages, the virtual page, the Collections page, and the sheriff's page, schedule and form.
- Clerk and courthouse: address, P.O. box, 719-689-7360, hours, tellerclerkgeneral@, fax, Sheila Griffin, the return days, window hours and payment options, and jury line 719-689-7366.
- Self-help: Lori McLeod, 719-689-6912, her email and the walk-in hours.
- Sheriff: 11400 Highway 24 and P.O. Box 27, Divide; 719-304-5704; 9:00-5:30; the mail-in items and fees; no email.
- Small claims clerk.

Two older 4th JD rows now carry stale notes that the drafter listed as leads. Each old text occurs once in the file.

In line 26 (`4th Judicial District, District Court`, clerk, Teller County Courts clerk) `notes`, replace:
> Teller sheriff civil contact not saved.

with:
> Teller sheriff civil: see the Teller County Court sheriff_civil row.

In line 27 (`4th Judicial District, District Court`, self_help, El Paso County Self-Help Center) `notes`, replace:
> No Teller self-help contact saved.

with:
> Teller self-help: see the Teller County Court self_help row (Lori McLeod, 719-689-6912).
