# Clear Creek County, unincorporated (GEOID 08019): independent check, round 1 (2026-12-18)

Scope: the 13 Clear Creek County rows in `local-clauses-CO.csv` (lines 10941 to 11050; all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS) and their 31 lines in `citations-local-CO.csv` (lines 5626 to 5656, all READ). I read the drafting record ("Clear Creek County: drafting (2026-12-18)" in the decision log). I did not draft these rows. I read them against:

- the county's pages, ordinances, resolutions, regulations, agendas and minutes (`~/local-corpus-build/CO/clear-creek-county/txt/`, `ocr/`, `derived/`, `raw/`);
- page images I rendered and viewed myself: OWTS Regulations page 45 (Table 7-1, 4 to 6 bedrooms), Ordinance No. 14 pages 2 and 5, Resolution 2019-14 page 1;
- the state files in `raw-state/` (DOR rate-change page and memo, DWR Guideline 2016-1), the DR 1003 transcript and the July-December 2026 rate workbook (`../county-lodging-2026-12-02/`, workbook read with `tools/xlsx-rows.py`);
- the saved 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`, titles 25, 29, 30, 35, 38, 39) and the saved Census files (`_state/census/`);
- the parent rows (through `library.py join` to the scratchpad), and the VERIFIED Logan County, Park County and Sheridan rows the drafter reused.

I edited no row and made no web or browser request.

**Result: 2 serious and 12 minor findings.** The round isn't clean.

- **S1 (household and septic rows):** both say the county sizes septic systems at six people for any home with more than three bedrooms. The regulation's own Table 7-1 sizes a four-bedroom home for 7 people, five for 8 and six for 9. The household row turns the wrong figure into an occupancy ceiling ("before leasing to more people than that").
- **S2 (ADU and household rows):** the ADU row leaves out the first half of the county's definition: an ADU is "an accessory building containing living space". The household row sends a landlord who adds "a second kitchen or a separate apartment to a home" to the ADU rules. Under the definitions, a second kitchen inside the main home isn't an ADU. It breaks the one-kitchen limit on a dwelling unit.
- **Quotes:** all exact (45 passages, 0 misses).
- **Clean rows:** contractor licensing. The junk and junk vehicles row's body is clean too; it needs only a citation line (m12).
- **Closing:** every row can close after its fixes and a clean round 2. None needs a new request or a Chrome read.

## Integrity

- **Hashes.** `SOURCES.txt` lists 133 files (130 `raw/`, 3 `raw-state/`). All 133 match (`sha256sum -c`, 0 bad), and those are all the files in the two folders.
- **Quote check (my own, `scratchpad/cc/qc/qc.py`, `python3 -I`):**
  - **Method:** every double-quoted passage of 12 characters or more in the 13 titles and bodies, split at ellipses. Whitespace, case, quote marks, dashes and spacing around punctuation were normalized. Each was searched in `txt/`, `ocr/`, `derived/`, the DR 1003 transcript and C.R.S. titles 25, 29, 30, 35, 38 and 39.
  - **Result:** 45 passages, 0 misses. Each passage was found in the source the row names. The Ordinance No. 21 quotes are in both the packet text and the DocAccess transcript.
  - **Near-misses:** I planted 8, kept outside the corpus, and all 8 were absent:
    - "thirty (31) consecutive days"
    - "not more than five (5) persons"
    - "manage and control the spread"
    - "allow a cat to run-at-large"
    - "portions of incorporated Clear Creek County"
    - "per residential lot"
    - "limited to public property"
    - "TO FIVE PERCENT (5%)"
- **`check-local.py`:** `check-local: OK`. The CSV has 1,141 records, every one with 20 fields.
- **Statutes read (saved 2026 C.R.S.):**
  - 29-20-111 (whole)
  - 29-35-402(21)
  - 30-11-107.5(1) to (3)(a.7)
  - 30-15-101(1), (2)
  - 30-28-124(1)
  - 30-28-124.5 (repealed)
  - 38-12-506 (whole)
  - 39-26-704(3)
- **DOR:**
  - **Memo:** the December 3, 2026 memo lists "Clear Creek County CLD (Lodging Tax) 6.00%" under "LOCAL TAX CHANGES – EFFECTIVE – 01/01/2027". So does the rate-change page.
  - **Workbook:** UNINCORPORATED CLEAR CREEK, 510206, is 5.55 (State 2.9, County 2.65).
  - **DR 1003:** line 24 reads "Clear Creek County limits (Georgetown omitted) | 2%".
- **Parents and topics.** All 13 parents exist, are active and VERIFIED, and are tagged CO. The topic_keys match their parents, with one exception: open fires, `fire-safety-grilling` under `edu-fire-code-standard-co`. That pairing and the camping row's `single-family-zone-lease-limit` parent are the established ones (Logan County and Park County VERIFIED rows). Tags follow the VERIFIED Logan, Park and Sheridan precedents.
- **Research notes in bodyText.** I searched titles and bodies for "transcript", "LEAD", "OCR", "packet", "scan", "not read", "silent", "doesn't say", "source" and similar words. There are no research or team notes. The "county's page says" attributions are statements about the county's own page, as in the precedents.
- **Scans not OCRed.** Resolutions 2019-14 (View/9267) and 2023-17 (View/14588) have empty text layers (0 words), and neither was OCRed. The record gives a reason for skipping them, but its claim that 2019-14 was "rescinded or superseded by R-26-41" isn't supported by anything read (see m9). No body relies on either.

## Answers to the drafter's questions, and the four points the caller named

### The four points

1. **The household row's proposed flag, and its wording of 29-20-111.**
   - **The wording is right.** The row restates 29-20-111(3), (4) accurately and adds the county's limit on top. It says "the state rule controls" and that the limit "isn't a reason to turn away or limit a group of unrelated renters". It never says a state row is untrue. This is the VERIFIED Logan County wording, and it matches the statute I read ("A local government shall not limit the number of people who may live together in a single dwelling based on familial relationship"; limits "based only on" the two listed grounds).
   - **The proposed flag should be dropped (m3).** No sentence qualifies. The parent, `permitted-occupants`, is a lease clause ("The property will be occupied only by ...") and states no silence. The only state sentence on the subject, in `edu-no-single-family-zone-lease-limit-rule-co` ("A local government may not limit how many people live together ..."), states a prohibition. `docs/local-law.md` bars flagging a prohibition, and the county's barred limit doesn't make that sentence untrue. It confirms it.
   - **Precedent.** Logan County and Park County proposed no flag for the same structure. The drafting record also names no target sentence.
2. **The lodging tax's 6 percent on the DOR memo.** Sound.
   - R-26-55 section 5 has the Clerk notify the Department of Revenue only "If approved by the registered electors", at least 45 days before the effective date. The department's official list of changes effective January 1, 2027 carries the county CLD at 6.00%.
   - The row states the figure as the department's listing and keeps "look up the rate for the property's address with the department before you collect". That is no wider than the sources.
   - The title states the rise as fact. That is acceptable on the department's own listing.
3. **Ordinance No. 21 quoted from the Board packet, not the posted transcript.** Sound, with one notes correction (m1).
   - **The texts match.** I compared them myself (normalized, every transcript line of 25 or more letters). The only lines missing from the packet text are the transcript's DocAccess boilerplate and small wording changes: "designee" for "delegee", "and/or" for "and/or or", the refund lines, 15(A) and the appeal line, which differ in layout or punctuation only. Every quoted passage is in both.
   - **The adoption lines aren't independent evidence.** The December 10 packet already reads "ORDERED PUBLISHED IN FULL THIS _15th DAY OF _December_, 2026". So the transcript's matching adoption lines can't show that adoption happened. What does show it is the county's Short-Term Rentals page ("Clear Creek County adopted Ordinance 21 to replace the previously adopted Short-Term Rental Ordinance 19") and the December 15 agenda's item 19 (second reading and adoption hearing). The notes should rest the adoption date on those two.
   - **The recorded copy** isn't needed to close the row. Check for it at the next look.
4. **R-26-41 replacing Resolution 2023-17.** Confirmed.
   - R-26-41 section 19 says "Resolution 23-17 is rescinded effective on the Effective Date referenced in Section 18". Section 18 says "effective immediately upon adoption". The August 4, 2026 minutes show consent item H, R-26-41, "Passed unanimously".
   - **2019-14.** R-26-41 doesn't name it as rescinded. Its recitals mention only that "on May 7, 2019, the Board adopted Resolution No. 19-14". From page 1, 2019-14 is the same-titled predecessor (it repealed 09-45). R-26-41, the later and complete resolution on the subject, is the right basis for the row. The log's "rescinded or superseded by R-26-41" for 2019-14 overstates what was read (m9).

### Drafting questions

1. **Row 1 (packet text):** yes. See point 3 above.
2. **Row 2 (6 percent):** yes. See point 2 above.
3. **Row 3 (wait for R-25-74?):** no. The posted full PDF already carries R-25-74's changes:
   - section 12's 1202.4.16 and section 13's 1303.12 ("Expedited Review of Affordable Housing Projects");
   - section 23's new AFFORDABLE HOUSING definition (60 percent AMI for rentals, 100 percent for ownership).

   All of them sit under unchanged footers ("December 7, 2021" in section 12, "Revised Dec 7, 2021" in section 23). So the footers weren't updated, and the FAMILY definition is the one in force. The LEAD can close (m3).
4. **Row 4 (both ADU sentences):** yes, with DWR's written answer as the course. Two additions:
   - The same county page also says "Use of an ADU as an STR must demonstrate it can follow this Guideline", which tempers its "cannot be rented" sentence (m4).
   - The row should state the definition's "accessory building" (S2).
5. **Row 5 (21.1(a) over 15.1(a)):** yes. 15.1(a) sits in Section 15, Operating Permits (higher level treatment). 21.1(a), "Systems Maintenance and Abandonment", is the general rule. Quoting 21.1(a) is right. Calling 15.1(a) "the state model's wording" in the notes is loose: it is the county's own section, worded without the on-file condition (m5).
6. **Row 6 (a 2013 plan):** yes.
   - Section 204 requires renewal "not less than once every three years", but it sets no lapse, and the plan has no sunset.
   - The county's weed page says weeds "must be managed in accordance with Ordinance 11-A". The plan in force is 11-A.
7. **Row 9 (paid camping):** yes, fairly read. 2104 says commercial camping "is only allowed in" C-OR, C-TR and "Planned Development (if incorporated in the development)". Every residential district is outside that list. The PD qualifier should be kept (m8).
8. **Row 10 (towns):** yes, the row is right not to state R-26-41's reach inside the towns.
   - 30-15-101 doesn't settle it, and 30-15-101(2) contemplates county-municipal agreements.
   - The sentence "The towns have their own animal ordinances too" asserts something no saved source shows. R-26-41 section 15 shows only that municipalities bring animals to the shelter. Reword it (m9).
   - A row for 08019 shows only for unincorporated properties, so a short pointer is enough.
9. **Row 12 (REQUIRED):** yes. It is consistent with the VERIFIED Sheridan permits row, and a landlord who doesn't live in the home can't use the homeowner exclusion (1.5(2), "personally occupies or will occupy").

## Findings

### Serious

**S1. Septic sizing above three bedrooms is wrong in two rows** (`edu-household-definition-clear-creek-county`, line 10958; `edu-septic-clear-creek-county`, line 10981).

- **What the regulation says:** OWTS Regulations 7.1(e) reads "For homes with more than three bedrooms, the assumed number of persons is six persons (two persons per bedroom)". The table under the same section (Table 7-1, page 41 of the regulation, PDF page 45, which I viewed) gives:

  | Bedrooms | Persons | Design flow |
  |---|---|---|
  | 4 | 7 | 525 gpd |
  | 5 | 8 | 600 gpd |
  | 6 | 9 | 675 gpd |

  That is two people in each of the first three bedrooms and one in each bedroom after that. It is the same rule as Park County's and Yuma County's VERIFIED rows ("two people in each of the first three bedrooms and one in each bedroom after that").
- **What the rows say:** both rows say "at six people for a home with more than three bedrooms". The household row adds "so check what the system was permitted for before leasing to more people than that".
- **Why it is serious:** it understates the regulation's own design occupancy for every home over three bedrooms, and the row asks the landlord to treat that understated figure as a leasing limit. A five-bedroom home is designed for 8 people, not 6. The same row explains that 29-20-111 allows occupancy limits only on demonstrated health and safety standards. Steering a landlord to cap a family below the standard the county actually uses invites the kind of limit the row warns against.
- **Fix:**
  1. **Household row:** replace "The county sizes a home's septic system at two people per bedroom, and at six people for a home with more than three bedrooms (Onsite Wastewater Treatment System Regulations section 7.1(d), (e))," with "The county sizes a home's septic system for two people in each of the first three bedrooms and one in each bedroom after that (Onsite Wastewater Treatment System Regulations section 7.1(d), (e) and Table 7-1),".
  2. **Septic row:** replace "A system is designed for two people per bedroom, and six people for a home with more than three bedrooms (section 7.1(d), (e))." with "A system is designed for two people in each of the first three bedrooms and one in each bedroom after that (section 7.1(d), (e) and Table 7-1)."
  3. **Notes (both rows):** add "7.1(e)'s text says 'six persons (two persons per bedroom)' for more than three bedrooms; Table 7-1 gives 7, 8 and 9 persons for 4, 5 and 6 bedrooms, read on the page image; the row follows the table (check round 1, S1)."
  4. **Citation line 5634:** in the notes, "Section 7.1(d), (e)." becomes "Section 7.1(d), (e) and Table 7-1."

**S2. What counts as an ADU: the definition's first half is missing, and the household row's kitchen pointer misdirects** (`edu-accessory-dwelling-clear-creek-county`, line 10968; `edu-household-definition-clear-creek-county`).

- **What the regulations say** (section 23, `943-zoning-regulations-pdf.txt` lines 9689 to 9691 and 10009 to 10015):
  - "ACCESSORY DWELLING UNIT: An accessory building containing living space which may include bathroom and kitchen facilities." The row quotes only the second sentence.
  - "DWELLING UNIT: Any building or portion of a building, which contains living facilities ... intended for occupancy by not more than one (1) family and which has no more than one (1) kitchen. A dwelling unit must be in a continuous enclosure and not have any physical separation, such as but not limited to attachment via an open or enclosed breezeway or garage."
  - OWTS 7.1(h)(i) agrees: an ADU "is considered a smaller, independent residential dwelling located on the same lot or parcel as a stand-alone single-family home".
- **What the rows say:**
  - The household row's "One kitchen" bullet: "adding a second kitchen or a separate apartment to a home is an accessory dwelling unit question (see the county's entry on accessory dwelling units)".
  - The ADU row then allows "One (1) Accessory Dwelling Unit ... per residential parcel" with no word on what an ADU is.
- **Why it is serious:** read together, the two rows tell a landlord that a basement or in-home apartment can be leased as the parcel's one allowed ADU. Under the county's definitions an ADU is an accessory building. A second kitchen inside the main home breaks the one-kitchen limit on a dwelling unit, and so does a separate apartment in it. That leaves either an unpermitted second dwelling unit, which two-family zoning (such as the R-2 district, section 214) governs, or a violation. The zoning penalties run to $2,650 a violation a day. This is the case the rows most need to get right (compare Woodland Park round 1, S1).
- **Fix:**
  1. **ADU row:** after the paragraph ending "(section 206.2):" and its bullets, before "Water.", insert: "The regulations define an accessory dwelling unit as "an accessory building containing living space which may include bathroom and kitchen facilities" (section 23). A dwelling unit has no more than one kitchen (section 23), so a second kitchen or a separate apartment inside the main home isn't the accessory dwelling unit these rules allow. Before you create or lease one, ask the county's planning staff whether the parcel's zoning allows a second dwelling unit."
  2. **Household row:** replace the "One kitchen" bullet's text with "**One kitchen.** A dwelling unit has no more than one kitchen, so adding a second kitchen or a separate apartment inside a home makes it more than one dwelling unit, which the parcel's zoning must allow; a separate accessory building is the accessory dwelling unit question (see the county's entry on accessory dwelling units)."
  3. **Citation line 5636:** the notes already list "23 (ACCESSORY DWELLING UNIT)". Add "and DWELLING UNIT".
  4. **ADU row notes:** add "Definition's first sentence ('An accessory building containing living space') stated at check round 1 (S2)."

### Minor

**m1. Short-term rentals: license types, exceptions, sewer, the responsible agent, and the adoption evidence** (`edu-short-term-rental-clear-creek-county`, line 10941).

- **What the sources say:**
  - 5(C): a Standard License is "A license issued to an Owner for a Lodging Unit". The "that isn't" (not the primary residence) is the county page's gloss ("a dwelling that is not their primary residence").
  - 6(D)(i): a Standard License for more than one unit on a parcel, issued before the ordinance and renewed after continuous licensure, is exempt from the one-per-parcel rule. 6(E)(i) and 6(F)(i) give similar exemptions for renewals.
  - 7(F)(ii): "Proof of connection to a sanitary sewer system or permitted onsite wastewater treatment system (OWTS) adequate for the number of occupants proposed". It is not septic only.
  - 9(N)(ii), (iv): the responsible agent must be available 24 hours a day, seven days a week, and respond within an hour. Failing to do so is a violation (also 15(B)).
- **Fix:**
  1. Replace "a Standard License for a lodging unit that isn't" with "a Standard License for another lodging unit (the county's page describes it as a dwelling that isn't the owner's primary residence)".
  2. Replace "only one Standard License may be issued for a parcel," with "only one Standard License may be in effect for a parcel (a multi-unit license held before the ordinance and renewed without a break is exempt),". Replace "a new one is refused" with "a new one is generally refused".
  3. Replace "The application needs evidence of a septic system adequate for the number of guests (section 7)." with "The application needs proof of a sewer connection or a permitted septic system adequate for the number of guests (section 7(F))."
  4. Replace "The owner designates a responsible agent for each rental (section 9(N))," with "The owner designates a responsible agent for each rental, who must be reachable around the clock and respond to a complaint within an hour (section 9(N)),".
  5. Notes: add "Adoption on December 15, 2026 rests on the county's Short-Term Rentals page ('Clear Creek County adopted Ordinance 21 ...') and the December 15 agenda item 19; the packet text, created December 10, already carried the filled-in adoption lines, so the transcript's matching lines aren't independent evidence (check round 1, m1)."

**m2. Lodging tax: "every town", and the notes' ballot title** (`edu-lodging-tax-clear-creek-county`, line 10951).

- **What the sources say:**
  - DR 1003 reads "Clear Creek County limits (Georgetown omitted)". R-26-55 covers "unincorporated Clear Creek County and the municipalities within the County, except for the Town of Georgetown". Idaho Springs and Central City are cities.
  - The ballot title is "Clear Creek County Ballot Issue 1 A -- Lodging Tax Revenue – Additional Allowable Uses and Allocations". The notes quote 'Clear Creek County Ballot Issue 1A -- Lodging Tax'.
- **Fix:**
  1. Replace "in the unincorporated county and in every town but Georgetown, which levies its own" with "in the unincorporated county and in every city and town in the county but Georgetown, which levies its own".
  2. In the notes, replace "('Clear Creek County Ballot Issue 1A -- Lodging Tax')" with "('Clear Creek County Ballot Issue 1 A -- Lodging Tax Revenue – Additional Allowable Uses and Allocations')".

**m3. Household: the proposed flag, the R-25-74 LEAD, and a citation line that wasn't read** (`edu-household-definition-clear-creek-county`; decision log; citation line 5635).

- **The flag.** Drop it, as point 1 above explains.
- **R-25-74.** The LEAD closes, as drafting question 3 above explains.
- **Citation line 5635.** It reads "C.R.S. 29-20-111(3), (4) and 30-28-124 as stated in the VERIFIED Logan County and Park County rows ... | READ | ... | Wording reused; statutes not re-read for this row." A READ citation can't rest on another row (primary text only). I read both sections in the saved 2026 title 29 and title 30 text, and both match the row.
- **Fix:**
  1. Decision log, "Proposed 'Exception due to local rule' flags": becomes "none (check round 1, m3: `permitted-occupants` is a lease clause with no silence sentence; the 29-20-111 sentence in `edu-no-single-family-zone-lease-limit-rule-co` states a prohibition, which a flag may not mark, and the county's limit doesn't make it untrue; as Logan and Park County)."
  2. Notes: replace "so whether the posted definitions include R-25-74's changes is a LEAD (R-25-74 itself not found posted)" with "but the posted PDF carries R-25-74's changes (1202.4.16, 1303.12 and the AFFORDABLE HOUSING definition) under the old footers, so the posted section 23 is current (check round 1, m3)".
  3. Citation line 5635: replace it with "C.R.S. 29-20-111(3), (4) and 30-28-124(1), 30-28-124.5 (repealed) (2026), read 2026-12-18 from the saved 2026 C.R.S. titles 29 and 30". The notes become "Read for check round 1 (m3); wording matches the VERIFIED Logan and Park County rows."

**m4. ADU: the county page's other sentence, and the state ADU law note** (`edu-accessory-dwelling-clear-creek-county`).

- **The county page.** It also says, under "Water Supplies for Additional Dwelling Units (ADUs)", "Use of an ADU as an STR must demonstrate it can follow this Guideline in addition to providing evidence of a legal water supply." That is narrower than its "cannot be rented per" sentence.
- **State ADU law.** The notes say its county reach "depends on census population figures not in the saved sources". 29-35-402(21)(b) reaches only the part of a county within a census designated place of 40,000 or more. The saved ACS B25003 file (`_state/census/b25003.dat`) shows 4,512 households in the whole county, and 534 in the largest Clear Creek CDP (Upper Bear Creek). So no part of the county is a subject jurisdiction. The row needs no state ADU paragraph.
- **Fix:**
  1. After "... "cannot be rented per" that guideline." insert " The same page says an accessory dwelling unit used as a short-term rental must show it can follow the guideline."
  2. Notes: replace "State ADU law (C.R.S. 29-35-401 and following) not discussed: its county reach depends on census population figures not in the saved sources; the row links Colorado's entry instead." with "State ADU law (C.R.S. 29-35-401 and following) doesn't reach the county: 29-35-402(21)(b) needs a census designated place of 40,000 or more, and the saved ACS B25003 figures show 4,512 households in the whole county (largest CDP, Upper Bear Creek, 534) (check round 1, m4)."

**m5. Septic: the Use Permit, pumping after a notice, and the 15.1(a) note** (`edu-septic-clear-creek-county`).

- **What the regulation says:**
  - 16.1(b)(i) exempts a residential system "installed and approved ... less than five years between the date of property conveyance and issuance of the certificate of occupancy". 16.1(c): the permit is valid "until the date of real estate closing or for a maximum period of twelve months, whichever comes first".
  - 20.2(f): on a Notice of Violation for a malfunctioning system, "the property owner shall pump the septic tank and provide documentation of the pumping to the Department within seven days of the pumping".
  - 25-10-113 is cited in 16.6(b), not 20.5.
- **Fix:**
  1. Replace "unless the system was installed and approved less than five years before; it stays valid until closing or for twelve months;" with "unless the system was installed and approved less than five years before the sale (counted from the certificate of occupancy); it stays valid until closing or for twelve months, whichever comes first;".
  2. At the end of the "Repairs" bullet add " After a notice of violation for a malfunctioning system, the owner must also have the tank pumped and send the county proof within seven days of the pumping (section 20.2(f))."
  3. Replace "(section 20.5(a), (b); C.R.S. 25-10-113)" with "(section 20.5(a), (b))".
  4. Notes: replace "21.1(a) adds 'and that contract is on file with the Department' to the state model's wording in 15.1(a)" with "21.1(a) (general maintenance) adds 'and that contract is on file with the Department'; 15.1(a) (operating permits) omits it".

**m6. Weeds: the 20 percent and arbitration** (`edu-noxious-weeds-clear-creek-county`, line 10991).

- **What the plan says:**
  - 214(A): the 20 percent applies where the county compels management. 215(A): for eradication of List A weeds, or of List B weeds designated for eradication, the county assesses "the whole cost ... including the costs of inspection, eradication and other incidental costs", with no 20 percent cap.
  - 211(A)(3): the arbitration panel is available "If only management is ordered".
- **Fix:**
  1. Replace "where eradication is ordered, the response is due within five days (sections 209, 211)" with "where eradication is ordered, the response is due within five days and no arbitration panel is available (sections 209, 211)".
  2. Replace "assess the whole cost, plus up to 20 percent for inspection and other costs, on the land" with "assess the whole cost on the land, including up to 20 percent for inspection and other costs where it compelled management, and all inspection and other costs where it ordered eradication".

**m7. Road parking: the adoption date, the disabled-vehicle definition, and the 72 hours** (`edu-road-parking-clear-creek-county`, line 11005).

- **What the ordinance says** (pages 2 and 5, which I viewed):
  - **Adoption.** Page 5: "READ, PASSED, AND ADOPTED ... THIS 15th DAY OF May 2018", "EFFECTIVE THE 15th DAY OF May, 2018", second publication May 23, 2018. The drafter's LEAD is answered.
  - **Disabled Vehicle.** I(A)(2) defines it as "a validly licensed and registered vehicle, trailer or camper that will not move under its own power".
  - **The 72 hours.** I(B)(2) prints "removed in not less than 72 hours". The row's "gone within 72 hours" is the only sensible reading, and the stricter one, so it can stay.
- **Fix:**
  1. Replace "(Ordinance No. 14, 2018)" with "(Ordinance No. 14, adopted and in effect May 15, 2018)".
  2. Replace "The only exception is a disabled vehicle or object" with "The only exception is a disabled vehicle (one that is licensed and registered) or object".
  3. Notes: replace "adoption page date not legible in the OCR (LEAD: the day of adoption, 2018)" with "adopted and effective May 15, 2018, second publication May 23, 2018 (page 5 image, check round 1, m7); I(B)(2) prints 'not less than 72 hours', read as within 72 hours (the stricter course)".

**m8. Camping: the sanitary facility, the temporary-quarters deadline, and PD** (`edu-camping-rv-living-clear-creek-county`, line 11011).

- **What section 2103 says:**
  - The sanitary facility is required "during the permit period".
  - Temporary living quarters are allowed by right except in NR-PC, NR-R and Buffer. They must be removed "prior to the issuance of a Certificate of Occupancy, or within sixty days after an issued Temporary Certificate of Occupancy ... which ever date occurs first".
  - 2104 allows commercial camping in PD only "if incorporated in the development".
- **Fix:**
  1. Replace "with an approved sanitary facility available at all times" with "with an approved sanitary facility available at all times during the permit period".
  2. Replace "removed before the certificate of occupancy (section 2103)" with "removed before the certificate of occupancy, or within sixty days after a temporary certificate of occupancy, whichever comes first, and not in the NR-PC, NR-R or Buffer districts (section 2103)".
  3. Replace "Planned Development districts" with "Planned Development districts (where the development includes it)".

**m9. Dogs: the barking warning, civil infractions, the towns sentence, the lease wording, and 2019-14** (`edu-dogs-clear-creek-county`, line 11021).

- **What the resolution says:**
  - 5(b): "a written warning may be issued". It is discretionary, not a step that must come first.
  - 4(d)(2) and 5(e)(2): the at-large and barking fines are "civil infractions punishable in accordance with C.R.S. § 30-15-402(1)".
  - 9(d)(6): the aggressive-dog violations of 9(b)(1), (2), (4) are civil infractions with fines of $200 to $500. Dangerous-dog violations under 9(a) are misdemeanors, felonies or a class 1 petty offense, depending on the harm. "Owning a dangerous or aggressive dog ... is a separate crime" is wider than 9(d) for aggressive dogs.
  - "The towns have their own animal ordinances too" isn't shown by any saved source.
  - "a leash or enclosure off the tenant's own premises" is garbled. Running at large is being off the owner's premises and not on a leash of ten feet or less.
- **Fix:**
  1. Replace "The towns have their own animal ordinances too, so for a rental in a town check its rules as well." with "For a rental inside a town, check the town's own rules as well."
  2. Replace "with a written warning first in some cases and the same fines (section 5)" with "and an officer may give a written warning; the fines are the same (section 5)".
  3. Replace "Fines run $100, $150 and $300 a dog" with "These are civil infractions, with fines of $100, $150 and $300 a dog".
  4. Replace "a leash or enclosure off the tenant's own premises" with "a leash of ten feet or less whenever a dog is off the tenant's own premises".
  5. Replace "Owning a dangerous or aggressive dog, as the resolution defines them, is a separate crime (section 9)." with "Keeping a dog that injures a person or animal, damages property, or menaces or attacks people is a separate violation, a crime for a dangerous dog and a civil infraction with fines of $200 and up for an aggressive one (section 9)."
  6. Notes and log: replace the decision log's "Resolutions 2023-17 and 2019-14 (rescinded or superseded by R-26-41)" with "Resolution 2023-17 (rescinded by R-26-41 section 19) and Resolution 2019-14 (the earlier resolution of the same title, which R-26-41's recitals name but don't rescind; neither scan OCRed; R-26-41, the later and complete resolution, is followed) (check round 1, m9)". If round 2 wants certainty, OCR page 1 of View/14588 to see whether 2023-17 repealed 2019-14. That is a local file, with no request.

**m10. Open fires: the duty to mitigate** (`edu-open-fires-clear-creek-county`, line 11031).

- Section 3(B) says "All persons must take adequate measures to prevent uncontrolled Open Fires. Possible measures include, without limitation:" water or dry soil, shovels or extinguishers, or coordination with the fire district. The row turns the examples into a fixed rule ("must keep water, a shovel or an extinguisher at hand").
- **Fix:** replace "and anyone with a fire that is allowed must keep water, a shovel or an extinguisher at hand (section 3)" with "and anyone with a fire that is allowed must take adequate measures to keep it from getting out of control, such as water, dry soil, a shovel or an extinguisher at hand (section 3)".

**m11. Home business: the rest of 206.3** (`edu-home-business-clear-creek-county`, line 11046; the drafter's LEAD).

- **What the regulations say:**
  - 206.3.2 continues: the use "shall not change the character of the property or of the neighborhood by excessive noise, lights, traffic, or other disturbances".
  - 206.3.3: no traffic "in greater volumes than would normally be expected in a residential neighborhood", and parking needs "shall be met on the property and shall not overflow onto public rights-of-way".

  These bind a tenant's business and matter for the lease. 206.3.4 (cottage foods) adds nothing a landlord needs.
- **Fix:**
  1. Replace "- It must be clearly incidental and secondary to living there (section 206.3.2)." with "- It must be clearly incidental and secondary to living there, and must not change the character of the property or the neighborhood by excessive noise, lights, traffic or other disturbances (section 206.3.2)."
  2. After it, insert the bullet "- It may bring no more traffic than is normal in a residential neighborhood, and any parking it needs must be on the property, not the road (section 206.3.3)."
  3. Notes: replace "LEAD for the checker: list 206.3's remaining conditions if they bind a tenant's business." with "206.3.2's character clause and 206.3.3 added at check round 1 (m11)."

**m12. Citations: statutes the bodies state without a citation line.**

- The bodies state these statutes with no citation line:
  - lodging: C.R.S. 30-11-107.5(1), (2), 39-26-102(11), 39-26-704(3);
  - septic: 38-12-506 and 25-10-113;
  - weeds: 35-5.5-104.5;
  - ADU, junk, camping and home business: the 30-28-124 penalty paragraph;
  - dogs: none needed.
- The household row's line is m3. I read 30-11-107.5, 30-28-124, 38-12-506 and 39-26-704(3) in the saved 2026 text, and they support the rows.
- **Fix:** add a READ line for each from the saved 2026 C.R.S. titles, as Park County's rows have:
  - **lodging:** "C.R.S. 30-11-107.5(1), (2)(a), (2)(c), 39-26-102(11), 39-26-704(3)";
  - **septic:** "C.R.S. 38-12-506, 25-10-113";
  - **weeds:** "C.R.S. 35-5.5-104.5";
  - **ADU, junk, camping and home business:** one line each, "C.R.S. 30-28-124(1), (2), (3); 30-28-124.5 (repealed effective August 12, 2026)".

## Per-row outlook

| Row | Findings | After fixes and a clean round 2 |
|---|---|---|
| `edu-short-term-rental-clear-creek-county` | m1 | VERIFIED. The recorded copy isn't needed. |
| `edu-lodging-tax-clear-creek-county` | m2, m12 | VERIFIED |
| `edu-household-definition-clear-creek-county` | S1, S2, m3 | VERIFIED, once round 2 confirms S1's and S2's wording. No flag. |
| `edu-accessory-dwelling-clear-creek-county` | S2, m4, m12 | VERIFIED, once round 2 confirms S2's wording |
| `edu-septic-clear-creek-county` | S1, m5, m12 | VERIFIED |
| `edu-noxious-weeds-clear-creek-county` | m6, m12 | VERIFIED |
| `edu-junk-vehicles-clear-creek-county` | m12 (citation only) | VERIFIED |
| `edu-road-parking-clear-creek-county` | m7 | VERIFIED. The adoption LEAD is answered. |
| `edu-camping-rv-living-clear-creek-county` | m8, m12 | VERIFIED |
| `edu-dogs-clear-creek-county` | m9 | VERIFIED |
| `edu-open-fires-clear-creek-county` | m10 | VERIFIED |
| `edu-contractor-licensing-clear-creek-county` | none | VERIFIED as it stands |
| `edu-home-business-clear-creek-county` | m11, m12 | VERIFIED |

No row needs to stay NEEDS_REVIEW on an unread source, and none needs a web or Chrome request.
