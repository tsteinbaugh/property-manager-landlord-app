# [Local law] Grand County, unincorporated (GEOID 08049): independent check, round 1 (2026-12-10)

Checker: a fresh Claude Code agent. I worked read-only from:
- the saved corpus (`~/local-corpus-build/CO/grand-county/`);
- the saved 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`, titles 25, 29, 30, 38);
- the DR 1003 transcript and the July-December 2026 rate workbook (`~/local-corpus-build/CO/county-lodging-2026-12-02/`);
- the parent rows, read by id in `lease-clause-library/clauses/CO.csv` and `shared.csv` (no joined copy).

Nothing was fetched from the web, and status and last_checked are untouched. Page images were rendered in scratch a few at a time, read, then deleted.

## Counts
- **Rows checked:** 8, all the `-grand-county` rows, each with 20 fields. The clauses file is LF only.
- **Citation lines checked:** 38 (32 READ, 6 LEAD), each with 10 fields, CRLF. READ and LEAD are right on every line.
- **Findings:** **1 serious, 7 minor.**
  - Rows with no finding: `edu-registered-offenders-grand-county` and `edu-lodging-tax-grand-county`.
- **Fixes:** the script makes 21 field edits on 13 cells in 6 rows (title, bodyText, notes) and replaces 3 citation lines. Status and last_checked are left alone. Script: `/tmp/claude-1000/s/073765674145/scratchpad/gc1/tools/apply_grand_county_r1.py`.
  - **Scratch test:** the script ran on a scratch tree holding `check-local.py` and the five CO files it reads.
    - Every edit applied, and only the 13 named cells changed. Every byte before the first edited cell is unchanged.
    - The clauses file still has 872 records, LF only. The citations file still has 4,115 CRLF lines, with lines 4092, 4105 and 4108 changed.
    - `check-local.py` in the scratch tree: OK.
  - **Refusals:** a second run refuses (old text found 0 times) and writes nothing, and `--bogus` is refused.
  - **Live dry run:** passes.
- **SHA-256:**
  - All 114 `raw/` files match `SOURCES.txt`; the log says 113.
  - All 260 entries of `MANIFEST.sha256` pass.
  - The 19 minutes and 7 other raw files deleted for disk are recorded with their hashes in `derived/removed-raw.txt`.
- **Quotes:** I found 19 double-quoted passages in the bodies and titles, with case, punctuation and spacing normalized and ellipses split (`tools/qc.py`).
  - **Found:** 18 in the saved texts.
  - **Across a page break:** the other, OWTS 43.2.D.1, runs across a page footer and running header. I read it whole in `txt/dc-11108-owts-regulations.txt`, and it matches.
  - **Negatives:** 12 planted near-misses were all absent:
    - "shall be utilized as a dwelling";
    - "There shall be compensation to the owner";
    - "A family shall include more than one (1) registered sex offender";
    - "The owner must not be responsible for maintenance";
    - "shall not be of a bear-proof design";
    - "for 180 days or is regularly used";
    - "owned, leased or rented by such person";
    - "LESS THAN SIXTY (60) CONSECUTIVE DAYS";
    - "Grand County limits (Granby omitted)";
    - "... that burn solid fuels";
    - "The additional dwelling unit will be rented, leased";
    - "Failure by the owner and the occupant".
  - The fixes add no body quotes.
- **Read on the page images:**
  - Ordinance No. 20, page 6: introduced May 17, published May 19, hearing June 7, effective July 16 (handwritten), second publication June 16, 2022. The notes are right.
  - October 6, 2026 minutes, page 2 (the fire item).
  - Ordinance No. 6, page 2 (I.A.4).
  - Every other scan used is fully OCRed, and the OCR texts were read whole: Ordinances 19, 20 and 6, Resolution 2024-8-7, and the September 8 and October 6 minutes.
- **Statutes read whole:**
  - 30-15-401(1)(n.5), (n.7); 30-15-402; 30-28-124 (and 124.5's repeal); 30-11-107.5;
  - 25-10-113; 25-1-506(2)(a); 29-20-111;
  - 29-35-402(21), 29-35-403; 38-12-505(1)(b)(IX).
  - The shared 30-28-124 paragraph in the four zoning rows is identical to the VERIFIED Routt County camping row's.
  - The 38-12-506 sentence is identical to the VERIFIED Teller County septic row's, and the trash sentence to the VERIFIED Teller County junk row's.
- **Parents:** all exist and are VERIFIED and active: `no-sublet-assign`, `edu-no-sex-offender-occupancy-rule-co`, `edu-accessory-dwelling-unit-co`, `edu-no-single-family-zone-lease-limit-rule-co`, `edu-habitability-operational-duties-co`, `edu-fire-code-standard-co`, `edu-nuisance-co` and `edu-rent-tax-co`.
- **Other checks:**
  - Every row only adds.
  - No title or body names a row id, rule number, file, search, Claude or Taylor.
  - The figures checked against their sources all match, except where a finding below says otherwise:
    - 30 days, one year, 16, the design volume plus 2, one hour, five business days, 24 hours and fifteen feet;
    - 7 PM to 7 AM, $500 and $1,000, four violations in two years, 10 days, 30 days;
    - 35 acres, fourteen days in three months, 150 days, one continuous year, 50 percent or 1,500 square feet, 6 cubic feet, 240 volts, 400 square feet;
    - two business days, 48 hours and thirty days, $50 a day, thirty days to appeal, $850 and $400;
    - $1,000, $10, three feet by two feet, 30 feet, three inches of snow;
    - twenty days, 5 percent, sixty days, 10 percent, ten acres, one acre;
    - 1.8 and 2 percent, 4.2 = 2.9 + 1.3 (workbook line UNINCORPORATED 530206 GRAND), and "(Winter Park omitted)".

## Serious finding

**S1. Short-term rental row: the county's power to revoke a permit at any time is left out.** The row gives the notice-of-violation ladder (a warning, then $500, then $1,000), and on a fourth violation within two years, suspension or revocation. A landlord would read that as the only route to losing the permit. Section 14.7 says more:
- 14.7.14.a: as a condition of the permit, the county "may suspend or revoke a Short-Term Rental Permit ... at any time for failure to comply".
- 14.7.15: "The County may revoke a Short-Term Rental Permit at any time for failure to comply with the provisions of this Zoning Regulation concerning Short-Term rentals, the Short-Term Rental Permit and/or confirmed violation(s) of any federal, state, or local law ordinance or regulation".
  - The Board decides at a public hearing on at least 10 days' written notice. Its decision must rest on facts showing the violations endanger the public health, safety or welfare (including others' peaceful use of property), or that repeated violations went unresolved after notice. Suspension or revocation lasts one year (15.a, b).

The body also carried two "Penalties." headings in one paragraph.
- **Old:** `a notice of violation may be appealed within 10 days (section 14.7.14, 15). Penalties. Before asking for a summons`
- **New:** `a notice of violation may be appealed within 10 days (section 14.7.14). Apart from that ladder, the county may suspend or revoke a permit at any time for failure to comply with the short-term rental regulations or the permit, or for confirmed violations of any federal, state or local law; the Board decides at a public hearing on at least 10 days' written notice, a suspension or revocation must rest on facts showing that the violations endanger the public health, safety or welfare, including others' peaceful use of property, or that repeated violations went unresolved after notice, and it lasts one year (section 14.7.14.a, 15). Before asking for a summons`
- **Notes:** a "Check round 1" sentence is added.

## Minor findings

**M1. Fire row: the October 6 minutes, the towns sentence, and dropped conditions in Ordinances 19 and 20 (question 1).**
- **The minutes.** The minutes don't say the restrictions expired, or that the Sheriff "reported" they would. They say: "Sheriff Schroetlin recommended allowing the current Stage 1 resolution to expire naturally at the end of the day on October 8, 2026, bringing Grand County out of fire restrictions effective October 9, 2026", and "Board Chair Edward Raegner and Commissioner Randy George voiced full support". I read this on the image of page 2. There was no motion, because the resolution ends by its own terms (Ordinance No. 20 A.1 requires each resolution to state its duration).
  - Old: `the Sheriff reported that the Stage 1 resolution would expire at the end of October 8, 2026, bringing the county out of fire restrictions effective October 9, 2026 (Board minutes,`
  - New: `the Sheriff recommended allowing the Stage 1 resolution to expire at the end of October 8, 2026, bringing the county out of fire restrictions effective October 9, 2026, and two of the three commissioners voiced support (Board minutes,`
- **The towns sentence.** "each town can set its own fire restrictions" rests only on the undated Fire Restrictions page. It is now attributed: `applies in the unincorporated county; the county's Fire Restrictions page notes that each town can set its own fire restrictions.`
- **Ordinance No. 20 D.3** says "more than 30 feet from any structure or undeveloped area": `from any structure,` becomes `from any structure or undeveloped area,`
- **Ordinance No. 19.** Three conditions were dropped:
  - 8.7's "unless an Air Curtain Destructor is used";
  - 13.3's "or the maximum fine allowed per statute, whichever is less, in addition to penalties and surcharges identified in section 30-15-402";
  - 12.2's condition on restitution, which applies only where the violation "causes a fire that requires response".
  - The snow sentence gains `around the piles unless an air curtain destructor is used`.
  - The penalty sentence becomes: `A violation of Ordinance No. 19 or a permit is a civil infraction with a fine of up to $1,000 for each separate offense, or the statute's maximum, whichever is less, plus the penalties and surcharges of C.R.S. 30-15-402, and $1,000 by penalty assessment; anyone starting, maintaining or permitting open burning in violation is responsible for the costs of putting out the fire and any damages, and where the violation causes a fire that needs a response from the fire protection district or the Sheriff's Office, must repay the responding agencies' costs (sections 12, 13).`
- **Notes:** the drafter's LEAD ("a restriction adopted since") is closed by the agendas. "Check round 1" sentence added.

**M2. Blight row: "used tires" should be "unused tires", and part of I.A.4 was dropped.** The ordinance says "parts of machinery or motor vehicles parts, and unused tires", and adds "remnants of wood, metal, plastic" and "any other material or other castoff material of any kind, whether or not the same could be put to any reasonable use". I read this on the page image.
- **Old:** `including machinery or vehicle parts, used tires, unused stoves or appliances stored in the open, boxes, grass clippings, scrap materials, dilapidated signs, fences or retaining walls, waste food, or other castoff material;`
- **New:** `including machinery or vehicle parts, unused tires, unused stoves or appliances stored in the open, boxes, grass clippings, remnants of wood, metal or plastic, dilapidated signs, fences or retaining walls, waste food, or other castoff material of any kind, whether or not it could be put to any reasonable use;`
- **Notes:** a "Check round 1" sentence is added.

**M3. Septic row: 43.4.B.8's exception sat on the wrong clause, and the covenant's second item was dropped.**
- **43.4.B.8.** It says "A permit must be required for the expanded use of an OWTS, or replacement of existing components ... as determined by Grand County Building & Sanitation. The OWTS must be replaced or modified to handle the increased design flow unless it is determined that the existing system is adequately designed and constructed for the higher design flow rate." The "unless" excuses the replacement or modification, not the permit.
  - Old: `and for expanded use or replacing components unless the existing system is adequate for the higher flow (section 43.4.B.1, 8).`
  - New: `and, as the county determines, for expanded use of a system or replacing its components, such as the septic tank; for expanded use, the system must be replaced or modified to handle the higher design flow unless it is already adequately designed and built for it (section 43.4.B.1, 8).`
- **The covenant form.** Its item 2 is "If at any time hereafter, the on-site wastewater treatment system shall adversely affect the quality of the waters of this County, the owner ... shall use such other sewage disposal system". `at the owner's cost.` becomes `at the owner's cost, and to use another disposal system if the system ever harms the quality of the county's waters.`
- **Notes:** a "Check round 1" sentence is added.

**M4. Accessory dwelling row: commercial wells were dropped from the title and the cautious course, and two conditions from 13.1.1.c.** Section 13.1.2.f reads "On properties served by household use only wells and commercial wells", and its no-renting sentence (f.iii) covers both. Section 13.1.1.c lets a structure go on vacant land only outside a Growth Area, at least 100 feet from all property lines, with the affidavit.
- **Title:** `on a Household-Use-Only Well May Not Be Rented;` becomes `on a Household-Use-Only or Commercial Well May Not Be Rented;`
- **Cautious course:** `served by a household-use-only well, don't rent` becomes `served by a household-use-only or commercial well, don't rent`
- **13.1.1.c:** `An accessory building placed on vacant land needs a notarized affidavit` becomes `An accessory building may be placed on vacant land only outside a Growth Area, at least 100 feet from all property lines, and with a notarized affidavit`
- **Notes:** a "Check round 1" sentence is added.
- **State ADU law:** 29-35-402(21) and 29-35-403 were read whole. A subject jurisdiction is a municipality of 1,000 or more within a metropolitan planning organization, or the part of a county within both a census designated place of 40,000 or more and a metropolitan planning organization. No saved source places unincorporated Grand County in either, and the row states nothing from 29-35. The parent already says local zoning controls outside a subject jurisdiction. No change, and the LEAD line stays as residual (it doesn't block).

**M5. Camping row: what Section XI allows, and the notes' district list.**
- **Mobile home parks.** Section 7.1 restricts mobile homes to the M district "except as allowed by Section XI". Section XI's special uses include mobile home parks (11.8.5), which are listed by special review in the M district (7.1) and the Business district (9.1). The row named only 11.8.6.
  - Old: `; Section XI allows individual mobile homes for the owners, operators or employees of an agricultural use by Board permit (section 11.8.6).`
  - New: `; Section XI's special uses include mobile home parks and, by Board permit, individual mobile homes for the owners, operators or employees of an agricultural use (section 11.8.5, 6).`
- **Notes.** Private camping is a special review use in the Accommodations, Tourist and Business districts as well as the M district. Only Forestry and Open lists it as permitted. The notes' "by special review in the Mobile/Manufactured Home district" is corrected, and a "Check round 1" sentence is added.
- **Citation line:** 9.1 and 11.8.5 are added.
- **Item 5 of the brief:**
  - "There shall be no compensation to the owner of the parcel involved" and "shall not be utilized as a dwelling, residence, or home" (11.8.2.d.iv, vi) are quoted exactly.
  - The 150-day rule is definition 68.b, quoted exactly: "Any recreational vehicle which is used as a residence, on the same site, for 150 days or is regularly used as an additional bedroom for residence shall be considered a mobile home".
  - Definition 16 and 11.8.1's campground limit of 150 days are stated correctly.

**M6. Two citation lines put HB 26-1239 on 30-15-402(2)(a).** Only (1) was amended (Source note: "L. 2026: (1) amended, (HB 26-1239)"). Teller County M7 fixed the same thing.
- **Fire line 4105:** `30-15-402(1), (2)(a) (as amended by HB 26-1239, eff. Aug. 12, 2026)` becomes `30-15-402(1) (as amended by HB 26-1239, eff. Aug. 12, 2026), (2)(a)`.
- **Blight line 4108:** the same change.
- **Bodies:** they say "as amended effective August 12, 2026" of the civil infraction sentence, which is (1), so they stand.

**M7. Fire, blight, septic and short-term rental rows: smaller drops left as they are (no edit).** Each is stated as "such as" or in substance, or is outside what a landlord needs:
- Ordinance No. 20 B.1.c and d: forest management and agricultural burning in the open fire definition. The row says "include".
- Ordinance No. 20 C.4: fire pits "in a developed park, campground, or picnic area".
- Ordinance No. 6 V: names the two mining acts. "certain mined land, as to buildings and structures only" is fair.
- OWTS 43.4.D.1: "at reasonable times and upon reasonable notice".
- OWTS 43.4.P: district court review within 10 days.
- 14.7.7: the application's owner and manager details.
- Recorded so round 2 doesn't re-raise them.

## The drafter's questions
1. **Fire restrictions after October 6, 2026.**
   - The minutes after October 6 weren't fetched; only September 8, September 24 and October 6 are saved.
   - The agendas close the question. The Sheriff's standing item "Fire Conditions / Restrictions and Action (If Necessary)" appears on the September 1, September 8 and October 6, 2026 agendas, and on none of the 9 agendas from October 13 to December 8, 2026.
   - The October 20 "Road and Bridge / Natural Resources, FirePermits Contract" is a contract, not a restriction. A restriction needs a Board resolution (Ordinance No. 20 A.1 to 3).
   - **Present tense:** the row's bullet is past tense ("reinstated", and after M1 "recommended"). Its advice to "Check for a restriction in force before any outdoor fire; the county's Fire Restrictions page may lag behind the Board's actions" is right. That page (undated, fetched 2026-12-10) still announces the September 9 Stage 1, two months after the expiry the Board supported.
   - The row states no stage content from Resolution 2026-9-5. Its cautious course holds under Stage 3, because B.1.e reaches gas appliances that "can be shut off" unless the resolution excludes them. So the resolution's text isn't needed.
2. **The STR fee, and 14.7 in full.**
   - No dated county document in the corpus gives the fee. The undated FAQ says "New in 2023: Grand County Board of County Commissioners approved an increase in the Short Term Rental Permit fee to $100.00 per occupant", which points to a 2023 Board action, probably near Resolution 2023-4-10, that isn't saved.
   - The row attributes the fee to the page, and no rule depends on it. Under the test Glenwood Springs, Fort Morgan and Aspen applied (an undated page may carry attributed statements no rule depends on), that is enough. The LEAD stays as residual.
   - 14.7 was not given in full until S1 (14.7.14.a and 15). With S1, every item of 14.7 is in the body in substance, except the application details in 14.7.7's opening (M7).
3. **The registrant rule and the proposed flag.**
   - 29-20-111(3), read whole: "A local government shall not limit the number of people who may live together in a single dwelling based on familial relationship". Occupancy limits are kept only on health and safety standards, (3)(a), or affordable housing program guidelines, (3)(b). (4) makes "local government" include a statutory county.
   - Definition 27's sentence fits neither (a) nor (b). Whether it is a limit "on the number of people ... based on familial relationship" or a rule about who may be in a household is for the courts, as the row says.
   - The cautious course (follow it wherever more than one adult registrant would live) holds under the stricter reading. It matches the VERIFIED Routt County row word for word.
   - The state row `edu-no-sex-offender-occupancy-rule-co` says "no limit on how many registrants may share a dwelling". The county's sentence makes that item untrue for unrelated households. The proposed flag names only that item, as Evans' flag names only the two items Evans makes untrue (distance and knowingly renting), and Routt's VERIFIED flag names this one.
   - No title flag, following the Evans and Routt precedent. The row's cautious course doesn't advise a registrant-specific lease clause, which the state row warns against.
   - **The flag holds as written.**
4. **Towns with their own public health agency (43.2.D.1).**
   - Nothing in the corpus settles it. The Public Health page shows a county department, and the 2026 agendas show the county's Board of Health making memoranda with Granby and Kremmling (October 20). Neither is evidence either way.
   - 25-1-506(2)(a)(I) uses the regulation's own words, and 25-1-507 lets a municipality appoint its own board of health.
   - "can reach" is right and stays (the Teller County precedent).
5. **Ordinance No. 6, section V.**
   - Stated whole in substance: Business-zoned lots or tracts of ten or more acres in industrial use, and agricultural land in agricultural use, as to rubbish (including junk, trash and garbage) only; residential lots over one acre, as to weeds and brush only; and mined land under the two reclamation acts, as to buildings and structures only.
   - Naming the acts is optional (M7).
   - The 5) business exception (I.A.5) is stated rightly.
6. **14.7 versus 14.8.** The seven district use lists (3.1, 4.1, 5.1, 6.1, 7.1, 8.1, 9.1, each under "USES PERMITTED") cite "Section 14.8, Short-Term Rental". The section printed and in the table of contents is 14.7, and 14.8 is solid fuel burning devices. Citing 14.7 is right, and the notes record the misprint.

**"may"/"must", "and"/"or", and dropped exceptions:**
- **Misplaced:** the only one is 43.4.B.8's "unless" (M3).
- **Dropped:** S1, M1 (Ordinance No. 19's air curtain exception and the restitution condition), M2 ("whether or not ... reasonable use"), M4 (commercial wells, 13.1.1.c's conditions) and M5.
- **"and"/"or":** none flipped. The STR occupancy rule's "and on a septic system" matches "further limited". Ordinance No. 6's "either the owner or the occupant" is kept.

## The septic and lodging rows (items 3 and 4 of the brief)
- **Septic: the "class 1 petty offense" note is right.** 43.4.Q.1 (2018) says the acts are "a Class 1 petty offense as defined in section 18-1.3-503". Since SB 21-271 (effective March 1, 2022), 25-10-113(1) has made them a civil infraction "punished as provided in section 18-1.3-503". The row states the statute and calls the regulation's wording its own older wording.
- **Septic: the penalty paragraph matches the statute as it stands.** It covers (1)(a), (b), (c), (f) and (g), with (d) and (e) left out because Grand County adopted no licensing (43.4.K), and (2) and (3) as read whole.
  - It omits (1)'s catch-all ("or violates this article 10") and the 18-1.3-503 cross-reference for the infraction's fine. The VERIFIED Chaffee, Logan, Delta and Teller rows do the same, so this is not a finding.
- **Septic: other points.** 43.14.A, B and D.4 to 5, 43.4.B.7, D.1, O.2 to 4 and P are right, apart from M3. The $850 and $400 fees are attributed to the undated septic page. The covenant's terms are now the form's own (M3).
- **Lodging: Resolution 2024-8-7.** Read whole:
  - the recital is right (1.8 percent approved November 3, 1992);
  - the issue went to "the registered, qualified electors of the entire County, including the municipalities within the County except the Town of Winter Park" (section 2);
  - the quoted ballot text is exact, including "[A PERIOD OF LESS THAN THIRTY (30) CONSECUTIVE DAYS]";
  - the adoption line says August 6, 2024, and recording was August 27, 2024.
- **Lodging: DR 1003.** It gives "Grand County | Grand County limits (Winter Park omitted) | 2% | -", and its CLD note names the DR 1485. No Grand County local marketing district is listed.
- **Lodging: 30-11-107.5(1), (2)(a), (2)(c) and (3)(a), (b).** Read whole. The tax "does not apply within any municipality levying a lodging tax", the provider is liable and files quarterly "unless otherwise provided by law", and a proposal must name excluded municipalities, which explains Winter Park's omission.
- **Lodging: sales tax composition.** Right. The workbook's UNINCORPORATED 530206 GRAND line is 4.2 (State 2.9, County 1.3). The towns' lines (Fraser 9.2, Granby 8.2, Grand Lake 9.2, Hot Sulphur Springs 8.2, Kremmling 8.2, Winter Park 11.2, self-collected) belong to the town units.
- **Lodging: taxes named.** The short-stay bullet names the state and county sales taxes and the county lodging tax. With no local marketing district or special district line for unincorporated Grand, that is all of them.
- **Lodging: scope.** "This entry covers unincorporated Grand County only", while the county tax also reaches the towns other than Winter Park that levy no lodging tax of their own. That follows the VERIFIED Logan and Delta County rows, so no finding. The town units should point to this row.
- **Lodging: no finding.**

## Closing test (after this round's fixes)
A row closes only when every rule rests on one of:
- regulation text printed whole in a dated county document;
- the county's own dated, signed ordinance, resolution, form, handout or minutes;
- statutes read whole.

An undated page may carry only attributed statements that no rule depends on.

The Zoning Regulations PDF is the county's compilation, printed whole with a dated cover ("LAST AMENDED July 28, 2026") and a dated amendments list. The list's last entry is Resolution 2026-7-16, dated August 11, 2026, later than the cover. The rows' "last amended by Resolution No. 2026-7-16, August 11, 2026" follows the list. The agendas of August 18 to December 8, 2026 list no zoning amendment touching these sections. The October 27 hearing was on the Subdivision Regulations, and the October 13 workshop on energy and data-center rules.

| Row | Can close? | Rests on / waits on |
|---|---|---|
| `edu-short-term-rental-grand-county` | **Yes**, after S1 is read in round 2 | Zoning Regulations 14.7, 18.1, 19.1, 19.2 and definition 73; 30-28-111, 30-28-124 whole. The fee is attributed to the undated page; no rule depends on it. |
| `edu-registered-offenders-grand-county` | **Yes** (no edits) | Zoning Regulations definitions 22 to 25 and 27; 29-20-111 whole. The flag holds. |
| `edu-accessory-dwelling-grand-county` | **Yes**, after M4 is read | Zoning Regulations 13.1 and definition 25. Guideline 2016-1 and 29-35 stay residual leads; the row states nothing from them. |
| `edu-camping-rv-living-grand-county` | **Yes**, after M5 is read | Zoning Regulations 7.1, 9.1, 11.8.1, 2, 5, 6, 13.1.2.h, 14.7.11 and definitions. |
| `edu-septic-grand-county` | **Yes**, after M3 is read | OWTS Regulations (dated June 8, 2018; adopted 2014, amended July 10, 2018), printed whole; 25-10-113, 38-12-506 whole. Fees and covenant attributed to the undated page and form. The towns' own agencies stay "can reach". |
| `edu-fire-restrictions-grand-county` | **Yes**, after M1 and M6 are read | Ordinances No. 20 (recorded, signed) and No. 19 (Resolution 2022-06-16, signed); signed minutes of September 8 and October 6, 2026; dated agendas through December 8, 2026; 30-15-401 and 30-15-402 whole. Nothing waits on Resolution 2026-9-5's text (question 1). |
| `edu-blight-grand-county` | **Yes**, after M2 and M6 are read | Resolution 2022-3-1 and Ordinance No. 6 (recorded, signed); 30-15-402 and 38-12-505 whole. |
| `edu-lodging-tax-grand-county` | **Yes** (no edits) | Resolution 2024-8-7 (recorded); DR 1003 (July 2026); the July-December 2026 workbook; 30-11-107.5 whole; 39-26 as read for the VERIFIED Logan and Teller County rows. The January 1, 2025 date and voter approval are attributed to the county page. The canvass LEAD is residual. |

## Rule 80: last-edited passages for round 2
Read these against the source:
- **Short-term rental:** the sentence after "may be appealed within 10 days (section 14.7.14)." (S1), against 14.7.14.a and 15 at `txt/dc-27506-zoning-regulations.txt` lines 4446-4545.
- **Fire:**
  - the first paragraph's towns clause (`txt/p1338-Fire-Restrictions.txt`);
  - the "Recent restrictions" bullet (`raw/min-10062026-2864.pdf` page 2, on the image);
  - D.3's "or undeveloped area" (`ocr/dc-20250-ord-20-fire-restrictions.ocr.txt` page 4);
  - Ordinance No. 19's snow clause (8.7) and penalty sentence (12.1, 12.2, 13.2, 13.3) (`ocr/dc-20249-ord-19-open-burn.ocr.txt` pages 5-6).
- **Blight:** the rubbish bullet (I.A.4, `raw/dc-20288-res-2022-3-1-ord-6-blight.pdf` page 2 on the image).
- **Septic:**
  - the permits bullet's first sentence (43.4.B.1, 8, `txt/dc-11108-owts-regulations.txt` lines 975-1066);
  - the covenant clause (`txt/dc-23777-owts-declaration-covenants.txt`, item 2).
- **Accessory dwelling:** the title, the 13.1.1.c sentence and the cautious-course sentence (13.1.1.c, 13.1.2.f at lines 2583-2650).
- **Camping:** the Section XI clause (7.1 lines 669-700, 9.1 Business special review lines 898-902, 11.8.5 line 1225, 11.8.6 line 1289) and the notes' district list (lines 529-533, 609-613, 693-697, 790-795, 898-901).
- **Notes:** the edited notes of six rows.
- **Citation lines:** 4092, 4105 and 4108.

## Log notes (not in the script)
- `SOURCES.txt` lists 114 raw files, not 113 as the log says; all are present and match.
- The Zoning Regulations' cover date (July 28, 2026) is earlier than the last listed amendment (August 11, 2026). The rows follow the list.
- Leads unchanged: Resolution 2026-9-5; the STR fee resolution (likely 2023); the Building Permit Fee Schedules Google Doc; a dog ordinance; the 2021 local amendments with strikethrough; Resolution 2026-6-9 whole; the contractor registration amendments; State Engineer Guideline 2016-1; the canvass of issue 1A; the towns' lodging taxes.
- The town units should point to the septic row (OWTS jurisdiction) and the lodging row (the county tax reaches every town but Winter Park unless it levies its own).
