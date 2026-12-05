# Independent check, round 3 (SOP rule 80, the last): 14 Centennial rows, 2026-12-05

Checker: a fresh agent that drafted none of the rows and did neither round 1 nor round 2. Read only: no CSV edits, nothing fetched, no git. Sources, all from disk:
- Home Rule Charter and Code of the City of Centennial, Municode publication PDF (Supp. No. 26, through Ord. No. 2026-O-13), `~/local-corpus-build/CO/centennial/code-2026-12-03/`: `derived/reading-order-joined.txt` (printed section by section with my own scratch printer, `python3 -I`, path as argument) and my own `pdftotext -layout` copy of `municipal-code.pdf` (columns read in place where the reading order scrambles them). Read whole for this round: 1-4-10; 2-3-20 (major, minor offense, traffic infraction); 2-3-440(a)-(c); 2-9-10, 2-9-20 (responsible party), 2-9-30, 2-9-110; 6-5-210 (a)-(i) (the (d)-(g) column on the layout page), 6-5-220, 6-5-230, 6-5-540, 6-5-510; 6-9-50 (whole, incl. (7)a-c), 6-9-70(9), 6-9-90; 6-10-110, 6-10-120, 6-10-210, 6-10-230; 7-1-50 (whole); 7-2-10, 7-2-40, 7-2-60 (incl. (c)(4) on the layout page); 7-6-10 to 7-6-70 (whole); 7-7-30(a), 7-7-170 (whole), 7-7-320, 7-7-340, 7-7-350; 8-1-30(5) (Model Traffic Code 1214(1)-(8), whole), 8-1-80; 10-6-10 (Entryway), 10-6-20, 10-6-30, 10-6-40, 10-6-50; 11-9-20 to 11-9-50; LDC 12-3-603(F), (G), (H)(1)-(8), 12-3-608, 12-15-201.
- City website copies (`site-2026-12-05/`): Ord. 2026-O-20, text copy whole where needed (sections 2, 10, 12, 13, 21-25) and **the page images of pages 3, 4 and 13** (rendered with `pdftoppm` into the scratchpad and read), which show the strikethroughs the text copy drops. `municode-chrome-2026-12-05/README.txt`.
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`): 29-35-402 (whole) and 29-35-403 (whole); 18-18-406(3)(a)-(c); 25-14-204(1)(p).
- Rounds 1 and 2 (`check-centennial-2026-12-05-r1.md`, `-r2.md`), the decision log's Centennial sections, the 14 rows' notes and their citation lines.
- **Quote check:** my own script (`python3 -I`, paths as arguments) pulled every double-quoted passage of 8 or more characters from the 14 bodies (19) and searched them, normalized for case, punctuation, whitespace and line-end hyphens, in the layout text, the reading-order text, the CPMC text and Ord. 2026-O-20: 19 of 19 found. Two planted near misses ("... otherwise controls the use of a building subject to this Article", "Individual garbage containers must have a lid and be screened ...") were reported missing. The quoted passages in my replacements were checked the same way and found ('other multiple-unit residential facilities' in C.R.S. 25-14-204; 'Regulated HOUSEHOLD pets shall include dogs (Canis familiaris) and cats (Felis catus)', 'AND SHALL NOT INCLUDE animals that are typically kept indoors in a cage or container', 'HOUSEHOLD PET MEANS ANY DOMESTICATED ANIMAL' in the ordinance; 'Nonregulated pets, as defined in this Code', 'Upon any subsequent violation by the same person within the same calendar year' in the code); four planted negatives ("other multiple-family residential facilities", "Regulated HOUSEHOLD pets shall include dogs and ferrets", "... by the same owner within the same calendar year", "Nonregulated pets, as defined in this Article") were reported missing. Every old text below was checked by script to occur exactly once in its field, and a copy with every replacement applied was scanned for research or process words in titles and bodies (none).

**Result: 1 serious and 4 minor findings in 5 rows (5 body replacements, 2 notes replacements), 1 minor notes finding in all 14 rows (14 notes replacements), plus 1 citation edit. Counts by row (bodies): OK 9 / MINOR 4 (pets, weeds, trash, smoking) / SERIOUS 1 (accessory dwelling).**

- **Round 2's fixes** (18 replacements, 15 citation rows) are in place as written. Reread as round 2 asked:
  - Weeds penalty paragraph against 2-3-20 and 7-6-70: right. 2-3-20 makes a violation major only where the provision "states" it is or allows jail, and minor only where it "states" it is minor or punishable by a fine; Article 6 states neither, and 7-6-70 makes a court complaint optional ("with or without also filing a complaint in the Municipal Court"). The exemption sentence matches 7-6-30(c) ("This Section shall not apply"), with 7-6-20 (noxious vegetation) having none. The minimums' reach left "for the courts" is right (7-1-20 confines "nuisance" to Article 2; 7-1-50(c) turns on "a finding of a nuisance").
  - Vehicles against 8-1-80 and 2-3-440(c): right. 8-1-80(1) ("Any person who violates any provision of this Article commits an offense ... Section 2-3-440 ... shall apply for setting fines"), (2)c ("Violation of Section 1214(3) concerning parking an inoperable vehicle on the public right-of-way a minimum fine of fifty dollars"), (3) ("shall not exceed the maximum fine amount authorized in Section 1-4-10 ... and shall not be punishable by imprisonment"); 2-3-440(c) reaches "the parking restrictions set forth in Part 12 of the Model Traffic Code", (c)(3) "not less than thirty-five dollars". 1214(2)(a)1-5, (3)-(6) match the row (8-1-30(5) is the paragraph adding 1214, on layout line "(5) Addition of a new Section 1214"). The 4-hour emergency exception (1214(2)(b)) and 7-2-40(b)'s zoning exception stay unstated, as the notes say; neither changes what a landlord would do.
  - ADU rear-setback sentence against C.R.S. 29-35-402(18)(d) and LDC 12-3-603(H)(5)(c)(i): the facts are right ("An ADU shall comply with the setback and maximum building coverage requirements listed for principal dwellings"), but round 2's insertion into the state-law sentence reads as a permission, not a bar (finding 1).
  - Home grow: light is in (6-5-230(3), "Light pollution, glare or brightness of artificial illumination"); the natural medicine rule (6-10-120) lists only sight and smell, as the row says.
  - Nuisance and trash minimums and exceptions: 7-1-50(c) "unless the City requests or consents to a lesser or different penalty", (c)(1)-(3) $250/$400/$500, (c)(4) no suspension; as stated in both rows (a missing comma in the trash row, finding 3).
  - Short-term rental sales tax waiver: 6-9-50(7)a ("licensees who operate as marketplace sellers by providing lodging in the form of shortterm rentals solely through one (1) or more hosting platform(s) that meet the requirements of a marketplace facilitator may be exempt from this requirement") matches "may be exempt" in both the short-term rental and lodging tax rows; the exemption is from the license, which both rows say.
- **Ord. 2026-O-20's 7-7-10, read on the page images (round 2's lead):** the strikethroughs are there. Page 3: the whole "Pet" entry ("Pet means any domesticated animal commonly kept in a household, excluding livestock. Regulated HOUSEHOLD pets shall include dogs ... and cats ...") is struck through, continuing on page 4 to the end of the nonregulated list and "The definition of a pet excludes canid and felid hybrids"; a new entry "HOUSEHOLD PET MEANS ANY DOMESTICATED ANIMAL COMMONLY KEPT IN A HOUSEHOLD, EXCLUDING LIVESTOCK. THE DEFINITION OF A HOUSEHOLD PET EXCLUDES CANID AND FELID HYBRIDS" is added. Page 4's second set-out (the new alphabetical entry) strikes "Nonregulated HOUSEHOLD pets shall be" and the closing hybrid sentence, so it reads "Regulated HOUSEHOLD pets shall include dogs (Canis familiaris) and cats (Felis catus). AND SHALL NOT INCLUDE animals that are typically kept indoors in a cage or container, including ...". So once in effect, the ordinance does strike the definition 7-7-340(b) relies on ("Nonregulated pets, as defined in this Code"), and the ordinance doesn't amend 7-7-340. The body's statement still holds, because 7-7-340(a)(1) counts only "regulated pets" and those are now defined to exclude caged indoor animals; but it should rest on that, not on (b) alone (finding 2). Page 13 confirms 7-7-350(f) adds only "CITY" (nothing struck) and (g) adds the initial inspection, as the row says; 7-7-330 (animal waste accumulation) is rewritten, but the row doesn't state 7-7-330. Sections 3, 4 and 10 change only titles and 7-7-170(a) (special sanctions), so the row's 7-7-30(a), 7-7-170(c), (d), (i) and 7-7-320(a) statements are unaffected.
- **Each row's own penalty section, again:** STR 6-9-90(a)(1)-(3) (administrative; suspension "after two (2) or more findings", revocation on "flagrant disregard" or three findings in 12 months; the row lists the remedies without their preconditions, which errs toward caution, no change); lodging 4-1-40; PMC 18-13-30/40, CPMC 106.3-106.5; nuisance 7-1-50(c), 7-4-50, 7-5-50, 10-12-40, 10-8-130; weeds none (7-6-70); trash 7-1-50(c), 7-2-10, LDC 12-15-201(A) ("Unless otherwise specified ... violations of this LDC are minor offenses"); snow 11-9-50(a)-(c) (a nuisance; minor "Notwithstanding any provision in this Code to the contrary"; $200/$300/$400); pets 7-7-170(c), (d), (i); vehicles 7-1-50(c), 8-1-80, 2-3-440(c), LDC 12-15-201; ADU LDC 12-15-201; smoking 10-6-50(c); home grow 6-5-510(a)(1), (2) (the "Section 14-10" in the reading-order text is the layout's "1-" / "4-10"), 6-5-530, 6-10-210, 6-10-230; gouging 10-4-60 with 10-1-20; business registration 6-1-160. Administrative citations (2-9-10: chapter 7 Articles 1 to 6, chapter 12, chapter 18; 2-9-30(c) notice and demand first; 2-9-20 "Responsible party means a person who is alleged to have violated the applicable sections"; 2-9-110 $150/$300/$500 in 12 months) are stated only in rows whose rules 2-9-10 lists. No row gives jail for a fine-only offense.
- **ADU row against C.R.S. 29-35-402 and 403 (the sections named for this round):** 402(16) ("'Municipality' means a home rule or statutory city or town, territorial charter city or town, or city and county"), (18)(b) ("Does not allow for accessory dwelling unit sizes between five hundred and seven hundred fifty square feet"), (18)(d) (rear setback "larger than the greater of: (I) The rear setback required for other accessory building types in the same zoning district; or (II) Five feet"), (21)(a) (population of 1,000 or more "as reported by the state demography office", within a metropolitan planning organization); 403(2)(b) (no owner-occupancy requirement, with the two residence-showing exceptions, (I)'s own exception for a unit built with a new main home), (2)(c) (no restrictive design or dimension standard), (3)(c) (may limit a unit to "no larger than the size of the principal dwelling unit"), (3)(g) (may regulate short-term rental of the ADU "or any other dwelling on the same lot"). Each is stated rightly except the sentence structure in finding 1. The "for the courts" list and the cautious course are sound; "appears to be one" stays (MPO membership not on disk).
- **Home grow, state paragraph:** 18-18-406(3)(a)(II)(A) and (3)(b) read as stated. (3)(a)(II)(B) (no violation of the 12-plant cap where a local law "expressly permits" more than 12, grown enclosed and locked within the local limit) isn't stated; it doesn't reach Centennial, whose 6-5-220 sets a ceiling of 30 rather than a permission and whose 6-5-540 says any apparent authorization of what state law prohibits means only "such action or activity is not prohibited by local law". The row's cautious course (the lower count) is right. No change.
- **No local offense is called identical to a state one;** no row says a local rule makes a state row untrue; no title names the place; no research or process words, rule numbers or row ids in any title or body (script scan plus reading, before and after the replacements below). Every row is inactive, ADDS, LANDLORD_EDUCATION, jurisdiction 0812815, NEEDS_REVIEW.

## FINDINGS

### 1. edu-accessory-dwelling-centennial: SERIOUS (the state's rear-setback bar reads as a permission)

Source, C.R.S. 29-35-403(2): a subject jurisdiction "shall not: ... (c) Apply a restrictive design or dimension standard to an accessory dwelling unit"; 29-35-402(18): a "'Restrictive design or dimension standard' means a standard in a local law that: ... (d) Requires a rear setback for an accessory dwelling unit that is larger than the greater of: (I) The rear setback required for other accessory building types in the same zoning district; or (II) Five feet". 403(3)(c): nothing prevents "restricting the size of an accessory dwelling unit so that it is no larger than the size of the principal dwelling unit".

The row says the state law means a city "also may not apply a dimension standard that doesn't allow units between 500 and 750 square feet, though it may limit a unit to the size of the main home, or require a rear setback for the unit larger than the one for other kinds of accessory buildings in the zone or 5 feet, whichever is greater". Round 2 inserted the rear-setback clause after "though it may", so on its plain reading the state law lets a city require the larger rear setback, the opposite of 402(18)(d) with 403(2)(c). The next sentence then calls the same setback question "for the courts", so the row contradicts itself. A statement of state law reversed is rated serious; the cautious course the row gives (stay within the city's limits unless the city approves otherwise) limits the harm, but a landlord reading the first sentence would think the city's setback is plainly lawful. The fix makes the setback clause a second thing the city "may not" do and fences the (3)(c) exception in parentheses.

Replace (edu-accessory-dwelling-centennial, bodyText):
> it also may not apply a dimension standard that doesn't allow units between 500 and 750 square feet, though it may limit a unit to the size of the main home, or require a rear setback for the unit larger than the one for other kinds of accessory buildings in the zone or 5 feet, whichever is greater, and it may not

with:
> it also may not apply a dimension standard that doesn't allow units between 500 and 750 square feet (though it may limit a unit to the size of the main home) or that requires a rear setback for the unit larger than the one for other kinds of accessory buildings in the zone or 5 feet, whichever is greater, and it may not

No notes or citation change: the round 2 notes and the C.R.S. 29-35-402/403 citation line already state (18)(d) as a bar.

### 2. edu-pet-limits-centennial: MINOR (the uncounted pets rest on a definition Ord. 2026-O-20 strikes)

Source, Ord. 2026-O-20 section 2 (page images, pp. 3-4): the "Pet" entry and "Nonregulated HOUSEHOLD pets shall be" are struck; the new entry reads "Regulated HOUSEHOLD pets shall include dogs (Canis familiaris) and cats (Felis catus). AND SHALL NOT INCLUDE animals that are typically kept indoors in a cage or container, including ...". Code 7-7-340(a)(1): "More than four (4) regulated pets more than four (4) months of age"; 7-7-340(b): "Nonregulated pets, as defined in this Code, are not subject to the numerical limitations set forth in this Section." The ordinance doesn't amend 7-7-340, so once it takes effect (b) points at a definition that no longer exists. The statement stays true under (a)(1) and the new definition, so the fix is the pinpoint and the wording ("aren't counted"), not the substance.

Replace (edu-pet-limits-centennial, bodyText):
> Other pets, such as fish or small caged animals, have no count limit (section 7-7-340(b)).

with:
> Other pets, such as fish or small caged animals, aren't counted toward these limits (sections 7-7-10, 7-7-340(a)(1), (b)).

Replace (edu-pet-limits-centennial, notes):
> so it may strike the nonregulated definition 7-7-340(b) refers to (strikethroughs don't survive in the text copy); the body's 'no count limit' holds either way, since 7-7-340(a)(1) counts only regulated pets (recheck when codified).

with:
> so it may strike the nonregulated definition 7-7-340(b) refers to (strikethroughs don't survive in the text copy); the body's 'no count limit' holds either way, since 7-7-340(a)(1) counts only regulated pets (recheck when codified). Round 3 (checker, 2026-12-05): the PDF's page images (pp. 3-4) show the strikes: the whole 'Pet' entry, with its regulated/nonregulated passage, is struck; a new 'HOUSEHOLD PET' entry is added; and the second set-out strikes 'Nonregulated HOUSEHOLD pets shall be', so the new entry reads 'Regulated HOUSEHOLD pets shall include dogs (Canis familiaris) and cats (Felis catus) ... AND SHALL NOT INCLUDE animals that are typically kept indoors in a cage or container'. Once in effect, 7-7-340(b)'s 'Nonregulated pets, as defined in this Code' has no definition left, but (a)(1) still counts only regulated pets, now defined to exclude caged indoor animals; the body cites 7-7-10 and 340(a)(1) with (b).

Replace (citations-local-CO.csv, `edu-pet-limits-centennial` Centennial Ordinance No. 2026-O-20 line, notes):
> amends 7-7-170(a), 7-7-350(f)-(i) and others; 7-7-340 not amended.

with:
> amends 7-7-170(a), 7-7-350(f)-(i) and others; 7-7-340 not amended. Its 7-7-10 (page images, pp. 3-4) strikes the 'Pet' entry and 'Nonregulated HOUSEHOLD pets shall be', leaving 7-7-340(b)'s term undefined; regulated household pets (dogs and cats) 'SHALL NOT INCLUDE' caged indoor animals (round 3).

### 3. edu-weeds-centennial: MINOR (the once-a-year notice is per person, not per property)

Source, 7-6-40(d): "The City will serve such a notice on the same violator only once during any calendar year. Thereafter, in the event of a subsequent violation by the same person within the same calendar year, the City will cut the weeds ... without serving an additional notice on the violator." 7-6-50(b): "Upon any subsequent violation by the same person within the same calendar year, the City may cut ... without any further notice." The row's "Notice is given only once a calendar year" drops "the same violator", which matters at a rental: a new tenant, or the owner after a notice to the tenant, is a different person, and the code gives that person a notice of their own.

Replace (edu-weeds-centennial, bodyText):
> - **Once a year.** Notice is given only once a calendar year; after that, the city may cut again without notice (section 7-6-40(d)).

with:
> - **Once a year.** The city serves notice on the same person only once a calendar year; if that person lets the weeds grow again that year, the city may cut again without notice (sections 7-6-40(d), 7-6-50(b)).

(The citation line "§§ 7-6-10 to 7-6-50" already covers 7-6-50(b).)

### 4. edu-trash-containers-centennial: MINOR (a missing comma in the fine list)

Round 2's replacement reads "at least $250 for a first finding $400 for a second within 12 months", which runs two amounts together.

Replace (edu-trash-containers-centennial, bodyText):
> at least $250 for a first finding $400 for a second within 12 months

with:
> at least $250 for a first finding, $400 for a second within 12 months

### 5. edu-smoking-public-places-centennial: MINOR (a text-extraction join inside a quotation)

Source, 10-6-20(a)(16) on the layout page: "... buildings, condominiums, and other multiple-" at a line end, then "unit residential facilities;". The row quotes "multipleunit", and the notes say "as printed"; the printed page has a hyphen, and the same list in Colorado's Clean Indoor Air Act reads "other multiple-unit residential facilities" (C.R.S. 25-14-204(1)(p)). A quotation should not carry a non-word the page doesn't print.

Replace (edu-smoking-public-places-centennial, bodyText):
> other multipleunit residential facilities

with:
> other multiple-unit residential facilities

Replace (edu-smoking-public-places-centennial, notes):
> 10-6-20(a)(16) 'multipleunit' as printed.

with:
> 10-6-20(a)(16) prints 'multiple-' at a line end before 'unit'; round 3 (checker, 2026-12-05): quoted as 'multiple-unit', the wording of the state's own list (C.R.S. 25-14-204(1)(p), 'other multiple-unit residential facilities'), since 'multipleunit' was a text-extraction join.

### 6. Notes in all 14 rows: MINOR (a stale lead)

Every Centennial row's basis ends its ordinance sentence "2026-O-14 to 2026-O-16 not listed (lead for a Chrome read of Municode's adopted-not-yet-codified list)." That read was done on 2026-12-05 (`municode-chrome-2026-12-05/README.txt`; decision log, "Centennial: Municode read in Chrome"): codified through 2026-O-13, nothing later on Municode, and the one listed item (2025-O-05) already codified. The same replacement in each (checked by script: once in each row's notes):

Replace (edu-short-term-rental-centennial, notes):
> 2026-O-14 to 2026-O-16 not listed (lead for a Chrome read of Municode's adopted-not-yet-codified list).

with:
> 2026-O-14 to 2026-O-16 not listed; Municode's adopted-not-yet-codified list read in Taylor's Chrome 2026-12-05 (municode-chrome-2026-12-05/README.txt): codified through 2026-O-13, nothing later on Municode, the one listed item (2025-O-05) already codified; 2026-O-14 to 2026-O-16 can be checked only from the city's own records.

Replace (edu-lodging-tax-centennial, notes):
> 2026-O-14 to 2026-O-16 not listed (lead for a Chrome read of Municode's adopted-not-yet-codified list).

with:
> 2026-O-14 to 2026-O-16 not listed; Municode's adopted-not-yet-codified list read in Taylor's Chrome 2026-12-05 (municode-chrome-2026-12-05/README.txt): codified through 2026-O-13, nothing later on Municode, the one listed item (2025-O-05) already codified; 2026-O-14 to 2026-O-16 can be checked only from the city's own records.

Replace (edu-property-maintenance-code-centennial, notes):
> 2026-O-14 to 2026-O-16 not listed (lead for a Chrome read of Municode's adopted-not-yet-codified list).

with:
> 2026-O-14 to 2026-O-16 not listed; Municode's adopted-not-yet-codified list read in Taylor's Chrome 2026-12-05 (municode-chrome-2026-12-05/README.txt): codified through 2026-O-13, nothing later on Municode, the one listed item (2025-O-05) already codified; 2026-O-14 to 2026-O-16 can be checked only from the city's own records.

Replace (edu-nuisance-centennial, notes):
> 2026-O-14 to 2026-O-16 not listed (lead for a Chrome read of Municode's adopted-not-yet-codified list).

with:
> 2026-O-14 to 2026-O-16 not listed; Municode's adopted-not-yet-codified list read in Taylor's Chrome 2026-12-05 (municode-chrome-2026-12-05/README.txt): codified through 2026-O-13, nothing later on Municode, the one listed item (2025-O-05) already codified; 2026-O-14 to 2026-O-16 can be checked only from the city's own records.

Replace (edu-weeds-centennial, notes):
> 2026-O-14 to 2026-O-16 not listed (lead for a Chrome read of Municode's adopted-not-yet-codified list).

with:
> 2026-O-14 to 2026-O-16 not listed; Municode's adopted-not-yet-codified list read in Taylor's Chrome 2026-12-05 (municode-chrome-2026-12-05/README.txt): codified through 2026-O-13, nothing later on Municode, the one listed item (2025-O-05) already codified; 2026-O-14 to 2026-O-16 can be checked only from the city's own records.

Replace (edu-trash-containers-centennial, notes):
> 2026-O-14 to 2026-O-16 not listed (lead for a Chrome read of Municode's adopted-not-yet-codified list).

with:
> 2026-O-14 to 2026-O-16 not listed; Municode's adopted-not-yet-codified list read in Taylor's Chrome 2026-12-05 (municode-chrome-2026-12-05/README.txt): codified through 2026-O-13, nothing later on Municode, the one listed item (2025-O-05) already codified; 2026-O-14 to 2026-O-16 can be checked only from the city's own records.

Replace (edu-sidewalk-snow-centennial, notes):
> 2026-O-14 to 2026-O-16 not listed (lead for a Chrome read of Municode's adopted-not-yet-codified list).

with:
> 2026-O-14 to 2026-O-16 not listed; Municode's adopted-not-yet-codified list read in Taylor's Chrome 2026-12-05 (municode-chrome-2026-12-05/README.txt): codified through 2026-O-13, nothing later on Municode, the one listed item (2025-O-05) already codified; 2026-O-14 to 2026-O-16 can be checked only from the city's own records.

Replace (edu-pet-limits-centennial, notes):
> 2026-O-14 to 2026-O-16 not listed (lead for a Chrome read of Municode's adopted-not-yet-codified list).

with:
> 2026-O-14 to 2026-O-16 not listed; Municode's adopted-not-yet-codified list read in Taylor's Chrome 2026-12-05 (municode-chrome-2026-12-05/README.txt): codified through 2026-O-13, nothing later on Municode, the one listed item (2025-O-05) already codified; 2026-O-14 to 2026-O-16 can be checked only from the city's own records.

Replace (edu-vehicles-parking-centennial, notes):
> 2026-O-14 to 2026-O-16 not listed (lead for a Chrome read of Municode's adopted-not-yet-codified list).

with:
> 2026-O-14 to 2026-O-16 not listed; Municode's adopted-not-yet-codified list read in Taylor's Chrome 2026-12-05 (municode-chrome-2026-12-05/README.txt): codified through 2026-O-13, nothing later on Municode, the one listed item (2025-O-05) already codified; 2026-O-14 to 2026-O-16 can be checked only from the city's own records.

Replace (edu-accessory-dwelling-centennial, notes):
> 2026-O-14 to 2026-O-16 not listed (lead for a Chrome read of Municode's adopted-not-yet-codified list).

with:
> 2026-O-14 to 2026-O-16 not listed; Municode's adopted-not-yet-codified list read in Taylor's Chrome 2026-12-05 (municode-chrome-2026-12-05/README.txt): codified through 2026-O-13, nothing later on Municode, the one listed item (2025-O-05) already codified; 2026-O-14 to 2026-O-16 can be checked only from the city's own records.

Replace (edu-smoking-public-places-centennial, notes):
> 2026-O-14 to 2026-O-16 not listed (lead for a Chrome read of Municode's adopted-not-yet-codified list).

with:
> 2026-O-14 to 2026-O-16 not listed; Municode's adopted-not-yet-codified list read in Taylor's Chrome 2026-12-05 (municode-chrome-2026-12-05/README.txt): codified through 2026-O-13, nothing later on Municode, the one listed item (2025-O-05) already codified; 2026-O-14 to 2026-O-16 can be checked only from the city's own records.

Replace (edu-home-grow-centennial, notes):
> 2026-O-14 to 2026-O-16 not listed (lead for a Chrome read of Municode's adopted-not-yet-codified list).

with:
> 2026-O-14 to 2026-O-16 not listed; Municode's adopted-not-yet-codified list read in Taylor's Chrome 2026-12-05 (municode-chrome-2026-12-05/README.txt): codified through 2026-O-13, nothing later on Municode, the one listed item (2025-O-05) already codified; 2026-O-14 to 2026-O-16 can be checked only from the city's own records.

Replace (edu-emergency-price-gouging-centennial, notes):
> 2026-O-14 to 2026-O-16 not listed (lead for a Chrome read of Municode's adopted-not-yet-codified list).

with:
> 2026-O-14 to 2026-O-16 not listed; Municode's adopted-not-yet-codified list read in Taylor's Chrome 2026-12-05 (municode-chrome-2026-12-05/README.txt): codified through 2026-O-13, nothing later on Municode, the one listed item (2025-O-05) already codified; 2026-O-14 to 2026-O-16 can be checked only from the city's own records.

Replace (edu-business-registration-centennial, notes):
> 2026-O-14 to 2026-O-16 not listed (lead for a Chrome read of Municode's adopted-not-yet-codified list).

with:
> 2026-O-14 to 2026-O-16 not listed; Municode's adopted-not-yet-codified list read in Taylor's Chrome 2026-12-05 (municode-chrome-2026-12-05/README.txt): codified through 2026-O-13, nothing later on Municode, the one listed item (2025-O-05) already codified; 2026-O-14 to 2026-O-16 can be checked only from the city's own records.

## OK rows (body checked; no change to the body)

`edu-short-term-rental-centennial`, `edu-lodging-tax-centennial`, `edu-property-maintenance-code-centennial`, `edu-nuisance-centennial`, `edu-sidewalk-snow-centennial`, `edu-vehicles-parking-centennial`, `edu-home-grow-centennial`, `edu-emergency-price-gouging-centennial`, `edu-business-registration-centennial` (each gets finding 6's notes line only).

Leads unchanged, no row rests on them: Ord. 2026-O-22 (Midtown overlay rezoning, second reading December 8, 2026); 2026-O-14 to 2026-O-16 (city records only); the signed text of 2026-O-20 (the posted copy's certificate reads "APPROVED WITH AMENDMENTS, IF ANY"; recheck the pet row when codified); RS, RA and RU rear setbacks.

## For Claude Code's rule 80 reads (every row and citation line changed or proposed)

Rows, bodyText:
- `edu-accessory-dwelling-centennial` (finding 1; SERIOUS): read C.R.S. 29-35-402(18)(d), 29-35-403(2)(c), (3)(c) in `crs2026-title-29.txt`.
- `edu-pet-limits-centennial` (finding 2): read Ord. 2026-O-20 pages 3 and 4 **as page images** (`site-2026-12-05/ord-2026-O-20.pdf`; the text copy drops the strikes) and code 7-7-340(a)(1), (b).
- `edu-weeds-centennial` (finding 3): read 7-6-40(d), 7-6-50(b).
- `edu-trash-containers-centennial` (finding 4): punctuation only.
- `edu-smoking-public-places-centennial` (finding 5): read 10-6-20(a)(16) on the layout page and C.R.S. 25-14-204(1)(p) (`crs2026-title-25.txt`).

Rows, notes:
- `edu-pet-limits-centennial` (finding 2), `edu-smoking-public-places-centennial` (finding 5).
- All 14 rows (finding 6): `edu-short-term-rental-centennial`, `edu-lodging-tax-centennial`, `edu-property-maintenance-code-centennial`, `edu-nuisance-centennial`, `edu-weeds-centennial`, `edu-trash-containers-centennial`, `edu-sidewalk-snow-centennial`, `edu-pet-limits-centennial`, `edu-vehicles-parking-centennial`, `edu-accessory-dwelling-centennial`, `edu-smoking-public-places-centennial`, `edu-home-grow-centennial`, `edu-emergency-price-gouging-centennial`, `edu-business-registration-centennial`; source: `municode-chrome-2026-12-05/README.txt`.

Citation lines (`citations-local-CO.csv`):
- `edu-pet-limits-centennial`, Centennial Ordinance No. 2026-O-20 line: notes (finding 2).

No new citation rows.
