# Independent check, round 3: Montezuma County Court, Small Claims Division, 22nd JD

Staging file: `legal-tracker/research/staging/court-montezuma.csv` (17 rows, all NEEDS_REVIEW, as left after f36d671: rounds 1 and 2 applied, with their notes lines recorded in every row). Contacts as of the same commit. I checked it on 2026-12-05 from disk only. I fetched nothing and edited nothing but this report. I didn't draft the rows or run rounds 1 and 2. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 17 checked. OK 14, MINOR 2, SERIOUS 1** (6 edits in staging, no contact edits).

The SERIOUS finding:
- **crt-co-montezuma-sheriff-faq-outdated:** it states current small claims venue as "the county where a defendant lives, works, studies or has an office, or, for a security deposit or property damage dispute, where the property is". 13-6-411.5(2) ties that exception to "the defendant's property that is the subject of the action". The VERIFIED rows it points to (crt-co-small-claims-venue, co-rule-small-claims-venue-check-before-filing) say whether a landlord's own damage claim can use it is for the courts, and the cautious course is not to rely on it. As written, the row tells a landlord that a damage claim against a former tenant can be filed where the rental is. That is lesson 6's exact case (Taylor's claim, ended for venue). (1)'s "studies" is also wider than "a student at an institution of higher education".

The two MINOR findings:
- **crt-co-montezuma-sheriff-writ:**
  - Point (4) says a county contracts with a private provider "only" for serving writs and "only where that costs the county less". 30-1-104(1.5) says the county "shall contract" when a private provider would cost it less, and doesn't authorize private contracting for execution.
  - The course leaves out the landlord's own duties under 13-40-122(2.5)(a)(III) when pets are found and the tenant is away. The row's pointer crt-co-writ-pets states them.
- **crt-co-montezuma-remote:** the course doesn't carry the sibling 2024-09 row's step of filing the order's written request for a jury trial or a return. The row's rule says the order exempts only "an eviction hearing or trial (except jury trials)".

What I did:
- **Rounds 1 and 2 hold.** Every Replace/with pair in both reports is in its row and field, and no old text remains. Round 2's four fixes, read against the statutes:
  - 2026-02 and 13-40-113.5(1)(b), (e): (b) gives a pro se defendant e-filing of an answer, and "either party", if pro se, e-filing of "a motion or other documents". (e) has the court serve a pro se defendant's paper filing on the plaintiff with no fee. The row and clerk-filing state both. The added course line ("once a residential eviction in county court is open, you may also e-file later papers") matches the statewide page's "cannot be started in CCE".
  - 2019-01 and 2018-04: the OCR of 2019-01 ¶4 reads "unless given express permission by the Court to do otherwise", and the row now carries it. 2018-04 reads "seated jurors during trials, and court sponsored functions".
  - Eviction papers: 13-40-107 (read whole) is now in the citation. Its periods (91, 28, 21, 3, 1 days) reach only nonresidential property, the 38-12-1302 premises it names and tenants, as the row says. 107.5(4)(a) reads "effective three days after service of written notice to terminate tenancy". 104(1)(d) and (e) give ten days, three for nonresidential or employer-provided housing, and five for an exempt residential agreement. (e.5)'s termination for a repeat violation is ten days (three or five for the same exceptions). The rows say "with the same exceptions" for (e), which fits.
  - FAQ: the added venue sentence is right that a landlord's office for the transaction of business is a 411.5(1) place for a deposit suit against the landlord. But "or agent" reaches further than (1) unless the agent's office is a defendant's office. That sentence is fixed below with the SERIOUS finding.
  - Round 2 introduced no other error.
- **Quotes.** I wrote and ran my own script (`-I`, paths as arguments; in the scratchpad), not the drafter's or earlier checkers'. Each quote is split on `[...]`, NFKC folded, curly quotes and dashes folded, and whitespace collapsed, with three variants: as is, a hyphen at a line break joined, and the hyphen kept with the line joined.
  - Sources: every file in `courts/montezuma/txt/` (including the copied E-Filing page) and every per-page OCR text in `courts/montezuma/ocr/*/`. Every `rules/lexis/*.txt` cut at its first "Annotations"/"ANNOTATION" line. C.R.S. 2026 titles 13, 18, 24, 30 and 38, with page headers removed and every ANNOTATION block cut to the next section heading.
  - **All 248 pieces are found.** Each piece's source matches its row's citation:
    - the orders' pieces in their own OCR pages;
    - 13-40, 13-6 and 13-71 pieces in title 13; 18-12 in title 18; 24-11 in title 24; 30-1 in title 30; 38-12-1303 in title 38;
    - 304, 306 (with its twin `crcp-6.txt`), 312, 338, 343 and 355 in their own files, and 504, 507, 511 and 515 in the small claims files;
    - the sheriff lines only in the sheriff pages.
  - **Planted negatives: 34 pieces, all caught.**
    - Three annotation-only pieces: "Hurricane v. Kanover, Ltd., 651" (title 13, at 13-40-107), the 2020 Rule 304 comment ("An unsworn declaration which complies with the Act is sufficient to prove service under Rule 304(g).") and "empowers the general assembly to classify" (title 30). A raw-file search finds each one, so the cut is what catches it.
    - 30 near misses: eviction jury trials "including"; a 72-hour request; "will never accept" Dolores filings; a permit that "gives the possessor the right"; a December 23 closure; phones from 7:00; FED $45.00; notice to quit $35.00; a $25.00 non-service fee; 5 business days; "over age 18"; "3, 7, or 30 days"; a writ "24 hours after the hearing"; writ service $185.00; "three hours"; certificate of purchase $30.00; (gg) at three hundred dollars; 122(1)(b) at seven days; 107.5(4) at five days; 108(1) at "older than eighteen"; 515(a) at fourteen days; 511(b) at fourteen days; "seated jurors, and court functions"; 113.5(2) at "two weeks"; 113.5(1)(b) "by fax"; 411.5(1) "or owns property"; 13-71-144 at ninety-five dollars; the FAQ's $56.00; Amy Harris on the county page; Judge MacLaren in Division 2.
    - A made-up sentence: "The sheriff files every return of service with the court."
  - With all six edits below applied to a scratch copy, all 248 pieces are still found. No edit touches a quote. Every "old" text occurs exactly once in its row and field (machine-checked).
- **Page images and OCR.**
  - I re-read the OCR of 2026-02 (`ocr/media-20011/p-1` to `p-4`). The twelve items, item 8's stayed, vacated or set-aside judgments and item 9's seven bullets all match the row's summary. So do the incarcerated-party exception, the case-by-case exception and the represented-party line.
  - I also re-read the OCR of 2019-01 (`ocr/media-14207/p-1`), paragraphs 1 to 5. Round 1 compared the images. The quoted runs haven't changed since.
- **Higher law read today** (official 2026 text, annotations cut):
  - C.R.S. 13-40-104(1) (all of (d) to (e.5), (j) and (4)), 107 (whole), 107.5(4), 108 (whole), 111 (whole), 112(1)-(3), 113(4) (whole), 113.5 (whole), 115(3) and 122(1)-(4);
  - 13-6-403(1) and 13-6-411.5 (whole);
  - 13-71-144(1) (both versions of (a) and (b), and (c)).
- **Pointer ids.** 82 distinct `crt-`, `co-` and `edu-` strings in `rule`, `notes`, `citation` and `lease_row`. All exist: every one outside this staging file is VERIFIED, 12 are rows of this file, and "co-tenants" is a word (machine-checked).
  - I read the ones my findings lean on: crt-co-small-claims-venue, co-rule-503-a-small-claims-venue, co-rule-small-claims-venue-check-before-filing, crt-co-writ-pets, crt-co-delta-sheriff-writ-fee and crt-co-morgan-sheriff-writ-fee.
  - The two pointers my edits add (co-rule-small-claims-venue-check-before-filing, crt-co-writ-pets) are VERIFIED.
- **Conflicts.** Each is quoted on both sides and has the rule above controlling. Conditional ones stay conditional, and every one is sized no wider than the texts apart from the FAQ venue sentence:
  - 2024-09 and the county pages against 113.5(1)(a) (residential county court evictions only; the return point both ways);
  - the fee-waiver e-filing bar, for the courts;
  - the weapons instruction against 105.3(1)(c), (3), firearms only;
  - the posting "or", "set the time limit" and "over age 15";
  - the $36 notices, both readings;
  - the $165 writ fee under (gg), and the omitted 10- or 30-day wait;
  - the certificate lines; the levy, execution, demand and sale lines, conditional;
  - the FAQ's out-of-date periods, fees and steps.
- **The clerk; plain words; courses.**
  - No row sends the landlord to the clerk for an answer or tells them to research the court. The Civil Division steps are the landlord's own dealings with the officer serving their papers (30-1-109).
  - `rule` carries no process words beyond row ids and the site-search sentences, as in the VERIFIED rows.
  - Each course is doable and safe under every reading its row admits, apart from the FAQ row's venue sentence (a statement a landlord could act on) and the two gaps in the MINOR findings.

---

## FINDINGS

### crt-co-22jd-which-orders-govern: OK

The 18 listing items, the orders read and the search result match. Round 1's sentence holds.

### crt-co-22jd-ao-2024-09-webex: OK

Paragraphs B to F and K to N match the OCR. 113.5(1)(a), (2), 113(4)(c) and Rule 343(i) are stated rightly. The return point is conditional, and the course meets both readings.

### crt-co-22jd-ao-2026-02-paper-filings: OK

The items match the OCR (above). Round 2's 113.5(1)(b) change and course line hold.

### crt-co-22jd-ao-2018-03-weapons: OK

The quoted runs match. 18-12-105.3(1)(b)-(c), (2), (3), (4)(b), (5) and 214(3.5)(b) are quoted verbatim from title 18 and stated no wider. The course (a firearm left at home or securely stored in the vehicle; a concealed handgun only in the parking area) fits (2) and (5).

### crt-co-22jd-ao-2019-01-devices-food: OK

Round 2's two changes match 2019-01 ¶4 and 2018-04.

### crt-co-montezuma-clerk-filing: OK

The address, phones, fax, email, clerk, hours and Collections line match. 113.5(1)(b) and (e) are stated in full, and the fee-waiver point is left to the courts.

### crt-co-montezuma-closures: OK

The closures, 2025-01, 24-11-101(1), 24-11-110 and 306(a) match. The count examples are right (December 24 to 25, 2026 are Thursday and Friday, so forward lands on Monday the 28th and back on Wednesday the 23rd).

### crt-co-montezuma-remote: MINOR (course drops the jury-trial and return request)

The page lines, meeting codes, county page line and statutes match, and the conflict is limited to residential county court evictions. One gap. The rule says 2024-09 lets parties take part in "an eviction hearing or trial (except jury trials)" without a written request. The course, though, gives the eviction landlord only JDF 105 or contacting the court. The sibling row crt-co-22jd-ao-2024-09-webex also has the landlord file the order's written request 48 hours ahead at a jury trial or a return, which costs nothing and fits either reading. A landlord who reads only this row would skip it. The statute still controls, so this isn't serious. The two rows should give the same course.

Replace:
> join with the connection information the court gives you
with:
> at a jury trial or a return, also file 2024-09's written request at least 48 hours ahead, which costs nothing and fits either reading (crt-co-22jd-ao-2024-09-webex); join with the connection information the court gives you

### crt-co-montezuma-returns-not-published: OK

The following match:
- 13-40-111(1) (7 to 14 days; no default for possession before close of business);
- 112(3);
- 113(4)(a), with its exceptions (waiver, good cause, a disconnection, and substantial violation or 38-12-203(1)(f) cases), covered by "with the statute's exceptions";
- Rule 312(a);
- Rule 338(b)-(c);
- 13-71-144(1)(b)-(c): $98 until July 1, 2027, then $93, with (c)'s ten-day waiver for the demanding party.

The course's jury step is the cautious reading.

### crt-co-montezuma-self-help: OK

The two coordinator names, the shared number, the hours and the links match both pages.

### crt-co-montezuma-mediation-not-published: OK

13-40-110(1)(a)(I)-(III) and (d) are quoted verbatim. 2023-05 is limited to post-decree family motions.

### crt-co-montezuma-sheriff-service-fees: OK

Every fee line, payment type, cover-letter item, the 10 business days and the $20 line match. (a.5), (b.5), (c.5), (d.5), (h.5), (2), 105.5(1), 106(1), 109 and 116(1) are stated rightly. Both $36 readings are fair.

### crt-co-montezuma-sheriff-eviction-papers: OK

Round 1's and round 2's changes hold against the statutes (above). 108(1)-(2), 112(1)-(3), 115(1)-(2), 304(b)(2), (c), (d)(1), 355(a)-(b) and 515(a) are stated rightly. The notes' arithmetic holds: five business days counted back from any day always spans a weekend, so it is at least seven calendar days. The course meets 108(2) and 112(1) for a victim-survivor tenant.

### crt-co-montezuma-sheriff-writ: MINOR (private-provider sentence reworded; course leaves out the landlord's pet duties)

The page lines and fee lines match. 13-40-115(3) (49 days), 122(1)(a)-(c), (a.5), (2)-(4), (gg), (2), 106(1) and 109 are stated rightly. The $165 readings are sized right, and round 1's abandoned-property sentence holds. Two points:
- **(1.5).** The row says a county "contracts with a private provider only for serving writs, and only where that costs the county less". The statute says that if a private provider could serve writs at a lower cost to the county, the county "shall contract with a private provider pursuant to a competitive bidding system", and that this "shall not be deemed to authorize" private contracting for execution. "Only where that costs the county less" adds a limit the text doesn't state. The VERIFIED Delta and Morgan rows word it as a duty.
- **Pets.** The rule states only the officer's duties under 122(2.5) and points to crt-co-writ-pets. When the tenant is away and pets are found, (2.5)(a)(III) also has the landlord give animal control timely access, give the tenant's name and contact information if available, post a notice at the premises naming the organization the pets went to, and tell the tenant on request. crt-co-writ-pets states this. The course ("follow the deputy's directions about ... pets") doesn't, and those are the landlord's own statutory duties at the move-out the course plans.

Replace:
> (a county contracts with a private provider only for serving writs, and only where that costs the county less; whether it would in Montezuma isn't published and is the county's duty)
with:
> (a county must contract with a private provider, by competitive bidding, for serving writs where that would cost the county less, and the statute doesn't authorize private contracting for executing them; whether that is so in Montezuma isn't published and is the county's duty)

Replace:
> follow the deputy's directions about the tenant's property and pets, and don't treat property as yours to keep;
with:
> follow the deputy's directions about the tenant's property and pets, and don't treat property as yours to keep; if pets are found while the tenant is away, give animal control timely access and the tenant's contact information if you have it, post a notice at the premises saying where the animals were taken, and tell the tenant on request (13-40-122(2.5)(a)(III); crt-co-writ-pets);

(The citation's "(2)-(4)" already spans (2.5); no citation edit needed.)

### crt-co-montezuma-sheriff-collection-fees: OK

Every line matches the fee table. The paragraphs of 30-1-104(1) are quoted verbatim and stated rightly. The conflicts and the conditional lines are sized right, and the (x) and (y) thresholds are right.

### crt-co-montezuma-sheriff-faq-outdated: SERIOUS (current small claims venue stated wider than 13-6-411.5 and the VERIFIED rows; lesson 6)

Every FAQ statement matches `sheriff-civil-faqs.txt`. The notice periods (round 1), 111(1), 113(4)(a), 122(1)(a)-(b), 1303(1), 107's periods and the $7,500 limit are right.

The venue sentence isn't. The row says a small claims case is filed "in the county where a defendant lives, works, studies or has an office, or, for a security deposit or property damage dispute, where the property is (13-6-411.5; crt-co-small-claims-venue)". The statute:
- (1): "in the county in which any defendant at the time of filing of the claim resides, is regularly employed, is a student at an institution of higher education, or has an office for the transaction of business."
- (2): "actions arising under part 1 of article 12 of title 38, C.R.S., including, but not limited to, actions involving claims for the recovery of a security deposit or for damage to property arising from a landlord-tenant relationship, may be brought in the county in which the defendant's property that is the subject of the action is situated."

The row drops "the defendant's property". The rows it points to say the exception fits a tenant suing a landlord, and that whether a landlord's own damage claim can use it is for the courts. They say the cautious course is not to rely on it: crt-co-small-claims-venue's notes say "the text supports the magistrate's line", and co-rule-small-claims-venue-check-before-filing gives the course. A landlord reading this row would take it that a damage claim against a former tenant who has moved away can be filed in Montezuma County, where the rental is. That is lesson 6's case. The course ("use the JDF ... forms and the rows they point to") doesn't undo a flat statement of current law. "Studies" is also wider than (1)'s "a student at an institution of higher education".

Round 2's added sentence ("where the landlord or agent has offices" is "one of the places 13-6-411.5 allows") is right for the landlord's own office. An agent's office counts under (1) only if it is a defendant's office for the transaction of business. The edit sizes it.

Replace:
> and a small claims case is filed in the county where a defendant lives, works, studies or has an office, or, for a security deposit or property damage dispute, where the property is (13-6-411.5; crt-co-small-claims-venue)
with:
> and a small claims case is filed in a county where, when the claim is filed, a defendant lives, is regularly employed, is a student at an institution of higher education or has an office for the transaction of business; actions under the security deposit part of the landlord-tenant law (title 38, article 12, part 1), including claims for the recovery of a deposit or for damage to property arising from the tenancy, may instead be brought in the county where the defendant's property that is the subject of the action is, and whether a landlord's own claim against a tenant can use that exception is for the courts, so the cautious course is to file where a defendant lives, works, studies or has a business office (13-6-411.5; crt-co-small-claims-venue, co-rule-small-claims-venue-check-before-filing)

Replace:
> and its venue for a tenant's deposit suit (where the landlord or agent has offices) is one of the places 13-6-411.5 allows, though not the only one.
with:
> and its venue for a tenant's deposit suit (where the landlord or his/her agent has offices) fits 13-6-411.5 where that office is a defendant's office for the transaction of business, though it isn't the only place allowed (the rental's county is also allowed for a deposit suit against the landlord).

Replace:
> don't use the sheriff's FAQ page for periods, fees or steps;
with:
> don't use the sheriff's FAQ page for periods, fees, steps or where to file;

(No citation edit: 13-6-411.5 is already cited. 13-6-411.5 was read whole today, and the notes already list it as read by the checkers.)

### crt-co-montezuma-sc-not-published: OK

The search, the sheriff's lines, 13-6-410, and Rules 504(a), 507, 511(b) and 515(a) are right. The venue course points to co-rule-503-a-small-claims-venue and doesn't restate the exception.

---

## Contact edits (apply by hand to `court-contacts-CO.csv`)

None. I checked the 8 Montezuma and 22nd JD rows against the saved pages, and they match:
- the clerk's address, phone, fax, email and hours (location page, county page, 2025-01);
- the Clerk of Court, judges, magistrate and court executive;
- the coordinator's two names, shared number, email and hours (county page: "Mon - Fri, 8:00 am - 4:00 pm");
- the Collections lines;
- the sheriff's address, phone, fax, Civil Administrative Assistant and Civil Deputy (970-564-4988), fee lines, payment types, cover-letter items, 10 business days and mailed return. No sheriff hours are published, so "Not published" is right.

The 22nd JD clerk row's Dove Creek and 2026-02 lines match 2010-04 and 2026-02. The Small Claims clerk row names the counter or mail. 2026-02 also allows courier, but leaving it out is harmless.

---

## Spot-check

Five high-stakes rules to read against official text at sync:
1. **Small claims venue (FAQ row, after the edit; lesson 6).** C.R.S. 13-6-411.5(1)-(3); C.R.C.P. 503(a) and 515(a) (`rules/lexis/small-claims-503.txt`, `-515.txt`, rule text only); crt-co-small-claims-venue, co-rule-small-claims-venue-check-before-filing.
2. **Notice service and periods (eviction-papers and FAQ rows).** C.R.S. 13-40-104(1)(d), (d.5), (e), (e.5); 13-40-107.5(4); 13-40-108(1)-(2); 38-12-1303(1).
3. **Summons service and returns (eviction-papers row).** C.R.S. 13-40-111(1), 13-40-112(1)-(3), 13-40-115(1)-(2); C.R.C.P. 304(c), (d)(1) and 355(b).
4. **Writ timing, fee and pets (writ row).** C.R.S. 13-40-122(1)(a), (a.5), (b), (2.5); 13-40-115(3); 30-1-104(1)(gg), (1.5), (2); 30-1-106(1).
5. **Remote appearance (2024-09 and remote rows).** C.R.S. 13-40-113.5(1)(a), (2); 13-40-113(4)(c); C.R.C.P. 343(i); 22nd JD AO 2024-09 paragraphs B, C, E and K against `ocr/media-16287/p-2.png`.
