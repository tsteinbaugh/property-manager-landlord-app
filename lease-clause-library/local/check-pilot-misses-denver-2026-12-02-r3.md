# [Local law] Independent check, round 3 (last round): Denver pilot-miss rows (2026-12-02)

Reviewer: a fresh Claude Code agent. It read the sources itself. It used the round 1 and round 2 files only to know what had changed.
Scope: the 17 rows in `drafts/denver-misses-2026-12-02.csv`, as they now stand in `local-clauses-CO.csv`.

## Sources read

- **CB26-0328**, amended 6/29/2026 (`council/att/26-0328_26_0328_AMENDED_6_29_2026`):
  - pages 1 to 5 rendered and read as images: 1-13(b), and 1-14(a) to (e) whole;
  - text layer for sections 3 to 25. Section 25: sections 1 to 23 "shall become effective sixty (60) days after final publication". Sections 3 to 23 don't touch 38-177 or 38-178.
  - The saved bill list (`council/bills-0.json`) shows 26-0328 Passed, 2026-07-01.
- **C.R.S. (2026):**
  - 18-18-406(3) whole, and 18-18-406.6 whole (`crs2026-title-18.txt`);
  - 29-4-1201 to 1207, including 1202(8), (9), 1203(1), 1205, 1206 and 1207 (`crs2026-title-29.txt`);
  - 29-20-104(1)(e.5) and (e.7).
- **CB26-0561** filed bill: text layer whole, and pages 4 and 5 as images (27-47(b), (g), (h), 27-48, 27-49(a) to (c)).
- **Ord. 2025-0854**: pages 3, 4 and 14 as images (10-139 definitions, 10-140, 10-143, 10-144), and the text layer for 10-141 and 10-142. CB26-0007 filed bill (effective August 1, 2026).
- **Code export** (`code/denver-fixed.txt`):
  - 38-177 and 38-178 whole;
  - 54-419 whole;
  - 55-261, 55-262, 55-276 (parking lot licensing);
  - 27-23, 27-30, 27-114, 27-221, 27-244, 28-104, 10-175, 48-41.
- **State parents** in `lease-clauses.csv`: edu-cannabis-co, edu-identity-change-notice-co, edu-substandard-property-receivership-co, edu-towing-co, edu-rent-control-co, edu-heating-duty-co, edu-no-water-heater-temperature-rule-co, edu-utility-shutoff-statute-co, edu-no-landlord-registration-rule-co, edu-for-cause-eviction-co, edu-benchmarking-data-at-listing-co, edu-municipal-utility-lien-co. Every `parent_row` exists in the library.
- **Citations** in `citations-local-CO.csv` for all 17 clause ids.

## Main focus: `edu-marijuana-plant-limit-denver` penalty classes

The round 2 fix is right. Nothing serious is left.

- **Plant limit, class 2.**
  - 1-14(b)(2)(m), underlined on page 3: "Non-licensed marijuana cultivation, as defined in section 38-178."
  - 1-14(b)(1), page 2, underlined: up to $999 or 300 days or both. "However, if the maximum sentence allowed under state law for a class 1 misdemeanor committed on the charged date of offense is lower ..., then the maximum sentence for a class 2 offense is the maximum sentence allowed under state law for a class 1 misdemeanor".
  - The old class 2 (60 days, no fine) is struck on page 2.
  - The row matches all of this.
- **Extraction, class 4 where there is no matching state offense.**
  - 1-14(d)(1), pages 3 and 4: up to $300 or 10 days or both, capped at the state petty-offense maximum if that is lower.
  - (d)(2)(mm), page 5, underlined: "Any other municipal offense listed in Chapter 38 of this Code for which there is no state offense that prohibits the same or identical conduct, unless designated as a different level offense in this Code."
  - 38-177 carries no penalty of its own and isn't named in any class list. The row matches.
- **Extraction that is also a state crime.**
  - C.R.S. 18-18-406.6(3) makes the state offense a level 2 drug felony.
  - The class catch-alls reach only offenses matching a state class 1 misdemeanor (b)(2)(q), a class 2 misdemeanor (c)(2)(f), a petty offense (d)(2)(ll) or a civil infraction (e)(2). None reaches a felony match.
  - That leaves 1-13(b): "If no definite fine or penalty is provided for a violation and except as otherwise provided in section 1-14, ... not more than nine hundred ninety-nine dollars ($999.00) or jailed not to exceed three hundred (300) days ... However, any municipal offense that prohibits the same or identical conduct as an offense under state law shall not be subject to any penalty greater than the penalty allowed under state law."
  - The row's third penalty sentence matches. Its example is slightly wider than the state crime; see finding 2.
- **The 12-plant sentence** matches 18-18-406(3)(a)(II)(A), (B) and the definition of residential property in (3)(c)(III), apart from one word (finding 3). The "for the courts" question is real: the state test is whether a local law "expressly permits" more than 12 plants, and 38-178(b), (c) are written as a cap.
- **Citations:** CB26-0328 is cited for 1-13(b) and 1-14(b), (d), and C.R.S. 18-18-406.6 has its own row. Both are present.

## Findings

### 1. `edu-marijuana-plant-limit-denver`: minor (class 2 covers all of 38-178, not just the plant count)

**What's wrong.** 1-14(b)(2)(m) makes "Non-licensed marijuana cultivation, as defined in section 38-178" a class 2 offense. That covers the whole section, including the bar on growing outside a completely enclosed structure (38-178(d)). The row assigns class 2 only to "the plant limit". The outdoor-growing rule is left without a stated class, and a reader may assume it falls under the class 4 catch-all for chapter 38.

**Source.** 1-14(b)(2)(m), page 3 (underlined): "Non-licensed marijuana cultivation, as defined in section 38-178." 38-178(d): "It shall be unlawful for any person, alone or in concert with other persons, to cultivate marijuana outside of a completely enclosed structure."

**Fix.**
- Old: `Under 2026 amendments, breaking the plant limit is a class 2 offense:`
- New: `Under 2026 amendments, breaking the plant limit or the enclosed-structure rule is a class 2 offense:`

### 2. `edu-marijuana-plant-limit-denver`: minor (the example of a matching state crime is wider than the state crime)

**What's wrong.** The row's example is "extraction with butane or another flammable solvent". C.R.S. 18-18-406.6 is narrower in two ways:
- It reaches only an "inherently hazardous substance", which excludes all forms of alcohol and ethanol. The city's own definition of "flammable liquid" (38-177(d)(2)) includes alcohol and ethanol, so "flammable solvent" reads as if alcohol extraction were a state crime.
- It requires that the person act knowingly.

Under the row's own logic, unlawful alcohol extraction has no state match, so it is class 4, not the general penalty.

**Source.**
- C.R.S. 18-18-406.6(2): "... knowingly allow marijuana concentrate to be manufactured on the premises using an inherently hazardous substance."
- 18-18-406.6(4): "... flash point at or lower than thirty-eight degrees celsius or one hundred degrees fahrenheit, including butane, propane, and diethyl ether and excluding all forms of alcohol and ethanol."
- D.R.M.C. 38-177(d)(2): "'Flammable liquid' means a liquid that has a flash point below one hundred degrees (100°) Fahrenheit, and includes all forms of alcohol and ethanol."

**Fix.**
- Old: `Where the same conduct is also a state crime, such as extraction with butane or another flammable solvent, the city's general penalty applies instead:`
- New: `Where the same conduct is also a state crime, such as knowingly allowing extraction with butane, propane or a similar hazardous solvent (alcohol and ethanol don't count), the city's general penalty applies instead:`

### 3. `edu-marijuana-plant-limit-denver`: minor ("knowingly" applies to growing too)

**What's wrong.** The row says "No one may grow, or knowingly allow, more than 12 plants". The state's knowledge requirement covers both halves.

**Source.** 18-18-406(3)(a)(II)(A): "it is unlawful for a person to knowingly cultivate, grow, or produce more than twelve marijuana plants on or in a residential property; or to knowingly allow more than twelve marijuana plants to be cultivated, grown, or produced on or in a residential property."

**Fix.**
- Old: `No one may grow, or knowingly allow, more than 12 plants on or in a residential property`
- New: `No one may knowingly grow, or knowingly allow, more than 12 plants on or in a residential property`

**For the notes, not the row.** Record two facts from the bill:
- Section 25 makes sections 1 to 23 effective 60 days after final publication.
- The saved bill list shows the bill passed July 1, 2026.

The publication date and the signed text are still unseen, so confirm them before the row goes VERIFIED, as the notes already say.

### 4. `edu-towing-private-lots-denver`: minor (the row gives no way to tell which lot rule applies)

**What's wrong.** The row gives one rule for lots exempt from parking lot licensing (signs plus a licensed operator) and another for lots that must be licensed (only city removal). It doesn't say what makes a lot one that must be licensed, and the notes say this wasn't read.

Under article IX of chapter 55, a "parking lot" is any lot used for parking three or more vehicles where a parking fee is charged, and no one may operate one without a license.
- A landlord who charges tenants for parking may fall on the licensed side.
- On that side, private towing and booting are unlawful except through the city (54-419(c)).
- The apartment-house provision in 55-262(a) exempts only from listed sections. It doesn't exempt from the license requirement in 55-276.

As written, such a landlord could follow the row's sign rules and tow unlawfully.

**Source.**
- 55-261: "'parking lot' is hereby defined as meaning any place, lot, parcel, yard, structure, building or enclosure used in whole or in part for storing or parking three (3) or more motor vehicles where a storage or parking fee is charged."
- 55-276: "No person shall conduct, operate or maintain a parking lot without first obtaining a license therefor from the director of excise and licenses."
- 55-262(a): "Vacant lots used in connection with hotels, rooming houses and apartment houses for the purpose of storing or parking cars of the patrons of such businesses and for which a storage or parking fee is charged on a weekly or monthly basis shall be exempt from the following provisions of this article: sections 55-263(a), 55-264, 55-268(1), (2), (6) and (7), 55-269 and 55-280."

**Fix (bodyText).**
- Old: `At a lot that must be licensed as a parking lot, no one may tow or boot except under the city's own removal powers (section 54-419(c)).`
- New: `At a lot that must be licensed as a parking lot, no one may tow or boot except under the city's own removal powers (section 54-419(c)). A lot must be licensed if it is used for parking three or more vehicles and a parking or storage fee is charged (sections 55-261, 55-276), and a lot serving an apartment house that charges by the week or month is excused only from some of the licensing rules, not from the license (section 55-262(a)). If you charge tenants for parking, ask the city whether your lot needs a license before relying on private towing or booting.`

**Fix (citations).** In the citation row for this clause:
- Old: `D.R.M.C. §§ 54-419, 54-811(6)`
- New: `D.R.M.C. §§ 54-419, 54-811(6); §§ 55-261, 55-262(a), 55-276`

Also drop "Ch. 55 arts. VI, IX and X ... not read, so which residential lots are exempt from parking lot licensing isn't stated" from the notes. In its place, note that 55-261, 55-262 and 55-276 were read, and that whether a parking charge folded into rent is a "parking fee" is for the city or the courts.

### 5. `edu-sale-preservation-notices-denver`: minor (the civil fine section reaches the whole article)

**What's wrong.** The row limits the 27-48 civil fine to federally assisted projects. The section is headed "Federal preservation projects—Civil fines", but its text reaches an owner who fails to comply with "any of the requirements specified in this article". That article includes the local-project rules (27-49) and the market-rate rule (27-50.5). The measure is tied to Section 8 units, which fits federal projects best, but the text isn't limited to them. As written, owners of local or market-rate buildings could read that no fine applies to them.

**Source.** 27-48(a) (page 5 image, not struck): "An owner who fails to comply with any of the requirements specified in this article shall pay a civil fine. The fine shall be calculated in relation to the costs and damages caused by the owner's failure to comply, up to full replacement costs of each project-based section 8 housing unit lost."

**Fix.**
- Old: `For a federally assisted project, failing to comply can bring a civil fine based on the costs and damages caused, up to the full replacement cost of each project-based Section 8 unit lost (section 27-48), and the city's rules may add liens and civil penalties (section 27-51).`
- New: `An owner who fails to comply with these rules must pay a civil fine based on the costs and damages caused, up to the full replacement cost of each project-based Section 8 unit lost (section 27-48, in the part on federally assisted projects but written to reach any requirement in these rules), and the city's rules may add liens and civil penalties (section 27-51).`

**For the notes, not the row.** The filed bill has no effective-date section. Its only date clause is the 27-50 note on contracts dated on or after February 1, 2019, and the council signature line is dated 05/18/2026. The city's default effective-date rule wasn't read. Confirm the effective date before VERIFIED.

The rest of the row matches the bill and the statute:
- the two notices and the 90-day notice;
- the federal notice contents in 27-47(b), now three items, with the old "withdraw" item struck on page 4;
- the struck 27-47(h);
- the 90-day sale bar and the no-cause eviction bar in 27-49(b), (c);
- the market-rate test and timetable in 27-46(18) and 27-50.5;
- the state paragraph: 29-4-1202, 1203(1), 1205(2)(c) and 1207.

### 6. `edu-neglected-derelict-property-denver`: minor ("service responses" are emergency calls with a record)

**What's wrong.** The row says a plan may treat "more than three city service responses tied to the property's condition within six months" as a violation. "Service response" is a defined term, and it is narrower than "city service responses": it means an emergency call that produces a criminal justice record or a violation notice.

**Source.**
- Ord. 2025-0854, 10-139(10) (page 4 image, underlined): "Service response means a call for emergency services, including emergency firefighting, law enforcement, ambulance, emergency medical, or search and rescue services, to the property or the area surrounding the property due to activity occurring on the property. A service response must result in a criminal justice record being generated or result in a notice or issuance of an administrative violation."
- 10-141(b)(3): "more than three (3) service responses due to the property's status as neglected and derelict within a six (6) month period is a violation of the remedial plan."

**Fix.**
- Old: `it may treat more than three city service responses tied to the property's condition within six months as a violation of the plan (section 10-141).`
- New: `it may treat more than three emergency calls (police, fire, ambulance and the like) to the property within six months, due to its condition and each leading to a criminal record or a violation notice, as a violation of the plan (sections 10-139, 10-141).`

The rest of the row matches the page images:
- the five designation grounds, including "A building on" in (1) and (2) and the distraint warrant in (4);
- the new "not lawfully occupied" definition, with the old "occupied but not in compliance with the Denver Housing Code" and "posted as unsafe" parts struck on page 3;
- the definition of owner;
- 10-142(a) to (d);
- 10-143;
- the new 10-144: a debt and a lien ahead of all but general taxes and special assessments, collected like delinquent property taxes "or any other remedy available by law, including but not limited to actions for receivership under Colorado Rule of Civil Procedure 66";
- the August 1, 2026 date (CB26-0007).

### 7. `edu-income-restricted-units-denver`: minor (the state's land-use exception has a precondition)

**What's wrong.** The closing paragraph says the state's rent-control ban doesn't reach a land use rule restricting rents on new units that gives the owner a choice of options. Under 29-20-104(1)(e.7), a local government may use that power only if, when it enacts the rule, it shows it has taken at least one of the listed steps to increase housing or encourage affordable housing. The row drops that condition, which the notes record as not stated.

**Source.** 29-20-104(1)(e.7): "Notwithstanding any other provision of this section, a local government shall not exercise the authority granted by subsection (1)(e.5) of this section unless the local government demonstrates, at the time it enacts a land use regulation for the purpose of exercising such authority, it has taken one or more of the following actions to increase the overall number and density of housing units within its jurisdictional boundaries or to promote or create incentives to the construction of affordable housing units".

**Fix (bodyText).**
- Old: `that gives the owner or developer a choice of options, including an alternative to building the units on site. Such a rule never allows control of rent on existing units`
- New: `that gives the owner or developer a choice of options, including an alternative to building the units on site, adopted after the local government has taken at least one of the steps the state lists to increase housing or encourage affordable housing. Such a rule never allows control of rent on existing units`

**Fix (citations).** In the citation row for this clause:
- Old: `C.R.S. § 29-20-104(1)(e.5)`
- New: `C.R.S. § 29-20-104(1)(e.5), (e.7)`

The rest of the row matches the code:
- 27-114: before January 1, 2017, a control period of at least 15 years from the certificate of occupancy, the memorandum of acceptance;
- 27-221 and 27-224 (99 years; the 60, 70 and 80 percent limits);
- 27-244: 30 percent; the three eligibility categories with their dates; July 1, 2024; 14 business days; good-faith efforts.

## Lighter pass over the other 12 rows

No new errors that need a fix. Spot reads:

- **`edu-vacating-building-notice-denver`:** 27-30(1) to (3) as printed, including the agency-order exception and the condominium-conversion notice. The state paragraph follows edu-for-cause-eviction-co (12 months, no-fault reasons, 90 days).
- **`edu-housing-discrimination-denver`:**
  - 28-104(a) posting, "except private residences and rental complexes of fewer than five (5) units", matches;
  - 28-104(b) and 28-105 records match;
  - the 180-day filing period matches.
  - The round 2 state comparison stands.
- **`edu-graffiti-fences-denver`:** 10-175(b), (c), (e) ("including but not limited to the interest of a tenant or lessee") match.
- **`edu-city-trash-sewer-charges-denver`:** 48-41(6), (7) ("fewer than eight (8) household units") match.
- **`edu-pests-shared-areas-denver`:** 27-23(1), (2), (6) and (7) match the split as stated.
  - The general-penalty figures in 1-13(b) are unchanged by CB26-0328.
  - Its new same-conduct cap doesn't change the rat-proofing sentence.
- **`edu-indoor-heat-denver` and `edu-hot-water-temperature-denver`:** each closing sentence leaves the state rows standing. The proposed "Exception due to local rule" flags are logged in the notes for Taylor. Each flag marks a sentence stating silence ("Colorado sets no minimum indoor temperature"; "Colorado does not tell you what temperature to set a water heater to"), so each is the allowed kind.
- **`edu-required-utilities-shutoff-denver`:** the state paragraph matches edu-utility-shutoff-statute-co: willful conduct, actual damages plus the greater of three times the monthly rent or $5,000.
- **`edu-rental-license-denver`, `edu-housing-standards-denver`, `edu-energize-denver`, `edu-equipment-replacement-denver`:** round 1 and 2 readings stand. No parent is contradicted. Each parent row exists.

## Checks across all 17 rows

- **Repealed text:** nothing struck in CB26-0328, CB26-0561 or Ord. 2025-0854 is stated as current. That includes:
  - the old class 2 (60 days, no fine);
  - 27-47(b)(1) ("withdraw"), 27-47(h) and 27-49(d);
  - the old 10-138(d) prohibition, the old "not lawfully occupied" parts, and the old 10-143 agent registration.
- **State parents:** no row contradicts its parent or restates it wider than it is.
- **Format:** no research words, row ids or rule numbers of ours in any bodyText or title, and no title names the city.
- **Open questions:** each one is real:
  - the marijuana "for the courts" question;
  - the towing sign-placement question;
  - the effective dates still to confirm for CB26-0328 and CB26-0561.
- **Citations:** every section the rows rely on has a citation row with its clause_id, except the additions under findings 4 (55-261, 55-262(a), 55-276) and 7 (29-20-104(1)(e.7)), which are needed only if those fixes are made.

## Result

Seven minor findings:
1. marijuana: the class 2 scope;
2. marijuana: the felony example;
3. marijuana: "knowingly";
4. towing: the parking lot license test;
5. sale and preservation notices: the scope of the civil fine;
6. neglected property: "service responses";
7. income-restricted units: the (e.7) precondition.

Round 2's serious finding (the extraction penalty) is fixed correctly against CB26-0328 pages 1 to 5 and C.R.S. 18-18-406.6. Round 2's five minor fixes are in place and match the sources.

No serious errors.
