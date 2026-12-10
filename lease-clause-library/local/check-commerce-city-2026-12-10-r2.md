# [Local law] Commerce City (GEOID 0816495): independent check, round 2 (2026-12-10)

Checker: a fresh Claude Code agent, read-only on the repo apart from this report. It worked from the saved corpus (`~/local-corpus-build/CO/commerce-city/`), the saved 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`), the saved 2024 IPMC extracts (`~/local-corpus-build/CO/_model-codes-2026-12-02/chrome/`) and the joined library (`library.py join`). Nothing was fetched from the web. Status and last_checked are not touched.

## Counts
- **Rows checked:** all 10 `-commerce-city` rows, every field, not only round 1's edits.
- **Citation lines:** 36 (27 READ, 9 LEAD); READ vs LEAD is right on every line. After the fix: 37 (28 READ, 9 LEAD).
- **Findings:** **0 serious, 7 minor.** Rows with no finding: `edu-indoor-heat-commerce-city`, `edu-home-marijuana-grow-commerce-city`.
- **Round 1's edits:** all 30 field edits are in place word for word in the live file (each new text found in its field; rule_type REQUIRED/CONDITIONAL). The edits are correct against the sources. Two of the new wordings get a small further change here (m2 and m3).
- **SHA-256:** `sha256sum -c ../MANIFEST.sha256` run from `raw/`: 120 of 120 OK. Every hash in `SOURCES.txt` (120 saved files) also matches its `raw/` file. Every `raw/` file named on a citation line exists.
- **Quotes:** all 35 double-quoted passages (12 characters or more) in titles and bodies were found in the saved city text, the OCR pages or C.R.S. titles 18, 31 and 38. Whitespace, case and typographic quotes were normalized (`/tmp/claude-1000/s/073765674145/scratchpad/cc2/tools/quotecheck_r2.py`).
- **Planted near misses:** 18 were planted, and all 18 were absent while all 18 true twins were found:
  - 48 for 24 hours; 10 for 8 inches; October 15 for September 15; 70°F for 68°F; 28 for 30 days;
  - sixty for thirty consecutive days; $1,000,000 for $500,000; fifty for thirty miles; May 1 for April 1;
  - "from the city" for "from the owner"; 36 for 30 inches of working space; two for one code violation;
  - ten for seven days; sixty for thirty days; 0°F for 1°F; $200 for $300; plus four for plus two persons; 12 for 10 feet.
- **Figures read against the pages:** all match.
  - Short-term rentals: $150 license; $500,000 insurance; 30 miles, 24/7, 7 days; 500 feet; 2 per bedroom plus 2.
  - Enforcement: fines $100/$300/$500/$999 and $500/$999/$2,650; 7-day and 24-hour grace periods; lien after 30 days.
  - Property upkeep: 8 and 16 inches; limbs 10 ft and 15 ft; trash at least every 30 days, back from the curb within 24 hours.
  - Housing code: screens April 1 to November 1, 16 mesh; heat September 15 to May 15, 68°F, 1°F exception; 30 inches.
  - Home grow: 32 sq ft and 10 ft.
  - Tax: 4.5% in 20-2-2 and 4.50% effective 1/1/26 on the rate page; handbook "Current as of 11/2/2020".
  - Ordinance 2739: passed on second reading January 5, 2026.
- **Fixes:** 11 edits (9 fields) on 8 rows and 1 citation line added. The script is `/tmp/claude-1000/s/073765674145/scratchpad/cc2/tools/apply_commerce_city_r2.py`. Tested on a scratch copy (`/tmp/claude-1000/s/073765674145/scratchpad/cc2/test/`):
  - `--dry-run` wrote nothing.
  - The real run changed only the 8 named rows (bodyText, plus notes on the property maintenance row), 559 rows and 560 records of 20 fields, LF kept.
  - The citations file gained the one line after the tax row's last line and stayed CRLF throughout, with no bare LF.
  - `check-local.py` OK.
  - A second run refuses everything ("old text found 0 times" or "new text already present"), so it can't apply twice.

## Serious findings
None.

## Minor findings

**m1. Short-term rental row: a renewal needs a new self-inspection too.** Section 9-3907(a) says the self-inspection "must be completed for the initial license application and all renewal applications". The row lists the self-inspection under getting the license, but its renewal sentence leaves it out.
- Old: `A renewal must include the prior year's records and any notice of violation (section 9-3903(b), (c)).`
- New: `A renewal must include the prior year's records, any notice of violation and a new self-inspection (sections 9-3903(b), (c), 9-3907(a)).`

**m2. Tax row: round 1's accommodations-tax sentence says more than was read.** "The city's pages don't give its rate or terms" covers the whole city site. Only some pages were saved. The saved tax pages (Taxes & Fees, both File & Pay pages, Sales & Use Tax) name the tax without a rate, and the handbook doesn't cover it.
- Old: `The city's pages don't give its rate or terms, so check them with the city`
- New: `The city's tax pages don't give its rate or terms, so check them with the city`

**m3. Property maintenance row: "this code does [make you supply a stove]" rests on text that wasn't saved.**
- The amended 403.3 says units "shall be provided with a cooking appliance" and names no one. Who must provide it comes from the base code's chapter 4 responsibility section (401.2). The 2021 text isn't saved.
- The 2024 401.2 in `_model-codes-2026-12-02/chrome/` says "The owner of the structure shall provide and maintain light, ventilation and space conditions". Round 1 rightly said the 2024 base shouldn't stand in for a 2021 adopter.
- The fix states the requirement as the city prints it and gives the course. The proposed flag text in the log already says "requires every dwelling unit ... to be provided with a cooking appliance", so it needs no change.
- Body, old: `Colorado's own law doesn't make you supply a stove or oven (see Colorado's entry on stoves and refrigerators), but in Commerce City this code does.`
- Body, new: `Colorado's own law doesn't make you supply a stove or oven (see Colorado's entry on stoves and refrigerators), but in Commerce City this code requires one in every dwelling unit, so plan to supply it.`
- Notes, old: `for 403.3 and the 202 definition; log only.`
- Notes, new: `for 403.3 and the 202 definition; log only. Check round 2: the amended 403.3 doesn't name who provides the appliance; the base 2021 IPMC 401.2 (owner responsibility for chapter 4) isn't saved (the 2024 text in _model-codes-2026-12-02/chrome/ says the owner shall provide and maintain light, ventilation and space conditions), so the body states the requirement and the course 'plan to supply it' rather than that the code names the owner (LEAD: 2021 IPMC 401.2).`

**m4. Weeds row: the fourth exception is dropped.** Section 6-2012, as the Excessive Weed Growth page prints it, lists four exceptions. The fourth is "Public right of way adjacent to property that (1) has been actively farmed with commercial crops for the last three (3) years, (2) is greater than one (1) acre, and (3) lacks curb, gutter, and sidewalk." The row lists only the first three.
- Old: `and ornamental grasses, wetlands and native plants on the city's approved list are exempt (section 6-2012).`
- New: `and ornamental grasses, wetlands, native plants on the city's approved list, and the public right-of-way next to property over one acre that has been farmed with commercial crops for the last three years and has no curb, gutter or sidewalk are exempt (section 6-2012).`

**m5. Trash row: "arrange collection yourself" goes past the source.** The city's pages say service is free for houses and duplexes and "service varies for other housing types". They don't say other types get none.
- Old: `For a house or duplex the city's service meets much of that; for other buildings, arrange collection yourself.`
- New: `For a house or duplex the city's service meets much of that; for other housing types, where the city says its service varies, check what it provides and arrange the rest yourself.`

**m6. Shared enforcement paragraph (snow, weeds, trash, vehicles, nuisances): what a protest costs if it fails.** The About Code Enforcement page says the following, and a landlord deciding whether to protest needs it:
- "If you are found liable at the Protest Hearing for any violation alleged herein, you will be responsible for paying all hearing costs ..., including the cost of the hearing officer, in addition to fines and any costs of abatement".
- "If you request a Protest Hearing, but neither you nor your representatives/agent attends, a finding of liability and imposition of fines and hearing costs will be automatic."

The fix, in all five rows:
- Old: `A property owner may request a protest hearing, paying a docket fee, by the deadline on the notice.`
- New: `A property owner may request a protest hearing, paying a docket fee, by the deadline on the notice; an owner found liable at the hearing also pays the hearing costs, and one who doesn't attend is found liable automatically.`

**m7. Tax row: no citation line for section 9-3904(b).** Since round 1 the body rests its owner sentence on 9-3904(b), but only the short-term rental row has a citation line for Ordinance 2653. The script adds one READ line after the tax row's last line (`...accommodations tax chapter (Municode)",LEAD,...`):
- New line: `edu-lodging-sales-tax-commerce-city,LANDLORD_EDUCATION,0816495,"Commerce City Revised Municipal Code § 9-3904(b) (short-term rental units: property owner responsibilities), Ordinance 2653, Exhibit A",READ,NEEDS_REVIEW,,2026-12-10,,"Read whole in raw/files_assets_city_v_1_edur-economic-developmenturban-renewal_documents_ordinance-2653-exhibit-a.pdf (see the short-term rental row): the property owner is ultimately responsible for filing all required tax returns related to the operation of the short-term rental and for paying any tax, interest or penalties due. Line added in check round 2."`

## Round 1's edits and the two proposed flags
- **9-3904(b):** read whole in the Exhibit A text. "The property owner is ultimately responsible for the filing of all required tax returns related to the operation of the short-term rental ... and is ultimately responsible for the payment of any tax, interest, or penalties due". The tax row's new sentence matches it.
- **Stove pointer:** it points to the right state entry, and "Colorado's own law doesn't make you supply a stove or oven" fairly restates the state row's first sentence. The second half is m3.
- **Stove flag (`edu-stove-refrigerator-co`):** it meets the flag rule.
  - The marked sentence "Colorado does not make you supply a stove, an oven or a refrigerator." states silence, and so does the title's "You Need Not Provide One", under the 2026-12-02 title rule.
  - The flag marks no requirement, prohibition, deadline or penalty, and it switches off no state duty: the state's rule that a provided appliance must be kept working still applies.
  - Its wording matches the city's 403.3 and 202 word for word: "dwelling units, housekeeping units and efficiency units"; a permanent stove, oven, range or similar appliance; a microwave or countertop appliance doesn't count; 30 inches of clear working space.
  - The refrigerator half of the sentence is untouched, and the flag doesn't claim it is.
  - No other VERIFIED Colorado local row states a cooking-appliance requirement (all local rows searched for stove, cooking, kitchen and refrigerator), so there is no earlier flag to match.
- **Heat flag (`edu-heating-duty-co`):** it meets the flag rule.
  - The marked sentence "Colorado sets no minimum indoor temperature, so if you want a temperature floor you have to put one in the lease." states silence.
  - The wording matches 602.3 as the city prints it: September 15 to May 15; 68°F in habitable rooms, bathrooms and toilet rooms; portable space heaters not counted.
  - It follows the Adams County shape. Leaving out the 1°F exception is fine in a pointer, since the local row carries it.
- **Research wording:** no title or body carries a process or research word (searched for couldn't, not read, unread, saved, LEAD, Municode, enCodePlus, fetch, corpus, row and status words). The remaining attributions ("as the city's page prints it", "the page's summary", "These figures are the city's summary of its penalties", "summarizes the city's rule ... this way") describe the source, not our work. They are the pattern round 1 accepted.
- **Code quotes:** no body claims the Municipal Code says more than the city's pages quote. Every code quote is attributed to the page that prints it.
- **Other new text:** the 9-3907(b) "may" and "other good cause", the street-parking exception, the K-(1) conditions and rental receipt, the "any other place" correction, the docket fee, the over-one-acre weeds rules, "any competition vehicle", the city manager's extension and the handout's own grow limits were all read against the saved text. All are correct.

## Other checks, no finding
- **Only ADDS:** every row's relation is ADDS.
- **Parents:** every parent exists, is VERIFIED, carries CO and has the row's own topic_key: `no-sublet-assign`, `edu-rent-tax-co`, `edu-habitability-operational-duties-co`, `edu-heating-duty-co`, `snow-removal`, `landscaping-irrigation`, `edu-no-recycling-notice-rule-co`, `parking-vehicle-rules`, `edu-nuisance-co`, `edu-cannabis-co`.
- **rule_types:** they match the VERIFIED rows of the same topics: rent-tax REQUIRED/CONDITIONAL (18 of 18), heating CONDITIONAL/REQUIRED (17 of 29), parking and nuisance PROHIBITED, cannabis and sublet CONSTRAINED, the rest REQUIRED.
- **No other state silence sentence is contradicted.** CO state rows were searched for silence sentences on snow, weeds, trash, vehicles, short-term rentals, screens, cooking, occupancy and growing; only the stove and heat sentences are hit.
  - `edu-rent-tax-co`'s "no Colorado sales tax on ordinary residential rent" is about the state tax.
  - `edu-no-recycling-notice-rule-co` isn't affected: the city provides recycling and doesn't require landlords to.
- **Courts points:** the points only the courts can settle are stated so, each with a cautious course.
  - The furnishings tax: get the city's written position.
  - Home rule and C.R.S. 31-15-401(1)(c): act on any notice at once.
  - 31-15-401(1)(c), 18-18-406(3)(a)(II)(A), (B) and 38-12-505(1)(b)(IX) were read in the saved 2026 C.R.S. The rows' statements are right, and the "narrow exceptions" wording follows VERIFIED Thornton.
- **Plant-count advice:** "set a plant count no higher than 12" is consistent with VERIFIED Wheat Ridge ("A lease that allows growing may set a lower count, such as 12") and with the state parent's per-person limits, which the row points to.
- **Snow row:** no 31-15-401 paragraph, which is consistent with all 21 VERIFIED sidewalk-snow rows.
- **Citation lines:** they match their rows, and every LEAD is something not read (Ordinance 2648, the 2025 and 2009 LDC, the accommodations tax chapter, Ordinance 2739's text, chapter 5 article V and 1-3001, the base 2021 IPMC 602.2 and 602.5, 6-2012 and chapter 6 penalties on Municode, 12-6012). Every READ line names a saved file or the saved C.R.S.

## Leads (no change this round)
- **Not this unit:** `citations-local-CO.csv` line 2137 (`edu-dogs-cats-montrose-county`) parses to 11 fields. Its notes field holds an unquoted comma ("(pp. 4, 7-8)"). The Montrose County unit's next round should quote that field. `check-local.py` doesn't catch it.
- **Base 2021 IPMC 401.2 (owner responsibility, chapter 4):** a Chrome read would let the property maintenance row say who must supply the cooking appliance (m3).
- **The Hazardous Sidewalk page's own line** "When removing snow, it cannot be pushed into the streets if it affects traffic flow" is the page's statement, not printed code text. It isn't added. Recheck when 6-2012 is read on Municode (needs-taylor item 39).
- **The STR page gives two different figures:** a maximum stay of "30 consecutive days", while 9-3901(h) defines a short-term rental as stays "less than 30 days". The row states both as the city does, and nothing for a long-term landlord turns on it.
- **The home-grow handout** also says building permits are needed for electrical, mechanical, plumbing or structural changes, and that marijuana can't be sold. Neither is in the row; consider them when 12-6012 is read.
- **The 2025 LDC zoning descriptions** still list R-1, R-2 and R-3, so the STR row's zone names hold for now. The city's 2026 legislative rezoning may rename districts. Recheck on the next pass along with Ordinance 2648.
- **Item 39 leads stand:** Municode chapters 1, 5 (articles V and XVIII), 6, 9 (article I), 12-6012 and the accommodations tax chapter, and Ordinances 2737-2739, the last checked against C.R.S. 29-20-111(3), (4) once read.

## Files
- Apply script: `/tmp/claude-1000/s/073765674145/scratchpad/cc2/tools/apply_commerce_city_r2.py`. Run `python3 -I <script> --dry-run lease-clause-library/local` from the repo root, then the same without `--dry-run`. It refuses everything if any old text isn't found exactly once, if any new text is already present, or if either file's line endings are off. It finds rows by id and the citation anchor by its full line, so it works on the live files even if other rows change meanwhile.
- Quote check: `/tmp/claude-1000/s/073765674145/scratchpad/cc2/tools/quotecheck_r2.py <local-clauses-CO.csv> [planted near misses ...]`.
- Scratch test copy: `/tmp/claude-1000/s/073765674145/scratchpad/cc2/test/`.
