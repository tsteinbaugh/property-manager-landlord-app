# [Local law] Lafayette (city, Boulder County, GEOID 0841835): independent check, round 1 (2026-12-10)

Checker: a fresh agent that drafted none of the rows. Read only from disk: nothing fetched, no Chrome, no git writes, no repo CSV, log or corpus file edited. Status and last_checked left alone.

## What was read
- `docs/local-law.md` (routine, row rules, ADDS only, the flag rule, research notes kept out of titles and bodies, check rounds).
- The 9 rows whose id ends `-lafayette` in `local-clauses-CO.csv` and their 31 lines in `citations-local-CO.csv`; the log section "Lafayette: drafting (2026-12-10)"; `needs-taylor.md` item 40.
- Corpus `~/local-corpus-build/CO/lafayette/`: SOURCES.txt, MANIFEST.sha256, raw/, txt/, ocr/. Read whole: the STR licence page (/3959), the Lafayette Listens STR page, Resolution No. 2026-25, the Rates, Imposition and Business Tax & License Overview pages, Code Compliance (/112), Snow and Ice Control (/222) and its FAQ (/599), Ordinance No. 10, Series 2025, Ordinance No. 12, Series 2026 (30-2-1, art. V, section 3's 1-10, sections 8 and 10), Ordinance No. 9, Series 2025 (115-21 to 115-24, 115-47 to 115-50), the 2026 Building Code at 101.3.1.10, 104.4, 104.4.1, 112.3, 114, 116, IBC 202, 508.6, 508.6.1, IRC R309, IPMC 302.4, 304.14, 602.3, 602.4, the ADU checklist, the overnight parking page, Resolution No. 2026-37 and the titles of every saved 2025-2026 ordinance.
- Page images read myself: Ord. No. 10, Series 2025 pages 1, 2 (Table 26-A, Table 26-B), 3 (26-20-2(a)), 4, 5 (26-14-19(b)); Ord. No. 12, Series 2026 pages 24, 25 (art. V).
- Saved 2026 C.R.S.: 13-10-113(1); 29-35-402(21), 29-35-403(1) to (3); 31-15-401(1)(c), (d).
- Parent rows (from `library.py join` into the scratchpad): `no-sublet-assign`, `edu-rent-tax-co`, `edu-accessory-dwelling-unit-co`, `edu-habitability-operational-duties-co`, `edu-heating-duty-co`, `landscaping-irrigation`, `snow-removal`, `parking-vehicle-rules`, `edu-no-single-family-zone-lease-limit-rule-co`. All exist, are VERIFIED and CO-tagged.
- Comparable VERIFIED rows: Commerce City's heat, snow and lodging tax rows; Thornton's snow row; Longmont's lodging tax and solid fuel rows; Boulder's STR tax row; Parker's STR, snow and stormwater rows and its rounds; Boulder County round 1 (the flag on the single-family zone row).

## Counts
- SHA-256: all 140 raw files match MANIFEST.sha256 and the 140 hashes in SOURCES.txt (`sha256sum -c`, 0 failures). The 10 logged non-200 lines (403s, the 404, the redirect check) have no file, as recorded.
- Quotes: 31 double-quoted passages in the 9 bodies, all found in the cited source (curly quotes, dashes, whitespace and case normalized). 8 planted near-miss negatives all absent ("…in excess of 10 inches", "less than 31 days", "8:00 p.m. and 6:00 a.m.", "Renters, without owner permission", "lodging tax of 3%", "a low pollution day", "not more than two (2) accessory dwelling units may", "from September 15").
- Figures checked against the source: 30 days, $200, two years, $100, June 1, 2027, January 11 to February 8, 2027, October 6, 2026, two per bedroom plus two, 1 1/2 square feet, 3.87% and 2%, 750 square feet, 10 and 6 feet, May 20, 2025, August 1, 2026, April 1 to November 30, 16 mesh, 68°F, 65°F, 45°F, 1°F, September 1 to June 1, 12 inches, 24 hours, three hours, 12 months, $25 to $300, 8:00 p.m. to 7:00 a.m., eight feet, 72 hours, $2,650.
- Citation lines: 31, each 10 fields, CRLF, 24 READ and 7 LEAD; each READ line names a saved file that holds what the line says; each LEAD line is a code section not saved. Rows: 20 fields, LF. `check-local.py` OK before and after the script (scratch copy).
- Body and title scan for process words (Municode, lead, saved, row, research, corpus, fetch, Claude, Taylor, checker, draft, verified, not read, PDF, page image, text layer, shell, OCR): none (the one "log" hit is "fireplace logs").
- Every row only ADDS; each keeps its parent's topic_key; rule_types match the comparable VERIFIED rows.

**Findings: 1 serious, 13 minor** (11 minor with text edits, 2 status or flag calls with no text edit). Edits: 23 field edits on 9 rows (11 bodyText, 12 notes, the notes recording round 1 on every row) and 1 citation line added. Apply script: `/tmp/claude-1000/s/073765674145/scratchpad/lf1/tools/apply-lafayette-r1.py` (`--dry-run`; tested on a scratch copy, then `check-local.py` OK; a second run refuses, since the old texts are gone).

## Serious

**S1. `edu-solid-fuel-high-pollution-days-lafayette`: the sworn statement is narrowed.**
- Source (30-5-3(b), text layer and page image 24): "A person applying for an exemption must sign a sworn statement that he relies on a solid fuel-fired heating device as his sole source of heat." It covers every applicant, including one who qualifies under (a) only by using a Phase II certified device.
- The draft limits it to sole-source applicants, which drops a condition the code puts on everyone. A landlord with a Phase II stove and a furnace would read that the Phase II route needs no sworn statement. Under 30-5-1, a home with a permanently installed furnace, connected or not, isn't heated solely by solid fuel, so that applicant can't truthfully swear.
- bodyText, Old: `An applicant relying on the device as the sole source of heat must sign a sworn statement saying so (section 30-5-3).`
- New: `A person applying for an exemption must sign a sworn statement that they rely on a solid fuel device as their sole source of heat (section 30-5-3). The code doesn't say how that fits someone applying only because the device is Phase II certified, so in a home with any other permanently installed heating system, don't count on an exemption.`
- Everything else in the row matches 30-5-1 to 30-5-5 (only "administrator" is struck in 30-5-2(b); "manager" is added). The 30-5-5 fine is a definite penalty, so 1-10 doesn't apply, as the notes say.

## Minor

**M1. STR row: "the same way".** The building code's definition (IBC 202) excludes care facilities, group homes, bed and breakfasts and boarding houses; the city page excludes motels, hotels and resorts.
- Old: `The city's building code defines a short term rental unit the same way, as`
- New: `The city's building code defines a short term rental unit in much the same way, as`

**M2. STR row: "investment rental".** The standard licence is for the operator's primary residence, and the page lists "Renters, with owner permission". A rental property a tenant lives in can be licensed by the tenant, so "an investment rental can't get the standard license" is too broad.
- Old: `A second home or an investment rental can't get the standard license.`
- New: `You can't get the standard license for a second home or for a property you don't live in yourself; a tenant who lives there as their primary residence may apply, with your permission.`

**M3. STR row: the festival bullet.** Three points:
- Resolution No. 2026-25 says licences "shall expire on June 1, 2027" with no condition (paragraph 3). Only the pilot itself lapses "unless extended by a subsequent City Council resolution" (paragraph 8). The draft ties both to the extension.
- The resolution designates January 11 to February 8, 2027 as "an Event Window", not "the first".
- The resolution's certification is that "all information provided is accurate and that the dwelling unit is compliant with all federal, state, and local regulations". The draft cites the resolution for "instead of having it inspected", but that comparison comes from the city page's table, since 55-68(a) itself isn't readable.
- Old: `the first window is January 11 to February 8, 2027, for the Sundance Film Festival. The fee is $100, the applicant certifies under penalty of perjury that the home complies instead of having it inspected, and every festival license and the pilot itself expire on June 1, 2027 unless the council extends the pilot (Resolution No. 2026-25). The city's page says any person or organization may apply with the owner's permission, renters included, and that both the main home and an accessory unit may be rented under it.`
- New: `the resolution sets January 11 to February 8, 2027 as an Event Window for the Sundance Film Festival. The fee is $100, and the applicant certifies under penalty of perjury that the information given is accurate and that the home complies with federal, state and local rules. Every festival license expires on June 1, 2027, and the pilot ends that day unless a later council resolution extends it (Resolution No. 2026-25). The city's page says the festival license takes this self-certification in place of the safety inspection, that any person or organization may apply with the owner's permission, renters included, and that both the main home and an accessory unit may be rented under it.`

**M4. STR row: "along with the penalties".** The body claims the code sections hold the penalties, but chapter 55 wasn't read (the notes say so). Per the rule that no body claims more of the Municipal Code than was read:
- Old: `including the insurance rule in section 55-68(f)), along with the penalties.`
- New: `including the insurance rule in section 55-68(f)).`

**M5. STR row: basis for VERIFIED (no text edit; answers the drafter's question 1).** The operating rules all rest on the city's summary pages: primary residence, occupancy, the 24-hour contact, signage, parking, one party at a time, and one rental per lot. The resolution and IBC 202/508.6 are official text, but they don't carry those rules. Rule 12 says no summaries as VERIFIED, and Parker's snow and stormwater rows were held on the same footing (log, "Parker: rounds 2 and 3"). So the row is accurate to its sources but should stay NEEDS_REVIEW until 26-14-22 and chapter 55 are read (needs-taylor item 40).
- The "only one rental per lot; no dual rental" line is right for the standard licence: the page's table says so in the standard column and "dual rental allowed" in the festival column.
- The Lafayette Listens sentence about living in the ADU while renting the main home full time is attributed correctly.
- Recorded in notes by the script.

**M6. Candidate flag on `edu-no-single-family-zone-lease-limit-rule-co`: drop it (no text edit).** The sentence "No Colorado statute … makes your right to let conditional on living on the lot yourself" does state silence, but Lafayette's rule doesn't meet the flag test:
- The primary residence is the operator's, and a tenant's primary residence satisfies it, so letting the property doesn't depend on the owner living on the lot. Boulder County round 1 dropped the same STR ground for the same reason.
- The state row itself says a jurisdiction may require residence "when the application is for a short term rental licence" and tells the landlord to check short-term-rental rules. The two layers already mesh.

**Heat flag: meets the flag rule (no finding).** The marked sentence states silence ("Colorado sets no minimum indoor temperature …"). Lafayette's floor adds without switching off any state duty: September 1 to June 1 covers the state's October to April window. The proposed wording is accurate and matches Commerce City's and the others.

**M7. Lodging tax row: page name.** The MuniRevs list (Lodger's Tax among the accounts) is on the page headed "Business Tax & License Overview" (URL /119/Sales-Tax-Information; the same file as /3853 and /3860). The body calls it "Sales Tax Information page".
- Old: `are filed online through the city's MuniRevs system (Sales Tax Information page).`
- New: `are filed online through the city's MuniRevs system (Business Tax & License Overview page).`
- Upheld: 3.87%, the 2% lodging tax on rentals of less than 30 days, the separate returns, and the "ask the city" cautious course for furnished stays of 30 days or more. Chapter 110 isn't read, so the row rightly states no 30-day exemption. Commerce City's VERIFIED row uses the same course. The row is fine at VERIFIED on the city's own rate statements (Parker's STR row took its lodging rate from a town PDF).

**M8. ADU row: the 29-35-403 pointer.** "the limits on what a city may require since June 30, 2025" reads as if they bind every city. 403 binds a subject jurisdiction (402(21)), and the row rightly doesn't decide whether Lafayette is one.
- Old: `including the limits on what a city may require since June 30, 2025 (C.R.S. 29-35-403).`
- New: `including what a city covered by those rules may and may not require since June 30, 2025 (C.R.S. 29-35-403).`
- Upheld on the page images:
  - Table 26-A: AG, DR and P "*" struck and "P" added; B1 and C1 "*" plus the new "; #" key; RSR and M1 "*"; OTR "P".
  - The renumbering: old (1)e. to g. and i. struck, "eh." made e., a new f. added; old e. and f. moved to (2)e. and f.; (3) struck.
  - 26-20-2(a): the new one-space rule, with the 750-square-foot rows struck.
  - The careful owner-occupancy sentence.

**M9. Property maintenance code row: 304.14's exception dropped.** The amended section ends "Exception: The building official may allow an exception to this requirement if equivalent means, such as air curtains or insect repellant fans, are employed."
- Old: `and every door used for insect control must have a self-closing device in good working condition (section 304.14 as amended).`
- New: `and every door used for insect control must have a self-closing device in good working condition, unless the building official allows equivalent means such as air curtains or insect repellent fans (section 304.14 as amended).`

**M10. Property maintenance code row: 114.3.** Prosecution follows a missed cure date, but the district court action is "In addition" and isn't tied to it.
- Old: `if the violation isn't cured by then, the city attorney may prosecute in municipal court or sue in the Boulder County District Court (sections 114.1 to 114.3).`
- New: `if the violation isn't cured by then, the city attorney may prosecute it in municipal court, and may also sue in the Boulder County District Court for damages, an injunction or other relief (sections 114.1 to 114.3).`
- Question 4, the drafter's: the narrower 114.4 wording ("after due notice") is the building code's own and may stay, since 1-10(c) is broader and the row understates rather than overstates. Section 116 belongs in the row: illegal occupancy and inadequate maintenance make a structure unsafe, and the orders reach the owner.

**M11. Snow row: owner duty and the snow-clause paragraph.** The page says "it is the responsibility of property owners", while the FAQ says "Residents' responsibilities are outlined in the City Code 70-18" and "Residents are required by City Code". The row quotes both deadlines (question 5: fine) but never tells the landlord that the lease doesn't move the duty, which Commerce City, Parker and Thornton all say. Its paragraph is also not Thornton's wording as the notes claim: "covers … not the public sidewalk" says the clause excludes the sidewalk, but the clause only doesn't mention it.
- Old: `The library's snow clause, which applies unless you provide snow removal, covers the areas of the property the tenant uses for walking, parking and access, not the public sidewalk, which often isn't part of the lot. If the tenant is to clear it,`
- New: `The city's pages put the duty on property owners (its FAQ also calls it residents' responsibility), so a lease that makes the tenant shovel doesn't take it off you. The library's snow clause, which applies unless you provide snow removal, covers the areas of the property the tenant uses for walking, parking and access, not areas shared with other residents. It doesn't mention the public sidewalk, which often isn't part of the lot. If the tenant is to clear it,`
- Notes, Old: `The FAQ also says 'Residents are required by City Code to clear their sidewalk' (not quoted, since the other page says owners).`
- Notes, New: `The FAQ also says 'Residents are required by City Code to clear their sidewalk'; the body mentions it beside the owner duty, unquoted.`
- Notes, Old: ` Questions for the checkers: whether a row resting on city pages, with the code section as LEAD, is acceptable at VERIFIED (Parker's and Commerce City's precedent).`
- Notes, New: (removed; answered in M12).

**M12. Snow row: basis for VERIFIED (no text edit).** The precedent cuts the other way from the drafter's hope:
- Commerce City's snow row was VERIFIED because its page printed section 6-2012's text.
- Parker's snow row, resting on a town paraphrase with 10.01.020 as LEAD, was held at NEEDS_REVIEW after round 3.
- Lafayette's pages only paraphrase 70-18, and they disagree on wording and on who (owners or residents), so the row stays NEEDS_REVIEW until 70-18 is read. Recorded in notes.

**M13. Parking row: keep it, with a cautious course (question 6).**
- 115-47(6)(b) makes it unlawful "for the owner of any property … to allow vehicles owned by others to be parked on such property for the principal purpose of being offered for sale". (6)(g) lets a person sell one vehicle they own on "private property belonging to that person", and it's open whether a tenant's leasehold counts.
- That owner duty is the row's landlord point, and the body stops short of it.
- bodyText, Old: `if you allow one, say where it may be kept.`
- New: `if you allow one, say where it may be kept. The vehicles-for-sale rule speaks to the property's owner; whether a tenant's own car offered for sale at the rental counts against you is for the courts, so the cautious course is to bar for-sale displays at the property in your lease or rules.`
- Notes, Old: ` Is the row worth keeping (street rules reach a tenant's own vehicles more than the landlord)? Question for the checkers.`
- Notes, New: (removed).
- The body cites the Code Compliance page, which has no citation line on this row. Added after the row's last line (CRLF):
  `edu-street-parking-trailers-lafayette,LANDLORD_EDUCATION,0841835,"City of Lafayette, Code Compliance page (lafayetteco.gov/112/Code-Compliance)",READ,NEEDS_REVIEW,,2026-12-10,,"Fetched by the shell 2026-12-10 (raw/p112-code-compliance.html) and read whole: illegally parked vehicles, trailers and junk vehicles on private property among its common violations. A city page."`
- Upheld: 115-47(1), (4), (5), (6) and 115-48 as paraphrased (the "If shall be unlawful" typo rightly not quoted), 115-23(4) sending violations to 1-10, and the later amendments to chapter 115, article II touching neither section.

**Notes on every row.** The script replaces each row's `Drafted 2026-12-10 by Claude Code; independent check pending (at most 3 rounds), then rule 80 reads and the place spot-check.` with a "Check round 1 (2026-12-10, check-lafayette-2026-12-10-r1.md): …" summary, ending "Rounds 2-3 (at most), rule 80 reads and the place spot-check pending." The exact text is in the script.

## Rows with no finding
- `edu-indoor-heat-lafayette`: 602.3 and both exceptions match page 137 (the "o" degree signs rightly paraphrased). 602.4 is rightly left out. The "who it reaches" wording matches Commerce City's VERIFIED row.
- `edu-weeds-lafayette`: 302.4 matches; the Code Compliance summary is attributed (inspection within one business day, warning, contractor abatement billed or assessed to the owner, summons to the owner and/or tenant). C.R.S. 31-15-401(1)(c) matches, and the home rule point is "for the courts" with a cautious course. Lafayette's home rule status rests on ordinance recitals and the tax pages.

## Question 7 (meaning flips)
- No "may"/"must" placement flips meaning. The "or" in 114.3 is the one "and/or" problem (M10).
- Dropped exceptions: 304.14 (M9) and 30-5-3(b)'s condition (S1). None other found.
- C.R.S. 13-10-113(1) ($2,650, inflation-adjusted each January 1) is stated correctly in four rows, and 1-10's jail list touches none of them.

## Leads (no row; for the next pass with code text)
- **Business licence.** The Business Tax & License Overview page says "All businesses operating in the City of Lafayette need a business license", with "Engaged in Business" defined in 110-37. Whether a long-term landlord needs one isn't in the corpus. Read 110-37 with chapter 110.
- **30-5-3 and the Phase II route.** The fit of (a)'s Phase II ground with (b)'s sworn statement can only be settled by the code's history or the city's practice. The row now states the text and the cautious course.
- **The 2026 Building Code's R309.1/R309.2 exception 3** (no sprinkler retrofit for existing homes used as STRs) is read and cited but not stated; it could join the STR row's licence bullet as reassurance.
- Already in the log's leads: 26-14-22 and Table 26-A's STR row, chapter 55 and its penalty, 70-18 and chapter 70, chapter 110, chapter 26's household definition, chapter 25, Ordinances No. 15 and 16, Series 2023.
- **Ordinance No. 25, Series 2025.** The saved file `ord-Ordinance-No-25-Series-of-2025` is Ordinance No. 24 (electric easements), which matches the log's note that the page's link is wrong.
