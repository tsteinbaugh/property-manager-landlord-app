# Denver misses D1 to D20: drafts and no-row reasons (2026-12-02)

[Local law] Drafts for the Denver misses found by the pilot reconciliation (`pilot-reconciliation-2026-12-02.md`, Denver section). Nothing here is merged. `local-clauses-CO.csv`, `citations-local-CO.csv` and the decision log are untouched.

- Rows: `denver-misses-2026-12-02.csv` (17 rows, LF line endings, same header as `local-clauses-CO.csv`).
- Citations: `denver-misses-citations-2026-12-02.csv` (22 rows, same header as `citations-local-CO.csv`, written with LF; the main citations file is CRLF, so convert at merge).
- Every row: jurisdiction 0820000, relation ADDS, NEEDS_REVIEW, is_active FALSE, states CO, LANDLORD_EDUCATION. None has had an independent check.

Sources: the code export (`~/local-corpus-build/CO/denver/code/denver-code.pdf`, current through Ord. 1634-25, Nov. 24, 2025, Supp. 146), read in column order with `tools/cols.py`. Council bills in `council/att`, with strikeouts checked on the page images where noted. The city's residential housing rules (`city/9.txt`, an OCR text layer). The 2026 C.R.S. text in `_state/statutes/`. Nothing was fetched.

## Rows drafted

| Miss | Row id | topic_key / parent | rule_type | Sections read |
|---|---|---|---|---|
| D1 | `edu-rental-license-denver` | landlord-registration / `edu-no-landlord-registration-rule-co` | REQUIRED | 27-191 to 27-203 whole (pp. 1582-1588). Ch. 32 not read (fees, the 32-105(b) waiver). |
| D2, D5 | `edu-housing-standards-denver` | landlord-maintenance / `edu-habitability-operational-duties-co` | REQUIRED | 27-16 to 27-30 whole (pp. 1541-1548); the residential housing rules whole (OCR); 24-1, 24-5. |
| D2 | `edu-indoor-heat-denver` | heating / `edu-heating-duty-co` | REQUIRED | Rule 2-207(A)-(B); 27-20. |
| D2 | `edu-hot-water-temperature-denver` | water-heater-temperature / `edu-no-water-heater-temperature-rule-co` | REQUIRED | Rule 2-207(C); 27-19. |
| D3 | `edu-required-utilities-shutoff-denver` | utility-shutoff-statute / `edu-utility-shutoff-statute-co` | PROHIBITED | 27-21.5; rule 4-404; new 10-140 factor (7) (Ord. 2025-0854 p. 5, image). |
| D4 | `edu-pests-shared-areas-denver` | landlord-maintenance / `landlord-maintenance` | REQUIRED | 27-23 whole; 40-41 to 40-57 whole (pp. 2007-2010); 1-13; rule 2-215. |
| D6 | `edu-vacating-building-notice-denver` | for-cause-eviction / `edu-for-cause-eviction-co` | REQUIRED/CONDITIONAL | 27-30 whole (p. 1548); 27-27; 24-5(a). |
| D7 | `edu-sale-preservation-notices-denver` | sale-or-management-change / `edu-identity-change-notice-co` | REQUIRED/CONDITIONAL | CB26-0561 filed bill (pp. 3, 5, 6 on images); export 27-46 ff. (pp. 1549-1553); C.R.S. 29-4-1201 to 1208. |
| D8 | `edu-housing-discrimination-denver` | fair-housing / `edu-fair-housing-co` | PROHIBITED | 28-91 to 28-116 whole (pp. 1657-1675). |
| D9 | `edu-neglected-derelict-property-denver` | substandard-property-receivership / `edu-substandard-property-receivership-co` | CONDITIONAL; effective_from 2026-08-01 | Ord. 2025-0854 whole (17 pp.; pp. 1-8 and 10-16 on images); CB26-0007 filed bill. |
| D10 | `edu-graffiti-fences-denver` | landlord-maintenance / `landlord-maintenance` | REQUIRED | 10-175 to 10-184 whole (pp. 980-983); 2-293; 1-13. |
| D11 | `edu-energize-denver` | energy-data-release / `edu-benchmarking-data-at-listing-co` | REQUIRED/CONDITIONAL | CB26-0565 filed bill whole (pp. 7-14 on images). |
| D12 | `edu-equipment-replacement-denver` | heating / `edu-heating-duty-co` | REQUIRED/CONDITIONAL | 10-20 whole (pp. 937-940); 2025 Denver Energy Code C503.3.2, C503.3.3, C503.4.1 (CB25-1634 master redline p. 230, image) and definitions. |
| D13 | `edu-city-trash-sewer-charges-denver` | municipal-utility-lien / `edu-municipal-utility-lien-co` | REQUIRED | 48-16 to 48-20 and 48-41 to 48-43 (pp. 2108-2113); 56-93 to 56-101 and 56-114 to 56-119. |
| D14 | `edu-towing-private-lots-denver` | towing / `edu-towing-co` | REQUIRED/CONDITIONAL | 54-415 to 54-421, with 54-419 whole (pp. 2405-2408); 54-811 (pp. 2445-2448). |
| D15 | `edu-marijuana-plant-limit-denver` | cannabis / `edu-cannabis-co` | PROHIBITED | 38-175.5 to 38-178, with 38-177 and 38-178 whole (pp. 1946-1948); 1-13; C.R.S. 18-18-406(3) whole. |
| D16 | `edu-income-restricted-units-denver` | rent-control / `edu-rent-control-co` | CONDITIONAL/CONSTRAINED | 27-111 to 27-119 (27-114 and 27-116 whole); 27-217 to 27-230 (27-219 in part); 27-241 to 27-246 whole; C.R.S. 29-20-104(1)(e.5). |

### Per-miss notes

- **D1.** The city's general licensing chapter (ch. 32) isn't read, so the row states no fee and no waiver terms. 27-203 is Ord. 1567-25; its effective date isn't checked. The row names no department, because of the renaming the log records.
- **D2 and D5.** Combined as the reconciliation said. Heat and hot water are their own rows, since each is one subject with its own state parent.
  - The housing rules are an OCR text layer, and only 2-207 was re-read line by line. The city's page says the rules are being updated.
  - In 27-28(3), "if entry for repair has been granted" is unclear. The row says only that the city may order relocation help.
- **D3.** The rule reaches a failure to act, so it covers an unpaid account in the landlord's name. Whether a tenant account holder counts as the person "in charge or control" is for the courts. The row tells the landlord only to keep the accounts they hold paid.
- **D4.**
  - Under 40-41, "owner" includes a lessee whose lease makes them responsible for maintenance and repairs, so a lease that shifts repairs can bring a tenant under the city's rat duties.
  - The row says the state's habitability and bed bug duties still control.
  - C.R.S. 38-12-503 and the bed bug part weren't re-read here; the row points to their entries instead.
- **D6.** The row says the notice ends no tenancy and that the state's 90-day no-fault rule still applies.
- **D7.** CB26-0561's effective date isn't checked. 27-50.5 reaches ordinary unsubsidized buildings of 15 or more units that are 30 or more years old. The state right of first offer, C.R.S. 29-4-1203, sets no tenant notice in what was read.
- **D8.** The city's exceptions are wider than the state's (the owner-occupied two-unit building; the single-unit owner for source of income). The row says state and federal law, with their narrower exceptions, still bind. CB26-1216 re-enacts ch. 28 arts. III, V and VII (procurement), not art. IV.
- **D9.** The new text is in effect from August 1, 2026, and the export still prints the old article. These parts were struck by Ord. 2025-0854, checked on the images, and are not stated:
  - the "unlawful to permit" prohibition;
  - the receivership court actions;
  - the building list and its $1,000 fee;
  - the nonresident-owner agent duty (old 10-143).

  The parent is the state receivership row, which is closer than the nuisance topic the reconciliation planned.
- **D10.** Ord. 2025-0854 amends ch. 10 art. IX only. Arts. X and XI are as printed.
- **D11.**
  - The target years (2025, 2027, 2030) and the 10-405 deadlines (2026 to 2029) were read as the underlined figures on the images.
  - 10-406(a) is missing a word ("owner of a covered shall disclose").
  - The effective date isn't checked.
- **D12.** Read whole first, as the reconciliation asked. 10-20 itself only directs code amendments; the binding text is the 2025 Denver Energy Code.
  - The code's steps cover buildings under its commercial provisions, which include apartment buildings, and not one- and two-family homes, townhouses or R-3/R-4 buildings of three stories or less.
  - 10-20(d)(1)-(3) (electric-only replacements by 2025) aren't in the 2025 code at C503 as read. Rather than state them, the row says to check the current code.
  - The building code's penalties aren't read.
- **D13.**
  - 48-42.5(e)'s lien cross-reference is garbled in the export ("section 48 of this chapter").
  - 48-19 (containers at the owner's, tenant's or keeper's expense) predates the city carts and isn't stated.
  - Rates aren't stated.
- **D14.**
  - 54-419(d)(3) places the entrance sign both "not less than ten feet" from each entrance and "not more than three feet" from any entrance. The row tells the landlord to ask the city.
  - Ch. 55 (licensing of tow operators, parking lots and immobilization) and the ch. 54 penalties aren't read.
  - CB26-1435 (passed Nov. 18, 2026; ch. 54 arts. I, III, VI, VII, XV; automated vehicle identification) isn't saved, so whether it touches 54-419 isn't checked.
- **D15.** C.R.S. 18-18-406(3)(a)(II)(B) lets a local law "expressly permit" more than 12 plants in a home. Whether the 36-plant lot cap does that is for the courts, so the row takes 12 per home, as the Boulder County row does. Under CB26-0328, a city offense identical to a state offense is capped at the state penalty (signed text not seen).
- **D16.** Low priority. The 27-224 tables are garbled in column order; the AMI limits were read from the repeated cells and from (h). The 27-114 rent formula is in the city housing department's rules, which aren't obtained.

## Misses skipped

None. Every source the reconciliation pointed to was saved, so no row was skipped for a missing source.

Sources not read:
- ch. 32 (license fees);
- ch. 55 (tow, parking lot and immobilization licenses);
- 56-106 (appeals);
- the zoning code's marijuana rules;
- the city housing department's rules;
- the building code's penalty section;
- CB26-1435.

Each is noted in its row's notes. None stops a row.

## No-row reasons (D17 to D20)

- **D17. Alarm user permits (42-103, 42-104; p. 2031, re-read 2026-12-02).**
  - Anyone who owns, uses, leases, operates or maintains an alarm system needs a permit, one per premises.
  - Alarms the building or fire code requires, proprietary systems and government systems are exempt (42-103(a)).
  - It binds whoever runs a monitored alarm, not landlords as such. A required smoke or carbon monoxide alarm is exempt.
  - No row.
- **D18. Building numbers (49-55 to 49-67; pp. 2135-2136, 49-55 and 49-66 re-read).**
  - The owner or occupant numbers each building, with numbers at least 3 inches high, conspicuous at the front.
  - It binds every owner as owner, with no landlord-tenant content.
  - No row, the same call as Weld 2-13-100 and Frederick 11-57.
- **D19. Noise (38-101) and animal rules (8-5, 8-31, 8-46, 8-55, 8-67).**
  - These bind whoever makes the noise or keeps the animal.
  - No row, following the Boulder County and Weld precedent.
- **D20. Eight minor rules.** None is a landlord duty, so no row:
  - 24-38 to 24-40, private water supplies: department powers.
  - 4-28, asbestos spills: spill response.
  - 10-182, pool-barrier fences: a construction standard, which is pointed to in `edu-graffiti-fences-denver`.
  - 57-100, turf covenants: binds associations.
  - 27-240(c), association foreclosure notice: binds associations.
  - 38-115, trespass: general criminal law.
  - 38-127, firearm storage: general criminal law.
  - 53-491 ff., tenant tax rebate: a city benefit.

## State sentences an "Exception due to local rule" flag might mark

These are proposals for Taylor. No flags were added.

| State row | Sentence | Local rule |
|---|---|---|
| `edu-rental-inspection-co` | "Nothing in Colorado law makes your rental subject to a periodic government inspection." | D1: a license inspection at each four-year renewal (27-196, 27-199(c)) |
| `edu-heating-duty-co` | "Colorado sets no minimum indoor temperature, so if you want a temperature floor you have to put one in the lease." | D2: 70 degrees (rule 2-207(B)(1)) |
| `edu-confirmed-absences-habitability-co` | "there is no minimum indoor temperature in Colorado" | D2: 70 degrees |
| `edu-no-water-heater-temperature-rule-co` | "Colorado does not tell you what temperature to set a water heater to. There is no maximum, no minimum..." | D2: 120-degree delivery minimum (rule 2-207(C)(1)) |
| `edu-security-devices-co` | "Beyond that, Colorado specifies nothing." | D2: locks on doors to a common hallway in multi-unit buildings (rule 2-210(B)) |

No silence sentence is affected in these state rows:
- `edu-no-landlord-registration-rule-co` (the same call as the Boulder license row);
- `edu-conversion-notice-co`, `edu-for-cause-eviction-co` and `edu-identity-change-notice-co`;
- `edu-fair-housing-co` and `edu-fair-housing-exemptions-co`;
- `edu-utility-shutoff-statute-co`, `edu-substandard-property-receivership-co` and `edu-benchmarking-data-at-listing-co`;
- `edu-municipal-utility-lien-co`, `edu-towing-co`, `edu-cannabis-co` and `edu-rent-control-co`.

## Where city and state rules meet (stated in the rows)

| Row | What the row says about state law |
|---|---|
| D2-D4 | State habitability and bed bug duties control between landlord and tenant. |
| D3 | The state rule needs willfulness; the city's doesn't. |
| D6 | The state's 90-day no-fault rule still applies. |
| D7 | The state's local-government rights apply too; neither gives tenants a right to buy. |
| D8 | State and federal law, with their narrower exceptions, still bind. |
| D11 | The state's 50,000 sq ft benchmarking law and its listing disclosure still apply. |
| D14 | The state's sign, per-tow permission and windshield notice rules apply too. |
| D15 | The state's 12-plant residential limit controls. |
| D16 | The rent-control ban and its exceptions are stated. |
