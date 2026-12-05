# Independent check, round 1: Summit County Court, its Small Claims Division, and the Summit County Sheriff

Staging file: `legal-tracker/research/staging/court-summit.csv` (11 rows, all NEEDS_REVIEW): 5 county court rows, 5 Summit County Sheriff rows (filed under Summit County Court) and 1 Small Claims Division row. I checked it on 2026-12-05 from disk only. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I didn't draft the rows. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 11 checked. OK 6, MINOR 5, SERIOUS 0** (10 edits in staging; 2 contact edits).

No SERIOUS findings. The five MINOR findings:
- **crt-co-summit-returns:** the course's "leaving time for the sheriff or another adult to serve" should point to the sheriff row's timing (below).
- **crt-co-summit-sheriff-service-fees:** the course offers email but pays by check or money order. The request page says emailed requests are paid as the civil technician arranges by email. And the course lacks the VERIFIED Lake and Teller parenthetical for a co-tenant served at another time.
- **crt-co-summit-sheriff-eviction-service:** two points.
  - (1) The course's "if service can't be made at least 7 days before the return, use another adult" comes too late to act on. This is the Moffat round 1 lesson: with a one-week turnaround and a last service day as early as the summons' issue date, another adult is the surer choice from the start, with the alias step if the return shows no service.
  - (2) "$35 'each defendant' fits co-tenants served at different times" says nothing about the brochure's "+ mileage" for that co-tenant. Under one reading of (h.5)(II), a co-tenant served in the same operational period draws no second zone fee. This is the Teller round 2 lesson.
- **crt-co-summit-sheriff-guides-outdated:** four points.
  - (1) The "11th day" measurement leaves out that 2-4-108(2) and C.R.C.P. 306(a)(1) each move a last day that falls on a Saturday, Sunday or legal holiday. The VERIFIED Eagle row states this.
  - (2) The notes say both counts "do" apply, though whether either governs a pre-filing notice is for the courts.
  - (3) Item (5) drops 13-40-104(1)(e)'s "material" and its 3- and 5-day periods.
  - (4) Item (7)'s property manager clause doesn't support "isn't always [without attorneys]" (a property manager isn't an attorney).
- **crt-co-summit-sc-not-published:** "keeps $20 for one not served" states the statute's limit as the office's practice. The office's pages say the full fees are still due.

What I did:
- **Quotes.** I wrote and ran my own script (`python3 -I`, paths as arguments, in `/tmp/claude-1000/s/955936699601/scratchpad/chk-summit-r1/`), not the drafter's builder.
  - Normalization: each quote is split on `[...]`; NFKC folding; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs and no-break spaces handled; whitespace collapsed. Each piece is tried three ways: with a lowercase hyphen at a line break joined, with the line joined and the hyphen kept ("right-of-way", "victim-survivor"), and as is.
  - Sources:
    - HTML is read straight from the saved pages with my own tag stripper.
    - Summit PDFs are read with my own `pdftotext` runs, plain and `-layout`, as well as the `txt/` copies.
    - The resolution transcript and the tesseract page texts.
    - The Eagle unit's `e-filing-non-attorneys.txt`, `media-21444`, `media-21445`, `media-13828` and `media-5609` (OCR).
    - Every `rules/lexis/*.txt`, cut at its first "Annotations"/"ANNOTATION" line.
    - C.R.S. 2026 titles 2, 13, 24, 30, 35 and 38, with page headers removed and every ANNOTATION block cut to the next section heading.
    - `federal/*.htm` and the 2023 CO 24 opinion PDF.
  - **All 294 pieces are found, none only in an annotation.**
  - Each piece's source matches its citation:
    - the county page, location page, Judges and Staff, virtual page and Collections D05 page;
    - the sheriff's lines in `sheriff-civil.html`, `sheriff-civil-request.html`, `sheriff-service-of-process.html`, `sheriff-fees.html` and the five sheriff PDFs;
    - the resolution's lines in the transcript, also in the tesseract text and my own `-layout` run of the PDF's text layer for the (gg) and zone passages;
    - 13-x only in title 13, 30-1 only in title 30, and 38-x only in title 38;
    - each C.R.C.P. piece in its own rule file (304, 312, 343, 355, 403, 504, 507, 511, 515, 520);
    - 9058(c) in the U.S.C. file and "A landlord of a property covered by the CARES Act must give thirty days' notice" only in the opinion.
  - **Resolution 2010-69 against the page images.** I compared the transcript with `p-3.png` and `p-6.png` (crops and full page):
    - the handwritten "69" in the Exhibit A heading (tesseract reads "2010-49");
    - the (gg) line with "$200.00" and "(Maximum)";
    - "$40.00" an hour;
    - the zone paragraph and the thirteen round-trip mileages.

    All match. Each 2026 zone charge is the resolution's mileage times $0.76, for all 13 towns (for example Summit Cove 21 x 0.76 = $15.96; Ute Pass 64 x 0.76 = $48.64).
  - **Planted negatives: 40 tests (38 near misses and 2 annotation-only pieces), all caught; 2 positive controls found.** None repeats the drafter's 33.
    - Annotation-only pieces, each confirmed in the raw title file's ANNOTATION text and absent once annotations are cut: title 30's "This penalty is not to be enforced unless" and title 13's "Landlord properly can take possession".
    - Near misses:
      - the second and fourth Thursday staff meeting; window hours to 4:00 p.m.; 4:30 p.m. returns; Courtroom G code 2663 342 8075; SRLC meeting 2661 236 7751; two weeks for interpreters;
      - a 2.50% card fee; a $5.00 mailing charge; Hoosier Pass $12.61; $0.70 a mile; a $85 execution; a $25 garnishment; Non Est $25.00; $50.00 an extra hour; Breckenridge 4 miles;
      - "over the age of 18" for the notice; "3 days for a failure to pay rent"; "all pets"; 5 days after judgment; "the answer fee"; "on the 10th day"; 72 hours to vacate;
      - "in English or Spanish" in 13-40-106(3); "three separate days" and "older than eighteen" in 13-40-108(1);
      - "three hundred dollars" and "charged twice per location" in (gg); "twenty-five dollars" in (g);
      - "sixty days" in 13-52-111; "forty-two days" in 13-40-115(3);
      - "is not situated" and "the plaintiff's property" in 13-6-411.5(2);
      - "ten days" in Rule 504(a); "five days" in 13-40-113(4)(a); "two hours" in 113.5(2); 35 days in Rule 312(a);
      - "ten total rental units" in 13-40-110(1)(a)(III)(B); "five days" in 13-40-104(1)(e.5)(II).
    - Positive controls: "CIVIL RETURNS: Any day of the week at 4:00 p.m." and "Summit County Animal Control will take custody of most pets."
- **Statutes and rules read for this check** (official 2026 text, annotations cut; rules text only):
  - C.R.S. 2-4-108;
  - 13-6-407, 411.5;
  - 13-40-104(1) (whole), 106, 107.5, 108, 110(1), 111, 112, 113.5, 115, 122 (whole) and 123;
  - 13-52-111;
  - 30-1-104(1)(a.5), (b.5), (d.5), (f), (g), (h.5), (ee), (gg), (1.5) and (2), 105.5, 106 and 116;
  - 38-12-1302(1) and 1303;
  - C.R.C.P. 304(b)-(d), 306(a) and 520.
- **Pointer ids.** Every `crt-co-*`, `co-*` and `edu-*` id named in `rule`, `notes`, `citation` or `lease_row` exists in `court-rules-CO.csv`, in the staging file or in `lease-clauses.csv`. The only unmatched tokens were the word "co-tenants". No staging id is already merged.
- **Wording to match.**
  - The CARES Act and 38-12-1502 passage in crt-co-summit-sheriff-eviction-service, from "and 30 days before filing at a property covered" to "(C.R.S. 38-12-1502(1); crt-co-cares-adopted-state)", is a verbatim substring of the VERIFIED crt-co-teller-sheriff-eviction-overview (machine-checked).
  - In crt-co-summit-sheriff-guides-outdated the same passage is verbatim from "30 days before filing at a property covered" (it follows "the period is" there, so it has no leading "and").
  - The cautious 30-day course sentence ("in any eviction for nonpayment of rent, the cautious course is to file no sooner than 30 days after serving the demand") is identical in both rows and the Teller row.
  - Diffed against the VERIFIED Lake rows:
    - mediation-not-published differs only in the county names;
    - sc-not-published differs in the county facts, the returns sentence and the sheriff sentence (finding below);
    - remote differs in Lake's county-page motion and the contact details.
- **Plain words and safety.**
  - No `rule` carries a research note beyond the site-search sentence the VERIFIED Lake rows also state.
  - No row sends the landlord to the clerk with questions or tells the landlord to research the court. The collection row's "ask what the $200 will cover" is a fee question to the office collecting it, as in the VERIFIED Teller row.

The drafter's questions:
1. **service-fees.** The (h.5)(II) measurement is at the right width.
   - The Fees page's zones are (II)'s structure.
   - The resolution set the zones in round-trip miles at an IRS rate "subject to change as the rate increases", not in dollars. So whether figures recomputed at $0.76 are fees "set by resolution" is rightly left to the courts.
   - "For each attempt" is rightly measured under both readings of (II).
   - The 30-1-105.5 sentence is right: (1) opens "Except as provided in subsection (2)", and the $35 + one zone fee + $10 course is no more than either reading allows.
   - (b.5)'s $20 is rightly limited to a summons.
2. **writ.**
   - The "(Maximum)" conditional is sound. 30-1-104(2) has the fee "fixed by ordinance or resolution", and the resolution's (gg) line reads "For service of any writ of restitution", so read as one limit it leaves no room for $260.
   - The 122(3) reading is right. The immunity "for any loss or damage" and the no-bailment sentence have no condition. 122(3) applies "Regardless of whether a landlord elects to store".
3. **eviction-service.** "The 7-to-14-day window is for the return date, not for service" is right: 13-40-111(1) times the appearance from issue, and 112(3) times service from the appearance. The 13-40-106 list is complete; I read 106(1)-(4) whole, and it has no other subsection.
4. **guides-outdated.** The cure statement is right in substance: (e) gives the choice of "compliance ... or the delivery of the possession", and only (e.5) repeats and 107.5(4) substantial violations end without a cure. But it drops "material" and the 3- and 5-day periods (finding below).
5. **returns.** Reading "Any day of the week" as any weekday the court is open is sound, and the course avoiding the first and third Thursday is safe under every reading.

---

## FINDINGS

### crt-co-summit-clerk-filing: OK

These match the location, county, Judges and Staff, virtual and Collections D05 pages:
- the address, P.O. Box 269, both phone forms, the 970-423-2150 fax and the 5thJDclerks@ email;
- the first-and-third-Thursday closure, Heidi Hershberger and (970) 547-2613;
- the transcript email/fax line, "**Auto-payments are not available", the window hours and payment types, "Cash not accepted by mail.", and the Collection Investigator lines.

The statewide e-filing lines match the Eagle copy. 13-40-113.5(1)(b) and (e) are quoted and stated rightly. The fee-waiver "for the courts" follows the VERIFIED Lake and Eagle rows. The course is doable: counter hours avoid the 4:00 closure, and it sends the landlord to no one with questions.

### crt-co-summit-returns: MINOR (course should point to the sheriff row's timing)

These match: the returns line, both "No results found." pages, Judges and Staff (empty Magistrate heading), 2026-14 ("compromise" as printed) and 2026-13 (Judge Cynthia Jones; the chief judge's final reassignment).

These were read and are stated rightly: 13-40-111(1), 112(3), 113(4)(a) and C.R.C.P. 304(b)(2), 312(a) and 355(a)-(b). The weekday reading is sound (open point 5).

The course's "leaving time for the sheriff or another adult to serve" should tie to the timing fix in the eviction-service row, so the two courses read as one.

Replace:
> leaving time for the sheriff or another adult to serve;
with:
> leaving time for the sheriff or another adult to serve (with the sheriff, set the latest return the statute allows; crt-co-summit-sheriff-eviction-service);

### crt-co-summit-remote: OK

The prior-approval sentence, the livestream sentence, Courtroom G, 2663 342 8057, 720-650-7664 and the interpretation line match the virtual page. The March 7, 2022 sentence matches the OCR of media-5609.

13-40-113.5(1)(a) (with the 48-hour discretion), 113.5(2), 113(4)(c) and Rule 343(i) are stated rightly. The conflict is stated with the statute controlling, and the course (no connection information by the day before means be ready in person) is safe under every reading, as in the VERIFIED Lake and Moffat rows. The absence of a county-page motion requirement is right: the Summit county page has none.

### crt-co-summit-self-help: OK

These match the county page, Judges and Staff and the resource list's text:
- the coordinator's phone, email, Friday hours, Webex number and password; Claudia Gallardo for all four counties;
- the Colorado Legal Services, CBA, FIRC and SCHA lines;
- the interpreter sentences;
- the Important Links.

The course is doable, gives no legal advice and rightly states nothing about what the housing resources offer.

### crt-co-summit-mediation-not-published: OK

Summit's listing has the same nine orders and none on mediation. 13-40-110(1)(a)(I)-(III) and (1)(d) are stated rightly, with every exception kept: the written-inquiry route, the 501(c)(3) route, and five or fewer single-family homes with no more than five units. `rule` is identical to the VERIFIED crt-co-lake-mediation-not-published apart from the county names. The course is safe.

### crt-co-summit-sheriff-service-fees: MINOR (paying for emailed papers; a co-tenant served at another time)

The Civil Section, Civil Service Request, Service of Process and Fees pages, the 2026 fee PDF and the resolution all match:
- the address, P.O. Box 210, 970-423-8907, the fax and CivilInfo@;
- the Monday-Friday 8:00-4:30 rows and the holiday line;
- the "once they have been filed" sentence;
- $0.25 a page, $3.00 for mailing, prepayment of "one mileage attempt", 30-1-101, no cash, $0.75 + 2.25%, 30 days, "still due", and returns sent "once all applicable fees have been paid";
- "generally completed within one week";
- the July 20 and July 21 effective dates and every fee line;
- the zone sentence and the 13 zone charges.

30-1-104(1)(a.5), (b.5), (c.5), (d.5), (h.5)(I)-(II) and (2), 105.5(1)-(2), 106(1), 108, 109 and 116(1) are stated rightly. The zone-figure and per-attempt measurements are at the right width (open point 1).

Two gaps in the course:
- **Paying for emailed papers.** The course lets the landlord email the papers with "$35 ... (check or money order, to avoid the card fee)". The Civil Service Request page says "Prepayment is required for all online and email requests. Our civil technician will contact you by email once your materials have been received to arrange for payment." Its only payment route described there is a card by phone or online link (with the card fee). Payment should follow the technician's arrangements (the Moffat round 1 lesson).
- **A co-tenant served at another time.** The course gives only the same-time $10. It lacks the VERIFIED Lake and Teller parenthetical for a co-tenant served at another time, which gives both readings of (h.5)(II) for the second zone fee.

Replace:
> with $35 for the first tenant's summons and the zone's mileage (check or money order, to avoid the card fee), $10 for each other paper served on the same person or on co-tenants at the same time and place,
with:
> with $35 for the first tenant's summons and the zone's mileage (check or money order, to avoid the card fee; for papers sent by email, pay as the civil technician arranges by email, and a card payment carries the card fee), $10 for each other paper served on the same person or on co-tenants at the same time and place (a co-tenant served at another time is a separate service, at $35, plus the zone's mileage again if served in a later operational period, or in any case under one reading of (h.5)(II)),

### crt-co-summit-sheriff-eviction-service: MINOR (a course step that comes too late; the co-tenant mileage)

The brochure and page lines match. These are stated rightly:
- 13-40-104(1)(d), 106(1)-(4) (complete; open point 3), 108(1)-(2), 110(3.5), 111(1), 112(1)-(3), 115(1)-(2) and 123;
- C.R.C.P. 304(b)(2) (JDF 102, JDF 101, a blank JDF 103, a blank JDF 108), (c) and (d)(1), and 355(a)-(b) and 515(a);
- 30-1-104(1)(a.5) and 105.5(2).

The CARES and 1502 wording matches the Teller row exactly. The brochure's next-day mailing (stricter than the next business day), "at least 7 days prior", "Remember" and posting giving possession only are rightly found to fit. The victim-survivor abode point is rightly left in notes with a hand-service course.

Two problems:
1. **A course step that comes too late.** The course says "since the sheriff generally takes up to a week, deliver the papers as soon as the summons issues, and if service can't be made at least 7 days before the return, use another adult". The landlord can't know in time that the sheriff will miss. The last day to serve is 7 days before the return: the day the summons issues for a 7-day return, and 7 days after for a 14-day one. A one-week turnaround can miss even the latest return. The VERIFIED Moffat row (fixed in its round 1) sets the latest return, makes another adult the surer choice from the start, and uses the alias summons if the return shows no service by the last day.
2. **The co-tenant mileage.** Item (5) says "$35 'each defendant' fits co-tenants served at different times or places". But the brochure's line is "$35 + mileage (each defendant)". For a co-tenant served at a different time in the same operational period, a second zone fee fits only under one reading of (h.5)(II) (the Teller round 2 lesson; the VERIFIED Lake and Teller fee rows word it so).

Replace:
> so $35 'each defendant' fits co-tenants served at different times or places, and for co-tenants served together the statute's $10 for each one after the first controls.
with:
> so $35 'each defendant' fits co-tenants served at different times or places, with the zone's mileage again for such a co-tenant only if served in a later operational period, or in any case under one reading of (h.5)(II) (crt-co-summit-sheriff-service-fees), and for co-tenants served together the statute's $10 for each one after the first controls.

Replace:
> since the sheriff generally takes up to a week, deliver the papers as soon as the summons issues, and if service can't be made at least 7 days before the return, use another adult;
with:
> if you use the sheriff, set the return as late as the statute allows (14 days after the summons issues) and deliver the papers with the fees the day the summons issues; since the last day to serve is 7 days before the return (7 days after the summons issues, with the latest return) and the office generally takes up to a week, another adult who isn't a party is the surer choice, and if the sheriff's return doesn't show service by that last day, have the tenant served on an alias summons as below;

### crt-co-summit-sheriff-writ: OK

The writ brochure, Eviction Process brochure, Fees page and resolution lines match. The resolution's (gg) line and $40 were also checked against the page image.

These are stated rightly:
- 13-40-115(3);
- 122(1)(a)-(c): the (a.5) opening, 48 hours, 10 days, and the 30-day cases with the exceptions attached only to the SSI, SSDI and Colorado Works 30;
- 122(2) and (3) (open point 2), (4) (the brochure's storage quote is 122(4) word for word) and (2.5)(a)-(b);
- 30-1-104(1)(gg), (1.5) and (2), 106(1), 109 and 116(1).

(gg)'s two readings and the "(Maximum)" conditional are right (open point 2). The settled 122(1)(c)/30-1-104(1.5) fit for "No one else but the Sheriff" is applied as settled.

The course is doable and safe under every reading: the victim-survivor filing statement, the 10- or 30-day wait, the 49 days, and the pet steps with the posted notice.

### crt-co-summit-sheriff-collection-fees: OK

The Fees page, Civil Section, Sheriff's Sales page and sale instructions match. The $13.00 and $5.00 recording fee and the indemnity bond "only for sale of personal property" match. The resolution's "(g) ... $ 20.00" matches the page image's text.

These are stated rightly:
- 30-1-104(1)(a.5), (f), (g), (i), (j), (k), (l), (m), (r), (s), (t), (x), (y), (z) and (ee);
- 13-52-111 (read whole: "returnable ninety days after date"; binds "personal property, goods, or chattels" only once "delivered to the sheriff or other officer");
- C.R.C.P. 403 to 304(c).

The $200 sale advance is measured as in the VERIFIED Teller row. The course splits garnishment and execution as the VERIFIED Moffat row does.

### crt-co-summit-sheriff-guides-outdated: MINOR (weekend last day; "material" and the 3/5-day periods; the attorney sentence; a notes overstatement)

Every Tenant-Landlord Facts quote matches the PDF.

These are stated rightly:
- the CARES and 1502 passage, verbatim from the Teller row (above);
- 13-32-101(1)(c)(V) and 113.5(1)(c)(II);
- 13-40-111(1), 113(4)(a) and 122(1)(a)-(b);
- 13-40-107.5(4)(a) (three days);
- 13-40-104(1)(e.5)(II) (ten days for a residential repeat violation);
- 38-12-1303(1) and (2)(c) with 1302(1): (2)(c) and 104(1)(c) name 1302(1)(a), (b), (d), (e) and (f), and the end of a covered term is a ground only through the no-fault notices of 1303(3), which require a stated basis;
- 13-6-403(1)(a), 13-6-411.5(1)-(2) and C.R.C.P. 520(b).

The cure statement is right in substance (open point 4). Four points:
1. **A last day on a weekend or holiday.** "So filing on the 11th day fits only where neither reaches the property" leaves out the day count. 2-4-108(2) and C.R.C.P. 306(a)(1) each extend a period whose last day is a Saturday, Sunday or legal holiday to the next day that isn't. So the 11th day can be too early even where neither CARES nor 1502 reaches the property. The VERIFIED crt-co-eagle-sheriff-guides-outdated states this, leaves to the courts which count governs a pre-filing notice, and gives the cautious count.
2. **The notes overstate the day count.** The notes say the "11th day" counts "as C.R.C.P. 306(a)(1) and 2-4-108 do", which presumes they govern; the Eagle row leaves that open.
3. **Item (5) is too wide.** 13-40-104(1)(e) is for a "material condition or covenant" and gives three days for a nonresidential or employer-provided housing agreement and five for an exempt residential agreement. Item (1) already gives those periods; item (5) should too.
4. **Item (7)'s last clause.** A property manager representing the owner (13-6-407(2)(b)) isn't an attorney appearing, so it doesn't support "'both sides appear without attorneys' isn't always so". It should stand as its own point, with the statute's conditions.

Replace:
> so filing on the 11th day fits only where neither reaches the property;
with:
> so filing on the 11th day fits only where neither reaches the property, and only if the tenth day isn't a Saturday, Sunday or legal holiday, since 2-4-108(2) and C.R.C.P. 306(a)(1) each extend a period whose last day falls on one to the next day that isn't (whether either governs a notice served before filing is for the courts; co-rule-306-a-time-computation);

Replace:
> don't use the Tenant-Landlord Facts for periods, fees, steps or timing;
with:
> don't use the Tenant-Landlord Facts for periods, fees, steps or timing; count a notice period's days from the day after service, counting every calendar day, and if the last day falls on a weekend or legal holiday, treat the period as running through the next day that isn't;

Replace:
> (5) for a breach, the residential notice gives ten days 'requiring either compliance
with:
> (5) for a breach of a material condition or covenant, the notice gives ten days in a residential tenancy (three for a nonresidential or employer-provided housing agreement, five for an exempt residential agreement) 'requiring either compliance

Replace:
> , and a property manager may represent the owner in deposit cases (13-6-407(2)(b)), so 'both sides appear without attorneys' isn't always so.
with:
> , so 'both sides appear without attorneys' isn't always so; separately, in actions under part 1 of article 12 of title 38 (deposit claims included), a property manager who received the deposits or rents, or signed the lease for the owner, may represent the owner (13-6-407(2)(b)).

In `notes`, replace:
> Its 'on the 11th day' counts from the day after service, as C.R.C.P. 306(a)(1) and 2-4-108 do (co-rule-306-a-time-computation); no count is stated beyond that.
with:
> Its 'on the 11th day' matches counting the ten days from the day after service, as C.R.C.P. 306(a)(1) and 2-4-108(1) count; whether either governs a notice served before filing is left to the courts, as in the VERIFIED crt-co-eagle-sheriff-guides-outdated (co-rule-306-a-time-computation). 2-4-108 and 306(a) read 2026-12-05.

### crt-co-summit-sc-not-published: MINOR (the sheriff's $20 stated as its practice)

These match: the search page, the returns line, Judges and Staff, 2024-6 and 13-6-410. The venue sentences match the VERIFIED crt-co-lake-sc-not-published word for word apart from the county. These are stated rightly: Rules 504(a), 507, 511(b) and 515(a), and 13-6-411.5(1)-(2) (with lesson 6 and the no-Colorado-county course).

One problem: the sheriff sentence says the office "keeps $20 for one not served". The Civil Section page says "if service is unsuccessful, fees for the service and mileage are still due". The $20 is (b.5)'s limit, which the service-fee row measures. The VERIFIED Lake row only reports the sheet's figure.

Replace:
> keeps $20 for one not served,
with:
> may keep no more than $20 besides mileage for one not served (its page says the service fees are still due; the statute controls),

---

## Contact edits

The six Summit rows (lines 216-221 of `court-contacts-CO.csv`) are identical to `summit/CONTACTS-PROPOSED.csv` (diffed). They match the saved pages:
- the clerk and small claims clerk rows (addresses, 970-453-2272, the email noted as not a filing address, the hours, payments, Heidi Hershberger);
- the self-help row (Webex, password SRLC, Claudia Gallardo, 970-328-8563, Laurie Mactavish 970-328-8566);
- the county courthouse row (Courtroom G, the interpretation line, parking via Rankin Place);
- the sheriff_civil row (Attn: Civil Section, P.O. Box 210; Randolph Wells, Kenneth Wu 970-423-8955, Thomas Whelan 970-423-8906, Tina Mojzer; every fee);
- the 5th JD courthouse row (Judges Owens, Courtroom O, 922 350 507, 970-547-2640; Romeo, Courtroom R, 923 706 590, 970-547-2635).

Two edits. Both rows give the returns line as "any weekday", which is the row's reading, not the page's words.

In the `Summit County Court,clerk` row's `hours`, replace:
> ; civil returns any weekday at 4:00 p.m.
with:
> ; civil returns 'Any day of the week at 4:00 p.m.' (county page; read as any weekday the court is open)

In the `Summit County Court,courthouse` row's `notes`, replace:
> Civil returns any weekday at 4:00 p.m. (county page).
with:
> Civil returns: 'Any day of the week at 4:00 p.m.' (county page; read as any weekday the court is open, crt-co-summit-returns).

Lead, not an edit: the Eagle-unit 5th JD clerk and courthouse rows (lines 190 and 192) still say "The Clear Creek and Summit courthouses are later units"; Summit's is now line 221.

---

## Spot-check

Five high-stakes rules, read against the official text:
1. **30-1-104(1)(a.5), (b.5), (h.5)(I)-(II), (gg) and (2), and 30-1-105.5(1)-(2).**
   - $35 for each party served, and $20 for a summons not served.
   - Zone fees are set by commissioners' resolution and charged regardless of attempts in an operational period.
   - $200 of actual expenses for service and execution, more only past two hours and after a detailed accounting; transportation once per location for each service or execution.
   - "Actual expenses" exclude mileage.
   - (1) yields to (2) in a zone county.

   The service-fee, eviction-service and writ rows match, subject to the co-tenant parenthetical above.
2. **13-40-106(1)-(4) and 13-40-108(1)-(2).**
   - The notice contents: grounds with a specific description, the premises, the date and time, signature, the SSI/SSDI/Colorado Works mediation statement, the language rule and the victim-survivor repayment statement.
   - Service on a tenant or a person older than fifteen; posting only after attempts on two separate days.
   - For a victim-survivor: three attempts, then posting plus certified mail or courier.

   The eviction-service row matches.
3. **13-40-111(1), 13-40-112(1)-(3) and C.R.C.P. 304(b)(2), (c), (d)(1).**
   - The return 7 to 14 days after issue.
   - Service at least 7 days before the return; first-class mailing by the next business day after filing; personal service only for a victim-survivor.
   - Rule 304(b)(2)'s four papers; any non-party adult may serve.

   The returns and eviction-service rows match, with the course fix above.
4. **13-40-122(1)(a)-(c), (a.5), (2), (2.5), (3), (4) and 13-40-115(3).**
   - 48 hours; 10 days, or 30 with the exceptions attached only to the SSI, SSDI and Colorado Works 30.
   - The victim-survivor 30 days and filing statement.
   - Officer and landlord immunity; no duty to store, no bailment, immunity for any loss or damage; reasonable storage costs.
   - Every pet found goes to the tenant or animal control, none left unattended.
   - 49 days.

   The writ and guides rows match.
5. **13-40-104(1)(c), (d), (e), (e.5), 13-40-107.5(4) and 38-12-1302(1), 1303(1)-(2), with 2-4-108 and C.R.C.P. 306(a)(1).**
   - The 10/3/5-day rent and covenant notices, the cure by compliance, and the 10-day repeat-violation and 3-day substantial-violation terminations.
   - For-cause only for covered premises, with holdover a cause only for the premises (2)(c) names.
   - Weekend and holiday last days extended.

   The guides row matches except as found above.
