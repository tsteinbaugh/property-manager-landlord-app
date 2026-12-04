# Independent check, round 2 (SOP rule 80): 19 Westminster rows, 2026-12-04

Checker: a fresh agent that did not draft the rows or run round 1. I only read: no CSV edits, nothing fetched. Sources, all from disk:
- `~/local-corpus-build/CO/westminster/code-2026-12-03/derived/layout.txt` (through `tools/sec.py`). Sections read whole: 1-8-1; 1-23-1 to 1-23-3, 1-23-12 to 1-23-14; 4-1-2, 4-1-5 to 4-1-7, 4-1-9, 4-1-21, 4-1-22, 4-1-28, 4-1-35; 4-2-6(33); 4-4-1 to 4-4-4; 5-7-2; 5-12-1 to 5-12-9; 5-24-1 to 5-24-12; 6-3-5(C); 6-7-1 (Domestic animal, Household, Owner); 6-7-12 (whole, with (J) and (K)); 6-7-19, 6-7-20; 6-12-1, 6-12-2; 6-13-2, 6-13-3(A)(2), (16), (29), 6-13-4 to 6-13-7; 6-17-1 to 6-17-6; 8-1-3 to 8-1-5, 8-1-10, 8-1-11, 8-1-13, 8-1-16; 8-4-1 to 8-4-6; 8-7-9, 8-7-14; 8-8-5(H)-(J); 8-13-4, 8-13-6; 9-1-5; 9-8-3, 9-8-4; 11-4-18; 11-12-1 to 11-12-18.
- State corpus (2026 C.R.S.): 18-18-406(3) (whole); 25-1.5-106(8.5), (8.6) (whole); 29-20-111; 30-11-107.5(1); 31-15-401(1)(c); 38-12-503(6); 38-45-103, 38-45-104.
- Parent and pointer rows in `lease-clauses.csv`: `edu-cannabis-co`, `edu-nuisance-co`, `edu-rental-inspection-co`, `landlords-access-co`, `snow-removal`, `landscaping-irrigation`, `no-sublet-assign`, `edu-no-recycling-notice-rule-co`, `edu-alarm-duties-co`, `edu-no-landlord-registration-rule-co`, `edu-children-occupancy-co`, `edu-municipal-utility-lien-co`, `edu-utility-apportionment-co`, `edu-heating-duty-co`, `edu-no-sex-offender-occupancy-rule-co`.

**Result: 0 serious and 4 minor findings in 4 rows (4 bodyText replacements, 2 citation-column fixes).**
- **Round 1's fixes:** all 13 replacements and both added citation rows are in the CSVs, accurate against the source and grammatical. The marijuana fix states the 24-plant exception in the statute's terms (registered, lives where plants per residential property aren't limited, notice if required) and leaves Westminster's per-person rule to the courts, which is a fair hedge. One leftover from that fix: its new closing sentence repeats the paragraph's opening pointer (below). The cumulative-remedies fix was applied in four rows but not in the rental-site row, which still says "or" (below).
- **Quotes:** every quote matches the layout text.
- **Penalties:** right for each chapter (1-8-1(A), (D) applied as round 1 described). Criminal: 11-12-14(D), 8-4-2(B), 6-17-6, 4-1-35(C). Civil, fine only: 5-12-7(C), 8-1-16(A). Own schedule: 6-13-7(C). Conflicting 6-7-12(J) and (K) stated in both animal rows. Civil infractions up to $500: 6-7-19(D), 6-7-20(D).
- **State law:** no row says local law overrides state law. "For the courts" is used only where it fits: home rule and 31-15-401(1)(c); the 6-13-4(A) marijuana proviso; the 24-plant exception; and assistance animals under the city's count. No title or bodyText holds a research or team note.
- **Citations:** every bodyText source has a citation row except the two 6-7-12 subsections the pet row has cited since round 1 (below).

## FINDINGS

### edu-rental-site-standards-westminster: MINOR (administrative citations are cumulative, not an alternative; round 1's fix missed this row)

Source, 1-23-3(E): "Enforcement actions are intended to be cumulative in nature. The City may pursue one or more civil, criminal, and administrative actions, fees, fines, sentences, penalties, judgments, and remedies and may do so simultaneously or in succession."

Replace:
> with the Rental Code's penalties: a fine of up to $2,650, up to 364 days in jail, or both, each day a separate violation, or administrative citations of up to $150, $500 and $999 (sections 11-12-14, 1-8-1, 1-23-13).
with:
> with the Rental Code's penalties: a fine of up to $2,650, up to 364 days in jail, or both, each day a separate violation; the city may also, or instead, issue administrative citations of up to $150, $500 and $999 (sections 11-12-14, 1-8-1, 1-23-1(B), 1-23-3(E), 1-23-13).

### edu-short-term-rental-westminster: MINOR ("each day a separate violation" drops 1-23-3(C)'s ten-day wait between citations)

Source, 1-23-3(C): "Each day a violation exists or continues shall constitute a separate and distinct violation for which a separate administrative citation may be issued. However, once an administrative citation has been issued for a violation of the code, no additional administrative citation shall be issued for the same violation for ten days or, if the responsible party appeals, until after the appeal has been heard and the responsible party has not complied with an administrative enforcement order of the Administrative Hearing Officer within ten days of its issuance or such other time as the Administrative Hearing Officer has specified."

Replace:
> up to $150 for a first, $500 for a second and $999 for a third or later citation for the same violation, each day a separate violation, with a $25 late fee,
with:
> up to $150 for a first, $500 for a second and $999 for a third or later citation for the same violation, each day a separate violation (though after a citation the city waits ten days, or after an appeal until the hearing officer's order has gone unobeyed, before citing the same violation again), with a $25 late fee,

### edu-pet-limit-westminster: MINOR (the potbellied pig permit needs proof of spaying or neutering; the citation row doesn't list (H) and (I), which the bodyText now cites)

Source, 6-7-12(F)(1): "The owner of any potbellied pig four months of age or older shall obtain a permit issued by the City of Westminster for the pig. Upon proof of spay or neutering, the City shall issue a permit."

Replace:
> it needs a city permit once it is four months old and may weigh no more than 95 pounds (section 6-7-12(F)).
with:
> it needs a city permit once it is four months old, which the city issues on proof that the pig is spayed or neutered, and may weigh no more than 95 pounds (section 6-7-12(F)).

Source for the citation fix: the bodyText cites "(sections 6-7-1, 6-7-12(A), (H), (I))", but the row's citation lines cover 6-7-12(A), (F), (J), (K), 6-7-1 and 1-8-1 only.

In `citations-local-CO.csv`, in `citation`, replace:
> Westminster Municipal Code § 6-7-12(A), (F), (J), (K) (animals in residential districts; potbellied pigs; penalties)
with:
> Westminster Municipal Code § 6-7-12(A), (F), (H), (I), (J), (K) (animals in residential districts; potbellied pigs; bee and chicken limits; penalties)

### edu-home-marijuana-grow-westminster: MINOR (round 1's new sentence repeats the paragraph's opening pointer; the 18-18-406 citation note reads as if the 24-plant exception limits the local-law exception)

Source: the bodyText paragraph opens "State law lets you ban growing, or cannabis use altogether, in your lease (see Colorado's entry on cannabis)." and the sentence added in round 1 says again "Your lease may still limit or ban growing ... (see Colorado's entry on cannabis)." `edu-cannabis-co`: "A tenant who asks for a disability-related accommodation involving cannabis is making a fair-housing request, and that has to be considered on its own merits rather than refused by pointing at the lease".

Replace:
> Your lease may still limit or ban growing, and a request to grow as a disability accommodation is a fair-housing question (see Colorado's entry on cannabis).
with:
> A tenant's request to grow as a disability accommodation is a fair-housing request to consider on its merits, not one to refuse by pointing at the lease.

Source, C.R.S. 18-18-406(3)(a)(II)(B): "Except as provided in section 25-1.5-106 (8.5)(a.5)(I) or section 25-1.5-106 (8.6)(a)(I.5) for a medical marijuana patient or a primary caregiver with a twenty-four-marijuana-plant-count exception to subsection (3)(a)(II)(A) of this section, it is not a violation of subsection (3)(a)(II)(A) of this section if a county, municipality, or city and county law expressly permits ..." The 24-plant count is its own exception to (3)(a)(II)(A). The note's trailing "except for" can be read as taking patients and caregivers out of the local-law exception.

In `citations-local-CO.csv`, in `notes`, replace:
> unless a local law expressly permits more and the plants are enclosed and locked ((3)(a)(II)(B)), except for a medical patient or primary caregiver with a 24-plant-count exception under 25-1.5-106(8.5)(a.5)(I) or (8.6)(a)(I.5);
with:
> unless a local law expressly permits more and the plants are enclosed and locked ((3)(a)(II)(B)); a medical patient or primary caregiver with a 24-plant-count exception under 25-1.5-106(8.5)(a.5)(I) or (8.6)(a)(I.5) has a separate exception to (3)(a)(II)(A);

## OK

- edu-rental-license-westminster
- edu-rental-code-westminster
- edu-occupancy-floor-area-westminster
- edu-indoor-heat-westminster
- edu-smoke-co-alarms-westminster
- edu-rental-inspections-westminster
- edu-lodging-tax-westminster
- edu-registered-offenders-westminster
- edu-nuisance-occupant-crimes-westminster
- edu-bees-chickens-westminster
- edu-sidewalk-snow-westminster
- edu-weeds-turf-westminster
- edu-trash-junk-westminster
- edu-smoking-common-areas-westminster
- edu-water-sewer-owner-liable-westminster
