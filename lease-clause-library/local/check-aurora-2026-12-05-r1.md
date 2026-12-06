# Independent check, round 1 (SOP rule 80): 23 Aurora rows, 2026-12-05

Checker: a fresh agent that drafted none of the rows. Read only: no CSV edits, nothing fetched, no git. Sources, all from disk:
- `~/local-corpus-build/CO/aurora/chrome-2026-12-05/aurora-city-code-2026-12-05.txt` and `README.txt` (no currency date; newest ordinance cited Ord. No. 2026-23). Read whole: 1-12, 1-13; 14-1, 14-5, 14-5.5, 14-7(h), 14-8 to 14-13, 14-17, 14-19, 14-41, 14-42, 14-71 to 14-73, 14-75, 14-101; 22-566 to 22-573, 22-601 to 22-610, 22-636 to 22-640; 26-215 to 26-220; 62-25 to 62-34, 62-61 to 62-67, 62-75 to 62-80; 82-56 to 82-59; 94-107, 94-109; 114-1, 114-26 (definitions read for "Owner (occupant)" and "Unlawful vehicle"), 114-27 to 114-29, 114-35; 126-312 to 126-315; 138-152, 138-155, 138-159, 138-160, 138-170, 138-187, 138-189, 138-190, 138-210, 138-211, 138-225 to 138-227, 138-229; 142-72, 142-73, 142-75, 142-77 to 142-81.
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`), read whole: 6-1-737(1) to (4.5); 18-18-406(3); 24-34-502(1)(a), (2), (3), (5) to (7); 29-20-111; 31-15-401(1)(a) to (d); 38-12-102; 38-12-402(1); 38-12-503; 38-12-505(1) to (4); 38-12-506; 38-12-801(1) to (3); 38-12-904(1).
- State rows in `lease-clause-library/lease-clauses.csv` (VERIFIED): `edu-heating-duty-co`, `edu-no-water-heater-temperature-rule-co`, `edu-no-landlord-registration-rule-co`, `edu-no-service-animal-misrepresentation-co`, `edu-municipal-utility-lien-co`, `edu-utility-apportionment-co`.
- **Quote check:** my own script (`python3 -I`, scratchpad, paths as arguments, whitespace and curly quotes normalized, quotes paired across the whole field so short quoted terms don't break pairing) extracted all 26 double-quoted passages of 12 characters or more from the 23 titles and bodies and found 26 of 26 in the capture. Ten planted negatives ("capable of maintaining a minimum room temperature of 72 degrees", "at least 150 square feet of floor space for each dwelling unit", "at a temperature of at least 110 degrees", "It shall be lawful to permit another to commit an act of disturbing the peace", "more than three dogs on any premises", "for longer than 120 days in any 365-day period", "less than one ounce of marijuana", "the owner shall be jointly responsible for all obligations", "shall not exceed 6 plants per residential structure", "civil penalty of not more than $1,000.00 per day") were all reported missing. After applying every replacement below to a copy: each old text occurs exactly once in its row's field, and all quotes (now 27) still match.
- **Form:** all 23 rows are jurisdiction 0804000, ADDS, inactive, NEEDS_REVIEW, LANDLORD_EDUCATION, states CO; rule types are values already used in the file. A script scan of titles and bodies for process words (Chrome, capture, saved, row, research, lead, Claude, Taylor, citation, SOP, rule numbers, checker, drafter, statuses, corpus, search, "this entry") found only ordinary uses ("may lead to prosecution", "three months in a row", lead service lines). No title names the place. No row sends the landlord to the city with questions (the water-lien row's "may consult Aurora Water" restates 138-226(a), a right, not a referral). No row says a local rule makes a state row untrue; where the city allows what the state forbids (sub-billing, the religious exception, extermination), the row says the state rule controls.
- **Citations:** 41 lines, every one a valid 10-column CSV line (`csv` module), 23 clause ids, all READ / NEEDS_REVIEW / 2026-12-05. Every section the bodies cite is inside a cited range except 62-25 in the criminal nuisance row and 62-26(18) in the trash row (new lines below); the fixes below add state cites to the sub-billing and home grow rows (one changed line, one new line).
- **Penalties against 1-13:** every row that relies on the general penalty states it as 1-13(a) has it (fine up to $2,650, up to 364 days, or both, each day a separate offense), and only where the section sets no definite penalty of its own. Own penalties are stated as their sections have them: 22-568 ($50 mandatory minimum, suspendable on correction within 30 days; uncorrectable violations to 1-13); 126-313(i), (j) ($100/$200 and $200/$400 a season, then 1-13); 138-190(b)(2) (water-bill civil penalties); 138-160(d); 138-170(f); 138-229(j) (fines only, no jail); 62-76(m) ($999 a day); 62-80(c); 26-219(g). No borrowed penalty.

**Result: 0 serious, 12 minor, 11 OK, plus one changed and three new citation lines.**

## Answers to the drafter's questions

1. **Health and Housing Code row:** 22-571's split is fairly stated, with the state rule controlling (C.R.S. 38-12-505(1)(b)(VII), (VIII), 503(10), 506 read: the summary of 506 keeps every condition). 22-571(d) (owner or occupant furnishes the devices the code requires) is inside the cited "(c) to (e)" but not summarized; fix below. "3.4 square feet" is stated as printed and must stay so: the row doesn't call it the IRC figure, and 22-640(a)(3) separately gives basements 5.7. The 22-609 sequence (fees set under 2-587, the three access triggers, certified-mail bill, lien after 30 days, certified with 15 percent, written appeal within 15 days, stayed) is right; the dropped "Cancellations must be justifiable and appropriate" is added below. Three wording fixes on enforcement: 22-602 lets the city seek a court order (the row's "must" flips it); 22-604(a)(4), (b) allow mail only when the person can't be found for personal service and posting only after diligent efforts fail; 22-604(c) makes a written extension request with compelling reasons the violator's duty. 22-640(a)(2)'s fire-escape provision and two-story exemption were dropped; added.
2. **Heat row:** the capability reading ("capable of maintaining") and "no season" ("at any time") are right. No "for the courts" line is needed for central-heat buildings: "Every dwelling unit must be equipped with a thermostat, enabling the occupant to control the heat within his or her unit" is plain, and the row quotes it. OK.
3. **Occupancy row:** 22-637(a)'s 150 square feet per occupant, measured on the dwelling's total enclosed space with the garage/basement condition, is read right. The basement sentence is right to leave the "same family" proviso to the courts: 29-20-111(3) bars limits on "the number of people who may live together ... based on familial relationship" and (4) names home rule cities, while the proviso limits who may use basement bedrooms rather than a number; the cautious course (habitable-room windows plus 22-640's egress) is safe under every reading. OK.
4. **Tenant nuisance row:** 62-26(b)'s notice elements ((i) accountable mail at least 15 days before a summons, listing the accepted court action and warning of prosecution on repetition within a year; (iii) tax-roll address; (iv) posting, actual receipt not required) and both 62-28 defenses ((b) absolute defense the first time; the CBI precondition for later use; (c) burden by a preponderance, raised in writing within ten days after arraignment; (a) dismissals admissible on knowledge or intent) are right. The pairing with C.R.S. 38-12-904(1)(b) is right (it limits what an applicant's criminal history may be used for, not whether a check is run). Two dropped conditions: 62-26(c) carries the same mental states as (a), and 62-26(3) covers only *unlawful* drug activity. Fixes below. The 25-act summary is otherwise fair.
5. **Neglected or derelict row:** the six circumstances of 62-75(c) (with (c)(1)'s limits) and the "not lawfully occupied" definition are right. 62-76/62-78: the 30-day plan, list, quarterly inspection and $1,000 fee are right, but 62-76(c)(3)'s stay expressly excludes the listing and 62-80, and 62-78(e)(2)'s $50 late fee applies only once the fee is more than 30 days past due (due 30 days after the invoice). 62-77(d) is something the court action "may request", not an automatic lien. 62-80's agent qualifications, nonoccupant-owner registration, $500 a day to $15,000, the $500 first-time cap when in compliance at the hearing, and the 10-day change notice are right. Fixes below.
6. **Sub-billing row:** yes, one sentence is needed. 138-160(b)(2) lets the owner collect "lawful late fees, dishonored check fees, and a deposit"; Colorado bars any fee "Related to the overdue payment of a fee, charge, or amount that is not rent" (C.R.S. 6-1-737(4)(e)), and a utility charge isn't rent (38-12-801(3)(a)(V)), so no late fee on a sub-bill; money held to secure the lease's sub-bill payments is a security deposit under 38-12-102(6) ("regardless of its denomination"). Fix and citation change below.
7. **Weeds row:** no flag in the body (as Loveland r1, answer 2): C.R.S. 31-15-401(1)(d)(I), (II) is a grant of power (5 percent incidental costs, 10 percent collection penalty), the row never says the city's 15 percent is lawful beyond the code's own words, and stating the city's figure only adds. Keep the point in notes. One service fix (142-72(a)(4) conditions) below.
8. **Unlawful vehicles and home grow:** vehicles are safe as written: 114-28(a) reaches anyone who will "suffer, permit, or allow" the vehicle "upon his or her own real property", which a landlord's rental is. Home grow is not quite safe: 22-573(b) makes it unlawful to "cause to be or permit to be cultivated" plants "in residential structures that are not that person's primary residence", and whether "that person" can be the landlord who permits a tenant's grow is a real doubt only courts can settle; and C.R.S. 18-18-406(3)(a)(II)(A) separately makes it unlawful to knowingly allow more than twelve plants on a residential property (no Aurora law expressly permits more, so (II)(B) doesn't apply). Fix and new citation line below.
9. **Water service line:** the capture can't say. 138-229's history is "Ord. No. 2026-04, § 1, 3-9-2026; Ord. No. 2023-70, § 1, 1-8-2024", and those are ordinance dates, not effective dates; whether the 2026 amendment restarts the clock isn't shown. "The ordinance's effective date" plus the 90-days-after-notice alternative is safe as written; add a cautious-course sentence so a landlord who knows of a lead line doesn't wait. Fix below.
10. **May/must and exceptions:** fixes below for 22-602 (may seek an order), 22-604 (service conditions; the extension request is required), 138-170(f)(1)(d) ("may be terminated", stated as a certainty), 126-315 (posting only if no one is there), 142-72(a)(4) (service conditions), 14-11(a) (veterinarian's exemption), 14-42(b)(3) (transitory status isn't limited to breeding), 14-10 (urinating or defecating isn't damage), 14-5(c)/14-42(c) (veterinarian's exception), 114-27(a) (hardship waiver), 62-64(b) (the city secures only if the owner doesn't), 22-640(a)(2). One claim beyond the saved text: the backflow row's "for example on an irrigation system" (138-170 names no irrigation example; which connections need an assembly is in Aurora Water's standards, not saved).

## Proposed "Exception due to local rule" flags

- **`edu-heating-duty-co`, "Colorado sets no minimum indoor temperature, so if you want a temperature floor you have to put one in the lease.": agree.** The sentence states silence, and in Aurora the code sets a 70-degree figure the heating must be able to hold, plus an occupant thermostat (22-639(a)(1)); a landlord reading "no minimum ... you have to put one in the lease" would miss it. The proposed wording keeps the capability reading ("a standard for what the heating can do rather than a temperature the home must be kept at"), which is right. The flag marks no requirement or deadline.
- **`edu-no-water-heater-temperature-rule-co`, "Colorado does not tell you what temperature to set a water heater to.": agree.** Silence sentence; 22-639(a)(6) requires water heating facilities that provide water of at least 120 degrees and 20 gallons an hour of recovery (and 22-567 defines hot water as not less than 120 degrees). The row's next sentence ("There is no maximum, no minimum, ...") is the one that reads most directly against Aurora's minimum; either sentence passes the test, and marking the first, as proposed, is fine. The wording is accurate.
- **`edu-no-landlord-registration-rule-co`, "no requirement that an out-of-state individual owner appoint an in-state agent or broker": disagree; don't flag.** 62-80 isn't a condition of renting or a landlord rule: it binds any nonresident owner of any property, rental or not, only after a notice of violation under the neglected or derelict property article. The state sentence is about what an owner must do to let a property, and the same entry already says a home-rule city "may well require you to ... name a local contact" and to check local rules, so the two mesh. A note on Aurora properties under a registration entry would also suggest every out-of-state landlord there must register, which the code doesn't say. The local row carries the rule where it belongs.

## Rows

### edu-health-housing-code-aurora: MINOR (enforcement "must" and service conditions; dropped exceptions)
22-566 to 22-571, 22-601 to 22-610, 22-636 to 22-640 read whole; quotes exact; the state paragraph's summary of 38-12-506 keeps every condition, and 38-12-503(3)(e)(I) is right. Fixes per answer 1.

Replace (edu-health-housing-code-aurora, bodyText):
> and disposes of their trash as chapter 114 requires, and the occupant keeps the plumbing clean

with:
> and disposes of their trash as chapter 114 requires, each furnishes and maintains the devices and equipment the code or health laws require to keep their premises safe, sanitary and habitable, and the occupant keeps the plumbing clean

Replace (edu-health-housing-code-aurora, bodyText):
> two exits for a unit two or more stories high;

with:
> access to two exits for a unit two or more stories high (a fire escape built to the code's specifications may serve as one, and two-story buildings with an occupant load of ten or less on the second story may be exempt);

Replace (edu-health-housing-code-aurora, bodyText):
> if entry is refused it must get a court order, and it is unlawful

with:
> if entry is refused, it may seek an order from a court, and it is unlawful

Replace (edu-health-housing-code-aurora, bodyText):
> served on the owner, occupant, representative or person in possession, or by accountable mail to the owner shown on the county tax rolls, or by posting; you may ask the inspector in writing for a reasonable extension for good cause (section 22-604).

with:
> served on the owner, occupant, representative or person in possession; if that person can't be found for personal service, by accountable mail to the owner shown on the county tax rolls; and if no one can be found or served after diligent efforts, by posting on the property. If the work can't be finished in time, you must ask the inspector in writing for a reasonable extension, giving compelling reasons based on good cause (section 22-604).

Replace (edu-health-housing-code-aurora, bodyText):
> or cancels without at least five working days' notice;

with:
> or cancels without at least five working days' notice (a cancellation must also be justifiable and appropriate);

### edu-heat-70-degrees-aurora: OK
22-639(a)(1), (3) to (5), 22-567 ("Habitable room", "Nuisance" (5)) and 22-568 checked word by word; the thermostat sentence quoted exactly. C.R.S. 38-12-505(1)(b)(V), (4)(d) and 503(2)(b) stated correctly (the presumption is rebuttable, as the linked state entry says).

### edu-occupancy-space-aurora: OK
22-637(a) to (c), 22-571(g), 22-567, 22-568 faithful; C.R.S. 29-20-111(3), 24-34-502(7)(a) right. See answer 3.

### edu-unsafe-dwellings-aurora: OK
22-606 ("not more than 15 days"; the two routes to removing a placard), 22-608 (the emergency condition kept; joinder; lien with interest), 22-610 and 62-33 faithful. C.R.S. 38-12-503(4)(a)(II) and (11)(a) to (f) stated with every condition.

### edu-owner-responsible-city-code-aurora: OK
1-12(a), (b) quoted and summarized exactly; 1-13(a), (c), (g) right. The home-rule sentence on C.R.S. 31-15-401(1)(c) is a proper "for the courts" with the course in the tenant-nuisance entry.

### edu-tenant-nuisance-owner-liability-aurora: MINOR (two dropped conditions)
Per answer 4.

Replace (edu-tenant-nuisance-owner-liability-aurora, bodyText):
> - to participate in, abet, allow or facilitate a proscribed act

with:
> - to intentionally, knowingly, recklessly or with criminal negligence participate in, abet, allow or facilitate a proscribed act

Replace (edu-tenant-nuisance-owner-liability-aurora, bodyText):
> gambling; making, growing, selling, storing or using controlled substances, except lawful possession

with:
> gambling; unlawfully making, growing, selling, storing or using controlled substances, except lawful possession

### edu-criminal-nuisance-property-aurora: MINOR ("unlawfully"; the city secures only if you don't; citation)
62-61 to 62-67 read whole. 62-61(5) covers "unlawful" drug activity only; 62-64(b) lets the city secure the structure "if the owner fails to do so within the time specified by the court". The 16-ounce figure is as printed (62-26(3)'s eight ounces is a different section; both right). 62-63(a)'s service on the occupant may be personal or certified mail; "copies to the occupant by certified mail" is close enough to leave. The body cites 62-25 for "repeatedly" but no citation line covers it: new line below.

Replace (edu-criminal-nuisance-property-aurora, bodyText):
> dealing in or using controlled substances, except possession of less than 16 ounces

with:
> unlawfully dealing in or using controlled substances, except possession of less than 16 ounces

Replace (edu-criminal-nuisance-property-aurora, bodyText):
> it may let the city secure the building, with the costs a lien

with:
> it may let the city secure the building if you don't within the time the court sets, with the costs a lien

### edu-neglected-derelict-property-aurora: MINOR (the stay's exceptions; late fee timing; the receivership lien is requested, not automatic)
Per answer 5.

Replace (edu-neglected-derelict-property-aurora, bodyText):
> Further enforcement stops while you follow an approved plan

with:
> Apart from the listing and the local-agent rules below, further enforcement stops while you follow an approved plan

Replace (edu-neglected-derelict-property-aurora, bodyText):
> nonrefundable yearly fee of $1,000, with a $50 late fee after 30 days

with:
> nonrefundable yearly fee of $1,000, due 30 days after the invoice, with a $50 late fee once it is more than 30 days past due

Replace (edu-neglected-derelict-property-aurora, bodyText):
> borrow against the property; the costs become a lien ahead of all others

with:
> borrow against the property; the action may also ask that all costs, including the receivership's, penalties and fees be assessed against you as a lien ahead of all others

### edu-noise-aurora: OK
94-107(a) to (e) and 94-109(a), (d) faithful; (c) quoted exactly; the "in his or her power to prevent" for-the-courts sentence and its course are right (as Loveland r1, answer 4, but here the text's "when it is in his or her power" is a real condition, so the sentence earns its place).

### edu-pets-aurora: MINOR (four dropped exceptions)
14-71, 14-101, 14-41, 14-42, 14-5, 14-5.5, 14-8(a), 14-1, 14-7(h)(7), 14-9, 14-10, 14-13(b), 14-72, 14-73, 14-75 read whole. The "owner" for-the-courts sentence is right: 14-13(b) names "owner ... of any premises" while 14-1's "Owner" is an animal owner.

Replace (edu-pets-aurora, bodyText):
> must be vaccinated before six months, with boosters kept current;

with:
> must be vaccinated before six months, unless a licensed Colorado veterinarian states in writing that vaccination would harm the animal, with boosters kept current;

Replace (edu-pets-aurora, bodyText):
> the animal is only temporarily in the city for breeding, or

with:
> the animal is only temporarily in the city (with a veterinarian's health certificate if it is here for breeding), or

Replace (edu-pets-aurora, bodyText):
> fences or other property puts its owner in violation

with:
> fences or other property puts its owner in violation, though urinating or defecating on them isn't enough

Replace (edu-pets-aurora, bodyText):
> spay or neuter and microchip the animal, or,

with:
> spay or neuter and microchip the animal (unless a veterinarian states the surgery would harm it), or,

### edu-assistance-animal-misrepresentation-aurora: OK
14-19(a), (b) quoted and summarized exactly ("intentionally", "for purposes of"); no penalty in ch. 14 for it, so 1-13(a) applies. The comparison with the state offenses (prior warning; the parent row's elements) is kept to what the ordinance's text lacks, without saying whether state law preempts it, and the practical paragraph matches the parent row's course (don't accuse, don't demand more proof than fair housing law allows, don't refuse on suspicion). Nothing beyond the ordinance's text.

### edu-trash-aurora: MINOR (hardship waiver; citation)
114-1, 114-27, 114-29, 114-35 faithful (exemption bars, 5:00 p.m./12 hours, removal, 15 percent lien). 114-27(a) lets the director waive the placement rule for unreasonable hardship; dropped. The body cites 62-26(18) without a citation line: new line below.

Replace (edu-trash-aurora, bodyText):
> with any screening behind that line too;

with:
> with any screening behind that line too (the city may waive the placement rule where it would create an unreasonable hardship);

### edu-unlawful-vehicles-aurora: OK
114-28(a) to (e) and the 114-26 definition faithful (five days after a plea, 30 after trial, immediate action on a failure to appear, $50 a notice, 15 percent, lien priority). See answer 8.

### edu-sidewalk-snow-aurora: MINOR (posting only if no one is there)
126-312 quoted exactly; 126-313(a) to (j), 126-314, 126-315, 114-35(b), 142-73(g) faithful. The 30-day/ten-day inconsistency is stated as printed with the cautious course; right.

Replace (edu-sidewalk-snow-aurora, bodyText):
> by delivering a notice to the occupant or posting it on the property.

with:
> by delivering a notice to the occupant, or posting it on the property if no one is there.

### edu-weeds-trees-landscaping-aurora: MINOR (service conditions)
142-73, 142-75, 142-77 to 142-81 faithful (8/12/6 inches, the R-A and half-acre exceptions, 50 percent long-lived material, seven days, 15 percent, first lien). See answer 7.

Replace (edu-weeds-trees-landscaping-aurora, bodyText):
> served in person, or by accountable mail to the owner on the county tax rolls, or by posting on the lot;

with:
> served in person; if the owner or occupant can't be personally served, by accountable mail to the owner on the county tax rolls; and if no address can be found after diligent efforts, by posting on the lot;

### edu-water-use-rules-aurora: OK
138-190 (the penalty table read in cell order: $125/$250/$500 single-family, $250/$1,000/$2,000 others; owner copy; appeal), 138-187 (presumption against the billed person, not relieving the owner), 138-189, 138-159 and 138-152 faithful.

### edu-water-bills-lien-aurora: OK
138-225 quoted exactly; 138-210 (due 20 days after billing, delinquent 40 days after due), 138-211, 138-226(a), 138-227 faithful. Saying water charges only (138-225's words) is right. Compared with C.R.S. 31-35-402(1)(f) and the VERIFIED `edu-municipal-utility-lien-co`: the city's first lien only adds, and the safe course matches the state row.

### edu-water-sub-billing-aurora: MINOR (late fee and deposit under state law)
138-160(a), (b)(1) to (4), (c), (d) faithful; C.R.S. 6-1-737(4.5)(a) and 38-12-801(3)(a)(VI) stated correctly and the state rule is said to control. Per answer 6:

Replace (edu-water-sub-billing-aurora, bodyText):
> doesn't let you go past the state limits (see Colorado's entry on charging tenants for utilities).

with:
> doesn't let you go past the state limits (see Colorado's entry on charging tenants for utilities). The city's code also allows lawful late fees, dishonored check fees and a deposit on sub-bills if disclosed in writing in advance (section 138-160(b)(2)), but Colorado bars any fee for the overdue payment of an amount that isn't rent, and a utility charge isn't rent, so charge no late fee on a sub-bill (C.R.S. 6-1-737(4)(e), 38-12-801(3)(a)(V)); and money you hold to secure the tenant's sub-bill payments under the lease is a security deposit under state law, whatever it is called (C.R.S. 38-12-102(6)).

Replace (citations-local-CO.csv, `edu-water-sub-billing-aurora` C.R.S. §§ 6-1-737(4.5), 38-12-801(3)(a)(VI) line, citation):
> C.R.S. §§ 6-1-737(4.5), 38-12-801(3)(a)(VI) (ratio utility billing conditions; third-party billing markup or fee)

with:
> C.R.S. §§ 6-1-737(4)(e), (4.5), 38-12-801(3)(a)(V), (VI), 38-12-102(6) (no fee for overdue non-rent amounts; ratio utility billing conditions; utility charges aren't rent; third-party billing markup or fee; security deposit definition)

### edu-backflow-testing-aurora: MINOR (an example the code doesn't give; "may be terminated")

Replace (edu-backflow-testing-aurora, bodyText):
> required backflow prevention assembly or method, for example on an irrigation system, the responsible party

with:
> required backflow prevention assembly or method, the responsible party

Replace (edu-backflow-testing-aurora, bodyText):
> with water service shut off seven days later until you comply.

with:
> after which water service may be shut off seven days later and stay off until you comply.

The "responsible party" reading (the owner solely responsible whenever owner and billed person differ) is right, and C.R.S. 38-12-505(1)(b)(IV) is right.

### edu-water-service-line-aurora: MINOR (cautious course on the deadlines)
138-155(b), (c) and 138-229(a) to (j) faithful. Per answer 9:

Replace (edu-water-service-line-aurora, bodyText):
> no such line serves the property (section 138-229(c), (e)).

with:
> no such line serves the property (section 138-229(c), (e)). The section dates from an ordinance of January 2024, amended in March 2026, so the first deadlines may already have passed; if you know or suspect a lead or galvanized line, the cautious course is to enroll or replace now rather than wait for a notice.

### edu-short-term-rental-aurora: OK
26-215 to 26-220 read whole; (a)(1) to (3), (b), (c), (d), (g) faithful; the 26-219(d)(1) placement is a fair "for the courts" (the text names subsection (c) but sits under (d)), and "follow both" is safe. The register (26-216, 26-217) applies to anyone lodging guests under 30 days; right. Leads (ch. 86 lodger's license, ch. 130 tax) correctly kept out of the body.

### edu-home-marijuana-grow-aurora: MINOR ("that person's primary residence" for a permitting landlord; state plant limit)
22-572, 22-573(a) to (c)(10) faithful (150/100 square feet, 12 plants per residential structure, the primary-residence exclusions, medical grows in M-1 to M-3). Per answer 8:

Replace (edu-home-marijuana-grow-aurora, bodyText):
> Because the rules reach anyone who permits an unlawful grow, decide in the lease whether any growing is allowed; Colorado's constitution lets you ban it outright (see Colorado's entry on cannabis).

with:
> The rules reach anyone who causes or permits an unlawful grow, and Colorado law separately makes it unlawful to knowingly allow more than 12 plants on or in a residential property (C.R.S. 18-18-406(3)(a)(II)). Whether a landlord who allows a tenant's grow permits it in a structure that is "not that person's primary residence" (section 22-573(b)) is for the courts; the cautious course is a lease that bars growing, which Colorado's constitution lets you do (see Colorado's entry on cannabis), or, if you allow it, a lease that holds the tenant to every condition above.

### edu-housing-discrimination-aurora: OK
82-56 to 82-59 read whole; 82-58's incorporation quoted exactly; (1) to (7), (9), (10) fairly summarized ((8), financing, rightly left out). The age point is a proper "for the courts" with a safe course; the religious exception is correctly said to yield to C.R.S. 24-34-502(3) (housing it owns or operates for other than a commercial purpose; not where membership is restricted by race, color or national origin), and 82-59 itself opens "In addition to those prohibitions contained in C.R.S. §§ 24-34-502 and 24-34-502.2". The row only adds to the state rows.

## New citation lines

```
edu-criminal-nuisance-property-aurora,LANDLORD_EDUCATION,0804000,"Aurora City Code § 62-25 (definitions: ""repeatedly"", used in 62-61)",READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05 from the Chrome text capture of the Aurora City Code (aurora.municipal.codes, Code Publishing / General Code; no currency date shown; newest ordinance cited Ord. No. 2026-23, June 22, 2026)."
edu-trash-aurora,LANDLORD_EDUCATION,0804000,"Aurora City Code § 62-26(18) (putrid matter left over four hours, repeatedly, as a proscribed act)",READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05 from the Chrome text capture of the Aurora City Code (aurora.municipal.codes, Code Publishing / General Code; no currency date shown; newest ordinance cited Ord. No. 2026-23, June 22, 2026)."
edu-home-marijuana-grow-aurora,LANDLORD_EDUCATION,0804000,C.R.S. § 18-18-406(3)(a)(II) (twelve plants on or in a residential property; unlawful to knowingly allow more),READ,NEEDS_REVIEW,,2026-12-05,,Read 2026-12-05 in the 2026 C.R.S. title 18 text (~/local-corpus-build/CO/_state/statutes/).
```
