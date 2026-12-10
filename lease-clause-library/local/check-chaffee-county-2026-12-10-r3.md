# [Local law] Independent check, round 3: Chaffee County (unincorporated), GEOID 08015

*Checker: Claude Code, 2026-12-10. SOP rule 80, round 3 of 3 (the last). Read-only apart from this report and the apply script.*

## Scope and method
- **Rows:** the 11 rows ending `-chaffee-county` in `local-clauses-CO.csv` and their 39 lines in `citations-local-CO.csv`, as they stand after round 2's commit (eb194c1, the last commit touching them).
- **Log:** "### Chaffee County: drafting", "round 1 applied" and "round 2 applied" (2026-12-10); the round 1 and round 2 reports.
- **Read whole, against the rows:**
  - Ordinance 2025-03 (OCR, sections 7 to 18).
  - Resolution 2024-79 (OCR, all 7 pages).
  - Resolution 2001-04 (OCR, all 6 pages).
  - Resolution 2017-61's Article II, sections II to V.
  - Board of Health Resolution 2025-03, sections 1.7 and 1.8 and Appendix A's choices.
  - Land Use Code: 2.3.3.1 to 2.3.4.3; 2.3.5.1 (A to H); 2.3.7.1, 2.3.7.2; 5.2.9.4; 2.6.1.3; 5.1.3.1; 5.3.2.1, 5.3.2.2; the Campground or RV Park, WPRC and WRRC definitions; Table 2.1.3.4's campground line; Appendix B's short-term rental fees.
  - The Lodging Tax page, the Ballot Measure 1A news item and DR 1003's Chaffee line.
  - Statutes, whole sections: C.R.S. 30-15-201; 30-15-402; 30-15-102; 18-1.3-503(1.5); 30-11-107.5(1), (2)(c); 29-35-402(21); 29-35-403(1) to (3); 25-10-113(1), (2); 30-28-209(1); 35-5.5-118.5(1) to (3).
- **Hashes:** all 52 `SOURCES.txt` entries match the files in `raw/`; all 126 `MANIFEST.sha256` entries pass `sha256sum -c`.
- **Quote check:** my own script (`ch3/tools/qc3.py`: alphanumerics only, against the county text, OCR, the restored Land Use Code pages, Regulation 43 and the DR 1003 transcript).
  - All 18 double-quoted passages in the 11 bodies and titles were found.
  - Twenty planted near-miss negatives were all absent, as they should be. Among them: burns out "by 1:00 PM" and "by 3:00 PM"; "eight (8) inches of snow"; containers "four feet by two feet"; charcoal grills "at private residences and campgrounds"; a lease term "60 days or longer"; camping "up to 120 days"; "three additional six-month periods"; "three hundred (300)" licenses; "thirty-one (31)" days; cure in "ten (10) days"; an eight-foot leash; "1,200 sf."; a ten-acre campsite minimum; a "30-minute" drive time; quiet hours from 9 PM; heaters "permitted"; "a 5% increase"; "up to 10%" for inspection.
  - One real passage ("within thirty (30) days of signing") was found, as a positive control.
- **Format:**
  - The 39 citation lines have 10 fields, CRLF, READ (37) or LEAD (2), NEEDS_REVIEW, jurisdiction 08015; the citations file has no bare LF.
  - The 11 rows have 20 fields, LF (the clauses file has 0 CR), NEEDS_REVIEW, inactive, ADDS.
  - `check-local.py` passes on the live files.
- **Parents:** all 10 exist in the joined library (`library.py join`), VERIFIED and tagged CO. Each row's topic matches its parent's, except the fire row's `fire-safety-grilling` under `edu-fire-code-standard-co`, as rounds 1 and 2 noted. The subletting and landscaping clauses say what the rows say they say.
- **No research or process wording** in any body or title.

## Round 2's edits, each read against its source
1. **Fire, 30-15-201 sentence: right.**
   - The elements match (1)(a): "starts or maintains a campfire", "knowingly or recklessly", "Fails to reasonably attend the campfire at all times", "Fails to thoroughly extinguish the campfire before leaving the site".
   - The classes match (1)(b)(I) and (II).
   - The citation `30-15-201(1)` is right.
2. **Fire, burn-times sentence: right as far as it goes.**
   - Daylight only, no ignition before sunrise, 12:00 PM from May 1 to September 30, 2:00 PM from October 1 to April 30, at least six inches of continuous snow cover, and approval by the Fire Chief or Fire Warden all match 12.B.
   - The sentence limits these rules to permitted burns, though 9.A applies them to agricultural burns too: see m1.
3. **Fire, 30-15-402 citation line: right.** The line gives `30-15-402(1), (2)(a) (as amended by HB 26-1239, eff. Aug. 12, 2026); 30-15-201(1)`, and its notes say "rounds 1 and 2". The source note confirms "(1) amended, (HB 26-1239) ... effective August 12".
4. **Short-term rentals, section 2 list: right.**
   - The row lists "planned development approvals or agreements that contemplate short-term rentals, private covenants, or restrictions that prohibit short-term rentals". That is the resolution's three items in its order, with "prohibiting" only on restrictions.
5. **Short-term rentals, "use standards": right.** Section 2 says "the use standards as set forth in Section 7", for both the historic sites and the planned development, agritourism and similar exemptions.
6. **Camping, title: right.** "Tiny Homes Not Installed to State Requirements" follows 2.3.7.2.A's "tiny homes that are not installed according to Colorado Division of Housing requirements".
7. **Camping, paid-camping clause: right.**
   - 2.3.7.2.A allows "Non-commercial camping on private property ... as provided in this Section", and sends commercial private lands camping and campgrounds elsewhere.
   - Resolution 2024-79 section 1 defines a short-term rental as the rental of "all or a portion of a residential structure". So the clause no longer sends a camper to the short-term rental license.
8. **Camping, commercial camping sentence: the "only" is rightly gone, and A and B are given correctly** (agriculture or agritourism, a major accessory use license, five acres from D.1.a). The list of the section's standards still leaves three out: see m4.
9. **ADU, 2.3.3.1.B list: right.**
   - All eleven uses are given in the code's order: single-unit detached dwellings; campgrounds / RV parks; outfitter; indoor and outdoor kennels; large and small animal veterinarians; wildlife rehabilitation; places of assembly; salvage yards; self-storage facilities.
10. **ADU, new citation line: right.** It has 10 fields, CRLF and READ, sits after the census line, and gives Resolution 2024-79 § 5. Section 5 is the eligibility section the body cites.
11. **Dog notes: right.** They now say the draft read "bi-annually" as every two years and that round 1 left the word open. That matches the body.

## Findings

### Serious
None.

### Minor

**m1. Fire row: the burn-times sentence covers only permitted burns, and drops 12.C's ditch-burning variance.**
- **What the ordinance says.**
  - Section 9.A: "Agricultural burning is exempt from permitting but must conduct burns in accordance with Section 12 and are subject to Fire Restrictions as set forth in Section 14."
  - Section 12.C goes on: "For agricultural ditch burning where compliance with these setbacks is impractical due to proximity of structures or property lines, the Fire Chief or Fire Warden may grant a variance with additional safety measures."
- **What the row says.** "Permitted burns are allowed only in daylight ...". It lists agricultural burning among the exempt fires "still subject to fire restrictions", so an owner of farm or ranch land reads that the daylight, deadline and snow rules don't reach an agricultural burn. It also gives the pile setbacks without the variance.
- **Fix (script):**
  - The sentence starts "Permitted burns, and agricultural burns, which section 9.A also holds to these rules, are allowed only in daylight, ...".
  - The setback clause gains ", and for agricultural ditch burning where those setbacks are impractical the fire chief or fire warden may grant a variance with added safety measures".
  - The cite becomes "(sections 9.A, 12.B, C)".
  - The notes record the change.

**m2. Short-term rental row: section 7.d's agritourism proviso is dropped.**
- **What the resolution says.** 7.d: "Short-term rentals shall not be used for hosting events, such as concerts or weddings. However, this subsection shall not be interpreted to limit agritourism uses that may also include short-term rentals."
- **What the row says.** The event ban, without the proviso. An agritourism operator would read that events are barred.
- **Fix (script):** "..., though that doesn't limit agritourism uses that also include short-term rentals;".

**m3. Short-term rental and ADU rows: section 5's condominium sentence is dropped from the one-dwelling rule.**
- **What the resolution says.** Section 5: "For the purposes of this Section, condominium units shall be considered separate 'properties.'"
- **What the rows say.** Both give "only one dwelling may be licensed" on a property with more than one dwelling unit, without that sentence. An owner of several condominium units in one building could read that only one of them can be licensed.
- **Fix (script):**
  - Short-term rental row: "(each condominium unit counts as its own property)".
  - ADU row: ", each condominium unit counting as its own property".

**m4. Camping row: round 2's list of 2.3.5.1's standards leaves out three.**
- **What the code says.** 2.3.5.1 also has:
  - D.6: "Campsites are prohibited in the 100-year floodplain, floodway, fluvial hazard areas, and airport overlay district."
  - D.7: fire pits with "a permanent structure with fire grate".
  - E.3: "Refuse Collection".
- **What the row says.** The sentence is written as the section's whole list ("subject to the section's standards on supervision, campsite density, size and setbacks, sanitation, fire protection, seasonal limits, quiet hours and signage").
- **Fix (script):** "... size and setbacks, places where campsites are barred, fire pits, sanitation, fire protection, refuse, seasonal limits, quiet hours and signage (section 2.3.5.1)."

### Notes only (no edit)
- **n1. ADU row: "One ADU is allowed per property".** 2.3.3.7 says "One ADU may be allowed per subject property in accordance with the standards of this Division". The bullets around it give those standards, and the sentence's point is the number, so it is left as is. If the row is touched again, "may be allowed" would follow the code more closely.
- **n2. Fire row, Stage II: "charcoal grills and fire pits may not be used".**
  - 14.C.2.a exempts "LP gas or liquid fueled barbeque stoves and appliances which allow the operator to turn the flame on and off". A gas fire pit with an on/off valve may be such an appliance.
  - The row's reading is the stricter one, and it holds as the cautious course, so no change.
- **n3. Septic row's 25-10-113 sentence** names three of 25-10-113(1)'s seven offenses. It doesn't present them as the whole list, and it is the VERIFIED Montezuma and Routt wording, so no change.
- **n4. Lodging tax page:** its narrative says voters approved the expanded use "Since 2023", while its history gives 2022 (a vote in 2022, in effect January 1, 2023). The row's "in 2022" follows the history, so no change.

### Checked and sound (no finding)
- **Short-term rentals:**
  - The definitions (fewer than 30 consecutive calendar days; 30 or more to a single renter or lessee) are whole, and both section 6 passages are quoted exactly.
  - These match: the cap of 310 "within unincorporated Chaffee County", the waiting list, the November 1 revision, one application a year per ownership interest, the one-year term, lapse, no transfer, the application items a to f, the inspection, section 11's award conditions, quiet hours, nuisance, occupancy, the listing number and posting, and the local agent's 24 hours and one hour.
  - The fees ($650, $400, $350) and section 15's 14 and 30 days match.
  - The Land Use Code penalty paragraph matches 5.3.2.1, 5.3.2.2.B and 30-28-124 as amended.
- **Lodging tax:**
  - These match: 1.9 percent, "less than 30 consecutive days", the 1990 and 2022 history, "a 4% increase to the county-wide lodging tax", the county page's "The current 1.9% Lodging Tax", and DR 1003's "Chaffee County limits | 1.90%".
  - So do 30-11-107.5(1)'s municipal exception and (2)(c)'s quarterly return.
- **ADU:**
  - 2.3.3.2 to 2.3.3.8, 2.3.4.1.B and 2.3.4.3 are as given.
  - The state ADU sentence matches 29-35-402(21)(b) and 403(2)(b).
- **Camping:**
  - 2.3.7.2.A is quoted exactly, and B's occupant ("a lessee of the property whose lease term is 30 days or longer") is given exactly.
  - These match: C's 90 days; 5.2.9.4's six months renewable twice; all eight C conditions; and the campground definition ("short-term accommodations to guests in tents, and may include ... recreational vehicles").
- **Dogs:**
  - Sections 1.1, 1.2, 1.4, 1.5, 2.1, 3.1, 3.3, 3.5, 3.6, 4.1 to 4.4, 5.1 to 5.5, 6.2 to 6.4 and 7.1 are as given.
  - The penalties match 30-15-102(1), (2) and 18-1.3-503(1.5).
  - The cautious course uses 5.5's three means and D's muzzle, so it holds for the stricter case.
- **Fire:**
  - Sections 6, 7.J, 7.M, 8, 9, 10.A, 11.A, 11.B, 12.C, 14.A to D and 15.B are as given.
  - Stage II's three exemptions are the only ones, and the no-burn day quote is exact.
  - The penalty paragraph matches 15.B. The "for the courts" sentence stands: the ordinance's "class 2 petty offense" and "six months imprisonment" don't match 30-15-402(1)'s civil infraction or 30-15-201(1)(b).
- **Septic:**
  - 1.8.C's quote and its two inspections at six-month intervals, then yearly, match.
  - The contract copy "within thirty (30) days of signing", Board of Health variances after a public hearing, the bedroom sizing, 150 square feet of unfinished space and no transfer-of-title inspections all match.
  - 25-10-113(1), (2) ($50 a day) match.
- **Trash:** 2.6.1.3.A, B and D, the WPRC and WRRC definitions, and 5.1.3.1.B.2 are as given. Round 2's n1 (A's other conditions) still holds as a note.
- **Weeds:**
  - Article I section I.A (Chaffee and Lake) matches.
  - Article II matches: II (injunction), III (written notice to the property owner, ten days, warrant or order), IV (up to 15 percent, certified mail to the landowner or occupant, no defense), and V (33 days, lien).
  - 35-5.5-118.5(1) to (3) as amended match.
- **Property maintenance code and heaters:** both are untouched since round 1. Their quotes pass. 30-28-209(1) as amended matches the penalty paragraph, including the existing-building exception.
- **Local never overrides state:** every row adds. The septic and trash rows keep 38-12-506's limits, so no flag is needed.

## Code currency, row by row
- **Can be VERIFIED now, once m1's passage is read (rule 80):** lodging tax, dogs, open burning, septic, weeds, property maintenance code, heaters.
  - Six of these are clean this round and untouched by the script: lodging tax, dogs, septic, weeds, property maintenance code and heaters.
  - Open burning changes only in m1's sentence.
  - Each rests on an instrument the county posts as current: the 1.9 percent rate on the county page and in DR 1003 for July 2026; Resolution 2001-04 on the Public Notices page; Ordinance 2025-03 of February 17, 2026, linked from the Sheriff's page; Board of Health Resolution 2025-03, effective January 1, 2026; Resolution 2017-61 as "the current Weed Management Plan"; and Ordinance 2023-02, with 2026-01 and 2026-02, on the Adopted Codes page.
  - The weeds row's Land Use Code bullet (3.5.5.1) is a development-review step and doesn't hold the row.
- **Wait for the currency read: short-term rentals, ADUs, camping, trash.**
  - **Where the closing condition is stated.** It is in round 2's report and the "round 2 applied" log entry. Until now the four rows' own notes said only that later amendments "couldn't be listed" (the short-term rental row also mentioned the cap).
  - **What the script adds.** It writes the closing condition into each of the four rows' notes, so a later pass can close from the row alone. Each note names:
    - the record: the Board's agendas and minutes from September 16, 2025 to the latest posted meeting, on the CivicClerk portal, read in Chrome;
    - the parts of the code that must show no amendment, for that row;
    - for the short-term rental row, also: no resolution under section 3 changing the 310 cap (approved by November 1, 2025 for 2026, or by November 1, 2026 for 2027), and none under section 4 setting a per-owner limit;
    - what closes the row: the September 16, 2025 text if nothing is found, or, if Chrome can't render the portal, the county's posted code under the published-record rule, with the notes saying the minutes couldn't be read.

## Rule 80: passages edited after this check (read against the source at sync)
1. **Fire row:** the burn-times sentence, from "Permitted burns, and agricultural burns" through "(sections 9.A, 12.B, C)". Read against Ordinance 2025-03 sections 9.A, 12.B and 12.C (OCR page 4, "A." under Section 9; page 6).
2. **Short-term rental row:**
   - the event-ban clause in "Running one", against Resolution 2024-79 section 7.d;
   - "(each condominium unit counts as its own property)" in "Licenses are limited", against section 5.
3. **ADU row:** ", each condominium unit counting as its own property" in "Renting it", against Resolution 2024-79 section 5.
4. **Camping row:** the commercial camping sentence's list of standards, against Land Use Code 2.3.5.1.C to H (D.6, D.7 and E.3 are the additions).
5. **Notes only:** the round 3 and currency sentences in the fire, short-term rental, ADU, camping and trash rows.
6. **Citation lines:** none changed. The fire row's Ordinance 2025-03 line (§§ 6 to 12, 14, 15) and the ADU row's Resolution 2024-79 § 5 line already cover the new passages.

## Apply script
- **Path:** `/tmp/claude-1000/s/073765674145/scratchpad/ch3/tools/apply-chaffee-county-r3.py`
- **Usage:**
  - Dry run first: `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/ch3/tools/apply-chaffee-county-r3.py --dry-run`.
  - Then the same command without `--dry-run`.
  - `--root DIR` points it at a copy of the repo (default: the live repo); any other argument is refused.
- **What it does:**
  - **Edits:** 11 field edits in 5 rows: 6 body edits and 5 notes appends, four of them carrying the currency condition. No citation edits.
  - **Matching:** rows are found by id. Edits replace inside the named field only, with the field's quoting kept.
  - **Refusals:** it refuses the whole run if any old text isn't found exactly once, if an append anchor isn't the end of its field, or if a row match isn't unique. It also refuses if record counts, field counts or line endings would change.
  - **Never touched:** status and last_checked.
- **Tested:**
  - Dry run against the live files: all 11 operations ok, nothing written.
  - Applied to a scratch copy of the five files `check-local.py` reads: `check-local.py` OK before and after.
  - A field-by-field diff shows only the 9 named fields changed (fire, short-term rental, ADU and camping bodyText and notes; trash notes).
  - The clauses file stays at 6,997 LF and 0 CR, and 730 records. The citations file is byte-identical.
  - A second run on the applied copy refuses ("old text found 0 times").
  - An unrecognized argument is refused.
  - The scratch copy has been deleted.

## Verdict
0 serious, 4 minor, 4 notes-only.
- **Round 2's edits:** its 14 field edits and 2 citation changes were each read against the source, and all hold. The one gap is in the burn-times sentence (m1), which round 2 checked only for 12.B's own terms.
- **This was the last round.** With the script applied and the passages above read under rule 80:
  - Seven rows can be VERIFIED: lodging tax, dogs, open burning, septic, weeds, property maintenance code, heaters.
  - Four rows (short-term rentals, ADUs, camping, trash) close on the currency read, whose condition is now written in each row's notes.
