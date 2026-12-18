# Woodland Park city (GEOID 0886090): independent check, round 2 (2026-12-18)

Scope: the 16 Woodland Park rows in `local-clauses-CO.csv` (jurisdiction 0886090; all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS) and their 77 lines in `citations-local-CO.csv` (5465 to 5541), as they stand after commit 00b710c (round 1 applied). I read the three Woodland Park sections of the decision log ("drafting (2026-12-14)", "Municode read in Taylor's local Chrome; rows added and filled in (2026-12-18)", "round 1 applied (2026-12-18)") and round 1's report. I did not draft these rows, apply round 1, or run round 1. I read them against:

- the 24 Chrome files (`~/local-corpus-build/CO/woodland-park/chrome/`, each header's cut point) and the city's text and OCR files (`txt/`, `ocr/`);
- the Resolution No. 919 fee image (`derived/img/view/res919-fees2.png`, viewed by me);
- the saved 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`, titles 18, 24, 29, 30, 31, 38, 39).

I edited no row and made no web or browser request.

**Result: 0 serious and 5 minor findings.** The round isn't clean, but nothing in it is serious. Every round 1 change I read matches its source, including S1. Three findings come from the fresh read (a title wider than its body, a dropped exception, a duty narrowed). One comes from S1's own reach: the row now tells a landlord with any basement or garage suite to treat it as an ADU, which makes two points the row doesn't yet cover matter (a whole-home lease; a pre-2014 suite) (m3). One comes from round 1's wording of 5.04.120 (m2).

## Integrity

- **Round 1's write.** A field-by-field compare of `local-clauses-CO.csv` at 00b710c^ and now: 1,117 rows before and after, no id added or lost; only the 10 rows round 1 names changed (bodyText and notes in all 10, the title in the pets row). The water restrictions, snow, nuisance, weeds, trees and noise rows are unchanged. `git diff 00b710c^ 00b710c` on `citations-local-CO.csv` shows no line outside Woodland Park's.
- **Hashes.** All 62 `raw/` files and all 24 `chrome/` files match `SOURCES.txt` (0 bad).
- **`check-local.py`:** `check-local: OK`.
- **Quote check (my own, `scratchpad/wp2/qc.py`, `python3 -I`):**
  - **Method:** every double-quoted passage in the 16 titles and bodies, paired in order, split at ellipses, normalized to letters and digits (with `[LINK ...]` tokens removed), searched in the 23 Chrome files (the 3.08 transcription excluded), the city's 62 text files, the 4 OCR files and C.R.S. titles 18, 24, 29, 30, 31, 38 and 39.
  - **Result:** 161 passages, 0 misses.
  - **Near-misses:** 14 planted, kept in `scratchpad/wp2/nm.txt` outside the corpus, aimed at round 1's new text and this round's findings. All 14 were absent. Among them: "A unit is presumed to be an ADU if it contains any of the following"; "Short-term rental units owned or operated by full-time primary residents ..."; "shall be subject to automatic revocation of any license issued under this chapter"; "a continuing penalty in an amount not to exceed two hundred dollars for each such day"; "if they can be located after diligent effort"; "Warning signs bearing letters not less than six inches high"; "Unlawful removal or exclusion includes the intentional termination of utilities".
  - **True controls:** all 4 found (the (M)(1) "all of the following" sentence; 13.08.100(B)'s "authorized and directed"; 6.04.080(c)'s "ten inches"; 38-12-510(1)'s "willful termination of utilities").
- **Research notes in bodyText.** I searched all 16 titles and bodies for "not read", "unread", "corpus", "LEAD", "Chrome", "excerpt", "transcri", "struck", "written in", "typed", "as numbered", "older", "silent", "doesn't say", "don't say", "round 1", "check round", "checker", "drafting", "saved", "settled here", "not found". The hits are ordinary words ("16 or older", "four months of age or older", "An older chapter on drought restrictions"), the standard Municode sentence, and the building row's "(section 15.12.030, as numbered in Chapter 15.02, amending RBC101.8)". The last is not a finding: the section really is printed as 15.12.030 inside Chapter 15.02 (title 15 file, line 93), so the phrase tells a landlord where to find it rather than describing our research. Round 1's three sourcing remarks (m1 to m3) and the statement of silence (m4) are gone.
- **Cut-off code.** No row states anything past a file's cut or outside an excerpt. The sales tax row's long-lease statements rest on 3.08.040 (Accommodation), 3.08.030(B) and Regulation 3.08.040(a)(47), all before the 3.08 cut; 3.08.050(C)(10) and its regulation come from the transcription, paraphrased only, as round 1 found.

## Round 1's fixes, read against the source

- **S1** (ADU, functional-ADU rule). The new bullet matches 4.05.01(L), (M) (`txt/udc-ch4.txt` lines 546 to 560) item for item: separate exterior or interior entrance; sleeping area suitable for overnight occupancy; bathroom with toilet and bathing facility; kitchen or kitchenette with sink and cooking appliance or an outlet intended to support one; "design and actual or intended use, regardless of the terminology used". "All of these rules" is no wider than (L)'s "all applicable requirements of this UDC" and (M)(2)'s "for all purposes under this UDC". Leaving the presumption out of the state-law "may not hold" list is right: 403(3)(l) lets a local law define what an ADU includes. See question 1 and m3 for what S1's wider reach now brings in.
- **m1** (sales tax). The FAQ figures are stated as differing, not as "older". The written-opinion route matches Regulation 3.08.020 (3.08 line 40): "a statement of facts regarding that operation to the Revenue Officer", "official and binding ... under the statement of facts as submitted". 719-687-5214 is the number on the Short-Term Rental Resource Center page for tax questions and on the licensing page and Finance FAQs for MUNIRevs activation, so "the city's pages give 719-687-5214 for tax questions" is fair.
- **m2** (sales tax). The reach sentence now uses the lodging tax's own words; the 2016 amendment is stated as the history line shows it; "as numbered on Municode" is gone. The 5.04.120 sentence is closer, but "brings" overstates "shall be subject to" (m2 below).
- **m3** (short-term rentals). 5.22.020(d), (e), (k) and 5.22.040(1) to (3), (5) are paraphrased in order (5.22 lines 36 to 80 and 154 to 176); the resolution figures match the image ($167.00 struck through, "100.00" initialed for both the initial and renewal fees). The hand-correction description is out of the body.
- **m4** (ADU). The 40 percent wording is now correct arithmetic (40 percent of 1,875 is 750). The garage rule's citation (402(2); 403(1)) and 402(2)'s words ("an internal, attached, or detached dwelling unit", title 29 line 37311 on) are right. "Ask the Planning and Building Department whether Woodland Park is within one" replaces the statement of silence.
- **m5** (household). Accurate to Chapter 7's Family and Household definitions.
- **m6** (utilities). 13.08.100(A), (B) and 13.04.200 (13.08 lines 117 to 123; 13.04 line 53) are paraphrased correctly: "authorized and directed", "sixty days after it has been rendered", the sale with costs and "reasonable attorney's fees", and "the laws for the sale of property for taxes". The utility-shutoff sentence matches Monument's VERIFIED wording and 38-12-510(1).
- **m7** (building). 101.8.2(3) and 101.8.3(3) print "fifteen days" then "the ten-day period"; the cautious course is stated. 101.8.3(1)'s continuing penalty ("not to exceed one hundred dollars for each such day") and lien ("as of recording, be a lien against the property"; certification "together with a ten percent penalty") match title 15 line 129. 1.24.010's "if they can be located after reasonable effort" is in.
- **m8** (pets). The title now matches the body and Table 4.03-1. The new bullet is checked under question 5 and m4 below.
- **m9** (pets, outdoor fires). The standard 31-15-401(1)(c) paragraph is word for word the nuisance row's, and the statute's words are found in title 31. Both READ lines (5518, 5538) are in.
- **m10** (trash). 8.04.040 (title 8, line 112): the lien "until the same is paid", then two weeks' publication, a hearing on objections and certification "with ten percent penalty". Correct.
- **m11** (vehicles). MTC 1203(1)(b) as amended (title 10 excerpt, line 35): "so as to block ingress or egress from driveways so as to obstruct sidewalk pedestrian traffic". Correct.
- **m12** (citation line 5516). The duplicate is gone.

## Answers to the 5 questions

1. **S1, "treat it as an ADU" for a whole home leased to one household.** As a course it is right, and it is the cautious one: (M)(2) makes the determination turn on "design and actual or intended use", and a structure meeting the four criteria "shall be treated as an ADU for all purposes under this UDC". But the row's next words ("you may lease the ADU, or the main home, to a tenant only while an owner lives in the other one") address leasing one unit, not the whole home. The whole-home lease with no owner on the property is the common case S1 now reaches, and whether the city treats a suite used by one household as an ADU turns partly on use, which only the city can answer for a given home. The row should say so and send the landlord for a written answer. S1's wider reach also brings in 4.05.01(K): a suite in existence before March 20, 2014 that doesn't comply is a "legal nonconforming ADU", and Section 1.10 lets a nonconforming use continue but takes away that status after it "ceases operation for a period of one (1) year or more". A landlord with an older basement apartment needs both points (m3).
2. **m1, asking the Finance Department in writing about the license fee.** Yes. The licensing page says $35.00 and the Finance FAQ $42.50 (with a prorated schedule); a written answer is the only way to settle which applies, and the stakes are low. The applier's change from round 1's "(above)" pointer is right, since no earlier sentence asks about the fee. No change.
3. **m3, "which includes one a tenant runs in a home the landlord owns."** It reads 5.22.020(e) fairly. (d) needs units "owned and operated by full-time primary residents"; a tenant may operate and live there, but the unit isn't owned by a resident, so (e) applies. The UDC's Primary Residence category ("the primary residence of the owner or operator") could, read alone, allow a tenant-operated unit in SR or UR, but the row states both texts, and 5.22.030(b)(3) and 5.22.020(f), (j) make a license (held only by the deed owner) the gate in any case. No change.
4. **m4, "may not hold" for the detached-garage upper-level rule under 403(1).** Acceptable as hedged. The rule is not on 402(18)'s list ((a) to (f)), and 403(3)(e) keeps a design or dimension standard that isn't restrictive; but 403(1) requires allowing "one accessory dwelling unit", which 402(2) defines as "internal, attached, or detached", so a rule allowing a detached ADU only over a garage may conflict. That is a real doubt, the row says "may", and its course is to ask the Planning and Building Department which standards it applies. It is the weakest item on the list, and no stronger wording would be supported. No change.
5. **m8, the separate "Vicious and guard dogs" bullet with "people or property".** Yes: a separate bullet fits (the provision isn't about running at large or barking), and 6.04.080(c) says "for the protection of persons or property". Two words in the bullet narrow the code, though (m4 below).

## Findings

### Serious

None.

### Minor

**m1. Sales tax: the title says the city's sales tax reaches only stays under 30 days** (`edu-sales-tax-woodland-park`).

- The title reads "The City's Own Sales Tax and 5.7 Percent Lodging Tax Reach Only Stays Under 30 Days". The body (rightly) states Regulation 3.08.040(a)(47) (3.08 line 444): for a furnished apartment rented under a contract over thirty days, "the portion that pertains to the furniture is a taxable transaction", and tells the landlord to get a written answer. The title is wider than the body and the regulation, and a landlord reading only the title would miss the furnished-lease point.
- **Fix:** title → "Taxes on Rent: The City's 5.7 Percent Lodging Tax Reaches Only Stays Under 30 Days, and Its Sales Tax Those Stays and the Furniture in a Longer Furnished Lease; Its Code Says 4.09 Percent Sales Tax, Its Pages 3 Percent".

**m2. Sales tax: 5.04.120's "subject to" stated as automatic** (`edu-sales-tax-woodland-park`).

- 5.04.120 (5.04 line 96): a violator "shall be subject to immediate revocation of any license issued under this chapter". The row says "a violation brings immediate revocation", which states as certain what the code makes a liability.
- **Fix:** replace "a violation brings immediate revocation of any license issued under the chapter" with "a violation makes any license issued under the chapter subject to immediate revocation".

**m3. ADU: the whole-home lease and the pre-2014 suite** (`edu-accessory-dwelling-woodland-park`; question 1).

- **What the code says:**
  - 4.05.01(M)(2) (`txt/udc-ch4.txt` lines 557 to 560): the determination is "based on its design and actual or intended use"; a space meeting the criteria "shall be treated as an ADU for all purposes under this UDC". (D)(1): an owner "must reside in either the primary dwelling unit, or the ADU".
  - 4.05.01(K) (line 543): "Legal nonconforming ADUs are units that were in existence prior the adoption of Ordinance No. 1209-2014 [March 20, 2014] that do not comply with this Subsection 4.05.01".
  - 1.10.01(A), (B) (`txt/udc-ch1.txt` lines 204 to 210): a nonconforming structure or use "may be continued", but one that "remains vacant" or "ceases operation for a period of one (1) year or more shall lose its legal nonconforming status".
- **Why it matters:** after S1, any landlord with a basement or garage suite is told to treat it as an ADU, but the row speaks only to leasing one of the two units. It doesn't say what a landlord who leases the whole home to one household, with no owner living there, should do, and it doesn't mention that an older suite may be legal nonconforming, or that a year's vacancy can end that status, which a landlord between tenants needs to know.
- **Fix:**
  1. After "and to no more than four people in the ADU." insert: " Whether you may lease the whole home, suite included, to one household while no owner lives there turns on whether the city treats the suite as an ADU, which rests on its design as well as its use, so get the Planning and Building Department's answer in writing before you lease it that way. A unit that existed before March 20, 2014 and doesn't meet these rules is a legal nonconforming ADU (section 4.05.01(K)); a nonconforming use may continue, but loses that status if it stays vacant or stops for a year or more (section 1.10.01(A), (B)), so ask the department which rules apply to an older unit, and don't leave one empty that long."
  2. Citation line 5486: in the notes add "(K) 'Legal nonconforming ADUs are units that were in existence prior the adoption of Ordinance No. 1209-2014' (check round 2, m3)". Citation line 5490: add 1.10.01 to the sections, with the note "1.10.01(B) 'for a period of one (1) year or more shall lose its legal nonconforming status' (check round 2, m3)".

**m4. Pets: the vicious and guard dog bullet narrows two duties** (`edu-chickens-animals-woodland-park`; question 5).

- 6.04.080(b) (title 6 line 318): "No owner, keeper or possessor in control, of a dog shall fail to prevent it from causing bodily injury to, or biting without provocation, any person or animal". "Without provocation" qualifies biting; the row's "keep it from biting or injuring a person or animal without provocation" puts injury under it too.
- 6.04.080(c): a dog "specifically trained to attack people". The row's "a dog trained to attack" is close enough in reach, but drops the code's object.
- **Fix:** replace "a dog's keeper must keep it from biting or injuring a person or animal without provocation; and a dog trained to attack may guard people or property" with "a dog's keeper must keep it from injuring any person or animal, or biting one without provocation, pets, livestock and wildlife included; and a dog trained to attack people may guard people or property".

**m5. Trash: the disposal sentence drops 8.04.030's fireplace exception** (`edu-trash-refuse-woodland-park`).

- 8.04.030 (title 8 line 101): disposal other than at approved sites is prohibited "except, that papers and other combustibles, but specifically excluding wet garbage, may be burned in household fireplaces, coal or wood-burning stoves and incinerators for which approval has been granted by the State Department of Health". The row says garbage and refuse go "only" to an approved site or receptacle.
- The exception is narrow and indoor (it doesn't touch 9.90.030's outdoor trash-fire ban, which the row states next), but SOP practice is to keep a statute's exceptions.
- **Fix:** replace "Garbage and refuse go only to an approved disposal site or a receptacle provided for that purpose," with "Garbage and refuse go only to an approved disposal site or a receptacle provided for that purpose, except that papers and other combustibles, never wet garbage, may be burned in a household fireplace, a coal or wood-burning stove, or an incinerator approved by the state health department,".

## Fresh pass over all 16 rows

- **Clean:**
  - `edu-short-term-rental-woodland-park`
  - `edu-household-definition-woodland-park`
  - `edu-city-utilities-woodland-park`
  - `edu-water-restrictions-woodland-park`
  - `edu-snow-woodland-park`
  - `edu-building-permits-woodland-park`
  - `edu-nuisance-woodland-park`
  - `edu-weeds-woodland-park`
  - `edu-trees-beetles-woodland-park`
  - `edu-noise-woodland-park`
  - `edu-outdoor-fire-woodland-park`
  - `edu-parking-vehicles-woodland-park`
- **Checked and found sound:**
  - the Level 2 schedule, hours and penalty against 13.05.020 and 13.05.060 (13.05 lines 42 to 78 and 128 to 130), and the Water Restrictions page's 2,500 square feet and June 21, 2002;
  - 9.41.040(2), (3), (5), (7) and 9.41.050(3) hours and decibel figures;
  - 9.90.020 to 9.90.090 (distances, fuel, attendance, extinguisher, fire ring, city manager's ban, penalty);
  - 15.02 / RBC101.8.2 and 101.8.3 as printed, and 1.24.010's notice and refusal wording;
  - 13.08.080, 13.08.090 and 13.04.030 in the utilities row;
  - 5.22.020 to 5.22.050 against the STR row, and the 2027 application's "$100 + Short-Term Rental Business License Fee";
  - tags: REQUIRED on the utilities, water, snow, building, nuisance, trash, weeds, trees rows; CONSTRAINED on STR, household, pets, fire, vehicles; CONDITIONAL/CONSTRAINED on the ADU row; PROHIBITED on noise; REQUIRED/CONDITIONAL on taxes, all consistent with SOP rule 56 for education rows and with the earlier Colorado units.
- **Not findings, noted:**
  - The outdoor fire title's "Recreational Fires Only in a Fire Ring" leaves out the permanent outdoor fireplace the body (rightly) allows; a title's shorthand that is stricter than the code, harmless.
  - The STR title's "Never in an Apartment" is shorthand for 4.05.34(B)(2)'s "rental apartment unit or a rental apartment building", which the body quotes exactly.
  - The utilities row's "the city files with the county recorder" leaves out 13.08.090(A)'s "at the direction of city council"; it changes nothing a landlord does.

## Closing list

| Row | Round 2 | Status |
|---|---|---|
| `edu-sales-tax-woodland-park` | m1, m2 | VERIFIED after m1's title fix and m2 |
| `edu-short-term-rental-woodland-park` | none | VERIFIED now |
| `edu-accessory-dwelling-woodland-park` | m3 | VERIFIED after m3's fix |
| `edu-household-definition-woodland-park` | none | VERIFIED now |
| `edu-city-utilities-woodland-park` | none | VERIFIED now |
| `edu-water-restrictions-woodland-park` | none | VERIFIED now |
| `edu-snow-woodland-park` | none | VERIFIED now |
| `edu-chickens-animals-woodland-park` | m4 | VERIFIED after m4's fix |
| `edu-building-permits-woodland-park` | none | VERIFIED now |
| `edu-nuisance-woodland-park` | none | VERIFIED now |
| `edu-trash-refuse-woodland-park` | m5 | VERIFIED after m5's fix |
| `edu-weeds-woodland-park` | none | VERIFIED now |
| `edu-trees-beetles-woodland-park` | none | VERIFIED now |
| `edu-noise-woodland-park` | none | VERIFIED now |
| `edu-outdoor-fire-woodland-park` | none | VERIFIED now |
| `edu-parking-vehicles-woodland-park` | none | VERIFIED now |

No row needs to stay NEEDS_REVIEW. Each fix is drawn from a saved Chrome file or the city's posted UDC chapters, so none needs a new read. Under rule 80, the four rows edited after this round are read against their sources at sync, or checked in a round 3.
