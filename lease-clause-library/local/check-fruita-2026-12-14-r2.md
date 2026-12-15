# Fruita city (GEOID 0828745): independent check, round 2 (2026-12-14)

Scope: the 12 Fruita rows in `local-clauses-CO.csv` (ids ending `-fruita`; all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS) and their 67 lines in `citations-local-CO.csv`, as round 1 left them (commit e5699e7), with the drafting record "Fruita city: drafting (2026-12-14)", the record "Fruita city: round 1 applied (2026-12-14)" and its 7 questions, and the round 1 report `check-fruita-2026-12-14-r1.md`. I did not draft, edit or run round 1 on these rows. The new `edu-household-definition-fruita` row got a full round-1-depth check. I edited no row, left status and last_checked alone, and made no web request.

**Result: 0 serious and 4 minor findings.** Every passage round 1 changed reads true to its source; the four findings are one dropped on-point rule (the Land Use Code's animal limits, in the corpus but not used), one dropped half-sentence of an amended section, one cross-reference the drafter asked about, and a citation form. Each row is VERIFIED now or after its stated fix.

## Integrity

- **Hashes.** `sha256sum -c SOURCES.txt` from `raw/`: 81 OK.
- **Page images, my own renders** (pdftoppm, 100 dpi, in the scratchpad, each viewed):
  - Ordinance 2020-02 pages 2 to 7: 9.11.030(BB) added; 9.11.060(A) "SHALL NOTIFY THE OWNER OR OCCUPANT"; (A)(1) "IMMINENT DANGER OF DAMAGE OR INJURY TO OR LOSS OF LIFE, LIMB, PROPERTY OR HEALTH OR WHERE THERE IS AN ILLICIT DISCHARGE ... TWENTY-FOUR (24) HOURS"; (A)(2) seven days with its "UNLESS" clause; (A)(3) the City Manager may abate "WITHOUT DELAY" once the notice's time runs; (A)(4) (pages 2 and 3) "IN NO EVENT SHALL THE NOTICE DESCRIBED BY THIS SECTION BE REQUIRED FOR NUISANCES FOUND ON PUBLIC PROPERTY OR FOR NUISANCES CREATED BY THE PLACEMENT OF EVICTED PROPERTY"; (A)(5)(A) to (D) service methods (and posting at unoccupied premises); (A)(6)(f) the protest statement; (C) (page 5) the protest to the Municipal Court and the extension "UNTIL FINAL DISPOSITION ... PLUS THE AMOUNT OF TIME GRANTED IN THE ORIGINAL NOTICE, OR AS OTHERWISE ORDERED"; page 6, old (A) to (E) struck, 9.11.110(A) to (C), and the assessment paragraph lettered italic "D" with "E" struck, "paragraphs (A) through (C) above" struck for "THIS SECTION"; page 7, (D)'s 15 percent, 31-20-105 certification and 18 percent interest, (F) summary abatement with its three recovery routes and the lien's "IF THE COSTS OF ABATEMENT HAVE NOT BEEN OTHERWISE COLLECTED" condition and "RELATING BACK", and (G) with the fine schedule (confirmed).
  - Ordinance 2024-12 pages 1 and 2: 8.08.020(A) bag sentence unstruck; city-provided 96-gallon containers; "RESIDENTS MAY ONLY USE CONTAINERS THAT ARE PROVIDED THROUGH THE CITY"; (C) "SHALL BE REPORTED TO THE CITY TO BE REPLACED"; 8.08.080(E)(1) "CONTAINERS MUST BE PLACED WITH WHEELS FACING CURB AND THREE FEET FROM ANY OTHER OBJECT at the front of the premises ... or at the rear of the premises where there is an alley, not later than 7:00 a.m."; (E)(2) the unstruck sentence plus "AND SHOULD BE PLACED AT THE EDGE OF THE STREET WITH THE OPENING OF THE LID FACING THE ROADWAY AND BOTH WHEELS FACING THE RESIDENCE UP AGAINST THE CURB" (see r2-m2); (F) struck; signature line June 4, 2024.
  - Ordinance 2026-03 pages 6 and 7: section 10; the old FAMILY definition struck in red, including its proviso deeming "four (4) or more persons not related by blood, marriage, adoption, or legal custody" a family "if the occupants are handicapped persons as defined in Title VIII ... or disabled persons as defined by '24-34-301, C.R.S.", and its sentence on persons employed in their care; the new definition underlined, word for word as the posted Chapter 17.57 prints it (confirmed).
- **Text sources read:** the Weeds page (8.04.020 to .050, `txt/724_...` lines 15-21); the Trailer Parking/Occupation page (8.15.010 to .030, `txt/723_...` lines 3-7); the Public Nuisances and Outdoor Storage pages (`txt/710_...` line 8, `txt/709_...` lines 3-5); the Trash Collection page (`txt/651_...` lines 4, 49-51); Chapter 17.09 section 17.09.060(B) to (E), (I) (`txt/luc-1709-specific-review.txt` lines 226-325, 398-407); Chapter 17.57 FAMILY and DWELLING UNIT (lines 516-518, 552-559) and GROUP HOMES (lines 690-697); Chapter 17.05 Group Living and Household Living (lines 105-160); Chapter 17.11 section 17.11.130 (`txt/luc-1711-general-dev-standards.txt` lines 355-430); Ordinance 2026-03's signature line (lines 339-340) and the Ordinances page (`txt/588_...` lines 90-95).
- **Statutes read** (saved 2026 C.R.S., last heading match): 29-20-111 whole (title 29 line 28032 on); 31-15-401(1)(c), (d) (title 31).
- **Quote check (my own, `scratchpad/r2/qc.py`):** every double-quoted passage in the 12 titles and bodies, normalized for quotes and whitespace, split at ellipses, against `txt/`, the county-lodging folder and C.R.S. titles 29, 31, 38 and 39: 99 passages, 98 found; the one miss is the known 116.1 lien sentence (a page number in the text layer; exact by hand in round 1). Planted near-misses: "CREATED BY THE PLACEMENT OF ABANDONED PROPERTY", "outside services for mental, emotional, or physical handicap", "for the exclusive use of a family maintaining a household", "shall not exceed five (5)": all absent; the true strings present.
- **`check-local.py`:** OK.
- **Research notes in bodyText.** None ("wasn't read", "not read", "unread", "corpus", "LEAD", "not requested", "Cloudflare", "scan", "OCR", "drafting", "checker", "page image", "text layer", "round 1", "needs-taylor" searched in all 12 titles and bodies: 0 hits).
- **Household row's other fields:** group Rules & Regulations, CONSTRAINED, inactive, topic_key and parent `permitted-occupants` (as the VERIFIED Grand Junction, Montrose and Delta household rows), ADDS; its three citation lines' URLs match `fetch-log.tsv` (4509, 3128) and their quotes match the text.

## Findings

### Serious

None.

### Minor

**r2-m1. Pets: the Land Use Code's animal limits left out, though the posted chapter is in the corpus** (`edu-pets-barking-fruita`).

- Section 17.11.130 (posted Chapter 17.11, PDF created April 8, 2026, `raw/luc-1711-general-dev-standards.pdf`): (A) no one may keep animals "that become a neighborhood nuisance because of noise, odor, or a threat to the health and safety of surrounding residences", a nuisance being "a property for which the City receives three (3) or more animal complaints supported by competent evidence in a one (1) month period of time and which establishes a continuous neighborhood problem of noise, odor or a threat to safety"; (B) "The total number of dogs and cats on a single parcel shall not exceed four (4). Puppies and kittens of up to three (3) months in age shall be allowed to exceed this number."; (C) the zone table: cats and dogs "4 per dwelling unit" in every zone group; rabbits and small animals 4 per dwelling unit outside RE, MP and CSR; chickens 6 per dwelling unit, 12 per lot, in the residential and commercial groups; livestock by acreage or conditional use permit; exotic animals 4 per dwelling unit, kept indoors. A pet count is exactly what a landlord sets in a lease; the row tells the landlord to "follow the city's animal rules" without the one number the city posts, and the notes' drafting call (3) says "number limits ... unread (Municode, LEAD)", which is no longer true.
- **Fix:**
  1. Body: after the first paragraph (ending "boarding at $8 a day (2026 Fees and Charges).") insert a new paragraph: "The Land Use Code limits the animals kept at a home: "The total number of dogs and cats on a single parcel shall not exceed four (4)", not counting puppies and kittens up to three months old (section 17.11.130(B)); the code's table of animal limits by zone puts dogs and cats at four per dwelling unit and sets limits for rabbits and other small animals, chickens, livestock and exotic animals by zone (section 17.11.130(C)); and no one may keep an animal that becomes a neighborhood nuisance because of noise, odor or a threat to health and safety, which the section defines as a property drawing three or more animal complaints supported by competent evidence in one month that establish a continuous neighborhood problem (section 17.11.130(A)). On a parcel with more than one home the parcel count and the per-unit count differ, so the cautious course is no more than four dogs and cats on the whole parcel, or ask the Community Development Department."
  2. Body: replace "If you allow pets, require in the lease that the tenant keep them from barking excessively and follow the city's animal rules," with "If you allow pets, limit them in the lease to what the code allows, require that the tenant keep them from barking excessively and follow the city's animal rules,".
  3. Title: replace "Pets: City Police Handle Animal Control, and Excessive, Continuous or Untimely Barking Is Prohibited" with "Pets: No More Than Four Dogs and Cats, City Police Handle Animal Control, and Excessive, Continuous or Untimely Barking Is Prohibited".
  4. Notes: replace "(3) number limits, leash and livestock rules unread (Municode, LEAD)" with "(3) the Land Use Code's animal limits (section 17.11.130, posted Chapter 17.11) stated (check round 2, r2-m1); leash rules and the animal chapter (Title 6) on Municode (LEAD)".
  5. Citation line (CRLF, 10 fields, before the pets row's Municode LEAD line): `edu-pets-barking-fruita,LANDLORD_EDUCATION,0828745,"Fruita Land Use Code, Chapter 17.11 (General Development Standards; PDF created April 8, 2026), section 17.11.130, https://www.fruita.org/DocumentCenter/View/3150/1711---General-Development-Standards-PDF, read 2026-12-14",READ,NEEDS_REVIEW,,2026-12-14,,"(A) animal nuisance: 'three (3) or more animal complaints supported by competent evidence in a one (1) month period'; (B) 'The total number of dogs and cats on a single parcel shall not exceed four (4).'; (C) table: cats, dogs '4 per dwelling unit' in every zone group; small animals, chickens, livestock and exotic animals by zone."`

**r2-m2. Trash: (E)(2)'s added placement sentence left out** (`edu-trash-service-fruita`).

- Ordinance 2024-12 added to 8.08.080(E)(2): "AND SHOULD BE PLACED AT THE EDGE OF THE STREET WITH THE OPENING OF THE LID FACING THE ROADWAY AND BOTH WHEELS FACING THE RESIDENCE UP AGAINST THE CURB." The row quotes (E)(2)'s first half only and says "wheels facing the curb" from (E)(1). The two describe one position (cart at the curb, lid opening to the street, wheels toward the house), but without (E)(2) a reader could set the cart wheels-out. Not wrong as worded; incomplete on the point the title names.
- **Fix:** after "(section 8.08.080(E), as Ordinance 2024-12 amended it)." insert " The same subsection adds that carts "SHOULD BE PLACED AT THE EDGE OF THE STREET WITH THE OPENING OF THE LID FACING THE ROADWAY AND BOTH WHEELS FACING THE RESIDENCE UP AGAINST THE CURB" (section 8.08.080(E)(2)), so the cart stands at the curb with its lid opening toward the street."

**r2-m3. Household: no pointer to the codes the city has adopted** (`edu-household-definition-fruita`; round 1 applier's question 2).

- The row sends the landlord to "the building and safety codes that apply to it" with nothing to say which; the permits row lists the codes the city's Building Division enforces (2024 I-codes and the rest) and that the city's pages give no housing or property maintenance code. The VERIFIED Montrose row names the city's adopted codes in the same sentence. A pointer is enough; naming an occupancy section of those codes would go past what the city's pages say.
- **Fix:** replace "comes from the building and safety codes that apply to it, state or federal law," with "comes from the building and safety codes that apply to it (see the city's entry on repairs and building work for the codes the city has adopted), state or federal law,".

**r2-m4. "Section 17.57" in the short-term rental and ADU rows** (`edu-short-term-rental-fruita`, `edu-accessory-dwelling-fruita`).

- Round 1's applier made the household row's "(section 17.57)" into "(section 17.57.010)", the chapter's only section; the two earlier rows still cite "(section 17.57)".
- **Fix (both rows):** replace "(section 17.57)" with "(section 17.57.010)".

## Round 1 applier's questions

1. **Household, the struck proviso.** Yes, fair. The struck text deemed "four (4) or more persons not related by blood, marriage, adoption, or legal custody" a family "if the occupants are handicapped persons as defined in Title VIII ... or disabled persons as defined by '24-34-301, C.R.S."; "except a household of people with disabilities as federal or state law defines them" says that, and the row presents it only as history ("struck"). No change.
2. **Household, naming the codes.** A pointer to the permits row is worth adding (r2-m3); naming a code section would go past the city's pages.
3. **STR advertising (m2 item 5).** It says what (E)(11) says: "Digital advertisement shall include" the number, and failing to display it prominently "in any advertisement" is a violation, with advertising defined to include the listed media. "Includes" keeps the code's list open (the row leaves out "oral or video", "other electronic means" and "other means", none of which narrows it). No wider, no narrower. No change.
4. **S1, "needn't notify you before acting".** No wider than (A)(4). (A)(4) removes the notice "IN NO EVENT ... REQUIRED" for evicted property, and (F) lets the City Manager "SUMMARILY ABATE" a nuisance under 9.11; (A)(3)'s wait applies only where a notice was given. The row speaks only of notice, not of a right to act at once, and the 31-15-401(1)(c) paragraph below it still gives the cautious course. No change.
5. **(D) and (F), two provisions.** Yes, the paragraph reads as two: (F) is tied to the city abating "itself" with a 15 percent administrative fee and its own recovery routes, and (D) begins "an assessment, with up to 15 percent for inspection and other incidental costs" with its own section cite. The code doesn't say whether both can fall on the same cost (after the 2020 amendment (D) speaks of "the assessment" without an antecedent; it mirrors C.R.S. 31-15-401(1)(d)'s weed-assessment wording, which allows five percent), so saying either way would go past the source. No change.
6. **Parking, "ask Code Compliance".** Right course. 8.15.030's exception is for a trailer or RV "located on any tract of land owned by the person extending the invitation"; a tenant doesn't own the land, and the page's "(by invitation)" summary is quoted as the page's. The lease course is a restriction the landlord may choose, with the question routed to the office the page names for areas other than streets ("Code Compliance should be contacted ... for other areas"). No change.
7. **Sync item carried.** Still open and correctly carried: the drafting record's "Not drafted" list (its line beginning "household or family definition (Ordinance 2026-03, adopted per the Ordinances list April 7, 2026, rewrote ...") still needs the date correction and the move to rows drafted at sync. The household row's citation line already gives both dates (signature line March 17, 2026; Ordinances page April 7, 2026), matching `txt/ord-2026-03.txt` lines 339-340 and `txt/588_...` lines 92-95.

## Passages round 1 changed, read against their sources (agreed, no change)

- **S1** (weeds, junk): the inserted sentence quotes (A)(4) exactly; the drafting-call notes added.
- **m1** (taxes): the form's "to a sole person or entity" and the page's "28 consecutive days or more" each attributed; the Ordinance 2026-22 sentence matches its recital of the April 7, 2026 ballot issue.
- **m2** (STR): items 1 to 6 against (B)(3), (D)(3), (E)(6), (E)(8), (E)(10), (E)(11), (I)(1) and the page's business-license sentence: each exact.
- **m3** (ADU title): "whichever is greater" matches 17.05.100(D).
- **m4** (utilities): $54.64 on the page and $54.65 in Resolution 2025-43, each with its source.
- **m5** (weeds): 8.04.040's "shall be done under the orders of the City Council" quoted; 8.04.050's clerk's duty to certify within the 20 days, with the 10 percent penalty; the no-curb sentence true to 8.04.020.
- **m6** (weeds, junk): the 24-hour case with the illicit-discharge alternative; the protest right and its extension; (F)'s three recovery routes, the lien's condition and relation back; (D)'s up to 15 percent, lien, certification and 18 percent interest, all on the page images; the lettering (D, not E) right.
- **m7** (weeds, junk): the policy sentence matches the Public Nuisances page (which cites "Section 31-15- 401(c)"; (1)(c) is the statute's nuisance power, so "pursuant to that section" is a fair reading); "for the courts" kept.
- **m8** (trash): the bag sentence and the front-or-alley placement exact (see r2-m2 for the rest of (E)(2)).
- **m9** (parking): 8.15.020's proviso, 8.15.030's landowner condition and "does not violate any other ordinance", the lease course and the title, all true to the page's quoted code.
- **m10** (citations): the 14 lines present, each placed before its row's Municode LEAD line, quotes exact.
- **m11** (household): every quote exact against the posted Chapter 17.57 and the Ordinance 2026-03 images; the 29-20-111 paragraph matches the statute and the VERIFIED Montrose wording; "doesn't turn on relationship" true of the new definition; the lease course as in the VERIFIED Montrose row; no definition stated as a lease limit (the occupancy sentence is quoted as the code's, and the row's own course rests on the codes it names). Chapter 17.05's Household Living category (tenancy "on a month-to-month basis, or for a longer period") and the Group Homes definition were read; neither changes the row for an ordinary lease to a household, so no addition is needed.

## Lighter pass over all 12 rows

No new error in the taxes, utilities, weeds, junk, snow, parking or permits rows: no may/must or and/or flip, no dropped exception beyond those round 1 fixed, nothing wider than its source, no research wording in a body. The STR, ADU, trash, pets and household rows: only r2-m1 to r2-m4.

## Closing (per row)

- `edu-sales-lodging-tax-fruita`: VERIFIED now.
- `edu-short-term-rental-fruita`: VERIFIED after r2-m4.
- `edu-accessory-dwelling-fruita`: VERIFIED after r2-m4.
- `edu-city-utilities-fruita`: VERIFIED now.
- `edu-weeds-fruita`: VERIFIED now.
- `edu-junk-nuisance-fruita`: VERIFIED now.
- `edu-sidewalk-snow-fruita`: VERIFIED now.
- `edu-trash-service-fruita`: VERIFIED after r2-m2.
- `edu-parking-rv-fruita`: VERIFIED now.
- `edu-pets-barking-fruita`: VERIFIED after r2-m1 (its new paragraph is new text: read it against 17.11.130 at the rule 80 read).
- `edu-permits-contractors-fruita`: VERIFIED now.
- `edu-household-definition-fruita`: VERIFIED after r2-m3.
- Stays NEEDS_REVIEW: none. Municode stays a LEAD on each row and holds none of them.

Round 2 isn't clean (4 minor). Every fix above is exact text from a source read in this round; whether to run a round 3 or close by rule 80 reads of the edited passages is the applier's call under SOP rule 80.
