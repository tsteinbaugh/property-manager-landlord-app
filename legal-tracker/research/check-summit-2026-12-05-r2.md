# Independent check, round 2: Summit County Court, its Small Claims Division, and the Summit County Sheriff

Staging file: `legal-tracker/research/staging/court-summit.csv` (11 rows, all NEEDS_REVIEW): 5 county court rows, 5 Summit County Sheriff rows (filed under Summit County Court) and 1 Small Claims Division row. I checked it on 2026-12-05 from disk only. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I didn't draft the rows or run round 1. I read every row in full, including `quote`, `citation` and `notes`, and checked each of round 1's ten applied edits.

**Counts: 11 checked. OK 8, MINOR 3, SERIOUS 0** (10 edits in staging; 1 contact edit).

No SERIOUS findings. Round 1's fixes are right in substance and none makes a course unsafe. But three of them added rule text without its quote or citation, which is the Routt round 2 lesson. The three MINOR findings:
- **crt-co-summit-sheriff-guides-outdated:** three round 1 additions lack their text in `quote`:
  - the weekend and holiday count (2-4-108(2), C.R.C.P. 306(a)(1)), which also isn't in `citation`;
  - 104(1)(e)'s "material", since the (e) piece starts after that word;
  - 13-6-407(2)(b)'s "may represent the owner", since the piece stops before "shall be permitted to represent the owner".
- **crt-co-summit-sheriff-eviction-service:** two points.
  - Round 1's co-tenant mileage sentence rests on (h.5)(II)'s operational period, but no (h.5) text is in `quote`.
  - The same sentence says a second zone fee for a co-tenant served at a different place fits "only if" served in a later operational period or under one reading. That is too narrow for a co-tenant served in another zone, who draws that zone's fee under every reading.
- **crt-co-summit-sc-not-published:** round 1's "may keep no more than $20 besides mileage ... (its page says the service fees are still due; the statute controls)" states (b.5)'s limit and quotes the Civil Section page, but neither is in `quote`, and neither 30-1-104(1)(b.5) nor the Civil Section page is in `citation`.

What I did:
- **Quotes.** I wrote and ran my own scripts (`python3 -I`, paths as arguments, in `/tmp/claude-1000/s/955936699601/scratchpad/chk-summit-r2/`). I didn't use the drafter's builder or round 1's script.
  - Normalization: each quote is split on `[...]`; NFKC folding; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs and no-break spaces handled; whitespace collapsed. Each piece is tried three ways: with a lowercase hyphen at a line break joined, with the line joined and the hyphen kept, and as is.
  - Sources:
    - every `courts/summit/*.html`, read with my own parser (script and style skipped);
    - every Summit PDF through my own `pdftotext` runs, plain and `-layout`, as well as the `txt/` copies, the resolution transcript and the tesseract text;
    - the Eagle unit's `e-filing-non-attorneys.txt`, `media-21444`, `media-21445`, `media-13828` and `media-5609` (text and OCR);
    - every `rules/lexis/*.txt`, cut at its first "Annotations"/"ANNOTATION" line;
    - C.R.S. 2026 titles 2, 13, 24, 30, 35 and 38, with page headers removed and every ANNOTATION block cut to the next section heading;
    - `federal/*.htm` and my own `pdftotext` run of the 2023 CO 24 opinion.
  - **All 294 pieces are found, none only in an annotation.** Each piece's source matches its citation:
    - county, location, Judges and Staff, virtual, Collections and order-listing pieces each in their own file;
    - sheriff pieces in the Civil Section, Civil Service Request, Service of Process, Evictions and Fees pages or the brochure, writ, Tenant-Landlord Facts, fee and sale PDFs, as cited;
    - the resolution's pieces in the transcript;
    - 13-x pieces only in title 13, 30-1 in title 30 and 38-x in title 38;
    - each C.R.C.P. piece in its own rule file;
    - 9058(c) in the U.S.C. file and the opinion, and the "thirty days' notice" sentence only in the opinion.
  - **The fixes below were applied to a scratch copy** and checked with the same script. Every old text occurs exactly once in its field and once in the whole row. All 300 pieces of the fixed copy are found (the 294, plus six new ones). Each new piece is in its own source: 2-4-108 in title 2, Rule 306 in `crcp-306.txt`, (b.5) and (h.5)(II) in title 30, and the "still due" sentence in `sheriff-civil.html`.
  - **Planted tests: 31, all passed** (23 near misses, 2 annotation-only pieces, 6 positive controls). None repeats the drafter's or round 1's.
    - Near misses:
      - 2-4-108(2) "the period is shortened";
      - Rule 306(a)(1) "every day shall be counted excluding holidays";
      - 104(1)(e) "contrary to any condition or covenant of the agreement" (without "material");
      - 407(2)(b) "shall not be permitted to represent";
      - the request page's "Prepayment is optional" and "contact you by phone";
      - 112(2) "next calendar day";
      - 111(1) "twenty-one days";
      - 112(3) "at least five days";
      - (h.5)(II) "within the county";
      - 105.5(2) "an additional fifteen dollars";
      - (b.5) "thirty-five dollars";
      - "$0.67 cents/mile";
      - "refund check within 60 days";
      - "within two weeks of receipt";
      - 115 "until service by posting";
      - 123 "a provision for the landlord to obtain";
      - 13-6-410 "a reasonable fee";
      - "a final notice" on the courtesy copy;
      - (e.5)(II) "five days" for a residential tenancy;
      - Rule 304(c) "twenty-one years";
      - "$0.50 printing fee";
      - "if supplied with a stamped envelope".
    - Annotation-only pieces, each confirmed in the raw title file's ANNOTATION text and absent once annotations are cut:
      - title 2's "year period runs is excluded and the last day" (the 2-4-108 annotations);
      - title 30's "dollars against any officer who shall take" (the 30-1-105.5 annotations).
    - Positive controls:
      - the request page's prepayment and email sentences;
      - 2-4-108(2);
      - 104(1)(e)'s opening with "material";
      - the end of 407(2)(b);
      - Rule 306(a)(1)'s last-day sentence;
      - (b.5).
- **Statutes and rules read for this check** (official 2026 text, annotations cut; rules text only):
  - C.R.S. 2-4-108;
  - 13-6-407;
  - 13-40-104(1)(c)-(e.5), 111(1), 112 (whole) and 122(1)-(2.5);
  - 30-1-104(1)(b.5), (g), (h.5), (i)-(m), (r)-(t), (x)-(z), (gg), (1.5) and (2), and 30-1-105.5;
  - C.R.C.P. 306(a) and 312(a).
- **Pointer ids.** Every `crt-co-*`, `co-*` and `edu-*` id named in `rule`, `notes`, `citation` or `lease_row` exists in `court-rules-CO.csv`, the staging file or `lease-clauses.csv`. The only unmatched tokens are the words "co-tenant" and "co-tenants". No staging id is already merged. `check-court-research.py CO` passes on the repo as it stands.
- **Wording to match.** These courses follow the VERIFIED wording:
  - the eviction-service course's sheriff timing step matches the VERIFIED crt-co-moffat-sheriff-eviction-service word for word apart from "fees", "a week" and one comma (diffed), and the alias step is the same as in every VERIFIED sheriff eviction row;
  - the service-fees co-tenant parenthetical matches the VERIFIED Lake and Teller fee rows;
  - the guides row's weekend count follows the VERIFIED crt-co-eagle-sheriff-guides-outdated in substance, though unlike that row it doesn't quote or cite the two sources (finding below).
- **Plain words and safety.** No `rule` carries a research note. No row sends the landlord to the clerk with questions or tells the landlord to research the court. Every course is safe under every reading the rows name.

The round 1 fixes this check was asked to look at:
1. **The eviction service course** (latest return, another adult, alias summons) is right against 13-40-111(1) (return "not less than seven days but not more than fourteen days after the day of issuing"), 112(3) (service "at least seven days before the day for appearance") and 112(2) (the alias summons mailing). It also fits C.R.C.P. 304(b)(2) and (c) (any non-party 18 or older). It adds no error. "Set the return as late as the statute allows" reads with crt-co-summit-returns' weekday course, which round 1 tied to it. So the latest allowed return is the latest weekday the court holds returns (not the first or third Thursday) no more than 14 days after issue.
2. **The guides row's** 2-4-108(2) and Rule 306(a)(1) statements are right: each extends a last day falling on a Saturday, Sunday or legal holiday. The "for the courts" clause and the cautious course match the Eagle row. The 104(1)(e) change ("material", the 3- and 5-day periods) is right. The 13-6-407(2)(b) sentence is right in substance. All three lack their text in `quote` (finding below).
3. **The co-tenant readings.**
   - Under (h.5)(II) as stated in crt-co-summit-sheriff-service-fees, one reading charges a zone fee for each paper and the other one fee for all papers in the zone during an operational period. So a second zone fee for a co-tenant served at another time in the same zone fits only in a later operational period, or under the first reading.
   - 105.5(2)'s single fee plus $10 is for papers served "at the same time and place".
   - Both rows state this rightly, except the eviction-service row's "different ... places" for another zone (finding below).
4. **The small claims $20 sentence** is right in substance. (b.5) is "actual expenses, but not more than twenty dollars" for a summons "not served", and the page's "fees for the service and mileage are still due" goes beyond it for the service fee. But the rule text now relies on text the row neither quotes nor cites (finding below).

---

## FINDINGS

### crt-co-summit-clerk-filing: OK

The address, P.O. Box 269, phones, fax, the 5thJDclerks@ email, the first-and-third-Thursday closure, Heidi Hershberger, the payment windows and types, "Cash not accepted by mail.", "**Auto-payments are not available", the Collection Investigator and the statewide e-filing lines all match their pages.

13-40-113.5(1)(b) and (e) are stated rightly, and the fee-waiver mesh is left to the courts as in the VERIFIED Lake and Eagle rows. The course is doable and sends the landlord to no one with questions.

### crt-co-summit-returns: OK

The returns line, both "No results found." pages, Judges and Staff (an empty Magistrate heading), 2026-14 and 2026-13 match.

These are stated rightly:
- 13-40-111(1), 112(3) and 113(4)(a);
- C.R.C.P. 304(b)(2), 312(a) (the 63 days and 14 days, read whole) and 355(a)-(b).

Round 1's pointer to the sheriff row's timing reads cleanly with the weekday course.

### crt-co-summit-remote: OK

The virtual page's lines, Courtroom G, code 2663 342 8057, 720-650-7664, the interpretation line and the March 7, 2022 order (OCR) match. 13-40-113(4)(c), 113.5(1)(a) and (2) and Rule 343(i) are stated rightly, with the statute controlling in a residential county court eviction. The course is safe under every reading.

### crt-co-summit-self-help: OK

The coordinator lines, Claudia Gallardo, the resource list's Legal and Housing items and its interpreter sentences, and the Important Links match. The course gives no legal advice and claims nothing about what the housing resources offer.

### crt-co-summit-mediation-not-published: OK

The order listing has no mediation order. 13-40-110(1)(a) and (d) are stated with every exception kept: the written inquiry, the 501(c)(3) route, and five or fewer single-family homes with no more than five units. The course is safe.

### crt-co-summit-sheriff-service-fees: OK

Every page, PDF and resolution line matches. That includes round 1's new basis: "Prepayment is required for all online and email requests. Our civil technician will contact you by email once your materials have been received to arrange for payment.", the card sentence and the card fee, all in `quote`.

These are stated rightly, each read in the official text:
- 30-1-104(1)(a.5), (b.5), (c.5), (d.5), (h.5)(I)-(II) and (2);
- 105.5(1)-(2) (read whole: (1) opens "Except as provided in subsection (2)");
- 106(1), 108, 109 and 116(1).

Round 1's co-tenant parenthetical matches the VERIFIED Lake and Teller fee rows and gives both readings of (h.5)(II). The email-payment clause rests on quoted text. The course is safe: it pays no more than either reading allows and asks for a fee bill where a charge goes past it.

### crt-co-summit-sheriff-eviction-service: MINOR (the (h.5)(II) text isn't quoted; a co-tenant served in another zone)

The brochure and page lines match. These are stated rightly:
- 13-40-104(1)(d), 106(1)-(4), 108(1)-(2), 110(3.5), 111(1), 112(1)-(3), 115(1)-(2) and 123;
- C.R.C.P. 304(b)(2), (c) and (d)(1), 355(a)-(b) and 515(a);
- 30-1-104(1)(a.5) and 105.5(2).

Round 1's course fix is right (open point 1 above) and matches the VERIFIED Moffat course.

Two problems in round 1's other fix, item (5)'s co-tenant mileage sentence:
1. **The quote.** The sentence turns on (h.5)(II)'s "operational period" and its two readings. `citation` has "(h.5)", but `quote` has no (h.5) text, only (a.5) and 105.5(2). This is the Routt round 2 lesson: a fix that adds rule text adds its quote.
2. **Too narrow for another zone.** The sentence covers co-tenants served "at different times or places". It says the zone's mileage again fits "only if served in a later operational period, or in any case under one reading". (h.5)(II) sets "a single mileage fee ... in each separate zone or zip code". So a co-tenant served in another zone draws that zone's fee under either reading, and "only if" is narrower than the text there.

Replace:
> with the zone's mileage again for such a co-tenant only if served in a later operational period, or in any case under one reading of (h.5)(II) (crt-co-summit-sheriff-service-fees),
with:
> with the zone's mileage again for such a co-tenant served in the same zone only if served in a later operational period, or in any case under one reading of (h.5)(II) (a co-tenant served in another zone draws that zone's fee; crt-co-summit-sheriff-service-fees),

In `quote`, replace:
> with or without complaint attached, on each party served, in counties of every class, actual expenses, but not more than thirty-five dollars;
with:
> with or without complaint attached, on each party served, in counties of every class, actual expenses, but not more than thirty-five dollars; [...] The zone- or zip code-based mileage fee structure shall establish a single mileage fee for the service of any writ, subpoena, or other process in an action, other than a criminal action, in each separate zone or zip code, as applicable, in the county. The applicable single mileage fee for a zone or zip code shall be charged for all papers served in the zone or zip code regardless of the number of attempts or actual mileage traveled by a sheriff within the zone or zip code during a sheriff's operational period.

(`citation` already lists 30-1-104(1)(h.5).)

### crt-co-summit-sheriff-writ: OK

The writ brochure, Eviction Process brochure, Fees page and resolution lines match.

These are stated rightly, read whole in the official text:
- 13-40-115(3);
- 122(1)(a)-(c), with the SSI, SSDI and Colorado Works 30 days and their two exceptions, and the (a.5) victim-survivor 30 days and filing statement;
- 122(2), (3), (4) and (2.5)(a);
- 30-1-104(1)(gg), (1.5) (competitive bidding for serving writs, "shall not be deemed to authorize" private contracting for execution) and (2);
- 106(1), 109 and 116(1).

(gg)'s two readings and the resolution's "(Maximum)" conditional are measured at the right width. The course is safe under every reading.

### crt-co-summit-sheriff-collection-fees: OK

The Fees, Civil Section and Sheriff's Sales pages, the sale instructions and the resolution's "(g) ... $ 20.00" match.

These are stated rightly against the official text:
- 30-1-104(1)(a.5), (f), (g), (i), (j), (k), (l), (m), (r), (s), (t), (x) ($20 under $3,000, 1% over, at most $100), (y) (5/6/7%, at most $100), (z) (3/2/1.5%, at most $150, the plaintiff or settling person liable) and (ee);
- 13-52-111;
- C.R.C.P. 403 to 304(c).

The $200 sale advance is measured as in the VERIFIED Teller row.

### crt-co-summit-sheriff-guides-outdated: MINOR (round 1's new rule text lacks its quotes and citation)

Every Tenant-Landlord Facts quote matches the PDF.

Round 1's four rule changes are right in substance (open point 2 above):
- the weekend and holiday last day;
- the cautious count in the course;
- 104(1)(e)'s "material" and its 3- and 5-day periods;
- the separate 13-6-407(2)(b) sentence.

The notes now leave the governing count to the courts, as the VERIFIED Eagle row does. The rest is stated rightly, unchanged from round 1: the CARES and 1502 passage, 13-32-101(1)(c)(V), 113.5(1)(c)(II), 111(1), 113(4)(a), 122(1)(a)-(b), 107.5(4), 104(1)(e.5)(II), 38-12-1303(1), (2)(c), 13-6-403(1)(a), 411.5(1)-(2) and C.R.C.P. 520(b).

But three of round 1's additions rest on text the row doesn't quote (the Routt round 2 lesson):
1. **The day count.** `rule` now states that 2-4-108(2) and C.R.C.P. 306(a)(1) each extend a last day on a Saturday, Sunday or legal holiday. The course counts "from the day after service, counting every calendar day" (2-4-108(1); 306(a)(1)). Neither source is in `quote` or `citation`. The VERIFIED Eagle row quotes and cites both.
2. **"Material".** Item (5) now says "a breach of a material condition or covenant". But the 104(1)(e) piece in `quote` begins at "ten days' notice", after the clause with "material" ("contrary to any material condition or covenant of the agreement under which the tenant or lessee holds").
3. **The property manager.** Item (7) now says a property manager "may represent the owner (13-6-407(2)(b))". The quoted piece stops at "on behalf of the owner of the real", at a page break, before "shall be permitted to represent the owner of the property in such action."

In `quote`, replace:
> notwithstanding any changes in federal law that may occur or may have occurred subsequent to this date.
with:
> notwithstanding any changes in federal law that may occur or may have occurred subsequent to this date. [...] In computing a period of days, the first day is excluded and the last day is included. [...] If the last day of any period is a Saturday, Sunday, or legal holiday, the period is extended to include the next day which is not a Saturday, Sunday, or legal holiday. [...] In computing any period of time prescribed or allowed by these rules, by order of court, or by an applicable statute, the day of the act, event, or default from which the designated period of time begins to run shall not be included. Thereafter, every day shall be counted including holidays, Saturdays or Sundays. The last day of the period so computed shall be included, unless it is a Saturday, a Sunday, or a legal holiday, in which event the period runs until the end of the next day which is not a Saturday, a Sunday, or a legal holiday.

In `quote`, replace:
> [...] ten days' notice in writing has been duly served upon the tenant or lessee requiring either compliance
with:
> [...] When a tenant or lessee holds over without permission, contrary to any material condition or covenant of the agreement under which the tenant or lessee holds, and ten days' notice in writing has been duly served upon the tenant or lessee requiring either compliance

In `quote`, replace:
> or who has signed a lease agreement on behalf of the owner of the real
with:
> or who has signed a lease agreement on behalf of the owner of the real property that is the subject of the small claims action, shall be permitted to represent the owner of the property in such action.

In `citation`, replace:
> C.R.S. 13-6-403(1)(a), 13-6-407(2)(b),
with:
> C.R.S. 2-4-108(1)-(2), 13-6-403(1)(a), 13-6-407(2)(b),

In `citation`, replace:
> C.R.C.P. 355(b), 520(b)
with:
> C.R.C.P. 306(a)(1), 355(b), 520(b)

### crt-co-summit-sc-not-published: MINOR (round 1's $20 sentence lacks its quotes and citation)

The search page, the returns line, Judges and Staff, 2024-6 and 13-6-410 match.

These are stated rightly:
- Rules 504(a), 507, 511(b) and 515(a);
- 13-6-411.5(1)-(2), with lesson 6 and the no-Colorado-county course; the venue sentences match the VERIFIED Lake row.

Round 1's sheriff sentence is right in substance. It now says the office "may keep no more than $20 besides mileage for one not served (its page says the service fees are still due; the statute controls)". That states a statutory limit (30-1-104(1)(b.5)) and the Civil Section page's words. But `quote` has only the Fees table's "Non Est. (b.5) $20.00". `citation` names the Fees and Service of Process pages, not the Civil Section page, and no part of 30-1-104. (The VERIFIED Lake row only reported the sheet's figure through a pointer, so it needed neither.)

In `quote`, replace:
> with service generally completed within one week of receipt.
with:
> with service generally completed within one week of receipt. [...] The Sheriff’s Office cannot guarantee papers will be served, the Sheriff will try all avenues to get papers served, however, if service is unsuccessful, fees for the service and mileage are still due. [...] For making a return on a summons in other than a criminal action not served, for each party, in counties of every class, actual expenses, but not more than twenty dollars;

In `citation`, replace:
> Summit County Sheriff's Office, Fees and Service of Process pages; C.R.S. 13-6-410, 13-6-411.5;
with:
> Summit County Sheriff's Office, Civil Section, Fees and Service of Process pages; C.R.S. 13-6-410, 13-6-411.5, 30-1-104(1)(b.5);

In `notes`, replace:
> C.R.S. 13-6-410 and 13-6-411.5 read 2026-12-05
with:
> C.R.S. 13-6-410 and 13-6-411.5 read 2026-12-05, and 30-1-104(1)(b.5) as read for crt-co-summit-sheriff-service-fees,

---

## Contact edits

The six Summit rows (lines 216-221 of `court-contacts-CO.csv`) carry round 1's two edits. Both returns entries now read "'Any day of the week at 4:00 p.m.' (county page; read as any weekday the court is open ...)".

I checked them against the saved text:
- the clerk and small claims clerk rows: the addresses, 970-453-2272, the email noted as not a filing address, 970-453-1134 for transcripts, the hours and the payments;
- Heidi Hershberger (heidi.hershberger@, (970) 547-2613) and Judge Gregory ((970) 547-2610);
- the self-help row: the Webex, password SRLC, Claudia Gallardo, 970-328-8563, and Laurie Mactavish ((970) 328-8566);
- the courthouse row: Courtroom G, the interpretation line, and parking via Rankin Place;
- the sheriff_civil row:
  - the main office 970-453-2232;
  - Randolph Wells on the Civil Section page and the writ and Facts PDFs;
  - Tina Mojzer on the Eviction Process brochure;
  - Kenneth Wu 970-423-8955 and Thomas Whelan 970-423-8906 on the brochures;
  - every fee;
- the 5th JD courthouse row: Judges Owens ((970) 547-2640, Courtroom O, 922 350 507) and Romeo ((970) 547-2635, Courtroom R, 923 706 590).

One edit. The sheriff_civil row gives payment as "no cash (money order, check or card ...)" but leaves out round 1's point that online and email requests are paid as the civil technician arranges by email.

In the `Summit County Court,sheriff_civil` row's `how_to_file`, replace:
> no cash (money order, check or card; card fee $0.75 + 2.25%).
with:
> no cash (money order, check or card; card fee $0.75 + 2.25%); for online and email requests, the civil technician emails to arrange payment (card by phone or an online link).

Lead, not an edit (outside the Summit rows): the Eagle-unit 5th JD clerk and courthouse rows (lines 190 and 192) still say "The Clear Creek and Summit courthouses are later units"; Summit's is now line 221.

---

## Spot-check

Five high-stakes rules, read against the official text (chosen apart from round 1's where they could be):
1. **C.R.S. 2-4-108(1)-(2) and C.R.C.P. 306(a)(1)-(2).**
   - The first day is excluded and the last included.
   - Every day counts, Saturdays, Sundays and holidays included.
   - A last day on a Saturday, Sunday or legal holiday moves to the next day that isn't; the rule's "legal holiday" includes any weekday the court is closed.

   The guides row matches, once its quotes and citation are added.
2. **13-40-104(1)(d), (e) and (e.5)(I)-(II).**
   - Ten days (three nonresidential or employer-provided, five exempt) for rent.
   - For a "material condition or covenant", ten days (same exceptions) "requiring either compliance ... or the delivery of the possession".
   - A repeat of the same violation ends a residential tenancy ten days after a notice to terminate.

   The guides and eviction-service rows match.
3. **13-40-111(1) and 13-40-112(1)-(4).**
   - The return 7 to 14 days after issue.
   - Personal service as in any civil action, and only personal service for a victim-survivor.
   - Posting only after diligent effort, with first-class mailing of the summons or alias summons and the complaint by the next business day after filing.
   - Service at least seven days before the appearance day.

   The returns and eviction-service rows match.
4. **30-1-104(1)(b.5), (h.5)(I)-(II), (gg), (1.5) and (2), and 30-1-105.5(1)-(2).**
   - $20 for a summons not served.
   - A single fee for each zone, charged "regardless of the number of attempts" within an operational period, set by commissioners' resolution.
   - For a writ: $200 of actual expenses, more only past two hours and after a detailed accounting, and transportation once per location for each service or execution.
   - Private contracting only for serving writs.
   - "Actual expenses" exclude mileage.
   - In a zone county, one zone fee and $10 each for papers served at the same time and place.

   The service-fees, writ and sc rows match, subject to the two quote fixes and the other-zone wording above.
5. **13-40-122(1)(a)-(c), (2) and (2.5)(a), and 13-6-407(2)(b).**
   - 48 hours.
   - Execution in daylight, at least 10 days after judgment, or 30 for SSI, SSDI or Colorado Works as the writ specifies, except for a substantial violation or a landlord with five or fewer single-family homes and no more than five units.
   - The (a.5) victim-survivor 30 days.
   - Officer and landlord immunity.
   - Every pet animal found goes to the tenant or to animal control, with the landlord's access, contact information and posted notice.
   - In deposit and other part 1 actions, a property manager who received deposits or rents, or signed the lease, "shall be permitted to represent the owner".

   The writ and guides rows match.
