# Eagle town (GEOID 0822200): independent check, round 1 (2026-12-18)

Scope: the 15 Eagle town rows in `local-clauses-CO.csv` (all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS) and their 52 lines in `citations-local-CO.csv` (lines 5542 to 5593: 48 READ, 4 LEAD). I read the drafting record ("Eagle town: drafting (2026-12-18)" and "Eagle town: Municode read in Taylor's local Chrome; rows added and filled in (2026-12-18)" in the decision log). I did not draft these rows. I read them against:

- the town's pages and documents (`~/local-corpus-build/CO/eagle/txt/`, `ocr/`, `raw/`), and the nine saved Municode files (`chrome/`, Supplement 15);
- a page image I rendered and viewed myself (scratchpad): Ordinance No. 06-2020 page 5 (5.17.140(A): "a "Non criminal offense"" struck through, "civil infractions" inserted in italics);
- the DOR rate workbook (Eagle rows read with `lake-county/tools/xlsx-rows.py`) and the DR 1003 transcript (`../county-lodging-2026-12-02/`);
- the saved 2026 C.R.S.: 18-18-406(3)(a)(II); 30-11-107.5(1); 31-15-401(1)(c); 38-20-116 (for S1); 39-26-704(3)(a), (b);
- the parent rows (through `library.py join` to the scratchpad), the VERIFIED Fruita, Arvada, Centennial and Broomfield rows for reused wording, and the state rows `abandoned-property-co` and `edu-abandoned-property-co`.

I edited no row and made no web or browser request.

**Result: 3 serious and 11 minor findings.** No row states a figure the sources contradict, but one row gives move-out advice that runs against the state rows on belongings a tenant leaves behind (S1), and four rows rest on texts whose controlling or current version wasn't read (S2, S3), so they can't close as they stand.

- **Quotes:** all exact. 109 double-quoted passages in titles and bodies, 1 miss, a false one (the wildlife ordinance's text layer splits "lim ited"; read by eye at `txt/ord-02-2025-wildlife.txt` line 229).
- **Rows with no finding:** deed-restricted rentals, trees, pets. Every other row needs a fix.
- **Closing:** the 11 rows outside S2 and S3 can close after their fixes and a clean round 2. The four rows in S2 and S3 need a source read first: the RETA agreements are on the town's own site (shell); Title 4, Chapter 5.17 and Chapter 8.14 need Municode.

## Integrity

- **Hashes.** `SOURCES.txt` lists 82 files: the 73 in `raw/` and the 9 in `chrome/`. All 82 match (`sha256sum -c`, 0 bad). `chrome-raw/` isn't hashed; it's the unaltered tool output the `chrome/` files came from.
- **Quote check (my own, `scratchpad/eg/qc/qc.py`, `python3 -I`):**
  - **Method:** every double-quoted passage of 12 characters or more in the 15 titles and bodies, paired in order, split at ellipses. Whitespace, case, quote marks, dashes and spacing around punctuation were normalized. Searched in `txt/`, `ocr/`, `chrome/`, the parking page's raw HTML, the DR 1003 transcript and C.R.S. titles 18, 29, 30, 31, 38 and 39.
  - **Result:** 109 passages, 1 false miss (above).
  - **Citation notes:** 1 miss among the single-quoted passages, the 704(3)(b) passage, split by a page header in title 39 (the drafter recorded it). I read the passage at title 39 line 72855.
  - **Near-misses:** I planted 12, kept outside the corpus (5 percent sales tax, 28 days, "every tenant of an occupied residential unit", ten-foot clear space, 30 days after the tree notice, 48 hours' notice, Class B building offense, $500 habitual minimum, 9:00 a.m., two weeks for leaks, 7:00am set-out, 25-year RETA). All 12 were absent, and 3 true controls were found.
- **`check-local.py`:** `check-local: OK`.
- **Parents and topics.** All 12 parents exist, are active and VERIFIED, and are tagged CO. Each row's topic_key matches its parent's. The rule types follow the VERIFIED precedents for each topic:
  - rent-tax: REQUIRED/CONDITIONAL in 57 rows; Avon's transfer row is CONDITIONAL.
  - utility lien: REQUIRED in 36.
  - landscaping: REQUIRED in 57.
  - recycling-notice: REQUIRED in 33.
  - cannabis: CONSTRAINED in 26.
  - rent-control: CONDITIONAL/CONSTRAINED in 18.
  - parking: CONSTRAINED in 7.
  - landlord-maintenance: REQUIRED in 66.
  - nuisance: REQUIRED in 35.
  - pet-policy: CONSTRAINED in 46.
  - disturbance: PROHIBITED in 14.
  - sublet-assign: CONDITIONAL/CONSTRAINED in 9.
- **Research notes in bodyText.** I searched for "LEAD", "OCR", "transcript", "scan", "silent", "doesn't say", "not stated", "drafting", "checker", "research", "Chrome", "not read" and similar. There was one hit, a false one ("Leads to a Shut-Off"). The Municode footers are the established pattern (118 VERIFIED rows name Municode in bodyText). No row states silence.
- **DOR workbook (confirmed):** sheet 1 row 100 and sheet 2 row 329 read EAGLE, 440022, Self Collected column blank, City Exemptions blank, total 9.4: State 2.9, County 1, City 4.5, MTS 0.5, RTA 0.5. Sheet 3 says the MTS exemptions "apply to Eagle County", so reading MTS as the county's share is right. DR 1003 line 30: "Eagle County | Unincorporated Eagle County and the town of Gypsum | 4% | -".

## Answers to the drafter's questions

### Drafting session

1. **Row 1, lodging exemption from the report alone:** moot. 5.05.020 and 5.05.040(C) are now read, and the row quotes them. Naming the FAQ's different penalty wording is right while 5.05.100 on is unread.
2. **Row 2:** yes to both.
   - "Only the owner or a property management firm registers" fairly reads 5.17.040(A) as enacted ("the owner or property management firm shall register the STR"), and 5.17.120(A) makes the owner liable.
   - The FAQ's one whole home and one partial home is properly attributed.
   - The FAQ raises another point: see m3.
3. **Row 3:** REQUIRED is right (the town keeps the account in the owner's name, and 7.04.110(A) now assesses refuse fees on the owner). Using the rate page over the fee schedule is right: the rate page states the 2026 schedule.
4. **Row 4:** yes. The same paragraph of the page opens "all grass seed or sod may only be irrigated in accordance with the day of the week restrictions that apply to all Town of Eagle water customers", which is general. It's the cautious course either way.
5. **Row 5:** yes. The row keeps 8.14.110(4)'s condition ("If the identity of the resident is not known"), and pointing to the owner-name account is right.
6. **Row 6:** yes, it should wait. See S2.
7. **Row 8:** acceptable for the zones and the snow rule, stated as the page's. They read as signage-and-map rules, and the page names no section for them. The abandoned and junked vehicle definitions summarize code the row doesn't cite. Add a LEAD line for Title 11 (m6). This doesn't block closing.

### Chrome session

1. **Business license, "for the courts":** yes. 5.02.010's "Business" ("any occupation, profession, enterprise, establishment, vocation conducted for private profit or benefit") could reach leasing. Getting a license or the Town Clerk's written answer is the cautious course.
2. **3.04.040(A):** it settles the point for Eagle's own tax.
   - 3.04.040(A) exempts "all of the tangible personal property and services which are exempt under the provisions of The Emergency Retail Sales Act of 1935, as set forth in C.R.S. § 39-26-101 et seq., which exemptions are incorporated herein by this reference". The only exceptions are machinery, the fuel exemption and food.
   - 39-26-704(3)(a) is one of those exemptions: a permanent resident of the listed places with a written agreement for at least thirty consecutive days.
   - So the town's tax has that exemption by its own ordinance, without needing 704(3)(b). Restate it and drop the "for the courts" sentence (m1).
3. **Watering hours:** yes. Read literally, "No irrigation is permitted after 10:00 a.m. or before 5:00 p.m." bans every hour, so stating the evident window beside both wordings is right.
4. **"Section 1.12.20":** yes. 12.07.030(D)'s own table states $100, $500 and the Class A $2,650 / 364 days, and those match 1.12.010(B). The row needs nothing more.
5. **Utilities:** REQUIRED is still right. Stating no water or sewer lien is right while 12.20 on is unread: the row states no silence, and its last paragraph gives only what 31-35-402(1)(f) and 31-20-105 allow.
6. **Pets, "for the courts":** yes. The seven-day clause literally reaches "property or premises owned, controlled, or occupied by him". The row gives no advice resting on either reading.
7. **Building, 2015 editions:** yes. 13.03.040 and 13.04.040 are the town's own penalty sections and remain in force as printed. Stating their reach without the edition is right.
8. **Nuisance on Title 1:** yes, as Woodland Park's was, and it needn't wait for Title 4 or the rest of Title 9, since the row states no silence. It does need the state notice rule that its parent and 107 VERIFIED rows carry (m8).
9. **Noise, PROHIBITED:** yes. That matches 14 VERIFIED disturbance rows; the type follows the subject, not whether there's a decibel ordinance.

### The caller's points

- **Deed-restricted rentals (LERP):** sound, and no finding. I read the guidelines' definitions and Sections 1 to 3, 5, 7 and 8 against the row:
  - **Applicability:** development approved after adoption, and "If a discrepancy exists between these Guidelines and a recorded deed restriction, the recorded deed restriction will control", hence "read it first".
  - **Rent caps:** 80% of AMI, and the "may be included" fee sentence with the cautious course.
  - **RO pricing:** stated correctly.
  - **Qualified Household and Qualified Employer:** both definitions are right, including the retiree and disability routes.
  - **Verification:** the renter verification and documentation, the yearly list with evidence and "A copy of each tenant's executed lease", the 3-year records after vacation, the LOA rule and Section 8 are all stated correctly.
  - **4.02.050:** the row states nothing from it, so its LEAD doesn't block.
- **RETA and its 30-year lease line:** the row is faithful to the page. "Any lease of 30 years or more should have a RETA." keeps the page's "should", and the renewal-option course is cautious. But the RETA rests on the annexation agreements, which the page links on the town's own site and which weren't read (S2). Two wording points are in m11.
- **Home marijuana grow:** it can't close on the summary page (S2).
- **Lodging tax and business license "for the courts":**
  - The lodging tax now rests on 5.05.020, .030, .040(C) and .060 (read), and it is right.
  - The business license "for the courts" is right (Chrome question 1).
  - The sales tax "for the courts" should go (m1).
- **Short-term rentals:** the row is faithful to Ordinance No. 06-2020, which I read whole, including the struck "Non criminal offense" on the page image. But the chapter's current text wasn't read (S3).
- **Penalties:** every amount and class checks against its section, with three exceptions:
  - the trash row applies 7.04.100(G)'s daily-offense rule to a 7.04.080 offense (m9);
  - the wildlife fines are cited to 8.14.120, which is 8.14.130 as codified (S3);
  - the noise row drops 9.12.140's culpability words and its written exception (m10).

  The sections checked: 1.12.010(B) (A $2,650 / 364 days; B $500 / 6 months; non-criminal $500; unclassified = Class B); 5.02.070; 7.04.100(A) to (E); 7.05.090; 8.12.280(D); 8.12.290 ($300 minimum, Class A); 9.12.080(C) and 9.12.100 (Class B); 9.12.140(A) (Class A); 12.07.030(D); 13.01.050(B); 5.17.140(B); 8.14.120 as enacted ($100 to $250, then $250 to $1,000 within 12 months); IFC 901.11.

## Findings

### Serious

**S1. Trash: the move-out advice tells the landlord to remove "anything left behind" without waiting** (`edu-trash-refuse-eagle`).

- **What the row says:** "...and remove anything left behind when a tenant moves out without waiting 30 days."
- **Why it's serious:** "anything left behind" includes the tenant's belongings, not only refuse. The state rows handle property left behind with care:
  - `edu-abandoned-property-co`: the landlord's lien, its exempt items, letting the tenant back in to take what the lien doesn't cover, and the penalty for selling without complying.
  - `abandoned-property-co`: store or dispose "in any way the law allows", with written notice.

  A town trash row mustn't advise against them. The 30-day figure comes from 7.04.080(D)(2), which is about refuse accumulations only.
- **Fix:** replace "and remove anything left behind when a tenant moves out without waiting 30 days" with "and clear away refuse left at the home when a tenant moves out without waiting 30 days; for belongings a tenant leaves behind, follow Colorado's entry on property left behind". In the notes, drafting call (7) becomes: "the lease sentence about clearing refuse 'without waiting 30 days' is advice, not the code's; limited to refuse, with belongings pointed to the state entry (check round 1, S1)".

**S2. Home marijuana grow and RETA rest on the town's explanatory pages, and the controlling texts were identified but not read** (`edu-home-marijuana-grow-eagle`, `edu-real-estate-transfer-assessment-eagle`).

- **Why:** SOP rule 12: "If the controlling section was identified but not read, the row is NEEDS_REVIEW."
  - **Marijuana:** the Marijuana Regulations page names 4.04.100(Q) to (T) as the rules and links them. Every operative statement in the row (6 plants per dwelling unit, the Building Official's safety inspection, medical and personal grows alike) is the page's summary. The drafter's own LEAD line says what the code may add ("the inspection, any owner consent or space rule").
  - **RETA:** the page says the RETA rests on each subdivision's annexation agreement and lists exemptions only on the applications. The rates, the cap, "Consideration" and the 30-year lease sentence are the page's. The agreements (DocumentCenter/View/18460 to 18462) and applications (18463 to 18466) are on www.townofeagle.org, which answered the shell without refusal (104 requests).
- **Fix:**
  1. **RETA:** fetch the three agreements and three applications with the shell (same method, one at a time, 6 seconds apart). Read each agreement's RETA section for the rate, the cap, the definition of a transfer (whether a lease counts, and at what term), consideration and exemptions. Rewrite the row from them, keeping the page's 30-year sentence only if the agreements bear it out, or stating it as the page's with the agreement's own words beside it.
  2. **Marijuana:** read 4.04.100(Q) to (T) on Municode in Taylor's local Chrome (Title 4; the section page will render the whole title, so `find` on "4.04.100" or "Supplementary regulations", or screenshots of the section, may be needed). Confirm or correct the 6-plant limit, the inspection, and any owner-consent or enclosed-space rule. Until then, the row stays NEEDS_REVIEW and goes to needs-taylor item 89's list.

**S3. Short-term rentals and wildlife rest on the ordinances as enacted, and the current codified sections weren't read; wildlife's codified numbering already differs** (`edu-short-term-rental-eagle`, `edu-wildlife-trash-eagle`).

- **What the sources show:**
  - **Short-term rentals:** the STR row states the whole chapter (registration, standards, liability, civil infractions, the fine table and the two-year ban) from Ordinance No. 06-2020 (adopted May 26, 2020). Chapter 5.17 as codified in Supplement 15 wasn't reached: the Title 5 read stops in 5.05.100, and the 5.17 page showed Title 5 from its top.
  - **Wildlife:** the wildlife row states 8.14.030 to 8.14.120 from Ordinance No. 2025-2. Only 8.14.010 and 8.14.020 were read on Municode.
  - **Renumbering:** the saved Title 9 page's header lists the section before Title 9 as "Section 8.14.130. - Penalties." (`chrome/eagle-mc-title9-excerpt-2026-12-18.txt` line 6). The codifier has renumbered at least the penalties section (the ordinance had two sections numbered 8.14.110), so the row's "section 8.14.120" for the fines is not the code's current number.
- **Why it's serious:** `docs/local-law.md`: "A code download is never enough by itself: check its 'current through' date, then list the council's later ordinances". The converse holds for an enacted ordinance: whether 5.17 and 8.14 were amended since 2020 and 2025 is unknown. The STR row carries the town's highest-stakes figures (fines, a two-year ban, the injunction).
- **Fix:**
  1. Read 5.17 and 8.14.030 to the end on Municode in Taylor's local Chrome (each section's history note at least), and apply any amendment. Wildlife: cite the fines as section 8.14.130 (and the enforcement and deadline sections by their codified numbers). The STR footer becomes "This entry follows the Eagle Municipal Code as published on Municode (Supplement 15 ...)" once read.
  2. Wildlife citations: add a LEAD line for "Chapter 8.14, sections 8.14.030 to 8.14.130 as codified" (currently only the 8.14.010 and 8.14.020 line exists).
  3. If Municode can't be read past the title cut, record that in needs-taylor item 89. The rows stay NEEDS_REVIEW (only an unreachable primary source keeps a row open).

### Minor

**m1. Taxes on rent: the 3.04.020 condition, and 3.04.040(A) settles the exemption** (`edu-sales-lodging-tax-eagle`).

- **What the source says:** 3.04.020 counts as a sale "the transaction of furnishing rooms or accommodations" to persons who use "any room or rooms in a hotel, apartment hotel, lodginghouse, motor hotel, guesthouse, guest ranch, mobile home, auto camp, trailer court and park". The row quotes the first words and drops the list of places, which is the condition that keeps an ordinary house out (the parent row turns on the same list).
- **Fix:**
  1. Replace "counts "the transaction of furnishing rooms or accommodations" as a sale (section 3.04.020)" with "counts "the transaction of furnishing rooms or accommodations" in a hotel, apartment hotel, lodging house, motor hotel, guesthouse, guest ranch, mobile home, auto camp, or trailer court or park as a sale (section 3.04.020)".
  2. Replace "Whether 704(3)(b) also reaches a home rule town's own tax is for the courts." with "Since the town's chapter adopts the state's exemptions, the state's exemption for a permanent resident of one of those places with a written agreement for occupancy of at least thirty consecutive days (C.R.S. 39-26-704(3)(a)) applies to the town's tax as well."
  3. Notes: the drafting call (2) phrase "(section 5.05 per the report guidelines; on Municode, LEAD)" becomes "(section 5.05; read in Chrome 2026-12-18, see below)". Add "check round 1, m1: 3.04.040(A) incorporates 39-26-704(3)(a), so 'for the courts' dropped; 3.04.020's list of places restored". Add 39-26-704(3)(a) to the Chapter 3.04 citation line's note.

**m2. Taxes on rent: the business license renewal date** (`edu-sales-lodging-tax-eagle`). The row follows 5.02.060(D) ("on or after March 1"), but the Business License page says late fees start after April 1 ($15, then $15 a month). It's harmless as the code's, but add to the notes: "the Business License page's late fee starts after April 1; the row follows the code (check round 1, m2)." No body change.

**m3. Short-term rentals: the FAQ's "30 consecutive days or less"** (`edu-short-term-rental-eagle`).

- **The conflict:** the code's definition is "less than thirty (30) consecutive days" (5.17.020), and the row says "A lease of 30 days or more isn't one." The town's FAQ says "Any owner renting a property for a period of 30 consecutive days or less is required to register their Short-Term Rental and obtain a Town of Eagle Business License."
- **Fix:** after "A lease of 30 days or more isn't one." add "The town's FAQ words it as rentals "for a period of 30 consecutive days or less", so make a lease longer than 30 days, or ask the town in writing about a lease of exactly 30 days." (Quote checked: in `txt/1007_...` line 6.)

**m4. Town utilities: the trash-fee exception and a stray "same page"** (`edu-town-utilities-eagle`).

- **What the source says:** 7.04.110(A) assesses fees on every owner of an occupied residential unit "except for those industrial or commercial establishments or multifamily residences of eight or more units exempted by the provision of C.R.S. § 30-15-401(7)". The exception is dropped.
- **A stray cite:** the meters bullet ends "(same page)", but the bullet before it cites section 12.06.040, so "same page" no longer points to the Water Billing Standards page.
- **Fix:**
  1. After "regardless of whether or not the Town's refuse collection system is used by said owner" (section 7.04.110(A)), add ", except for multifamily buildings of eight or more units that the state statute lets use a licensed hauler instead".
  2. Replace "(same page)" with "(Water Billing Standards and Other Fees page)".

**m5. Watering: the days bullet's source and which fines go on the bill** (`edu-water-restrictions-eagle`).

- **Days bullet:** it has no source. The days by address and hand watering are the policy's and the page's (the code leaves days to the policy). End the bullet with "(policy, Stage 1; Current Water Restrictions page)".
- **Fines on the bill:** 12.07.040(A) covers "fine assessments for non-criminal violations" only; the fourth offense goes to municipal court. Replace "The town may put the fines on the customer's utility bill (section 12.07.040(A))" with "The town may put the warning-stage fines ($100 and $500) on the customer's utility bill (section 12.07.040(A))".

**m6. Parking: add the Title 11 lead** (`edu-parking-vehicles-eagle`; citations). The zones, the snow rule and the abandoned and junked vehicle definitions rest on the police page; Title 11 (Vehicles and Traffic) wasn't loaded. Add a LEAD line, "Eagle Municipal Code, Title 11 (parking, snow-event and abandoned or junked vehicles), https://library.municode.com/co/eagle/codes/code_of_ordinances", with the note "Not loaded in the 2026-12-18 Chrome session; the row states these rules as the police page's." The body is fine as attributed and the row can close on it.

**m7. Building permits: the adopting ordinance's number and date; two wording points** (`edu-building-permits-eagle`).

- **The ordinance:** Municode's history line for 13.01.050 reads "(Ord. No. 08-2023, § 1, 11-14-2023)", and the editor's note says "Ord. No. 08-2023, § 1, adopted Nov. 14, 2023, repealed the former § 13.01.050, and enacted a new § 13.01.050". Sections 13.03.010 and 13.04.010 carry the same ordinance. The posted copy is unnumbered and unsigned, with "shall take effect on October 9, 2023" in section 17. An ordinance adopted November 14 didn't take effect October 9, so the posted copy is a pre-adoption draft.
- **Fix:**
  1. Replace "The ordinance adopting them, which took effect October 9, 2023, makes a violation" with "The ordinance adopting them (Ordinance No. 08-2023, adopted November 14, 2023) makes a violation".
  2. Citation line 5578 and the notes: name Ord. No. 08-2023 (from Municode's history notes) and say the posted copy is an unsigned draft dated for October 9, 2023.
  3. Construction hours: "finish work inside a fully enclosed structure" becomes "finish work inside a fully constructed structure" (13.02.010's words).
  4. The building-contractor exclusion reads "Owners making ordinary repairs to any building, which repairs do not involve the structure of the building and on which a contractor is not employed". Replace "but not owners making ordinary repairs that don't involve the structure" with "but not owners making ordinary repairs that don't involve the structure and for which no contractor is hired".

**m8. Nuisance, noise and trash: add the state notice rule its parent and 107 VERIFIED rows carry** (`edu-nuisance-eagle`, `edu-noise-eagle`, `edu-trash-refuse-eagle`).

- **Why:** each row tells the landlord a tenant's violation can bring a citation to them (1.04.030), and the trash row's accumulation offense is a declared nuisance (7.04.080(D)(2)). C.R.S. 31-15-401(1)(c) (read): "a municipal ordinance may impose liability on the owner of real property for a nuisance committed on the property by a tenant in lawful possession of the property only if the municipality notifies the property owner and tenant of the nuisance before a fine or other liability is imposed". The nuisance row's notes skip it because the "statute text [was] not re-read this session"; I read it.
- **Fix:**
  1. Nuisance row: after "a condition your tenant creates at your rental can bring a citation to you as well." add "Colorado law says a town may hold you liable for a nuisance your tenant in lawful possession commits on the property only if it notifies both you and the tenant before imposing a fine or other liability (C.R.S. 31-15-401(1)(c)). Eagle is a home rule town, and whether that state rule limits its own code is for the courts, so the cautious course is to act on any notice at once." (Centennial's and Arvada's VERIFIED wording.)
  2. Noise and trash rows: add "(see the town's entry on code enforcement)" after their 1.04.030 sentences.
  3. Each row: add a citation line "C.R.S. 31-15-401(1)(c) (Colorado Revised Statutes 2026, saved), read" to the nuisance row, and a notes line.

**m9. Trash: the title drops an exception, and the daily-offense cite is wrong** (`edu-trash-refuse-eagle`).

- **Title:** 7.04.040 lets three kinds of people haul refuse, including "An individual may remove refuse from his own property, using his own equipment". The title's "Only the Town or a Licensed Hauler Collects" drops that; the body keeps it. Replace with "Only the Town, a Licensed Hauler or the Owner From Their Own Property Hauls It".
- **Daily offense:** the accumulations bullet says "each day is a separate offense (section 7.04.100(G))", but 7.04.100(G) covers "this section" (7.04.100) only, and the accumulation offense is in 7.04.080. Cite 1.12.010(C) instead: "and each day is a separate offense (section 1.12.010(C))".

**m10. Noise: 9.12.140's culpability words and its written exception** (`edu-noise-eagle`).

- **What the source says:** (A)(3) and (A)(4) read "knowingly and unlawfully" (air guns; fireworks "except on the celebration of some holiday or event, by the consent of the Mayor or Town Manager"), and (A)(2) reads "knowingly fires". (B) lets "The Mayor or Town Manager ... grant an exception to this section, in writing, for contests, sporting events, construction and/or maintenance work".
- **What the row says:** it states flat bans.
- **Fix:** replace the bullet's text with: "Knowingly and unlawfully setting off fireworks is a Class A offense, except on the celebration of a holiday or event with the consent of the Mayor or Town Manager; so is knowingly firing a gun anywhere in town, for anyone but a peace officer, except at a lawfully authorized target range, and knowingly and unlawfully discharging an air gun, BB gun or pellet gun. Each carries up to $2,650 and 364 days in jail, and the Mayor or Town Manager may grant a written exception for contests, sporting events and construction or maintenance work (sections 9.12.140(A)(2) to (4), (B), 1.12.010(B))."

**m11. RETA: two wording points** (`edu-real-estate-transfer-assessment-eagle`; apply with S2's rewrite).

- **Collection:** the page says "The RETA should be collected at closing and submitted to the Town of Eagle within 30 days of the closing date". Replace "The RETA is collected at closing and sent to the town within 30 days of closing" with "The page says the RETA should be collected at closing and sent to the town within 30 days of closing".
- **The unincorporated pointer:** "or the unincorporated county" points a town-only row outside the town. Replace "Other properties in Eagle Ranch or the unincorporated county may have their own transfer fees (Property Transfer Information page)." with "Homes in Eagle Ranch may also have a transfer tax through the Eagle Ranch Homeowners Association (Property Transfer Information page)." The page reads "Properties in Eagle Ranch may also have a transfer tax".

## Notes (no change needed)

- **Wildlife effective date:** section 5 of Ordinance No. 2025-2 reads "effective immediately upon adoption". The proof of publication and the town's page say September 1, 2025, which is also the handwritten compliance deadline. "In effect since September 1, 2025" is the town's own statement and the cautious date; fine.
- **Lodging tax:** 5.05.030's "on each full dollar ... per day, per occupied lodging room" detail isn't needed. 5.05.050 is rightly left out.
- **Pets:** the "for the courts" sentence could add "so act on any notice about a tenant's pet". This is optional.
- **Utilities:** the trash lien rests on 7.04.110(H) itself (it cites 31-20-105), so the title's "Unpaid Trash Fees Are a Lien" is the code's, not inferred.
- **No "Exception due to local rule" flag is warranted** for any row (none touches a state silence sentence). I agree with the drafter's "none".
