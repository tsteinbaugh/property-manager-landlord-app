# Firestone town (GEOID 0826600): independent check, round 1 (2026-12-14)

Scope: the 10 Firestone rows in `local-clauses-CO.csv` (ids ending `-firestone`; all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS) and their 52 lines in `citations-local-CO.csv` (44 READ, 8 LEAD), as drafted in commit 34a3427. I read them against the saved corpus (`~/local-corpus-build/CO/firestone/`: `raw/`, `txt/`, `ocr/`, `derived/`), the DR 1003 transcript (`~/local-corpus-build/CO/county-lodging-2026-12-02/`), the saved 2026 C.R.S. (titles 16, 29, 31, 38 and 39, last table-of-contents match) and the parent rows (read through `library.py`). I edited no row, left status and last_checked alone, and made no web request.

**Result: 1 serious and 15 minor findings.** Nine rows can close after their fixes and a clean round 2. One row waits on Municode (see "Closing test"). Round 2 is needed because of S1 and the new row proposed in m15.

## Integrity

- **Hashes.** All 60 `raw/` files in `SOURCES.txt` check out (`sha256sum -c`, 0 failures).
- **Page images.** I read these on the image, not the text layer:
  - Development Code Table 3-1, PDF page 50 (`derived/img/fdc-050.png`): Bed and Breakfast S in RR, R-A, R-B, R-C, OTR, OTC and AG; Hotel or Motel P in NC, RC, LI, S in OTC; no other Visitor Accommodation row. Matches the transcription.
  - Table 3-2, PDF page 61 (`fdc-061.png`): Accessory dwelling unit S in RR, P in R-A, R-B, R-C, OTR; Backyard Chicken Hens and Keeping of Household Pets P in RR to OTR and AG. Matches.
  - Table 4-1, PDF page 72 (my own render at 90 dpi, scratchpad): R-A, R-B and R-C share the lot column "SFD: 4,500 / SFD-Alley: 3,000 / ... SF-Motor Court: 2,500"; RR 43,560. Used in S1.
  - Lodging Occupation Tax Report (`lodging-form-1.png`): "Number of Exempt Rooms (30+Day Residents)", "Total Tax Due (Line 5 X$2.00)", "Due Date: 10th Day of the Following Month" and the penalty sentence. Matches.
  - Stage 1 flyer (`stage1-1.png`): the even/odd grid, "NO WATERING BETWEEN 10:00 A.M. AND 6:00 P.M." and the Barefoot Lakes line. Matches. The Utility Billing Inserts page lists it under April 2026, so the citation's "April 2026 utility bill insert" is right.
  - Ordinance No. 1029, PDF page 34 (`ord1029-34.png`): chapter 15.18 is 15.18.010 to .030 and nothing else; the OCR has no other 15.18 or IPMC section. PDF page 40 (`ord1029-40.png`): Section 13 quotes 1.16.010(A) to (C) as transcribed; "INTRODUCED, READ, ADOPTED ... this 21st day of June, 2023" (handwritten).
- **Quotes.** I wrote my own checker (scratchpad, not the repo). It matched all 54 double-quoted passages in the 10 titles and bodies against `txt/`, `ocr/`, `derived/image-reads-2026-12-14.txt`, the DR 1003 transcript and C.R.S. titles 16, 29, 31, 38 and 39, with whitespace, quote marks, dashes and line-end hyphens normalized: 54 found exactly. I planted 17 near-misses and all 17 were reported absent ("$3 per room per night", "31+Day Residents", "a group of three (3) or more persons", "not more than six (6) developmentally disabled persons", "No more than four (4) backyard chicken hens ... per dwelling unit", "over six months of age", "Fee increases $10.00", "related by blood", "five hundred (500) feet", "Chapters 1 through 7", "only with the tenant's written approval", "between 6:00 p.m. and 8:00 a.m.", "unless lifted by the Town Manager", "separate and distinct offense", "$2,650.00 or by imprisonment for not more than ten (10) days", "may remit the Lodging Occupation Tax", "within the Town and operating within the Town"); two true controls were found.
- **check-local.py:** `check-local: OK`.
- **Figures.** $2 per room per night; $2.00 on the report; the 10th; 10 percent or $10.00; 1.5 percent a month; town 3.6, state 2.9; fire district tax from July 1, 2025; $60 new and renewal, $15 every 30 days late, 3.5 percent card fee; licenses $5 and $10, expiring December 31; four animals over four months; six hens (FDC) and four (page); 4,500 square feet; 33 percent or 900, at least 500; 1,000 feet; $1,000 or ten days; 364 days; $3.48; bills by the 6th, due the last business day of the following month; April 16, 2026; June 21, 2023. All match their sources.
- **Parents and topics.** All 10 parent rows exist, are active and are tagged CO; each row's topic_key matches its parent's. No row says a state row is untrue, and no flag is needed.
- **Statutes read.** 29-2-105(1)(d)(I) and (III), 29-20-111 whole, 29-35-402(18), (21) and 403 (S1), 31-15-401(1)(c), 31-16-101(1), 31-20-105, 31-35-402(1)(f), 31-35-617 and 708 (m11), 38-12-503 whole (row 10's habitability paragraph: every time, presumption and citation is right), 39-26-704(3)(a) and (b), 16-22-101, 13-10-113(1). Each is stated correctly except as noted in m2, m10 and m11.
- **Fair housing.** No definition is stated as a lease limit beyond its words; the family definition is stated with the state rule controlling (wording fix in m5); the sex-offender row states what the chapter says, sends the 29-20-111 question to the courts, and gives no advice to screen or refuse beyond the law (one sentence narrowed in m12).
- **Research notes in bodyText.** One: "unread" in the business license row (m4).

## Findings

### Serious

**S1. The accessory dwelling unit row states the town's standards without the state law that, if Firestone is a subject jurisdiction, overrides several of them** (`edu-accessory-dwelling-firestone`).

- Most local ADU rows carry a state-law paragraph on C.R.S. 29-35-403 (for example VERIFIED Lafayette and Avon, and Louisville and Superior); this one doesn't; the notes leave it out because "the town text has no owner-occupancy requirement to conflict with it". But 29-35-403 reaches much more than owner occupancy:
  - 403(1): a subject jurisdiction "shall allow, subject to an administrative approval process, one accessory dwelling unit as an accessory use to a single-unit detached dwelling in any part of the subject jurisdiction where the jurisdiction allows single-unit detached dwellings." Table 3-2 makes it special review in RR.
  - 402(18)(e) with 403(2)(c): no "more restrictive minimum lot size standard for an accessory dwelling unit than for a single-unit detached dwelling in the same zoning district". The ADU section requires 4,500 square feet (16.3.3(G)(1)(d)(i)), but Table 4-1 allows single-family detached lots of 3,000 square feet on an alley ("SFD-Alley: 3,000") in R-A, R-B and R-C.
  - 402(18)(b): no standard that "Does not allow for accessory dwelling unit sizes between five hundred and seven hundred fifty square feet". The 33 percent cap (with the 500 minimum) rules out any unit beside a main home under about 1,515 square feet and caps units below 750 beside homes under about 2,273 square feet; 403(3)(c) lets the town cap a unit at the size of the main home, not at a third of it.
  - 403(2)(a): no new off-street space except in 403(3)(a), (b); (G)(1)(d)(v)(B)(2) requires one whenever the unit is built with the house.
- Whether Firestone is within a metropolitan planning organization isn't in the corpus (no hit for DRCOG, "metropolitan planning", "North Front Range", 1152 or 29-35), so the paragraph has to be conditional, as Avon's and Superior's are.
- A landlord reading the row would treat limits the state law may void as binding, and would have no pointer to the state rules.
- **Fix:**
  1. Before the paragraph beginning "Penalties under the Development Code." add:
     "State law. Colorado's accessory dwelling unit law reaches a municipality with a population of 1,000 or more, as reported by the state demography office, that is within a metropolitan planning organization (C.R.S. 29-35-402(21)(a)); the town's documents read don't say whether Firestone is within one. If it is, since June 30, 2025 the town must allow one accessory dwelling unit as an accessory use to a single-unit detached home anywhere it allows those homes, through an administrative approval process, and it may not require the unit, or any other dwelling on the lot, to be owner-occupied, require a new off-street parking space except in limited cases, apply a minimum lot size for the unit stricter than for a single-unit detached home in the same district, or apply a standard that doesn't allow units between 500 and 750 square feet (C.R.S. 29-35-402(18), 403(1), (2), (3)). Some of the town's standards above may then not hold: the code allows single-family detached lots of 3,000 square feet on an alley in R-A, R-B and R-C (Table 4-1), RR needs special review, and the 33 percent cap can keep a unit under 750 square feet. Ask the town which standards it applies before you plan a unit, and see Colorado's entry on accessory dwelling units."
  2. Add READ citations: "C.R.S. 29-35-402(18), (21) and 29-35-403 (2026), read in the saved 2026 C.R.S. title 29" (note: "Subject jurisdiction; administrative approval by right; no owner occupancy, new parking (with exceptions), stricter minimum lot size or bar on 500 to 750 sq ft units.") and "Firestone Development Code (Title 16, Firestone Municipal Code), Table 4-1 (PDF page 72, page image), https://www.firestoneco.gov/DocumentCenter/View/6548 (cover September 2025), read 2026-12-14" (note: "R-A, R-B, R-C: SFD 4,500 sq ft; SFD-Alley 3,000; SF-Motor Court 2,500.").
  3. In the notes, replace drafting call (1) with: "the state ADU law (C.R.S. 29-35-402, 403) is stated conditionally: nothing read says whether Firestone is within a metropolitan planning organization; if it is, the 4,500 sq ft minimum (Table 4-1 SFD-Alley 3,000), special review in RR, the 33 percent cap and the built-with-house parking space may not hold (check round 1, S1)."

### Minor

**m1. Taxes on rent: the 30-day line, the title and "register"** (`edu-lodging-tax-firestone`).

- "an ordinary lease of a month or longer isn't taxed" is wider than both sources: a month can be 28 days, and DR 1003 taxes stays of 30 days or less ("If the length of stay is longer than the number of days listed, it is not subject to the tax"). The report's "30+Day Residents" and DR 1003 agree only above 30 days.
- The title's "on Stays Under 30 Days" picks the report's reading over DR 1003's.
- No page read mentions registering for the lodging tax; the page says lodging establishments "shall remit" monthly and the report is mailed with a check.
- **Fix:**
  1. Replace "- **Ordinary leases.** The report treats rooms let to residents staying 30 days or more as exempt, so an ordinary lease of a month or longer isn't taxed." with "- **Ordinary leases.** The report treats rooms let to "30+Day Residents" as exempt, and the state's list taxes stays of 30 days or less, so a lease for longer than 30 days isn't taxed on either reading; the two differ for a stay of exactly 30 days."
  2. Title: change "Town Lodging Occupation Tax on Stays Under 30 Days" to "Town Lodging Occupation Tax on Short Stays".
  3. Change "the cautious course is to register with the town's Finance Department, file the monthly report and pay the tax" to "the cautious course is to file the town's monthly report with its Finance Department and pay the tax".

**m2. Taxes on rent: the state exemption drops its calendar-year condition, (3)(b) is cited but not used, and the notes miscount the list** (this answers the drafter's question 1).

- **Question 1.** Yes. 29-2-105(1)(d)(I) makes a statutory town's sales tax reach the same sales and services as 39-26-104 and gives it "the same sales tax exemptions as those specified in part 7 of article 26 of title 39", except the listed ones, which apply only by express inclusion; 39-26-704 isn't listed. The list runs (A) to (U), not (A) to (S) as the notes say. Leaving the whole-home reach of the lodging tax open with a cautious course is fair.
- 39-26-704(3)(a) is limited to a permanent resident of "any hotel, apartment hotel, lodging house, motor hotel, guesthouse, guest ranch, trailer coach, mobile home, auto camp, or trailer court or park" with an agreement for "at least thirty consecutive days during the calendar year or preceding year". The row's label drops both.
- 39-26-704(3)(b), already on the citation line, reaches the same result directly for a local tax "based on the sales or use tax levied by the state", unless the town expressly taxed such stays.
- **Fix:**
  1. Replace "the state's exemption for a permanent resident with a written agreement for occupancy of at least thirty consecutive days (C.R.S. 39-26-704(3)(a)) isn't one of the few, so it carries into the town's tax." with "the state's exemption for a natural person who is a permanent resident of a hotel, apartment hotel, lodging house or one of the other places the statute lists and who has a written agreement for occupancy for at least thirty consecutive days during the calendar year or the preceding year (C.R.S. 39-26-704(3)(a)) isn't one of the few, so it carries into the town's tax; state law also extends that exemption to a local sales tax based on the state's, unless the town expressly taxed such stays (C.R.S. 39-26-704(3)(b))."
  2. In the notes, change "the express-inclusion list (A) to (S)" to "the express-inclusion list (A) to (U)".

**m3. Business license: "property" may mean goods, which the same page's next paragraph suggests** (`edu-business-license-firestone`; this answers the brief's question on "Leasing of property").

- The Business Related Licenses page says licensing "includes businesses that sell a product, provide a service, or are leasing property", and its next paragraph says "If your business will be selling, renting, or leasing tangible personal property, you must also file sales tax returns". Neither page says real estate. "Leasing of property within the Town of Firestone" may reach residential landlords, but the pages don't settle it, and the row's "So the town's pages treat leasing property in Firestone as needing a business license" reads as settled.
- The cautious course (get the license or the town's written answer) is right and stays.
- **Fix:** replace "So the town's pages treat leasing property in Firestone as needing a business license, whether or not you live in the town. The licensing chapter itself (chapter 5.04) is on Municode, and the pages don't say whether leasing your own home or a single rental is covered or exempt;" with "So the town's pages list leasing property in Firestone among the businesses that need a license, whether or not you're based in the town. They don't say whether "property" includes a rental home or means goods (the Business Related Licenses page's next paragraph speaks of "selling, renting, or leasing tangible personal property"), and the licensing chapter itself (chapter 5.04) is on Municode, so the pages don't settle whether leasing your own home or a single rental is covered or exempt;". In the notes, add to drafting call (2): "the Business Related Licenses page's next paragraph speaks of leasing tangible personal property; 'property' is left open (check round 1, m3)."

**m4. Business license: a research word in the bodyText** (`edu-business-license-firestone`).

- "The penalty for operating without a license is in the code, unread." is a team note.
- **Fix:** replace it with "Chapter 5.04 may set its own penalty for operating without a license; check it on Municode."

**m5. Household: "people who aren't related" is narrower than the code's words, and the title can be misread** (`edu-household-definition-firestone`).

- The definition cuts off at "four (4) or more persons who are not within the second degree of kinship". People related more distantly than the second degree, such as cousins, count too. The body's "The code's cut-off applies only to people who aren't related" misstates who is counted.
- The title's "Leaves Out Four or More Unrelated People, Which State Law Bars" can be read as state law barring four unrelated people.
- **Fix:**
  1. Replace "The code's cut-off applies only to people who aren't related, so it limits occupancy based on family relationship" with "The code's cut-off applies only to people who aren't related within the second degree of kinship, so it limits occupancy based on family relationship".
  2. Title: "The Development Code's Family Definition Leaves Out Four or More People Not Closely Related; State Law Bars Limits Based on Family Relationship; Renting Rooms Isn't a Listed Use".

**m6. Short stays: the title says "Owner-Occupied", and "Public Accommodation" needs one clause** (`edu-short-term-rental-firestone`; this answers the drafter's question 2).

- **Question 2.** The row states Table 3-1 and 16.3.1(C), (D) fairly and doesn't say short stays are banned outright. A bed and breakfast is "occupied by the operator", not the owner; the title says "Owner-Occupied". Quoting "Public Accommodation" as printed is right, but the reader then meets a table with no such category.
- **Fix:**
  1. Title: change "Owner-Occupied Bed and Breakfasts" to "Operator-Occupied Bed and Breakfasts".
  2. After "(Firestone Development Code section 16.11.3)." at the end of the first bullet add: "The table of permitted uses has no "Public Accommodation" category; its nearest is Visitor Accommodation."

**m7. Accessory dwelling unit: the wrong page name** (`edu-accessory-dwelling-firestone`).

- The quoted sentence is on the Development Code page (/175), as the citation says, not a "Planning page".
- **Fix:** change "The town's Planning page says" to "The town's Development Code page says".

**m8. Pets: the code's limit counts all pets over four months, not just dogs and cats** (`edu-pets-firestone`; part of the drafter's question 4).

- 16.3.3(G)(6) caps "four (4) animals over four (4) months of age" of any household pet except tropical fish, small rodents and small birds. The title ("Four Dogs and Cats") and the lease course ("cap dogs and cats over four months old at four in all") follow the page's narrower summary; a household with four dogs and a ferret meets the lease and breaks the code.
- The bullet's "farm animals such as turkeys, goats, sheep, cows and pigs aren't household pets" drops the code's naming of "potbelly pigs" among household pets; the page lists "hogs" among animals not permitted.
- **Question 4.** "Plan on four" hens is the right cautious course, with both figures stated as each source states them. Clean.
- **Fix:**
  1. Title: "Pets: No More Than Four Animals Over Four Months per Home, Yearly Dog and Cat Licenses, and a Permit Before Keeping Chicken Hens".
  2. Replace "farm animals such as turkeys, goats, sheep, cows and pigs aren't household pets" with "farm animals such as turkeys, goats, sheep, cows and pigs aren't household pets, though the code names potbelly pigs among household pets".
  3. Replace "In the lease, cap dogs and cats over four months old at four in all," with "In the lease, cap pets over four months old at four in all (dogs and cats included; tropical fish, small rodents and small birds aside),".

**m9. Landscaping: the section's applicability is dropped** (`edu-landscape-maintenance-firestone`; part of the drafter's question 5).

- **Question 5.** 16.6.4(F)(8) is the right cite (F is "General Landscaping Requirements and Standards" in 16.6.4; the right-of-way sentence is (8)(d)). The drought paragraph's dating is fair.
- 16.6.4(B) applies the section to new development, expansions and changes of use, and (B)(4)(b) holds "Individual single-family and duplex dwelling units on separate lots" to F.8 and F.9 (among others) and exempts them from the rest. The row states the duty with no word on this.
- **Fix:** after "(section 16.6.4(F)(9))." add: "The landscaping section applies to new development, expansions and changes of use, and it names individual single-family and duplex homes among those held to these maintenance rules (section 16.6.4(B)); treat the rule as applying to your rental." Add 16.6.4(B) to the FDC 16.6.4 citation line and its note.

**m10. Landscaping: the nuisance-notice paragraph needs its premise** (`edu-landscape-maintenance-firestone`).

- 31-15-401(1)(c) covers "a nuisance committed on the property by a tenant in lawful possession". F.9 sends enforcement "pursuant to the municipal code" (unread), and nothing read calls neglected landscaping a nuisance. Delta's snow row dropped the paragraph for the same gap (check-delta r1, m12). Here the town's Community Services & Code Enforcement page says its codes "are designed to address nuisances", which supports keeping it if it's stated conditionally.
- **Fix:** replace "Colorado law says a town may hold you liable for a nuisance your tenant in lawful possession commits on the property only if it notifies both you and the tenant before imposing a fine or other liability (C.R.S. 31-15-401(1)(c))." with "The code leaves enforcement of this rule to the Municipal Code, and the town's code enforcement page says its codes are designed to address nuisances. Where the town treats a condition as a nuisance, Colorado law lets it hold you liable for a nuisance your tenant in lawful possession commits on the property only if it notifies both you and the tenant before imposing a fine or other liability (C.R.S. 31-15-401(1)(c))." Add a READ citation: "Town of Firestone, Community Services & Code Enforcement page, https://www.firestoneco.gov/710/Community-Services-Code-Enforcement, read 2026-12-14" (note: "Officers enforce municipal codes 'designed to address nuisances'; works with residents, tenants, landlords.").

**m11. Town water: the lien sentence reaches further than the parent row and the statutes read** (`edu-town-water-billing-firestone`; the brief's lien-statute check).

- The row says Colorado's entry "explains how unpaid town and district charges can become a lien". The parent covers special districts (perpetual lien) and a city or town sewerage system and county systems (certified and collected like taxes; 31-35-617, 708). Firestone bills water and stormwater, not sewer. No statute read makes a statutory town's water or stormwater charges a lien; 31-35-402(1)(f) lets the town charge owner or occupant but creates no lien, and 31-20-105 lets a town certify delinquent charges to the county treasurer only "if by ordinance it so elects". Title 13 is unread.
- **Fix:** replace "and Colorado's entry on utility liens explains how unpaid town and district charges can become a lien on the property whoever ran them up. The town's own billing and lien sections (Title 13) are on Municode." with "and Colorado's entry on utility liens explains how unpaid sewer charges, such as a sanitation district's, become a lien on the property whoever ran them up. Whether the town's own water and stormwater charges can become a lien depends on its code (Title 13, on Municode); a town may also have delinquent charges certified to the county treasurer and collected like taxes if its ordinance so elects (C.R.S. 31-20-105)." Add a READ citation: "C.R.S. 31-20-105 (2026), read in the saved 2026 C.R.S. title 31" (note: "Town may certify delinquent charges to the county treasurer if by ordinance it so elects."). In the notes, add to drafting call (2): "31-35-402(1)(f) creates no lien; 31-20-105 needs an ordinance (check round 1, m11)."

**m12. Registered offenders: the owner's exposure sentence is a little wider than 16.10** (`edu-sex-offender-residency-firestone`; this answers the drafter's question 7).

- 16.10.1(B) says "No person shall develop or use any land, building, or structure ... in violation of this FDC", and 16.10.3 lists violations. Nothing in 16.10 says an "order to correct" is served on the owner; the revocation notice ((A)(2)) and the abatement final warning ((A)(6)) go to the owner of record. The row's "an order to correct one may be served on the owner" is a gloss.
- **Fix:** replace "But the chapter is in the Development Code, under which using land in violation of the code is a violation and an order to correct one may be served on the owner (sections 16.10.1(B), 16.10.3, 16.10.4)." with "But the chapter is in the Development Code, which says no person shall use any land or building in violation of the code (sections 16.10.1(B), 16.10.3) and gives the town the remedies below; the code doesn't say whether renting to a registrant makes the owner a violator, and its abatement notices go to the owner of record (section 16.10.4(A)(6))."

**m13. Four Development Code rows don't say to check the current code, and the maintenance code row checks only the penalty** (`edu-household-definition-firestone`, `edu-short-term-rental-firestone`, `edu-accessory-dwelling-firestone`, `edu-sex-offender-residency-firestone`, `edu-property-maintenance-code-firestone`).

- The FDC as posted runs through Ordinance No. 1022 (16.1.2); later amendments are unread. Rows 1, 2, 7 and 8 end with the Municode line; these four have nothing.
- **Fix:**
  1. At the end of each of the four FDC rows add: "The Development Code is Title 16 of the Firestone Municipal Code; the town posts it as its own PDF (September 2025), and the codified title is on Municode, so check the current sections there."
  2. In `edu-property-maintenance-code-firestone`, change the last sentence "Check the current section on Municode." to "Check the current chapter 15.18 and section 1.16.010 on Municode."

**m14. The notes and the log call Erie's rows VERIFIED; all nine are NEEDS_REVIEW** (`edu-property-maintenance-code-firestone`, decision log).

- `edu-property-maintenance-code-erie` and `edu-pets-erie` are NEEDS_REVIEW, and Avon's row doesn't carry the habitability paragraph (only Superior's and Erie's do, both NEEDS_REVIEW). I read the paragraph against 38-12-503 and 505(4)(l)'s pointer myself: it is right, so nothing changes in the body.
- **Fix:** in the row's notes, replace "the habitability paragraph is reused word for word from the VERIFIED Erie and Avon rows" with "the habitability paragraph is the Erie and Superior rows' (both NEEDS_REVIEW), read against 38-12-503 in check round 1". At the merge, correct the log's "Wording reused from VERIFIED rows" line the same way for the habitability paragraph and the pets lease-course sentences.

**m15. Gap: the Snow Removal page states a 24-hour sidewalk rule, though the log says none was found** (new row).

- The Snow Removal page (`txt/190_Snow-Removal.txt`, line 118; saved and hashed): "Once the snowstorm has ended, residents have 24 hours to clear their sidewalks to ensure safe passage, according to the Firestone Municipal Code", linked to 12.28.140 on Municode. It also asks residents to shovel snow onto their property rather than into the street, and says vehicles on priority snow routes may be ticketed and towed (10.10.040, as linked).
- The log's "Not drafted" says "no owner sidewalk duty found on the site". The page names residents, not owners, but the duty reaches every rental with a sidewalk.
- **Fix:** add a row `edu-sidewalk-snow-firestone` (Rules & Regulations; REQUIRED; topic_key and parent `snow-removal`; ADDS; LANDLORD_EDUCATION; NEEDS_REVIEW, inactive; jurisdiction 0826600), title "Residents Clear Sidewalks Within 24 Hours After a Snowstorm Ends", bodyText:
  "The town's Snow Removal page says: "Once the snowstorm has ended, residents have 24 hours to clear their sidewalks to ensure safe passage, according to the Firestone Municipal Code." It asks residents to shovel snow from walks and drives onto their property rather than into the street, and says vehicles that are stranded, abandoned or parked on priority snow routes may be ticketed and towed.

  The page is the town's summary and names residents, not owners; the code section behind it (section 12.28.140, as the page links it) is on Municode, so check whom it holds responsible. Say in the lease whether you or the tenant clears the sidewalks and how soon after a snowfall, and if it's the tenant, check that it gets done within 24 hours after the storm ends. The town's Development Code also counts the adjoining sidewalk in the landscaping its owners and tenants must maintain (see the town's entry on landscaping)."
  Citations: READ "Town of Firestone, Snow Removal page, https://www.firestoneco.gov/190/Snow-Removal, read 2026-12-14" (note: "Residents clear sidewalks within 24 hours after the storm ends (links 12.28.140); snow onto the property; snow-route towing (links 10.10.040)."); LEAD "Firestone Municipal Code sections 12.28.140 and 10.10.040, https://library.municode.com/co/firestone/codes/municipal_code (Municode; not requested, known Cloudflare block)" (note: "Unread: who is responsible, ice, penalties."). No 31-15-401(1)(c) paragraph (nothing read calls an uncleared sidewalk a nuisance; check-delta r1, m12). In the log, drop "snow" from "Not drafted" and record the row.

## Drafter's questions

1. **29-2-105(1)(d)(I).** Applied rightly: 39-26-704 isn't among the express-inclusion exemptions ((A) to (U)), so it carries into a statutory town's tax; 39-26-704(3)(b) reaches the same result on its own. Fix the paraphrase (m2). The lodging tax's reach to whole homes is fairly left open; fix the 30-day line and "register" (m1).
2. **Short stays.** Fair, not banned outright. Fix the title's "Owner-Occupied" and add one clause on "Public Accommodation" (m6).
3. **Boarding house.** Yes: the definition (three to twenty persons, by prearrangement, a week or longer, compensation) is quoted exactly, the table has no row, 16.3.1(C) prohibits unlisted uses and (D) gives the Director's classification. "Get the town's classification in writing first" is the right course. Clean.
4. **Chickens.** "Plan on four" is right, with both figures said to be each source's (m8 is about the pet count, not the hens).
5. **16.6.4(F)(8).** Right cite; the drought paragraph's dating is fair. Add the applicability condition (m9) and the nuisance premise (m10).
6. **"The account, and its deposit, stay with the owner."** A fair reading, said as a reading: the Utility Billing page sends renters to the contact form, the application sends renters away, and the New Payment Platform page adds "Property managers will typically serve as the Account Owner for each property account" and invites tenants "as Guests or Oversight users". Optional: cite that sentence in the bullet. Clean.
7. **Owner's exposure.** Slightly wider than 16.10 (m12).
8. **Wording flips.** No may/must flip and no and/or change in any quote. Dropped conditions: m2 (calendar year, the list of places), m9 (the section's applicability), m1 (the exactly-30-day difference). Narrowed: m5 ("aren't related" for "not within the second degree of kinship"), m8 (four dogs and cats for four animals). Changed term: m6 (owner for operator).

## Gaps searched

- **Sidewalk snow:** m15.
- **State ADU law:** S1.
- **Other hits read:** the Taxes, Licensing & Permitting page's Firestone City Centre and American Furniture Warehouse rates (businesses only, not rentals); the Extended-Stay Lodgings definition (a hotel or motel type, no table row; covered by row 4's route); the group home definitions that use "Family" (noted by the drafter; no change); the Forestry page's Tree Protection Ordinance (unread, Municode; not a lease duty on what was read). I agree with the rest of the "Not drafted" list. No rent rule, rental license or inspection, or tenant-protection text in the corpus.

## Closing test

- **Can close after their fixes and a clean round 2** (a code or ordinance read and stated with its date, or a town page, form or flyer stated as what it is, each saying to check the current code):
  - taxes on rent (m1, m2): the report, the page, DR 1003 and the statutes, with the lodging tax's reach left open and the course given
  - household (m5, m13): the posted FDC
  - short stays (m6, m13): the posted FDC
  - accessory dwelling units (S1, m7, m13): the posted FDC with the state law stated conditionally
  - pets (m8): FDC 16.3.3(G)(5), (6) as code, the pages as the town's summaries
  - landscaping (m9, m10): FDC 16.6.4 and the dated 2026 restrictions
  - town water (m11): the pages and forms as such, the lien left to the parent and the code
  - registered offenders (m12, m13): the posted FDC chapter 13
  - property maintenance code (m13, m14): Ordinance No. 1029 itself
  - new sidewalk snow row (m15): the page stated as a summary, if round 2 finds it clean
- **Must wait on Municode:**
  - Business license: chapter 5.04. Whether leasing a rental home needs the license is the row's point, and it rests only on two summary pages whose "property" is ambiguous (m3).

A round 2 is needed because of S1 and m15.
