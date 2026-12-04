# Independent check, round 1 (SOP rule 80): 20 Longmont rows, 2026-12-03

Checker: a fresh agent that did not draft the rows. Read only: no CSV edits, nothing fetched. Sources, all from disk:
- `~/local-corpus-build/CO/longmont/code-2026-12-03/derived/reading-order.txt` and `reading-order-joined.txt`, with the layout text `code-of-ordinances.txt` for two-column pages (9.04.100, 9.04.130, 9.04.150, 9.60.060, 14.12.060(B), 14.12.110, 14.20.060(B), 16.44, 7.04.130, 7.04.240).
- Longmont Municipal Code sections read whole: 1.12.010; 2.97.010 to 2.97.050; 4.04.020 (lodging services), 4.04.130(A); 4.05.010 to 4.05.130, 4.05.190, 4.05.210, 4.05.220, 4.05.270, 4.05.310 to 4.05.340, 4.05.450, 4.05.520; 7.04.130, 7.04.240; 9.04.100, 9.04.130, 9.04.150, 9.04.160; 9.16.010, 9.16.080 to 9.16.150; 9.32.010 to 9.32.060; 9.50.010 to 9.50.090; 9.60.050 to 9.60.070; 10.70.010 to 10.70.060; 11.12.010 to 11.12.070; 13.24.020, 030, 060, 070, 150, 160, 170, 190; 14.04.355, 14.04.495, 14.04.530; 14.12.010 to 14.12.091, 14.12.100, 14.12.110; 14.20.020 to 14.20.110, 14.20.150(G); 14.32.170 (F), (I); 15.02.080.D, E; 15.09.040, 15.09.050; 15.10.010, 15.10.020 (Family, Household living, Boardinghouse, Dwelling, single-family detached); 16.20.010 to 16.20.390; 16.44.010 to 16.44.090.
- 2024 IPMC base text (`~/local-corpus-build/CO/_model-codes-2026-12-02/chrome/`): 301.2, 304.14, 404.4.1, 404.5, 601.2, 602.2, 602.3, 602.5.
- State corpus: C.R.S. 6-1-737 (whole); 18-18-406(3); 25-18.5-101 to 25-18.5-105; 29-20-111; 29-35-403(1)-(3); 31-15-401(1)(c); 38-12-801(3)(a)(VI), (8); 40-1-103(2), 40-1-103.5.
- Parent rows in `lease-clauses.csv`, including `snow-removal`, `landscaping-irrigation`, `parking-vehicle-rules`, `pet-policy`, `no-sublet-assign`, `permitted-occupants` and the CO education parents.

**Result: 0 serious, 13 minor findings in 9 rows.**
- No row says local law overrides state law; the household row says the state rule controls, which is right (29-20-111(2)-(4): mixed concern, home rule cities included). No row has research or team notes in its title or bodyText. Quotes match the corpus.
- **Marijuana (18-18-406(3)(a)(II)(B)):** the state exception needs a local law that "expressly permits the cultivation ... of more than twelve marijuana plants". 9.60.060(A) is framed as restrictions ("in violation of the following restrictions"), and (A)(4)(b) is a cap ("No more than 30 ... this allowance recognizes ..."); O-2017-16 predates the 2017 state change. The words don't settle it, so "for the courts" with twelve as the cautious course is justified.
- **Registered offenders:** stated as narrowly as 10.70.020(A)(6) reads; exceptions in 10.70.040(B) right; one wording slip on the measurement presumption (below).
- **Water pass-through:** 6-1-737(4)(a), (4.5)(a), (4.5)(b), (4)(e), (i), (5) and 38-12-801(3)(a)(VI)(A), (8) are stated correctly. The (8) reading (the 2 percent or $10 allowance is unavailable because 6-1-737(4)(a)(I) works only "in accordance with" 38-12-801(3)(a)(VI), which (8) switches off) agrees with the state ADU row's treatment. "For the courts" on a ratio formula is justified: "actual proportionate use" is undefined.
- **Snow:** the row's account of the library clause matches `snow-removal` ("areas of the property Tenant uses for walking, parking and access ... does not include areas shared with other residents").
- **31-15-401(1)(c):** the junk row states it in the statute's terms, as the Fort Collins rows do after their round 1 fix.

## FINDINGS

### edu-registered-offenders-longmont: MINOR (measurement rule is a presumption)

Source, 10.70.050: "If any portion of a dwelling unit used as a temporary or permanent residence falls within the measurement area, the entire dwelling unit is presumed to be the residence."

Replace:
> if any part of a dwelling unit falls inside, the whole unit counts
with:
> if any part of a dwelling unit falls inside, the whole unit is presumed to be the residence

### edu-water-charges-tenants-longmont: MINOR (the chapter has its own penalty section)

Source, 14.04.530(A): "It is unlawful for any person to violate any of the provisions of this chapter. Offenses shall be punishable according to chapter 1.12, and as otherwise indicated herein. Each day that a violation occurs shall constitute a separate offense and violation."

14.04.495 is in chapter 14.04, so the row's "sets no penalty of its own" misses 14.04.530 and its each-day rule.

Replace:
> The city section sets no penalty of its own, so a violation is punishable by a fine of up to $500, up to 90 days in jail, or both (section 1.12.010).
with:
> Violating the city's water chapter is unlawful, each day a separate offense, punishable by a fine of up to $500, up to 90 days in jail, or both (sections 14.04.530(A), 1.12.010).

In `citations-local-CO.csv`, add:
> edu-water-charges-tenants-longmont,LANDLORD_EDUCATION,0845970,Longmont Municipal Code § 14.04.530(A) (water chapter penalties),READ,NEEDS_REVIEW,,2026-12-03,,Read 2026-12-03. Unlawful to violate any provision of ch. 14.04; punishable according to ch. 1.12; each day a separate offense.

### edu-electricity-resale-longmont: MINOR (says state law requires no markup, then states the state's markup allowance)

Source, C.R.S. 6-1-737(4)(a): no utility charge "above the amount charged by the utility provider for service to the tenant's dwelling unit, except for fees, charges, or amounts ... charged to a tenant in accordance with: (I) Section 38-12-801 (3)(a)(VI); or (II) Subsection (4.5) of this section." 38-12-801(3)(a)(VI)(A) allows a written rental agreement "either a markup or fee in an amount that does not exceed two percent of the amount that the landlord was billed or ... ten dollars per month, but not both."

The row's own next paragraph states that allowance, so "with no markup, which state law also requires" contradicts it. (The no-markup condition in C.R.S. 40-1-103.5(1)(a) applies only to a master meter operator seeking a PUC exemption, which the state row covers.)

Replace:
> with no markup, which state law also requires.
with:
> with no markup, even where state law would allow a small one.

### edu-utility-accounts-tenants-longmont: MINOR (interim service doesn't include heat; deposit waiver incomplete)

Source, 14.20.110(B): "Interim services includes the services and their related fees or billing rates provided upon the interim connection, including, where applicable, electric, water, wastewater, storm drainage and sanitation."

The city supplies no gas, so "keeps heat ... on" is wider than the text where the heat is gas.

Replace:
> An interim contract keeps heat, water and power on in a vacant unit between tenants.
with:
> An interim contract keeps the city's services (electric, water, wastewater, storm drainage and trash, where the city provides them) on in a vacant unit between tenants (section 14.20.110(B)).

Source, 14.20.060(B), whose last sentence runs across a page break (layout text: "A letter from another electric utility indicat-" at line 43547; the continuation "ing that the customer disconnected service within the previous six months and was not delinquent, as defined in this chapter, for the last 12 months of service at the previous utility will satisfy the requirement for a deposit." is at the top of the right column, line 43488; reading-order copy around line 75451): the drafter's note that the continuation wasn't found is mistaken.

Replace:
> The city waives it for a customer who hasn't been delinquent in the previous 12 months (section 14.20.060(B));
with:
> The city waives it for a customer who hasn't been delinquent in the previous 12 months, and a letter from another electric utility showing the customer ended service there within the previous six months and wasn't delinquent in its last 12 months also satisfies the requirement (section 14.20.060(B));

In `notes`, replace:
> 060(B)'s waiver sentence continues 'A letter from another electric utility indicat-' at a page break whose continuation wasn't found in the layout text or the reading-order copy; the row states only the delinquency waiver.
with:
> 060(B)'s last sentence ('A letter from another electric utility indicat-' / 'ing that the customer disconnected service within the previous six months and was not delinquent ... will satisfy the requirement for a deposit') continues at the top of the right column of the same layout page (code-of-ordinances.txt line 43488); stated.

The same "not in the corpus" bullet in the decision log's Longmont "rows drafted" section should be corrected too.

### edu-meth-affected-property-longmont: MINOR (state consultant definition misread)

Source, C.R.S. 25-18.5-101(4): "'Consultant' means a certified industrial hygienist or industrial hygienist who is not an employee, agent, representative, partner, joint venture participant, or shareholder of the contractor or of a parent or subsidiary company of the contractor, and who has been certified under section 25-18.5-106."

The state certification attaches to both kinds, and independence from the contractor is required; the row implies a CIH needs no state certification.

Replace:
> A state consultant may be a certified industrial hygienist or another industrial hygienist certified by the state (C.R.S. 25-18.5-101(4)),
with:
> A state consultant is a certified industrial hygienist or other industrial hygienist who is independent of the cleanup contractor and certified by the state (C.R.S. 25-18.5-101(4)),

### edu-weeds-trees-longmont: MINOR (tree chapter penalty missing)

Source, 13.24.190(A): "It is unlawful and a strict liability offense for any person or business to violate any provision of this chapter or to permit or cause a violation of this chapter. Each offense is punishable by a fine of no more than $999.00 or imprisonment up to 180 days, or by both such fine and imprisonment." 2.97.010(B)(16): "Chapter 13.24, Trees and Plants."

The row gives penalties for weeds only.

Replace:
> After a written notice, the city may do the work itself and assess the cost against the owner as a lien collected like taxes (sections 13.24.150, 13.24.160).
with:
> After a written notice, the city may do the work itself and assess the cost against the owner as a lien collected like taxes (sections 13.24.150, 13.24.160). Violating the tree chapter, or permitting or causing a violation, is a strict liability offense punishable by a fine of up to $999, up to 180 days in jail, or both, and the city's administrative civil penalties also apply (sections 13.24.190, 2.97.010(B)).

In `citations-local-CO.csv`, in `citation`, replace:
> Longmont Municipal Code §§ 13.24.020, 13.24.030, 13.24.060, 13.24.150, 13.24.160 (trees and plants)
with:
> Longmont Municipal Code §§ 13.24.020, 13.24.030, 13.24.060, 13.24.150, 13.24.160, 13.24.190 (trees and plants)

### edu-indoor-heat-longmont: MINOR (cited section has no citation row)

The bodyText cites "section 2.97.010(B)" for the civil penalties; the row has no 2.97 citation row (2.97.010(B)(19): "Chapter 16.20, International Property Maintenance Code").

In `citations-local-CO.csv`, add:
> edu-indoor-heat-longmont,LANDLORD_EDUCATION,0845970,"Longmont Municipal Code §§ 2.97.010(B), 2.97.020, 2.97.040, 2.97.080 (administrative civil penalties)",READ,NEEDS_REVIEW,,2026-12-03,,"Read whole 2026-12-03. Applies to ch. 16.20 (B)(19). Responsible party may include owner, occupant, lessor, tenant or agent (020); $100/$200/$500 per order within 12 months, each day separate, costs and attorney fees added (040(A), (C)); late fee, interest, lien on real property certified to the county treasurer (080)."

### edu-solid-fuel-high-pollution-days-longmont: MINOR (exemption is discretionary; state heat duty overstated)

Source, 16.44.030(A): "An exemption may be granted if the applicant submits a sworn statement that either: ..."

Replace:
> The city grants a one-year exemption, renewable, on a sworn statement that:
with:
> The city may grant a one-year exemption, renewable, on a sworn statement that:

Source, parent `edu-heating-duty-co`: the duty is functioning heating facilities ("a home is uninhabitable if it substantially lacks functioning heating facilities ... That duty is yours"), and "Making the tenant responsible for paying the gas or electricity that runs the heat ... is permitted". "Keeping the home heated" is wider.

Replace:
> Under Colorado law, keeping the home heated is your duty
with:
> Under Colorado law, keeping the heating facilities working is your duty

### edu-property-maintenance-code-longmont: MINOR (adoption date given as an effective date; fence rule loosened)

Source, 16.20.010 history and editor's note: "Ord. No. O-2026-28, § 1, adopted June 9, 2026". The corpus gives no effective date.

Replace:
> Since June 9, 2026, Longmont has adopted the 2024 International Property Maintenance Code
with:
> By an ordinance adopted June 9, 2026, Longmont adopted the 2024 International Property Maintenance Code

Source, 16.20.230, 302.7.1(a): "No fence shall be out of plumb by more than one inch per foot of height or more than six inches for the total height of the fence." The row drops the six-inch total, which binds any fence over six feet.

Replace:
> must stand within an inch per foot of plumb without diagonal bracing
with:
> may lean no more than an inch per foot of height or six inches in all, without diagonal bracing

## OK

- edu-short-term-rental-longmont
- edu-lodging-tax-longmont
- edu-home-marijuana-grow-longmont
- edu-water-wastewater-owner-liable-longmont
- edu-trash-recycling-longmont
- edu-sidewalk-snow-longmont
- edu-junk-rubbish-rats-longmont
- edu-junked-vehicles-longmont
- edu-household-definition-longmont
- edu-accessory-dwelling-longmont
- edu-backyard-hens-longmont
