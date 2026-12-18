# Lake County, unincorporated (GEOID 08065): independent check, round 2 (2026-12-18)

Scope: the 14 Lake County rows in `local-clauses-CO.csv` (jurisdiction 08065; all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS) and their 59 lines in `citations-local-CO.csv` (5858 to 5916, all READ), as they stand after commit 283636c (round 1 applied). I read the decision log's "Lake County: drafting (2026-12-18)" and "Lake County: round 1 applied (2026-12-18)" sections and round 1's report. I did not draft these rows, apply round 1, or run round 1. I read them against:

- the county's pages, Land Development Code chapters, regulations, resolutions and ordinances (`~/local-corpus-build/CO/lake-county/txt/`, `ocr/`, `derived/`, `raw/`);
- page images I rendered and viewed myself (scratchpad `lk2/`): Ordinance No. 3 of 1989, page 2 (adoption line); Ordinance 99-01, page 2 (sections 4 to 10 and the adoption line); Ordinance 99-04, page 1 (recording stamp); OWTS Regulations Appendix A, page 1 (`dc-3068.pdf` p. 16); Table 5.1, page 1 (`dc-2480.pdf`);
- the DR 1003 transcript (`../county-lodging-2026-12-02/`);
- the saved 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`): 29-20-111; 30-11-107.5(1) to (3)(d); 30-15-102; 30-15-401(1)(a)(I)(A), (1)(b), (1)(h), (1)(n.5), (1)(q)(I), (2)(a); 30-15-402 (whole, with its source note); 30-28-124(1) to (3)(b); 42-4-1406; 43-5-301.

I edited no row and made no web or browser request.

**Result: 0 serious and 4 minor findings.** Every round 1 change matches its source, including the applier's own wording for m8, m9 and m10 and the rubbish line's (1)(a)(I) fix. Two findings answer round-2 questions: m1 for question 4 (the snow ordinance and the "traffic offense" exception) and m2 for question 3 (a clearer opening for the driveway sentence). One comes from the fresh read: the open burning list still leaves out two of section 5(5)'s items (m3). One is a notes fix that brings the unsafe-buildings notes into line with m10 (m4).

## Integrity

- **Round 1's write.** I compared `local-clauses-CO.csv` field by field at 283636c^ and 283636c. There are 1,199 rows before and after, and no id was added or lost. Only the 14 Lake County rows changed: bodyText and notes in 10 of them, and notes only in lodging, camping, home business and rubbish. `git diff 283636c^ 283636c` on `citations-local-CO.csv` shows no changed line outside Lake County's. The working tree has no uncommitted change under `lease-clause-library/local/`.
- **Word-level diff of the 10 body changes.** Each change is exactly the text the decision log's "round 1 applied" section records, and nothing else in any body moved.
- **Hashes.** `SOURCES.txt` lists 110 files, all in `raw/` (`raw-state/` is empty). All 110 match (`sha256sum -c` run from `raw/`, 0 bad).
- **`check-local.py`:** `check-local: OK`.
- **Quote check (my own, `scratchpad/lk2/qc/qc.py`, `python3 -I`):**
  - **Method:** every double-quoted passage of 12 characters or more in the 14 titles and bodies, split at ellipses and normalized to letters and digits. Each was searched in `txt/`, `ocr/`, `derived/*.txt` (the drafter's near-miss file excluded), the DR 1003 transcript, the DOR change list, and C.R.S. titles 25, 29, 30, 38, 39 and 43.
  - **Result:** 54 passages, 0 misses.
  - **Near-misses:** I planted 8, kept outside the corpus, aimed at round 1's changes and this round's questions. All 8 were absent. They were:
    - "Any extensions of time shall be valid if requested in writing"
    - "may only request authorization to remove the unsafe building or structure"
    - 30-15-402(1) with "commits a petty offense"
    - "deposit snow plowed from a private driveway onto any State Highway"
    - "submitted online prior to January 31st"
    - "found guilty of one code violation"
    - "extinguished by sundown, including cooking, recreation, and bon fires"
    - "This section is amended in its entirety"
  - **True controls:** I also ran 6 true passages as controls, and all 6 were found. They include 7.3's "Any extensions of time shall only be valid if granted in writing", 11.1's "may only request authorization to secure ... against entry by trespassers and transients", 30-15-402(1)'s "Except for a traffic offense ... commits a civil infraction", (H)(5), 5(6)'s "unless the Burn Permit allows otherwise", and 101.4.4.
- **Research notes in bodyText.** I searched all 14 titles and bodies for words such as "LEAD", "OCR", "scan", "round", "checker", "silent", "doesn't say", "not stated", "drafting", "corpus", "transcri", "page image", "research" and "not found". The only hits are false ones: "Leadville" and "ground". There is also the lodging row's "isn't settled by the statutes' text", which is the VERIFIED Park and Clear Creek wording.
- **Recording data on the page images.** These match the citation lines:
  - Ordinance 99-04's stamp reads 320592, 07/06/1999 (the OCR varies by page);
  - Ordinance No. 3 of 1989, page 2 reads "Book 489 Page 908" and the adoption "19th day of June, 1989";
  - Ordinance 99-01, page 2 reads "319622 03/16/1999" and the adoption "15th day of Mar., 1999".
- **Tags.** These are consistent with SOP rule 56 and the Colorado precedents:
  - REQUIRED: rubbish, contractors, unsafe buildings;
  - REQUIRED/CONDITIONAL: lodging, septic;
  - CONSTRAINED: household, dogs;
  - CONDITIONAL/CONSTRAINED: short-term rentals, ADU, home business;
  - PROHIBITED: noise, snow;
  - CONDITIONAL/PROHIBITED: camping, open burning.

## Round 1's fixes, read against the source

- **m1** (household flag). The flag is dropped, and the notes and drafting correction are as reported. No body sentence says a state row is untrue.
- **m2** (unfinished space). Appendix A's checked box, on my own render of `dc-3068.pdf` p. 16, reads "If unfinished area is present in house, OWTS must also be sized for 1 or 2 more bedrooms ...". 43.6.A.2.h (`dc-3069.txt` line 2462) reads "If a new home has unfinished areas". The new household wording ("sizes a new home's system for one or two more bedrooms where it has unfinished space that could become a bedroom") matches both. The same image confirms "All bedrooms: 2 persons per bedroom" (checked) and "Transfer of Title Inspectors are licensed" (unchecked).
- **m3** (short-term rentals). This matches the source:
  - 5.2.18.1(D) ("$ 1 2 5 . 0 0");
  - the 2027 form's fee;
  - the page line "There are currently 6 Standard Licenses available (updated 12/1/2026)";
  - (H)'s "submitted online prior to December 31st";
  - (H)(5).
  The notes' readings of the $55 schedule line and the $128.75 card line are as round 1 gave them. See question 5.
- **m4** (ADU). The "Where" bullet is 5.3.1(B)(3) almost word for word ("within or attached to the principal use ..., within or above a garage, within a lawful accessory building or may be completely independent"). The 29-35-402(21)(b) note is right.
- **m5** (septic). 1.8(A)(1) and (B)(1) ("Any person engaged in the business of") and 1.8(A)(5)(f) (owner-installer) are stated fairly. Dropping "inspecting" from the licensed list is the cautious, narrower reading, since 1.10(B) has transfer of title inspectors certified, not licensed. The body now gives the adoption date only. The OWTS citation lines keep the cover's dates as the cover's own words.
- **m6** (open burning and noise). The penalty is worded as the ordinance's, and the never-burned list now has treated wood, tires, and grass, leaves and yard waste. On the sundown clause, see "Not findings". Noise: the page 2 image confirms June 19, 1989.
- **m7** (dogs). 9.5 ("allowed to defecate on public or private property") and Exhibit A ("The above-stated fines are minimum penalties", OCR line 1094) are stated correctly.
- **m8** (snow). The added sentence follows the Road and Bridge page (`296-...txt` line 19): "It is unlawful for any person to deposit snow plowed from a private driveway, road or any other source, onto any County Road per Colorado Revised Statute C.R.S. §43-5-301. Homeowners and contractors are advised not to push snow across the County Road at anytime." It also follows 43-5-301: "place thereon ... any obstruction whatsoever ... commits a civil infraction and shall also be liable ... for any damages resulting therefrom". Attributing the snow-as-obstruction reading to the county page is right. The adoption date is confirmed on the page 2 image. See questions 3 and 4.
- **m9** (unsafe buildings). 7.3 is now attached correctly ("Any extensions of time shall only be valid if granted in writing"). The new sentence matches 9.1 ("The Board may authorize the initiation of a criminal prosecution ... except those committed through application of Section 4.7 (2) (c)") and 11.1 ("may only request authorization to secure the unsafe building or structure against entry by trespassers and transients"). See question 1.
- **m10** (contractors). See question 2.
- **m11** (citations).
  - **Enabling subsections.** Each is now the one the ordinance itself names: noise (1)(b), the disturbances power; snow (1)(h) (recital: "control and regulate the movement and parking of motor vehicles on public property"); open burning (1)(n.5) (recital); unsafe buildings (1)(q) (recital).
  - **The applier's rubbish fix.** It is right: 99-04 section 1 reads "pursuant to the authority granted by Section 30-15-401(1) (a) (I) (A)".
  - **The (2)(a) on each line.** It is 30-15-401(2)(a)(I), which applies part 4 ordinances to the unincorporated county. That fits.
  - **New READ lines.** The 30-28-124 lines (ADU, camping, home business), the 12-01 line (reception 359916, 10/19/2012 on the OCR stamp; sections 1, 4, 6 read) and the 43-5-301 line all name text I found in the saved files.

## Answers to the 6 questions

1. **m9: the 9.1 and 11.1 sentence, and 9.3 without an exception.** Yes to both.
   - 11.1 limits what the warrant application may request ("may only request authorization to secure"), so "may ask the court only for authority to secure it against entry, not to remove it" is the right reading.
   - 9.1 limits the Board's authorizing a prosecution, so "the Board may not send that violation for criminal prosecution" is right.
   - 9.3 reads "Any person who violates this Ordinance commits a class 2 petty offense", with no exception, so the penalty sentence states it correctly. The 9.1 limit sits in the sentence before.
   - A small point, not a finding: "unsafe only because trespassers or transients use it" shortens 4.9(2)(c), which also requires the building to be materially dilapidated and unused or uninhabited. The "What counts" bullet two bullets up states that ground in full, so a reader has it.
2. **m10: "The resolution doesn't adopt a property maintenance code and deletes the building code's references to one."** That is the right strength.
   - Section 4 lists the adopted codes, and no IPMC is among them (`dc-3019.txt` lines 121 to 155). 101.4.4 reads "Property Maintenance. This section is deleted in its entirety." 102.6 eliminates the IPMC reference, and the chapter 16 list deletes the IPMC title (line 1582).
   - The checker's "The county hasn't adopted a property maintenance code" would have reached resolutions nobody read. The applier was right to narrow it.
   - The unsafe-buildings notes still carry the broader form ("no county property maintenance code applies"). See m4.
3. **m8: the driveway sentence.** It is fair to both sources (see m8 above).
   - "That defense is the ordinance's only" is hard to parse. It can be read as "this is the only defense the ordinance gives", which is a different point.
   - What it means is that the defense answers only a charge under the ordinance, not one under 43-5-301. Say that (m2).
4. **m11: the civil infraction sentence for an ordinance resting on 30-15-401(1)(h).** No. The row should not state the civil infraction rule flatly (m1).
   - 30-15-402(1) as amended reads "Except for a traffic offense, any person who violates any county ordinance adopted ... pursuant to this part 4 commits a civil infraction ...". It continues: "In the case of a traffic offense, the person that commits a traffic infraction, upon conviction of that infraction, shall be punished by a fine in accordance with applicable county or state law", and "In the case of county traffic ordinance violations, the provisions of sections 42-4-1701 and 42-4-1703, and sections 42-4-1708 to 42-4-1718 apply".
   - Ordinance 99-01 rests by its recital on the power to "control and regulate the movement and parking of motor vehicles on public property" ((1)(h)). The state's own counterpart, depositing material on a highway (C.R.S. 42-4-1406(1)(a), (5)(a)), is a class B *traffic* infraction.
   - The ordinance's offense is plowing or shoveling snow onto a road, not driving or parking. But it was adopted as a vehicle-and-roads ordinance, and the nearest state offense is a traffic infraction. Neither 30-15-402 nor 30-15-401 defines "traffic offense".
   - So whether a 99-01 violation is a civil infraction under 402(1) or a traffic offense fined "in accordance with applicable county or state law" is a question only a court could settle. That is the "is for the courts" case. The ordinance's own $100 unsuspendable minimum and its pointer to 30-15-402 hold either way. The $10 surcharge in 402(2)(a) applies to any part 4 ordinance.
   - This changes nothing a landlord does: don't push snow onto the road or against a hydrant. It is minor.
5. **m3: "a renewal can be refused if ..."** Yes, that is a fair reading.
   - (H) says timely renewals "with applicants who are in good standing, shall be approved", and then "Applications will be approved if:" followed by the list, (5) included. So (5) is a condition of approval.
   - (K)(5) independently lets the Land Use Director "deny a short-term rental license application or renewal application" where "the owner or local agent has been found guilty of more than one code violation regarding the short-term rental within the twelve (12) months preceding the renewal application".
   - "Can be refused" is the right strength for both. No change.
6. **m2: the septic row's sizing bullet and the unfinished-space rule.** No change needed. The unfinished-space choice governs how a new home's system is designed. The landlord's use of the sizing rule is occupancy, which the bullet states, and the household row carries the unfinished-space sentence for anyone who needs it.

## Findings

### Serious

None.

### Minor

**m1. Snow: the civil infraction sentence and 30-15-402(1)'s traffic offense exception** (`edu-snow-roads-lake-county`; question 4).

- **What the sources say:** see question 4. In short, 30-15-402(1) excepts "a traffic offense". The ordinance rests on the vehicle power (30-15-401(1)(h)). The state counterpart (42-4-1406) is a traffic infraction.
- **What the row says:** "Under state law as amended effective August 12, 2026, a violation of a county ordinance adopted under the county police-power statute is a civil infraction with a fine of up to $1,000 for each violation, plus a $10 surcharge on conviction (C.R.S. 30-15-402(1), (2)(a))." The sentence is true of the statute's general rule, but read under this ordinance it states as settled what the statute leaves open for this one.
- **Fix:**
  1. Body: replace "is a civil infraction with a fine of up to $1,000 for each violation, plus a $10 surcharge on conviction (C.R.S. 30-15-402(1), (2)(a))." with "is a civil infraction with a fine of up to $1,000 for each violation, except that a traffic offense is fined under the applicable county or state law, plus a $10 surcharge on conviction (C.R.S. 30-15-402(1), (2)(a)). This ordinance rests on the county's power over vehicles on public roads, so which of those applies to it is for the courts." The replacement is unique in the row. The rubbish, noise, open burning and unsafe buildings rows keep their sentence: none rests on (1)(h).
  2. Notes: add "Check round 2, m1: 30-15-402(1) as amended excepts 'a traffic offense', fined 'in accordance with applicable county or state law'; the ordinance rests on 30-15-401(1)(h) (vehicles on public property), and the state counterpart, C.R.S. 42-4-1406(1)(a), (5)(a), is a class B traffic infraction; neither statute defines 'traffic offense', so the row states both and leaves it to the courts."
  3. Citation line 5905 notes: replace "Penalty. Enabling subsection corrected at check round 1 (m11)." with "Penalty, with 402(1)'s traffic offense exception (check round 2, m1). Enabling subsection corrected at check round 1 (m11)." Add a READ line: "C.R.S. 42-4-1406, read 2026-12-18 in the saved 2026 C.R.S. title 42", with notes "Foreign matter on highway: class B traffic infraction (5)(a); cited in the notes for check round 2, m1." The second line is optional, since the body doesn't cite 42-4-1406. If it is left out, the notes sentence in fix 2 stands alone.

**m2. Snow: make the driveway sentence's opening say what it means** (`edu-snow-roads-lake-county`; question 3).

- **Why:** "That defense is the ordinance's only" can be read as "that is the ordinance's only defense". The point is that the driveway defense answers only a charge under the ordinance, while the county page reads C.R.S. 43-5-301 as barring driveway snow on a county road outright.
- **Fix:** replace "That defense is the ordinance's only: the county's Road and Bridge page says" with "That defense applies only to a charge under the ordinance: the county's Road and Bridge page says".

**m3. Open burning: two of section 5(5)'s items still missing from "Never burned."** (`edu-open-burning-lake-county`).

- **What the ordinance says:** 5(5): "Items to be burned must be free of rubber, tires, plastics, wire insulation, household rubbish or refuse paper, cardboard, furniture, construction debris, fencing, treated wood, grass, leaves, yard waste, animal parts or carcasses, or any other excessive smoke producing material." 8(e): "Any material that produces excessive smoke such as rubber, plastics, paper and cardboard."
- **What the row says:** the "Never burned." bullet reads as a complete list. It leaves out wire insulation, and it leaves out the catch-all for any other material that makes excessive smoke.
- **Fix:**
  1. Replace "rubber, tires, plastics, paper and cardboard;" with "rubber, tires, plastics, wire insulation, paper and cardboard;".
  2. Replace "hazardous materials; and animal parts (section 5(5), (8))." with "hazardous materials; animal parts; and anything else that makes excessive smoke (section 5(5), (8))."
  3. Notes: add "Check round 2, m3: wire insulation and 5(5)'s closing 'or any other excessive smoke producing material' added."

**m4. Unsafe buildings: the notes' property maintenance code sentence** (`edu-unsafe-buildings-lake-county`; question 2).

- **What the notes say:** "no county property maintenance code applies (Resolution 2026-20 adopts none and deletes the building code's references to one)". This is the broader claim that round 1's m10 narrowed in the contractor row, since earlier county resolutions weren't read.
- **Fix:** in the notes, replace "no county property maintenance code applies (Resolution 2026-20 adopts none and deletes the building code's references to one)" with "Resolution 2026-20 adopts no property maintenance code and deletes the building code's references to one (earlier county resolutions not read; as the contractor row after check round 1, m10)". The body is unchanged.

## Fresh pass over all 14 rows

- **Clean:**
  - `edu-short-term-rental-lake-county`: matches 5.2.18; 5.2.18.1(A) to (L), (K)(5) included; the 9.2 definitions (Primary and Standard; the duplex half-use proviso doesn't touch the row); 1.3; chapter 8 (8.3, 8.4.1 to 8.4.8, 8.6.1); OWTS 1.13(A), (B), (D), (E); the STR page; the 2027 form; and 30-28-124(1)(a), (b)(II), (d), (f), (2)(a), (3)(a).
  - `edu-lodging-tax-lake-county`: matches 5.2.18.1(C)(3), (J)(7); DR 1003 line 39 and its caveat (transcript line 12) and DR 1485 (line 16); 30-11-107.5(1), (2)(a), (2)(c), (3)(a); 39-26-102(11) and 39-26-704(3) (VERIFIED Park wording).
  - `edu-household-definition-lake-county`: matches Household, Household Living, Family, Dwelling Unit (1, 4, 5), Rooming or Boarding House and Kitchen in chapter 9; Table 5.1 on my render (Rooming/Boarding House C in UR, A in RM, C in B); Appendix A and 43.6.A.2.d to h; 29-20-111(3), (4).
  - `edu-accessory-dwelling-lake-county`: matches 5.3.1(B) and (B)(1) to (7)(g), 5.3.1(C), Table 5.1 (A/C in AF, AR, UR, B, RC), 5.2.3 and the Caretaker definition.
  - `edu-septic-lake-county`: matches 1.1, 1.2(B)(2), (4), (C)(1), 1.3(A)(1), 1.4(A)(6) to (8), 1.5(A)(1), 1.6(A)(1), 1.8(A)(1), (A)(5)(f), (B)(1), 1.10(A), (B), (J), 1.12, 1.13; Regulation 43's 43.4.B.7.a, 43.4.P.1, 43.4.Q.1(a), (c), (g), 43.14.A; and 38-12-506 (VERIFIED Park wording).
  - `edu-camping-rv-living-lake-county`: matches the 9.2 camping definitions, 5.2.25(A) to (K), 5.2.27(D) and the Backcountry Structure definition, Table 5.1, 5.3.1(B), (C), and the Camping page ("not allowed until primary use is established", which the row's "established" follows).
  - `edu-home-business-lake-county`: matches 9.2, 5.2.8(A) to (C), 5.3.3(C), 5.3.4(C), 5.3.5(C), 5.3.6(C) and 5.3.8.
  - `edu-rubbish-lake-county`: matches 99-04 sections 1 to 8 and 11 (OCR, with page 1's stamp on my render), 12-01 sections 1, 4, 6, and 30-15-402(1), (2)(a).
  - `edu-noise-lake-county`: matches Ordinance No. 3 of 1989 sections 1 and 2, and page 2 on my render.
  - `edu-contractor-registration-lake-county`: matches Resolution 2026-20 sections 1, 4, 6, 8, 101.4.4 and 102.6 (hearing copy); the 22-13 replacement recital; and the Building, Building Codes and Contractors pages.
  - `edu-dogs-lake-county`: matches 5.14, 5.15, 5.20, 5.23, 6.1, 6.2, 7.1, 7.3, 9.1, 9.3, 9.5, 9.8, 19.1, 19.2, 22.1 to 22.4, 23, 25, 26, Exhibits A and B, and 30-15-102(1), (2).
- **Checked, sound apart from the findings above:**
  - `edu-snow-roads-lake-county`: Ordinance 99-01 sections 1 to 6, 8 and 9 and the page (m1, m2);
  - `edu-open-burning-lake-county`: Ordinance 12-03 sections 1 to 5, 8 and 13, and the Burn Permits page (m3);
  - `edu-unsafe-buildings-lake-county`: Ordinance 09-01 sections 3, 4.7 to 4.9, 6 to 12 and 16, and 30-15-401(1)(q)(I) (m4, notes only).
- **Not findings, noted:**
  - **Open burning, sundown.** 5(6) has two sentences: burns "only ... between sun-up to sundown, whether permitted or not, unless the Burn Permit allows otherwise", and fires "must be extinguished by sundown, except for cooking, recreation, and bon fires". The row's "and out by sundown unless the permit allows otherwise" merges them. If a permit allows burning after sundown, the fire can't be out by sundown, so the merged form is a fair reading. A landlord's course is unchanged.
  - **Open burning, exceptions left out.** The row leaves out 3's exception (burning under a federal or state written prescribed fire plan), 4(1)'s statutory agricultural burning, and 4(2)'s state air quality permit for large burns (more than 50 piles, 10 acres of grass or 5 acres of other vegetation). None is the slash-pile case a landlord or tenant meets.
  - **Short-term rentals, the cap.** (I)(1) adds "These numbers may be subject to change" to the 135 and 19 caps. The row states the caps as the code's, and the page's current count with its date. That is enough.
  - **Contractors, renewal.** The Contractors page reads "renewed by January 31st of each year or before any work is performed". The row says "by January 31", and its penalty sentence (registration before working in a calendar year) covers the rest.
  - **Rubbish, the five percent.** 30-15-401(1)(a)(I)(A) now speaks of ten percent for inspection, against the ordinance's five. The row states the ordinance's five percent as the ordinance's, and the notes record the difference.
  - **Unsafe buildings, the five percent.** 30-15-401(1)(q)(I) caps the inspection fee at ten percent, and the ordinance's five percent is within it.

## Closing list

| Row | Round 2 | Status |
|---|---|---|
| `edu-short-term-rental-lake-county` | none | VERIFIED now |
| `edu-lodging-tax-lake-county` | none | VERIFIED now |
| `edu-household-definition-lake-county` | none | VERIFIED now |
| `edu-accessory-dwelling-lake-county` | none | VERIFIED now |
| `edu-septic-lake-county` | none | VERIFIED now |
| `edu-camping-rv-living-lake-county` | none | VERIFIED now |
| `edu-home-business-lake-county` | none | VERIFIED now |
| `edu-rubbish-lake-county` | none | VERIFIED now |
| `edu-noise-lake-county` | none | VERIFIED now |
| `edu-snow-roads-lake-county` | m1, m2 | VERIFIED after m1's and m2's fixes |
| `edu-contractor-registration-lake-county` | none | VERIFIED now |
| `edu-dogs-lake-county` | none | VERIFIED now |
| `edu-open-burning-lake-county` | m3 | VERIFIED after m3's fix |
| `edu-unsafe-buildings-lake-county` | m4 (notes only) | VERIFIED now; m4's note fix with the sync |

No row needs to stay NEEDS_REVIEW. Every fix draws on a file already in the corpus or the saved 2026 C.R.S., so none needs a new request or a Chrome read. Under rule 80, the two rows whose bodies change (snow, open burning) are read against their sources at sync, or checked in a round 3.
