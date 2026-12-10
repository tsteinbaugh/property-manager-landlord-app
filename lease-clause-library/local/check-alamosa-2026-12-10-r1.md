# [Local law] Alamosa city (GEOID 0801090): independent check, round 1 of at most 3 (SOP rule 80)

*Checked 2026-12-10 by Claude Code, a fresh agent that didn't draft the rows. Read-only on the repo apart from this report. The fixes are in an apply script in the checker's scratchpad (see the end); nothing has been applied.*

## What was checked

- **Rows:** all 11 rows ending `-alamosa` (not `-alamosa-county`) in `local-clauses-CO.csv` (20 fields, LF file; all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS, jurisdiction 0801090, last_checked 2026-12-10), and their 79 lines in `citations-local-CO.csv` (57 READ, 22 LEAD; 10 fields each; CRLF, no bare LF; all NEEDS_REVIEW).
- **Decision log:** "Alamosa city: drafting (2026-12-10)", with its 7 questions, judgment calls, leads and overlap note.
- **Corpus:** `~/local-corpus-build/CO/alamosa/`.
  - `MANIFEST.sha256` passes in full; all 126 raw files in `SOURCES.txt` match their SHA-256 (two lines are no-body notes, as logged). The fine schedule's two copies and Ordinance 16-2018's two copies are byte-identical, as the log says.
  - `fetch-log.tsv`: 128 lines, 120 HTTP 200, one 202, five 403, one 404, one 406, as the log says.
- **City sources read whole:** Development Services (the STR paragraph and FAQ); Sales Tax & Business License; Finance; Municipal Court; Utilities; Water & Wastewater Department; Trash Collection; Recycling; Turf Watering Schedule; Water Conservation; the March 11 and April 7, 2026 news posts; Police Department Hours & Fees; Building Department; Adopted Building Codes; the 2023 residential plan requirements; the Contractor's License Application; the building permit application; the 2023 permit fee schedule; the 2009 permit-exemption sheet; the report-a-problem pages; Legal and Legal FAQ; Fire Department Services and Inspections; Housing Language Basics; the Water Efficiency Plan (section 7 and its screening table).
- **Fine schedule:** all 12 pages, by layout text and page by page. **Ordinance No. 16-2018:** all 3 pages on rendered page images (scratch, deleted), against the text layer.
- **Saved 2026 C.R.S., whole sections:** 13-10-103; 13-10-113; 18-18-406(3); 29-25-112; 30-11-107.5(1), (1.5), (2), (3)(a); 31-15-401(1)(c), (d)(I); 38-12-103(1), (3.5); 38-12-503(1)-(3)(e); 39-26-704(3).
- **State tax sources:** the July-December 2026 rate workbook (SHA-256 14c1d97d..., as cited; By Name row ALAMOSA 300001: 8.4 = State 2.9 + County 3 + City 2.5, no self-collected home rule mark, exemptions E, G, H, none about lodging) and the DR 1003 transcript (county lodging districts, LMD table, cities page intro).
- **Parents and topic keys:** read in a scratch join (`library.py join`): `no-sublet-assign`, `edu-rent-tax-co`, `landscaping-irrigation`, `edu-fire-code-standard-co`, `edu-municipal-utility-lien-co`, `pet-policy`, `snow-removal`, `edu-cannabis-co`, `parking-vehicle-rules`, `no-disturbance`, `edu-habitability-operational-duties-co`. Every pairing matches the VERIFIED municipal rows (Montrose, Brighton, Greenwood Village's check, the Alamosa County rows). Each clause sentence the bodies quote matches its parent.
- **Overlap:** the 13 VERIFIED Alamosa County rows. Each covers unincorporated land (or says so); the city rows reuse their wording where noted and don't contradict them.
- **Quote check:** my own (`python3 -I`, lowercase alphanumerics, over the city's `txt/`, the DR 1003 transcript and the saved C.R.S.).
  - All 53 double-quoted passages in the 11 titles and bodies were found (54 after the fixes, all found).
  - 18 planted near-misses: 17 absent ($500 STR fee; "no cap"; $100 deposit; due the 15th; Monday watering for even and odd addresses; 6 pm to 9 am; 9:00 a.m.; two days per week; five business days; burning "allowed"; "not a court of record"; $5.00 license; $150 second violation; May 1 to September 30; refund after 6 months; bills by the 10th). One ("within twenty-four hours") is present, in the statutes only; no row quotes it.
  - Every single-quoted passage the fixes add to notes and citation lines was found.
- **Guard:** `check-local.py` passes on the live files, and on a scratch copy after the apply script.
- **Background work:** none was started.

## Result

- **Serious findings: 0.**
- **Minor findings: 13.** Eleven are fixed by the apply script (all 11 rows, 41 field edits; 8 citation lines edited, 1 added). Two are for the lead session: a missing contractor licensing and permit row (m12) and two log points (m13).
- **No flag is needed.** The drafter's reasoning holds: nothing read makes a state sentence of silence untrue.
- **Status:** every row stays NEEDS_REVIEW (see "Which rows can be VERIFIED").

## What holds (row by row)

- **Short-term rentals:** the STR paragraph and the $750 and $300 sentence are quoted exactly; the subletting clause sentence matches `no-sublet-assign`; the 30-day figure is the state's (39-26-704(3)). Fixes in m1 and m8.
- **Lodging tax:** 8.4 = 2.9 + 3 + 2.5 matches the workbook; "contracts with the State of Colorado for sales tax collection and reporting" and the sales tax license sentences are exact; DR 1003's 2% and "Alamosa County limits", and the 4% LMD, are right; 30-11-107.5(1) is read whole and stated right ("except that the tax does not apply within any municipality levying a lodging tax"); 29-25-112(1)(a), (c) are right; the ordinary-lease bullet matches the VERIFIED county row and 39-26-704(3)(a), (b). Fixes in m1 and m4.
- **Water waste:** the list a) to h) matches the page images item by item, with every exception on its own item: a)'s 21-day new turf and golf greens; b)'s four uses, b)4's "so long as the system is attended throughout the period of operation"; e)'s two exceptions; g)'s "more than ten business days after notice". "Includes, but is not limited to" is kept as "includes, but is not limited to". "Seed or sod" for b)1's "from seed to sod" changes nothing (confirmed on the image). First reading May 16 and adoption June 6, 2018 match page 3 (the seal covers part of "APPROVED AND"; "ADOPTED after public hearing the 6th day of June, 2018" is clear). The turf page's hours, odd and even days, no Mondays, its three exceptions and the $50/$100/$200 and fourth-violation line are exact. Fix in m5.
- **Open burning:** both posts say "Open burning within city limits is prohibited."; the March post's guidelines are for county limits only, and the row doesn't state them; the red flag list and the trail smoking ban are exact; 7-2 is "*" (mandatory court) on the schedule. Fixes in m1, m6, m7.
- **Utility billing:** the in-person application, the $50 deposit with both refund cases, "by the 5th" and "the last day of the month", 2,400 accounts and the district's 1,700 residents, the meter box sentence and the $70 toter fee are exact. The Utilities page's rate links do go to chapter 20 (sections 20-31, 20-5 and 20-10 by nodeId). The 38-12-103(1)(b)(II) sentence is right: (II) is "Nonpayment of utility charges", with no lease-listing condition (that's (III)); "so say in the lease which city charges the tenant pays" is advice, not a condition, and matches VERIFIED Montrose. Fix in m9.
- **Dogs:** every figure matches page 11 ($2.00 and $10.00 licenses; 3.31 $75, $150, SUM; 3.46 $75; 3.96 "75"; 3.5, 3.66, 3.69, 3.7 SUM; 3.67, 3.68, 3.73, 3.75 $75; 3.4, 3.32, 3.78 SUM). Fixes in m1, m2, m3.
- **Snow:** 16-21 $100.00 is right; the snow clause paragraph matches `snow-removal`; 31-15-401(1)(c) is right. Fixes in m1, m2.
- **Home grows:** 4-172 to 4-176, each "*", match page 7; 18-18-406(3)(a)(II)(A), (B) are right, with "county, municipality, or city and county" and the medical exceptions kept; "The state's own personal limits still apply" points to the parent. Fixes in m1, m2, m10.
- **Junk vehicles and parking:** 14-33 and 14-56 ($100, $200, "*") match page 9; 19-41 A, B, C-1, C-2 ($25) and 19-43 A ($20), B-1 and B-2 ($25) match pages 6 and 12; the parking clause sentence matches `parking-vehicle-rules`. Fixes in m1, m2.
- **Noise:** 11-43 "*" (page 8), 14-2 "*" and 14-71 $100.00 (page 9) are right; the clause sentence matches `no-disturbance`. Fixes in m1, m2.
- **Property maintenance code:** the handout's list ("2023 NEC 2021 IPC 2018 IRC 2018 EBC 2018 IPMC 2018 IFC") and the Adopted Building Codes page (2015 IBC, IRC, IMC, 2009 ECC, no IPMC, placeholder text) are stated right; the habitability paragraph matches the VERIFIED county row and 38-12-503(2)(b), (3)(e)(I). Fixes in m1, m11.
- **Penalty paragraph (9 rows):** "is a court of record" is exact; 13-10-113(1)(a) (364 days, $2,650), (1)(b) (yearly inflation adjustment) and 13-10-103 (a home rule city may supersede article 10 except listed provisions, among them 13-10-113(1.5), not (1)) are read right. It says Alamosa is home rule, on the city's own words (Sales Tax and Finance pages, the 2024 Policy Manual). No row gives a city fine as if the code set it beyond the schedule's printed figures.
- **Citation lines:** all 79 have 10 fields, CRLF, jurisdiction 0801090; each READ note matches its source (page numbers aside, m2); each LEAD line names the Municode challenge or the off-site link.

## Minor findings

Fixed by the apply script:

**m1. Research wording in 9 bodies (10 passages).**
- "this entry rests on the page alone" (short-term rentals); "read for this entry" (lodging); "Until section 7-2 is read" (burning); "isn't stated in what was read" (dogs); "which wasn't read for this entry" (snow, grow twice, junk vehicles, noise, property maintenance code). None is in a VERIFIED row; landlord text says what the source does or doesn't say, and the reading record goes in notes.
- Fix: each restated plainly ("The schedule names the sections only, not what they require."; "that is in section 16-21 of the city code. Until you've checked that section, ..."; "are in the city's code."). No claim changes.

**m2. Fine schedule page numbers are off by one (6 rows' notes, 6 citation lines).**
- The PDF's pages are court costs 1, Model Traffic Code 2-6, City Ordinances 7-10, Animals 11, Parking 12 (each page's own "Page N of 12" footer agrees). The notes say grow page 6 (is 7), noise 7-8 (8-9), snow and junk 8 (9), burning 9 (10), dogs 10 (11), parking 11-12 (12; 19-41 and 19-43 also print on page 6). The citation lines say "City Ordinances pages 6-9 ...; Animals page 10; Parking pages 11-12".
- Fix: corrected in the 6 notes and the 6 fine schedule lines.

**m3. Dogs: the printed section numbers may be wrong, and the body sends the landlord to "that section" (3.5).**
- The schedule's animal list runs 3.3, 3.4, 3.10, 3.12 D, 3.31, 3.32, 3.46, **3.5**, 3.66 ... 3.69, **3.7**, 3.70 ... 3.78, **3.9**, 3.96, 3.97. "3.5" and "3.9" sit where 3-50 and 3-90 would; "3.7" (unprovoked bite) sits just before "3.70" (treatment of animals). The numbers look like they lost a trailing zero in the spreadsheet. A landlord looking up section 3-5 may read the wrong section.
- Fix: the intro says "with the section number it prints for each"; the number-of-animals sentence points to the code's animal chapter (chapter 3), not "that section". The notes and the chapter 3 LEAD line say to read chapter 3 whole. Bullets keep the numbers as printed.

**m4. Lodging: the county lodging tax course leaves the landlord without a course, and misses a city lodging tax (drafter's question 5).**
- DR 1003 gives Alamosa County's boundary as "Alamosa County limits" and names no town as left out, while it marks omitted towns for other districts: "Archuleta County limits (Pagosa Springs omitted)", "Clear Creek County limits (Georgetown omitted)", "Sedgwick County limits (Julesburg omitted)". That points to the county tax applying in the city. "Ask the Department of Revenue" alone isn't a course. And the short stays bullet ("the county lodging tax unless the city levies its own ... through the Colorado Department of Revenue") gives no course if the city does levy one: a city lodging tax would be the city's to collect, not the county's.
- The Sales Tax page also says "All retailers, with a physical presence in the City of Alamosa, are required to have a business license." The cautious course names only the sales tax license.
- Fix: the bullet adds the DR 1003 point and makes the course "treat the county lodging tax as applying in the city unless the Department of Revenue or the city's Finance Office tells you in writing that the city levies its own". The short stays bullet collects the county tax and, if the city has its own, the city's instead, as the city directs. It adds the business license sentence. Whether the tax is a "retail sale" stays unstated, as the drafter chose.

**m5. Water: the ordinance behind the turf page is named in a saved source (drafter's question 3).**
- The city's Water Efficiency Plan (October 2020, section 7.2, page 23; saved as `raw/city-of-alamosa-water-efficiency-plan.pdf`) says "on May 20th, 2020, the Council passed Ordinance No. 12-2020, 5-2 that restricts the use of water, and limiting times when residents may water their lawns." The notes call the page's ordinance unnamed (LEAD). Section 20-36 may have been changed by it, so the body's 2018 text may not be current.
- Fix: the body adds one sentence naming Ordinance No. 12-2020, saying 20-36 may have changed since 2018, and that the page's schedule also keeps within the 2018 days and spray hours. The notes are updated, the LEAD line names 12-2020, and a READ line is added for the plan.

**m6. Burning: the red flag course for grills doesn't hold for the stricter case (drafter's question 4).**
- "Tell your tenants to check with the Alamosa Fire Department before using it during a red flag warning" is a service request, not a course. If a charcoal grill counts as burning, or the department isn't reached, the tenant has no rule. The April 7 post says, under "Do NOT burn during a Red Flag Warning", to "Avoid using equipment that creates sparks".
- Fix: "if your rules allow a grill, say that no charcoal or wood grill is used during a red flag warning (the April 7 post says to avoid using equipment that creates sparks), and that the tenant follows any fire restriction the city announces." Gas grills are neither allowed nor banned, as before.

**m7. Burning: the yard waste sentence drops two conditions.**
- The April 7 post names the Rickey Recycling Center for "Residents and businesses who pay for municipal trash services". The Recycling page offers green-toter pickup only "from the first Monday in April to the last Monday in November", by phone sign-up. The body said only "the Rickey Recycling Center or the city's green-toter pickup".
- Fix: both conditions kept.

**m8. Short-term rentals: the cautious course's reach and "permit".**
- The page doesn't say how short a stay the city's STR rules cover. The course starts at the state's 30 days, which may not be the city's line. "Wait for a permit" names something the page doesn't (it names an application and a waitlist).
- Fix: the course reaches "any stay of less than 30 days ..., or any stay that isn't an ordinary lease". It says "wait for the city's approval".

**m9. Utility billing: the account bullet drops the page's condition.**
- The page: "If you are moving to Alamosa and want to have City of Alamosa water and sewage service, as well as refuse collection service, you must complete ...". The body: "Whoever wants ...".
- Fix: "Someone moving to Alamosa who wants city water, sewer and trash service "must complete ...".

**m10. Home grows: the title says "Odor".**
- The schedule's 4-175 line says only "PERCEPTIBLE"; the body quotes it without saying what it covers, and the title shouldn't either.
- Fix: the title becomes "The City Regulates Growing Marijuana at Home: Location, Number of Plants, Lighting and Ventilation".

**m11. Property maintenance code: the title reads more into the handout than it says (drafter's question 6).**
- "The Building Department Lists the 2018 Property Maintenance Code Among Its Applicable Codes" reads as a code adoption. The source is a handout on what residential building plans must contain, headed "Applicable Building Codes", and the codes page lists no IPMC.
- Fix: "A Building Department Handout Lists the 2018 Property Maintenance Code Among the Codes for Residential Building Plans". The body already says adoption is unknown and gives the course. Keep the row (see question 6).

For the lead session (not in the script):

**m12. A contractor licensing and building permit row is missing.**
- The saved sources support one:
  - The Contractor's License Application (Public Works; `raw/f-Contractors-License-Application.pdf`) has General ($25.00) and Limited ($10.00) licenses and asks for a copy of insurance. The applicant agrees there is "a ten day investigation period before said license is issued" and "not to undertake any work within the city limits until expiration of this time".
  - The building permit application (`raw/f-21BuildingPermit.pdf`) asks for the contractor's "City License". The applicant agrees to "construct, alter or repair the proposed structure in strict accordance with the codes and ordinances of the City of ALAMOSA". It notes that non-compliant public sidewalks must be upgraded if valuation exceeds $20,000 "pursuant to Sec. 16-42 of city ordinances".
  - The permit fee schedule (Revision 8/9/2023) lists "FINE: Roofing/Building without a permit" and "FINE: Occupancy W/O Certificate of Occupancy" at "200% of original permit fee". Permit fees run from $24.
  - The 2009 sheet ("WHAT DO YOU NEED A BUILDING PERMIT FOR? EVERYTHING except the following...") is old (2009 codes); it can be named as old or left out.
- Five places have a VERIFIED or drafted contractor row (Englewood, Arvada, Loveland, Frederick; Glendale in review; recommended for Greenwood Village at its round 1) under `landlord-maintenance`. The log's "Considered, no row" names only the 2009 exemption sheet.
- Draft `edu-contractor-license-alamosa` (topic and parent as at Englewood) from the application form and the 2023 fee schedule before round 2, or record why not. Say the form shows the city licenses contractors; don't say it requires every trade to be licensed, since the form doesn't.

**m13. Two log points.**
- The fine schedule's page 10 lists "7-1 OVERCROWDING" (mandatory court) beside 7-2. The log's search says no occupancy rule was found, and "Considered, no row" doesn't mention it. It sits in chapter 7 with burning, so it is probably a fire-code occupant-load rule, not a household limit. Name it in the log as considered, and add 7-1 to the chapter 7 lead (read with 7-2) so a later round can rule it in or out. Don't draft from the name.
- The log's water judgment call (3) and its leads say the turf page's ordinance isn't named; after m5, they should name Ordinance No. 12-2020 (Water Efficiency Plan, section 7.2).

## The drafter's questions

1. **Fine-schedule rows: keep, or hold snow, noise and parking?** Keep all six as NEEDS_REVIEW and inactive. Each says only what a court fine schedule says (names, sections, fines, mandatory court), says the schedule doesn't give the rule, and gives a course that doesn't guess the rule. That is the Montrose (junk vehicles, noise) and Parker (snow) practice. None can be VERIFIED on a 2019 schedule. With m1, m2 and m3 they stop speaking about research and stop pointing to doubtful section numbers. If Municode stays unreadable in Chrome too, they stay inactive.
2. **"SUM" quoted as printed?** Yes. The schedule never defines it. It also prints "SUM" for reckless driving, speeding over 40 and eluding police, where no set fine fits, so it likely means a summons to court, but the row shouldn't say so on that inference. "In place of a fine amount" is accurate.
3. **Water: "follow the page whenever you water turf"?** Yes, it holds for the stricter case. The page bars watering 10 a.m. to 6 p.m. year-round and allows three set days a week; that meets the ordinance's "three days per week" and its May-October 10-to-6 spray limit, on every reading. The ordinance's other items (c) to h)) still apply and are stated. m5 adds Ordinance No. 12-2020, which is likely the page's source.
4. **Burning: does it hold for a charcoal grill on a dry, windy day?** Not quite: "check with the Fire Department" is a request, not a course (m6). With m6 the lease bars charcoal and wood grills during a red flag warning, on the April 7 post's "Avoid using equipment that creates sparks", without saying the city bans them. Fire pits and wood fires are barred outright, which holds on any reading of "open burning".
5. **Lodging: "ask the Department of Revenue"?** Partly. 30-11-107.5(1) is right. DR 1003 lists no omitted town for Alamosa County, unlike three other districts, so the cautious course is to treat the county tax as applying in the city unless told otherwise in writing. If the city has its own lodging tax, that is collected as the city directs (m4).
6. **Property maintenance code: keep or drop?** Keep, with m11's title. The handout is the city's own and recent (2023 by its file name; the permit fee schedule is dated 2023 too), and the course (get the 2018 edition, check the rental, act on any city notice) costs a landlord little and holds if the code was adopted. The body says what the handout is and that the codes page lists none. It can't be VERIFIED until the adopting ordinance is read.
7. **May/must, and/or, dropped exceptions.** Checked in every row. Found: a dropped condition ("If you are moving to Alamosa", m9); dropped conditions on yard waste (m7); "permit" for an approval (m8); a title word the source doesn't say ("Odor", m10); a list title read as adoption (m11). Kept right: every 20-36 exception on its own item and "includes, but is not limited to"; the turf page's three exceptions; the deposit's two refund cases; 18-18-406's "county, municipality, or city and county" and the medical exceptions; 13-10-103's exception list with (1.5) and not (1); 38-12-103(1)(b)(II) without a lease-listing condition; the March post's county-only guidelines left out.

## Which rows can be VERIFIED

None yet: the drafter's log agrees. The code and charter are only on Municode (library.municode.com/co/alamosa; refuses the shell, Chrome not tried), the fine schedule is from 2019, and the penalty paragraph's general penalty section is unread. Each row can close once the sections below are read in Taylor's Chrome, one page at a time, and checked against the row (or the row is narrowed to them), along with the ordinances adopted since 2019 that touch them (the council portal, cityofalamosa.diligent.community, loads by script):

| Row | What it waits on |
|---|---|
| All 9 with the penalty paragraph | The Charter's court and penalty provisions and the general penalty section (fine and jail limits, any court-of-record ordinance) |
| Short-term rentals | The spring 2022 STR ordinance (definition: how many days; zones, caps, waitlist, fees, permit or license, host duties) in chapter 21 or wherever it sits; the STR Regulations on the city's Google Drive link, if the source rule allows |
| Lodging tax | Whether the city levies a lodging tax (the code's tax chapter, or DR 1003's Cities with Local Lodging Tax page, Alamosa row); the code's definition of retail sale as it reaches lodging |
| Water waste | Section 20-36 as it stands now, and Ordinance No. 12-2020 (May 20, 2020): the turf schedule's days, hours, season and penalties |
| Open burning | Chapter 7: 7-2 (what open burning covers: fire pits, chimineas, charcoal or gas grills; any fire restriction power) and 7-1 (overcrowding) |
| Utility billing | Chapter 20: rates (20-5, 20-10, 20-31), deposits, who may hold an account, shut-off and lien provisions |
| Dogs | Chapter 3 read whole (the true section numbers; at large, license, vaccination, quantity of animals, vicious animal, barking, waste) |
| Snow | 16-21 (who must clear what, how soon) |
| Home grows | 4-172 to 4-176 (plant limit, location, lighting, "perceptible", ventilation) |
| Junk vehicles and parking | 14-33, 14-56 (junk vehicle definition, abatement) and 19-41, 19-43 (the 72-hour limit, semi-trucks, all-night and alley parking) |
| Noise | 11-43, 14-2, 14-71 (what unreasonable noise is; whether an owner who allows it is covered) |
| Property maintenance code | The building code adoption ordinance (whether the IPMC, which edition, and its local amendments) |

## Rule 80: passages edited this round (read against their sources at the next round)

- **`edu-short-term-rental-alamosa`:** "...; the ordinance itself is in the city's code."; "So before you offer any stay of less than 30 days (...), or any stay that isn't an ordinary lease, read ..."; "if the zone is full, wait for the city's approval before you take bookings."
- **`edu-lodging-tax-alamosa`:** the County lodging tax bullet from "The list names no town ..." to "... that the city levies its own."; the Short stays bullet from "get a state sales tax license and the city's sales tax license and business license ..." to "... in place of the county's."
- **`edu-water-waste-alamosa`:** "The city's Water Efficiency Plan (October 2020) says the council passed Ordinance No. 12-2020 ... spray hours."; the notes' Water Efficiency Plan sentence.
- **`edu-open-burning-alamosa`:** "The rule itself is in section 7-2 of the city code; the cautious course is ..."; the grill clause after the semicolon ("if your rules allow a grill, say that no charcoal or wood grill ..."); the yard waste sentence; the notes' grill and green-toter sentences.
- **`edu-utility-billing-alamosa`:** the Opening an account bullet's first words ("Someone moving to Alamosa who wants ...").
- **`edu-dogs-alamosa`:** "... with the section number it prints for each:"; "In particular, the schedule doesn't say how many animals a home may keep (its quantity of animals line), so check the city code's animal chapter (chapter 3) ..."; the notes' section-number sentence.
- **`edu-sidewalk-snow-alamosa`:** "... that is in section 16-21 of the city code. Until you've checked that section, the cautious course ...".
- **`edu-home-marijuana-grow-alamosa`:** the title; "The schedule names the sections only, not what they require."; "Since the schedule doesn't give the city's plant limit, ...".
- **`edu-junk-vehicles-parking-alamosa`, `edu-noise-alamosa`, `edu-property-maintenance-code-alamosa`:** "... are in the city's code."; the property maintenance code row's title.
- **Notes in all 11 rows:** "Drafted 2026-12-10 by Claude Code; independent check pending ..." becomes "Drafted 2026-12-10 by Claude Code. Check round 1 (2026-12-10, check-alamosa-2026-12-10-r1.md) applied: <what>. Check rounds 2 and 3 (at most) pending, then rule 80 reads and the place spot-check." Six rows' fine schedule page numbers are corrected.
- **Citation lines:** edited: the 6 fine schedule lines (page numbers), the water row's turf-ordinance LEAD line (names Ordinance No. 12-2020), the dogs row's chapter 3 LEAD line (section numbers). Added (READ): the water row's Water Efficiency Plan, section 7.2, after the Turf Watering Schedule line.
- **Not changed:** status and last_checked, in every row and line; topic keys, parents, rule types.

## Apply script

- **Location:** `/tmp/claude-1000/s/073765674145/scratchpad/ac1/tools/apply-alamosa-r1.py`.
- **What it does:** edits named fields (title, bodyText, notes only) by row id in `local-clauses-CO.csv`, and edits and inserts named citation lines in `citations-local-CO.csv`, against the live files. Rows are found by id, so lines other units append meanwhile don't matter.
- **Safeguards:**
  - Byte-exact, keeping LF in `local-clauses-CO.csv` and CRLF in `citations-local-CO.csv`; refuses a file with the wrong line endings.
  - Refuses any field edit whose old text isn't found exactly once (in the field and in the record), any edit that changes more than its field, any row not of jurisdiction 0801090, any citation line not found exactly once by its prefix, any line edit whose old text isn't found exactly once or that touches more than the notes field, and any new line already present or not 10 fields.
  - Never edits status, last_checked, topic_key, parent_row or id. Writes nothing unless everything applies; refuses unrecognized arguments.
- **Tested on a scratch copy** (the five `*-CO.csv` files and `check-local.py`):
  - 41 field edits, 8 line edits and 1 line insertion applied.
  - Only the 11 named records changed, and only in title, bodyText and notes (759 rows, every other row identical; no CR in the LF file). Only the named citation lines changed (one line added; no bare LF).
  - `check-local.py` passes. Quote check: 54 quotes, 54 found; every single-quoted passage added to notes and lines found; a scan of titles and bodies for research words (read, LEAD, Municode, entry, row, research and the like) finds nothing.
  - A second run refuses (old text no longer found).

Usage (from any folder):

```
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/ac1/tools/apply-alamosa-r1.py --dry-run
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/ac1/tools/apply-alamosa-r1.py
```

(`--root DIR` points it at another copy of the repo; it defaults to /home/tsteinbaugh/property-manager-landlord-app.)
