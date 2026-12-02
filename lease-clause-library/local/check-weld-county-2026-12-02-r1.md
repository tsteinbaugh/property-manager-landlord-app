# Independent check, round 1 (SOP rule 80): 13 Weld County rows, 2026-12-02

Checker: fresh agent, did not draft the rows. Read only; no CSV edits. Sources: `~/local-corpus-build/CO/weld-county/code/wc.txt` (sections read whole as listed per row, with ch. 23 art. X penalties, ch. 21 art. V definitions, ch. 14 art. IV definitions, 29-1-10 scope), state corpus `crs2026-title-25/-29/-34/-35/-38.txt`, parent rows in `lease-clauses.csv`.

**Result: 0 serious, 20 minor (8 of them missing citation rows); 2 rows OK as drafted (weeds, county road).** Every row is within its territory (unincorporated only, except septic, which is countywide by 30-1-20(A), and meth, which correctly says the article doesn't state its territory). No row contradicts or rewords its parent; no flag is needed on any parent. State limits checked: C.R.S. title 34 has no surface-owner or tenant notice or setback statute (ECMC rules not in the corpus); 25-18.5-105 lets governing bodies enact meth ordinances (county report duty is additive); 25-10-113 matches 30-4-170 (civil infraction, $50/day, 30-day hearing request); 35-5.5-108(2)(b), -109, -113 match ch. 15 (10 days, assessment plus 20 percent, lien); 38-12-505(1)(b)(IV), (XII) and -506(1)-(3) support the cistern row's state paragraph; 29-35-402(21) (ADU subject jurisdiction: CDP of 40,000+ in an MPO) doesn't reach the row's text.

General note (not counted): several rows state an absence in the code ("The code doesn't require an owner to pass that notice on", "The county rules add no duty to tell a tenant", "The code makes no exception for assistance animals", "Neither section 23-4-600 nor the zone lists require you to live on the lot"). Each is tied to the rule the row states and is accurate, but the decision log says "no local row in the library states an absence". Either reword the log line or accept these as in-row context; no change to the rows recommended.

---

## edu-oil-gas-notices-weld: minor x4

Read: 21-5-350 whole; 21-5-20 Surface Owner, Building Unit, Residential Building Unit, Oil and Gas Location, 1041 WOGLA Zone; 21-5-30, -40, -200; 21-5-438(A), (B).

1. **Minor, wider than source.** 350(B)(1) says "in writing"; (B)(2) says "advance notice" and (B)(3) "shall notify", neither says written.
   Old: "require the operator to give you, as the surface owner, three written notices"
   New: "require the operator to give you, as the surface owner, three notices, the first of them in writing"
2. **Minor, reading stated as fact.** 350(B): "the tenant farmer, lessee, or other party that may own or have an interest in any surface rights that could be affected". "Lessee" isn't defined in 21-5-20; the notes call the reading the cautious course but the body states it flatly.
   Old: "A tenant renting the land or a home on it is a lessee, so pass each notice on to your tenant promptly."
   New: "The code doesn't define \"lessee\"; the cautious reading is that it includes a tenant renting the land or a home on it, so pass each notice on to your tenant promptly."
3. **Minor, exception dropped.** 438(B): "the Operator may submit a waiver from each Building Unit owner and/or tenant ... Alternatively, the Hearing Officer may approve an exception by determining that potential locations outside the 500-foot setback are technically infeasible or economically impracticable and sufficient mitigation measures ... shall be employed".
   Old: "The operator may ask for an exception by filing a waiver from \"each Building Unit owner and/or tenant\" within 500 feet, for the county hearing officer to approve (section 21-5-438(B))."
   New: "The operator may ask for an exception by filing a waiver from \"each Building Unit owner and/or tenant\" within 500 feet, for the county hearing officer to approve. The hearing officer may also grant an exception without waivers, on finding that sites outside the setback are technically infeasible or economically impracticable and that enough mitigation will be used (section 21-5-438(B))."
4. **Minor, layer unclear.** The 500-foot rule is the county's; the state commission's rules (not in the corpus) set their own setbacks, and 21-5-40(C) defers unaddressed topics to the ECMC.
   Old: "A new location must be at least 500 feet from homes and other occupied buildings."
   New: "Under the county's rules, a new location must be at least 500 feet from homes and other occupied buildings; the state oil and gas commission's own rules also apply."
   Building Unit (21-5-20) = residential building units plus business buildings normally occupied during working hours; "homes and other occupied buildings" is OK.

Rest OK: 30/10/30-day notices and contents (350(B)(1)-(3)); final reclamation definition; waiver and rescission (350(B) closing paragraph); 350(C) 2,000-ft Notice of Operations, 30-90 days; 21-5-200 whole unincorporated county. Surface Owner = owner on tax records or recorded contract purchaser, so the landlord. Parent `edu-adverse-proceeding-notice-co` is about foreclosure, condemnation, tax sale, receivership and lawsuits; no conflict. Citations 226-229 right.

## edu-home-business-permit-weld: minor x1

Read: 23-4-990, -1000, -1010 whole; 23-1-90 HOME BUSINESS; 23-3-35 (K), 23-3-55 (F), 23-3-110(E)(1), 120(E)(1), 130(E)(1), 140(E)(1), 150(E)(1), 23-3-425(A); 23-10-10 to -50.

1. **Minor, citation.** Body cites 23-1-90 (HOME BUSINESS definition); no citation row. Add: `edu-home-business-permit-weld,LANDLORD_EDUCATION,08123,W.C.C. § 23-1-90 (definition: HOME BUSINESS),READ,NEEDS_REVIEW,,2026-12-02,,...`

Terminology (optional, not counted): the zone lists say "prior approval of a land use permit"; 23-4-1000 calls the same permit a "zoning permit". The row's "zoning permit" follows 23-4-1000 and is fine.

Rest OK: limits (990(B), (E)-(I), (C), (D)), non-transfer and termination "upon conveyance or lease" (1000(C)), revocation grounds, mailed notice and meeting, owner must cease at once (1000(D)), inspections while open to the public (1010). Penalty paragraph checked against 23-10-20(B), (C), 23-10-30(A), 23-10-40(A), (C), (E), 23-10-50: OK (the lien attaches "as of recording"; the row's "is a lien" is close enough). Library sentence matches the clause. No conflict with `edu-home-business-co`.

## edu-homes-allowed-on-a-lot-weld: minor x2

Read: 23-3-20(J), 23-3-30(D), 23-3-35(O), 23-3-40(U), 23-3-45(H), 23-3-50(D), 23-3-55(I), 23-3-110 to -150 (B), (C), (D), 23-3-410(D), 23-3-420(C); 23-4-600, -180, -1100; 23-7-10 to -50; 23-1-90 RECREATIONAL VEHICLE.

1. **Minor, incomplete list read as a cap.** The A zone also allows manufactured homes by zoning permit (23-3-35(O), 23-3-55(I), Division 3) and multifamily dwellings for farm workers by special review (23-3-40(U)). The row's first bullet reads as the whole allowance.
   Old: "- Planned unit developments have their own lists."
   New: "- Planned unit developments have their own lists.\n- In the A zone, more homes are possible only for limited uses: a manufactured home by zoning permit for farm workers or during construction, and multifamily housing for farm workers by special review (sections 23-3-35(O), 23-3-40(U), 23-3-55(I))."
2. **Minor, citation.** Body cites 23-1-90 (RV definition) and 23-10-20 to -50 (penalty paragraph); neither has a citation row for this id. Add 23-1-90 (RECREATIONAL VEHICLE, DWELLING UNIT, LEGAL LOT) and 23-10-10 to -50 rows.

Rest OK: per-lot counts (23-3-20(J), -45(H), -110(B)(4), -120(B)(4), -150(B)(4), -410(D)); R-3 by right duplexes and group homes, multifamily up to six per structure by site plan (130(B), (C)(6)); R-4 multifamily by site plan (140(C)(6)); ADU list and 600(A)-(J) conditions; 23-4-180 (June 14, 2024); 23-7-30(C) both sentences (each on its own line); 23-7-50(A), (D); 23-4-1100(A). Not stated as an ADU ban in R-3/R-4: correct. Parent not contradicted.

## edu-permit-manufactured-homes-rvs-weld: minor x1

Read: 23-4-130, -140, -150, -170, -220 whole; 23-1-90 RECREATIONAL VEHICLE, DERELICT MANUFACTURED OR MOBILE HOME; 29-1-10(C) (building code applies in unincorporated areas only); 29-2-20(E), (F).

1. **Minor, title wider than source.** 23-4-170(A)(3) bars rental "to persons who are not PRINCIPALLY EMPLOYED upon the LOT"; rental to a qualifying worker isn't barred. The body's first sentence says "can't be rented to an ordinary tenant"; the title says they can't be rented out at all.
   Old title: "Farm-Worker, Caretaker and Temporary Manufactured Homes Can't Be Rented Out"
   New title: "Farm-Worker, Caretaker and Temporary Manufactured Homes Can't Be Rented to an Ordinary Tenant"

Rest OK: 170(A)(1), (3), (D), (E) (annual revalidation, W-2s, removal, no permanent foundation); 220(A)(2), (D); 150(B), (D), (F), (G); 140 (non-transferable, ends on conveyance; "Upon determination of the Department" left out, harmless); 130(M); HUD label, manufacturer's instructions or ANSI A225.1 as amended by the Division of Housing, skirting, pre-move permit and inspection (29-2-20(E), (F)); derelict definition. Building code scope is unincorporated (29-1-10(C)), so "Every manufactured home in unincorporated Weld County" is right. Penalty paragraph OK, but **no 23-10 citation row** for this id: counted under the citation note below (add one).

## edu-pet-livestock-limits-weld: minor x2

Read: 23-3-70(D), 23-3-160 Table 23.2 (H), (I), 23-3-440(G), 23-3-35(L), 23-3-55(G); 23-1-90 HOUSEHOLD PETS, KENNEL, ANIMAL UNIT (Tables 23.1A-C and combination paragraph), LIVESTOCK; 14-4-10, -20, -80, -90.

1. **Minor, sentence garbled.** KENNEL: "Any place where five (5) or more HOUSEHOLD PETS of one (1) species, or a total of eight (8) or more ... are kept", with the A-zone exceptions (a), (b). "beyond what these rules allow" doesn't match the definition.
   Old: "Five or more of one species, or eight or more in all, beyond what these rules allow makes the place a kennel under the code."
   New: "Apart from those A-zone allowances, keeping five or more of one species, or eight or more in all, makes the place a kennel under the code."
2. **Minor, citation.** Body cites 23-4-990(I) and the 23-10 penalty paragraph; no citation rows for this id. Add 23-4-990(I) and 23-10-10 to -50.

Rest OK: four/seven per lot (A, E) and per premises (R) as written; 10-acre A-lot allowance outside subdivisions and townsites (23-3-70(D), KENNEL (a)); same numbers by permit on other A lots (23-3-35(L) outside, 23-3-55(G) inside subdivisions); household pets definition (birds of prey = "class Aves, order falcons (e.g. hawks, eagles, vultures)"); animal units: R-1 2 per lot (2 cattle/horses, 10 sheep/goats, 100 poultry/rabbits, Table 23.1C), R-2 to R-4 none, R-5 four hens no roosters, E 1/acre max 8, A 4 to 10 per acre with contiguous leased land counted; dog limits 14-4-20(A), (E)(5), (E)(6), "premises" includes rented or leased (14-4-10), not inside city limits; class 2 petty offense and schedule (14-4-80(A), for 20(A), (B), (D) without injury). Assistance animal paragraph: no assistance-animal term in ch. 14 or 23 (searched by drafter; consistent with what I read); the row leaves the fair housing question to the courts and doesn't tell the landlord to refuse a request, so no conflict with the state or federal rows. Parent `pet-policy` not contradicted.

## edu-heavy-junk-vehicles-weld: minor x3

Read: 23-4-55 whole; 23-3-30(E), (I), 23-3-50(E), (I), 23-3-110(D)(4), (6), 120-150 vehicle parking subsections, 23-3-420(E); 23-1-90 FARMING (g), DERELICT VEHICLE, JUNK, NONCOMMERCIAL JUNKYARD; 6-1-30, 6-1-40.

1. **Minor, exemption wider than source.** FARMING (g): "Any limits in Article III of this Chapter on the number of vehicles over a certain gross vehicle weight rating shall not apply to FARMING." It doesn't reach the semi-trailer counts in the same bullets.
   Old: "These limits don't apply to vehicles principally used for farming on the same lot or on a lot in identical ownership (definition of FARMING, section 23-1-90)."
   New: "The limits on the number of vehicles over a weight rating don't apply to farming, which includes parking vehicles principally used for farming on the same lot or on a lot in identical ownership (definition of FARMING, section 23-1-90)."
2. **Minor, wider than source.** 23-4-55 puts on the lot owner "compliance with all of the following limitations" (its (A)-(E)), not the zone counts generally.
   Old: "So a tenant's truck and trailer are your responsibility as lot owner."
   New: "So where a tenant's semi-truck or trailer is parked, and its condition, are your responsibility as lot owner."
3. **Minor, citation.** Body cites the zone-list subsections (23-3-30(E), (I), 23-3-50(E), (I), 23-3-110(D)(4), (6), 23-3-120 to -150, 23-3-420(E)) and 23-10; citation rows 243-245 cover only 23-4-55, 23-1-90 and 6-1-30/-40. Add a zone-list row and a 23-10 row.

Rest OK: R zones (16,000 lb, RVs excepted, no semi-trailers); A outside subdivisions (one over 26,000 lb, two on 2.5 acres, two semi-trailers); A in subdivisions (none under one acre, one of each at one acre); E (one and one); 23-4-55(A)-(E) incl. exceptions, director reduction on signed form, fence; junkyard definition, A and R-1 only, opaque fence, chain link not acceptable; 6-1-30 oversized-vehicle parking in residence districts.

## edu-meth-lab-report-weld: minor x1

Read: 14-8-10 to -50 whole; C.R.S. 25-18.5-105; parent `edu-meth-contamination-co`.

1. **Minor, condition dropped.** 14-8-50(D): "If the Department has previously filed a certificate of noncompliance, and the final report indicates that the property is fit for use, the Department shall record a certificate of compliance."
   Old: "if it shows the property fit for use, the department records a certificate of compliance (section 14-8-50(D))."
   New: "the department accepts its findings, and if a certificate of noncompliance was recorded and the report shows the property fit for use, the department records a certificate of compliance (section 14-8-50(D))."

Rest OK: owner report duty with all owners' names (50(C)(2)); forwarded to law enforcement before other action (50(C)(4)); certificate mailed and posted (50(A)), contents (40(A)), recorded no sooner than 30 days after the later of mailing or posting, not if fit-for-use first, may delay (50(B)), stays of record until cured (40(B)); closure placard meaning (20, 30(A)(2)); fit-for-use definition; fees and nuisance (30(A)(3), (B)); 50(E). Territory: 14-8-10 says "in the County" under 25-1-507; the row says the article doesn't say whether it reaches towns: accurate. No penalty in the article: correct, none stated. State: 25-18.5-105(2) lets governing bodies enact enforcing ordinances; the report duty adds to the parent and runs to the department, so the parent's "does not require you to tell a tenant or an applicant" stays true. No flag.

## edu-cistern-drinking-water-weld: minor x1

Read: 14-3-10 to -190 whole; C.R.S. 38-12-505(1)(b)(IV), (XII), 38-12-506(1)-(3).

1. **Minor, citation.** Body cites C.R.S. 38-12-505(1)(b)(IV), (XII) and 38-12-506; no citation row for them under this id. Add one (`C.R.S. §§ 38-12-505(1)(b)(IV), (XII), 38-12-506`).

Rest OK: CUP before drinking use, owner or occupant (30); scope reading of 20 (buildings without a pre-May 1, 1993 building permit kept in effect) is the natural reading; install/alter/repair permit (50); review criteria (80(A)); termination when another source is available (140); standards 130(A)-(D) incl. 100 ft, fixed, watertight, 50 gal/person/day, 1,500 gal minimum, locked manhole, closed spout, safe supply, runoff not safe, chlorination each fill, bleach method as "may"; entry and court order (40); notice to owner and occupant (150); hearing on 48 hours' notice, order within at most 30 days or cease (160); injunction, occupancy certificate (170, 180). State paragraph: 505(1)(b)(IV) is "running water at all times and hot water ...", (XII) "building, housing, and health codes" violation materially interfering; 506 allows a separate signed writing for a non-subsidized single-family home, with adequate consideration and tenant skills, never endangering health or safety: "narrow rule" is a fair summary. Parent `edu-no-private-well-testing-rule-co` (no owner testing duty) not contradicted; testing in 14-3-40 is the director's.

## edu-noxious-weeds-weld: OK

Read: 15-1-10 to -40, 15-2-10 to -80 whole; C.R.S. 35-5.5-108(2), -109, -113.

Every sentence supported: nuisance declaration incl. "at any and all stages" and infested or exposed premises (15-2-10); lists not enumerated, posted by the state and county, copies on request (15-1-40); inspection grounds and warrant after certified-mail notice (15-2-30); notice by certified mail, 10 days from mailing, best methods, three options (15-2-40(A)); right of entry no less than 10 days after notice (15-2-50); whole cost plus up to 20 percent, mailed notice, non-receipt no defense (15-2-60); lien and tax collection after 33 days (15-2-70). Unincorporated (15-1-10, 15-2-20). State 35-5.5-109(4)(a) gives the landowner or occupant "a reasonable time ... which at no time shall exceed ten days" to comply, submit a plan or request arbitration; the row's 10 days matches. 109(2)(a) requires certified-mail notice before any entry; the row's inspection paragraph restates 15-2-30 and doesn't say entry needs no notice, so no change needed. No fine in ch. 15: correct, none stated. Landscaping clause sentence matches. Citation 248 right.

## edu-stormwater-watercourses-weld: minor x3

Read: 8-9-40, 8-9-50 (Person, MS4, Illicit connection, Illicit discharge, Watercourse, MS4 Permit), 8-9-70, 8-9-120 to -160 whole. 8-9-50 says the MS4 map is "located in Appendix 8-E", but Appendix 8-E is "RESERVED" (repealed by Ord. 2023-16), so "ask public works" is the right course.

1. **Minor, qualifier dropped.** 8-9-70(A)(1)(a): "unlawful for any person to discharge ... into the MS4 any pollutants that cause or contribute to a violation of applicable water quality standards. ... only stormwater may be discharged into the MS4."
   Old: "It is unlawful to discharge pollutants into it, or to leave pollutants where they threaten to reach it, unless they are actively being cleaned up."
   New: "It is unlawful to discharge pollutants into it that cause or contribute to a violation of water quality standards. It is also unlawful to leave pollutants where they threaten to reach it; pollutants no longer contained count as a threatened discharge unless they are actively being cleaned up."
2. **Minor, condition dropped.** 8-9-130(C): "If the violation for which informal notice was given has not been resolved within fourteen (14) days of such notice, and no plan for corrective action has been communicated".
   Old: "A formal notice follows if the problem isn't resolved within 14 days, and you can appeal it to the county commissioners within 15 days (section 8-9-130)."
   New: "A formal notice follows if the problem isn't resolved within 14 days and no plan to correct it has been given; illicit discharges and recurring or more serious violations can get a formal notice directly. You can appeal a formal notice to the county commissioners within 15 days (section 8-9-130)."
3. **Minor, wider than source.** 8-9-150(A): "The County may recover all attorneys' fees, court costs and other expenses associated with enforcement".
   Old: "A violator also faces criminal prosecution under the state laws on county ordinances and must pay the county's attorney fees and costs."
   New: "A violator also faces criminal prosecution under the state laws on county ordinances, and the county may recover its attorney fees, court costs and other enforcement costs, including sampling and monitoring."

Rest OK: applicability (8-9-40); Person = owner, owner's agent, operator or occupier; illicit connections incl. old ones (70(A)(2)); exemptions list "when properly managed" (70(D)); release duties and reporting times (70(B)(1), (2)); watercourse duty, irrigation structures excluded, private structures (70(C)(2)); leaks, chemicals, stockpiles (70(C)(3)-(5)); access, obstruction removal at own cost, refusal a violation, warrant (120(B)-(E)); emergency suspension, abatement warrant (130); 5 percent, lien on recording, 60 days, 10 percent (140); nuisance (150(B)). Criminal penalty amount not stated: correct (by reference to C.R.S. title 30 arts. 15, 35).

## edu-county-road-right-of-way-weld: OK

Read: 8-6-130, 8-6-170, 8-3-10, 8-3-20, 8-3-30 whole.

Every sentence supported: obstruction list incl. non-breakaway structures, on or off the traveled way, removal on public works' request, cost on installer or controller, county removes and bills (8-6-170); state obstruction laws unaffected (8-6-170 last sentence); tree policy and push-back (8-6-130(B), (C)); culvert maintenance after acceptance, owner notified and asked to remedy at once, county may bill (8-3-30). Territory: the row is tied to county road rights-of-way rather than saying "unincorporated"; that is the rule's own scope and is right. "Weld County keeps its road rights-of-way free of obstructions" for "reserves the right to maintain ... without obstructions" is fair. Citations 250-251 right.

## edu-unpermitted-septic-vaults-weld: minor x1

Read: 30-1-20, 30-4-20, 30-4-160, 30-4-170, 30-12-20 whole; 30-3-10 "Vault" and "Holding tank. See vault." definitions; C.R.S. 25-10-113.

1. **Minor, citation.** Body cites 30-1-20 (countywide) and 30-4-170 (penalties); citation row 252 covers only 30-4-20 and 30-12-20. Add a row for 30-1-20(A), (F) and 30-4-170.

Rest OK: countywide incl. incorporated areas, systems up to 2,000 gpd (30-1-20(A), (F)); unpermitted system review and owner's certification, drawing, pumping receipt, tank inspection, pumped within two years (30-4-20); vault definition consistent with 30-3-10; vault allowance, barred cases, examples, design (500 gal or 48-hour flow, 75 percent signal, watertight, not metal), licensed cleaner, owner's records (30-12-20). Penalties: "civil infraction under state law" matches 30-4-170(A)(7) and C.R.S. 25-10-113(1)(g); $50/day and 30-day hearing request match 30-4-170(C), (D) and 25-10-113(2), (3). No conflict with the parent or with C.R.S. 25-10.

## edu-outdoor-lighting-weld: minor x1

Read: 23-3-70(F), 23-3-160 Table 23.2 (L), 23-3-440(J); 23-10-10 to -50.

1. **Minor, citation.** Body carries the 23-10 penalty paragraph; citation row 253 covers only the bulk subsections. Add a 23-10-10 to -50 row.

Rest OK: A zone "onto ADJACENT properties" only, R and E add public or private streets/roads (the row puts the R/E addition in its own sentence); traffic-hazard and colored-light sentences match all three. Unincorporated A, R, E only.

---

## Citation rows to add (summary of the citation items above)

| Row | Add |
|---|---|
| edu-home-business-permit-weld | W.C.C. § 23-1-90 (HOME BUSINESS) |
| edu-homes-allowed-on-a-lot-weld | W.C.C. § 23-1-90 (RECREATIONAL VEHICLE, DWELLING UNIT, LEGAL LOT); §§ 23-10-10 to 23-10-50 |
| edu-permit-manufactured-homes-rvs-weld | W.C.C. §§ 23-10-10 to 23-10-50 |
| edu-pet-livestock-limits-weld | W.C.C. § 23-4-990(I); §§ 23-10-10 to 23-10-50 |
| edu-heavy-junk-vehicles-weld | W.C.C. §§ 23-3-30(E), (I), 23-3-50(E), (I), 23-3-110(D)(4), (6), 23-3-120 to 23-3-150 (D), 23-3-420(E); §§ 23-10-10 to 23-10-50 |
| edu-cistern-drinking-water-weld | C.R.S. §§ 38-12-505(1)(b)(IV), (XII), 38-12-506 |
| edu-unpermitted-septic-vaults-weld | W.C.C. §§ 30-1-20(A), (F), 30-4-170 |
| edu-outdoor-lighting-weld | W.C.C. §§ 23-10-10 to 23-10-50 |

The manufactured-home row's 23-10 gap is listed here and not counted separately in its section.
