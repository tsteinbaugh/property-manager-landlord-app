# [Local law] Independent check, round 1: Chaffee County (unincorporated), GEOID 08015

*Checker: Claude Code, 2026-12-10. SOP rule 80, round 1 of at most 3. Read-only apart from this report and the apply script.*

## Scope and method
- **Rows:** the 11 rows ending `-chaffee-county` in `local-clauses-CO.csv` and their 38 lines in `citations-local-CO.csv`.
- **Log:** "### Chaffee County: drafting (2026-12-10)" in the decision log (its questions 1 to 8; the task called them 7).
- **Corpus:** `~/local-corpus-build/CO/chaffee-county/`, the statutes under `~/local-corpus-build/CO/_state/statutes/`, Regulation 43 under `_state/ccr-2026-12-02/`, and the DR 1003 transcript in `county-lodging-2026-12-02/`.
- **Hashes:**
  - All 52 `SOURCES.txt` entries match the files in `raw/`.
  - All 126 `MANIFEST.sha256` entries pass `sha256sum -c`.
  - `fetch-log.tsv` has 55 lines (53 HTTP 200, the 404 and the 403), as the log says; the 53rd saved file is the Appendix L copy deleted as a byte-identical duplicate.
- **Read whole, against the rows:**
  - Resolution 2024-79 (OCR, all 7 pages).
  - Land Use Code: 1.1.4.2; 2.1.2.2 (zone names); Table 2.1.3.4; Divisions 2.3.3, 2.3.4, 2.3.5.1, 2.3.7; 2.6.1.3; 3.5.5.1; 5.1.3.1; 5.2.3.1.B; 5.2.9.4; Chapter 5.3 (5.3.1.1 to 5.3.3.6); the definitions of Director, Bed and Breakfast, Campground or RV Park, WPRC and WRRC; Appendix B's short-term rental fees.
  - Resolution 2001-04 (OCR, all 6 pages).
  - Ordinance 2025-03 (OCR, all 10 pages), the Sheriff's Fire Restrictions page and the Quick Guide.
  - Board of Health Resolution 2025-03 with Exhibit A and Appendix A (OCR, all 11 pages); Regulation 43 sections 43.4.O and 43.14.A.
  - Resolution 2017-61 with the plan (OCR: findings, Article I sections I and II, Article II whole); both weed pages.
  - Ordinance 2023-02 (recitals I to O, sections 1 to 26), Exhibits B (IRC fuel gas and fireplace parts), D (IFGC), E (IMC, page 33) and I (IPMC); the first pages of Ordinances 2026-01 and 2026-02; the Adopted Codes page.
  - The county Lodging Tax page, the October 2025 Ballot Measure 1A news item, the DR 1003 transcript.
  - C.R.S. 30-28-124 and 30-28-124.5 (whole, with source notes); 30-28-209 (1) and (2); 30-11-107.5 (1) to (3); 30-15-101(1), (2); 30-15-102; 30-15-201 (whole); 30-15-402 (whole, with its source note: L. 2026, HB 26-1239, effective August 12); 29-35-402(21), 29-35-403(1) to (3); 35-5.5-109(3), (4)(a); 35-5.5-118.5 (1) to (3); 25-10-113(1), (2).
- **No page images were rendered.** The OCR of every scan was clean enough at every quoted or figured passage; the drafter read the doubtful pages (dog 4.1, septic 1.8, the 2023-02 exhibits) on the images.
- **Quote check:** my own script (`ch1/tools/qc.py`, alphanumerics only) over the bodies' double-quoted passages against the county text, OCR and Regulation 43.
  - All 16 body quotes were found (dog 4.1 with the OCR's "at ail times" read as "at all times"; "Chaffee County limits" in the DR 1003 transcript). The two dog "misses" the script reports are pairings across the word "bi-annually", not quotes.
  - Twelve planted near-miss negatives were all reported missing, as they should be. Among them: a long-term rental "fewer than thirty (30)" days to a single renter; "Charcoal grill fires at private residences and fire pits"; "a permitted fire" on no-burn days; a lessee "whose lease term is 60 days or longer"; containers that "must be WPRCs and WRRCs"; "three hundred (300)" licenses; ten days to cure; "up to 10%" for inspection; "four feet by two feet".
- **Format:** all 38 citation lines have 10 fields, CRLF, READ (36) or LEAD (2), NEEDS_REVIEW, jurisdiction 08015. The 11 rows have 20 fields, LF, NEEDS_REVIEW, inactive, ADDS. `check-local.py` passes on the live files.
- **Parents:** all 10 exist in the joined library (`library.py join`); each row's topic matches its parent's, except the fire row's `fire-safety-grilling` under `edu-fire-code-standard-co`, which follows every VERIFIED fire row.

## Findings

### Serious

**S1. Fire row: the ordinance's penalties are given with no "for the courts", and one exceeds state law.**
- **What the row says.** The ordinance calls a violation a class 2 petty offense; leaving a campfire unattended adds a $50 fine, "and up to six months in jail, a $750 fine or both in a forested or grassland area". Then it gives 30-15-402(1) as amended (a civil infraction, up to $1,000), and stops.
- **What the law says.**
  - 30-15-402(1), amended by HB 26-1239 effective August 12, 2026, makes a violation of a part 4 county ordinance a civil infraction. The ordinance (adopted February 17, 2026, under 30-15-401(1)(n.5)) still says "class 2 petty offense".
  - The campfire penalties are 30-15-201's, which since the 2021 amendment says only "petty offense" and, in a forested or grassland area, "class 2 misdemeanor". The ordinance's six months is not a figure the current statute gives.
- **Why serious:** the row prints penalties that may not be the law, with nothing telling the landlord so. The VERIFIED Logan County fire row closes the same gap with "How the ordinances' petty offense penalties fit with that is for the courts."
- **Fix (script):** after the 30-15-402 sentence, add: `Leaving a campfire unattended is also a state offense: a petty offense, or a class 2 misdemeanor where the campfire is in a forested or grassland area (C.R.S. 30-15-201(1)(b)). How the ordinance's petty offense and campfire penalties fit with those state laws is for the courts.` The citation line gains `30-15-201(1)(b)`; notes record the change.

**S2. Short-term rental row: section 2's planned development sentence has its qualifier on the wrong item, and drops a condition.**
- **What the text says.** "This section does not supersede any Planned Development (or Planned Unit Development) approvals or agreements contemplating short-term rentals, private covenants, or restrictions prohibiting short-term rental units. A short-term unit within a Planned Development, Agritourism property, or similar exemption shall be required to meet the use standards as set forth in Section 7 below."
- **What the row says.** "the program doesn't override a planned development approval or private covenants that prohibit short-term rentals". That ties "prohibit" to the planned development approval, drops the approvals and agreements that contemplate (allow for) short-term rentals, and drops the use-standards sentence.
- **Why serious:** an owner in a planned development that provides for short-term rentals reads that nothing is said about them, and nobody under an exemption is told section 7 still applies. This is the list-misreading the Gunnison round caught.
- **Fix (script):** `the program doesn't override planned development approvals or agreements that contemplate short-term rentals, or private covenants or restrictions that prohibit them, though a short-term rental unit in a planned development, on an agritourism property or under a similar exemption must still meet the use standards; ...`

### Minor

**m1. Short-term rental row: "Capped Countywide", and the cap's yearly change.**
- The cap is "within unincorporated Chaffee County" (section 3); the towns aren't in it. The title now says "With a Yearly Cap".
- Section 3 lets the Board revise the cap by a resolution approved by November 1 for the next year. The body now says so and adds "so check the current cap with the county". Whether the Board changed the 310 for 2026 or 2027 is part of the currency read below.

**m2. Fire row title: "Fire Rings ... Allowed in Stage I".** Stage I exempts fires in a "permanent constructed fire grate or fire ring" on private property; a portable fire pit isn't one. Title now says "Permanent Fire Rings".

**m3. Fire row: "for the courts" where the ordinance's own definition answers.** The row said whether section 8's call-in reaches an exempt fire-pit fire "isn't settled by the text". Section 8.D says "All open burning", and 7.J defines open burning, open burn or open fire as "the burning of materials wherein combustion products are emitted directly into the ambient air". That takes in a recreational fire. The cautious course (call) is unchanged; the sentence now rests on 8.D and 7.J.

**m4. Fire row: Stage II list item cut.** 14.C.1.d bans "Welding, grinding metal or operating an acetylene or similar torch"; the row dropped grinding. Restored.

**m5. Camping row: an "only" the code doesn't say, and an incomplete "only if".**
- "Commercial camping on private land is allowed only as an accessory use to agriculture or agritourism": 2.3.5.1 doesn't say "only", and the next sentence gives campgrounds and RV parks as a second route. Reworded without "only".
- The landowner camping permit "only if" list left out 5.2.9.4.C.2 (an association letter) and C.7 (no waste, graywater included, discharged or left to build up). Both added, so the "only if" is the whole list.

**m6. Dog row: "bi-annually" read as every two years.** The word can mean twice a year or every two years, and the resolution doesn't define it. The row stated the two-year reading as the rule. It now quotes the word and says the resolution doesn't say which. The harboring definition (1.2: keeping and caring for a dog, or providing a premises to which it returns for food, shelter or care) is added, since the owner definition turns on "harbors" and it bears on the landlord question the row leaves for the courts.

**m7. Lodging tax row: "raise the tax by 4 percent".** The county's news item says "a 4% increase to the county-wide lodging tax". Its revenue estimate suggests four percentage points, but the item doesn't say that, and "by 4 percent" reads as a fraction of 1.9. The body now quotes the item's words. It also adds what the sources do show: the county's Lodging Tax page, fetched December 10, 2026, still says "The current 1.9% Lodging Tax", and its history ends with the 2025 state authorization. Nothing is said about 1A's result.

**m8. Heater row: a third gas-log deletion missed.** Exhibit E (the mechanical code, page 33) also deletes IMC 903.3, "Unvented gas log heaters. [Delete this subsection in its entirety.]" The row's notes say the exhibits other than B, D and I were searched; this one wasn't caught. Added to the deletions bullet and the citation line.

### Notes only (no edit)
- **n1. Property maintenance code row.** The Adopted Codes page also leaves out the 2021 swimming pool and spa code and the 1997 dangerous buildings code, adopted or re-adopted by the same ordinance (sections 10, 14). So the page's list looks incomplete rather than evidence of a repeal; the row's "ask the department" sentence is still right and needs no change.
- **n2. Ordinance 2023-02 numbers two sections 13 and two 14** (National Electrical Code and dangerous buildings, then permit fees and footings). The property maintenance citation line's "14" is ambiguous; the body doesn't cite it.
- **n3. Trash row.** 2.6.1.3.D (pickup) is "The applicant shall provide" and lists "the growth of bacteria or mold" too; the row joins it to the shared dumpster sentence. Not wrong for a landlord, so no change.
- **n4. Dog row.** Section 1.4's last sentence (the resolution doesn't apply to police dogs) is left out; it doesn't matter to a landlord.
- **n5. Lodging tax row.** Ballot Measure 1A's result could be its own LEAD line beside the 1990 resolution line. It is now recorded in the notes; a line is optional.

### Checked and sound (no finding)
- **Short-term rental row:** section 6 quoted exactly. The long-term rental gloss ("doesn't by itself avoid the license: if the occupancy is meant to resemble a short stay, an unlicensed owner is in violation") says no more than the sentence. The definitions (fewer than 30 consecutive calendar days; 30 or more to a single renter or lessee) are whole. Cap 310, waiting list, one application a year per ownership interest, one dwelling per multi-unit property, one-year term, no transfer, all match. Application items, inspection, award conditions, use standards and the local agent's 24 hours and one hour match. Fees $650, $400 and $350 match Appendix B. The cure (14 days, suspension, revocation after 30 days suspended without the Director's written approval) matches section 15. The bed and breakfast definition matches. The penalty paragraph matches LUC 5.3 and 30-28-124 as amended.
- **Lodging tax row:** 1.9 percent, "less than 30 consecutive days", the 1990 and 2022 history, DR 1003's "Chaffee County limits | 1.90%", the DR 1485 quarterly return, 30-11-107.5(1)'s municipal exception and (2)(c)'s provider liability, and 5.65 percent (2.9 plus 2.75), all match.
- **ADU row:** checked against Division 2.3.3 line by line: the uses list, detached for single-unit homes, Table 2.3.3.4's two size bands and zones, one ADU and a second only with public water and sewer and within density, principal conversion, water and wastewater verified at building permit, parking. Division 2.3.4 matches. The state ADU law sentence matches 29-35-402(21)(b) and 403(2)(b); the five CDPs and their household counts match the notes.
- **Camping row:** 2.3.7.2.A quoted exactly, both passages; B's "occupant" is "a lessee of the property whose lease term is 30 days or longer", given exactly; C's 90 days and 5.2.9.4's six months, renewable twice, match. The code's two wrong cross-references are rightly kept out of the body.
- **Fire row:** Stage I exemptions a to d given fully, including "on private property" and "Charcoal grill fires at private residences"; Stage II exemptions a to c given fully, so charcoal grills and fire pits are out in Stage II; no-burn day text quoted exactly; 9's exempt list, 7.M's materials, 12.B's times and 12.C's setbacks match; the September 21, 2026 lifting and the Dispatch number match the Sheriff's page and guide.
- **Septic row:** 43.14.A and 1.8's owner sentence quoted exactly; the service contract, 30-day copy, two inspections in year one then yearly, permits, repair period, Board-only variances, licensing, bedroom sizing, unfinished space and no transfer inspections all match; 43.4.O.2.a matches; 1.2.C reaches the towns, as the row says.
- **Trash row:** 2.6.1.3.B quoted exactly; WPRC and WRRC definitions whole; 5.1.3.1.B.2 given correctly.
- **Weeds row:** Article I section I.A (Chaffee and Lake), Article II sections II to V and the "Failure to Pay Assessment" paragraph (15 percent, certified mail, 33 days, lien) match; 35-5.5-118.5 reaches "any county ordinance, resolution, rule, or other regulation implementing this article 5.5", so no "for the courts" is needed (question 7 of the drafter's judgment calls).
- **Property maintenance code row:** section 9 and Exhibit I (101.1, 103.1, 107.1, 107.3, 108.1) match; section 18's entry power and section 22's penalty adoption match; 30-28-209 as amended matches, with "for the courts" on the existing-building exception.
- **Heater row:** "Unvented room heaters are prohibited." in both G2445 and IFGC 621; R1004.4, G2406.2 exceptions 3 and 4, IFGC 303.3 exceptions 3 and 4, 406.6.4 and 406.6.5 match.
- **No research wording in any body or title** (searched for search, found, site, OCR, scan, on disk, row, checker).
- **Local never overrides state:** every row adds; the septic and trash rows keep 38-12-506's limits on shifting duties; the ADU row says the state ADU law doesn't reach the county without overriding the state row. No flags are proposed, and none is needed.

## Answers to the drafter's questions
1. **Currency.** No saved source shows a Land Use Code amendment after September 16, 2025: the county's Land Use Code page, fetched December 10, 2026, still says the code "was amended on September 16, 2025", and every page footer agrees. That is the county's own statement, but it isn't the minutes read the other units closed on. Ballot Measure 1A's result isn't in any saved source; the county page's "current 1.9%" and DR 1003's July 2026 1.90% settle the rate the row states, and with m7 the row says nothing about 1A's result.
2. **Historic sites.** Yes. Section 2 says they "are exempt from the permit issuance requirement and shall not count against the maximum number of licenses" but must meet the section 7 use standards; the row uses the code's own words and keeps the condition.
3. **Dogs.** "Bi-annually" isn't settled by the text (m6). Neither "his premises" (1.1) nor "the premises of the owner" (1.5) is defined, so shared yards stay for the courts, with the cautious course as drafted.
4. **Fire.** Yes: 8.D's "All open burning" with 7.J's definition reaches an exempt recreational fire (m3). The Stage I list is given fully; the Stage II prohibitions had lost "grinding metal" (m4).
5. **Trash.** The row's reading holds. 2.6.1.3.B, unlike C and D, doesn't speak of "the applicant"; 5.1.3.1.B.2 denies conforming status to nonconforming containers; and 5.3.1.2.A.2 applies the enforcement chapter to "the use of any building, structure, or land" in violation of the code. The cautious course (supply them) holds either way.
6. **Property maintenance code.** Nothing on the county's site repeals or narrows section 9: Ordinance 2026-01 amends only the energy code and 2026-02 repeals only the 2021 wildland-urban interface code. The Adopted Codes page omits other codes the same ordinance adopted (n1).
7. **Heaters.** The ICC base text isn't on disk, so nothing about it goes in the body. From the published 2021 codes, as a lead only: exceptions 3 and 4 to IFGC 303.3 and IRC G2406.2 allow a single wall-mounted unvented room heater with an oxygen-depletion shutoff in a bathroom or a bedroom, within size limits; R1004.4 and IMC 903.3 limit unvented gas logs in factory-built fireplaces to listed units. With room heaters banned outright and those deleted, what's left is the general ban on fuel-burning appliances in sleeping rooms, bathrooms, toilet rooms and storage closets, subject to the remaining exceptions (such as direct-vent appliances). The row's cautious course (ask the Building Safety Department before installing gas logs or a gas appliance in a bedroom or bathroom) holds for the strictest case.
8. **"May"/"must", "and"/"or", dropped exceptions.** No "may"/"must" was flipped. Section 2's "or" list was regrouped (S2); "only" was added to the commercial camping sentence (m5). Dropped items: grinding metal (m4), two permit conditions (m5), section 2's use-standards sentence (S2), IMC 903.3 (m8).

## Code currency, row by row (for the next round to close)
- **Can be VERIFIED once this round's fixes are applied and read (rule 80):** lodging tax, dogs, open burning, septic, weeds, property maintenance code, heaters. Each rests on an instrument the county posts as current (Resolution 2001-04 listed as the dog resolution; Ordinance 2025-03 of February 2026; Board of Health Resolution 2025-03 of January 2026; Resolution 2017-61 called "the current Weed Management Plan"; Ordinance 2023-02 with 2026-01 and 2026-02 on the Adopted Codes page). The weeds row's one Land Use Code bullet (3.5.5.1) is a development-review step and doesn't hold the row.
- **Must wait for one currency read:** the short-term rental, ADU, camping and trash rows (Land Use Code), and for the short-term rental row also the cap.
  - **The read that closes them:** the Board's agendas and minutes on the CivicClerk portal (`chaffeecoco.portal.civicclerk.com`), read in Taylor's Chrome, from September 16, 2025 to the latest posted meeting, for (a) any Land Use Code text amendment, Appendix L included, and (b) any resolution under section 3 of Resolution 2024-79 changing the 310 cap (approved by November 1, 2025 for 2026, or by November 1, 2026 for 2027). The portal isn't blocked: a plain request gets only its JavaScript shell, which a browser renders. If it shows nothing on those points, the four rows close on the September 16, 2025 text, recorded in their notes.
  - **If Chrome can't render it either:** the rows close on the county's posted code. The Land Use Code page, fetched December 10, 2026, says "amended on September 16, 2025". The routine allows closing on the published record with the cautious course when only an unpublished record would settle a point. The notes say the minutes couldn't be read, and the cap sentence (m1) already tells the landlord to check the current cap.

## Rule 80: passages edited after this check (read against the source at sync)
1. Fire row: the new 30-15-201 and "for the courts" sentences (S1); the call-in sentence (m3); "grinding metal" (m4); the title's "Permanent" (m2).
2. Short-term rental row: the section 2 planned development sentence (S2); the cap sentence and the title (m1).
3. Camping row: the commercial camping sentence and the permit-conditions list (m5).
4. Dog row: the "bi-annually" clause and the harboring sentence (m6).
5. Lodging tax row: the Ballot Measure 1A sentence (m7).
6. Heater row: the deletions bullet and its citations (m8).
7. Citation lines: the fire row's 30-15-402 line (now with 30-15-201(1)(b)) and the heater row's Ordinance 2023-02 line (now with Exhibit E, IMC 903.3).

## Apply script
- **Path:** `/tmp/claude-1000/s/073765674145/scratchpad/ch1/tools/apply-chaffee-county-r1.py`
- **Usage:** `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/ch1/tools/apply-chaffee-county-r1.py --dry-run`, then the same without `--dry-run`. `--root DIR` points it at a copy of the repo (default: the live repo); any other argument is refused.
- **What it does:** 20 field edits in 6 rows (8 body edits, 2 titles, 6 notes appends) and 3 edits in 2 citation lines (2 citation fields, 1 notes field). It finds rows by id and citation lines by clause id plus their citation text, replaces inside the named field only, and refuses if any old text isn't found exactly once in its field, if a row match isn't unique, or if the record count would change. Line endings are kept: LF in the clauses file, CRLF in the citations file. Status and last_checked are never touched.
- **Tested:** dry run against the live files (all 23 edits ok, nothing written). Applied to a scratch copy: `check-local.py` OK before and after; a field-by-field diff shows only the named fields changed; line-ending counts are unchanged (clauses 6,909 LF, 0 CRLF; citations 2,904 CRLF); 719 and 2,904 records before and after; a second run refuses ("old text found 0 times"). The edited bodies' new quote ("a 4% increase to the county-wide lodging tax") was found in the news item.

## Verdict
2 serious, 8 minor, 5 notes-only. With the script applied and the rule 80 reads done:
- Seven rows can be VERIFIED by round 2 if it is clean.
- The four Land Use Code rows wait only on the CivicClerk currency read described above.
