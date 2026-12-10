# [Local law] Alamosa County (08003, unincorporated): independent check, round 2 (2026-12-10)

Checker: a fresh Claude Code agent with no part in the drafting or in round 1. Read-only on the repo apart from this report; nothing applied.

## Counts
- Rows checked: **11** (every row ending `-alamosa-county`, found by id). All are LANDLORD_EDUCATION, ADDS, inactive, NEEDS_REVIEW, jurisdiction 08003.
- Citation lines checked: **43** (39 READ, 4 LEAD). Every line has 10 fields and CRLF, with no bare LF in the file.
- Findings: **1 serious, 5 minor**, plus 2 notes-only items (n1, n2) and 2 log items.
- Rows with no finding: accessory living area, RV, household, lodging tax, open fires, septic.
- Apply script: `/tmp/claude-1000/s/073765674145/scratchpad/am2/tools/apply-alamosa-county-r2.py`. It makes 13 field edits in 5 rows and 3 citation-field edits.

## What was read
- `docs/local-law.md`.
- The decision log's "Alamosa County: drafting" and "round 1 applied" sections, and round 1's report.
- The 11 rows and their 43 citation lines, and round 1's apply script, which holds each round 1 edit's old and new text.
- Parents, from a joined copy made with `library.py join` (the copy is deleted). All 11 parents exist, are active, VERIFIED and tagged CO, and share each row's topic_key, with one exception: the fire row's `fire-safety-grilling` under `edu-fire-code-standard-co`, which follows the VERIFIED Montrose and La Plata rows.
- Hashes:
  - `sha256sum -c MANIFEST.sha256` passes.
  - Every `raw/` file matches its SHA-256 in `SOURCES.txt` (77 files).
- County sources, read in the saved text:
  - Ordinance No. 16 (`dc-290`), whole: the resolution, A, B, C, K, L and M.
  - Ordinance No. 18 (`dc-1716`), whole: the recitals and sections 1-19.
  - Ordinance No. 13 (`dc-288`), sections 1-11C.
  - The SVP Code (`dc-901`), whole.
  - The May 27, 2026 adoption notice (`alert-140`), whole.
  - From the LUDC (`dc-231`):
    - 2.3.1.A
    - 2.4.1 and **2.4.6**
    - 3.2
    - 3.4.3 and 3.4.15
    - 3.6.2.A
    - 3.6.3.B, D and J
    - 8.11 and 8.15 (in the code's contents and text)
    - 9.4's headings
    - 10.2-10.4.8
    - these definitions: Bed and breakfast, Boarding house, Dwelling unit, Family, Household, **Kennel** and Urban influence area
  - TA-26-03 (`dc-1905`), for 8.11.4 and 8.15.
  - From the OWTS Regulations (`dc-222`): 43.1, 43.2.D.1, 43.4.B.7.a, D.1, L.1, O.2-O.4, P.1 and Q, 43.6.A.2.d-k, 43.12.C-E and 43.14.A-B.
  - The Building Department page (`179`) and FAQ (`245`).
- State sources, read in the saved 2026 C.R.S.:
  - 30-15-402(1)-(2)
  - 30-15-405
  - 30-11-107.5(1)-(2)
  - 30-28-124(1)
  - 29-20-111
  - 29-25-112(1)
  - 29-35-402(21)
  - 18-18-406(3)(a)(II)-(IV)
- Data files: the DR 1003 transcript (Alamosa 2%, "Alamosa County limits", LMD 4%); the Census place list (Alamosa city, Alamosa East CDP, Hooper town); and B25003 for 0801145 (676 households).
- Consistency:
  - The 30-28-124 paragraph is identical in the zoning rows.
  - The 30-28-209 and 38-12-503 paragraphs in the IPMC row are word for word the VERIFIED Montrose County row.
  - The septic title follows the VERIFIED Garfield, Fremont, Delta and Summit titles.

## Quotes, figures and wording
- **Quotes.** All 17 double-quoted passages in the bodies were found in the saved sources after normalizing to alphanumerics only.
- **Planted near-miss negatives.** Each was correctly absent:
  - "may not be rented or leased separately from the single family dwelling unit"
  - "within one thousand (1,000) feet of any school, park, playground, recreational center, swimming pool, or day care provider"
  - "for the occasional housing of guests of the owners of the principal dwelling"
  - "The operator of the bed and breakfast must be a part-time resident"
  - "is not intended for, nor does it permit, the rental of camping spaces, regardless of compensation, or the hosting of campers"
  - "Fires contained within liquid-fueled or gas-fueled grills"
  - "having financial or property interest in, or having control and custody"
  - "a fine of not more than five hundred dollars for each separate violation"
  - "a period of five (5) or more days in an aggregate calendar month"
  - the K(1) sentence with "biannual" for "annual"
  - One planted negative, "...Transfer of Title Inspection", was found only because it is a prefix of the real text, so it doesn't count.
- **Figures.** Every figure in the 11 bodies was read against its source by eye, and all match:
  - Grow: $500, $1,000 and $5,000; 20 days; 10 percent; 12 and 24 plants.
  - Fire: $250, $500, $750 and $1,000; 180 days; 30 feet; three feet.
  - Dogs: $25-$100 and $300; 90 days; three months to a year; $250-$1,000; three days; a quarter mile; four dogs; seven cats; three miles; 30 days, 36 months and 12 months.
  - Zoning penalties: $100 and $300; 30 days; 14 business days; 5 percent; 15 days.
  - Septic: two business days; 48 hours; 30 days; ten days; $50 a day.
  - SVP: 1,000 feet; 14 and five days; $500, $1,000 and $10.
  - RV: 180 days; 12 and 24 months; four uses; $125; 500 square feet.
  - Lodging and ADU: 2, 4, 2.9, 3 and 5.9 percent; 40,000 people.
- **Research and process wording.** A scan of every title and body found none.

## Round 1's 32 edits, each read in its own sentence against its source
- **Grow, M1.**
  - Section A does say "take effect immediately upon adoption pursuant to C.R.S. §30-15-405".
  - 30-15-402(1) caps fines for an ordinance "adopted ... pursuant to this part 4" at $1,000, and "for the courts" fits.
  - The second sentence's "that part of state law" has no antecedent. The sentence before it names a procedure, not a part. See M1.
- **Fire, Stage 2 grill sentences.**
  - Exemption b reads "Fires contained within liquid-fueled or gas-fueled stoves". Section 7 has each declaration specify "the parameters of the ban".
  - The for-the-courts sentence and the cautious course are right.
  - Under Stage 1 the row says nothing about gas grills, so it states nothing untrue there. No change.
- **Fire, section 8.**
  - The operative text bars open fires "in unincorporated areas of Alamosa County" on a day of a warning "for any part", and says "Any existing burn projects must be extinguished". The row's "anywhere in the unincorporated county" follows that text.
  - The recital speaks only of "those sections ... subject to the 'red flag warning'". The row follows the operative text, which is also the cautious reading. No change.
- **Fire, definition.** The text is "including, but not limited to", "the prescribed burning of irrigation or drainage ditches, fence lines or rows, fields, farmlands". It is now whole and correct.
- **Dogs, 2(o) (M4 in round 1): serious, S1.** Round 1's clause reads 2(o) as lifting 6(a)'s control duty, which 6(a) doesn't support. See S1.
- **Dogs, section 1 training and the leash limit.**
  - "dogs being trained in training facilities" is correct.
  - The closing sentence matches "Nothing in this Section shall be construed to permit any exception or alteration to the leash control requirements on any public park or open space lands where leash control is required by the managing agency".
  - Separately, the hunting-dog item was cut (M3).
- **Dogs, owner definition.** It matches 2(m): "owning, possessing, harboring, keeping, having financial or property interest in, or having control or custody"; "each shall be considered an 'owner'". Correct.
- **Dogs, cat limit.** It matches 3.6.3.B.2 ("accessory to single family detached in all districts"; no limit outside the urban influence area; seven "in any other district"). Correct.
- **Dogs, 11C sanctions.**
  - 11C covers convictions involving bodily injury and habitual offenders, presented to the District Court, "in lieu of or in addition to the specified fine". The listed sanctions (enclosure, spay or neuter, training, euthanasia) appear in (a), (b), (c) and (e).
  - "a court may impose" is a fair restatement of the court's discretion. Correct.
- **RV.**
  - The title's limit to stays outside a permitted RV park or campground matches 3.4.15 ("Long term and year-round use ... is expressly allowed") and the use table (S in RU and C).
  - H's last sentence is now given as for the courts, and the cautious course answers it either way. Correct.
  - H.2.g reads "substantial progress on construction, defined as at least one inspection passed in the prior 180 days and the renewal of the building permit". The row requires both conditions, whichever way the definition is parsed. Correct.
- **Household.**
  - The reason the row gives matches the code: 2.3.1.A's dwelling types are dwelling units, and a dwelling unit is "for one household".
  - 29-20-111(3) ("shall not limit the number of people who may live together in a single dwelling based on familial relationship") supports "A cap of that kind would limit occupancy based on family relationship, which state law bars". Correct.
- **Lodging tax.** 29-25-112(1)(a) reads "the board has the power within the district to levy a marketing and promotion tax on the purchase price paid or charged to persons for rooms or accommodations", and (1)(c) reads "in addition to any other sales or use tax". Correct.
- **IPMC rewrite.** The body now says what the landlord does and makes no claim about the resolution. Correct. The notes still say the row stays NEEDS_REVIEW until the resolution is read, which contradicts round 1's answer 7 (n1).
- **Septic.** The title's written-permission exception matches O.2.c ("without explicit written permission from Alamosa County, such as within a permitted campground or RV park"). O.2.a ("or any such condition that the local public health agency determines to be a public health and/or safety concern") is whole. Correct.
- **SVP, 5(d).** "The County recognized park, playground, school, ..." is restored correctly.
- **8.11.4 note (STR).** TA-26-03 does amend 8.11.4, so the note is right that it touches 8.11.4. But it calls 8.15 "the new 8.15". The posted LUDC already has Section 8.15 Administrative appeals, and TA-26-03 rewrites it ("Section 8.15 shall be amended to read") (n2).
- **New grow citation line.** 30-15-402(1) and 30-15-405 are correct, READ, 10 fields, CRLF.

## Serious finding (applied by the script)

**S1. Dog row: round 1's 2(o) clause reads the ordinance the permissive way and states it as settled.**
- Row text: "so a dog there must be under control, unless the property owner has given permission for it to be there: a dog on private property with the property owner's permission isn't at large (section 2(o))".
- 6(a)'s second sentence is a separate duty: "Any dog off the owner's premises or on private property without the permission of the property owner shall be under control as defined in Section 2(e) above, inside a vehicle or similarly physically confined". An apartment's common yard is "off the owner's premises" under 2(n), whatever the permission, so 6(a) still requires control there. 2(o) says only that such a dog "shall not be considered to be at large".
- In an apartment building, the "property owner" whose permission counts is the landlord. As written, the row tells a landlord they can let tenants' dogs run loose in common yards.
- Old: as above.
- New: `so a dog there must be under control. A dog that isn't under control but is on private property with the property owner's permission isn't considered at large (section 2(o)), but the ordinance still says a dog off its owner's premises must be under control (section 6(a)); how the two fit is for the courts, so the cautious course is to require dogs to be kept under control in those areas even where you allow them there.`

## Minor findings (all applied by the script)

**M1. Grow row: "that part of state law" has no antecedent.**
- The sentence before it names "the state's procedure for county ordinances", and a procedure is not a part.
- New: `The ordinance says it took effect on adoption under the state's law on county ordinances (section A; C.R.S. 30-15-405). Under state law as amended effective August 12, 2026, a violation of a county ordinance adopted under that law is a civil infraction ...`. That law is part 4 of article 15, which 30-15-402(1) names and which contains 30-15-405.
- The ordinance citation line becomes `§§ A, B, C, K, L, M`, since the body now cites section A.

**M2. Dog row: the code's kennel definition counts a fourth dog.**
- 3.6.3.B.1 allows "Up to four dogs over the age of six months" and calls "more than four" a kennel.
- The Definitions define a Kennel as "An establishment for the keeping or breeding of dogs for profit, or having four dogs or more on any premises".
- Added after the kennel sentence: `The code's definitions, though, call any premises with four dogs or more a kennel, so whether a fourth dog makes a kennel is for the courts, and the cautious course is no more than three.`
- The LUDC citation line becomes `Definitions (Kennel and Urban influence area)`. It is written with "and", not a comma, because the field is unquoted.

**M3. Dog row: two shortenings that drop conditions.**
- Section 1 exempts "dogs lawfully locating, pursuing or retrieving wild game in season when accompanied by and under the control of a licensed hunter". The row had "dogs lawfully hunting game in season with a licensed hunter", which drops "under the control of". New: `dogs lawfully locating, pursuing or retrieving game in season while accompanied by and under the control of a licensed hunter`.
- 7A(a) reads "under leash control so as to prevent it from injuring any person or property". The row had "on a leash that prevents it from injuring anyone". New: `under leash control that prevents it from injuring any person or property`.

**M4. Short-term rental row: 2.4.6 was missed.**
- 2.4.6, Uses not specifically listed, reads: "Any use not specifically listed in this LUDC is expressly prohibited, unless the administrator determines, that the use is similar to a permitted individual use or permitted group of uses". A similar use takes that use's standards or special review. Under B, a use found not similar "shall be permitted only following a text amendment".
- Round 1 answered question 2 by saying 2.4.1's pointer to 9.4 "gives no route for a new use". 2.4.6 is that route. TA-26-03 doesn't touch it.
- The for-the-courts question and the written-interpretation course both stand. The row now names the route.
- Added after the 2.4.1 sentence: `The code also lets the administrator decide that a use it doesn't list is similar to a use it permits, and that use then follows the same standards and review; a use found not similar is permitted only after the code is amended (section 2.4.6).`
- The citation line adds 2.4.6.

**M5. SVP row title: the list was cut, so it reads as the whole list.**
- 4(a) names schools, parks, playgrounds, recreational centers, swimming pools and licensed day care providers. The title named four of the six places.
- New title: `Knowingly Renting to Certain Registered Sex Offenders Within 1,000 Feet of Schools, Parks, Playgrounds, Recreation Centers, Pools or Day Care Is Unlawful`.

## Notes-only items (applied by the script)
- **n1. IPMC notes.** "NEEDS_REVIEW until it is read (LEAD)." is marked as superseded by round 1's answer 7: the row can close on the county's page statement, with the resolution kept a LEAD.
- **n2. STR notes.** "the new 8.15 Administrative Appeals" now reads "8.15 Administrative Appeals (8.15 is already in the posted code; TA-26-03 rewrites it)".

Each edited row's notes get a "Check round 2 (2026-12-10, check-alamosa-county-2026-12-10-r2.md): ..." sentence saying what changed and why. The IPMC row is the exception: n1 edits its existing sentence in place. Status and last_checked are untouched.

## Checked and confirmed without change
- **Local only adds.** No row says a state row is untrue or switches off a state duty:
  - The grow and SVP rows set the state's figures beside the county's.
  - The septic row puts 38-12-506 ahead of 43.14.A ("A clause in the lease isn't enough").
  - The household row keeps 29-20-111 above the unused family definition.
- **Penalties against the right state law.**
  - Zoning rows: 30-28-124 (with the LUDC's own 30-15-402 cap on assessments, as 10.3.1.A says).
  - IPMC: 30-28-209.
  - SVP and fire: 30-15-402. Both are part 4 ordinances: the SVP Code's section 7, and Ordinance No. 18's section 3 ("part 4 of article 15 of title 30").
  - Dogs: 30-15-102, 18-1.3-503(1.5) and 18-1.3-501(1)(a.5), with "for the courts".
  - Grow: 30-15-402 with "for the courts" (M1).
  - Septic: 25-10-113 and 43.4.Q.
- **Court-only points each have a cautious course that answers them:**
  - RV H's last sentence
  - room-by-room leasing
  - whole-home short stays
  - the SVP exceptions for a landlord
  - the 18-18-406 "expressly permits" question and the $1,000 cap
  - gas grills in Stage 2
  - the dog penalties
  - 2(o) against 6(a) and the fourth dog (S1, M2)
  - the IPMC's reach to existing buildings
- **Definitions and closed lists.**
  - Whole or fairly given: open fire (open-ended, now marked so), Stage 1 and Stage 2, exemptions a-g, the section 1 exceptions (after M3), 2(m), 2(n), the SVP definitions a-h, the 5(a)-(d) exceptions, and the 43.4.Q list (a, c, h and i, ending with i's catch-all).
  - The family definition drops "living as a single nonprofit housekeeping unit". That clause is harmless here, since the row says no rule uses the definition.
- **Titles** stay within their sources after M5. No title names a jurisdiction.
- **Citation lines.** There are 43 for Alamosa County (39 READ, 4 LEAD), each with 10 fields, CRLF, jurisdiction 08003 and NEEDS_REVIEW. With M1, M2 and M4 applied, each body's cited sections are covered.

## For the log (not applied by the script)
- The drafting section's judgment call (5) says whether 30-15-402 caps the $5,000 fine "isn't stated". Round 1 superseded it, and the body now states the cap and says "for the courts" (M1 there and here).
- Round 1's answer to question 2 ("gives no route for a new use") should be read with M4: 2.4.6 is the route. The cautious course is unchanged.
- The SVP flag wording from round 1's M12 still waits for wrap-up, as the round 1 log says. Nothing in it changes with this round.

## Code currency
No change from round 1. The LUDC rows rest on the posted PDF, the May 27, 2026 notice and TA-26-03. TA-26-03 touches 8.11.4 and 8.15 among the sections cited, and neither is stated in a body. The OWTS, SVP, grow, fire and dog sources are as recorded. These rows can close on what is published, with the Public Notices page rechecked on the next pass.

## Rule 80 reads (passages last edited by this round)
Claude Code reads these against the source at sync:
- dog body: the 2(n), 2(o) and 6(a) sentences (S1), the kennel sentence (M2), the section 1 hunting-dog item, and the 7A(a) clause (M3)
- grow body: the 30-15-405 and 30-15-402 sentences (M1); the grow ordinance citation line (§ A)
- short-term rental body: the 2.4.6 sentence (M4); its citation line
- SVP title (M5)
- the dog LUDC citation line (Kennel)

## Apply script
`python3 -I /tmp/claude-1000/s/073765674145/scratchpad/am2/tools/apply-alamosa-county-r2.py [--dry-run] [--root DIR]`
- DIR defaults to `/home/tsteinbaugh/property-manager-landlord-app/lease-clause-library/local`.
- It finds rows by id and edits only the named fields in `local-clauses-CO.csv` (LF): 13 edits in 5 rows (6 body, 1 title, 6 notes).
- It edits only the citation field of 3 lines in `citations-local-CO.csv` (CRLF), each found by clause_id and its old text.
- It refuses: unrecognized arguments; old text not found exactly once in its field and in the raw row or line; edits to verification_status or last_checked; any other field changing on re-parse; a wrong field count; wrong line endings.
- It writes only after every edit has passed.
- Tested on a scratch copy of the live files:
  - All 16 edits applied.
  - Only the named rows' named fields changed (field by field against the live file; 650 rows before and after).
  - The citations file kept 2,565 CRLF lines with no bare LF; the 3 edited lines still have 10 fields. The local clauses file stayed LF only.
  - `check-local.py` OK.
  - A second run refuses (old text gone), and `--bogus` refuses.
  - A dry run against the live files passes.
