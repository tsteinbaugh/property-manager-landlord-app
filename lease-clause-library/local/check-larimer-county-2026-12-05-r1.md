# Independent check, round 1 (SOP rule 80): 8 Larimer County rows, 2026-12-05

Checker: a fresh agent that drafted none of the rows. Read only: no CSV edits, nothing fetched, no git. Sources, all from disk:
- Larimer County corpus (`~/local-corpus-build/CO/larimer-county/`): SOURCES.txt; `txt/lc-land-use-code-effective-december-8-clean.txt`, read whole for 1.4.1, 1.9.3, 1.9.4, 3.3.3.E and F.1, 3.3.5.A and B (all of a to hh), 3.4.2, 3.4.3, 3.4.5.A to E with Table 3-15, 3.5.3.D and F, 13.2.2.D, 13.6.1.C and D, 13.6.2.A and B.1 to B.2.e with Table 13-6, Table 13-1 (residential and accommodations rows), 13.8.1, 13.8.2.C.29, 13.8.3 Household, 20.2.2.A (1 to 12), 20.2.4.C.2, 5, 6, 20.2.7.B, 20.3 (Dwelling, Family, Junk Vehicle, Living Unit); Table 3-2 checked on the page image (PDF p. 72) and Table 3-1 with `pdftotext -layout` (PDF p. 65): every cell the rows state matches (STR AS* in FO, A, UR-1 to UR-3, MU-N, MU-C, CD, AP; S in RR-1, RR-2, O, IR; boarding or rooming house S in MR, MU-N, MU-C, CD only; hosted rows as the notes say). `txt/1-2024-building-code-amendments-final0.txt`, read whole for IBC 101.4.4, 907.2.11; IEBC 302.2, 307.1, 308.1; IPMC part (101.1 to 111.3, 201.3, 202, Chapters 3 to 8); IRC R101.2, R202 (Cabin, Primary Heat Source, Short-Term Rental, Transient), R309.2, R310.2.2, R310.4, R311.2.1, R311.2.2, R311.5, R325.8, R334 whole, Appendix BC. `txt/building_codes_adpoted_in_Larimer_County.txt` and `building-building-codes.txt` (IPMC adopted 2019, 2022, 2026).
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`), read whole: 30-28-124, 30-28-201, 30-28-209, 29-20-111, 29-35-402(21), 38-12-503(1) to (4)(b), 38-45-101 to 105.
- Census: `st08_co_place2020.txt` confirms Laporte and Red Feather Lakes are the county's only CDPs.
- Parent rows in `lease-clause-library/lease-clauses.csv` (all VERIFIED, active): `no-sublet-assign`, `parking-vehicle-rules`, `permitted-occupants`, `edu-accessory-dwelling-unit-co`, `edu-no-single-family-zone-lease-limit-rule-co`, `edu-habitability-operational-duties-co`, `edu-alarm-duties-co`, `edu-heating-duty-co`.
- **Quote check:** my own script (`python3 -I`, CSV and both source texts as arguments, whitespace and curly quotes normalized) extracted all 6 double-quoted passages from the eight titles and bodies and found 6 of 6. Three planted negatives ("Owner occupancy is required for the principal single-unit detached dwelling", the RV sentence with "can be rented", "at all times, even when the structure is occupied") were all reported missing. Every old text below occurs once in its row and field (checked by script); the replacements add no double-quoted passage.

**Result: 0 serious, 8 minor, plus one citation edit and one new citation line.**

- **Form:** all eight rows are jurisdiction 08069, ADDS, inactive, NEEDS_REVIEW, LANDLORD_EDUCATION. A script scan of titles and bodies for process words (Chrome, PDF, research, lead, unread, citation, SOP, rule numbers, checker, drafter, statuses, row, corpus, page image, on disk, base text, ask or contact the county) found nothing. No row sends the landlord to the county with questions. No row says a state row is untrue.
- **Penalties:** the zoning paragraph matches 30-28-124(1)(a), (b)(II), (d), (f), (2)(c), (3)(a) and LUC 1.9.3.A, F and 1.9.4.A.1, A.2.a to d. The building paragraph matches 30-28-209(1)(a), (b)(II), (d), (f), (2)(c), (3)(a), including the day count limited to erection, construction, reconstruction or alteration, the $1,000 civil infraction, and the proviso for buildings that met the code in force when built or altered, which is in both (1)(a) and (3)(a).
- **Unincorporated only:** LUC 1.4.1 and 30-28-201(1) support each opening.
- **Property maintenance code (question 6):** the adoption (101.1, 101.2), the deletion of Chapters 3 to 7, the 109.1.3 and 109.1.5 item 7 text, 110.5, 111.3 and the 30-day appeal (106.4) are stated correctly. The lien sentence is fair: each of 109.2, 110.5 and 111.3 makes the cost a lien "or" a personal obligation "whichever the legislative body ... shall determine". Two fixes. (a) 109.2 applies only to a vacant structure that "is not in danger of structure collapse"; that condition was dropped. (b) "sets no standards of its own for heat, occupancy, plumbing or smoke alarms" is right about the deleted chapters, but the kept 109.1.3 still lets the official find a home unfit when it is unsafe, insanitary or in disrepair, and the bare sentence could read as "the county can't act on a home with no working plumbing or heat". Narrowed to "detailed standards", with that pointer. The 38-12-503 paragraph matches (2)(b), (3)(e)(I), (4)(a)(II). The existing-building sentence with "for the courts" and "act on any county order" is the right course.
- **Alarms (question 7):** every county text matches (R310.2.2 "amended by deleting exception #2"; R311.2.2 "amended by deleting Exceptions #2 and #3"; the R310.4 and R311.5 exceptions; IBC 907.2.11; IEBC 307.1 with its Level 1 exception and 308.1 with exceptions 1 and 2). Describing the deleted exceptions only by count, with the one remaining exception printed, is right because the base text isn't available to quote. The IEBC sentence's scope is right (307.1 also names I-1, which a landlord doesn't need). The plumbing or mechanical inference is sound: an exception for alarms "required for installation, alteration or repairs of plumbing or mechanical systems" only makes sense if that permitted work triggers alarms. These apply to permitted work only, not to every rental. One fix, to the state paragraph: 38-45-104 reaches only a rental with fuel-fired appliances or an attached garage ((1) directly; (2) through 38-45-102 and -103), and the duties listed left out (3)(a)(III) and (IV), replacing or fixing an alarm after the tenant's written notice. Restated in line with the VERIFIED `edu-alarm-duties-co`.
- **Heat (question 8):** R325.8 and R202 Primary Heat Source and Cabin are quoted and paraphrased correctly. CONDITIONAL is right, and so is the no-flag call: `edu-heating-duty-co`'s "Colorado sets no minimum indoor temperature" is about a temperature to keep, and the county's standard is a construction capability standard, with IPMC Chapter 6 deleted. One fix: "homes built, converted or altered under the code" could read as any permitted alteration bringing the whole home's heating up to 68 degrees; narrowed to homes built or converted, plus additions and heating work. Citation: the row relies on R202 Cabin, which the R202 line doesn't name.
- **Short-term rentals (question 1):** the Tables 3-1 and 3-2 district lists are right (checked as above), and so are the shortened hosted sentence and the transfer exceptions (3.3.5.B.2.ff.i to iii, gg; gg's "not addressed in subparagraph (ii)" is read sensibly beside ff's three exceptions). "A term of 31 days or more keeps the rental within household living" is right and safe under both definitions: countywide, Household Living is occupancy "not ... for less than 31 continuous days" and a short-term rental is "30 days or less"; in the Estes Valley, 13.8.2.C.29 counts renter terms "of 30 days or more" as household living. Every standard matches 3.3.5.B.1, B.2.a to ee, 13.6.1.C.4 and 5, and R334.1.1 to R334.3. One fix: "and isn't allowed in the others" also covers the Estes Valley districts, where Table 13-1 allows short-term rentals (AS* in EV RE-1, RE, E-1, RM; AS in E-1S; S in E, R). That contradicts the row's own Estes Valley bullet; restated.
- **Accessory living area (question 2):** reading 3.4.5.A.2.a as allowing by right a unit in a detached building, or an attached one with no direct access, is fair. But the tables' "AC/AS" legend is "Accessory" or "Administrative Special Review", and 2.a covers only those two layouts "Unless otherwise noted", so another layout may need the review. That is now said with "may". Note [3] is stated correctly ("shall not be required to be less than 750 square feet when exceeding the 75% limitation"). The subject-jurisdiction sentence is right: 29-35-402(21)(b) needs a CDP of 40,000 or more by the decennial census, the place file lists only Laporte and Red Feather Lakes, and "doesn't appear to reach" is the right strength. The ownership sentence matches 3.4.2.B.4 and 13.6.2.A.4.c. Appendix BC matches. Citation gap: the body relies on 3.3.5.B.2.d, which no line for this row names; new line.
- **Household and rooming (question 3):** yes, 13.8.1 makes the Estes Valley definitions "supersede other definitions in the Code with respect to the Estes Valley only", so 13.8.3's eight-person Household and 13.8.2.C.29 control household living there. The 29-20-111(3) analysis is right: the cap isn't family-based, and whether it is a "demonstrated health and safety" standard is for the courts, with a cautious course. The rooming-house definition, the four districts (none in the Estes Valley tables), the Living Unit and Family definitions, and the whole-home course all match. One fix, to the title: the body leaves separate room leases for the courts, but the title says renting rooms "Is" a rooming house. Softened, as the Pueblo County check did.
- **RVs and manufactured homes (question 4):** the reading of E.3 and E.4 is right. 3.3.3.E.4 itself says "The use of manufactured homes as dwellings outside manufactured housing parks is allowed as follows", so F.1.f's "Except as noted in paragraphs E.1 and E.2" doesn't cut it back; 1.6's more-particular rule supports this too. A tenant's own RV: 3.5.3.F.4.c's "cannot be rented" is about the landlord renting one out. A tenant's RV used as living quarters beyond F.4.a's 30 days of family use isn't allowed in any case, so the row's "don't let a tenant put one up for someone to live in" is right either way. Every bullet matches 3.5.3.F.1 to F.4, 13.6.2.B.2.d.iii, 3.3.5.B.2.e and 3.3.3.E.1, E.2. One fix: 3.5.3.D.3 requires removal "at the end of the 18-month period or upon completion of the construction, whichever occurs first", and D.4 allows an 18-month extension; "must then be removed" kept only the first trigger.
- **Vehicles (question 5):** the countywide "stored" reading for guests is fair, and so is stating 13.6.2.B.2.d.v.2's five-acre gap as printed. But in the Estes Valley, 13.6.2.B.2.d.ii says "Vehicles, recreational equipment, and recreational vehicles that are on a lot are considered parked or stored", so the occupant-ownership rule in d.i reaches every vehicle on the lot there, and the row's course needs that. 3.4.5.D, E and 20.3 Junk Vehicle otherwise match. The parent parking clause's consent exception is only for commercial and recreational vehicles, trailers and oversized vehicles, and the row doesn't misdescribe it.
- **Citations:** 48 lines, each a valid 10-column CSV line (file CRLF, kept). Section numbers match what the rows rely on, with the two gaps above. The 2 LEAD lines are justified: the short-term rental enforcement ordinance is named in 3.3.5.B.2.m and the County Code isn't published; the adopting resolution's number and date aren't on the county pages, and no body statement rests on it.

Counts by row: edu-short-term-rental-larimer-county MINOR; edu-accessory-living-area-larimer-county MINOR (plus citation); edu-household-rooming-larimer-county MINOR (title only); edu-rvs-manufactured-homes-larimer-county MINOR; edu-vehicle-storage-larimer-county MINOR; edu-property-maintenance-code-larimer-county MINOR; edu-smoke-co-alarms-larimer-county MINOR; edu-primary-heat-larimer-county MINOR (plus citation).

Leads (no fix): the drafter's leads stand (the County Code once republished, including the short-term rental enforcement ordinance, rubbish, nuisance, animal, noise, burn, junk-vehicle and marijuana chapters and any civil infraction fine schedule; the adopting resolution; the county health department's OWTS regulations; the Estes Valley and Red Feather Lakes maps; the fireplace and wildfire codes; R309.2 sprinklers, new construction only).

## Rows

### edu-short-term-rental-larimer-county: MINOR (Estes Valley districts not "not allowed")

Replace (edu-short-term-rental-larimer-county, bodyText):
> and special review in the RR-1, RR-2, O and IR districts, and isn't allowed in the others; a hosted short-term rental needs administrative special review, site plan review or (with more than 10 guests) special review in the districts the tables list (Tables 3-1, 3-2).

with:
> and special review in the RR-1, RR-2, O and IR districts, and isn't allowed in the county's other districts outside the Estes Valley; in the Estes Valley's residential districts it needs administrative special review with a public hearing in the EV RE-1, EV RE, EV E-1 and EV RM districts, administrative special review in the EV E-1S district and special review in the EV E and EV R districts; a hosted short-term rental needs administrative special review, site plan review or (with more than 10 guests) special review in the districts the tables list (Tables 3-1, 3-2, 13-1).

### edu-accessory-living-area-larimer-county: MINOR (other layouts; citation)

Replace (edu-accessory-living-area-larimer-county, bodyText):
> is allowed by right, with a building permit and the applicable impact fees (section 3.4.5.A.2).

with:
> is allowed by right, with a building permit and the applicable impact fees (section 3.4.5.A.2). The use tables list it as allowed as an accessory use or with administrative special review, so another layout, such as an attached unit with direct access to the home, may need administrative special review (Tables 3-3, 3-4).

New citation line:
```
edu-accessory-living-area-larimer-county,LANDLORD_EDUCATION,08069,Larimer County Land Use Code § 3.3.5.B.2.d (owner may live in an accessory living area while renting the main home short term),READ,NEEDS_REVIEW,,2026-12-05,,Read 2026-12-05.
```

### edu-household-rooming-larimer-county: MINOR (title only)

Replace (edu-household-rooming-larimer-county, title):
> Renting Rooms to Three or More Roomers Is a Rooming House;

with:
> Renting Rooms Separately to Three or More People Can Be a Rooming House;

### edu-rvs-manufactured-homes-larimer-county: MINOR (removal trigger)

Replace (edu-rvs-manufactured-homes-larimer-county, bodyText):
> a manufactured home may house the owner during construction for up to 18 months under a building permit, and must then be removed

with:
> a manufactured home may house the owner during construction for up to 18 months under a building permit (the Chief Building Official may extend that by 18 months), and must be removed at the end of that period or when construction is complete, whichever comes first

### edu-vehicle-storage-larimer-county: MINOR (Estes Valley: every vehicle on the lot)

Replace (edu-vehicle-storage-larimer-county, bodyText):
> may be parked or stored, on the same lot.

with:
> may be parked or stored, on the same lot, and every vehicle on a lot counts as parked or stored.

Replace (edu-vehicle-storage-larimer-county, bodyText):
> no vehicles stored for people who don't live there, and, in the Estes Valley, the vehicle and RV counts and placement above.

with:
> no vehicles stored for people who don't live there, and, in the Estes Valley, no vehicle left on the lot that an occupant doesn't own, and the vehicle and RV counts and placement above.

### edu-property-maintenance-code-larimer-county: MINOR (109.2 condition; what the code keeps)

Replace (edu-property-maintenance-code-larimer-county, bodyText):
> so its property maintenance code sets no standards of its own for heat, occupancy, plumbing or smoke alarms in existing homes.

with:
> so its property maintenance code sets no detailed standards of its own for heat, occupancy, plumbing or smoke alarms in existing homes, though the county can still find a home unfit because it is unsafe, insanitary or in disrepair (below).

Replace (edu-property-maintenance-code-larimer-county, bodyText):
> A vacant structure that is unfit for human habitation can be placarded and ordered closed up;

with:
> A vacant structure that is unfit for human habitation and occupancy, and isn't in danger of collapse, can be placarded and ordered closed up;

### edu-smoke-co-alarms-larimer-county: MINOR (state statute's condition and duties)

Replace (edu-smoke-co-alarms-larimer-county, bodyText):
> Colorado's carbon monoxide statute separately applies when permitted interior work is done and at every change in tenant occupancy, with your duties to replace a missing or broken alarm before a new tenancy and to supply the batteries

with:
> Colorado's carbon monoxide statute separately applies to a rental with fuel-fired appliances or an attached garage when permitted interior work is done and at every change in tenant occupancy, with your duties to replace a missing or broken alarm before a new tenancy, to supply the batteries, and to replace or fix an alarm when the tenant gives written notice of a problem

### edu-primary-heat-larimer-county: MINOR (scope of "altered"; citation)

Replace (edu-primary-heat-larimer-county, bodyText):
> This is a building code standard for homes built, converted or altered under the code;

with:
> This is a building code standard for homes built or converted under the code, and for additions and heating work done under it;

Replace (citations-local-CO.csv, `edu-primary-heat-larimer-county` R202 line, citation):
> 2024 Larimer County Building Code Amendments, IRC §§ R202 (primary heat source), R325.8 (required heating) as amended

with:
> 2024 Larimer County Building Code Amendments, IRC §§ R202 (primary heat source; cabin), R325.8 (required heating) as amended
