# Independent check, round 3 (SOP rule 80, last round): 19 Westminster rows, 2026-12-04

Checker: a fresh agent that did not draft the rows or run rounds 1 and 2. I only read: no CSV edits, nothing fetched. Sources, all from disk:
- `~/local-corpus-build/CO/westminster/code-2026-12-03/derived/layout.txt`, through `tools/sec.py`. Sections read whole: 1-8-1; 1-23-1 to 1-23-3, 1-23-12 to 1-23-14; 4-1-2, 4-1-5 to 4-1-7, 4-1-9, 4-1-21, 4-1-22, 4-1-28, 4-1-35; 4-2-6(33); 4-4-1 to 4-4-4; 5-7-2; 5-12-1 to 5-12-9; 5-24-1 to 5-24-12; 6-3-5; 6-7-1 (Domestic animal, Household); 6-7-12 (whole, with (J) and (K)); 6-7-19, 6-7-20; 6-12-1, 6-12-2; 6-13-2 to 6-13-5, 6-13-7; 6-17-1 to 6-17-6; 8-1-3 to 8-1-5, 8-1-10, 8-1-11, 8-1-13, 8-1-16; 8-4-1 to 8-4-6; 8-7-9, 8-7-14; 8-8-5(H) to (J); 8-13-4, 8-13-6; 9-1-5; 9-8-3, 9-8-4; 11-4-18; 11-12-1 to 11-12-18.
- State corpus (2026 C.R.S.): 18-18-406(3) (whole); 25-1.5-106(8.5), (8.6)(a); 25-14-203(7), 25-14-204(1)(p), 25-14-207; 29-20-111; 30-11-107.5(1); 31-15-401(1)(c); 38-12-503(6); 38-45-102 to 38-45-104.
- Parent and pointer rows in `lease-clauses.csv`: `landlords-access-co`, `no-sublet-assign`, `snow-removal`, `landscaping-irrigation`, `edu-cannabis-co`, `edu-nuisance-co`, `edu-rental-inspection-co`, `edu-no-landlord-registration-rule-co`, `edu-no-recycling-notice-rule-co`, `edu-heating-duty-co`, `edu-children-occupancy-co`, `edu-municipal-utility-lien-co`, `edu-alarm-duties-co`, `edu-rent-tax-co`, `edu-no-sex-offender-occupancy-rule-co`.

**Result: 1 serious and 7 minor findings in 8 rows (2 bodyText rows, 1 added citation row, 6 citation-note fixes).**
- **Round 2's fixes** are all in the CSVs and match the source: the rental-site cumulative wording, the STR ten-day wait, the potbellied pig permit, the pet row's (H), (I) citation, the marijuana sentence and the 18-18-406 note.
- **Quotes** match the layout text verbatim.
- **Penalties, chapter by chapter, against 1-8-1:**
  - Criminal (fine, jail or both): 11-12-14(D), 8-4-2(B), 6-17-6 and 4-1-35(C).
  - Fine only: 5-12-7(C) (civil under 1-8-1(A), (D)) and 8-1-16(A).
  - Own schedule: 6-13-7(C) and 6-12-2 ($100).
  - Civil infraction up to $500: 6-7-19(D) and 6-7-20(D). The conflict between 6-7-12(J) and (K) is stated in both animal rows.
  - Administrative citations are claimed only for Title VIII ch. 1, Title XI and (through 5-24-9) ch. 5-24, and the bodyText gives them as "also, or instead". Two gaps: one penalty is missing in the inspections row, and the 1-23 citation notes drop the ten-day wait and cumulative enforcement (below).
- **State law:**
  - No row says local law overrides state law.
  - "For the courts" is used only where the question is open: 31-15-401(1)(c) against a home rule city, the 6-13-4(A) marijuana proviso, the 24-plant exception under a per-person city limit, and assistance animals under the city's count.
  - No title or bodyText holds a research or team note, and no field is wrapped in literal quotation marks.

## FINDINGS

### edu-occupancy-floor-area-westminster: SERIOUS (worked example's arithmetic is wrong: 650 square feet holds six, not five)

Source, 11-12-4(B)(2)(a): "Every unit shall contain at least 150 square feet of habitable floor space for the first occupant and an additional 100 square feet of floor space for each additional occupant."

150 for the first and 100 for each of four more is 550 square feet, not 650. A 650-square-foot unit meets the rule for six people (150 + 5 x 100). As written, the example understates what the rule allows. A landlord applying it could turn away a household of six that the code permits, which is a familial-status risk.

Replace:
> So a unit with 650 square feet of habitable space meets the unit rule for up to five people (150 for the first and 100 for each of four more)
with:
> So a unit with 550 square feet of habitable space meets the unit rule for up to five people (150 for the first and 100 for each of four more)

### edu-rental-inspections-westminster: MINOR (the tenant's say covers any leased unit, not only an occupied one; refusing entry under a court order carries the Rental Code's jail penalty, but the row gives only the licensing chapter's fine)

Source, 11-12-11(B)(1)(a): "If a premise is currently leased, the inspector shall first present proper credentials and request permission to enter from a tenant or other person having common authority over the premise. If the leased premise is currently unoccupied, the inspector shall make a reasonable effort to locate the tenant and, upon locating the tenant, shall present proper credentials and request permission to enter."

Source, 11-12-11(C): "It shall be unlawful for any owner, tenant, or person having common authority of a rental property or rental dwelling to deny entry of an inspector acting pursuant to a court order that has been issued according to the procedure outlined in this Section."

Source, 11-12-14(D): "Any person found guilty of violating any of the provisions of this rental code shall, upon conviction thereof, be punished by a fine or imprisonment or both, pursuant to Section 1-8-1, W.M.C. Each day that a violation of any of the provisions of this Rental Code continues to exist shall be deemed to be a separate and distinct violation."

The test is whether the unit is leased, not whether anyone is living in it. Saying "occupied" suggests the owner may consent for a leased unit the tenant has left. Denying entry under a court order breaks 11-12-11(C), a Rental Code provision, so it can bring jail. The row's only penalty line is 5-12-7(C)'s fine.

Replace:
> The city's code doesn't let you give permission for an occupied unit,
with:
> The city's code doesn't let you give permission for a leased unit, even one the tenant isn't living in,

Replace:
> Once an order issues, denying the inspector entry is unlawful for an owner, a tenant or anyone else with common authority (section 11-12-11(C)).
with:
> Once an order issues, denying the inspector entry is unlawful for an owner, a tenant or anyone else with common authority, and is punishable as a Rental Code violation by a fine of up to $2,650, up to 364 days in jail, or both, each day a separate violation (sections 11-12-11(C), 11-12-14(D), 1-8-1).

In `citations-local-CO.csv`, add:
> edu-rental-inspections-westminster,LANDLORD_EDUCATION,0883835,Westminster Municipal Code § 11-12-14(D) (Rental Code penalty),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04. Any Rental Code violation, including denying an inspector entry under a court order (11-12-11(C)), is punished by a fine or imprisonment or both under 1-8-1, each day separate (D)."

### edu-rental-code-westminster: MINOR (the 1-23 citation note drops 1-23-3(C)'s ten-day wait and 1-23-3(E)'s cumulative enforcement)

Source, 1-23-3(C): "Each day a violation exists or continues shall constitute a separate and distinct violation for which a separate administrative citation may be issued. However, once an administrative citation has been issued for a violation of the code, no additional administrative citation shall be issued for the same violation for ten days or, if the responsible party appeals, until after the appeal has been heard and the responsible party has not complied with an administrative enforcement order of the Administrative Hearing Officer within ten days of its issuance or such other time as the Administrative Hearing Officer has specified."

Source, 1-23-3(E): "Enforcement actions are intended to be cumulative in nature. The City may pursue one or more civil, criminal, and administrative actions, fees, fines, sentences, penalties, judgments, and remedies and may do so simultaneously or in succession."

In `citations-local-CO.csv`, in `notes` (row edu-rental-code-westminster, §§ 1-23-1 to 1-23-3, 1-23-12 to 1-23-14), replace:
> each day separate (1-23-3(C));
with:
> each day separate, but no further citation for the same violation for ten days or, after an appeal, until the hearing officer's order goes unobeyed (1-23-3(C)); cumulative with civil and criminal enforcement (1-23-3(E));

### edu-rental-site-standards-westminster: MINOR (same 1-23 citation note gap)

Source: 1-23-3(C) and (E), quoted under edu-rental-code-westminster.

In `citations-local-CO.csv`, in `notes` (row edu-rental-site-standards-westminster, §§ 1-23-1 to 1-23-3, 1-23-12 to 1-23-14), replace:
> each day separate (1-23-3(C));
with:
> each day separate, but no further citation for the same violation for ten days or, after an appeal, until the hearing officer's order goes unobeyed (1-23-3(C)); cumulative with civil and criminal enforcement (1-23-3(E));

### edu-short-term-rental-westminster: MINOR (same 1-23 citation note gap; the bodyText already states the wait)

Source: 1-23-3(C) and (E), quoted under edu-rental-code-westminster.

In `citations-local-CO.csv`, in `notes` (row edu-short-term-rental-westminster, §§ 1-23-1 to 1-23-3, 1-23-12 to 1-23-14), replace:
> each day separate (1-23-3(C));
with:
> each day separate, but no further citation for the same violation for ten days or, after an appeal, until the hearing officer's order goes unobeyed (1-23-3(C)); cumulative with civil and criminal enforcement (1-23-3(E));

### edu-sidewalk-snow-westminster: MINOR (same 1-23 citation note gap)

Source: 1-23-3(C) and (E), quoted under edu-rental-code-westminster.

In `citations-local-CO.csv`, in `notes` (row edu-sidewalk-snow-westminster, §§ 1-23-1 to 1-23-3, 1-23-12 to 1-23-14), replace:
> each day separate (1-23-3(C));
with:
> each day separate, but no further citation for the same violation for ten days or, after an appeal, until the hearing officer's order goes unobeyed (1-23-3(C)); cumulative with civil and criminal enforcement (1-23-3(E));

### edu-weeds-turf-westminster: MINOR (same 1-23 citation note gap)

Source: 1-23-3(C) and (E), quoted under edu-rental-code-westminster.

In `citations-local-CO.csv`, in `notes` (row edu-weeds-turf-westminster, §§ 1-23-1 to 1-23-3, 1-23-12 to 1-23-14), replace:
> each day separate (1-23-3(C));
with:
> each day separate, but no further citation for the same violation for ten days or, after an appeal, until the hearing officer's order goes unobeyed (1-23-3(C)); cumulative with civil and criminal enforcement (1-23-3(E));

### edu-trash-junk-westminster: MINOR (same 1-23 citation note gap)

Source: 1-23-3(C) and (E), quoted under edu-rental-code-westminster.

In `citations-local-CO.csv`, in `notes` (row edu-trash-junk-westminster, §§ 1-23-1 to 1-23-3, 1-23-12 to 1-23-14), replace:
> each day separate (1-23-3(C));
with:
> each day separate, but no further citation for the same violation for ten days or, after an appeal, until the hearing officer's order goes unobeyed (1-23-3(C)); cumulative with civil and criminal enforcement (1-23-3(E));

## OK

- edu-rental-license-westminster
- edu-indoor-heat-westminster
- edu-smoke-co-alarms-westminster
- edu-lodging-tax-westminster
- edu-registered-offenders-westminster
- edu-nuisance-occupant-crimes-westminster
- edu-bees-chickens-westminster
- edu-pet-limit-westminster
- edu-smoking-common-areas-westminster
- edu-home-marijuana-grow-westminster
- edu-water-sewer-owner-liable-westminster

(edu-rental-code-westminster, edu-rental-site-standards-westminster, edu-short-term-rental-westminster, edu-sidewalk-snow-westminster, edu-weeds-turf-westminster and edu-trash-junk-westminster have correct bodyText; their only finding is the citation note above.)
