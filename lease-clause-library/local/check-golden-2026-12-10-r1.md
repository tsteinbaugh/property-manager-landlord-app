# [Local law] Golden (GEOID 0830835): independent check, round 1 (2026-12-10)

Checker: a fresh Claude Code agent, read-only on the repo apart from this report. Sources:
- the saved corpus (`~/local-corpus-build/CO/golden/`: `raw/`, `txt/`, `derived/`);
- the saved 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`, titles 13 and 29);
- the joined library (`library.py join` to a scratch file);
- the VERIFIED Jefferson County, Thornton, Arvada, Commerce City, Lafayette, Brighton and Durango rows and their check reports.

Nothing was fetched from the web. Status and last_checked were not touched.

## Counts
- **Rows and citations.**
  - 8 rows checked (every `-golden` row). The local CSV is LF, with 20 fields on every record.
  - 39 citation lines, 10 fields each, all CRLF, no bare LF. They split 31 READ and 8 LEAD. The log says "32 READ and 7 LEAD"; the eight LEAD lines are 2402, 2407, 2412, 2417, 2423, 2426, 2432 and 2436.
  - READ vs LEAD is right on every line.
- **Findings.**
  - 0 serious, 14 minor.
  - All four of the drafter's questions are answered below.
  - No "Exception due to local rule" flag is called for.
  - Row with no finding: `edu-short-term-rental-golden`. Its only change is the citation-note update in m14.
- **Fixes.** The script `/tmp/claude-1000/s/073765674145/scratchpad/go1/tools/apply_golden_r1.py` makes:
  - 23 field edits on 7 rows (1 title, 15 bodyText, 7 notes);
  - 10 citation edits on 9 lines (9 in notes, 1 in a citation field).
- **Script test.** Tested on a scratch copy:
  - `--dry-run` writes nothing (checksums unchanged). `--bogus` and `--dry-run --extra` are refused, and so is a missing directory argument.
  - The applied copy passes `check-local.py`.
  - Only the 7 named rows changed, and only in title, bodyText and notes. The file still has 618 data records, LF, 20 fields each.
  - Only the 9 named citation lines changed. The file is still 2,436 CRLF lines with no bare LF, 10 fields on each changed line.
  - A second run is refused because the old text isn't found.
- **SHA-256.**
  - Every file the rows rely on matches its hash in both `SOURCES.txt` and `MANIFEST.sha256`. That's 16 files: the seven ordinance PDFs (2258, 2268, 2271, 2277, 2284, 2292, 2297) and nine city pages (Short Term Rentals, Taxes & Fees, Sales & Use Tax, Water Conservation, Water Service, Lead Service Line Inventory, Small Animal License, New Resident Guide, ADU).
  - The C.R.S. title 13 and 29 PDFs match the state `MANIFEST.sha256`. The `.txt` files are derived from them and aren't in the manifest.
- **Quotes.** A fresh tool (`go1/tools/quotes.py`) checked every double-quoted passage of 8 characters or more in the 8 bodies against `txt/`. Matching was normalized for case, whitespace and typographic marks. Result: 16 of 16 found, before and after the fixes. The fixes add no new double-quoted passages.
- **Planted near-miss negatives.** 15 pairs. Every true twin was found and every planted negative was absent:
  - five/four adults; 80/70 sq ft; nine/ten months; four/three dogs or cats; 10:59/9:59 a.m.;
  - $1,500/$1,000 fine and civil penalty; 60/30 days; $250/$200 license;
  - four/three persons in an ADU; 6.5%/6%; 25/30 feet; 2036/2037; seven/six hens;
  - "three (3) additional persons on lots" (the struck household text reads "three additional").
- **Page images** were rendered and read for strikeouts, then deleted:
  - Ordinance 2271, pp. 4-9: Exhibit A's household definition struck whole, the new definitions underlined; Exhibit B's subsection A all new; Exhibit C's "or a utility bill" struck.
  - Ordinance 2292, pp. 4-7: 190(1) publication text; 195(4)(a) "mayshall" with the old 8.25.120 reference struck; 195(5) new; the old (5) appeal text struck; (6)(a) and (b) new.
  - Ordinance 2297, pp. 5-6: 13.04.009's LSL clause added; 13.04.200 and .210 add only the LSL sentences, the rest printed unmarked.
  - The drafter's readings of the struck text are right.

## Is using adopted ordinances as the code's text sound?
Yes, as stated. Each body cites the section "as amended by" or "as ... prints it" the named ordinance, and each row has a LEAD line for the current codified text.

The 2025-2026 agendas were checked for later amendments. 49 agendas are saved, from January 14, 2025 to December 8, 2026 (the log says the last is November 2026; the December 8 agenda is saved too).
- **Title 18.** Ordinance 2282 (December 2025) amends 18.04.020, but only TDM, tree crown, truck stop and turf definitions. 2283, 2288 and 2294 touch other chapters.
- **Ordinance 2270.** Adopted the same night as 2271 (August 12, 2025), it also amends 18.28.03.01, in the mixed-use standards only. Subsection A is 2271's alone. The notes now say so (m4).
- **18.28.04.05.** Nothing after Ordinance 2258 touches it.
- **Title 7.** Nothing after 2284.
- **Chapter 16.05.** Nothing after 2277. Ordinance 2290 adds chapter 15.80.
- **13.04.190 and .195.** Nothing after 2292.
- **8.25.120.** Ordinance 2297 (November 10, 2026) reprints it after 2292, with (a) to (g) the same in substance and (h) added. Nothing in the rows changes, but the five 8.25 citation lines now say so (m14).
- **1.01.110.** Nothing after 2268 names it.

The code's own Supplement after No. 18 can't be checked (Municode, needs-taylor item 44). The LEAD lines cover that.

## Serious findings
None.

## Minor findings

**m1. `edu-lodging-tax-golden`: the title and body treat the 6% tax as reaching short-term rentals, which the page doesn't say.**
- **What the page says.** The Taxes & Fees page says "6% tax on all overnight commercial lodging stays". Only the 3% sales tax is tied to "short-term Rental lodging services shorter than 30 days".
- **The gap.** The cautious course (collect both) is right. But the title and body never say whether a home let for short stays is "commercial lodging", and the notes call that unsettled.
- Title, old: `Short Stays: The City's 3 Percent Sales Tax and 6 Percent Lodging Tax`
- Title, new: `Short Stays: The City's 3 Percent Sales Tax and 6 Percent Tax on Commercial Lodging`
- Body, old: `The lodging tax ordinance, Ordinance 2170, sets its exemptions, and city taxes`
- Body, new: `The city's pages don't say whether a home let for short stays counts as commercial lodging for the 6 percent tax; the lodging tax ordinance, Ordinance 2170, sets its exemptions, and city taxes`
- Notes: a "Check round 1 ..." sentence before `Parent edu-rent-tax-co; no flag.`

**m2. `edu-lodging-tax-golden`: drafter's question 2.** "isn't settled" reads as a legal claim that something is in dispute. What's true is that the pages don't say. Lafayette's VERIFIED row uses "The city's pages don't define ...".
- Old: `Whether renting out a home on an ordinary long-term lease counts as running a business for this rule isn't settled; the cautious course is to hold the license.`
- New: `The city's pages don't say whether renting out a home on an ordinary long-term lease counts as running a business for this rule; the cautious course is to hold the license.`

**m3. `edu-occupancy-standards-golden`: "the city adopted them as health and safety standards" says more than the ordinance.**
- The recitals call only the sleeping-room requirements (escape openings, smoke and CO alarms, extinguishers) "demonstrated health and safety standards".
- The intent clause speaks of "health, safety, and welfare" for all the standards.
- The next sentence (the four-adult figure "is for the courts") depends on keeping the two apart.
- Old: `Golden's standards don't depend on family relationship, and the city adopted them as health and safety standards.`
- New: `Golden's standards don't depend on family relationship, and the ordinance calls its sleeping-room requirements demonstrated health and safety standards.`

**m4. `edu-occupancy-standards-golden`: drafter's question 1.** The whole-household reading of 18.28.03.01(A)(3) is the right cautious course.
- **Why.** For any home above four adults it allows no more people than the "only the extra people" reading. Example: 4 adults, 2 children and 1 more adult in 3 rooms is allowed under the narrow reading but not under the whole-household one.
- **The gap.** The body applies the reading without saying it is a reading. Checkers have asked for that elsewhere: a cautious course should say which question it answers.
- Old: `is for the courts; the cautious course is to follow it: don't let more than four adults (with their dependents) live in a home unless it has a Potential Sleeping Room, equipped as above, for every two people.`
- New: `is for the courts, and the code doesn't make clear whether the two-per-room limit counts everyone in the home or only the people beyond four adults. The cautious course is to follow the city's rules, counting everyone: don't let more than four adults (with their dependents) live in a home unless it has a Potential Sleeping Room, equipped as above, for every two people living there.`
- Notes: a round sentence covering m3, m4 and Ordinance 2270, before `Parent permitted-occupants (lease clause); no flag.`

**m5. `edu-accessory-dwelling-golden`: the district list is stated as closed.**
- 18.28.04.05(1) reads "in residential zone districts, including RE, R1, R1A, R2, R3, and PUD".
- Ordinance 2258's Table 18.28.02.04.1 also allows single-household homes in RC, AG and CO.
- Old: `dwelling in the residential zone districts RE, R1, R1A, R2, R3 and PUD, only on a lot`
- New: `dwelling in residential zone districts, including RE, R1, R1A, R2, R3 and PUD, only on a lot`
- Citation line (18.28.04.05, notes): `districts RE, R1, R1A, R2, R3, PUD (1);` becomes `residential districts including RE, R1, R1A, R2, R3, PUD (1);`

**m6. `edu-accessory-dwelling-golden`: the state-law paragraph leaves out the size and district limits that the VERIFIED Arvada and Thornton rows state.**
- **The statute.** 29-35-403(2)(c) bars a "restrictive design or dimension standard". 402(18)(b) defines it to include one that "Does not allow for accessory dwelling unit sizes between five hundred and seven hundred fifty square feet". 403(3)(c) lets a local government limit a unit to the main home's size.
- **The conflict.** Golden's 50 percent cap (under 750 sq ft for any main home under 1,500 sq ft) and its 500 sq ft cap beside a home under 1,000 sq ft can fall short of that range.
- **The district list.** 403(1) requires an ADU wherever detached houses are allowed. Arvada handles size as "for the courts"; Thornton adds "the district list" to what the state law controls.
- **The notes.** They acknowledge this ("not addressed beyond 'the parking requirement'"), but the landlord isn't told. No claim that the city's rule is void is added.
- Old: ` (C.R.S. 29-35-403(1), (2)(a), (3)(a), (b)). Where the state law applies, it controls over the city's owner-occupancy rule, the deed restriction's occupancy condition and the parking requirement, to the extent they conflict with it, unless the parcel is one the state law exempts (see Colorado's entry on accessory dwelling units).`
- New: `, and bars a size standard that doesn't allow units between 500 and 750 square feet, while letting a local government limit a unit to the size of the main home (C.R.S. 29-35-402(18)(b), 403(1), (2)(a), (c), (3)(a), (b), (c)). Where the state law applies, it controls over the city's owner-occupancy rule, the deed restriction's occupancy condition, the parking requirement and the district list, to the extent they conflict with it, unless the parcel is one the state law exempts (see Colorado's entry on accessory dwelling units). Whether the city's size limits (half the main home's living space, or 500 square feet beside a main home under 1,000 square feet) are a standard that doesn't allow units between 500 and 750 square feet is for the courts; if you plan a unit in that range, get the city's written approval first.`
- Notes: the "Whether the city's 500-square-foot cap ... (the row doesn't claim the size rules are void)." sentence is replaced by a round sentence covering m5 to m7 and the sprinkler flag considered (below).
- Citation line (C.R.S.):
  - The citation becomes `C.R.S. 29-35-402(18), (21), 29-35-403`.
  - The notes add: `; no restrictive design or dimension standard (403(2)(c)), including one that doesn't allow 500 to 750 square feet (402(18)(b)), but a limit to the principal unit's size allowed (403(3)(c)).`

**m7. `edu-accessory-dwelling-golden`: a rental limit on the city's ADU page was missed.**
- The page reads: "if you're adding another stove and don't plan for it to be a separate living space, you'll need to fill out a Declaration of Use form. This form confirms that you won't rent out or legally separate this part of your home as a different dwelling."
- That bears directly on renting a space with a second kitchen.
- Old: `The city's page adds that a new detached unit needs fire sprinklers (City of Golden, Accessory Dwelling Units page).`
- New: `The city's page adds that a new detached unit needs fire sprinklers, and that a space with another stove that isn't planned as a separate living space needs the city's Declaration of Use form, which confirms you won't rent it out or legally separate it as a different dwelling (City of Golden, Accessory Dwelling Units page).`
- Citation line (ADU page, notes): adds `Declaration of Use form for another stove not planned as a separate living space (no renting it out as a different dwelling);`.

**m8. `edu-water-use-rules-golden`: who is responsible is right for 13.04.195 but incomplete.**
- 195(4)(b) is "For purposes of this section". A shortage order under 13.04.190 is unlawful for "any person" to violate (190(1), (2)), and its surcharge or discontinuance goes on "the customer of record's utility bill" (190(4)).
- The tip covered only an account in the tenant's name. If the account is in the landlord's name, the landlord is the party responsible, even for the tenant's watering.
- Old: `(section 13.04.195(4)(b)). Violations can bring`
- New: `(section 13.04.195(4)(b)). A water shortage order is unlawful for any person to violate, and its surcharges or discontinuance of service go on the bill of the customer of record (section 13.04.190(1), (4)). Violations can bring`
- Old: `If the water account is in your tenant's name, the tenant is the one billed and the one responsible, so say in the lease`
- New: `If the water account is in your tenant's name, the tenant is the one billed and the one responsible; if it is in yours, you are, even for watering your tenant does. Either way, say in the lease`

**m9. `edu-water-use-rules-golden`: drafter's question 3.** Keep the sentence, but say what it rests on.
- **What it rests on.** It comes from the ordinance's own section 12 ("Violations of this ordinance shall be punishable in accordance with ... 1.01.110"), not a code section.
- **The condition.** 1.01.110(a), as Ordinance 2268 prints it, applies where "no definite fine or penalty is provided". The water rules have definite administrative penalties (8.25.120(g), the surcharges), so whether a municipal court prosecution also lies is for the courts.
- **Precedent.** The VERIFIED Thornton ADU row treats its general penalty the same way.
- Old: `Ordinance 2292 also makes violations punishable under the city's general penalty (section 1.01.110).`
- New: `Ordinance 2292 also says violations of it are punishable under the city's general penalty (section 12 of the ordinance; Golden Municipal Code section 1.01.110), which by its words covers violations for which no definite fine or penalty is provided; whether a watering violation can also be prosecuted in municipal court is for the courts.`
- Citation line (1.01.110, water): `(a) fine up to the current state maximum` becomes `(a) where no definite fine or penalty is provided, fine up to the current state maximum`.
- Notes: a round sentence covering m8 and m9.

**m10. `edu-lead-service-lines-golden`: a claim about unread code text.**
- 13.04.009(2)(b) says the cost plus ten percent "shall be assessed and collected as set forth in section 5.01.050". Section 5.01.050 is unread (LEAD).
- "assessed against the property" says what 5.01.050 does.
- Old: `is assessed against the property under section 5.01.050 (sections 13.04.009, 13.04.310(a)).`
- New: `is assessed and collected as section 5.01.050 provides (sections 13.04.009, 13.04.310(a)).`

**m11. `edu-lead-service-lines-golden`: drafter's question 4.** The tip is fair, and the saved inventory page supports it.
- The page says, under "Visual Interior Inspection", that staff "may request permission to enter your home to identify the material of the water service line where it enters your foundation".
- Saying so grounds the tip without making it a city rule. "City crews" becomes "city staff", as the page says.
- Old: `, and give the tenant the notice the lease's entry clause calls for before city crews come in.`
- New: `. The city's page says its staff may ask to come into the home to see where the line enters the foundation, so give the tenant the notice the lease's entry clause calls for before city staff come in (Lead Service Line Inventory page).`
- Notes: a round sentence covering m10 and m11, after the drafting-call sentence.

**m12. `edu-pet-limits-golden` and `edu-fire-restrictions-golden`: the fine-cap sentence drops part of 13-10-113(1.5).**
- (1.5) bars both jail and a fine over $300 in a court that isn't of record.
- The rows give "up to six months in jail" from 1.01.110, then only the $300 figure for such a court.
- Whether Golden's municipal court is of record isn't in the saved pages. The court pages list case types and a fine schedule only; 1.01.110(c)'s jury-trial clause suggests jailable cases but doesn't settle it. Stating both branches stays right.
- Old (both rows): `and at $300 for a municipal court that isn't of record (C.R.S. 13-10-113(1), (1.5)).`
- New (both rows): `and at $300, with no jail, for a municipal court that isn't of record (C.R.S. 13-10-113(1), (1.5)).`
- Notes: one round sentence in each row.

**m13. `edu-fire-restrictions-golden`: the grills' distance is a near-miss.**
- 16.05.040(2)(e) and (j) say wood pellet and charcoal grills "not closer than 30 feet" from an undeveloped area, which allows exactly 30 feet. The grate, torch, fireplace, fire pit and hot work need "more than 30 feet".
- Old: `The fire grate, tiki torch, outdoor fireplace, fire pit, grills and hot work must each be more than 30 feet from an undeveloped area,`
- New: `The fire grate, tiki torch, outdoor fireplace, fire pit and hot work must each be more than 30 feet, and the grills not closer than 30 feet, from an undeveloped area,`
- The closing tip ("more than 30 feet") is the cautious course and stays.

**m14. Citations: the five 8.25.010/8.25.120 lines (STR, occupancy, ADU, water, pets) don't say a later ordinance reprinted the section.**
- After `(g) 13.04.190 and 13.04.195 fine up to $1,000 per violation.` each line's notes add:
  `Ordinance 2297 (adopted November 10, 2026; raw/granicus-ord-2297.pdf) reprints 8.25.120 with (a) to (g) the same in substance and adds (h) for lead service lines.`
- The bodies' "as Ordinance 2292 prints them" stays true.

## Checked and right
- **Short-term rentals.**
  - The rules: owner of record; primary residence, with its two-document test and the entity exclusion; ten months in a calendar year; one licensed unit per lot; four adults and dependents (18.22.080(g), 18.22.090(e), 18.28.03.01(A)(4), struck text not stated); parking; safety devices and inspection; insurance and the page's $1 million.
  - The license and the page: the listing statement; $200 for two years; the documents and ten business days; "starting at $150"; 8.25.120(e)'s $500 for title 18.
  - The tourist home's non-owner-occupancy (page; 18.22.090(b) reserved).
  - The page's "four unrelated persons" sentence contradicts the code and is rightly not used.
  - The 30-day edge is handled from the code.
  - "Your tenant can't host" holds: owner of record plus primary residence.
- **Lodging and sales tax.** The quotes, 3%/0.5%/4%, the 20th, the $20 renewal, and the even-year expiry are all right.
- **Occupancy.**
  - Ordinance 2271's household, Loft and Potential Sleeping Room definitions are read right (70 sq ft, 5 ft, two of four factors).
  - So are (A)(1) to (4) and the equipment list.
  - 29-20-111(3), (4) is paraphrased right.
  - The IPMC note is right: 16.04.010 doesn't apply the IPMC sections to one- and two-family dwellings.
- **ADUs.**
  - 18.28.04.05(2) to (8), (11) to (13) are right: the waiver, and the deed restriction's (c), (e) and (f).
  - 29-35-402(21)(a) and 403(1), (2)(a), (b) are right.
  - "Appears to be one" follows the VERIFIED Thornton, Centennial and Northglenn rows; MPO membership and the demography figure aren't on disk.
  - **The cautious course** is right as in Thornton: get written confirmation or a release before renting both homes, and don't rent an unapproved unit. The recorded declaration, including "The CO for the ADU shall be in effect only so long as ...", stays on title whatever the state law does to the city's power to require it.
- **Water.**
  - Every allowance and prohibition, the times, "week", the one-month exception, "all water utility customers", and the shortage order's publication match the page images.
  - So do the $1,000 citation, the ten-day protest, the 30-day appeal, the fee table, the leak "10 days" vs "10 business days", and the $25 transfer charge.
- **Lead service lines.**
  - The LSL definition, the 1940 presumption, the consecutive-system exclusion, and the owner's replacement and maintenance duty.
  - Funding and consent; the duty to cooperate; the administrative warrant and shutoff.
  - The notice and order after December 31, 2026 (30 and 90 days, extensions requested 30 days ahead, first-class mail to the assessor's address).
  - $1,000 plus $1,000 a year; the shutoff on or after December 31, 2037; the waiver; the 90-day debt and lien collected like taxes; the 30-day objection to the city clerk and the city manager hearing.
- **Pets.**
  - The 7.05.000 quote, the 7.05.005 strict liability, and the section 8 general penalty.
  - The administrative-citation list in 8.25.010 (it doesn't list the pet limit itself, and the row doesn't say it does).
  - The Small Animal License page: six hens, the owner's letter, the site plan, no renewal, suspension or revocation.
  - The tip counts the household's existing animals. It drops "older than six months", which is the stricter course.
- **Fire.**
  - Authority, the declaration and its withdrawal on the website, and the recreational fire definition.
  - The Stage 1 exceptions (smoking's six feet; explosives summarized), the Stage 2 list (gas fire pits allowed, wood and charcoal ones not), the undeveloped area definition, and the posting and mailing for unattended locations.
  - The 16.05.035(3) fireworks sentence is attributed as a reminder only.
- **Every row only adds.**
  - Parents, topics and rule_types match the VERIFIED rows on the same topics:
    - `no-sublet-assign` CONSTRAINED;
    - `edu-rent-tax-co` REQUIRED/CONDITIONAL;
    - `permitted-occupants` CONSTRAINED;
    - `edu-accessory-dwelling-unit-co` CONDITIONAL/CONSTRAINED;
    - `landscaping-irrigation` REQUIRED;
    - `landlord-maintenance` CONDITIONAL/REQUIRED;
    - `pet-policy` CONSTRAINED;
    - `edu-fire-code-standard-co` / `fire-safety-grilling` CONSTRAINED, as in Durango and La Plata.
  - No research notes or process words in titles or bodies. "As Ordinance N prints them" is a citation qualifier, like "as amended by" in VERIFIED rows. It is needed while the code is unread.

## The flag rule
No "Exception due to local rule" flag is called for.
- **ADU owner occupancy.** The flags proposed for Boulder, Jefferson and Fremont Counties and for Durango sit on places the state ADU law doesn't reach, where the owner-occupancy rule applies.
  - Golden, like Thornton and Arvada (VERIFIED, no flag), appears to be a subject jurisdiction. There the row says the state law controls the owner-occupancy rule and the deed restriction's occupancy condition.
  - So `edu-no-single-family-zone-lease-limit-rule-co`'s "makes your right to let conditional on living on the lot yourself" isn't met.
  - If Golden turned out not to be a subject jurisdiction, the Jefferson County flag text would apply. That's the lead on MPO membership.
- **STR primary residence.** The state row itself names short-term rental license residence rules (403(2)(b)(II)), as Lafayette and Durango decided. No flag.
- **Occupancy.** The state statements are prohibitions (29-20-111), which may not be flagged. No silence sentence on occupancy limits was found in the CO rows.
- **Fire sprinklers.** `edu-no-fire-sprinkler-duty-co` ("Colorado has no statute that requires fire sprinklers in a rental home ...") was considered for the ADU page's sprinkler line and not proposed. It is a construction requirement for a new detached unit, from a city page with the code unread, not a duty tied to renting. Boulder's flag rests on a code duty for existing buildings. Recorded in the ADU row's notes.
- **Others.** The lead-line, water and pet rules meet no silence sentence. `edu-no-lead-state-notices-co` is about disclosure. `edu-no-utility-transfer-cutoff-rule-co` is about statutes on transfer timing, which the $25 charge doesn't touch.

## The drafter's four questions
1. **Whole-household reading of 18.28.03.01(A)(3):** yes, it is the right cautious course. The body now says it is the cautious reading (m4).
2. **"isn't settled":** reword it to "The city's pages don't say whether ..." (m2).
3. **The water row's general penalty sentence:** keep it, attributed to Ordinance 2292 section 12. Add 1.01.110(a)'s "no definite fine or penalty" condition and "for the courts" (m9).
4. **The lead row's entry-notice tip:** fair, and better grounded on the inventory page's interior inspection (m11).

## Log notes (no edit; for the drafter at sync)
- The log's citation count reads "32 READ and 7 LEAD"; the file has 31 READ and 8 LEAD.
- The log's currency line says the last saved agenda is November 2026; the December 8, 2026 agenda (clip 6750, Ordinances 2300 and 2302) is saved. Ordinance 2300's rates touch no row: no transfer charge, owner or lien text.
- Ordinance 2270's same-night amendment of 18.28.03.01 should be named in the log's currency paragraph. It is in the occupancy row's notes after this round.

## Leads (unchanged by this round)
- **Municode (needs-taylor item 44):**
  - 1.01.110's current text;
  - whether Golden's municipal court is of record;
  - 5.01.050;
  - chapter 18.22's procedure sections and any penalty of its own;
  - chapter 18.26;
  - title 7's license section;
  - 13.04's billing, shutoff and lien sections;
  - the lodging tax (Ordinance 2170);
  - the current 18.28.04.05, 18.28.03.01 and 18.04.020, and any Supplement after No. 18.
- **Other sources:**
  - DRCOG membership and the state demography figure for "appears to be one";
  - Resolution 3311 and the Drought Management Plan;
  - the ADU page's sprinkler requirement in the building code as adopted.

## Script
```
cd /home/tsteinbaugh/property-manager-landlord-app
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/go1/tools/apply_golden_r1.py lease-clause-library/local --dry-run
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/go1/tools/apply_golden_r1.py lease-clause-library/local
python3 scripts/clause-library/check-local.py
```
- **Scope.** It edits only the named fields of the 7 named rows (by id) and the notes or citation field of the 9 named citation lines (by clause id and exact citation).
- **Refusals.** It refuses everything if any old text isn't found exactly once, if anything else would change, or on any unrecognized argument.
- **Kept as is.** LF and CRLF are preserved. Status and last_checked are not touched.
- **SHA-256** of the script: `57107107d53f2972159e7d057416538c60302322f4410a8e6d966e6e6ce21b64`.
