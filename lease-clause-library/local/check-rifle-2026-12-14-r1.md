# Rifle city (GEOID 0864255): independent check, round 1 (2026-12-14)

Scope: the 10 Rifle rows in `local-clauses-CO.csv` (ids ending `-rifle`; all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS) and their 45 lines in `citations-local-CO.csv` (35 READ, 10 LEAD), as drafted in commit 3c1fe77, with the drafting record "Rifle city: drafting (2026-12-14)". I read them against the saved corpus (`~/local-corpus-build/CO/rifle/`: `raw/`, `txt/`, `ocr/`, `derived/`), the Department of Revenue's July-December 2026 rate workbook and the DR 1003 transcript (`~/local-corpus-build/CO/county-lodging-2026-12-02/`), the saved 2026 C.R.S. (titles 29, 31, 38 and 39, last table-of-contents match), the Garfield County and Glenwood Springs rows and the parent rows (through `library.py`). I edited no row, left status and last_checked alone, and made no web request.

**Result: 0 serious and 14 minor findings.** All ten rows can close after their fixes and a clean round 2 (rule 80: round 1 isn't clean). None has to wait on Municode: each states its source as what it is (an ordinance with its date, or a page, FAQ or letter named as the city's summary) and says where the current text is, as the VERIFIED Delta, Commerce City and Firestone summary-page rows do.

## Integrity

- **Hashes.** All 76 `raw/` files in `SOURCES.txt` check out (`sha256sum -c`, run from `raw/`, 0 failures).
- **Page images.** Read on my own renders (pdftoppm, 110 to 150 dpi, scratchpad), not the text layer:
  - Ordinance No. 23 (2026), PDF page 2: 16-3-60(2) "Detached" underlined, "Attached ..." sentence underlined; (2)(a) prints, not struck, "shall also be limited in size equal to or less than fifty percent (50%) of the total livable area (excluding garage) of the principal dwelling", then "Only one (1) accessory dwelling unit shall be allowed per residential lot.", then the 50 percent / 850 / 750 sentences (m1). Page 5: 16-3-320 table, ADU row P P P (LDR, MDR, MDR-X, not underlined), new "Accessory Living Area" row P P P underlined; 16-3-420 table, columns headed "CS¹", "TC¹", "LI", "I": attached P, P, P (underlined, C struck), "*"; detached P, P, P (each underlined, C struck), "*" (m2).
  - Ordinance No. 20, PDF pages 1 to 3: (2)(a)'s 50 percent / 850 / 750 sentences underlined, the livable-area sentence above them plain; (3) "Compatibility/landscaping" with "landscaping" struck, "be substantially the same" struck and "must match a minimum of three (3) architectural design features of" underlined; (4) "per bedroom" struck; 16-3-510(b)(3) underlined.
  - Ordinance No. 16, PDF page 1: (2) "Conditional use permit required" struck whole; the recital is to "remove conditional use approval requirements for accessory dwelling units located within commercial or industrial zones".
  - Ordinance No. 15, PDF page 2 (garage parking): the 16-7-20 schedule rows printed have no ADU line; it doesn't touch row 1. Agreed.
  - Ordinance No. 08, PDF page 2: 18-10-30 and the amended C101.3.4 as the drafter transcribed it; Section 4: "July 1, 2026" (the OCR's "July |" is a 1).
  - Ordinance No. 6, PDF page 1: fund lines "204 Visitor Improvement" and "207 Tourism & Industry".
- **The 16-3-60 sequence.** Ord. 13 (June 3) amended (6) parking; Ord. 16 (September 2) struck (2) and (3) and renumbered, reprinting the section; Ord. 20 (November 4) added the 50 percent / 850 / 750 sentences, (c), (d), the three design features, and struck "per bedroom"; Ord. 23 (December 2) reprints the whole section with Ord. 20's text in plain type and underlines only its own additions. So the row's text is the latest of the four. Nos. 25 and 28 (2026) appear only on the first-reading list, by number, with no title saved; no saved title among Nos. 6 to 24, 26 and 27 touches the section again. The row's "check that the current code shows it" covers the rest.
- **Quotes.** My own checker (scratchpad) matched all 43 double-quoted passages in the 10 titles and bodies against `txt/`, `ocr/`, `derived/image-reads-2026-12-14.txt`, the DR 1003 transcript and C.R.S. titles 29, 31, 38 and 39, with whitespace, quote marks, dashes and line-end hyphens normalized: 43 found. I planted 18 near-misses: 17 were reported absent ("may be allowed per residential lot", "whichever is greater", "one thousand two hundred (1,200)", "two (2) architectural design features", "An ALA may be independently rented", "changed to 4.5%", "due on the 20th", "only when the services are being used", "we do shut off water", "within 48 hours after every snowfall", "at or above 6 inches", "up to 4 per dwelling unit", "longer than 60 days", "not more than 48 hours" for vehicles, "dogs over 6 months", "within the county must be licensed", "not more than $2,000"). The 18th, "one (1) dedicated off-street parking space per bedroom which shall be accessed ...", was found: the OCR of Ords. 13 and 16 still carries the words Ord. 20 struck, which no text check can see; the row treats them as struck, rightly (page image above). Three true controls were found.
- **check-local.py:** `check-local: OK`.
- **Figures.** ADU 300, 850, two bedrooms, 50 percent, 1,500, 750, five feet, 60 percent; ALA 260 to 349, one bedroom; second readings June 3, September 2, November 4 and December 2, 2026; sales tax 4.25 percent from January 1, 2013, $12, the 20th, 10 percent and .5833 percent a month; DOR row "RIFLE | 240035 | GARFIELD | Self-collected | 770 | 8.4 | State 2.9 | County 1 | City 4.25 | ECD 0.25" (sheets 1 and 2); utilities the 25th, the 1st, $34.66 and 2,000 gallons, $73.73 and 4,000 gallons, November to March and April to October, $26.25 for one 64-gallon can, $5.00 and $15.00, $50.00; snow 24 and 48 hours; weeds 8 inches; tires 2 per dwelling unit, 1 week; vehicles 72 and 48 hours, two hours downtown, 30 days in any 12-month period; dogs over 4 months, $20 and $10, 1 year; 2015 International Codes, 2009 IECC; Ord. 08 second reading April 1, 2026, in force July 1, 2026, $1,000. All match their sources.
- **County lodging tax.** DR 1003's County Lodging District table ("1 - 37 / 37") has no Garfield County district. Right; 30-11-107.5(1) doesn't arise.
- **Parents and topics.** All 10 parent rows exist, are active and tagged CO; each row's topic_key matches its parent's. No row says a state row is untrue; no flag needed.
- **Statutes read.** 29-35-402 whole and 403 whole; 31-15-401(1)(c) and (d); 31-35-402(1)(f) whole (it says "collect ... from any consumer or any owner or occupant"; no lien in it); 38-12-103(1)(b)(II) (as cited); 39-26-704(3)(a) and (b).
- **Home rule.** Agreed: the Home Rule Charter page ("The Rifle Charter Convention was elected on the 26th day of March, 1963.") and the 2026 ordinances' recital.
- **Research notes in bodyText.** Six rows say a source "wasn't read", "weren't read", "documents read" or "none was found" (m6). No VERIFIED local row uses those phrases.

## Findings

### Serious

None.

### Minor

**m1. ADU: (2)(a)'s first size limit left out** (`edu-accessory-dwelling-rifle`; part of question 1).

- Ords. 20 and 23 both print, unstruck, the earlier sentence that an ADU in a residential district, or on a commercial lot whose only use is residential, "shall also be limited in size equal to or less than fifty percent (50%) of the total livable area (excluding garage) of the principal dwelling", ahead of the new 50 percent of "the square footage of the principal structure" sentence. The two measures differ (livable area excluding a garage against the structure's square footage), and the row gives only the second.
- **Fix:**
  1. Replace "In residential districts, or on a commercial lot whose only use is residential, "The square footage" with "In residential districts, or on a commercial lot whose only use is residential, an ADU is also limited to "fifty percent (50%) of the total livable area (excluding garage) of the principal dwelling", and "The square footage".
  2. In the state law paragraph, replace "the 50 percent cap can keep a unit under 750 square feet" with "the two 50 percent caps can keep a unit under 750 square feet".
  3. Citation line for Ordinance No. 23: add "(2)(a) livable-area and square-footage caps;" at the start of its note.

**m2. ADU: the commercial use table stated wider than printed** (`edu-accessory-dwelling-rifle`; question 1).

- "the same table" is wrong: 16-3-420 is the commercial and industrial table, not 16-3-320. "makes them permitted uses, no longer conditional" overstates for attached units in CS and TC, which the table already listed P (only LI's attached and all three detached were changed, by Ord. 23, not Ord. 16). The CS and TC column heads carry a note mark ("CS¹", "TC¹") whose note the excerpt doesn't print, and the I column shows "*".
- **Fix:** replace "In the CS, TC and LI commercial and light industrial districts the same table makes them permitted uses, no longer conditional (section 16-3-420; Ordinance No. 16 struck the conditional use permit rule)." with "In the CS, TC and LI commercial and light industrial districts, the commercial and industrial use table lists attached and detached units as permitted uses (section 16-3-420, as Ordinance No. 23 prints those rows; Ordinance No. 16 struck the section's conditional use permit rule for commercial and industrial districts, and Ordinance No. 23 changed the table's conditional entries to permitted). The table marks the CS and TC columns with a note that the ordinance doesn't print, so check it in the code."

**m3. ADU: three narrowings and a citation** (`edu-accessory-dwelling-rifle`; question 1).

- (6) bars condominiumizing "in residential zone districts or on a lot in a commercial zone district where the only use is residential"; the row has only the first. (e) says an ALA "shall be limited to one (1) bedroom"; "with one bedroom" reads as a requirement. The state paragraph's "through an administrative approval process" rests on 402(5), which neither the sentence's citation nor the citation line names.
- **Fix:**
  1. Replace "and in residential districts it can't be condominiumized or subdivided from the main home" with "and in residential districts, or on a commercial lot whose only use is residential, it can't be condominiumized or subdivided from the main home".
  2. Replace "260 to 349 square feet with one bedroom," with "260 to 349 square feet with no more than one bedroom,".
  3. Replace "(C.R.S. 29-35-402(18), 403(1), (2), (3))" with "(C.R.S. 29-35-402(5), (18), 403(1), (2), (3))".
  4. Citation line "C.R.S. 29-35-402(9), (18), (21) and 29-35-403(1) to (4) (2026)": change to "C.R.S. 29-35-402(5), (9), (18), (21) and 29-35-403(1) to (4) (2026)", and its note to "State ADU law for a subject jurisdiction; administrative approval process; exempt parcels; restrictive design or dimension standards."

**m4. Taxes on rent: 39-26-704(3)(b) left out, and "unless the city's code adopts it" states the wrong default** (`edu-sales-tax-rifle`; question 2; the same gap Firestone's and La Junta's round 1 fixed).

- 704(3)(a) is the state's own exemption. 704(3)(b) separately exempts the same resident, since January 1, 2021, from the tax of "any local government or political subdivision of the state that levies a sales or use tax based on the sales or use tax levied by the state", "unless the local government ... expressly subjects such sale to its sales or use tax ... at the time of adoption of its initial sales or use tax ordinance or resolution or subsequent amendment thereto". So for a local tax based on the state's, the default is exempt unless the city expressly taxes such stays, not taxed unless the city adopts the exemption. Whether Rifle's self-collected tax is "based on" the state's, and whether (3)(b) reaches a home rule city's own tax, the sources don't settle. The row's cautious course (the Finance Department's answer in writing) still fits.
- **Fix:**
  1. Replace "Because Rifle collects its own tax, the state's exemption for a permanent resident with a written agreement for occupancy of at least thirty consecutive days (C.R.S. 39-26-704(3)(a)) settles only the state tax, not the city's, unless the city's code adopts it." with "The state exempts from its own sales tax a natural person who is a permanent resident of a hotel, apartment hotel, lodging house or one of the other places the statute lists and who has a written agreement for occupancy of at least thirty consecutive days during the calendar year or the preceding year (C.R.S. 39-26-704(3)(a)). Since January 1, 2021, state law has also exempted such a resident from a local sales tax based on the state's, unless the local government expressly subjected such stays to its tax when it adopted or amended its sales tax ordinance (C.R.S. 39-26-704(3)(b)). Rifle collects its own tax under its own code, and the city's pages don't say whether that tax is based on the state's or expressly taxes such stays; whether 704(3)(b) reaches a home rule city's own tax is for the courts."
  2. Citation line "C.R.S. 39-26-704(3)(a) (2026)": change to "C.R.S. 39-26-704(3)(a) and (b) (2026)", note "State exemption for a permanent resident with a written agreement of at least 30 consecutive days; since 2021 the same exemption from a local tax based on the state's, unless expressly taxed."

**m5. Taxes on rent: the short-stays bullet asserts what an unread code holds, and leaves out the district tax** (`edu-sales-tax-rifle`; question 2).

- "(the city's rules on whether you may are in its zoning code)" states the content of chapter 16, which wasn't saved (the drafter's own "Not drafted" list has short-term rentals as unknown). The DOR row lists a 0.25 percent district tax beside the state and county taxes; the bullet names only the state's and the county's.
- **Fix:**
  1. Replace "(the city's rules on whether you may are in its zoning code)" with "(check the city's zoning code, on Municode, for whether you may)".
  2. Replace "as well as the state's and the county's on your state return" with "as well as the other taxes in the state's rate table for Rifle (the state's, the county's and the 0.25 percent district tax) on your state return".

**m6. Six rows say what wasn't read** (`edu-accessory-dwelling-rifle`, `edu-sales-tax-rifle`, `edu-city-utilities-rifle`, `edu-parking-vehicles-rifle`, `edu-dog-license-rifle`, `edu-permits-contractors-rifle`; question 6 and the brief's penalty sentences).

- "wasn't read", "weren't read", "the documents read" and "none was found" describe the research, which belongs in notes (CLAUDE.md, 2026-11-27; La Junta r1 m3). The two penalty sentences also assert where the penalties are without a source; the city's pages give none for these rules.
- **Fix:**
  1. ADU: replace "the city's documents read don't say whether Rifle is within one." with "the city's pages don't say whether Rifle is within one." and replace "The penalties are set in the Municipal Code, which wasn't read, so none is given here." with "The city's pages don't give the penalties; check the Municipal Code."
  2. Taxes: replace "Whether the city levies its own lodging tax isn't settled by the documents read; the city's 2026 supplemental appropriation lists a Visitor Improvement fund and a Tourism & Industry fund, which don't say how they are funded." with "The city's pages don't say whether the city levies its own lodging tax." (keep the funds in notes; with no funding source they tell the landlord nothing). Keep "Ask the Finance Department before you host short stays."
  3. Utilities: replace "turns on its utility chapter (Title 13, on Municode), which wasn't read." with "turns on its utility chapter (Chapter 13, on Municode), and the city's pages don't say; check it there." (see m7 for "Chapter").
  4. Parking: replace "The penalties are set in the Municipal Code, which wasn't read, so none is given here." with "The page doesn't give the penalties; check the Municipal Code."
  5. Dogs: replace "the animal chapter, with any limit on the number of animals and its penalties, is on Municode and wasn't read." with "the animal chapter, with any limit on the number of animals and its penalties, is on Municode, so check it there."
  6. Permits: replace "and none was found for Rifle" with "and the city's pages don't show one for Rifle", and "are on Municode and weren't read, so check them before relying on any exemption for small repairs." with "are on Municode, so check them there before relying on any exemption for small repairs."

**m7. City utilities: "Title 13", the FAQs' date and the 2016 ordinance's title** (`edu-city-utilities-rifle`; question 3).

- Rifle's code is in chapters (the ordinance list: "SECTION 13-1-380(D) ... REGARDING BULK WATER SERVICE FEES"; "CHAPTER 16"; "CHAPTER 18"), so the utility chapter is Chapter 13. The FAQs carry no date; April 4, 2023 is the PDF's creation date. Ord. 9 (2016) is titled "AMENDING CERTAIN SECTIONS OF THE RIFLE MUNICIPAL CODE REGARDING NOTICE PRIOR TO UTILITY SHUT-OFF ...": the capitals aren't a section's name.
- **Fix:**
  1. "Title 13" to "Chapter 13" in the body (with m6.3), the LEAD citation line ("Rifle Municipal Code Chapter 13 (utilities: ...") and the notes.
  2. Replace "The city's Utility Billing FAQs (dated April 2023) say" with "The city's Utility Billing FAQs (an undated PDF the city created in April 2023) say".
  3. Replace "a 2016 ordinance amended the code's "NOTICE PRIOR TO UTILITY SHUT-OFF OR SUSPENSION OF SERVICE FOR PAYMENT DELINQUENCY" (Ordinance No. 9, Series of 2016, by its title)" with "a 2016 ordinance amended the code's sections on notice before a utility shut-off or suspension of service for payment delinquency (Ordinance No. 9, Series of 2016, by its title)".
  4. Replace "The two pages differ; plan as if service can be interrupted." with "The FAQs and the current pages differ, and the 2026 rates page still charges for late notices and service interruptions, so plan as if service can be interrupted."

**m8. Sidewalk snow: the letter's date and the 2014 policy's standing** (`edu-sidewalk-snow-rifle`; question 4 and the brief's dated-documents point).

- The letter is undated: it describes "the general policy for snow removal, enacted in 2014", and the PDF was created November 17, 2016. The 2014 policy (11/14/2014; PDF created January 5, 2015) says "required by ordinance" and predates Ordinance No. 24, Series of 2015, which amended 11-1-40 and repealed 11-1-30; the letter repeats it after that ordinance and names it. The body quotes only the letter, rightly.
- **Fix:**
  1. Replace "The city's snow removal letter (2016) says" with "The city's snow removal letter, which describes the policy "enacted in 2014" and was posted as a PDF in November 2016, says".
  2. Citation line for the 2014 policy: add to its note "; predates Ordinance No. 24, Series of 2015, which amended 11-1-40; not relied on in the body beyond the letter, which repeats it".

**m9. 31-15-401(1)(c): the paragraph's premise holds for the snow and inoperable-vehicle rules too** (`edu-sidewalk-snow-rifle`, `edu-parking-vehicles-rifle`; the brief's 31-15-401(1)(c) point).

- The premise for the weeds and junk rows is supported: the page's duties list reads "Nuisance Code Violations (weeds, junk, snow, etc.)", and its "Nuisance Code Violations" section holds the weeds, junk and tire paragraphs; the statute's words are stated exactly. But the same section also holds "Snow and Ice Removal" and "Inoperable Cars on Private Property", so the drafter's notes ("nothing read calls an uncleared sidewalk a nuisance beyond the page's heading"; "parking rules aren't called nuisances on the page") don't fit Rifle's page. Delta's snow row left the paragraph out because its page didn't call snow a nuisance; Glenwood Springs' VERIFIED snow row carries it.
- **Fix:**
  1. Snow: append a paragraph: "The city's page lists snow among its nuisance code violations. Colorado law says a city may hold you liable for a nuisance your tenant in lawful possession commits on the property only if it notifies both you and the tenant before imposing a fine or other liability (C.R.S. 31-15-401(1)(c)). Rifle is a home rule city, and whether that state rule limits its own code is for the courts, so the cautious course is to act on any notice at once and to ask your tenant to tell you at once about any notice or summons left at the property."
  2. Parking: before the last paragraph, add: "The page lists inoperable cars on private property among its nuisance code violations. Colorado law says a city may hold you liable for a nuisance your tenant in lawful possession commits on the property only if it notifies both you and the tenant before imposing a fine or other liability (C.R.S. 31-15-401(1)(c)). Rifle is a home rule city, and whether that state rule limits its own code is for the courts, so the cautious course is to act on any notice at once and to ask your tenant to tell you at once about any notice or summons left at the property."
  3. Add the citation line "C.R.S. 31-15-401(1)(c) (2026), read in the saved 2026 C.R.S. title 31" (READ, note "Notice to owner and tenant before a fine for a tenant's nuisance.") for both rows, and replace drafting call (4) in the snow notes and (3) in the parking notes with "31-15-401(1)(c) paragraph as in the weeds and junk rows: the page lists snow (inoperable cars) under 'Nuisance Code Violations' (check round 1, m9)".

**m10. Weeds: "Who" is wider than the page** (`edu-weeds-rifle`; question 4).

- The page names "Property owners, occupants or tenants" only for the right-of-way sentence; the 8-inch sentence names no one.
- **Fix:** replace "The page names owners, occupants and tenants alike, so the duty can fall on you, your tenant or both." with "For the right-of-way the page names owners, occupants and tenants alike, and for the 8-inch rule it doesn't say who answers, so the duty can fall on you, your tenant or both."

**m11. Parking: "a year" for "any 12-month period"** (`edu-parking-vehicles-rifle`; question 6).

- The page's "30 days in any 12-month period" is a rolling window; "a year" can be read as a calendar year.
- **Fix:** title: replace "Kept Outside More Than 30 Days a Year" with "Kept Outside More Than 30 Days in Any 12 Months"; body: replace "for more than 30 days in a year" with "for more than 30 days in any 12-month period".

**m12. Permits: the wildfire penalty paraphrase picks a reading and drops strict liability; a lease course stated as a rule** (`edu-permits-contractors-rifle`; question 5).

- Who it reaches is right ("Persons operating or maintaining an occupancy or premises subject to this code"), and "in force from July 1, 2026" is right (Section 4, on the image). But the source's "who allow a hazard to exist or fail to take immediate action to abate a hazard on such occupancy, premises or vehicle when ordered or notified to do so by the code official" is open as to whether "when ordered or notified" governs both verbs; the row's comma makes allowing a hazard an offense with no order. The section's last sentence, "Any criminal offense under this section shall be one of strict liability", is left out, as is "upon a conviction". The rule is 18-10-30, amending C101.3.4 in Appendix C. Separately, "A tenant who does such work needs your written permission and the same permit." states the drafter's lease course (notes, call 2) as a rule.
- **Fix:**
  1. Replace "Under the city's amendment, a person "operating or maintaining an occupancy or premises subject to this code" who allows a hazard to exist, or fails to act at once to abate one when ordered or notified by the code official, commits a separate offense each day and faces a fine of not more than $1,000 (section C101.3.4 as amended)." with "Under the city's amendment, "Persons operating or maintaining an occupancy or premises subject to this code who allow a hazard to exist or fail to take immediate action to abate a hazard on such occupancy, premises or vehicle when ordered or notified to do so by the code official" are guilty of a separate offense for each day or part of a day a violation continues, punishable on conviction by a fine of not more than $1,000, and "Any criminal offense under this section shall be one of strict liability." (section 18-10-30, amending section C101.3.4 in Appendix C of the adopted code)."
  2. Replace "A tenant who does such work needs your written permission and the same permit." with "If you let a tenant do such work, give your permission in writing; the work still needs the permit."

**m13. Trash: "should" made "go"** (`edu-trash-service-rifle`; question 6).

- The Solid Waste Collection page says "Trash cans should be placed in the street at the curb (not on the sidewalk)" and "should not be within 3 feet of any obstacle".
- **Fix:** replace "Carts go in the street at the curb, not on the sidewalk, arrows out, at least 3 feet from any obstacle, including the recycling bin;" with "Carts should be placed in the street at the curb, not on the sidewalk, arrows out, at least 3 feet from any obstacle, including the recycling bin;".

**m14. Citations: no line for the home rule sources** (`edu-sales-tax-rifle`, `edu-city-utilities-rifle`, `edu-weeds-rifle`, `edu-junk-nuisance-rifle`, and with m9 `edu-sidewalk-snow-rifle`, `edu-parking-vehicles-rifle`).

- The tax row quotes Ord. 23's recital and five rows rest on "Rifle is a home rule city", but no citation line names the Home Rule Charter page or a recital.
- **Fix:** add to each of those rows the line "City of Rifle, Home Rule Charter page, https://www.rifleco.org/517/Home-Rule, and Ordinance No. 23, Series of 2026 (recital), read 2026-12-14" (LANDLORD_EDUCATION, 0864255, READ, NEEDS_REVIEW, last_checked 2026-12-14, note "Home rule: Charter Convention elected March 26, 1963; 'a home-rule municipality organized pursuant to Article XX of the Colorado Constitution'.").

## Drafter's questions

1. **Row 1.** Faithful to Ord. 23's reprint in the sizes (detached 300 to 850, attached 300 to the footprint, two bedrooms), the 50 percent / 850 / 750 rule and its scope ("in residential zone districts, or on a lot in a commercial zone district where the only use is residential"), (2)(e), (5), (7) and (8), except the livable-area cap (m1), the condominium rule's second place (m3) and "no more than one bedroom" (m3). The residential table is stated no wider than printed; the commercial one is not (m2). The state paragraph is conditional and fair: the three possible conflicts are put as "may not hold", the rear setback rightly isn't flagged (it equals 402(18)(d)), the 403(2)(b) exceptions are exact, and the exempt parcel sentence is right; cite 402(5) (m3). The ALA sentence is the definition's own, stated as a rule on the use; "it can go only with a lease of the main home" is a fair reading of "shall not be independently rented, leased, conveyed or occupied as a separate dwelling unit".
2. **Row 2.** "Settles only the state tax" is right for 704(3)(a), but "unless the city's code adopts it" misses 704(3)(b) and states the opposite default (m4). The lodging tax is properly left open, without the funds sentence (m6). DR 1003's county list settles the county question.
3. **Row 3.** The FAQ/billing difference is stated fairly; name the FAQs' date as the PDF's and note the rates page's charges (m7). The 31-35-402(1)(f) sentence is no wider than the statute (which says "collect ... from any consumer or any owner or occupant"), creates no lien, and the row says none; the reach in a home rule city is rightly left open.
4. **Rows 4 to 8.** Every quote from the Animal, Parking, & Code Enforcement page is exact and each row names it as the city's summary ("basic information about the Rifle Municipal Code"). The letter's 11-1-40 sentence is quoted as written (the row's quote is the exact tail of "City residents are required by Municipal Code and City Ordinance to clear snow from their sidewalks within 24 hours of a snowfall's end", and the section and ordinance are named as the letter's parenthesis names them); date it as m8 says. Fixes: m9, m10, m11.
5. **Row 10.** Who it reaches and the July 1, 2026 date are right; m12 for the reading, strict liability and the section number.
6. **Wording flips.** No may/must flip or and/or change in any quote. In paraphrase: "should" to "go" (m13); "a year" for "any 12-month period" (m11); the comma in the C101.3.4 paraphrase (m12); "Who" widened (m10); the tenant permission sentence stated as a rule (m12). Dropped conditions: the livable-area cap (m1), 704(3)(b) (m4), strict liability (m12).

## Gaps searched

- Every tenant, landlord, lease, rental, lodging, short-term, household and occupancy hit in `txt/` and `ocr/` outside the drafted sources: the ordinance list's city lease approvals and water-system lease financing, the resolutions' Federal Mineral Lease District grants, the fee schedules' "tenant finish" deposit, the community assistance page (crisis lines and services, no rent program terms), and Ord. 23's caretaker/sleeping quarters units in LI and I (16-3-450(g): employees of the on-site business only, not a rental). None needs a row.
- I agree with the "Not drafted" list and with leaving out Garfield County's septic row beyond the pointer.

## Closing test

- **Can close after their fixes and a clean round 2** (an ordinance read on its images and stated with its date, or a page, FAQ or letter stated as what it is, each saying where the current text is):
  - accessory dwelling units (m1, m2, m3, m6): Ords. 13, 16, 20 and 23 (2026), with the state law stated conditionally (chapter 16's other districts and enforcement stay a LEAD)
  - taxes on rent (m4, m5, m6, m14): the Sales Tax page, the DOR table and DR 1003, with chapter 4 article II left open and the course given
  - city utilities (m6, m7, m14): the billing and rates pages and the FAQs, named as such (Chapter 13 stays a LEAD)
  - sidewalk snow (m8, m9, m14): the summary page and the dated letter
  - weeds (m10, m14), junk (m14), parking (m6, m9, m11, m14), dogs (m6): the summary page, stated as one
  - trash (m13): the department pages
  - permits (m6, m12): the department pages and Ord. 08 (2026)
- **Must wait:** none.

A round 2 is needed because round 1 isn't clean.
