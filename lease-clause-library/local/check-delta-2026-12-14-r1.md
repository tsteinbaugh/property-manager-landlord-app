# Delta city (GEOID 0819850): independent check, round 1 (2026-12-14)

Scope: the 10 Delta city rows in `local-clauses-CO.csv` (ids ending `-delta`, not `-delta-county`; all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS) and their 85 lines in `citations-local-CO.csv`, read against the saved corpus (`~/local-corpus-build/CO/delta/`: `raw/`, `txt/`, `ocr/`, `derived/`), the DR 1003 transcript and rate workbook (`~/local-corpus-build/CO/county-lodging-2026-12-02/`), the saved statutes (`~/local-corpus-build/CO/_state/statutes/`, titles 29, 30, 31 and 38), Delta County's VERIFIED rows and the parent rows (read through `library.py`). I edited no row, left status and last_checked alone, and made no web request (every cited city source is in the corpus).

**Result: 2 serious and 12 minor findings.** Seven rows can close after their fixes and a clean round 2; three wait on code text (see "Closing test").

## Integrity

- **Hashes.** `SOURCES.txt`: all 143 `raw/` files check out (`sha256sum -c`). The two outside files it lists (DR 1003 transcript, rate workbook) check out in their own folder.
- **Page images.** I rendered and read on the image, not the text layer:
  - Ordinance No. 6, 2026, PDF page 2: the only underlined additions are 1.08.010(A)'s last sentence (the state-mirror rule), "civil" and the last sentence of 1.08.020, and 1.08.030's Title 18 phrase. Nothing is struck. The $2,650 and 364-day figures were already in 1.08.010; they are not new (see m5).
  - Ordinance No. 8, 2026, PDF pages 3 and 4: the drafter's readings of 8.04.040 and 8.16.020(A) are right. The posted copy is a Litera Compare of drafts 3 and 4 (dated July 31, 2026, between the two readings), so the blue insertion in 8.16.020(A)(3) is a change between drafts, not a code amendment mark (see m10).
  - The weed flier (`raw/DocumentCenter__View__388__Weed-Control.png`): the transcription in `derived/weed-control-image-read.txt` is word for word.
- **Quotes.** I matched every double-quoted passage in the 10 titles and bodies against `txt/`, `ocr/`, `derived/`, the DR 1003 transcript and the four C.R.S. titles, with whitespace, quote marks and hyphens normalized. All are found except the 8.16.020(A) quote, which spans a page break in the text layer; it matches the page images.
- **Figures.** The rate workbook's row 180011 (DELTA, Self-collected, 9.5: State 2.9, County 2, City 3, PSI 0.8, HSD 0.8) and the 2026 fee schedule's Tables 8A to 8D and E match the rows.
- **Parents.** All 10 parent rows exist, are active and are tagged CO. The parent and topic pairs follow earlier VERIFIED places. No row says a state row is untrue, and no flag is needed.
- **Territory.** Every row is limited to the city. The pointers to `edu-septic-delta-county` (its 1.2.C names Delta) and `edu-fire-restrictions-delta-county` (applies in a city only by choice) state those rows' reach correctly. The rubbish row is rightly not pointed to.
- **Citation count.** 85 lines for the 10 rows (read with the csv module), as the log states.
- **Research notes.** None in any bodyText or title.
- **State-law sentences.** I read 29-20-111, 30-11-107.5(1) and (2), 31-15-401(1)(c) and (d) and 38-12-103(1)(b). Each is stated correctly, except as noted in m3.

## Code currency (the 2026 recodification)

- Ordinance No. 5, 2026 ("adopting by reference and enacting the new Code of Ordinances"; second reading June 16, 2026) is unread. The May 19 minutes mention "the status of the redline document".
- The city's Municipal Code page is current after August 2026: it links Ordinance No. 8, 2026. It still sends Titles 1 to 13 to Municode ("CODE OF ORDINANCES | TITLE 1 - 13") and posts Titles 15 to 17 as the December 2022 PDFs. Ordinance No. 9, 2026 (August and September) also calls Titles 15 to 17 "the current municipal code".
- So the city still presents the posted Title 15 and 17 chapters as its text. They are the best published source, but a row resting on them must say it is the posted version and that the code was recodified in 2026. Row 1 does; rows 2, 4, 5 and 8 don't (m4).
- Ordinance No. 6, 2026 came after Ordinance No. 5 at the same June 16 meeting (minutes: No. 5 at the public hearing, No. 6 later in the agenda). Its chapter 1.08 text is therefore the later of the two (m5).

## Findings

### Serious

**S1. The Sales Tax page names no length of stay, but the lodging row treats the city's tax as a short-stay question only** (`edu-lodging-tax-delta`).

- The Sales Tax page says: "You must obtain a Sales and Use Tax License in order to conduct business in the City of Delta". It names no kind of sale and no length of stay, and it sends readers to chapter 3.04, which is on Municode only.
- The row confines the open question to "Before offering stays of less than thirty days".
- The row's "Ordinary leases" bullet then gives the state exemption. That exemption reaches a local tax only where the tax piggybacks on the state's (parent `edu-rent-tax-co`). Delta "collects and administers its own sales and use tax" (the row's own quote), so the state exemption doesn't decide the city's tax.
- A landlord could read the row as saying an ordinary lease is outside every tax. The pages read don't support that. (This is today's lesson that a tax page with no stay length isn't short-stay only. Compare Avon S1.)
- **Fix:**
  1. Replace the "**Short stays.**" bullet with:
     "- **Which rentals the city taxes.** The Sales Tax page names no kind of sale and no length of stay; it says only that a license is needed "in order to conduct business in the City of Delta" and points to the city's sales and use tax chapter (3.04), which the city's own pages don't print. Whether the city's tax reaches rent for short stays, or for longer rentals too, turns on that chapter. Before offering stays of less than thirty days, and before treating an ordinary lease as outside the city's tax, ask the city's Sales and Use Tax Division in writing whether you need a license and must collect the city's tax."
  2. Replace the "**Ordinary leases.**" bullet with:
     "- **Ordinary leases.** There is no Colorado state sales tax on ordinary residential rent, and the state's exemption for a permanent resident turns on a written agreement for at least thirty consecutive days (see Colorado's entry on taxes on rent). Delta collects its own tax under its own chapter, so the state's exemption decides only the state's tax. Put every ordinary rental in a written lease, and confirm the city's treatment as above."
  3. In the notes, record: "Sales Tax page: no kind of sale or length of stay named; the open question covers all rent, not only short stays (check round 1, S1)."

**S2. Open burning: the posted code has the city's own fire rules, and the row gives only the police FAQ** (`edu-open-burning-delta`).

- The row says "The city's own burning rules are in its code". It cites only 15.04.010(J), and its notes say "the city's burning section is unread".
- But chapter 15.04 as posted (section 15.04.030, International Fire Code amendments, `txt/...2610...` lines 702 to 835) is in the corpus. It says:
  - Open burning "shall be regulated under Chapter 8.08 of the Delta Municipal Code and not the International Fire Code" (IFC 307.1).
  - Fires are prohibited "when atmospheric conditions or local circumstances make such fires hazardous", in sustained winds, or under a red flag warning (IFC 307.1.1.1).
  - The City Manager may issue burn restrictions and bans (IFC 307.1.3).
  - A recreational fire or wood-burning fire pit must be 25 feet from a structure, property line or combustible material (IFC 307.4.2, 307.4.4).
  - Fires must be constantly attended by an adult, with extinguishing equipment on hand (IFC 307.5).
  - There are limits on cooking devices near exits (IFC 308.1.4.1).
- The FAQ's "You may have an open flame fire in a contained fire pit" drops all of these conditions. On most city lots, the 25-foot distance from the property line rules out a wood fire pit. The row also leaves out the city's own burn-ban power.
- **Fix:**
  1. Replace the "**What the page is.**" bullet with:
     "- **What the page is, and what the code says.** The FAQ is the police department's summary, not the code. The city adopts the 2018 International Fire Code with local amendments (section 15.04.010(J)), and in the version of chapter 15.04 the city posts (current to Ordinance 4, 2022; the city recodified its code in 2026, Ordinance No. 5, 2026, so check the current text), those amendments send open burning to the city's chapter 8.08, which the city's pages don't print (section 15.04.030, IFC 307.1). The same amendments say:
       - Open burning, bonfires, recreational fires, portable outdoor fireplaces and fire pits "shall be prohibited when atmospheric conditions or local circumstances make such fires hazardous", and burning isn't permitted in sustained winds or under a National Weather Service red flag warning; the amendment excepts "Permanent fire pits and fire places or portable outdoor fire places operated with LP-gas containers" (IFC 307.1.1.1).
       - The City Manager or a designee may issue burn restrictions and burn bans (IFC 307.1.3), and the fire code official may order a fire put out when it creates or adds to a hazard (IFC 307.3).
       - A recreational fire or wood-burning fire pit may not be within 25 feet of a structure, property line or combustible material (combustible fences included), and its fuel may be no more than 3 feet across and 2 feet high; a portable outdoor fireplace may not be within 15 feet, and a permanent fire pit or fireplace not within 5 feet (IFC 307.4.2 to 307.4.5). These need no permit but must meet these rules (IFC 307.2).
       - Every such fire must be constantly attended by a competent adult until it is out, with a fire extinguisher or other means such as dirt, sand, a water barrel or a garden hose at hand (IFC 307.5), and no one may burn on another's land without the owner's permission (IFC 307.1.2).
       - Charcoal burners and open-flame or LP-gas cooking devices may not be used or stored in or near stairwells, corridors or other exits, or in interior living space (IFC 308.1.4.1)."
  2. In "**County restrictions.**", change "so follow county fire restrictions at a Delta rental too." to "so follow county fire restrictions at a Delta rental too, as well as any burn ban the city issues."
  3. Replace the lease paragraph with:
     "Say in the lease which outdoor fires, if any, the tenant may have (a contained grill, or a fire pit only where it meets the city's distances; never trash or yard waste; never unattended), that grills stay away from exits and out of the home, and that the tenant must follow every city and county burn ban and fire restriction. On a small lot a wood fire pit may not meet the city's 25-foot distances at all."
  4. Title: "Outdoor Fires: Wood Fire Pits Must Be 25 Feet From Buildings and Property Lines, Always Attended and Never in High Winds or Red Flag Warnings; No Burning Trash or Yard Waste; City and County Burn Bans Apply".
  5. Add a penalty paragraph: the home-rule sentence, 15.04.050 (see m5), and the 1.08 paragraph as fixed in m5.
  6. Change the LEAD line to "Delta Municipal Code chapter 8.08 (open burning)". In the notes, add the IFC 307 and 308.1.4.1 amendments read, and record that the burn line and FAQ are kept as the FAQ's.

### Minor

**m1. County lodging tax inside the city: the sources settle it, so the row should say the tax applies** (`edu-lodging-tax-delta`; this answers the drafter's question 2).

- C.R.S. 30-11-107.5(1): a county lodging tax applies county-wide "except that the tax does not apply within any municipality levying a lodging tax".
- DR 1003 marks every left-out town or city (for example "Archuleta County limits (Pagosa Springs omitted)", "La Plata County limits (Durango omitted)", "Montezuma County limits (Cortez omitted)"). For Delta County it says "Delta County limits" and leaves no town out.
- The city corpus shows no city lodging tax: not on the Sales Tax page, the 2026 fee schedule, the 2027 Preliminary Budget Overview or 23 sets of 2026 minutes.
- The VERIFIED county row's "This entry covers unincorporated Delta County only" defines that entry's scope; it isn't a finding that the tax stops at the city line. Its notes left the towns' own lodging taxes as a lead for the towns' units, and this is that unit.
- So the city row should say the county tax reaches short stays in the city, not present a conflict and send the landlord to ask. The county row needs no change.
- **Fix:**
  1. Replace the "**County lodging tax.**" bullet with:
     "- **County lodging tax.** Delta County levies a 2 percent county lodging tax. The state's July 2026 list of county lodging taxes gives its boundaries as "Delta County limits", while for other counties it names each town or city left out (Colorado Department of Revenue, DR 1003). A county lodging tax "does not apply within any municipality levying a lodging tax" (C.R.S. 30-11-107.5(1)), and the city's pages, fee schedule, 2027 budget overview and 2026 council minutes show no lodging tax of the city's own. So the county's lodging tax reaches short stays in the city: whoever provides the rooms or accommodations files the state's County Lodging Tax Return (DR 1485) with the Colorado Department of Revenue (see Delta County's entry on its lodging tax). Whether a whole home let for short stays counts as rooms or accommodations isn't settled by the statute's words, so the cautious course is to register and collect."
  2. Title: "Taxes on Rent: The City Collects Its Own 3 Percent Sales Tax Under Its Own Chapter, and the County's 2 Percent Lodging Tax Reaches Short Stays in the City".
  3. In the notes, replace drafting call (2) with: "the county lodging tax reaches the city: 30-11-107.5(1) excepts only a municipality levying a lodging tax; DR 1003 lists 'Delta County limits' with no town omitted, where it marks omitted towns elsewhere; no city lodging tax in the corpus; the county row's unincorporated-only line is its scope (check round 1, m1)."

**m2. Short stays: the chapter also names hotels and motels** (`edu-short-term-rental-delta`; this answers the drafter's question 3).

- 17.04.140(B)(11) allows "Hotels and motels (off-street parking required)" by right in the B-1 district. 17.04.230(C)(13) sets their parking.
- The chapter doesn't define hotels or motels, and no other district lists them.
- The row says the bed and breakfast is "The short-stay use the chapter names", and its title says "Only Bed and Breakfasts".
- The "isn't settled" reading of whole-home stays is right (no listed use names them, and the chapter has no rule that unlisted uses are barred). It should mention the undefined hotel and motel use.
- **Fix:**
  1. Title: "Short Stays: The Posted Zoning Code Has No Short-Term Rental Permit; It Names Bed and Breakfasts of Thirty Days or Less With a Manager Living There, and Hotels and Motels Downtown".
  2. Replace "The short-stay use the chapter names is the bed and breakfast operation:" with "The short-stay uses the chapter names are hotels and motels, a use by right in the B-1 (central business) district only and not defined in the chapter (sections 17.04.140, 17.04.230), and the bed and breakfast operation:".
  3. In "**Whole-home stays.**", change "fits any use the chapter lists isn't settled by its text" to "fits any use the chapter lists (including the undefined hotel and motel use in the B-1 district) isn't settled by its text".

**m3. Household: the city's zoning chapter claims to supersede state law, and the eight-adult figure counts adults only** (`edu-household-definition-delta`; this answers the drafter's question 1).

- The row states the definition fairly as a definition, and "ask the Planning Department" is the right course.
- Two things are missing:
  - 17.04.010(C) declares zoning "exclusively a matter of local and municipal concern" and says conflicting state statutes "are hereby superseded".
  - 29-20-111(2) calls occupancy limits "matters of mixed statewide and local concern", and (4) names home rule cities. The row cites 29-20-111 as if it plainly governs. How the two fit is for the courts.
- The figure counts adults only, which bears on fair housing.
- **Fix:** after "(C.R.S. 29-20-111(3), (4))." add:
  "The eight-adult figure counts adults only, so it is never a reason to turn away a household because of its children. The city's zoning chapter declares zoning a matter of purely local concern that supersedes conflicting state law (section 17.04.010(C)), while the state statute calls occupancy limits a matter of mixed statewide and local concern and names home rule cities (C.R.S. 29-20-111(2), (4)); whether the city's figure rests on the kind of health and safety standard the statute allows is for the courts."

**m4. Code currency: four rows on posted chapters or an undated flier don't say the code was recodified** (`edu-short-term-rental-delta`, `edu-travel-home-delta`, `edu-housing-maintenance-delta`, `edu-weeds-delta`).

- Row 1 has a "Which version" bullet. The other four don't.
- **Fix:**
  - Short stays: at the end of "**A proposed change that failed.**", after "Check whether a new code has been adopted." add " The chapter quoted here is the one the city posts, current to Ordinance 4, 2022; the City Council recodified the municipal code in 2026 (Ordinance No. 5, 2026), so check the current zoning code too."
  - Travel homes: at the end of the first paragraph add: "The city posts this chapter current to Ordinance 4, 2022; the City Council recodified the municipal code in 2026 (Ordinance No. 5, 2026), so check the current chapter."
  - Housing upkeep: at the end of the first paragraph add: "The city posts chapter 15.04 current to Ordinance 4, 2022; the City Council recodified the municipal code in 2026 (Ordinance No. 5, 2026), so check the current chapter."
  - Weeds: change "The flier is the city's summary; the code section itself (chapter 8.20) is in the city's published code." to "The flier isn't dated and summarizes part of the code; chapter 8.20 itself is in the city's published code, which the City Council recodified in 2026 (Ordinance No. 5, 2026), so check the current section."

**m5. Penalty paragraphs: the figures aren't new, the caveat is missing in three rows, and chapter 15.04 has its own penalty** (rows 1, 2, 4, 5, 7, 8; this answers the drafter's question 7).

- The 1.08 text is right, and it is the later text: Ordinance No. 6, 2026 came after the codification at the same meeting.
- Rows 1, 2 and 4 say "Since Ordinance No. 6, 2026 ..., chapter 1.08 allows a fine of up to $2,650, jail of up to 364 days". On the page image those figures are unmarked existing text; the ordinance added the state-mirror sentence.
- Those three rows also lack the "check the current chapter 1.08" sentence that rows 5, 7 and 8 carry.
- 1.08.010(B) says "unless otherwise provided", which every row drops.
- Row 5's topic, chapter 15.04, has its own penalty section: 15.04.050(A), "may be punished by a fine in accordance with the Chapter 1.08", a fine only. Row 5 gives only the general fine-or-jail paragraph.
- **Fix:**
  1. Rows 1, 2, 4: replace "Since Ordinance No. 6, 2026 (adopted June 16, 2026), chapter 1.08 allows" with "As amended by Ordinance No. 6, 2026, an emergency ordinance adopted June 16, 2026, chapter 1.08 allows". Change "and the municipal court is a court of record (section 1.08.050)." to "each day of a violation is a separate offense unless otherwise provided, and the municipal court is a court of record (section 1.08.050). These sections are as Ordinance No. 6, 2026 prints them; check the current chapter 1.08."
  2. Rows 5, 7, 8:
     - Change "and amended the general penalty: anyone found guilty" to "and amended the general penalty, which now reads that anyone found guilty".
     - Change "and each day of a violation is a separate offense (section 1.08.010)" to "and each day of a violation is a separate offense unless otherwise provided (section 1.08.010)".
     - Replace "the city recodified its code the same day (Ordinance No. 5, 2026), so check the current chapter 1.08." with "the City Council adopted it after the codification ordinance at the same meeting (Ordinance No. 5, 2026), so check that the current chapter 1.08 shows them."
  3. Row 5: before the Ordinance No. 6 sentence, insert: "Under the posted chapter 15.04, violating the chapter or a code it adopts is unlawful and "may be punished by a fine in accordance with the Chapter 1.08", each day is a separate offense, a continuing violation is a nuisance the city may abate, and the city may go to court to stop a violation (section 15.04.050)." Use the same sentence in the open burning row's new penalty paragraph (S2).

**m6. Housing upkeep: two dropped conditions** (`edu-housing-maintenance-delta`; part of the drafter's question 8).

- 15.04.070(A)(4) covers structures "lawfully using an existing cistern or well as of September 1, 2001". The row's "since" reads as "started after".
- 15.04.060 also requires weather-resistant and rot-resistant materials (A), keeps fences out of the corner-lot sight triangle (C), and bars fences that "create a safety hazard" (D). The row gives only (B) and (E).
- **Fix:**
  - Change "a home lawfully on a cistern or well since September 1, 2001" to "a home lawfully using a cistern or well as of September 1, 2001".
  - Replace the "**Fences.**" bullet with: "- **Fences.** Fences must be built of weather-resistant (or treated or painted) materials, with rot-resistant parts in the ground; they must be built and kept so they don't create a safety hazard, kept out of the sight distance triangle on corner lots, and kept in good repair. Missing, broken or loose boards, chipped, faded or peeling paint or stain, warped or delaminated boards, loose chain link, or leaning or poorly braced fencing is prima facie evidence a fence isn't in good repair, and plywood, pressboard, pallets and similar materials may not be used (section 15.04.060)."

**m7. Housing upkeep: the alarm bullet's pointer is wrong and its two exceptions aren't tied together** (`edu-housing-maintenance-delta`; this answers the drafter's question 4).

- The IPMC statement is right for the posted chapter. 15.04.010's list has no IPMC, and the IEBC 1401.2 amendment deletes "and the International Property Maintenance Code".
- The IFC 1101.1 reading keeps both exceptions, but it states them side by side:
  - Exception 1 says chapter 11 "does not apply" to detached one- and two-family dwellings and IRC townhouses.
  - Exception 3, the distinct-hazard power over 1103.8 and 1103.9, sits inside chapter 11. Read together, the power doesn't appear to reach those homes. The row should say so, so a house landlord doesn't think the fire official can order retrofits there under this power.
- The IBC 915.2.1 and IRC 315.3 amendments change those codes' detector rules, which apply to buildings built or altered under them.
- "State law requires carbon monoxide alarms in rental homes (see Colorado's entry on habitability duties)" points to `edu-habitability-operational-duties-co`, which doesn't mention alarms. The state row is `edu-alarm-duties-co`, called "Colorado's entry on alarm duties" in five VERIFIED local rows.
- **Fix:**
  - Change "The city's amendments to the building and residential codes say carbon monoxide detection" to "For buildings built or altered under them, the city's amendments to the building and residential codes say carbon monoxide detection".
  - Replace "; the same amendments say the fire code's chapter on existing buildings doesn't apply to detached one- and two-family dwellings and townhouses governed by the residential code (section 15.04.030, International Fire Code chapter 11)." with ". The same amendments say that chapter (on existing buildings) doesn't apply to detached one- and two-family dwellings and townhouses governed by the residential code, so read together the power doesn't appear to reach a detached house, duplex or townhouse (section 15.04.030, International Fire Code 1101.1, Exceptions 1 and 3)."
  - Change "(see Colorado's entry on habitability duties)" in that bullet to "(see Colorado's entry on alarm duties)".

**m8. Travel homes: dropped conditions, and two parking rules stated without how they fit** (`edu-travel-home-delta`).

- 15.52.030(B) also bars parking "to create a traffic hazard".
- 15.52.020(B) also allows a mobile home under 400 square feet on a designated travel home park space.
- 17.04.220(B)(1)(a) is an exception to the zoning setbacks ("may be parked anywhere upon property"). 15.52.030(B) allows parking only "within the setbacks". The row gives both without saying they differ.
- **Fix:**
  - In "**Parking one.**", change "but not on public property in substantially the same place for more than thirty-six hours (section 15.52.030(B)); the zoning chapter lets travel homes and trailers be parked anywhere on a property if they're kept properly licensed and in neat, working condition (section 17.04.220(B)(1)(a))." to "but not so as to create a traffic hazard, or on public property in substantially the same place for more than thirty-six hours (section 15.52.030(B)). The zoning chapter's setback rules make an exception letting travel homes and trailers be parked anywhere on a property if they're kept properly licensed and in neat, working condition (section 17.04.220(B)(1)(a)); the two chapters don't say how they fit, so the cautious course is to keep a parked travel home within the setbacks."
  - In "**Mobile homes.**", change "only in a licensed mobile home park space with an occupancy permit," to "only in a licensed mobile home park space with an occupancy permit (or, if under 400 square feet, on a designated space in a licensed travel home park),".

**m9. City utilities: the electric figure's table heading, and a missing citation** (`edu-utility-service-delta`; this answers the drafter's question 5).

- The figures match the schedule: $40, $25, $10, $40 and $40 fees; water $43 with 2,000 gallons; sewer $46; trash $20 for 96 gallons.
- The residential electric $26.50 sits in "TABLE 8D – ELECTRIC 2025 RATES" in both 2026 schedules. Leaving out the container size is a sound call.
- The row relies on 15.04.070(A) (Tri-County water) but has no citation line for chapter 15.04.
- **Fix:**
  - Change "and residential electric ($26.50)" to "and residential electric ($26.50, in a table the 2026 schedule heads "ELECTRIC 2025 RATES")".
  - Add a READ citation line: "City of Delta, Delta Municipal Code chapter 15.04 (Building Regulations; posted PDF), https://www.cityofdelta.net/DocumentCenter/View/2610, read 2026-12-14".

**m10. Litter and junk: a softened duty, dropped conditions, and the posted copy is a comparison draft** (`edu-litter-junk-delta`; part of the drafter's question 8).

- 8.16.010(A) says receptacles "shall have lids closed whenever possible". The title and lease sentence say "closed receptacles".
- 8.16.020(A)(2) needs a receptacle "installed on such property".
- 8.16.020(A)(3) covers a wrecking, salvage or junk yard "subject to a conditional use permit or is an approved commercial use", and only where "the junk is reasonably related to the permitted use and is otherwise in compliance with all applicable rules, regulations, and laws". The row drops that condition.
- The posted file is a Litera Compare of drafts 3 and 4 (July 31, 2026) carrying both reading signatures. The August 4 minutes say "the requested exemption changes were added since first reading", which fits draft 4 being the adopted text.
- **Fix:**
  - Title: "Litter and Junk: Tenant and Owner Must Keep Litter in Lidded Receptacles Emptied at Least Monthly, and Junk Enclosed, Screened or in a Receptacle".
  - In "**Junk.**", change "is in a trash receptacle the person is authorized to use, or is at a permitted wrecking, salvage or junk yard or approved commercial use" to "is in a trash receptacle installed on the property that the person is authorized to use, or the property is a wrecking, salvage or junk yard under a conditional use permit or an approved commercial use, and the junk is reasonably related to that use and otherwise lawful".
  - In the lease paragraph, change "keep litter in closed receptacles" to "keep litter in lidded receptacles, with the lids closed whenever possible".
  - In the notes, record that the posted copy is a Litera Compare of drafts 3 and 4 (July 31, 2026). The blue "or is an approved commercial use" is a change between drafts (the exemption change the August 4 minutes mention), not a code amendment mark, and the row follows draft 4.

**m11. Weeds: the title states a flier as the rule** (`edu-weeds-delta`).

- The body rightly calls the flier the city's summary, but the title doesn't. The snow and burning titles do ("The City Says", "Says the Police FAQ").
- The 8.20.010(B) quote and the (A) summary match the image.
- **Fix:** Title: "A City Flier Says Weeds May Be No Higher Than 6 Inches, From the Property Line to the Middle of the Street and Alley, for Owners, Lessees and Occupants". (The currency sentence is in m4.)

**m12. Sidewalk snow: drop the nuisance-notice paragraph** (`edu-sidewalk-snow-delta`; this answers the drafter's question 6).

- 31-15-401(1)(c) covers "a nuisance committed on the property by a tenant in lawful possession".
- The Snow Removal page puts the sidewalk on "Each property owner". Nothing read calls an uncleared sidewalk a nuisance, and the code section is unread.
- The VERIFIED snow rows that carry the paragraph (Avon, Brighton, Durango, Montrose, Glenwood Springs, Gunnison) rest on code text. Here the paragraph's premise isn't shown.
- **Fix:**
  - Delete the paragraph beginning "Colorado law says a city may hold you liable for a nuisance" and its citation line (C.R.S. 31-15-401(1)(c)).
  - In the notes, replace drafting call (3) with: "no 31-15-401(1)(c) paragraph: the page puts the duty on the owner and nothing read makes an uncleared sidewalk a nuisance; restore with the code section if it does (check round 1, m12)."
  - Add chapter 12.08 (Street and Sidewalk Use Regulations, which Ordinance No. 6, 2025's 2.14.020(I) lists) to the LEAD line as a likely home of the rule.

## Drafter's questions

1. **Household.** The definition is stated fairly, and asking Planning is right. See m3.
2. **County lodging tax.** It reaches short stays in the city. The state's list, the statute and the absence of any city lodging tax agree, and the county row's line is a scope statement. See m1. The city's own tax question is S1.
3. **Short stays.** "Isn't settled" is the right reading. Add the hotel and motel use. See m2.
4. **IFC and IPMC.** The IPMC statement is right. Tie the exceptions together and fix the pointer. See m7.
5. **Fees.** The figures are right. Note the 2025 table heading. See m9.
6. **Snow.** No. See m12.
7. **Penalties.** The 1.08 text is right and is the later text. Fix "Since", add the caveat everywhere, and add 15.04.050. See m5.
8. **Wording flips.** I found no may/must flip and no and/or change. Dropped conditions: S2 (the FAQ's permission against the code's limits), m6, m8, m10. Softened duty: m10 ("whenever possible").

## Gaps searched

- **Open burning:** S2.
- **Camping on private property** (9.04.300(B): unlawful "without the express consent of the property owner"). It is in Ordinance No. 5, 2025, whose posted copy leaves the second reading date blank. Ordinance No. 6, 2025 (September 2025) lists 9.04.300 among the sections code enforcement may enforce, which suggests it was adopted. Leave it as a lead for the travel home row, as the drafter did. If confirmed, add one sentence there.
- **Code enforcement of chapter 17.04** (2.14.020(P)). Rows 1 and 2 could say so, as rows 4, 5, 7 and 8 do for their chapters. This is optional, not a finding.
- **Tree care** (chapter 12.16, enforced under 2.14.020(K)). Unread (Municode). Add it to the leads.
- **Refuse billing** (mailed the 10th, due the 30th). Not needed in the row.
- I agree with the rest of the drafter's "Not drafted" list. I found no rental license, no short-term rental license, and no tenant-protection rule in the corpus.

## Closing test

- **Can close after their fixes and a clean round 2** (they rest on texts the city still presents as current, or on dated adopted ordinances, each saying to check the current code):
  - household (m3, m5): posted chapter 17.04
  - short stays (m2, m4, m5): posted chapter 17.04
  - travel homes (m4, m5, m8): posted chapter 15.52
  - housing upkeep (m4, m5, m6, m7): posted chapter 15.04
  - litter and junk (m5, m10): Ordinance No. 8, 2026, adopted after the recodification
  - weeds (m4, m5, m11): the flier quotes 8.20.010(B) word for word with its section number; the row states it as the flier's, as the drafter proposed
  - sidewalk snow (m12): the page stated as a page, with no code claims once the nuisance paragraph is gone
- **Must wait on Municode:**
  - lodging (S1, m1): chapter 3.04 decides whether the city taxes any rent
  - city utilities (m9): Title 13 and chapter 8.12 hold the account, deposit, shut-off and owner-liability terms that are the row's point
  - open burning (S2): 15.04.030 sends open burning to chapter 8.08, which is unread

A round 2 is needed because of S1 and S2.
