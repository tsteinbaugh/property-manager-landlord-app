# Independent check, round 2 (SOP rule 80): Boulder batch 2, spot-check fixes, deposit interest, 2026-12-02

Checker: Claude Code, a fresh agent. I wrote none of these rows and did no earlier round. This was a read-only check with no CSV edits. I formed my own reading of each edited row against the code and statute text before I read the fix reasoning in the decision log ("Fixes: Boulder batch 1 round 2, batch 2 round 1, spot-check, deposit-interest relation").

Scope:
- the 23 batch 2 rows, with the 11 bodyText-edited rows read closely;
- the 8 spot-check rows (Denver, Frederick, Boulder County, Weld);
- `edu-deposit-interest-boulder`.

Batch 1 rows (their round 3) are not in scope.

Sources:
- Boulder: `~/local-corpus-build/CO/boulder/code/` (p2.txt, p3.txt, s10-2-2.txt).
- Denver: `denver/code/denver-fixed.txt` and `denver-code.txt`.
- Frederick: `frederick/code/frederick-fixed.txt`.
- Weld: `weld-county/code/wc.txt`.
- Boulder County: `boulder-county/pdf/owts-regulations-2026.txt`.
- State: `_state/statutes/`. Read whole: C.R.S. 40-10.1-405, 35-10-112, 24-34-502, 29-20-104 ((1) whole, through (1)(i)), 38-12-301, and 38-12-101 to -103. Also read: 42-4-2102 and -2103(1)-(2), 6-1-737(4) and (4.5), and 38-12-801(3)(a) and (8).

**Result: no serious errors, 6 minor errors (2 of them optional). Every other row is OK.** The round isn't clean. If the minor fixes are applied, round 3 (the last allowed) can confirm them.

## Statute questions asked

- **C.R.S. 24-34-502(8)(a)(II).** It covers familial status only. Its opening words are: "With respect to 'familial status', nothing in this part 5 shall apply to ...". Its terms:
  - It covers rooms or units in dwellings for no more than four families living independently, where the owner lives in one.
  - (8)(a)(I) is also familial status only. It covers single-family houses of an owner with no more than three, rented without a broker and without a discriminatory ad.
  - Colorado's other exceptions are: (1.5)(a), source of income for landlords with three or fewer units; (1.7), vouchers for small single-family landlords; (1.8), SSI/SSDI/Colorado Works inquiries for 13-40-110; (2), local zoning on marital status; (3), religious organizations and private clubs; (5), housing for persons with disabilities; (7)(a), occupancy limits, and familial status for housing for older persons; and the direct-threat proviso in (1)(a)(I).
  - So the row's point stands: Colorado has no owner-occupied exception except on familial status. See R2-M1 for the dropped four-family limit.
- **C.R.S. 40-10.1-405(3).** The row's new sentence is supported.
  - (3)(a)(IV) is the documented, per-tow permission within 24 hours, signed on the commission's form. (3)(b) is the 24-hour windshield notice, with exceptions (A) to (H).
  - The parent row describes both in the same way. Whether an abandoned-vehicle tow under 42-4-2103 is "by operation of law" under (3)(a)(II) isn't settled by the text. The row's cautious statement that both still apply is acceptable, and it doesn't widen what the city allows.
- **C.R.S. 35-10-112(3).** It is quoted correctly in substance. Local notification rules can't be applied to "any commercial applicator", but cities keep notification powers over property owners. See R2-M5 on the word "licensed".
- **C.R.S. 29-20-104(1)(e.5), (e.7) and 38-12-301.** The (e.5) options, the alternative to on-site units and the existing-units proviso are restated correctly. So is the (e.7) "one or more" prerequisite. See R2-M2 on what "It" refers to.
- **C.R.S. 38-12-101 to -103 and B.R.C. 12-2-1 to -8 (deposit interest).** Every sentence matches 12-2-2, 12-2-4(a)(1)(F) and (d), 12-2-5, 12-2-6(a) to (f), 12-2-7 and 12-2-8.
  - The state's return period is now "thirty days" (38-12-103(1)(a)), with up to 60 by lease. The city's period is "one month". The row's "pay interest within the month" is the cautious course, and it is labeled as the city's rule. No conflict.
  - ADDS is right. The body states only the city's rule and points to the parent for parks.
  - The three proposed flags each mark a sentence stating silence. The third, "So you keep whatever the money earns, and nothing has to be said ...", is a conclusion drawn from that silence and states no requirement or prohibition. All three are acceptable flag targets.

---

## Minor

### R2-M1. `edu-housing-discrimination-boulder`: the state exception's four-family limit is dropped, and the citation is too broad (SOP rule 79)
- **Old:** "Colorado's law excepts an owner who lives in the unit or the building only as to familial status (C.R.S. 24-34-502(8)), so an owner who fits one of the city's owner-occupied exceptions can still break state or federal law."
- **Source:** 24-34-502(8)(a)(II) reaches only "dwellings containing living quarters occupied or intended to be occupied by no more than four families living independently of each other, if the owner actually maintains and occupies one". As written, the row reads as excepting any owner-occupied building.
- **New:** "Colorado's law excepts an owner who lives in the building only as to familial status, and only where the building has no more than four households living independently (C.R.S. 24-34-502(8)(a)(II)). So an owner who fits one of the city's owner-occupied exceptions can still break state or federal law."
- **Same row, exceptions list:**
  - **Old:** "Religious organizations giving preference to members".
  - **Source:** 12-1-2(b)(1) reads "limiting admission or giving preference to persons of the same religion or denomination".
  - **New:** "Religious organizations limiting admission or giving preference to people of the same religion or denomination".
- **Rest of the row:** OK. That covers 12-1-1, 12-1-2(a)(1), (3) to (5), (7) and (9), (b) and (c), 12-1-5, 12-1-8, 12-1-9, 12-1-13, 12-1-14 and 12-1-15. The M1 fixes from round 1 are correct.

### R2-M2. `edu-permanently-affordable-units-boulder`: "It never allows" can be read as covering the voluntary-agreement exception
- **Old:** "... adopted after the city has taken steps the statute lists to add housing. It never allows control of rent on existing units."
- **Source:** the existing-units proviso is in 29-20-104(1)(e.5) only. 38-12-301(2) and (3) let a voluntary agreement or deed restriction limit rent on "the property or unit", and that can include an existing unit.
- **New:** "... adopted after the city has taken steps the statute lists to add housing. Such a land use rule never allows control of rent on existing units."

### R2-M3. `edu-trash-containers-bears-boulder`: two defenses are still wider than 6-3-7
1. **Old:** "It is a defense that trash was set out near the curb or alley for collection, securely bundled or contained (for the storage rules above)."
   - **Source:** 6-3-7(a) covers only 6-3-5(a)(1), (2) and (6): closed containers, location, and large items. "The storage rules above" also takes in the bags, odor, liquids, soil, hazard and RM/RH bullets.
   - **New:** "It is a defense to the container and large-item storage rules that trash was set out near the curb or alley for collection, securely bundled or contained."
2. **Old:** "For trash in plastic bags in an alley, it is a defense that they were hauler prepaid bags, or set out between 5 a.m. and 9 p.m. on collection day."
   - **Source:** 6-3-7(d)(1) is prepaid bags stored "between the hours of 5 a.m. and 9 p.m. on the day of a regularly scheduled collection". The hours limit applies to the bags too. (d)(2) adds grass clippings held no more than a week before collection.
   - **New:** "For trash in plastic bags in an alley, it is a defense that it was set out between 5 a.m. and 9 p.m. on collection day (in hauler prepaid bags or otherwise), or was grass clippings held no more than a week before collection."
- **Optional:** 6-3-7(e) makes it a defense to the soil-and-rock rule that the city gave no 30-day removal notice. Add it if the row should list every defense.
- **Rest of the row:** OK (6-3-2, -4, -5, -8, -12, -18).

### R2-M4. `edu-open-burning-outdoor-fireplaces-boulder`: the new sentence reaches indoor fires
- **Old:** "A wood fire anywhere outside a code-built exterior fireplace is banned too."
- **Source:** 307(1) bans burning "outside of a habitable building or outside of an exterior fireplace built in accordance with the City of Boulder Building Code". A fire inside the home, such as a fireplace or wood stove, isn't reached.
- **New:** "An outdoor wood fire anywhere other than a code-built exterior fireplace is banned too."
- **Rest of the row:** OK, including the solid-fuel fire pit sentence, 307(2), 308.1.7 and 113.1.

### R2-M5. `edu-pesticide-outdoor-spills-boulder` (optional): the spill-notice duty and the word "licensed"
1. **Old:** "So when you hire a company, the city's sign, neighbor-notice and spill-notice duties below fall on you as the contracting party".
   - **Source:**
     - 6-10-12(a) names the "contracting party" for signs, and 6-10-11(a) names it for the airborne pre-notice. Both are fine as stated.
     - 6-10-5 binds a "user of pesticides which spills a pesticide or applies a pesticide in violation". A contracting party is a "user" under 6-10-2. But whether it is the one "which spills" when the hired company spills is not clear from the text.
   - **New:** "So when you hire a company, the city's sign and neighbor-notice duties below fall on you as the contracting party, and if the company spills or misapplies a pesticide on your property, the cautious course is to make the city report and the neighbor and tenant notices yourself".
2. **Old:** "Colorado doesn't let a city's notification rules apply to a licensed commercial applicator".
   - **Source:** 35-10-112(3) protects "any commercial applicator". Under 35-10-103(2), that is anyone in the business of applying pesticides for hire, licensed or not.
   - **New:** "Colorado doesn't let a city's notification rules apply to a commercial applicator (a company that applies pesticides for hire)".
- **Rest of the row:** OK. That covers 6-10-2, -4(b), -6, -8, -11(a) to (g), -12 and -13, the sign fix "(or the applicator's, if it agrees to post)", and 5-2-4.

### R2-M6. `edu-weeds-rubbish-frederick` (optional): the town-land condition is reworded too tightly
- **Old:** "the town may compel eradication only after applying the same or greater measures to its own adjacent land and rights-of-way (section 7-39(b) and (f))."
- **Source:** 7-39(b) reads "adjacent land or rights-of-way owned or administered by the Town".
- **New:** "the town may compel eradication only after applying the same or greater measures to adjacent land or rights-of-way it owns or administers (section 7-39(b) and (f))."
- **7-39(f) waiver sentence:** OK.

---

## Rows OK (read against the text; no change)

**Batch 2, bodyText edited in round 1:**
- **`edu-towing-signs-boulder`:** OK.
  - 7-7-5(a) to (e), 7-6-14(a) to (c) and 7-2-4 match.
  - The reworded 7-7-5(c) sentence drops "immediate" and says the state conditions still apply. That is supported (see above).
  - The citation notes now carry 40-10.1-405(3).
- **`edu-public-chronic-nuisance-boulder`:** OK.
  - The new disclosure sentence matches 12-2-4(a)(1)(G). A 10-2.5-6(a) written warning is a notice "pursuant to Section 10-2.5-6", so "warning or notice" isn't wider.
  - 10-2.5-5, -6, -7 and -17(a) to (d) and (f) match.
  - A citation row for 12-2-4(a)(1)(G) exists.
- **`edu-adu-second-kitchen-legal-units-boulder`:** OK. 9-15-8(a) to (f) match the new conditions.
- **`edu-smartregs-breakers-boulder`:** OK.
  - The fee is now tied to the technically impractical exception, C101.2(4)(a) and (b).
  - The affordable-housing exception split matches C101.2(3)(a) to (c).
  - C101.1's exemptions and C101.2.1 and C101.2.2 match.
  - A 4-20-18 citation row exists.
- **`edu-outdoor-lighting-boulder`:** OK. The 9-9-16(b) qualifier matches.
- **`edu-short-term-rental-tax-boulder`:** OK. 3-17-13(e) and (j) match: interest at the (j) rate, plus a one-time 10 percent penalty and 1 percent a month. (c) is the fraud rule. The citation text is updated.
- **`edu-inoperable-vehicles-boulder`:** OK. `parent_row` is `edu-towing-co`, which matches the log.

**$2,650 wording only:** `edu-right-to-counsel-notice-boulder`, `edu-condo-conversion-notice-boulder`, `edu-smoke-co-alarms-boulder`, `edu-valet-trash-boulder`, `edu-wildland-fences-junipers-boulder`, `edu-owner-fees-stormwater-transportation-boulder`, `edu-graffiti-removal-boulder` and `edu-water-lines-meters-backflow-boulder` are OK. Each matches 5-2-4(a)(2), (a)(3) and (e), and the sentence is identical across the rows.

**Notes only (lighter pass):** `edu-for-rent-signs-boulder`, `edu-short-term-rental-license-boulder` and `edu-landmark-opportunity-zone-upkeep-boulder` are OK.

**Spot-check rows:**
- **`edu-tenant-rights-notice-denver` and `edu-lease-copy-denver`:** OK. 2-293(b) reads "Unless otherwise provided in the Code or established by the manager" (denver-fixed.txt).
- **`edu-public-nuisance-denver`:** OK. 37-53(d) says the notices "may contain ... the names of the defendants convicted and all persons holding any legal or equitable interest".
- **`edu-sidewalk-denver`:** OK. 49-147(c) reads "The manager will adopt rules and regulations establishing a rebate program", so the row's "directs the city to set up, by rule" fits.
- **`edu-water-subbilling-frederick`:** OK.
  - 6-1-737(4.5)(b) is quoted correctly, with gas, electric and water metered "directly by the utility provider or by a submeter" for premises built on permits applied for on or after July 1, 2027.
  - 38-12-801(8) covers a duplex, a triplex, or an ADU where the owner lives in one or on the same lot.
- **`edu-septic-permit-maintenance-boulder-county`:** OK. OWTS 9.1(D)(5) matches.
- **`edu-oil-gas-notices-weld`:** OK. 21-5-438(B)'s "Alternatively, the Hearing Officer may approve an exception ..." matches.
- **`edu-weeds-rubbish-frederick`:** see R2-M6. Otherwise OK.

**`edu-deposit-interest-boulder`:** OK (see above).

## Not raised
- **Titles:** none names a jurisdiction or says "(Optional)".
- **Team notes:** no research or team notes in the bodyText of any row checked.
- **Citation rows:** the round 1 citation rows exist (C.R.S. 35-10-112(3), 24-34-502, 38-12-301, 29-20-104(1)(e.5) and (e.7); B.R.C. 12-2-4(a)(1)(G), 4-20-18 ×2, 3-17-13(j), and 11-1-45 in the water row). The 7-7-5 citation's notes carry 40-10.1-405(3).
- **Flags:** no new flags proposed, and none needed. The deposit-interest proposals mark only sentences that state silence.
