# Independent check, round 2: Montezuma County Court, Small Claims Division, 22nd JD

Staging file: `legal-tracker/research/staging/court-montezuma.csv` (17 rows, all NEEDS_REVIEW, as left by round 1's applied edits, commit cfae6db; contacts as of cfae6db). I checked it on 2026-12-05 from disk only. I fetched nothing and edited nothing but this report. I didn't draft the rows or run round 1. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 17 checked. OK 13, MINOR 4, SERIOUS 0** (8 edits in staging for the findings, 17 housekeeping notes edits, no contact edits).

No SERIOUS findings. The four MINOR findings:
- **crt-co-22jd-ao-2026-02-paper-filings:** states 13-40-113.5(1)(b) as a tenant's right to e-file an answer only. Its own quote (and the clerk-filing row) also gives either self-represented party the right to e-file motions and other documents; the course offers only the counter, mail and courier.
- **crt-co-22jd-ao-2019-01-devices-food:** 2018-04's exemptions are "seated jurors during trials" and "court sponsored functions"; the row says "seated jurors and court functions". 2019-01's paragraph 4 lets the court permit a phone to stay on; the row drops that.
- **crt-co-montezuma-sheriff-eviction-papers:** round 1 added 13-40-107.5(4) to the rule and citation, but notes still list the statutes read without 107 or 107.5. The rule also relies on 13-40-107, which the citation doesn't name.
- **crt-co-montezuma-sheriff-faq-outdated:** notes have the same gap: 107, 107.5 and 13-6-411.5 are relied on, but they aren't in the list of statutes read. The FAQ's small claims venue ("where the landlord or his/her agent has offices", for a tenant's deposit suit) is one of the places 13-6-411.5(1) allows, not contrary to it. The row lists it among the points that "don't mesh" without saying so.

Housekeeping: every row's notes still end "Drafted 2026-12-05; no independent check yet." although round 1 was applied. The VERIFIED Morgan rows record each applied round. Edits for all 17 rows are in their own section below.

What I did:
- **Round 1 fixes.** All 11 staging edits are in the file as round 1 wrote them. My script parsed every Replace/with pair in the round 1 report: each new text is in its row and field, and no old text remains. These are the which-orders sentence, the two 2026-02 changes, the weapons exemption, the 2018-04 exemption request, the three eviction-papers changes (rule, course, citation), the writ abandoned-property sentence, and the FAQ rule and citation.
  - I re-read the notice-period fixes against the official 2026 text, annotations cut: 13-40-104(1)(d), (d.5), (e), (e.5) and (j); 107 (whole); 107.5 (whole); 108 (whole); and 38-12-1303(1)-(2).
  - They hold. (d) and (e) give 10 days residential, 3 for nonresidential or employer-provided housing, and 5 for an exempt residential agreement. 107.5(4)(a) is "effective three days after service of written notice to terminate tenancy". 108(2) is "all reasonable efforts" at personal service, then after three attempts posting plus certified mail or a courier with proof of delivery. 1303(2)(e) lists the substantial violation as a cause.
  - The new pointer crt-co-substantial-violation-notice is VERIFIED and says the same. The round 1 changes introduced no error, apart from the notes gaps above.
  - Round 1's two contact edits are in `court-contacts-CO.csv` (the full amelia.harris@ address in the 22nd JD self_help notes; Civil Deputy Tanner Taft, 970-564-4988) and match `sheriff-civil.txt` and `judges-staff.txt`.
- **Quotes.** I wrote and ran my own script (`-I`, paths as arguments; in the scratchpad), not the drafter's or round 1's. Each quote is split on `[...]`, NFKC folded, curly quotes and dashes folded, and whitespace collapsed. Two more variants join a hyphen at a line break, one dropping the hyphen and one keeping it.
  - Sources: every file in `courts/montezuma/txt/`, every per-page OCR text in `courts/montezuma/ocr/*/`, and every `rules/lexis/*.txt` cut at its first "Annotations"/"ANNOTATION" line. Statutes: C.R.S. 2026 titles 13, 18, 24, 30 and 38, with page headers removed and every ANNOTATION block cut to the next section heading.
  - **All 248 pieces are found, none only in an annotation.** Each piece's source matches its citation:
    - the order pieces only in their own OCR pages;
    - title 13, 18, 24, 30 and 38 pieces only in their own titles;
    - 304, 306 (with its twin `crcp-6.txt`), 312, 338, 343 and 355 in their own files, and 504, 507, 511 and 515 in the small claims files;
    - the sheriff lines only in the sheriff pages (the "Montezuma County Sheriff's Office — Civil Division" address line on every sheriff page);
    - the virtual-courtroom, collections, e-filing, listing and search lines in their own saved pages.
  - **Planted negatives: 30 pieces, all caught.**
    - Annotation-only pieces: "Applied in Bachman v. County Court, 43 Colo. App. 175" (Rule 355), "Hepp Wall Paper & Mercantile Co. v. Deahl" (title 13, at 13-40-107) and "mandatory. Farmers Union Milling &" (title 30, at 30-1-104). A raw-file search finds each one, so the cut is what catches it. Two other annotation candidates I tried weren't findable raw because of the two-column layout, so they don't count as tests.
    - Near misses: the writ page's "3, 7, or 30 days", "over age 18", "24 hours after the hearing" and "three hours"; FED "7 business days"; notice to quit $35.00; writ service $185.00; certificate of purchase $30.00; a $25.00 non-service fee; 5 business days' lead time; eviction jury trials "including"; a 72-hour request; Webex "by telephone"; a closure from Wednesday, December 23; phones from 7:00; "will never accept Dolores County filings"; a permit that "gives the possessor the right"; 2018-04's exemptions shortened to "seated jurors, and court functions"; Amy Harris on the county page; 122(1)(b) at seven days; (ff) at thirty-five dollars; 504(a) at fourteen days; 107.5(4) at five days; 108(1) at "older than eighteen".
    - A made-up sentence: "The sheriff files every return of service with the court."
  - With all edits in this report applied to a scratch copy, all 248 pieces are still found. No edit changes a quote. Every "old" text below occurs exactly once in its row and field (machine-checked).
- **Page images.** I compared 2018-04 (`ocr/media-5514/p-1.png`) with the row. The exemption sentence reads "seated jurors during trials, and court sponsored functions", and the request is "for a specific function", as the OCR reads. The other orders' OCR texts read cleanly in the runs quoted. Round 1 compared the 2026-02, 2024-09, 2018-03, 2025-01 and 2019-01 images, and the quoted runs haven't changed since.
- **Higher law read today** (official 2026 text, annotations cut):
  - C.R.S. 13-40-104(1) (whole), 107, 107.5, 108, 111, 112, 115 and 122, each whole.
  - C.R.S. 13-6-403(1)-(2), 13-6-410 and 13-6-411.5.
  - C.R.S. 18-12-105.3 (whole).
  - C.R.S. 30-1-104 (whole).
  - C.R.S. 38-12-1303(1)-(3)(a).
  - The 22nd JD orders 2024-09, 2026-02, 2025-01, 2018-03, 2019-01 and 2018-04, and the sheriff's Civil Division, Civil Fees, Writ of Restitution and Civil FAQS pages.
- **Pointer ids.** 82 distinct `crt-`, `co-` and `edu-` strings in `rule`, `notes`, `citation` and `lease_row`. All exist: 69 VERIFIED rows, 12 rows of this staging file, and "co-tenants", which is a word, not an id (machine-checked). I read the ones the rows lean on for the points checked here: crt-co-substantial-violation-notice, crt-co-demand-nonpayment-period, crt-co-demand-breach-period, crt-co-notice-service-methods, crt-co-notice-terminate-periods, crt-co-small-claims-venue, crt-co-writ-property-immunity, co-cjd-23-03-trials-in-person, crt-co-remote-participation, co-rule-343-i-remote-eviction, crt-co-form-jdf105-remote-48-hours, crt-co-complaint-remote-and-type and co-rule-511-b-small-claims-magistrate.
- **Conflicts.** Each is quoted on both sides, sized no wider than the texts, and has the rule above controlling. Conditional ones stay conditional:
  - 2024-09 and the county pages against 113.5(1)(a), limited to residential county court evictions, with the return point conditional;
  - the fee-waiver e-filing bar, left to the courts;
  - 2018-03's "leave the building with the weapon" against 105.3(1)(c), (3), firearms only;
  - the posting "or", "set the time limit" and "over age 15";
  - the $36 notices, both readings;
  - the $165 writ fee under (gg), with the omitted 10- or 30-day wait;
  - the certificate lines against (s) and (ff); the levy, writ of execution, demand and sale lines, conditional;
  - the FAQ's out-of-date periods, fees and steps.

  The FAQ venue point is the one sizing gap (finding below).
- **The clerk; plain words; courses.** No row sends the landlord to the clerk for an answer or tells them to research the court. The sheriff steps are the landlord's own dealings with the officer serving their papers (30-1-109 entitles them to a fee bill). "Ask the court before the hearing" about an evidence item, and "contact the court" to change how you appear, are requests in the case. `rule` carries no process words beyond row ids and the site-search sentences, as in the VERIFIED rows.

  I read each course under every reading its row admits, and each is doable and safe. The 2024-09 course files both JDF 105 and the order's written request for a return or jury trial. The eviction-papers course asks for hand service on a victim-survivor tenant. The writ course pays the $165 and then asks for the accounting.

---

## FINDINGS

### crt-co-22jd-which-orders-govern: OK

Round 1's sentence holds: 2024-09 and 2026-02 reach eviction and small claims cases, and neither is an eviction or small claims order. The 18 listing items, titles and dates match `cjo-list-p0/p1.txt`. Housekeeping note edit only.

### crt-co-22jd-ao-2024-09-webex: OK

Paragraphs A to F and K to N match the OCR. 113.5(1)(a), (2), 113(4)(c) and Rule 343(i) are stated rightly. The return point is conditional and the course meets both readings. Housekeeping note edit only.

### crt-co-22jd-ao-2026-02-paper-filings: MINOR (113.5(1)(b) stated narrower than its text)

Round 1's two changes hold against the OCR of item 8 and item 9: the incorrect form of garnishment, a garnishment on a satisfied, set-aside or stayed judgment, and writs on a vacated or set-aside judgment. The other items and the exceptions match.

One gap. The row says "a self-represented tenant may file an answer electronically". Its own quote of 113.5(1)(b) goes on: "If either party is pro se, the party may file a motion or other documents ... electronically through an e-filing system". crt-co-montezuma-clerk-filing states it that way, and the course there lets a landlord e-file later eviction papers. This row's course offers only the counter, mail and courier. That is safe, but narrower than the statute and the sibling row.

Replace:
> a self-represented tenant may file an answer electronically, and the court serves
with:
> a self-represented tenant may file an answer electronically, either self-represented party may e-file motions and other documents, and the court serves

Replace:
> file at the counter or by U.S. mail or courier; before filing
with:
> file at the counter or by U.S. mail or courier (once a residential eviction in county court is open, you may also e-file later papers, as crt-co-montezuma-clerk-filing says); before filing

### crt-co-22jd-ao-2018-03-weapons: OK

Round 1's exemption sentence matches the order: screening only for keyed-entrance judges, probation officers and staff, and "may retain their weapons" only for court security and uniformed peace officers on official business. 18-12-105.3(1)(b)-(c), (2), (3), (4)(b), (5) and 214(3.5)(b) are stated rightly. Housekeeping note edit only.

### crt-co-22jd-ao-2019-01-devices-food: MINOR (exemptions widened; phone permission dropped)

Round 1's "for a specific function" change holds. Two points against the orders (the 2018-04 image and the 2019-01 OCR):
- 2018-04 exempts "seated jurors during trials, and court sponsored functions". The row has "seated jurors and court functions".
- 2019-01 ¶4 has others keep phones off "unless given express permission by the Court to do otherwise". The row drops the exception.

Replace:
> may have a mobile phone but must keep it turned off in the courtroom,
with:
> may have a mobile phone but must keep it turned off in the courtroom unless the court expressly permits otherwise,

Replace:
> seated jurors and court functions,
with:
> seated jurors during trials and court sponsored functions,

### crt-co-montezuma-clerk-filing: OK

The address, phones, fax, email, clerk, hours and Collections line match. 113.5(1)(b) and (e) are stated in full. Housekeeping note edit only.

### crt-co-montezuma-closures: OK

The page's closures and 2025-01 match. 24-11-101(1), 24-11-110 and 306(a) are right. The December 2026 count is right (Monday, December 28 forward; Wednesday, December 23 back). Housekeeping note edit only.

### crt-co-montezuma-remote: OK

The virtual page's prior approval, the meeting codes, the county page's 48-hour line and the statutes match. The conflict is limited to residential county court evictions. Housekeeping note edit only.

### crt-co-montezuma-returns-not-published: OK

The search, the judges' listings, 2024-08's three conditions, 13-40-111(1), 112(3), 113(4)(a), Rules 312(a) and 338(b)-(c), and 13-71-144(1)(b)-(c) match. Housekeeping note edit only.

### crt-co-montezuma-self-help: OK

The two names, the shared number, the hours and the links match both pages. Housekeeping note edit only.

### crt-co-montezuma-mediation-not-published: OK

13-40-110(1)(a)(I)-(III) and (d) are stated in full. 2023-05 is limited to post-decree family motions. Housekeeping note edit only.

### crt-co-montezuma-sheriff-service-fees: OK

Every page line and fee matches. (a.5), (b.5), (c.5), (d.5), (h.5)(I)-(II), (2), 105.5(1), 106(1), 109 and 116(1) are quoted rightly. Both $36 readings are fair. The refund step is limited to a summons, as (b.5) is. Housekeeping note edit only.

### crt-co-montezuma-sheriff-eviction-papers: MINOR (notes and citation don't carry round 1's statutes)

Round 1's three changes hold against 13-40-104(1)(d)-(e), 107.5(4) and 108(2) (above). The page's "If no rental agreement exists ... 3, 10, or 30 days" is rightly measured against 104, 107, 107.5 and 1303. The summons, return and alias steps fit 13-40-111(1), 112(1)-(3) and 115(1)-(2), and Rules 304(b)(2), (c), (d)(1), 355 and 515(a).

Two housekeeping gaps:
- Notes list the statutes read without 13-40-107 or 107.5, which the rule relies on.
- The citation doesn't name 13-40-107, though the rule states "13-40-107's periods only for the premises it names".

In `notes`, replace:
> C.R.S. 13-40-104, 108, 110, 111, 112, 115 and 38-12-1303 read 2026-12-05 in the official 2026 text, annotations cut;
with:
> C.R.S. 13-40-104, 108, 110, 111, 112, 115 and 38-12-1303 read 2026-12-05 in the official 2026 text, annotations cut (13-40-107 and 107.5, which round 1 added, read by the round 1 and round 2 checkers);

In `citation`, replace:
> 13-40-104(1)(d)-(e), 13-40-107.5(4),
with:
> 13-40-104(1)(d)-(e), 13-40-107, 13-40-107.5(4),

### crt-co-montezuma-sheriff-writ: OK

Round 1's sentence holds: 13-40-122, read whole, doesn't call removed property abandoned, and the notes say so. 122(1)(a)-(c), (a.5), (2)-(4), (2.5), 115(3), (gg), (1.5), (2), 106(1) and 109 are stated rightly. Housekeeping note edit only.

### crt-co-montezuma-sheriff-collection-fees: OK

Every line matches the fee table. 30-1-104(1)(a.5), (f), (g), (i), (j), (k), (l), (m), (r), (s), (t), (x), (y), (z), (ee) and (ff) are stated rightly. The (x) and (y) thresholds are right ($40 at a $4,000 real estate bid; at about $667 under (y)'s 6%). Housekeeping note edit only.

### crt-co-montezuma-sheriff-faq-outdated: MINOR (venue point not sized; notes don't list statutes relied on)

Round 1's change holds (104(1)(d)-(e.5), 107.5(4)). Every FAQ statement matches `sheriff-civil-faqs.txt`. Two points:
- **Venue.** The FAQ says a tenant's deposit suit "should be filed in the county where the landlord or his/her agent has offices". With the landlord as defendant, that is one of the places 13-6-411.5(1) allows ("has an office for the transaction of business"), though not the only one ((1) also has residence, employment and school, and (2) the property's county). The row lists it among the points that "don't mesh" without saying that. That is wider than the texts, and the row should say it fits, as it does for the $7,500 limit.
- **Notes.** The list of statutes read leaves out 13-40-107, 107.5 and 13-6-411.5, which the rule relies on and cites.

Replace:
> Its $7,500 small claims limit matches 13-6-403(1)(a).
with:
> Its $7,500 small claims limit matches 13-6-403(1)(a), and its venue for a tenant's deposit suit (where the landlord or agent has offices) is one of the places 13-6-411.5 allows, though not the only one.

In `notes`, replace:
> C.R.S. 13-40-104, 111, 113, 122, 13-6-403 and 38-12-1303 read 2026-12-05 in the official 2026 text, annotations cut.
with:
> C.R.S. 13-40-104, 111, 113, 122, 13-6-403 and 38-12-1303 read 2026-12-05 in the official 2026 text, annotations cut; 13-40-107, 107.5 and 13-6-411.5 read by the round 1 and round 2 checkers.

### crt-co-montezuma-sc-not-published: OK

The search, the sheriff's lines, 13-6-410, and Rules 504(a), 507, 511(b) and 515(a) are right. The remote statement fits 2024-09(B), since small claims trials aren't on paragraph E's list. Housekeeping note edit only.

---

## Housekeeping: round 1 note (every row)

Each row's `notes` contains "Drafted 2026-12-05; no independent check yet." exactly once (machine-checked). Round 1 was applied at cfae6db. The VERIFIED Morgan rows record each applied round. In `notes` of each of the 17 rows (crt-co-22jd-which-orders-govern, crt-co-22jd-ao-2024-09-webex, -2026-02-paper-filings, -2018-03-weapons, -2019-01-devices-food; crt-co-montezuma-clerk-filing, -closures, -remote, -returns-not-published, -self-help, -mediation-not-published, -sheriff-service-fees, -sheriff-eviction-papers, -sheriff-writ, -sheriff-collection-fees, -sheriff-faq-outdated, -sc-not-published), replace:
> Drafted 2026-12-05; no independent check yet.

with:
> Drafted 2026-12-05. Round 1 (check-montezuma-2026-12-05-r1.md) applied 2026-12-05 by Claude Code.

(Add the round 2 line in the same way when this report is applied.)

---

## Contact edits (apply by hand to `court-contacts-CO.csv`)

None. I checked the 8 Montezuma and 22nd JD contact rows as they are after cfae6db against the saved pages. They match:
- the address, phone, fax, email and hours (location page, county page, 2025-01);
- the Clerk of Court Kacie Lomax, the judges, the magistrate, and Court Executive Eric Hogue (970-247-2304; 6th and 22nd JDs);
- the coordinator's two names and shared number, and the family court facilitator;
- the Collections D22 lines (Montezuma in-person payments Monday to Friday 8 to 5, Pay-by-Phone 970-565-1111, mail payments, 22Collections@);
- Dolores Combined Court at 409 N. Main, Dove Creek;
- the sheriff's address, phone, fax, fee lines, payment types, cover-letter items, 10 business days and mailed return.

Round 1's two contact edits are in and right.
