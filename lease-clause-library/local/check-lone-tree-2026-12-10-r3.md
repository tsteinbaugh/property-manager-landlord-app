# [Local law] Lone Tree (city, Douglas County, GEOID 0845955): independent check, round 3 (2026-12-10)

Checker: a fresh agent that drafted none of the rows and ran neither round 1 nor round 2. This is the last round (SOP rule 80: at most 3). Everything was read from disk: nothing fetched, no Chrome, no git writes, and no repo CSV, log or corpus file edited. Status and last_checked are left alone.

## What was read
- `docs/local-law.md`.
- The 9 rows whose id ends `-lone-tree` in `local-clauses-CO.csv`, and their 82 lines in `citations-local-CO.csv`.
- The log sections "Lone Tree: drafting", "round 1 applied" and "round 2 applied", and the round 1 and round 2 reports.
- Corpus `~/local-corpus-build/CO/lone-tree/txt/`, read whole for each row's sentences:
  - Pages: Short-Term Rentals, Taxing & Business Licensing, Addressing, What to Expect at Court, Fire Restrictions, Fireworks, Colorado Wildfire Resiliency Code, Home Rule, City History, Contact Mayor and City Council, Snow and Ice, Trash and Recycling, Utility Providers, Wildlife - Bears, Forestry and Landscaping, and the watering page.
  - Documents: the business license application, the tax return, both 2026 fee schedules and Resolution 25-50.
  - Ordinances: adopted Ordinance 26-02 whole (19-1-10 to 19-1-30 with 504.1, 7-1-50(8)(i) to (k), 16-2-10, 16-2-120(c), 16-2-125, 16-3-10(5), 16-20-20(5), 16-20-30(a) and (b), and the penalty article's 1-4-20(a) to (c)); both Ordinance 26-05 attachments.
  - The 26-02 packet's code printouts, read whole: 7-1-50, 16-2-10, 16-2-120, 16-2-125, 16-3-10, and 16-3-20(1) to (9).
- Saved 2026 C.R.S., whole sections:
  - 13-10-113 (1) to (3);
  - 24-33.5-2001 (1) to (16), read whole because a truncated listing misled a reader in round 1;
  - 29-35-401(1)(b), 402(16), 402(21), and 403(1) to (3);
  - 31-15-401(1)(c) and (d);
  - 38-12-505(1)(b), (I) to (X).
- Parents, from `library.py join` into the scratchpad (deleted). All 8 exist, are VERIFIED, active and tagged CO, and each matches its row's topic_key; the fire row's `fire-safety-grilling` under `edu-fire-code-standard-co` is the pair round 2 counted on 10 VERIFIED rows. The texts of `snow-removal` and `no-sublet-assign` match what the rows say about them.

## Counts
- **SHA-256:** `sha256sum -c MANIFEST.sha256` in the Lone Tree corpus gives 780 OK and 0 failures.
- **Quotes:** all 16 double-quoted passages in the bodies are in the saved city text (machine check with whitespace and typographic quotes normalized; `lt3/tools/quotes.py`).
  - 16 planted near-misses are absent: "less than ninety consecutive days", "6.5% Lodging", "over seven (7) inches", "within thirty-six (36) hours", "maximum of 12 occupants", "3 adults per bedroom", "$800 for the second offense", "thirty percent (30%) or more of the plant", "Trees shall be watered weekly during times of drought", "$6 per month", "by 6:00 a.m.", "at least 5 feet from the nearest occupiable", "1,000 square feet or more", "existing as of April 15, 2024", "approximately 20,000 residents" and "adopted on May 5, 1999".
  - 6 planted positives are found, including round 2's "out of harmony or conformity with the maintenance standards of adjacent", "existing as of April 15, 2025" and "more than fifty percent (50%) of its value".
- **Figures,** each checked against its source:
  - 30 and 60 days; 6.0%, 2.5% and 2.5%; $10, $15, and December 31 of odd years;
  - $100, $50 and $75; $500, $750 and $1,000;
  - 2 adults per bedroom, 8 occupants, children under 5;
  - March 8, May 7 and February 7, 2023;
  - six inches; 40 percent; 24 hours; three containers, $4, five; 7:00 a.m.;
  - June 29, July 2, August 25 and September 14, 2026; May 17, 2022; 3 by 2 feet;
  - 500 square feet, 25 percent, 10 feet, 120 square feet, 8 feet;
  - July 1, April 21 and April 15 (decks, 2025);
  - $2,650, one year, 364 days, $499; May 5, 1998; 15,000.
- **Fines:** every fine stated is within 13-10-113(1) for a court of record, and the court page says the city's court is one. The city's "one (1) year" goes past the state's 364 days, and the rows give both figures.
- **Citation lines:** 82, each with 10 fields and CRLF; 73 READ, 9 LEAD; all NEEDS_REVIEW; jurisdiction 0845955. The Addressing lines (round 2) match the page: "80134 is shared by Lone Tree and Parker. It also includes areas of unincorporated Douglas County".
- **Process words** in titles and bodies: none. "Agenda" appears only where a body names a public meeting agenda, as rounds 1 and 2 accepted.
- **Relation:** all 9 rows ADD; none replaces.
- **Overall:** 0 serious, 5 minor. The edits are 14 fields on 9 rows (4 bodyText, 1 title, 9 notes) and 1 citation line, with no line added.

## Round 2's edits, each read in its sentence against the source
- **Fire, the fireworks cite:** upheld. The row's sentence ("small devices designed to produce audible or visual effects by combustion, such as fountains, wheels, ground spinners, illuminating torches and sparklers within set limits, and excludes aerial devices and audible ground devices such as firecrackers") is 24-33.5-2001(11)(a) and (b).
  - (11)(a) reads "'Permissible fireworks' means the following small fireworks devices designed to produce audible or visual effects by combustion ..."; its items run (I) to (X), with (X) multiple tube devices.
  - (11)(b) reads "'Permissible fireworks' do not include aerial devices or audible ground devices, including, but not limited to, firecrackers."
  - (5)(a) defines "Fireworks" generally ("combustion, deflagration, or detonation"; articles pyrotechnic, permissible or display fireworks), so it isn't the one the row states.
  - The city's page cites "Section 24-33.5-2001(11), C.R.S" and reprints (11)(a) and (b).
  - The notes and both fire citation lines now agree: "(11)(a)(I)-(X)" and "(I) to (X)".
- **Nuisance, 7-1-50(8)(c):** upheld against the printout ("Maintenance so out of harmony or conformity with the maintenance standards of adjacent property or improvements as to cause diminution of the enjoyment, use or property values of such adjacent property or improvements"). "Their" can only refer to the adjacent property or improvements.
- **Yards, 16-3-20(4):** both triggers, the one-planting-season limit and the replacement standard are upheld. The section's last sentence was still missing; that is M3.
- **Wildfire, the "Structures that don't meet today's zoning" bullet:** the title and the sentence are upheld against adopted 26-02, Article 6, sections 5 and 6.
  - 16-20-20(5) is reconstruction after damage of not more than 50 percent.
  - 16-20-30(a)(1) is alterations, (a)(2) restoration, and (a)(4) "repaired and maintained for ordinary upkeep". Each has "the applicable processes and standards identified in Chapter 19".
  - The deck clause doesn't say "in the district"; that is M2.
  - The 26-02 citation line lists "16-20-30(a), (b)".
- **ADU, the 29-35-401(1)(b) sentence:** upheld ("increasing the housing supply through the construction or conversion of accessory dwelling units is a matter of mixed statewide and local concern"). 402(16) is upheld too ("a home rule or statutory city or town, territorial charter city or town, or city and county").
- **The 9 Addressing lines and the round 2 notes:** upheld. The fire notes no longer contradict the body. The wildfire notes say "stated since rounds 1 and 2". The nuisance notes say the 26-05 limit is "stated since round 1 as a proposed change". The ADU notes say "on the September 2, 2025 agenda for adoption; the signed copy and the minutes weren't saved".

## Minor findings

**M1. `edu-fire-restrictions-lone-tree`: the open burning paragraph can be read as allowing backyard fires under Stage 2.**
- The row says "Whatever the restriction level, a permit is required for ... ; most backyard fires need no permit". This is the page's own sentence ("regardless of fire restriction status").
- Standing alone, it can be read as "backyard fires are fine at any level". The page's Stage 2 list bans "Open burning of any kind" and fires in "chimineas, portable outdoor fireplaces, or recreational fires which are not liquid- or gas-fueled". Its Stage 2 allowed list has no permitted-fires item, while Stage 1's does.
- Old: `and for burning things like trash or yard waste; most backyard fires need no permit (Fire Restrictions page).`
- New: `and for burning things like trash or yard waste; most backyard fires need no permit (Fire Restrictions page). While restrictions are in place, the stage lists above still decide which fires are allowed; under Stage 2, open burning of any kind isn't allowed.`

**M2. `edu-wildfire-code-lone-tree`: round 2's deck clause doesn't say "in the district".**
- 16-20-30(b)'s proviso reaches only "replacement or reconstruction of decks within the Wildfire Urban Interface (WUI) District". In the row, "in the district" comes before "and so must", so the deck clause can be read as covering every setback deck in the city.
- Old: `and so must replacing or rebuilding an attached deck in a required front, side or rear setback that existed on April 15, 2025`
- New: `and so must replacing or rebuilding an attached deck in the district that sits in a required front, side or rear setback and existed on April 15, 2025`

**M3. `edu-yards-landscaping-lone-tree`: 16-3-20(4)'s last sentence is missing.**
- The section ends: "The number of trees and shrubs may be increased where appropriate to make up for the loss of vegetative cover, as determined by the Community Development Department." The department can call for more planting than the plants lost, so a reader of round 2's sentence would take the replacement standard as the whole duty.
- Old: `unless the department approves otherwise (section 16-3-20(2), (4)).`
- New: `unless the department approves otherwise, and the department may call for more trees and shrubs where appropriate to make up for lost vegetative cover (section 16-3-20(2), (4)).`

**M4. `edu-yards-landscaping-lone-tree`: the title says "the Water District".**
- The body and the Utility Providers page name three districts (Southgate west of I-25, Parker east of I-25, and Northern Douglas County for some Terra Ridge homes).
- Title old: `Lawns and Weeds Over 6 Inches, Dead Plants, and Watering Rules From the Water District`
- New: `Lawns and Weeds Over 6 Inches, Dead Plants, and Watering Rules From Your Water District`

**M5. `edu-accessory-dwelling-lone-tree`: the Home Rule page quote takes the resolution's list as its antecedent, and the page's own limit is left out.**
- In the row, "those laws" follows the resolution's "Strategic Growth Laws", so it reads as the city refusing to apply that list. The page itself speaks generally: "As the state legislature enacts laws affecting local matters, the City of Lone Tree will continue to rely on its home rule authority and will not apply those laws where they conflict with local governance."
- The same page also says "even a home rule city still needs to comply with federal and state laws that address matters of national or statewide concern". With the statute's mixed-concern declaration in the next paragraph, a landlord needs both halves to see why "which controls is for the courts".
- Round 2 saw that sentence and left it. Taken together with the antecedent problem, it is worth the one edit.
- Old: `The city also says it "will continue to rely on its home rule authority and will not apply those laws where they conflict with local governance" (City of Lone Tree, Home Rule in Lone Tree Under Pressure page).`
- New: `The city also says that, as the state legislature enacts laws affecting local matters, it "will continue to rely on its home rule authority and will not apply those laws where they conflict with local governance", while noting that even a home rule city must still comply with federal and state laws on matters of national or statewide concern (City of Lone Tree, Home Rule in Lone Tree Under Pressure page).`
- The Home Rule citation line's notes now quote both sentences. The field becomes quoted because it now contains commas.
- "For the courts" with its cautious course still answers: get the city's written approval and position, and don't rent an unapproved unit.

**Notes (all 9 rows):** "Round 3 (at most), rule 80 reads and the place spot-check pending." becomes a round 3 sentence naming the change, or "no change", and ending "Rule 80 reads and the place spot-check pending." For STR, snow and fire it records that the row still waits on needs-taylor item 46.

## Observations (no edit)
- **Snow trails sentence.** "South Suburban Parks and Recreation District, metro districts or HOAs clear most trails" compresses the page's "SSPRD is responsible for snow removal on most trails ... it could also be the responsibility of HOA's or Metro Districts". This is not a landlord duty, so no edit.
- **26-05's proposed 1-4-20(c).** Its petty-offense list drops 10-8-40(b) (tobacco), which 26-02 prints. No row relies on (c) beyond 10-4-100, which both versions list.
- **1-4-20(c) also makes 10-3-20 (Littering) a $499 petty offense.** The nuisance and trash rows rest on 7-1-50 and 16-3-20, not on 10-3-20, so their general-penalty statement stands.
- **Round 1's "Correction by Claude Code" paragraph** in the log is withdrawn by the round 2 log entry. No further log fix is needed.
- **Flags:** none proposed, agreed.
  - STR's "primary residence" definition sets no owner-occupancy condition on ordinary letting.
  - The ADU owner-occupancy rule, if any, is in the unread chapter 16 (recheck when it is read).
  - The city provides recycling itself and sets no landlord recycling duty.

## VERIFIED recommendation per row (after M1 to M5 and the rule 80 reads)
- **Can be VERIFIED now:**
  - `edu-lodging-tax-lone-tree`: rates are the city's own statements; the definition point gives a cautious course.
  - `edu-nuisance-property-lone-tree`.
  - `edu-yards-landscaping-lone-tree`.
  - `edu-trash-lone-tree`.
  - `edu-wildfire-code-lone-tree`.
  - `edu-accessory-dwelling-lone-tree`: states no city code rule; the court-only point has a cautious course.
  - Each rests on code printouts, adopted 26-02, the statutes or the city's own program statements, and none relies on 26-04, 26-05 or 26-06 as adopted.
- **Must stay NEEDS_REVIEW (needs-taylor item 46, Municode / CivicWeb):**
  - `edu-short-term-rental-lone-tree`: its operating rules are the page's summary of the unread Ordinances 23-01 and 23-02.
  - `edu-sidewalk-snow-lone-tree`: the detached-home duty comes from the page only.
  - `edu-fire-restrictions-lone-tree`: the stage lists are the page's summary of chapter 7, article V, and 10-4-100 is unread.

## Proposed spot-check (5 high-stakes rules, from the rows that can close)
1. **Lodging:** the 6.0% tax "upon the renting or leasing of lodging accommodations in the City for less than sixty consecutive days" (Taxing & Business Licensing page), set against the state's 30-day written-agreement exemption, which reaches only taxes based on the state's (C.R.S. 39-26-704(3)(a), (b)).
2. **Nuisance:** 16-3-10(4), "The landowner is responsible for the repair" of a hazardous fence, and 1-4-20(a)'s $2,650 / one year / each day a separate offense (adopted 26-02), against C.R.S. 13-10-113(1)(a)'s 364 days and $2,650.
3. **Yards:** 7-1-50(8)(e), lawns or weeds "over six (6) inches", and 16-3-20(4)'s 40 percent trigger with its one planting season (packet printout, pdf pages 77-78 and 81).
4. **Wildfire:** 16-2-120(c)(4), a building permit for "Any fence or wall in the Wildfire Urban Interface District, regardless of height"; 16-2-125, a landscaping permit before any landscaping is installed or altered; and 504.1, a misdemeanor with each day a separate offense (adopted 26-02).
5. **ADU:** C.R.S. 29-35-403(2)(b), no owner-occupancy requirement except proof of residence at application to build or convert (not for a unit built with a new primary home) or for a short-term rental license; and 402(21)(a), the subject-jurisdiction test.

## Rule 80: passages edited after this check (read against the source at sync)
- **Fire:** the added sentence "While restrictions are in place, the stage lists above still decide which fires are allowed; under Stage 2, open burning of any kind isn't allowed." (Fire Restrictions page, Stage 2 lists).
- **Wildfire:** "an attached deck in the district that sits in a required front, side or rear setback and existed on April 15, 2025" (adopted 26-02, Article 6, section 6, 16-20-30(b)).
- **Yards:** the title; and "the department may call for more trees and shrubs where appropriate to make up for lost vegetative cover" (printout, pdf page 81, 16-3-20(4) last sentence).
- **ADU:** the Home Rule page sentence (raw/p_home-rule-in-lone-tree-under-pressure.html), and its citation line.
- **Every row's notes:** the round 3 sentence.
- Round 2's passages (the fireworks cite, (8)(c), 16-3-20(4), the nonconforming bullet, 401(1)(b), the Addressing lines) were read against their sources in this round and upheld (above).

## Apply script
`python3 -I /tmp/claude-1000/s/073765674145/scratchpad/lt3/tools/apply-lone-tree-r3.py [--dry-run] [--root REPO]`
- It works against the live files by default (REPO = `/home/tsteinbaugh/property-manager-landlord-app`).
- It edits only the title, bodyText and notes of the 9 rows (found by id), and one citation line (found by clause id plus "Home Rule in Lone Tree Under Pressure page"). It keeps LF in the clauses file and CRLF in the citations file, and checks that every other row and field is unchanged.
- It refuses, writing nothing, if any old text isn't found exactly once, a citation record isn't 10 fields, the record count changes, or an argument isn't recognized. Status and last_checked are untouched.
- Dry run against the live files: "clauses: 14 fields changed on 9 rows (14 edits); citations: 1 lines edited; 2675 records". Other units' citation lines have been appended since round 2, and they are untouched.
- **Tested on a scratch copy** of the five files `check-local.py` reads:
  - `check-local.py` was OK before and after.
  - Only the 9 Lone Tree rows changed: title, bodyText and notes as listed, every record still 20 fields.
  - The citations file kept CRLF throughout (2,675 CRLF, no bare LF), and its only changed line is the ADU Home Rule line.
  - A second run refuses, since the old text is gone.
  - The copy was deleted afterwards.
