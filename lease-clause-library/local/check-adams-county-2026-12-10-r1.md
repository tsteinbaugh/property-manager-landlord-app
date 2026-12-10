# Check round 1: Adams County (unincorporated, GEOID 08001), 2026-12-10

[Local law] Independent checker, round 1 of at most 3 (SOP rule 80). This round worked only from the saved corpus. Nothing was fetched, and no repo file was edited apart from this report.

## Counts
- **Rows:** 10, all `-adams-county`: LANDLORD_EDUCATION, ADDS, jurisdiction 08001, NEEDS_REVIEW and inactive. Every parent row exists in the joined library, is VERIFIED, is tagged CO, and has the topic the row says.
- **Citation lines:** 36, of which 29 are READ and 7 LEAD. The local-clauses file uses LF line endings and the citations file uses CRLF (2,211 lines).
- **Hashes:** all six files in `chrome-2026-12-09/` match `MANIFEST.sha256` and `SOURCES.txt`.
- **Quotes:** I checked all 12 double-quoted passages in the bodies against the saved text. For amended sections I used the marked copies with `[--...--]` removed and the `[++ ++]` marks dropped. All 12 were found.
- **Planted near-miss negatives:** 19 planted, all absent as they should be. Examples: "in excess of 12 inches", "shall expire two (2) years", "within two hours of notification", "more than six (6) cars", "three (3) persons per bedroom", "1 person per 150 square feet", "minimum temperature of 70°F", "within 12 feet (3 m) of any structure", "For a minimum of three (3) years", "consecutive period in excess of thirty (30) minutes", "including fifteen percent for inspection", "sixty-five percent (65%) of the households" and "a fine of $25 and a surcharge of $6".
- **Figures:** I read every figure in the 10 bodies against its source and found no wrong figure. They include:
  - short-term rentals: 30 days, 180 days, 1 year, 12 people, 1 hour, 5 days, 5 cars, 2 per bedroom plus 4 or 1 per 200 sq ft, 3 business days, 2 years;
  - ADU: 40% or 750 sq ft, 1,500 and 500 sq ft, 5 ft, 25 ft, 10 ft, January 1, 2024;
  - IPMC: 70 and 50 sq ft, 6 inches, 16 mesh, 68°F, 65°F, 30°F, 3 ft and 2 ft;
  - fire code: 10 ft and 2½ lb;
  - blight ordinance: 30 days, 14 days, 10% and 5%, 60 days, 10% penalty, double and triple;
  - stormwater ordinance: 10 days, 5%, 60 days, $500 and $750;
  - parking ordinance: 60%, two visitor permits, $15 and $6, 2 hours, 3 tickets in 24 hours, 48 hours;
  - animal code: 30 days, 6 months, 20, 10 and 120 minutes, 7 a.m. to 9 p.m., the fine table, $300 and 10 days, $75/$150/$300/$1,000, 35 acres, 10 dogs or cats;
  - state law: 30-28-124 and 30-28-209 ($100 to $2,650; $500, $1,000 and $2,650; ten days; 10% plus lien), 30-15-402 ($1,000 and the $10 surcharge), 30-15-102(2) (class 2 misdemeanor);
  - every ordinance date and effective date.
- **Findings:** 0 serious, 9 minor. 8 of them are fixed by the apply script (14 row fields in 7 rows and 1 citation line). The ninth (M10) leaves the row as drafted.

## Drafter's points, answered
1. **Ordinance No. 12 cites "C.R.S. § 30-28-409".** Confirmed in the plain text and in the marked copy. The 2026 C.R.S. title 30 contents end article 28 at 30-28-404, and there is no 30-28-409 anywhere in the title. Ordinance No. 4's section 6 cites 30-15-402, correctly. The rows handle this correctly: they give the ordinance's own fine ($1,000 per violation, each day separate) and then the 30-28-209 paragraph. A building code adopted under part 2 (Ordinance No. 12, section 3, "Pursuant to C.R.S. § 30-28-201") falls under 30-28-209. No change.
2. **IPMC adopted under "International Building Codes".** The drafter's reading holds:
   - section 4 names "Section 106 of the International Property Maintenance Code";
   - section 5(1) defines IPMC;
   - section 5 says sections it doesn't list "are adopted as written";
   - section 5(12) amends the "2024 International Property Maintenance Code".
   No change.
3. **Ordinance No. 11: "person" against lessee and tenant duties.** "Person" is defined as acting as owner or as the owner's agent (section 2). Sections 5.D (second sentence), 8, 9 and 11 name the lessee and tenant expressly. The body follows that rule everywhere except "What's banned", which said "No one may". That is fixed in M6.
4. **Fourth-offense at-large fines.** Ordinance No. 6, 5-3 gives $75/$150/$300 for "3 or more", while the Animal Control Code's 6-3 table gives $75/$150/$300/$1,000 for "4 or more". Ordinance No. 6 is the enacting ordinance, and its own cap is $1,000 (5-1). Its "Habitual Ordinance violations" fine ($1,000, after 3 or more convictions in 12 months, 4-1(c)) covers most fourth offenses anyway. Stating Ordinance No. 6's schedule plus the $1,000 habitual line is the cautious, sourced reading. No change.
5. **The animal code's territory.** Part 1 of article 15 (30-15-101 to 105) states no territory, so the hedged opening ("This entry covers...") is right. Ordinance No. 6 rests on 30-15-401(1)(e), and 30-15-401(2)(a)(I) makes part 4 ordinances apply "throughout the unincorporated area of the county" and in a city or town that elects. That supports the opening, and I recorded it in the dogs row's notes as a lead. Body unchanged.
6. **ADU districts.** The table reads correctly: P in A-1 to A-3, RE, R-1-C, R-2 to R-4, C-0 to C-5, I-1 to I-3, CO and P-L; "-" in MH, MU, NP, RP and NA. Applicability says "any residential zoning district". Stating both without reconciling them is fine. No change.
7. **The vacation rental use table.** It reads correctly: P in A-1 to A-3, RE, R-1-C, R-2 to R-4, C-0 to C-5 and I-1; "-" in MH, MU, I-2, I-3, CO, P-L, NP, RP and NA. The short-term rental row has no line in the table and is allowed "in any dwelling" by 4-03-03-02-11. "A lease for longer than 30 days is outside these rules" fits "periods of thirty days or fewer". The license-term quote is exact. No change.
8. **ADU and C.R.S. 29-35-401 to 404.** I read 29-35-402(6), (12), (16) and (21), 29-35-403(1) to (4) and 29-35-404 myself. Part 4's duties (403) bind only a "subject jurisdiction". For a county, 402(21)(b) makes that "the portion of a county that is both within a census designated place with a population of forty thousand or more, as reported in the most recent decennial census, and within a metropolitan planning organization".
   - The 2020 place file puts ten census designated places in Adams County. Two of them, Strasburg and Watkins, are shared with Arapahoe, and none is shared with any larger place.
   - The largest is Sherrelwood, with 6,314 households (ACS B25003, ±400). At any plausible household size that is far below 40,000 people.
   - The test counts population, while the row counts households. That is the same proxy the VERIFIED Garfield County row uses, and "doesn't appear to reach" hedges the missing decennial count.
   - 404 (certification as a supportive jurisdiction) is voluntary, so the row's "reaches a county only in the part..." is right for the law's duties.
   - The county's ADU section closely tracks 403's parking, rear-setback, size and RV wording, which suggests it complies voluntarily. That doesn't change the row.
   - The "no owner-occupancy" sentence is limited to "the ADU section" in the body, and the title now says the same (M9).
9. **Household row and 29-20-111.** 29-20-111(3) and (4) were read, and the row's paragraph matches them, keeping both permitted bases. 11-02-211 is quoted correctly, and the IPMC 404.4.1, 404.4.4 and 404.5 statements match the base text. The room-by-room sentence ("for the courts", one lease as the cautious course) follows the VERIFIED La Plata and Montrose rows. No change to the body; the notes and one citation line had wrongly said Table 404.5 wasn't saved (M2).
10. **Heat row.** 602.3 as amended reads exactly as quoted, with only the period struck. Exceptions 1 and 2 are unmarked and kept. 602.5, 602.2 and 601.2 match the base text.
    - The drafter dropped 602.2's 65°F parenthetical in the belief that the saved base text had no exception. It does: the "Exception:" line follows 602.2 in `ipmc2024-ch6-601-602.txt`. This is M1.
    - Against C.R.S. 38-12-503 and 505: the row cites neither. Its closing sentence points to the parent, whose October-to-April presumption is the state rule. It doesn't contradict them: it adds a temperature floor where the lease furnishes heat, and the state's habitability duty for heating facilities, 38-12-505(1)(b)(V), still stands.
11. **The proposed flag on `edu-heating-duty-co`.** The sentence "Colorado sets no minimum indoor temperature, so if you want a temperature floor you have to put one in the lease." states silence: it is no requirement, prohibition, deadline or penalty, so it meets the flag rule.
    - The flag's wording is accurate: it names the place, the furnish-heat condition, the 68°F in habitable rooms, bathrooms and toilet rooms, and "no heating season named", and it points to the row.
    - It matches the flags proposed for Boulder, Denver, Fort Collins and the others.
    - No other parent sentence is affected. `edu-fire-code-standard-co` says the state has no fire code for rentals and that a local code becomes a habitability duty, which the Adams fire row fits, as the La Plata and Montrose rows did.
12. **IFC 5601.1.3 (fireworks).** Only the plain text was saved. Exceptions 5 and 6 cite C.R.S. 12-28-101(8) and DSR 4-05-02-06, which the model IFC can't contain, so they must be county additions. Whether the county struck any of model Exceptions 1 to 4 can't be seen without the page marks. The row names only Exception 3 (displays), 5 and 6. This stays a lead: confirm the marks in Chrome before round 2 or at the spot-check. No change.

## Findings (old text → new text)

**M1, minor. `edu-indoor-heat-adams-county`: an exception was dropped.** The body leaves out 602.2's exception, which is in the saved base text. The rule is to keep the source's exceptions.
- bodyText: "able to keep 68°F in those rooms at the winter outdoor design temperature, and cooking" → "able to keep 68°F in those rooms at the winter outdoor design temperature (65°F where the average monthly temperature is above 30°F), and cooking"
- notes: "602.2's base sentence on design temperature: the body drops the Littleton row's parenthetical '(65°F where the average monthly temperature is above 30°F)' because 602.2's exception isn't in the saved base text line: for the checkers." → "602.2's exception ('In areas where the average monthly temperature is above 30°F (-1°C), a minimum temperature of 65°F (18°C) shall be maintained.') is in the saved base text, on the line after 602.2, so the body keeps it as the Littleton row's parenthetical (check round 1, 2026-12-10)."

**M2, minor. `edu-household-definition-adams-county`, notes and one citation line: Table 404.5 is saved.** It is line 13 of `ipmc2024-ch4-401-404.txt`.
- notes: "(Table 404.5's figures not saved; not stated)" → "(Table 404.5 is saved in the same file: living room 120/120/150 and dining room none/80/100 square feet for 1-2, 3-5 and 6 or more occupants; its figures not stated; check round 1)"
- The citation line "Adams County Ordinance No. 12 ... §§ 1, 3, 5(12); 2024 IPMC §§ 404.4.1, 404.4.4, 404.5", notes: "(Table 404.5 not saved)." → "(Table 404.5 is saved there too; its figures not stated)."
- The log's leads list also names "Table 404.5". Correct it at merge; the log isn't edited here.

**M3, minor. `edu-short-term-rental-adams-county`: the two-year bar says more than the text.** The source reads "with the exception that a new application by a new property owner, proven to be unaffiliated ..., may be considered" (4-03-03-02-11 and 4-07-02-07).
- bodyText: "for at least two years, unless a new owner proven to be unaffiliated with the old one applies." → "for at least two years, though an application from a new owner proven to be unaffiliated with the old one may be considered."
- notes: a round-1 sentence is appended after "Drafted 2026-12-09 ... for the check rounds."

**M4, minor. `edu-property-maintenance-code-adams-county`: 301.2's occupancy bar.** 301.2 bars occupying "as owner-occupant" or letting another person occupy. "No one may occupy" reads as if it barred the tenant.
- bodyText: "and no one may occupy, or let another person occupy, premises that" → "and an owner may not live in, or let anyone else occupy, premises that"

**M5, minor. The same row: "three sections".** Section 5(12) amends five IPMC sections: 101.1, 302.4, 304.14, 602.3 and 602.4. The bullets list the three that matter at a rental.
- bodyText: "The county changed three sections:" → "Three of the county's changes matter at a rental:"
- notes: a round-1 sentence covering M4 and M5 is appended.

**M6, minor. `edu-stormwater-watercourses-adams-county`: "No one may" in 5.A.** 5.A.1 says "No person", and "person" means an owner or the owner's agent. 5.A.2 names no one. The drafter's own rule is to name only the parties a sentence names.
- bodyText: "- **What's banned.** No one may discharge into the storm drainage system or watercourses pollutants that cause or contribute to a violation of water quality standards, or put pollutants where they threaten such a discharge;" → "- **What's banned.** Discharging into the storm drainage system or watercourses pollutants that cause or contribute to a violation of water quality standards, or putting pollutants where they threaten such a discharge, is banned;"
- notes: a round-1 sentence is appended.

**M7, minor. `edu-dogs-cats-adams-county`: the confinement sentence reads as "both" when the rules are "either".** 4-03-03-02-08 applies on any parcel under 35 acres. 4-25-01 applies "Except in agricultural zone districts" and leaves pets unregulated in "agricultural zone districts of more than thirty-five (35) acres". So pets must be penned everywhere except agricultural land of 35 acres or more. The old wording ("on a parcel under 35 acres and in every district except the agricultural ones") can be read as requiring both conditions.
- bodyText: "on a parcel under 35 acres and in every district except the agricultural ones (Development" → "on any parcel under 35 acres and on any parcel outside the agricultural districts; only agricultural land of 35 acres or more is left out (Development"

**M8, minor. The same row: the heat bullet.** 5-5 covers "Any unspayed dog in the stage of estrus", and the title says "Dogs and Cats".
- bodyText: "- **Females in heat** must be confined" → "- **A female dog in heat** must be confined"
- notes: a round-1 sentence is appended, covering M7, M8 and the 30-15-401(2)(a)(I) territory lead.

**M9, minor. `edu-accessory-dwelling-adams-county`: the title states more than the body.** The body says only that "The ADU section sets no owner-occupancy requirement", because the rest of the DSR wasn't searched.
- title: "... Never Sold Apart, and No Owner-Occupancy Rule" → "... Never Sold Apart, and No Owner-Occupancy Rule in the ADU Section"

**M10, minor, not changed.** I considered and left these as drafted:
- the stormwater title's "Only Rain" (a common slogan; the body lists the exempt discharges);
- the parking row's advice to "pass the household's visitor permits on to the next tenant" (advice that follows from 3.3(j)'s per-household permits, not a statement of law);
- the grill row's "the rule binds whoever lights the grill" (4104.2 is phrased "shall be used or kindled", which fits).

## Also checked, holding
- **Openings.** All ten openings name the ten incorporated places that the 2020 place file puts in Adams County. Territory rests on 30-28-111(1) for zoning, on Ordinance No. 12 section 3 and 30-28-201(1) for building codes, on Ordinance No. 4 section 3 (with farms and ranches excepted) for the fire code, and on Ordinance No. 3 I.A, Ordinance No. 11 section 3 and Ordinance No. 16 sections 1.2 and 3.1 for those ordinances.
- **Short-term rentals.** I read every standard in both sections. The 30-day lead time, the one-hour response, the parking plan in the rental agreement, the occupancy formula, the septic cap, revocation with appeal, and the Good Neighbor Guidelines (short-term rental only) all match.
- **Blight ordinance.** The 14 days, the hearing, the warrant, the 10% (weeds and brush) and 5% (rubbish) assessments, the lien priority, the 60 days plus 10%, and the doubled and tripled assessment all match. The hauler exemption 3.C(c) matches.
- **Stormwater.** Sections 5.B, 5.C, 5.D, 6, 8, 9, 10, 11, 12 and 13 match. 30-15-402(1) is quoted correctly.
- **Parking.** Ordinance No. 16 matches, including 3.2's rule that the vehicle owner is liable.
- **Fire code.** The 4104.2 quote and its five exceptions match the marked copy. Ordinance No. 4 section 6 and 30-15-402(1) and (2)(a) match.
- **Penalty paragraphs.** The 30-28-124 and 30-28-209 paragraphs match the 2026 text as amended by HB 26-1239. The 38-12-503(2)(b), (3)(e)(I) and (4)(a)(II) paragraph matches the statute and the VERIFIED Larimer row.
- **Plain language.** The titles and bodies contain no research notes, process words or row ids. "The library's ... clause" is used as in the VERIFIED Mesa and Montrose rows.
- **Points only a court could settle.** Each is stated with a cautious course: Exception 2 month by month (keep 68°F), room-by-room leases (one lease), and 30-28-209's grandfathering against the IPMC (act on any county order).

## Leads (no change this round)
- The IFC 5601.1.3 page marks (see point 12).
- C.R.S. 30-15-401(2)(a)(I) for Ordinance No. 6's territory, and for the other part 4 ordinances (No. 11 and No. 16 already state theirs).
- The 2020 decennial population of Sherrelwood and of the other census designated places in the county, which would replace the household proxy.
- Already logged by the drafter: the DSR as a whole, the 2024 IPMC chapter 1, C.R.S. 12-28-101(8), and the parking districts in force.

## Apply script
`/tmp/claude-1000/s/073765674145/scratchpad/ad1/tools/apply-adams-county-r1.py <repo>/lease-clause-library/local [--dry-run]`.
- **What it edits:** 14 named fields of 7 rows by id (LF file), and 1 citation line found by clause_id plus a citation prefix (CRLF file).
- **Safeguards:** it refuses any edit whose old text isn't found exactly once in its field and in the raw row or line. It re-parses each edited row and checks that only the named field changed, and it doesn't touch status or last_checked.
- **Test:** I ran it on a scratch copy (`/tmp/claude-1000/s/073765674145/scratchpad/ad1/scratchrepo/`). The dry run and the real run were both clean, `check-local: OK`, and the diff covered only the 7 rows and 1 citation line, with line endings and line counts unchanged.
