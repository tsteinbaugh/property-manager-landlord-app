# Independent check, round 2 (SOP rule 80): 5 Mesa County rows, 2026-12-03

Checker: fresh agent; did not draft the rows or run round 1. Read only; nothing fetched, no CSV edited. Sources, all from disk:
- `~/local-corpus-build/CO/mesa-county/pdf/`, each read whole:
  - Public Health Rule 2018-01-01 (infestation);
  - Public Health Rule 2018-01-02 (rubbish);
  - Ordinance 15.
- From the LDC (2020, amended 04-23-24): 1.03, 2.03(A), 4.16(A)-(B), 6.02(BB), 6.04 (intro and E whole), chapter 11 whole, and 12.01 (Dwelling Unit, Duplex, Household, Multi Family). Also read: 12.03(A), the residential and Vacation Rentals rows of Table 6-1 (text layer), and the ADU variance criteria (4.22(E)).
- State corpus (`~/local-corpus-build/CO/_state/statutes/`, 2026 C.R.S.):
  - title 25: 25-1-506(2)(a), 25-1-516 with its annotation, 25-1-518;
  - title 29: 29-20-111, 29-35-402(21), 29-35-403;
  - title 30: 30-15-402, 30-28-124(1);
  - title 38: 38-12-503 ((1), (2), (7), (9), (10)), 504, 505(1)-(3), 506, 1003, 1004.
- Census place list for Mesa County's CDPs.
- Parent rows in `lease-clauses.csv`: `edu-accessory-dwelling-unit-co`, `edu-no-single-family-zone-lease-limit-rule-co`, `edu-no-health-district-rule-co`, `edu-nuisance-co`.

**Result: 0 serious, 3 minor.**

**Round 1's fixes all check out. Each is accurate and grammatical, and none adds an error or drops an exception:**
- **The ADU row (6.04(E)(2)(d)).**
  - The bullet now tracks the text: "If the principal dwelling or the accessory dwelling is not occupied by the owner of the parcel or lot on which the accessory dwelling is located, a local property manager or representative shall be required."
  - The two readings are stated fairly.
  - The second ambiguity ("the home", "the property shall not be rented") is kept.
  - The cautious course (a representative whenever either dwelling is rented, even if the owner lives in the other) covers both readings.
  - The title, the "doesn't require you to live on the lot" sentence, the notes and the LDC citation row all match.
  - 6.04 was read whole: nothing in it requires owner occupancy, and nothing else in 6.04(E) qualifies (2)(d).
- **The size tiers** now leave an exact half-acre lot in neither tier, as the code does.
- **The daily penalty** gives both rules: 30-28-124(1)(a) ("Each day that a violation occurs is deemed a separate offense") and LDC 11.03 (each day after notice).
- **25-1-516(1)(d)** now has "under his or her control", "at his or her own expense", the act-of-God exception and the "health authorities" expense (516(3)).
- **Ordinance 15:** the 3.4 incinerator exception and the 4.2.3 notice wording now match the text.
- **The added citation rows** cover what they cite.

**Checked fresh, and correct:**
- Territory:
  - the LDC and Ordinance 15 apply in the unincorporated county (1.03; 1.6.1);
  - the health rules apply countywide by 25-1-506(2)(a)(I).
- No row says local law overrides state law. The household row says the state rule controls, as `docs/local-law.md` requires.
- No research or team notes appear in any title or bodyText.

## FINDINGS

### edu-infestation-rodent-harborage-mesa-county: MINOR (rule-breach misdemeanor stated as settled; same text in the rubbish row)

Source, C.R.S. 25-1-516(1)(a): "Willfully violate, disobey, or disregard the provisions of the public health laws or the terms of any lawful notice, order, standard, or rule". The C.R.S. annotation to 25-1-516 says: "This section is unlawful delegation of legislative power to define crime. Section 25-1-507(1)(d), delegating power to local boards of health to adopt rules and regulations, and subsection (1)(a), providing that a violation of such rules and regulations shall be a misdemeanor, constitute an unlawful delegation of power to the executive department to define a crime in violation of art. III, Colo. Const. Casey v. People, 139 Colo. 89, 336 P.2d 308 (1959)."

The row states as settled that willfully breaking the county board's rule is a class 2 misdemeanor. The official annotation says the predecessor's rule limb was held invalid. The state library's own row on these powers (`edu-no-health-district-rule-co`) states only the 48-hour limb, (1)(d). The case itself isn't in the corpus. So the safe fix is to narrow the row to (1)(d), which doesn't depend on the case. Section VI's "criminal and civil actions" stays, since it only says what the board may pursue.

Replace:
> Willfully breaking a county board of health rule, or willfully not removing at your own expense a nuisance from private property under your control within 48 hours of the health agency's order, whether you're the owner, tenant or occupant, is a class 2 misdemeanor, and the violator is also liable for the health authorities' cost of removal.
with:
> Willfully not removing at your own expense a nuisance from private property under your control within 48 hours of the health agency's order, whether you're the owner, tenant or occupant, is a class 2 misdemeanor, and the violator is also liable for the health authorities' cost of removal.

In `notes`, replace:
> Round 1 (check-mesa-county-2026-12-03-r1.md) applied 2026-12-03 by Claude Code after reading LDC 6.04(E)(2)(d), C.R.S. 25-1-516(1), 30-28-124(1)(a) and Ordinance 15.
with:
> Round 1 (check-mesa-county-2026-12-03-r1.md) applied 2026-12-03 by Claude Code after reading LDC 6.04(E)(2)(d), C.R.S. 25-1-516(1), 30-28-124(1)(a) and Ordinance 15. Round 2: the 25-1-516(1)(a) rule limb was dropped from the body, because the C.R.S. annotation cites Casey v. People, 139 Colo. 89 (1959), as holding the predecessor's rule-violation misdemeanor an unlawful delegation (case not read); only the (1)(d) 48-hour limb is stated, as in edu-no-health-district-rule-co.

### edu-rubbish-mesa-county: MINOR (same 25-1-516 rule-limb sentence)

Same source and annotation as the finding above.

Replace:
> Willfully breaking a county board of health rule, or willfully not removing at your own expense a nuisance from private property under your control within 48 hours of the health agency's order, whether you're the owner, tenant or occupant, is a class 2 misdemeanor, and the violator is also liable for the health authorities' cost of removal.
with:
> Willfully not removing at your own expense a nuisance from private property under your control within 48 hours of the health agency's order, whether you're the owner, tenant or occupant, is a class 2 misdemeanor, and the violator is also liable for the health authorities' cost of removal.

In `notes`, replace:
> Round 1 (check-mesa-county-2026-12-03-r1.md) applied 2026-12-03 by Claude Code after reading LDC 6.04(E)(2)(d), C.R.S. 25-1-516(1), 30-28-124(1)(a) and Ordinance 15.
with:
> Round 1 (check-mesa-county-2026-12-03-r1.md) applied 2026-12-03 by Claude Code after reading LDC 6.04(E)(2)(d), C.R.S. 25-1-516(1), 30-28-124(1)(a) and Ordinance 15. Round 2: the 25-1-516(1)(a) rule limb was dropped from the body, because the C.R.S. annotation cites Casey v. People, 139 Colo. 89 (1959), as holding the predecessor's rule-violation misdemeanor an unlawful delegation (case not read); only the (1)(d) 48-hour limb is stated, as in edu-no-health-district-rule-co.

### edu-infestation-rodent-harborage-mesa-county: MINOR (38-12-505(2) common-area qualifier and 1004(4) causation dropped)

Source, C.R.S. 38-12-505(1): "A residential premises is deemed uninhabitable if: ... (b) It substantially lacks any of the following characteristics: ... (VII) Common areas and areas under the control of the landlord that are kept reasonably clean, sanitary, and free from all accumulations of debris, filth, rubbish, and garbage and that have appropriate extermination in response to the infestation of rodents, vermin, pests, or insects". And 505(2): "A deficiency in the common area shall not render a residential premises uninhabitable as set forth in subsection (1) of this section, unless it materially affects the tenant's use of the tenant's dwelling unit."

Source, C.R.S. 38-12-1004(4): "A tenant who knowingly and unreasonably fails to comply with the inspection and treatment requirements described in this part 10 is liable for the cost of any bed bug treatments of the dwelling unit and contiguous dwelling units if the need for such treatments arises from the tenant's noncompliance."

The row drops 505(2)'s qualifier on common areas. It also has the tenant paying for treatment "after" a failure to cooperate. The statute ties that cost to treatment the noncompliance made necessary.

Replace:
> A home isn't habitable without appropriate extermination in response to an infestation of rodents, vermin, pests or insects throughout the premises, and in common areas and areas under your control (C.R.S. 38-12-505(1)(b)(VII) and (VIII)).
with:
> A home isn't habitable if it substantially lacks appropriate extermination in response to an infestation of rodents, vermin, pests or insects throughout the premises, and in common areas and areas under your control, though a lack in a common area counts only if it materially affects the tenant's use of their unit (C.R.S. 38-12-505(1)(b)(VII) and (VIII) and (2)).

Replace:
> For bed bugs, the tenant pays only for preparing the unit, and for treatment only after knowingly and unreasonably failing to cooperate (C.R.S. 38-12-1004(4)).
with:
> For bed bugs, the tenant pays only for preparing the unit, and for treatment only when the need for it arises from the tenant's knowing and unreasonable failure to cooperate with inspection and treatment (C.R.S. 38-12-1004(4)).

In `citations-local-CO.csv`, in `citation` (the C.R.S. row for this id), replace:
> 38-12-505(1)(b)(VII) and (VIII); 38-12-506
with:
> 38-12-505(1)(b)(VII) and (VIII) and (2); 38-12-506

## OK

- `edu-short-term-rental-mesa-county`:
  - 6.02(BB)(1)-(11) are paraphrased correctly; under 30 days ("less than thirty (30) consecutive days") is right.
  - The use types match (2); the 4.16(B) owner or authorized agent is right.
  - Penalties are correct: 11.02(A), 11.03, 11.04(A), (C), (F), (G), 11.06(A)-(B) and 30-28-124(1)(a) and (d). The round 1 daily-penalty fix is accurate.
  - The citation rows cover every cited source.
- `edu-accessory-dwelling-mesa-county`:
  - Round 1's two readings and the cautious course are accurate and grammatical.
  - 6.04(E)(1), (2)(a)-(h) and 2.03(A)(2) are right.
  - On the 29-35 point: 402(21)(b) and 403(2)(b) bind only a subject jurisdiction. Mesa's CDPs are Clifton, Fruitvale, Loma, Orchard Mesa and Redlands, and none can reach 40,000 people.
  - It matches the parent row ("Outside a subject jurisdiction your local zoning still controls").
  - The citation rows are complete.
- `edu-household-definition-mesa-county`:
  - The "Dwelling Unit" and "Household" definitions are accurate.
  - 29-20-111(3) and (4) reach a statutory county, so the row is right that the state rule controls and right about the health and safety limits that remain.
  - Duplex and Multi-Family are allowed only in listed districts (Table 6-1).
  - The 11.02(A) citation is now listed.
- `edu-rubbish-mesa-county`, apart from the finding above:
  - Ordinance 15's 1.6, 2.7-2.10, 3.1-3.4, 3.6, 4.1-4.3, 5 and 6.1-6.3 match.
  - Health rule 2018-01-02's 4.01-4.06 match.
  - 38-12-505(1)(b)(IX), 25-1-518(3) (the rule's 2.04) and 30-15-402(1), (2)(a) are right.
  - The citation rows are complete.
- `edu-infestation-rodent-harborage-mesa-county`, apart from the findings above:
  - The rule's 3.02, 4.01-4.06, V and VI match.
  - Area is right by 25-1-506(2)(a)(I).
  - 503(9) (with the domestic violence carve-out), 503(10), 504(1) and 506(1)-(3) are right.
