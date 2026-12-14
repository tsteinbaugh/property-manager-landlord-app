# Avon town (GEOID 0804110): independent check, round 1 (2026-12-14)

Scope: the 15 Avon rows in `local-clauses-CO.csv` (ids ending `-avon`; all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS) and their 129 lines in `citations-local-CO.csv`, read against the saved corpus (`~/local-corpus-build/CO/avon/`: `raw/`, `txt/`, `ocr/`, `derived/`), the saved statutes (`~/local-corpus-build/CO/_state/statutes/`, titles 13, 29, 31 and 38) and the parent rows (read through `library.py`). I edited no row, left status and last_checked alone, and made no web request (every cited town source is in the corpus).

**Result: 2 serious and 12 minor findings.** No row can close this round (see "Closing test").

## Integrity

- **Hashes.** `SOURCES.txt`: all 146 `raw/` files check out (`sha256sum -c`, 0 failures).
- **Page images.** I rendered and read on the image, not the text layer:
  - License Types and Fees (`derived/str-license-types-1.png`): the bedroom fee cell spans the Full and Limited rows, as the drafter read it.
  - The STR overlay map (`raw/dc-25446-STRO-map.pdf`, rendered at 80 and 200 dpi): see m1.
  - Ordinance 22-13, PDF pages 8 and 9 (8.14.040(h) to 8.14.070): the drafter's reading of 8.14.060(a) is right; (c)(4) as amended reads "hold only non-attractants, or shall be wildlife resistant ... or shall be placed outside only for pick-up".
  - Ordinance 26-05, PDF page 31 (7.24.070(d), (e)(1)): matches the ADU row, "single-family" struck in (e)(1)(iv).
  - CTA 26-002 report page 28 (7.08.010 "Occupancy limitation"): unmarked, matches the adopted text.
- **Quotes.** I matched every double-quoted passage in the 15 titles and bodies against `txt/`, `ocr/`, `derived/` and the four C.R.S. titles (whitespace, quote marks and hyphens normalized). All are found. The one miss was the 8.14.060(a) however-clause, which the text layer garbles; it matches the page image word for word.
- **Parents.** All 14 distinct parent rows exist, are active and are tagged CO. The parent and topic pairs follow earlier VERIFIED towns. No row says a state row is untrue, and no flag is needed.
- **Territory.** Every row is limited to the town. The Eagle County VERIFIED rows that name Avon say the county's land use and building rules stop at the town line. `edu-septic-eagle-county` reaches the town, as the drafter noted.
- **Research notes.** None in any bodyText or title.
- **State-law sentences.** I read 13-10-113(1) and 13-10-103, 29-20-111(3) and (4), 29-35-402(21), 31-15-401(1)(c) and 38-12-301(1) to (5). Each is stated correctly. 13-10-103 says "home rule city"; "home rule town" matches the wording of earlier rows and Avon's own "home rule municipality".

## Findings

### Serious

**S1. The town's Sales Tax page taxes the rental of accommodations with no length-of-stay limit, but the rows say the pages limit these taxes to short stays** (`edu-lodging-tax-avon`, `edu-business-license-avon`).

- The Sales Tax page (`txt/211__Sales-Tax.txt`) says the 4 percent sales tax "is also imposed on amounts paid for all meals furnished at restaurants, upon lodging services and upon the rental fee for the rental of personal property" and "is also levied on the price paid for the leasing and rental of accommodations located in the Town". It names no 30-day line.
- The same page says a sales tax license "must be obtained prior to opening your business or making any sales in Avon. There is no fee to obtain the license."
- The FAQ's rental-property answer requires "A business and sales tax license" for a rental property, again without a length of stay.
- The rows say otherwise:
  - The lodging row says "The town's pages describe these taxes for stays of less than 30 days". That holds for the Accommodations Tax and Short-Term Rentals pages, not the Sales Tax page.
  - The lodging notes say the Sales Tax page has "nothing on lodging beyond the forms sentence".
  - The business license row's drafting call (2) says long-term sales tax "isn't stated anywhere read".
- Both rows' cautious course is a lease of more than 31 days. A landlord could read that as taking the rent outside every town tax, which the pages read don't support.
- Whether 3.08 exempts stays of 30 days or more is in the sales tax chapter, on Municode only. Colorado's own exemption (parent `edu-rent-tax-co`) reaches a local tax only where it piggybacks on the state tax, and Avon collects its own.
- **Fix:**
  1. In the lodging row, replace "The town's pages describe these taxes for stays of less than 30 days, and its tax chapters (3.08, 3.28 and 3.29) are on Municode only." with:
     "The Accommodations Tax and Short-Term Rentals pages describe these taxes for stays of less than 30 days, but the town's Sales Tax page says its 4 percent sales tax "is also levied on the price paid for the leasing and rental of accommodations located in the Town" and names no length of stay; the tax chapters (3.08, 3.28 and 3.29), where any exemption for longer stays would be, are on Municode only (see the town's entry on business licenses)."
  2. In the business license row, insert this bullet after "Property managers":
     "- **Sales tax.** The town's Sales Tax page says its 4 percent sales tax "is also levied on the price paid for the leasing and rental of accommodations located in the Town", with no length of stay named, and that a sales tax license, which has no fee, must be obtained "prior to opening your business or making any sales in Avon". Whether that reaches rent under a lease of 30 days or more turns on the town's sales tax chapter (3.08), which is on Municode only; Colorado's own sales tax doesn't reach an ordinary lease (see Colorado's entry on taxes on rent). Once registered, ask the town's Finance Department in writing whether your leases are taxable, and file whatever returns MuniRevs asks of you."
  3. Correct the lodging notes' Sales Tax page entry to: "Sales Tax page (211; 'is also levied on the price paid for the leasing and rental of accommodations located in the Town', no length of stay; no license fee)".
  4. Replace the business license drafting call (2) with: "the Sales Tax page levies the 4 percent tax on 'the leasing and rental of accommodations located in the Town' without a length of stay, and chapter 3.08 is unread, so the row states the page and the open question".
  5. Add a READ citation line for the Sales Tax page (https://www.avon.org/211/Sales-Tax) to both rows, and add 3.08 to the business license row's LEAD line.

**S2. The household row states the occupancy limitation as a binding cap, but the sources only define it** (`edu-household-occupancy-avon`; this answers the drafter's question 3).

- Ordinance 26-05 adds "Occupancy limitation" to 7.08.010's definitions. I searched every saved text, including the whole 78-page ordinance and the CTA 26-002 report: the term is defined and used nowhere else.
- Where the code applies it (every dwelling, zoning, or short-term rentals) is unread.
- The title ("No More Than One Occupant per 200 Square Feet") and the course ("keep the lease's occupant list within the limit") present it as a cap on every lease.
- At 200 square feet a person, it can be tighter than a usual two-per-bedroom standard. A 700-square-foot two-bedroom gives three occupants.
- A landlord who turns away a family on a limit the town doesn't apply to that home risks familial-status discrimination. The definition itself says private lease limits must "comply with all applicable fair housing laws".
- **Fix:**
  1. Title: "No Town Cap on Unrelated Housemates; the Development Code Defines an Occupancy Limitation of One Occupant per 200 Square Feet of Finished Living Space".
  2. Replace "It does set a limit by floor area:" with "Its definitions also include an occupancy limitation by floor area:".
  3. Replace "Measure the home's finished living space and keep the lease's occupant list within the limit." with:
     "The sections read don't say where the code applies this limitation (to every dwelling, or only under particular rules such as zoning or short-term rentals); that is in the code on Municode. Measure the home's finished living space and note the figure, but don't turn down a household for being over it without checking fair housing law first: as the definition itself says, a lease limit on occupants must comply with fair housing laws, and a limit that keeps out families with children can be discrimination because of familial status."
  4. In the notes, record that the term appears only in the definition across the saved corpus.

### Minor

**m1. Short-term rentals: the 15 percent cap isn't simply "outside the Town Core"** (`edu-short-term-rental-avon`).

- The map's legend has two classes:
  - "Restricted - Short Term Rentals Allowed Subject to 15% Cap on STR-Full Licenses per Property"
  - "Unrestricted - Properties NOT Subject to the 15% STR-Full License Cap (per property)"
- On the image, a large hatched (unrestricted) block east of the Town Core outline lies outside it (rendered crop at 200 dpi). The town's text pages equate "restricted" with "outside the Town Core", but the map doesn't.
- The map PDF's own title is "STR Proposed 8-28-26", though the site serves it as the current map (file name STR-102026-VAA-Update).
- Also dropped: the Short-Term Rentals page says "Unaddressed payments are subject to a late fee after two weeks".
- The Community Housing Policies point to "AMC Section 3.29.020" for the definition, while the Short-Term Rentals page points to 3.28.020.
- **Fix:**
  - In the title, change "With a 15 Percent Cap on Full Licenses Outside the Town Core" to "With a 15 Percent Cap on Full Licenses at Many Properties Outside the Town Core".
  - In "Where", replace "In the restricted area (in the overlay but outside the Town Core), no more than 15 percent" with "At properties the map marks as restricted, which the town's pages describe as those in the overlay but outside the Town Core (the map also marks some properties outside the Town Core as not subject to the cap), no more than 15 percent".
  - In "License types", change "(the 15 percent cap applies outside the Town Core)" to "(the 15 percent cap applies at restricted properties)".
  - In "Applying and renewing", after "the license is invalid."" add " The Short-Term Rentals page adds that unaddressed payments are subject to a late fee after two weeks."
  - Replace "The code's current definition (section 3.28.020) is on Municode only." with "The code's current definition is on Municode only (the Short-Term Rentals page points to section 3.28.020, the Community Housing Policies to section 3.29.020)."
  - In the notes, record the map's PDF title and the unrestricted area outside the Town Core.

**m2. Transfer tax: the course drops the conditions of the leave rule, and the extension's condition is dropped** (`edu-real-estate-transfer-tax-avon`; this answers the drafter's question 4).

- The definition summary keeps primary residence status only if all of these hold: "unforeseen circumstances", a leave "not to exceed nine (9) months with the intent to return", a lease "to an Eagle County employee(s)", and the Town Manager's written approval.
- The closing course says only "unless the Town Manager approves in writing", which reads as if approval alone were enough.
- The 90-day extension applies only "if indicated on the application".
- **Fix:**
  - Replace "So if you bought with one of these exemptions, don't lease the whole home while its lien period runs unless the Town Manager approves in writing, or expect the exempted tax to come due." with "So if you bought with one of these exemptions, don't lease the whole home while its lien period runs, except for a temporary leave of up to nine months forced by unforeseen circumstances, with a lease to an Eagle County employee and the Town Manager's written approval first; otherwise expect the exempted tax to come due. The town's page summarizes the code's definition (section 3.12.020), which is on Municode only."
  - Change "(the Town Manager may allow 90 more days for extenuating circumstances)" to "(if the application asks for it, the Town Manager may allow 90 more days for extenuating circumstances)".

**m3. Deed-restricted homes: the Mi Casa remedies are stated as cumulative, but the form says "in lieu"** (`edu-deed-restricted-rentals-avon`; an and/or change).

- Section 10 of the Mi Casa form says rent collected under a wrongful lease "shall be paid to the Town as liquated damages as demanded by the Town (in lieu of the $300 daily liquidated damages)", including amounts received before the notice of default and the 30-day cure period.
- **Fix:** replace "Under the 2026 Mi Casa form, rent collected under a lease to someone who isn't an Eligible Household is paid to the town, and liquidated damages run at $300 a day after a failure to cure (sections 9.F, 10)." with "Under the 2026 Mi Casa form, liquidated damages run at $300 a day after a failure to cure, but for a lease to someone who isn't an Eligible Household the town may instead demand all rent collected under it, including rent received before the notice of default and during the 30-day cure period (sections 9.F, 10)."

**m4. Deed-restricted homes: dropped conditions** (`edu-deed-restricted-rentals-avon`; this answers the drafter's question 5).

- Inspection (section 7 of both forms) needs "reasonable cause to believe" there is non-compliance, and runs only "between the hours of 8:00 a.m. and 5:00 p.m., Monday through Friday".
- Mi Casa section 4.B caps rent at "120% Area Median Income, or as otherwise determined by the ACHP".
- Chapter 8 E's required rental is "subject to the one (1) year limit while the Unit is listed for sale".
- An Eligible Household must also use the home as its primary residence and own no other improved residential real estate (Definitions, "Eligible Household"; Chapter 4 B).
- The price capped form is the 2025 replacement restriction "available for voluntary adoption" (Deed Restriction Replacement Program page). Older price capped restrictions follow the 1990-1991 Housing Guidelines.
- "Each deed restriction is different" is said on the Housing page about buyer selection, but the advice it supports stands.
- Keeping the Mi Casa three-year rule is right: it binds an owner who later becomes a landlord.
- **Fix:**
  - Change "The town may inspect for compliance after at least 24 hours' written notice to the owner and occupants, which may be posted on the door (section 7 of both forms)" to "If it has reasonable cause to believe the home isn't being used as the restriction requires, the town may inspect between 8 a.m. and 5 p.m. on weekdays after at least 24 hours' written notice to the owner and occupants, which may be posted on the door (section 7 of both forms)".
  - Change "at no more than 120 percent of area median income" to "at no more than 120 percent of area median income or as the Avon Community Housing Policies otherwise set".
  - Change "while it is listed (Policies, Chapter 8 C and E)" to "while it is listed, for up to one year (Policies, Chapter 8 C and E)".
  - In the eligibility sentence, after "with other routes for retirees, people with disabilities, remote workers and others" add "; the household must also use the home as its primary residence and, with limited exceptions, own no other improved residential real estate (Policies, Definitions and Chapter 4 A and B)".
  - Change "The town's price capped form bars" to "The town's 2025 price capped form (offered to owners of older price capped homes as a voluntary replacement, so many recorded restrictions differ) bars".
  - Add the Deed Restriction Replacement Program page (2539) as a READ citation line.

**m5. Recycling: the tenant-leftovers exception is narrowed** (`edu-recycling-trash-avon`).

- 8.14.030(b)(3) exempts an owner or agent who hauls a tenant's leftovers "so long as such property owner is not provided compensation from tenants on a regular basis".
- The row's "for it" narrows this. Read literally, the words could reach rent, and what they reach is for the courts.
- **Fix:** replace "as long as the owner isn't regularly paid by tenants for it (8.14.030(b)(3))." with "so long as the owner "is not provided compensation from tenants on a regular basis" (8.14.030(b)(3)); whether rent counts is for the courts, so for regular hauling the cautious course is a registered hauler."

**m6. Recycling: the town's own page answers the shared-dumpster question** (`edu-recycling-trash-avon`; this answers the drafter's question 6 and judgment call 5).

- The reading of 8.14.060(a) from the image is right.
- On the open question, the Recycling Requirements page says: "Any residential structure(s) that employs a communal system for solid waste and or recyclable materials collection will be required to register with a hauler", and "The ordinance requires all multi-family and commercial properties to register for recycling services with their waste hauler".
- The text doesn't settle a landlord-owned building with a shared dumpster and no association, but the town reads its ordinance to cover it.
- **Fix:** add this bullet after "Houses and duplexes":
  "- **Shared dumpsters.** The town's Recycling Requirements page says any residential structure using a communal system for trash or recycling must register with a hauler, and that all multi-family properties must register for recycling service; the amended text names owners' associations and commercial properties, so whether a landlord-owned building with a shared dumpster and no association is covered isn't settled by the text, and the cautious course is to provide on-site recycling with the trash service."

**m7. Code currency: Ordinance 25-06 amended Title 8, and the rows and log don't name it** (`edu-recycling-trash-avon`, `edu-open-burning-fireworks-avon`; notes only for `edu-sidewalk-snow-avon`).

- Archive notice 4798: "ORDINANCE NO. 25-06 CODE TEXT AMENDMENTS TO TITLE 7 AND TITLE 8" (hearing September 9, 2025; text unread).
- The recycling row rests on chapter 8.14 as enacted in 2022. The fire row rests on 8.08 and 8.16 as an undated page prints them.
- The snow row's 8.24.110 is printed in the December 2026 newsletter, so it is later than 25-06.
- Ordinance 26-06, "CONSTRUCTION NOISE REGULATIONS" (hearing August 11, 2026), is also missing from the log's currency list.
- **Fix:**
  - In the recycling row, change "(chapter 8.14, enacted by Ordinance No. 22-13, adopted September 27, 2022 and in effect since November 1, 2023)" to "(chapter 8.14, enacted by Ordinance No. 22-13, adopted September 27, 2022 and in effect since November 1, 2023; Ordinance No. 25-06 of 2025 amended Title 8, and its text isn't on the town's pages, so check the current chapter)".
  - In the fire row's first line, change "prints the fire rules that apply all year in Avon:" to "prints the fire rules that apply all year in Avon (the page isn't dated, and Ordinance No. 25-06 of 2025 amended Title 8; check the current chapters):".
  - Add 25-06 and 26-06 to the log's code currency line and the LEAD citation lines for these two rows.

**m8. Penalty paragraph: the town's pages do say what the general penalty is** (the 9 rows that carry the "Which sections are civil infractions" sentence: short-term rental, business license, snow, parking, recycling, open burning, weeds, pets, property maintenance; this answers the drafter's question 7).

- The 1.09.030 quote matches the Notice of Adoption of Ordinance 26-12 word for word, and the 13-10-113 and 13-10-103 sentences are right.
- But the Private Parking Lot Signage Policies (August 6, 2026) say "Violations for any laws in Title 9 are subject to Avon's General Penalty set forth in Chapter 1.08", and a violation of that program "may result in license revocation and a misdemeanor, punished in accordance with Section 1.08.010".
- So the pages name the general penalty as a misdemeanor, though not its terms.
- **Fix:** in every Avon penalty paragraph, replace "Which sections are civil infractions, and the code's general penalty for other violations (chapter 1.08), aren't on the town's pages." with "Which sections are civil infractions isn't on the town's pages; a town policy describes other violations as misdemeanors punished under the general penalty in section 1.08.010, whose terms aren't on the town's pages." Add the policy (26381) to each penalty citation line.

**m9. Open burning: a dropped condition and a widened course** (`edu-open-burning-fireworks-avon`).

- 8.16.020's special permit is granted only "provided such burning may be done without hazard to the community".
- The page's landscaping line is "Before beginning any landscaping or tree work, please consult the Planning Department". It covers any work, not only work near the home, and it asks the landlord to consult the town, not to get its approval.
- **Fix:**
  - Change "which the Mayor or Town Manager may grant on written application (8.16.020)" to "which the Mayor or Town Manager may grant on written application if the burning can be done without hazard to the community (8.16.020)".
  - Replace "Get the town's approval before landscaping work near the home." with "Consult the town's Planning Department before any landscaping or tree work (Wildfire Prevention page)."

**m10. Weeds: the abutting-owner duty has stated exceptions** (`edu-noxious-weeds-avon`).

- The FAQ goes on: "In some instances – where the town is the abutting property owner or where a local improvement district (LID) has been created – the town is responsible for this maintenance."
- The title states the owner's duty flat.
- **Fix:**
  - Title: change "and Owners Keep Up the Curb, Sidewalk and Ditch Beside the Street" to "and Owners Usually Keep Up the Curb, Sidewalk and Ditch Beside the Street".
  - In "Along the street", after the quote add: ", except where the town owns the abutting land or a local improvement district has been created (FAQ)".

**m11. Property maintenance: a dropped approval rule** (`edu-property-maintenance-code-avon`; a gap).

- The FAQ says "all minor projects must be applied for and approved. A minor project is any project which modifies the exterior of a property or premises. Construction of a minor project without prior approval will result in an application fee three (3) times the amount of the original fee."
- The Wildridge page repeats that exterior changes need town approval ("landscaping, decks, color changes").
- **Fix:** add to "Work on the home": "Any project that changes the outside of the property needs the town's approval first, and starting without it triples the application fee (FAQ)."
- The FAQ's construction noise hours (8.24.085: 7 a.m. to 7 p.m., Sundays and holidays 9 a.m. to 6 p.m.) predate Ordinance 26-06 (construction noise regulations, 2026, text unread). Leave them out of the row; they are a lead.

**m12. Booting: the signage rules are dropped** (`edu-booting-towing-avon`).

- The rules' Signage section: "The attached rules governing the use of signs as approved by the Community Development Department shall be adhered to" and "Damaged or faded signs shall be replaced in a reasonable time period".
- The FAQ says all signs need a sign permit.
- **Fix:** add to the closing paragraph, after "keep your contact information current, since a disputed boot names you.": " Parking signs on your lot need the town's sign approval, and the rules require damaged or faded signs to be replaced (Rules, Signage)."

## Drafter's questions

1. **Short-term rentals.**
   - The 30/31-day treatment and the cautious course (more than 31 days) are right. The Development Code's hotel definition (Ordinance 26-05, 7.08.010) also says less than 30 days.
   - The fee table reading is right (page image).
   - The tenant sentence is fair: "Either the registered owner or a licensed property manager may apply".
   - See m1.
2. **Business license.** The cautious course (register) is right, and CONDITIONAL/REQUIRED fits. See S1 for the sales tax half.
3. **Household.** See S2.
4. **Transfer tax.** The advice rests on a summary, and the row should say so. See m2.
5. **Deed-restricted homes.** Hedging the eligibility summary with "generally" is fine once m4's additions are in. Keep the Mi Casa owner's three-year rule. See m3 and m4.
6. **Recycling.** The image reading is right. See m6 for the open question.
7. **Penalty paragraph.** Both are correct. See m8.
8. **Wording flips.** I found one and/or change (m3). I found no may/must flip. The dropped conditions are m2, m4, m5, m9 and m10.

## Gaps searched

- **Smoking.** The log says the town's marijuana page "summarizes state and county rules on public places". In fact the page says "Town of Avon law prohibits smoking in public places, places of employment, outdoor seating areas, service lines, recreational facilities, and smoking within a 25' perimeter of a smoke-free area". That is a town law, on a page that reflects the rules "as they exist on June 1, 2014".
  - Whether it reaches the common areas of apartment buildings is in the code.
  - Correct the log's line and keep it as a lead with the county ordinance question. No row on a 2014 summary.
- **Construction noise.** 8.24.085 per the FAQ, and Ordinance 26-06. Lead only; see m11.
- **Sales tax on long-term rent.** S1.
- I agree with the rest of the drafter's "Not drafted" list. Nothing else in the corpus that a landlord needs is undrafted: I read the housing, Wildridge, assistance, energy, PuRE, marijuana and archive pages for this.

## Closing test

- **Can close after their fixes and a clean round 2** (they rest on adopted texts or official documents read in full, dated, or printed after the last amending ordinance):
  - household (S2; Ordinance 26-05)
  - accessory dwelling (no findings; Ordinance 26-05, read on the image)
  - deed-restricted homes (m3, m4; the Policies and the two forms, stated as forms)
  - booting (m12; the town's 2022 rules)
  - sidewalk snow (8.24.110 and 5.20.010 as printed in the December 2026 newsletter)
- **Must wait on Municode or Laserfiche:**
  - short-term rental: 5.04.050, and the definition in 3.28.020 or 3.29.020
  - lodging (S1): 3.08, 3.28, 3.29
  - transfer tax: 3.12 and the text of Ordinance 26-09
  - business license (S1): 5.04, 3.08
  - street parking: 10.14.020 as described
  - noxious weeds: FAQ and brochure only; the code sections are unnamed
  - pets: chapter 6.04
  - property maintenance: Title 15's IPMC adoption
  - recycling (m7): Ordinance 25-06
  - open burning (m7): 8.08 and 8.16 as currently codified, and Ordinance 25-06

A round 2 is needed because of S1 and S2.
