# [Local law] Greenwood Village city (GEOID 0833035): independent check, round 2 of at most 3 (SOP rule 80)

*Checked 2026-12-10 by Claude Code, a fresh agent that drafted none of these rows and didn't run round 1. Read-only on the repo apart from this report. The fixes are in an apply script in the checker's scratchpad (see the end); nothing has been applied.*

## What was checked

- **Rows:** all 10 rows ending `-greenwood-village` in `local-clauses-CO.csv`, found by id (20 fields; LF file; all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS, jurisdiction 0833035, last_checked 2026-12-10). The new row is `edu-contractor-license-greenwood-village`.
- **Citation lines:** their 64 lines in `citations-local-CO.csv` (53 READ, 11 LEAD). Every line has 10 fields. The file is CRLF throughout, with no bare LF.
- **Decision log:** the sections "Greenwood Village city: drafting", "round 1 applied" and "round 1 follow-ups m12 and m13".
- **Round 1's report:** `check-greenwood-village-2026-12-10-r1.md`.
- **Corpus:** `~/local-corpus-build/CO/greenwood-village/`.
  - **Hashes:** `MANIFEST.sha256` passes in full (`sha256sum -c`, 531 entries, SOURCES.txt included after its m13 edit). All 251 files listed in `SOURCES.txt` match their SHA-256, and there are 251 files in `raw/`.
  - **The m13 count:** `fetch-log.tsv` shows /1323 three times (16:19:20Z, 16:26:50Z, 16:28:50Z), as the corrected SOURCES.txt line and the follow-up log now say.
- **City pages read whole:**
  - Contractor Licensing and Building Permits & Inspections.
  - Building Materials Use Tax. This page was saved but not used in the draft.
  - The Fee Schedule's Building Division block. The schedule is dated 6/3/2026.
  - The FAQ's Community Development answers.
  - Code Enforcement, Trash & Recycling and Permit Parking Districts.
  - Occupational Privilege Tax, and the Business Tax Licensing page's OPT and lodging paragraphs.
  - The Pay Your Court Fine and What to Expect at Court passages, and the short-term rental FAQ answer.
- **Saved 2026 C.R.S., read as whole sections:** 12-115-116; 12-155-118; 13-10-103; 13-10-113(1), (1.5); 24-33.5-2001(11); 24-33.5-2002(5); 29-20-111; 38-12-503(6).
- **Comparison rows:**
  - The contractor rows for Englewood, Arvada, Loveland and Frederick (VERIFIED) and Glendale (in review).
  - From a scratch `library.py join`: Colorado's `edu-periodic-services-entry-co` (no general entry notice statute) and `landlords-access-co`.
- **Quote check:** my own (`python3 -I`, lowercase alphanumerics, over the Greenwood Village `txt/` and the saved C.R.S.).
  - **Live rows:** all 41 double-quoted passages of 12 or more characters in the 10 titles and bodies were found. After the fixes there are 42, and all 42 are found.
  - **Planted near-misses, 13, all absent:**
    - "before submitting" for "before starting work"
    - "for each building" for "for each activity"
    - "immediately terminates licensure"
    - Level B at $250
    - an adult "21 years or older"
    - the permit sentence with "repair" dropped
    - Level E "are under the supervision" ("not" dropped)
    - licenses expired "60 days"
    - "Each Occurrence $2 million"
    - "Double Permit Fees shall be applied"
    - "Permits are always required for painting"
    - a 5,000 square foot sprinkler rule
    - noise investigated "by the NSO or GVPD"
  - **Planted positives, 9, all found:** the adult sentence; the double permit fees sentence; the use tax and local taxes sentence; the subcontractor sentence; the NSO and GVPD sentence; 12-155-118(6)(a)(II)'s list; 38-12-503(6)(a)(III)'s twenty-four hours; and the two Building Materials Use Tax sentences used in the fix.
  - Every single-quoted passage the fixes add to notes and citation lines was found too.
- **Guard:** `check-local.py` passes on the live files, and on a scratch copy after the apply script.
- **Research wording:** a scan for LEAD, Municode, 403, unread, corpus, fetched, shell, OCR, row, rule 80, SOP, Claude, drafted, saved, research, Cloudflare, "not read" and "check round" found only the ordinary verb "lead" ("can lead to a citation"). This holds before and after the fixes.
- **Background work:** none was started.

## Result

- **Serious findings: 0.**
- **Minor findings: 10.** All are fixed by the apply script: 4 rows, 13 field edits; 3 citation-line edits on 2 lines, 1 line removed, 2 added.
- **Round 1's edits:** all 11 script fixes landed as the round 1 report describes. Each says what its page or statute says, with two exceptions where the fix introduced a new fault:
  - r1: m6's "or" changed the page's "and".
  - r2: m8's 48-hour course for other property doesn't hold for the stricter case.
  - A third item, r3, is a leftover tension in m1's bullet.
- **Flags:** none needed. No state silence sentence is made untrue, the new row included: the contractor row touches no `landlord-maintenance` silence sentence, as with the four VERIFIED contractor rows.
- **Status:** every row stays NEEDS_REVIEW (see "What each row waits on").

## Round 1's edits, as applied

- **m1, short-term rentals, title and first bullet:** landed. The title now names the answer's "primary dwelling unit or habitable accessory structure" and says no more than the answer. The bullet's first sentence still states the bar flatly for any home "you ... don't live in yourself", and its next sentence then holds the accessory-structure case open (r3).
- **m2:** landed. "Doesn't bar" replaces "allows", and "the city's code sets that" is gone.
- **m3:** landed. 29-20-111(3) is now stated with (3)(a), (b) and (4) ("home rule ... city" is in (4)'s definition). "For the courts" now covers only whether short-term guests "live together", which the text doesn't define. The cautious course holds for the stricter reading. The unused 31-15-401(1)(c) line is gone.
- **m4, the occupational privilege tax bullet:** landed. It matches both pages ("all businesses located within the Village"; "All businesses with a physical City of Greenwood Village address"; one-time $10; no annual renewal; "obtain an Occupational Privilege Tax License and file returns"). The course holds if the license is required.
- **m5, the abatement sentence in four rows:** landed. "In certain situations, mainly where ..., abatement of the property may be ordered" matches the page's "it might be deemed necessary to mandate the abatement ..., mainly if a risk ... exists", and "Following such an intervention" is kept as the lien's trigger.
- **m6, noise:** landed, but it changed a conjunction. The page says "investigated by the NSO and GVPD, depending on the nature of the complaint". The row now says "Neighborhood Services Officer or police, depending on the complaint" (r1).
- **m7, the court-of-record notes:** landed.
  - Pay Your Court Fine lists "$2,650 and/or 180 days in jail" for class 1 and 2 traffic offenses, and What to Expect at Court has "If the Judge imposes a jail sentence".
  - 13-10-113(1.5) bars jail, and fines over $300, in a court not of record. 13-10-103 keeps (1.5) from being superseded.
  - So $499 sits under (1)(a)'s $2,650 cap. The body is unchanged, which is right.
  - All three added READ lines match their sources.
- **m8, snow:** landed. The page's commercial list names "Snow Removal ... Chapter 11, Article 1", as the row says. The course "within the same 48 hours" for other property is the new fault (r2).
- **m9, trash:** landed. "Please place your containers at the curb by 7 a.m. ... or you may risk missing your pickup" is given as a request. The title now carries only the Code Enforcement page's limits.
- **m10, vehicles:** landed. "Vehicles that do not display a valid license plate" is kept in the title and the course. The district sentence follows the page ("will operate like the existing ones ...", then "Street parking is prohibited unless a valid permit is displayed on the vehicle").
- **m11, fireworks:** landed.
  - 24-33.5-2002(5) bars possessing or discharging "any fireworks, other than permissible fireworks", except as 2002 and 2003 provide.
  - 2001(11)(a)(I), (II), (VI), (VIII) list fountains, sparklers and snakes, and (11)(b) excludes "aerial devices or audible ground devices, including, but not limited to, firecrackers".
  - The row's "such as permitted displays" and "such as firecrackers" are fair.
- **m12, the new contractor row:** drafted. It is checked in full below.
- **m13:** the log and SOURCES.txt are corrected, and the hashes pass after the edit.
- **Notes in 8 rows:** each "Check round 1 (2026-12-10) applied: ..." sentence describes its edit accurately. The pets row's notes still say "independent check pending (at most 3 rounds)". That is harmless, and is left for the lead's notes pass after round 3.

## The new contractor row, checked in full

**What holds:**
- **Opening:** the opening quote is exact. The subcontractor sentence paraphrases "does not require subcontractors to obtain individual licenses if they are working under the supervision of a licensed contractor" without loss.
- **Levels A to D:** the fees ($300, $200, $100, $50) and scopes match the page and the Fee Schedule ($50.00 "/ea trade"; "A SEPARATE LICENSE MUST BE OBTAINED FOR EACH TRADE"). "License A" on the page is "Level A" in the row, harmless.
  - Level D's shortened list keeps "includes but is not limited to". Its dropped items are named in the notes.
  - The separate-license quote is exact.
- **Level E:** the quote is exact, "not under the supervision" kept. The fee wording is in c6.
- **Permits:**
  - The general sentence is exact.
  - The finish-work exception sits on the right item: "Permits are typically not required for painting, floor coverings, similar finish work, or kitchen cabinet installation (although a plumbing permit may be necessary to reinstall fixtures)".
  - Ten of the page's fourteen residential examples are listed under "include". "Re-roofs/Repairs over a certain size" is kept with its condition and its ambiguity.
  - The page's "contact us before you begin any work" supports "ask Community Development before starting".
  - The title's "Repairs Generally Need a Permit" is the page's own general sentence. The FAQ says the same ("Building permits are required for new construction, alterations, or repairs of existing buildings").
- **Inspections:** the adult sentence is exact.
- **Cautious course for owner work:**
  - No saved page speaks of an owner or homeowner exemption, so "the pages don't say" is right.
  - The course (a city-licensed contractor, or Community Development's written answer) holds for the stricter reading, an owner who needs a license.
  - For electrical and plumbing work the next sentence carries state law, which bars the owner's own work on a rental whatever the city answers.
- **No penalty paragraph:** right. The Code Enforcement page's $499 paragraph belongs to its residential maintenance list. The one sourced consequence is in c4.
- **Classification:** group Landlord Responsibilities, rule_type CONDITIONAL/REQUIRED, topic and parent `landlord-maintenance` and ADDS all match the four VERIFIED contractor rows.
- **Citation lines:** the Contractor Licensing, Building Permits, Fee Schedule and 12-115-116 lines match their sources, and the LEAD line names the Municode chapters.

### Minor findings, all fixed by the apply script

**c1. The state paragraph cites 12-155-118(2) for an exemption that is in (6), and its citation note says more than (2).**
- **The body:** it says "apart from ... plumbing work the state law exempts for everyone". The exemption for everyone is 12-155-118(6)(a): no license, registration or permit for the listed appliance work, garbage disposals and dishwashers, or "the repair, maintenance, and replacement of sinks, faucets, drains, showers, tubs, and toilets".
- **What (2) says:** (2) gives the owner's own-property exemption and the employed-individual clause, and then "except that, if such property ... is rental property ... the owner is responsible for and the property is subject to the provisions of this article 155 pertaining to licensing". The rental exception follows both clauses.
- **The citation note:** it says routine repair "by an employed individual stays outside licensing", which (2) doesn't say for a rental.
- **Fix:**
  - The body cites "12-155-118(2), (6)", as the VERIFIED Frederick and Loveland rows do.
  - The citation line becomes "C.R.S. 12-155-118(2), (6)", with a note that states (2) and (6)(a) as written.
- **For the lead (not in the script; scalpel fixes to VERIFIED rows, as CLAUDE.md allows):** the same sentence and cite are in the VERIFIED Englewood and Arvada contractor rows and Glendale's row in review. Each could add "(6)" to its 12-155-118 cite, and each 12-155-118 citation note should be checked for the same "employed individual" reading.

**c2. "Giving the entry notice your lease and Colorado law call for" implies a general Colorado entry notice.**
- Colorado has none: `edu-periodic-services-entry-co` (VERIFIED) says "Colorado has no general statute telling a landlord how much notice to give before entering".
- The statutory notice that can apply to permitted work is 38-12-503(6). A landlord with notice of an uninhabitable condition gives written notice at least twenty-four hours before entry needed for remedial action, with the date, time and expected duration. The exceptions are imminent threats and substantial damage ((6)(a)(III), (b)(I)), and the tenant may accept less notice ((6)(b)(III)).
- **Fix:** "giving the notice your lease calls for; where the work repairs a condition that makes the home uninhabitable, Colorado law also requires written notice at least 24 hours before entering, with the date, time and expected length of the visit, unless the tenant agrees to less or the condition is an emergency the statute names (C.R.S. 38-12-503(6); see Colorado's entry on entry for routine services)". One READ line is added.

**c3. The use tax sentence loses its context and a limit.**
- The source is "This treatment applies only to building permit fees. Building Materials Use Tax and applicable local taxes remain due on materials that become permanently affixed to the structure". That passage is about finish work left out of the permit fee.
- The row's "stays due" has no antecedent, and "and applicable local taxes" is dropped.
- The saved Building Materials Use Tax page states the tax itself:
  - It is assessed on construction work that requires a building permit, and is "estimated and paid prior to the issuance of the building permit".
  - The rate is 3.25% (3% city, 0.25% Arapahoe County Open Space) of 60% of the cost of construction, with the first $3,500 of building materials exempt.
  - It applies to permits with a contract price over $5,833, and tax-exempt entities are exempt.
- **Fix:** a short paragraph from that page, plus the finish-work sentence in context. One READ line is added.

**c4. The double permit fees sentence is in a cited source but not in the row.**
- The Fee Schedule (cited READ in the row; dated 6/3/2026) says "Double Permit Fees may be applied if a permit was not issued before work started".
- The notes say no penalty is stated because the code is unread. This one is published and sourced, and Englewood's and Glendale's rows state the same kind of rule.
- **Fix:** the sentence is quoted after the inspection sentence. The notes and the Fee Schedule citation note say so.

**c5. The insurance sentence gives two of the page's four liability minimums.**
- The page also lists Products, Completed Operations $2 million and Personal and Advertising Injury $1 million, and gives workers' compensation as "State Minimum".
- A landlord checking a contractor's certificate needs all of them.
- **Fix:** the two minimums are added, with "at the state minimum where it applies".

**c6. Level E "(no fee listed)".**
- The page lists the fee as "Fee: N/A". The renewal tab charges renewal fees only to "A, B, C and D Licenses".
- **Fix:** "(fee: not applicable)".

**c7. An unused citation line.**
- The contractor row's About Us line ("received its home rule charter in 1968") supports nothing in the body, which never says home rule.
- **Fix:** removed, as round 1 removed the short-term rental row's unused line (m3).

### What the row waits on

- **Municode sections:** the contractor licensing chapter, the building code adoption chapter with its local amendments (permit exemptions, any homeowner or owner-builder exemption), and the penalty or investigation-fee section behind "Double Permit Fees".
- **What closes it:** the row can be VERIFIED once those sections say what the row says, or the row is narrowed to them. In particular the code must show whether an owner doing permitted work on a rental needs a license. If it does, the cautious course becomes the rule. If it doesn't, the course stays as written.

## Minor findings on the other rows, all fixed by the apply script

**r1. Property maintenance: round 1's "or" for the page's "and" (m6).**
- The page: "Excessive noise complaints are investigated by the NSO and GVPD, depending on the nature of the complaint."
- Round 1 rightly restored "depending on", but it also turned "and" into "or", an and/or change the page doesn't make.
- **Fix:** "investigated by the city's Neighborhood Services Officer and police, depending on the nature of the complaint." "Neighborhood Services Officer" for "NSO" stays: the Animal Control page names the "Greenwood Village Neighborhood Services Officer".

**r2. Snow: the course for other property doesn't hold for a stricter deadline (m8).**
- The page gives 48 hours only for single-family property. Its commercial list names the snow chapter with no deadline, and many codes set a shorter one for commercial or multi-family property.
- "Within the same 48 hours" could be too late under the unread code.
- **Fix:** "...but gives no deadline for any other property, so there the cautious course is to clear an abutting sidewalk as soon as you can after the snow stops, and never later than 48 hours." The title ("Single-Family Homes: ...") stays.

**r3. Short-term rentals: the first bullet's first sentence states the bar flatly, then the next sentence hedges (m1).**
- "A home you lease to a tenant, and don't live in yourself, isn't your primary dwelling, so by the city's answer you can't offer it" covers an accessory unit on the lot where you live, which you also don't live in. The next sentence holds that case open.
- **Fix:** "...isn't your primary dwelling, so unless it counts as your habitable accessory structure (see the next sentence), by the city's answer you can't offer it as a short-term rental, even between leases."

## Checked and left alone

- **Lodging:** the 39-26-704(3)(b) paragraph keeps "based on the sales or use tax levied by the state" and the "expressly subjects" exception. Its cautious course holds for the stricter reading.
- **Trash:** the Code Enforcement page also has a Trash & Recycling block: containers out "one day before" pickup and "not ... more than two days per week", with screening examples (hedge, garage, fence). The row's quotes from the Litter & Refuse block and the FAQ agree with it. Nothing is missing that a landlord needs.
- **Pets, fireworks, vehicles, weeds:** no change beyond round 1. Quotes, exceptions ("includes but is not limited to", the bird exception, the rural exception, "not owned by the property owner") and penalties (none stated where the pages give none) hold.

## What each row waits on

None can be VERIFIED yet. Every row rests on undated city pages that summarize a code no one has read. Municode (library.municode.com/co/greenwood_village) refuses the shell and hasn't been tried in Chrome (needs-taylor item 50). A row can close when the sections below say what it says, or it is narrowed to them:

| Row | Municode sections that close it |
|---|---|
| Short-term rentals | The short-term rental definition (days), any license and penalty; the "three unrelated persons" section with its history (amended after July 1, 2024?); the "habitable accessory structure" meaning; chapter 16's household or family definition |
| Lodging tax | The sales, use, lodging and occupational privilege tax chapter: "lodging services", any day threshold, whether residential rent is taxed, who is a "business" for the OPT |
| Property maintenance | Chapter 7 (articles 2, 6, 7; 7-2-210, 7-5-30); 16-24-40; the general penalty section and municipal court chapter ($499, court of record, abatement and lien procedure) |
| Weeds | 7-4-10; 16-21-2; the penalty and abatement sections |
| Snow | Chapter 11, article 1 (deadline, who is bound, multi-family and commercial property); the penalty section |
| Trash | 7-2-210 (placement, screening, timing) |
| Vehicles | Chapter 8, article 3 (districts, hours, street ban); the inoperable vehicle and RV sections; the August 3, 2026 emergency ordinances and the October 19 vote (CivicClerk) |
| Pets and wildlife | Chapter 7, article 8 (7-8-90, 7-8-100, wildlife feeding, chickens and bees) |
| Fireworks | Chapter 9, article 18 (9-18-20) |
| Contractor licensing | The contractor licensing chapter; the building code adoption chapter with local amendments (permit exemptions, any owner-builder exemption); the double permit fee or investigation fee section |

If Municode stays unreadable in Chrome too, the rows stay NEEDS_REVIEW and inactive.

## Rule 80: passages edited this round (read against their sources at the next round)

- **`edu-contractor-license-greenwood-village`:**
  - Level E's "(fee: not applicable)".
  - The insurance sentence through "where it applies;".
  - "giving the notice your lease calls for; where the work repairs ... (C.R.S. 38-12-503(6); see Colorado's entry on entry for routine services)."
  - The quoted double permit fees sentence.
  - The new Building Materials Use Tax paragraph (two sentences).
  - The state paragraph's cite "12-155-118(2), (6)".
  - The notes: the insurance parenthesis, "no exemption or code penalty is stated (...)", and the round 2 sentence.
- **`edu-short-term-rental-greenwood-village`:** the first bullet's first sentence ("...unless it counts as your habitable accessory structure (see the next sentence)..."); the notes' round 2 sentence.
- **`edu-property-maintenance-greenwood-village`:** "...Neighborhood Services Officer and police, depending on the nature of the complaint."; the notes' round 2 sentence.
- **`edu-sidewalk-snow-greenwood-village`:** "...but gives no deadline for any other property, so there the cautious course is ... never later than 48 hours."; the notes' round 2 sentence.
- **Citation lines:**
  - Edited: the contractor row's 12-155-118 line (now "C.R.S. 12-155-118(2), (6)", note rewritten) and its Fee Schedule note.
  - Removed: the contractor row's About Us line.
  - Added (READ, NEEDS_REVIEW, 2026-12-10): the Building Materials Use Tax page and C.R.S. 38-12-503(6).
- **Not changed:** status and last_checked in every row and line; ids, topic keys and parents; the lodging, weeds, trash, vehicles, pets and fireworks rows.

## Apply script

- **Location:** `/tmp/claude-1000/s/073765674145/scratchpad/gv2/tools/apply-greenwood-village-r2.py`.
- **What it does:**
  - In `local-clauses-CO.csv`, it edits named fields (bodyText and notes only) by row id.
  - In `citations-local-CO.csv`, it edits, removes and inserts named lines.
  - It works against the live files.
- **Safeguards:**
  - **Byte-exact:** `local-clauses-CO.csv` must be LF and round-trip byte for byte, or the script refuses. `citations-local-CO.csv` is edited line by line as raw text; it must be CRLF with no bare LF.
  - **Refusals:**
    - a row id not found exactly once;
    - old text not found exactly once in its field, or found elsewhere in the row;
    - a citation-line prefix not found exactly once;
    - a line edit touching anything but the citation and notes fields;
    - a new line that isn't 10 fields or already exists;
    - an unrecognized argument.
  - Writes nothing unless every edit applies. Never touches status, last_checked, ids, topic keys or parents.
- **Tested on a scratch copy:**
  - 13 field edits in 4 rows, 3 line edits, 1 line removed and 2 inserted.
  - Only the 4 named rows changed, in bodyText and notes only (760 rows, every other row identical). Only the named citation lines changed (3,207 to 3,208 lines, CRLF, no bare LF, every contractor line 10 fields).
  - `check-local.py` passes. Quote check: 42 quotes, 42 found.
  - A second run refuses (old text no longer found).
  - `--dry-run` against the live files reports the same counts and writes nothing.

Usage (from any folder):

```
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/gv2/tools/apply-greenwood-village-r2.py --dry-run
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/gv2/tools/apply-greenwood-village-r2.py
```

(`--root DIR` points it at another copy of the repo; it defaults to /home/tsteinbaugh/property-manager-landlord-app.)
