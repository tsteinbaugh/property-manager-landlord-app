# Boulder County (08013): independent check, round 1 (SOP rule 80), 2026-12-01

Checker: Claude Code (did not draft the rows). Read only; no row was edited. Each row was read, then my own reading of the sources was formed from the corpus, and only then was the decision log section "## Boulder County: rows drafted (2026-12-01)" read.

Sources read (all from `~/local-corpus-build/CO/`):
- Land Use Code (LUC), edition of Aug. 6, 2026, text layer: Art. 14 whole; 4-503(F); 4-507(E); 4-511 whole; 4-516(H), (K), (S), (T), (Y); 17-300(A) to (G)(2); 18-138; 18-170A; 19-500 intro and (F)(2); amendment history DC-24-0002 (both entries).
- OWTS Regulations (adopted Aug. 10, 2026, effective Sept. 24, 2026): 2.1 to 2.7, 4.1, 4.4, 4.5, 4.7, 5.2, 6 to 10 whole, 12.1.
- Ord. 2023-02 (short-term rentals), OCR text whole; page images of pp. 3 and 5 rendered at 110 dpi and compared by eye with the text relied on below (4(A)(3), 4(A)(4), 6(A)(1)).
- Ord. 2019-2 (meth), accessible copy, text layer, whole.
- C.R.S. 30-15-401(1)(a)(I), (I.5) and (1)(q); 30-15-402; 31-15-402; 29-35-402 (whole, title 29 text) and 29-35-403; 29-20-111 (title 29 text); 18-18-406(3)(a)(II); 25-1.5-106(8.5)(a.5)(I).
- Census: `st08_co_place2020.txt` (24 CDPs with Boulder County in COUNTIES) and B25003 household totals for each (largest: Gunbarrel 4,800; Niwot 1,577; Coal Creek 1,169). The drafter's numbers reproduce.
- Parent state rows in `lease-clauses.csv`: edu-nuisance-co, edu-meth-contamination-co, edu-condemned-premises-rent-bar-co, edu-habitability-operational-duties-co, edu-maintenance-duty-shift-co, no-sublet-assign, edu-accessory-dwelling-unit-co, pet-policy, edu-cannabis-co, permitted-occupants, edu-no-single-family-zone-lease-limit-rule-co.

Severity: **ERROR** = a sentence is wrong, wider than the source, or misses a rule that changes what the landlord must do; **FIX** = an imprecision or missing qualifier; **NOTE** = optional.

A finding common to six rows (consistency with the Denver round 1 fix, where "(see the state row)" was ruled out of landlord-facing text): "the state row", "state rows" and "the state and federal rows" are library jargon. Each place is listed under its row with a plain pointer.

---

## 1. edu-household-definition-boulder-county: ERRORS (most serious finding of this round)

**1a. ERROR: the code does cap occupancy.** The row says "The code doesn't limit how many people a household may have or how they're related." The LUC's Dwelling Unit definition does limit it.

LUC 18-138: "A. One or more rooms designed to accommodate one Household and containing only one kitchen plus living, sanitary, and sleeping facilities. B. Maximum occupancy of a Dwelling Unit shall not exceed any of the following: 1. The number of individuals permitted by the Onsite Wastewater Treatment System (OWTS) Regulations, as applicable. 2. The number of individuals that can be accommodated within the bedroom(s) and guestroom(s), as defined by the Boulder County Building Code, of the Dwelling Unit. a. A bedroom or guestroom occupied by one individual shall be at least 70 square feet. For each additional occupant the bedroom or guest room shall have an additional 50 square feet. 3. Sixteen individuals."

DC-24-0002 (Resolution 2024-051, effective July 1, 2024) says this replaced the family-based rule to comply with the HOME Act. The notes' "No numeric occupancy cap found (blind pass agrees)" and the citation row's "no numeric or relationship cap" are both wrong. Both passes missed it, so the `permitted-occupants` subject battery should be rerun for "occupancy" and "occupan" in Art. 18.

Fix, old to new:
- Old: "The code doesn't limit how many people a household may have or how they're related."
- New: "The code doesn't define a household by how its members are related. It does cap how many people may live in a dwelling unit, at the lowest of three limits: the number the county's septic regulations permit, if the home is on a septic system; the number its bedrooms and guest rooms hold, at 70 square feet for one person and 50 more square feet for each additional person in the room; and 16 people (section 18-138(B)). A dwelling unit is designed for one household and has only one kitchen (section 18-138(A))."

Also add to the second paragraph, after "...which a single unit dwelling may not hold.": "Adding a second kitchen makes a second dwelling unit."

Notes: drop "No numeric occupancy cap found (blind pass agrees)" and record 18-138 as read. Citation row: add "18-138 (Dwelling Unit)" and replace "no numeric or relationship cap" with "occupancy capped by 18-138(B): septic limit, bedroom and guest room area, 16 people; no relationship test".

**1b. FIX: state law on occupancy limits (the brief's question).** C.R.S. 29-20-111(3) reads: "A local government shall not limit the number of people who may live together in a single dwelling based on familial relationship. Local governments retain the authority to implement residential occupancy limits based only on: (a) Demonstrated health and safety standards, such as international building code standards, fire code regulations, or Colorado department of public health and environment wastewater and water quality standards; or (b) ... affordable housing program guidelines."

The septic and bedroom-area limits match (3)(a)'s own examples. Whether the flat cap of 16 rests on a "demonstrated health and safety standard" is for the courts. The county limit doesn't allow anything the state forbids, so no "state controls" sentence is needed. A cautious line helps, though. Add after the new 18-138 sentence: "State law lets a county limit occupancy only on demonstrated health and safety standards or affordable housing program guidelines, never on family relationship (C.R.S. 29-20-111(3)). The septic and room-size limits are that kind of standard. Whether the flat limit of 16 is one too is for the courts, so the cautious course is to stay within it." Add the citation row "C.R.S. 29-20-111". The notes' "the statute not re-read" can then go.

**1c. FIX: multi-unit sentence.** Old: "A building for two or more households is a multi-unit dwelling, allowed only in certain districts and after subdivision approval (section 4-511(B))." 4-511(B)(5)(a) excepts mixed-use projects ("unless part of a mixed-use project that receives approval under another Community Planning and Permitting review process"). New: "A building for two or more households is a multi-unit dwelling. It is allowed only in certain districts and, unless it is part of an approved mixed-use project, needs subdivision approval before it is built (section 4-511(B))."

**1d. NOTE: title.** With 1a, the title ("Renting a House by the Room: Every Tenant Must Share the Whole Home") covers only half the row. A suggestion: "How Many People a Home May Hold, and Renting It by the Room".

Rest of the row (18-170A, 4-511(C), the group-home and shelter sentences, the cautious course for per-room leases): OK against the text. rule_type CONSTRAINED: OK.

## 2. edu-septic-permit-maintenance-boulder-county: FIXES

**2a. FIX: the two-per-bedroom figure is for design only, and it ties to the occupancy cap.** OWTS 12.1(D): "For homes up to and including three bedrooms, the assumed number of persons per bedroom is two for design purposes." 12.1(E) adds one person for each bedroom beyond three.
- Old: "For homes of up to three bedrooms, the regulations assume two people per bedroom (section 12.1(D))."
- New: "For sizing a system, the regulations assume two people per bedroom for the first three bedrooms and one for each bedroom after that (section 12.1(D) and (E)). The county's Land Use Code doesn't let more people live in a home than the septic regulations permit (Land Use Code section 18-138(B)(1)), so check the system's approved size before you add occupants."
- Add citation "LUC 18-138(B)(1)".

**2b. FIX: plain pointer.** Old: "the state's limits on shifting repair duties to a tenant apply (see the state rows)." New: "the state's limits on shifting repair duties to a tenant apply (see Colorado's entries on your repair duties and on shifting them to a tenant)."

**2c. NOTE: rule_type.** The rule binds only properties on septic. The Denver round 1 fix moved `edu-recycling-denver` to REQUIRED/CONDITIONAL for the same reason; REQUIRED/CONDITIONAL would match it. (`edu-sewage-system-weld` is REQUIRED, so either way one row differs. The drafter should pick one and note it.)

**2d. NOTE.** Section 9's maintenance permit also covers systems with an NDDS or disinfection component (9.1(D)(3)-(4)), and 9.2(C)(3) sets inspections for higher-level systems at two in the first year, then yearly. Adding one clause would be optional.

Checked OK: 2.1, 2.3 territory, 2.6 (over 2,000 gpd goes to Reg. 43, site approval and discharge permits; "instead" is acceptable), 2.7, 6.1(C)(1) to (6), 6.2 penalty ($50 a day after a 30-day NOV, at a Board hearing), 8.2(A) to (F) and (H) intervals, 4.1, 4.4(A) to (C), 4.7, 5.2, 9.2(B) renewal, 10 sale inspection. The '8.4' cross-reference error is handled correctly.

## 3. edu-short-term-rental-boulder-county: ERROR and FIXES

**3a. ERROR: the occupancy limit counts everyone, not only guests.** Ord. 2023-02 6(A)(1) (checked on the p. 5 image): "A maximum of eight individuals, or the occupancy limit of the permitted and approved on-site wastewater treatment system, whichever is fewer. a. Occupancy as permitted in the License is the total number of persons who may remain overnight on the Licensed Premises while the Dwelling Unit is offered for rental." A short-term rental requires the host to be present, so "eight overnight guests" overstates the limit.
- Old: "A licensed rental is limited to eight overnight guests or the septic system's approved occupancy, whichever is fewer."
- New: "No more than eight people, or the septic system's approved occupancy if that is fewer, may stay overnight on the property while it is offered for rent, the host's household included."
- Citation row: "8-guest cap" becomes "8-person overnight cap (everyone on the premises)".

**3b. FIX: the application is written for an owner.** Ord. 4(A)(3) (p. 3 image): "Proof of Primary Residence, if applicable. The applicant must demonstrate that the Dwelling Unit is the property owner's Primary Residence by presenting a Colorado state-issued driver's license ... along with the Sworn Statement of Primary Residence". 4(A)(4): "Applicant must demonstrate ownership of the Licensed Premises by including a copy of the current deed." 4(A)(8) also requires proof that property taxes are paid. LUC 4-516(Y)(1)(a) allows the owner's or the tenant's primary residence, but the ordinance's proof provisions speak only of the owner. The row's "only a tenant who lives there can host in it" is right on the LUC, but a landlord shouldn't take tenant hosting as a settled path.
- Add after the first sentence of the "If your tenant wants to host" paragraph: "The ordinance's proof of primary residence speaks only of the property owner's residence, and the applicant must show ownership (ordinance section 4(A)(3) and (4)), so ask the county how a tenant applies before you agree. The application also needs proof that the property taxes are paid (section 4(A)(8))."

**3c. FIX: inspection list.** Section 5(A)(2)(a)(ii) and (vi) and 5(A)(7) are missing from a list that reads as complete. Add to the parenthetical: "a water supply meeting county and state rules; nothing on the property posing a significant risk to the occupants or neighbors". After "satisfactory parking", add "and be a legal building lot". Also add "and recertification every six years" after "by the first renewal, certification" (5(A)(3)(c)).

**3d. FIX: between leases.** Old: "So a rental home you don't live in can't be used this way between leases; only a tenant who lives there can host in it." New: "So a rental home you don't live in can't be a short-term rental between leases (it may qualify as a vacation rental only in the districts and areas below); only a tenant who lives there can host in it."

**3e. NOTE.** 4-516(Y)(5)(b) (no weddings or events except by-right events hosted by a resident) and 13(A) (each day can be a separate offense) are omitted. Optional.

Checked OK: 2(A) to (C), 1(A)(8) and (10), Recital H, LUC 4-507(E) (the "Unsubdivided Land or ... Platted Subdivision ... within the Upper St. Vrain" wording is ambiguous, and the row follows the text), 4-507(E)(5)(c), 4-516(Y)(1) and (5)(c), 7(B) and (C) caps and waitlist, 4(A)(1), (2), (9), 8, 6(A)(2) to (7), 11, 12, 13(E)(2), 13(F) fine range. The exactly-30-days gap is correctly left unsaid. CONSTRAINED: OK.

## 4. edu-rubbish-weeds-unsafe-structures-boulder-county: FIXES

**4a. FIX: weeds definition joins disjunctive terms with "and".** LUC 14-400(G)(1): "ordinarily grows without cultivation; not in planting beds or otherwise in a controlled manner; or not for the purpose of food production". The row's "uncultivated plants over nine inches tall, outside planting beds and not grown for food" is narrower than the source.
- Old: "**Weeds and brush** are uncultivated plants over nine inches tall, outside planting beds and not grown for food, that cause or are likely to cause a hazard or nuisance or are unacceptably offensive."
- New: "**Weeds and brush** are plants over nine inches tall that grow without cultivation, outside planting beds or other controlled growing, or other than for food, and that cause or are likely to cause a hazard or nuisance or are unacceptably offensive."

**4b. FIX: outside storage sentence is wider and thinner than 4-516(K).** 4-516(K)(1): "The outside placement, for a period of more than 24 hours, of items which are customary and incidental to the main use of the property." (K)(5)(a) to (e) set the limits.
- Old: "Separately, anything stored outside for more than 24 hours falls under the code's outside storage rules, and any vehicle or trailer there must be licensed and operable and may not be used for storage (section 4-516(K))."
- New: "Separately, everyday items kept outside for more than 24 hours are outside storage. They may cover no more than 5 percent of the lot and must be screened from view of nearby roads and properties. Any storage unit, bin or container must be a permanent structure, and any vehicle or trailer must be licensed and operable and may not be used for storage. Farm products and working farm equipment are exempt from all but the vehicle rule (section 4-516(K))."

**4c. FIX: lien for unsafe structures.** The row gives the state lien for rubbish and for weeds but not for unsafe structures. C.R.S. 30-15-401(1)(q)(II): "Any assessment pursuant to this subsection (1)(q) is a lien against the property until paid." Add before "the laws on tax sales apply": "for an unsafe structure, a lien until paid (C.R.S. 30-15-401(1)(q)(II));". Keep the tax-sale clause tied to (I) and (I.5) only, since (q)(II) has no tax-sale sentence. Add (1)(q) to the citation row.

**4d. FIX: plain pointer.** Old: "(C.R.S. 31-15-402; see the state row)". New: "(C.R.S. 31-15-402; see Colorado's entry on municipal nuisance fines)".

**4e. NOTE.** 14-300(B)'s special-district carve-out has its own exceptions ("unless the county is specifically empowered by law ... or the county and the special district agree"). The row's "doesn't interfere with a special district's services" drops them. Optional: add "unless the law or an agreement with the district allows it".

Checked OK: 14-100, 14-200(A)(1) to (2) exceptions, 14-300(A), 14-400(C) and (E), 14-500(B) notice and appeal (30 days plus 3 if mailed; shorter with shorter abatement), (C) and (D), (E)(3) caps of 5% and 10% and 60 days, (E)(4) 10% collection penalty, 14-600, 17-300(F)(2), and the lien priority in 30-15-401(1)(a)(I)(A) and (I.5)(A). The 31-15-402 reading is right: the statute says "a municipality", and no flag is right. REQUIRED: OK (matches the Mesa County row).

## 5. edu-accessory-dwelling-boulder-county: FIXES

**5a. Subject jurisdiction (the brief's question): verified.** 29-35-402(21)(b): "The portion of a county that is both within a census designated place with a population of forty thousand or more, as reported in the most recent decennial census, and within a metropolitan planning organization." 402(6) excludes a city and county. I confirmed 24 CDPs list Boulder County in the 2020 place file, and their B25003 totals run from 4,800 households (Gunbarrel) down. No CDP can reach 40,000 people. 403 therefore doesn't reach 4-516(H)(5)(d) or (6)(f), and the row's conclusion is right. Limits as the drafter stated them (no decennial counts read, ACS vintage not recorded): acceptable.

**5b. FIX: the HOME Act and family care units.** 4-516(H)(1)(a) limits a family care unit to "a family member" of the household in the main home. C.R.S. 29-20-111(3) bars a local government from limiting "the number of people who may live together in a single dwelling based on familial relationship". The county kept the family care unit when it amended the code for the HOME Act (DC-24-0002). Whether a use-based accessory unit rule falls within that ban is for the courts. The row should flag it so a landlord doesn't read the family-member limit as settled. Add at the end of the second paragraph: "State law bars a county from limiting how many people may live together in a home based on family relationship (C.R.S. 29-20-111). Whether that reaches the family care unit's family-member rule is for the courts; the cautious course is to use the unit only as approved."

**5c. FIX: plain pointer.** Old: "So, as the state row says of places outside the state law's reach, the county's own rules control here." New: "So, as Colorado's entry on accessory dwelling units says of places outside the state law's reach, the county's own rules control here."

**5d. NOTE.** 4-516(H)(7)(e) also ends a historic unit's approval if the landmark designation is rescinded. 19-500(F)(2)(b)(ix) makes a disaster recovery unit built before the main home the principal dwelling if no main-home permit application is filed by March 29, 2027 (one-year extension possible). Both are optional additions.

Checked OK: 4-516(H)(1), (2), (5)(a) to (g), (6)(b), (e) to (h), (7)(a), (b), (e), (f); 19-500(F)(2)(a), (b)(i), (iii), (viii). CONDITIONAL/CONSTRAINED: OK.

## 6. edu-household-pet-limit-boulder-county: FIXES

**6a. FIX: plain pointer and who grants an exception.** The limit is the county's, so an exception to it is the county's to grant, not the landlord's.
- Old: "Whether fair housing law requires an exception to the limit for an assistance animal that isn't a service animal is for the courts; consider any such request on its own merits, as the state and federal rows explain."
- New: "The code exempts only service animals. An exception to the county's limit for another assistance animal would be the county's to grant, and whether fair housing law requires one is for the courts. Consider any such request to you on its own merits, as Colorado's and the federal entries on assistance animals explain."

**6b. NOTE.** The kennel definition counts dogs and cats "whether the animals are boarded or Household pets", which the row reflects. OK.

Checked OK: 4-516(T)(1), (2), (5)(a), (b); 4-503(F)(1), (2); district names (4-103 to 4-106). The per-parcel reading and its cautious course are fair to (5)(b). No state statute caps pet numbers in a way that conflicts. CONSTRAINED: OK.

## 7. edu-home-marijuana-grow-boulder-county: FIX

**7a. FIX: plain pointer.** Old: "State law lets you ban growing, or cannabis use altogether, in your lease (see the state row)." New: "State law lets you ban growing, or cannabis use altogether, in your lease (see Colorado's entry on cannabis)."

**7b. NOTE: state limits checked.** C.R.S. 18-18-406(3)(a)(II)(A) caps any residential property at 12 plants, medical or not, and makes it unlawful "to knowingly allow more than twelve" there. 25-1.5-106(8.5)(a.5)(I)(A) allows a registered patient 24 only where the county "does not limit the number of marijuana plants", and Boulder County does limit them. The county's six per dwelling unit is stricter than both, so nothing the county allows is forbidden by the state and no "state controls" sentence is needed. Optional: on a parcel with three or more units the county total (6 per unit) can exceed 12. Whether 18-18-406's "residential property" means the parcel or each home is for the courts. A cautious line would be: "On a parcel with several homes, keep the parcel's total at 12 plants or fewer, the state's limit for a residential property." The state row doesn't mention the 12-plant limit (outside this check).

Checked OK: 4-516(S)(1), (5)(a) to (d), (6)(a) to (c); 17-300. CONSTRAINED: OK.

## 8. edu-meth-affected-property-boulder-county: FIX

**8a. FIX: plain pointer.** Old: "read both state rows, and take advice, before you act." New: "read Colorado's entries on meth contamination and on rent after a condemnation, and take advice, before you act."

**8b. NOTE.** "Appeal" also says that if the director finds the determination flawed, the declaration comes down and the property is deemed habitable, and that the decision is reviewable under C.R.C.P. 106(a)(4). Optional. "Owner's Failure to Remediate" also counts a presented demolition plan as a response; the row's "no reasonable assurance or plan from you" covers it.

Checked OK: Identification (i) to (iii), MAP and Owner definitions (multi-unit units), Application (territory), Declaration, Occupation Prohibited (exceptions, removal of the posting), Notice to Owner (30 days, cleanup or demolition), Appeal (10 days; declaration stays; 30-day decision; 30 days after), Authority to Modify or Remove, Administrative Fee, Owner's Failure to Remediate (a) to (d), and the CDPHE sentence. The passive "Notice to County Officials" reading (no owner reporting duty) is right. No flag is right: the state row's no-disclosure sentence stays true. REQUIRED matches the parent row (REQUIRED/CONDITIONAL would also fit, as in 2c).

## 9. Proposed flag on edu-no-single-family-zone-lease-limit-rule-co

First sentence: "No Colorado statute stops you letting a house in a single-family zone, caps how many homes on a street may be rented, or makes your right to let conditional on living on the lot yourself." It states silence, so it may be flagged (local-law.md, "A flag may mark only a sentence that states silence").

**Supported, with a narrower basis.** The family care unit (4-516(H)(5)(d), "The property owner must live on the property") and the agricultural unit (4-516(H)(6)(f), "The property owner or a member of the owner's immediate family must work and live on the property") make letting on that lot depend on the owner living there.

The short-term rental ground (4-516(Y)(1)) is weaker: a tenant's primary residence satisfies it, so it doesn't make letting depend on the owner living on the lot. Drop it from the stated basis, or name it only as related.

Suggested flag text: "Exception due to local rule: unincorporated Boulder County. Affects: 'No Colorado statute ... makes your right to let conditional on living on the lot yourself.' A family care accessory dwelling needs the owner to live on the property, and a farm worker unit needs the owner or the owner's immediate family to live and work there (Land Use Code section 4-516(H)(5)(d) and (6)(f)). See the county's entry on accessory dwellings."

No other sentence in that row may be flagged. Its occupancy sentence ("may set occupancy limits only on demonstrated health and safety standards ...") is a prohibition, not silence, and 18-138(B) is consistent with it (see 1b).

## Summary

| Row | Result |
|---|---|
| edu-household-definition-boulder-county | 1 ERROR (18-138(B) occupancy cap missed), 2 FIX, 1 NOTE |
| edu-short-term-rental-boulder-county | 1 ERROR (eight people counts everyone), 3 FIX, 1 NOTE |
| edu-septic-permit-maintenance-boulder-county | 2 FIX, 2 NOTE |
| edu-rubbish-weeds-unsafe-structures-boulder-county | 4 FIX, 1 NOTE |
| edu-accessory-dwelling-boulder-county | 2 FIX (HOME Act line; pointer), 1 NOTE; subject-jurisdiction reasoning verified |
| edu-household-pet-limit-boulder-county | 1 FIX |
| edu-home-marijuana-grow-boulder-county | 1 FIX, 1 NOTE |
| edu-meth-affected-property-boulder-county | 1 FIX, 1 NOTE |
| Flag on edu-no-single-family-zone-lease-limit-rule-co | Supported on 4-516(H)(5)(d) and (6)(f); drop 4-516(Y)(1) as a basis |

No row is clean enough to skip round 2, because every row has at least the pointer fix. Round 2 should reread 18-138 and 29-20-111 against the household row's new text, and 6(A)(1) and 4(A)(3) against the short-term rental row.
