# [Local law] Alamosa County (08003, unincorporated): independent check, round 1 (2026-12-10)

Checker: a fresh Claude Code agent, no part in the drafting. Read-only on the repo apart from this report; nothing applied.

## Counts
- Rows checked: **11** (every row ending `-alamosa-county`, found by id), all LANDLORD_EDUCATION, ADDS, inactive, NEEDS_REVIEW, jurisdiction 08003.
- Citation lines checked: **42** (38 READ, 4 LEAD). Every line has 10 fields, CRLF, jurisdiction 08003, NEEDS_REVIEW.
- Findings: **0 serious, 13 minor**, plus 1 notes-only item (n1). Row with no finding: `edu-accessory-living-area-alamosa-county`.
- Apply script: `/tmp/claude-1000/s/073765674145/scratchpad/am1/tools/apply-alamosa-county-r1.py`. It makes 32 field edits in 10 rows and inserts 1 citation line.

## What was read
- `docs/local-law.md`, the drafting section "Alamosa County: drafting (2026-12-10)" in the decision log, the 11 rows and their 42 citation lines.
- Parents from a joined copy (`library.py join`; the copy is deleted). All 10 parents exist, are tagged CO, active and VERIFIED, and share each row's topic_key. The parents are `edu-accessory-dwelling-unit-co`, `edu-no-single-family-zone-lease-limit-rule-co`, `permitted-occupants`, `no-sublet-assign`, `edu-rent-tax-co`, `edu-no-sex-offender-occupancy-rule-co`, `edu-cannabis-co`, `edu-fire-code-standard-co`, `pet-policy` and `edu-habitability-operational-duties-co`, the last used twice. The fire row's topic `fire-safety-grilling` under `edu-fire-code-standard-co` follows the VERIFIED Montrose and La Plata rows. Groups and rule types match the VERIFIED Montrose and Fremont rows of the same kinds.
- Hashes:
  - `sha256sum -c MANIFEST.sha256` passes for every file.
  - Every `raw/` file matches its SHA-256 in `SOURCES.txt` (77).
  - `fetch-log.tsv` has 77 lines, all HTTP 200.
  - The DR 1003 transcript matches its `SOURCES.txt` hash.
  - The C.R.S. titles 18, 25, 29, 30, 38 and 39 pass the statutes `MANIFEST.sha256`.
- County sources, read against the saved text:
  - LUDC (`dc-231`): 2.3.1, 2.4.1, 3.2 preamble, 3.2.6 (whole), 3.4.3, 3.4.15 addendum and 11.3, 3.6.2.A, 3.6.3.A-J, 8.11, 9.4, 10.1-10.4.8, and the definitions (Bed and breakfast, Boarding house, Dwelling unit, Family, Guest room, Household, Urban influence area).
  - The use table, read on the page image (PDF p. 15, printed 2-7). The column order is RU RE RH RL RM RMH C I. On that order, Rooming house is S, S, P (RU, RM, C); Bed and breakfast is P, S, S, S, S, P; Hotel, motel is S, S, S, P (RU, RH, RM, C); RV parks is S, S (RU, C), with 3.2.6 struck and 3.4.15 written in. All match the rows and notes.
  - The May 27, 2026 adoption notice (`alert-140`, whole) and TA-26-03 (`dc-1905`, whole), plus `alert-138`, the alerts list and the Public Notices page.
  - SVP Code (`dc-901`), Ordinance No. 16 (`dc-290`), Ordinance No. 18 (`dc-1716`) and Ordinance No. 13 (`dc-288`), each whole. Ordinance No. 13's fine schedule was also read on the page images (PDF pp. 10-11).
  - OWTS Regulations (`dc-222`): 43.1, 43.2.D, 43.4.B.7, D, L, O, P and Q, 43.6.A.2 with Table 6-1, 43.12.C-E and 43.14.A-C.
  - Building Department page (`179`) and FAQ (`245`), and the Local Marketing District page.
- State sources, read in the saved 2026 C.R.S.:
  - Title 30: 30-11-107.5(1)-(2); 30-15-102; 30-15-401(1) (the recital's "(0.5)" is (o.5), alarm systems); 30-15-402; 30-15-405; 30-28-124(1); 30-28-209 (as reused).
  - Title 29: 29-20-111(3)-(4); 29-25-112(1); 29-35-402(21).
  - Title 18: 18-18-406(3)(a)(II); 18-1.3-503(1.5) and (1.6).
- Data files:
  - The Colorado Jurisdiction Codes and Rates workbook: Alamosa unincorporated 5.9 = 2.9 state + 3 county; the city 8.4; Hooper 7.9.
  - Census: `st08_co_place2020.txt` (Alamosa city, Alamosa East CDP, Hooper town) and `b25003.dat` (676 households).
- Consistency: today's reports for Delta r1, Fremont r1, Pitkin r1 and Montrose r2, and the VERIFIED Delta, Fremont, Montrose, La Plata, Adams, Summit and Pitkin rows of the same kinds. The 30-28-124 penalty paragraph is word for word the VERIFIED Fremont ADU paragraph. The septic, IPMC, grow, household and STR sentences reused from VERIFIED rows were compared with those rows.
- Quotes: every double-quoted body passage was searched in the corpus after normalizing (alphanumerics only), and all 16 were found. "Alamosa County limits" is in the DR 1003 transcript. Near-miss negatives were also run, and each was correctly absent:
  - "may be rented or leased separately from the single"
  - "within five hundred (500) feet"
  - "The operator of the bed and breakfast may be"
  - "Alamosa County requires Transfer of Title Inspections"
  - "maximum of eight guestrooms"
  - "property owners cultivating more than 12 plants"
- Figures: every figure in every body was checked by eye against its source. Ordinance No. 13's fines were checked on the image: first offenses $25, $35, $35, $70, $70, $70, $35, $100 and $35; second offenses $60, $60, $60, $120, $120, $120, $60, $150 and $60; the maximum $300 throughout. The OCR's ".660" and ".60" are $60.

## Confirmed without change
- **ADU row.**
  - J.1-J.5 are quoted and restated correctly.
  - D (guest house) is restated correctly; "May Not Be Rented" follows "no charge is made for the use of the premises".
  - 3.2 (500 square feet), 3.6.2.A.7 (cited as 3.6.2.A after the May 27 removal of A.6), and OWTS 43.6.A.2.j and 43.4.O.4 are correct.
  - The 29-35-402(21)(b) reading and the hedge are right.
  - The penalty paragraph (10.2.B-D, 10.3.1-10.3.2, 10.4.1-10.4.3 and 10.4.6) matches the text.
- **Penalty paragraphs against state law.**
  - The zoning rows use 30-28-124 as amended.
  - The SVP and fire rows use 30-15-402 (part 4 ordinances: the SVP Code's section 7 and Ordinance No. 18's section 3 say so). Both schedules ($500/$1,000; $250-$1,000) fit within its $1,000.
  - The dog row uses 30-15-102 with 18-1.3-503(1.5) and 18-1.3-501(1)(a.5), as Pitkin round 1 set. Its "for the courts" covers the ordinance's 90 days and its misdemeanor range.
  - The IPMC row uses 30-28-209 (Montrose wording).
  - The septic row uses 25-10-113 (Garfield wording).
  - The only ordinance figure beyond a state limit with no state figure given is the grow row's $5,000 (M1).
- **Local only adds.** No row says a state row is untrue or that a local rule switches off a state duty. The 38-12-506 sentence in the septic row is stricter than 43.14.A and comes first in effect ("A clause in the lease isn't enough").
- **Whose duty.** Each duty is put on the party the source names:
  - repair permit: "owner or occupant"
  - letting the county in: "owner or occupant"
  - K(2): the patient or caregiver presents the owner's statement
  - 4(b): "It shall be unlawful to let or rent", with no subject named
  - barking: "any person owning or keeping"
  - H.1.c: the applicant proves ownership
- **Lodging tax.**
  - The DR 1003 figures and "Alamosa County limits" match.
  - The rate workbook figures match.
  - 30-11-107.5(1)'s municipal carve-out and (2)(c) are stated correctly.
  - The permanent-resident paragraph and its cautious course are the VERIFIED La Plata wording.
- **Short-term rentals.** 2.4.1 is quoted exactly. 9.4 is "Nonconforming uses". 8.11.1-8.11.5 support the written-interpretation course. 3.4.3.A-B and F are restated correctly. OWTS 43.6.A.2.i is restated correctly.
- **Septic.** 43.14.A and 43.4.L.1 are quoted exactly. B.7.a, D.1, O.2.c, O.4, P.1, Q.1-Q.2 and 43.12.D-E match. The penalty list a, c, h and i, ending with "any other provision", fairly covers Q.1, since Q.1.i reaches every other provision.
- **Research wording.** A scan of every title and body for process words (search, corpus, saved, fetch, LEAD, OCR, Claude, Taylor, check round, isn't posted, isn't known, without giving and the like) found only M9 and M10. The SVP row's "The ordinance doesn't say whether these exceptions also protect a landlord" is about the law, not our search, so it stays, as in the VERIFIED Longmont row.
- **Titles** stay within their sources, except M7 and M11. No title names a jurisdiction.

## Minor findings (all applied by the script)

**M1. Grow row: the $5,000 third-offense fine is given with no state figure.** Rows that print figures beyond state law state the state law and say "for the courts" (Pitkin round 1). Section A (Purpose) has the ordinance "take effect immediately upon adoption pursuant to C.R.S. §30-15-405", a part 4 procedure. 30-15-402(1) as amended caps fines for part 4 ordinances at $1,000.
- Body, after `with a 10 percent penalty (sections L(8), L(11), M).`, add: `The ordinance took effect under the state's procedure for county ordinances (section A; C.R.S. 30-15-405). Under state law as amended effective August 12, 2026, a violation of a county ordinance adopted under that part of state law is a civil infraction with a fine of up to $1,000 for each violation (C.R.S. 30-15-402(1)). Whether that limit reaches the county's fines is for the courts.`
- New citation line after the 18-18-406 line: `"C.R.S. 30-15-402(1) (as amended by HB 26-1239, eff. Aug. 12, 2026); 30-15-405"`, READ, with the note `Read 2026-12-10 in the 2026 C.R.S. title 30 (check round 1).`

**M2. Fire row: "a gas grill isn't [banned]" is stated as settled.** Exemption b covers "Fires contained within liquid-fueled or gas-fueled stoves". It doesn't name grills.
- Old: `So under Stage 2, a charcoal grill at a home is banned and a gas grill isn't.`
- New: `So under Stage 2, a charcoal grill at a home is banned. The exemption names fires contained within gas-fueled stoves, not gas grills, so whether a gas grill counts is for the courts; the cautious course under a Stage 2 ban is no outdoor grilling unless the declared ban's terms allow gas grills (section 7).` Section 7 has each declaration state "the parameters of the ban".

**M3. Fire row: section 8's reach and the open fire definition were narrowed.**
- Section 8 bars open fires "in unincorporated areas of Alamosa County" once a warning covers "any part". The row's "there" could be read as only the part under the warning, and it dropped "Any existing burn projects must be extinguished". New: `no one may start or continue an open fire anywhere in the unincorporated county, any burn under way must be put out, and Stage 1 restrictions`.
- The definition is open-ended ("including, but not limited to"), and the row dropped "farmlands" and "prescribed". Both are restored: `including but not limited to bonfires,`; `and the prescribed burning of irrigation or drainage ditches, fence lines or rows, fields, farmlands, rangelands, wild lands, trash and debris (section 6).`

**M4. Dog row: "so a dog there must be under control" leaves out 2(o).** 2(o) reads: "A dog that is not under control but is on private property with the permission of the owner of the property shall not be considered to be at large." New: `..., so a dog there must be under control, unless the property owner has given permission for it to be there: a dog on private property with the property owner's permission isn't at large (section 2(o)).`

**M5. Dog row: section 1's exception list is not quite whole.**
- "dogs being trained in training facilities" was shortened to "dogs in training facilities".
- The closing limit was dropped: "Nothing in this Section shall be construed to permit any exception or alteration to the leash control requirements on any public park or open space lands where leash control is required by the managing agency".
- Both are restored. The new closing sentence reads: `None of these exceptions changes the leash rules of a public park or open space where the managing agency requires a leash (section 1).`

**M6. Dog row: definitions and conditions not whole.**
- 2(m) is restored whole ("having financial or property interest in"; "If a dog or cat has more than one owner, each shall be considered an owner").
- The cat limit is tied to single family detached homes, as 3.6.3.B.2 says (the log's judgment call 11 says the row does this, but only the dog sentence did): `For cats, also allowed accessory to a single-family detached home, there is no limit outside the urban influence area ...`.
- 11C's sanctions also follow habitual offender convictions, "in lieu of or in addition to" the fine: `and on conviction of a violation involving bodily injury, or as a habitual offender, a court may impose sanctions, in addition to or instead of the fine, such as an enclosure, ...`.

**M7. RV row: the title overclaims, and two smaller points.**
- Title: "Never for a Charge" is untrue of a permitted campground or RV park, a use the row itself describes; the 11.3 definition covers land "let, or rented for occupancy". New title: `Living in an RV, Camper or Tent: Only Limited Permitted Stays, Never for a Charge Outside a Permitted RV Park or Campground`.
- Question 1: H's last sentence is now given as for the courts, with a course that holds either way. Added after the citation: `What that last sentence covers is for the courts; the septic rule and the Building Department's statement below apply either way.`
- H.2.g defines substantial progress as at least one inspection in the prior 180 days. The row listed them as separate conditions. New: `substantial progress on construction, meaning at least one inspection passed in the prior 180 days, and renewal of the building permit`.

**M8. Household row: the unused five-person family definition needs its reason and the state link (question 3).** Keep reporting the definition, since a landlord who finds it should know it isn't a cap, but say why and tie it to 29-20-111(3), as the VERIFIED Mesa County and Longmont rows do. 2.3.1.A defines Single Family Detached as a "detached dwelling unit", and a dwelling unit is for "one household".
- Old: `but none of the code's rules uses that definition, and the code sets no limit of its own on how many unrelated people may live together in a home.`
- New: `but the code defines its dwelling types by household, not family, and none of its rules uses that definition, so the code sets no limit of its own on how many unrelated people may live together in a home. A cap of that kind would limit occupancy based on family relationship, which state law bars (below).`

**M9. Lodging tax row: research wording.** "without giving the district's boundaries" is a remark about the source (Brighton round 1, M1).
- New: `...district; a local marketing district levies its marketing and promotion tax within the district, on the price of rooms or accommodations, in addition to any other sales or use tax (C.R.S. 29-25-112(1)(a), (c)).`
- 29-25-112(1)(a) says "the board has the power within the district to levy". The "Ask the Department of Revenue" sentence stays.

**M10. IPMC row: research wording (the item the brief expected).**
- Old: `The county's adopting resolution isn't posted, so whether it changes the property maintenance code, including the parts the model code leaves for the adopting government to fill in, isn't known; ask the Building Department for it. The model code's own text isn't summarized here: get a copy`
- New: `Whether the county changed the property maintenance code, including the parts the model code leaves for the adopting government to fill in, turns on its adopting resolution; ask the Building Department for a copy. This entry doesn't summarize the model code's own text: get a copy`. The second sentence follows the VERIFIED Montrose wording.

**M11. Septic row: the title drops O.2.c's exception, and O.2.a's definition is cut.**
- New title: `A Septic System Is the Owner's to Maintain Unless a Contract Assigns It; No Living in a Unit Without a Permitted Connection Unless the County Allows It in Writing`.
- Body: `and a failed system, or any condition the county finds to be a public health or safety concern, isn't adequate.` This follows "'Adequate facilities' do not include OWTS that are deemed to be failed, or any such condition that the local public health agency determines to be a public health and/or safety concern".

**M12. SVP row: one qualifier dropped, and the flag wording.**
- 5(d) reads "The County recognized park, playground, school ...". New: `or if the county-recognized school, park, playground, ...`.
- Flag (notes only): it fits the rule. The parent's sentence ("There is no distance rule measured from a school, park or day care, no limit on how many registrants may share a dwelling, and no offence of knowingly renting a home to one.") states silence. The county meets its first and third clauses (4(a) distance, 4(b) knowing letting) but not the second. The flag marks no duty.
- The wording should name the clauses affected and the sections, as the Jefferson County, Fremont County and Broomfield flags do. Exact text: `Exception due to local rule: unincorporated Alamosa County. Affects: no distance rule measured from a school, park or day care, and no offence of knowingly renting a home to one. Alamosa County Ordinance No. 20 (2025), the SVP Code, sections 4(a) and 4(b), bars sexually violent predators and certain other registered sex offenders from living within 1,000 feet of schools, parks, playgrounds, recreational centers, swimming pools and licensed day care providers, and makes it unlawful to knowingly rent to one for a residence in violation of those limits. See the county's entry on registered sex offenders.`
- No title flag: the units with a letting offense (Longmont, Greeley, Englewood, Thornton) flagged only the sentence.

**M13. Short-term rental row notes: TA-26-03 does touch a section the row cites.** TA-26-03 amends 8.11.4 (the appeal of a written interpretation now goes under the new 8.15). The notes said TA-26-03 touched "none of the sections these rows rely on". The body states no appeal, so only the STR notes change. The same sentence in the ADU, RV and household notes stays true for those rows.

**n1 (notes only). Dog row:** the notes' "OCR garbles ... '.660'" now records that the image shows $60 and that the row's figures are right.

Every edited row's notes get a "Check round 1 (2026-12-10, check-alamosa-county-2026-12-10-r1.md): ..." sentence saying what changed and why. Status and last_checked are untouched.

## Answers to the drafter's questions
1. **RV row.**
   - 3.2.6.D: rightly not relied on. The use table strikes "3.2.6" and writes in "3.4.15 see campground and RV parks addendum". The 3.2.6 heading itself says "See campground and RV park addendum at end of document". 3.2.6.D sits inside the RV park standards that the addendum replaces. Whether it survives as a general RV-as-dwelling ban is doubtful, and the row's other sources (H.1-H.2's no-charge conditions, the FAQ and OWTS O.2.c) carry the point.
   - H's "This shall not apply to accessory use of an occupied residential structure": quoting it without interpreting it is right. M7 adds "for the courts" with the course that answers either way.
2. **Short-term rental row.** "For the courts" is right. Under 2.4.1 an unlisted use is prohibited "unless determined otherwise as set forth in Section 9.4", a pointer to nonconforming uses that gives no route for a new use. Whether a whole-home short stay is a listed dwelling unit use is the real question, since a dwelling unit gives "complete and permanent living facilities". The cautious course is right: no stays under 30 days without the administrator's written interpretation under 8.11, kept on file. 8.11.1 is the procedure "When uncertainty exists", and it answers the question, unlike Fremont's zoning verification (Fremont round 1, F1).
3. **Household row.** Keep the five-person definition, with the reason and the state-law link (M8).
4. **SVP row.**
   - "For the courts" with the cautious course is right. Section 5 says "A person is not guilty", and 4(b) applies only to letting "in violation of this Article", so a covered tenant's exception plausibly shields the letting too. That isn't settled, and relying on an exception only where it plainly applies, and keeping the facts, answers the question.
   - The recital's "30-15-401(1)(0.5)" is (o.5), the alarm system power. That is a drafting slip in the ordinance, rightly kept out of the body. 7(a) and 7(b) treat the ordinance as a part 4 ordinance, so 30-15-402 is the right state law.
   - The 2025/2026 reuse of No. 20 is handled by naming the year and the SVP Code title.
5. **Grow row.**
   - The 30-15-402 limit: state it and say "for the courts" (M1).
   - The 24-plant line: whether C(1)'s licensing line "expressly permits" more than 12 under 18-18-406(3)(a)(II)(B) is rightly for the courts. C(1) makes more than 24 unlawful without a license, and K presupposes patients growing more than 12, but neither "expressly permits" more than 12 on residential property. The cautious course answers the question.
6. **Dogs row.** "Class 2 Petty Offense" with 90 days against 30-15-102(1) and 18-1.3-503(1.5) (a petty offense: $300, 10 days) is handled correctly. The row gives both and "for the courts", the VERIFIED Pitkin, La Plata and Montrose pattern. The fine schedule is confirmed on the images (see n1).
7. **IPMC row.** The county's own Building Department page is official county text, not a secondary source. The row attributes the adoption to it ("The County Says") and claims nothing about the code's local content. That is enough to keep the row. After M10 it can close by the rounds like any other row, without waiting on the resolution: under `docs/local-law.md`, a point only an unpublished record could settle is stated as published, with the cautious course, and recorded in notes. The resolution stays a LEAD for the next pass. The heat row should still wait for the resolution, as drafted, since 602.3's dates are blank in the model code.
8. **Flipped meanings and dropped parts.**
   - No "may"/"must" or "and"/"or" was flipped.
   - Dropped parts: section 1's closing limit and "being trained" (M5); 2(m)'s financial interest and 2(o) (M4, M6); 5(d)'s "County recognized" (M12); 8's "any existing burn" and the definition's farmlands (M3); O.2.a's health and safety condition and O.2.c's exception in the title (M11); H.2.g's definition (M7).
   - Titles: M7, M11.

## Code currency
- **Rows on the LUDC** (ADU, RV, household, short-term rental, and the dog row's 3.6.3.B) rest on the posted PDF (revised through 3/11/2026; modified April 19, 2026), the May 27, 2026 amendment as printed in the adoption notice, and TA-26-03 (September 9, 2026).
  - TA-26-03 touches only 8.11.4 among the cited sections (M13). The May amendment touches only 3.6.2.A.6, 3.6.3.E.6 and 3.7, all handled.
  - The county posts adoption notices late: the May 27 amendment was published October 28 and posted November 2. An amendment adopted after September 9 could therefore exist unpublished. None of the saved notices, alerts or pages points to one.
  - These rows may close on what is published, with a recheck of the Public Notices page on the next pass. None needs to stay open for currency alone.
- **Septic row:** rests on the posted copy (amended October 14, 2026). The Building Department's "Offline amendments ... are ongoing" is told to the landlord in the body, and the hard copy is a LEAD. It may close.
- **IPMC row:** see question 7.
- **SVP, grow, fire and dog ordinances:** recorded copies. No later amendment was found on the site.

## Rule 80 reads (passages last edited by this round)
Claude Code reads these against the source at sync:
- grow body's new last paragraph sentences (30-15-405; 30-15-402(1); section A)
- fire body: the section 8 sentence; the open fire definition; the Stage 2 grill sentences
- dog body: the 2(n)/2(o) sentence; section 1's list and closing sentence; the cat sentence; the 2(m) sentence; the 11C clause
- RV title; RV body: the sentence after the 3.7.2.H citation; the renewal clause
- household body's family sentences
- lodging body's marketing district sentence
- IPMC body's resolution and model-code sentences
- septic title; septic O.2.a sentence
- SVP body's 5(d) clause
- the new grow citation line

## For the log (not applied by the script)
- The drafting section's flag text should read as in M12.
- In the drafting section's "Code text the rows rest on", "TA-26-03 ... touches none of the sections used" should add "except 8.11.4 (appeal), which no body states".

## Leads (no row change proposed)
- The City of Alamosa's lodging tax (whether the county tax stops at the city limits). The DR 1003 cities table wasn't transcribed for Alamosa.
- The marketing district's boundaries and election.
- The 2018 I-codes resolution.
- Ordinance No. 20 (2026)'s Exhibit A.
- The 2014 retail marijuana result.
- All of the above as the drafter listed them. Nothing new found.

## Apply script
`python3 -I /tmp/claude-1000/s/073765674145/scratchpad/am1/tools/apply-alamosa-county-r1.py [--dry-run] [--root DIR]`
- DIR defaults to `/home/tsteinbaugh/property-manager-landlord-app/lease-clause-library/local`.
- It finds rows by id and edits only the named fields: 32 edits in 10 rows (18 body, 2 titles, 12 notes) in `local-clauses-CO.csv` (LF). It inserts 1 line after the grow row's 18-18-406 line in `citations-local-CO.csv` (CRLF).
- It refuses unrecognized arguments; an edit whose old text isn't found exactly once in its field and in the raw row (quotes CSV-escaped); any edit to verification_status or last_checked; an insert already present; any other field changing on re-parse; wrong line endings.
- It writes only after every edit has passed.
- Tested on a scratch copy:
  - All edits applied.
  - Only the named rows' named fields changed (compared field by field against the live file; 649 rows before and after).
  - The citations file went from 2,563 to 2,564 CRLF lines, with no bare LF; the local clauses file stayed LF only.
  - `check-local.py` OK.
  - A second run refuses (old text gone), and `--bogus` refuses.
  - A dry run against the live files applies cleanly.
