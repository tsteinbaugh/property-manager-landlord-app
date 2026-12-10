# [Local law] Commerce City (GEOID 0816495): independent check, round 3 (2026-12-10)

Checker: a fresh Claude Code agent, round 3 of 3 (SOP rule 80). It worked read-only from the saved corpus (`~/local-corpus-build/CO/commerce-city/`), the saved 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`, titles 18, 31 and 38) and the joined library (`library.py join`). Nothing was fetched from the web. Status and last_checked are not touched. The whole unit was checked again, not only round 2's edits.

## Counts
- **Rows checked:** all 10 `-commerce-city` rows, every field.
  - id, states CO, is_active FALSE, LANDLORD_EDUCATION, ADDS, jurisdiction 0816495, and 20 fields each.
- **Citation lines:** 37 (28 READ, 9 LEAD). READ vs LEAD is right on every line.
  - Every READ line names a saved file (all exist in `raw/`) or the saved C.R.S.
  - Every LEAD is something not read: Ordinance 2648, the 2025 and 2009 LDC, the accommodations tax chapter, Ordinance 2739's text, chapter 5 article V and 1-3001, base IPMC 602.2 and 602.5, 6-2012 and the chapter 6 penalties on Municode, 12-6012.
  - Every line of `citations-local-CO.csv` parses to 10 fields (2,213 lines, all CRLF).
  - `local-clauses-CO.csv`: 560 records, all 20 fields, LF only.
- **Findings:** **0 serious, 4 minor.**
  - Rows with no finding: tax, property maintenance, heat, weeds, trash, vehicles, nuisances.
- **SHA-256:**
  - `sha256sum -c ../MANIFEST.sha256` run from `raw/`: 120 of 120 OK.
  - Every hash in `SOURCES.txt` (120 saved files) matches its `raw/` file.
- **Quotes:** all 35 double-quoted passages (8 characters or more) in titles and bodies were found in the saved city text, the OCR pages or C.R.S. titles 18, 31 and 38. Whitespace, case and typographic quotes were normalized (`/tmp/claude-1000/s/073765674145/scratchpad/cc3/tools/quotecheck_r3.py`).
- **Planted near misses:** 25 planted, all absent, and every true twin found. (A 26th, "not less than 36 inches", turned up in the saved fuel gas code page, which no row uses, so it isn't counted.)
  - From the quotes: 48 for 24 hours (snow); 10 for 8 inches; September 1 for September 15; 70°F for 68°F; 28 for 30 days; April 15 for April 1; 48 for 24 hours after collection; sixty for thirty consecutive days; 0°F for 1°F; "from the tenant" for "from the property owner".
  - From the figures: 1,000 for 500 feet; three for two persons per bedroom; sixty for thirty miles; $250,000 for $500,000; 18 for 16 mesh; 48 for 32 square feet; two for one code violation; five for three complaints; fourteen for seven days to report an agent change; sixty for thirty days between trash collections; $2,500 for $2650; twelve for six months of construction storage; two years for one year; 60 for 30 days to pay before a lien.
- **Figures read against the pages:** all match.
  - Short-term rentals: $150; $500,000; 30 miles, 24/7, 7 days; 500 feet; 2 per bedroom plus 2; 12 months, more than one violation, more than three complaints.
  - Enforcement: $100/$300/$500/$999 and $500/$999/$2,650; grace periods of 7 days and 24 hours; lien after 30 days.
  - Snow: 24 hours, plus 24 hours after a notice, then $100.
  - Weeds: 8 and 16 inches; limbs 10 and 15 feet.
  - Trash: at least every 30 days; back from the curb within 24 hours.
  - Housing code: screens April 1 to November 1, 16 mesh; heat September 15 to May 15, 68°F, 1°F exception; 30 inches.
  - Home grow: 32 sq ft and 10 ft.
  - Tax: 4.5% (20-2-2) and 4.50% under the rate page's "New Tax Rate (effective 1/1/26)"; handbook "Current as of 11/2/2020".
  - Ordinance 2739: passed on second reading January 5, 2026, "AMENDING THE RESIDENTIAL SPACE AND OCCUPANCY STANDARDS IN SECTIONS 5-302 AND 5-303".
- **Fixes:** 4 edits to the bodyText of 3 rows, and no citation-line edits. The script is `/tmp/claude-1000/s/073765674145/scratchpad/cc3/tools/apply_commerce_city_r3.py`. It was tested on a scratch copy (`/tmp/claude-1000/s/073765674145/scratchpad/cc3/test/`):
  - `--dry-run` wrote nothing (hashes unchanged).
  - The real run changed only bodyText on the 3 named rows. The file keeps 559 rows (560 records of 20 fields) and LF only.
  - The citations file is untouched: the script doesn't write it when there are no citation edits.
  - `check-local.py` OK. All 35 quotes are still found.
  - A second run refuses everything ("new text already present").

## Round 2's edits: in place and correct
All of round 2's edits are in the live file word for word, and each was read again against the saved text:
- **m1, short-term rental renewal.** 9-3907(a): "This self-inspection must be completed for the initial license application and all renewal applications." 9-3903(b), (c) as stated.
- **m2, tax row.** "The city's tax pages don't give its rate or terms". No saved page gives the accommodations tax's rate or terms. The word "accommodation" appears on the tax pages only as a name: "Accommodations taxes" on the File & Pay page, "accommodations" in the list of taxes on the Taxes & Fees pages. The handbook doesn't cover the accommodations tax.
- **m3, property maintenance row.** The stove sentence ("requires one in every dwelling unit, so plan to supply it") matches 403.3's "shall be provided with a cooking appliance", which names no one. The added note is in notes only.
- **m4, weeds row.** The fourth exception matches the Excessive Weed Growth page's 6-2012 text: farmed with commercial crops for the last three years, greater than one acre, lacks curb, gutter and sidewalk.
- **m5, trash row.** Matches "service varies for other housing types" (Trash & Recycling and Scattered Garbage pages).
- **m6, the shared enforcement paragraph (5 rows).** The About Code Enforcement page says: "you will be responsible for paying all hearing costs ..., including the cost of the hearing officer". It also says that if "neither you nor your representatives/agent attends, a finding of liability and imposition of fines and hearing costs will be automatic". Both are as stated.
- **m7, the 9-3904(b) citation line.** READ, 10 fields, CRLF. It matches 9-3904(b) in Exhibit A.

## Serious findings
None.

## Minor findings

**m1. Short-term rental row: 9-3904(c) bars more than delinquent tax.** Exhibit A says "No short-term rental may be operated by a licensee who has not properly filed all required tax returns or who is delinquent in the payment of any tax, fee, interest, or penalties related to the operation of a short-term rental to any taxing agency." The row says only "any related tax", so it drops unpaid fees, interest and penalties.
- Old: `or is delinquent in any related tax (section 9-3904(c));`
- New: `or is delinquent in paying any tax, fee, interest or penalties related to running it (section 9-3904(c));`

**m2. Short-term rental row: no word on running the rental after the license expires.** Section 9-3903(d) says "It shall be unlawful for any person to operate a short-term rental after the expiration date on the face of the short-term rental license unless a complete renewal application and the requisite fee has been accepted and is under review by the city." The row's renewal sentence is the natural place for it. The old text below is round 2's m1 sentence, kept word for word, with one sentence added after it.
- Old: `A renewal must include the prior year's records, any notice of violation and a new self-inspection (sections 9-3903(b), (c), 9-3907(a)).`
- New: `A renewal must include the prior year's records, any notice of violation and a new self-inspection (sections 9-3903(b), (c), 9-3907(a)). Running the rental after the license expires is unlawful unless a complete renewal application and its fee have been accepted and are under review (section 9-3903(d)).`

**m3. Home-grow row: the gas ban is narrower than the handout's.** The handout says: "Using gas products (e.g., CO2, butane) or other flammable, combustible or hazardous material in the cultivation or processing (including extraction processes) of marijuana is prohibited." The row stops at gas products.
- Old: `with no gas products such as CO2 or butane;`
- New: `with no gas products such as CO2 or butane or other flammable, combustible or hazardous material in growing or processing;`

**m4. Snow row: the depositing ban's exception is dropped.** The 6-2012 text on the Hazardous Sidewalk page reads "No person, other than an employee or agent of the city acting in the course of scope of their employment, shall deposit ... any snow ...". The row says "No one may". The exception doesn't matter to a landlord, but the row should keep its source's exceptions.
- Old: `No one may push snow or ice against a fire hydrant or traffic control device,`
- New: `No one other than the city's own employees or agents at work may push snow or ice against a fire hydrant or traffic control device,`

## Other checks, no finding
- **Only ADDS:** every row's relation is ADDS. Each one adds a city rule to its state parent and none restates a state rule as changed. Where a city rule meets a state silence sentence (stove, heat), the row points to the state entry, and the two flags are proposals in the log.
- **Parents:** each parent exists, is VERIFIED, carries CO and has the row's topic_key. They are `no-sublet-assign`, `edu-rent-tax-co`, `edu-habitability-operational-duties-co`, `edu-heating-duty-co`, `snow-removal`, `landscaping-irrigation`, `edu-no-recycling-notice-rule-co`, `parking-vehicle-rules`, `edu-nuisance-co` and `edu-cannabis-co`.
  - The pointers to state entries are fair: stoves and refrigerators; "Colorado's entry on heat ... repair deadlines, which tighten from October through April" (the state heat row's October-through-April presumption); trash receptacles (the recycling-notice row's 38-12-505(1)(b)(IX) paragraph); cannabis (the lease ban).
  - "The library's subletting clause already bars short-term rental programs" matches `no-sublet-assign`'s text.
- **rule_types:** they match round 2's comparison with VERIFIED rows of the same topics. The heat row's CONDITIONAL/REQUIRED and its "Who it reaches" wording match VERIFIED Longmont, Wheat Ridge, Greeley, Arvada and Littleton.
- **The Municipal Code:** no body claims the code says more than the city's own pages quote.
  - Every chapter 6 quote is tied to the page that prints it.
  - The building code sections are tied to "as the city's pages print them". Chapter 5's title, "Buildings and Building Regulations", supports "Article V of the city's building code chapter".
  - 12-6012 is named only as the handout's summary.
  - Ordinance 2739 is named only by its published title.
- **Research and process wording:** none in any title or body. Searched for saved, read, couldn't, LEAD, Municode, enCodePlus, corpus, fetch, row, status, check round, SOP, rule numbers, HTTP codes, research, shell, Claude, Taylor and "for example".
- **Points for the courts:** each is stated with a cautious course.
  - Whether the furnishings rule reaches a furnished home: get the city's written position.
  - Whether home rule and C.R.S. 31-15-401(1)(c) limit the city's code: act on any notice at once. The statute was read: "only if the municipality notifies the property owner and tenant of the nuisance before a fine or other liability is imposed".
  - 9-3901(f) and 9-3902(c)(2) are stated side by side, with the course "don't give that written permission unless you mean to take on the duties".
  - C.R.S. 18-18-406(3)(a)(II)(A), (B) and 38-12-505(1)(b)(IX) were read again in the saved 2026 C.R.S.; the rows' statements are right.
- **The two proposed flags (log only):** both still meet the flag rule, and their wording matches 403.3, 202 and 602.3 as the city prints them.
  - The stove flag marks "Colorado does not make you supply a stove, an oven or a refrigerator." and the title.
  - The heat flag marks "Colorado sets no minimum indoor temperature, so if you want a temperature floor you have to put one in the lease."
  - Both sentences state silence; neither flag marks a requirement, prohibition, deadline or penalty.
- **403.3.1 (rooming and dormitory units):** the row reads "Unless permitted by the code official" as governing both halves of the sentence: cooking, and cooking appliances being present. That is the ordinary reading of an opening clause, so no change.
- **The tax row's "4.50 percent from January 1, 2026":** the page's heading "New Tax Rate (effective 1/1/26)" covers the whole table, and the city's 4.50% is the handbook's 4.5%. The row says the page "lists" the rate from that date, which is what the page shows. No change.

## Passages for the rule 80 read
- **Edited in round 2 (all read again above, correct):**
  - Short-term rental row: the renewal sentence.
  - Tax row: the accommodations-tax sentence, and the new 9-3904(b) citation line.
  - Property maintenance row: the stove sentence, and the notes addition.
  - Weeds row: the exceptions sentence.
  - Trash row: the "other housing types" sentence.
  - The protest-hearing sentence of the shared enforcement paragraph, in the snow, weeds, trash, vehicles and nuisances rows.
- **Edited by this round's fixes:**
  - Short-term rental row: the 9-3904(c) sentence (m1) and the new 9-3903(d) sentence (m2), against Exhibit A.
  - Home-grow row: the gas sentence (m3), against `raw/marijuana-grows-ada.pdf`.
  - Snow row: the depositing sentence (m4), against the Hazardous Sidewalk page.

## Leads (no change this round)
- **The short-term rental page's "Catering and Food Preparation Services are Not Allowed"** (the owner may not prepare or serve food to guests) is in the page's summary of the zoning rules but not in the row's "Where" bullet. Consider it when Ordinance 2648 is read.
- **The Snow Guardians program** is for residents who can't clear the sidewalk "due to age, disability, or other conditions". The row says "age or disability". This is a program description, not a rule; tidy it on the next edit.
- **Style only:**
  - The weeds row states the 7-day grace period twice (its second paragraph and the enforcement paragraph).
  - The nuisances row puts the enforcement paragraph before the 31-15-401 paragraph; the other rows put it after.
  - The trash row's first sentence says other housing types "are served differently", while the second (round 2) says service "varies".
- **The leads of rounds 1 and 2 stand:**
  - The Hazardous Sidewalk page's own "cannot be pushed into the streets" line.
  - The short-term rental page's 30-day mismatch.
  - The home-grow handout's permit and no-sale lines.
  - Zone names after the 2026 rezoning.
  - Base 2021 IPMC 401.2, 602.2 and 602.5.
  - needs-taylor item 39: Municode chapters 1, 5 (articles V and XVIII), 6, 9 (article I), 12-6012 and the accommodations tax chapter, and Ordinances 2737-2739.

## Files
- **Apply script:** `/tmp/claude-1000/s/073765674145/scratchpad/cc3/tools/apply_commerce_city_r3.py`. From the repo root, run `python3 -I <script> --dry-run lease-clause-library/local`, then the same without `--dry-run`.
  - It finds rows by id and edits only the named fields, so it works on the live files even if other rows change meanwhile.
  - It refuses everything if any old text isn't found exactly once in its field, if any new text is already present, or if a file's line endings are off.
  - It never edits id, verification_status or last_checked. It leaves `citations-local-CO.csv` unwritten, since there are no citation edits.
- **Quote check:** `/tmp/claude-1000/s/073765674145/scratchpad/cc3/tools/quotecheck_r3.py <local-clauses-CO.csv> [planted near misses ...]`.
- **Scratch test copy:** `/tmp/claude-1000/s/073765674145/scratchpad/cc3/test/`.
