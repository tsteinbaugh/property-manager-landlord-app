# Independent check, round 1 (SOP rule 80): 18 Wheat Ridge rows, 2026-12-04

Checker: a fresh agent that did not draft the rows. Read only: no CSV edits, nothing fetched. Sources, all from disk:
- `~/local-corpus-build/CO/wheat-ridge/code-2026-12-03/derived/columns.txt`: a full column-split copy of the publication PDF made for this check with the drafter's `tools/cols.py` (pages 1-1,260, no character-count mismatches). Sections read whole: 1-5 (a), (b), 1-6; 2-80 to 2-84, 2-92, 2-93; 4-3, 4-9, 4-31, 4-34; 5-35, 5-36, 5-75(a), 5-82; 9-22 (Entryway, Smoking), 9-23, 9-24, 9-25, 9-26, 9-28, 9-41, 9-41.1, 9-42, 9-43; 11-500 to 11-506; 13-41, 13-42.5; 14-2 (court of record); 15-1 to 15-12, 15-15, 15-18, 15-19, 15-24 to 15-27, 15-30 to 15-40, 15-50 to 15-58; 16-4, 16-61, 16-68, 16-103(a), (b); 22-100; 24-50, 24-51; 26-123 (Family, Dwelling unit, Short-term rental, Short-term rental host, Rooming house and boardinghouse), 26-204 (household pets row; rooming and boardinghouses row), 26-501.G, 26-606, 26-640, 26-645, 26-646, 26-802 to 26-804.A, 26-808, 26-810, 26-1004 to 26-1007.
- State corpus (2026 C.R.S.): 13-10-113 (whole); 18-18-406(3); 25-1.5-106(8.5)(a.5), (8.6)(a)(I.5); 25-14-203(7), 25-14-204(1)(p), (ff), 25-14-205, 25-14-206, 25-14-207, 25-14-208; 29-20-111 (whole); 29-35-403(2)(b), (3)(g); 30-11-107.5(1); 31-15-401(1)(c), (d); 38-12-402(1).
- IPMC 2024 base text from `~/local-corpus-build/CO/_model-codes-2026-12-02/chrome/` (301.2, 304.14, 404.4.1, 404.5, 601.2, 602.2, 602.3, 602.5).
- Library rows: `snow-removal`, `edu-no-flood-disclosure-rule-co`, `edu-heating-duty-co`.

**Result: 1 serious and 17 minor findings in 13 rows (17 text replacements, 1 title replacement, 4 citation replacements, 6 citation rows added); 5 rows OK.**

- **Quotes** match the column copy in every row.
- **No row says local law overrides state law.** The household, ADU and marijuana rows say the state rule controls or applies. No research or team notes in any title or bodyText.
- **1-5(a)'s "notwithstanding" sentence:** the drafter's reading holds. Ord. No. 1834 (January 26, 2026) deleted the old "where no specific penalty is provided therefor" and added "Notwithstanding any penalty provisions in this Code to the contrary", so the general maximum ($2,650, 364 days, or both) displaces a lower or higher chapter maximum: 16-4(b) ($25 to $1,000 or one year), 26-810 ($1,000 or one year), 9-43 (a fine up to $1,000), 4-3(a). Stating the chapter figure beside the general one is right. Three gaps:
  - **16-68(f)** ("No imprisonment may be ordered") is a contrary penalty provision too. The snow row applies 1-5(a)'s fine but treats 16-68(f)'s bar on jail as settled (below).
  - **26-1006.C**, the zoning chapter's own criminal penalty ($1,000 or 180 days), is missed in the four zoning rows (below).
  - **1-5(b)**, left out of every row by drafting choice, holds the court to state limits "when such offenses are for conduct identical to a state offense". This matters where the conduct plainly matches a state offense: the smoking row (state petty offense, C.R.S. 25-14-208). Fixes are given there and in the noise row.
- **Flood (26-808.G):**
  - The rule binds the owner of property wholly or partly in the SFHA that is made available for rent, lease or other tenant occupancy.
  - It must disclose "the existence and boundaries of the floodplain on the property" to each potential tenant.
  - "At a minimum", the disclosure goes in "the lease, rental agreement or other written instrument". The row narrows that to "the lease itself" (below).
  - No deadline is printed, so the row's before-signing cautious course is right.
- **Defenses:** 15-33's two prongs are joined by "and" (both needed, first action only); 15-56's by "or". Both rows quote them right. The chronic nuisance row's 15-53(e) defense is stated as written.
- **31-15-401(1)(c):** "for the courts" on its reach over a home rule city is consistent with earlier places. The four rows stating it drop "on the property" (below; the same fix as Thornton round 2).
- **Court of record:** 14-2 makes the municipal court one, so 13-10-113(1)(a)'s 364-day cap (not (1.5)'s $300 cap) is the right state limit.

## FINDINGS

### edu-home-marijuana-grow-wheat-ridge: SERIOUS (24-plant medical exception dropped; Wheat Ridge sets no plant count)

Source, C.R.S. 25-1.5-106(8.5)(a.5)(I): "Unless otherwise expressly authorized by local law, it is unlawful for a patient to possess at or cultivate on a residential property more than twelve marijuana plants ...; except that it is unlawful for a patient to possess at or cultivate on or in a residential property more than twenty-four marijuana plants ... if a patient: (A) Lives in a county, municipality, or city and county that does not limit the number of marijuana plants that may be grown on or in a residential property; (B) Registers pursuant to this subsection (8.5) with the state licensing authority's registry; and (C) Provides notice to the applicable county, municipality, or city and county of his or her residential cultivation operation if required by the jurisdiction." (8.6)(a)(I.5) is the same for a primary caregiver. C.R.S. 18-18-406(3)(a)(II)(B) keeps that exception to the 12-plant rule.

Wheat Ridge's 26-640.B limits floor area (25 percent), not the number of plants. The row itself says "The city sets no plant count". So the 24-plant exception applies on the statute's words. The row states 12 as the limit for everyone and tells the landlord never to let a tenant exceed it.

Replace:
> the growing area itself must be enclosed and locked (C.R.S. 18-18-406(3)(a)(II)(A), (3)(b)).
with:
> the growing area itself must be enclosed and locked (C.R.S. 18-18-406(3)(a)(II)(A), (3)(b)). One exception: because the city doesn't limit the number of plants that may be grown on or in a residential property, a medical marijuana patient or primary caregiver who is registered with the state licensing authority's registry, and gives the city any notice it requires, may have up to 24 plants on or in a residential property (C.R.S. 18-18-406(3)(a)(II)(B); 25-1.5-106(8.5)(a.5)(I), (8.6)(a)(I.5)).

Replace:
> Because the state's limit also reaches anyone who knowingly allows more than 12 plants, never knowingly let a tenant exceed it.
with:
> Because the state's limit also reaches anyone who knowingly allows more plants than it permits, never knowingly let a tenant exceed it. A lease that allows growing may set a lower count, such as 12.

Source, 26-1006.C: "Any person violating any of the provisions of this chapter shall be guilty of a misdemeanor and, upon conviction of such violation, shall be subject to a fine not to exceed one thousand dollars ($1,000.00) or imprisonment not to exceed one hundred eighty (180) days, or both such fine and imprisonment". The row's penalty line misses it (MINOR; see the zoning penalty note in the rooming houses finding).

Replace:
> each day a separate offense (sections 26-1004, 1-5(a)); the city may also bring a civil action
with:
> each day a separate offense (sections 26-1004, 1-5(a)); the zoning code's own criminal-action section, for a violation not abated by the deadline in the city's notice, prints a fine of up to $1,000, up to 180 days in jail, or both (section 26-1006); the city may also bring a civil action

In `citations-local-CO.csv`, add:
> edu-home-marijuana-grow-wheat-ridge,LANDLORD_EDUCATION,0884440,"C.R.S. 25-1.5-106(8.5)(a.5)(I), (8.6)(a)(I.5)",READ,NEEDS_REVIEW,,2026-12-04,,"Read 2026-12-04 (2026 C.R.S. title 25). Unless local law expressly authorizes more, a patient or primary caregiver may not have more than twelve plants on a residential property; up to twenty-four if the patient or caregiver lives where the local government does not limit the number of plants grown on or in a residential property, is registered with the state licensing authority's registry, and gives any notice the jurisdiction requires. Wheat Ridge's 26-640.B limits floor area, not plant count."

In `citations-local-CO.csv`, add:
> edu-home-marijuana-grow-wheat-ridge,LANDLORD_EDUCATION,0884440,"Wheat Ridge Code of Laws §§ 2-80 to 2-83, 2-92, 2-93 (administrative enforcement)",READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04. 2-80 (as amended by Ord. No. 1840, 6-8-26) covers chapter 26; administrative citation only after a notice of violation with 10 days to correct (2-82(c), 2-83(a)); no single fine over $1,000 (2-92(a))."

In `citations-local-CO.csv`, in `citation`, replace (the row for `edu-home-marijuana-grow-wheat-ridge`):
> Wheat Ridge Code of Laws §§ 26-1004, 26-1005 (zoning violations and civil enforcement)
with:
> Wheat Ridge Code of Laws §§ 26-1004 to 26-1006 (zoning violations, civil enforcement, criminal actions)

### edu-flood-hazard-lease-disclosure-wheat-ridge: MINOR (the code allows the lease, rental agreement or other written instrument, not only the lease)

Source, 26-808.G: "The owner of any property located in whole or in part within the special flood hazard area that is made available for rent, lease or any other form of tenant occupancy shall disclose to each potential tenant the existence and boundaries of the floodplain on the property. At a minimum, such disclosure must be included in the lease, rental agreement or other written instrument."

The row and its title say the disclosure must be in "the lease itself". That is the cautious course, but the code also accepts a rental agreement or another written instrument.

In `title`, replace:
> In the Flood Hazard Area, the Lease Must Disclose the Floodplain on the Property
with:
> In the Flood Hazard Area, Disclose the Floodplain on the Property in Writing

Replace:
> and to put that disclosure in the lease itself:
with:
> and, at a minimum, to put that disclosure in the lease, rental agreement or other written instrument (the cautious course is the lease itself):

Replace:
> - **What the lease must say.** That the floodplain exists on the property
with:
> - **What the disclosure must say.** That the floodplain exists on the property

### edu-short-term-rental-wheat-ridge: MINOR ("instead": the STR remedies are cumulative and concurrent)

Source, 11-506(d): "The enforcement processes and penalties set forth herein are cumulative and concurrent in nature. The city's initiation of one process does not preclude or bar the city's pursuit of any other right, remedy or process."

Replace:
> The city may instead use administrative citations, after a notice of violation with 10 days to correct, of up to $1,000 each (sections 11-506(c), 2-82(c), 2-83(a), 2-92(a));
with:
> The city may also use administrative citations, after a notice of violation with 10 days to correct, of up to $1,000 each, and these processes are cumulative and concurrent (sections 11-506(c), (d), 2-82(c), 2-83(a), 2-92(a));

### edu-sidewalk-snow-wheat-ridge: MINOR (16-68(f)'s jail bar stated as settled against 1-5(a); 16-4(b)'s printed maximum missing)

Source, 16-68(f): "No imprisonment may be ordered in judgment for a violation hereof." Source, 1-5(a): "Notwithstanding any penalty provisions in this Code to the contrary, ... shall be punished by a fine of not more than two thousand six hundred fifty dollars ($2,650.00), or by imprisonment for a period not exceeding three hundred sixty-four (364) days, or both". Source, 16-4(b): "a fine of not less than twenty-five dollars ($25.00) but not exceeding one thousand dollars ($1,000.00) per violation or count, or by imprisonment not exceeding one (1) year, or by both".

The row applies 1-5(a)'s fine over 16-4(b) but keeps 16-68(f)'s bar on jail as if 1-5(a) didn't reach it. On the drafter's own reading of "notwithstanding", 16-68(f) is a contrary penalty provision too. Whether it survives is for the courts.

Replace:
> The fine is at least $25 (section 16-4(b)), with the general penalty's $2,650 as the maximum (section 1-5(a)), and "No imprisonment may be ordered in judgment for a violation hereof" (section 16-68(f)).
with:
> The chapter's penalty section prints a fine of $25 to $1,000, up to one year in jail, or both (section 16-4(b)), and the snow section says "No imprisonment may be ordered in judgment for a violation hereof" (section 16-68(f)). The code's general penalty applies "Notwithstanding any penalty provisions in this Code to the contrary": a fine of up to $2,650, up to 364 days in jail, or both (section 1-5(a)). Whether it overrides the snow section's bar on jail is for the courts.

### edu-smoking-common-areas-wheat-ridge: MINOR (1-5(b): the conduct is a state petty offense, so the court's limits are lower)

Source, 1-5(b): "Notwithstanding subsection (a), the municipal court is limited to the penalty limits set forth in CRS 18-1.3-501(a.5) and 503(1.5) for offenses under this code when such offenses are for conduct identical to a state offense. ... Petty offenses: up to three hundred dollar ($300.00) fine/ten (10) days imprisonment or both". Source, C.R.S. 25-14-208(1)-(3): "(1) It is unlawful for a person who owns, manages, operates, or otherwise controls the use of a premises subject to this part 2 to violate any provision of this part 2. (2) It is unlawful for a person to smoke in an area where smoking is prohibited pursuant to this part 2. (3) Except as otherwise provided in section 25-14-208.5, a person who violates this part 2 is guilty of a petty offense."

9-28(a) and (b) restate 25-14-208(1) and (2), and the common areas and entryways in 9-23(a)(16), (34) are those in 25-14-204(1)(p), (ff). So smoking where the state Act bans it is conduct identical to a state petty offense, and the row's $2,650 / 364 days overstates the court's limit. 9-28(a)'s "knowingly permit" and the city's wider any-doorway entryway may not be identical; hence "where".

Replace:
> (sections 1-5(a), 1-6), and the city may use administrative citations
with:
> (sections 1-5(a), 1-6), but where the conduct is identical to a state offense the municipal court is held to the state's limits (section 1-5(b)): smoking where Colorado's Clean Indoor Air Act bans it, or an owner's or manager's violation of that Act, is a state petty offense (C.R.S. 25-14-208), for which the limit is a fine of up to $300, up to 10 days in jail, or both. The city may also use administrative citations

In `citations-local-CO.csv`, add:
> edu-smoking-common-areas-wheat-ridge,LANDLORD_EDUCATION,0884440,C.R.S. 25-14-208(1)-(3),READ,NEEDS_REVIEW,,2026-12-04,,"Read 2026-12-04 in the 2026 C.R.S. title 25 (state corpus). Unlawful for an owner, manager, operator or person controlling the use of premises to violate part 2, and for anyone to smoke where part 2 bans it; a violation is a petty offense, each day separate. With Wheat Ridge 1-5(b), the municipal court's petty-offense limit ($300, 10 days) applies to identical conduct."

### edu-disorderly-house-noise-wheat-ridge: MINOR (31-15-401(1)(c)'s "on the property"; 1-5(b); citation rows for 15-34 and 15-51)

Source, C.R.S. 31-15-401(1)(c): "a municipal ordinance may impose liability on the owner of real property for a nuisance committed on the property by a tenant in lawful possession of the property only if the municipality notifies the property owner and tenant of the nuisance before a fine or other liability is imposed".

Replace:
> for a nuisance your tenant in lawful possession commits only if
with:
> for a nuisance your tenant in lawful possession commits on the property only if

Source, 1-5(b) (quoted under the smoking row). Unreasonable noise near a residence the person has no right to occupy may match a state offense, so the general maximum isn't always the court's limit.

Replace:
> and each day a violation continues is a separate offense (sections 1-5(a), 1-6).
with:
> and each day a violation continues is a separate offense (sections 1-5(a), 1-6); where the conduct is identical to a state offense, the court is held to the state's lower limits (section 1-5(b)).

The row cites 15-34 and 15-51 (disturbing the peace counts toward specified crime and chronic nuisance property) without citation rows.

In `citations-local-CO.csv`, add:
> edu-disorderly-house-noise-wheat-ridge,LANDLORD_EDUCATION,0884440,"Wheat Ridge Code of Laws §§ 15-34 (proscribed acts), 15-51 (nuisance violation)",READ,NEEDS_REVIEW,,2026-12-04,,"Read 2026-12-04. Disturbing the peace under 16-101 to 16-110 is a proscribed act toward specified crime property (15-34(8)); a nuisance violation includes any conviction under chapters 4, 8, 15, 16, 21, 24 and 26 (15-51)."

### edu-crime-property-wheat-ridge: MINOR (31-15-401(1)(c)'s "on the property")

Source, C.R.S. 31-15-401(1)(c), as quoted above.

Replace:
> for a nuisance your tenant in lawful possession commits only if
with:
> for a nuisance your tenant in lawful possession commits on the property only if

### edu-chronic-nuisance-property-wheat-ridge: MINOR (31-15-401(1)(c)'s "on the property")

Source, C.R.S. 31-15-401(1)(c), as quoted above.

Replace:
> for a nuisance your tenant in lawful possession commits only if
with:
> for a nuisance your tenant in lawful possession commits on the property only if

### edu-weeds-trash-junk-wheat-ridge: MINOR (31-15-401(1)(c)'s "on the property")

Source, C.R.S. 31-15-401(1)(c), as quoted above.

Replace:
> for a nuisance your tenant in lawful possession commits only if
with:
> for a nuisance your tenant in lawful possession commits on the property only if

### edu-rooming-houses-wheat-ridge: MINOR (26-1006.C's zoning penalty missing; no citation row for C.R.S. 29-20-111)

Source, 26-1006: "When an alleged violation of any of the provisions of this chapter 26, has not been voluntarily abated within the time specified in any notice issued by the city: ... C. Any person violating any of the provisions of this chapter shall be guilty of a misdemeanor and, upon conviction of such violation, shall be subject to a fine not to exceed one thousand dollars ($1,000.00) or imprisonment not to exceed one hundred eighty (180) days, or both". 26-1004.A routes violations to 1-5, so under the drafter's 1-5(a) reading the general maximum still controls, but, as for 26-810, 16-4 and 9-43, the chapter's printed figure belongs beside it. This applies to the four zoning rows (marijuana above, rooming houses, ADU, vehicles).

Replace:
> and the city may also sue to stop it (sections 26-1004, 26-1005, 1-5(a)).
with:
> and the city may also sue to stop it (sections 26-1004, 26-1005, 1-5(a)). The zoning code's own criminal-action section, for a violation not abated by the deadline in the city's notice, prints a fine of up to $1,000, up to 180 days in jail, or both (section 26-1006).

In `citations-local-CO.csv`, in `citation`, replace (the row for `edu-rooming-houses-wheat-ridge`):
> Wheat Ridge Code of Laws §§ 26-1004, 26-1005 (zoning violations and civil enforcement)
with:
> Wheat Ridge Code of Laws §§ 26-1004 to 26-1006 (zoning violations, civil enforcement, criminal actions)

In `citations-local-CO.csv`, add:
> edu-rooming-houses-wheat-ridge,LANDLORD_EDUCATION,0884440,C.R.S. 29-20-111,READ,NEEDS_REVIEW,,2026-12-04,,Read whole 2026-12-04 in the 2026 C.R.S. title 29 (state corpus). No local limit on the number of people living together in a single dwelling based on familial relationship; silent on renting rooms separately.

### edu-accessory-dwelling-wheat-ridge: MINOR (basement or second-floor size exception dropped; 26-1006.C missing)

Source, 26-646.B.3.b: "As an exception, an attached accessory dwelling unit in a basement or second floor may exceed the size limitations, provided the area does not exceed the area of the first floor of the same structure."

Replace:
> if not larger than the main home; a detached unit may be up to 25 feet high
with:
> if not larger than the main home, and an attached unit in a basement or second floor may exceed these limits if not larger than the first floor of the same structure; a detached unit may be up to 25 feet high

Source, 26-1006.C, quoted under the rooming houses row.

Replace:
> and disobeying the court's order can bring contempt or a fine of up to $1,000 a day (sections 26-1004, 26-1005, 1-5(a)).
with:
> and disobeying the court's order can bring contempt or a fine of up to $1,000 a day (sections 26-1004, 26-1005, 1-5(a)). The zoning code's own criminal-action section, for a violation not abated by the deadline in the city's notice, prints a fine of up to $1,000, up to 180 days in jail, or both (section 26-1006).

In `citations-local-CO.csv`, in `citation`, replace (the row for `edu-accessory-dwelling-wheat-ridge`):
> Wheat Ridge Code of Laws §§ 26-1004, 26-1005 (zoning violations and civil enforcement)
with:
> Wheat Ridge Code of Laws §§ 26-1004 to 26-1006 (zoning violations, civil enforcement, criminal actions)

### edu-vehicles-parking-wheat-ridge: MINOR (26-1006.C missing for the parking rules)

Source, 26-1006.C, quoted under the rooming houses row.

Replace:
> the parking rules are zoning rules (sections 26-1004, 26-1005).
with:
> the parking rules are zoning rules (sections 26-1004, 26-1005), whose own criminal-action section, for a violation not abated by the deadline in the city's notice, prints a fine of up to $1,000, up to 180 days in jail, or both (section 26-1006).

In `citations-local-CO.csv`, in `citation`, replace (the row for `edu-vehicles-parking-wheat-ridge`):
> Wheat Ridge Code of Laws §§ 26-1004, 26-1005 (zoning violations and civil enforcement)
with:
> Wheat Ridge Code of Laws §§ 26-1004 to 26-1006 (zoning violations, civil enforcement, criminal actions)

### edu-household-definition-wheat-ridge: MINOR (no citation row for 5-82)

The row cites "Wheat Ridge Code of Laws section 5-82" for the IPMC's adoption; only the IPMC base-text row is there.

In `citations-local-CO.csv`, add:
> edu-household-definition-wheat-ridge,LANDLORD_EDUCATION,0884440,"Wheat Ridge Code of Laws § 5-82 (2024 IPMC adopted and amended)",READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04 (Ord. No. 1833, 10-27-25). 2024 IPMC adopted; chapter 1 deleted except 102, and 302.4, 303.2, 304.14 and 602.3 rewritten; nothing else amended, so chapter 4's room-area and overcrowding rules (404.4.1, 404.5) apply as published."

## OK

- edu-lodging-tax-wheat-ridge
- edu-property-maintenance-code-wheat-ridge
- edu-indoor-heat-wheat-ridge
- edu-pet-limits-wheat-ridge
- edu-solid-fuel-high-pollution-days-wheat-ridge

Notes for the drafter (no change asked):
- Chronic nuisance: 15-55(a) says no affirmative defenses "except as provided in section 15-56", which sits uneasily with 15-53(e)'s reasonable-care defense. The row states 15-53(e) as the code prints it, which is acceptable.
- 2-82(f) makes administrative, civil and criminal actions "alternative in nature" at any one time, so "may instead" is right in the maintenance and heat rows. 11-506(d) is the exception for short-term rentals.
- 26-646.F.3 lets more than one ADU deemed lawful by August 15, 2026 remain. The row's "one accessory dwelling unit per property" is the rule for new units.
