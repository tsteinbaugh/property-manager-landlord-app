# Clear Creek County, unincorporated (GEOID 08019): independent check, round 2 (2026-12-18)

Scope: the 13 Clear Creek County rows in `local-clauses-CO.csv` (jurisdiction 08019; all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS) and their 38 lines in `citations-local-CO.csv` (5626 to 5663, all READ), as they stand after commit 5f3abc2 (round 1 applied). I read the decision log's "Clear Creek County: drafting (2026-12-18)" and "Clear Creek County: round 1 applied (2026-12-18)" sections and round 1's report. I did not draft these rows, apply round 1, or run round 1. I read them against:

- the county's pages, ordinances, resolutions, regulations and agendas (`~/local-corpus-build/CO/clear-creek-county/txt/`, `ocr/`, `derived/`, `raw/`);
- page images I rendered and viewed myself: the OWTS Regulations, PDF pages 44 and 45 (section 7.1 and the whole of Table 7-1); Ordinance No. 14, page 5 (adoption); Resolution 2023-17, page 21 (section 19 and the adoption line); Ordinance No. 20, page 12 (Exhibit B, Stage 1);
- the state files in `raw-state/` (DOR rate-change page and memo, DWR Guideline 2016-1) and the DR 1003 transcript;
- the saved 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`): 29-20-111, 30-11-107.5(1) to (3)(b), 30-28-124(1), (2), 38-12-506, 39-26-102(11), 39-26-704(3).

I edited no row and made no web or browser request.

**Result: 0 serious and 8 minor findings.** The round isn't clean, but nothing in it is serious. Every round 1 change matches its source, S1 and S2 included. Two findings answer the round-2 questions (m2 for question 2, m3 for question 4). Five come from the fresh read: a dropped exception, a count wider than the ordinance, two duties left out of the fire row, a misnamed district, and a missing qualifier. One tidies citation notes (m8).

## Integrity

- **Round 1's write.** I compared `local-clauses-CO.csv` field by field at 5f3abc2^ and 5f3abc2. There are 1,140 rows before and after, and no id was added or lost. Only the 12 Clear Creek rows round 1 names changed: bodyText and notes in 11, notes only in the junk row, and the title in the household row as well. The contractor row is unchanged. `git diff 5f3abc2^ 5f3abc2` on `citations-local-CO.csv` shows no changed line outside Clear Creek's.
- **Hashes.** `SOURCES.txt` lists 133 files. All 133 match (0 bad), and they are all the files in `raw/` and `raw-state/`.
- **`check-local.py`:** `check-local: OK`.
- **Quote check (my own, `scratchpad/cc2/qc/qc.py`, `python3 -I`):**
  - **Method:** every double-quoted passage of 12 characters or more in the 13 titles and bodies, split at ellipses and normalized to letters and digits. Each was searched in `txt/`, `ocr/`, `derived/`, the DR 1003 transcript and C.R.S. titles 25, 29, 30, 35, 38 and 39.
  - **Result:** 38 passages, 0 misses. I also checked the single-quoted passages in the notes: 70 passages, 4 misses, all expected. Three are our own words ("every city and town in the county", "at Two People per Bedroom", "Exception due to local rule"). The fourth is Ordinance No. 14's handwritten "THIS 15th DAY OF May", which I confirmed on the page 5 image.
  - **Near-misses:** 10 planted, kept in `scratchpad/cc2/qc/nm.txt` outside the corpus, aimed at round 1's changes and this round's points. All 10 were absent. Among them:
    - "the assumed number of persons is seven"
    - "which must include bathroom"
    - "no more than two (2) kitchens"
    - "Resolution 2019-14 is rescinded effective on the Effective Date referenced in Section 18"
    - "issued under Ordinance No. 21 which is being renewed"
    - "subparagraphs (1), (2), (3), or (4) of Section 9(b) commits a civil infraction"
    - "removed in not more than 72 hours"
    - "Commercial - Tourist Recreation (C-TR)"
  - **True controls:** all 5 found. Among them: "Resolution 19-14 is rescinded effective the Effective Date", "If only management is ordered", "which ever date occurs first", "and which has no more than one (1) kitchen".
- **Research notes in bodyText.** I searched all 13 titles and bodies for words such as "transcri", "LEAD", "OCR", "packet", "scan", "not read", "silent", "doesn't say", "corpus", "round 1", "checker", "drafting", "saved", "not found", "source" and "page image". The only hit is the ADU row's "written answer", which is ordinary advice. The weeds row's "The plan sets no fine of its own" follows the VERIFIED Park County weeds wording. Ordinance 11-A cites only the Noxious Weed Act (no 30-15-401 recital), so the Park course for 30-15-402 doesn't arise here.
- **Tags.** These are consistent with SOP rule 56 and the Colorado precedents:
  - REQUIRED: weeds, junk, contractors;
  - REQUIRED/CONDITIONAL: lodging, septic;
  - CONSTRAINED: household, dogs, fires;
  - CONDITIONAL/CONSTRAINED: short-term rentals, ADU, home business;
  - PROHIBITED: road parking;
  - CONDITIONAL/PROHIBITED: camping.

## Round 1's fixes, read against the source

- **S1** (septic sizing). The page images confirm it. PDF page 44 (printed page 41) carries 7.1(d), (e) and Table 7-1's header ("Occupancy (# of Persons)") with 2 → 4 and 3 → 6. PDF page 45 (printed page 42) carries 4 → 7, 5 → 8 and 6 → 9, all at 75 gpd (525, 600, 675). "Two people in each of the first three bedrooms and one in each bedroom after that" is exactly the table. 7.1(e)'s "six persons (two persons per bedroom)" contradicts the table, and following the table is right. Both rows now cite "7.1(d), (e) and Table 7-1". The household bullet's course ("check what the system was permitted for before leasing to more people than that") is a capacity check of the kind 29-20-111(3)(a) allows ("Colorado department of public health and environment wastewater ... standards"). It isn't a family-based limit. The only slip is that the citation notes say "PDF page 45" when the table spans 44 and 45 (m8).
- **S2** (ADU definition, one kitchen). Section 23 (`943-zoning-regulations-pdf.txt` lines 9689 to 9691, 10009 to 10015) reads: "ACCESSORY DWELLING UNIT: An accessory building containing living space which may include bathroom and kitchen facilities", and "DWELLING UNIT: Any building or portion of a building ... intended for occupancy by not more than one (1) family and which has no more than one (1) kitchen". The ADU paragraph quotes the first exactly. The household bullet's planning-staff course is the right cautious step. See question 2 and m2 for the definition's last sentence.
- **m1** (short-term rentals). These match Ordinance No. 21: 5(C) ("A license issued to an Owner for a Lodging Unit"), with the county page's gloss attributed; 6(D)(i); 7(F)(ii) ("Proof of connection to a sanitary sewer system or permitted onsite wastewater treatment system (OWTS) adequate for the number of occupants proposed"); and 9(N)(ii), (iv). The adoption evidence rests on the STR page (line 53) and agenda item 19 (`bocc-agenda_12152026-986.txt` line 130), not on the pre-filled packet line. See question 3, and m1 below on what the proximity limits count.
- **m2** (lodging). R-26-55 line 104 ("the municipalities within Clear Creek County, except for the Town of Georgetown") supports "every city and town in the county but Georgetown". The ballot title in the notes matches line 142.
- **m3** (household). The flag is dropped. R-25-74's changes in the posted PDF close the LEAD. Citation line 5636 cites 29-20-111(3), (4) and 30-28-124(1), (2), (3), all of which I read in the saved 2026 text.
- **m4** (ADU). The STR page's line 35 ("Use of an ADU as an STR must demonstrate it can follow this Guideline") is paraphrased fairly. The 29-35-402(21)(b) note is right.
- **m5** (septic). This matches the source: 16.1(b)(i) ("less than five years between the date of property conveyance and issuance of the certificate of occupancy"), 16.1(c) ("whichever comes first"), 20.2(f) (pump and send proof "within seven days of the pumping"), and 25-10-113 cited from 16.6(b).
- **m6** (weeds). 211(A)(3) ("If only management is ordered"), 214(A) (20 percent where the county "compels and/or provides for the management") and 215(A) ("the costs of inspection, eradication and other incidental costs") are stated correctly.
- **m7** (road parking). The page 5 image reads "15th DAY OF May", "EFFECTIVE THE 15th DAY OF May, 2018" and second publication "May 23, 2018". I(A)(2) "validly licensed and registered" is in.
- **m8** (camping). 2103 ("during the permit period"; "which ever date occurs first"; not in NR-PC, NR-R and Buffer) and 2104's PD qualifier are in. See m5 below for the district names.
- **m9** (dogs). This is correct for 2(f), 2(p), 4(d)(2), 5(b), 5(e)(2) and 9(a), (b)(1), (2), (d). See questions 4 and 5.
- **m10** (open fires). 3(B) is stated as "adequate measures", with the examples as examples.
- **m11** (home business). 206.3.2's character clause and 206.3.3 match lines 600 to 611.
- **m12** (statute lines). All seven new READ lines name sections I found in the saved 2026 text, and they support what the rows state.

## Answers to the 5 questions

1. **S1: follow Table 7-1 over 7.1(e)'s parenthesis, and "Sized by Bedroom".** Yes to both.
   - The table is the regulation's own specific figure for each bedroom count. The parenthesis can't be squared with it: "six persons (two persons per bedroom)" is arithmetically true only for three bedrooms, which 7.1(e) excludes. The table also matches the state model's figures used in the VERIFIED Park and Yuma County rows.
   - "Septic Systems Are Sized by Bedroom" is fair and matches the VERIFIED Park County title ("Sized by Bedrooms").
2. **S2: the household bullet's reading, and the ADU paragraph's place.**
   - **The reading.** "Makes it more than one dwelling unit, which the parcel's zoning must allow" is a fair reading of "no more than one (1) kitchen" together with "Any building or portion of a building". A building with two kitchens can't be one dwelling unit, and the bullet's course (ask the planning staff first) covers the other reading, under which a second kitchen is simply not allowed.
   - **The placement.** The ADU paragraph is placed well enough after the 206.2 bullets. It reads as the qualifier on "One (1) Accessory Dwelling Unit is allowed", and moving it would gain little.
   - **What's left.** The same definition's last sentence matters for a common mountain layout. A dwelling unit "must be in a continuous enclosure and not have any physical separation, such as but not limited to attachment via an open or enclosed breezeway or garage". An apartment joined to the house only by a garage or breezeway is then neither "inside the main home" nor plainly a separate "accessory building", and the rows say nothing about it (m2).
3. **m1: "except on the renewal of one held without a break since before the ordinance".** It matches 6(F)(i) ("issued prior to the effective date of this Ordinance which is being renewed after a continuous period of licensure") and 6(D)(i) word for word in substance.
   - 6(E)(i) says "issued under Ordinance No. 19". Under 19(B), that includes a license issued after December 15, 2026 on a complete application submitted before then. That small group is covered by 6(E)(i) but not by the row's wording.
   - The row is therefore narrower in that edge case, which is the cautious direction (an owner assumes the limit applies). No change.
   - A separate point on the same sentence: what the limits count (m1).
4. **m9: the section 9 sentence.**
   - **What it gets right.** It reads 9(a), 9(b)(1), (2) and 9(d) fairly:
     - injury to a person or domestic animal is a misdemeanor or worse (9(d)(1) to (4));
     - property damage is a separate violation (9(a)(3); a class 1 petty offense, 9(d)(5));
     - the menacing-approach and over-the-fence violations are civil infractions from $200 a dog (9(d)(6)).
   - **What it leaves out.** 9(b)(3), a dog that "Inflicts a puncture wound, abrasion, or other wound caused by the dog's teeth upon a person or a domestic animal which injury does not meet the definition of bodily injury", is part of "the crime of ownership of an aggressive dog". 9(d)(6) doesn't make it a civil infraction, so section 8's general penalties apply. That means a petty offense, or a class 2 misdemeanor where it is "injury to a person by an animal", and the row already states both in its section 8 sentence.
   - **Why it matters.** A minor bite is the likeliest event for a tenant's dog, and a landlord reading the row would think only "bodily injury" counts (m3).
5. **m9: the 2019-14 → 2023-17 → R-26-41 chain.** Yes, it is enough to close the question.
   - I viewed Resolution 2023-17's page 21 myself. It reads "Section 19. Rescission of Resolution 19-14", "Resolution 19-14 is rescinded effective the Effective Date", and "ADOPTED this 15th day of August, 2023". Its page 1 recitals (`derived/res-2023-17-p1-2.ocr.txt`) recommend "rescinding Resolution 2019-14".
   - R-26-41 section 19 rescinds 2023-17 (`item-23048b-r-26-41-animals.txt` line 1062).
   - The notes still call 2023-17 "scan, not read", which the next sentence contradicts (m3, notes fix).

## Findings

### Serious

None.

### Minor

**m1. Short-term rentals: the proximity limits count Standard Licenses only, next to or across the road from a home** (`edu-short-term-rental-clear-creek-county`).

- **What the ordinance says** (`item-23580-ord-21-clean.txt`, 6(E), 6(F)):
  - 6(E): "A Standard License shall not be issued for a single-family Lodging Unit if doing so would result in Standard Licenses being issued for Lodging Units on 34% or more of the parcels adjoining, or across a common roadway from, a residence on a property without a licensed STR Unit."
  - 6(F) likewise counts Standard Licenses in a building.
- **What the row says:** "where it would put licensed short stays on 34% or more of the parcels around a neighbor's home".
  - "Licensed short stays" counts Primary Residence and Housing Incentive licenses too, which the limit doesn't count. That overstates how often an owner is refused.
  - "Around a neighbor's home" is vaguer than "adjoining, or across a common roadway from". The neighbor in question is one whose own property has no licensed STR.
- **Fix:** replace "and a license is refused, except on the renewal of one held without a break since before the ordinance, where it would put licensed short stays on 34% or more of the parcels around a neighbor's home," with "and a Standard License is refused, except on the renewal of one held without a break since before the ordinance, where it would put Standard Licenses on 34% or more of the parcels next to or across the road from a home that has no licensed short-term rental,".

**m2. ADU: living space joined to the home only by a garage or breezeway** (`edu-accessory-dwelling-clear-creek-county`; question 2).

- **What section 23 says:** DWELLING UNIT: "A dwelling unit must be in a continuous enclosure and not have any physical separation, such as but not limited to attachment via an open or enclosed breezeway or garage" (`943-zoning-regulations-pdf.txt` lines 10012 to 10015).
- **Why it matters:** the rows now sort space into "inside the main home" (one kitchen, a second unit only if zoning allows it) and "a separate accessory building" (the ADU rules). An apartment over or beside an attached garage, or across a breezeway, fits neither plainly. The definition says such space isn't part of the home's continuous enclosure. A landlord with that layout needs to be told to ask before leasing it.
- **Fix:** in the ADU row, after "Before you create or lease one, ask the county's planning staff whether the parcel's zoning allows a second dwelling unit." insert: " The same definitions say a dwelling unit must be one continuous enclosure, not joined to other space only by a breezeway or garage, so for living space joined to the home that way, ask the planning staff which rules apply before you lease it." Citation line 5637 already names DWELLING UNIT. Add to its notes: "DWELLING UNIT's continuous-enclosure sentence stated at check round 2 (m2)."

**m3. Dogs: the lesser bite under 9(b)(3), and the notes on 2023-17** (`edu-dogs-clear-creek-county`; questions 4 and 5).

- **What the resolution says:** 9(b)(3) (line 487 on): a dog that "Inflicts a puncture wound, abrasion, or other wound caused by the dog's teeth upon a person or a domestic animal which injury does not meet the definition of bodily injury or serious bodily injury". 9(d)(6) lists only 9(b)(1), (2), (4) as civil infractions, so section 8's general penalties apply to (b)(3).
- **Fix:**
  1. Replace "keeping one that approaches people in a menacing manner or goes over a fence in an attacking manner is a civil infraction, with fines from $200 a dog (section 9(b), (d)(6))." with "keeping one that approaches people in a menacing manner or goes over a fence in an attacking manner is a civil infraction, with fines from $200 a dog (section 9(b), (d)(6)); and keeping one whose bite leaves a lesser wound on a person or a domestic animal is a violation too (section 9(b)(3))."
  2. Notes: replace "(View/893, View/14588; scan, not read)" with "(View/893, View/14588; scan; pages 1, 2 and 19 to 21 OCRed at check round 1, section 19 confirmed on the page 21 image at check round 2)". Add "9(b)(3) (a lesser bite wound) added at check round 2 (m3); its penalty falls under section 8."

**m4. Open fires: Stage 1's list isn't complete, and wood stoves** (`edu-open-fires-clear-creek-county`).

- **What the ordinance says:**
  - Exhibit B (page 12 image, viewed): Stage 1 "Prohibited activities include, but are not limited to", and the list also covers coal and wood-burning stoves, sheepherder's stoves, disposal of burning objects outdoors and shooting.
  - Stage 1 and Stage 2 allow "a wood stove or other fireplace in a permanent dwelling, provided that the chimney is equipped with an effective and properly installed USDA-approved or SAE-approved spark arrestor".
  - Stage 3: "All Open Fires of any sort, except those listed as exempt by Ordinance 20, are prohibited."
  - 1(F): "The term Open Fire includes activities indoors that produce outdoor sparks or flames, such as through a chimney or vent."
- **Why it matters:**
  - The row's "What Stage 1 bars." reads as a complete list.
  - Its lease advice covers grills and fire pits but not the wood stove or fireplace many mountain rentals heat with. A stove without a spark arrestor can't lawfully be used during Stage 1 or 2, and no wood fire can be used during a Stage 3 closure.
- **Fix:**
  1. Replace "- **What Stage 1 bars.** Charcoal, wood or pellet grills and smokers;" with "- **What Stage 1 bars.** Among other things, charcoal, wood or pellet grills and smokers;".
  2. Replace "Stage 2 adds propane fire pits, all fireworks and more (Exhibit B)." with "Stage 2 adds propane fire pits, all fireworks and more, and a Stage 3 closure bars every open fire, which the ordinance defines to include an indoor fire that sends sparks or flames out a chimney or vent (section 1(F); Exhibit B)."
  3. Replace "and if the home has a charcoal grill or fire pit, tell them it can't be used while restrictions are on." with "and if the home has a charcoal grill or fire pit, tell them it can't be used while restrictions are on. If it has a wood stove or fireplace, keep a USDA- or SAE-approved spark arrestor on the chimney, and tell your tenants not to use it during a Stage 3 closure."

**m5. Camping: the commercial districts' names** (`edu-camping-rv-living-clear-creek-county`).

- **What the regulations say:** the regulations name the districts "Commercial - Outdoor/Recreation (C-OR)" (section 516, line 2691) and "Commercial - Tourism/Recreation (C-TR)" (section 513, line 2174; 2104 prints "Commercial- Tourism Recreation (C-TR)").
- **What the row says:** "Commercial - Tourist Recreation".
- **Fix:** replace "the Commercial - Outdoor Recreation, Commercial - Tourist Recreation and Planned Development districts" with "the Commercial - Outdoor/Recreation (C-OR), Commercial - Tourism/Recreation (C-TR) and Planned Development districts".

**m6. Road parking: the red tag's notice exception** (`edu-road-parking-clear-creek-county`).

- **What the ordinance says:** Ordinance No. 14, II(A) (page 2; OCR lines read with the page 2 text): after 24 hours red-tagged vehicles are deemed abandoned "unless the owner has conspicuously affixed to the vehicle a notice, or has otherwise given the Sheriff's Office notice, stating the intention to return and remove the vehicle within 72 hours from the time it was parked, stored or abandoned".
- **What the row says:** the "Red tag and tow" bullet drops this exception.
- **Fix:** replace "A red tag gives the owner 24 hours to remove a vehicle or object; after that it may be treated as abandoned and towed," with "A red tag gives the owner 24 hours to remove a vehicle or object; after that it may be treated as abandoned and towed, unless the owner has posted a notice on the vehicle or told the Sheriff's Office that it will be removed within 72 hours of when it was left,".

**m7. Home business: who counts toward the Special Use Permit** (`edu-home-business-clear-creek-county`).

- **What the regulations say:** 207.14: "Two (2) or three (3) non-resident on-site full-time equivalent employees in a Home Occupation". 206.3.1 already allows residents plus one non-resident full-time equivalent.
- **What the row says:** "two or three employees", which could be read to count residents.
- **Fix:** replace "A home occupation with two or three employees needs a Special Use Permit (section 207.14)." with "A home occupation with two or three full-time equivalent employees who don't live there needs a Special Use Permit (section 207.14)."

**m8. Citations and notes: Table 7-1's pages, and Ordinance No. 20's adoption date.**

- **Table 7-1.** It spans PDF pages 44 and 45 (printed 41 and 42); page 45 alone holds only the 4 to 6 bedroom rows. The fixes:
  - Citation line 5635: "Section 7.1(d), (e) and Table 7-1 (page image, PDF page 45)." → "Section 7.1(d), (e) and Table 7-1 (page images, PDF pages 44 and 45)."
  - Citation line 5642: "7.1 (with Table 7-1, page image)" → "7.1 (with Table 7-1, page images, PDF pages 44 and 45)".
  - The household and septic notes: "(PDF page 45)" → "(PDF pages 44 and 45)".
- **Ordinance No. 20.** Citation line 5658 gives only the recording date. Replace "(recorded September 1, 2026, reception 319812)" with "(adopted August 18, 2026; recorded September 1, 2026, reception 319812)", which matches the body and the signature page.

## Fresh pass over all 13 rows

- **Clean:**
  - `edu-lodging-tax-clear-creek-county`: R-26-55, the DOR memo (6.00%), DR 1003, 30-11-107.5(1), (2)(a), (c), 39-26-102(11) and 39-26-704(3)(a), (b) all match.
  - `edu-household-definition-clear-creek-county`: body clean. FAMILY, DWELLING UNIT, 29-20-111(3), (4) and the 30-28-124(1)(a), (b)(II), (d), (f), (2) penalty paragraph match.
  - `edu-septic-clear-creek-county`: body clean. 1(c)(i), 3.3(b), 4.1(b), (c), 16.1, 16.6(b), (c), 20.2(d), (f), 20.4(b), 20.5(a), (b), 21.1(a) and 38-12-506 match.
  - `edu-noxious-weeds-clear-creek-county`: Ordinance 11-A preamble, 101, 201, 205, 208 to 217 match.
  - `edu-junk-vehicles-clear-creek-county`: 1009.1, 1009.6 and JUNK match.
  - `edu-contractor-licensing-clear-creek-county`: R-24-91 guidelines 1.1, 1.2, 1.5, 3.6, 3.7 match, as do R-26-19 pages 1 and 2 ("future construction or alteration", "all permits applied for after March 17, 2026") and R102.4.3 (IPMC references deleted).
- **Checked and found sound (apart from the findings above):**
  - Ordinance No. 21: 1(H), (I), (K), 3(A), 4(A), 6(C), (D), (G), 9(J) to (N), 10, 15(A), (D), 18 and 19 against the short-term rental row;
  - R-26-41: 2(f), (o), (p), 3, 4, 5, 6, 8 against the dogs row;
  - zoning 206.2 and 206.3, 1008.1.1.2 and 1008.1.2.3, and Section 21 (2101 to 2104);
  - DWR Guideline 2016-1 against the ADU row's water paragraph;
  - Ordinance No. 20: sections 3, 4, 9, 11, 13 and 14.
- **Not findings, noted:**
  - The short-term rental row's "163 Standard Licenses available for 2026" is the county page's figure for 2026, stated as such. It will date. Recheck it at the next look.
  - Citation line 5626 says "Sections 1 to 19 read", while the row's notes list the sections relied on. Both are true.
  - The weeds row's inspection bullet ("ten days' notice by certified mail, and otherwise a court warrant") follows 208(B)'s own order. After notice, a warrant is sought only if the owner or occupant doesn't respond or refuses. The row's shorthand doesn't change what a landlord does.
  - The ADU water paragraph's "rented to anyone other than a guest or family member of the main home" leaves out the guideline's nannies and caregivers. That doesn't matter for a lease.
  - Ordinance No. 20's second, sideways recording stamp on page 12 (reception 320596, November 16, 2026) stays unexplained. The 2026 agendas from September on show no Ordinance No. 20 amendment. The row states no figure the stamp could affect.

## Closing list

| Row | Round 2 | Status |
|---|---|---|
| `edu-short-term-rental-clear-creek-county` | m1 | VERIFIED after m1's fix |
| `edu-lodging-tax-clear-creek-county` | none | VERIFIED now |
| `edu-household-definition-clear-creek-county` | m8 (notes only) | VERIFIED now; m8's note fix with the sync |
| `edu-accessory-dwelling-clear-creek-county` | m2 | VERIFIED after m2's fix |
| `edu-septic-clear-creek-county` | m8 (notes and citation only) | VERIFIED now; m8's fix with the sync |
| `edu-noxious-weeds-clear-creek-county` | none | VERIFIED now |
| `edu-junk-vehicles-clear-creek-county` | none | VERIFIED now |
| `edu-road-parking-clear-creek-county` | m6 | VERIFIED after m6's fix |
| `edu-camping-rv-living-clear-creek-county` | m5 | VERIFIED after m5's fix |
| `edu-dogs-clear-creek-county` | m3 | VERIFIED after m3's fix |
| `edu-open-fires-clear-creek-county` | m4, m8 (citation) | VERIFIED after m4's fix |
| `edu-contractor-licensing-clear-creek-county` | none | VERIFIED now |
| `edu-home-business-clear-creek-county` | m7 | VERIFIED after m7's fix |

No row needs to stay NEEDS_REVIEW. Every fix draws on a file already in the corpus, so none needs a new request or a Chrome read. Under rule 80, the seven rows whose bodies change (short-term rentals, ADU, road parking, camping, dogs, open fires, home business) are read against their sources at sync, or checked in a round 3.
