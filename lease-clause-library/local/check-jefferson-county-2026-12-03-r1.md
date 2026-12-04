# Independent check, round 1 (SOP rule 80): 9 Jefferson County rows, 2026-12-03; round 3 for the solid-fuel row

Checker: fresh agent, did not draft the rows. Read only; no CSV edits, nothing fetched. Sources, all from disk: `~/local-corpus-build/CO/jefferson-county/pdf/1828.txt` (the whole Zoning Resolution, edition published March 10, 2026: sections 2.Q, 10, 19, 25 to 34 use tables, 34, 39, 46 and Definitions read), `pdf/57852_.txt` (Wildfire Resiliency Code: 101, 108, 301 to 304, 501 to 503 read), `ord/54696_Vacation-Rental-Services-Ordinance.txt` (whole), `ord/362_Solid-Fuel-Burning-Devices-Policy-PDF.txt` (whole), `jcph-2026-12-03/owts-regs-2026.txt` (sections 1, 2, 4.6 to 4.8, 6, 9, 10, 12.1, 14.26, 19, definition of Covered Transaction), `currency-2026-12-03/Regulation-Updates.html`, `SOURCES.txt`; state corpus `crs2026-title-18/-25/-29/-30/-38.txt` and `_state/read/30-15-402.txt`, `29-35-403.txt`; parent rows in `lease-clauses.csv`.

**Result: 1 serious, 9 minor (in 8 rows).** No row says local law overrides state law, and every row keeps to unincorporated Jefferson County (the septic row to JCPH's jurisdiction under its 2.4). Each row's quoted and paraphrased code text matches the source except where noted below.

State-law interplay checked:
- **30-28-124 as amended by HB 26-1239 (L. 2026, ch. 207, effective August 12, 2026; in force today):** the shared penalty paragraph is right. (1)(a) and (1)(d) give the court civil penalty of $100 to $2,650 per violation, each day separate. (1)(f) makes it a lien on recording, collected like taxes after 30 days. (2) covers injunction and abatement. (3)(a) is the civil infraction of up to $3,000 on the board's fine schedule. The 10-day written notice is in (1)(b)(II) and (3)(b)(I) and ZR 10.B.3.d to e. The presumptive maximums ($500, $1,000, $2,650) are left out, which is acceptable. ZR 10.B.3.a still cites the repealed 30-28-124.5; the rows don't repeat that.
- **29-35-402(21)(b) and 403:** the row's CDP test is right, and it states no population figure. Its "appear to be smaller" is hedged, and notes record that only ACS household counts were read. Its fallback sentence is narrower than the statute (finding below).
- **29-20-111:** read whole. Subsection (4) includes a statutory county. Subsection (3) also limits a county's occupancy caps to those "based only on" health and safety standards or affordable-housing guidelines. The household row leaves that clause out (finding below).
- **18-18-406(3)(a)(II):** read. Its 24-plant medical exception (25-1.5-106(8.5)(a.5)(I), also read) applies only where the county "does not limit the number of marijuana plants". Jefferson's 2.Q limits the number, so the row's 12-plant statement is right for the county.
- **25-10-113:** read. It matches OWTS 6.1: civil infractions, and up to $50 a day.
- **30-15-402(1) (2026 text):** an ordinance civil infraction is capped at $1,000 per violation (finding on the STR row).
- **38-12-904(1)(b)(III):** read. The registrant row's screening pointer is accurate.

Registered-offender row and fair housing: the rule is stated narrowly. The row says the code doesn't stop renting to one registrant or to a household all related to the registrant. It adds no screening advice beyond the state permission, and it leaves the 29-20-111 question "for the courts". The corpus has no fair-housing source on registrant status, so nothing more can be checked. The one error is the added word "adult" (below).

## FINDINGS

### edu-rvs-mobile-homes-guest-quarters-jefferson-county: SERIOUS (34.G.3 limits mobile homes, not RV parking; plus two minor wording points)

Source, ZR 34.G.3: "It shall be unlawful for any person, firm, or corporation to place, keep or maintain any mobile home upon any lot, piece or parcel of ground within the County except where allowed within an applicable zone district and where applicable requirements of the Building Code and Zoning Resolution are met however, this section shall not be construed to prevent the placing, parking or keeping of a recreational vehicle or mobile home within the County for a period of 2 weeks from the time that such recreational vehicle or mobile home first arrives within the County; provided however, that during such time, an adequate water supply and adequate toilets are available at all times, either day or night, to the recreational vehicle or mobile home. This exception is especially intended to provide for guests of citizens, but in no case shall this exception extend beyond the 2 week limitation as herein stated."

Definitions, CAMPING: "The use of a temporary shelter, such as a tent, car, trailer or mobile home to live in. In most zone districts camping is limited to 2 weeks out of the year."

10.A: "If a use is not listed within the 'Permitted Uses' of a zone district, then the use is not allowed."

The prohibition in G.3 reaches only mobile homes; for an RV, G.3 says only that the mobile-home rule doesn't prevent keeping one for two weeks. The row says an RV "may be parked and kept for no more than two weeks", which tells a landlord that keeping their own RV on the lot is unlawful after two weeks. G.3 doesn't say that. What does bar living in an RV is the camping definition and 10.A. That basis is in the corpus but isn't cited.

Replace:
> A recreational vehicle or mobile home may be parked and kept for no more than two weeks after it arrives in the county, with water and toilets available, an exception meant for guests (section 34.G.3).
with:
> That rule doesn't prevent placing or keeping a recreational vehicle or mobile home for up to two weeks after it first arrives in the county, with water and toilets available at all times, an exception meant for guests (section 34.G.3). Living in a trailer or mobile home counts as camping, which in most zone districts is limited to two weeks a year (Definitions, Camping), and a use a zone district doesn't list isn't allowed (section 10.A).

(Add Definitions (Camping) and 10.A to the row's ZR citation line in `citations-local-CO.csv`.)

MINOR, G.4 speaks only of "mobile homes", which the code defines as homes built before the federal standards ("MOBILE HOME: A Manufactured Home built prior to the adoption of the 'National Manufactured Housing Construction and Safety Standards Act of 1974'"). G.4.a reads "All mobile homes shall be skirted with a rigid material." The row applies G.4 to a manufactured home too, which is wider than the text. The row's own bullet draws the distinction.

Replace:
> If you rent out a mobile or manufactured home you own that sits in a mobile home park, the park district's rules still apply to the home:
with:
> If you rent out a mobile home you own that sits in a mobile home park, the park district's rules still apply to the home (the section speaks of mobile homes, which the code defines as built before the federal standards, so the cautious course is to meet these rules for a newer manufactured home in a park too):

MINOR: the code doesn't say that only an ADU can be a second rented home on any lot. Two-family and multi-family zoning allows more than one dwelling, and the ADU itself is allowed only "as an accessory use to a single family detached residence" (19.D.2).

Replace:
> Only a permitted accessory dwelling unit can be rented as a second home on the lot (see the county's entry on accessory dwellings).
with:
> On a lot with a single-family detached home, only a permitted accessory dwelling unit can be rented as a second home (see the county's entry on accessory dwellings).

### edu-accessory-dwelling-jefferson-county: MINOR (relief from the lot and building standards left out; state-law fallback narrower than 29-35-402(21)(b) and 403; 29-20-111(3) not addressed)

Source, ZR 19.D.2.b: "Lot and Building Standards. If the Lot and Building Standards cannot be met, the applicant may request relief through the administrative exception process or a variance." Owner occupancy is b(1), the three-person limit b(3), parking b(10) and the driveway b(12). Compare a: "Requirements are items that must be met with the application. Relief will not be granted for these items."

The row presents owner occupancy and the three-person limit as absolute ("but not both to tenants"). The code offers a relief process for both.

Replace:
> So you can rent the unit while you live in the main home, or the main home while you live in the unit, but not both to tenants.
with:
> So you can rent the unit while you live in the main home, or the main home while you live in the unit, but not both to tenants unless the county grants relief: an owner who can't meet this or the other lot and building standards below (the three-person limit, parking and the shared driveway) may ask for relief through an administrative exception or a variance (section 19.D.2.b).

Source, C.R.S. 29-35-402(21)(b): "The portion of a county that is both within a census designated place with a population of forty thousand or more, as reported in the most recent decennial census, and within a metropolitan planning organization." From 29-35-403(4): "This section only applies to a parcel in a subject jurisdiction that is not an exempt parcel." From 403(2)(b): "except that a subject jurisdiction may require a property owner to demonstrate that the property owner resides on the parcel when an application is submitted: (I) To construct or convert an accessory dwelling unit. ... (II) For a license or permit for a short-term rental on the parcel".

The row's earlier sentence has both conditions, but the fallback sentence makes the census count alone enough. It also leaves out the exempt-parcel limit and the application-time exceptions.

Replace:
> If the most recent census counts the place your property is in at 40,000 or more, the state law's limits apply there instead.
with:
> If your property is in a census designated place that the most recent decennial census counts at 40,000 or more, the place is also in a metropolitan planning organization, and the parcel isn't exempt, the state law's limits apply there instead; even then, the county may ask you to show you live on the parcel when you apply to build or convert the unit or for a short-term rental license (C.R.S. 29-35-403(2)(b) and (4)).

Source, C.R.S. 29-20-111(3): "Local governments retain the authority to implement residential occupancy limits based only on: (a) Demonstrated health and safety standards, such as international building code standards, fire code regulations, or Colorado department of public health and environment wastewater and water quality standards; or (b) Local, state, federal, or political subdivision affordable housing program guidelines."

The three-person cap is a residential occupancy limit, and its basis isn't stated. Notes say 29-20-111(3) "isn't raised here" because the cap isn't relationship-based. The "based only on" clause still applies to it.

Replace:
> - **No more than three people** may live in the accessory dwelling unit, and the code says that number doesn't add to the number of unrelated people allowed to live on the property (section 19.D.2.b(3)).
with:
> - **No more than three people** may live in the accessory dwelling unit, and the code says that number doesn't add to the number of unrelated people allowed to live on the property (section 19.D.2.b(3)). State law lets a county set residential occupancy limits based only on demonstrated health and safety standards or affordable housing program guidelines (C.R.S. 29-20-111(3)); whether this limit meets that is for the courts, and the cautious course is to follow it.

(Add a C.R.S. 29-20-111(3) citation line for this row.)

### edu-household-roomers-jefferson-county: MINOR (29-20-111(3) stated without its "based only on" clause)

Source, C.R.S. 29-20-111(3): "A local government shall not limit the number of people who may live together in a single dwelling based on familial relationship. Local governments retain the authority to implement residential occupancy limits based only on: (a) Demonstrated health and safety standards ... or (b) Local, state, federal, or political subdivision affordable housing program guidelines."

The row tests the five-person limit only against the first sentence ("applies to people renting rooms whoever they are"). The second sentence is the part that could reach a numeric room-renting limit not tied to a health or safety standard. The row's own citation note in `citations-local-CO.csv` states it.

Replace:
> State law bars a county from limiting how many people may live together in a single dwelling based on family relationship (C.R.S. 29-20-111(3)).
with:
> State law bars a county from limiting how many people may live together in a single dwelling based on family relationship, and lets it set residential occupancy limits based only on demonstrated health and safety standards, such as building, fire or wastewater standards, or on affordable housing program guidelines (C.R.S. 29-20-111(3)).

### edu-registered-offenders-jefferson-county: MINOR (the special-use listing has no age limit; the row adds "adult")

Sources: Definitions, FAMILY: "A family shall not include more than one (1) registered sex offender over the age of 18, unless related by blood, marriage, or legal adoption to all other occupants." The special-use line in 25.D, 26.E, 27.D, 30.D, 31.D, 32.D, 33.D and 34.D reads: "A group living facility, other than homes for social rehabilitation, or a home where up to 6 unrelated individuals are living together, that is occupied by more than one registered sex offender."

The special-use line counts any registrant, including one under 18. The row's practical sentence limits it to "a second adult registrant". The first paragraph states both texts correctly.

Replace:
> So in a shared home, such as one let to unrelated roommates, renting to a second adult registrant who isn't related to everyone else there needs that approval first.
with:
> So in a shared home, such as one let to unrelated roommates, a second registrant living there needs that approval first. The family definition counts only registrants over 18 who aren't related to everyone else there, but the special use listing doesn't mention age, so the cautious course is to seek approval for any second registrant in a home of unrelated people.

### edu-short-term-rental-jefferson-county: MINOR (5 percent raises stated without the state's $1,000 cap; investment-license cap cited but not stated; transfer exceptions narrowed)

Source, ordinance E.1.b.2: "The Jefferson County Board of County Commissioners does hereby adopt the following graduated fine schedule for violations of this Ordinance prosecuted under Sections 30-15-401-402, C.R.S. ... d) Beginning January 1, 2027, the County is authorized to increase these fees by five-percent (5%) annually". C.R.S. 30-15-402(1) (2026): "any person who violates any county ordinance adopted by the board of county commissioners pursuant to this part 4 commits a civil infraction and, upon conviction of that infraction, shall be punished by a fine of not more than one thousand dollars for each separate violation."

A 5 percent raise on the $1,000 fine would exceed the state cap. As written, the row implies the ordinance can do that.

Replace:
> and the county may raise these amounts by 5 percent a year from January 1, 2027 (part E.1.b).
with:
> and the county may raise these amounts by 5 percent a year from January 1, 2027, though state law caps a fine under a county ordinance at $1,000 for each violation (part E.1.b; C.R.S. 30-15-402(1)).

(Add a C.R.S. 30-15-402(1) citation line for this row; `_state/read/30-15-402.txt` has the 2026 text.)

Source, 46.B.8: "Up to 1% (one-percent) of dwelling units within a Fire Protection District are allowed to be STRs." The investment-property sentence cites B.8, but it states only the 750-foot rule.

Replace:
> and a new investment-property license must be at least 750 feet from any other permitted short-term rental (B.7, B.8 and E.1).
with:
> and a new investment-property license must be at least 750 feet from any other permitted short-term rental and fit within the fire protection district's 1 percent cap (B.7, B.8 and E.1).

Source, 46.H.3: the Director "may allow the issuance of a new STR License to the grantee" for five listed transfers: (1) immediate family, without consideration; (2) a trust the grantor set up; (3) an entity the grantor controls; (4) confirming, correcting or boundary transfers; and (5) transfers between spouses or former spouses under a separation or divorce. The row's list reads as complete, and it describes a discretionary new license as a permitted transfer.

Replace:
> can't be transferred except in listed family, trust and owner-controlled entity transfers,
with:
> can't be transferred, though after some listed transfers (to family, to the owner's trust or controlled entity, between spouses in a divorce, or to correct a deed) the county may issue the new owner a new license,

### edu-pets-chickens-bees-jefferson-county: MINOR (the corridor district's residential subdistricts are missed; the code's disability accommodation process is overlooked)

Source, ZR 26.D (Corridor District, Accessory Uses; X under LR and MR): "Private building or kennel for housing dogs, cats and similar domestic pets. The maximum total number of dogs, cats and similar domesticated pets, which may be kept, shall be 3. Litters of domestic pets may be kept until weaned." 26.B lists the subdistricts: "1. Low Density Residential (CD-LR). 2. Medium Density Residential (CD-MR)."

The row lists the districts as if complete, and its notes say no pet limit was found in the commercial districts. CD-LR and CD-MR carry the same three-pet limit.

Replace:
> no more than three dogs, cats and similar domestic pets in all may be kept in the R-1 to R-3A residential districts, the mountain residential and suburban residential districts, and on a legal nonconforming agricultural lot smaller than its district's minimum lot size; offspring may be kept until weaned (Zoning Resolution sections 30.C, 31.C, 32.C and 33.C).
with:
> no more than three dogs, cats and similar domestic pets in all may be kept in the R-1 to R-3A residential districts, the mountain residential and suburban residential districts, the corridor district's low and medium density residential subdistricts, and on a legal nonconforming agricultural lot smaller than its district's minimum lot size; offspring may be kept until weaned (Zoning Resolution sections 26.D, 30.C, 31.C, 32.C and 33.C).

(Add 26.D to the row's ZR citation line.)

Source, ZR 10.C.8.c (Accommodation of a Disability): "The Director of Planning and Zoning, after consultation with the County Attorney's Office, may permit, in writing, certain Administrative Exceptions modifying any requirement of this Zoning Resolution other than the separation requirements and occupancy limitations of group homes, in order to provide a reasonable accommodation for a disability where necessary to afford the resident(s) an equal opportunity to use and enjoy a dwelling."

"The code makes no exception for assistance animals" is true of the footnote, but the code as a whole has an accommodation route. The row then leaves the question to the courts without naming it.

Replace:
> The code makes no exception for assistance animals. An exception to the county's limit would be the county's to grant, and whether fair housing law requires one is for the courts.
with:
> The pet limit itself makes no exception for assistance animals, but the planning director may grant an administrative exception to any zoning requirement as a reasonable accommodation for a disability (section 10.C.8.c).

(Add 10.C.8.c to the row's ZR citation line.)

### edu-defensible-space-jefferson-county: MINOR (D.1's alternatives and 101.2's "distinct danger" condition left out)

Source, ZR 39.D.1.a: "Defensible space and associated fuel break thinnings have been created around the structure, or a wildfire mitigation site plan has been reviewed and a special exception granted by the Board of Adjustment for the property for which a permit has been requested." From 39.D.5.d: "a property owner or authorized representative of a property owner may conduct a self-inspection of defensible space for the purposes of obtaining a permit for exterior wall reconstruction, replacement, alteration, or repair that requires defensible space standards for Structure Ignition Zone 1 (0-5 feet)". From WRC 501.1, Exception 1: "For Site and Area Requirements, only Structure Ignition Zone 1 standards apply to the reconstruction, replacement, alteration, or repair of the exterior walls of an existing building."

Replace:
> is issued only after a county-qualified wildfire mitigation specialist confirms that defensible space has been created around the structure (section 39.D.1).
with:
> is issued only after a county-qualified wildfire mitigation specialist confirms that defensible space has been created around the structure, unless the Board of Adjustment has reviewed a wildfire mitigation site plan and granted a special exception; for exterior wall work, only the zone within 5 feet applies and the owner may self-inspect (sections 39.D.1, D.3 and D.5.d; Wildfire Resiliency Code section 501.1).

Source, WRC 101.2: "Buildings, structures, or conditions in existence at the time of the adoption of this code are allowed to have their use or occupancy continued, if such condition, use or occupancy was legal at the time of the adoption of this code, provided that such continued use does not constitute a distinct danger to life or property." From 101.4: "The provisions of the code shall apply to ... conditions that, in the opinion of the code official, constitute a distinct hazard to life or property."

Replace:
> The current code applies to permits applied for from July 1, 2026 and lets buildings and conditions that were lawful before then continue (Wildfire Resiliency Code sections 101.2 and 101.2.1),
with:
> The current code applies to permits applied for from July 1, 2026 and lets buildings and conditions that were lawful before then continue unless they are a distinct danger to life or property (Wildfire Resiliency Code sections 101.2, 101.2.1 and 101.4),

### edu-septic-permits-upkeep-jefferson-county: MINOR (the Form 900 waiver is the department's choice, not the buyer's)

Source, OWTS 9.5: "If it is determined by the DEPARTMENT that an OWTS does not meet the requirements for issuance of a USE PERMIT, the DEPARTMENT may enter into an agreement (Form 900 Agreement), with the purchaser of property involved in a COVERED TRANSACTION, where the purchaser of the property agrees to obtain a REPAIR PERMIT and complete all necessary REPAIRS ... within ninety (90) days".

Replace:
> unless an exemption applies or the buyer agrees in writing to make the repairs within 90 days (sections 9.0 to 9.5).
with:
> unless an exemption applies or the county agrees in writing with the buyer that the buyer will make the repairs within 90 days (sections 9.0 to 9.5).

### edu-solid-fuel-heat-jefferson-county (round 3): MINOR (a research note in the text; "any penalty" also reads onto the tenants' burn ban)

Source, policy part C: "After January 1, 1990, no person shall rent a building if a woodstove or fireplace is the sole source of heat. In such case, the owner, and not the tenant, shall be liable for any penalty imposed." Part F.1: "Every person found to have violated these regulations shall pay a fine according to the following schedule".

The round 2 edits otherwise read correctly against the policy. These are the gas-log exclusion (A.4), the Purpose limited to below 7,000 feet, B.5 covering only "the operation of any Phase III certified wood stove", the burn ban and one-year exemption (Purpose, B.1, B.2), and the two-year record (F.3). Two problems remain. "We found no county guidance" is a research note in landlord text. And the penalty paragraph follows the tenants' burn-ban paragraph, so "Any penalty falls on the owner, not the tenant" reads onto burn-ban fines, which part C doesn't shift. Part C's sentence covers only the rental violation.

Replace:
> We found no county guidance on the question, so treat the rental rule as applying at any elevation, to any permitted source and to any woodstove or fireplace.
with:
> The policy doesn't settle the question, so treat the rental rule as applying at any elevation, to any permitted source and to any woodstove or fireplace.

Replace:
> Any penalty falls on the owner, not the tenant: $100 for a first violation,
with:
> A penalty for renting such a building falls on the owner, not the tenant. Fines under the policy are $100 for a first violation,

## OK

- edu-home-marijuana-grow-jefferson-county: 2.Q is quoted and paraphrased correctly. The 18-18-406(3)(a)(II)(A) statement holds in Jefferson, since the 24-plant medical exception needs a county with no plant limit. The constitution-based lease ban is pointed to the state row, not restated.
- The shared 30-28-124 penalty paragraph (all 7 ZR rows): correct for the HB 26-1239 text in force since August 12, 2026.
- Each finding above lists the row's other contents as checked and correct, apart from the fixes. That covers the STR standards B.9 to B.27, F.6, G.5 to G.9 and the A.2 lease exclusion; the ADU definitions, a(1) to a(3), b(10) to b(12), OWTS 2.6(D) and 46.B.13 to B.14; the household Dwelling and Family definitions, 19.A.1 and 10.A; the registrant definition and the eight special-use tables; 19.C (chickens, ducks, bees, lessee permission and signature); 10.C.10 and the Detached Living Space definition; 39.G and WRC 101.6, 502 and 503; and OWTS 2.4, 2.5(B), 2.6(B) and (D), 4.6, 4.7, 6.0, 6.1, 10.0 to 10.5, 12.1(F), 14.26(A), 19.0, 19.2 and 19.4.
- No row's bodyText or title has research or team notes, except the solid-fuel sentence above.
