# Independent check, round 3 (last round, SOP rule 80): 5 Mesa County rows, 2026-12-03

Checker: fresh agent. I didn't draft these rows or run rounds 1 or 2. Read only: nothing fetched, no CSV edited. Every source was read from disk:
- `~/local-corpus-build/CO/mesa-county/pdf/`, each read whole:
  - Public Health Rule 2018-01-01 (infestation);
  - Public Health Rule 2018-01-02 (rubbish);
  - Ordinance 15.
- From the LDC (2020, amended 04-23-24):
  - 1.03, 2.03(A), 4.16(A)-(C), 5.01-5.02 (district headings);
  - Table 6-1 (header columns, residential and lodging rows);
  - 6.02(BB) whole, 6.04(E) whole, chapter 11 whole;
  - 12.01 (Dwelling Unit, Duplex, Household, Multi Family), 12.03(A)(4) and (B), 12.05(E).
- State corpus (2026 C.R.S.):
  - title 25: 25-1-506(2)(a), 25-1-516 with its annotation, 25-1-518;
  - title 29: 29-20-111, 29-35-402(21), 29-35-403;
  - title 30: 30-15-402, 30-28-124(1);
  - title 38: 38-12-503(1)-(3), (9), (10), 504, 505(1)-(3), 506, 1001, 1004.

**Result: 0 serious, 1 minor.**

**Round 2's fixes check out:**
- the 25-1-516 sentence is narrowed to (1)(d) in both health-rule rows;
- 505(2)'s common-area qualifier and 1004(4)'s causation wording are in the infestation row;
- the citation row carries "and (2)".

**Checked fresh, and correct:**
- The territory statements: the LDC and Ordinance 15 apply in the unincorporated county, and the health rules apply countywide by 25-1-506(2)(a)(I).
- No row says local law overrides state law.
- No title or bodyText carries research or team notes.

## FINDINGS

### edu-rubbish-mesa-county: MINOR (habitability rule stated without "substantially" and without the single-family exception)

Source, C.R.S. 38-12-505(1): "A residential premises is deemed uninhabitable if: ... (b) It substantially lacks any of the following characteristics: ... (IX) An adequate number of appropriate exterior receptacles for garbage, waste, and rubbish, in good repair and scheduled to be serviced and emptied at sufficient intervals to ensure containment and proper disposal of all trash, waste, and rubbish".

Source, C.R.S. 38-12-506(1): "For a single-family residence premises for which a landlord does not receive a subsidy from any governmental source, a landlord and tenant may agree in writing that the tenant is to perform specific repairs, maintenance tasks, alterations, and remodeling necessary to comply with section 38-12-503, subject to the following requirements: (a) The agreement of the landlord and tenant is entered into in good faith and is set forth in a writing that is separate from the rental agreement, signed by the parties, and supported by adequate consideration; and (b) The tenant has the requisite skills to perform the work required". 506(3): no such agreement "that would endanger the health or safety of the tenant."

The row drops two parts of the statute:
- the "substantially lacks" test, which the infestation row now states for the same section;
- 506's exception. Because of it, "state law puts that on you" is wider than the text: in an unsubsidized single-family home, a separate signed agreement can shift the work to the tenant. The infestation row states this exception.

Replace:
> The rule doesn't say who provides the containers, but state law puts that on you: a home isn't habitable without an adequate number of appropriate exterior receptacles for garbage, waste and rubbish, in good repair and scheduled to be serviced and emptied often enough to contain and properly dispose of it all (C.R.S. 38-12-505(1)(b)(IX)). So provide enough sound, lidded containers and trash service for every unit,
with:
> The rule doesn't say who provides the containers, but state law puts that on you: a home isn't habitable if it substantially lacks an adequate number of appropriate exterior receptacles for garbage, waste and rubbish, in good repair and scheduled to be serviced and emptied often enough to contain and properly dispose of it all (C.R.S. 38-12-505(1)(b)(IX)). The one exception is a single-family home for which you get no government subsidy. There, a separate signed agreement, made in good faith and with adequate consideration, can give specific work to a tenant with the skills to do it, if the work doesn't endanger the tenant's health or safety (C.R.S. 38-12-506). Otherwise, provide enough sound, lidded containers and trash service for every unit,

In `citations-local-CO.csv`, in `citation` (the C.R.S. 38-12-505 row for this id), replace:
> C.R.S. 38-12-505(1)(b)(IX); 25-1-506(2)(a)(I); 25-1-516; 25-1-518(3)
with:
> C.R.S. 38-12-505(1)(b)(IX); 38-12-506; 25-1-506(2)(a)(I); 25-1-516; 25-1-518(3)

In `citations-local-CO.csv`, in `notes` (same row), replace:
> Landlord supplies adequate exterior receptacles; area of a county health rule;
with:
> Landlord supplies adequate exterior receptacles; single-family exception; area of a county health rule;

## OK

- `edu-infestation-rodent-harborage-mesa-county`:
  - The rule's 2.04, 3.02, 4.01-4.06, V and VI match.
  - 25-1-506(2)(a)(I), 25-1-516(1)(d) and (3), and 25-1-518(3) are right.
  - These are right: 38-12-503(9) (with the domestic violence carve-out), 503(10), 504(1), 505(1)(b)(VII)-(VIII) and (2), 506, and 1004(4).
  - The citation rows are complete.
- `edu-rubbish-mesa-county`, apart from the finding above:
  - These sections of Ordinance 15 match: 1.6, 2.7-2.10, 3.1-3.4, 3.6, 4.1-4.3, 5.1 and 6.1-6.3.
  - Rule 2018-01-02's 2.04 and 4.01-4.06 match.
  - 30-15-402(1) and (2)(a) are right, and so is 25-1-516.
- `edu-short-term-rental-mesa-county`:
  - 6.02(BB)(1)-(11) match. "Less than thirty (30) consecutive days" is right, and 12.03(A)(4) and (B) support the line that a 30-day lease falls outside.
  - Table 6-1 matches: 13 "A" cells, in AFT/AF35, RSF-R through RMF-24, and R-O.
  - These are right: 4.16(B), 11.02(A), 11.03, 11.04, 11.06(A), and 30-28-124(1)(a) and (d).
  - The citation rows are complete.
- `edu-accessory-dwelling-mesa-county`:
  - 6.04(E)(1) and (2)(a)-(h) match, and so does 2.03(A)(2). The two readings of (2)(d) and the cautious course are fair.
  - The 29-35-402(21)(b) and 403(2)(b) point is right, and the parent row's "local rules control" matches.
  - The penalties are right: 11.02-11.04 and 30-28-124(1).
  - The citation rows are complete.
- `edu-household-definition-mesa-county`:
  - The "Dwelling Unit" and "Household" definitions match.
  - 29-20-111(3) and (4) reach a statutory county, so "the state rule controls" is right, and so are the health and safety limits the statute keeps.
  - Duplex and Multi-Family are allowed only in some districts (Table 6-1), and 11.02(A) is right.
  - The citation rows are complete.
