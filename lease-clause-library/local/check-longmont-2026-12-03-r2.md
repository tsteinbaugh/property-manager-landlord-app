# Independent check, round 2 (SOP rule 80): 20 Longmont rows, 2026-12-03

Checker: a fresh agent that drafted none of the rows and didn't run round 1. Read only: no CSV edits, nothing fetched. Sources, all from disk:
- Longmont code (`~/local-corpus-build/CO/longmont/code-2026-12-03/`): `derived/reading-order.txt` and `reading-order-joined.txt`, with the layout text `code-of-ordinances.txt` for two-column pages (7.04.130, 9.04.100 to 9.04.160, 9.32, 9.60.060 to 070, 14.12.060, 14.12.110, 14.32.170(F), (I), 16.44).
- Sections read whole: 1.12.010; 2.97.010 to 2.97.080; 4.04.130(A); 4.05.010 to 4.05.130, 4.05.190 to 4.05.220, 4.05.330, 4.05.520; 7.04.130, 7.04.240; 9.04.100, 9.04.130, 9.04.140 to 9.04.160; 9.16.080 to 9.16.150; 9.32.010 to 9.32.070; 9.50.010 to 9.50.080; 9.60.060, 9.60.070; 10.70.010 to 10.70.060; 11.12.010(C), (D), 11.12.030 to 11.12.070; 13.24.020 to 13.24.060, 13.24.150, 13.24.160, 13.24.190; 14.04.355, 14.04.495, 14.04.530; 14.12.010, 020, 030, 040, 060(B), 090, 091, 110; 14.20.020 to 14.20.110, 14.20.150(G); 14.32.170(F), (I); 15.02.080.D, E; 15.09.040, 15.09.050; 15.10 (Family, Household living, Boardinghouse, Dwelling, single-family detached); 16.20.010 to 16.20.390; 16.44.010 to 16.44.090.
- 2024 IPMC base text (`_model-codes-2026-12-02/chrome/`): 301.2, 404.4.1, 404.5, 601.2, 602.2, 602.3, 602.5.
- C.R.S. (2026): 6-1-737 (whole); 18-18-406(3); 25-18.5-101 to 25-18.5-105; 29-20-111; 30-11-107.5(1); 31-15-401(1)(c), (d); 38-12-801 (whole).
- Parent rows in `lease-clauses.csv`: `snow-removal`, `landscaping-irrigation`, `parking-vehicle-rules`, `no-sublet-assign`, `edu-cannabis-co`, `edu-heating-duty-co`, `edu-nuisance-co`, `edu-no-utility-transfer-cutoff-rule-co`, `edu-municipal-utility-lien-co`, `edu-utility-apportionment-co`, `edu-electric-submetering-disclosure-co`, `edu-rent-tax-co`.

**Result: 0 serious, 9 minor findings in 8 rows; 12 rows OK.**
- **Round 1's fixes** are accurate and grammatical, with no new error and no dropped exception: the presumption (10.70.050), 14.04.530(A), the 13.24.190 penalty, the 2.97 citation row for heat, the markup sentence, interim services and the second deposit route (14.20.060(B), 110(B)), the state consultant definition, "may grant" and heating facilities, the adoption date and the six-inch fence limit. Two citation rows weren't updated to match (meth, utility accounts; below). The decision log's round 1 entry cites the presumption as "(10.70.030)"; it is 10.70.050 (log only, no row affected).
- No row says local law overrides state law (the household row says the state rule controls, which 29-20-111(2)-(4) supports). No row has research or team notes in its title or bodyText. Quotes checked against the corpus match.
- "For the courts" is used where the words leave it open: the 30-plant cap against 18-18-406(3)(a)(II)(B)'s "expressly permits", and a ratio formula against "actual proportionate use".

## FINDINGS

### edu-electricity-resale-longmont: MINOR (the 2 percent or $10 allowance is cited only to 6-1-737)

Source, C.R.S. 38-12-801(3)(a)(VI)(A): "a written rental agreement may include a provision that requires a tenant to pay either a markup or fee in an amount that does not exceed two percent of the amount that the landlord was billed or a markup or fee in an amount that does not exceed a total of ten dollars per month, but not both." C.R.S. 6-1-737(4)(a) only points to it ("in accordance with: (I) Section 38-12-801 (3)(a)(VI)").

Replace:
> or an allocation that meets the state's ratio-billing conditions; no fee for maintaining common areas (C.R.S. 6-1-737(4), (4.5)).
with:
> or an allocation that meets the state's ratio-billing conditions; no fee for maintaining common areas (C.R.S. 6-1-737(4), (4.5), 38-12-801(3)(a)(VI)(A)).

In `citations-local-CO.csv`, add:
> edu-electricity-resale-longmont,LANDLORD_EDUCATION,0845970,"C.R.S. 38-12-801(3)(a)(VI)(A)",READ,NEEDS_REVIEW,,2026-12-03,,Read 2026-12-03 (2026 C.R.S. title 38). Written lease may set a markup or fee of up to two percent of the amount billed or ten dollars a month; not both.

### edu-utility-accounts-tenants-longmont: MINOR (citation note misstates the waiver and omits the second route)

Source, 14.20.060(B): "The city waives this deposit requirement for customers who have not been delinquent as defined in this chapter within the preceding 12 months. A letter from another electric utility indicating that the customer disconnected service within the previous six months and was not delinquent ... will satisfy the requirement for a deposit."

In `citations-local-CO.csv`, in `notes`, replace:
> $100 deposit for non-owner-occupied residential service, waived after 12 months without delinquency (060(B))
with:
> $100 deposit for non-owner-occupied residential service, waived for customers not delinquent in the preceding 12 months, or on a letter from another electric utility (060(B))

### edu-meth-affected-property-longmont: MINOR (state duty to send copies and the immunity exception dropped)

Source, C.R.S. 25-18.5-103(2): "(a) ... once a property owner has received certificates of compliance from a contractor and a consultant ... the property owner: (I) Shall furnish copies of the certificates of compliance to the governing body and the department; and (II) Is immune from a suit ... (b) A person convicted for the manufacture of methamphetamine or for possession of chemicals, supplies, or equipment with intent to manufacture methamphetamine is not immune from suit."

Replace:
> and once a state-certified contractor and consultant give you certificates of compliance, you are immune from health-based civil suits by current or future owners, renters, occupants or neighbors arising from the laboratory (C.R.S. 25-18.5-103, 25-18.5-104).
with:
> and once a state-certified contractor and consultant give you certificates of compliance, you must give copies to the local governing body and the state health department, and you are immune from health-based civil suits by current or future owners, renters, occupants or neighbors arising from the laboratory, unless you were convicted of making methamphetamine or of possessing chemicals, supplies or equipment with intent to make it (C.R.S. 25-18.5-103, 25-18.5-104).

### edu-meth-affected-property-longmont: MINOR (citation note keeps the misreading round 1 fixed in bodyText)

Source, C.R.S. 25-18.5-101(4): "'Consultant' means a certified industrial hygienist or industrial hygienist who is not an employee, agent, representative, partner, joint venture participant, or shareholder of the contractor ... and who has been certified under section 25-18.5-106."

In `citations-local-CO.csv`, in `notes`, replace:
> Consultant may be a certified industrial hygienist or a state-certified industrial hygienist (101(4))
with:
> Consultant is a certified industrial hygienist or industrial hygienist independent of the contractor and certified under 25-18.5-106 (101(4))

### edu-indoor-heat-longmont: MINOR (602.2's exception dropped)

Source, 2024 IPMC 602.2: "Dwellings shall be provided with heating facilities capable of maintaining a room temperature of 68°F ... Exception: In areas where the average monthly temperature is above 30°F (-1°C), a minimum temperature of 65°F (18°C) shall be maintained." The row gives exception 2 for 602.3 but not 602.2's.

Replace:
> Separately, every dwelling must have heating facilities able to keep 68°F in those rooms at the design temperature, and cooking appliances
with:
> Separately, every dwelling must have heating facilities able to keep 68°F in those rooms at the design temperature (65°F where the average monthly temperature is above 30°F), and cooking appliances

### edu-junk-rubbish-rats-longmont: MINOR (the emergency exception to the 14 days dropped)

Source, 9.04.160(A): "Whenever an authorized officer finds that a nuisance exists under this chapter, and places the public health, or safety or welfare in immediate danger, the officer may issue an emergency correction order, which shall comply with section 9.04.150, except that the emergency correction order shall: 1. Allow a time less than 14 days, as is reasonable in the circumstances, to abate the nuisance".

Replace:
> For a nuisance, the city posts a written notice on the property and, where practicable, sends it to the owner, with a correction order allowing at least 14 days.
with:
> For a nuisance, the city posts a written notice on the property and, where practicable, sends it to the owner, with a correction order allowing at least 14 days, or less where the nuisance puts public health, safety or welfare in immediate danger (section 9.04.160).

In `citations-local-CO.csv`, in `citation`, replace:
> Longmont Municipal Code §§ 9.04.100, 9.04.150 (offensive premises; abatement)
with:
> Longmont Municipal Code §§ 9.04.100, 9.04.150, 9.04.160 (offensive premises; abatement; emergency abatement)

### edu-weeds-trees-longmont: MINOR (the height limit's exemption dropped)

Source, 9.32.010(B): "The following are exempt from the height limitation of this subsection: vegetation intended to enhance the natural settings on city golf courses, primary greenways, trails, and parks; and production crops on agricultural properties."

Replace:
> the right-of-way includes the untraveled part of a street or alley (section 9.32.010(B)).
with:
> the right-of-way includes the untraveled part of a street or alley, and production crops on agricultural properties are exempt from the height limit (section 9.32.010(B)).

### edu-solid-fuel-high-pollution-days-longmont: MINOR (the code puts the exemption on the person operating the device)

Source, 16.44.020(A): "It is unlawful for any person to operate a solid fuel-fired heating device during a high pollution day unless that person has an exemption granted pursuant to section 16.44.030." Section 16.44.030 doesn't say who applies or whether an exemption granted to one person covers another, so an exemption in the landlord's name may not cover the tenant who runs the stove.

Replace:
> your tenant can't lawfully use it on a high pollution day unless an exemption covers it. The cautious course is for you to apply for and renew the exemption each year, post the certificate, and tell the tenant in writing about high pollution days and where to check for them.
with:
> your tenant can't lawfully use it on a high pollution day without an exemption. The code requires the person operating the device to have the exemption (section 16.44.020(A)) and doesn't say whether one granted to you covers your tenant, so the cautious course is for the tenant who will use the device to apply for and renew the exemption each year, with your help on the facts about the device, and post the certificate, and for you to tell the tenant in writing about high pollution days and where to check for them.

In `notes`, replace:
> Who may apply for an exemption isn't stated ('the applicant'); the row gives the cautious course of the owner applying.
with:
> Who may apply for an exemption isn't stated ('the applicant'), but 16.44.020(A) requires 'that person' operating the device to have one; the row gives the cautious course of the tenant who operates it holding the exemption.

### edu-backyard-hens-longmont: MINOR (the setback's exception for existing coops dropped)

Source, 7.04.130(A)(5)(g)(vii): "Be at least six feet from any other structure and at least six feet from any side or rear property line, except that any coop in existence as of February 1, 2009, shall be exempt from this setback requirement, provided such coop meets the requirements of this subsection and provided, further, that the owner of such existing coop obtains the agreement of any neighbor whose property abuts such existing coop."

Replace:
> and sit at least six feet from any other structure and from the side and rear property lines.
with:
> and sit at least six feet from any other structure and from the side and rear property lines (a coop that existed on February 1, 2009, and meets the other rules is exempt from these distances if its owner has the agreement of every neighbor whose property abuts it).

In `notes`, replace:
> 7.04.130(A)(5)(g)(vi) (coop not between the rear of the structure and the front lot line) and the 2009 setback exception for existing coops not stated;
with:
> 7.04.130(A)(5)(g)(vi) (coop not between the rear of the structure and the front lot line) not stated; the 2009 setback exception for existing coops stated;

## OK

- edu-short-term-rental-longmont
- edu-lodging-tax-longmont
- edu-home-marijuana-grow-longmont
- edu-registered-offenders-longmont
- edu-water-charges-tenants-longmont
- edu-water-wastewater-owner-liable-longmont
- edu-trash-recycling-longmont
- edu-property-maintenance-code-longmont
- edu-sidewalk-snow-longmont
- edu-junked-vehicles-longmont
- edu-household-definition-longmont
- edu-accessory-dwelling-longmont
