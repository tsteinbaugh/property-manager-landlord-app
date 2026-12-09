# Independent check, round 1 (SOP rule 80): 3 Eagle County rows, 2026-12-08

Checker: a fresh agent that drafted none of the rows. Read only: no CSV edits, nothing fetched, no git. Sources, all from disk:
- Eagle County corpus (`~/local-corpus-build/CO/eagle-county/`): SOURCES.txt, fetch-log.tsv (68 lines: 66 at 200, the two 404s logged once each after `tools/fetch.sh`'s three tries; 59 eaglecounty.us, 9 enCodePlus), `tools/fetch.sh` (plain curl, no changed user agent). Building Resolution as amended October 28, 2025 (`raw/Eagle-County-Building-Resolution-October-28-2025-1-.pdf`), read on my own pdftoppm renderings of PDF pp. 2 (table of contents), 5, 25, 26, 29, 30, 31, 32, 33, 34, 40, 49, 50, 54, 76, 77, and in the text layer for 1.2 to 1.4, 1.5 (opening), 1.6 (R101, R102.7, R305.1.2, R313, R314, R315), 1.8 to 1.15, 1.12.1 (C202, C501.6 to C503.3.4), 1.12.2 (R202, R401.3, R404.4, R501.7 to R501.10, Appendix RE scope), 1.16.2, 1.21 whole, 1.22 to 1.25 and Table 1. Ordinance 07-001 read whole on my own renderings of all 7 pages. Ordinance 2022-01 read whole in the text layer (good). Ordinance 19-01 in the drafter's OCR (all sections and the certification; Exhibit A's table is garbled in OCR, not needed for the no-row call). County pages (my own HTML-to-text of `raw/*.html`): code enforcement, ordinances, building, prior building resolutions, air quality and tobacco, environmental health FAQs, OWTS, planning FAQs, housing rentals, zoning; the code enforcement flyer.
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`): 18-1.3-503 whole; 25-14-203(7), 25-14-204 whole, 25-14-205(1), 25-14-208 whole, 25-14-208.5(1); 30-15-401(1) (outline, (1)(a)(I)), (1.5), (2)(a) to (d); 30-15-402 whole; 30-28-201(1) to (3).
- Parent rows in `lease-clause-library/clauses/` (the CSV is now split; `CO.csv`, `shared.csv`): `edu-heating-duty-co`, `edu-no-recycling-notice-rule-co`, `smoking-policy`, and `edu-smoke-drift-waiver-co` (all VERIFIED). Sibling VERIFIED local rows compared: Larimer and Garfield heater rows, El Paso County rubbish and weeds rows, the twelve VERIFIED local smoking rows (Fort Collins, Thornton, Wheat Ridge, Loveland and Greeley for the state entryway rule and the balcony doubt).
- **Quote check:** my own script (`/tmp/claude-1000/s/247620952700/scratchpad/eagle-r1/tools/qc.py`, `python3 -I`, CSV, negatives file and source texts as arguments; case, punctuation and spacing normalized to letters and digits) found all 7 double-quoted passages in the 3 rows' bodies ("Entire section is hereby deleted.", the M1801.1 sentence, the R1004.1 sentence, "Premises", the 3.A phrase, "Person", the section 7 passage) and every single-quoted source quotation in the notes; the other "missing" hits were spans between apostrophes ("doesn't", "county's"), not quotations, plus two link names ('Bear-proofContainers.pdf', 'Adopted Bear Ordinance.pdf') confirmed in `raw/code-enforcement.html` and `raw/ordinances.html`. Every quoted passage was also read on a page image (Building Resolution pp. 25, 26, 32; Ordinance 07-001 p. 2; Ordinance 2022-01 p. 4 per the drafter, text layer good). 7 planted negatives ("Unvented room heaters are permitted", R1004.1 with "EPA certified", "within 48 hours after the damage is discovered", "five o'clock (5:00) a.m.", "within fifteen (15) feet outside of an entrance", section 14 with "including the towns", "owned, occupied, or leased by a tenant") all reported missing. Every old text below occurs exactly once in its row and field (checked by script, `tools/edits.py`).
- **Parse check:** `local-clauses-CO.csv` 468 records, every one 20 fields (LF throughout); `citations-local-CO.csv` 1,822 lines, every one 10 fields (CRLF throughout); the 14 Eagle lines (1809-1822) parse to 10.

**Result: 1 serious, 12 minor (every row has at least one: heater 1 serious and 3 minor, wildlife 4 minor, smoking 5 minor), plus notes edits on all three rows, 2 new citation lines and 3 citation line edits.**

- **Form:** all three rows are jurisdiction 08037, ADDS, inactive, NEEDS_REVIEW, LANDLORD_EDUCATION, with the parents the drafter names (the same parents as the VERIFIED Garfield heater, Boulder bear-container and Broomfield smoking rows). A script scan of titles and bodies for process words (Chrome, PDF, research, lead, unread, citation, SOP, rule numbers, checker, drafter, statuses, row, corpus, page image, text layer, OCR, fetched, searched, contact or ask the county) found nothing. No row says a state row is untrue; each only adds.
- **Penalties:** the heater row's 30-28-209 paragraph is the VERIFIED Larimer County text word for word (by script); the wildlife row's 30-15-402 sentence is the VERIFIED El Paso County sentence word for word (by script). 30-15-402(1), (2)(a) confirmed in the 2026 C.R.S. The El Paso rows' 30-15-401(2)(d) civil-penalty sentence is rightly left out: (2)(d) reaches only ordinances under (1)(a)(I), (I.5), (V)(A) and (1)(q), and Ordinance 07-001 regulates containers and feeding, not removal. The Building Resolution's own penalties (1.21.1, 1.21.3 to 1.21.6) match the row on the page images (p. 76) and text layer (p. 77); 1.21.5's "Section 3.19.2" is stale as the notes say, and stating 1.21.5 as in addition to the civil infraction is the natural reading. The smoking row's state-law penalty is right: 25-14-208(3) makes a violation a petty offense, and 18-1.3-503(1.5) sets up to $300, up to 10 days in a county jail, or both; 25-14-208.5 (signage at tobacco businesses) doesn't touch it.
- **Unincorporated only:** heater row: 30-28-201(1) and the county's prior-versions page ("apply to unincorporated Eagle County"; town resolutions from the towns) support it; the communities named are the flyer's. Smoking row: sections 3 and 16 say unincorporated; but the county's air quality page says the ordinance "is in effect for unincorporated Eagle County and the town of Avon" (a paragraph opening "Since March 2006", likely from Ordinance 06-01's time), so "not inside its towns" goes past what the sources settle (below). Wildlife row: 30-15-401(2)(a)(I) makes an ordinance under subsection (1) apply throughout the unincorporated county "and to any incorporated town or city that elects by ordinance or resolution to have the provisions thereof apply", so "not inside the towns" is too flat, and the notes' "reaches only unincorporated areas" needs the same fix (below).
- **Question 1 (heater):** (a) The deleted model-code items need not be named: the 2021 base codes aren't saved, and naming them from memory would be a secondary source. (b) But the row describes two of them wrongly. IFGC 303.3 is amended "to delete Exceptions number 3 and number 4" (p. 31), and IRC G2406.2 is printed with its IFGC counterpart "(303.3)" and amended "to delete Items 3 and 4" (pp. 25-26), so in both codes the deleted items are exceptions to the prohibited-locations rule. The row's "two items from each code's list of prohibited locations for appliances" says the county took two places off the prohibited list, the opposite of what deleting exceptions does (serious, below). The "equipment not required to be vented" items are described rightly (deleting from that list narrows it). (c) "No unvented room heaters" is supported for one- and two-family dwellings and townhouses by the amended M1801.1, which the resolution prints whole ("is amended to read as follows") with no exception for unvented appliances, together with G2445's deletion; for buildings under the IFGC it rests on 621's deletion and the list and exception deletions, whose base text isn't saved. One tension the notes should record: the IECC's amended R401.3 item 1 (p. 50, "remainder of section unchanged") still has the energy certificate say "gas-fired unvented room heater" where one is installed in a residence; that is a labeling rule, not a permission, and doesn't overturn the deletions. The bullet's heading can stand with the basis stated (below); the advice "Don't supply or allow" is a cautious course and is fine. (d) The IFGC heading is on PDF p. 30, not p. 29 (29 is the table of contents' page number), and the IMC heading (p. 33) also says "2015 EDITION"; the table of contents (p. 2) titles both "2021 ... AMENDMENTS" and 1.2 adopts the 2021 editions, so following 1.2 is right; notes and citation notes need the IMC and page fixes. (e) The penalty paragraph matches 1.21.1, 1.21.3 to 1.21.6.
- **Heater row, a miss in the same resolution:** the energy code amendments set rules for replacing heating equipment in existing homes that a landlord meets whenever a furnace, boiler or heater is replaced: "Combustion equipment shall not be permitted to be installed to replace electric equipment" (R501.9, p. 54; combustion equipment is any space heating, cooling, water heating, cooking, clothes drying or lighting equipment using natural gas, propane, other fuel gas or fuel oil, R202, p. 49); where a gas-fired warm-air furnace is replaced with another, "an Electrification Retrofit Bid shall be obtained and submitted" (R501.10, p. 54; a contractor bid showing the cost of an electric heat pump-based system, R202); replacing or expanding a heating or cooling system must meet the programmable thermostat rule (R501.8, p. 54); the commercial provisions have the same replacement bar and an Electrification Retrofit Feasibility Report (C501.8, C503.3.3, p. 40). The row's closing advice to get a permit "when you add or replace a heater" is supported by the code enforcement page ("Replacing exterior windows and doors, furnaces, installing a wood stove ... require a permit"). Proposed as a new bullet (minor, below).
- **Question 2 (wildlife):** (a) Section 5 versus section 7: section 5 (p. 3) has no area limit; section 7 makes the Exhibit A areas "employ WPRCs, WPDEs, or WRRCs pursuant to the schedule set forth in that Exhibit" and has the Board add areas each year; section 14 says the ordinance applies "throughout all of Eagle County all year round"; the code enforcement page reads the ordinance as requiring "residents and businesses in unincorporated areas" to have the containers. Exhibit A is not a designation under 30-15-401(2)(a)(II) (that needs a separate resolution with a rational basis and a hearing). The strongest reading is that section 5 applies throughout the unincorporated county and Exhibit A set phase-in dates; calling the reach outside the listed areas for the courts with the cautious course of using the containers anywhere comes to the same practice and is acceptable. Exhibit A's "Unless otherwise noted, these areas refer to residential and commercial development south of Interstate 70" isn't in the row; the row's list doesn't depend on it, so no edit. (b) "The two kinds of container" for the IGBC 90-minute test is right: 3.D (WPRC) and 3.G (WRRC) each require IGBC approval, and 3.E (WPDE) names only the Living With Wildlife Foundation (p. 2). The 3.G address requirement is on p. 3 (all three kinds have it, as the row says). (c) "tested by the Living With Wildlife Foundation" is a little wider than "meet the standards of testing by the Living With Wildlife Foundation" (minor, below). (d) Still in force: listed on the ordinances page as "Wildlife Ordinance (2007-001)"; the code enforcement page says it "is in the process of being updated"; no repeal found; treating it as current with a LEAD line for the replacement is right. (e) Section 4.A's "in a manner which would constitute a lure, attraction, or enticement" is an objective test; the row's "in a way that lures wildlife" reads as needing actual luring (minor). (f) 10.B lets the county abate "by restraining order, preliminary and permanent injunction, or other means provided for by law"; the row's "by court order" is narrower (minor). (g) Section 9 and 11 summaries, the fine schedule and the first-fine excuse match p. 4-5.
- **Question 3 (smoking):** (a) The perimeter reading: 25-14-204(1)(p) makes the "Restrooms, lobbies, hallways, and other common areas in public and private buildings, condominiums, and other multiple-unit residential facilities" indoor areas where smoking isn't permitted, and section 2.A's "Enclosed Area" covers them, so section 7 does reach the openings of those areas; the row's sentence is supported. But the row leaves out that state law already covers the front or main doorway: 25-14-204(1)(ff) bans smoking in "The entryways of all buildings and facilities listed in subsections (1)(a) to (1)(ee)", and 25-14-203(7) makes the entryway the outside of the front or main doorway plus a radius of at least 25 feet. Without it the row reads as if the county created the whole outdoor rule; the VERIFIED Fort Collins, Thornton, Wheat Ridge and Loveland rows state it (minor, below). The same sentence drops the state exception's own exception: 25-14-205(1)(a) exempts private homes "except that this part 2 shall apply if any such home ... is being used for child care or day care" (minor, below). (b) The drafter left the balcony and the complex-pool doubts unstated; VERIFIED rows state such doubts with a cautious course (Greeley: whether 20 feet reach a private patio or balcony "is for the courts"; Wheat Ridge: smoke-free lease as the cautious course), and a landlord with a pool or a balcony near a hallway window is exactly who needs them (minor, below). (c) 9.D binds "Any owner, manager, operator or employee of any establishment regulated by this Ordinance" to inform "persons violating the Colorado Clean Indoor Air Act or this Ordinance"; the row's "a person who is smoking there", with "there" meaning premises under the state law or the ordinance, is wider in reach and narrower in conduct, and whether an apartment building is an "establishment" is for the courts (minor, below). (d) The 11.C to F summary is right, including both subsections lettered "E." (the penalty assessment procedure; each day a separate violation). Sections 2.B, 2.C, 4, 5, 6, 8 and 11.A match.
- **The no-row calls:** the fire restriction ordinance (19-01) binds "any person" who starts or maintains a fire or uses fireworks against declared restrictions, with no owner duty or notice; consistent with the Frederick, Boulder County and Weld precedent in the log (Boulder's open-burning row is the logged exception). The traffic ordinance, 13-001 (a 2013 temporary ban), Resolution 2021-043 and the alarm and new-work amendments (R314.1.2, R314.3.1, R315.1.2, R305.1.2, 1.15.5) are rightly left out. The county pages record two "no rule" points worth keeping in the log: "Eagle County does not have an ordinance prohibiting the accumulation of junk or rubbish", and the Land Use Regulations' noise standards "apply only to industrial and commercial activity" (code enforcement page).
- **The Land Use Regulations extracts:** the drafter's decision to draft nothing from them is sound. The Article PDFs on the planning FAQ page were created July 25, 2019 (Article 3's latest year in its text is 2014), the county's own pages send the current text to enCodePlus, which the shell couldn't read, and a rewrite takes effect June 1, 2027. Rows from 2019 extracts would risk stating repealed or amended rules (the procedure's currency check). The planning FAQ page (current) does describe ADUs under "Article 3, Section 3-310.A." and the code enforcement page warns that most residential lots are zoned for one dwelling unit and that an unpermitted second kitchen is treated as an illegal ADU; those confirm the leads are worth the Chrome read but are county guidance, not law. The air quality page's "Dwellings are limited to one new technology wood burning device per unit in most zone districts" likewise points to LUR 4-440 (already a LEAD line).
- **Search for misses (current-law corpus):** my own scan of the Building Resolution of October 2025, the five ordinances, Resolution 2021-043, the OWTS forms, the flyer and the county pages (landlord, tenant, lease, rental, short-term, occupan-, smoke and carbon monoxide alarm, radon, mold, wood, stove, fireplace, furnace, heater, replace, existing building, junk, trash, noise, bear) found one rule the rows should carry: the energy code's replacement rules (above, heater row). Nothing else: R305.1.2 (ceiling heights where habitable attic or basement space is created in an existing building) and Appendix RE (exterior energy offsets, including replacements of exterior energy uses) are construction rules with no rental angle; the radon and mold pages are guidance (no county rule; Environmental Health does no mold inspections); the OWTS pages show only that cleaners must file pumping reports within 10 days (a duty of the cleaner).

Counts by row: edu-unvented-heaters-eagle-county SERIOUS (plus 3 minor, notes, 2 citation note edits, 1 new citation line); edu-wildlife-trash-eagle-county MINOR (4, plus notes and 1 new citation line); edu-smoking-public-places-eagle-county MINOR (5, plus notes and 1 citation line edit).

## Rows

### edu-unvented-heaters-eagle-county: SERIOUS (deleted exceptions described as deleted prohibited locations); MINOR (basis of the heading; replacement rules; notes and citations)

**Serious.** Replace (edu-unvented-heaters-eagle-county, bodyText):
> and two items from each code's list of prohibited locations for appliances

with:
> and two exceptions to each code's rule on prohibited locations for appliances

Why: IFGC 303.3 is amended "to delete Exceptions number 3 and number 4" (p. 31), and the IRC's G2406.2, printed as "(303.3)", "to delete Items 3 and 4" (pp. 25-26). Deleting exceptions to a prohibited-locations rule makes it stricter; the row's words say locations were taken off the prohibited list, which would make it looser.

**Minor (basis of the heading).** Replace (edu-unvented-heaters-eagle-county, bodyText):
> manufacturer's installation instructions." (Building Resolution section 1.6

with:
> manufacturer's installation instructions." The rewritten rule has no exception for unvented appliances (Building Resolution section 1.6

Why: the heading "No unvented room heaters" rests, for one- and two-family dwellings and townhouses, on the printed M1801.1 having no exception; saying so shows the basis without naming unsaved base-code text.

**Minor (miss: replacing heating equipment).** Replace (edu-unvented-heaters-eagle-county, bodyText):
> So putting in a wood stove or fireplace, including a replacement, takes a permit and a qualifying device.

with (the new bullet on its own line, as the row's other bullets):
> So putting in a wood stove or fireplace, including a replacement, takes a permit and a qualifying device.
> - **Replacing heating equipment.** Equipment that burns natural gas, propane, other fuel gas or fuel oil, whether for heating, cooling, water heating, cooking, clothes drying or lighting, may not be installed to replace electric equipment. When a gas-fired warm-air furnace is replaced with another, an electrification retrofit bid, a contractor's bid showing the cost of an electric heat pump system instead, must be obtained and submitted, and replacing or expanding a heating or cooling system must meet the energy code's programmable thermostat rule (Building Resolution section 1.12.2, IECC sections R202, R501.8, R501.9, R501.10 as amended). Buildings under the energy code's commercial provisions have the same replacement rule and need an electrification retrofit feasibility report instead of the bid (section 1.12.1, IECC sections C501.8, C503.3.3 as amended).

Why: R501.9 "Combustion equipment shall not be permitted to be installed to replace electric equipment"; R501.10 "Where a gas-fired warm-air furnace is replaced with a gas-fired warm-air furnace, ... an Electrification Retrofit Bid shall be obtained and submitted"; R501.8 "Alterations, additions, and changes of occupancy that involve replacing or expanding a heating or cooling system shall comply with section R403.1.1 Programmable thermostat" (p. 54); R202 definitions (p. 49); C501.8 and C503.3.3 (p. 40). All read on the page images.

Replace (edu-unvented-heaters-eagle-county, title):
> No Unvented Room Heaters; a New Wood-Burning Device Must Be a New-Technology Device

with:
> No Unvented Room Heaters; Rules for Wood-Burning Devices and for Replacing Heating Equipment

**Notes.** Replace (edu-unvented-heaters-eagle-county, notes):
> (2) the IFGC heading reads 'THE INTERNATIONAL FUEL GAS CODE, 2015 EDITION' (p. 29) while 1.2 adopts the 2021 IFGC; the row follows 1.2;

with:
> (2) the IFGC and IMC headings read 'THE INTERNATIONAL FUEL GAS CODE, 2015 EDITION' (p. 30) and 'THE INTERNATIONAL MECHANICAL CODE, 2015 EDITION' (p. 33), while 1.2 adopts the 2021 IFGC and IMC and the table of contents (p. 2) titles 1.8 and 1.9 '2021 INTERNATIONAL FUEL GAS CODE AMENDMENTS' and '2021 INTERNATIONAL MECHANICAL CODE AMENDMENTS'; the row follows 1.2;

Replace (edu-unvented-heaters-eagle-county, notes):
> which has no exception for unvented appliances;

with:
> which has no exception for unvented appliances; the IECC's amended R401.3 item 1 (p. 50, 'remainder of section unchanged') still has the energy certificate name a 'gas-fired unvented room heater' installed in a residence, a labeling rule carried from the model code, not a permission;

Replace (edu-unvented-heaters-eagle-county, notes):
> IMC 901.5 read in the text layer (p. 34).

with:
> IMC 901.5 read on the page image (p. 34). IECC R202, R401.3, R501.8 to R501.10 (pp. 49, 50, 54) and C501.8, C503.3.3 (p. 40) read on the page images at check.

**Citations.** Edit line 1811's notes:
> "Read 2026-12-08 on the page images (pp. 31, 32); the section heading says 2015 edition, 1.2 adopts 2021."

to:
> "Read 2026-12-08 on the page images (pp. 30, 31, 32); the section heading says 2015 edition, 1.2 and the table of contents (p. 2) say 2021."

Edit line 1813's notes:
> Read 2026-12-08 in the text layer (p. 34).

to:
> "Read 2026-12-08 on the page images (pp. 33, 34); the section heading says 2015 edition, 1.2 and the table of contents (p. 2) say 2021."

New citation line:
```
edu-unvented-heaters-eagle-county,LANDLORD_EDUCATION,08037,"Eagle County Building Resolution §§ 1.12.1, 1.12.2, IECC §§ R202, R401.3, R501.8, R501.9, R501.10, C501.8, C503.3.3 as amended (replacing heating equipment)",READ,NEEDS_REVIEW,,2026-12-08,,"Read 2026-12-08 on the page images (pp. 40, 49, 50, 54)."
```

### edu-wildlife-trash-eagle-county: MINOR (towns; testing standard; lure wording; abatement means; notes)

Replace (edu-wildlife-trash-eagle-county, bodyText):
> in unincorporated Eagle County and on county-controlled land, not inside the towns.

with:
> in unincorporated Eagle County and on county-controlled land; it doesn't reach inside a town unless the town has chosen, by ordinance or resolution, to apply it (C.R.S. 30-15-401(2)(a)(I)).

Why: 30-15-401(2)(a)(I) applies a subsection (1) ordinance throughout the unincorporated county "and to any incorporated town or city that elects by ordinance or resolution to have the provisions thereof apply"; no source read says whether any town has.

Replace (edu-wildlife-trash-eagle-county, bodyText):
> and tested by the Living With Wildlife Foundation

with:
> and meeting the Living With Wildlife Foundation's testing standards

Why: 3.D, 3.E and 3.G: "must also meet the standards of testing by the Living With Wildlife Foundation".

Replace (edu-wildlife-trash-eagle-county, bodyText):
> in a way that lures wildlife

with:
> in a way that would lure, attract or entice wildlife

Why: 4.A, "in a manner which would constitute a lure, attraction, or enticement of wildlife".

Replace (edu-wildlife-trash-eagle-county, bodyText):
> The county may also have a violation abated as a nuisance by court order and recover its costs (section 10.B).

with:
> A violation is also a nuisance the county may abate by restraining order, injunction or other lawful means, and the county may recover its abatement costs (section 10.B).

Replace (edu-wildlife-trash-eagle-county, notes):
> and a county ordinance under part 4 of article 15 of title 30 reaches only unincorporated areas;

with:
> and under C.R.S. 30-15-401(2)(a)(I) (read at check) an ordinance under 30-15-401(1) applies throughout the unincorporated county, including public and state lands, and in a town only if the town elects by ordinance or resolution to have it apply; Exhibit A is not a designation under (2)(a)(II), which needs a separate resolution after a hearing;

New citation line:
```
edu-wildlife-trash-eagle-county,LANDLORD_EDUCATION,08037,C.R.S. 30-15-401(2)(a) (where a county ordinance applies),READ,NEEDS_REVIEW,,2026-12-08,,Read 2026-12-08 in the 2026 C.R.S.
```

### edu-smoking-public-places-eagle-county: MINOR (towns; state entryway rule and child-care exception; two doubts for the courts; 9.D; notes)

Replace (edu-smoking-public-places-eagle-county, bodyText):
> applies in all of unincorporated Eagle County, not inside its towns (section 3).

with:
> applies in all of unincorporated Eagle County (sections 3, 16).

Why: sections 3 and 16 say only "unincorporated"; the county's air quality page says the ordinance "is in effect for unincorporated Eagle County and the town of Avon". Avon is its own unit; the row needn't say what holds inside a town.

Replace (edu-smoking-public-places-eagle-county, bodyText):
> but not in private homes and residences (C.R.S. 25-14-204(1)(p), 25-14-205(1)(a); see Colorado's entry on smoking).

with:
> and within at least 25 feet outside the front or main doorway of such a building, but not in private homes and residences unless one is being used for child care or day care (C.R.S. 25-14-203(7), 25-14-204(1)(p), (ff), 25-14-205(1)(a); see Colorado's entry on smoking).

Why: 25-14-204(1)(ff) and 203(7) (the VERIFIED Fort Collins, Thornton, Wheat Ridge and Loveland wording); 25-14-205(1)(a)'s own exception.

Replace (edu-smoking-public-places-eagle-county, bodyText):
> In a building with indoor common areas, that includes the 25 feet outside the doors and operable windows of those areas.

with:
> In a building with indoor common areas, that includes the 25 feet outside the doors and operable windows of those areas, not only the main entrance. Whether it reaches a tenant's own balcony, patio or door within 25 feet of such an opening is for the courts; the cautious course is a lease that keeps smoking at least 25 feet from those openings.

Replace (edu-smoking-public-places-eagle-county, bodyText):
> (sections 2.B, 2.C, 4, 5, 6).

with:
> (sections 2.B, 2.C, 4, 5, 6). Whether a pool or playground that only a complex's residents and their guests use is a recreational facility, which the ordinance ties to "members of the general public", is for the courts; the cautious course is to keep smoking out of it and 25 feet around it.

Replace (edu-smoking-public-places-eagle-county, bodyText):
> and an owner, manager or employee must tell a person who is smoking there about the rule and ask them to comply (sections 9.D, 11.A).

with:
> and an owner, manager, operator or employee of an establishment the ordinance regulates must tell anyone violating the state law or the ordinance about the rule and ask them to comply (sections 9.D, 11.A). Whether an apartment building is such an establishment is for the courts; the cautious course is to ask anyone smoking in its shared areas or within 25 feet of their openings to stop.

Replace (edu-smoking-public-places-eagle-county, notes):
> whether a perimeter reaches a private balcony or a unit's own door within 25 feet of a common-area opening is for the courts, not stated;

with:
> whether a perimeter reaches a private balcony or a unit's own door within 25 feet of a common-area opening is for the courts, stated with a cautious course at check (as the VERIFIED Greeley and Wheat Ridge rows); state law's own entryway rule (25-14-203(7), 25-14-204(1)(ff)) added at check;

Replace (edu-smoking-public-places-eagle-county, notes):
> the row repeats the definition without applying it;

with:
> stated with a cautious course at check; whether an apartment building is an 'establishment regulated by this Ordinance' under 9.D is also for the courts, stated at check; the county's air quality page says the ordinance 'is in effect for unincorporated Eagle County and the town of Avon' (a paragraph from the 06-01 era), so the row no longer says what holds inside the towns (Avon is its own unit);

Replace (edu-smoking-public-places-eagle-county, notes):
> 25-14-208 not re-read;

with:
> 25-14-208(3) and 18-1.3-503(1.5) read at check (a petty offense; up to $300, up to 10 days in a county jail, or both);

**Citations.** Edit line 1822's citation:
> "C.R.S. 25-14-204(1)(p), 25-14-205(1)(a)"

to:
> "C.R.S. 25-14-203(7), 25-14-204(1)(p), (ff), 25-14-205(1)(a), 25-14-208(3), 18-1.3-503(1.5)"

## For the log
- The 14 citation lines are otherwise right: section numbers match what the rows rely on; the two LEAD lines (LUR 4-440 and the wildlife ordinance's replacement) are justified, since no body statement rests on either alone (the heater row states only that R1004.1 points to the Land Use Regulations' definition).
- Optional, not a finding: work begun before a mechanical or fuel gas permit may be charged an investigation fee of at least four times the minimum fee (IMC and IFGC 109.4 as amended; the code enforcement page says "four times the normal permit fee"); the heater row's penalties could mention it, as the Garfield row mentions R108.6.1.
- Lead for the Avon unit: whether Avon applies the county smoking ordinance (the air quality page says so).
