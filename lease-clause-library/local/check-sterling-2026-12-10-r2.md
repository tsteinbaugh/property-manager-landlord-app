# [Local law] Check round 2: Sterling city (0873935), 2026-12-10

Independent check (SOP rule 80, round 2 of at most 3) of the 10 rows ending `-sterling` in `local-clauses-CO.csv` and their 79 lines in `citations-local-CO.csv`, as they stand after round 1's fixes ("Sterling city: round 1 applied"). Checker: a fresh Claude Code agent, read-only on the repo apart from this report; nothing fetched from the web; status and last_checked not touched.

## Summary
- **Result:** 0 serious, 6 minor. **Not clean:** four of the minor findings change what a landlord is told (m2 short-term rental course, m3 contractor course, m4 trash title, m6 chicken permit). m1 and m5 are wording only.
- **Fixes:** `apply-sterling-r2.py` makes 12 field edits in 5 rows and edits 1 citation line; nothing inserted.
- **Round 1's edits:** all 6 groups read right as applied (below). One leftover in the short-term rental title (m1).
- **Can close:** `edu-short-term-rental-sterling`, once m1 and m2 are applied and read (rule 80). The other nine wait on the Sterling Municipal Code (needs-taylor item 56); the exact sections are listed at the end.

## What was read
- `docs/local-law.md`; the log sections "Sterling city: drafting" and "Sterling city: round 1 applied"; round 1's report; Montrose's round 3 and Cañon City's round 3 reports (the closing test).
- **City sources, read whole in `~/local-corpus-build/CO/sterling/txt/`:**
  - pages: Permits and Licenses, Code Enforcement, Sanitation, Streets and Sidewalks, Watering Restrictions, Water and Sewage, Utility Billing FAQs, Finance, Open Burning, Planning and Zoning, Engineering, Barking Dog (police), Municipal Court, About;
  - the newsletter sections the rows use (April weeds; May chickens and watering days; June quick guide; July contractor licenses; September sanitation; October snow), as flowed text;
  - the January 27, 2026 agenda and packet items 8-C and 8-D, whole; the February 10, 2026 agenda (consent item "Consideration of Regular City Council Minutes of January 27, 2026"); the saved 2026 Planning Commission agendas (April to December);
  - the October 13 packet (Ordinance No. 11 text) and the November 24 packet (November 10 minutes, item 9-A, "Motion passed (7-0)").
- **New this round:** Resolution No. 11-14-24, Series of 2024 (Charges and Fees Policy, adopted November 12, 2024, effective January 1, 2025; `raw/Charges_and_Fees_Policy_2025.pdf`, a scan). Round 1 and the drafter had only pages 1-2 (OCR). This round read PDF pages 3 to 15 on the page images (rendered at 70 dpi in scratch, no OCR, deleted). PDF page 15 is printed page 16, so printed page 15 is not in the file. What it adds:
  - "9-59 Classes of Contractors; fees": Class I $100.00, II $75.00, III $50.00, IV $50.00, V $100.00. "If an individual is constructing his or her own commercial building, there will be no charge for a Class I, General Contractor's License, but said license will be limited to that single project."
  - "5-1. et seq. Buildings and building regulations" (building and mechanical permit fees).
  - Appendix A: "504 Conditional Use $115.00", 109 home occupation and zoning compliance permits, 603, 706.3.C, 706.5, 903, 1004, 1107.5, 1204, 1306, 1309.
  - No short-term rental license or fee, no lodging tax, no chicken permit fee, no animal license fee.
- **Saved 2026 C.R.S., read whole:**
  - 12-115-116 and 12-155-118 (title 12);
  - 13-10-103 and 13-10-113 (title 13);
  - 38-12-103(1), with (3.5)(a) for the exception (title 38).
- **Parents** (from `library.py join`, scratch copy deleted):
  - the lease clauses `landlord-maintenance`, `snow-removal`, `landscaping-irrigation`, `pet-policy` and `no-sublet-assign`;
  - the education rows `edu-nuisance-co`, `edu-no-recycling-notice-rule-co`, `edu-fire-code-standard-co`, `edu-municipal-utility-lien-co` and `edu-no-utility-transfer-cutoff-rule-co`.

  All are VERIFIED and active, and each carries the row's topic key.

## Corpus and hashes
- `sha256sum -c MANIFEST.sha256`: every line OK.
- All 103 raw files match their SOURCES.txt hashes.
- The January 27 and February 10 minutes text files are empty (image-only scans, raw deleted for disk), as the log says.

## Quote check (own tool, `st2/tools/qc.py`, `python3 -I`)
- **Method:** lowercase alphanumerics; every double-quoted passage of 4 or more characters in the 10 titles and bodies, checked against txt/, ocr/ and the saved C.R.S. titles 12, 13, 31 and 38.
- **Live rows:** 75 quotes, 75 found.
- **After this round's fixes** (scratch copy): 75 quotes, 75 found. The fixes add no quote.
- **Planted near-miss negatives:** 21, all absent (`st2/tools/planted.tsv`):
  - "their rental property" for "primary residence";
  - Class II "single family and duplex";
  - sheds over 200 sq. ft.;
  - permits expiring after 90 days;
  - a 48-hour period;
  - "responsibility of the owners" (occupants and managers dropped);
  - two notices;
  - 365 days;
  - four animals;
  - eight chickens;
  - feed "must be stored";
  - three complainants;
  - "the landowner is responsible" (misuse and renter dropped);
  - "return empty container to the curb";
  - $500;
  - 25 mph;
  - 1 week before shut-off;
  - "or the tenant" for "or the rental company";
  - a one-year review;
  - "$2,650.00" as the court's figure;
  - a January 7, 2025 recommendation of denial.
- **Planted positives:** 5, all found.

## Round 1's edits, read as applied
- **Short-term rental row.**
  - The title is no longer "Has Approved".
  - "If the city approves one, keep to its conditions, including any review date" is right.
  - The new title's "Heard by ... the City Council" still states an event no read source shows (m1).
- **Snow row, the Streets and Sidewalks paragraph.**
  - It matches the page word for word (txt line 115).
  - "The page doesn't say when the 24 hours start; the newsletter counts them from the end of the snowfall" is right.
  - "The city names owners and managers as well as occupants and bills its cost to the owner" is right: "at the owner's expense", billed "as a utility charge".
  - The new READ citation line is right.
- **Contractor row.**
  - The zoning compliance permit keeps the page's limit: "required for the establishment of a new conforming use in an existing commercial structure".
  - Framing and drywall match the quick guide's "Permit Required" list.
  - "12-155-118(2), (6)(a)" is right: (6)(a) is "Nothing in this article 155 requires a plumbing license, registration, or permit to perform", and (I) and (II) both follow. The citation line matches.
- **Pets row.**
  - The feed sentence is quoted as the newsletter's "should".
  - 4-44(e)'s "if two (2) persons from separate households have signed complaints and are willing to testify at trial" is kept. "willing to testify" drops "at trial", which changes nothing.
  - The Ordinance No. 7 note and its LEAD line say what round 1 found.
- **Trash row.**
  - "home-based and intermediate daycare" is restored.
  - "The property owner or occupant is responsible for placing the rollout at the curb and for cleaning it, and the page asks that it be returned" matches the page's two "responsible" sentences and its "Please return".
- **Watering row.**
  - "a flow restrictor would go on the property's water line" reads as conditional, after the bullet's "the possibility of having a flow restrictor installed". No finding.

## Minor findings

### m1. Short-term rental row: hearings set, not shown held; two requests stated as a class
- **The body:** "the City Council has handled short-term rentals as conditional uses. On January 27, 2026 it held public hearings on two conditional use applications".
- **The title:** "... Heard by the Planning Commission and the City Council".
- **What the sources show:**
  - The packet items say "Action Requested: Public Hearing", with notice published and mailed.
  - The February 10 agenda shows the meeting took place.
  - Whether each hearing was held, continued or withdrawn is only in the January 27 minutes, the unread scan.
  - Both applications are one applicant's (616 Jay LLC and 317 Jackson LLC, both "represented by Travis and Lyndsey King").
  - Saying the council handled "short-term rentals" goes wider than two requests.
- **Fix:**
  - Title: "Short-Term Rentals: The City Has Handled Requests as Conditional Uses, Which Go to the Planning Commission, Then the City Council". This is the Section 502 path the packet quotes.
  - Body: "but the city has handled two requests to run a short-term rental as conditional uses. The City Council's January 27, 2026 agenda set public hearings on two conditional use applications for ...".
  - Notes record it.
- **Why minor:** the course doesn't change.

### m2. Short-term rental row: the course assumes the use is allowed somewhere
- **The row says:** "ask Public Works in writing whether the property's zone requires a conditional use approval for it, and apply if it does".
- **The gap:** with Appendix A unread, a zone may not allow a short-term rental at all, and the course doesn't ask that.
- **The city's own advice** (Planning and Zoning page) is to check "what your property is zoned and whether or not the intended use is permitted or a conditional use".
- **Fix:** "ask Public Works (Planning and Zoning) in writing whether a short-term rental is allowed in the property's zone and whether it needs a conditional use approval, and apply if it does;".
- **Notes add:**
  - the fee resolution's "504 Conditional Use $115.00";
  - no short-term rental license or fee in the 2025 schedule;
  - no other short-term rental request on the saved 2026 Planning Commission agendas;
  - the residual risks, stated for closing.

### m3. Contractor row: a rented unit in a building the owner lives in
- **The row says:** "So the owner's exemption doesn't reach a rental you don't live in."
- **The source:** the quick guide's rule is "Commercial, rental, or non-primary residences must use a City of Sterling licensed contractor". It names rentals with no exception for a rented unit in the owner's own building (a duplex half, a basement unit).
- **The risk:** the row's sentence lets that landlord infer the exemption covers the rented unit.
- **Fix (the cautious course):** add "and since the guide names rentals without excepting a rented unit in a building you also live in, treat work on any rented unit the same way."
- **Notes and the contractor LEAD citation line:** record the section numbers Resolution 11-14-24 gives (9-59, classes and fees; 5-1 et seq., buildings) for item 56. The fees are not put in the body, since a later fee resolution may change them.

### m4. Trash row: the title is wider than the source
- **Title:** "Owner or Renter Pays for a Damaged Container".
- **The page:** "If one is damaged or destroyed, due to misuse, the landowner or renter or both are responsible for payment of the container." The body quotes it right, but the title drops "due to misuse".
- **Fix:** "... Owner or Renter Pays for a Container Damaged by Misuse". Notes record it.

### m5. Utility row: what a promissory note does
- **The row says:** "only you or your rental company can sign a promise to pay to stop a shut-off".
- **What the FAQs say:** who may sign a promissory note, and that after a broken promise "We will not accept another promise to get the water turned back on". They don't say a note stops a shut-off.
- **Fix:** "only you or your rental company can sign a promissory note on the account." Notes record it.

### m6. Pets row: who holds the chicken permit
- **The lease course says:** "the tenant's current city permit".
- **The source:** the same row says the newsletter "doesn't say who applies for the permit or whether the owner's consent is needed".
- **Fix:** "and a current city permit for them;". Notes record it, and that the 2025 fee resolution lists no chicken permit fee.

## Full pass, no finding
- **Contractor row.**
  - The page and July newsletter quotes, the five classes and the application items match.
  - Permits, shed size, use tax (4%, half of total value), 180-day expiry, and state permits and inspections match.
  - The state paragraph keeps 12-115-116(2) and (4), with "except for maintenance or repair of existing facilities" and the (4) maintenance-or-repair exception, and 12-155-118(2)'s "unless specifically exempted therein".
  - The entry paragraph matches 38-12-503(2)(a) and (6) as round 1 found.
  - The title's "Only a Primary Residence" is the page's own limit.
- **Snow row.**
  - The four October bullets are as printed. "Treat Ice" is kept as the newsletter's list item.
  - The snow clause sentence matches `snow-removal`.
  - The 31-15-401(1)(c) paragraph is the VERIFIED wording.
- **Weeds row.**
  - The four conditions, the plant list ("include, but are not limited to"), the notice sentence and the owner's three areas match the April newsletter.
  - The process steps match the Code Enforcement page.
  - The landscaping clause sentence matches `landscaping-irrigation`.
- **Nuisance row.**
  - The eleven items and the process match the Code Enforcement page. The Refuse paragraph matches the Permits page.
  - "for a charge" is the Sanitation page's, not the Permits page's. That is true, so no edit.
  - The towing pointer matches `edu-nuisance-co`.
- **Pets row.**
  - 703.2 and 714 are as printed.
  - The chicken bullets match the May newsletter: "six adult chickens"; "Roosters are not permitted"; 4 square feet; setbacks.
  - 4-44(a) to (f) are stated right, with (c)'s one-witness exception.
  - (d) also counts personal service; the row's "posted ... or mailed there" leaves it out, which changes nothing.
- **Trash row.**
  - Definitions, exclusions, Public Works Board, Council permit, containers, "It is unlawful ..." sentence, do-not list, illegal dumping, prepaid special pickup and service start all match.
  - The habitability sentence matches `edu-no-recycling-notice-rule-co`.
- **Watering row.**
  - The days, the Monday sentence, vehicle washing, hand watering, penalties "(per calendar year)" and permits match.
  - The drought sentence matches the Water and Sewage page.
- **Open burning row.**
  - Both rules and the exempt-burns sentence are as printed.
  - The course is the stricter reading round 1 accepted.
  - The title is the page's own first sentence; the body gives its exceptions.
- **Utility row.**
  - The shut-off, promissory note and budget billing statements match the page and FAQs.
  - The lien sentence says city sewer only, as the parent does (a city sewerage system; the parent names county water, not city water).
  - 38-12-103(1)(b)(II) is right. The (3.5)(a)(IV) exception it opens with doesn't touch utilities.
  - The transfer sentence matches the parent.
- **Penalty paragraph (6 rows).**
  - 13-10-113(1)(a), (b) and (1.5), and 13-10-103 (which excepts (1.5) only), match.
  - The court page figures are quoted as printed.
  - Ordinance No. 11's sentence matches the October 13 packet text ("Notwithstanding any other provision of this Code, the maximum penalty for any violation of a municipal criminal offense shall automatically reflect and be capped by the state statutory penalty structure ..."), and its adoption matches the November 10 minutes (7-0).
  - Residual: the adopted text is the first-reading text. The November 10 packet doesn't reprint it, and the minutes record no amendment.
- **Titles:** none names a jurisdiction or says "(Optional)". Apart from m1 and m4, none is wider than its source.
- **"only" and "allows":** every use is the source's own, or the cautious course.
- **Research wording:** none in a title or body.
- **Service requests and advice:**
  - The Humane Society line, "Please return", the drought request and "Check with Public Works" are not stated as rules.
  - The newsletters' summaries are attributed to them.
- **Citation lines:** 79, 10 fields each, CRLF (the whole file is 3,567 CRLF with no bare LF), jurisdiction 0873935, NEEDS_REVIEW, 2026-12-10. One more line was found than round 1 counted: 78 plus round 1's insert.
  - The short-term rental row carries an About page (home rule) line though its body has no penalty paragraph. That is harmless, so no edit.

## Can a row close? (the Montrose round 3 / Cañon City round 3 test)
**The test:** a row closes only when every rule it states rests on one of these, with the gap stated as residual risk:
- code printed whole in a dated city document;
- the city's own dated ordinance, resolution, form, handout or minutes;
- statutes read whole.

A page's or newsletter's summary of unread code doesn't close a row.

### `edu-short-term-rental-sterling`: yes, after m1 and m2 and the rule 80 read
Each sentence after the fixes, and what it rests on:
1. **"The city's pages don't define a short-term rental or say where one is allowed"** is a search result over the saved site. It is a statement of what the pages say, not a rule.
2. **"the city has handled two requests to run a short-term rental as conditional uses"** rests on the January 27, 2026 agenda (items 8-D and 8-E) and packet (items 8-C and 8-D), which are dated city documents.
   - **Is "has treated them as conditional uses" supported without the vote?** Yes, as to these requests. The treatment is in the packet itself, whatever the vote was:
     - the applications were filed as conditional uses;
     - they were processed "In accordance with Section 502";
     - the Planning Commission recommended them;
     - notice was published and mailed;
     - a council hearing was set.
   - Stated as a rule for every short-term rental, it would not be supported. Hence m1.
3. **The January 27 agenda, the January 7 Planning Commission recommendation and the two-year review condition** come from the same packet. "the proposed condition" is right: 8-C says "be reviewed by the Planning Commission for a two (2) year review", and 8-D says "returned to the Planning Commission for a two (2) year review".
4. **The Section 502 quote** comes from the same dated packet.
5. **The Planning and Zoning page's definition and "you will need to seek approval from the Planning Commission"** are attributed to an undated page. The rule they carry (the Planning Commission recommends, the council acts) rests on the dated packet's Section 502 sentence.
6. **The course** (ask Planning and Zoning in writing, apply, allow for a meeting, notice and a hearing, keep to any conditions; ask Finance about lodging tax) is advice. The "stays of less than 30 days" line is the library's, not a city definition (in the notes).
7. **"Lodging tax funds"** is the Engineering page's phrase, attributed. No rate is stated.

**Residual risks to keep in the notes** (the m2 notes sentence states them):
- Appendix A 402, 502 and 504 are unread, so whether a short-term rental is a named use, and in which zones, is unknown;
- the January 27 vote is unread;
- code adopted before 2026 is unsearched for a short-term rental license or lodging tax. None appears on the city's pages, in Ordinances 1 to 16 of 2026, or in the 2025 fee resolution.

The course covers each risk by sending the landlord to the city in writing first.

### The other nine: no. What the code read must confirm (needs-taylor item 56)

| Row | What the Municode read must confirm |
|---|---|
| `edu-contractor-license-sterling` | The section requiring a contractor license "to perform work" (what work it reaches; whether work needing no permit counts); the homeowner exemption's words, and whether a rented unit in an owner-occupied building is covered; any rental or non-primary-residence rule. Sec. 9-59 (classes) and chapter 5 (5-1 et seq.: building code adoption, 2018 ICC, permit list, shed size, 180-day expiry). The use tax section. Sections 1-15, 2-243 and 12-23 as codified. |
| `edu-sidewalk-snow-sterling` | Sec. 17-22: who must clear (owner, occupant, manager); when the 24 hours start; the bar on snow in streets, alleys or gutters; any ice duty. Sec. 21-26: city removal billed as a utility charge with administrative fees, and whether it becomes a lien. The penalty sections. |
| `edu-weeds-yards-sterling` | Sec. 11-20: 12 inches; 10 dandelions a square yard; wild vegetation; the nuisance plant list. Who is liable (owner, occupant). The one-notice rule and its 180 days. The owner's areas (alley center, sidewalk, curb, gutter and parking strip, corner frontage). Chapter 11's abatement, cost and any lien sections. The penalty sections. |
| `edu-nuisances-sterling` | Chapter 11's list as codified, and each item's terms (for example when a vehicle is inoperable). Notice to the owner. City abatement and billing, and any lien. The penalty sections. |
| `edu-pets-chickens-sterling` | Appendix A 703.2 and 714 as codified after Ordinance No. 7 of 2026 (number and words). The backyard chicken sections: permit, who applies, owner consent, six adult chickens, roosters, 4 square feet, setbacks, feed, commercial use. Sec. 4-44 as codified (amended after Ord. 12-2007?). Chapter 4's at-large and licensing rules. The penalty sections. |
| `edu-trash-service-sterling` | Chapter 16: the residential definitions and exclusions; the Public Works Board; Council permits for commercial haulers; the owner-or-occupant placement and cleaning duty; the landowner-or-renter payment for misuse damage; the "unlawful ... nuisance" sentence; dumping outside containers; billing with water and sewer. The penalty sections. |
| `edu-watering-days-sterling` | Resolution 4-2-12 (date, authority, days, Monday ban, hand watering, fines per calendar year, flow restrictor, who is cited), or the code section it rests on, and whether a later resolution replaced it. Off Municode: the resolution itself. |
| `edu-open-burning-sterling` | The fire code adoption (edition, local amendments) and any open burning section: the city-limits ban; commercial fire pits 20 feet from structures; the city permit; the Red Flag and 15 mph rule; whether recreational fires, grills or gas appliances are covered. The penalty, if any. |
| `edu-utility-billing-sterling` | Chapter 21: shut-off for delinquency and the mailed two-week notice; who may be the customer; promissory notes or payment agreements; budget billing; Sec. 21-26; certification or lien of unpaid charges; deposits and account transfers. |

**For item 56, also:**
- Appendix A 402, 502 and 504 and its definitions (not needed to close the short-term rental row, but they answer its residual risk);
- Ordinance No. 7 of 2026 (text and adoption);
- the January 27, 2026 minutes, from the February 10 packet or an OCR of the scan.

## Rule 80: passages to read after applying
- **`edu-short-term-rental-sterling`:**
  - the title;
  - "but the city has handled two requests ... agenda set public hearings on two conditional use applications for", against the January 27 agenda (lines 37-41) and packet (items 8-C and 8-D);
  - "ask Public Works (Planning and Zoning) in writing whether a short-term rental is allowed ...", against the Planning and Zoning page, line 26;
  - the notes' check-round 2 sentence, against Resolution 11-14-24, page 9 (image).
- **`edu-contractor-license-sterling`:**
  - "and since the guide names rentals without excepting a rented unit ...", against the June 2026 quick guide (flow text, lines 66-67);
  - the notes' check-round 2 sentence and the edited LEAD line, against Resolution 11-14-24, page 8 (image).
- **`edu-trash-service-sterling`:** the title, against the Sanitation page ("due to misuse").
- **`edu-utility-billing-sterling`:** "only you or your rental company can sign a promissory note on the account.", against the FAQs (promissory note answers).
- **`edu-pets-chickens-sterling`:** "and a current city permit for them;" and the notes sentence.
- **Not changed:**
  - status, last_checked, is_active, ids, topic keys and parents;
  - the snow, weeds, nuisance, watering and open burning rows;
  - the other 78 citation lines.

## Apply script
- **Location:** `/tmp/claude-1000/s/073765674145/scratchpad/st2/tools/apply-sterling-r2.py`. The quote check is `qc.py` and the planted list is `planted.tsv`, both in the same folder.
- **Usage:** `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/st2/tools/apply-sterling-r2.py [--dry-run] [--root DIR]`.
  - The default root is the repository.
  - Any other argument is refused.
- **What it does:** 12 field edits by row id in `local-clauses-CO.csv` (LF), and 1 whole-line edit in `citations-local-CO.csv` (CRLF).
- **Safeguards:**
  - Each old text must occur exactly once in its field (or once as a whole line), or nothing is written.
  - It checks the row widths (20 and 10).
  - It refuses to write if a file changed while it ran.
- **Tested on a scratch copy** of the five files `check-local.py` reads (since deleted):
  - dry run, then apply;
  - a second run refused (old text not found);
  - `--bogus` and an extra argument refused;
  - `check-local.py` OK;
  - only the 5 named rows (title, bodyText, notes) and 1 citation line differ;
  - status and last_checked unchanged;
  - no CR in local-clauses; citations 3,567 CRLF with no bare LF;
  - quote check after the fixes: 75 of 75.
- **Live:** a dry run against the live files passes.
