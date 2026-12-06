# Independent check, round 3 (SOP rule 80, last round): 23 Aurora rows, 2026-12-05

Checker: a fresh agent. I drafted none of the rows and checked neither earlier round. I worked read-only: nothing fetched, no git, no CSV edits. I read each row whole and checked it against its sections before opening the round 1 and round 2 reports. Then I re-read round 2's changes against the sources.

Sources, all from disk:
- `~/local-corpus-build/CO/aurora/chrome-2026-12-05/aurora-city-code-2026-12-05.txt` and `README.txt`. My own script pulled each section heading to heading ("Sec. N." to the next "Sec."). Sections read whole: 1-2 ("Charter"), 1-12, 1-13; 14-1, 14-5, 14-5.5, 14-7, 14-8, 14-9, 14-10, 14-11, 14-13, 14-17, 14-19, 14-41, 14-42, 14-71, 14-72, 14-73, 14-75, 14-101; 22-566 to 22-573, 22-601, 22-602, 22-604 to 22-610, 22-636 to 22-640; 26-215 to 26-217, 26-219, 26-220; 62-25 to 62-28, 62-33, 62-61 to 62-67, 62-75 to 62-80; 82-56 to 82-59; 94-107, 94-109; 114-1, 114-26 to 114-29, 114-35, 114-41; 126-312 to 126-315; 138-152, 138-155, 138-159, 138-160, 138-170, 138-187, 138-189, 138-190, 138-210, 138-211, 138-223, 138-225 to 138-227, 138-229; 142-71 to 142-75, 142-77 to 142-82.
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`): 6-1-737(1) to (5); 18-13-107.3, 18-13-107.7; 18-18-406(3)(a), (b); 24-34-502(1)(a), (2), (3), (5) to (7); 29-20-111; 31-15-401(1)(a) to (f); 38-12-102; 38-12-402(1), (2)(a); 38-12-503 whole; 38-12-504; 38-12-505 whole; 38-12-506; 38-12-510(1), (2); 38-12-801(1) to (3.5); 38-12-904(1).
- VERIFIED rows: `edu-utility-shutoff-statute-co`, `edu-municipal-utility-lien-co`, `edu-criminal-activity-co`, `edu-cannabis-co` in `lease-clauses.csv`.

**Quote check.** My own script (`python3 -I`, CSV and capture as arguments, whitespace and curly quotes normalized) pulled all 36 double-quoted passages from the 23 titles and bodies. All 36 were found in the capture. Four planted negatives were reported missing: "minimum room temperature of 72 degrees Fahrenheit", "at least 160 square feet of floor space for each occupant", "shall be held liable for some violations" and "It shall be unlawful for any person to permit any property to be neglected or derelict." (the code reads "It is unlawful ..."). The true version of that last phrase was found. Each old text below occurs exactly once in its row, in the named field and in no other field. After replacement, each new text occurs once. No replacement adds or changes a quoted passage.

**Citation check.** A script parsed every `0804000` line of `citations-local-CO.csv` (CRLF): 45 lines, each a valid 10-column CSV line, covering all 23 clause ids. Every city section and C.R.S. cite in the bodies is covered by a line or a range. That includes 1-13 in every row whose body relies on the general penalty (health and housing, owner responsible, noise, pets, assistance animal, trash, vehicles, snow, weeds, short-term rental). The water use, home grow and service line rows reach 1-13 only through their own sections (138-152, 22-572(b), 138-229(j)), which they cite. Round 2's new 18-13-107.3(1), 18-13-107.7(1) line is right. None of my fixes needs a new citation line.

**Across the rows.** Every general-penalty statement matches 1-13(a): up to $2,650, up to 364 days, or both, each day a separate offense. Each section's own penalties are kept as printed. 1-2 defines "Charter" as "the home rule Charter of the City", so "Aurora has its own charter" is right. 29-20-111(4) names home rule cities expressly, which supports the occupancy row's statement. Who bears each duty is carried correctly: owner, occupant, the person billed for water, the backflow "responsible party", and the nonresident or nonoccupant owner. No row says a state row is untrue. Where the city allows what the state forbids, the row says the state rule controls: sub-billing fees, the religious preference, and extermination. Each "for the courts" has a safe course: the basement proviso, home rule and 31-15-401(1)(c), noise "in his or her power", the animal "owner", the grow "that person", the short-term rental ADU placement and age. A scan for process words found none in any title or body. The only place a row has the landlord contact the city is 22-604(c)'s written extension request, which is a code procedure.

**Result: 0 serious, 5 minor (4 body fixes and 1 notes fix in 5 rows; the pets row has two body fixes), 18 OK. No citation edits.**

## Round 2's changes, re-read

All hold.
- **22-604(b) posting:** the section allows posting "If one or more persons to whom the notice is addressed cannot be found or served after diligent efforts". "If a person to be served can't be found or served after diligent efforts" states it per person. Right.
- **22-608 lien:** "If the costs enumerated in this division are not otherwise paid by the defendants or collected upon execution in the manner provided for by law, they shall constitute a lien". "The costs assessed in the judgment, if not otherwise paid or collected, become a lien" is right. The unsafe dwellings row's shorter "if unpaid" is a fair summary of the same condition. I leave it.
- **Owner-responsible row, 31-15-401(1)(c):** the statute limits owner liability "for a nuisance committed on the property by a tenant in lawful possession of the property only if the municipality notifies the property owner and tenant of the nuisance before a fine or other liability is imposed". The row keeps "on the property", "in lawful possession", both notices and "before". The "for the courts" now carries a safe course (act on any notice at once). Right.
- **Pets row, 14-8(a)(7):** "Marsupials, squirrels, raccoons, porcupines, skunks, badgers, or other like species, except ferrets (mustela furo)". The list now matches. Item (1) next to it is still loose; see the pets row.
- **Assistance animal row:** 18-13-107.3(1)(b) and 18-13-107.7(1)(b) each require that "The person was previously given a written or verbal warning". The added cite is right, and so is the statement that 14-19 has no such element. The row's notes still say the statutes were "not reread"; see the row.
- **Backflow row, 138-170(f)(2)(a):** "Service will be discontinued within 60 days of notification of a failed test or notification of an inadequate backflow prevention method and shall not be restored until such conditions or defects are corrected to the satisfaction of the general manager." The row now says exactly that, and (f)(2)'s lead-in "may also be discontinued" list is kept. Right.
- **Citation lines for 1-13:** the pets 14-41 line and the trash 114-1 line now name 1-13 ("general penalty"). Both are valid CSV. With the existing 1-13 lines, every row that relies on the general penalty is covered.

## Rows

### edu-health-housing-code-aurora: OK
22-566 to 22-571, 22-601, 22-602, 22-604 to 22-610, 22-636 to 22-640, 1-12 and 1-13 are faithful. That covers the nuisance items (4) to (7); 22-571(a) to (f) with the extermination split and the "Owner" definition; the 120-degree and 20-gallon water heating; the 8 percent and 40 percent windows; 70 amperes; the 3.4 and 5.7 square-foot openings as printed; the 7-to-120-day notice and its three service steps; 30 days to appeal; recording and release within ten days; the $50 minimum suspendable on correction within 30 days; and 22-609's three triggers, 15 percent and 15-day appeal. The quote is exact. The state paragraph keeps every 38-12-506 condition (separate signed writing, good faith, adequate consideration, unsubsidized single-family, skills, no danger to health or safety), and 503(3)(e)(I) and (10) are right. The written extension request to the inspector is 22-604(c)'s own procedure.

### edu-heat-70-degrees-aurora: OK
22-639(a)(1), (3) to (5), 22-567 and 22-568 are faithful, and both quotes are exact. C.R.S. 505(1)(b)(V), (4)(d) (October through April) and 503(2)(b)(I)(A) (24 hours) are right. "Presumed" matches a rebuttable presumption.

### edu-occupancy-space-aurora: OK
22-637(a) to (c), 22-571(g), 22-567 and 22-568 are faithful, and both quotes are exact. The basement proviso is stated against 29-20-111(3), whose subsection (4) reaches home rule cities. It is "for the courts", with a course that is safe under every reading. 24-34-502(7)(a) is right.

### edu-unsafe-dwellings-aurora: OK
22-606(a) to (c) (no prior notice or hearing; "not more than 15 days"; both ways a placard comes off), 22-608, 22-610 and 62-33 are faithful. C.R.S. 503(3)(e)(I), (4)(a)(II) and (11)(a) to (f) are stated with every condition.

### edu-owner-responsible-city-code-aurora: OK
1-12(a) is quoted exactly and (b) is summarized with "knowingly". 1-13(a), (c) (adopted codes' penalties superseded) and (g) (no jail for principals when only the business is named; fine collected as a civil judgment) are right. For the 31-15-401(1)(c) sentence, see above.

### edu-tenant-nuisance-owner-liability-aurora: OK
The 62-25 definitions (property owner, property occupant, knowingly, repeatedly, appropriate court action) are faithful. So are 62-26(a) to (c) with their mental states; (b)(i) to (iv) (accountable mail at least 15 days before a summons, the listed court action, the warning, posting, receipt not required); the proscribed acts list (offered as "include", with (3)'s eight ounces and (18)'s four hours); 62-27 and 62-28(a) to (c), including the CBI check as a precondition to reusing the defense, the preponderance burden and ten days after arraignment. C.R.S. 904(1)(b) and 402(1) are right.

### edu-criminal-nuisance-property-aurora: OK
62-61 to 62-67 are faithful, including the 16-ounce exception, the domestic violence exclusion, ten days' notice, the stipulated stay, closure up to a year, the 62-65(d) factors, personal liability, the conjunctive innocent-owner defense and relief by bond. Occupant service is given "by certified mail" without 62-63(a)(3)'s personal-service alternative. That doesn't change what the owner faces, and both earlier rounds left it. I leave it.

### edu-neglected-derelict-property-aurora: MINOR (who counts as a nonresident company)
62-75 to 62-79 are faithful. 62-75(b) defines a nonresident business as one "whose principal place of business or agent for service of process or both is not located within the city". The row's "a company not based there" leaves out an Aurora-based company whose agent for service is outside the city, and that company carries 62-80(a)'s agent duty.

Replace (edu-neglected-derelict-property-aurora, bodyText):
> An owner who doesn't live in Aurora, or a company not based there,

with:
> An owner who doesn't live in Aurora, or a company whose principal place of business or agent for service of process (or both) isn't in the city,

### edu-noise-aurora: OK
94-107(a) to (e) and 94-109(a), (d) are faithful, and both quotes are exact. "First determination" fairly renders "prima facie determination". The "in his or her power to prevent" question has a safe course. 62-26(8), (25), 62-61(10) and 1-13(a) are right.

### edu-pets-aurora: MINOR (the python ban; the rabies deadline)
14-71, 14-101, 14-41, 14-42, 14-17, 14-5, 14-5.5, 14-9, 14-10, 14-72, 14-13(b), 14-7(h)(7), 14-73, 14-75, 14-1 and 14-8(a)(2) to (11) are faithful. Two items are off.
- 14-8(a)(1) bans "All poisonous or venomous animals, anacondas, reticulated pythons, Burmese pythons and amethystine pythons". "The largest pythons" is vague. Other pythons are limited only by (a)(2)'s six-foot rule, so the row should name the four species.
- 14-11(a) gives an owner who acquires an unvaccinated animal until "within 30 days after the acquisition or when the animal reaches six months of age". "Has 30 days" drops the second limb.

Replace (edu-pets-aurora, bodyText):
> Venomous animals and the largest pythons and anacondas,

with:
> Venomous animals, anacondas and reticulated, Burmese and amethystine pythons,

Replace (edu-pets-aurora, bodyText):
> an owner who acquires an unvaccinated animal has 30 days (section 14-11(a))

with:
> an owner who acquires an unvaccinated animal must have it vaccinated within 30 days after acquiring it or when it reaches six months of age (section 14-11(a))

### edu-assistance-animal-misrepresentation-aurora: MINOR (notes only)
The body is right (see above). Round 2 read the statutes and added a READ citation line for them. The notes still say the statutes were taken from the parent row and "not reread here", which no longer matches the citation file.

Replace (edu-assistance-animal-misrepresentation-aurora, notes):
> (C.R.S. 18-13-107.3 and 18-13-107.7 per that row; not reread here)

with:
> (C.R.S. 18-13-107.3(1)(b) and 18-13-107.7(1)(b) read whole in round 2 and round 3, 2026-12-05)

### edu-trash-aurora: OK
114-1, 114-26, 114-27(a), (c), (d), 114-29(a) to (c), (e), (g) to (j), 114-35, 114-41 and 62-26(18) are faithful (exemption bars and revocation, the hardship waiver, 5:00 p.m. and 12 hours, 15 percent, lien priority). The state paragraph matches 38-12-505(1)(b)(IX) and 504(1)(c).

### edu-unlawful-vehicles-aurora: MINOR (the 30-day period's exceptions)
114-26 and 114-28(a), (c) to (e) are faithful, and "suffer, permit, or allow" is exact. 114-28(b) gives 30 days after a trial conviction "unless otherwise ordered by a court, or the matter is stayed due to the filing of an appeal". The row drops both.

Replace (edu-unlawful-vehicles-aurora, bodyText):
> and after a conviction at trial 30 days;

with:
> and after a conviction at trial 30 days, unless the court orders otherwise or an appeal stays the matter;

### edu-sidewalk-snow-aurora: OK
126-312 is quoted exactly. 126-313(a) to (j), 126-314 and 126-315 are faithful (posting only "if no one is found there"; the 30-day and ten-day conflict stated, with the safe course; three notices in a season; the $100/$200 and $200/$400 fines, then 1-13). 114-35(b) and 142-73(g) are right.

### edu-weeds-trees-landscaping-aurora: OK
142-71, 142-72(a), 142-73(a) to (f), 142-74(a) to (c), 142-75(a) to (e), (g) and 142-77 to 142-82 are faithful (8, 12 and 6 inches; 13 feet 6 inches and 8 feet; the R-A and half-acre exclusions; the 30-foot triangle; the three service steps; seven days; 15 percent; first lien). 22-636(a)(3) is right.

### edu-water-use-rules-aurora: OK
138-190 (the table read in cell order; a warning first; within 12 months; a copy to an owner at a different address), 138-223(b)(2), 138-189, 138-187(a)(1), (4), (c), 138-159 and 138-152 are faithful. The quote is exact.

### edu-water-bills-lien-aurora: OK
138-225 is quoted exactly. 138-210, 138-211, 138-226(a) and 138-227 are faithful. The unlawful-exclusion sentence describes acts that are willful by nature (shutting the water off yourself, or letting the account lapse "so the city shuts it off"), which matches 38-12-510(1) and the VERIFIED `edu-utility-shutoff-statute-co`.

### edu-water-sub-billing-aurora: MINOR ("always allowed" is wider than its cite)
138-160(a), (b)(1) to (4) and (d) are faithful. The state paragraph matches 6-1-737(4)(e), (4.5)(a)(I) to (IV), 38-12-801(3)(a)(V), (VI) and 38-12-102(6). 138-160(c) says only "Nothing in this section shall be construed to prevent an owner from including a tenant's cost of water or wastewater service within the rent". "Always allowed" makes that a general statement of law.

Replace (edu-water-sub-billing-aurora, bodyText):
> Including water in the rent instead is always allowed (section 138-160(c)).

with:
> Nothing in the city's sub-billing rules stops you from including water in the rent instead (section 138-160(c)).

### edu-backflow-testing-aurora: OK
138-170(b) ("Responsible party", quoted exactly), (c)(2), (d)(1), (3), (4), (e) and (f)(1)(a) to (e), (f)(2) are faithful: $1,000 at 30 days with $600 waived by 60 days, $2,000 at 60 days, the termination notice at 90 days, seven days, and the appeal. 38-12-505(1)(b)(IV) is right.

### edu-water-service-line-aurora: OK
138-155(b), (c) and 138-229(a) to (j) are faithful: both replacement routes with their later-of deadlines; the proof required; the good-faith extension placed with the contractor route; the exclusion; 72 hours; the occupant held harmless; each day of denied access; (g), (h); fines only. The ordinance dates are as printed in the history note.

### edu-short-term-rental-aurora: OK
26-215, 26-216, 26-217, 26-219(a) to (g) and 26-220 are faithful. The (d)(1) placement is "for the courts" with "follow both". (g)'s "(d) or (e)" is stated as printed. "A home you rent to a long-term tenant isn't your primary residence" follows from 26-215's definition.

### edu-home-marijuana-grow-aurora: OK
22-572(a) to (c) and 22-573(a) to (c)(10) are faithful, and the quotes are exact. C.R.S. 18-18-406(3)(a)(II)(A) ("knowingly allow more than twelve") is right. (II)(B)'s local-law exception doesn't apply, because 22-573(c)(10) caps 12. The two cautious courses are safe and match `edu-cannabis-co`.

### edu-housing-discrimination-aurora: OK
82-56 to 82-59 are faithful, and the incorporation is quoted exactly. 24-34-502(1)(a)'s classes don't include age, so the age point is a fair "for the courts", with a course that keeps housing for older persons ((7)(b)). The religious exception is held to 502(3)'s two limits (non-commercial housing it owns or operates; no membership restricted by race, color or national origin).
