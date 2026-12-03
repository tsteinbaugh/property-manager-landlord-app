# Independent check, round 3 (last): `edu-accessory-dwelling-denver`

Checked 2026-12-02. The row's bodyText was read sentence by sentence against:

- Denver Zoning Code Article 11 (`dzc-article11-2026-12-02.pdf`, extracted with `pdftotext -layout` to scratch): 11.7.1.2.A (whole, including A.3 and A.4), 11.8 intro, 11.8.2.1 to 11.8.2.3 (whole), 11.12.7.1.
- D.R.M.C. 27-192 (whole, including (3) and (6)) and 27-193(a), (b) (`denver-fixed.txt`; columns interleaved, and each paragraph was put back together before reading).
- C.R.S. 29-35-402(9), (21) and 29-35-403 (whole) (`crs2026-title-29.txt`).
- Parent row `edu-accessory-dwelling-unit-co` (`lease-clauses.csv`).

## Result: clean

0 serious, 0 minor.

## Sentence by sentence

1. Paragraph 1, the SU owner-occupancy sentence: matches 11.8.2.2.B.2.a ("at least one owner of the existing Primary Dwelling Unit shall occupy the existing Primary Dwelling Unit as the owner's primary residence" when the permit application is submitted). In SU districts the primary use is a single-unit dwelling, so "house" is fair.
2. The primary residence definition: matches 11.8.2.2.B.2.c (at least two of the six listed documents; "a person can have only one primary residence"). "Colorado identification card" for "Colorado state identification card" doesn't change the meaning.
3. The new-construction and DHA exceptions: they match 11.8.2.2.B.2.b (an ADU structure built at the same time as a new Primary Dwelling Unit structure) and 11.8.2.2.B.1 (units owned by DHA, or by an entity whose assets, operations and management DHA controls to carry out public housing authority functions or policies). The cite to 11.8.2.2.B is right.
4. The same-ownership sentence: matches 11.8.2.2.A.
5. "Tied to the permit application; doesn't require you to keep living there afterward": the 11.8.2.2.B heading and text are framed "at the time" of the application. No continuing owner-occupancy rule for ADUs turned up anywhere in Article 11. I searched the whole extract for "owner occup" and for "Accessory Dwelling Unit". The 11.8.x hits at about lines 3725-3776 are other accessory uses that can run in an ADU, not ADU occupancy rules.
6. The state-law sentence: matches 29-35-403(2)(b)(I), (II) and (4). The words "the city" are right because Denver meets 402(21)(a): it is a municipality of 1,000 or more within an MPO. That fact comes from the drafting note, and the body doesn't depend on it. "Short-term rental license" shortens the statute's "license or permit for a short-term rental on the parcel" but doesn't change its meaning.
7. "The zoning code's use limitations don't stop you from renting out both ... once the unit is permitted": correct.
   - 11.7.1.2.A exempts ADU uses from the general limitations, which include A.3 (same ownership) and A.4.a (no residential occupancy in a detached accessory structure offered for rent), and sends them to 11.8.2 instead.
   - Nothing in 11.8.2 limits renting.
   - The 11.8 intro's "in addition to ... Division 11.7" is subject to 11.7.1.2.A's own carve-out, and 11.8.2.1.A.3 says the 11.8.2.1 requirements govern in a conflict.
   - The cites to 11.7.1.2.A and 11.8.2 are right.
8. The rental license parenthetical:
   - Under 27-192(6), a residential rental property includes an "accessory dwelling unit that is rented or offered for rent as a residence".
   - Under 27-193(a), a property of two or more dwelling units on a parcel under that person's ownership needs "a license for that residential rental property" (one license).
   - An ADU is a Dwelling Unit (DZC 11.12.7.1; 27-192(3) adopts the zoning code's meaning).
   - The round-2 wording "you own" follows 27-193(a). An owner who lives in the house and rents only the ADU is offering one unit and falls under 27-193(b). That is still one license, so the general statement "covers the accessory unit too" holds.
9. "Other rental rules still apply; short-term rental follows the city's short-term rental rules": consistent with 11.7.1.2.A (short-term rental follows 11.8.10) and with 29-35-403(3)(g).
10. Consistency with the parent: no conflict. The parent states the same 403(2)(b) rule and its two exceptions, and this row adds Denver's text.

## Not errors (for the record, no change proposed)

- Under 11.8.2.3.B, a PUD whose plan is based on an SU district (or, where the PUD isn't based on a zone district, a single-unit district in the same Blueprint Denver context) takes that district's ADU use limitations, so the SU owner-occupancy rule may reach some PUD lots. The row doesn't claim the rule applies only in districts named SU, so this is an omission within its stated scope, not a misstatement.
- `rule_type` is `CONDITIONAL/REQUIRED` on a LANDLORD_EDUCATION row. That is metadata outside the bodyText check, and it is left to the sync's conventions.
