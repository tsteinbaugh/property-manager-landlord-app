# Independent check, round 2 (SOP rule 80): 3 Eagle County rows, 2026-12-08

Checker: a fresh agent that drafted none of the rows and did not check round 1. Read only: nothing fetched, no git writes, no CSV edits. I read the rows and the sources, then the round 1 report and the applied edits, and rechecked each edit against the text.

Sources, all from disk:
- Eagle County corpus (`~/local-corpus-build/CO/eagle-county/`): Building Resolution as amended October 28, 2025 (`raw/Eagle-County-Building-Resolution-October-28-2025-1-.pdf`), on my own pdftoppm renderings of PDF pp. 25, 26, 31, 40, 49, 50, 54, 76, and my own `pdftotext -layout` of the whole file (table of contents, 1.6, 1.8, 1.9 IMC 901.5, 1.12 headings, C202 and R202 definitions, R401.3, 1.21.5's end and 1.21.6 on p. 77). Ordinance 07-001 (`raw/Adopted-Bear-Ordinance.pdf`) on my own renderings of pp. 1-5 and 7, plus my own fresh 300 dpi tesseract OCR of all 7 pages (used only for the quote check). Ordinance 2022-01 read whole in its text layer. County pages (`raw/air-quality-tobacco.html`, `code-enforcement.html`, `ordinances.html`, `ecg-bldg-resolutions.html`, `building.html`), converted to text by my own script.
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`): 18-1.3-503(1), (1.5), (1.6); 25-14-203(7), 25-14-204(1)(p), (ff), 25-14-205(1)(a), 25-14-208(1) to (4); 30-15-401(2)(a) to (d) (opening); 30-15-402(1), (2); 30-28-201(1) to (3).
- VERIFIED rows compared (in `local-clauses-CO.csv`): Larimer County `edu-primary-heat-larimer-county` (30-28-209 paragraph), El Paso County `edu-rubbish-el-paso-county` (30-15-402 sentence), Wheat Ridge, Fort Collins and Greeley smoking rows; the library's `smoking-policy` clause (`lease-clause-library/clauses/shared.csv`), whose text covers "porches, balconies".
- **Quote check:** my own script (`/tmp/claude-1000/s/247620952700/scratchpad/eagle-r2/tools/qc.py`, `python3 -I`, the rows CSV, a negatives file and the source texts as arguments; case, punctuation and spacing normalized to letters and digits) checked every double-quoted passage in the 3 rows' titles, bodies and notes and every single-quoted passage in the notes: 54 found, 9 not found, all 9 not source quotations (the rows' own phrases 'No unvented room heaters' twice, 'A lease can still ban smoking', 'not inside its towns'; round 1's 'is not a designation'; four link names, '07-001.pdf' and 'Bear-proofContainers.pdf' found in `raw/code-enforcement.html`, 'Adopted Bear Ordinance.pdf' in `raw/ordinances.html`, 'SmokingOrdFinal.pdf' in `raw/air-quality-tobacco.html`). 7 planted negatives ("amended to delete Prohibited Locations number 3 and number 4", "Combustion equipment shall be permitted to be installed to replace electric equipment", "a unitary air conditioner or condensing unit serving an unheated space", "an Electrification Retrofit Bid may be obtained", 30-15-401(2)(a)(I) with "to every incorporated town", 18-1.3-503 with "five hundred dollars, imprisonment for not more than ten days", "members of the residents assemble") were all reported missing. Every old text below occurs exactly once across the 3 rows' titles, bodies and notes (checked by script).
- **Parse check:** `local-clauses-CO.csv` 468 records (header included), every one 20 fields, LF only (no CR); `citations-local-CO.csv` 1,824 lines, every one 10 fields, CRLF throughout (1,824 CRLF, 1,824 LF). The 16 Eagle citation lines are 1809-1824.
- **Process words:** a script scan of the 3 titles and bodies (Chrome, PDF, research, lead, unread, citation, SOP, rule numbers, checker, drafter, statuses, row, corpus, page image, text layer, OCR, fetched, searched, round, contact or ask the county, enCodePlus, shell) found nothing. No row says a state row is untrue; each only adds.

**Result: 0 serious, 3 minor (heater 2, wildlife 1, smoking 0). Not a clean round.**

## Round 1's edits, rechecked

- **Heater, "two exceptions":** right. IFGC 303.3 "is amended to delete Exceptions number 3 and number 4" (p. 31). The IRC section is headed "Section G2406.2 (303.3) Prohibited Locations" and "is amended to delete Items 3 and 4" (pp. 25-26); the resolution calls them "Items", not exceptions, but the heading pairs the section with IFGC 303.3, and the 2021 base code wasn't saved, so describing both pairs alike as exceptions rests on that pairing. That is a fair reading and the notes record what the resolution prints; no edit.
- **Heater, M1801.1 basis:** right. M1801.1 "is amended to read as follows: Fuel-burning appliances shall be vented to the outdoors in accordance with their listing and label and manufacturer's installation instructions. Venting systems shall consist of approved chimneys or vents, or venting assemblies that are integral parts of labeled appliances. Gas-fired appliances shall be vented in accordance with Chapter 24." (p. 25, image); the printed rule has no exception. The sentence doesn't claim the separate list of equipment not required to be vented is gone (the same bullet says one item was deleted from it), so it isn't wider than the source.
- **Heater, replacement bullet:** right on every point but one wording (finding 1). R202 "COMBUSTION EQUIPMENT: Any equipment or appliances used for space heating, cooling, water heating (including pools and spas), cooking, clothes drying or lighting that uses natural gas, propane, other fuel gas, or fuel oil." (p. 49); R501.8, R501.9 and R501.10 (p. 54, image) match the row, including the unitary air conditioner or condensing unit case the applier added ("or when a unitary air conditioner or condensing unit serving a heated space is replaced with another unitary air conditioner or condensing unit"); stating it was correct, since leaving it out would narrow the rule. C501.8 and C503.3.3 (p. 40, image) are word for word the residential rules with "Electrification Retrofit Feasibility Report is required"; C202 has the same combustion equipment definition, so "the same rule against replacing electric equipment" holds. Section numbers 1.12.1 (commercial) and 1.12.2 (residential) match the table of contents and headings. The R401.3 note matches p. 50 ("remainder of section unchanged"; "gas-fired unvented room heater").
- **Wildlife, town reach:** right. 30-15-401(2)(a)(I): "the ordinances described in subsection (1) of this section shall apply throughout the unincorporated area of the county including public and state lands and to any incorporated town or city that elects by ordinance or resolution to have the provisions thereof apply." The row's "it doesn't reach inside a town unless the town has chosen, by ordinance or resolution, to apply it" says the same. The notes' (2)(a)(II) wording ("exclusively within which", by resolution after a public hearing) matches the statute, and "isn't written as" a designation is no wider than the ordinance (section 7 sets deadlines, Exhibit A lists areas "Pursuant to Paragraph 7"). The testing ("meet the standards of testing by the Living With Wildlife Foundation", 3.D, 3.E, 3.G), lure ("in a manner which would constitute a lure, attraction, or enticement", 4.A) and abatement means (10.B) edits match the page images. One residual widening in the 10.B sentence (finding 3).
- **Smoking, state-law sentence:** right, and the reused phrases match the VERIFIED wording word for word: "with an entryway of at least 25 feet outside a building's front or main doorway" and "unless used for child care or day care" (Wheat Ridge), "and their entryways" (Fort Collins: "the common areas of multiple-unit residential buildings and their entryways"). Against the statute: 25-14-203(7) sets a radius that "must be at least twenty-five feet" unless 25-14-207(2)(a)(II)(B) or (C) applies, 25 feet if the local authority hasn't acted; 204(1)(p) "Restrooms, lobbies, hallways, and other common areas in public and private buildings, condominiums, and other multiple-unit residential facilities"; (ff) "The entryways of all buildings and facilities listed in subsections (1)(a) to (1)(ee)"; 205(1)(a) "Private homes, private residences, and private automobiles; except that this part 2 shall apply if any such home, residence, or vehicle is being used for child care or day care". The row's narrowing to residential buildings is no wider than the statute.
- **Smoking, doubts for the courts:** right. The balcony doubt's cautious course is the VERIFIED Greeley sentence word for word ("The cautious course in an apartment building is a smoke-free lease for those homes"), with "is for the courts"; it suffices here because the library's smoking clause reaches "porches, balconies". The pool and playground doubt quotes 2.B's "members of the general public" (the definition reads "where members of the general public assemble either to engage in physical exercise, participate in athletic competition, or witness sports or other events") and gives a cautious course no wider than the doubt. The 9.D restatement matches ("Any owner, manager, operator or employee of any establishment regulated by this Ordinance shall inform persons violating the Colorado Clean Indoor Air Act or this Ordinance of the appropriate provisions thereof and request their compliance"), and the "establishment" doubt follows the VERIFIED Fort Collins pattern. Penalties: 11.C and 18-1.3-503(1.5) ("a fine of not more than three hundred dollars, imprisonment for not more than ten days in a county jail, or both"), 11.D (civil infraction, up to $100), both 11.E's and 11.F match. Sections 3 and 16 say only unincorporated; dropping "not inside its towns" is right.
- **Reused penalty wording:** the heater row's 30-28-209 paragraph is the VERIFIED Larimer County text word for word (1,148 characters, by script); the wildlife row's 30-15-402 sentence is the VERIFIED El Paso County sentence word for word (by script), and 30-15-402(1), (2)(a) match the 2026 C.R.S.

## Rows

### edu-unvented-heaters-eagle-county: MINOR (bid definition's article; 1.21.3's condition)

**Minor 1.** The bid definition says "the cost of replacing the fuel-burning equipment". R202 defines the bid as "a contractor bid showing the cost of replacing combustion equipment with an electric heat pump-based system" (p. 49), with no article. The row's "the" points back to the equipment just replaced, which in the air conditioner or condensing unit case the same sentence adds isn't fuel-burning, so the sentence reads oddly there and says a little more than the definition.

Replace (edu-unvented-heaters-eagle-county, bodyText):
> showing the cost of replacing the fuel-burning equipment with

with:
> showing the cost of replacing fuel-burning equipment with

**Minor 2.** The penalty paragraph says "After the Building Official's written notice to correct a violation within ten calendar days, the county may ask the Sheriff to issue a summons". 1.21.3 (p. 76, image) allows the request only "Where the violator fails to correct the violation within the ten (10) day period"; the row drops that condition.

Replace (edu-unvented-heaters-eagle-county, bodyText):
> After the Building Official's written notice to correct a violation within ten calendar days, the county may ask the Sheriff to issue a summons

with:
> If a violation isn't corrected within ten calendar days after the Building Official's written notice to correct it, the county may ask the Sheriff to issue a summons

### edu-wildlife-trash-eagle-county: MINOR (abatement costs)

**Minor 3.** 10.B (p. 5, image): "the County may take action to recover the costs of the nuisance abatement". The row's "the county may recover its abatement costs" states a right to the costs, wider than a right to take action for them.

Replace (edu-wildlife-trash-eagle-county, bodyText):
> and the county may recover its abatement costs

with:
> and the county may take action to recover its abatement costs

### edu-smoking-public-places-eagle-county: OK

Everything stated matches Ordinance 2022-01 and the 2026 C.R.S. (above). The title's "Public Places and 25 Feet Around Them" is a fair short form of sections 4 to 7.

## Citations

All 16 lines (1809-1824) parse to 10 fields. Line 1815 (§§ 1.12.1, 1.12.2, IECC R202, R401.3, R501.8 to R501.10, C501.8, C503.3.3; pp. 40, 49, 50, 54), line 1821 (30-15-401(2)(a)) and line 1824 (25-14-203(7), 204(1)(p), (ff), 205(1)(a), 208(3), 18-1.3-503(1.5)) match what the rows now rely on; the page numbers on lines 1811 (pp. 30, 31, 32) and 1813 (pp. 33, 34) agree with the table of contents. No citation edit proposed.

## For the log (not findings)

- Exhibit A lists "West Vail" among the areas; whether West Vail lies inside the Town of Vail isn't settled by any saved source. The row states the list as the ordinance printed it and says separately that the ordinance doesn't reach inside a town unless the town elects, so no edit; a later reader of the replacement ordinance could confirm.
- The heater row's notes say "read in the text layer (pp. 77)"; "p. 77" would be tidier (cosmetic, notes only).
- Commercial provisions also add C501.7 (thermostatic controls on replacing or expanding a heating or cooling system, p. 40); the row's commercial sentence doesn't claim the thermostat rule for those buildings, so it isn't narrowed in a misleading way, and it could be added with the next edit if wanted.
