# Independent check, round 1 (SOP rule 80): 19 Westminster rows, 2026-12-04

Checker: a fresh agent that did not draft the rows. I only read: no CSV edits, nothing fetched. Sources, all from disk:
- `~/local-corpus-build/CO/westminster/code-2026-12-03/derived/layout.txt` (through `tools/sec.py`). Sections read whole: 1-8-1; 1-23-1 to 1-23-3, 1-23-12 to 1-23-14; 4-1-2, 4-1-5 to 4-1-7, 4-1-9, 4-1-21, 4-1-22, 4-1-28, 4-1-35; 4-2-6(33); 4-4-1 to 4-4-4; 5-7-2; 5-12-1 to 5-12-9; 5-24-1 to 5-24-12; 6-3-5(C); 6-7-1 (Domestic animal, Household, Owner); 6-7-12 (whole, with (J) and (K)); 6-7-19, 6-7-20; 6-12-1 (Enclosed), 6-12-2; 6-13-2, 6-13-3(A)(2), (16), (29), 6-13-4, 6-13-5, 6-13-7; 6-17-1 to 6-17-6; 8-1-3 to 8-1-5, 8-1-10, 8-1-11, 8-1-13, 8-1-16; 8-4-1 to 8-4-6; 8-7-9, 8-7-14; 8-8-5(H)-(L); 8-13-4, 8-13-6; 9-1-5; 9-8-3, 9-8-4; 11-4-18; 11-12-1 to 11-12-18.
- State corpus (2026 C.R.S.): 18-18-406(3) (whole, with (3)(b)-(c)); 25-1.5-106(8.5)(a.5)(I), (8.6)(a)(I.5); 25-14-203(7), 25-14-204(1)(p), 25-14-207(2)(a); 29-20-111 (whole); 30-11-107.5(1); 31-15-401(1)(c)-(d); 38-12-402(1); 38-12-503(6); 38-45-104(1)-(4); 24-34-502(1)(a). I searched title 38 article 12 for landlord-entry provisions.
- Parent and pointer rows in `lease-clauses.csv`: `snow-removal`, `landscaping-irrigation`, `no-sublet-assign`, `landlords-access-co`, `pet-policy`, `assistance-animal-accommodation-co`, `smoking-policy`, `edu-rental-inspection-co`, `edu-no-landlord-registration-rule-co`, `edu-heating-duty-co`, `edu-no-sex-offender-occupancy-rule-co`, `edu-cannabis-co`, `edu-municipal-utility-lien-co`, `edu-alarm-duties-co`, `edu-nuisance-co`, `edu-no-recycling-notice-rule-co`, `edu-children-occupancy-co`, `edu-utility-apportionment-co`, `edu-rent-tax-co`.

**Result: 1 serious and 11 minor findings in 12 rows (12 bodyText replacements, 1 citation note fix, 2 citation rows added).**
- **Quotes:** every quote matches the layout text.
- **State law:** no row says local law overrides state law. No title or bodyText holds a research or team note.
- **Entry law:** the drafter is right that C.R.S. title 38, article 12 has no general landlord-entry statute.
  - The only entry provisions are 38-12-503(6) (entry for remedial action), 38-12-1004 (bed bugs), 38-12-211 (mobile home parks) and the lien entry in title 38.
  - The inspections row keeps the city's entry and the landlord's own entry apart, as it should. Its summary of the 503(6) exceptions is too loose (below).
- **Penalties:** 1-8-1 is applied correctly throughout:
  - 11-12-14(D), 8-4-2(B) and 6-17-6 name imprisonment, so they are criminal.
  - 5-12-7(C) and 8-1-16(A) name only a fine and have no counterpart state criminal statute, so they are civil, fine only.
  - The conflicting 6-7-12(J) (Ord. No. 4302, 2025) and (K) (Ord. No. 4139 history) are stated correctly in both animal rows, newest first. Under (K), the bee rules ((H)) and the pet limit ((A)) are criminal and the chicken rules ((I)) are civil, as the rows say.
- **Administrative citations:** 1-23-1(B) reaches Title VIII ch. 1 and Title XI. 5-24-9 extends it to the STR Code. The rows say so. 1-23-3(E) makes the remedies cumulative, so "instead" is wrong in four rows (below).
- **Assistance animals:** the pet row quotes the city's count sentence and its own deference sentence (6-7-12(A)(2): a conflicting state or federal statute or regulation controls). It says fair-housing law controls the landlord's decision and not to refuse or delay an animal over the count. That is right. Leaving the count's application to an accommodated animal "for the courts" is a fair hedge.
- **Offender row:** stated narrowly. It reaches only persons found sexually violent predators under C.R.S. 18-3-414.5, only with knowledge, and gives all three 6-17-4(B) exceptions.
- **31-15-401(1)(c):** stated in the statute's terms. "For the courts" on a home rule city is consistent with Fort Collins and Denver.
- **25-14 entryway:** Ord. No. 3977 (March 25, 2019) is after the January 1, 2019 cutoff in 25-14-207(2)(a)(II)(B). So the 25-foot cautious course is right.

## FINDINGS

### edu-home-marijuana-grow-westminster: SERIOUS (the registered patient and caregiver 24-plant exception is dropped, and Westminster's per-person rule is the case where it may apply)

Source, C.R.S. 18-18-406(3)(a)(II)(B): "Except as provided in section 25-1.5-106 (8.5)(a.5)(I) or section 25-1.5-106 (8.6)(a)(I.5) for a medical marijuana patient or a primary caregiver with a twenty-four-marijuana-plant-count exception to subsection (3)(a)(II)(A) of this section, it is not a violation of subsection (3)(a)(II)(A) of this section if a county, municipality, or city and county law expressly permits ..."

Source, C.R.S. 25-1.5-106(8.5)(a.5)(I): "Unless otherwise expressly authorized by local law, it is unlawful for a patient to possess at or cultivate on a residential property more than twelve marijuana plants regardless of the number of persons residing, either temporarily or permanently, at the property; except that it is unlawful for a patient to possess at or cultivate on or in a residential property more than twenty-four marijuana plants regardless of the number of persons residing, either temporarily or permanently, at the property if a patient: (A) Lives in a county, municipality, or city and county that does not limit the number of marijuana plants that may be grown on or in a residential property; (B) Registers pursuant to this subsection (8.5) with the state licensing authority's registry; and (C) Provides notice to the applicable county, municipality, or city and county of his or her residential cultivation operation if required by the jurisdiction." (8.6)(a)(I.5) is the same for a registered primary caregiver.

The row itself says Westminster "has no limit per home". Under (A), that is exactly when a registered patient or caregiver may grow up to 24. The row instead says the 12-plant limit "applies to the whole home" and that knowingly allowing more than 12 is "itself a state offense". Both are wider than the statute.

Replace:
> Nothing in Westminster's code expressly permits more than 12, so the state's limit applies to the whole home.
with:
> Nothing in Westminster's code expressly permits more than 12, so the state's limit applies to the whole home, with one exception: a medical marijuana patient or primary caregiver registered with the state's registry may have up to 24 plants on a residential property in a city that doesn't limit the number of plants grown on or in a residential property, after giving the city any notice it requires (C.R.S. 25-1.5-106(8.5)(a.5)(I), (8.6)(a)(I.5)). Westminster's limit is per person, not per home, so whether a registered patient or caregiver may have 24 plants at a Westminster home is for the courts.

Replace:
> Since knowingly allowing more than 12 is itself a state offense, act on any grow you learn exceeds it.
with:
> Since knowingly allowing more than 12 is a state offense unless the registered patient or caregiver exception applies, act on any grow you learn exceeds 12. Your lease may still limit or ban growing, and a request to grow as a disability accommodation is a fair-housing question (see Colorado's entry on cannabis).

In `citations-local-CO.csv`, in `notes`, replace:
> Unlawful to knowingly cultivate, or knowingly allow, more than twelve plants on or in a residential property ((3)(a)(II)(A)) unless a local law expressly permits more and the plants are enclosed and locked ((3)(a)(II)(B));
with:
> Unlawful to knowingly cultivate, or knowingly allow, more than twelve plants on or in a residential property ((3)(a)(II)(A)) unless a local law expressly permits more and the plants are enclosed and locked ((3)(a)(II)(B)), except for a medical patient or primary caregiver with a 24-plant-count exception under 25-1.5-106(8.5)(a.5)(I) or (8.6)(a)(I.5);

In `citations-local-CO.csv`, add:
> edu-home-marijuana-grow-westminster,LANDLORD_EDUCATION,0883835,"C.R.S. 25-1.5-106(8.5)(a.5)(I), (8.6)(a)(I.5)",READ,NEEDS_REVIEW,,2026-12-04,,"Read 2026-12-04 (2026 C.R.S. title 25). Unless local law expressly authorizes more, a patient or primary caregiver may not have more than twelve plants on a residential property; up to twenty-four if the patient or caregiver lives where the local government does not limit plants grown on or in a residential property, is registered with the state licensing authority's registry, and gives any notice the jurisdiction requires."

### edu-nuisance-occupant-crimes-westminster: MINOR (the state's call-for-help protection is wider in the row than in the statute)

Source, C.R.S. 38-12-402(1): "A landlord shall not include in a residential rental agreement or lease agreement for housing a provision authorizing the landlord to terminate the agreement, or to impose a penalty on or take any adverse action against a tenant, for calls made by the tenant for peace officer assistance or other emergency assistance in response to a situation involving unlawful sexual behavior, stalking, domestic violence, or domestic abuse."

Replace:
> Any court action to remove a tenant is an eviction under state law, with its notices and its protections for tenants who call the police or for emergency help (see Colorado's entry on municipal nuisance fines).
with:
> Any court action to remove a tenant is an eviction under state law, with its notices and its protections for victims of domestic violence and for tenants who call the police or for emergency help in a situation involving domestic violence, domestic abuse, unlawful sexual behavior or stalking (see Colorado's entry on municipal nuisance fines).

### edu-rental-code-westminster: MINOR (administrative citations are cumulative, not instead)

Source, 1-23-3(E): "Enforcement actions are intended to be cumulative in nature. The City may pursue one or more civil, criminal, and administrative actions, fees, fines, sentences, penalties, judgments, and remedies and may do so simultaneously or in succession."

Replace:
> The city may instead issue administrative citations of up to $150 for a first, $500 for a second and $999 for a third or later citation for the same violation (sections 1-23-1(B), 1-23-13).
with:
> The city may also, or instead, issue administrative citations of up to $150 for a first, $500 for a second and $999 for a third or later citation for the same violation (sections 1-23-1(B), 1-23-3(E), 1-23-13).

### edu-sidewalk-snow-westminster: MINOR (administrative citations are cumulative, not instead)

Source: 1-23-3(E), quoted above.

Replace:
> and the city may instead issue administrative citations of up to $150 for a first, $500 for a second and $999 for a third or later citation (sections 8-1-16(A), 1-8-1, 1-23-1(B), 1-23-13).
with:
> and the city may also, or instead, issue administrative citations of up to $150 for a first, $500 for a second and $999 for a third or later citation (sections 8-1-16(A), 1-8-1, 1-23-1(B), 1-23-3(E), 1-23-13).

### edu-weeds-turf-westminster: MINOR (administrative citations are cumulative, not instead)

Source: 1-23-3(E), quoted above.

Replace:
> and the city may instead issue administrative citations of up to $150, $500 and $999 (sections 8-1-16(A), 1-8-1, 1-23-13). A rental must also meet
with:
> and the city may also, or instead, issue administrative citations of up to $150, $500 and $999 (sections 8-1-16(A), 1-8-1, 1-23-3(E), 1-23-13). A rental must also meet

### edu-trash-junk-westminster: MINOR (administrative citations are cumulative, not instead)

Source: 1-23-3(E), quoted above.

Replace:
> and the city may instead issue administrative citations of up to $150, $500 and $999 (sections 8-1-16(A), 1-8-1, 1-23-13). A refrigerator
with:
> and the city may also, or instead, issue administrative citations of up to $150, $500 and $999 (sections 8-1-16(A), 1-8-1, 1-23-3(E), 1-23-13). A refrigerator

### edu-smoking-common-areas-westminster: MINOR (an owner may designate smoking areas only in places the ban doesn't already cover)

Source, 6-13-5(A): "The owner or manager of any place not specifically listed in Section 6-13-3, W.M.C., including a place otherwise exempted under section 6-13-4, W.M.C., may post signs prohibiting smoking. ... The owner or manager of any place not specifically listed in Section 6-13-3, W.M.C., may post signs designating permissible tobacco smoking areas but may not allow smoking of marijuana."

As written, the row could be read as letting an owner designate a smoking area in a common hallway or entryway, which 6-13-3(A)(16) and (29) ban.

Replace:
> An owner or manager may post signs making any place, including an exempt one, no-smoking, which brings it under the city's ban, and may designate tobacco smoking areas but may not allow marijuana smoking in them (section 6-13-5(A)).
with:
> An owner or manager may post signs making any place the ban doesn't already cover, including an exempt one, no-smoking, which brings it under the city's ban. In those places only, not in common areas or entryways, an owner or manager may designate tobacco smoking areas but may not allow marijuana smoking in them (section 6-13-5(A)).

### edu-pet-limit-westminster: MINOR (fish have no limit of their own)

Source, 6-7-12(A)(2): "This subsection (A) shall not include fish." Source, 6-7-1: domestic animal "expressly does not include bees or chickens." Bees and chickens have their own limits in 6-7-12(H) and (I). Fish have none.

Replace:
> but not fish, bees or chickens, which have their own limits (sections 6-7-1, 6-7-12(A)).
with:
> but not bees or chickens, which have their own limits; fish don't count toward the limit (sections 6-7-1, 6-7-12(A), (H), (I)).

### edu-rental-license-westminster: MINOR (the license is kept on site)

Source, 5-12-5(D): "The owner or agent shall maintain the license on site and produce it upon request. Posting of the license at the rental property is not required."

Replace:
> Keep the license and show it when asked; you don't have to post it at the property (section 5-12-5(D)).
with:
> Keep the license on site and show it when asked; you don't have to post it at the property (section 5-12-5(D)).

### edu-occupancy-floor-area-westminster: MINOR ("similar grounds" widens the statute's two grounds)

Source, C.R.S. 29-20-111(3): "Local governments retain the authority to implement residential occupancy limits based only on: (a) Demonstrated health and safety standards, such as international building code standards, fire code regulations, or Colorado department of public health and environment wastewater and water quality standards; or (b) Local, state, federal, or political subdivision affordable housing program guidelines."

Replace:
> allows limits based only on demonstrated health and safety standards and similar grounds (C.R.S. 29-20-111(3));
with:
> allows limits based only on demonstrated health and safety standards or affordable housing program guidelines (C.R.S. 29-20-111(3));

### edu-rental-inspections-westminster: MINOR (the 503(6) notice exceptions are narrower than "an emergency")

Source, C.R.S. 38-12-503(6)(a)(III): "Provide the tenant with written notice at least twenty-four hours in advance of entry to the dwelling unit if entry to the dwelling unit is necessary to commence or maintain remedial action; except that the landlord is not required to provide advance notice when the condition materially and imminently threatens an individual's life, health, or safety or when the condition poses an active and ongoing threat of causing, and, without immediate remediation, would cause, substantial and material damage to the residential premises."

Replace:
> state law requires 24 hours' written notice before you enter to start or continue repairs of a condition that makes the unit uninhabitable, unless the condition is an emergency (C.R.S. 38-12-503(6)(a)(III)).
with:
> state law requires 24 hours' written notice before you enter to start or continue repairs of a condition that makes the unit uninhabitable, unless the condition imminently threatens someone's life, health or safety, or would cause substantial damage to the property without immediate repair (C.R.S. 38-12-503(6)(a)(III)).

### edu-smoke-co-alarms-westminster: MINOR (a cited section has no citation row)

Source: the row's penalty sentence cites "sections 11-12-14(D), 1-8-1", but the row's citation lines cover 11-12-1(D), 11-12-5, 5-24-4(D)(7), C.R.S. 38-45-104 and 1-8-1 only.

In `citations-local-CO.csv`, add:
> edu-smoke-co-alarms-westminster,LANDLORD_EDUCATION,0883835,Westminster Municipal Code § 11-12-14 (Rental Code unlawful conduct and penalty),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04. Unlawful for owner or agent to lease or allow occupancy of a noncomplying dwelling (A); fine or imprisonment or both under 1-8-1, each day separate (D); public nuisance (E); license action (F)."

## OK

- edu-indoor-heat-westminster
- edu-rental-site-standards-westminster
- edu-short-term-rental-westminster
- edu-lodging-tax-westminster
- edu-registered-offenders-westminster
- edu-bees-chickens-westminster
- edu-water-sewer-owner-liable-westminster
