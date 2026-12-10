# [Local law] Fremont County, unincorporated (GEOID 08043): independent check, round 1 (2026-12-10)

Checker: a fresh Claude Code agent, working read-only from the saved corpus (`~/local-corpus-build/CO/fremont-county/`), the saved 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`), the census files (`~/local-corpus-build/CO/_state/census/`), the DR 1003 transcript and rate workbook (`~/local-corpus-build/CO/county-lodging-2026-12-02/`) and the joined library (`library.py join`). Nothing was fetched from the web. Status and last_checked are not touched.

## Counts
- Rows checked: 8 (all `-fremont-county` rows). Citation lines checked: 31 (29 READ, 2 LEAD), each with 10 fields and CRLF endings. READ and LEAD are right on every line.
- Findings: **1 serious, 9 minor**. Rows with no finding: `edu-household-boarding-fremont-county`, `edu-lodging-tax-fremont-county`, `edu-septic-fremont-county`.
- Fixes: 15 field edits on 5 rows (bodyText, title, notes), 0 citation-line edits, in `/tmp/claude-1000/s/073765674145/scratchpad/fr1/tools/apply_fremont_county_r1.py` (`--dry-run` supported).
  - Tested on scratch copies (`/tmp/claude-1000/s/073765674145/scratchpad/fr1/test/` and a scratch repo tree, `.../fr1/tree/`): 15 edits applied, and only the 5 named rows changed, in only the named fields.
  - The file still has 588 records, LF only, and the citations file is byte-identical. `check-local.py` run in the scratch tree: OK.
  - A second run refuses (old text not found) and writes nothing, as it should.
  - One proposal is for the log only (M5, the flag's wording in the drafting section), since the script doesn't edit the log.
- SHA-256:
  - All 91 entries in `SOURCES.txt` match their `raw/` files, and no raw file is unlisted.
  - All 26 files in the lodging folder (`county-lodging-2026-12-02/SOURCES.txt`) match, including the DR 1003 transcript and the rate workbook.
- Quotes: all 5 double-quoted passages in the titles and bodies were found in the saved county text, C.R.S. or the DR 1003 transcript, with whitespace, case and punctuation normalized (`/tmp/claude-1000/s/073765674145/scratchpad/fr1/tools/quotecheck_r1.py`). After the fixes the count is still 5, and every one is found.
  - Twenty planted near-miss negatives were all absent, and all twenty true twins were found: less than 90 days; 18 and 8 plants; 1,500 sq. ft.; 20 feet; three months in R2; four lodgers; 15 days; a 25% fee; 60 days; $1,000 cost share; five business days; 72 hours; $100 a day; permission "from the landlord"; a $300 first fine; DR 1003 at 3%; "live on the lot"; two ADUs; removal in 30 days.
- 6.I on the page image: read on page 6 of the recorded ordinance. The quote is exact: "...shall be prohibited unless such non-owner has written permission from the owner of the residential property specifically allowing cultivation of marijuana on the property."
- 6.H and 12.C: read in the text layer, which is legible for them. 12.C(1) covers 6.A-F, 7 and 8 ($250 / $500 / $1,000). 12.C(2) covers 6.G-Q and 9 ($500 / $1,000).
- Figures read against the source text, all matching:
  - ADU: 1,250 sq ft; one per lot; 10 ft.
  - Trailers: R3 three months; R1, R2, LDR and HDR two weeks; no camping in MHP, RHB, B, IP, I and AIP; removal 10 days after final inspection; no renewal after three months without progress.
  - Boarding house: five lodgers.
  - Grow: 12 / 6 / 24 plants; $250-$1,000 fine; $10 surcharge.
  - Weeds: 10 days; 20 percent; 30 days; 50 percent up to $500.
  - Septic: two business days; 48 hours; 30 days; 10 days; $50 a day.
  - Tax: DR 1003 "Fremont County | Fremont County limits | 2%". The workbook gives UNINCORPORATED 140206 at 5.4 percent (State 2.9, County 2.5), Cañon City 8.7 and Florence 7.9, and the four towns at 5.4.
  - Census: ACS households of Lincoln Park 1,820, Penrose 1,410, Park Center 1,015, Howard 542, Coaldale 116 and Cotopaxi 34, plus the place list.
- Statutes read: 29-35-402(21) and 403(2)-(3); 30-28-111(1); 30-28-124(3)(a)-(b); 30-11-107.5(1)-(3); 39-26-704(3)(a)-(b); 18-18-406(3)(a)(II); 30-15-402(1)-(2); 35-5.5-104, -109(1)-(3) and -118.5(1)-(4); 38-12-506.
  - The rows state each of them correctly, and the shared 30-28-124 paragraph is word for word the one in 19 VERIFIED rows.
- Parent links, topic keys and rule_types match the VERIFIED county rows on the same topics:
  - ADU rows are CONDITIONAL/CONSTRAINED.
  - RV rows are CONDITIONAL/PROHIBITED under `edu-no-single-family-zone-lease-limit-rule-co`.
  - Rent-tax rows are REQUIRED/CONDITIONAL.
  - Weed rows are REQUIRED under `landscaping-irrigation`.
  - Septic rows are REQUIRED/CONDITIONAL under `edu-habitability-operational-duties-co`.
  - Cannabis and household rows are CONSTRAINED.
- No research notes, process words or row ids appear in any title or body. Each row only adds. "For the courts" points come with a cautious course.

## Serious finding

**F1. `edu-short-term-rental-fremont-county`: the cautious course rests on something the source doesn't offer.** The row tells the landlord to "get the county's written zoning verification for the property" and keep it, as if that settled whether short stays are allowed.
- The General Information page says something narrower. A person fills out a Zoning Verification Form, at no charge. Once "the subject property's zoning classification is verified, the Department can provide a variety of information concerning the property".
- A verification of the zoning classification (say, R1) says nothing about whether stays under 30 days are allowed. A landlord following the row could hold a verification and still be in violation.
- The "for the courts" framing itself is right (question 1): definition 187 is used nowhere else, and 2.02(b)(1) and definition 71's transient exclusion point against the dwelling-unit tables. Only the cautious course needs fixing.
- Old: `Whether renting a home for stays under 30 days is still the use of a dwelling unit the tables allow is for the courts, so before offering short stays, get the county's written zoning verification for the property (the Planning and Zoning Department provides one on request, at no charge) and keep it.`
- New: `Whether renting a home for stays under 30 days is still the use of a dwelling unit the tables allow is for the courts, so the cautious course is not to offer stays under 30 days unless the county's Planning and Zoning Department confirms in writing that the property's zoning allows them, and to keep its answer. The department gives information about a property once its zoning has been verified through its Zoning Verification Form, at no charge; a verification of the zoning alone doesn't say that short stays are allowed.`
- Notes, old: `(2) the zoning verification is a step the county offers the public, not a question to the county from this research.`
- Notes, new: the same sentence, plus `; check round 1: the page offers the form to verify a property's zoning classification, after which the Department 'can provide a variety of information concerning the property', so the cautious course is no stays under 30 days without the department's written confirmation that the zoning allows them, not the verification alone.`

## Minor findings

**M1. Short-term rental row: bed and breakfast districts (question in the notes).** The tables put the use in different sections, confirmed on the page images:
- BED & BREAKFAST is a Special Review Use in R1 4.01(b), R2 4.02(c), R3 4.03(c) and LDR 4.04(b).
- In Rural Highway Business 4.08(a), it is an allowed use "SUBJECT TO ZONING COMPLIANCE & COMMERCIAL DEVELOPMENT PLAN" (printed page 70).
- So "needs the county's special review in the districts that list it" is wrong for RHB.

The fix:
- Old: `is a separate use that needs the county's special review in the districts that list it (definition 33; use tables in chapter 4).`
- New: `is a separate use: it needs the county's special review in the Residential One, Two and Three and Low Density Residential districts, and it is an allowed use, subject to zoning compliance and a commercial development plan, in the Rural Highway Business district (definition 33; use tables in sections 4.01 to 4.04 and 4.08).`
- Notes: the "for the checkers" sentence is replaced with the table sections found.

**M2. ADU row: household counts and the state law's exception.** The row says the other census places have "a few hundred to about 1,400" households each, but Coaldale has 116 and Cotopaxi 34 (b25003.dat). The clause "which bars an owner-occupancy requirement" also drops 29-35-403(2)(b)'s exception (proof of residence when applying), which the parent state row keeps.
- Old: `a few hundred to about 1,400 in each of the others` / New: `about 1,400 or fewer in each of the others`
- Old: `Colorado's accessory dwelling unit law, which bars an owner-occupancy requirement, reaches` / New: `Colorado's accessory dwelling unit law, which bars an owner-occupancy requirement apart from proof of residence when applying, reaches`
- The conclusion stands: no Fremont census place is near 40,000. The "doesn't appear to reach" hedge matches the VERIFIED Garfield and Montrose rows.

**M3. ADU row: the waiver also covers proposed ADUs.** Section 5.02(a)(i)13 lets the Board of Zoning Adjustment, "upon a showing of good cause", waive requirements "for any ADU in existence prior to the adoption of these regulations and for any proposed ADU". The row limits the waiver to older units.
- Old: `- **Older units.** An owner may apply for lawful status for an ADU built or placed before the county's ADU rules were adopted, and the Board of Zoning Adjustment may waive requirements for good cause (section 5.02(a)(i)13).`
- New: `- **Older units and waivers.** An owner may apply for lawful status for an ADU built or placed before the county's ADU rules were adopted, and on a showing of good cause the Board of Zoning Adjustment may waive requirements for such an ADU or for a proposed one (section 5.02(a)(i)13).`

**M4. ADU row: the move-out cautious course misses the breach (question 2).** The reading of covenant item c is right: "Requires the property/landowner to live in one of the dwelling units". You may rent one home only while you live in the other.
- But if the owner moves out, the covenant is unmet whether or not the home they leave is rented. Not renting that home doesn't keep the owner in compliance while the other home stays rented.
- Old: `If you move out, don't rent the home you leave until the covenant is released or the county says in writing that you may.`
- New: `If you move out, the covenant isn't met even while the home you leave stays empty, so before you move out, have the covenant released or get the county's written word that you may keep renting the other home.`
- The notes' matching sentence is updated.

**M5. The proposed flag: it meets the rule; its wording needs to name the sentence affected (question 2).**
- `edu-no-single-family-zone-lease-limit-rule-co`'s first sentence states silence: "No Colorado statute ... makes your right to let conditional on living on the lot yourself."
- The local rule is a requirement (a recorded owner-occupancy covenant), so it adds and switches off no state duty. The guard's limits are met.
- The flag is consistent with the Boulder County and Jefferson County flags on the same sentence.
- It doesn't overlap with the state ADU row, which already says "Outside a subject jurisdiction your local zoning still controls". No flag is needed there.
- Two wording points:
  - The rule says the note names "the sentence affected", and the Boulder and Jefferson flags carry "Affects: ...", but this text doesn't.
  - "A lot with an accessory dwelling unit must carry a recorded covenant" claims more than 5.02(a)(i)9 says. The covenant is required before an ADU's building permit is issued, and the section is silent on older units given lawful status.
- Row notes, old: `A lot with an accessory dwelling unit must carry a recorded covenant requiring the owner to live in one of the two homes (Fremont County Zoning Resolution section 5.02(a)(i)9); see the county's entry on accessory dwelling units.'`
- New: `Affects: No Colorado statute ... makes your right to let conditional on living on the lot yourself. Before a building permit is issued for an accessory dwelling unit, the owner must record a covenant requiring the owner to live in one of the two homes (Fremont County Zoning Resolution section 5.02(a)(i)9). See the county's entry on accessory dwelling units.' (Check round 1: 'Affects:' added, as in the Boulder and Jefferson County flags; the flag meets the rule: a silence sentence, marked by a local requirement.)`
- **For the log (not applied):** the drafting section's flag text (log line 4505) should read the same: "Exception due to local rule: unincorporated Fremont County. Affects: 'No Colorado statute ... makes your right to let conditional on living on the lot yourself.' Before a building permit is issued for an accessory dwelling unit, the owner must record a covenant requiring the owner to live in one of the two homes (Fremont County Zoning Resolution section 5.02(a)(i)9). See the county's entry on accessory dwelling units."

**M6. Trailers row: the title drops 3.08's exception.** Section 3.08 bars habitation of a bus, container and the like "unless habitation is permitted and approved by the Fremont County Building Department". The body keeps that; the title says "Never".
- Old title: `Living in a Trailer or Tent Is Limited to Two Weeks or Three Months a Year, and Never in a Bus or Shipping Container`
- New title: `Living in a Trailer or Tent Is Limited to Two Weeks or Three Months a Year, and in a Bus or Shipping Container Only With the County's Approval`

**M7. Trailers row: RVs and tiny home communities (question 4).**
- Definition 212 is "TRAILER" (a-f). Only d, Park Model, ties a vehicle to a travel trailer park ("for temporary residency in a Travel Trailer Park and Campground"). Nothing says all recreational vehicles "belong" there.
- Every TINY HOME COMMUNITIES and TRAVEL TRAILER PARK row is under the district's Special Review Uses, confirmed on the page images: printed pages 56 (R2), 60-61 (R3), 72 (RHB) and 77-78 (B). None is a conditional use.
- The Travel Trailer Park & Campground district needs no mention: it appears only in the park model definition, and 3.07's table doesn't list it.

The fix:
- Old: `Recreational vehicles and park models belong in a travel trailer park and campground, permitted only by the county's special review, and a group of three or more tiny homes on one lot is a tiny home community, which needs a county conditional use or special review permit (section 1.05, definitions 206, 207, 212, 216; section 8.01(h), (i)).`
- New: `A park model is meant for temporary stays in a travel trailer park and campground, a use permitted only by the county's special review, and a group of three or more tiny homes on one lot is a tiny home community, which needs the county's special review permit in the districts that list it (section 1.05, definitions 206, 207, 212(d), 216; section 8.01(h), (i); use tables in chapter 4).`
- Notes: the "for the checkers" sentence is updated with the page images read.

**M8. Grow row: the combined-grow rule that shuts out tenants is missing.** Section 8.D allows "Cooperative, joint, collective, or other combined grows on a single parcel by more than one primary caregiver or patient" only if at least one of them "has a 50% or more fee-simple ownership interest in and resides on the parcel". This is the one other cultivation rule that turns on ownership. The citation line (sections 6-8) already covers it.
- Old: `and nothing may be grown or processed in common areas (sections 6.B to 6.F, 7.B to 7.D, 8.A, 8.B).`
- New: `and nothing may be grown or processed in common areas. An outdoor grow combining more than one medical patient or caregiver is allowed only if one of them owns at least half of the parcel and lives on it, so tenants can't run one by themselves (sections 6.B to 6.F, 7.B to 7.D, 8.A, 8.B, 8.D).`

**M9. Weeds row: the cost share's conditions were dropped.** Section VI says "Funds will not be available to landowners who have had a complaint lodged against them and/or who fail to cooperate with the Director". VI.A requires "A WMP that has been approved by the Director".
- Old: `for the weeds the county targets; a tenant or property manager needs the landowner's written approval to take part (section VI.A, B).`
- New: `for the weeds the county targets, under a weed management plan the Director has approved; it isn't available to a landowner who has had a complaint lodged against them or doesn't cooperate with the Director, and a tenant or property manager needs the landowner's written approval to take part (section VI, VI.A, B).`

## Answers to the drafter's questions
1. **Short-term rentals:** "for the courts" is the right reading. The zoning verification isn't a sufficient cautious course; see F1.
2. **ADU:** the reading of the covenant is right; see M4 for the move-out sentence. The flag meets the rule, with the wording in M5.
3. **Grow row:**
   - 6.I is confirmed on the page image; 6.H and 12.C are confirmed in the text layer.
   - On 6.H(3): read with 18-18-406(3)(a)(II)(B), it is a county law that expressly permits up to 24 medical plants on a single-family residential property. Section 7.D's locked secure area matches the state's "enclosed and locked space" condition.
   - The row's "medical marijuana has its own plant-count rules" and "The state's own personal limits still apply" cover this. No change needed.
4. **Trailers:** every tiny home community and travel trailer park row is a Special Review Use (M7). The Travel Trailer Park & Campground district needs no mention.
5. **Lodging tax:** DR 1003 (July 2026) is enough basis for the tax being in force. The August 27, 2015 release shows a 2 percent tax since 2001, and the adopting resolutions and the 2015 result rightly stay LEAD. The row states the county's ballot wording only as its description of the tax.
6. **Weeds:** leaving to the courts whether the 2020 procedures are a "regulation implementing" the Act is right. The document is a policy ("It is the policy of Fremont County"), and how it was adopted isn't stated. The Garfield wording and cautious course fit.
7. **Flipped meanings:** no "may"/"must" or "and"/"or" changed meaning. The dropped exceptions are M2, M3, M6 and M9.

## Leads (not applied)
- Septic citation line: `C.R.S. 25-10-113; 38-12-506` says "Read 2026-12-08 for the Garfield County row". 38-12-506 was re-read in this check (2026 C.R.S. title 38), and the row's sentence matches it. The line can stay as it is.
- Ordinance 2017-1, 6.G's "temporary residential uses by non-owners" may also reach a guest staying in a trailer or tent within 3.07's yearly allowance. The grow row's "for the courts" and cautious course cover short-term rentals only. A landlord allowing either should not allow a grow; optional for round 2.
- The same leads as the drafter: the lodging tax adopting resolutions and the 2015 result; the Noxious Weed Management Plan; Resolution 14-2026 (fire ban); the minutes from November 2024 to mid-December 2025; which towns keep their own public health agency; Resolution 10-2026's effective date.

## Files
- Apply script: `/tmp/claude-1000/s/073765674145/scratchpad/fr1/tools/apply_fremont_county_r1.py` (`python3 -I ... [--dry-run] [DIR]`; default DIR `lease-clause-library/local`, run from the repo root).
- Quote check: `/tmp/claude-1000/s/073765674145/scratchpad/fr1/tools/quotecheck_r1.py`.
- Page images read: `/tmp/claude-1000/s/073765674145/scratchpad/fr1/img/` (zoning PDF pages 57, 62, 71, 73, 79, each a table page whose section header is on the page before in the text layer; ordinance page 6).
