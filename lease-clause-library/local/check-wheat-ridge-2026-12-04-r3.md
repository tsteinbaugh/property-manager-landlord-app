# Independent check, round 3 (SOP rule 80, last round): 18 Wheat Ridge rows, 2026-12-04

Checker: a fresh agent that drafted none of the rows and ran neither earlier round. Read only: no CSV edits, nothing fetched. Sources, all from disk:
- `~/local-corpus-build/CO/wheat-ridge/code-2026-12-03/derived/columns.txt`. Sections read whole: 1-5, 1-6; 2-80 to 2-84, 2-92, 2-93; 4-3, 4-9, 4-31, 4-34; 5-35, 5-36, 5-75(a), 5-82; 9-22, 9-23, 9-24, 9-25, 9-26, 9-28, 9-41, 9-41.1, 9-42, 9-43; 11-500 to 11-506; 13-41 (Abandoned motor vehicle), 13-42.5; 15-4 (Garbage, Junk, Nonoperative condition, Occupant, Owner, Responsible party, Trash), 15-8 to 15-12, 15-15, 15-18, 15-19, 15-24 to 15-27, 15-30 to 15-40, 15-50 to 15-58; 16-4, 16-61, 16-68, 16-103(a), (b); 22-100; 24-50, 24-51; 26-123 (Dwelling definitions, Family, Household pets, Kennel, Rooming house and boardinghouse, Short-term rental, Short-term rental host), 26-204 (household pets rows), 26-501.G, H, 26-606, 26-640, 26-645, 26-646, 26-802, 26-803, 26-804.A, 26-808.A.6, B, E-G, 26-809, 26-810, 26-1004 to 26-1007.
- State corpus (2026 C.R.S.): 18-18-406(3); 25-1.5-106(8.5)(a.5), (8.6)(a)(I.5); 25-14-203(7), 25-14-204(1)(p), (ff), 25-14-205(1)(a), 25-14-207, 25-14-208; 29-20-111; 29-35-403(2)(b), (3)(g); 30-11-107.5(1); 31-15-401(1)(c); 38-12-402(1).
- IPMC 2024 base text (`_model-codes-2026-12-02/chrome/`): 404.4.1, 404.5, 601.2, 602.2, 602.3, 602.5.
- Library rows: `snow-removal`, `no-sublet-assign`, `edu-heating-duty-co`, `edu-cannabis-co`, `edu-criminal-activity-co`, `edu-nuisance-co`, `edu-rent-tax-co`, `edu-no-flood-disclosure-rule-co`, `edu-accessory-dwelling-unit-co`.

**Result: 0 serious and 13 minor fixes in 9 rows (9 text replacements, 4 notes replacements); 9 rows OK.**

- **Quotes.** All 51 quoted passages in the 18 rows match the column copy or the state corpus word for word (checked by script, whitespace and line-break hyphens normalized).
- **Penalties.** Each chapter's figure is right: 1-5(a) $2,650 / 364 days "Notwithstanding any penalty provisions in this Code to the contrary"; 1-5(b) petty $300 / 10 days; 16-4(b) $25 to $1,000 or one year; 16-68(f) no imprisonment, left for the courts; 26-1006.C $1,000 / 180 days after the notice deadline, in all five chapter 26 rows (flood, marijuana, rooming, ADU, vehicles); 15-37 $500 mandatory, $50 a day discretionary; 9-43 a fine up to $1,000; 4-3(a) $25 minimum.
- **State law.** No row says local law overrides state law. The household row says the state rule controls without calling the city rule void. "For the courts" appears only on 31-15-401(1)(c)'s reach over a home rule city, 16-68(f) against 1-5(a), and the rooming-house definition. All three are genuinely unsettled.
- **Other checks.**
  - No title or bodyText carries a research or team note.
  - No field value is wrapped in literal quotation marks.
  - Every section a bodyText cites has a citation row.
  - No stale or duplicate citation row contradicts a newer one: the zoning rows' older "26-1004, 26-1005" rows sit beside the new 26-1006 rows without conflict.
  - The findings below are wording that goes beyond or falls short of the text, plus four notes left stale by rounds 1 and 2.

## FINDINGS

### edu-crime-property-wheat-ridge: MINOR (closure minimums "may apply"; proscribed act (14) misstated; 38-12-402(1)'s qualifier; stale note)

Source, 15-37(a): "the court may order that it shall be closed for a period of time not to exceed one year, provided that the following minimum standards may apply: (1) For the first closure order applicable to the property, a minimum of one month; (2) For the second closure order applicable to a property, a minimum of two (2) months".

The row states the minimums as fixed, but the code says they "may apply".

Replace:
> a court may close the structure for up to a year (at least one month for a first closure order, two months for a second);
with:
> a court may close the structure for up to a year (the code says minimums of one month for a first closure order and two months for a second may apply);

Source, 15-34(14): "To maintain or use any building or structure which substantially injures or endangers the comfort, health, repose or safety of the public by reason of vandalism, inadequate maintenance, abandonment or otherwise including: a. Vacant, inadequately maintained, or boarded up buildings or structures located within one thousand (1,000) feet of a residential zone district which do not show evidence of current construction or remodeling activity; or b. Vacant buildings or structures, regardless of proximity to a residential zone district, which are not secure and to which entry may be made through opened or unlocked doors, windows or other openings".

"Vacant or unsecured buildings" is wider than the text, which doesn't reach an occupied building just because it is unsecured. It is also narrower, because it drops the general endangering-building act.

Replace:
> vacant or unsecured buildings, and renting
with:
> buildings that endanger the public through vandalism, inadequate maintenance or abandonment, such as vacant buildings left unsecured, and renting

Source, C.R.S. 38-12-402(1): "A landlord shall not include in a residential rental agreement or lease agreement for housing a provision authorizing the landlord to terminate the agreement, or to impose a penalty on or take any adverse action against a tenant, for calls made by the tenant for peace officer assistance or other emergency assistance in response to a situation involving unlawful sexual behavior, stalking, domestic violence, or domestic abuse. A residential rental agreement, lease agreement, or other agreement must not contain a waiver of the tenant's right to call for police or other emergency assistance."

As written, "for calling the police" can be read as standing alone, without the qualifier. The statute ties both kinds of call to the listed situations. Its unconditional part is the bar on a waiver.

Replace:
> state law bars a lease term that penalizes a tenant for calling the police or for emergency help in a situation involving domestic violence, domestic abuse, unlawful sexual behavior or stalking (C.R.S. 38-12-402(1)).
with:
> state law bars a lease term that penalizes a tenant for calling the police or other emergency help in response to a situation involving domestic violence, domestic abuse, unlawful sexual behavior or stalking, and any lease waiver of the tenant's right to call for police or emergency help (C.R.S. 38-12-402(1)).

Round 2 added 15-39 to the bodyText, but the notes still say it isn't stated.

In `notes`, replace:
> 15-38(a)-(c) (stay on stipulation, burdens of proof) and 15-39 (emergency closure) not stated.
with:
> 15-38(a)-(c) (stay on stipulation, burdens of proof) not stated; 15-39 (emergency relief without notice) stated after round 2.

### edu-flood-hazard-lease-disclosure-wheat-ridge: MINOR (floodway described beyond the definition)

Source, 26-802: "Floodway. The portion of the SFHA required for the reasonable passage or conveyance of the 100-year flood, which is characterized by hazardous and significant depths and velocities, without cumulatively increasing the water surface elevation more than a designated height."

"Deepest and fastest" is a superlative the definition doesn't use.

Replace:
> The floodway, the part of the area that carries the 100-year flood's deepest and fastest water, is part of the special flood hazard area (section 26-802)
with:
> The floodway, the part of the area needed to carry the 100-year flood, with hazardous and significant depths and velocities, is part of the special flood hazard area (section 26-802)

### edu-lodging-tax-wheat-ridge: MINOR (quote cut before its qualifier)

Source, 22-100(a): "... in any hotel, apartment hotel, guesthouse, guest ranch, mobile home, auto camp, trailer, court or park, or any other place furnishing rooms or other accommodations under any concession, permit, right of access, license to use or other special agreement."

The quote stops before "under any concession, ... or other special agreement", so the tax reads as reaching any place that furnishes rooms. The notes record this qualifier as unresolved for ordinary leases, so the text should carry it.

Replace:
> "any other place furnishing rooms or other accommodations". The rate
with:
> "any other place furnishing rooms or other accommodations under any concession, permit, right of access, license to use or other special agreement". The rate

### edu-weeds-trash-junk-wheat-ridge: MINOR (firewood rule narrowed to "in view")

Source, 15-25(8): "Store upon property or to allow to be viewed by the general public, or any member thereof, goods, materials or substances ... of a type, kind, quantity or description not commonly associated with the zoning classification or permitted use of the property. This subsection shall apply to storage of firewood, unless the amount is two (2) cords or less, and the firewood is neatly stacked."

The subsection reaches storing on the property as well as letting it be seen, so "in view" narrows it.

Replace:
> - keep firewood in view unless it is two cords or less and neatly stacked
with:
> - store firewood on the property unless it is two cords or less and neatly stacked

### edu-vehicles-parking-wheat-ridge: MINOR (trailers carrying personal recreational vehicles)

Source, 26-501.G.2.a: "a maximum of two (2) of any the following vehicles may be parked outside upon property owned or rented by the vehicle owner, provided the vehicle owner resides on the property: i. Recreational vehicle. ii. Trailer upon which are stored personal recreational vehicles." Source, 26-123: "Recreational vehicle, personal. A vehicle, with or without motive power, used in recreational pursuits designed for use by one (1) or two (2) persons, including such vehicles as snowmobiles, all-terrain vehicles, personal water craft, boats, off-road motorcycles".

The code defines personal recreational vehicles separately from recreational vehicles.

Replace:
> up to two recreational vehicles, or trailers carrying recreational vehicles, may be parked
with:
> up to two recreational vehicles, or trailers carrying personal recreational vehicles such as boats, snowmobiles or all-terrain vehicles, may be parked

### edu-solid-fuel-high-pollution-days-wheat-ridge: MINOR (an end of the exemptions dropped)

Source, 9-41, Exemptions (4): "An exemption shall remain in effect until: a. A residence which has a 'sole source of heat' exemption installs a permanent heating system using oil, natural gas, electricity or propane; or b. A visible emission violation is detected for the third time in a single burning season (October through March) at a premises with an exemption permit for an 'approved solid fuel burning device'; or C. More stringent federal or state laws or regulations are adopted or promulgated."

The row gives (a) and (b) but drops (c), which ends either exemption.

Replace:
> (October through March). The exemption permit
with:
> (October through March). Either exemption also ends if more stringent federal or state laws or regulations are adopted. The exemption permit

### edu-sidewalk-snow-wheat-ridge: MINOR (stale note after round 1)

Round 1 changed the penalty sentence. The row now gives 16-4(b)'s printed figures and 1-5(a)'s maximum, and leaves the jail question for the courts, but the notes still describe the old wording.

In `notes`, replace:
> the row quotes (f) and gives the general fine maximum only.
with:
> the row quotes (f), gives 16-4(b)'s printed figures and 1-5(a)'s maximum, and leaves whether 1-5(a) overrides (f)'s bar on jail for the courts.

### edu-smoking-common-areas-wheat-ridge: MINOR (stale note: 1-5(b) is now stated)

Round 1 added 1-5(b) and the petty-offense limit to the bodyText, but the shared penalties note still says 1-5(b) is not stated.

In `notes`, replace:
> petty $300/10 days) not stated;
with:
> petty $300/10 days) stated for conduct identical to a Clean Indoor Air Act petty offense (C.R.S. 25-14-208);

### edu-disorderly-house-noise-wheat-ridge: MINOR (stale note: 1-5(b) is now stated)

Round 1 added 1-5(b) to the bodyText, but the shared penalties note still says it is not stated.

In `notes`, replace:
> petty $300/10 days) not stated;
with:
> petty $300/10 days) stated generally, for conduct identical to a state offense;

## OK

- edu-short-term-rental-wheat-ridge
- edu-property-maintenance-code-wheat-ridge
- edu-indoor-heat-wheat-ridge
- edu-chronic-nuisance-property-wheat-ridge
- edu-pet-limits-wheat-ridge
- edu-home-marijuana-grow-wheat-ridge
- edu-household-definition-wheat-ridge
- edu-rooming-houses-wheat-ridge
- edu-accessory-dwelling-wheat-ridge

Notes for the drafter (no change asked):
- Household row: the whole-code search found no operative section that uses the "family" definition to cap a household. So "the city's limit of three" is the definition's limit. The row's conclusion, that the state rule controls, holds either way.
- Weeds row: 15-10's minimum-fine schedule applies to chapter 15 nuisances; 24-51(e) routes weed enforcement through chapter 2 and 15-11 cost recovery. The row's single Enforcement paragraph doesn't say the schedule reaches chapter 24, so no change is asked.
- Home grow row: the 24-plant exception turns on living in "a county, municipality, or city and county that does not limit the number of marijuana plants". The row reads Wheat Ridge as that jurisdiction for its residents. That is the natural reading, and the earlier rounds accepted it.
- The IPMC Table 404.5 figures are now on disk (`ipmc2024-ch4-401-404.txt`). The household row's notes still say they weren't transcribed. Harmless, since the row gives no figure.
