# Independent check, round 1 (SOP rule 80): 18 Broomfield rows, 2026-12-05

Checker: a fresh agent that drafted none of the rows. Read only: no CSV edits, nothing fetched, no git. Sources, all from disk:
- Code and Home Rule Charter of the City and County of Broomfield, Municipal Code publication PDF (Supp. No. 54, through Ord. No. 2304), `~/local-corpus-build/CO/broomfield/code-2026-12-03/municipal-code.pdf`, re-extracted for this check into the scratchpad (`pdftotext -layout`, `pdftotext` reading order, and a per-page two-column split of the layout text). Read whole: 1-12-020; 1-13-010 to 1-13-060; 3-04-080, 3-04-090, 3-04-100(H); 3-38-010 to 3-38-130; 5-39-010 to 5-39-120; 6-24-010, 6-24-050, 6-52-010; 8-02-080; 8-04-010 to 8-04-160; 8-08-030 to 8-08-090; 8-15-010 to 8-15-060; 8-16-130 to 8-16-210; 8-17-010 to 8-17-050; 8-18-030; 8-20-010 to 8-20-070; 8-50-010; 9-19-020, 9-19-040; 9-34-020; 9-36-010 to 9-36-030 and schedule 9-36A; 9-49-050, 9-49-060; 9-56-010 to 9-56-050; 9-84-010; 10-05-010 to 10-05-040; 10-12-010 to 10-12-110; 10-24-050; 12-04-010 to 12-04-030; 12-08-010 to 12-08-030; 12-32-010; 13-12-035 to 13-12-046; 13-36-015; 15-03-010 to 15-03-040, 15-03-150, 15-03-180; 15-05-010(L), (M); 15-08-010; 15-16-010(SS) (on the layout page, p. 675, where the 1101.1 exception sits in the right column); 17-04-030, 17-04-100, 17-04-130, 17-04-202; 17-32-160; 17-50-040 to 17-50-070; 18-01-010 to 18-01-080.
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`): 24-34-501(1.6), 24-34-502(1)(a); 25-7-106.3, 25-7-405.5; 29-20-111; 29-35-402 (whole, incl. (16), (18), (19), (21)), 29-35-403 (whole); 31-1-102; 31-15-401(1)(c), (d); 42-4-304(20)(a); 18-3-412.5 and 18-3-414.5 (headings only).
- Parent rows in `lease-clause-library/lease-clauses.csv` (all exist, CO, active, VERIFIED): `edu-no-sex-offender-occupancy-rule-co`, `edu-accessory-dwelling-unit-co`, `edu-fair-housing-co`, `edu-nuisance-co`, `edu-rent-tax-co`, `edu-heating-duty-co`, `edu-municipal-utility-lien-co`, `edu-no-recycling-notice-rule-co`, `edu-towing-co`, `edu-habitability-operational-duties-co` read; lease-clause parents by title and topic. The decision log's Broomfield section and Westminster penalty section, the findings file, `places-CO.csv`, and the VERIFIED Jefferson County, Lakewood, Arvada and Thornton rows for shared wording.
- **Quote check:** my own script (`python3 -I`, paths as arguments) extracted every double-quoted passage from the 18 bodies (39) and searched them, whitespace- and hyphen-normalized, in the reading-order text, the column split, the layout text and C.R.S. titles 29 and 31: 39 of 39 found. Three planted near misses ("water and gas services", "more than two individuals", "primary source of heat") were all reported missing. After applying every replacement below to a copy, the 39 quotes still match, and the 22 new single-quoted passages in the proposed notes were checked the same way (all found; two planted negatives, "which currently comply" and "punishable by imprisonment as provided in 1-12", reported missing). Every replacement's old text was checked to occur exactly once in its row and field.

**Result: 3 serious and 11 minor findings (in 14 rows), plus 1 minor finding on the citation file; 4 rows OK in their text (`edu-short-term-rental-broomfield`, `edu-private-property-towing-broomfield`, `edu-sidewalk-snow-broomfield` with one notes-only correction, `edu-smoking-public-places-broomfield`, the last getting citation rows only). Counts by row: OK 4 / MINOR 11 / SERIOUS 3.**

- **Territory and form:** every row is jurisdiction 0809280, ADDS, inactive, NEEDS_REVIEW, LANDLORD_EDUCATION, and says Broomfield in the body, not the title. No title names the place; no research or process words, rule numbers or row ids in any title or body (scanned again after the replacements). No row says a local rule makes a state row untrue; the fair housing, ADU, trash and smoking rows say state law still controls where it applies.
- **Penalties matched to each chapter (the Westminster lesson applied):** 1-12-020 ($2,650, 364 days, (B) the state sentence for identical non-felony conduct) is the default only "wherever no specific penalty has been otherwise provided". Each title has its own: Title 6, 6-52-010(B), fine only (serious finding 1); Title 8, 8-50-010, $500 fine per violation unless a chapter prescribes otherwise (8-17-040 and 8-18-030 do; serious finding 2 for 8-20); Title 9, 9-84-010, 1-12 where none is given; Title 12, 12-32-010, misdemeanor under 1-12 (finding 8); Title 17, 17-50-050/070, misdemeanor only after an order and ten days (serious finding 3). No row calls a local offense identical to a state one, and none needs to: the row-level comparisons the drafter skipped (8-16-130 against C.R.S. 18-13-106; 9-34-020 against 18-9-106) fall under Title 8's fine-only default or a general sentence the rows state as written, so (B) is correctly stated without a figure.
- **Proposed flag on `edu-no-sex-offender-occupancy-rule-co`:** sound, and consistent with Jefferson County, Longmont, Greeley and Lakewood. The state sentence ("There is no distance rule measured from a school, park or day care, no limit on how many registrants may share a dwelling, and no offence of knowingly renting a home to one.") states Colorado law and stays true; Broomfield's 9-56-020 (1,000 feet, sexually violent predators) and 17-04-100 (one registrant per dwelling unit unless related) meet its first two clauses, so the "Exception due to local rule" note belongs on that sentence. Broomfield has no letting offense, so the third clause isn't met; the note should name the first two only.

**Drafter's open calls, settled where the saved text allows:**
- **Title 8's $500 default against chapters pointing to 1-12:** settled chapter by chapter. 8-50-010 yields "where a different penalty is specifically prescribed by an ordinance of the city". 8-17-040 ("Violation of this chapter shall be punishable in accordance with chapter 1-12") and 8-18-030 ("shall be punished as described in B.M.C. Chapter 1-12") prescribe one outright, and both are later than 8-50-010 (2008 and 2022 against 1999), so property nuisances go under 1-12 (finding 7). Chapters with no pointer (8-02, 8-08, 8-15, 8-16, 8-20) take 8-50-010's $500, fine only (serious finding 2 for 8-20). 8-04-160 is the one genuinely open case: it is a "Civil action" section whose reference to "the penalties provided for in section 1-12-020" is a non-waiver proviso, not a prescribed penalty, and it was amended by the same Ord. 1393 (1999) that enacted 8-50-010. The trash row's "for the courts" stands.
- **Nuisance notice to one person against C.R.S. 31-15-401(1)(c):** "for the courts" with the cautious course stands. C.R.S. 31-1-102(1) applies title 31 to home rule municipalities "except insofar as superseded by charter or ordinance passed pursuant to such charter", so the answer turns on whether owner liability for a tenant's nuisance is a local or mixed concern, which only a court can settle. The text confirms the one-person notices: 8-16-150 names no recipient, 8-17-030 goes to "the property owner" (defined in 8-17-010(D) to include the occupant), and 9-49-060(B)-(C) lets graffiti notice go to an adult occupant alone, with the owner of record only if that fails. 8-08-050(A) does mail a copy to the owner of record, but not necessarily to the tenant.
- **The lodging tax's reach:** not settled by the text; "for the courts" stands. 3-38-010's list (hotel room, motel room, motor hotel, apartment hotel, lodging house, "or other accommodation") is transient lodging, which favours a narrow reading of the catch-all, but ch. 3-38 has no 30-day line, exempts only governments (3-38-060), and puts the burden of proving a rental isn't taxable on the collector (3-38-040(B)). The cautious course stated is right.
- **Broomfield as a subject jurisdiction (C.R.S. 29-35-402(21)):** partly settled. 402(16) defines "Municipality" to include a "city and county", so Broomfield is the right kind of place. Its 11,568 renter homes (`places-CO.csv`) put it far above 1,000 people, though the state demography office's figure isn't on disk. Membership of a metropolitan planning organization is a fact outside the statute and isn't on disk. Use the "appears to be one" wording the Lakewood, Thornton and Arvada rows use (finding 11). The same read turned up a gap: the city's half-footprint size cap can bar units between 500 and 750 square feet, which 29-35-402(18)(b) and 403(2)(c) forbid in a subject jurisdiction.
- **Whether an owner commits the zoning misdemeanor (sex offender row):** settled by 17-50-050, which the rows misstate. It's a misdemeanor only where a violation exists, an order to remove it "has been served upon the owner, general agent, lessee, or tenant" (or anyone who commits or assists it), and that person fails to comply within ten days. So an owner served with an order commits it, and an owner who isn't served doesn't (serious finding 3). A separate state question remains open: C.R.S. 29-20-111(3) bars local occupancy limits "based on familial relationship". That question is for the courts, as in Jefferson County and Lakewood.

## FINDINGS

### 1. edu-pet-limits-broomfield: SERIOUS (jail stated where Title 6 allows a fine only)

Source, B.M.C. 6-52-010 (Ord. No. 2271, 8-26-2025): "(A) Any person violating any of the provisions of chapter 6-20 or 6-32, B.M.C. shall be deemed guilty of a misdemeanor ... punishable as provided in chapter 1-12, B.M.C. (B) Any person convicted of violating any other provisions of this title shall be punishable by a fine as provided in 1-12, B.M.C." 6-24-010(B), the chickens subsection, ends: "Failure to comply with these provisions shall constitute a violation of this code and shall be subject to the penalty provisions contained in chapter 1-12, B.M.C."

The row gives the general penalty, with up to 364 days in jail, for the four-animal limit, exotic animals, bees and pet waste. Those fall under 6-52-010(B), which allows a fine only. The drafter's notes don't mention 6-52-010. This is the pattern rated serious at Arvada (jail stated for a fine-only offense). 1-12-020(B) is dropped because no state rule on pet limits, chickens, exotic animals or bees exists to compare. The chickens subsection keeps its own pointer to chapter 1-12, and whether that pointer brings jail into play is for the courts.

Replace (edu-pet-limits-broomfield, bodyText):
> Penalties. Unless a section sets its own penalty, a conviction is punished by a fine of up to $2,650, up to 364 days in jail, or both, each day a separate offense, with no jail for anyone under 18 except for a traffic offense or as the Colorado Children's Code provides; where the conduct is identical to a non-felony state offense, the state sentence controls (Broomfield Municipal Code section 1-12-020(A), (B)).

with:
> Penalties. A conviction under the city's animal rules is punishable by a fine only, of up to $2,650, each day a separate offense, with no jail (Broomfield Municipal Code sections 6-52-010(B), 1-12-020(A)). The chicken rules add that a failure to comply with them is subject to the general penalty provisions of chapter 1-12 (section 6-24-010(B)), and whether that brings jail into play for a chicken violation is for the courts. The pet waste rule may also bring an administrative citation, with a civil penalty of up to $1,000, to the owner, occupant, lessor or tenant (sections 1-13-020(C), 1-13-030, 1-13-060(A)).

Replace (edu-pet-limits-broomfield, notes):
> it is listed in 1-13-030 for administrative citations. Parent pet-policy is a lease clause; no flag.

with:
> it is listed in 1-13-030 for administrative citations. Round 1 (checker, 2026-12-05): penalty corrected. 6-52-010 (Ord. 233, 1975; Ord. 1393, 1999; Ord. No. 2271, 8-26-2025) read whole: (A) makes violations of chs. 6-20 and 6-32 misdemeanors under 1-12; (B) 'Any person convicted of violating any other provisions of this title shall be punishable by a fine as provided in 1-12', so 6-24-010(A), (C), 6-24-050 and 6-28-010 carry a fine only. 6-24-010(B) (chickens) ends with its own pointer to 'the penalty provisions contained in chapter 1-12'; which governs a chicken count is for the courts. 1-12-020(B) dropped from this row: no state pet limit, chicken, exotic animal or bee rule to compare. Parent pet-policy is a lease clause; no flag.

Replace (citations-local-CO.csv, the `edu-pet-limits-broomfield` § 6-24-010 line, notes):
> exotic and wild animals and hybrids banned; penalty under 1-12.

with:
> exotic and wild animals and hybrids banned; (B), chickens, points to the penalty provisions of 1-12; Title 6's penalty is 6-52-010(B), a fine only (round 1).

Add the citation rows listed under finding 15.

### 2. edu-vehicles-parking-broomfield: SERIOUS (junk vehicle rules given the jail term of 1-12 instead of Title 8's $500 fine; zoning misdemeanor stated without its conditions; lien priority shortened)

Source, B.M.C. 8-50-010: "Except where a different penalty is specifically prescribed by an ordinance of the city, any person found in violation of any provision of this title shall be subject to a fine of not more than $500.00 per violation." Ch. 8-20 (8-20-010 to 8-20-070) has no penalty section. 8-20-060(B): the assessment "shall constitute a perpetual, first, and prior lien on the property involved, subject to general taxes and prior special assessments". 17-50-050: see finding 3. 10-12-110: violations "may, in addition to the remedies stated above, be punishable in accordance with the administrative process set forth in chapter 1-13".

The junk vehicle rule is the row's main rule, and the penalty paragraph leads with "Unless a section sets its own penalty, a conviction is punished by a fine of up to $2,650, up to 364 days in jail". A landlord reading it would apply jail to a junk or unplated car, but Title 8's penalty for one is a fine of up to $500. The drafter's notes (item 4) recognized that ch. 8-20 has no penalty of its own and still didn't state 8-50-010. The two other rows on Title 8 chapters with no penalty of their own (solid fuel, weeds) state it correctly.

Replace (edu-vehicles-parking-broomfield, bodyText):
> and unpaid costs become a perpetual first lien on the property (section 8-20-060).

with:
> and unpaid costs are assessed against the property as a perpetual, first and prior lien, subject to general taxes and prior special assessments (section 8-20-060).

Replace (edu-vehicles-parking-broomfield, bodyText):
> Penalties. Unless a section sets its own penalty, a conviction is punished by a fine of up to $2,650, up to 364 days in jail, or both, each day a separate offense, with no jail for anyone under 18 except for a traffic offense or as the Colorado Children's Code provides; where the conduct is identical to a non-felony state offense, the state sentence controls (Broomfield Municipal Code section 1-12-020(A), (B)); zoning violations are misdemeanors punished under that section (sections 17-50-050, 17-50-070), and junk vehicle, oversized vehicle and parking surface violations may also bring an administrative citation with a civil penalty of up to $1,000 to the owner, occupant, lessor or tenant (sections 1-13-020(C), 1-13-030, 1-13-060(A)).

with:
> Penalties. The junk vehicle and hobby repair rules are in the city's health and safety title, where a violation carries a fine of up to $500 per violation, with no jail (Broomfield Municipal Code section 8-50-010). For the zoning rules on parking surfaces and storage containers, a person served with an order to remove a zoning violation, such as the owner, general agent, lessee or tenant, who doesn't comply within ten days is guilty of a misdemeanor (section 17-50-050), and zoning violations are punished by a fine of up to $2,650, up to 364 days in jail, or both, each day a separate offense, with no jail for anyone under 18 except for a traffic offense or as the Colorado Children's Code provides; where the conduct is identical to a non-felony state offense, the state sentence controls (sections 17-50-070, 1-12-020(A), (B)). Junk vehicle, oversized vehicle and parking surface violations may also bring an administrative citation with a civil penalty of up to $1,000 to the owner, occupant, lessor or tenant, and the oversized vehicle chapter names that process as its penalty (sections 1-13-020(C), 1-13-030, 1-13-060(A), 10-12-110).

Replace (edu-vehicles-parking-broomfield, notes):
> (4) Title 8 default 8-50-010 vs 1-12 not restated for 8-20 (no penalty of its own; 1-13 lists ch. 8-20).

with:
> (4) ch. 8-20 has no penalty of its own, so 8-50-010's fine of up to $500 applies (round 1, checker 2026-12-05: the penalty paragraph had given 1-12-020's jail term for these rules; now stated); 1-13 lists ch. 8-20. Round 1 also: 17-50-050's conditions (an order served on the owner, general agent, lessee or tenant, or anyone who commits or assists, and no compliance within ten days) stated; 8-20-060(B)'s 'perpetual, first, and prior lien ... subject to general taxes and prior special assessments' restored; 10-12-110 (ch. 1-13 'in addition to the remedies stated above') cited. 8-50-010 and 1-12-020 read whole 2026-12-05.

### 3. edu-sex-offender-residency-broomfield: SERIOUS (17-50-050 misstated, which leaves the owner question open when the code answers it; the state occupancy statute left out). The same 17-50-050 line is corrected in `edu-dwelling-occupancy-broomfield` and `edu-accessory-dwelling-broomfield`.

Source, B.M.C. 17-50-050: "A person shall be guilty of a misdemeanor in any case where: (A) Any violation of any of the provisions of this title exists in any building, other structure, or tract of land; (B) An order to remove any such violation has been served upon the owner, general agent, lessee, or tenant of the building, other structure, or tract of land, or any part thereof, or upon the architect, builder, contractor, or any other person who commits or assists in any such violation; and (C) Such person fails to comply with such order within ten days after the service thereof." 17-50-070: violators "shall be punished as provided in chapter 1-12".

Source, C.R.S. 29-20-111: (2) occupancy limits are "matters of mixed statewide and local concern"; (3) "A local government shall not limit the number of people who may live together in a single dwelling based on familial relationship", with limits kept only for health and safety standards or affordable housing guidelines; (4) "local government" includes a home rule city and a "city and county".

The row says "Any violation of the zoning title in a building or on land is a misdemeanor" and that the zoning title doesn't say "whether the owner commits it". Both are wrong. The misdemeanor needs all three conditions in (A) to (C), and (B) names the owner. The row also leaves out C.R.S. 29-20-111(3). The dwelling unit limit applies "unless related by marriage or consanguinity", so it turns on family relationship, and the VERIFIED Jefferson County and Lakewood rows state the statute with "for the courts" and the cautious course. Rated serious: the row misstates the offense's elements on the very point it calls open, and it leaves out the state law that may displace the rule. The cautious course (don't approve a second unrelated registrant) stays. The occupancy and ADU rows repeat the "zoning violations are misdemeanors" line. They get the same correction and are rated minor, because the line there is only a general penalty statement.

Replace (edu-sex-offender-residency-broomfield, bodyText):
> Any violation of the zoning title in a building or on land is a misdemeanor (sections 17-50-050, 17-50-070).

with:
> A person served with an order to remove a zoning violation, such as the owner, general agent, lessee or tenant, who doesn't comply within ten days is guilty of a misdemeanor (sections 17-50-050, 17-50-070).

Replace (edu-sex-offender-residency-broomfield, bodyText):
> The dwelling unit limit is a zoning rule about the unit, and the zoning title treats a violation in a building as a misdemeanor without saying whether the owner commits it; if you learn a second, unrelated registrant would live in one of your units, the cautious course is not to approve that occupant.

with:
> The dwelling unit limit is a zoning rule about the unit, and an order to remove a zoning violation may be served on the owner, so an owner who doesn't act within ten days of one commits the misdemeanor. Colorado bars a local government, a home rule city and county included, from limiting the number of people who may live together in a dwelling based on familial relationship (C.R.S. 29-20-111(3), (4)); this limit turns on whether a registrant is related to the others, and whether the state law reaches it is for the courts. The cautious course is to follow it: if you learn a second, unrelated registrant would live in one of your units, don't approve that occupant, and act at once on any order you receive.

Replace (edu-sex-offender-residency-broomfield, notes):
> Drafting calls: (1) whether the owner commits the 17-50-050 misdemeanor when a second registrant moves in is for the courts; the cautious course is stated;

with:
> Drafting calls: (1) round 1 (checker, 2026-12-05): 17-50-050 read whole: a misdemeanor only where (A) a violation exists, (B) an order to remove it has been served on 'the owner, general agent, lessee, or tenant' or anyone who commits or assists it, and (C) that person fails to comply within ten days; so an owner served with an order commits it, now stated. C.R.S. 29-20-111(2)-(4) read: a local government (home rule and city and county included) 'shall not limit the number of people who may live together in a single dwelling based on familial relationship'; 17-04-100's limit applies 'unless related by marriage or consanguinity', so whether (3) reaches it is for the courts with the cautious course (as for Jefferson County and Lakewood). 17-04-100 cites 'Section 18-3-412.5, C.R.S.', which is the failure-to-register offense, not the duty to register (16-22-103); quoted as printed;

Replace (edu-dwelling-occupancy-broomfield, bodyText):
> zoning violations are misdemeanors punished under that section (sections 17-50-050, 17-50-070).

with:
> a person served with an order to remove a zoning violation, such as the owner, general agent, lessee or tenant, who doesn't comply within ten days is guilty of a misdemeanor, and zoning violations are punished under that section (sections 17-50-050, 17-50-070).

Replace (edu-accessory-dwelling-broomfield, bodyText):
> zoning violations are misdemeanors punished under that section (sections 17-50-050, 17-50-070).

with:
> a person served with an order to remove a zoning violation, such as the owner, general agent, lessee or tenant, who doesn't comply within ten days is guilty of a misdemeanor, and zoning violations are punished under that section (sections 17-50-050, 17-50-070).

Replace (edu-dwelling-occupancy-broomfield, notes):
> Parent permitted-occupants is a lease clause; no flag.

with:
> Round 1 (checker, 2026-12-05): 17-50-050's order-and-ten-days condition stated in the penalty paragraph. C.R.S. 29-20-111(3) read: occupancy limits only on health and safety standards (building and fire codes, wastewater standards) or affordable housing guidelines; 17-04-100's septic and building and fire code caps fit (3)(a). Parent permitted-occupants is a lease clause; no flag.

### 4. edu-lodging-tax-broomfield: MINOR (the exemption's list ends in "or similar place", which isn't the code's wording; the free license's condition dropped)

Source, 3-04-100(H): "any occupant who is a permanent resident of any hotel, apartment hotel, lodging house, motor hotel, guesthouse, guest ranch, trailer coach, mobile home, auto camp, or trailer court or park who enters into or has entered into a written agreement for occupancy of a room or accommodations for a period of at least thirty consecutive days". 3-04-080(B): "There shall be no charge for the issuance of a sales tax license, provided that such license is applied for and approved prior to engaging in the business of taxable sales"; otherwise a $50 fee where repeated administrative efforts are needed. This is the same "similar places" slip rated minor at Arvada.

Replace (edu-lodging-tax-broomfield, bodyText):
> A permanent resident of a hotel, apartment hotel, lodging house or similar place with a written agreement

with:
> A permanent resident of a hotel, apartment hotel, lodging house, motor hotel, guesthouse, guest ranch, trailer coach, mobile home, auto camp, or trailer court or park with a written agreement

Replace (edu-lodging-tax-broomfield, bodyText):
> A city sales tax license costs nothing (section 3-04-080).

with:
> A city sales tax license costs nothing if you apply and are approved before you start making taxable sales (section 3-04-080(B)).

Replace (edu-lodging-tax-broomfield, notes):
> (2) 3-04-100(H) quoted list shortened to 'or similar place'.

with:
> (2) round 1 (checker, 2026-12-05): 3-04-100(H)'s list stated in full ('or similar place' isn't the code's wording); 3-04-080(B)'s condition for no charge (applied for and approved before taxable sales; otherwise a $50 fee where repeated administrative efforts are needed) stated in part. Lodging tax reach: 3-38-010's list (hotel room, motel room, motor hotel, apartment hotel, lodging house) is transient lodging, which favours reading 'other accommodation' alike, but ch. 3-38 has no 30-day line and puts the burden on the collector (3-38-040(B)); 'for the courts' stands.

### 5. edu-housing-code-broomfield: MINOR (the list of the city's Uniform Housing Code changes leaves out inspection; the fire code exception drops "currently"; the notes name the wrong IRC section)

Source, 15-08-010: amends UHC 301 (permits), 302 (fees), 303 (inspection: "in accordance with and in the manner provided by this code and section 15-03-110"), 401 (the building code definition) and 504.4 (hallways). 15-16-010(SS) exception: "Buildings, portions of buildings, and life safety components therein, including the means of egress, that currently comply with the code under which constructed." The IRC amendments are 15-05-010(L), (M) (p. 660); 15-04-010 amends the IBC. The rest of the row checks out: 15-03-030(B) does leave 15-03-150 applying to the UHC and UCADB, and 15-03-040(G)(1) is quoted correctly.

Replace (edu-housing-code-broomfield, bodyText):
> the city's only changes to it concern permits, fees, its reference to the building code

with:
> the city's only changes to it concern permits, fees, inspections, its reference to the building code

Replace (edu-housing-code-broomfield, bodyText):
> except buildings and life safety parts, including exits, that comply with the code they were built under

with:
> except buildings and life safety parts, including exits, that currently comply with the code they were built under

Replace (edu-housing-code-broomfield, notes):
> 15-04-010 (L), (M) (R314.2.2, R314.4) read; 15-06-010 (UCADB 204, 301) read whole; 15-08-010 (UHC 301, 302, 401, 504.4) read whole;

with:
> 15-05-010 (L), (M) (R314.2.2, R314.4) read (round 1: '15-04-010' here was a slip; 15-04-010 is the IBC); 15-06-010 (UCADB 204, 301) read whole; 15-08-010 (UHC 301, 302, 303, 401, 504.4) read whole (round 1: 303, inspection, added to the body's list);

Replace (citations-local-CO.csv, `edu-housing-code-broomfield`, citation):
> Broomfield Municipal Code IRC amendments (R314.2.2, R314.4 exception 2) and § 15-16-010(SS) (IFC 1101.1)

with:
> Broomfield Municipal Code § 15-05-010(L), (M) (IRC R314.2.2, R314.4 exception 2) and § 15-16-010(SS) (IFC 1101.1)

### 6. edu-solid-fuel-rental-heat-broomfield: MINOR (the state rule on used wood-burning devices, which reaches Broomfield by name, left out; a notes "typo" that isn't one)

Source, C.R.S. 25-7-405.5: "no used wood-burning device shall be sold or installed in the program area unless such device meets the most stringent standards adopted by the commission pursuant to section 25-7-106.3 (1)". 42-4-304(20)(a): the program area includes "the cities and counties of Broomfield and Denver". 25-7-106.3(1)'s no-burn rules name counties, and (2) excludes a municipality whose high-pollution-day ordinance was in effect on January 1, 1990 (Broomfield's Ord. 794 is from 1988), so only 405.5 is added. Other places' solid fuel rows state the state counterpart (Arvada round 1, finding 8). The body is otherwise right: 8-15-050 is quoted correctly, and the $500 Title 8 penalty applies because ch. 8-15 has no penalty of its own. In the layout text, 8-15-020(A) reads "section 8-" / "15-030" across a line break, so the notes' "typo" is a joining artifact.

Replace (edu-solid-fuel-rental-heat-broomfield, bodyText):
> Colorado makes working heat part of habitability (see Colorado's entry on the heating duty).

with:
> Colorado makes working heat part of habitability (see Colorado's entry on the heating duty). State law also bars selling or installing a used wood-burning device in Broomfield, which is in the state's Denver-area program area, unless it meets the state's most stringent standards (C.R.S. 25-7-405.5, 42-4-304(20)(a)).

Replace (edu-solid-fuel-rental-heat-broomfield, notes):
> 8-15-020(A) points to 'section 815-030' (typo for 8-15-030); not stated.

with:
> 8-15-020(A) points to 'section 8-15-030' (the layout text breaks it as '8-' / '15-030'; no typo). Round 1 (checker, 2026-12-05): C.R.S. 25-7-405.5 and 42-4-304(20)(a) (program area names the city and county of Broomfield) read and stated; 25-7-106.3(1)'s state no-burn rules name counties, not Broomfield, and (2) excludes a municipality with a high-pollution-day ordinance in effect on January 1, 1990 (Broomfield's Ord. 794 is from 1988), so not stated.

### 7. edu-nuisance-broomfield: MINOR (property nuisances go under 1-12 by 8-17-040, which the penalty paragraph doesn't say; the notes' open Title 8 question settled)

Source, 8-17-040: "Violation of this chapter shall be punishable in accordance with chapter 1-12, B.M.C." 8-50-010 yields to "a different penalty ... specifically prescribed". The rest checks out: the 8-16-150 quote, 8-17-010(D)'s definition of property owner, 8-17-020's 17 conditions, the 21 days in 8-17-030, 9-34-020, the 9-36-020 figures (55 and 40 dB(A) in E-1, E-2, R-1, R-3, R-5, PUD and R-PUD, measured at 25 feet), and 9-49-060 (seven days, cost plus $25, lien, $250/$500/$750, each day separate). The 31-15-401(1)(c) paragraph stands (see the open calls above).

Replace (edu-nuisance-broomfield, bodyText):
> health nuisance violations fall under Title 8, whose default is a fine of up to $500 per violation unless a section sets a different penalty (section 8-50-010).

with:
> health nuisance violations fall under Title 8, whose default is a fine of up to $500 per violation unless a section sets a different penalty (section 8-50-010), while property nuisance violations are punished under chapter 1-12 (section 8-17-040).

Replace (edu-nuisance-broomfield, notes):
> which governs a given Title 8 count is for the courts (not stated separately; flag for the check).

with:
> round 1 (checker, 2026-12-05): settled for these chapters: 8-17-040 prescribes chapter 1-12 outright, a 'different penalty specifically prescribed' under 8-50-010's own exception (and the later, more specific enactment: 2008 against 1999), so property nuisances go under 1-12, now stated; ch. 8-16 has no penalty of its own, so 8-50-010 applies. 31-15-401(1)(c) against 8-16-150, 8-17-030 and 9-49-060 (9-49-060(B) lets the notice go to an adult occupant alone, the owner of record only if that fails): C.R.S. 31-1-102(1) read: title 31 applies to home rule municipalities 'except insofar as superseded by charter or ordinance passed pursuant to such charter', so the reach turns on local or mixed concern; 'for the courts' stands.

### 8. edu-sidewalk-repair-broomfield: MINOR (Title 12's own penalty section, 12-32-010, not cited)

Source, 12-32-010: "Except where a different penalty is specifically prescribed by an ordinance of the city, any person violating any of the provisions of this title shall be deemed guilty of a misdemeanor, and such person shall be deemed guilty of a separate offense for each and every day ... punishable as provided in chapter 1-12". The figures the row gives are right (1-12), but they rest on 12-32-010, not on the general default. 12-08-030(D) sets the encroachment fines, as stated.

Replace (edu-sidewalk-repair-broomfield, bodyText):
> For the sidewalk repair duty, a conviction is punished by

with:
> For the sidewalk repair duty, a violation is a misdemeanor (section 12-32-010), and a conviction is punished by

Replace (edu-sidewalk-repair-broomfield, notes):
> 12-04-020 has no penalty of its own, so 1-12-020 is stated for it;

with:
> 12-04-020 has no penalty of its own; round 1 (checker, 2026-12-05): Title 12's 12-32-010 (Ord. No. 2185, 1-24-23) makes a violation a misdemeanor, each day separate, punished under 1-12, now cited;

### 9. edu-water-sewer-owner-liable-broomfield: MINOR (the watering rules apply only with no drought declared, and the daytime hours are "avoided", not banned)

Source, 13-36-015(A): "During the months of April through November with no declared drought condition ... the customer, owner, and occupant of the licensed premises shall adhere to the following standard irrigation practices"; (A)(2): "Turf irrigation shall be avoided between the hours of 10:00 a.m. and 6:00 p.m."; (E) is the ten-day repair rule (the drafter's open subsection point). 13-12-035 to 13-12-046 check out (15/30/45 days, the $5 late charge, ten days' notice and a hearing, the lien ahead of all but general taxes, "the city is not required to look to any person other than the owner").

Replace (edu-water-sewer-owner-liable-broomfield, bodyText):
> From April through November "the customer, owner, and occupant" must follow the city's watering limits, including turf watering on three set days a week by house number and none between 10 a.m. and 6 p.m.,

with:
> From April through November, when no drought is declared, "the customer, owner, and occupant" must follow the city's watering limits, including turf watering on three set days a week by house number, avoided between 10 a.m. and 6 p.m.,

Replace (edu-water-sewer-owner-liable-broomfield, notes):
> confirm the 10-day repair subsection number at the check.

with:
> confirm the 10-day repair subsection number at the check. Round 1 (checker, 2026-12-05): the 10-day repair rule is 13-36-015(E); 015(A) applies 'with no declared drought condition' and says turf irrigation 'shall be avoided' between 10:00 a.m. and 6:00 p.m.; both now stated.

### 10. edu-trash-removal-broomfield: MINOR (the bar on water shutoff and a lien is worded for minimum service fees only)

Source, 8-04-028(B): the waste fees and the utility charges are "parts of one debt to the city", collectible with the remedies of chapter 13-12, "except that water service shall not be disconnected for non-payment of the residential refuse collection minimum service fees nor shall a lien be put upon the property". 8-04-028(A) uses "minimum level of solid waste service" for the fee charged to residents who opt out, and its billing sentence is garbled. Arvada's 90-35(b) covered all waste fees, and the row seems to have carried that wording over. Read as printed, the bar covers only the opt-out minimum fee, which leaves the 13-12 remedies, a lien among them, open for the ordinary fee. The rest checks out: 8-04-020(C), the exclusions in 8-04-026, 8-04-027, 8-04-060, the 24 hours in 8-04-120, and the state paragraph as in the VERIFIED Arvada row.

Replace (edu-trash-removal-broomfield, bodyText):
> but the city may not shut off water or put a lien on the property for unpaid trash fees (section 8-04-028).

with:
> but the city may not shut off water or put a lien on the property for unpaid minimum service fees, the fee charged to residents who opt out (section 8-04-028(B)); whether that bar reaches the ordinary trash fee is for the courts, so the cautious course is to keep the trash fee paid as you would the water bill.

Replace (edu-trash-removal-broomfield, notes):
> (3) 8-04-160 ('the penalties provided for in section 1-12-020') against 8-50-010's $500 default: stated as for the courts;

with:
> (3) 8-04-160 ('the penalties provided for in section 1-12-020') against 8-50-010's $500 default: stated as for the courts; round 1 (checker, 2026-12-05): 8-04-160 is a civil-action section whose 1-12-020 reference is a non-waiver proviso, not a penalty it prescribes, and it was last amended by the same Ord. 1393 (1999) that enacted 8-50-010, so the text doesn't settle the cap; 'for the courts' stands (contrast 8-17-040 and 8-18-030, which prescribe chapter 1-12 outright). 8-04-028(B)'s bar on water shutoff and a lien is worded for 'the residential refuse collection minimum service fees' only; now stated, with the ordinary fee for the courts;

### 11. edu-accessory-dwelling-broomfield: MINOR ("a city like Broomfield" for the subject jurisdiction; the owner-occupancy bar's exceptions and the state size bar left out; foundation rule overstated for modular homes). The zoning misdemeanor line is corrected in finding 3.

Source, C.R.S. 29-35-402(16) ("Municipality" includes a "city and county"), (18)(b) (a standard that "Does not allow for accessory dwelling unit sizes between five hundred and seven hundred fifty square feet" is restrictive), (21)(a); 403(2)(b) (owner-occupancy bar, with exceptions (I) for an application to build or convert, except with a new main home, and (II) for a short-term rental license), (2)(c) (no restrictive design or dimension standard), (3)(c), (g). B.M.C. 17-32-160(D): "no larger than 50% of the principal dwelling unit footprint or 800 square feet, whichever is less", at least 500. For a main home with a footprint under 1,500 square feet, the cap falls inside the 500 to 750 band (Arvada round 1, finding 4, rated minor). 17-32-160(K): manufactured homes and tiny homes need an IRC-compliant foundation and cladding; (L): tiny houses and modular homes need only cladding. The rest of the row checks out: (A), (B), (E), (G), (I), (J), and 6-24-010(A) on counting the ADU with the main home.

Replace (edu-accessory-dwelling-broomfield, bodyText):
> manufactured, modular and tiny homes can, on a proper foundation and clad to match the main home (section 17-32-160(J) to (L)).

with:
> manufactured homes and tiny homes can, on a foundation that meets the International Residential Code and clad to match the main home, and tiny houses and modular homes can when clad to match (section 17-32-160(J) to (L)).

Replace (edu-accessory-dwelling-broomfield, bodyText):
> The city's rules don't require you to live on the property. Colorado bars a city like Broomfield from requiring an accessory dwelling unit or the main home to be owner-occupied, while letting it regulate short-term rental of either (C.R.S. 29-35-402(21), 29-35-403(2)(b), (3)(g); see Colorado's entry on accessory dwelling units).

with:
> The city's rules don't require you to live on the property. Colorado bars a subject jurisdiction from requiring an accessory dwelling unit or the main home to be owner-occupied, though it may ask you to show you live on the parcel when you apply to build or convert the unit (unless the unit is built with a new main home) or for a short-term rental license, and it may regulate short-term rental of either; it also may not apply a dimension standard that doesn't allow units between 500 and 750 square feet (C.R.S. 29-35-403(2)(b), (2)(c), (3)(g), 29-35-402(18)(b)). A subject jurisdiction includes a municipality, a city and county among them, with a population of 1,000 or more, as reported by the state demography office, that is within a metropolitan planning organization (C.R.S. 29-35-402(16), (21)(a)); Broomfield, a city and county of far more than 1,000 people in the Denver region, appears to be one. Where the state law applies, the city's half-footprint limit can't be relied on to the extent it would keep a unit of 500 to 750 square feet from being allowed (see Colorado's entry on accessory dwelling units).

Replace (edu-accessory-dwelling-broomfield, notes):
> stated as 'a city like Broomfield'; flag for the check (the state demography office figure would settle the 1,000 test).

with:
> round 1 (checker, 2026-12-05): 29-35-402(16) defines municipality to include a city and county; Broomfield's 11,568 renter homes (places-CO.csv) put it far above 1,000 people, though the state demography office figure isn't on disk, and MPO membership is a fact outside the statute; stated as 'appears to be one', as for Lakewood, Thornton and Arvada. 29-35-402(18)(b) and 403(2)(c) read: 17-32-160(D)'s half-footprint cap can bar sizes between 500 and 750 square feet, so the state bar is stated (as Arvada's round 1 finding 4); 403(2)(b)(I)-(II) exceptions stated; 17-32-160(K)-(L) foundation and cladding split as printed; 17-50-050's order-and-ten-days condition stated.

### 12. edu-weeds-rubbish-broomfield: MINOR (the over-one-acre rule misdescribed; a missing period)

Source, 8-08-040(a)(1)(b): "It is a violation of this Chapter for a property owner of a property larger than one acre in a RR zoning district to permit weeds to grow to a height exceeding twelve inches within fifteen feet of the property line." The rest checks out: 8-08-030(D), 8-08-040's eight inches, multifamily common areas, notice with a copy to the owner of record (8-08-050(A)), seven or three days, cost plus $75, and the lien ahead of all but general taxes and prior special assessments.

Replace (edu-weeds-rubbish-broomfield, bodyText):
> Lots larger than an acre have their own rule for the area near buildings and property lines, and the chapter lists other exceptions

with:
> Lots larger than an acre in the RR zoning district have their own rule, weeds over 12 inches within 15 feet of the property line, and the chapter lists other exceptions

Replace (edu-weeds-rubbish-broomfield, bodyText):
> (Broomfield Municipal Code section 8-50-010) The city may also

with:
> (Broomfield Municipal Code section 8-50-010). The city may also

### 13. edu-housing-discrimination-broomfield: MINOR (the closing sentence reads as if pregnancy were new to Colorado law)

Source, C.R.S. 24-34-501(1.6): familial status means children under 18 domiciled with a parent or custodian, and "shall apply to any person who is pregnant or is in the process of securing legal custody". 24-34-502(1)(a)(I) lists familial status. Pregnancy and custody of a minor child are protected in Colorado already; genetic characteristics and religious expression aren't on the state list. The drafter flagged this point. The rest of the row checks out against 18-01-010 to 18-01-080 (the classes, (B), (C)(1)-(6), (D), 18-01-050, the 365 days in 18-01-080(A)(a), and 18-01-070(E)-(H)).

Replace (edu-housing-discrimination-broomfield, bodyText):
> the city's list adds genetic characteristics, religious expression, pregnancy and parenthood as named groups, and its own complaint process.

with:
> the city's list adds genetic characteristics and religious expression, names pregnancy, parenthood and custody of a minor child separately (Colorado's familial status already covers pregnancy and custody of children under 18), and adds its own complaint process.

Replace (edu-housing-discrimination-broomfield, notes):
> (familial status is on the state list, so parenthood and custody overlap it; flag for the check).

with:
> (round 1, checker 2026-12-05: C.R.S. 24-34-501(1.6) read: familial status covers children under 18 domiciled with a parent or custodian and 'any person who is pregnant'; sentence reworded).

### 14. edu-dwelling-occupancy-broomfield: MINOR (the zoning misdemeanor line, corrected in finding 3; notes)

17-04-100's caps (septic and building and fire codes) and the repeal notes for 17-04-130 and 17-04-202 check out, as does 17-04-030 (three or more boarders or roomers). The caps fit C.R.S. 29-20-111(3)(a), and finding 3 adds a notes sentence saying so.

### 15. Citation file: MINOR (sources the bodies cite have no citation line, and the corrections add more)

Append these rows to `citations-local-CO.csv` (CRLF, 10 columns), each after its row's last line:

```
edu-lodging-tax-broomfield,LANDLORD_EDUCATION,0809280,Broomfield Municipal Code § 1-12-020 (general penalty),READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05 (Ord. No. 2284, 3-24-26). Applied through 3-38-090."
edu-housing-code-broomfield,LANDLORD_EDUCATION,0809280,Broomfield Municipal Code § 15-03-150(D) (building code violation penalties),READ,NEEDS_REVIEW,,2026-12-05,,"Read 2026-12-05. Violations punished under chapter 1-12; applies to the UHC and UCADB (15-03-030(B))."
edu-solid-fuel-rental-heat-broomfield,LANDLORD_EDUCATION,0809280,"C.R.S. 25-7-405.5, 42-4-304(20)(a)",READ,NEEDS_REVIEW,,2026-12-05,,"Read 2026-12-05 (round 1). No used wood-burning device sold or installed in the program area unless it meets the most stringent standards; the program area names the city and county of Broomfield."
edu-trash-removal-broomfield,LANDLORD_EDUCATION,0809280,Broomfield Municipal Code § 8-50-010 (Title 8 penalty),READ,NEEDS_REVIEW,,2026-12-05,,Read whole 2026-12-05.
edu-trash-removal-broomfield,LANDLORD_EDUCATION,0809280,Broomfield Municipal Code § 1-12-020 (general penalty),READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05 (Ord. No. 2284, 3-24-26). Referred to by 8-04-160."
edu-weeds-rubbish-broomfield,LANDLORD_EDUCATION,0809280,C.R.S. 31-15-401(1)(c),READ,NEEDS_REVIEW,,2026-12-05,,"Read 2026-12-05. Owner liability for a tenant's nuisance only after notice to owner and tenant; reach to a home rule city for the courts (31-1-102(1))."
edu-nuisance-broomfield,LANDLORD_EDUCATION,0809280,Broomfield Municipal Code § 8-50-010 (Title 8 penalty),READ,NEEDS_REVIEW,,2026-12-05,,Read whole 2026-12-05.
edu-nuisance-broomfield,LANDLORD_EDUCATION,0809280,"C.R.S. 31-15-401(1)(c), 31-1-102(1)",READ,NEEDS_REVIEW,,2026-12-05,,"Read 2026-12-05 (round 1). Notice to owner and tenant before owner liability; title 31 applies to home rule municipalities except as superseded by charter or ordinance."
edu-vehicles-parking-broomfield,LANDLORD_EDUCATION,0809280,Broomfield Municipal Code § 8-50-010 (Title 8 penalty),READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05. Ch. 8-20 has no penalty of its own."
edu-vehicles-parking-broomfield,LANDLORD_EDUCATION,0809280,Broomfield Municipal Code § 1-12-020 (general penalty),READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05 (Ord. No. 2284, 3-24-26). Applied through 17-50-070."
edu-sidewalk-repair-broomfield,LANDLORD_EDUCATION,0809280,Broomfield Municipal Code § 12-32-010 (Title 12 penalty),READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05 (round 1; Ord. No. 2185, 1-24-23). Misdemeanor, each day separate, punished under 1-12, unless a different penalty is prescribed."
edu-sidewalk-repair-broomfield,LANDLORD_EDUCATION,0809280,Broomfield Municipal Code § 1-12-020 (general penalty),READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05 (Ord. No. 2284, 3-24-26)."
edu-housing-discrimination-broomfield,LANDLORD_EDUCATION,0809280,"C.R.S. 24-34-501(1.6), 24-34-502(1)(a)",READ,NEEDS_REVIEW,,2026-12-05,,"Read 2026-12-05 (round 1). Familial status includes pregnancy and custody of children under 18."
edu-sex-offender-residency-broomfield,LANDLORD_EDUCATION,0809280,C.R.S. 29-20-111(2)-(4),READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05 (round 1; HB 24-1007). No local occupancy limit based on familial relationship; home rule and city and county included."
edu-dwelling-occupancy-broomfield,LANDLORD_EDUCATION,0809280,Broomfield Municipal Code § 1-12-020 (general penalty),READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05 (Ord. No. 2284, 3-24-26). Applied through 17-50-070."
edu-dwelling-occupancy-broomfield,LANDLORD_EDUCATION,0809280,C.R.S. 29-20-111(3),READ,NEEDS_REVIEW,,2026-12-05,,"Read 2026-12-05 (round 1). Occupancy limits only on health and safety standards or affordable housing guidelines; 17-04-100's caps fit (3)(a)."
edu-accessory-dwelling-broomfield,LANDLORD_EDUCATION,0809280,"Broomfield Municipal Code §§ 17-50-050, 17-50-070 (zoning violations)",READ,NEEDS_REVIEW,,2026-12-05,,"Read 2026-12-05. Misdemeanor after an order to remove a violation and ten days; punished under 1-12."
edu-accessory-dwelling-broomfield,LANDLORD_EDUCATION,0809280,Broomfield Municipal Code § 1-12-020 (general penalty),READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05 (Ord. No. 2284, 3-24-26)."
edu-pet-limits-broomfield,LANDLORD_EDUCATION,0809280,Broomfield Municipal Code § 6-52-010 (Title 6 penalty),READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05 (round 1; Ord. No. 2271, 8-26-2025). (A) chs. 6-20 and 6-32 misdemeanors under 1-12; (B) other provisions of Title 6: a fine as provided in 1-12."
edu-pet-limits-broomfield,LANDLORD_EDUCATION,0809280,"Broomfield Municipal Code §§ 1-13-020(C), 1-13-030, 1-13-060(A) (administrative citations)",READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05 (Ord. No. 2271, 8-26-2025). 1-13-030(E) lists 6-28-010."
edu-smoking-public-places-broomfield,LANDLORD_EDUCATION,0809280,Broomfield Municipal Code § 8-50-010 (Title 8 penalty),READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05. Ch. 8-02 has no penalty of its own."
edu-smoking-public-places-broomfield,LANDLORD_EDUCATION,0809280,Broomfield Municipal Code § 1-13-030 (administrative citations),READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05 (Ord. No. 2271, 8-26-2025). 1-13-030(H) lists ch. 9-19."
```

Replace (citations-local-CO.csv, `edu-accessory-dwelling-broomfield`, citation):
> C.R.S. 29-35-402(21), 29-35-403(1), (2)(b), (3)(g)

with:
> C.R.S. 29-35-402(16), (18)(b), (21), 29-35-403(1), (2)(b), (2)(c), (3)(g)

## OK rows (text checked; no change to the body)

### edu-short-term-rental-broomfield
5-39-010 to 5-39-120 read whole. The definition (A) (all or part of the owner's principal residence for less than thirty days), the presumptions in (B), 5-39-050 (natural person or trust beneficiary on the deed), the license number in every advertisement (020), $100 for five years (040), the sales and lodging tax licenses (060), 4/6/8 persons by interior square feet, four vehicles with two on the street (070), 080 as quoted, revocation for any period up to permanent (090 to 110), and willful failure a misdemeanor under 1-12 (120) all check out, as does 17-32-160(E). "A lease can't let your tenant do it for you" follows from 5-39-050. No state counterpart.

### edu-private-property-towing-broomfield
10-24-050 read whole: (B) as quoted; (A) police notice before the tow, with the four items. Title 10 has no general penalty chapter, and 10-05's decriminalization reaches traffic infractions, not 10-24, so 1-12-020 is the right penalty. "May be the person in lawful possession" is properly hedged.

### edu-sidewalk-snow-broomfield (one notes correction)
12-04-030 read whole: (A) and (B) as quoted and summarized (walkways anywhere on the property and exterior stairs; the owner and manager jointly and severally liable), (D) full width or 36 inches, (E)-(F), (G) civil liability, (H) $250/$500/$750 with each day separate, a fine-only penalty of its own that displaces 12-32-010, (I)-(K) notice, 24 hours, cost plus $75, lien. 1-13-030(M) lists ch. 12-04.

Replace (edu-sidewalk-snow-broomfield, notes):
> (B) refers to 'section 12-04040(B)' (stale cross-reference in the code); not stated.

with:
> (B) refers to 'section 12-04-040(B)' (the layout text breaks it as '12-04-' / '040(B)'; a stale cross-reference, as no 12-04-040 exists); not stated.

### edu-smoking-public-places-broomfield (citation rows only, finding 15)
8-02-020(F), 8-02-030 quotes found; 8-02-080 as quoted. Ch. 8-02 has no penalty of its own, so 8-50-010 applies, as stated. 9-19-020(B) ("front yard"; "Consumption shall not be open and public if within a private residence") and 9-19-040(A) ($100 through ch. 1-13) check out. The body correctly leaves common areas to state law.

## For round 2
- Apply findings 1 to 15. Then re-read the three serious rows' new penalty and zoning sentences against 6-52-010, 8-50-010, 17-50-050 and C.R.S. 29-20-111, and confirm that every "Penalties" paragraph now names its title's own penalty section.
- Leads not checked here (on disk nothing more): ordinances after Ord. No. 2304, and the Uniform Housing Code 1997 base text (the drafter's leads stand).
