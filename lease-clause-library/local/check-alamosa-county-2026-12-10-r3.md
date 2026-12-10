# [Local law] Alamosa County (08003, unincorporated): independent check, round 3 (2026-12-10)

Checker: a fresh Claude Code agent with no part in the drafting or in rounds 1 and 2. This is the last round (SOP rule 80: at most 3). Read-only on the repo apart from this report; nothing applied.

## Counts
- Rows checked: **11** (every row ending `-alamosa-county`, found by id). All are LANDLORD_EDUCATION, ADDS, inactive, NEEDS_REVIEW, jurisdiction 08003.
- Citation lines checked: **43** (39 READ, 4 LEAD). Each has 10 fields, jurisdiction 08003 and NEEDS_REVIEW. The file is CRLF throughout, with no bare LF. `local-clauses-CO.csv` is LF only.
- Findings: **0 serious, 2 minor** (both in the dog row), plus 1 notes-only item (n1).
- Rows with no finding: accessory living area, RV, household, short-term rental, lodging tax, sex offender residency, home grow, septic, property maintenance code. The open fires row has only the notes item.
- Apply script: `/tmp/claude-1000/s/073765674145/scratchpad/am3/tools/apply-alamosa-county-r3.py`. It makes 4 field edits in 2 rows (2 body, 2 notes) and no citation edits.

## What was read
- `docs/local-law.md`; the decision log's three Alamosa County sections (drafting, round 1 applied, round 2 applied); the round 1 and round 2 reports; round 2's apply script, which holds each round 2 edit's old and new text; `git log` for the three Alamosa commits.
- The 11 rows in full (title, body, notes) and their 43 citation lines.
- Parents, from a joined copy made with `library.py join` (deleted after use). All 10 distinct parents exist, are active, VERIFIED and tagged CO. Each shares its child's topic_key, with one exception: the fire row's `fire-safety-grilling` sits under `edu-fire-code-standard-co`, as in the VERIFIED Montrose and La Plata rows. The library sentences the rows lean on are in the parents:
  - `no-sublet-assign` has the short-term rental program bar.
  - `edu-no-sex-offender-occupancy-rule-co` has the silence sentence the proposed flag marks.
- Hashes:
  - `sha256sum -c MANIFEST.sha256` passes.
  - Every `raw/` file matches its SHA-256 in `SOURCES.txt` (no mismatch).
- County sources, read in the saved text:
  - Ordinance No. 13 (`dc-288`): sections 1, 2(e), (g), (l)-(r), 3, 4, 5, 6, 7A, 7B, 8, 9, 10, 11A-11C.
  - Ordinance No. 16 as amended (`dc-290`): the resolution's recitals, A, C, K, L(1), L(8), L(11)-(13) and M.
  - Ordinance No. 18 (`dc-1716`): sections 3 to 14 and 18 to 19.
  - The SVP Code (`dc-901`): sections 3 to 8.
  - The May 27, 2026 adoption notice (`alert-140`), 3.7.1 to 3.7.2.H.
  - From the LUDC (`dc-231`):
    - 2.4.1 and 2.4.6 (whole)
    - 3.2 preamble
    - 3.4.3
    - 3.6.2.A.7
    - 3.6.3.B, D and J
    - 4.1.4.B (addressing only; not a rental rule)
    - 7.4.1
    - 8.11
    - 10.2.B to 10.3.3
    - the district names (2.1.1)
    - these definitions: Bed and breakfast, Boarding house, Dwelling unit, Family, Household, Kennel and Urban influence area
  - From the OWTS Regulations (`dc-222`): 43.2.D.1, 43.4.B.7.a, P.1, Q.1-Q.2, 43.6.A.2.a-k, 43.12.C-E and 43.14.B.
- State sources, read in the saved 2026 C.R.S.:
  - 30-15-102
  - 30-15-402 (with its source note: (1) amended by HB 26-1239, effective August 12, 2026)
  - 30-15-405
  - 30-11-107.5(1), (2)(a), (2)(c)
  - 29-25-112(1)(a), (b)(I)
  - 29-35-402(21)
  - 30-28-209(1)(a), (1)(b)(II), (1)(d)
  - 18-18-406(3)(a)(I)-(II)
  - 18-1.3-503(1.5), (1.6)
  - 18-1.3-501(1)(a.5)
- The DR 1003 transcript's Alamosa lines ("Alamosa County | Alamosa County limits | 2% | -"; LMD "Alamosa County 4%").

## Round 2's edits, each read in its own sentence
- **Dogs: the 2(n), 2(o) and 6(a) sentences and the cautious course (S1).** All correct.
  - 2(n) excludes "the unenclosed property of a condominium or townhouse or the common passageway, parking facility, or unenclosed common yard of an apartment building". The row also leaves out "shopping center, or any public right of way", which doesn't matter for a rental.
  - 2(o): "A dog that is not under control but is on private property with the permission of the owner of the property shall not be considered to be at large."
  - 6(a): "Any dog off the owner's premises or on private property without the permission of the property owner shall be under control".
  - The row now sets the two side by side, says how they fit is for the courts, and gives a cautious course that answers either reading. Nothing in it can be read the opposite way.
  - The bullet's opening sentence, just before this, has two gaps (M1, M2).
- **Dogs: the kennel sentence (M2 of round 2).** Correct.
  - 3.6.3.B.1 allows "Up to four dogs over the age of six months ... accessory to single family detached in all districts". It says "more than four ... shall in every case be deemed a kennel for which a special use permit is required when allowed by district regulations".
  - The Definitions define a Kennel as "An establishment for the keeping or breeding of dogs for profit, or having four dogs or more on any premises".
  - "Whether a fourth dog makes a kennel is for the courts ... no more than three" follows. The cautious "three" carries no age limit, which is the safer reading, since the definition counts dogs of any age.
- **Dogs: the hunting-dog item and the 7A(a) clause (M3 of round 2).** Both match the source word for word in substance:
  - "dogs lawfully locating, pursuing or retrieving wild game in season when accompanied by and under the control of a licensed hunter"
  - "under leash control so as to prevent it from injuring any person or property"
- **Grow: the 30-15-405 and 30-15-402 sentences (M1 of round 2).** Correct.
  - Section A reads "this ordinance take effect immediately upon adoption pursuant to C.R.S. §30-15-405". 30-15-405 is in part 4 of article 15, and it makes "excepted ordinances" effective on adoption.
  - 30-15-402(1) (2026, as amended by HB 26-1239) covers "any county ordinance adopted by the board of county commissioners pursuant to this part 4": a civil infraction, "a fine of not more than one thousand dollars for each separate violation".
  - "Whether that limit reaches the county's fines is for the courts" is right. The fines are the Local Licensing Authority's under L(8), the resolution rests on 30-11-101(2), and L(8)'s fines aren't "upon conviction".
- **Short-term rental: the 2.4.6 sentence (M4 of round 2).** Correct.
  - 2.4.6.A: "Any use not specifically listed in this LUDC is expressly prohibited, unless the administrator determines, that the use is similar to a permitted individual use or permitted group of uses ... the proposed use shall also be subject to such standard or approval".
  - 2.4.6.B: "the use shall be permitted only following a text amendment in accordance with Section 8.3".
  - The written-interpretation course still fits. 8.11.1 lets the administrator "make all interpretations concerning the provisions of this LUDC", and 8.11.3.C says "the interpretation shall be provided to the applicant in writing". The administrator is the Land Use Administrator (7.4.1).
- **Sex offender title (M5 of round 2).** All six places in 4(a) are named. "Day Care" stands for "licensed day care provider", which the body gives in full. Correct.
- **The three citation lines.** All are correct, READ, 10 fields and CRLF:
  - grow: §§ A, B, C, K, L, M
  - short-term rental: adds 2.4.6
  - dogs: "Definitions (Kennel and Urban influence area)"

## Quotes, figures and wording
- **Quotes.** All 17 double-quoted body passages were found in the saved county text, the C.R.S. titles and the DR 1003 transcript, after normalizing to alphanumerics only. Each was also read in place in its sentence.
- **Planted near-miss negatives.** Each was correctly absent:
  - "may be rented or leased separately"
  - "shall not be considered to be under control"
  - "having three dogs or more on any premises"
  - "Up to five dogs over the age of six months"
  - the hunting-dog phrase without "and under the control of"
  - "Any use not specifically listed in this LUDC is expressly permitted"
  - "take effect thirty days after adoption pursuant to C.R.S. §30-15-405"
  - "fine any tenants cultivating more than 24 plants"
  - "a signed statement from the owner"
  - "within five hundred (500) feet of any school"
  - "gas-fueled grills"
  - "regardless of zoning"
  - One planted negative ("...injuring any person") was found only because it is a prefix of the real text, so it doesn't count.
- **Figures.** Every figure in the 11 bodies was read against its source by eye, and all match. Re-read this round:
  - Dogs: $25-$100 and $300; 90 days; three months to a year; $250-$1,000; state $300 and ten days, 120 days and $750.
  - Grow: $500, $1,000 and $5,000; 20 days; 10 percent; 12 and 24 plants.
  - Fire: $250, $500, $750 and $1,000; 180 days; three feet; 30 feet.
  - SVP: 1,000 feet; 14 and five days; $500, $1,000 and $10.
  - RV: 180 days; 12 and 24 months; four uses.
  - Zoning penalties: $100 and $300; 30 days; 14 business days.
  - Septic: two business days; 48 hours; 30 days; ten days; $50 a day; 50 gallons per added bed.
  - Household and ADU: two per bedroom for the first three, then one more per bedroom; 40,000 people.
  - Lodging: 2 and 4 percent.
  - 30-28-209: $100 to $2,650; presumptive $500, $1,000 and $2,650.
- **Research and process wording.** A scan of every title and body found none. "The county's posted copy says ..." in the septic row tells the landlord which copy is current, as the VERIFIED Garfield County row does. It is not research wording.
- **Titles.** None goes beyond its source, none names a jurisdiction, and none says "(Optional)".

## Minor findings (applied by the script)

**M1. Dog row: 6(a)'s presumption dropped "even if said dog is under control".**
- Source (6(a)): "A dog is presumed to be at large if injury, damage or trespass has occurred even if said dog is under control."
- Row: "and a dog is presumed to be at large if injury, damage or trespass occurs."
- Without the qualifier, a reader can take control (a leash) as rebutting the presumption. The ordinance says it doesn't.
- New: `and a dog is presumed to be at large if injury, damage or trespass occurs, even if it is under control.`

**M2. Dog row: "on a leash" drops 2(l)'s person holding the leash.**
- 2(e) defines control as "under leash control or, when accompanied by a person, within view and hearing and under electronic or voice control".
- 2(l) defines Leash Control as "firmly attached to a secured tether or leash which is being held by a person who is thereby in fact able to prevent the dog from charging, chasing or otherwise disturbing or interfering with any person, domestic animal or wildlife, irrespective of the presence of any distraction or provocation".
- The row's "(on a leash, ...)" reads as if a dog tied out alone in an apartment's common yard is under control. Under 2(l) it isn't. This sits in the same bullet as the cautious course, which tells the landlord to require control in those areas, so the gap matters there.
- Old: `a dog must be under control (on a leash, or with a person and within view and hearing under electronic or voice control)`
- New: `a dog must be under control (on a leash or tether held by a person who can in fact keep it from charging, chasing or otherwise disturbing or interfering with any person, domestic animal or wildlife, or with a person and within view and hearing under electronic or voice control)`

## Notes-only item (applied by the script)
- **n1. Fire notes.** The drafting call still quotes the pre-round-1 sentence "'So under Stage 2, a charcoal grill at a home is banned and a gas grill isn't'". Round 1's M2 replaced the gas grill half: the body now says gas grills are for the courts. The notes now mark it: "Drafting call (its gas grill half superseded by check round 1's M2; the body now gives gas grills as for the courts): ...". The charcoal half stands: Stage 2(a) bans "All open burning as defined other than those exceptions/exemptions in Section 10", and exemption d is limited to Stage 1.

The dog row's notes get a "Check round 3 (2026-12-10, check-alamosa-county-2026-12-10-r3.md): ..." sentence saying what changed and why. Status and last_checked are untouched.

## Checked and confirmed without change
- **Fire, section 8.** A red flag warning bars any open fire, and the definition includes "charcoal grill fires". The same section also says Stage 1 restrictions apply, and Stage 1 exempts charcoal grills at residences.
  - The row states the flat bar first, so a landlord reads the stricter course.
  - Round 2 read the same text and kept it. No change.
- **Local only adds.** No row says a state row is untrue or switches off a state duty:
  - The septic row puts 38-12-506 above 43.14.A ("A clause in the lease isn't enough").
  - The grow row keeps 18-18-406(3)(a)(II) and the state's personal limits.
  - The household row keeps 29-20-111 above the unused family definition.
  - The SVP and fire rows set 30-15-402 beside the ordinances' schedules.
- **Penalties against the right state law:**
  - Zoning rows: 30-28-124, with LUDC 10.3.1.A's 30-15-402 cap on penalty assessments, which the source states.
  - IPMC: 30-28-209.
  - SVP and fire: 30-15-402. Ordinance No. 18's section 3 names part 4 of article 15.
  - Dogs: 30-15-102, 18-1.3-503(1.5) and 18-1.3-501(1)(a.5), which 11A itself invokes ("as provided for in C.R.S. §30-15-102(1)").
  - Grow: 30-15-402, with "for the courts".
  - Septic: 25-10-113 and 43.4.Q.
- **Court-only points each have a cautious course that answers them:**
  - RV H's accessory-use sentence
  - room-by-room leasing
  - whole-home short stays
  - the SVP exceptions for a landlord
  - "expressly permits" and the $1,000 cap (grow)
  - gas grills under Stage 2
  - the dog penalty figures
  - 2(o) against 6(a)
  - the fourth dog
  - the IPMC's reach to existing buildings
- **Definitions and closed lists.**
  - Whole or fairly given: open fire (marked open-ended), Stage 1 and Stage 2, exemptions a-g, the section 1 exceptions, 2(m), the SVP definitions and 5(a)-(d), and the 43.4.Q list (ending with i's catch-all).
  - 2(l) is given in full after M2.
  - The family definition drops "living as a single nonprofit housekeeping unit". That is harmless, since the row says no rule uses the definition (round 2 agreed).
- **Lodging tax.** These match the statutes:
  - 30-11-107.5(1): "the tax does not apply within any municipality levying a lodging tax".
  - (2)(c): the provider "is liable and responsible ... and shall quarterly, unless otherwise provided by law, make a return".
  - 29-25-112(1)(a): "within the district".
  - 29-25-112(1)(b)(I): "collected, administered, and enforced as specified in part 2 of article 2 of title 29".
- **Bed and breakfast districts.** Residential Estate, High, Low and Medium match 2.1.1's names.
- **Notes.** The grow notes' older "isn't stated in the row (question for the checkers)" is answered by round 1's sentence in the same notes. It is left as is, as round 2 left it.

## VERIFIED recommendation per row
Every row can be **VERIFIED** once this round's edits are applied and the rule 80 reads pass. A source still unread doesn't hold any row open:
- The unposted 2018 I-code resolution and the OWTS hard copy are not reachable on the site. Under `docs/local-law.md`, offices aren't asked, and later records are rechecked on the next pass.
- Every body states what it rests on in landlord terms.

| Row | Recommendation | Rests on |
|---|---|---|
| `edu-accessory-living-area-alamosa-county` | VERIFIED | Posted LUDC (through Mar. 11, 2026), with the May 27 and Sept. 9, 2026 amendments read; neither touches 3.2, 3.6.2.A.7 or 3.6.3.D/J |
| `edu-rv-temporary-occupancy-alamosa-county` | VERIFIED | 3.7.2.H from the May 27, 2026 adoption notice; FAQ; OWTS O.2.c |
| `edu-household-definition-alamosa-county` | VERIFIED | Definitions and use table; 29-20-111 |
| `edu-short-term-rental-alamosa-county` | VERIFIED | 2.4.1, 2.4.6, 3.4.3, 8.11; TA-26-03 touches only 8.11.4 and 8.15, neither stated in the body |
| `edu-lodging-tax-alamosa-county` | VERIFIED | DR 1003 (July 2026), the rate table and the statutes; the district's boundaries are handled by "ask the Department" |
| `edu-sex-offender-residency-alamosa-county` | VERIFIED | Ordinance No. 20 (2025), read whole; the proposed flag is a lead for wrap-up, as rounds 1 and 2 said |
| `edu-home-marijuana-grow-alamosa-county` | VERIFIED | Ordinance No. 16 as amended 2018; Ordinance No. 17 (retail) stays a LEAD and isn't in the body |
| `edu-open-fires-alamosa-county` | VERIFIED | Ordinance No. 18, read whole (notes item n1 only) |
| `edu-dogs-cats-alamosa-county` | VERIFIED **after M1 and M2** | Ordinance No. 13; LUDC 3.6.3.B and Definitions |
| `edu-septic-alamosa-county` | VERIFIED | The posted OWTS Regulations (amended Oct. 14, 2026); the body tells the landlord the office holds the current copy; the hard copy stays a LEAD |
| `edu-property-maintenance-code-alamosa-county` | VERIFIED | The Building Department's page statement, as round 1's answer 7 allowed and the body says; the resolution stays a LEAD, as for the VERIFIED Montrose County row |

## Spot-check: five high-stakes rules to read against the official text
1. **SVP Code 4(a)-(b) and 3(e)-(f)** (`dc-901.pdf`, pages 1-2): the ban on knowingly renting to a covered person for a residence within 1,000 feet of the six places, and who is covered.
2. **LUDC 3.6.3.J.5 and 3.6.3.D** (`dc-231.pdf`, pages 3-29 to 3-31, on the page image): an accessory living area may not be rented separately, and a guest house may not be charged for.
3. **Ordinance No. 16, K(2) and C(1)** (`dc-290.pdf`), with **C.R.S. 18-18-406(3)(a)(II)(A)-(B)**: the owner's notarized authorization above 12 plants, the license above 24, and the state's 12-plant residential limit.
4. **Ordinance No. 13, 6(a), 2(e), 2(l), 2(n), 2(o)** (`dc-288.pdf`): control in apartment common areas and the presumption (this round's M1 and M2).
5. **RV 3.7.2.H, H.1.d and H.2.f** (`alert-140`): no rental of camping spaces and no charge, read with **OWTS 43.4.O.2.c** (`dc-222.pdf`): no occupying a unit without a permitted connection unless the county allows it in writing.

## Rule 80 reads (passages last edited, for Claude Code at sync)
- **This round:**
  - the dog body's "No dogs at large" bullet: the control parenthesis (M2, against 2(e) and 2(l)) and the presumption clause (M1, against 6(a))
  - the dog notes' round 3 sentence
  - the fire notes' drafting-call marker (n1)
- **Round 2, re-read by this round and found right** (no further edit):
  - the dog 2(n), 2(o) and 6(a) sentences and cautious course
  - the dog kennel sentence
  - the section 1 hunting-dog item and the 7A(a) clause
  - the grow 30-15-405 and 30-15-402 sentences
  - the short-term rental 2.4.6 sentence
  - the SVP title
  - the three citation lines (grow § A, short-term rental 2.4.6, dogs "Kennel")

## Code currency
No change from rounds 1 and 2. The LUDC rows rest on the posted PDF plus the May 27, 2026 notice and TA-26-03 (September 9, 2026), with no other text amendment in the Public Notices list. The OWTS, SVP, grow, fire and dog sources are as recorded. Recheck the Public Notices page and the Building Department page on the next pass.

## Apply script
`python3 -I /tmp/claude-1000/s/073765674145/scratchpad/am3/tools/apply-alamosa-county-r3.py [--dry-run] [--root DIR]`
- DIR defaults to `/home/tsteinbaugh/property-manager-landlord-app/lease-clause-library/local`.
- It finds rows by id and edits only the named fields in `local-clauses-CO.csv` (LF): 4 edits in 2 rows (2 body and 1 notes in the dog row, 1 notes in the fire row).
- This round has no citation edits. `citations-local-CO.csv` is checked (CRLF, no bare LF) and not written.
- It refuses: unrecognized arguments; old text not found exactly once in its field and in the raw row; edits to verification_status or last_checked; any other field changing on re-parse; a wrong field count; CRLF in the clauses file.
- It writes only after every edit has passed.
- Tested on a scratch copy of the live files:
  - All 4 edits applied.
  - Only the named fields changed, compared field by field against the live file: the dog row's bodyText and notes, and the fire row's notes. There were 659 rows before and after.
  - The clauses file stayed LF only, and the citations file stayed byte-identical.
  - `check-local.py` OK on the copy.
  - A second run refuses (old text gone), and `--bogus` refuses.
  - A dry run against the live files passes.
