# Independent check, round 3 (SOP rule 80, last round): 17 Thornton rows, 2026-12-04

Checker: a fresh agent that did not draft the rows or run rounds 1 and 2. Read only: no CSV edits, nothing fetched. Sources, all from disk:
- `~/local-corpus-build/CO/thornton/code-2026-12-03/derived/reading-order.txt`, with `columns.txt` used to confirm paragraph order where the reading-order copy still interleaves list items (1-8, 6-53). Sections read whole: 1-8; 1-13 to 1-19; 6-37, 6-51, 6-52, 6-53, 6-54, 6-102; 10-160; 10-161 (113.4, 907.9, 907.9.1 with exceptions 1-4); 10-178; 10-300, 10-306, 10-307, 10-311 to 10-316; 18-4 (through (f)); 18-54; 18-173; 18-174; 18-901 (Accessory dwelling unit, Dwelling unit, Family, Short-term rental); 22-61 to 22-65; 26-389(12); 26-391(a) to (d)(2); 26-466 to 26-469; 38-297; 38-298; 38-386 (vehicle definitions); 38-387 to 38-389; 38-391; 38-393; 38-394; 38-396; 38-400; 38-421; 38-430; 38-444; 38-452; 38-453; 38-457 to 38-462; 38-972; 38-994; 58-56 to 58-61, 58-63 to 58-65; 70-106; 70-117; 74-122 to 74-125. Chapter 38's article and division headings checked (38-297/298 in Article VIII, Division 2, with no division-wide penalty; 38-386 to 38-453 in Article X; 38-457 to 38-462 in Article XI; 38-972 and 38-994 in Article XIII), and every "1-8" reference in the code mapped to its section.
- State corpus (2026 C.R.S.): 13-10-113(1); 18-18-406(3); 25-14-203(16), 25-14-204(1)(p); 29-20-111 (whole); 29-35-402(21); 29-35-403 (whole); 31-15-401(1)(c), (d)(I).
- Library rows `no-sublet-assign` and `snow-removal` in `lease-clauses.csv`.

**Result: 0 serious, 2 minor findings in 2 rows.**
- **Rounds 1 and 2's fixes** are accurate and grammatical; each matches its source and drops no exception.
- **Penalties, chapter by chapter, against 1-8:**
  - Ch. 6: 6-37(b) prints its own fine, one year or both, which the row gives with the state's 364-day cap.
  - Ch. 10: 10-178(a) and IFC 113.4 name 1-8(a); 10-312(k) is the hearing officer's civil penalty under 1-8.
  - Ch. 18: 18-4(f) limits violations to the fines in 1-8(a). The STR row cites 18-174(a)/1-8(a); the ADU row now cites 18-4(f).
  - Ch. 22: 22-62 names 1-8(a). Ch. 26: 26-468(c) names 1-8(a). Ch. 58: 58-58 names 1-8(a). Ch. 70: 70-117(a) names 1-8(a), each day separate. Ch. 74: no penalty claimed.
  - Ch. 38: Article X's 38-387 names 1-8(a), which covers weeds, blight, nuisances and vehicles. Article XI's 38-458 names 1-8(a) for smoking. 38-297(n)(1) names 1-8(b) for open marijuana use. 38-298 and 38-972 set no penalty and no division-wide section applies, so 1-8(c) leads to 1-8(b). 38-994(b)(2) and (f)(3) name 1-8(b).
  - Every jail line rests on a 1-8(b) section. The administrative civil penalties are claimed only for provisions that 1-13(b) lists.
- **State-law interplay:**
  - The household and ADU rows say the state rule controls (29-20-111(3), (4); 29-35-403(2)(b), (4)) and never call the city rule void.
  - "For the courts" is used only where the question is truly unsettled: 31-15-401(1)(c)'s reach over a home rule city, the fire code's three-year start, and (in notes) the offender lease-renewal question.
  - No row says local law overrides state law.
- **Chapter 18 caveat** is in the notes of the STR, lodging tax, offender, household and ADU rows. The weeds and vehicle notes flag their district references.
- **Quotes** match the code verbatim. No research or team notes appear in any title or bodyText. Titles match their rows. Citation rows cover every cited source, apart from the item below.

## FINDINGS

### edu-nuisance-property-thornton: MINOR (protected-call exclusion stated too narrowly)

Source, 38-994(c)(1)d: "Nuisance activity does not include activities, behaviors, or conduct that result in a call for assistance made by the property owner or occupant requesting police services related to any of the following: 1. Child abuse, as defined in C.R.S. § 18-6-401. 2. Domestic abuse, as defined in C.R.S. § 13-14-101(2). 3. Sexual assault, as defined in C.R.S. § 13-14-101(2.9). 4. Stalking, as defined in C.R.S. § 18-3-602."

The code excludes the conduct that leads to such a call, not only the call itself. As written, a landlord could think the abuse behind a tenant's call still counts toward the nuisance-property threshold.

Replace:
> A call by the owner or an occupant for police help about child abuse, domestic abuse, sexual assault or stalking is never nuisance activity (section 38-994(c)(1)d).
with:
> Conduct that results in a call by the owner or an occupant for police help about child abuse, domestic abuse, sexual assault or stalking is never nuisance activity (section 38-994(c)(1)d).

In `citations-local-CO.csv`, in `notes` (row edu-nuisance-property-thornton, § 38-994), replace:
> victim calls excluded (c)(1);
with:
> conduct resulting in an owner's or occupant's call for police help about child abuse, domestic abuse, sexual assault or stalking excluded (c)(1)d;

### edu-home-marijuana-grow-thornton: MINOR (citation field holds literal quotation marks)

When round 2's fix was applied, the CSV quoting went into the value itself. The raw line reads `"""C.R.S. 18-18-406(3)(a), (b)"""`, so the parsed citation is `"C.R.S. 18-18-406(3)(a), (b)"`, quotation marks included. No other citation in the file has them.

In `citations-local-CO.csv`, in `citation` (row edu-home-marijuana-grow-thornton, C.R.S.), replace:
> "C.R.S. 18-18-406(3)(a), (b)"
with:
> C.R.S. 18-18-406(3)(a), (b)

(Field values shown parsed; in the raw CSV the new value is written `"C.R.S. 18-18-406(3)(a), (b)"` because it contains a comma.)

## OK

- edu-short-term-rental-thornton
- edu-lodging-tax-thornton
- edu-registered-offenders-thornton
- edu-water-sewer-owner-liable-thornton
- edu-neglected-derelict-buildings-thornton
- edu-fire-alarms-apartments-thornton
- edu-household-definition-thornton
- edu-accessory-dwelling-thornton
- edu-sidewalk-snow-thornton
- edu-weeds-blight-thornton
- edu-trash-carts-thornton
- edu-pet-limits-thornton
- edu-smoking-common-areas-thornton
- edu-vehicles-parking-thornton
- edu-solid-fuel-high-pollution-days-thornton
