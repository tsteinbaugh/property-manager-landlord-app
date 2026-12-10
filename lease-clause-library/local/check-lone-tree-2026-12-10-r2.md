# [Local law] Lone Tree (city, Douglas County, GEOID 0845955): independent check, round 2 (2026-12-10)

Checker: a fresh agent that drafted none of the rows and didn't run round 1. Read only from disk: nothing fetched, no Chrome, no git writes, no repo CSV, log or corpus file edited. Status and last_checked left alone.

## What was read
- `docs/local-law.md`; the 9 rows whose id ends `-lone-tree` in `local-clauses-CO.csv`, their 82 lines in `citations-local-CO.csv`, and round 1's edits to both (`git show 80a749d`); the log sections "Lone Tree: drafting" and "Lone Tree: round 1 applied"; round 1's report.
- Corpus `~/local-corpus-build/CO/lone-tree/txt/`, read whole: the Short-Term Rentals, Taxing & Business Licensing, Addressing, What to Expect at Court, Fire Restrictions, Fireworks, Colorado Wildfire Resiliency Code, Home Rule, City History, Snow and Ice, Trash and Recycling, Utility Providers, Wildlife - Bears, Forestry and Landscaping and watering pages; the business license application, tax return and 2026 fee schedule; the July 2, 2026 press release; adopted Ordinance 26-02 (whole); the 26-02 packet's code printouts (7-1-50, 16-2-125, 16-3-10, 16-3-20); both Ordinance 26-05 attachments; Resolution 25-50 with its staff report; the agendas for 26-04, 26-05 and 25-50 (June 2 and 16, 2026; September 2 and 16, 2025; and the later ones listing minutes).
- Saved 2026 C.R.S.: 13-10-113(1), (1.5); 24-33.5-2001 (whole: (1) to (16)); 29-20-111; 29-35-401(1)(b), 402(16), (21)(a), 403(1) to (3); 31-15-401(1)(c); 38-12-505(1)(b)(IX); 39-26-704(3)(a), (b).
- Parents from `library.py join` (scratch): all 9 exist, tagged CO; topic keys match (the fire row's `fire-safety-grilling` under `edu-fire-code-standard-co` is the pair used by 10 VERIFIED rows). The `snow-removal` and `no-sublet-assign` texts match what the rows say about them.

## Counts
- SHA-256: `sha256sum -c MANIFEST.sha256` in the Lone Tree corpus, 780 OK, 0 failures; the statute PDFs for titles 13, 24, 29, 31, 38 and 39 OK against their manifest.
- Quotes: all 16 double-quoted passages in the bodies found in the saved city text (whitespace and typographic quotes normalized). 16 planted near-miss negatives absent ("less than forty-five consecutive days", "7.0% Lodging", "over five (5) inches", "within twelve (12) hours after", "maximum of 6 occupants", "4 adults per bedroom", "$600 for the first offense", "fifty percent (50%) or more of the plant", "Trees shall be watered weekly", "will apply those laws where they conflict", "up to three containers at a charge", "$5 per month", "by 6:00 a.m.", "more than 10 feet from an occupiable", "400 square feet or more", "approximately 25,000 residents"); 4 planted positives found (40 percent, $4 per month, 7:00 a.m., 15,000 residents).
- Figures re-checked against their sources: 30 and 60 days; 6.0%, 2.5%, 2.5%; $10, $15, December 31 of odd years; $100, $50, $75; $500, $750, $1,000; 2 adults per bedroom, 8 occupants, under 5; March 8, May 7, February 7, 2023; six inches; 40 percent; 24 hours; three containers, $4, five; 7:00 a.m.; June 29, July 2, August 25, September 14, 2026; May 17, 2022; 3 by 2 feet; 500 square feet, 25 percent, 10 feet, 120 square feet, 8 feet; July 1 and April 21, 2026; $2,650, one year, 364 days, $499; May 5, 1998; 15,000.
- Every statute subsection cited was checked against the saved text. All but one are right; the exception is S1.
- Fines: each one stated is within 13-10-113(1) for a court of record. The city's "one (1) year" goes past the state's 364 days, and the rows give both figures.
- Citation lines: 82, each 10 fields, CRLF throughout (2,646 CRLF, no bare LF); 73 READ, 9 LEAD, all NEEDS_REVIEW, jurisdiction 0845955. Clauses file LF, 20 fields.
- Process wording in titles and bodies: none. ("agenda" appears only where a body names a public meeting agenda.)
- All 9 rows ADD and none replaces.

**Findings: 1 serious, 6 minor.** Edits: 14 fields on 9 rows (5 bodyText, 9 notes; every notes field records round 2), 13 citation lines edited, none added. The log also needs a fix (see S1); this checker doesn't edit logs.

## Serious

**S1. `edu-fire-restrictions-lone-tree`: the fireworks cite was "corrected" to the wrong subsection.**
- Claude Code's post-round-1 correction changed the cite from 24-33.5-2001(11) to (5)(a), on the reading that "Fireworks" is defined in (5)(a) and "(11) is a different definition".
- The sentence cited is the definition of *permissible* fireworks. It says "small devices designed to produce audible or visual effects by combustion, such as fountains, wheels, ground spinners, illuminating torches and sparklers within set limits, and excludes aerial devices and audible ground devices such as firecrackers". That is (11)(a) and (11)(b) word for word in substance: (11)(a) reads "'Permissible fireworks' means the following small fireworks devices designed to produce audible or visual effects by combustion ..."; (11)(b) reads "'Permissible fireworks' do not include aerial devices or audible ground devices, including, but not limited to, firecrackers".
- (5)(a) is the general definition: any device producing an effect "by combustion, deflagration, or detonation" that is an article pyrotechnic, permissible firework or display firework. That covers display fireworks and nothing in it says "small", lists fountains or excludes firecrackers.
- The city's fireworks page cites "Section 24-33.5-2001(11), C.R.S" and reprints (11) whole.
- So the body, the notes and two citation lines now point readers to the wrong subsection. The fire row's notes also contradict themselves ("(5)(a) read ... ((11)(a)(I)-(VI) ...)"), the citation line says "(I) to (IX)" where (11)(a) runs to (X), and the fireworks-page line says the page reprints (5)(a).
- Fix:
  - Body: `(C.R.S. 24-33.5-2001(5)(a));` becomes `(C.R.S. 24-33.5-2001(11));`
  - Notes: the statute sentence is restated with (11), (I)-(X), and why (5)(a) isn't the one.
  - Citation lines: the statute line's citation becomes `"C.R.S. 24-33.5-2001(11)(a), (b)"`, with "(I) to (X)" and a round 2 confirmation. The fireworks-page line says "C.R.S. 24-33.5-2001(11) reprinted whole."
- **Log (for the drafter):** the "Correction by Claude Code" paragraph under "Lone Tree: round 1 applied" says round 1's cite was wrong. The round 2 log entry should say that the correction was itself wrong and is reverted.

## Minor

**M1. Nuisance row: 7-1-50(8)(c) shortened.**
- The code (packet printout, pdf page 78) reads "Maintenance so out of harmony or conformity with the maintenance standards of adjacent property or improvements as to cause diminution of the enjoyment, use or property values of such adjacent property or improvements."
- The row drops "or conformity with the maintenance standards". That changes what the comparison is against: the neighbors' maintenance standards, not the neighboring property itself. Round 1 kept this list whole as a definition (question 4), so this item should be whole too.
- Old: `maintenance so out of harmony with adjacent property as to diminish its enjoyment, use or value;`
- New: `maintenance so out of harmony or conformity with the maintenance standards of adjacent property or improvements as to diminish their enjoyment, use or property values;`

**M2. Yards row: 16-3-20(4) gives one replacement trigger of two.**
- (4) also requires trees to be replaced "when the primary leader (the top) is dead and the next lateral branch is unlikely to assume and maintain apical dominance (take over as a new top), as determined by the Community Development Department". Replacement must be "healthy planting materials of comparable size and the same species as shown on the approved SIP, unless otherwise approved".
- As drafted, the row reads as if only the 40 percent test applies.
- Old: `Property owners must replace trees or shrubs when 40 percent or more of the plant is dead or is succumbing to a disease likely fatal in the short term, within one planting season (section 16-3-20(2), (4)).`
- New: `Property owners must replace trees or shrubs when 40 percent or more of the plant is dead or is succumbing to a disease likely fatal in the short term, and trees when the top (the primary leader) is dead and the next lateral branch is unlikely to take over as a new top, as the Community Development Department determines; replacement must be done within one planting season, with healthy plants of comparable size and the same species as the approved Site Improvement Plan shows, unless the department approves otherwise (section 16-3-20(2), (4)).`

**M3. Wildfire row: round 1's "Older structures" bullet leaves out 16-20-30(b), and its title says more than the code.**
- Adopted 26-02, Article 6, section 6 also amends 16-20-30(b). An attached deck in a required front, side or rear setback "that is existing as of April 15, 2025" may be replaced or rebuilt, "provided that any replacement or reconstruction of decks within the Wildfire Urban Interface (WUI) District shall comply with the applicable processes and standards identified in Chapter 19". Replacing an old deck is ordinary rental upkeep.
- Every other sentence of the bullet checks against adopted 26-02: 16-20-20(5) covers reconstruction after damage of not more than 50 percent; 16-20-30(a)(1) covers alterations; (a)(2) restoration; (a)(4) "repair or maintenance".
- "Older structures" isn't what the code says: these are structures and uses lawful before the chapter was adopted or amended that don't conform to it, not every older building.
- The code says "applicable processes and standards", and "applicable" was dropped.
- Old: `- **Older structures.** Where a structure or use doesn't conform to the zoning code, rebuilding or restoring it after damage, altering it, and repairing or maintaining it in the district must comply with chapter 19's processes and standards (sections 16-20-20(5), 16-20-30(a)(1), (2), (4), as amended by Ordinance 26-02).`
- New: `- **Structures that don't meet today's zoning.** Where a structure or use that was lawful before the zoning code was adopted or amended doesn't conform to it, rebuilding or restoring it after damage, altering it, and repairing or maintaining it in the district must comply with chapter 19's applicable processes and standards, and so must replacing or rebuilding an attached deck in a required front, side or rear setback that existed on April 15, 2025 (sections 16-20-20(5), 16-20-30(a)(1), (2), (4), (b), as amended by Ordinance 26-02).`
- The 26-02 citation line's list now reads "16-20-30(a), (b)". The notes' stale "(nonconforming rebuilds follow chapter 19; not stated)" is corrected.

**M4. ADU row: 29-35-401(1)(b) widened.**
- The statute declares "that increasing the housing supply through the construction or conversion of accessory dwelling units is a matter of mixed statewide and local concern". Round 1's sentence makes accessory dwelling units as such the matter of mixed concern.
- Old: `The state law declares accessory dwelling units a matter of mixed statewide and local concern and defines a municipality to include a home rule city`
- New: `The state law declares increasing the housing supply by building or converting accessory dwelling units a matter of mixed statewide and local concern, and defines a municipality to include a home rule city`
- 402(16) ("a home rule or statutory city or town, territorial charter city or town, or city and county") is upheld, and so is "for the courts" with its cautious course.

**M5. Stale notes that contradict round 1's bodies.**
- Nuisance: "(not stated; it narrows the cap)" on the 26-05 limit. The body now states it as a proposed change.
- Wildfire: "(nonconforming rebuilds follow chapter 19; not stated)". This is fixed under M3.
- ADU: "adopted per the September 2, 2025 agenda". An agenda can't show adoption, and the body now says "on its September 2, 2025 agenda for adoption". Corrected to "on the September 2, 2025 agenda for adoption; the signed copy and the minutes weren't saved".

**M6. Citation lines: the Addressing page (9 lines, one per row).**
- Each says "80134 shared with Parker." The bodies now also say 80134 includes unincorporated land, which the page states ("It also includes areas of unincorporated Douglas County").
- Each line becomes "80134 shared with Parker and also includes areas of unincorporated Douglas County."

## Round 1's edits, each read against its source
- **Short-term rental bullet:** upheld. It gives no route for a tenant to host. "Only rentals already permitted may continue, on the terms of their license" matches the STR page: existing rentals continue "provided they operate with a city business license, remitted taxes for the past 3 years of operation, and obtained a permit by May 7, 2023", and 23-02 "creates a new licensing process for existing short-term rentals". "The city's business licenses are nontransferable" matches the tax page ("Licenses are nontransferable."). "30 consecutive days or more isn't a short-term rental" matches the definition.
- **Court of record:** upheld in all 7 rows. The court page says "The Lone Tree Municipal Court is a 'court of record.' All appeals from this Court are appeals of the record of the case and are reviewed by the District Court for Douglas County." No body now rests on 26-04.
- **The 26-05 sentences:** upheld in all 4 rows.
  - The June 2, 2026 agenda lists 26-05 on first reading and the June 16 agenda on second reading. The staff report's recommended motion is "I MOVE TO ADOPT ORDINANCE 26-05". The ordinance was "INTRODUCED, READ AND ORDERED PUBLISHED ON JUNE 02, 2026", and its adoption block is blank. So "moved to add ... on the City Council's June 16, 2026 agenda for adoption" goes no further than the sources.
  - The added text is "In no event shall any penalty imposed by this Section exceed the maximum penalties set forth by the state for a state statute that prohibits identical conduct as the municipal code."
  - The staff report says "The Municipal Judge is aware of this ruling and has implemented these limitations practically", after In re People v. Camp (Colo. December 22, 2025).
- **80134:** upheld (Addressing page; M6 brings the citation lines in line).
- **Lodging "turns on the city's tax code":** upheld. The page taxes "lodging accommodations ... for less than sixty consecutive days"; the term's definition is in the unread chapter 4. The cautious course stays.
  - 39-26-704(3)(a) is the state's 30-day permanent-resident exemption for a written agreement. (3)(b) reaches only local taxes based on the state's, so "don't rely on it for the city's lodging tax" is right.
- **7-1-50(8)(b) and the defect item:** upheld; items 1 to 3 and "or is otherwise detrimental to surrounding properties" are all present. M1 is the neighboring item, (8)(c).
- **16-3-10(1) and (3):** upheld word for word in substance ("refuse of any kind, remnants of wood, metal or plastic", "whether or not the same could be put to any reasonable use", "as approved by the building permit and Site Improvement Plan (SIP), if applicable").
- **Fireworks definition:** upheld in wording. The cite is wrong (S1). "The city's page describes them as devices that don't leave the ground" matches the page ("designed to produce an audible or visual effect by combustion but do not leave the ground").
- **1-4-20(a) and (c):** upheld against adopted 26-02's penalty article. (a) applies "for which a different penalty is not specifically provided". (c) lists "Section 10-4-100, Fireworks" among the $499 petty offenses.
- **26-02 nonconforming rule:** upheld apart from M3.
- **ADU row:**
  - Resolution 25-50 "on its September 2, 2025 agenda for adoption": upheld (staff report "For: City Council Regular Meeting – 02 Sep 2025"; the September 16 agenda lists the minutes, which weren't saved).
  - "Finds": upheld. The recital says "the Lone Tree City Council finds that the Strategic Growth Laws encroach ...".
  - HB24-1007 "(local occupancy limits)": upheld (29-20-111, source note "HB 24-1007").
  - The growth recital: upheld.
  - 402(16): upheld. 401(1)(b) is M4.
  - The cautious course answers the court-only point.
- **Citation line edits and additions:** the five "§ 1-4-20(a), (c), as printed in Ordinance 26-02 ... its penalty article" lines, the 7 court-page lines, the tax-page line, the history line (approximately 15,000 residents) and the ADU C.R.S. line all match their sources. The fire statute line is the exception (S1).

## Observations (no edit)
- **26-05 file names.** `raw/att-ord-26-05-2nd.html` holds the staff report and `raw/att-ord-26-05-staff-2nd.html` holds the ordinance. The notes point to each by content, so they are right, but the names are swapped.
- **Home Rule page.** It also says "even a home rule city still needs to comply with federal and state laws that address matters of national or statewide concern". The ADU row's "for the courts" with the city's written approval as the cautious course already covers this, so no edit.
- **Rows still waiting on needs-taylor item 46.** Round 1's split stands:
  - Short-term rental, snow and fire rest on page summaries of unread code.
  - Lodging, nuisance, yards, trash, wildfire and ADU can close after round 3 or a clean round, with the rule 80 reads.
- **Flags:** none proposed, agreed. The trash row's 38-12-505(1)(b)(IX) and the nuisance and yard rows' 31-15-401(1)(c) sentence match the statute text and the VERIFIED rows they were reused from.

## Rule 80: passages last edited (read against the source at sync)
- Fire: the Fireworks paragraph's cite "(C.R.S. 24-33.5-2001(11))" (saved title 24, (11)(a), (b); the city's fireworks page); the notes' statute sentence; the two fire citation lines.
- Nuisance: the (8)(c) item "maintenance so out of harmony or conformity with the maintenance standards of adjacent property or improvements ..." (packet printout, pdf page 78).
- Yards: the 16-3-20(4) sentence (packet printout, pdf page 81).
- Wildfire: the "Structures that don't meet today's zoning" bullet (adopted 26-02, Article 6, sections 5 and 6, 16-20-20(5) and 16-20-30(a)(1), (2), (4), (b)); the 26-02 citation line.
- ADU: the 29-35-401(1)(b) sentence (saved title 29).
- Citation lines: the 9 Addressing lines.
- Every row's notes: the round 2 sentence.

## Apply script
`python3 -I /tmp/claude-1000/s/073765674145/scratchpad/lt2/tools/apply-lone-tree-r2.py [--dry-run] [--root REPO]`
- Works against the live files by default (REPO = `/home/tsteinbaugh/property-manager-landlord-app`).
- Edits only bodyText and notes of the 9 rows (found by id) and the named citation lines (clause id plus a unique substring). LF (clauses) and CRLF (citations) are kept, and other rows are checked to be unchanged.
- Refuses, writing nothing, if any old text isn't found exactly once, a citation record isn't 10 fields, or an argument isn't recognized. Status and last_checked are untouched.
- Dry run against the live files: "clauses: 14 fields changed on 9 rows (18 edits); citations: 13 lines edited; 2646 records".
- Tested on a scratch copy: written, `check-local.py` OK afterwards, CRLF count unchanged (2,646), and a second run refuses (old text gone).
