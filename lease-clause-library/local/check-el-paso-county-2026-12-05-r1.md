# Independent check, round 1 (SOP rule 80): 7 El Paso County rows, 2026-12-05

Checker: a fresh agent that drafted none of the rows. Read only: no CSV edits, nothing fetched, no git. Sources, all from disk:
- El Paso County Land Development Code, Municode publication PDF text (`~/local-corpus-build/CO/el-paso-county/code-2026-12-03/land-development-code.txt`): read 1.15 (Accessory Living Quarters, Boarding and Rooming House, Family on both the original and Supp. No. 1 pages, Notice of Violation, Recreation Camp, Recreational Vehicle, Recreational Vehicle Park, RV Park Unit, Temporary Housing, Temporary Occupancy, Tiny House); 4.2.2(B)(2); 4.2.5(A); 5.1.2; 5.1.6; 5.2.1 remnant ((H)(2)-(3) and (I), CD5:7); 5.2.17(C) on both pages; 5.2.22 (printed 5.2.21); 5.2.36 (printed 5.2.33); 5.2.42(2)-(3) (CD5:51); 5.2.53-5.2.55 (printed 5.2.50-5.2.52) to the cut-off; 5.3.4 whole; 11.2, 11.3.1, 11.3.2 whole; Table 5-1 notes and the Boarding House line (column mapping by script: A in RM-12, RM-30, CS, M; S in CC, CR, C-1, C-2, matching the drafter); Table of contents CD5:1-2.
- Transcripts of Ordinances 18-01, 18-02, 18-03 (`municode-chrome-2026-12-05/`), read whole; bracketed text treated as summary only. README.txt (Res. 26-372 listing).
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`), read whole: 16-2-201; 29-20-111; 29-35-402; 29-35-403; 30-15-401(1)(a)(I), (I.5), (1)(q), (2)(a)-(d) (all of (2)(d)(I)-(VI)) and the HB 26-1239 source note; 30-15-402; 30-15-402.5; 30-28-124 (whole, as amended); 31-15-402; 38-12-505(1)(b)(IX).
- Census files on disk (`_state/census/`): place list and ACS B25003 households (no decennial counts on disk).
- Parent rows in `lease-clause-library/lease-clauses.csv`: all 7 exist and are VERIFIED (`edu-accessory-dwelling-unit-co`, `permitted-occupants`, `edu-no-sex-offender-occupancy-rule-co`, `edu-no-single-family-zone-lease-limit-rule-co`, `landscaping-irrigation`, `edu-nuisance-co`, `edu-habitability-operational-duties-co`).
- **Quote check:** my own script (`python3 -I`, paths as arguments, punctuation and line-break hyphens normalized, bracketed transcript text stripped) extracted all 25 double-quoted passages from the 7 bodies and found 25 of 25 in the LDC text, the transcripts' non-bracketed text or the statute text. Six planted negatives ("may be occupied only by occasional, paying guests", "a group of not more than 6 persons", "shall apply to repeat offenses committed by the same individual", "The civil penalty may be in accordance with the county ordinance", "attractive nuisances" (bracket-only), "shall be posted on the property alleged to be unsafe") were all reported missing. After applying every replacement below to a copy, the 25 still match, every old text was confirmed to occur exactly once in its row and field, and the new quoted passages in proposed notes (5.2.1(H)(3), Recreation Camp, 5.2.42(2), 16-2-201(3), 30-28-124(1)(f), (2)(c)) were all found; three planted negatives ("for temporary occupancy shall be removed", "commonly considered as RV parks", "customary court costs shall be assessed") were missing.

**Result: 0 serious, 7 minor, 0 rows OK (every row takes at least one minor edit), plus one new citation line and one citation-field edit.**

- **Territory and form:** all 7 rows are jurisdiction 08041, ADDS, inactive, NEEDS_REVIEW, LANDLORD_EDUCATION; every body opens with the unincorporated-only sentence (the ordinances with the town opt-in, 3.2). No title names the place; a script scan of titles and bodies for process words (Chrome, transcript, Municode, row, research, lead, PDF, Supp., unread, Claude, Taylor, citation, SOP) found none. No row sends the landlord to an office with questions. No row says a local rule makes a state row untrue; the family-cap sentence says the state rule overrides the local one, which is the permitted direction.
- **Penalties, each title's own section:** the LDC rows use LDC 11.3.2 (whose (D)(2)-(3) remedies run "pursuant to state statute") with 30-28-124 as amended; nothing states a criminal penalty, though 11.3.2(D)(1) still names criminal prosecution (correct, since amended 30-28-124 has none). The ordinance rows use each ordinance's own section 8 or 9. **Drafters' question 1 (class 2 petty offense stated as a civil infraction):** right and safe. 30-15-402(1) as amended by HB 26-1239 (effective August 12, 2026) reads "any person who violates any county ordinance adopted ... pursuant to this part 4 commits a civil infraction" with a fine "of not more than one thousand dollars for each separate violation"; the rows state the ordinance's own words first and then the statute, without saying the ordinance is invalid, and the $250/$500/$1,000 schedule is within the cap. 402(1) also now lets the board adopt a graduated schedule "for repeat offenses by the same individual"; the ordinance's "same owner ... same lot" schedule fits. Dropping "criminal" from "Only the Board may authorize ... prosecution" is right after the amendment. 16-2-201 now begins "When a person is arrested for a civil infraction", so the penalty assessment procedure still fits; but (3) says "customary court costs may be assessed", not that they are owed (fix in all three ordinance rows). Surcharge $10 (402(2)(a)) correct; 18-03's "ten dollars" matches.
- **Drafters' question 2 (30-15-401(2)(d)):** "for the courts" is fair. (2)(d) is "In addition to any other remedies provided by law", reaches ordinances under (1)(a)(I), (I.5), (V)(A) and (q), requires written notice describing "any potential enforcement authority of the county" ((2)(d)(I)), and then says "The civil penalty must be in accordance with the county ordinance": that can be read as requiring the ordinance to provide for the penalty or only as tying it to the ordinance's violation; the text doesn't settle it. The penalty reaches the "property owner" (not the ordinances' wider "owner"), and the rows say "property owner": correct. (2)(d)(III)'s presumptive maximums are only for building codes and no row applies them here: correct. Fix: the rows' "for the courts" sentence lacked the cautious course; added.
- **Each ordinance's own numbers:** checked line by line: 14 days (18-01 6.2, 18-02 6.2 summary) vs 30 days, mailed and posted (18-03 7.1-7.2); 10 percent (18-01 10.2, 18-02 10.2) vs 5 percent (18-03 11.2); Treasurer with 10 percent after 30 days (all three); 10-day invoice; tax-sale laws stated for 18-01 and 18-02 only (18-03's 11.3 tax-sale sentence is bracketed: correctly left out); 18-02 impoundment (12.1-12.5) accurate; surcharge as above.
- **"Owner" on both sides:** 18-01 and 18-02 include "any occupant of the premises or property"; 18-03 4.7 doesn't; the LDC's notice of violation goes to "the owner or tenant" (1.15) and 11.3.2(A) mails it to the "alleged violator"; 30-28-124 reaches "Any person, firm, or corporation"; 30-15-401(2)(d) and 402.5 use "property owner". Each row states its own source's term. **Drafters' question 4:** the unsafe row's "a lease clause can't move it to your tenant" is right as to the county (4.7, 6.1), but between landlord and tenant a lease may still allocate costs, so it now says "as far as the county is concerned". "Unused by the owner": for the courts, with part (1) reaching any building: sound (30-15-401(1)(q)(I) uses the same words).
- **Exclusions:** 2.5 acres and residential only (18-01 3.3, 5), agricultural land by Assessor classification (4; 5 adds "currently in agricultural use", matching 30-15-401(1)(a)(I.5)(A)), foreclosure (3.5), industrial tracts of 10+ acres and agricultural land (18-02 3.3, 4), mining lands (18-03 5.1-5.2, matching 401(1)(q)(I)), all stated correctly. The 4.9(2)(c) limits (9.1 no prosecution, 11.1 securing only) are stated, but as "trespassers or transients" alone, while 4.9(2)(c) is a materially dilapidated, unused or uninhabited building that has become such a place; both sentences sharpened.
- **Drafters' question 3 (bracketed summaries):** two sentences go beyond what a summary carries: "otherwise it is final" in the rubbish row (18-02 6.4-6.5.2 summary) and the unsafe row (18-03 7.4-7.5.2 summary); removed. Everything else checks out: the 14 days and less-time rule (18-02 6.2's summary states both), the 10-day written appeal at no cost (both summaries), "lets the County Attorney's Office go to court" (supported by the unbracketed sections 9-11 / 10-12), the 5-day hearing notice left out for 18-02 and 18-03.
- **ADU row against 29-35-402/403 (drafters' first-round question 4):** subject jurisdiction for a county ((21)(b): the "portion of a county" inside both a CDP of 40,000+ "as reported in the most recent decennial census" and an MPO), exempt parcel ((9)(a)-(c)), 403(4), 403(1) (administrative approval), (2)(a)-(c), (3)(a)-(c) all stated correctly, and 402(18)(d)'s rear setback sits under "may not" (the Centennial round 3 lesson is respected). Missing: (3)(g) (the county may still regulate short-term rental of an ADU or another dwelling on the lot); added. The variance-of-use "for the courts" call is fair: 402(5)(a)(II) bars a decision "by an elected or appointed public body", and 5.3.4 is a Board decision, but whether the county's rental rule is itself barred where the state law applies isn't settled by text alone; the cautious course is stated. CDP sentence: naming Cimarron Hills misleads (about 7,089 households in ACS B25003 would need more than 5.6 people per household to reach 40,000); dropped, Security-Widefield kept. A surviving fragment, 5.2.1(H)(3), shows the code also has special-use "detached accessory living quarters for permanent occupancy" whose terms are on missing pages; (I) still makes any leased or rented structure a second dwelling, so the body holds; recorded in notes.
- **First-round question 1 (numbering):** the current table-of-contents numbers are right: CD5:1-2 lists 5.2.22 Dwelling, Additional, 5.2.36 Mobile Homes, 5.2.42 Parking, Storage and Repair of Vehicles and Machines, Personal, 5.2.53 Temporary Housing, 5.2.54 and 5.2.55 Tiny House; their original pages print 5.2.21, 5.2.33, 5.2.50-5.2.52. Nothing stated from an original page conflicts with a supplement page I read (Family's "one" vs "1" is the only difference).
- **Boarding house and family against 29-20-111(3) (first-round questions 2 and 3):** the definition ("lodging for 5 or more persons, not including members of the operator's immediate family, is provided for compensation") supports the "rent rooms separately" framing, and leaving the whole-home lease to the courts is fair. The family cap: a cap of 5 that applies only to people "not so related" is a limit "based on familial relationship" on its face, whatever the missing Dwelling definitions say, and the row's conclusion is the safe one for a landlord (it doesn't tell anyone to exceed health and safety limits); "the state rule controls" stands, as in the VERIFIED Mesa County row. The boarding house count and the registrant rule: "for the courts", follow them: sound.
- **Registered offender row:** family definition and 5.2.17(C)(2) (on both its pages) quoted and stated accurately; the proposed notes-only flag on the parent's "no limit" clause is reasonable.
- **RV row (first-round question 5):** 4.2.2(B)(2), 4.2.5(A), 5.2.53, 5.2.55(B)-(D), 5.2.54, 5.2.36 and the definitions are stated correctly. "Isn't a use the code lists" slightly overreaches: Recreation Camp (special use) is a place for temporary occupancy "not to exceed 30 consecutive days or a total of 90 days in one calendar year" and "would include land uses commonly considered as campgrounds"; the sentence now names it as a short-stay exception, which keeps the cautious course. Unlisted-use classification (5.1.6) is in the notes already. 5.2.42(2) survives whole (outdoor storage or parking of "any inoperable vehicle or recreational vehicle" barred on residential lots and in residential and agricultural districts); whether "inoperable" governs "recreational vehicle" is unclear and (1) is missing, so it stays out of this row (lead for a vehicles row, noted).
- **Penalty paragraph of the 4 LDC rows (first-round question 6):** 11.3.2(A)-(D) and 30-28-124(1)(a), (d), (f), (2)(a)-(c), (3)(a) are stated correctly, except that 30-28-124(1)(f) makes the penalty a lien "as of recording", and (2)(c)'s abatement lien is the costs "plus ten percent"; tightened. **Res. 26-372 sentence:** neither alarming nor a claim about its content: it gives the adoption date and the title's subject (Municode's listing: "AN ORDINANCE REGARDING EL PASO COUNTY LAND DEVELOPMENT CODE AMENDMENT ENFORCEMENT PROCEDURES AND LEGAL REMEDIES") and says only that the steps "may have changed"; it doesn't touch the state-law sentences that follow. The body cites it but no citation line records it: a LEAD line is proposed (jurisdiction-level, empty clause id, as the file's other LEAD lines) so the rows don't depend on an unread source.
- **31-15-402 sentences** (weeds, rubbish): accurate ("If a municipality serves upon an owner and tenant ..."; (4) "Unless the lease provides otherwise"); no flag needed.
- **Parents (drafters' question 5):** landscaping-irrigation, edu-nuisance-co and edu-habitability-operational-duties-co fit and match the VERIFIED precedents named in the notes.

Counts by row: edu-accessory-dwelling-el-paso-county MINOR; edu-boarding-house-household-el-paso-county MINOR; edu-registered-offenders-el-paso-county MINOR; edu-rvs-temporary-housing-el-paso-county MINOR; edu-weeds-brush-el-paso-county MINOR; edu-rubbish-el-paso-county MINOR; edu-unsafe-buildings-el-paso-county MINOR.

Leads (no fix): 5.2.42(2) for a vehicles row; Res. 26-372 and 26-202 from the county's own records; the 2020 decennial count for Security-Widefield and PPACG's MPO status (the ADU row's test).

## REPLACEMENTS

Replace (edu-weeds-brush-el-paso-county, bodyText):
> and if found guilty owes that fine plus court costs

with:
> and if found guilty owes that fine, and customary court costs may be added

Replace (edu-rubbish-el-paso-county, bodyText):
> and if found guilty owes that fine plus court costs

with:
> and if found guilty owes that fine, and customary court costs may be added

Replace (edu-unsafe-buildings-el-paso-county, bodyText):
> and if found guilty owes that fine plus court costs

with:
> and if found guilty owes that fine, and customary court costs may be added

Replace (edu-weeds-brush-el-paso-county, bodyText):
> so whether a court may impose one here is for the courts (C.R.S. 30-15-401(2)(d)(I), (II)).

with:
> so whether a court may impose one here is for the courts; the cautious course is to correct a violation within the time the county's notice gives (C.R.S. 30-15-401(2)(d)(I), (II)).

Replace (edu-rubbish-el-paso-county, bodyText):
> so whether a court may impose one here is for the courts (C.R.S. 30-15-401(2)(d)(I), (II)).

with:
> so whether a court may impose one here is for the courts; the cautious course is to correct a violation within the time the county's notice gives (C.R.S. 30-15-401(2)(d)(I), (II)).

Replace (edu-unsafe-buildings-el-paso-county, bodyText):
> so whether a court may impose one here is for the courts (C.R.S. 30-15-401(2)(d)(I), (II)).

with:
> so whether a court may impose one here is for the courts; the cautious course is to correct a violation within the time the county's notice gives (C.R.S. 30-15-401(2)(d)(I), (II)).

Replace (edu-rubbish-el-paso-county, bodyText):
> within 10 calendar days after its date; otherwise it is final (sections 6.4 to 7.5).

with:
> within 10 calendar days after its date (sections 6.4 to 7.5).

Replace (edu-unsafe-buildings-el-paso-county, bodyText):
> within 10 calendar days after its date; otherwise it is final (sections 7.4 to 8).

with:
> within 10 calendar days after its date (sections 7.4 to 8).

Replace (edu-unsafe-buildings-el-paso-county, bodyText):
> where the only ground is trespassers or transients, the county may ask the court only for authority to secure it against them

with:
> where the only ground is that a dilapidated building, unused or uninhabited, has become a place trespassers or transients frequent, the county may ask the court only for authority to secure it against them

Replace (edu-unsafe-buildings-el-paso-county, bodyText):
> but not for a building that is unsafe only because trespassers or transients use it

with:
> but not for a building that is unsafe only because, dilapidated and unused or uninhabited, it has become a place trespassers or transients frequent

Replace (edu-unsafe-buildings-el-paso-county, bodyText):
> So the duty is yours, and a lease clause can't move it to your tenant.

with:
> So the duty is yours, and as far as the county is concerned a lease clause can't shift it to your tenant.

Replace (edu-rvs-temporary-housing-el-paso-county, bodyText):
> Outside those parks, living in an RV isn't a use the code lists apart from temporary housing below, so the cautious course is not to rent an RV or camper parked on a lot as a home.

with:
> Outside those parks, living in an RV isn't a use the code lists apart from temporary housing below (a campground approved as a recreation camp is only for stays of up to 30 consecutive days, or 90 days a year), so the cautious course is not to rent an RV or camper parked on a lot as a home.

Replace (edu-accessory-dwelling-el-paso-county, bodyText):
> and it may not require a new off-street parking space except in limited cases (C.R.S. 29-35-402(18), 29-35-403(1), (2), (3)).

with:
> and it may not require a new off-street parking space except in limited cases. It may still regulate short-term rental of the unit or of another dwelling on the lot (C.R.S. 29-35-402(18), 29-35-403(1), (2), (3)).

Replace (edu-accessory-dwelling-el-paso-county, bodyText):
> such as Security-Widefield or Cimarron Hills,

with:
> such as Security-Widefield,

Replace (edu-accessory-dwelling-el-paso-county, bodyText):
> An unpaid penalty becomes a lien on the property, collected like property taxes, and so do the county's costs of an abatement a court orders.

with:
> An unpaid penalty becomes a lien on the property once recorded and may be collected like property taxes, and the county's costs of an abatement a court orders, plus 10 percent, are a lien until paid.

Replace (edu-boarding-house-household-el-paso-county, bodyText):
> An unpaid penalty becomes a lien on the property, collected like property taxes, and so do the county's costs of an abatement a court orders.

with:
> An unpaid penalty becomes a lien on the property once recorded and may be collected like property taxes, and the county's costs of an abatement a court orders, plus 10 percent, are a lien until paid.

Replace (edu-registered-offenders-el-paso-county, bodyText):
> An unpaid penalty becomes a lien on the property, collected like property taxes, and so do the county's costs of an abatement a court orders.

with:
> An unpaid penalty becomes a lien on the property once recorded and may be collected like property taxes, and the county's costs of an abatement a court orders, plus 10 percent, are a lien until paid.

Replace (edu-rvs-temporary-housing-el-paso-county, bodyText):
> An unpaid penalty becomes a lien on the property, collected like property taxes, and so do the county's costs of an abatement a court orders.

with:
> An unpaid penalty becomes a lien on the property once recorded and may be collected like property taxes, and the county's costs of an abatement a court orders, plus 10 percent, are a lien until paid.

Replace (edu-accessory-dwelling-el-paso-county, notes):
> so the quarters' size and permit standards are not stated.

with:
> so the quarters' size and permit standards are not stated. Round 1 (checker, 2026-12-05): the surviving 5.2.1(H)(3) on CD5:7 provides that 'The detached accessory living quarters for permanent occupancy shall be removed within 3 months after the need no longer exists' or after the special use approval expires, so (H) appears to allow such quarters by special use; its terms are on the missing pages and aren't stated, and (I) still makes a leased or rented structure a second dwelling, so the body's conclusion stands. 403(3)(g) (short-term rental of an ADU or another dwelling on the lot) added. Cimarron Hills dropped from the census designated place example: ACS B25003 shows about 7,089 households, which would need more than 5.6 people each to reach 40,000; Security-Widefield (about 13,411 to 13,439 households) is the only one near the threshold. The penalty lien sentence now says 'as of recording' (30-28-124(1)(f)) and the abatement lien carries 10 percent (30-28-124(2)(c)).

Replace (edu-boarding-house-household-el-paso-county, notes):
> C.R.S. 29-20-111 read whole (HB 24-1007, effective July 1, 2024);

with:
> C.R.S. 29-20-111 read whole (HB 24-1007, effective July 1, 2024); round 1 (checker, 2026-12-05): penalty lien sentence aligned with 30-28-124(1)(f) ('as of recording') and (2)(c) (abatement costs plus ten percent);

Replace (edu-registered-offenders-el-paso-county, notes):
> 5.2.17(C)(2) read (CD5:18, Supp. No. 3).

with:
> 5.2.17(C)(2) read (CD5:18, Supp. No. 3). Round 1 (checker, 2026-12-05): penalty lien sentence aligned with 30-28-124(1)(f) ('as of recording') and (2)(c) (abatement costs plus ten percent).

Replace (edu-rvs-temporary-housing-el-paso-county, notes):
> Recreation Camp (temporary occupancy up to 30 consecutive days or 90 a year) is a commercial use, not stated.

with:
> Recreation Camp (temporary occupancy up to 30 consecutive days or 90 a year; 'would include land uses commonly considered as campgrounds') now stated in the body as the short-stay exception (round 1, checker, 2026-12-05), so 'isn't a use the code lists' doesn't overreach. 5.2.42(2) does survive whole ('The outdoor storage or parking of any inoperable vehicle or recreational vehicle and the outdoor storage of any vehicles parts, shall be prohibited on any lot or parcel used for residential purposes or within a Residential or Agricultural Zoning District'); whether 'inoperable' reaches 'recreational vehicle' is unclear from the text and the missing (1) may allow some parking, so it stays out of this row (lead for a vehicles row). Penalty lien sentence aligned with 30-28-124(1)(f) and (2)(c).

Replace (edu-rubbish-el-paso-county, notes):
> so the body doesn't state the 5-day hearing notice for this ordinance.

with:
> so the body doesn't state the 5-day hearing notice for this ordinance, nor (round 1, checker, 2026-12-05) that an unappealed determination is final, which only 18-01's 6.5.2 says in full. Round 1 also: 16-2-201(3) says customary court costs 'may be assessed'; the (2)(d) 'for the courts' sentence now gives the cautious course.

Replace (edu-unsafe-buildings-el-paso-county, notes):
> the body states only the 10-day written appeal at no cost from 7.4-7.5.2's summary).

with:
> the body states only the 10-day written appeal at no cost from 7.4-7.5.2's summary; round 1, checker, 2026-12-05: 'otherwise it is final' removed, as the summary doesn't carry it).

Replace (edu-weeds-brush-el-paso-county, notes):
> surcharge $10 under 30-15-402(2)(a).

with:
> surcharge $10 under 30-15-402(2)(a). Round 1 (checker, 2026-12-05): 16-2-201(3) says customary court costs 'may be assessed', not that they are owed; the (2)(d) 'for the courts' sentence now gives the cautious course.


## CITATIONS

Replace (citations-local-CO.csv, `edu-rvs-temporary-housing-el-paso-county` § 1.15 (definitions of Recreational Vehicle, Recreational Vehicle Park, Temporary Housing, Tiny House) line, citation):
> (definitions of Recreational Vehicle, Recreational Vehicle Park, Temporary Housing, Tiny House)

with:
> (definitions of Recreation Camp, Recreational Vehicle, Recreational Vehicle Park, Temporary Housing, Tiny House)

New citation row (10 columns):
```
,LEAD,08041,"El Paso County Resolution No. 26-372 (adopted November 12, 2026; Land Development Code amendment, enforcement procedures and legal remedies)",LEAD,NEEDS_REVIEW,,2026-12-05,,"Listed by title only in Municode's adopted-not-yet-codified list for the Land Development Code, read in Taylor's Chrome 2026-12-05 (municode-chrome-2026-12-05/README.txt): 'AN ORDINANCE REGARDING EL PASO COUNTY LAND DEVELOPMENT CODE AMENDMENT ENFORCEMENT PROCEDURES AND LEGAL REMEDIES.' Text not read. The four Land Development Code rows (accessory dwelling, boarding house, registered offenders, RVs) say only that the county's enforcement steps may have changed; their state-law penalty sentences (C.R.S. 30-28-124) don't depend on it. Also listed, unread: No. 26-202 (June 23, 2026, fire protection and wildfire mitigation), No. 26-53, No. 24-511."
```
