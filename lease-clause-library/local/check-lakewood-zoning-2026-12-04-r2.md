# Independent check, round 2 (SOP rule 80): 9 Lakewood rows (Zoning Ordinance), 2026-12-04

Checker: a fresh agent that drafted none of the rows and didn't run round 1. Read only: no CSV edits, nothing fetched, no backend tests. Sources, all from disk:
- Lakewood Zoning Ordinance as saved 2026-12-04, `~/local-corpus-build/CO/lakewood/zoning-2026-12-04/`. Read whole for this round: 17.1.6, 17.1.6.1, 17.1.6.2, 17.1.11; 17.2.8.1-17.2.8.3 (A)-(E); 17.2.12.1, 17.2.12.2; 17.2.13.2; 17.2.14.1-17.2.14.3(A)-(C); 17.4.1.2; Table 17.4.1 (single-family, ADU, duplex, small animals, apiaries rows, text layout); 17.4.3.1 intro, (A)(1)-(11), (D)(1)-(3), (E)(1)-(14); 17.6.1.1, 17.6.1.2, 17.6.6.1(A)-(I), 17.6.6.2, 17.6.6.3, 17.6.6.4(A)-(H); 17.8.1.2, 17.8.6.1(A)-(H); 17.9.2 (Table 17.9.1), 17.9.2.1, 17.9.2.2 intro, 17.9.4.2(A), (B), 17.9.5.2 (Table 17.9.18); **Article 12 whole** (17.12.1.1-17.12.7); Article 14: Accessory Dwelling Unit, Animal, Small, Development, Duplex, Dwelling Unit, Habitable Space, Household, Multifamily, Poultry, Sign, Residential Property Transition, Single Family Dwelling Unit.
- Municipal Code (Municode publication, Supp. No. 15), `code-2026-12-03/derived/reading-order-joined.txt`: 1.16.020(A), (A)(1), (A)(2); 6.01.010 (Harboring; Household Pet A, B); 6.04.015, 6.04.016, 6.04.017; 6.05.010, 6.05.015(A), (B); 6.08.010; 6.08.020(A)-(D); 9.52.080.
- 2026 C.R.S.: 29-20-111 (whole); 29-35-402 (whole), 29-35-403 (whole). Title 16 and 18 searched for any statute on registrants' housing: only 16-11.7-103(4)(g) (the management board's guidelines; no limit on local rules or landlords); the Ryals annotations are leads only and not used.
- Round 1's report (applied), the findings file, the decision log's Lakewood Zoning Ordinance sections (drafting, Claude Code's currency note, round 1), the Fort Collins Land Use Code rounds 2 and 3; the VERIFIED household rows of Mesa County, Longmont, Wheat Ridge, Greeley and Englewood (for phrasing); the parent rows `edu-no-sex-offender-occupancy-rule-co`, `edu-sex-offender-screening-co`, `edu-tenant-screening-co`, `edu-rental-application-fairness-co`; the 31 citation rows for the 9 rows (lines 535-538, 550-552, 1226-1254).
- An automated pass of every double-quoted passage (8 characters or more) in the 9 bodies against the zoning articles and the Municipal Code (whitespace, quote marks, hyphens and dashes ignored): **24 of 24 match.**

**Result: 0 serious and 7 minor findings in 6 rows (10 text replacements, 6 notes replacements, 1 citation-note replacement, 2 citation rows added). OK in text: `edu-registered-offenders-lakewood`, `edu-accessory-dwelling-lakewood` (a notes fix only), `edu-for-rent-signs-lakewood`, `edu-vehicles-parking-lakewood`.**

- **Round 1's fixes all hold, and none added an error.**
  - Nonconforming use, against Article 12 read whole: 17.12.2.1(C)(1) and 17.12.2.2(C)(1) begin "A nonconforming principal building or structure", and nothing in 17.12.2 or 17.12.3 ties the 18 months to a use. So the sentence that the rule "is about the building", the doubt left to the courts, and the cautious course of asking for the 17.12.3(B) extension within 180 days are all right. 17.2.8.3(C)'s 14 days' notice and two grounds now match the section (finding 3 adds the condition that the violation wasn't corrected).
  - Fence, against 17.6.6.1 read whole: (A) exempts structures "less than 8 feet long and 6 feet high", where "these structures" are the fence, wall, trellis, pergola or arbor. So measuring the whole structure, and leaving the small-repair reading to the courts, is right. The new title ("Get a Permit Before Repairing One") is a fair summary with the exemption stated in the body. Nothing in 17.6.6.1(B)-(I) changes this; 17.6.6.2(I) says only that an entry feature or trellis may exceed "the 6-foot height standard indicated in Section 17.6.6.1:A", which doesn't touch fences. Article 14's "Development" covers activities ("placement, construction, erection, reconstruction ... and alteration of structures"), so (G)'s reach to an untouched existing fence stays a fair doubt.
  - The other round 1 fixes hold: R-MH beehives (the Apiaries row is blank in the R-MH column); 29-35-403(1) quoted correctly, with the M-N fit left to the courts; poultry "in an enclosure or in a fenced area" with a 4-foot fence; vehicles "On a single-family or duplex lot" (17.8.6.1's lead-in, with only (A) limited to R-zoned lots); no lighting for transition signs (Table 17.9.18, "Residential Transition: None"); the registrant row's duplex and apartment doubt; the closed referendum point in all 9 notes.
- **Each rule against its section:** gaps are findings 1-7. The rest match: the Household items and the three-person floor; 17.1.6; 17.12.1.2-17.12.1.5, 17.12.3(B)-(D); 17.4.3.1(A)(1), (3)-(10); 17.4.3.1(D)(1), (D)(2)(a)(i)-(vi), (viii), (b)(i)-(vii), (D)(3), (E)(1), (2), (5), (7)-(14); 17.6.6.1(A), (G), 17.6.6.4(D)-(F), 17.2.14.3(A)(1); Table 17.9.6 and its standards (a)-(c), 17.2.13.2(A)(1); 17.8.6.1(C), (G), (H); 6.05.015(A), (B), 6.01.010 (Household Pet); 6.04.015(A), (C), (D), (H); 9.52.080.
- **Penalties** come from the code's own sections: 17.1.11 with 1.16.020(A) for the zoning rows, 1.16.020(A) for 9.52.080, and 6.08.020(A) for the pet limit. The household row rightly states none.
- **State law against each city rule:** 29-20-111(3), (4) for the Household caps (the state rule controls; finding 1 keeps the sentence to the caps) and for the registrant limit (for the courts, follow it); 29-35-402(9), (18), (21)(a) and 403(1), (2)(a)-(c), (3)(g), (4) for the ADU row, with conditions and the exempt parcels (by pointer) kept. No statute on nonconforming uses, animals, fences, signs or driveways was found in the texts read. No row says local law overrides state law, or that a city rule is void.
- **Titles and bodies:** no title names the jurisdiction. Machine search and a read found no research or team notes, process words, rule numbers or row ids in any title or body. Every doubt reads "is for the courts" with a cautious course. Findings 5 and 7 add one more each.
- **Citation rows** point at the right sections. Two are added (findings 6, 7) and one note is widened (finding 5).

## FINDINGS

### edu-household-definition-lakewood: MINOR ("the definition isn't a reason" reaches item 6, which the registrant entry says to follow)

Source: Article 14, Household, has six items. Items 3-5 are the caps on unrelated people that 29-20-111(3) controls. Item 6 is the registrant limit, and `edu-registered-offenders-lakewood` says whether the statute reaches it is for the courts, so the cautious course is to follow it. The definition also asks that an unrelated group live "as a single housekeeping unit", which isn't a limit on numbers. The VERIFIED rows for Mesa County, Longmont, Wheat Ridge, Greeley and Englewood say "the cap" or "the limit". This row says "the definition", which reads wider than the sentence before it and pulls against the registrant entry.

Replace:
> the state rule controls: the definition isn't a reason to turn away or limit a group of unrelated renters.
with:
> the state rule controls: those limits aren't a reason to turn away or limit a group of unrelated renters.

Replace:
> the row never says the city rule is void.
with:
> the row never says the city rule is void. Round 2 check: 'the definition isn't a reason' narrowed to 'those limits aren't a reason' (as the Mesa County, Longmont, Wheat Ridge, Greeley and Englewood rows read), since the definition also holds item 6 (registrants), which edu-registered-offenders-lakewood says to follow.

### edu-accessory-dwelling-lakewood: MINOR (notes keep the "or their designee is wider" drafting call that round 1 settled the other way)

Round 1 settled the drafter's point 2: (A)(4) still needs an owner occupant, and the designee receives the permit for that owner without replacing the occupancy condition. The body follows that, but the notes still say "'or their designee' is wider than a showing that the owner resides on the parcel".

Replace:
> and 'or their designee' is wider than a showing that the owner resides on the parcel;
with:
> and 'or their designee' was a reading point (round 1 check: the designee receives the permit for an owner occupant and doesn't replace that condition, so it doesn't go beyond 403(2)(b)(I));

### edu-nonconforming-use-lakewood: MINOR (three conditions dropped: the hearing only if the violation isn't corrected, 17.12.3(A)'s terms, and the rebuilding boundaries)

Sources:
- 17.2.8.3(C): "If the violation has not been abated within the 14-day period, the Director shall schedule an administrative hearing". The row's "gives the owner written notice and 14 days to correct it, then holds a hearing" reads as if the hearing follows either way.
- 17.12.3(A): "With the exception of single family dwelling units and duplexes, no non-conforming use maybe expanded through any development activities. For any expansion of a single family or duplex unit, the design and development standards of the R-1-6 zone district shall apply". The row drops the R-1-6 condition on the one kind of expansion it allows.
- 17.12.2.1(C)(1), 17.12.2.2(C)(1): the building "may be restored in accordance with Section 17.12.1.3" and re-established "to the extent that existed before the time of damage, and within the pre-existing structure boundaries". The row keeps the extent but drops the boundaries and the tie to the health-and-safety section.

Replace:
> Other than a single-family home or duplex, it can't be expanded (section 17.12.3(A)).
with:
> Other than a single-family home or duplex, it can't be expanded through any development activities, and expanding a single-family home or duplex must meet the design and development standards of the R-1-6 district (section 17.12.3(A)).

Replace:
> may be restored to its former extent if the work doesn't increase the nonconformity and begins within 18 months
with:
> may be restored to its former extent, within its former structure boundaries and subject to the health and safety rule above, if the work doesn't increase the nonconformity and begins within 18 months

Replace:
> the Director gives the owner written notice and 14 days to correct it, then holds a hearing,
with:
> the Director gives the owner written notice and 14 days to correct it and, if it isn't corrected, holds a hearing,

Replace:
> Round 1 check: (C)'s 14 days' notice of the hearing and its two grounds for ending the use added.
with:
> Round 1 check: (C)'s 14 days' notice of the hearing and its two grounds for ending the use added. Round 2 check: the hearing only if the violation isn't abated in 14 days (17.2.8.3(C)); 17.12.3(A)'s 'through any development activities' and the R-1-6 design and development standards for a single-family or duplex expansion; 17.12.2.1(C)(1) and 17.12.2.2(C)(1)'s 'within the pre-existing structure boundaries' and 'in accordance with Section 17.12.1.3' added.

### edu-backyard-animals-permit-lakewood: MINOR (the setbacks for enclosures and beehives are left out)

Source: 17.4.3.1(D)(2)(a)(v) and (b)(v): "An enclosure or fenced area shall not be located in a front yard or closer to any property lines than the accessory structure setbacks for the applicable zone district identified in Table 17.5.1". (E)(3): beehives in R districts "in a side or rear yard only, and no closer to any property lines than the accessory structure setbacks"; (E)(4): "Beehives in M zone districts may not be located in any required front yard." The row gives only the front-yard part for enclosures, and only "a side or rear yard in a residential district" for hives. That is narrower than the sections.

Replace:
> and the enclosure or fenced area can't be in the front yard (section 17.4.3.1(D)(2)).
with:
> and the enclosure or fenced area can't be in the front yard or closer to the property lines than the district's setbacks for accessory structures (section 17.4.3.1(D)(2)).

Replace:
> only in a side or rear yard in a residential district,
with:
> only in a side or rear yard and outside the setbacks for accessory structures in a residential district, and not in a required front yard in a mixed-use district,

### edu-backyard-animals-permit-lakewood: MINOR (the cautious course for ducks doesn't say what counting means, and the same doubt reaches rabbits)

Source: 6.05.015(A): "It is unlawful to keep more than a total of five regulated species of household pets per residence; however the total cannot exceed three animals of the same species." 6.01.010, Household Pet A, names "a dog, cat, rabbit, duck". The zoning allows "six ducks or 5 ducks and one drake" (17.4.3.1(D)(2)(a)(ii)). Counting the ducks, the course round 1 chose, also brings in the three-per-species limit, so it means no more than three ducks. The row doesn't say so, and its bullet still reads "six ducks". The rabbit is named in the same definition, and the large-lot districts allow rabbits as small animals (17.4.3.1(D)(1)(a)) with no number limit beyond the space per animal. So the same doubt applies there, and the row is silent.

Replace:
> whether ducks kept under a permit count toward it, as goats expressly do, is for the courts, and the cautious course is to count them.
with:
> whether ducks kept under a permit count toward it, as goats expressly do, is for the courts, and the cautious course is to count them, which means no more than three ducks.

Replace:
> behind the front of the house (section 17.4.3.1(D)(1)).
with:
> behind the front of the house (section 17.4.3.1(D)(1)). The city's pet limit names the rabbit too, so whether rabbits kept there count toward it is for the courts, and the cautious course is to count them (no more than three).

Replace:
> whether permitted ducks count is for the courts (cautious: count them); citation row added.
with:
> whether permitted ducks count is for the courts (cautious: count them); citation row added. Round 2 check: counting brings in 6.05.015(A)'s three-per-species limit, so the cautious course now says no more than three ducks; Household Pet A names the rabbit too, so the same doubt and course are stated for rabbits kept as small animals under 17.4.3.1(D)(1)(a).

In `citations-local-CO.csv`, in `notes`, replace:
> whether ducks kept under a zoning permit count is for the courts.
with:
> whether ducks kept under a zoning permit, or rabbits kept as small animals, count is for the courts (cautious: count them, no more than three of a species).

### edu-fence-repair-lakewood: MINOR (17.12.4: a damaged nonconforming fence must be brought into line; notes still say only the heading was read)

Source, 17.12.4 (whole): "A nonconforming fence must be brought into conformity if the fence is damaged or destroyed by more than 60 percent of its total replacement value." It sits in Article 12, not Article 6, so the 17.6.1.2 doubt doesn't touch it. It bears directly on the row's subject. A landlord replacing a storm-damaged older fence (for example, a solid 6-foot fence in a primary front yard, where 17.6.6.2(C) now allows 4 feet, 50 percent open) has to meet today's standards, not rebuild the old fence. The notes say "17.12.4 (nonconforming fences) not read for this row beyond its heading", which is no longer true (round 1 read Article 12 whole).

Replace:
> plastic or temporary construction fence can't be a permanent fence (section 17.6.6.4(D) to (F)).
with:
> plastic or temporary construction fence can't be a permanent fence (section 17.6.6.4(D) to (F)). An older fence that today's standards wouldn't allow must be brought into line with them if it is damaged or destroyed by more than 60 percent of its total replacement value (section 17.12.4).

Replace:
> 17.12.4 (nonconforming fences) not read for this row beyond its heading.
with:
> 17.12.4 (nonconforming fences) read whole (round 2 check): a nonconforming fence damaged or destroyed by more than 60 percent of its total replacement value must be brought into conformity; stated, with a citation row (Article 12, so the 17.6.1.2 doubt doesn't reach it).

In `citations-local-CO.csv`, add:
> edu-fence-repair-lakewood,LANDLORD_EDUCATION,0843000,Lakewood Zoning Ordinance § 17.12.4 (Nonconforming Fences),READ,NEEDS_REVIEW,,2026-12-04,,"Read 2026-12-04 (Lakewood Zoning Ordinance as posted on lakewoodco.gov, saved 2026-12-04, zoning-2026-12-04/). Article 12 'Adopted June 25, 2018'. A nonconforming fence damaged or destroyed by more than 60 percent of its total replacement value must be brought into conformity. Added 2026-12-04 (round 2 check)."

### edu-animal-noise-dog-license-lakewood: MINOR (the tag rule binds whoever "harbors" the dog, which the code defines to include providing premises)

Source: 6.04.016: "It is unlawful for any person to harbor any dog that must be licensed per Section 6.04.015, which is not displaying a current dog license tag". 6.01.010: "Harboring means the act of keeping or caring for an animal or providing premises to which an animal returns for food, shelter, care or providing refuge to an animal in order to evade the impoundment". The license duty (6.04.015(A)) is the owner's. But the row says the whole paragraph, the tag included, "falls on your tenant, not on you". A landlord who rents a home to a dog owner arguably provides the premises the dog returns to, so the plain statement is wider than the text. The notes ("'harbor' not read as reaching a landlord") record a reading, not a settled point. Stated as for the courts, with a cautious course.

Replace:
> The dog must wear its current tag (sections 6.04.015, 6.04.016). This is the dog owner's duty, so it falls on your tenant, not on you.
with:
> The dog must wear its current tag (sections 6.04.015, 6.04.016). The license is the dog owner's duty, so it falls on your tenant. The tag rule applies to anyone who harbors the dog, which the code defines to include providing premises the animal returns to for food or shelter (section 6.01.010); whether that reaches a landlord is for the courts, and the cautious course is to have the lease require your tenant's dog to be licensed and to wear its tag.

Replace:
> 6.04.016 'harbor' not read as reaching a landlord.
with:
> 6.04.016 'harbor': round 2 check read 6.01.010 'Harboring' ('providing premises to which an animal returns for food, shelter, care'), so whether the tag rule reaches a landlord is stated as for the courts (cautious: the lease requires the tenant's dog to be licensed and tagged); citation row added.

In `citations-local-CO.csv`, add:
> edu-animal-noise-dog-license-lakewood,LANDLORD_EDUCATION,0843000,Lakewood Municipal Code § 6.01.010 (Harboring),READ,NEEDS_REVIEW,,2026-12-04,,"Read 2026-12-04 (Municode publication PDF of the Municipal Code, Supp. No. 15, through Ord. No. O-2026-16; reading-order text). Harboring includes providing premises to which an animal returns for food, shelter or care; whether 6.04.016's tag rule reaches a landlord is for the courts. Added 2026-12-04 (round 2 check)."

## Noted, no fix
- **Small animals in R-1-43 to R-1-9:** Article 14's "Animal, Small" includes "but [is] not limited to rabbits, chinchillas, chickens, ducks, geese, turkeys, and pigeons, and dwarf goats", and the accessory standards (17.4.3.1(D)(1)) speak only to rabbits and chinchillas, poultry and pigeons. 6.05.015(B) ties dwarf goats to "a permit as set forth in Title 17", and that permit is in (D)(2)(b), which is for limited uses. The row's sentence on what the large-lot districts allow is accurate as far as it goes, and whether goats are allowed there without a permit isn't settled by the text. It isn't a landlord duty, so no change.
- **(D)(2)(a)(vii)** (hens and ducks in mixed-use districts where a single-family home or duplex is nonconforming) only widens where they may be kept; the row's district list is right without it.
- **Beehive standards in R-1-43:** (E) applies "Where identified as a limited use", so a hive in R-1-43 (permitted) needs neither the permit nor the listed standards. The row's sentence order lets a reader apply the standards there too, which is the cautious side. No change.
- **Citation notes "election whose result wasn't read" and "result not on the pages read"** remain accurate as to what was read (as round 1 found).
- **The ADU row's exempt parcels** are given by pointer ("including the parcels it exempts"), which meets 403(4) (compare Fort Collins round 2).
- **C.R.S. 31-23-303** doesn't bear on any of these rows: Lakewood is home rule, and no row relies on statutory zoning power.
