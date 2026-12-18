# Lake County, unincorporated (GEOID 08065): independent check, round 1 (2026-12-18)

Scope: the 14 Lake County rows in `local-clauses-CO.csv` (records 1182 to 1195; file lines 11433 to about 11570; all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS) and their 54 lines in `citations-local-CO.csv` (lines 5846 to 5899, all READ). I read the drafting record ("Lake County: drafting (2026-12-18)" in the decision log). I did not draft these rows. I read them against:

- the county's pages, Land Development Code chapters, regulations, resolutions and ordinances (`~/local-corpus-build/CO/lake-county/txt/`, `ocr/`, `derived/`, `raw/`);
- page images I rendered and viewed myself (scratchpad): OWTS Regulations Appendix A page 1 (`dc-3068.pdf` p. 16); Table 5.1 page 1 (`dc-2480.pdf` p. 1); Ordinance No. 3 of 1989 page 2 (adoption line, also zoomed at 300 dpi); Ordinance 99-01 page 2 (adoption line); Resolution 2026-20 page 37 (signature and recording stamp); Ordinance 2008-01 pages 23, 24 and 25 (Exhibits A and B);
- the DR 1003 transcript and the July-December 2026 rates workbook (`../county-lodging-2026-12-02/`, workbook read with `tools/xlsx-rows.py`), and the DOR January 1, 2027 change list (`../clear-creek-county/txt/state-sales-tax-rate-changes-2026-12-18.txt`);
- the saved 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`, the titles Clear Creek's round 1 used: 25, 29, 30, 38, 39; plus title 43 for one point) and the saved Census files (`_state/census/`);
- the parent rows (through `library.py join` to the scratchpad), and the VERIFIED rows the drafter reused (Logan, Clear Creek, Park, El Paso household, lodging, septic, rubbish rows).

I edited no row and made no web or browser request.

**Result: 0 serious and 11 minor findings.** The round isn't clean, but every finding is a wording, qualifier or citation fix, and no row states a figure or duty the sources contradict. The septic sizing that was Clear Creek's S1 is right here: Lake County's Appendix A opts into two persons for every bedroom (viewed on the page image), and the rows say so.

- **Quotes:** all exact (54 passages in titles and bodies, 0 misses; 95 with the notes' single-quoted passages, 1 false miss from an apostrophe split, checked by hand).
- **Rows needing only notes or citation fixes:** lodging tax, camping, home business and rubbish. No row is fully clean.
- **Closing:** every row can close after its fixes and a clean round 2. None needs a new request or a Chrome read. Three drafting LEADs (adoption dates of Ordinance No. 3 of 1989, Ordinance 99-01 and Resolution 2026-20) are answered from the page images below.

## Integrity

- **Hashes.** `SOURCES.txt` lists 110 files, all in `raw/` (`raw-state/` is empty). All 110 match (`sha256sum -c`, 0 bad), and those are all the files in `raw/`. Note: `raw/dc-3200.pdf` is a Word file (`file`: Microsoft Word 2007+), as the record says; only its extension is wrong.
- **Quote check (my own, `scratchpad/lk/qc/qc.py`, `python3 -I`):**
  - **Method:** every double-quoted passage of 12 characters or more in the 14 titles and bodies (and, separately, every single-quoted passage in the notes), split at ellipses. Whitespace, case, quote marks, dashes and spacing around punctuation normalized. Searched in `txt/`, `ocr/`, `derived/*.txt` (the drafter's near-miss file excluded), the DR 1003 transcript, the DOR change list and C.R.S. titles 25, 29, 30, 35, 38 and 39.
  - **Result:** 54 body passages, 0 misses, each found in the source the row names (the Resolution 2026-20 contractor sentence in the hearing copy, `dc-3019.txt`; the signed scan's OCR splits words, and I read section 6 on the signed copy's OCR by eye). Notes: 95 passages, 1 miss, a false one (the pattern ran from an apostrophe in "Park County row's" to the next apostrophe).
  - **Near-misses:** I planted 8, kept outside the corpus; all 8 were absent:
    - "not more than six persons not related"
    - "All bedrooms: 3 persons per bedroom"
    - "fifteen (15) consecutive days or sixty"
    - "subject to County lodging tax only"
    - "Lake County limits (Leadville included)"
    - "a period of 1 hour or longer"
    - "It shall be lawful for any Contractor"
    - "apply only to OWTS in the unincorporated"
- **`check-local.py`:** `check-local: OK`. The CSV has 1,194 records, every one with 20 fields.
- **Statutes read (saved 2026 C.R.S.):**
  - 25-10-104(1), (2)
  - 29-20-111 (whole)
  - 29-35-402(21)
  - 30-11-107.5(1) to (3)(f)
  - 30-15-101(1)(a), 30-15-102 (whole)
  - 30-15-401(1)(a)(I), (2)(a), (8); 30-15-402 (whole, with its source note: "L. 2026: (1) amended, (HB 26-1239) ... effective August 12")
  - 30-28-124(1), (2)(a), (b), (3)(a)
  - 38-12-506 (whole)
  - 43-5-301 (for m8)
- **DOR:**
  - **DR 1003** (July 2026) line 39: "Lake County | Lake County limits (Leadville omitted) | 1.90% | -"; line 16: "CLD tax is remitted quarterly on the DR 1485"; the info page's caveat as quoted.
  - **Workbook:** UNINCORPORATED 410206 LAKE, 6.9 (State 2.9, County 4), county exemptions S,T (sheet1 row 370, sheet2 row 315). LEADVILLE 410024, 7.4.
  - **January 1, 2027 change list:** no Lake County or Leadville entry (only Lake City FPD).
- **Parents and topics.** All 14 parents exist, are active and VERIFIED, and are tagged CO. The topic_keys match their parents except open burning (`fire-safety-grilling` under `edu-fire-code-standard-co`) and camping (`single-family-zone-lease-limit` parent with its own topic), both the established VERIFIED pairings (Logan, Park, Clear Creek). Rule types follow the precedents (REQUIRED for the owner's duties in rubbish, contractor registration and unsafe buildings, as Clear Creek's and Sheridan's).
- **Research notes in bodyText.** Searched titles and bodies for "LEAD", "OCR", "transcript", "scan", "silent", "doesn't say", "not stated", "drafting", "checker", "research" and similar. None. "Isn't settled by the statutes' text" in the lodging row is the VERIFIED Park and Clear Creek wording (13 VERIFIED rows carry it). "So the City of Leadville has its own rules" is the established pattern (dozens of VERIFIED rows), and the STR page itself says "The City of Leadville has their own process for Short-Term Rentals".

## Answers to the drafter's questions, and the five points the caller named

### The five points

1. **The household row's proposed flag: drop it (m1).**
   - **The wording is right.** The row restates 29-20-111(3), (4) accurately (I read the statute: "A local government shall not limit the number of people who may live together in a single dwelling based on familial relationship"; limits "based only on" the two listed grounds; effective July 1, 2024 per the source note), adds the county's eight-unrelated limit on top, says "the state rule controls" and that the limit "isn't a reason to turn away or limit a group of unrelated renters". It never says a state row is untrue.
   - **No sentence qualifies for a flag.** The parent, `permitted-occupants`, is a lease clause ("The property will be occupied only by ...") with no silence sentence. The only state sentence on the subject, in `edu-no-single-family-zone-lease-limit-rule-co` ("A local government may not limit how many people live together in a single dwelling based on their family relationship ..."), states a prohibition, which `docs/local-law.md` bars a flag from marking; the county's limit confirms that sentence rather than making it untrue. That row's first sentence ("No Colorado statute stops you letting a house in a single-family zone ...") is a silence sentence, but the household limit doesn't stop anyone letting a house, so it doesn't touch it either.
   - **Precedent.** Clear Creek round 1, m3, dropped the identical proposal for the same reasons; Logan and Park County proposed none.
2. **Appendix A's septic sizing: right.** On the page image of Appendix A page 1 (`dc-3068.pdf` p. 16), under "Occupancy – Residential", the box for "Bedrooms 1 through 3: 2 people per bedroom / All additional Bedrooms: 1 person per bedroom" (43.6.A.2.d & e) is empty, and the box for "All bedrooms: 2 persons per bedroom" (43.6.A.2.f, "Appendix A") is checked (☒). Regulation 43.6.A.2.f, in the county's posted copy (`dc-3069.txt` line 2455), lets a local public health agency "increase the number of persons per bedroom to two for all bedrooms". So "two people for every bedroom" in the household and septic rows is correct, and this is not Clear Creek's S1. One wording point: the unfinished-space box Lake checked reads "OWTS must also be sized for 1 or 2 more bedrooms", while the household row says the county "may add" them (m2).
3. **The lodging tax on DR 1003 and the code sentence: sound.**
   - 5.2.18.1(C)(3) says "All short-term rentals are subject to County sales and lodging tax", the Tourism Panel page says the panel "exists to invest lodging tax dollars", and DR 1003 lists the county CLD at 1.90% for "Lake County limits (Leadville omitted)". 30-11-107.5(1) itself says the tax "does not apply within any municipality levying a lodging tax".
   - The row states the figure as the department's listing, quotes its "may not reflect the most current local ordinances and resolutions" caveat, and gives the written-answer course. That is no wider than the sources, and it is how Park County's VERIFIED row handled a missing resolution. The resolution or ballot record isn't needed to close the row.
4. **Penalty wording under C.R.S. 30-15-402 as amended, for the older ordinances: right in substance, row by row** (wording fixes in m6, m9):
   - **30-15-402(1) as amended** reads "any person who violates any county ordinance adopted by the board of county commissioners pursuant to this part 4 commits a civil infraction and, upon conviction of that infraction, shall be punished by a fine of not more than one thousand dollars for each separate violation", with the $10 surcharge in (2)(a). It speaks to every part 4 ordinance whenever adopted.
   - **Rubbish (99-04) and snow (99-01):** each says a violator "shall be punished as provided in Section 30-15-402, C.R.S.", so the statute's current text is the penalty, and stating the amended wording alone is right. The snow ordinance's $100 unsuspendable minimum fits within the $1,000 cap.
   - **Noise (No. 3 of 1989):** sets its own class two petty offense, up to $300 and 90 days. It cites no statute; its subject is 30-15-401(1)(b)'s "disturbances". Stating both and "for the courts" is right (Logan's VERIFIED sentence).
   - **Open burning (12-03):** section 8(1) makes a knowing violation "a class 2 petty offense under section 30-15-402(1)", which the amendment has rewritten; stating the ordinance's penalty and schedule, then the amended statute, then "for the courts", is right. Word it as the ordinance's (m6).
   - **Unsafe buildings (09-01):** section 9.3 sets its own class 2 petty offense and graduated fines; it rests on 30-15-401(1)(q) among other powers. Same handling, right. The trespasser-ground exception in 9.1 and 11.1 must be kept (m9).
   - **Dogs (2008-01):** section 1 rests on "§ 30-15-101 et seq." (part 1), so 30-15-102 is the right penalty statute, and the 2026 amendment (to 30-15-402(1) only) doesn't reach it. Exhibit A's closing line confirms ("all violators are subject to the general fine and imprisonment provisions of § 30-15-102, C.R.S.").
5. **The short-term rental fee ($125 code vs $162 form): giving both is right; reword the instruction (m3).**
   - 5.2.18.1(D) reads "Except as otherwise provided herein, the license fee shall be $ 1 2 5 . 0 0"; the 2027 application says "Initial application fee of $162.00".
   - The form is internally inconsistent: its payment box reads "Credit Card **$128.75", which is exactly $125.00 plus 3 percent, so the card line still reflects the code's $125. "Pay what the current form asks" therefore doesn't settle which figure.
   - The April 2024 fee schedule's "Short Term Rental Application $55" sits under the schedule's OWTS heading, beside the Transfer of Title application, so it reads as the septic review fee for a short-term rental, not the license fee. The notes should say so instead of treating it as a third license figure.

### Drafting questions

1. **Row 1 (both fees):** yes, with the instruction reworded (point 5, m3).
2. **Row 2 (1.90% without the resolution):** yes (point 3).
3. **Row 3 (rooming-house bullet):** fair. Table 5.1 (page image) lists Rooming/Boarding House under the Household Living category, C in UR, A in RM, C in B. The definition turns on "occupancy by persons on a temporary basis" and Household Living on tenancy "on a month-to-month or longer basis", and Family excludes "boarding or rooming houses". Room-by-room long-term leasing falls between them, and asking planning staff first is the cautious course. The bullet states no silence; it says what to do.
4. **Row 5 ("can reach" Leadville):** yes. 1.2(C)(1) claims "all municipal corporations within the territorial limits of Lake County"; 25-10-104(2) gives each local board of health rules "within its area of jurisdiction", and nothing read shows a separate Leadville board. "Can reach" is the right strength, and the row shows only for unincorporated properties anyway.
5. **Row 6 ("don't rent a camper or campsite"):** fair. Both camping definitions are "Temporary, non-commercial lodging", limited to 15 consecutive days and 30 in six months; a rented campsite or a camper a tenant lives in is neither non-commercial nor temporary. Commercial campgrounds and RV parks are separate uses, and the 2026 moratorium page shows new applications for them are paused.
6. **Rows 8 to 10, 13, 14 (penalties):** yes for each (point 4), with m6 and m9.
7. **Row 12 (30-15-102; "set"):** yes to both. Section 26 says the Exhibit A fines "will be modified or changed from time to time ... without requiring republication", and section 27 says the same of Exhibit B's fees, so "set" is fair for both. Add that Exhibit A's fines are minimums (m7).
8. **Row 14 (REQUIRED):** yes. 6.1 ("It shall be unlawful for any owner to maintain or permit to be maintained any unsafe building or structure") is a duty on every owner, as the rubbish row's REQUIRED is.
9. **"May"/"must", "and"/"or", dropped exceptions:** four found: the unfinished-space "must" (m2); the owner-installer and NAWT-inspector exceptions to septic licensing (m5); the trespasser-ground exception in the unsafe buildings ordinance, and "in writing" attached to the request instead of the extension (m9); 9.5's waste rule narrowed to others' property (m7).

### Drafting LEADs answered from the page images

- **Ordinance No. 3, Series of 1989 (noise):** page 2 reads "ADOPTED AND ORDERED PUBLISHED this 19th day of June, 1989" (handwritten day and month, read zoomed at 300 dpi); recorded June 30, 1989, Book 489 Page 907.
- **Ordinance 99-01 (snow):** page 2 reads "ADOPTED, APPROVED AND ORDERED PUBLISHED BY TITLE ONLY this 15th day of Mar., 1999"; recording stamp 319622, 03/16/1999.
- **Resolution 2026-20 (codes):** page 37 reads "ADOPTED AND APPROVED this 19th day of May, 2026", all three commissioners Yes; recording stamp 393664, 5/19/2026 2:59 PM. This matches the Building page ("adopted May 19th, 2026").
- **State ADU law (ADU row notes):** 29-35-402(21)(b) reaches only the part of a county "within a census designated place with a population of forty thousand or more ... and within a metropolitan planning organization". The saved ACS B25003 file shows 2,959 households in the whole county (`0500000US08065`), and the place file lists Leadville city and the Leadville North and Twin Lakes CDPs, the largest CDP with 568 households. No part of the county is a subject jurisdiction; the LEAD closes (m4).

## Findings

### Serious

None.

### Minor

**m1. Household: drop the proposed flag** (`edu-household-definition-lake-county`; decision log).

- **Why:** point 1 above.
- **Fix:**
  1. Decision log, "Proposed 'Exception due to local rule' flags": becomes "none (check round 1, m1: `permitted-occupants` is a lease clause with no silence sentence; the 29-20-111 sentence in `edu-no-single-family-zone-lease-limit-rule-co` states a prohibition, which a flag may not mark, and the county's limit doesn't make it untrue; as Clear Creek round 1 m3, Logan and Park County)."
  2. Row notes: replace "Proposed flag: Exception due to local rule on the state household row (the eight-unrelated limit against C.R.S. 29-20-111; the row says the state rule controls)." with "No flag (check round 1, m1: no state sentence states silence on this; the 29-20-111 sentence is a prohibition)."

**m2. Household and septic: Lake County's unfinished-space choice is "must"** (`edu-household-definition-lake-county`, `edu-septic-lake-county`).

- **What the source says:** Appendix A's checked alternative (page image): "If unfinished area is present in house, OWTS must also be sized for 1 or 2 more bedrooms based on an assumption that 150 square feet of unfinished space can be converted into a bedroom, if the space can meet applicable code requirements for a bedroom" (43.6.A.2.h, which speaks of "a new home").
- **What the row says:** "and may add one or two bedrooms for unfinished space in a new home".
- **Fix:**
  1. Household row: replace "and may add one or two bedrooms for unfinished space in a new home" with "and sizes a new home's system for one or two more bedrooms where it has unfinished space that could become a bedroom".
  2. Household notes: after "the unfinished-area box (43.6.A.2.h) is checked" add "(its wording: 'OWTS must also be sized'; check round 1, m2)".
  3. Septic row: optional; its "Sized for the bedrooms" bullet doesn't mention unfinished space, which is fine.

**m3. Short-term rentals: the fee instruction, the license count, renewal** (`edu-short-term-rental-lake-county`).

- **What the sources say:** point 5 above on the fee. The page says "There are currently 6 Standard Licenses available (updated 12/1/2026)". 5.2.18.1(H): renewals "must be submitted online prior to December 31st", and a renewal is approved only if, among other things, "The Owner has not been cited or convicted for more than one (1) code violation related to the Owner's short-term rental in the last twelve (12) months" (H)(5); (I)(1) adds "These numbers may be subject to change".
- **Fix:**
  1. Replace "The code sets the fee at $125 (section 5.2.18.1(D)); the county's 2027 application lists an initial fee of $162, so pay what the current form asks." with "The code sets the license fee at $125 (section 5.2.18.1(D)); the county's 2027 application lists an initial application fee of $162. Confirm the fee with the county when you apply."
  2. Replace "The county's page said on December 1, 2026 that 6 Standard Licenses were available and none in the overlay" with "The county's page, updated December 1, 2026, said 6 Standard Licenses were available and none in the overlay".
  3. Replace "and is renewed by December 31 each year" with "and is renewed online before December 31 each year".
  4. After "proof the home was rented at least 14 days in the past term" add ", and a renewal can be refused if the owner was cited or convicted for more than one violation tied to the rental in the past 12 months".
  5. Notes: replace "the Community Planning & Development fee schedule (View/1226, PDF made April 5, 2024) lists 'Short Term Rental Application $55'" with "the fee schedule (View/1226, April 2024) lists 'Short Term Rental Application $55' under its OWTS heading (the septic review, not the license fee); the 2027 form's card line, $128.75, is $125 plus 3 percent (check round 1, m3)". Replace "(LEAD for the checker: which figure the Board last set wasn't found posted)" with "(the row gives both and sends owners to the county; check round 1, m3)".

**m4. ADU: close the state ADU law LEAD; the unit's location** (`edu-accessory-dwelling-lake-county`).

- **What the sources say:** the census figures in the drafting LEADs above. 5.3.1(B)(3): "An accessory dwelling unit may be located within or attached to the principal use of the parcel, within or above a garage, within a lawful accessory building or may be completely independent from the principal use of the parcel." Unlike Clear Creek's, Lake's ADU can be inside the main home, which is the case a landlord most needs told (compare Clear Creek round 1, S2).
- **Fix:**
  1. After "on these conditions (section 5.3.1(B)(1) to (7)):" add the bullet "- **Where.** It may be inside or attached to the main home, in or above a garage, in an accessory building, or separate (section 5.3.1(B)(3))." before "**By right or by review.**"
  2. Notes: replace "The state ADU law (C.R.S. 29-35-401 to 404) isn't discussed: whether it reaches Lake County turns on census figures not in the saved sources (as in the Clear Creek row; LEAD)." with "State ADU law (C.R.S. 29-35-401 and following) doesn't reach the county: 29-35-402(21)(b) needs a census designated place of 40,000 or more within a metropolitan planning organization, and the saved ACS B25003 figures show 2,959 households in the whole county (largest CDP, Leadville North, 568) (check round 1, m4)."

**m5. Septic: licensing overstated; the regulations' dates** (`edu-septic-lake-county`).

- **What the regulations say:**
  - 1.8(A)(1) and (B)(1) license "Any person engaged in the business of" installing, repairing, inspecting, cleaning or pumping; 1.8(A)(5)(f) allows an owner-installer ("When the owner of property desires to install the OWTS on his/her own property, he/she is subject to all requirements ..."); 1.10(B) has transfer of title inspectors "certified by National Association of Wastewater Technicians or an equivalent program approved by LCCPD", and Appendix A leaves "Transfer of Title Inspectors are licensed" unchecked.
  - The cover reads "Adopted: June 9, 2026 / Effective June 15, 2026". 25-10-104(2) says local OWTS rules "become effective forty-five days after final adoption unless the department notifies" otherwise, so the six-day gap isn't explained by anything read. It is moot now (December 2026), but the row shouldn't assert the date as fact.
- **What the row says:** "only contractors and cleaners licensed by the county may install, repair, inspect or pump one (sections 1.5, 1.8)"; "(adopted June 9, 2026, in effect June 15, 2026, by the Lake County Board of Health)".
- **Fix:**
  1. Replace "and only contractors and cleaners licensed by the county may install, repair, inspect or pump one (sections 1.5, 1.8)" with "and anyone in the business of installing, repairing, cleaning or pumping systems must hold a county license; an owner may install a system on the owner's own property only under all the same requirements (sections 1.5, 1.8)".
  2. Replace "(adopted June 9, 2026, in effect June 15, 2026, by the Lake County Board of Health)" with "(adopted by the Lake County Board of Health June 9, 2026)".
  3. Citation line 5852 and the household and camping OWTS lines (5861, 5876) and 5869: the citation text "(adopted June 9, 2026; effective June 15, 2026)" may stay as the cover's own words; add to 5869's notes "Cover dates as printed; C.R.S. 25-10-104(2)'s 45-day effective date noted at check round 1 (m5)."

**m6. Open burning and noise: word the ordinance penalties as the ordinance's; the burning lists** (`edu-open-burning-lake-county`, `edu-noise-lake-county`).

- **What the sources say:**
  - 12-03 section 8(1) states a class 2 petty offense "under section 30-15-402(1)", which the 2026 amendment rewrote. The row's "A knowing violation is a class 2 petty offense under C.R.S. 30-15-402(1)" reads as present law.
  - 5(5): items burned "must be free of rubber, tires, plastics, wire insulation, household rubbish or refuse paper, cardboard, furniture, construction debris, fencing, treated wood, grass, leaves, yard waste, animal parts or carcasses, or any other excessive smoke producing material". The row's "Never burned" list leaves out tires, treated wood, and grass, leaves and yard waste.
  - 5(6): burns only sun-up to sundown "unless the Burn Permit allows otherwise".
- **Fix:**
  1. Open burning: replace "A knowing violation is a class 2 petty offense under C.R.S. 30-15-402(1), with a fine" with "The ordinance makes a knowing violation a class 2 petty offense under C.R.S. 30-15-402(1) as it then read, with a fine".
  2. Open burning: replace "Household garbage, indoors or out; construction debris, fencing and furniture; commercial waste; rubber, plastics, paper and cardboard; hazardous materials; and animal parts (section 5(5), (8))." with "Household garbage, indoors or out; construction debris, fencing, treated wood and furniture; commercial waste; rubber, tires, plastics, paper and cardboard; grass, leaves and yard waste; hazardous materials; and animal parts (section 5(5), (8))."
  3. Open burning: replace "and out by sundown" with "and out by sundown unless the permit allows otherwise".
  4. Noise: no body change needed ("The ordinance makes a violation ..." already attributes it). Add the adoption date: replace "(Ordinance No. 3, Series of 1989)" with "(Ordinance No. 3, Series of 1989, adopted June 19, 1989)". Notes: replace "no adoption line on the page; LEAD: the adoption date)" with "page 2 image: 'ADOPTED AND ORDERED PUBLISHED this 19th day of June, 1989' (check round 1, m6))", and fix the garbled "'It The state noise statute" to "The state noise statute".

**m7. Dogs: waste on any property; Exhibit A's fines are minimums** (`edu-dogs-lake-county`).

- **What the ordinance says:** 9.5 makes it a failure to control when "A Pet Animal is allowed to defecate on public or private property and the Owner or responsible person, of the animal, does not remove the waste immediately", not only others' property. Exhibit A (page 24 image): "The above-stated fines are minimum penalties".
- **Fix:**
  1. Replace "Waste a pet leaves on others' property must be removed immediately (section 9.5)." with "Waste a pet leaves on public or private property must be removed immediately (section 9.5)."
  2. Replace "The ordinance's fine schedule, which the county may change without republishing the ordinance, set most fines at" with "The ordinance's fine schedule, which the county may change without republishing the ordinance, set minimum fines, most of them".

**m8. Snow: the county page and state law on driveway snow** (`edu-snow-roads-lake-county`).

- **What the sources say:** the Road and Bridge page continues: "It is unlawful for any person to deposit snow plowed from a private driveway, road or any other source, onto any County Road per Colorado Revised Statute C.R.S. §43-5-301. Homeowners and contractors are advised not to push snow across the County Road at anytime." 43-5-301 (saved title 43): placing "any obstruction whatsoever" on a highway is a civil infraction with liability for damages. The ordinance's section 3 defense covers only the ordinance.
- **What the row says:** it states the ordinance's driveway defense, then rightly tells landlords not to push snow onto the road; the page's sentence and the state statute are missing, so the defense reads wider than it is.
- **Fix:**
  1. After the Roads bullet's "(section 3)." add " The defense is the ordinance's only: the county's Road and Bridge page says depositing snow from a driveway onto any county road is unlawful under C.R.S. 43-5-301, which makes placing an obstruction on a highway a civil infraction, and advises homeowners and contractors never to push snow across a county road."
  2. Replace "(Ordinance No. 99-01, adopted in March 1999" with "(Ordinance No. 99-01, adopted March 15, 1999". Notes: replace "(LEAD: the page image)" with "(page 2 image: '15th day of Mar., 1999'; check round 1, m8)" and drop "(not read; not stated)" after 43-5-301.
  3. Citation: add a READ line "C.R.S. 43-5-301, read 2026-12-18 in the saved 2026 C.R.S. title 43".

**m9. Unsafe buildings: the trespasser-ground exception, and "in writing"** (`edu-unsafe-buildings-lake-county`).

- **What the ordinance says:** 9.1 allows criminal prosecution "except those committed through application of Section 4.7 (2) (c)" (the trespasser ground, 4.9(2)(c) in its own numbering, as the notes say), and 11.1 limits county action on that ground to securing the building "against entry by trespassers and transients". 7.3: "the owner may request additional time to correct the violation. Any extensions of time shall only be valid if granted in writing."
- **What the row says:** "the owner may ask in writing for more time"; the penalty paragraph and the county-removal bullet state no exception.
- **Fix:**
  1. Replace "and the owner may ask in writing for more time" with "and the owner may ask for more time, which counts only if granted in writing".
  2. At the end of the County removal bullet add " A building that is unsafe only because trespassers or transients use it can only be secured, not removed, and isn't prosecuted as a petty offense (sections 9.1, 11.1)."
  3. Replace "Penalties. A violation is a class 2 petty offense" with "Penalties. The ordinance makes a violation (other than the trespasser ground) a class 2 petty offense".

**m10. Contractor registration: the property maintenance code sentence** (`edu-contractor-registration-lake-county`).

- **What the resolution says:** 101.4.4 "Property Maintenance. This section is deleted in its entirety", and 1301.1.2, 1401.2 and the Chapter 16 list delete references to the IPMC. Nothing read shows the county ever adopted the IPMC; section 4's adopted list doesn't include it. "It deletes the property maintenance code" reads as if a county property maintenance code was repealed.
- **Fix:** replace "It deletes the property maintenance code, so see Colorado's entries on habitability for the state's own duties." with "The county hasn't adopted a property maintenance code (the resolution deletes the building code's references to one), so see Colorado's entries on habitability for the state's own duties." Notes: replace "(LEAD: the page image)" with "(page 37 image: '19th day of May, 2026', recorded 5/19/2026, reception 393664; check round 1, m10)".

**m11. Citations: copied enabling sections, and statutes or ordinances stated without a line.**

- **Copied 30-15-401 subsections.** Lines 5886 (noise), 5889 (snow), 5897 (open burning) and 5899 (unsafe buildings) all read "C.R.S. 30-15-401(1)(a)(I), (1)(b), 30-15-402(1), (2)(a)", the rubbish line's text. Each ordinance rests on its own power: noise (1)(b); snow (1)(h) (its recitals and section 5); open burning (1)(n.5) (recitals); unsafe buildings (1)(q) (recitals).
- **Missing lines:**
  - ADU, camping and home business state the 30-28-124 penalty paragraph but have no 30-28-124 line (the STR and household rows do: 5853, 5864).
  - Rubbish cites "Ordinance No. 12-01, sections 1, 4" in its body; its only line is the Landfill page (5883), not the ordinance (View/1957).
  - Snow: 43-5-301 (m8).
- **Notes resting on another row.** Lines 5858 and 5871 read "As in the VERIFIED Park County ... row." I read 30-11-107.5, 39-26-102(11)/704(3) (as quoted in the rows) and 38-12-506 in the saved 2026 titles, and they support the rows; the notes should say they were read, not reused.
- **Fix:**
  1. 5886: "C.R.S. 30-15-401(1)(b), (2)(a), 30-15-402(1), (2)(a) (as amended effective August 12, 2026) ...". 5889: "C.R.S. 30-15-401(1)(h), (2)(a), 30-15-402(1), (2)(a) ...". 5897: "C.R.S. 30-15-401(1)(n.5), (2)(a), 30-15-402(1), (2)(a) ...". 5899: "C.R.S. 30-15-401(1)(q), (2)(a), 30-15-402(1), (2)(a) ...". Notes of each: "Enabling subsection corrected at check round 1 (m11)."
  2. Add a READ line to each of ADU, camping and home business: "C.R.S. 30-28-124(1), (2), (3) (as amended effective August 12, 2026), read 2026-12-18 in the saved 2026 C.R.S. title 30" with notes "Penalty paragraph."
  3. Add to rubbish: "Lake County Ordinance No. 12-01 (illegal dumping; recorded October 19, 2012, reception 359916), https://www.lakecountyco.gov/DocumentCenter/View/1957, read 2026-12-18 (scan, OCR)" with notes "Sections 1, 4, 6."
  4. 5858 notes: "30-11-107.5(1), (2)(a), (2)(c), (3)(a), (3)(f), 39-26-102(11), 39-26-704(3) read for the row; wording matches the VERIFIED Park County row." 5871 notes: "38-12-506 read whole; wording matches the VERIFIED Park County row."

## Per-row outlook

| Row | Findings | After fixes and a clean round 2 |
|---|---|---|
| `edu-short-term-rental-lake-county` | m3 | VERIFIED |
| `edu-lodging-tax-lake-county` | m11 (notes only) | VERIFIED |
| `edu-household-definition-lake-county` | m1, m2 | VERIFIED. No flag. |
| `edu-accessory-dwelling-lake-county` | m4, m11 | VERIFIED |
| `edu-septic-lake-county` | m5, m11 (notes only) | VERIFIED |
| `edu-camping-rv-living-lake-county` | m11 (citation only) | VERIFIED |
| `edu-home-business-lake-county` | m11 (citation only) | VERIFIED |
| `edu-rubbish-lake-county` | m11 (citation only) | VERIFIED |
| `edu-noise-lake-county` | m6, m11 | VERIFIED. Adoption LEAD answered (June 19, 1989). |
| `edu-snow-roads-lake-county` | m8, m11 | VERIFIED. Adoption LEAD answered (March 15, 1999). |
| `edu-contractor-registration-lake-county` | m10 | VERIFIED. Adoption LEAD answered (May 19, 2026). |
| `edu-dogs-lake-county` | m7 | VERIFIED. No later fine schedule is needed to close: "set" and "may change" are what the ordinance says. |
| `edu-open-burning-lake-county` | m6, m11 | VERIFIED |
| `edu-unsafe-buildings-lake-county` | m9, m11 | VERIFIED |

No row needs to stay NEEDS_REVIEW on an unread source, and none needs a web or Chrome request.
