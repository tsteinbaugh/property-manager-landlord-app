# Fort Lupton city (GEOID 0827700): independent check, round 1 (2026-12-14)

Scope: the 10 Fort Lupton rows in `local-clauses-CO.csv` (ids ending `-fort-lupton`; all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS) and their 51 lines in `citations-local-CO.csv`, as drafted in commit e35af0a, with the drafting record "Fort Lupton city: drafting (2026-12-14)". I read them against the saved corpus (`~/local-corpus-build/CO/fort-lupton/`: `raw/`, `txt/`, `ocr/`, `derived/img/`), the DR 1003 transcript and the July-December 2026 rate workbook (`~/local-corpus-build/CO/county-lodging-2026-12-02/`), the saved 2026 C.R.S. (titles 29, 31 and 39, last table-of-contents match), the parent rows (through `library.py`) and the Weld County, Firestone, Rifle and Sheridan rows. I edited no row, left status and last_checked alone, and made no web request.

**Result: 1 serious and 10 minor findings.** Every row can close after its fixes and a clean round 2; none waits on an unreachable source (the Municode sections stay LEADs, and each row already sends the landlord to Municode or the Planning Department for the current text).

## Integrity

- **Hashes.** All 57 `raw/` files in `SOURCES.txt` check out (`sha256sum -c` from `raw/`, 0 failures).
- **Page images read** (my own renders, pdftoppm 200 dpi, scratchpad, plus the drafter's PNGs viewed):
  - Article 4, Table 4-2, page 4-3: ADU filled box in A, R1, R1A, R2, R3, MH, RO (blank in P, C1, C2, DT, I1, I2); "Established Detached Houses in Non-residential" filled in C1, C2, DT, I1, I2; Detached House Small Lot in R2, R3, MH, RO, Compact Lot in R3, MH. 4.02(A)(2) on the page: "Special uses (S) subject to the review process and criteria in Section 2.07." (confirmed).
  - Article 4, Table 4-2, page 4-4: "Lodging – Short Term Rental" S in A, R1, R1A, R2, R3, RO, C1, C2, DT; blank in MH, P, I1, I2 (confirmed).
  - Article 2, Table 2-1, page 2-1: Special Use Permit (2.08): Owner, Pre-application Conference, Neighborhood meeting, Post, Publish, Mail all boxed crosses; Staff R, PC R/PH, CC D. The legend has a checked box for Required and a filled box for Authorized; the boxed cross isn't in it (confirmed). Section 2.08(C)(5) in the text says the same in words: "The Planning Commission shall hold a public hearing and shall make a recommendation to the City Council ... the City Council shall ... make the final decision".
  - Article 5, Table 5-1: interior side setbacks Rural 25', Estate 25', Large 7', Standard 5', Reduced 5', Small 4', Compact 4', Duplex 5'; Small Lot checked in R-3 and "Courtyard Pattern only" in R-2; Compact Lot checked in M-H and courtyard only in R-3; note [5] ADU also in RO (confirmed; the 4-foot primary-home side setback exists in R-2, R-3 and M-H).
- **Fee schedule pages** (pdftotext page by page): "LODGING FEES" is on PDF page 24 (printed 24; the table of contents also says 24), not page 23 (see m10); 7-136 on page 8 and the utility "turned on or off" line on page 15 (confirmed; PDF created December 4, 2026).
- **DOR workbook** (unzipped, sheets 1 and 2): FORT LUPTON 030044, WELD, Self Collected blank, City Exemptions blank, total 6.9, State 2.9, City 4 (confirmed). DR 1003 transcript: every row naming Weld County is listed and Fort Lupton isn't among them; the transcript also quotes DR 1003's own caveat that "Omitted jurisdictions may impose ... a local lodging tax", which the row's "ask the City Clerk" already covers.
- **Statutes read.** 29-2-105(1)(d)(I) (with its list (A) to (U)); 39-26-704(3)(a), (b); 29-35-402 and 403 whole; 31-35-402(1)(f) (no lien in it: confirmed); 31-20-105; 31-15-401(1)(c), (d).
- **Quote check (my own, `scratchpad/fl/qc/qc.py`):** every double-quoted passage in the 10 titles and bodies, normalized for quotes, dashes and whitespace, against `txt/`, `ocr/`, the DR 1003 transcript and C.R.S. titles 29, 31 and 39: 81 passages, all found. 12 planted near-misses kept outside the corpus (among them "a height greater than twelve (12) inches", "more than four (4) dogs and/or cats", "I understand my name will be removed from the water/sewer account", "at least 6 months of the year", "may last up to seventy-two (72) hours", "Permit is limited to 30 days at a time", "a $25 late fee", "citizens may not water from 8:00 am to 6:00 pm"): all absent.
- **`check-local.py`:** OK.
- **Parents and topics.** All 10 parent rows exist, are active and tagged CO; each topic_key matches its parent's. No row says a state row is untrue; no flag needed.
- **Research notes in bodyText.** None ("wasn't read", "not read", "corpus", "LEAD", "not requested", "Cloudflare", "scan", "OCR", "drafting", "checker", "page image", "text layer" searched in all 10 titles and bodies: 0 hits).

## Findings

### Serious

**S1. Repairs: Weld County's meth lab reporting rule stated as reaching homes in the city, while the VERIFIED county row says that isn't known** (`edu-permits-contractors-fort-lupton`).

- The row says: "Some Weld County rules reach homes in the city too: the county's septic system regulations, which cover the whole county, and its rule on reporting a suspected illegal drug laboratory to the county health department". The septic half is right (`edu-sewage-system-weld` and `edu-unpermitted-septic-vaults-weld`: section 30-1-20, "the whole county including its cities"). But `edu-meth-lab-report-weld` (VERIFIED) says of the county's rules: "They don't say whether they reach properties inside cities and towns; ask the department about a property there." The Fort Lupton row states a duty's reach wider than the source it points to, and the drafting record's "Overlap" line repeats it.
- **Fix:**
  1. Replace "Some Weld County rules reach homes in the city too: the county's septic system regulations, which cover the whole county, and its rule on reporting a suspected illegal drug laboratory to the county health department (see Weld County's entries on sewage systems, unpermitted septic systems and meth labs)." with "Weld County's septic system regulations cover the whole county, its cities included, so they reach homes in the city too (see Weld County's entries on sewage systems and unpermitted septic systems). The county's rules on reporting a suspected illegal drug laboratory to its health department don't say whether they reach homes inside cities; see Weld County's entry on meth labs, and ask the department about a home in Fort Lupton."
  2. Notes, drafting call (5): replace "which aren't limited to unincorporated land" with "the septic rows cover the whole county, cities included (section 30-1-20); the meth lab row says the county rules don't say whether they reach cities, so it is pointed to as an open question (check round 1, S1)".
  3. At sync, in the drafting record's "Overlap" line, replace "and on reporting a suspected meth lab to the county health department reach homes in Fort Lupton as written" with "reach homes in Fort Lupton as written; the county's meth lab reporting row says its rules don't say whether they reach cities".

### Minor

**m1. Short-term rentals: a standard dropped, and "dwelling unit" for "dwelling"** (`edu-short-term-rental-fort-lupton`; drafter's question 3).

- Section 4.04(C) opens "it shall meet the following standards", and (6) is one of them: "No traffic, services, or deliveries shall be generated by the home occupation that is abnormal to a residential neighborhood." Its "home occupation" is a copy slip, but it is printed as a standard for the use; dropping it narrows the list. Section 11.02's sentence is "A dwelling is owned by the resident or leased or rented on a monthly basis or longer"; the row puts the quote after "A dwelling unit".
- **Fix:**
  1. Replace "A dwelling unit \"is owned by the resident" with "A dwelling \"is owned by the resident".
  2. Replace "and the outside can't be changed in a way that alters its residential character (section 4.04(C)(4), (5))." with "the outside can't be changed in a way that alters its residential character, and no traffic, services or deliveries abnormal to a residential neighborhood may be generated (section 4.04(C)(4) to (6); the last speaks of \"the home occupation\")."
  3. Replace "(Table 2-1; section 2.08)" with "(Table 2-1; section 2.08(C)(5))".
  4. Notes, drafting call (4): replace "4.04(C)(6) speaks of 'the home occupation' (a copy slip from 4.03(C)) and isn't used" with "4.04(C)(6) speaks of 'the home occupation' (a copy slip from 4.03(C)); stated with that word noted, since it is printed as a standard (check round 1, m1)".
- Question 3: "So a home no one lives in can't be a short-term rental" is a fair reading: 4.04(C) applies its standards wherever the use is allowed, and (1) requires the building to be an occupant's principal residence with the occupant in residence at least 9 months. The tenant-as-occupant case is covered by the "When your tenant is the host" bullet. The special use permit steps are fairly drawn from Table 2-1 (the row doesn't call each one "required"), and 2.08(C)(5) states the hearing and the Council's decision in words. Citing 2.08 is right: 4.02(A)(2)'s "Section 2.07" is Alternative Compliance by the article's own contents and Table 2-1, and 2.08(A) says the process applies "to uses identified as special uses ... by the Use Table in Section 4.02". (2.08(A) also says special use permits "may be initiated by the property owner", while 4.04(C)(3) makes the resident occupant the applicant with the owner's notarized authorization; the row follows the specific rule, which is the right course.)

**m2. ADU, the city's standards: three conditions dropped** (`edu-accessory-dwelling-fort-lupton`).

- 4.03(B)(1)(e) and (f) set the 100 percent cap "For a detached or attached ADU"; the row applies it to every unit, including one inside the main building, for which the section sets no size limit. 4.03(B)(3)(b) allows the path to the main building's access point only "If there is no adjacent public sidewalk or alley". 4.03(B)(3)(f) allows the two on-street spots only "if said on-street parking spots are not already counted and required to meet minimum parking requirements for the principal dwelling unit".
- **Fix:**
  1. Replace "- **Size.** On a lot under 40,000 square feet, and on one from 40,000 square feet to 5 acres," with "- **Size.** For a detached or attached unit, on a lot under 40,000 square feet, and on one from 40,000 square feet to 5 acres,".
  2. Replace "on 5 acres or more there is no size limit." with "on 5 acres or more there is no size limit. The section's size limits speak only of detached and attached units."
  3. Replace "A three-foot pedestrian path to the sidewalk, alley or main building's access point;" with "A three-foot pedestrian path to the adjacent public sidewalk or alley or, where there is neither, to the main building's public access point;".
  4. Replace "though up to two on-street spots may be identified for it (section 4.03(B)(3)(f))." with "though up to two on-street spots may be identified for it if they aren't already counted toward the main home's required parking (section 4.03(B)(3)(f))."

**m3. ADU, state law: 402(5) and 402(18)(c), (d) not as the statute words them; the three-of-six rule named too narrowly; the garage bar left out** (`edu-accessory-dwelling-fort-lupton`; drafter's question 4).

- 402(5)(a)(II) excludes "a public hearing, a recommendation, or a decision by an elected or appointed public body or a hearing officer", and (5)(a)(I) makes staff the decision makers "based solely on" objective standards. 402(18)(c) compares the ADU's side setbacks with those "required for a primary dwelling unit in the same zoning district", not "the main home's"; (d) speaks of the rear setback "required for other accessory building types in the same zoning district". On the three-of-six rule, color palette, roof pitch, window dimensions and height are plausibly "architectural style"; the VERIFIED Rifle row names its design-feature rule as a possible "more restrictive architectural style or building material", and a landlord can meet the rule here with no material match at all, so naming only the two material items is narrower than a fair reading. The garage bar (4.03(B)(1)(d)) doesn't require a new space in words, but converting a garage the main home needs for parking would require replacing that space, which is the kind of new space 403(2)(a) bars; like the other items it belongs on the "may not hold" list.
- The setback point itself is right under 402(18)(c), once worded by district: in R-2, R-3 and M-H a primary detached house on a small or compact lot needs only a 4-foot interior side setback (Table 5-1), so the ADU's flat 5 feet is larger than the side setback "required for a primary dwelling unit in the same zoning district" there. The size cap fits 402(18)(b) (750 always allowed) and 403(3)(c). The 35-foot height and the pre-application meeting "unless waived" don't fall under 402(18) or 403(2) (a meeting isn't a hearing or a decision by a body).
- **Fix:**
  1. Replace "through an administrative approval process, one that decides on objective standards without a public hearing or a decision by an elected or appointed body (402(5); 403(1))." with "through an administrative approval process, in which staff decide based solely on objective standards, without a public hearing, a recommendation, or a decision by an elected or appointed public body or a hearing officer (402(5); 403(1))."
  2. Replace "side setbacks larger than the main home's, or a rear setback larger than the greater of other accessory buildings' or five feet (402(18)(a), (c), (d));" with "side setbacks larger than those required for a primary dwelling unit in the same zoning district, or a rear setback larger than the greater of the one required for other accessory building types in the same zoning district or five feet (402(18)(a), (c), (d));".
  3. Replace "the three-of-six rule's roof material and façade materials may count as a more restrictive building material where the district's other homes have no such rule (402(18)(a));" with "the rule that the unit match the main home in three of six ways may count as a more restrictive architectural style or building material (402(18)(a));".
  4. Replace "the ADU's 5-foot side setback is larger than the 4-foot side setback for small-lot and compact-lot detached houses (Table 5-1; 402(18)(c)); and Table 7-4's one parking space per unit." with "the ADU's 5-foot side setback is larger than the 4-foot side setback the same districts require for small-lot and compact-lot detached houses (Table 5-1; 402(18)(c)); Table 7-4's one parking space per unit; and the bar on converting a garage the main home needs for its required parking, which would call for a new space to replace it (403(2)(a))."
  5. Notes: replace drafting calls (2) and (4) with "(2) the three-of-six rule is named as a whole as one that 'may count' as a more restrictive architectural style or building material, as in the VERIFIED Rifle row (check round 1, m3); (4) the garage-conversion bar is listed as one that may not hold, since converting a garage the main home needs for parking would require a replacement space (check round 1, m3)".

**m4. The 31-15-401(1)(c) paragraph: a dangling "that title" and a leftover "Either way"** (`edu-junk-nuisance-fort-lupton`, `edu-parking-vehicles-fort-lupton`; drafter's question 6).

- The paragraph cites "C.R.S. 31-15-401(1)(c)" without naming title 31, so "that title" has nothing to point to; "Either way" belongs to the home-rule wording ("is for the courts. Either way, ..."), and a statutory city has no second way. The substance is accurate: a statutory city's powers come from state statute, chiefly title 31, and 31-15-401(1)(c) is among them. Both rows add the paragraph only where the city's quoted code calls the matter a nuisance (7-31 "shall constitute a nuisance"; 7-36(h) "are nuisances"); the weeds row rightly leaves it out (7-81 says "unlawful").
- **Fix (both rows):** replace "Fort Lupton is a statutory city, whose powers come from that title of state law. Either way, act on any notice at once," with "Fort Lupton is a statutory city, so its powers come from state law, including title 31 of the Colorado Revised Statutes, where this section is. Act on any notice at once,".

**m5. The enforcement paragraph drops the condition on an immediate citation** (`edu-weeds-irrigation-fort-lupton`, `edu-junk-nuisance-fort-lupton`, `edu-parking-vehicles-fort-lupton`).

- The page: "this is at the officer's discretion, and the violator may be issued a citation immediately if the situation dictates immediate action to be necessary." The rows say only "though a citation may issue at once".
- **Fix (all three rows):** replace "\"the violator is normally given a period of time to correct the problem, usually seven days\", though a citation may issue at once," with "\"the violator is normally given a period of time to correct the problem, usually seven days\", though at the officer's discretion a citation may issue at once \"if the situation dictates immediate action to be necessary\",".

**m6. Parking: 8-52(d)'s lien sentence cut short** (`edu-parking-vehicles-fort-lupton`; drafter's question 1).

- The code: towed vehicles "shall have a lien upon them by the City or by the tow company for towing and storage charges and shall be held until paid, or sold if charges are not paid within thirty (30) days." The sale after 30 days is the consequence a tenant or landlord most needs.
- **Fix:** replace "with a lien for towing and storage (section 8-52(d))." with "and towed vehicles carry a lien for towing and storage charges and are \"held until paid, or sold if charges are not paid within thirty (30) days\" (section 8-52(d))."

**m7. Pets: the barking rule narrowed to one dog barking alone, and the summons condition shortened** (`edu-pets-fort-lupton`).

- 7-161(a) makes it unlawful "to keep a dog which, individually or in combination with another dog or dogs, makes noise by barking, howling, whining, yelping or other utterance"; (b) bars both a summons and a conviction without "at least two (2) or more complaining witnesses from separate households who shall have signed such complaint".
- **Fix:** replace "A dog may not bark, howl or whine so as to be plainly audible beyond the premises" with "No one may keep a dog that, alone or together with other dogs, barks, howls, whines, yelps or makes other noise plainly audible beyond the premises", and replace "a summons needs complaints from at least two separate households" with "a summons or conviction needs signed complaints from at least two separate households".
- Question 7: "every dog and cat" isn't wider than the pages. The Animal Control page says "Any dog, cat, or other animal harbored within the city is required to have and display a current Rabies Vaccination Tag and City Animal License"; the Dog Licensing page speaks only of dogs but doesn't narrow the other page; the fee schedule's "License and Registration (7-136) No Cost per animal" is per animal. The title is narrower than the Animal Control page, and the body quotes the page and names it. No change.

**m8. Home business: the sign's placement dropped** (`edu-home-occupation-fort-lupton`).

- 4.03(C)(9): "Signs shall be limited to 1 non-illuminated sign, no more than 2 square feet, and within at least 10 feet of the primary entrance."
- **Fix:** replace "and one unlit sign of no more than 2 square feet" with "and one unlit sign of no more than 2 square feet, \"within at least 10 feet of the primary entrance\"".

**m9. Sprinkler systems: who tests the device dropped** (`edu-weeds-irrigation-fort-lupton`).

- The Residential Users page: "A certified cross connection control technician must test the approved device and have test results submitted to Aqua Backflow." The row's yearly-test advice needs the "certified technician" part to be followed.
- **Fix:** replace "approved, inspected and tested before the system is turned on, and \"tested annually thereafter\", with results sent to Aqua Backflow;" with "approved, inspected and tested by a certified cross connection control technician before the system is turned on, and \"tested annually thereafter\", with results sent to Aqua Backflow;".

**m10. Citations: one wrong page, two sources without a line** (`edu-sales-tax-fort-lupton`, `edu-pets-fort-lupton`, `edu-permits-contractors-fort-lupton`).

- The Lodging Fees table is on page 24 of the 2026 Fee Schedule, not 23. The pets row cites the Code Enforcement page for the chicken and bee permits (sections 7-165, 7-182, $30) but has no line for it. The repairs row's SAFEbuilt sentence comes from the Building Department page, which has no line.
- **Fix:**
  1. In the citation line "City of Fort Lupton, Fee Schedule (PDF created December 4, 2026), page 23, Lodging Fees, ..." change "page 23" to "page 24"; in the row's notes change "page 23 'LODGING FEES'" to "page 24 'LODGING FEES'".
  2. Add `edu-pets-fort-lupton,LANDLORD_EDUCATION,0827700,"City of Fort Lupton, Code Enforcement page, https://www.fortluptonco.gov/422/Code-Enforcement, read 2026-12-14",READ,NEEDS_REVIEW,,2026-12-14,,"Backyard Chicken Permit (Sec. 7-165) and Backyard Bees Permit (Sec. 7-182), $30.00 application fee each."`
  3. Add `edu-permits-contractors-fort-lupton,LANDLORD_EDUCATION,0827700,"City of Fort Lupton, Building Department page, https://www.fortluptonco.gov/208/Building-Department, read 2026-12-14",READ,NEEDS_REVIEW,,2026-12-14,,"'The City of Fort Lupton partners with SAFEbuilt to provide comprehensive building inspections and plan review services.'"`

## Drafter's questions

1. **Code via city pages (Q1):** fair. Each row names the page as the one quoting the code, gives the section numbers, and points to Municode for the current text (the city's own Municipal Code page says its online version is "for reference only" and newer ordinances are on Municode or with the City Clerk). A page's verbatim quotation can carry a VERIFIED row on that footing, as the Firestone and Sheridan pattern does. 7-81's "or in any manner that would constitute a fire hazard" is kept; 8-52(d)'s towing sentence is kept, its lien sentence now whole (m6).
2. **Taxes (Q2):** right. Fort Lupton's tax is state-collected (workbook, Taxes page), so it is a statutory city's article 2 tax and 29-2-105(1)(d)(I) applies: part 7 exemptions carry in except the express-inclusion list (A) to (U), which doesn't include 39-26-704(3); 704(3)(b) adds the same result for local taxes based on the state's. The "Lodging Fees" sentence is no wider than the fee schedule (amounts, rooms, "Section 6-184", nothing on what the fee is for); only the page number needs fixing (m10).
3. **Short-term rentals (Q3):** see m1.
4. **ADU (Q4):** see m2 and m3. The four "may not hold" items are fair; the three-of-six rule should be named whole, and the garage bar added; 402(18)(c) does cover the setback point when worded by district; the size cap rightly fits 403(3)(c).
5. **Water (Q5):** the lien sentence is no wider than the statutes (402(1)(f) gives no lien; 31-20-105 allows certification only by ordinance), and the row reports the city's November 15 procedure as the page's without saying the city has adopted such an ordinance or that the balance is a lien. No change. The title's "Stays in the Owner's Name" rests on the affidavit ("my name will not be removed from the water/sewer account") and the Utility Billing page's owner-only access; fair.
6. **Statutory city sentence (Q6):** accurate in substance; worded in m4.
7. **"Every dog and cat" (Q7):** see m7; no change.
8. **Wording flips (Q8):** no may/must flip and no and/or change in a quote ("and/or" in 7-161(a) given as "or" is fair: any one period suffices). Dropped conditions: the immediate citation's condition (m5), the size limits' "detached or attached", the path's "if there is no sidewalk or alley" and the on-street spots' condition (m2), 8-52(d)'s hold-and-sale (m6), 7-161's dogs in combination and signed complaints (m7), the sign's placement (m8), the certified technician (m9), 4.04(C)(6) (m1). Wider than the source: the meth lab rule's reach (S1).

## Checked and agreed, no change

- Sales tax row: every figure (4 + 2.9 = 6.9; the four parts and their terms: CPR through December 2041, street through December 2031, water renewed for 20 years from January 1, 2027, General Fund 2 percent); "Weld County does not have a sales tax"; the DOR table; DR 1003's county and city lists.
- Water row: base fees ($34.65, $16.60, $21.40, $3.80), the $15 late fee in both wordings, the turn-on charge, "whether water is turned on or off", the affidavit's choices and oath, the November 15 procedure, word for word.
- Weeds row: 7-81 whole; the duty reaching owner, lessee, occupant or person in control; watering hours and waiver; 31-15-401(1)(d) rightly not stated.
- Junk row: 7-31 whole with its zoning exception; Clean-Up Days.
- Parking row: 7-36(h) and its abatement choices; the RV permit's 14 days, four a year, "May be increased based on circumstances", registration, placement and the owner's certification; Resolution 2014-R029, $50.
- Pets row: 7-158 whole with its litter and facility exceptions; 7-147(a); the Animal Control page; no number limit stated as a limit on whom you may rent to.
- Home business row: 4.03(C)(1) to (8) and (10); the certification and license as the pages name them.
- Repairs row: the code list and "has been approved" as the page states it, AM 2025-192 described as the page describes it; the permit list (the page's own "not intended to be all-inclusive" is reflected by "among items"); R105.2.1 and IBC 109.4 as the page quotes them; contractor licensing and state certification; the HOA paragraph.
- Development Code penalty paragraph (rows 2, 3, 9) against 1.04(B), (C); the Development Code page's "Municode will not have the most recent amendments" line; "Chapter 16" from the articles' footers.
- "Not drafted" list: agreed. I found no rental license, registration, household cap or occupancy limit on any city page or in Articles 1, 2, 4, 5, 7, 10 and 11.

## Closing test

- **Can close after their fixes and a clean round 2** (each source read on its page, text layer or page image, stated as what it is, and pointing the landlord to Municode or the Planning Department for the current text):
  - sales tax (m10); short-term rentals (m1); ADU (m2, m3); water billing (no change); weeds and irrigation (m5, m9); junk (m4, m5); parking (m4, m5, m6); pets (m7, m10); home business (m8); permits and contractors (S1, m10).
- **Must wait:** none.

A round 2 is needed because round 1 isn't clean.
