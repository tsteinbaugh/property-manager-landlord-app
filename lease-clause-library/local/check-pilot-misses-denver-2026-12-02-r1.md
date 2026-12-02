# [Local law] Independent check, round 1: Denver pilot-miss rows (2026-12-02)

Reviewer: a fresh Claude Code agent. It read the code itself and did not rely on the drafter's record.
Scope: the 17 rows listed in `drafts/denver-misses-2026-12-02.csv`, as they stand in `local-clauses-CO.csv`. The two files are byte-identical for these rows.

## Sources read

- **Code export** (`~/local-corpus-build/CO/denver/code/denver-code.pdf`, read with `tools/cols.py` and `denver-fixed.txt`): 1-13, 1-14, 2-293, 10-20, 10-175 to 10-184, 24-5, 27-16 to 27-30, 27-192 to 27-203, 27-221, 27-224, 27-244, 28-91, 28-92, 28-95, 28-103 to 28-115.5, 38-177, 38-178, 40-41 to 40-48, 48-41 to 48-43, 56-96, 56-118, 54-419 and 54-811.
- **Residential housing rules** (`city/9.txt`): 2-201 to 2-215, 3-301, 3-302 and 4-401 to 4-404.
- **Ord. 2025-0854**, whole text layer. Page images 3 and 14 were checked for strikeouts: the "not lawfully occupied" definition, and the 10-143 and 10-144 lien and receivership wording.
- **CB26-0565**, whole. Page images 8 and 10 were checked for the target years and the 10-405 schedule.
- **CB26-0561**, whole. Page 5 image checked: the two-year and six-month notices, the struck 27-47(h), and the 90-day bar on selling.
- **CB26-0328**, amended 6/29/2026 text: 1-13(b) and 1-14.
- **2025 Denver Energy Code** (CB25-1634 master redline): C503.3.2, C503.3.3, C503.4.1, and the definitions of emergency equipment replacement, Group R and residential building.
- **C.R.S. (2026):**
  - 24-34-502(1.5) and (1.7);
  - 18-18-406(3);
  - 29-4-1202, 1203, 1205 and 1207;
  - 29-20-104(1)(e.5);
  - 38-12-1303(3)(a) and (b).
- **Council bill list** (`council/bills-0.json`): pass dates for CB26-0007, 0328, 0561, 0565 and 1435, and CB25-0854.
- **State parent rows** in `lease-clauses.csv`, all 16 read. Every parent_row exists.

## Findings

### 1. `edu-housing-discrimination-denver`: serious

**What's wrong.** The last paragraph calls the city's source-of-income exception for a single-unit owner "wider than the state's". It is narrower:
- Colorado's source-of-income prohibitions don't apply at all to a landlord with three or fewer units.
- Denver exempts only a person who owns and offers a single unit.

So the paragraph gets the comparison backwards, and it says the state's "narrower exceptions still bind you" when for source of income the state's exception is the wider one. A Denver landlord with two or three units is exempt under state law but bound by the city rule, and the row hides that.

**Source.**
- C.R.S. 24-34-502(1.5)(a): "Subsections (1)(l) to (1)(p) of this section do not apply to a landlord with three or fewer units of housing for rent or lease."
- D.R.M.C. 28-95(b)(5): the source-of-income rule "shall not apply where a person owns and makes available for renting ... only a single unit".

The owner-occupied two-unit example is correct. The city exempts every class there, while the state's owner-occupied exemption covers familial status only.

**Fix.**
- Old: `Colorado and federal fair housing law still apply. Where the city's exceptions are wider than the state's, such as the owner-occupied two-unit building or the single-unit owner for source of income, the state and federal rules and their own, narrower exceptions still bind you, so check them before relying on a city exception (see Colorado's entries on fair housing and its exceptions).`
- New: `Colorado and federal fair housing law still apply. Where the city's exception is wider than the state's, such as the owner-occupied building of no more than two units, the state and federal rules and their own, narrower exceptions still bind you, so check them before relying on a city exception. Where the state's exception is wider, the city rule still binds you: Colorado's source-of-income rules don't apply to a landlord with three or fewer units, but the city's apply to everyone except a person who owns and offers only a single unit (see Colorado's entries on fair housing and its exceptions).`

### 2. `edu-sale-preservation-notices-denver`: serious (notice timing)

**What's wrong.** "Written notice two years and six months before the contract or restriction expires" reads as one notice 30 months ahead. The bill requires two notices, one two years ahead and another six months ahead, to both the city and each tenant. This applies to federal projects (27-47(a)(1), (2)) and to locally assisted projects (27-49(a)(1), (2)).

**Source.** CB26-0561, page 5 image:
- 27-49(a): "(1) Two (2) years' advance notice of the expiration of ... (2) Six (6) months' advanced notice of the expiration of ..."
- 27-47(a) (page 3) is the same: "(1) ... Two (2) years' advance notice of ... (2) ... Six (6) months' advance notice of ...".

**Fix.**
- Old: `the owner must give the city and each tenant written notice two years and six months before the contract or restriction expires (or, for a federal contract, before the owner opts out), and 90 days before pursuing a sale, meeting the city's notice standards.`
- New: `the owner must give the city and each tenant written notice twice before the contract or restriction expires (or, for a federal contract, before the owner opts out): two years before, and again six months before. The owner must also give notice 90 days before pursuing a sale. The notices must meet the city's notice standards.`

### 3. `edu-sale-preservation-notices-denver`: serious (coverage narrower than the ordinance)

**What's wrong.** The second paragraph limits the rule to a property "under a federal subsidy contract or a city affordability restriction", and later says "For a city-restricted project". The ordinance is wider:
- **Federal preservation project:** any property with affordability restrictions on five or more units because it received federal financial assistance. That includes project-based Section 8 and low-income housing tax credits under IRC section 42.
- **Local preservation project:** a property restricted because it received local financial assistance. That includes city subsidies, the Denver Urban Renewal Authority, the State of Colorado, CHFA, city or CHFA bonds, and LIHTC administered by CHFA.

The owner of a state-funded or tax-credit building would read the row as not covering them.

**Source.** CB26-0561, 27-46(12), (13), (16) and (17), pages 2 and 3.

**Fix.**
- Old: `For a property with five or more units under a federal subsidy contract or a city affordability restriction (mobile home parks and accessory dwelling units excluded),`
- New: `For a property with affordability restrictions on five or more units because it received federal assistance (such as project-based Section 8 or low-income housing tax credits) or state or local assistance (such as city subsidies, state or CHFA funding, or city or CHFA bonds) (mobile home parks and accessory dwelling units excluded),`
- Old: `For a city-restricted project, the owner may not sell`
- New: `For a project restricted because of state or local assistance, the owner may not sell`

### 4. `edu-sale-preservation-notices-denver`: minor

**What's wrong.** The civil fine in 27-48 is for federal preservation projects, and it is measured against each project-based Section 8 unit lost. The row states it for all restricted projects and all units.

**Source.** 27-48(a): "calculated in relation to the costs and damages caused by the owner's failure to comply, up to full replacement costs of each project-based section 8 housing unit lost."

**Fix.**
- Old: `Losing restricted units in violation can bring a civil fine of up to the full replacement cost of each unit lost (section 27-48)`
- New: `For a federally assisted project, failing to comply can bring a civil fine based on the costs and damages caused, up to the full replacement cost of each project-based Section 8 unit lost (section 27-48)`

### 5. `edu-housing-standards-denver`: minor

**What's wrong.** The row drops a condition from 27-28(3). The relocation-help order is limited to cases where entry for repair has been granted. The drafter left it out as unclear. The words can be kept without deciding who grants entry.

**Source.** 27-28(3): "... to offer assistance, in writing, in obtaining an equivalent alternative dwelling ... for those occupying ... if entry for repair has been granted."

**Fix.**
- Old: `The city may order the owner or operator to offer the occupants written help finding an equivalent place to live,`
- New: `Where entry for repair has been granted, the city may order the owner or operator to offer the occupants written help finding an equivalent place to live,`

### 6. `edu-rental-license-denver`: minor (two fixes)

**(a) What's wrong.** "Violating the city's licensing rules is unlawful (section 27-201)." Section 27-201 makes it unlawful to violate a rule or regulation the licensing director adopts. "Licensing rules" could be read as the whole article.

**Fix.**
- Old: `Violating the city's licensing rules is unlawful (section 27-201).`
- New: `Violating the licensing director's rules and regulations for rental licenses is unlawful (section 27-201).`

**(b) What's wrong.** The renewal-inspection sentence drops 27-199(c)'s exception for the special inspection report in 27-196(c).

**Source.** 27-199(c): "... if the verification is not within ninety (90) days of the renewal application date, except as provided for in section 27-196(c)."

**Fix.**
- Old: `Before each renewal the property must be inspected again, within 90 days before the renewal application (section 27-199(c)).`
- New: `Before each renewal the property must be inspected again, within 90 days before the renewal application, unless you qualify for the agency inspection report described above (section 27-199(c)).`

### 7. `edu-graffiti-fences-denver`: minor

**What's wrong.** The row doesn't say what makes a property a "graffiti nuisance property". A property is one only if the graffiti isn't removed within the notice's deadline and the owner hasn't given the city permission to enter and remove it. Without this, the row reads as if any graffiti is a violation.

**Source.** 10-175(c): "Graffiti nuisance property means property upon which graffiti has not been abated within the times prescribed in subsection 10-177(b) ... after a notice of violation has been served ... and for which permission to enter the property and abate graffiti has not been granted to the city."

**Fix.**
- Old: `Every responsible party who lets a property become a graffiti nuisance property violates the city's graffiti rules (D.R.M.C. section 10-176).`
- New: `Every responsible party who lets a property become a graffiti nuisance property violates the city's graffiti rules (D.R.M.C. section 10-176). A property becomes one when graffiti isn't removed within the deadline in the city's notice and the city hasn't been given permission to enter and remove it (section 10-175(c)).`

### 8. `edu-towing-private-lots-denver`: minor

**What's wrong.** The 2006 sentence sets the six-foot height and the three-foot distance for "any sign" under the subsection, not only the entrance sign. The row ties the six-foot height to the entrance sign alone.

**Source.** 54-419(d)(3): "On and after July 1, 2006, in order to meet the requirements of this subsection any sign shall, in addition to meeting any other requirement of this subsection, be displayed not less than six (6) feet above grade and not more than three (3) feet from any entrance to the private parking area".

**Fix.**
- Old: `- At each entrance, an upright, permanent sign of at least four square feet, with letters at least two inches high, lit at night and placed conspicuously at eye level, with the same warning, mounted at least six feet above the ground. The code places it both "not less than ten feet" from each entrance and, since 2006, "not more than three feet" from any entrance, so ask the city how it applies these together.`
- New: `- At each entrance, an upright, permanent sign of at least four square feet, with letters at least two inches high, lit at night and placed conspicuously at eye level, with the same warning. Since 2006, every one of these signs must also be at least six feet above the ground and "not more than three feet" from any entrance, while the entrance sign is also placed "not less than ten feet" from each entrance, so ask the city how it applies these together.`

### 9. `edu-marijuana-plant-limit-denver`: minor

**What's wrong.** Under CB26-0328 (passed July 1, 2026), 1-14(b) lists "Non-licensed marijuana cultivation, as defined in section 38-178" as a class 2 offense. Class 2 has the same $999 and 300-day maximums, capped at the state's class 1 misdemeanor maximum if that is lower. The 36-plant limit is therefore punished under 1-14, not the 1-13 general penalty. The extraction rule (38-177) isn't listed and stays under 1-13.

**Source.** CB26-0328 (amended 6/29/2026), section 2, 1-14(b)(1) and (2)(m).

**Fix.**
- Old: `Violations are offenses under the city's general penalty: a fine of up to $999, jail of up to 300 days, or both (section 1-13). Under a 2026 amendment, where a city offense is identical to a state offense, the penalty can't exceed what state law allows.`
- New: `Violations are criminal offenses with a fine of up to $999, jail of up to 300 days, or both (sections 1-13 and, for the plant limit, 1-14(b)). Under 2026 amendments, the penalty can't exceed what state law allows for the same conduct.`

### 10. `edu-equipment-replacement-denver`: minor (two fixes)

**(a) What's wrong.** The title's "Larger Building" is inaccurate. The steps reach every building under the energy code's commercial provisions, including a three-unit apartment building (Group R-2). They exclude only one- and two-family homes, townhouses, and R-3 and R-4 buildings of three stories or less.

**Fix.**
- Old: `Replacing a Gas Furnace, Water Heater or Air Conditioner in a Larger Building`
- New: `Replacing a Gas Furnace, Water Heater or Air Conditioner in an Apartment Building`

**(b) What's wrong.** The last sentence says the emergency exception skips "the extra steps". It doesn't skip the low-nitrogen or 90 percent efficiency rule for furnaces (C503.3.2 has only the make-up air exception). It also doesn't skip the furnace's like-for-like rules generally.

**Source.** 2025 DEC: C503.3.2 has one exception, for make-up air units. Only C503.3.3 and C503.4.1 except emergency equipment replacement.

**Fix.**
- Old: `The emergency exception lets a like-for-like replacement of one failing unit go ahead without the extra steps.`
- New: `The emergency exception lets a like-for-like replacement of one failing unit skip the feasibility report, sizing and gas piping steps, but a replacement indoor gas furnace must still meet the emissions or efficiency rule.`

### 11. `edu-energize-denver`: minor

**What's wrong.** "Buildings first occupied on or after November 22, 2021" isn't the ordinance's test. The test is the date the certificate of occupancy or temporary certificate was received.

**Source.** CB26-0565, 10-400(d)(3)(ii): "A building that had received their Certificate of Occupancy or Temporary Certificate of Occupancy on or after November 22, 2021."

**Fix.**
- Old: `Buildings first occupied on or after November 22, 2021, and buildings being demolished, are excluded`
- New: `Buildings that received their certificate of occupancy (or temporary certificate) on or after November 22, 2021, and buildings being demolished, are excluded`

### 12. `edu-neglected-derelict-property-denver`: minor

**What's wrong.** The factor list for the neighborhood-nuisance designation is presented as complete. New 10-140(e) also lists vacant land, a historic property not being preserved, and "other relevant factors" the manager determines.

**Source.** Ord. 2025-0854, page 5: 10-140(e)(1) to (8), including "(2) The property is vacant land" and "(8) ... other relevant factors affecting the public health, welfare, or safety as the manager determines".

**Fix.**
- Old: `The city weighs code violations, unkept grounds,`
- New: `Among other factors, the city weighs code violations, whether it is vacant land, unkept grounds,`

### 13. `edu-income-restricted-units-denver`: minor

**What's wrong.** The row describes eligible households as only those "certified as displaced or vulnerable to displacement". The code also covers a household with a direct family member displaced from Denver between 1939 and 2000.

**Source.** 27-244(b)(1): "(i) they were displaced from a residence in Denver any time after the year 2000, (ii) they are vulnerable to displacement ..., or (iii) a direct family member was displaced from Denver between 1939—2000."

**Fix.**
- Old: `households the city has certified as displaced or vulnerable to displacement that also meet the unit's income limit`
- New: `households the city has certified as displaced, vulnerable to displacement or descended from a family displaced from Denver between 1939 and 2000, that also meet the unit's income limit`

### 14. `edu-housing-discrimination-denver`: minor

**What's wrong.** The source-of-income fine is described as payable to the complainant without the code's limit. The city may direct the payment only to compensate the complainant's actual, verifiable damages.

**Source.** 28-115.5(d): "The agency may direct the respondent to pay all or a portion of such fine to the complainant to compensate complainant for any actual, verifiable damages suffered by complainant as a result of the discrimination."

**Fix.**
- Old: `it may fine you up to $5,000, all or part of which may go to the complainant (section 28-115.5).`
- New: `it may fine you up to $5,000, all or part of which may go to the complainant to make up their actual, verifiable damages (section 28-115.5).`

## Checked and found sound

**Rows with no finding:**
- `edu-indoor-heat-denver`;
- `edu-hot-water-temperature-denver`;
- `edu-required-utilities-shutoff-denver`;
- `edu-pests-shared-areas-denver`;
- `edu-vacating-building-notice-denver`;
- `edu-city-trash-sewer-charges-denver`.

**Sections spot-read against the text and found to match:**
- 27-21.5 and rule 4-404;
- 27-23(1), (2) and (6);
- 40-41(3) (lessee as owner), 40-43 and 40-44;
- 27-30;
- 48-41(6) and (7), 48-42.5 and 48-43(h);
- 56-96(e) and 56-118(a) and (b);
- rule 2-207(B) and (C).

**Repealed text (Ord. 2025-0854).**
- Nothing repealed is stated as current. The struck 10-138(d) prohibition, the old court receivership section, the building list and its fee, and the old 10-143 registration are not stated.
- The "not lawfully occupied" definition matches the underlined text on the page 3 image. The struck clause "occupied ... but not in compliance with the Denver Housing Code" is correctly left out.
- The receivership route in new 10-144(a) is underlined on the page 14 image.

**State parents.**
- Every parent_row exists, and the rows don't contradict their parents.
- The utility row keeps the state's willfulness rule and its damages.
- The vacating-notice row says the city notice ends no tenancy and that the state's 90-day no-fault notice still applies (C.R.S. 38-12-1303(3)(a), (b) read).
- The marijuana row keeps the state's 12-plant residential limit (C.R.S. 18-18-406(3)(a)(II) read).
- The income-restricted row's land-use sentence matches C.R.S. 29-20-104(1)(e.5).
- The sale row's state paragraph matches 29-4-1202, 1203 and 1207.

**"For the courts."** The marijuana row's question is real. C.R.S. 18-18-406(3)(a)(II)(B) asks whether local law "expressly permits" more than 12 plants, and 38-178 is written as a cap, not a permission. The towing row sends the sign-distance conflict to the city, which is reasonable.

**Values.**
- CB26-0565's target years (2025, 2027, 2030) and 10-405 schedule (2026 to 2029) match the underlined figures on the images.
- 2025 DEC C503.3.2, C503.3.3, C503.4.1 and the residential-building definition (R-2 is not residential) match the row.

**Format.** No research words, row ids or rule numbers of ours appear in any bodyText or title. No title names the city. rule_type and topic_key fit each row. `landlord-maintenance` as a parent follows the Boulder, Weld and Frederick convention.

**For the notes, not a fix.** The bill list gives CB26-0561's and CB26-0565's MatterPassedDate as May 20, 2026. Both filed bills show council passage on 05/18/2026, and the notes use May 18. The bodyText says only "May 2026". The effective dates of CB26-0561, CB26-0565 and Ord. 1567-25 are still not checked, as the notes say.

## Result

Three serious errors, all in two rows:
- `edu-housing-discrimination-denver`: the backwards source-of-income comparison with state law (finding 1).
- `edu-sale-preservation-notices-denver`: the two-year and six-month notices merged into one, and coverage narrower than the ordinance (findings 2 and 3).

The other 11 findings are minor. A round 2 should re-read findings 1 to 3 after the fixes.
