# Independent check, round 2 (SOP rule 80): 11 Colorado Springs rows, 2026-12-05

Checker: a fresh agent that drafted and checked none of the rows. Read only: no CSV edits, nothing fetched, no git. Every row read whole as if new. Sources, all from disk:
- Colorado Springs Chrome capture (`~/local-corpus-build/CO/colorado-springs/amlegal-chrome-2026-12-05/`: README.txt; the Chapter 6, UDC and pending-ordinance text files; `colorado-springs-ord-26-51-marked-2026-12-05.txt`). Read whole: 6.5.101 to 6.5.107; 6.12.106 (Dwelling, Family, Habitable room, Multiple dwelling, Occupant, Owner, Supplied, Winter months); 6.12.301 to 6.12.306; 6.12.401 to 6.12.405; 6.12.606, 6.12.608 to 6.12.610; UDC 7.3.301(C), 7.3.304(A)(4), (E), (J); 7.6.301 (Dwelling; Dwelling, accessory, multi-family, single-family attached, single-family detached; Dwelling unit; Family; Property, owner-occupied; Rooming or boarding house; Short term rental); Ord. 26-51 whole in its marked form.
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`), read whole: 38-33.3-106.5 (all of it, including (4) and (6)); 29-35-402 ((16), (18), (21)) and 29-35-403; 18-18-406(3); 38-12-503(2); 38-12-505(4).
- Parent rows in `lease-clause-library/lease-clauses.csv`: `edu-municipal-utility-lien-co`, `edu-heating-duty-co`, `edu-accessory-dwelling-unit-co`, `edu-cannabis-co` (all VERIFIED).
- **Quote check:** my own script (`python3 -I`, paths as arguments, whitespace, curly quotes and hyphenated line breaks normalized; the 26-51 marked file turned into its amended text by dropping `[DELETED: ...]` and unwrapping `[BOLD: ...]`) found all 31 double-quoted passages in the 11 titles and bodies. The utility row's three quotes were also run against the amended 26-51 text alone: all found. Planted negatives ("It shall be lawful for any person to occupy as owner-occupant", "a perpetual lien on and against the property connected to or served by the water system,", "to the owner of the property and the user", "capable of safely and adequately heating all rooms", "The Short Term Rental Permit does run with the property", "regardless of the number of persons who reside in the dwelling", "Paid for, furnished or provided by the owner") were all reported missing; "for water and wastewater utility services" was missing from the amended 26-51 text (it is found in the unmarked pending-page file, which keeps the struck words, as expected). Every old text below occurs exactly once in its row and field, and in no other field of that row.

**Result: 0 serious, 7 minor findings in 4 rows (9 row edits, 2 citation edits, no new citation lines); 7 rows OK (one with a notes-only update).**

- **Form:** all 11 rows jurisdiction 0816000, ADDS, inactive, NEEDS_REVIEW, LANDLORD_EDUCATION. A script scan of titles and bodies for process words found only ordinary uses ("lead-based paint", "ground", "state demography office", "chief executive officer"). No title names the place; no row sends the landlord to an office with questions; no row says a local rule makes a state row untrue.
- **Shared enforcement paragraph (six rows):** a script confirms the six copies are identical. Checked clause by clause against 6.5.103, 6.5.104(A), (B)(1) to (5), 6.5.106(A) to (D)(1) to (5) and 6.5.107(A), (B)(4), (D), (E): service, contents, ten-day Referee appeal, unlawful noncompliance, private-contract abatement, the $100 first-offense fee (with its failure-to-comply condition carried by "continued noncompliance"), both repeat-offender tests, counting every property, "may be charged at least" for $250 and $500 ("authorized to assess a fee of not less than"), 12 successive months to chronic, removal after six or 12 months and immediate redesignation, 25 percent surcharge, perpetual lien ahead of all but general and special taxes, ad valorem collection, the 20-day lien for repeat or chronic offenders' fees. OK; no fine is borrowed from an unread section.
- **Utility lien (redraft):** checked against the marked 26-51. The amended (A)(1) is "Until paid, all charges imposed by Utilities for utility services, including connection fees, shall constitute a perpetual lien on and against the property connected to or served by the utility system, which may be recorded against the property at any time thereafter, and shall be chargeable against the owner of the property at the time of use of the service or the owner's successors in interest" (the marked file runs "utility" into "system" where the struck " water " sat; read as "utility system"). Scope (struck "water and wastewater", so all utility services; before, only water and wastewater utility services), who it is chargeable against, notice "to the owner of the property or the user or both" in (A)(1) and (A)(2), filing with the county clerk and recorder, mechanic's-lien foreclosure, (A)(2)'s City Clerk certification to the county treasurer for the tax list with a 10 percent penalty for collection costs, and the dates (passed September 22, 2026; effective October 1, 2026 per the page header; section 2 makes it effective on adoption and publication) are stated correctly. "Whoever used the service or held the account" is a fair reading: the lien is on the property and chargeable against the owner. One fix: the body names the notice's issuer as "Colorado Springs Utilities' chief executive officer", but 26-51 says only "the Chief Executive Officer", whose definition (Chapter 12, Article 1) isn't in the saved text; restated without naming the officer, and the row now says the lien may be recorded at any time. The row only adds to `edu-municipal-utility-lien-co` (which covers special districts, city sewerage and county systems and says a home-rule city may have its own rules) and never says it is untrue. Notes fix: two stale sentences from before the marked read (water and wastewater only; the page-image lead) now contradict the redraft. Citation line: right section and dates; its notes keep a stale "confirm the new wording on the page image" next to the sentence saying it was confirmed.
- **Heat:** 6.12.302(E), 6.12.106 (Winter months), 6.12.301(G) and 6.12.306 match; "capable of" is a capability standard with no furnished-heat condition, so "applies whoever pays for the fuel" holds. State paragraph matches 38-12-505(4)(d) (October through April presumption) and 38-12-503(2)(b)(I)(A) (24 hours). Title fix: 6.12.302(E) reaches "all habitable rooms, bathrooms and water closet compartments", not every room (closets, storage, laundries and hallways are not habitable rooms, 6.12.106). **Proposed flag:** allowed as worded: it marks only the parent's silence sentence ("Colorado sets no minimum indoor temperature ..."), names the place and section, says the city's rule is a capability standard, and doesn't call the state row untrue; add 6.12.106, where the September-to-May season comes from. Notes still say "independent check pending"; updated.
- **ADU:** the new 38-33.3-106.5(4) sentence is right: (4)(a), (b) void declaration, bylaw or rule provisions adopted before or after May 13, 2024 that restrict creating an ADU in a way 29-35-403 prohibits, in a subject or supportive jurisdiction; (4)(c) keeps reasonable restrictions. But 106.5(6)(a), read whole, also bars an association from prohibiting or restricting ADU construction wherever local zoning allows it, for declarations recorded, or bylaws or rules adopted or amended, on or after July 1, 2024, unless the restriction existed on May 30, 2024; it has no subject-jurisdiction condition, so it reaches Colorado Springs either way. Added, with the citation line widened. The rest of the state paragraph ("may"/"may not" placements, 402(18)(b), (d), 403(2), (3)(a) to (c), (g), (i), (4)) and the city facts against 7.3.304(E) and (A)(4)(d) are right; the two "for the courts" items carry a course safe under every reading.
- **Home grow:** the duplex sentence is fair. 7.6.301 defines Dwelling as "A building that contains one (1) or two (2) dwelling units"; (J)(1) limits plants "per all single-family and two-family dwellings, regardless of the number of persons who reside in the unit", so one limit per duplex building is a live reading; there is no separate "Dwelling, two-family" definition; keeping both units within one limit is safe under every reading. Fix: 18-18-406(3)(a)(II)(B) has a second exception the row drops (a local law that expressly permits more than 12 plants in an enclosed and locked space); kept, noting the city's code doesn't.
- **OK as written:** `edu-housing-code-colorado-springs` (every bullet against 6.12.301 to 6.12.306, 6.12.401 to 6.12.405; owner/occupant extermination split with the state rule controlling); `edu-occupancy-rooming-houses-colorado-springs` (table, 850-square-foot ceiling, both family definitions, rooming house definitions); `edu-unfit-dwellings-displacement-colorado-springs` (6.12.606(B), (C)(5), (E), 6.12.608's factors and reduce/waive/stay, 6.12.609(B), 6.12.610; the 608 timing "for the courts" with a safe course); `edu-trash-colorado-springs`, `edu-weeds-rodent-harborage-colorado-springs`, `edu-pet-limits-colorado-springs` and `edu-short-term-rental-colorado-springs` (7.3.301(C)(2) to (5), 7.6.301 owner-occupied 185 days, 7.3.304(A)(4)(d)). Only the STR row's stale "independent check pending" notes line is touched.
- **Citations:** 44 lines; each names sections its row relies on. Two edits below (26-51 notes; 106.5(6) added). No new lines needed.

## Rows

### edu-utility-lien-colorado-springs: MINOR (officer not named in the saved text; stale notes)

Replace (edu-utility-lien-colorado-springs, bodyText):
> When a charge isn't paid on time, Colorado Springs Utilities' chief executive officer may file a verified notice of the lien with the county clerk and recorder, and the lien may be foreclosed the way a mechanic's lien is (section 12.1.113(A)(1)).

with:
> The lien may be recorded against the property at any time. When a charge isn't paid on time, a verified notice claiming the lien may be filed with the county clerk and recorder, and the lien may be foreclosed the way a mechanic's lien is (section 12.1.113(A)(1)).

Replace (edu-utility-lien-colorado-springs, notes):
> Chapter 12 as codified (electric and gas charges, deposits, shut-off rules) not saved; the row covers water and wastewater only (lead).

with:
> Chapter 12 as codified (its definitions, including Utilities and its Chief Executive Officer; deposits; shut-off rules) not saved (lead); the redraft below replaces the earlier water-and-wastewater-only reading.

Replace (edu-utility-lien-colorado-springs, notes):
> Lead before VERIFIED: read Ord. 26-51 on the page image (or the codified 12.1.113 once Supplement 23 is out) to confirm which words are new.

with:
> The page read with its span styles (below) settled which words are new. Round 2 (checker, 2026-12-05): the redraft checked against the marked 26-51 (scope, chargeable against the owner, notice to owner or user or both, recording, foreclosure, tax-list certification with 10 percent, dates); the notice's issuer is no longer named, since 'Chief Executive Officer' is defined in Chapter 12, not saved; 'may be recorded against the property at any time thereafter' now stated.

### edu-heat-70-degrees-colorado-springs: MINOR (title overstates the rooms; flag cites the season's source)

Replace (edu-heat-70-degrees-colorado-springs, title):
> Heating That Can Reach 70 Degrees in Every Room, September Through May

with:
> Heating That Can Reach 70 Degrees in Every Habitable Room and Bathroom, September Through May

Replace (edu-heat-70-degrees-colorado-springs, notes):
> to at least 70 degrees Fahrenheit from September 1 through May 31 (Colorado Springs City Code section 6.12.302(E))

with:
> to at least 70 degrees Fahrenheit from September 1 through May 31 (Colorado Springs City Code sections 6.12.302(E), 6.12.106)

Replace (edu-heat-70-degrees-colorado-springs, notes):
> Drafted 2026-12-05 by Claude Code; independent check pending (at most 3 rounds), then rule 80 reads and the place spot-check.

with:
> Drafted 2026-12-05 by Claude Code; round 2 (checker, 2026-12-05): title narrowed to 6.12.302(E)'s habitable rooms, bathrooms and water closet compartments; 6.12.106 added to the proposed flag; a third round at most, then rule 80 reads and the place spot-check.

### edu-accessory-dwelling-colorado-springs: MINOR (C.R.S. 38-33.3-106.5(6) left out)

Replace (edu-accessory-dwelling-colorado-springs, bodyText):
> apart from reasonable restrictions (C.R.S. 38-33.3-106.5(4)).

with:
> apart from reasonable restrictions (C.R.S. 38-33.3-106.5(4)). Separately, wherever the city's zoning allows an ADU, an association can't prohibit or restrict building one under a declaration recorded, or a bylaw or rule adopted or amended, on or after July 1, 2024, unless that declaration, bylaw or rule already held the restriction on May 30, 2024 (C.R.S. 38-33.3-106.5(6)).

Replace (citations-local-CO.csv, `edu-accessory-dwelling-colorado-springs` 38-33.3-106.5 line, citation):
> C.R.S. § 38-33.3-106.5(4) (association rules may not restrict an accessory dwelling unit in a way 29-35-403 prohibits, in a subject or supportive jurisdiction; reasonable restrictions excepted)

with:
> C.R.S. § 38-33.3-106.5(4), (6) (association rules may not restrict an accessory dwelling unit in a way 29-35-403 prohibits, in a subject or supportive jurisdiction, reasonable restrictions excepted; nor prohibit or restrict one local zoning allows, in a declaration recorded or a bylaw or rule adopted or amended on or after July 1, 2024, unless the restriction existed on May 30, 2024)

### edu-home-marijuana-grow-colorado-springs: MINOR (state exception dropped)

Replace (edu-home-marijuana-grow-colorado-springs, bodyText):
> with exceptions for some registered medical marijuana patients and caregivers (C.R.S. 18-18-406(3)(a)(II)).

with:
> with exceptions for some registered medical marijuana patients and caregivers and where a local law expressly allows more plants in an enclosed and locked space, which Colorado Springs' code doesn't (C.R.S. 18-18-406(3)(a)(II)).

### edu-short-term-rental-colorado-springs: OK (stale notes line only)

Replace (edu-short-term-rental-colorado-springs, notes):
> Drafted 2026-12-05 by Claude Code; independent check pending (at most 3 rounds), then rule 80 reads and the place spot-check.

with:
> Drafted 2026-12-05 by Claude Code; rounds 1 and 2 (checker, 2026-12-05): OK; a third round at most, then rule 80 reads and the place spot-check.

### Citation edit: edu-utility-lien-colorado-springs

Replace (citations-local-CO.csv, `edu-utility-lien-colorado-springs` 12.1.113 line, notes):
> Strikethrough not visible in the text copy (shallare in (A)(2)); confirm the new wording on the page image. Deletions

with:
> Strikethrough not visible in the plain text copy (shallare in (A)(2)). Deletions

Counts by row: edu-housing-code-colorado-springs OK; edu-heat-70-degrees-colorado-springs MINOR; edu-occupancy-rooming-houses-colorado-springs OK; edu-unfit-dwellings-displacement-colorado-springs OK; edu-trash-colorado-springs OK; edu-weeds-rodent-harborage-colorado-springs OK; edu-pet-limits-colorado-springs OK; edu-accessory-dwelling-colorado-springs MINOR; edu-short-term-rental-colorado-springs OK (notes only); edu-home-marijuana-grow-colorado-springs MINOR; edu-utility-lien-colorado-springs MINOR.

Leads (no fix here): the state parent `edu-accessory-dwelling-unit-co` states 106.5(4) but not 106.5(6) (a targeted state-row fix to propose separately); Chapter 12's definition of "Chief Executive Officer" and "Utilities"; PPACG's MPO status from an official source (ADU row); Chapter 1's general penalty and 6.5.109 (Housing Code rows); the drafter's other leads stand.
