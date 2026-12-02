# [Local law] Colorado pilot: statute spot-check, 2026-12-02

About five high-stakes local rows per pilot place, each read against the official text in the saved corpus (`~/local-corpus-build/CO/`), with the place's general penalty and the parent state statute (2026 C.R.S. text in `CO/_state/statutes/`). Rows were read as they stood in `local-clauses-CO.csv` on 2026-12-02; no row was edited, nothing fetched. Picked for harm to a landlord if wrong (money, required notices, licenses, occupancy, eviction-related rules), preferring rows already through an independent check.

Severity: **SERIOUS** = changes a duty, deadline, figure, penalty or territory, or drops an exception; **MINOR** = everything else. Each old text is from the row's `bodyText`.

## Denver (0820000)

Code export `denver-code.pdf` (current through Ord. 1634-25, Nov. 24, 2025), printed with `tools/cols.py` in column order. General penalty: § 1-13 (pp. 659-660) read whole with § 1-14 (offense classes; no ch. 27, 33, 37 or 49 section is class 1 or 2). Administrative citations: §§ 2-283, 2-293 (pp. 725-730).

### edu-tenant-rights-notice-denver: OK, one minor
Read: § 27-240 whole (pp. 1601-1602); §§ 27-195(d), 27-200, 27-203 (pp. 1583-1589); §§ 2-283, 2-293. The three delivery times, the city form, the administrative citation ladder ($150 / $500 / $999), the $5,000 per violation per day civil penalty and lien (27-203(a), through 27-195(d)), and the 27-200 sanctions all match.
- MINOR: § 2-293(b) reads "Unless otherwise provided in the Code or established by the manager". Old: "unless the Code or the department sets another amount" → New: "unless the Code or the department's manager sets another amount".
State: no C.R.S. provision bars a local tenant-rights notice; C.R.S. 13-40-104 (the posted demand) only sets the trigger. No preemption.

### edu-lease-copy-denver: OK, one minor
Read: § 27-240(a), (d); §§ 2-283(b), (c), 2-293; 27-195(d), 27-200, 27-203; C.R.S. 38-12-801(1) (title 38, 2026). "Unless and until ... has provided a copy of an executed written lease", the 30-day threshold, the seven-day state deadline and electronic-copy rule, the notice-before-citation rule and the 10-day / appeal wait all match.
- MINOR: same as above. Old: "unless the code or the department sets other amounts" → New: "unless the code or the department's manager sets other amounts".
State: 38-12-801 sets a floor for the copy and says nothing about local rules; the row only adds. No preemption.

### edu-public-nuisance-denver: OK, one minor
Read: §§ 37-50(c) (marijuana exception, disturbing-the-peace 180-day rule, $1,000 criminal mischief), 37-51, 37-53 whole, 37-54, 37-70 whole, 37-72(p) whole, 37-75 whole, 37-77 whole, 37-79(a)(1)-(2), 37-82 whole, 37-85 (pp. 1879-1904). Mandatory minimums $500 / $800 / $999 within two years, suspended-sentence conditions, 8 by 6 foot signs for up to a year, the 10-day pre-filing notice and its five exceptions (including the 120-day prior notice), fixing-after-notice no defense, the one-year limitation, the 10-day closure delay and the motion rules, the four-unit receivership, one-to-three-year closure, the release conditions, the $2,000 civil judgment per defendant and lien, and the 37-70(b) owner relief all match.
- MINOR: § 37-53(d) says the notices "may contain" the names of the defendants and of everyone with an interest. Old: "publish the conviction, naming everyone with an interest in the property" → New: "publish the conviction; the notices may name the defendants and everyone with an interest in the property".
State: C.R.S. 31-15-401(1)(c) read: an owner may be held liable for a tenant's nuisance only after notice to owner and tenant. The row states it; 37-70(d) disclaims conflict. OK.

### edu-short-term-rental-denver: OK
Read: §§ 33-46 to 33-55 whole (pp. 1824-1830). Under-30-days definition and exclusions, license requirement, primary residence (one only), the tenant's proof of possession plus the owner's written permission (33-48(a)(3)), safety equipment, license number in ads, insurance, brochure and local responsible party, lodger's tax number, one year of records, one-year non-transferable license, renewal rule, denial and revocation grounds, booking-service bar, host penalty under § 1-13 (33-49(h)'s $1,000 a day is booking services only) all match.
State: C.R.S. 29-35-403 keeps local owner-occupancy rules for a short-term rental license; C.R.S. 30-15-401 (counties) doesn't reach Denver's code. No preemption found (search of titles 29, 30, 31, 38 for "short-term rental").

### edu-sidewalk-denver: OK, one minor (optional)
Read: §§ 49-551, 49-551.1 whole, 49-552 to 49-554, 49-558 (pp. 2213-2216); §§ 49-147, 49-148, 49-152 (pp. 2141-2147); § 1-13. "Immediately after every snowfall", the property-line-to-gutter area, the 15-day notice, daily violations, city work billed to any or all owners, occupants and lessees, the 30-day lien with priority except general taxes and special assessments and the tax sale, the $150 base fee plus $3.50 a foot over 230 feet with yearly review, the "owner or occupant" billing rule and lien, county-court charging and the $999 / 300 days per day general penalty all match.
- MINOR (optional): § 49-147(c) requires a rebate program for income-restricted housing and income-qualified persons, which the row doesn't mention. Proposed addition after "(sections 49-147 and 49-148).": "The city's rules provide a rebate for income-restricted housing and income-qualified persons (section 49-147(c))."
State: C.R.S. 31-15-702(1)(a)(III) read: a municipality may require the owner or occupant to keep sidewalks free from snow. It grants the power and limits nothing. OK.

## Boulder city (0807850)

Taylor's code PDFs, text layer (`CO/boulder/code/p1-p4.txt`; latest ordinance cited 8767, 2026), each section printed whole with `tools/bsec.py`. General penalty: § 5-2-4 read whole ($2,650 per violation, inflation-adjusted each January 1; 90 days; jail only for intentional, knowing or reckless conduct and never where liability is vicarious).

### edu-deposit-interest-boulder: OK
Read: §§ 12-2-2 (security deposit, interest), 12-2-4(a)(1)(F), (d), 12-2-5, 12-2-6 whole, 12-2-7 whole, 12-2-8; C.R.S. 38-12-103(1)(a) (30 days, up to 60 by lease) and 38-12-207(3) (mobile home park trust account; park keeps the interest). Simple interest on the full deposit, the December rate from three banks' one-year CDs applying to deposits provided the next calendar year, separate yearly calculation for multi-year tenancies, 5.5 percent for leases before March 19, 2004, the lease disclosure, the $500 per-proceeding cap for 12-2-4, return within one month after the later of termination or surrender and acceptance, forfeiture for missing notice, $100 or treble plus fees with the seven-day notice, burden of proof, joinder of state and city claims, waiver void, and the mobile home park exception all match.
State: Colorado's deposit statutes (38-12-101 to -105) set no interest rule and declare no statewide concern; the only "statewide concern" sections in title 38's landlord parts are 38-12-301 (rent control) and 38-12-501 (warranty of habitability, conflict only), neither touching interest. No preemption.
Note (not a row error): the row's `relation` is still REPLACES; `docs/local-law.md` says REPLACES was dropped 2026-11-25 and this row is to be changed.

### edu-required-disclosures-boulder: OK
Read: §§ 12-2-4 whole, 12-2-8, 12-2-9(a), 1-2-1 (rental property); pointers checked: 5-11-3 (cannabis odor; 12-2-4(a)(1)(H) still cites repealed 5-10-6), 6-16-13(a)(5) and 6-14-13(a)(6) (six plants), 10-2.5-5 and 10-2.5-6 headings (public nuisance notices; chronic nuisance notices), 6-3-3(b) (owner's hauler contract now covers recyclables and compostables). Every listed item (A) to (I), the approved-form rule, the authorized-occupant list (12-2-4(c)), the $500 per-proceeding cap, the "doesn't change legal rights" limit (12-2-4(e)) and the government and health-facility exclusions match.
State: C.R.S. 38-12-801 sets required lease statements statewide but no conflict or statewide-concern clause; a local disclosure only adds. OK.

### edu-right-to-counsel-notice-boulder: OK
Read: §§ 12-2-9 whole, 12-2-2 (covered proceeding, legal representation, tenant), 12-2-4(a)(1)(I), 12-2-8, 5-2-4. The landlord's trigger (notice to quit, demand for compliance or possession under C.R.S. 13-40-101 et seq. or 38-12-202 et seq., or a Section 8 termination notice), the same-form rule, the program's reach and duration, and the general penalty figures and jail limits match. 12-2-9 has no penalty of its own and 12-2-4(d)'s $500 cap is "of this section" only, so 5-2-4 is right.
State: title 13, article 40 (13-40-101 to -128) has no statewide-concern or preemption clause; C.R.S. 13-40-127 funds eviction legal help without limiting local programs. OK.

### edu-rental-license-boulder: OK, one minor (optional)
Read: §§ 10-3-2, 10-3-3, 10-3-4, 10-3-10, 10-3-11, 10-3-12, 10-3-14, 10-3-15, 10-3-16, 10-3-17 whole (with -5 to -8 and -13 through the check reports and 10-3-3's cross-references). The four exemptions and the affidavit rule, four-year term, reduced terms (24 and 12 months) and 30-day appeal, the application certifications, 30-day conversion lead, 90-day renewal window, 30/60-day transfer rules and the LLC exception, the local agent (natural person domiciled in Boulder County; 60 minutes; 5 and 15 days), the vacate order after 30 days' notice, the $150 / $300 / $1,000 civil penalties, $250 investigative inspection, six-month bar after revocation, 12 percent ADU refund, $500 to $2,000 and 90 days, the confiscatory-fine and 15-violation limits all match.
- MINOR (optional): 10-3-17(a) also makes violating a court's cease-and-desist or remedial order punishable by up to $4,000 per violation, 90 days or both. Proposed: after "or both (section 10-3-17(a))." add "Violating a court order issued on conviction is punishable by up to $4,000 per violation, up to 90 days in jail, or both (section 10-3-17(a))."
State: no C.R.S. section found limiting local rental licensing (search of titles 29, 31, 38 for rental licensing and registration). OK.

### edu-rental-license-fees-tax-boulder: OK
Read: §§ 4-20-18 whole, 10-3-3(c), 10-3-12 whole, 3-20-1, -2, -3, -5, -7 (and -6, -8 through the check report). $190 per building, $190 per ADU, festival $190 or $75 per unit for a tenant licensee, $250 investigative inspection, $20 yearly principal-residence certification, $4.51 per SmartRegs point per year, the building-licensing rules, consolidation and no-refund rules, the low-income fee waiver (three categories, pro rata), and the $80.71 per unit yearly excise tax (Ords. 8656, 8727), its payer, exemptions and the inflation cap on increases all match.
State: C.R.S. 38-12-301 bars local rent control; a per-unit license fee and excise tax aren't rent control, and the row says nothing about rent. No other limit found. OK.

## Frederick (0828360)

Taylor's code PDF, text layer (`CO/frederick/code/frederick-fixed.txt`, download of 2026-11-25), sections printed whole. General penalty: § 1-72 read whole (noncriminal: up to $1,000; criminal: up to 364 days, $2,650, or both; each day of a continuing offense separate), with § 10-7(a) to (c) and §§ 1-74 to 1-76. Home rule is still open (needs-taylor item 14); the rows stand on the statutory reading.

### edu-water-subbilling-frederick: OK, one minor
Read: § 13-3-319 whole; C.R.S. 6-1-737(1)(b), (1)(d), (4) whole, (4.5) whole; 38-12-801(3)(a)(VI), (8). The definitions (owner = account holder; three or more units; manufactured home community), all four conditions (written explanation with exact formula, common-area share, fee and deposit; pass-through; itemizing; 12 months of records, five business days, free review, copies at cost), the town's permitted fees, (c)'s limits, and the $500 per sub-bill / $2,500 per month penalty doubled on a second action within two years with possible shutoff all match. The state limits (2 percent or $10, not both; no late fee on a non-rent amount; no common-area maintenance fee; common areas outside the dwelling unit; ratio-billing conditions) match.
- MINOR: two state points are missing. (1) C.R.S. 6-1-737(4.5)(b): for residential premises built with permits applied for on or after July 1, 2027, water must be metered by the utility or by a submeter, so ratio billing isn't available there. (2) 38-12-801(8) covers an accessory dwelling unit as well as a duplex or triplex. Proposed: old "In a duplex or triplex where you live in one unit or on the same lot," → new "In a duplex, a triplex or an accessory dwelling unit where you live in one unit, or live on the same lot,"; and after "leave common-area water out of the tenants' charges." add "For a building whose permits were applied for on or after July 1, 2027, state law requires water to be metered by the utility or by a submeter, so an allocation formula can't be used there (C.R.S. 6-1-737(4.5)(b))."
State: 6-1-737 has no local preemption clause; the row already applies the stricter rule each time. OK.

### edu-medical-marijuana-lease-frederick: OK
Read: §§ 10-303 to 10-311 whole; 1-72(b); C.R.S. 18-18-406(3)(a)(II). The landlord duty and access duty (10-303(a)(11)), search warrant and refusal (10-310), the owner or occupant charge (10-308(a)(8)), the six-plant / three-mature cap per dwelling (10-304(a), (b), 10-305(a), (c), (e)), the industrial-district-only rule above six (10-304(d), 10-305(b)), the garage, common area, outdoor, extraction and butane bars, the 150 / 100 square foot areas, the lock and under-21 rules, exterior impacts, the criminal penalty (364 days, $2,650, daily), nuisance and injunction, cost recovery and the most-stringent-law rule all match.
State: 18-18-406(3)(a)(II) caps residential grows at 12 plants unless local law allows more; it doesn't bar a lower local cap. Whether a six-per-dwelling cap fits a patient's constitutional right is for the courts; the row already gives the cautious (lower) number. OK.

### edu-town-utility-lien-frederick: OK
Read: §§ 13-3-320 whole, 13-3-321 whole, 13-200 and 13-205 (customer = owner of record), 13-300 and 13-302 whole, 1-76; C.R.S. 31-35-402(1)(f), 38-12-503(4)(a)(II), 38-12-505(4)(c), 38-12-510(1), (2). One debt, the payment order, the four remedies, the record-owner shutoff notice and its date, reinstatement only after everything is paid, the 15th / 20th / Tuesday-before-the-first-Wednesday timeline, next-business-day restoration, the lien in 13-3-321(g), the 8-unit private-hauler exemption, the 1-76 lien and permit hold, and the state habitability, 24-hour and $5,000-or-three-months'-rent figures all match. 505(4)(c)'s exception for disruptions the landlord couldn't prevent doesn't reach an unpaid bill.
State: 31-35-402(1)(f) lets the town charge owners or occupants and set penalties (interest up to 1 percent a month); nothing in it limits these remedies. OK.

### edu-weeds-rubbish-frederick: one SERIOUS (low practical impact)
Read: §§ 7-31 to 7-36, 7-38, 7-39 whole; 1-72, 1-76, 10-7(c); C.R.S. 31-15-401(1)(c), (d)(I). The eight-inch and brush rules and who they bind, the definitions (with Ord. 1398's construction materials), the exempt areas and agricultural rule, containers, the 10-day notice to owner and tenant, joint and several assessment, 30 days, certification to the treasurer, the $1,000 a day noncriminal penalty, 7-38's utility-bill evidence rule, and noxious weeds' certified mail, five days, full cost and tax lien, and $1,000 civil penalty doubled for repeats after notice and an informal hearing all match.
- SERIOUS (drops an exception): § 7-39(f) reads "A landowner who has obtained a waiver of compliance from the Department of Agriculture shall not be required to comply with this Section", and 7-39(b) lets the town compel eradication only "after first applying the same or greater measures to adjacent land or rights-of-way owned or administered by the Town". Neither is in the row. Proposed: after "may apply after written notice and an informal hearing (section 7-39(c), (e) and (j))." add "A landowner with a waiver of compliance from the Colorado Department of Agriculture doesn't have to meet these rules, and the town may compel eradication only after applying the same or greater measures to its own adjacent land and rights-of-way (section 7-39(b) and (f))."
State: 31-15-401(1)(c) (notice to owner and tenant) is met by 7-35(a)'s notice to both, as the row says. 31-15-401(1)(d)(I) speaks of the whole cost plus 5 percent for inspection; Frederick's administrative fee is set by resolution (not read), already flagged in the row's notes and tied to the home-rule question. No error in the body.

### edu-furnished-heat-frederick: OK
Read: §§ 18-14-10, 18-14-20 whole (Ord. 1408, 2026; IPMC 2024 chapters 1 to 8; IPMC 107 deleted), 18-1-60(a), (b) whole, (d), (e), (f); 1-72(a); C.R.S. 38-12-501(1), 38-12-505(1)(b)(V), (4)(d). The "on terms, expressed or implied, to furnish heat" trigger, September to April, 68°F in habitable rooms, bathrooms and toilet rooms, exceptions unchanged, the notice and order to the record owner with the vacate-and-post and work-and-charge warnings, the 30-day appeal and waiver, and the noncriminal penalty, daily after notice, all match.
State: 38-12-501(1) makes conflicting local rules unenforceable, but the state's duty is working heating facilities (October to April for the habitability list); a local temperature floor adds to it and a landlord can meet both. No conflict. OK.

## Boulder County (08013)

Sources (`CO/boulder-county/`): Land Use Code, edition of Aug. 6, 2026 (`pdf/land-use-code.txt`); Ord. 2023-02 (`pdf/Ord-2023-2-Short-Term-Dwelling-Licensing.txt`, recorded copy, OCR text); Ord. 2019-2 (`fetched-2026-12-01/`, accessible copy); OWTS Regulations, effective Sept. 24, 2026 (`pdf/owts-regulations-2026.txt`). The county has no general penalty section in these sources; each row's own penalty was read.

### edu-short-term-rental-boulder-county: OK
Read: Ord. 2023-02 §§ 1 (definitions, including primary residence over six months and tenant over 30 days), 2, 3, 4(A), 6(A), 7, 8, 9, 11, 12, 13(A) to (G) (text, with the page-image comparisons recorded in the row's notes); LUC 4-507(E) and 4-516(Y) whole. License requirement, the owner-or-tenant primary residence, on-site and present rules with the 45-night exception, the vacation rental districts and the 194 / 83 caps with waitlist, the ADU bar (historic ADU excepted), affordable-housing and one-license limits, the application items ($500,000 liability with rental exposure, owner signatures, deed, primary residence proof, taxes), the eight-person / septic occupancy cap counting everyone overnight, guest documents, outdoor-fire bar, one-hour local manager, ad contents, anti-discrimination list, two-year non-transferable license, the $150 to $1,000 fine range with suspension or revocation, and the stop-renting order all match.
State: C.R.S. 30-15-401(1)(s) (cited in the ordinance's recitals) authorizes county short-term rental licensing; 29-35-403 keeps owner-occupancy for a short-term rental license. No preemption.

### edu-household-definition-boulder-county: OK
Read: LUC 4-511(B), (C), 18-138 whole, 18-170A whole; C.R.S. 29-20-111 whole. One household per single unit dwelling, one kitchen per dwelling unit, the household's free-access test, group homes in and transitional arrangements out, the three occupancy limits (septic; 70 square feet plus 50 per added person; 16), and multi-unit districts and subdivision approval all match. The statute's text (familial-relationship bar; limits "based only on" demonstrated health and safety standards or affordable housing guidelines) matches the row, and leaving the 16-person limit's footing to the courts is the right course.

### edu-meth-affected-property-boulder-county: OK
Read: Ord. 2019-2 whole (Identification, Declaration and Notice to Owner, Occupation Prohibited, Appeal, Authority to Modify or Remove, Administrative Fee, Owner's Failure to Remediate, Application); C.R.S. 38-12-510(1). The three ways a property is identified, the posting, immediate vacating by the owner with police help, the entry exceptions, the 30-day response, the 10-day appeal with the declaration staying in place, the 30-day decision and C.R.C.P. 106(a)(4) review, the 30 days after an upheld finding, removal only after a consultant's final clearance, the fee, the four remedies after 30 days (including the 30-15-401(q) removal lien), CDPHE's separate enforcement, and the territory all match.
State: 38-12-510(1) excepts a removal "consistent with article 18.5 of title 25" from the self-help ban, as the row says. No conflict.

### edu-septic-permit-maintenance-boulder-county: OK, one minor (optional)
Read: OWTS Regulations 4.4, 4.5, 4.7, 6.1, 6.2, 7, 8.1 to 8.3, 9.1 to 9.4 whole; C.R.S. 25-10-113 whole. Operating-permit sources and the ban on using a system without one, validity conditions, the 30-day notice of violation and up to $50 a day at a Board hearing, the maintenance schedule (four years, six months, yearly, five years; shorter intervals by engineer or county), owner records, the two-business-day repair application and emergency use, change of use, entry on reasonable notice, maintenance permits (five years or the contract's end) and higher-level treatment inspections all match.
- MINOR (optional): 9.1(D)(5) also requires a maintenance permit for compost and incinerating toilets approved with a smaller soil treatment area, which the row's list omits; and C.R.S. 25-10-113(3) gives 30 days to appeal a penalty. Proposed: old "and any system with a non-pressurized drip dispersal system or a disinfection component," → new "any system with a non-pressurized drip dispersal system or a disinfection component, and a compost or incinerating toilet approved with a smaller soil treatment area,".
State: 25-10-113(2) is the source of the $50 a day figure; nothing preempts the county's regulations (they are adopted under the state OWTS Act). OK.

### edu-accessory-dwelling-boulder-county: OK
Read: LUC 4-516(H) whole (pp. 4-159 to 4-160); C.R.S. 29-35-402(21), 29-35-403 (through the row's recorded reading; (21) re-read here). The four purposes, limited impact special review, 700 / 1,800 / 900 square feet, owner residence and yearly reports, recorded notices, termination and removal rules, and the state law's county reach (a census designated place of 40,000 or more inside a metropolitan planning organization) all match.

## Weld County (08123)

Taylor's Weld County Code PDFs, text layer (`CO/weld-county/code/wc.txt`, as amended by Ord. 2026-04). Another agent was appending Weld rows during this check; the CSV was only read. When this check started Weld had three rows; by its end there were eleven. Two of the new rows were added here (both drafted 2026-12-02, with no independent check yet); the other six weren't checked. The septic rules carry their own penalties (30-4-170, C.R.S. 25-10-113); the zoning chapter's are in 23-10-20 to -50.

### edu-sewage-system-weld: OK
Read: §§ 30-1-20, 30-1-30, 30-2-10, 30-4-10, 30-4-30 (A) and (H), 30-4-60, 30-4-140, 30-4-160, 30-4-170 whole; C.R.S. 25-10-112(4), 25-10-113, 18-1.3-503(1.6)(a). Countywide reach including cities, the 2,000 gallons a day line, the owner's toilet-and-sewage duty and the discharge rule, the inadequate-facilities, cesspool and multiple-connection bars, the entry rule and court order, the notice of violation to the owner, the two-business-day repair application and emergency use, the cease-and-desist hearing (48 hours' notice, 30 days to comply, 10 days for a district court petition), up to $50 a day with a 30-day hearing request, and the civil infraction capped at $100 all match.
State: the regulations are adopted under C.R.S. 25-10-104; 25-10-112(4) itself bars maintaining a dwelling without adequate sewage facilities. No conflict.

### edu-septic-maintenance-weld: OK
Read: §§ 30-13-10, 30-4-10, 30-1-20, 30-4-120(A), 30-4-30(A); C.R.S. 38-12-506 whole, 38-12-511(1). The owner's maintenance duty unless a contract assigns it, 30-4-10's separate duty, licensed cleaners and repair permits, and every 38-12-506 condition (single-family, no government subsidy, good faith, a signed writing separate from the lease, adequate consideration, the tenant's skills, never endangering health or safety) match. The 511 exceptions are introduced with "such as", so leaving out others (an employee's occupancy, for one) is fine.
State: C.R.S. 38-12-501(1) makes conflicting local rules unenforceable; the row already has the stricter state limit control. OK.

### edu-oil-gas-notices-weld: OK, one minor (row drafted 2026-12-02; no independent check yet)
Read: §§ 21-5-350 whole, 21-5-438(A)(2), (B) to (F), 21-5-200; C.R.S. 34-60-131. The three surface-owner notices (30 days, 10 days, 30 days) and their contents, the surface owner's duty to notify "the tenant farmer, lessee, or other party", the written waiver and its rescission, the 30-to-90-day Notice of Operations within the 1041 WOGLA Zone, the 500-foot Building Unit setback and the "owner and/or tenant" waiver, and the countywide designation all match.
- MINOR: § 21-5-438(B) also lets the Hearing Officer grant the setback exception without any waiver, on finding sites outside 500 feet technically infeasible or economically impracticable and mitigation sufficient. The row presents the waiver as the only route. Old: "for the county hearing officer to approve (section 21-5-438(B))." → New: "for the county hearing officer to approve, or the hearing officer may grant the exception without waivers on finding that sites outside the setback are technically infeasible or economically impracticable and that mitigation is sufficient (section 21-5-438(B))."
State: C.R.S. 34-60-131 lets local governments regulate and be stricter than the state. No preemption.

### edu-meth-lab-report-weld: OK (row drafted 2026-12-02; no independent check yet)
Read: §§ 14-8-30, 14-8-40, 14-8-50 whole. The owner's report duty with every owner's name and address, the forwarding to law enforcement before any action, the certificate of noncompliance by mail and posting, recording no sooner than 30 days (skipped or delayed for a fit-for-use designation), the closure placard, the cure by fit-for-use or demolition, the industrial hygienist's final report and certificate of compliance, the fees, the nuisance declaration, and other agencies' closures all match.
State: the article cites C.R.S. 25-18.5-105 for the nuisance declaration; nothing in the sections read limits the county. OK.

### edu-homes-allowed-on-a-lot-weld: OK (row drafted 2026-12-02; no independent check yet)
Read: §§ 23-4-600 whole, 23-7-30 whole, 23-7-50 whole, 23-10-20 to 23-10-50 whole (zone lists not re-read). The ADU conditions (attached, detached or inside; none with a duplex; one per lot; legal lot; bulk and building codes; existing driveway; R-zone water and sewer with the one-acre and 400-foot exception; A-zone 2.5-acre and one-acre rules; septic permit), no owner-occupancy rule, the nonconforming-use limits (six months for land with the maintenance sentence, one year for structures, the 50 percent destruction rule, no enlarging or moving), and the penalties (a $100 / 10-day misdemeanor, daily, after 30 days' notice; a $25 to $1,000 civil penalty after 10 days' notice, $100 a day after the order, dismissal if cured five days before court; the lien and certification to the treasurer with a 10 percent charge; injunctions; permits withheld) all match. Only a small gap: 23-10-40(A) lets the penalty be certified to the treasurer only if it is unpaid for 30 days, and the row gives no time. This is optional and needs no fix.
State: C.R.S. 29-35-403 is untouched (no owner-occupancy rule); 29-20-111 isn't reached (the limits are on dwellings per lot, not on who lives together). OK.

## Summary

| Place | Rows checked | Serious | Minor |
|---|---|---|---|
| Denver | 5 | 0 | 4 (two "manager" wordings, nuisance-posting "may", sidewalk rebate, optional) |
| Boulder city | 5 | 0 | 1 (court-order fine, optional); note: deposit-interest row still REPLACES |
| Frederick | 5 | 1 (weeds row drops 7-39(f) waiver and 7-39(b) condition) | 1 (sub-billing: 2027 metering rule, ADU in 801(8)) |
| Boulder County | 5 | 0 | 1 (septic: compost-toilet maintenance permit, optional) |
| Weld County | 5 (two new and unchecked) | 0 | 1 (oil and gas setback exception without waiver) |

No local row checked is preempted or limited by its state statute. The state sections read for this were 38-12-301 and -501 (the only statewide-concern clauses in title 38's landlord parts), 29-20-111, 29-35-402(21) and -403, 31-15-401(1)(c), 6-1-737, 34-60-131, 25-10-112 and -113, and 18-18-406(3). The row that matters most for preemption is the Frederick sub-billing row, where the town allows fees the state forbids, and it already applies the stricter rule.
