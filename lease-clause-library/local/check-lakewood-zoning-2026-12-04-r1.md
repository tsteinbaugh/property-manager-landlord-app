# Independent check, round 1 (SOP rule 80): 9 Lakewood rows (Zoning Ordinance), 2026-12-04

Checker: a fresh agent that drafted none of the rows. Read only: no CSV edits, nothing fetched, no backend tests. Sources, all from disk:
- Lakewood Zoning Ordinance as saved 2026-12-04, `~/local-corpus-build/CO/lakewood/zoning-2026-12-04/` (article text files and `derived/` copies). Read whole for this round: 17.1.6, 17.1.6.1, 17.1.6.2, 17.1.11; 17.2.8.1-17.2.8.3; 17.2.12.1, 17.2.12.2; 17.2.13.2; 17.2.14.3(A); Table 17.4.1 (single-family, ADU, duplex, small animals, apiaries); 17.4.3.1 intro and (A)(1)-(11), (D)(1)-(3), (E)(1)-(14), (F)(1); 17.6.1.2, 17.6.6.1(A)-(I), 17.6.6.4(A)-(H); 17.8.1.2, 17.8.1.3, 17.8.6.1(A)-(H); 17.9.2 (Table 17.9.1), 17.9.2.2 intro, 17.9.4.2(A), (B), 17.9.5.1, 17.9.5.2 (Table 17.9.18); Article 12 whole (17.12.1.1-17.12.7); Article 14: Household, Habitable Space, Single Family Dwelling Unit, Dwelling Unit, Duplex, Multifamily, Development, Accessory Dwelling Unit, Sign, Residential Property Transition.
- Use-table cells re-checked independently with a scratch `pdftotext -bbox` dump (not the drafter's tool): Art. 4 p. 5 (header centres R-1-43 201 ... R-MH 372, M-N 397 ... C-L 567, L-I 596, LI-RD 623): ADU L in every column but R-MH and C-L; Duplex P in R-2, R-MF, M-N; Single-family P in R-1-43 to R-MF and M-N. p. 9: Animals, Small A in R-1-43 to R-1-9, L in R-1-6, R-2, M-N to M-R, blank elsewhere. p. 10: Apiaries P in R-1-43, L in R-1-18 to R-MF and M-N to LI-RD, **blank in R-MH** (finding 5).
- Municipal Code (Municode publication, Supp. No. 15), `code-2026-12-03/derived/reading-order-joined.txt`: 1.16.020(A), (A)(1), (A)(2); 5.55.010 (Owner, Primary Residence, the ADU sentence); 6.01.010 (Household Pet A, B); 6.05.015(A), (B); 6.08.020(A)-(D).
- 2026 C.R.S.: 29-20-111 (whole); 29-35-402(9), (18), (19), (20), (21); 29-35-403 (whole). Title 16 searched for any statute on registrants' housing: only 16-11.7-103(4)(g) (the management board's living-arrangement guidelines; no limit on local rules, none on landlords); the Ryals v. City of Englewood annotations are leads only and not used.
- The findings file, the decision log's Lakewood sections (whole-code check and rows of 2026-12-03 with rounds 1-3; "Lakewood: Zoning Ordinance rows drafted (2026-12-04)" with its open points; Claude Code's currency note closing the referendum point), the Fort Collins Land Use Code, Thornton and Arvada rounds; Lakewood's 14 VERIFIED rows; the parent rows `permitted-occupants`, `edu-no-sex-offender-occupancy-rule-co`, `edu-accessory-dwelling-unit-co`, `edu-no-single-family-zone-lease-limit-rule-co`, `pet-policy`, `landlord-maintenance`, `edu-total-price-disclosure-co`, `parking-vehicle-rules`; the 27 new citation rows and the old vehicle and animal rows (lines 535-538, 550-552, 1226-1252).
- An automated pass of every double-quoted passage (8 characters or more) in the 9 bodies against the zoning articles (both copies) and the Municipal Code (whitespace, quote marks, hyphens and dashes ignored): **24 of 24 match.**

**Result: 2 serious and 9 minor findings in 9 rows (12 text replacements, 18 notes replacements, 1 citation-note replacement, 2 citation rows added). Every row has at least a notes fix (finding 11); apart from that, `edu-household-definition-lakewood` and `edu-animal-noise-dog-license-lakewood` are OK in text.**

- **Quotes** match everywhere (above).
- **Each rule against its section:** the Household items 1-6 and the three-person floor; Single Family Dwelling Unit; Habitable Space; 17.1.6; 17.4.3.1(A)(1), (3), (4), (5)(b), (c), (6)(a), (e), (7)-(10); 17.2.12.2(A)(1)(a), (b); 17.12.1.2-17.12.1.5, 17.12.3(A)-(D), 17.2.8.3(A)-(C) (finding 3); 17.4.3.1(D)(1), (2)(a)(i)-(viii), (b)(i)-(vii), (3), (E)(1)-(14); 6.05.015(B); 17.6.6.1(A), (G), 17.6.6.4(D)-(F), 17.2.14.3(A)(1); 17.9.4.2(A) with Table 17.9.6, 17.2.13.2(A)(1); 17.8.6.1(C), (G), (H); 6.05.015(A), 6.01.010. Gaps: findings 1-10.
- **Penalties** come from the code's own sections: 17.1.11 (prosecution under the Municipal Code; each day after written notice to abate is a separate violation) with 1.16.020(A) (up to $2,650, CPI-adjusted each January 1 under (A)(1), up to 364 days, or both, never above a comparable state offense); 6.08.020(A) sends Title 6 to 1.16.020. 6.08.020(D)'s $50 minimum for dog-license violations isn't stated, but the dog-license paragraph puts that duty on the dog owner and states no penalty, so nothing is wrong. The household row rightly states no penalty.
- **State law against each city rule.** 29-20-111(3), (4) controls the Household caps on unrelated people, and the row says so without calling the city rule void (the per-room cap applies only to unrelated groups, so it is treated with the others, as in Wheat Ridge, Greeley and Thornton). The registrant limit is relationship-based only in its exception, so leaving 111(3)'s reach to the courts and following it is right (as in Jefferson County). The ADU permit rule is stated against 29-35-403(2)(b)(I), (II), (3)(g), (4) and 402(21)(a), with conditions kept; 403(1) is missing (finding 6). Nonconforming uses, animals, fences, signs and driveways: no state statute in point was found in the texts read. No row says local law overrides state law.
- **Titles and bodies:** no title names the jurisdiction. No research or team notes, process words, rule numbers or row ids in any title or body (machine search plus reading). The doubts read "is for the courts" with a cautious course (registrant limit; ADU parking and appearance; vacancy as discontinuance; fences under 17.6.1.2; the count for assistance animals); findings 1, 2, 4, 6 and 7 add five more.
- **Other Lakewood rows:** none is contradicted. The ADU short-term rental sentence matches `edu-short-term-rental-lakewood` (5.55.010(T), 5.55.090(B)); the vacancy pointer matches `edu-vacant-property-registration-lakewood` (more than 30 days); the household row's "health and safety" sentence fits the property maintenance row; the duck point (finding 7) brings the backyard row and the pet-limit row into line.
- **The short-term rental row's notes-only change:** the quoted "Dwelling Unit" definition matches Article 14 word for word; the body is unchanged and doesn't depend on it. It stays VERIFIED. (Its closing "independent check pending" line is old text that other VERIFIED Lakewood rows also carry, and it isn't from this change.)
- **Currency:** the rows rest on the pre-2025 text, which the referendum point (closed by Claude Code) supports. But each row's notes still say only that the result wasn't found (finding 11). The 7 ordinance-page citation notes ("result not on the pages read") and the 8 "election whose result wasn't read" notes are still accurate as to what was read, so they're left alone.
- **Citation rows** point at the right sections; two added (findings 7, 10) and one note widened (finding 6).

## The drafter's open points
1. **The referendum:** closed by Claude Code (the older code is in force); only the notes need updating (finding 11).
2. **"or their designee" and 403(2)(b)(I):** settled. (A)(4) still needs an owner occupant: the designee receives the permit for that owner and doesn't replace the occupancy condition. Who may file is 17.2.12.2(A)(1) (all owners, or a tenant with written consent). Asking that the owner occupy the parcel when the permit issues is within 403(2)(b)(I)'s showing of residence at application. It goes further only for a unit built at the same time as a new primary dwelling, which the city rule doesn't exempt. The row says exactly that. Nothing in Article 4 asks for occupancy after issue. Separately, 403(1) isn't stated (finding 6).
3. **Animal permits and 17.2.12 review:** settled for the permit uses. 17.2.12.1 says "Review required for any limited or accessory use identified in Article 4 ... shall follow the process described in this section". Hens, ducks, drakes, dwarf goats and apiaries are limited uses for which 17.4.3.1(D)(2)(a)(i), (b)(i) and (E)(1) require a city permit, and that permit is the review the use requires, so the written-consent rule applies. The accessory small animals in R-1-43 to R-1-9 need no permit, and the consent sentence is tied to the permits, so it doesn't overreach. No change.
4. **Article 6 and Article 8 for existing homes:** settled, and the different treatment is right. Both applicability sections (17.6.1.2, 17.8.1.2) say "any addition or new construction except ... as identified in this Article". 17.8.6.1 applies to "all single-family and duplex residential lots", which are things that already exist, and (H) speaks to an owner after a notice of violation, so it reaches existing lots and the vehicles row may state it plainly (finding 8 only drops "in a residential zone"). 17.6.6.1 and 17.6.6.4 apply to "all residential development", and Article 14 defines "Development" as activities (placement, construction, erection, reconstruction, alteration). So whether (G)'s upkeep duty reaches a fence where no work is going on is a fair doubt for the courts. (A) is about work ("erected including replacement and repair"), but its size test is misread (finding 2).
5. **A unit empty between tenants:** not settleable from the text. "Discontinued" isn't defined (Article 14), and "regardless of any intent to resume operations" leaves vacancy for the courts; the row's cautious course is right. Fort Collins' 24-month rule wasn't drafted, and if it is, the same approach fits. A related gap is fixed in finding 1: rebuilding after damage.
6. **"Household" and duplexes or apartments:** "household" is used only in the Single Family Dwelling Unit definition (whole-text search: elsewhere only garage sales and the goats' "household pets"). Duplex, Multifamily and Dwelling Unit don't use it. The registrant row doesn't say that, so it reads wider than the text without a doubt stated (finding 4). The household row needs nothing, since it tells the landlord the caps aren't a reason to act.
7. **The short-term rental row:** stays VERIFIED (above).

## FINDINGS

### edu-nonconforming-use-lakewood: SERIOUS (the 18-month rebuilding rule is for buildings and is listed as if it protected the use)

Source: 17.12.2.1(C)(1) and 17.12.2.2(C)(1) begin "A nonconforming principal building or structure that is damaged or destroyed by fire or any other natural disaster may be restored" and let the work start within 18 months. 17.12.3(B), for uses, ends a nonconforming use "discontinued for a period of 180 days or more, regardless of any intent to resume operations", and the building sections don't change that. The row lists the 18-month rule among the limits on a nonconforming use and doesn't say this. A landlord whose nonconforming duplex burns could wait well past 180 days, trusting the 18 months, and lose the use. Whether a use stopped by damage is "discontinued" isn't settled by the text, so it is stated as for the courts, with the cautious course that 17.12.3(B) itself offers (the Director's extension).

Replace:
> begins within 18 months (sections 17.12.2.1(C)(1), 17.12.2.2(C)(1)).
with:
> begins within 18 months (sections 17.12.2.1(C)(1), 17.12.2.2(C)(1)). That rule is about the building: it doesn't say the use may go on that long, and whether a use stopped by the damage ends after 180 days is for the courts.

Replace:
> don't let the unit stand empty for anywhere near 180 days, and ask the city's planning staff before a long vacancy or renovation.
with:
> don't let the unit stand empty for anywhere near 180 days, and ask the city's planning staff before a long vacancy or renovation. After a fire or other damage, start the work and ask the Director for an extension (section 17.12.3(B)) well before 180 days pass.

Replace:
> 17.12.4 nonconforming fences and 17.12.2's expansion rules not stated (construction).
with:
> 17.12.4 nonconforming fences and 17.12.2's expansion rules not stated (construction). Round 1 check: 17.12.2.1(C)(1) and 17.12.2.2(C)(1) are building rules ('A nonconforming principal building or structure'); they don't lift 17.12.3(B)'s 180 days for a use, so the body says so, with the cautious course (start work and seek the 17.12.3(B) extension within 180 days).

### edu-fence-repair-lakewood: SERIOUS (the permit exemption is measured on the fence, not on the part repaired)

Source, 17.6.6.1(A): "No fence, wall, trellis, pergola, or arbor shall be erected including replacement and repair without a fence and/or building permit unless these structures are less than 8 feet long and 6 feet high." "These structures" are the fence, wall, trellis, pergola or arbor. The exemption turns on the size of the structure, not on how much of it is repaired. The row's cautious course ("get a permit before replacing or repairing 8 feet or more of fence, or a fence 6 feet high or more") and its title ("for Larger Repairs") tell a landlord that a short repair to a long fence needs no permit. That is narrower than the section and could lead to an unpermitted repair. Whether the code really means every small repair of a long fence is a fair doubt, so it is stated as for the courts, and the cautious course follows the words.

Replace:
> and Get a Permit for Larger Repairs
with:
> and Get a Permit Before Repairing One

Replace:
> and get a permit before replacing or repairing 8 feet or more of fence, or a fence 6 feet high or more.
with:
> and get a fence or building permit before replacing or repairing any fence or wall unless the whole structure is less than 8 feet long and less than 6 feet high. Whether the size limits count the whole fence or only the part being repaired is for the courts.

Replace:
> Permit sentence: the exemption needs both 'less than 8 feet long and 6 feet high', so a permit is needed at 8 feet long or 6 feet high or more; the cautious-course sentence says so.
with:
> Permit sentence: the exemption needs both 'less than 8 feet long and 6 feet high', so a permit is needed at 8 feet long or 6 feet high or more. Round 1 check: 'these structures' are the fence, wall, trellis, pergola or arbor, not the part repaired, so the cautious course measures the whole structure, the reading for a small repair is stated as for the courts, and the title changed. Article 14 defines 'Development' as activities, so 17.6.6.1's 'all residential development' against 17.6.1.2 stays for the courts for (G).

### edu-nonconforming-use-lakewood: MINOR (the revocation hearing has notice and two grounds the row leaves out)

Source, 17.2.8.3(C): if the violation isn't fixed in 14 days "the Director shall schedule an administrative hearing", with "at least 14 days' written notice", and "shall order the nonconforming use to terminate and/or may initiate legal action ... if the Director determines that the continuation of the use without correction of the violation creates an increased risk to public health or safety or creates increased adverse impacts to adjacent properties." The row's "may then hold a hearing and order the use to end" drops the notice and the two grounds, so it reads wider than the section.

Replace:
> and may then hold a hearing and order the use to end, with an appeal to the Planning Commission (section 17.2.8.3).
with:
> then holds a hearing, with at least 14 days' written notice of it, and may order the use to end, or take legal action to end it, if continuing it without the correction increases the risk to public health or safety or the harm to neighboring properties, with an appeal to the Planning Commission (section 17.2.8.3).

Replace:
> Article 2 17.2.8.3 read (A)-(D) ((E) onward, the Planning Commission's decision, not stated).
with:
> Article 2 17.2.8.3 read (A)-(D) ((E) onward, the Planning Commission's decision, not stated). Round 1 check: (C)'s 14 days' notice of the hearing and its two grounds for ending the use added.

### edu-registered-offenders-lakewood: MINOR (the limit reaches "household", used only for single-family homes; the row doesn't say so)

Source: Article 14 uses "household" operatively only in "Single Family Dwelling Unit: One dwelling unit for one household in one structure"; "Duplex: Two dwelling units in one structure", "Multifamily" and "Dwelling Unit" don't use it. The row quotes the single-family definition but gives the limit for any "home shared by people who aren't the registrant's immediate family", with no word on duplexes or apartments. Stated as for the courts, with the cautious course the row already takes for 29-20-111.

Replace:
> No property may be used or occupied except in conformity with the ordinance (section 17.1.6).
with:
> No property may be used or occupied except in conformity with the ordinance (section 17.1.6). The ordinance uses the household definition for single-family homes; whether the limit reaches a unit in a duplex or apartment building is for the courts, and the cautious course is to follow it there too.

Replace:
> the row says 'household' as the ordinance does.
with:
> the row says 'household' as the ordinance does. Round 1 check: the body now says the definition is used for single-family homes and that its reach to duplex and apartment units is for the courts (cautious: follow it).

### edu-backyard-animals-permit-lakewood: MINOR (beehives aren't allowed in R-MH)

Source: Table 17.4.1, Apiaries row (Art. 4 p. 10, word boxes): P at R-1-43; L at R-1-18, R-1-12, R-1-9, R-1-6, R-2, R-MF and M-N through LI-RD; no symbol at the R-MH column (x 372), so prohibited ("[blank] = Prohibited"). The row says "every district but R-1-43", and its notes say "L in every other district".

Replace:
> (every district but R-1-43, where they are permitted)
with:
> (every district but R-1-43, where they are permitted, and R-MH, where they aren't allowed)

Replace:
> 'Apiaries' (p. 10, word boxes) P in R-1-43, L in every other district.
with:
> 'Apiaries' (p. 10, word boxes) P in R-1-43, blank in R-MH, L in every other district (round 1 check: the R-MH cell is empty at x 372).

### edu-accessory-dwelling-lakewood: MINOR (29-35-403(1) isn't stated, and the city ties an ADU to a nonresidential use in M-N, where single-family homes are permitted)

Source: C.R.S. 29-35-403(1): "a subject jurisdiction shall allow, subject to an administrative approval process, one accessory dwelling unit as an accessory use to a single-unit detached dwelling in any part of the subject jurisdiction where the jurisdiction allows single-unit detached dwellings." Table 17.4.1 (word boxes, Art. 4 p. 5) permits a single-family dwelling unit in R-1-43 to R-MF and in M-N. 17.4.3.1(A)(8)-(10) say that in a non-residential district, an ADU must be in the same building as a nonresidential use and "associated with and directly support" it. The row states 403(2) and (3)(g) but not (1), so a landlord in M-N can't see the state rule that may let them add a unit. M-N is a mixed-use district, and whether (A)(8)-(10) fit 403(1) there is for the courts.

Replace:
> The same law limits parking requirements and restrictive design or dimension standards for accessory dwelling units (C.R.S. 29-35-403(2)(a), (c)); whether the city's parking and appearance rules fit within those limits is for the courts.
with:
> The same law requires a subject jurisdiction to allow one accessory dwelling unit, through an administrative approval, as an accessory use to a single-unit detached home anywhere it allows those homes (C.R.S. 29-35-403(1)), and it limits parking requirements and restrictive design or dimension standards for accessory dwelling units (C.R.S. 29-35-403(2)(a), (c)). Single-family homes are permitted in the M-N district, where the city's rules for districts other than residential ones tie a unit to a nonresidential use; whether those rules, and the city's parking and appearance rules, fit within the state limits is for the courts.

Replace:
> 'appears to be one': Lakewood's population
with:
> Round 1 check: Table 17.4.1 permits a single-family dwelling unit in M-N (word boxes, Art. 4 p. 5: P in R-1-43 to R-MF and M-N), where (A)(8)-(10) tie an ADU to a nonresidential use; 403(1) stated, the fit for the courts. 'appears to be one': Lakewood's population

In `citations-local-CO.csv`, in `notes`, replace:
> short-term rental rules kept ((3)(g)).
with:
> short-term rental rules kept ((3)(g)); one ADU allowed by administrative approval wherever single-unit detached homes are allowed ((1)).

### edu-backyard-animals-permit-lakewood: MINOR (the pet count names the duck; whether permitted ducks count is unstated)

Source: 6.05.015(A): "It is unlawful to keep more than a total of five regulated species of household pets per residence; however the total cannot exceed three animals of the same species." 6.01.010, Household Pet A: "Regulated species of household pets means any species of animal commonly kept as a pet within households, and which are more than four months of age, such as a dog, cat, rabbit, duck, pot belly pig ... and ferret". The zoning permit allows "six ducks or 5 ducks and one drake" (17.4.3.1(D)(2)(a)(ii)), but only dwarf goats are expressly counted (6.05.015(B)). The row says goats count and says nothing about ducks. The pet-limit row lists the duck as a counted pet. So the two rows read differently, and a landlord could allow six ducks plus other pets without knowing.

Replace:
> Dwarf goats count toward the city's limit of five household pets (Municipal Code section 6.05.015(B); see the entry on pet limits and animal noise).
with:
> Dwarf goats count toward the city's limit of five household pets (Municipal Code section 6.05.015(B); see the entry on pet limits and animal noise). That limit also names the duck as a household pet and allows no more than three of a species (sections 6.05.015(A), 6.01.010); whether ducks kept under a permit count toward it, as goats expressly do, is for the courts, and the cautious course is to count them.

Replace:
> L.M.C. 6.05.015(B) (Supp. No. 15) read whole.
with:
> L.M.C. 6.05.015(B) (Supp. No. 15) read whole. Round 1 check: 6.05.015(A) (five regulated household pets, three of a species) and 6.01.010 (Household Pet A names the duck) read; whether permitted ducks count is for the courts (cautious: count them); citation row added.

In `citations-local-CO.csv`, add:
> edu-backyard-animals-permit-lakewood,LANDLORD_EDUCATION,0843000,"Lakewood Municipal Code §§ 6.05.015(A), 6.01.010 (Household Pet)",READ,NEEDS_REVIEW,,2026-12-04,,"Read 2026-12-04 (Municode publication PDF of the Municipal Code, Supp. No. 15, through Ord. No. O-2026-16; reading-order text). Five regulated household pets per residence, at most three of a species; the duck is named as a regulated household pet; whether ducks kept under a zoning permit count is for the courts. Added 2026-12-04 (round 1 check)."

### edu-backyard-animals-permit-lakewood: MINOR (the large-lot districts allow a fenced area as well as hutches and coops)

Source, 17.4.3.1(D)(1): rabbits and chinchillas "shall be in a fenced area or private rabbit and chinchilla hutches"; poultry "shall be kept in an enclosure or in a fenced area. The fence shall be a minimum of four feet in height"; pigeons "in a fenced area or private pigeon coops". The setbacks apply to hutches and coops. The row says the animals are kept "in hutches or coops", which is narrower than the section.

Replace:
> rabbits, chinchillas, poultry and pigeons are an accessory use, in hutches or coops with set space for each animal, set back 15 feet from the side and rear lot lines and behind the front of the house
with:
> rabbits, chinchillas, poultry and pigeons are an accessory use, kept in a fenced area (for poultry, an enclosure or a fence at least 4 feet high) or in hutches or coops with set space for each animal, the hutches and coops set back 15 feet from the side and rear lot lines and behind the front of the house

### edu-vehicles-parking-lakewood: MINOR ("in a residential zone" narrows 17.8.6.1(C), (G), (H))

Source, 17.8.6.1: "The following standards shall apply to all single-family and duplex residential lots". Only (A) is limited to "single-family and duplex residential (R) zoned lots". (C), (G) and (H), the subsections the row states, apply to every single-family and duplex lot (for example a single-family home in M-N, where Table 17.4.1 permits one). Drafter's open point 4 is settled above: the sentence may be stated plainly.

Replace:
> On a single-family or duplex lot in a residential zone, driveways
with:
> On a single-family or duplex lot, driveways

Replace:
> stated as 17.8.6.1 reads (a reading point for the checks).
with:
> stated as 17.8.6.1 reads. Round 1 check: 17.8.1.2 excepts what is 'identified in this Article', and 17.8.6.1 names 'all single-family and duplex residential lots' (not development), so it reaches existing lots; only (A) is limited to R-zoned lots, so 'in a residential zone' was dropped from the sentence on (C), (G), (H).

### edu-for-rent-signs-lakewood: MINOR (a transition sign may not be lit)

Source: 17.9.5.2, Table 17.9.18 (Lighting by Sign Type), "Residential Temporary Signs: Residential Transition: None". The row lists the sign's standards but not this one, which a landlord adding a lit "for rent" sign would need.

Replace:
> - At least 2 feet from sidewalks, and outside the public right-of-way, sight triangles, the clear zone and easements.
with:
> - At least 2 feet from sidewalks, and outside the public right-of-way, sight triangles, the clear zone and easements. No lighting (section 17.9.5.2, Table 17.9.18).

Replace:
> 17.9.2.2's general conditions on exempt signs (no interference with traffic or public safety) not stated.
with:
> 17.9.2.2's general conditions on exempt signs (no interference with traffic or public safety) not stated. Round 1 check: 17.9.5.2's Table 17.9.18 allows no illumination for residential transition signs; added, with a citation row.

In `citations-local-CO.csv`, add:
> edu-for-rent-signs-lakewood,LANDLORD_EDUCATION,0843000,Lakewood Zoning Ordinance § 17.9.5.2 (Table 17.9.18: Lighting by Sign Type),READ,NEEDS_REVIEW,,2026-12-04,,"Read 2026-12-04 (Lakewood Zoning Ordinance as posted on lakewoodco.gov, saved 2026-12-04, zoning-2026-12-04/). Article 9 'May 8, 2023'. Residential Transition signs: permitted illumination 'None'. Added 2026-12-04 (round 1 check)."

### All 9 rows: MINOR (notes still say the referendum result wasn't found)

Claude Code closed the April 7, 2026 referendum point after drafting (decision log, "Currency, settled by Claude Code (2026-12-04)"): the city's result pages answer 404, secondary reports (leads only) say voters repealed all four ordinances, and the official evidence is O-2026-34's R-1-43 rezoning and the posted 2016-2024 articles. Each row's notes still say only that the result wasn't found. The same sentence, once in each row:

### edu-household-definition-lakewood

Replace:
> The election result wasn't found on the city's pages read (results are on Jefferson County's site, not fetched).
with:
> The city's result pages now answer 404; secondary reports (leads only) say voters repealed all four ordinances on April 7, 2026, and Claude Code closed the point on the official evidence that follows (decision log, 2026-12-04).

### edu-registered-offenders-lakewood

Replace:
> The election result wasn't found on the city's pages read (results are on Jefferson County's site, not fetched).
with:
> The city's result pages now answer 404; secondary reports (leads only) say voters repealed all four ordinances on April 7, 2026, and Claude Code closed the point on the official evidence that follows (decision log, 2026-12-04).

### edu-accessory-dwelling-lakewood

Replace:
> The election result wasn't found on the city's pages read (results are on Jefferson County's site, not fetched).
with:
> The city's result pages now answer 404; secondary reports (leads only) say voters repealed all four ordinances on April 7, 2026, and Claude Code closed the point on the official evidence that follows (decision log, 2026-12-04).

### edu-nonconforming-use-lakewood

Replace:
> The election result wasn't found on the city's pages read (results are on Jefferson County's site, not fetched).
with:
> The city's result pages now answer 404; secondary reports (leads only) say voters repealed all four ordinances on April 7, 2026, and Claude Code closed the point on the official evidence that follows (decision log, 2026-12-04).

### edu-backyard-animals-permit-lakewood

Replace:
> The election result wasn't found on the city's pages read (results are on Jefferson County's site, not fetched).
with:
> The city's result pages now answer 404; secondary reports (leads only) say voters repealed all four ordinances on April 7, 2026, and Claude Code closed the point on the official evidence that follows (decision log, 2026-12-04).

### edu-fence-repair-lakewood

Replace:
> The election result wasn't found on the city's pages read (results are on Jefferson County's site, not fetched).
with:
> The city's result pages now answer 404; secondary reports (leads only) say voters repealed all four ordinances on April 7, 2026, and Claude Code closed the point on the official evidence that follows (decision log, 2026-12-04).

### edu-for-rent-signs-lakewood

Replace:
> The election result wasn't found on the city's pages read (results are on Jefferson County's site, not fetched).
with:
> The city's result pages now answer 404; secondary reports (leads only) say voters repealed all four ordinances on April 7, 2026, and Claude Code closed the point on the official evidence that follows (decision log, 2026-12-04).

### edu-vehicles-parking-lakewood

Replace:
> The election result wasn't found on the city's pages read (results are on Jefferson County's site, not fetched).
with:
> The city's result pages now answer 404; secondary reports (leads only) say voters repealed all four ordinances on April 7, 2026, and Claude Code closed the point on the official evidence that follows (decision log, 2026-12-04).

### edu-animal-noise-dog-license-lakewood

Replace:
> The election result wasn't found on the city's pages read (results are on Jefferson County's site, not fetched).
with:
> The city's result pages now answer 404; secondary reports (leads only) say voters repealed all four ordinances on April 7, 2026, and Claude Code closed the point on the official evidence that follows (decision log, 2026-12-04).

## Noted, no fix
- **Household item 4 (one person per habitable room)** looks like a health and safety measure but applies only to unrelated groups, so treating it with items 3 and 5 under 29-20-111(3) is right.
- **The ADU row's "or in requiring more than a showing that you live on the parcel when you apply"** describes no current city rule (Article 4 has none beyond (A)(4)). It is guidance for the state limit and is accurate.
- **The sign permit sentence** ("A tenant ... can apply only with the owner's written consent; the owner or a sign contractor registered with the city may also apply") matches 17.2.13.2(A)(1)(a)-(c). "the owner" stands for the code's "All owners of all real property", as in the other rows.
- **"Five Pets per Home"** (title) follows 6.05.015(A)'s count of regulated household pets; the body says which animals aren't counted.
