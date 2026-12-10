# [Local law] Brighton (GEOID 0808675): independent check, round 1 (2026-12-10)

Checker: a fresh Claude Code agent. It worked read-only from the saved corpus (`~/local-corpus-build/CO/brighton/`), the saved 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`, titles 31, 32 and 38) and the joined library (`library.py join`). Nothing was fetched from the web. Status and last_checked were not touched.

## Counts
- **Rows and citations.** 12 rows checked (all `-brighton` rows). 38 citation lines checked: 26 READ and 12 LEAD, 10 fields each, CRLF. READ vs LEAD is right on every line.
- **Findings.** 0 serious, 10 minor. No finding of their own: `edu-utility-owner-liable-brighton`, `edu-sidewalk-repair-brighton`, `edu-weeds-brighton` and `edu-vehicles-brighton`.
- **Fixes.** The apply script `/tmp/claude-1000/s/073765674145/scratchpad/br1/tools/apply_brighton_r1.py` makes 14 field edits on 8 rows (12 bodyText, 2 notes) and inserts 1 citation line.
  - Tested on a scratch copy (`/tmp/claude-1000/s/073765674145/scratchpad/br1/test/`). All 14 edits and the 1 insert applied, and only the 8 named rows changed.
  - 589 records × 20 fields, LF kept. The citations file gained exactly one CRLF line, after the chickens LEAD line.
  - `check-local.py` OK. A second run refuses (old text not found), and `--dry-run` writes nothing.
- **SHA-256.** `sha256sum -c ../MANIFEST.sha256` from `raw/`: 110 of 110 OK. Every SHA-256 in `SOURCES.txt` matches its `raw/` file (110 files). The one line without a hash is the Municode 403, which wasn't saved. Every raw file named on a citation line exists.
  - `268_Code-Enforcement.html`, `/113` and `/153` are byte-identical, as the lines say.
  - `dc-37560.pdf` and the 2027 notice `dc-40518.pdf` print the same Attachment 13 figures.
- **Quotes.** All 19 double-quoted passages (12 characters or more) in titles and bodies are in the saved city text or C.R.S. titles 31 and 38. Matching ignored whitespace, case and typographic quotes, over `txt/`, `ocr/` and plain `pdftotext` of every PDF. The tool is `/tmp/claude-1000/s/073765674145/scratchpad/br1/tools/quotecheck.py`. After the fixes there are still 19, all found.
- **Planted near-miss negatives.** 25 pairs; every true twin was found and every negative was absent:

  | Item | True | Planted |
  |---|---|---|
  | Snow | 24 hours | 48 |
  | Lien fee | $30 | $50 |
  | Disconnection | $45 | $55 |
  | New account | $20 | $25 |
  | Late fee | $10 | $15 |
  | Lodging tax | 3% | 5% |
  | Sales tax | 3.75% | 4.75% |
  | Weeds | 6" | 8" |
  | Crop perimeter | 20' | 30' |
  | Vehicles | 8000 pounds | 10000 |
  | Trailers on the street | 1 hour | 2 hours |
  | Loading | 48 hours | 72 |
  | Hives | 15' | 25' |
  | Hive limit | 2 | 3 |
  | Unlimited hives | beyond 200' | 100' |
  | Poultry | six | eight |
  | Recreational fire | 25 feet | 35 |
  | Extinguisher | 4-A | 2-A |
  | Wind | 15 MPH | 25 |
  | Watering fine | $125 | $150 |
  | Council meeting | April 7 | April 17 |
  | Emergency permit | next business day | three business days |
  | 12-8-20 | "(or his or her tenant)" | "landlord" |
  | Written agreement from | "the property owner, manager or person in control" | "the city" |

  "No later than ten days" appears only in C.R.S. titles 31 and 38, not in any city file; "seven days" is the graffiti text.
- **Figures read against the pages.**
  - Utility fees: $20, $10, $45 turn-off, $45 and $45, $30 plus filing fees.
  - Resolution 2025-76, resolved October 21, 2025.
  - Lodging tax: 3% (3.00%) approved November 8, 2011, effective January 1, 2012, separate return; sales tax 3.75%.
  - Weeds: 6 inches, one acre, 20 feet.
  - Vehicles: 8,000 pounds, two tons, 1 hour, 48 hours.
  - Poultry and bees: six birds; hive limits 2/4/8, 200 feet, 15 feet.
  - Watering: Stage 1 April 7 to November 15, 2026; schedule days; 10 a.m. to 6 p.m.; 200 square feet; September 30 and October 1; fines $125, $500 and $1,500 by tap size.
  - Alarms: 15 feet.
  - Codes: 2021 I-codes and NEC 2023, revisions effective 1/1/2023.
  - Fire pits: 25 and 15 feet, 10 feet, 3 by 2 feet, 4-A, 15 mph.
  - All match.

## Serious findings
None.

## Minor findings

**M1. `edu-lodging-tax-brighton`: research wording in the body.** "The city's pages don't say ..." describes our reading, not the law. Commerce City round 2 kept a similar sentence; this brief lists "the pages don't give" as research wording, so it is rewritten to rest on what the page does say: "Taxable transactions are specified in the City of Brighton Municipal Code" (Sales Tax & Business Licensing page, under its Sales & Lodging Tax heading).
- Old: `The city's pages don't say which stays count as lodging accommodations or whether a longer stay is exempt; those terms are in the city's tax code.`
- New: `The city says its taxable transactions are specified in its Municipal Code (Sales Tax & Business Licensing page), so which stays count as lodging accommodations, and whether a longer stay is exempt, are set there.`

**M2. `edu-lodging-tax-brighton`: the state exemption could be read as covering the city tax.** The parent row's 30-day exemption reaches the state sales tax. It also reaches a local tax that piggybacks on the state's. Brighton is home rule and collects its own tax, so a landlord shouldn't carry the state exemption over to it. The row's cautious course already points this way; this makes it explicit.
- Old: `Colorado's entry on taxes on rent explains the state side, including the state's exemption for a written agreement for at least 30 consecutive days.`
- New: `Colorado's entry on taxes on rent explains the state side, including the state's exemption for a written agreement for at least 30 consecutive days; that exemption is the state's, so don't rely on it for the city's lodging tax without the city's written position.`

**M3. `edu-sidewalk-snow-brighton`: research wording ("The page doesn't say whether the owner or the occupant must do it").** It answers the drafter's question 3. The cautious course stands, and the sentence about the page is dropped. The notes record why.
- Old: `The page doesn't say whether the owner or the occupant must do it. The city's code puts sidewalk repairs on the owner or the tenant (see the entry on sidewalk repairs), so the cautious course is to treat the clearing as your duty as well as the tenant's.`
- New: `The city's code puts sidewalk repairs on the owner or the tenant (see the entry on sidewalk repairs), and the cautious course is to treat the clearing the same way: as your duty as well as the tenant's.`
- Notes, old: `who the code names (owner, occupant or both) isn't on the page, so the body says so and gives the cautious course.`
- Notes, new: `who the code names (owner, occupant or both) isn't on the page, so the body gives the cautious course (check round 1 dropped the body's sentence saying the page doesn't say, as research wording).`

**M4. `edu-watering-restrictions-brighton`: "These rules apply to whoever does the watering, owner or tenant" goes past the page.** The page asks "all residents of Brighton to follow the current watering restrictions". It bars irrigation "for all customers of City of Brighton Water" and sets the fines by tap size. It doesn't say who is fined.
- Old: `These rules apply to whoever does the watering, owner or tenant.`
- New: `The city asks all residents to follow the restrictions, and its fines go by the size of the property's water tap.`
- Notes, old: `so the body says the rules apply to whoever waters and gives the fines by tap.`
- Notes, new: `so the body gives the page's request to all residents and the fines by tap (check round 1 replaced 'the rules apply to whoever waters', which went past the page).`

**M5. `edu-watering-restrictions-brighton`: the 2026 term has ended (drafter's question 5).** CONDITIONAL/REQUIRED is right. Today, though, the row presents a term that ended November 15, 2026 as current. The fines are tied to that stage too.
- Old: `Check the page each spring for the current year's stage.`
- New: `These 2026 restrictions ran through November 15, 2026; check the city's Watering Restrictions page each spring for the current year's stage and fines.`

**M6. `edu-smoke-co-alarms-brighton`: the summary sentence widens the smoke-alarm trigger (drafter's question 6).** The handout's exceptions cover permits for plumbing or mechanical work, and the bullet states them. The "So when ..." sentence then says any permit "for interior work". That would include a furnace or water heater swap, which the handout excepts. It also leaves out the added-bedroom trigger. The CO half is right: any permitted work.
- Old: `So when you pull a permit for interior work on a rental, plan to add smoke alarms where the handout lists them,`
- New: `So when you pull a permit for an interior alteration, repair or renovation on a rental, other than plumbing or mechanical work, or add a bedroom, plan to add smoke alarms where the handout lists them,`

**M7. `edu-smoke-co-alarms-brighton` and `edu-fire-pits-brighton`: the bodies don't say the codes control.** The drafting log says they do ("The rows rest on the handouts and say the code (as amended) controls"). Both handouts are older than the 2021 codes the city now enforces. The chickens row already has this sentence. The fire-pit fix also restores a dropped condition: the handout's "All manufacturers' suggestions, instructions, and safety precautions are taken" applies to every outdoor fireplace. The row had the manufacturer only for gas grills.
- Alarms, old: `in a home with a fuel-fired appliance or an attached garage.`
- Alarms, new: `in a home with a fuel-fired appliance or an attached garage. The handout is the city's explanation; the codes as the city has adopted and amended them control.`
- Fire pits, old: `A permanently installed outdoor gas fireplace or stove needs a permit (same handout).`
- Fire pits, new: `A permanently installed outdoor gas fireplace or stove needs a permit, and the manufacturer's instructions and safety precautions for an outdoor fireplace must be followed (same handout). The handout is the city's explanation; the fire code as the city has adopted and amended it controls.`

**M8. `edu-chickens-bees-brighton`: two conditions were dropped, plus a missing citation line.**
- The handout says the practice "does not impact farms". It also says "All shelters shall meet the height and setback standards required by current zoning."
  - Old: `but not at attached homes such as condominiums, apartments, townhomes or duplexes; no permit is required`
  - New: `but not at attached homes such as condominiums, apartments, townhomes or duplexes (the rules don't affect farms); no permit is required`
  - Old: `The shelter must be cleaned regularly,`
  - New: `The shelter must meet the zoning height and setback standards and be cleaned regularly,`
- The body's "(chapter 6)" rests on the Animal Welfare page ("All animal codes are located in Chapter 6"), which has no citation line. The script inserts one after the row's LEAD line:
  - `edu-chickens-bees-brighton,LANDLORD_EDUCATION,0808675,"City of Brighton, Animal Welfare page (brightonco.gov/1576/Animal-Welfare)",READ,NEEDS_REVIEW,,2026-12-10,,"Fetched by the shell 2026-12-10 (raw/1576_Animal-Welfare.html) and read whole: 'All animal codes are located in Chapter 6'; links the Urban Agriculture handout."`

**M9. `edu-property-maintenance-code-brighton`: the electrical code's date.** The sheet gives two dates: "Effective date of code revisions – 1/1/2023" and "Effective date of NEC adoption – 7-1/2023". The row put the NEC under the January date.
- Old: `and the 2023 National Electrical Code, with code revisions effective January 1, 2023 (City of Brighton, Building Code Editions sheet).`
- New: `and the 2023 National Electrical Code (City of Brighton, Building Code Editions sheet: code revisions effective January 1, 2023, and the electrical code July 1, 2023).`

**M10. `edu-junk-graffiti-brighton`: how to report graffiti.** The page says "contact the non-emergency dispatch line between 7am and 5pm".
- Old: `Report graffiti on your property to the police non-emergency line;`
- New: `Report graffiti on your property to the police non-emergency dispatch line, between 7 a.m. and 5 p.m.;`

## Answers to the drafter's questions
1. **Page-based rows (Community Services Unit summaries, the chapter as a LEAD).** These are acceptable at VERIFIED, as for Commerce City.
   - Each body attributes the page. The only code text quoted is 12-8-20, as the 50/50 page prints it.
   - No body says the Municipal Code says more than the pages quote.
   - None needs to wait for Municode. Item 41's Municode read should recheck them when it happens.
2. **Sidewalk repair, 12-8-20.** The quote is exact: "solely the responsibility of the owner (or his or her tenant)". Both city pages put repair on the owner ("It is the responsibility of the property owner to repair ..."; contractor "hired by the property owner"). Stating both, with the cautious course, is right. No finding.
3. **Snow.** See M3: the cautious course stands, without the sentence about the page.
4. **Utility row.**
   - The form's sentence, stated as the form's words, is enough without 13-4-110. The body doesn't describe the lien's terms, and the lien LEAD line stays.
   - The special district sentence is right. C.R.S. 32-1-1001(1)(j)(I) was read in the saved title 32: "all fees, rates, tolls, penalties, or charges" for "services, programs, or facilities furnished by the special district" are a perpetual lien on the property served. That covers the South Beebe Draw district's storm drainage fee. The parent row frames the same rule around water and sewer, so "explains that a special district's unpaid charges are a lien" is a fair pointer.
   - The reused Loveland sentence points to "Colorado's entry on utility transfers". That entry exists (`edu-no-utility-transfer-cutoff-rule-co`, topic utility-transfer: "Letting your own account lapse so the provider disconnects is the same conduct by a slower route"), so the pointer is right.
   - The body doesn't rely on C.R.S. 31-35-402 or 31-20-105. Brighton's own lien rule (13-4-110) is unread and the body doesn't describe it.
5. **Watering.** CONDITIONAL/REQUIRED is right; see M4 and M5.
6. **Alarms.** The CO trigger ("whenever work requiring a permit occurs" in a home with an attached garage or fuel-fired appliances) is stated exactly. The smoke trigger and its two exceptions are stated right in the bullet, but the summary sentence widened them (M6).
   - "Crawlspaces and uninhabitable attic do not require smoke alarms" is left out. It doesn't add a duty.
   - The C.R.S. 38-45-104 paragraph matches (1) to (3).
7. **Vehicles: the double-negative RV sentence.** It reads as a ban beyond 1 hour, which is right: the 48-hour loading exception makes sense only that way. Every bullet matches the page.
8. **may/must, and/or, dropped exceptions.** No may/must or and/or flips were found. "and/or water service disconnection" is quoted as is. The dropped conditions are M7 (manufacturer's instructions), M8 (farms, shelter setbacks) and M6 (the summary sentence's exceptions).

## Other checks, no finding
- **ADDS and parents.** Every row only ADDS and edits no state row. Every parent exists and is VERIFIED (`edu-municipal-utility-lien-co`, `edu-rent-tax-co`, `snow-removal`, `landlord-maintenance`, `landscaping-irrigation`, `edu-nuisance-co`, `parking-vehicle-rules`, `pet-policy`, `edu-alarm-duties-co`, `edu-habitability-operational-duties-co`, `edu-fire-code-standard-co`), and the topic keys are valid.
- **rule_type.** Each matches the VERIFIED Colorado rows on its topic: rent-tax 19 of 19 REQUIRED/CONDITIONAL; municipal-utility-lien REQUIRED; vehicles PROHIBITED, the majority; pet-policy CONSTRAINED; fire-safety-grilling CONSTRAINED.
- **Flag: none needed (agreeing with the drafter).**
  - `edu-rent-tax-co`'s "There is no Colorado sales tax on ordinary residential rent." is about the state tax. The city's lodging tax is on "lodging accommodations", not ordinary rent.
  - `edu-alarm-duties-co` already sends landlords to local codes for smoke alarms, as in earlier units' logs.
  - `edu-municipal-utility-lien-co` already says "A home-rule city may have its own billing, deposit and shut-off rules, so check locally."
  - `edu-fire-code-standard-co` says the local code applies.
  - The lease-clause parents state no silence.
- **For the courts.** The 31-15-401(1)(c) home-rule point is stated as "for the courts" with the cautious course, in the snow, weeds, junk and vehicles rows. That is the VERIFIED Commerce City wording, and it matches the statute.
- **Titles.** None names a jurisdiction alone or carries research words. After the fixes, no body carries research or process words. Searched for doesn't/don't say, don't give, not read, unread, couldn't, saved, Municode, LEAD, fetch, corpus, shell, status, SOP, rule numbers, Claude, Taylor and "for example".
- **Reused wording.** The Thornton snow paragraph, the Commerce City nuisance sentence, the Loveland cut-off sentence, the Larimer County 38-45-104 paragraph and the Greeley landscaping sentence match their sources and fit here.
- **Notes.** Each row's notes carry its sourcing and LEADs, and nothing landlord-facing.

## Leads (no change this round)
- **Handout dates.** The dates (alarm 2017, urban agriculture 2015, fire pits 2014) come from PDF metadata and the form number, not the visible text. All three are still linked from the city's current pages, so the rows rest on them as the city's present explanation. The Municode read (item 41) should check chapters 6 and 15 against them.
- **50/50 program.** The page says it helps "homeowners" and the "property owner". Whether a landlord's rental qualifies isn't stated, and the row doesn't say it does.
- **Utility row.** The form sends the owner a copy of every tenant bill unless the owner opts out. The body's "check it regularly" could mention this; no change needed.
- **Watering.** The page's address rule ("based off the last digit in the house number, with zero being even") and the sod-permit schedule are left out. Both are optional detail.
- **Municode (needs-taylor item 41).** It holds chapters 3, 6, 8, 9, 10, 12, 13 and 15 and the LUDC, as the log lists. Nothing here depends on it before VERIFIED.

## Files
- Apply script: `/tmp/claude-1000/s/073765674145/scratchpad/br1/tools/apply_brighton_r1.py`. From the repo root, run `python3 -I <script> lease-clause-library/local [--dry-run]`. It refuses everything if any old text isn't found exactly once in its field and row, or if the anchor line isn't found exactly once.
- Quote check: `/tmp/claude-1000/s/073765674145/scratchpad/br1/tools/quotecheck.py <local-clauses-CO.csv> [negatives...]`.
- Scratch test copy: `/tmp/claude-1000/s/073765674145/scratchpad/br1/test/`.
