# [Local law] Golden (GEOID 0830835): independent check, round 3 of 3 (2026-12-10)

Checker: a fresh Claude Code agent, read-only on the repo apart from this report. Sources:
- the saved corpus (`~/local-corpus-build/CO/golden/`: `raw/`, `txt/`, `derived/`);
- the saved 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`, titles 13 and 29);
- the joined library (`library.py join` to a scratch file, since deleted);
- the decision log's Golden sections (drafting, round 1 applied, round 2 applied) and the round 1 and round 2 reports;
- the Brighton, Summit County and Durango round 3 reports and log entries, for the VERIFIED precedent.

Nothing was fetched from the web. Status and last_checked were not touched.

## Counts
- **Rows and citations.**
  - 8 rows checked (every `-golden` row), with rounds 1 and 2 applied (commit fd19c70). The local CSV is LF, 20 fields on every record, 618 data records.
  - 39 citation lines, 10 fields each, all CRLF (2,436 CRLF line ends, no bare LF): 31 READ and 8 LEAD. READ vs LEAD is right on every line.
  - `check-local.py`: OK on the live files and on the patched scratch copy.
- **Findings.** 0 serious, 3 minor (m1 to m3). All three are wording that drops or loosens a condition in the code's text. Round 1 and round 2 missed them.
- **Fixes.** The script `/tmp/claude-1000/s/073765674145/scratchpad/go3/tools/apply_golden_r3.py` makes 6 edits in 4 fields on 2 rows: 3 bodyText passages and 3 notes passages, 2 of them round sentences. No citation line changes.
- **Script test.** Tested on a scratch copy (deleted after):
  - `--dry-run` writes nothing (checksums unchanged).
  - These are all refused: `--bogus`, no argument, two directories, `--dry-run --extra` and `--dry-run --dry-run`.
  - The applied copy passes `check-local.py`.
  - Only `edu-short-term-rental-golden` and `edu-fire-restrictions-golden` changed, and only in bodyText and notes. Still 619 lines of records parsed (618 data records), LF only, 20 fields each.
  - A second run is refused because the old text isn't found.
  - The 16 quotes still match.
  - SHA-256 of the script: `84c7b6de19bd73fc9a70fbc0d20943a2babfc3b7e1eb4654397f254a2db1d4e5`.
- **SHA-256.**
  - All 220 file lines of `SOURCES.txt` match their files, and every line of `MANIFEST.sha256` checks OK.
  - C.R.S. titles 13 and 29 match the state `MANIFEST.sha256`.
- **Quotes.** A fresh tool (`go3/tools/quotes.py`) checked every double-quoted passage of 8 characters or more in the 8 titles and bodies. It searched `txt/` plus C.R.S. titles 13 and 29, normalized for case, whitespace, ligatures and typographic marks. Result: 16 of 16 found.
- **Planted near-miss negatives.** 32 pairs were planted. Every true phrase was found, and every planted negative was absent from its source passage:
  - ten/nine months; four/five adults; three/two additional persons; two/three per Potential Sleeping Room; 70/80 sq ft (80 occurs elsewhere in the corpus, not in the definition);
  - three/four dogs or cats; six/four months; six/ten feet; more than 30/50 feet; not closer than 30/25 feet; 36/48 inches;
  - 6%/5% lodging; the 20th/15th; $20/$25 renewal; 0.5%/1%;
  - 364/365 days; $2,650/$2,500 (a $2,500 elsewhere in title 13, not in 13-10-113); $300/$500; six/twelve months; 25/20 percent;
  - December 31, 2037/2036; 1940/1950; 6:01/6:00 p.m. (6:00 p.m. is the prohibited window's end, read in place); 9:59 a.m.; three/two days a week;
  - 800/1,000 sq ft and 200/250 sq ft (read in 18.28.04.05(5)); $200/$250; $1,000/$1,500 and $500/$750 per violation (read in 8.25.120(e), (g)); six/eight hens (read on the Small Animal License page).

## Round 2's edits, each read against its source
Every one is right.
- **Lodging, both sentences.** "A home let for short stays may count as commercial lodging for the 6 percent tax, so the cautious course is to treat it as commercial lodging" and "Renting out a home on an ordinary long-term lease may count as running a business for this rule, so the cautious course is to hold the license".
  - The Taxes & Fees page says "The City of Golden has a 6% tax on all overnight commercial lodging stays", lists "Hotel, motel, and short-term Rental lodging services shorter than 30 days" as taxable, and points to "Ordinance 2170–Lodging Tax for information on exemptions".
  - The Sales & Use Tax page says "If you're running a business in Golden, you'll need a Sales & Use Tax License" and "if you operate in Golden, you need this license".
  - Neither page decides either question. "May count" claims no more than that, and each sentence names its cautious course, which answers the question. No research wording is left.
  - The rest of the paragraph matches the pages: the 20th, "State and county taxes are collected by the State of Colorado", one license per location, $20 for two years, and December 31 of even-numbered years.
- **Fire, "(two more exceptions cover explosives work)".** 16.05.040(2)(h) is "The burning of explosive waste by the manufacturer of the explosives in an area zoned for industrial use, if the fire is supervised by GFD". (i) is "The use of an explosive initiation system requiring a burning fuse line". "Explosives work" covers both and adds no limit.
- **Fire, the summons sentence.** 16.05.060(2): "a copy of a summons and complaint shall be posted on the premises ... and the summons and complaint shall be mailed by certified mail ... to the last known address of the owner, occupant, or both". The body's "is posted ... and mailed" is right. "Unattended or abandoned property" for "locations" is fair.
- **Citation lines 2429 (pets) and 2434 (fire).** They now read "(a) where no definite fine or penalty is provided, fine up to the current state maximum ...". This matches 1.01.110(a) as Ordinance 2268 section 11 prints it: "and no definite fine or penalty is provided for a violation thereof ... not exceeding the current maximum amount established by the state for municipal ordinance violations or imprisoned for a period of not more than six months". (f) costs and attorney fees and (g) "not to exceed 25 percent" are right too.

## Serious findings
None.

## Minor findings

**m1. `edu-fire-restrictions-golden`: the "undeveloped area" definition drops two of 16.05.020's conditions.**
- The code reads: "publicly or privately owned land that is not landscaped, groomed, manicured through frequent and regular mowing, or watered by means other than natural precipitation, or any area where vegetation has been allowed to grow in a natural environment ...".
- The body says "land that isn't landscaped, regularly mowed or watered". That leaves out "groomed". It also turns "watered by means other than natural precipitation" into "watered". So the body can read as if land that gets only rain is not undeveloped, which is the reverse of the code. That matters for every distance tip in the row, including the closing one about fire pits and grills.
- Old: `meaning land that isn't landscaped, regularly mowed or watered, or that is left to grow naturally`
- New: `meaning land that isn't landscaped, groomed, regularly mowed or watered other than by natural precipitation, or that is left to grow naturally`
- Notes: drafting call (1) still says "industrial explosive exceptions (h), (i)". Round 2 corrected the body; the notes now say "explosives exceptions (h), (i)". A round 3 sentence goes before `Parent edu-fire-code-standard-co; no flag.`

**m2. `edu-short-term-rental-golden`: the definition drops "for valuable consideration".**
- 18.22.010: "any dwelling, dwelling unit or portion of any dwelling unit rented or leased for valuable consideration to a particular person or persons for periods of time less than 30 days".
- The body says "rented to a particular person or persons". A rule-78 condition is lost (a stay given free isn't a short-term rental).
- Old: `portion of one rented to a particular person or persons for periods of less than 30 days`
- New: `portion of one rented or leased for money or anything else of value to a particular person or persons for periods of less than 30 days`

**m3. `edu-short-term-rental-golden`: "such as" opens the code's closed list of primary-residence proofs.**
- 18.22.010: "as documented by at least two of the following: motor vehicle registration, driver's license, Colorado state identification card, voter registration, or tax documents". Ordinance 2271 struck "or a utility bill". The row's notes record that strikeout from the page image; this round didn't render the page again, so the rule 80 read below confirms it.
- "At least two documents such as ..." reads as a list of examples. A landlord could then offer a utility bill, the very proof the council struck. The city page's list is closed too ("Two (2) proofs of primary residence from the following list").
- Old: `shown by at least two documents such as vehicle registration, driver's license, Colorado identification card, voter registration or tax documents`
- New: `shown by at least two of these documents: motor vehicle registration, driver's license, Colorado state identification card, voter registration or tax documents`
- Notes: one round 3 sentence covering m2 and m3, before `Parent no-sublet-assign (lease clause); no flag.`

## Checked and right (fresh reads of the whole unit)
- **Short-term rentals.**
  - These match Ordinance 2271 Exhibit C: 18.22.080(a) to (k), 18.22.090(a) and (e), (b) reserved, and "only one dwelling unit on such lot is eligible".
  - The page matches on the two license types and districts, $200 for two years (non-refundable, non-transferable), the documents, ten business days, $1 million, and "starting at $150".
  - The page's "four unrelated persons" paragraph contradicts the ordinance and is rightly not used.
  - The penalty sentence matches 8.25.120(e), $500 for title 18, as Ordinance 2292 prints it.
- **Occupancy.**
  - (A)(1) to (4) are read whole, the four required features are complete, and the Potential Sleeping Room definition is right (70 sq ft, 5 ft, two of four factors).
  - The recital quote is right, and so are 29-20-111(3), (4), including "home rule ... city".
  - The two readings of (A)(3) and the cautious course (count everyone) answer the question. The four-adult figure goes "to the courts" with a cautious course that follows it.
- **ADUs.**
  - 18.28.04.05(1) to (8) and (11) to (13) are read in place. That includes (5)(c) for an ADU enclosed in an existing building, "lapse upon removal" in (13)(f), and the waiver by the director.
  - 29-35-402(18)(b), (21)(a) and 29-35-403(1), (2)(a) to (c), (3)(a) to (c) are right. 403(2)(b) keeps both owner-residence exceptions, including the carve-out for a unit built with a new main home.
  - "Appears to be one" and the cautious courses (written approval for a size in the 500 to 750 range; written confirmation or a release before renting both homes) are unchanged and right.
- **Water.**
  - 13.04.195(1) to (6) and 190(1) to (4) as Ordinance 2292 prints them: times, "week", hand and drip watering, no pooling or runoff, the emergency override, the one-month exception, "all water utility customers", "the individual that is billed", ten calendar days, and 30 days to the city manager.
  - Section 12's general penalty, with the "no definite fine" condition and "for the courts".
  - The page's two fee tables (single-family; multifamily, commercial, irrigation; normal and Stage 1), "10 days" and "10 business days", and the $25 transfer charge to "the currently billed party".
- **Lead lines.**
  - Ordinance 2297, read whole: 13.04.001 (definition; downstream galvanized; 1940); 009(1), (2)(b) (10 percent, as 5.01.050 provides); 200 (consent, administrative warrant); 210; 300 (applicability, consecutive systems, (c) cooperation); 310(a) to (c).
  - 320 (after December 31, 2026; 30 and 90 days; extensions 30 days before; first-class mail to the assessor's address); 325 ($1,000 a year; December 31, 2037; waiver, earlier years and liens stay); 330 (90 days; lien collected like taxes; 30-day objection to the clerk; city manager hearing); and 8.25.120(h).
  - The inventory page's "no cost" and its interior-inspection sentence.
- **Pets.**
  - 7.05.000 is quoted right. 7.05.005 is limited to prosecutions under the chapter.
  - Section 8 sends violations to 1.01.110. The adoption date (December 9, 2025) is from the signature page.
  - The 8.25.010 list (disturbing the peace, excrement, scattering trash, license required) is right.
  - The Small Animal License page is right: six hens, the owner's letter, site plan, no renewal, suspension or revocation.
- **Fire.**
  - 16.05.020, 030, 035(1) to (4), 040(1), (2)(a) to (j), 050(1), (2)(a) to (d) and 060(1), (2) are read whole.
  - The recreational fire list, the gas appliance examples (the definition's "camp stove, fire pit, or grill") and the Stage 2 list of what is not allowed (none is in 050(2)) are right. The fireworks reminder is quoted right and attributed to 035(3).
- **Fines.** 13-10-113(1)(a) (364 days, $2,650), (1)(b) (January 1 adjustment) and (1.5) (no jail, $300) are right in both rows that state them.
- **Adoption dates.** These match their certificates or signature pages: 2258 (January 28, 2025), 2268 and 2277 (July 22, 2025), 2271 (August 12, 2025), 2284 (December 9, 2025), 2292 (April 28, 2026) and 2297 (November 10, 2026).
- **Parents.** All 8 exist in the joined library, active, tagged CO and VERIFIED: `no-sublet-assign`, `edu-rent-tax-co`, `permitted-occupants`, `edu-accessory-dwelling-unit-co`, `landscaping-irrigation`, `landlord-maintenance`, `pet-policy` and `edu-fire-code-standard-co`.
  - Topic keys match, except fire, which uses fire-safety-grilling under the fire-code-standard parent, as the VERIFIED Durango and La Plata rows do.
  - The lodging row's closing paragraph matches `edu-rent-tax-co` (the written 30-consecutive-day exemption and its 2021 reach to piggyback local taxes). The row's caution not to rely on it for a self-collecting home rule city is sound.
  - Every row is ADDS, jurisdiction 0830835, inactive and NEEDS_REVIEW.
- **ADDS only, exceptions kept.** No row restates a state rule more narrowly or drops a state exception. The ADU row keeps 403(2)(b)'s exceptions, the exempt parcels (by pointer) and 403(3)(a) to (c). The occupancy row keeps 29-20-111(3)(b).
- **Nothing beyond the sources, titles included.**
  - Each title is borne out by its body and sources.
  - The lodging title names the tax "on Commercial Lodging" without saying it reaches a home.
  - The water title's "Person Billed" is 195(4)(b), and the body gives 190's "any person" for shortage orders.
  - The lead title's date is 320(a)'s.
- **Court-only points.** Each has a cautious course that answers it: occupancy (two points), ADU size, water (municipal court beside the definite penalties), and lodging (two questions, now stated as questions).
- **Wording.** No research or process words appear in any title or body. A scan looked for "saved", "unread", "searched", "LEAD", "round", "pages don't", "Municode", "not read" and "drafted".

## The flag rule
No "Exception due to local rule" flag is called for. This is the same answer as rounds 1 and 2, and it was re-run fresh. A scan of every active CO row for sentences that state silence and touch these subjects (pets, short-term rentals, lodging, occupancy, water, lead lines, fire, ADUs, subletting) found these:
- **`edu-rental-inspection-co`** ("no statewide rental licence or registration"). It speaks of the state only, and stays true beside a city short-term rental license. This matches the VERIFIED Lafayette and Durango short-term rental rows.
- **`edu-no-sex-offender-occupancy-rule-co`** ("Because the state is silent on occupancy, what your lease says is what governs"). The sentence is about registrants. Golden has no registrant rule, and its general occupancy standards are already the subject of the state's own `permitted-occupants` and 29-20-111 rows. This is unlike Broomfield, where a registrant rule met the sentence.
- **`edu-no-single-family-zone-lease-limit-rule-co`.** It is not met while Golden appears to be a subject jurisdiction, as Thornton and Arvada (VERIFIED) found.
- **`edu-no-sfr-occupancy-disclosure-rule-co`, `edu-no-lead-safe-certification-co`, `edu-no-fire-sprinkler-duty-co` and `edu-no-sprinkler-disclosure-rule-co`.** These are not met, for round 2's reasons.
- **29-20-111.** It states a prohibition, which may not be flagged.

## VERIFIED recommendation
All 8 rows can be VERIFIED now (inactive), partial on the Municode code (needs-taylor item 44). This follows the Brighton, Summit County and Durango round 3 decisions. It holds once:
- the script is applied;
- the rule 80 reads below match;
- the place spot-check passes.

Why none needs to stay NEEDS_REVIEW:
- Each row rests on adopted ordinances read whole, with strikeouts checked on the page image, or on the city's own pages, attributed as such. No body claims what the unread code says.
- Where the code is the only answer, the row states the question and a cautious course that answers it. These are the 6 percent tax's reach and exemptions (Ordinance 2170), the long-term business license, 1.01.110's current text and whether the court is of record (both court types are stated), and 5.01.050.
- The lodging row comes closest, since its subject is in the unread tax chapter. But like Brighton's lodging row, it states only the rate, the city's own pointer and the city's pages, with the cautious course for the rest.
- The short-term rental row needs no unread license section. Its rules are in 18.22.080 and .090, read in the ordinance, and the fee and procedure are attributed to the page.

What stays open:
- The 8 LEAD lines stay NEEDS_REVIEW. The 31 READ lines go VERIFIED with their rows.
- The place stays HAS_RULES with the search marked PARTIAL. The Municipal Code itself was never searched, so a rule only in the code can't have been found. That could be a long-term rental license, a sidewalk snow rule or a trash rule. Item 44's Municode read should re-search the code and recheck every row, above all against the current 18.22, 18.28.03.01, 18.28.04.05 and 1.01.110.

## Spot-check: five high-stakes rules
1. **Short-term rental licensee** (18.22.080(a), (b), (e), Ordinance 2271 Exhibit C): fee owner of record; the licensee's primary residence; occupied at least ten months in any calendar year.
2. **Occupancy** (18.28.03.01(A)(1) to (3), Ordinance 2271 Exhibit B): four adults and their dependents; beyond that, two persons per Potential Sleeping Room with the escape opening, smoke and CO alarms and extinguisher.
3. **Water responsibility and fine** (13.04.195(4)(b) and 8.25.120(g), Ordinance 2292): the individual billed is responsible, owner or occupant; up to $1,000 per violation.
4. **Lead service lines** (13.04.320(a), 13.04.325, Ordinance 2297): notice and order after December 31, 2026; 30 days to document a presumed line, 90 to replace; $1,000 plus $1,000 a year; possible shutoff on or after December 31, 2037.
5. **Pet limit** (7.05.000, Ordinance 2284): no more than three dogs or cats or both, older than six months, per dwelling unit, alone or with other occupants.

## Rule 80: the last-edited passages to read at sync
- **Round 3 (this script):**
  - `edu-fire-restrictions-golden` bodyText: "meaning land that isn't landscaped, groomed, regularly mowed or watered other than by natural precipitation, or that is left to grow naturally". Read it against 16.05.020, "Undeveloped area" (Ordinance 2277, p. 19; `txt/ord-2277-fire-code-adopted.txt`).
  - `edu-short-term-rental-golden` bodyText: "rented or leased for money or anything else of value", and "shown by at least two of these documents: motor vehicle registration, driver's license, Colorado state identification card, voter registration or tax documents". Read both against 18.22.010 (Ordinance 2271 Exhibit C), confirming on the page image that "or a utility bill" is struck.
  - The two notes sentences are backend only. Check that they match the script.
- **Round 2, read here and right:** the two lodging sentences, the fire row's "explosives work" and summons sentences, and citation lines 2429 and 2434. They need only the sync's usual check that the applied text matches the script.

## Log notes (no edit; for the drafter at sync)
- The drafting section's "Rows drafted" line says "32 READ and 7 LEAD". Round 1's log corrected it to 31 and 8, which is right.
- The fire drafting call's "industrial" is fixed in the notes by m1 (the log already marks it superseded).

## Leads (unchanged)
- Municode (needs-taylor item 44):
  - 1.01.110's current text and whether the municipal court is of record;
  - 5.01.050;
  - Ordinance 2170 and the sales tax chapter;
  - 18.22.020 to .070;
  - 18.26;
  - title 7's license section;
  - 13.04 billing and liens;
  - the current 18.28.04.05, 18.28.03.01 and 18.04.020.
- DRCOG membership and the state demography figure for "appears to be one".
- Resolution 3311 and the Drought Management Plan.

## Script
```
cd /home/tsteinbaugh/property-manager-landlord-app
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/go3/tools/apply_golden_r3.py lease-clause-library/local --dry-run
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/go3/tools/apply_golden_r3.py lease-clause-library/local
python3 scripts/clause-library/check-local.py
```
- **Scope.** It edits only `local-clauses-CO.csv`: bodyText and notes of `edu-fire-restrictions-golden` and `edu-short-term-rental-golden`, found by id. It edits no citation line.
- **Refusals.** It refuses everything if:
  - any old text isn't found exactly once, both in its parsed field and in the row's raw record;
  - any other field or row would change;
  - the record count, header or line endings would change;
  - an argument is unrecognized or repeated.
- **Kept as is.** Bytes outside the replaced passages are unchanged. Status and last_checked are not touched.
- **Quote tool:** `/tmp/claude-1000/s/073765674145/scratchpad/go3/tools/quotes.py <local-clauses-CO.csv> ['true|planted' ...]`.
