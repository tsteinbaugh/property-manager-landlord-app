# [Local law] Greenwood Village city (GEOID 0833035): independent check, round 3 of at most 3 (SOP rule 80)

*Checked 2026-12-10 by Claude Code, a fresh agent that drafted none of these rows and ran neither earlier round. Read-only on the repo apart from this report. The fixes are in an apply script in the checker's scratchpad (see the end); nothing has been applied.*

## Result

- **Serious findings: 0.**
- **Minor findings: 6** (c1 to c4, s1, v1). All are fixed by the apply script: 3 rows, 10 field edits; 2 citation lines edited (notes field only).
- **Is the round clean?** No. Nothing is serious, but four findings change what a row tells a landlord, in small ways:
  - c1: a use tax exception was dropped.
  - c3: the 24-hour entry notice is triggered by more than an uninhabitable condition.
  - s1: the other-property snow course is looser than the page's own clock.
  - v1: the vehicles title is wider than its page.
  
  c2 and c4 are wording and notes only.
- **Round 2's edits:** every passage on its rule 80 list says what its page or statute says, with three exceptions:
  - The entry sentence (c3).
  - The use tax paragraph (c1, c2).
  - The snow sentence (s1).
- **Flags:** none needed. None of the fixes touches a state silence sentence.
- **Status:** every row stays NEEDS_REVIEW and inactive until its Municode sections are read (needs-taylor item 50; table below).

## What was checked

- **Rows:** the 10 rows ending `-greenwood-village` in `local-clauses-CO.csv`, found by id.
  - The file is LF and round-trips byte for byte through `csv`.
  - All 10 are LANDLORD_EDUCATION, NEEDS_REVIEW, inactive and ADDS, with jurisdiction 0833035.
- **Citation lines:** their 65 lines in `citations-local-CO.csv`, lines 2988 to 3052 when read (54 READ, 11 LEAD).
  - The file is CRLF throughout: 3,208 CRLF and 3,208 LF.
- **Decision log:** the Greenwood Village sections (drafting; round 1 applied; m12 and m13; round 2 applied).
- **Earlier reports:** rounds 1 and 2.
- **Corpus:** `~/local-corpus-build/CO/greenwood-village/`. `sha256sum -c MANIFEST.sha256` passes (531 entries).
- **City pages read whole:**
  - Contractor Licensing, including the insurance table and the renewal tab.
  - Building Permits & Inspections.
  - Building Materials Use Tax.
  - The Fee Schedule's Building Division block (dated 6/3/2026).
  - Code Enforcement.
  - Trash & Recycling and Large Item Pickup.
  - Animal Control & Code Enforcement.
  - Fireworks Safety & Regulations.
  - Permit Parking Districts.
  - Lodging Tax, Sales Tax, Occupational Privilege Tax, and the Business Tax Licensing page's OPT and lodging paragraphs.
  - From the FAQs: the short-term rental, chickens and bees, trash, permit and construction-hours answers.
- **Saved 2026 C.R.S., read as whole sections:**
  - 38-12-503(2) and (6).
  - 12-155-118 (all of it).
  - 12-115-116(1) to (5).
  - 29-20-111.
  - 31-15-401(1)(c), (d)(I).
- **Comparison rows:**
  - From a scratch `library.py join`: Colorado's VERIFIED `edu-periodic-services-entry-co`.
  - The contractor rows for Englewood and Arvada (VERIFIED) and Glendale (in review). Their state paragraph is identical to this row's, cite included.
- **Quote check:** my own script (`python3 -I`, lowercase alphanumerics, over the Greenwood Village `txt/` and saved C.R.S. titles 12, 13, 24, 29, 31, 38 and 39).
  - Live rows: 42 double-quoted passages of 12 or more characters in titles and bodies, all 42 found. After the fixes there are still 42, all found.
  - **20 planted near-misses, all absent:**
    - "immediately terminates licensure"
    - "Double Permit Fees shall be applied"
    - "...was not obtained before work started"
    - "Each Occurrence $2 million"
    - "Personal and Advertising Injury $2 million"
    - "Products, Completed Operations $1 million"
    - use tax "3.5%"
    - "3.25% of 50%"
    - "first $5,000 ... exempt"
    - "contract price over $5,000"
    - "forty-eight hours in advance of entry"
    - "A tenant may not permit ... less than twenty-four"
    - Level E "are under the supervision"
    - "investigated by the NSO or GVPD"
    - snow "within 24 hours"
    - "Short-term rental of principal residences is prohibited"
    - "four unrelated persons"
    - "An adult (21 years or older)"
    - "Examples of commercial projects that require a permit include"
    - 12-155-118(6)(a)(II) with "and water heaters" added
  - **14 planted positives, all found:**
    - the suspension sentence
    - the double permit fees sentence
    - "3.25% of 60% of the cost of construction"
    - "$5,833"
    - 38-12-503(6)(b)(III)
    - the NSO and GVPD sentence
    - 12-155-118(6)(a)(II)
    - "Exceptions: Demolition permits"
    - 38-12-503(2)(a)(II)
    - (6)(a)(III)'s "active and ongoing threat"
    - "applicable local taxes remain due ..."
    - "within 48 hours of accumulation"
    - "not owned by the property owner"
    - the round-2 noise passage
- **Research wording:** titles and bodies were scanned for LEAD, Municode, 403, unread, corpus, fetched, shell, OCR, "row", rule 80, SOP, Claude, drafted, saved, research, Cloudflare, "not read" and "check round". Nothing was found, before or after the fixes.
- **"only" and "allows":** every use was read against its source. Each is the page's own word, the statute's, or a description of the library's own clause.
- **Guard:** `check-local.py` passes on the live files, and on a scratch copy after the apply script.
- **Background work:** none was started.

## Round 2's rule 80 list, read against the sources

### Contractor row (`edu-contractor-license-greenwood-village`)

- **Level E, "(fee: not applicable)":** matches the page ("Level E: Electrical/Plumbing Contractor Fee: N/A"). The renewal tab charges renewal fees only to "A, B, C and D Licenses". Holds.
- **The four insurance minimums:** each matches the page's table.
  - General Aggregate $2 million.
  - Products, Completed Operations $2 million.
  - Personal and Advertising Injury $1 million.
  - Each Occurrence $1 million.
  - Workers' Compensation "State Minimum".

  "Where it applies" rests on the page's "Workers' Compensation, if applicable". The suspension quote is exact. Holds.
- **The entry sentence against 38-12-503(6), read whole:**
  - These parts hold:
    - Written notice at least 24 hours ahead ((6)(a)(III)).
    - The date, time and expected duration ((6)(b)(I)).
    - The tenant permitting less notice ((6)(b)(III)).
    - The two emergency exceptions ("an emergency the statute names").
  - The trigger is too narrow (c3). (6)(a) applies to "A landlord that has notice of a condition described in subsection (2)(a)". (2)(a) covers both (I) premises "Uninhabitable as described in section 38-12-505" and (II) premises "In a condition that materially interferes with the tenant's life, health, or safety". The row names only the first.
  - The state VERIFIED `edu-periodic-services-entry-co` uses the same short framing. This finding is about the local row only. A widened local sentence doesn't contradict the state entry, so no flag.
- **The double permit fees quote:** exact. The Fee Schedule, Building Permits block: "Double Permit Fees may be applied if a permit was not issued before work started". Holds.
- **The use tax paragraph against the saved Building Materials Use Tax page:** these parts hold:
  - "assessed on anyone who is performing construction work which requires a building permit".
  - "estimated and paid prior to the issuance of the building permit".
  - 3.25% = 3% city plus 0.25% Arapahoe County Open Space.
  - "3.25% of 60% of the cost of construction". The page's example applies the 60% to the contract price, and the row's "contract price" follows it.
  - "The first $3,500 of building materials is exempt".
  - The $5,833 contract-price threshold.
  - Tax-exempt entities.

  Two gaps:
  - **c1:** the Fee Schedule, cited READ in this row, adds an exception the row drops. Its Building Permits block says "All permits with a contract price in excess of $5,833.00 will have Use Tax and Arapahoe County Open Space and Use Tax assessed (Exceptions: Demolition permits)".
  - **c2:** the finish-work sentence widens and loosens its source. The page: "The City treats carpet (carpet only, not other flooring types), interior paint, and cabinet replacements as finish work when limited to standalone cosmetic improvements. ... they are not included in the building permit fee calculations. This treatment applies only to building permit fees. Building Materials Use Tax and applicable local taxes remain due on materials that become permanently affixed to the structure."
    - The row says "Finish work" in general, where the page names three items.
    - The row says "other local taxes", where the page says "applicable local taxes".
- **The 12-155-118(2), (6) cite and its citation note:** hold.
  - (2) has the owner's own-property exemption and the employed-individual clause. Its rental exception follows both: "the owner is responsible for and the property is subject to the provisions of this article 155 pertaining to licensing, unless specifically exempted therein".
  - (6)(a)(II) exempts "the repair, maintenance, and replacement of sinks, faucets, drains, showers, tubs, and toilets" (and garbage disposals and dishwashers) from any license, registration or permit.
  - The citation note states both as written. The state paragraph is word for word the same as Englewood's and Arvada's VERIFIED rows after the lead's scalpel fix.
  - 12-115-116(2), (4) also hold.
- **The notes:**
  - The round 2 sentence is accurate.
  - Two earlier sentences are now stale (c4):
    - "Entry notice: the sentence points to the lease and state law without restating them". The body has restated 38-12-503(6) since round 2.
    - "12-155-118(2) read 2026-12-10". (6) was read too.

### Other rows on the list

- **Short-term rentals, the first bullet:**
  - "...isn't your primary dwelling, so unless it counts as your habitable accessory structure (see the next sentence), by the city's answer you can't offer it as a short-term rental, even between leases."
  - This is consistent with the FAQ: "It shall be unlawful to offer property as a short-term rental that is not the primary dwelling unit or habitable accessory structure of the property's owner or leaseholder."
  - The tension round 2 named is gone. Holds.
- **Property maintenance, the noise sentence:**
  - "...other excessive noise complaints are investigated by the city's Neighborhood Services Officer and police, depending on the nature of the complaint."
  - This keeps the page's "and" and "depending on the nature of the complaint". The Animal Control page names "the Greenwood Village Neighborhood Services Officer".
  - "Other" only orders the sentence after the construction hours. It tells a landlord nothing different. Holds.
- **Snow, the other-property sentence:**
  - "...as soon as you can after the snow stops, and never later than 48 hours."
  - The page's only clock is single-family: "within 48 hours of accumulation". Read as "48 hours after the snow stops", the course is looser than the page's own rule in a storm that lasts more than a day (s1).
  - The rest of the sentence holds: the page's commercial list names "Snow Removal ... Chapter 11, Article 1" with no deadline.
- **The round 2 notes sentences** in the short-term rental, maintenance and snow rows: each describes its edit accurately.
- **Edited and new citation lines:**
  - The 12-155-118(2), (6) line holds.
  - The Fee Schedule line holds.
  - The Building Materials Use Tax line holds. Every item in it is on the page.
  - The 38-12-503(6) line repeats the narrow trigger (c3): "a landlord with notice of an uninhabitable condition".
  - The About Us line is gone from the contractor row.

## Full pass over all 10 rows

- **Short-term rentals:**
  - The FAQ answer is quoted whole and exact.
  - 29-20-111(3), (4) are stated as written: (3)'s "based only on" (a) and (b), and (4)'s home rule city.
  - "For the courts" is limited to whether guests "live together".
  - The title stays within the answer.
  - Nothing to fix.
- **Lodging:**
  - The Lodging Tax quote is exact, and the three exemptions are kept with their "only" limits.
  - The Sales Tax page's remittance split matches its rate table: State 2.90, Arapahoe County 0.25, RTD 1.00, Cultural District 0.10, all "remitted to the state of Colorado".
  - The OPT sentences match both pages.
  - The 39-26-704(3)(b) paragraph keeps its "expressly subjected" exception.
  - Nothing to fix.
- **Property maintenance:**
  - Every list quote is exact. The paraphrases keep "This is not a complete list", "Violations may include" and the outdoor-storage "such as".
  - The penalty paragraph matches the page: "$499 each day", the judge's discretion, abatement "mainly" for risks, and the lien.
  - 31-15-401(1)(c) is stated as written.
  - Nothing to fix.
- **Weeds:**
  - The rural-area exception is kept.
  - "This is not a complete list" is kept for the noxious weeds.
  - Nothing to fix.
- **Trash:**
  - The 7 a.m. time is a request, as the page gives it.
  - The curb limits and screening quotes are exact.
  - The Large Item Pickup paraphrase matches the page ("Commercial or contractor waste"; "waste/debris generated from paid services"; At Your Door).
  - The bear advice is given as advice.
  - Nothing to fix.
- **Vehicles:**
  - Both quotes are exact.
  - The permit district paragraph matches the page: decal, three visitor permits, temporary permits, no charge, documents, non-transferable, revocation or citation. August 3, 2026 is a Monday, as the page's "Monday, August 3" implies.
  - The title is wider than the page (v1). "Lived-In RVs for 72 Hours" states a limit for every lived-in RV. The page limits only "An RV or trailer used as a dwelling and not owned by the property owner". The body quotes it whole.
- **Pets and wildlife:**
  - The quotes are exact, and the bird exception and "includes but is not limited to" are kept.
  - "The city also allows backyard chickens and honey bees" is the FAQ's "are allowed".
  - Nothing to fix.
  - The notes still say "independent check pending". This is harmless and left for the lead's notes pass, as round 2 said.
- **Fireworks:**
  - The quote is exact.
  - "Sale prohibited", "parks and open spaces" and the fire-ban sentence match the page.
  - The state paragraph matches 24-33.5-2001(11), 2002(5) and 2007(1).
  - Nothing to fix.
- **Contractor licensing:** above.
  - The page's ten-of-fourteen residential examples are introduced by "include". "Low-voltage electrical wiring", back-up generators, patio covers and concrete or asphalt over 100 square feet are among the four left out.
  - This is acceptable. The list is stated as examples, and "when in doubt, ask Community Development" covers the rest. No fix.
- **Stale "pending" sentences:** the lodging, weeds, trash and fireworks notes still say "Check rounds 2 and 3 (at most) pending". These are harmless and left for the lead's closing notes pass. The script edits only the notes of the three rows it changes.

## Findings (all minor), with the fixes in the apply script

**c1. Contractor row: the use tax paragraph drops the Fee Schedule's exception for demolition permits.**
- **Body:** "...on permits with a contract price over $5,833 (the Fee Schedule excepts demolition permits); tax-exempt entities ..."
- **Fee Schedule citation note:** adds "use tax 'Exceptions: Demolition permits' (stated since check round 3)".

**c2. Contractor row: the finish-work sentence is wider and looser than the page.**
- **Fix:** "Carpet, interior paint and cabinet replacements that the city leaves out of the permit fee as finish work still owe the Building Materials Use Tax and applicable local taxes on materials that become permanently affixed to the structure (Building Permits & Inspections page)."

**c3. Contractor row: the 38-12-503(6) notice is triggered by either condition in (2)(a), not only an uninhabitable home.**
- **Body:** "where the work repairs a condition that makes the home uninhabitable or materially interferes with the tenant's life, health or safety, Colorado law also requires ..."
- **The 38-12-503(6) citation note:** "a landlord with notice of a condition described in (2)(a) (the premises uninhabitable under 38-12-505, or in a condition that materially interferes with the tenant's life, health, or safety) gives written notice ..."

**c4. Contractor row: two stale notes sentences.**
- The entry-notice sentence now describes the lease's notice plus 38-12-503(6)'s written 24-hour notice, since round 2.
- "12-155-118(2) read" becomes "12-155-118(2), (6) read".
- A round 3 sentence replaces "Check round 3 (at most) pending ...".

**s1. Snow row: the other-property course is no stricter than the page's single-family clock.**
- **Fix:** "...so there the cautious course is to clear an abutting sidewalk as soon as you can, and never later than the page's single-family limit of 48 hours of accumulation."
- A round 3 notes sentence is added.

**v1. Vehicles row: the title's RV limit is wider than the page.**
- **Fix:** "...Lived-In RVs Not Owned by the Property Owner for 72 Hours, and Permit Parking Districts".
- A round 3 notes sentence replaces "Check rounds 2 and 3 (at most) pending ...".

## Rule 80: passages edited this round (for Claude Code's read against the sources)

- **`edu-contractor-license-greenwood-village`:**
  - The entry sentence's trigger, read against 38-12-503(2)(a)(I), (II) and (6)(a).
  - "(the Fee Schedule excepts demolition permits)", read against the Fee Schedule's Building Permits block.
  - The "Carpet, interior paint and cabinet replacements ..." sentence, read against the Building Permits & Inspections page's fee paragraph.
  - The three notes edits.
- **`edu-sidewalk-snow-greenwood-village`:** "...never later than the page's single-family limit of 48 hours of accumulation.", read against the Code Enforcement page's Snow Removal paragraph; the notes' round 3 sentence.
- **`edu-vehicles-parking-greenwood-village`:** the title, read against the Code Enforcement page's RV/Trailer paragraph; the notes' round 3 sentence.
- **Citation lines (notes field only):** the contractor row's C.R.S. 38-12-503(6) line and its Fee Schedule line.
- **Not changed:**
  - Status and last_checked in every row and line.
  - Ids, topic keys, parents and rule types.
  - The short-term rental, lodging, maintenance, weeds, trash, pets and fireworks rows.

## What each row waits on (Municode, needs-taylor item 50)

None can be VERIFIED yet. Every row rests on undated city pages that summarize a code nobody has read. The code is on library.municode.com/co/greenwood_village, which refuses the shell. A row closes when the sections below say what it says, or when it is narrowed to them. Every row with a penalty paragraph also waits on the **general penalty section and the municipal court chapter**: the $499 a day figure, whether the court is of record, and the abatement, notice and lien procedure.

| Row | Sections a later read must confirm |
|---|---|
| Short-term rentals | The short-term rental definition (days) and any license or penalty; the section behind "three unrelated persons" and its history (any amendment after July 1, 2024, the date of 29-20-111); the meaning of "habitable accessory structure" (chapter 16 definitions); the household or family definition in chapter 16 |
| Lodging tax | The sales, use and lodging tax chapter: the definition of "lodging services", any day threshold, whether residential rent is taxed, and any express subjection of 30-day-plus stays (39-26-704(3)(b)); the occupational privilege tax article ("business located within the Village") |
| Property maintenance | Chapter 7, articles 6 and 7 (environmental pollution); 7-2-210 (litter and refuse); 7-5-30 (noise and construction hours); 16-24-40 (outdoor storage); the sections behind the exterior maintenance, stagnant pond and rodent items; general penalty and municipal court, as above |
| Weeds | 7-4-10 (noxious weeds); the weed and grass height section with its rural-area test; 16-21-2 (landscaping); general penalty, as above |
| Snow | Chapter 11, article 1: the deadline and how it is counted, who is bound, and its reach to multi-family and commercial property; general penalty, as above |
| Trash | 7-2-210: placement, screening and curb timing; general penalty, as above |
| Vehicles | Chapter 8, article 3 (permit parking districts); the inoperable vehicle section (the "valid license plate" clause); the RV or trailer dwelling section (72 hours, "not owned by the property owner"); the August 3, 2026 emergency ordinances and any October 19, 2026 ordinance making them permanent (CivicClerk); general penalty, as above |
| Pets and wildlife | Chapter 7, article 8: 7-8-90 (at large) and 7-8-100 (barking), the pet waste section, the rabies tag section and the wildlife feeding section (the bird exception); the chickens and bees rule (chapter 7 or 16); the penalty for each |
| Fireworks | Chapter 9, article 18 (9-18-20): use, sale, parks and open spaces, fire bans; its penalty |
| Contractor licensing | The contractor licensing article (license before work, the subcontractor exemption, Levels A to E, insurance, suspension); the building code adoption chapter with its local amendments (permit exemptions, any homeowner or owner-builder exemption); the section behind "Double Permit Fees" (investigation or double fee); the building materials use tax sections (rate, 60 percent base, $3,500 exemption, $5,833 threshold, demolition and tax-exempt entity exceptions); the code penalty |

If Municode stays unreadable in Chrome too, every row stays NEEDS_REVIEW and inactive.

## Apply script

- **Location:** `/tmp/claude-1000/s/073765674145/scratchpad/gv3/tools/apply-greenwood-village-r3.py`.
- **Edits:**
  - In `local-clauses-CO.csv`: named fields (bodyText, notes and one title) of three rows, by id.
  - In `citations-local-CO.csv`: the notes field of two named lines, each found by its clause id and citation.
  - It works against the live files.
- **Safeguards:**
  - `local-clauses-CO.csv` must be LF and round-trip byte for byte, or the script refuses.
  - `citations-local-CO.csv` must be CRLF throughout. It is edited as raw lines, and each edit must stay inside the notes field of a 10-field line.
  - It refuses when:
    - a row or line isn't found exactly once;
    - an old text isn't found exactly once in its field, or is also found in another field of the row;
    - a forbidden field is named (id, status, last_checked, topic, parent, jurisdiction, relation);
    - an argument isn't recognized.
  - Nothing is written unless every edit applies.
- **Tested on a scratch copy:**
  - 10 field edits in 3 rows and 2 line edits.
  - Only those 3 rows changed (759 rows; only the named fields differ). Exactly 2 citation lines differ, and the file is still 3,208 lines, CRLF.
  - `check-local.py` passes.
  - Quote check: 42 quotes, 42 found.
  - A second run refuses, because the old text is no longer found.
  - An unknown argument is refused.
  - `--dry-run` against the live files reports the same counts and writes nothing.

Usage (from any folder):

```
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/gv3/tools/apply-greenwood-village-r3.py --dry-run
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/gv3/tools/apply-greenwood-village-r3.py
```

(`--root DIR` points it at another copy of the repo. The default is /home/tsteinbaugh/property-manager-landlord-app.)
