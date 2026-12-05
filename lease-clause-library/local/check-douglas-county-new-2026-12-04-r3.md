# Independent check, round 3 (SOP rule 80, the last): 2 Douglas County rows (home marijuana growing, short-term rentals), 2026-12-04

Checker: a fresh agent that drafted neither row and didn't run rounds 1 or 2. Read only: no CSV edits, nothing fetched, no backend tests. Sources, all from disk:
- Douglas County Ordinance O-016-002, whole (`~/local-corpus-build/CO/douglas-county/derived/ordinance-o-016-002.ocr.txt`, recitals through the certificate): § I, II (a-d), III.a, III.b.1-9, III.c-g, IV-XI. **Pages 3 and 4 checked against the page images** (`ord/ordinance-o-016-002.pdf`, rendered at 80 dpi): III.b.1-9, c, d (with the flash-point definition), e.1-3, f, g, IV, V, VI, VII and VIII's first sentence all match the OCR's words; the OCR drops only the letters c, d, e and item e.2's number.
- Douglas County Ordinance O-023-003, whole (`derived/o-223-003-an-ordinance-regulating-short-term-rentals.ocr.txt`, 14 pp.): § I-XIII. **Pages 2 and 12 checked against the page images** (§ II definitions: Dwelling, Lease, Lessee, Licensee, Owner, Local Responsible Agent, Lodging Unit "any Dwelling, but not a portion thereof", Short-Term Rental, Short-Term Rental Property; § XI.D-G, XII, XIII), matching. Pages 3 and 9 were rendered; their OCR text (III.A-D, V.T, VI.A) is clean and matches rounds 1-2's image comparison.
- Zoning Resolution transcripts, `zoning-resolution-chrome-2026-12-04/READ.txt` (searches "short-term rental" and "marijuana"; 1-3602 AGRICULTURE and AGRICULTURAL PRODUCTS; the adopting resolution naming O-23-001 as massage facility licensing).
- 2026 C.R.S.: 18-18-406(3)(a)(I)-(V) and (3)(b)(I)-(II) whole; 25-1.5-106(8.5)(a), (a.5), (b.5), (8.6)(a)(I)-(I.6) and (13.5); 30-15-401(1)(s)(I)-(V) and (s.5)(I)-(IV); 30-15-402 whole (with its source note: (1) amended by HB 26-1239, effective August 12, 2026); 30-11-101(2). 38-12-301 isn't touched by either row (no rent figure or rent limit), so it wasn't needed.
- Rounds 1 and 2 (both applied), the earlier round 3 report `check-douglas-county-new-2026-12-03-r3.md` (clean, before the 2026-12-04 notes change), the decision log's Douglas County sections (scans read, rows drafted, rounds 1-3, "Zoning Resolution read in Chrome (2026-12-04)"), `douglas-county-scans-read-2026-12-03.md`, the parent rows `edu-cannabis-co` and `no-sublet-assign` in `lease-clause-library/lease-clauses.csv`, the sibling short-term rental and home-grow titles in other places, the snow row (`edu-sidewalk-snow-douglas-county`), and citation rows 105-112. Douglas County has no VERIFIED rows yet; its three rows are all NEEDS_REVIEW.
- The marijuana row's one direct quote (§ III.g) was compared word for word with the page image: it matches. The STR row quotes nothing directly. Titles and bodies carry no process words, rule numbers, row ids or team notes; neither title names the jurisdiction.

**Result: 0 serious and 4 minor findings in 2 rows (2 text replacements, 2 notes replacements, 1 citation-note replacement). No new citation rows.**

- **Rounds 1 and 2 hold, and none added an error.**
  - Round 1: the STR row's tenant sentence is limited to the whole home (§ II "any Dwelling, but not a portion thereof"); the outside-locks sentence is limited to adult personal-use grows, matching 18-18-406(3)(b)(II) (section 16) as against (b)(I) (section 14); the notes read the recital's "29-1.5-106(13.5)" as a slip for 25-1.5-106(13.5), whose words the recital repeats.
  - Round 2: "a tenant can't get a license" rests on § III.D, with III.A's "permit the leasing or advertising" stated as "can put you in violation", and the wider question (whether the ordinance reaches a tenant's own short-term subletting, given III.A binds the Owner, 30-15-401(1)(s)(I) reaches an owner or owner's agent, and § I excludes properties under long-term leases) left in notes for the courts; the agent's lessee bar is cited to sections II and IV.C; the marijuana location sentence now reads III.b.1's two places correctly.
  - The 2026-12-04 notes addition (Zoning Resolution read in Chrome) matches READ.txt: no zoning rule on short-term rental of a dwelling, no home-grow rule, marijuana only excluded from the two agriculture definitions citing R-010-108 and O-012-003. It left one stale parenthetical in the STR notes (finding 3).
- **Each rule against its section (marijuana row):** § I (unincorporated territory; any person, patients, caregivers and personal-use growers); § II.c (one primary residence); III.a (accessory use at the grower's primary residence, own use, or a caregiver for a patient); III.b.1-9 (home or accessory structure; contiguous 1,000 cubic feet; accessory structure only on one acre or more; one structure per lot; no common areas; fully enclosed and locked, grower-only access; building and fire codes; no non-accessory nonresidential buildings; never outdoors); III.c (12 plants, any stage, at a primary residence); III.d (no compressed flammable gas or flammable liquid, which includes all alcohol and ethanol); III.e.1-3 and f (not perceptible; odor from adjoining lot, right-of-way or building unit); III.g (quoted); IV (Sheriff); V and VI ($1,000 per violation, each day separate, $10 surcharge; penalty assessment $1,000 plus $10); VIII (cumulative remedies). All match.
- **Each rule against its section (STR row):** § I (all zone districts in unincorporated territory; the PD rule; the long-term lease and 14-day, not-regularly-advertised exclusions); § II; III.A, C, D; IV.B.1, 3; IV.C.3, 4; V.A, B, D, E.1, 4-6, 8, 10, 11, G, H.1-2, M, N, O, P, R, T; VI.A.2; VII.A, B (with the one-year bar on the property and on new licenses for other units); XI.A, D, E, F, G. All match, except the agent point (finding 2). The "include" before the standards list keeps the omitted items (V.E.2, 3, 7, 9; V.F; V.I-L; V.S) from reading as left out of the law.
- **Penalties** come from the ordinances' own sections and 30-15-402: O-016-002 §§ V, VI (with VIII); O-023-003 §§ VII, XI.D-G. Both schedules are within 30-15-402(1)'s $1,000 cap per violation, which allows a graduated schedule with penalty assessment, and (2)(a)'s $10 surcharge.
- **State law against each county rule:** 18-18-406(3)(a)(II)(A)'s twelve-plant limit (knowingly grow or knowingly allow) is stated correctly; its (II)(B) exception needs a local law expressly permitting more, and 25-1.5-106(8.5)(a.5)(I)(A) and (8.6)(a)(I.5)(A)'s 24-plant exceptions need a jurisdiction that doesn't limit plants on residential property; Douglas County caps at 12, so none applies, and (3)(b)(I) covers only "lawful" medical cultivation, which here is within 12. (3)(b)(II)(B)'s outside-locks rule is stated with its limits, and the county rule is rightly called stricter. 25-1.5-106(13.5) preserves county power to regulate growing. 30-15-401(1)(s)(I) and (s.5)(III) ("less than thirty days") match the ordinance's definition and its owner-only license. The landlord's right to ban growing (`edu-cannabis-co`) is kept by pointer, and `no-sublet-assign` does bar short-term rental programs ("any short-term rental program such as Airbnb, VRBO, or similar service"). No sentence says local law overrides state law, and no "Exception due to local rule" flag is needed (neither parent states a silence these rules touch).
- **Doubts** in notes read "is for the courts" (the offense class of an ordinance whose recitals cite non-part-4 authority; whether the STR ordinance reaches a tenant's own subletting), each with a cautious course in the body ("can put you in violation"; the fine stated as the ordinance gives it).
- **Citation rows** 107-112 point at the right sections and cover every source each body cites (O-016-002; 18-18-406(3)(a)(II), (3)(b)(II); 30-15-402(1), (2)(a); O-023-003; 30-15-401(1)(s), (s.5)). Effective dates 2016-08-09 and 2023-07-11 match the certificates and § XI / § XIII. The O-023-003 citation note's "III.A, III.D lessees can't be licensed" reads as if III.A were the lessee bar; its fix is under the second finding.
- **Notes** record rounds 1 and 2 in both rows. The marijuana row's round 2 line names only the STR sources, not the O-016-002 section its own change rests on (finding 4).

## FINDINGS

### edu-short-term-rental-douglas-county: MINOR (title wider than the ordinance, which reaches only a whole home)

Source, O-023-003 § II: "\"Lodging Unit\" means any Dwelling, but not a portion thereof, that is available for Short-Term Rental"; "\"Short-Term Rental\" means the rental of a Lodging Unit for a term of less than thirty (30) consecutive days." Round 1 narrowed the body to the whole home, and the notes say renting a room for short stays isn't covered, but the title still says every stay under 30 days needs the license. Jefferson County's VERIFIED sibling uses "Short-Term Rentals Need a County License Only the Owner Can Hold".

Replace:
> Stays Under 30 Days Need a County License Only the Owner Can Hold
with:
> Renting a Whole Home for Under 30 Days Needs a County License Only the Owner Can Hold

### edu-short-term-rental-douglas-county: MINOR (the owner may be the local responsible agent; the row reads as if a third party is needed)

Source, O-023-003 § IV.C.1: "As a condition of receiving a Short-Term Rental Property license, the Owner shall appoint a Local Responsible Agent ... c. The Owner may appoint themselves as the Local Responsible Agent." § II bars only a lessee. The row says "a local responsible agent, who can't be a lessee of the property", which a landlord may read as requiring a hired agent.

Replace:
> a local responsible agent, who can't be a lessee of the property,
with:
> a local responsible agent, who may be you but can't be a lessee of the property,

In `citations-local-CO.csv`, in `notes`, replace:
> II licensee is the owner of record; III.A, III.D lessees can't be licensed;
with:
> II licensee is the owner of record; III.A owner needs the license and may not permit unlicensed leasing or advertising; III.D lessees can't be licensed; IV.C.1.c owner may be the local responsible agent;

### edu-short-term-rental-douglas-county: MINOR (stale notes: the Zoning Resolution has now been read)

Source, `zoning-resolution-chrome-2026-12-04/READ.txt` item 3: the site search for "short-term rental" finds "No zoning rule on short-term rental of a dwelling." The notes still say the zoning resolution is unsaved and "may be" a rule on renting a room, contradicting the 2026-12-04 sentence later in the same notes.

Replace:
> renting a room for short stays is not covered by it (the zoning resolution, unsaved, may be), and the row says 'whole home' without more.
with:
> renting a room for short stays is not covered by it (the Zoning Resolution, read 2026-12-04, has no short-term rental rule for a dwelling), and the row says 'whole home' without more. Round 3 check: the title now says 'a Whole Home' to match, and IV.C.1.c (the owner may be the agent) is stated.

### edu-home-marijuana-grow-douglas-county: MINOR (round 2's line in this row names only the STR sources)

Source, O-016-002 § III.b.1: "Marijuana may only be grown, cultivated, or processed in a primary residence where residential use is the primary use of the structure or in an accessory structure to the primary residence on the same property." Round 2 changed this row's location sentence on that section, but the notes record round 2 as applied "after reading C.R.S. 30-15-401(1)(s) and O-023-003 sections I-IV", which are the STR row's sources.

Replace:
> Round 2 (check-douglas-county-new-2026-12-03-r2.md) applied 2026-12-03 by Claude Code after reading C.R.S. 30-15-401(1)(s) and O-023-003 sections I-IV.
with:
> Round 2 (check-douglas-county-new-2026-12-03-r2.md) applied 2026-12-03 by Claude Code after reading C.R.S. 30-15-401(1)(s) and O-023-003 sections I-IV; its change in this row (the location sentence: the home, where the building's main use is residential, or an accessory structure to it on the same property) rests on O-016-002 section III.b.1, and the round 3 check (2026-12-04) found it matches III.b.1 on the page image.

## Noted, no fix
- **"Class 2 petty offense" stated as a civil infraction** (marijuana row): O-016-002 § V names 30-15-402(1), which now makes a violation of a part 4 county ordinance a civil infraction; the recitals also cite 30-11-101(2), under which a violation "would be a class 2 petty offense". The fine and surcharge are the same either way, and the notes leave the class for the courts. The snow row states its penalty the same way, so the two read alike. No change.
- **Flammable liquid** (III.d) is defined as a flash point below 100°F, "and includes all forms of alcohol and ethanol". The row gives only the alcohol part; that's narrower in wording but nothing it says is untrue, and "flammable liquid" carries its plain meaning. No change.
- **O-016-002 § VI's court costs** when penalty assessment isn't used, and **V.E.5's "or higher"** extinguisher ratings, aren't stated. Neither changes what a landlord must do. No change.
- **Two round 3 reports.** `check-douglas-county-new-2026-12-03-r3.md` (clean, committed a7e8152) predates the 2026-12-04 notes change; this report is the round 3 on the current rows. Neither row's notes record a round 3 yet; whoever applies this report adds one line for it.
- **Both rows' notes still say "independent check pending (at most 3 rounds)"** before the round lines. It reads as history with the round lines after it; it can be dropped when the rows are closed.

## Spot-check: five high-stakes rules
1. **A tenant needs the property owner's written, notarized permission before growing, and the owner must sign it** (`edu-home-marijuana-grow-douglas-county`): O-016-002 §§ I, II (with the incorporated state definitions), III.a, III.g (page 4 image), V, VI; C.R.S. 25-1.5-106(13.5); 30-11-101(2).
2. **Twelve plants at most per primary residence, county and state** (`edu-home-marijuana-grow-douglas-county`): O-016-002 § II.c, III.c (page 3 image); C.R.S. 18-18-406(3)(a)(II)(A), (B), (3)(b)(I), (II); 25-1.5-106(8.5)(a.5)(I), (8.6)(a)(I.5).
3. **Only the owner of record can hold a short-term rental license, and permitting unlicensed leasing or advertising is unlawful** (`edu-short-term-rental-douglas-county`): O-023-003 § II (Licensee, Owner, Lessee, Local Responsible Agent; page 2 image), III.A, III.C, III.D, IV.A.4, IV.C.1, V.R, XI.A; C.R.S. 30-15-401(1)(s)(I), (s.5)(II), (III).
4. **Ordinary leases of more than 30 days are outside the STR ordinance, and a short-term lease can't overlap any other lease** (`edu-short-term-rental-douglas-county`): O-023-003 § I (exclusions and the PD rule), II (Lodging Unit, Short-Term Rental, Short-Term Rental Property, Lease), V (lead-in), V.T, VI.A.2.
5. **The owner or occupant must clear the public sidewalk within 24 hours, and the county may clear it and assess the whole cost against the property; fine up to $50** (`edu-sidewalk-snow-douglas-county`): O-007-003 sections 1-7 whole; C.R.S. 30-15-401(1)(n); 30-15-402(1), (2)(a); O-996-003 (the fine-increase ordinance, which names only six other ordinances).
