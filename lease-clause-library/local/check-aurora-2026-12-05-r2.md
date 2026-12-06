# Independent check, round 2 (SOP rule 80): 23 Aurora rows, 2026-12-05

Checker: a fresh agent that drafted none of the rows and did not check round 1. Read only: nothing fetched, no git, no CSV edits. Every row was read whole and checked against the sections it cites before round 1's report was opened; round 1's changed passages were then re-read against their sources.

Sources, all from disk:
- `~/local-corpus-build/CO/aurora/chrome-2026-12-05/aurora-city-code-2026-12-05.txt` and `README.txt` (UDO and ch. 86 not saved; nothing in the rows rests on them). Read whole, each extracted heading to heading by my own script: 1-2, 1-12, 1-13; 14-1 ("Owner", "Livestock", "Household pet"), 14-5, 14-5.5, 14-7(h), 14-8, 14-9, 14-10, 14-11, 14-13, 14-14, 14-17, 14-19, 14-41, 14-42, 14-71, 14-72, 14-73, 14-75, 14-101; 22-567 to 22-573, 22-601, 22-602, 22-604 to 22-610, 22-636 to 22-640; 26-215 to 26-220; 62-25 to 62-28, 62-33, 62-61 to 62-67, 62-75 to 62-80; 82-56 to 82-61; 94-107, 94-109; 114-1, 114-26 to 114-29, 114-35, 114-41, 114-44; 126-312 to 126-315; 138-152, 138-155, 138-159, 138-160, 138-170, 138-187, 138-189, 138-190, 138-210, 138-211, 138-223(b), 138-225 to 138-227, 138-229; 142-71 to 142-82.
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`), read whole: 6-1-737 (all of it, (1) to (7)); 38-12-801 (all of it, (1) to (8)); 38-12-102; 18-18-406(3); 18-13-107.3(1), (2); 18-13-107.7(1), (2); 24-34-502(3), (7); 29-20-111; 31-15-401(1)(a) to (d); 38-12-402(1), (2)(a); 38-12-503(1) to (4)(b), (10), (11); 38-12-505(1), (4); 38-12-506; 38-12-510(1); 38-12-904(1).
- VERIFIED rows: `parking-vehicle-rules`, `no-disturbance`, `permitted-occupants`, `edu-no-recycling-notice-rule-co` in `lease-clauses.csv`; the 31-15-401(1)(c) and 38-12-402(1) sentences of the VERIFIED local rows (Frederick, Denver, Fort Collins, Lakewood, Longmont, Thornton, Westminster, Wheat Ridge, Greeley, Pueblo, Loveland).
- **Quote check:** my own script (`python3 -I`, CSV, capture and statute folder as arguments, whitespace and curly quotes normalized, ellipses split) pulled all 36 double-quoted passages from the 23 titles and bodies and found 36 of 36 in the capture. Planted negatives ("It shall be lawful for any person to occupy any building", "maintain any real property in violation of this chapter") were reported missing; a planted true phrase was found. After applying every replacement below to a copy: each old text occurs exactly once in its field and in no other field of the row, and all 36 quotes still match. No replacement adds a quoted passage.
- **Citation check:** a second script compared every city section and C.R.S. cite in each body with that row's citation lines (ranges expanded), and parsed all 1,686 lines of `citations-local-CO.csv` with the `csv` module: every line has 10 columns; the 44 Aurora lines cover 23 clause ids. Gaps: 1-13 in the pets and trash rows (each relies on the general penalty in its body, and neither row's lines name 1-13), and the state offenses named in the assistance animal row have no line. C.R.S. 8-4-127 (tenant nuisance row) and 24-34-502.2 (housing row) appear only as the city's own cross-references inside its definitions and quoted text; no line needed. The weeds row's 31-15-401(1)(d) line supports a point kept in notes (round 1, answer 7); leave it.
- **Penalties against 1-13:** every general-penalty statement matches 1-13(a) (up to $2,650, up to 364 days, or both, each day separate), and own penalties are stated as their sections have them (22-568; 126-313(i), (j); 138-152; 138-160(d); 138-170(f); 138-190(b); 138-229(j), fines only; 62-76(m); 62-78(e); 62-80(c); 26-219(g)). 22-572(b) designates 22-573 violations crimes under 1-13; 62-26 and 62-27 do the same for the tenant-nuisance rule. Nothing borrowed.
- **Form:** all 23 rows ADDS, inactive, NEEDS_REVIEW, LANDLORD_EDUCATION, CO; rule types already in use in the file. A scan of titles and bodies for process words found only ordinary uses (lead lines, "may lead to", "in a row", "source-of-income"). No row sends the landlord to the city with questions (138-226's right to consult Aurora Water is restated as a right). No row says a local rule makes a state row untrue; where the city allows what the state forbids (sub-billing fees and deposits, the religious preference, extermination), the row says the state rule controls.

**Result: 0 serious, 6 minor (five body fixes plus one citation-only), 17 OK (one of them a citation edit only); two citation-column edits and one new citation line.**

## Round 1's edits, re-read

All hold.
- **Nuisance rows, "unlawful" and intent words:** 62-26(c) carries "intentionally, knowingly, recklessly or through criminal negligence", and 62-26(3) and 62-61(5) both open "The unlawful manufacture, cultivation ...". Restored correctly in both rows. The 8-ounce (62-26(3)) and 16-ounce (62-61(5)) figures are each as printed.
- **Notice service steps:** 142-72(a)(4)(a), (b) (weeds) and 126-315 (snow, posting only "if no one is found there") are now right. 22-604's version is right on mail but not quite on posting; see the Health and Housing Code row below.
- **"May" for 22-602 and the backflow shutoff:** 22-602 says the city "may procure right to enter ... by application to and proper orders from a court of record"; "it may seek an order from a court" is right. 138-170(f)(1)(d) says "Water service may be terminated seven days after notice"; "may be shut off seven days later" is right. The neighboring failed-test sentence ((f)(2)(a), "Service will be discontinued within 60 days") still reads softer than the code; see the backflow row below.
- **Neglected property:** 62-76(c)(3) stays enforcement "Except for placement on the neglected and derelict building list in accordance with section 62-78(b) and the requirements under section 62-80", so "Apart from the listing and the local-agent rules below" is exact (the inspections and fee still run). 62-78(e)(2): "due and payable 30 days from the date of the invoice. If the payment is more than 30 days past due, a $50.00 late fee will be assessed"; the row now says that. 62-77(d) lists what the action "may request"; right.
- **Sub-billing:** read 6-1-737 and 38-12-801 whole. 6-1-737(4)(e) bars requiring a tenant to pay a fee "Related to the overdue payment of a fee, charge, or amount that is not rent"; 38-12-801(3)(a)(V) bars a lease from calling anything but "the set monthly payment for occupancy" rent and names "any fees for utilities or services"; (7)(c) defines rent as money "for the right to use, possess, and occupy a dwelling unit". 801(8) lifts (3)(a)(V) and (VI) for an owner-occupied duplex, triplex or ADU lot, but 6-1-737(4)(e) has no such exception and no definition of rent that would reach a sub-bill, so "charge no late fee on a sub-bill" is right everywhere and safe; the row's 2 percent / $10 statement is at worst stricter than an owner-occupied duplex needs. A late fee on a sub-bill would also be an amount "above the amount charged by the utility provider" outside 801(3)(a)(VI) and (4.5) (6-1-737(4)(a)). 38-12-102(6): a security deposit is any deposit "regardless of its denomination" whose primary function is to secure performance of the rental agreement; money held for the lease's sub-bill payments is that. The 6-1-737(4.5)(a) summary keeps all four conditions; it covers ratio billing ("by formula"), which is how the row frames it. (The brief's "6-1-801(3)(a)(V)" is 38-12-801(3)(a)(V); the row and its citation line have it right.)
- **Home grow:** 22-573(b) ("in residential structures that are not that person's primary residence") read whole; whether "that person" can be a landlord who permits a tenant's grow is a real doubt for the courts, and both cautious courses (bar growing; or hold the tenant to every 22-573(c) condition) are safe. C.R.S. 18-18-406(3)(a)(II)(A) makes it unlawful "to knowingly allow more than twelve marijuana plants to be cultivated, grown, or produced on or in a residential property"; (II)(B)'s exception needs a local law that expressly permits more, and 22-573(c)(10) caps 12 per residential structure, so the row's statement is exact for Aurora.
- **Others:** the pets exceptions (14-11(a), 14-42(b)(3), 14-10, 14-5(c)), the trash hardship waiver (114-27(a)), the 22-609 cancellation condition, 22-571(d), 22-640(a)(2), 62-64(b) and the backflow example removal all match the code. The water service line sentence is safe as written (the ordinance dates are as printed in 138-229's history note).

## Rows

### edu-health-housing-code-aurora: MINOR (posting is per person; the 22-608 lien is conditional)
Everything else checked against 22-567 to 22-571, 22-601 to 22-610, 22-636 to 22-640, 1-12, 1-13 and C.R.S. 38-12-503(3)(e)(I), (10), 505(1)(b), 506 (every condition of 506 kept). Two fixes. 22-604(b) allows posting when "one or more persons to whom the notice is addressed cannot be found or served after diligent efforts"; "if no one can be found" reads as if every addressee must be missing. 22-608 makes the costs a lien only "If the costs ... are not otherwise paid by the defendants or collected upon execution"; the unsafe dwellings row already says so.

Replace (edu-health-housing-code-aurora, bodyText):
> and if no one can be found or served after diligent efforts, by posting on the property.

with:
> and if a person to be served can't be found or served after diligent efforts, by posting on the property.

Replace (edu-health-housing-code-aurora, bodyText):
> the city may sue to have the structure declared a public nuisance, and the costs become a lien collected like property taxes

with:
> the city may sue to have the structure declared a public nuisance, and the costs assessed in the judgment, if not otherwise paid or collected, become a lien collected like property taxes

### edu-heat-70-degrees-aurora: OK
22-639(a)(1), (3) to (5), 22-567 ("Habitable room"; "Nuisance" (5)) and 22-568 faithful; the thermostat sentence quoted exactly; the capability reading ("capable of maintaining ... at any time") is right. C.R.S. 38-12-503(2)(b)(I)(A), 505(1)(b)(V), (4)(d) right (October through April; the presumption is rebuttable, as the linked state entry says).

### edu-occupancy-space-aurora: OK
22-637(a) to (c), 22-571(g), 22-567 ("Nuisance" (4)), 22-568, 22-640(a)(3), (4) faithful. The basement proviso against C.R.S. 29-20-111(3), (4) is a proper "for the courts" with a course that is safe under every reading. 24-34-502(7)(a) right.

### edu-unsafe-dwellings-aurora: OK
22-606 (no prior notice or hearing; not more than 15 days; both routes to removing the placard), 22-608 (emergency condition, joinder, conditional lien with interest), 22-610 and 62-33 faithful. C.R.S. 38-12-503(3)(e)(I), (4)(a)(II) and (11)(a) to (f) stated with every condition.

### edu-owner-responsible-city-code-aurora: MINOR (31-15-401(1)(c) stated wider than it reads; no course with the "for the courts")
1-12(a), (b) quoted and summarized exactly; 1-13(a), (c), (g) right. C.R.S. 31-15-401(1)(c) reaches only "a nuisance committed on the property by a tenant in lawful possession of the property"; the row drops both conditions, so it reads as covering any nuisance a tenant commits anywhere. Every VERIFIED local row keeps "in lawful possession". The "for the courts" sentence should carry its own course, as the VERIFIED home-rule rows do (Fort Collins, Lakewood, Thornton, Westminster).

Replace (edu-owner-responsible-city-code-aurora, bodyText):
> For a nuisance your tenant commits, Colorado law requires a city to notify both you and the tenant before imposing a fine or other liability on you (C.R.S. 31-15-401(1)(c)); Aurora has its own charter, and whether that rule limits its code is for the courts (see the entry on tenant nuisances).

with:
> For a nuisance committed on the property by a tenant in lawful possession, Colorado law lets a city impose a fine or other liability on you only if it first notifies both you and the tenant (C.R.S. 31-15-401(1)(c)); Aurora has its own charter, and whether that rule limits its code is for the courts, so the cautious course is to act on any notice at once (see the entry on tenant nuisances).

### edu-tenant-nuisance-owner-liability-aurora: OK
62-25 (definitions of property owner, property occupant, knowingly, repeatedly, appropriate court action), 62-26 ((a) to (c) with their mental states; (b)(i) to (iv); the 25 proscribed acts fairly sampled, with (3)'s "unlawful" and eight-ounce exception, (18)'s four hours and "repeatedly", (25) quoted exactly; the no-charge-needed sentence), 62-27 and 62-28(a) to (c) faithful. The 31-15-401(1)(c) sentence keeps "on the property" and "in lawful possession", and its "for the courts" has a safe course. C.R.S. 38-12-904(1)(b) and 402(1) right (the 402(1) wording matches the VERIFIED Wheat Ridge row).

### edu-criminal-nuisance-property-aurora: OK
62-61 to 62-67 faithful: the 17 activities fairly sampled (with (5)'s "unlawful" and 16-ounce exception, (16)'s domestic violence exclusion), 62-62(a), (b), 62-63(a)(1) to (5) (ten days; posting; actual notice not required), 62-64(a) to (d), 62-65(a), (d), (e) (all four defense conditions, conjunctive), (f), 62-66, 62-67(a), (b). Occupant service "by certified mail" omits personal service (62-63(a)(3)); it doesn't change what the owner faces, and round 1 left it; leave it.

### edu-neglected-derelict-property-aurora: OK
62-75(b) ("Neighborhood nuisance" factors; "Not lawfully occupied"; "Nonresident owner"; "Nonoccupant owner"), (c)(1) to (6), (d); 62-76(a) to (o); 62-77; 62-78; 62-79; 62-80 read whole and faithfully summarized. The fee sentence's three conditions track 62-78(e)(1) closely enough (the stay and the fee both turn on the plan, code compliance and payment).

### edu-noise-aurora: OK
94-107(a) to (e) and 94-109(a), (b), (d) faithful; (a) and (c) quoted exactly; the "in his or her power to prevent" condition gets a proper "for the courts" with a course. 62-26(8), (25) and 62-61(10) right; 1-13(a) right.

### edu-pets-aurora: MINOR (prohibited animals widened; citation)
14-71, 14-101, 14-41, 14-11(a), 14-42, 14-17, 14-5, 14-5.5, 14-9, 14-10, 14-72, 14-13(b), 14-7(h)(7), 14-73, 14-75 and 14-1 ("Owner", "Livestock") faithful, and the "owner" for-the-courts sentence has a safe course. One widening: 14-8(a)(7) bans "Marsupials, squirrels, raccoons, porcupines, skunks, badgers, or other like species, except ferrets"; "most wild mammals" reaches far past that list (the bans on primates, felines, bears and wild canines are separate items, already named). The body relies on 1-13(a) but neither of the row's lines cites it.

Replace (edu-pets-aurora, bodyText):
> most wild mammals (ferrets are allowed)

with:
> marsupials, squirrels, raccoons, porcupines, skunks, badgers and like species (ferrets are allowed)

Replace (citations-local-CO.csv, `edu-pets-aurora` 14-41 line, citation):
> Aurora City Code §§ 14-41, 14-42, 14-71 to 14-75, 14-101 (dog and cat licenses, spay or neuter, number limits, barking, reckless dog owner, pit bulls)

with:
> Aurora City Code §§ 14-41, 14-42, 14-71 to 14-75, 14-101, 1-13 (dog and cat licenses, spay or neuter, number limits, barking, reckless dog owner, pit bulls; general penalty)

### edu-assistance-animal-misrepresentation-aurora: MINOR (citation only: the state offenses)
14-19(a), (b) quoted and summarized exactly; no penalty in ch. 14 for it, so 1-13(a) applies; the practical paragraph matches the parent row. The row states a fact about state law ("no prior-warning element, which Colorado's own offenses require") with no state cite in the body or the citation lines. C.R.S. 18-13-107.3(1)(b) and 18-13-107.7(1)(b) each require that "The person was previously given a written or verbal warning"; the statement is right. Add the cite and a line.

Replace (edu-assistance-animal-misrepresentation-aurora, bodyText):
> which Colorado's own offenses require, and sets no penalty

with:
> which Colorado's own offenses require (C.R.S. 18-13-107.3(1)(b), 18-13-107.7(1)(b)), and sets no penalty

### edu-trash-aurora: OK (citation edit only)
114-1, 114-26 (approved container; "Owner (occupant)"), 114-27(a), (c), (d), 114-29(a) to (c), (e), (g) to (j), 114-35(a), (b), (f), 114-41 faithful (exemption bars and revocation, 5:00 p.m. and 12 hours, hardship waiver, 15 percent, lien priority). The state paragraph matches the VERIFIED `edu-no-recycling-notice-rule-co`. The body relies on 1-13(a) but no line cites it.

Replace (citations-local-CO.csv, `edu-trash-aurora` 114-1 line, citation):
> Aurora City Code §§ 114-1, 114-26, 114-27, 114-29, 114-35, 114-41 (garbage and refuse: definitions, storage, removal by registered hauler, set-out times, litter, abatement and liens)

with:
> Aurora City Code §§ 114-1, 114-26, 114-27, 114-29, 114-35, 114-41, 1-13 (garbage and refuse: definitions, storage, removal by registered hauler, set-out times, litter, abatement and liens; general penalty)

### edu-unlawful-vehicles-aurora: OK
114-26 ("Unlawful vehicle", with the muscle-power exclusion) and 114-28(a) to (e) faithful; "suffer, permit, or allow" quoted exactly. The VERIFIED `parking-vehicle-rules` clause does limit parking to "operable, currently registered passenger vehicles".

### edu-sidewalk-snow-aurora: OK
126-312 quoted exactly; 126-313(a) to (j), 126-314, 126-315 faithful; the 30-day/ten-day inconsistency is stated as printed with a safe course (pay within ten days). 114-35(b) and 142-73(g) right.

### edu-weeds-trees-landscaping-aurora: OK
142-71 ("Weed"; "Owner or occupant"), 142-72(a), (b), 142-73(a) to (f), 142-74(a) to (c), 142-75(a) to (e), (g), 142-77 to 142-82 faithful (8/12/6 inches, 13 feet 6 inches and 8 feet, the R-A and half-acre exceptions, 30-foot triangle, seven days, 15 percent, first lien). 22-636(a)(3) right.

### edu-water-use-rules-aurora: OK
138-190 (the table read in cell order), 138-223(b)(2), 138-189, 138-187(a)(1), (4), (c)(1), (3), 138-159 and 138-152 faithful; 138-190(b) quoted exactly.

### edu-water-bills-lien-aurora: OK
138-225 quoted exactly; 138-210, 138-211, 138-226(a), 138-227 faithful ("may have to pay" a deposit is right: the deposit turns on the payment record). The unlawful-exclusion sentence matches C.R.S. 38-12-510(1) ("willful termination of utilities").

### edu-water-sub-billing-aurora: OK
138-160(a), (b)(1) to (4), (c), (d) faithful. State paragraph re-read against 6-1-737 and 38-12-801 whole; see "Round 1's edits" above.

### edu-backflow-testing-aurora: MINOR (the failed-test shutoff reads softer than the code)
138-170(b) ("Responsible party", quoted exactly), (c)(2), (d)(1), (3), (4), (e), (f)(1)(a) to (e) faithful. (f)(2) says service "may also be discontinued" for the listed conditions, but (f)(2)(a) adds: "Service will be discontinued within 60 days of notification of a failed test or notification of an inadequate backflow prevention method and shall not be restored until such conditions or defects are corrected to the satisfaction of the general manager." The row's "may also be discontinued ..., within 60 days of notice of a failed test" lets a landlord read the 60 days as a grace period with an uncertain outcome. State what (a) says.

Replace (edu-backflow-testing-aurora, bodyText):
> or one that doesn't protect the public health, within 60 days of notice of a failed test or inadequate method, until fixed (section 138-170(f)(2)).

with:
> or one that doesn't protect the public health; after notice of a failed test or an inadequate method, the code says service will be discontinued within 60 days and not restored until the problem is fixed to Aurora Water's satisfaction (section 138-170(f)(2)).

### edu-water-service-line-aurora: OK
138-155(b), (c) and 138-229(a) to (j) faithful (both replacement routes and their later-of deadlines, the proof required, the good-faith extension, exclusion, 72 hours' notice, the occupant held harmless, each day of denied access, (g), (h), fines only). The cautious-course sentence added in round 1 is safe.

### edu-short-term-rental-aurora: OK
26-215 to 26-220 faithful; the 26-219(d)(1) placement is a fair "for the courts" with "follow both"; (g) is quoted as printed ("(d) or (e)"). Nothing from the unsaved ch. 86 or UDO beyond the license names 26-219(a)(1) itself gives.

### edu-home-marijuana-grow-aurora: OK
22-572(a) to (c) and 22-573(a) to (c)(10) faithful (150/100 square feet; 12 plants per residential structure; (c)(7)'s exclusions; (c)(8)'s secure area; medical grows only in M-1 to M-3); the quoted phrases exact. Round 1's additions re-read above.

### edu-housing-discrimination-aurora: OK
82-56 to 82-59 read whole (82-60, 82-61 read to confirm nothing housing-related was missed). 82-58's incorporation quoted exactly; (1) to (7), (9), (10) fairly summarized. The age point is a "for the courts" with a safe course; the religious exception yields to C.R.S. 24-34-502(3), stated with both of its limits. The penalty point is stated as a doubt, and "Two differences from state law don't change what you must do" gives the course.

## New citation line

```
edu-assistance-animal-misrepresentation-aurora,LANDLORD_EDUCATION,0804000,"C.R.S. §§ 18-13-107.3(1), 18-13-107.7(1) (state misrepresentation offenses: prior warning and knowledge elements)",READ,NEEDS_REVIEW,,2026-12-05,,Read 2026-12-05 in the 2026 C.R.S. title 18 text (~/local-corpus-build/CO/_state/statutes/).
```

(The line parses as 10 columns with the `csv` module. `citations-local-CO.csv` is CRLF; add the line with a CRLF ending.)
