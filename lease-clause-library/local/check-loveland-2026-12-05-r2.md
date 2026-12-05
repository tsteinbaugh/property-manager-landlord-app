# Independent check, round 2 (SOP rule 80): 16 Loveland rows, 2026-12-05

Checker: a fresh agent that drafted none of the rows and did not check round 1. Read only: nothing fetched, no git, no CSV edits. Every row read whole and checked against the sections it cites before round 1's report was opened; round 1's changed passages then re-read against their sources.

Sources, all from disk:
- `~/local-corpus-build/CO/loveland/chrome-2026-12-05/loveland-municode-2026-12-05.txt` (Supp. 14, through Ord. No. 6832) and `../SOURCES.txt`. Read whole (extracted heading to heading by my own script): 1.01.010, 1.04.040, 1.08.010, 1.12.010, 1.32.020, 1.32.040; 6.04.010 ("Owner"), 6.08.010, 6.08.020, 6.08.030, 6.08.050, 6.12.010, 6.20.010, 6.20.020, 6.20.040, 6.20.050, 6.28.010, 6.28.020, 6.28.040; 7.16.020, 7.16.030, 7.16.220 to 7.16.260, 7.28.040, 7.32.010, 7.32.020, 7.32.040, 7.32.060, 7.32.070, 7.36.010, 7.40.010 to 7.40.060; 9.28.010, 9.41.010, 9.41.020; 12.24.030, 12.24.035, 12.24.037; 13.02.010 to 13.02.080, 13.02.130, 13.02.135; 15.04.060 to 15.04.110, 15.04.190, 15.04.200 (A) to (H), 15.04.210, 15.04.220, 15.04.230; 15.12.010, 15.12.020; 16.04.040, 16.04.050, 16.04.060, 16.04.080, 16.04.090, 16.04.100, 16.08.030, 16.08.040, 16.12.020, 16.12.040, 16.12.050, 16.12.070, 16.12.080, 16.16.020, 16.20.020, 16.24.010 to 16.24.030, 16.28.020 to 16.28.040, 16.32.020, 16.36.020, 16.40.010, 16.44.010, 16.44.020, 16.44.040, 16.44.050, 16.44.060; 17.03.01.04, 17.04.030, 17.04.040, 17.04.060, 17.04.080, 17.05.010 ("Affordable", "Affordable Housing Development").
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`): 12-115-116; 12-155-118(1) to (6); 13-10-113(1) to (3); 25-14-203(7), (16); 25-14-204(1)(p), (ff); 25-14-207; 25-14-208; 31-15-401(1)(c), (d)(I); 38-12-402(1), (2)(a).
- Parent and named clause rows in `lease-clause-library/lease-clauses.csv` (VERIFIED): `edu-no-utility-transfer-cutoff-rule-co`, `utility-transfer-reimbursement-co`, `edu-maintenance-duty-shift-co`, `edu-no-recycling-notice-rule-co`, `edu-municipal-utility-lien-co`, `edu-nuisance-co`, `edu-rent-control-co`, `snow-removal`, `landscaping-irrigation`, `guest-policy`, `no-disturbance`, `parking-vehicle-rules`, `pet-policy`, `smoking-policy`; and the 38-12-402 sentences in the VERIFIED local rows (`edu-chronic-nuisance-greeley`, `edu-crime-property-wheat-ridge`, `edu-noise-disorderly-premises-pueblo`).
- **Quote check:** my own script (`python3 -I`, CSV and capture as arguments, whitespace and curly quotes normalized) pulled all 41 double-quoted passages from the 16 titles and bodies and found 41 of 41 in the capture. Planted negatives ("imposed upon a tenant by this Title", "to a height of more than nine inches") were reported missing; a planted true quote was found. After applying every replacement below to a copy: each old text occurs exactly once in its field and in no other field of the row, and all 41 quotes still match. No replacement adds a quoted passage.
- **Citation check:** a second script compared every section number and C.R.S. cite in each body with that row's citation lines (ranges expanded). Gaps: C.R.S. 13-10-113 in 12 rows, 1.01.010 in three, 16.44.010 in one, 1.12.010 in one; fixes below.

**Result: 0 serious, 6 minor (five body fixes, one citation-only), 10 OK (eight of them need a citation addition only); five citation-column edits and 12 new citation lines.**

## Round 1's edits, re-read

All hold.
- **Smoking, 15-foot entryway:** 25-14-203(7) lets the local authority set the radius, "at least twenty-five feet unless section 25-14-207 (2)(a)(II)(B) or (2)(a)(II)(C) applies"; 207(2)(a)(II)(B) keeps valid, and "must be given effect", a local radius under 25 feet adopted before January 1, 2019. Loveland's 7.40.020 "Entryway" (15-foot radius) carries only "Ord. 5839 § 2, 2013" in its history, and 7.40.030(A)(29) reaches the entryways of the buildings in (A)(16), which include multiple-unit residential facilities. So 15 feet is the measure under state law too, and vaping stays covered by the state act (203(16); 207(2)(a)(I) bars a less stringent local rule apart from the radius). The new 25-14-207 citation line is right.
- **Owner stays liable, trash:** matches 38-12-505(1)(b)(IX)/38-12-506 as the parent rows state them; 16.04.100 contemplates an owner-occupant agreement on "refuse containers and collection", and the row now says that agreement doesn't move the state duty except by the single-family route. Right.
- **Utility shut-off notices:** 13.02.070 mails the notice of intent to the customer "at the address carried on the records" and posts the notice of termination "on the premises" or mails it to the billing address "and to the service address, if different". "If you hold it, the termination notice may only be posted at the rental" is right. The added pointer (102.2 as amended: no owner "shall ... cause" a required utility to be shut off for an occupied dwelling) is faithful. One ambiguity in the same bullet, below.
- **Contractor homeowner exemption:** 15.04.200(C)(4)(b) needs both "the owner's primary residence" and "intended for the owner's personal use"; whether a rented part of the owner's home keeps the exemption is a real gap only courts could settle, and the cautious course is safe under either reading. The C.R.S. 12-115-116(2), (4), (6) and 12-155-118(2), (6) cites match the statute.
- **Snow, civil liability:** 12.24.030(C) ties liability to failure to comply with "Subsection B" (the reasonable-action duty for a walk abutting the property and a street); stating it as the code's rule, with how it meets Colorado's injury-claim law "for the courts" and a course safe under any reading, is right. The posting condition now matches 12.24.035.
- The other round 1 edits (burning exception, natural-area condition, dangerous limbs, "residential", airtight containers, abatement-plan condition, clause names, vehicle cover, living-in-vehicles last sentence, animal defenses and fee waiver) match their sections. One left a garbled phrase in the weeds row (below).

## Checks across the rows

- **Penalties:** 1.12.010(A) and (C) are stated alike in every row (fine "consistent with C.R.S. § 13-10-113", up to 364 days, both, costs, $15 surcharge, each day a separate offense); 13-10-113(1)(a), (b): $2,650 adjusted each January 1. Routes: Title 16 by 16.04.080 and 16.44.040(B); Title 15 by 15.04.230(B); 13.02.130(D) adds the $500 minimum; 7.40.060(C) has its own $200/$300/$500, (D) sends 7.40.045 to 1.12.010. None borrowed.
- **Who is responsible:** 16.04.040 "Owner", 16.04.100, 6.04.010 "Owner", 7.16.250(B) (certified notice to "the owner of the property"), 16.44.050(A) (Notice and Order of Abatement to "the owner or agent"), 12.24.035 (owner, tenant or agent) all carried correctly.
- **Local only adds:** no row says a state row is untrue; the 31-15-401(1)(c) home-rule sentence is "for the courts" with a safe course, as in the VERIFIED Greeley and Fort Collins rows.
- **Form:** a script scan of titles and bodies for process words (Chrome, capture, Municode, saved, row, research, lead, Claude, Taylor, citation, SOP, rule numbers, checker, statuses, corpus, "this entry") found none. The only "ask the City Manager" phrases are the code's 20-day assessment petitions, not questions to the city.

## Rows

### edu-property-maintenance-code-loveland: OK (citation line only)
15.12.010 (quoted exactly), 15.12.020(B), (K), (M), (O), (P), (Q), 15.04.060, .070, .080, .110, .210(A), (B), .220(A), .230(B), 1.08.010, 16.04.050, 16.04.100 and 16.44.010 all faithful. The body states C.R.S. 13-10-113's figure; new citation line below.

### edu-owner-stays-liable-loveland: OK (citation line only)
16.04.100 quoted exactly; 16.04.040, 16.12.020(A), 16.12.070(A) faithful. New 13-10-113 line below.

### edu-contractor-license-loveland: OK (citation line only)
15.04.200(B)(2), (C)(1) to (4), (D) to (G), 15.04.190(B), (E), 15.04.090, 15.04.230(A) and the state paragraph faithful. New 13-10-113 line below.

### edu-trash-refuse-loveland: MINOR (stacking exception dropped)
16.12.020(A) says "All refuse shall be stored on the premises in refuse containers" but goes on: "Any refuse or rubbish which by its nature is incapable of being stored in refuse containers may be neatly stacked or stored." The bullet drops that exception. Everything else (16.12.020(B), 16.12.070(A) to (C), 16.04.040, 16.08.030/040, 16.12.040, 16.12.080, 7.36.010, 7.16.030(B)(3), 16.44.010, 16.44.020(A), (C), 16.12.050, 16.44.050, the state paragraph) faithful.

Replace (edu-trash-refuse-loveland, bodyText):
> All refuse must be stored in refuse containers, enough of them

with:
> All refuse must be stored in refuse containers (refuse or rubbish that by its nature can't be stored in a container may be neatly stacked or stored instead), enough of them

New 13-10-113 line below.

### edu-trash-fee-lien-loveland: OK
7.16.220 quoted exactly; 7.16.020, 7.16.230(B), 7.16.240(A), 7.16.250(A) to (D), 7.16.260 faithful.

### edu-utility-accounts-loveland: MINOR (which notice the eight days run before)
13.02.070: the notice of intent is mailed "not less than eight days prior to the issuance of any notice of termination". In "All service is cut off ..., but not before 8:00 a.m. on the eighth day after a written notice of termination is posted ..., and a notice of intent goes out at least eight days before that", "that" can be read as the cut-off, which would shorten the landlord's warning to eight days in all. Name the notice.

Replace (edu-utility-accounts-loveland, bodyText):
> and a notice of intent goes out at least eight days before that;

with:
> and a written notice of intent to disconnect must be mailed at least eight days before the notice of termination is issued;

### edu-weeds-trees-loveland: MINOR (garbled "Property" sentence)
Round 1's replacement left "the area to the center of an abutting alley recorded easements, and the sidewalk", which drops the separator between two items. 16.04.040 "Property" 2: "the area to the center of an alley abutting the lot or tract of land, if any, all easements of record, and the sidewalk, curb, gutter and parking areas of any street abutting such lot". 16.32.020(A) to (D), 16.28.020 to 16.28.040, 16.44.010, 16.44.020(D), (H), (I), 16.44.050, 16.44.060 otherwise faithful.

Replace (edu-weeds-trees-loveland, bodyText):
> the area to the center of an abutting alley recorded easements, and the sidewalk

with:
> the area to the center of an abutting alley, all recorded easements, and the sidewalk

New 13-10-113 line below.

### edu-nuisances-outdoor-storage-graffiti-loveland: OK (citation edits only)
16.04.050 (quoted exactly), 16.04.040 "Public nuisance", 16.36.020(A) to (D), 16.16.020(C) (quoted exactly), 16.08.030/040, 7.28.040, 16.04.090 (quoted exactly), 16.04.100, 16.44.010, 16.44.020, 16.44.050, 16.44.060, 1.32.040, 16.04.060, 16.04.080 and the 31-15-401(1)(c) paragraph faithful. The body cites 1.01.010 (the Charter) with no citation line; edit below, and a new 13-10-113 line.

### edu-chronic-nuisance-loveland: MINOR (38-12-402(1) stated wider than it reads)
16.04.040 definitions, 16.40.010(A) (quoted exactly), (B), (C)(2), (3), (D)(1), (2), (E), (F), 1.32.040 faithful. 38-12-402(1) bars a lease provision authorizing termination, a penalty or adverse action for such calls, and any lease waiver of the right to call; "its bar on penalizing a tenant for calling" reads as a general bar, and the waiver half is missing. The VERIFIED Greeley, Wheat Ridge and Pueblo rows state it as a bar on lease terms with the waiver; match them.

Replace (edu-chronic-nuisance-loveland, bodyText):
> including its bar on penalizing a tenant for calling the police or for emergency help in a situation involving domestic violence, domestic abuse, unlawful sexual behavior or stalking (C.R.S. 38-12-402(1)).

with:
> including its bar on lease terms that penalize a tenant for calling the police or for emergency help in a situation involving domestic violence, domestic abuse, unlawful sexual behavior or stalking, and on any lease waiver of the right to call (C.R.S. 38-12-402(1)).

Citation edit (1.01.010) and a new 13-10-113 line below.

### edu-unlawful-vehicles-loveland: MINOR (citation only: 16.44.010)
16.04.040 "Unlawful vehicle", 16.20.020 and (A) to (C), 16.04.100, 16.44.020(G), 16.44.050 faithful. The body cites 16.44.010 (the Notice and Order to Abate paragraph), which no citation line lists; edit below, and a new 13-10-113 line.

### edu-living-in-vehicles-tents-loveland: OK (citation line only)
16.24.020 quoted exactly; 16.24.010, 16.04.040 definitions, 1.04.040, 16.44.010, 16.44.020(J) faithful; the "for the courts" sentence and course stand. New 13-10-113 line below.

### edu-noise-loveland: OK (citation edits only)
7.32.010(A) to (C) and 7.32.020 quoted exactly; 7.32.040 table and proviso, 7.32.060(A), (F), 7.32.070, 9.28.010, 6.20.020 faithful. No "for the courts" sentence is needed: 7.32.010(C) names premises "owned or possessed by such person or under such person's control", "knowingly" is the element, and the course (act in writing once you know) is safe. The body cites 1.01.010; edit below, and a new 13-10-113 line.

### edu-animals-loveland: MINOR (guide and service dog exemption from pick-up rule dropped)
6.20.050(C): "Any person who is blind ... and uses a guide dog, or any person using a certified service dog shall be exempt from the provisions of this section." The bullet says feces must be picked up "on private property too" with no exemption; for a landlord with a tenant who uses an assistance animal the exemption matters. 6.28.010 and 6.04.010 quoted exactly; 6.08.010 to 6.08.050, 6.12.010, 6.20.010, 6.20.020, 6.20.040, 6.28.020, 6.28.040 otherwise faithful.

Replace (edu-animals-loveland, bodyText):
> Feces must be picked up immediately, on private property too (section 6.20.050).

with:
> Feces must be picked up immediately, on private property too; a blind person using a guide dog and a person using a certified service dog are exempt (section 6.20.050).

New 13-10-113 line below.

### edu-smoking-common-areas-loveland: OK (citation edit only)
7.40.030(A)(16), 7.40.060(A) and 7.40.010's last sentence quoted exactly; 7.40.020, 7.40.040(A)(1), 7.40.045, 7.40.050(A), 7.40.060(C), (D), 9.41.010, 9.41.020(D) and the state paragraph faithful (see above). The body cites 1.12.010 ("see 1.12.010"), which no line lists; edit below.

### edu-sidewalk-snow-loveland: OK (citation line only)
12.24.030(A), (C) quoted exactly; (B), 12.24.035, 12.24.037 faithful; the snow-clause paragraph matches `snow-removal`. New 13-10-113 line below.

### edu-affordable-housing-deed-restriction-loveland: OK
17.04.040(A)(3)(b), (B)(2)(a) and 17.04.080's "and has not been rented" quoted exactly; 17.03.01.04(B), 17.04.030, 17.04.040(A)(4)(b), (B)(3)(b), 17.04.060, 17.05.010 "Affordable" and the C.R.S. 38-12-301(2) sentence faithful.

## CITATIONS

Replace (citations-local-CO.csv, `edu-unlawful-vehicles-loveland` §§ 16.04.040 (Unlawful vehicle) line, citation):
> 16.04.100, 16.44.020(G), 16.44.050; 1.12.010

with:
> 16.04.100, 16.44.010, 16.44.020(G), 16.44.050; 1.12.010

Replace (citations-local-CO.csv, `edu-nuisances-outdoor-storage-graffiti-loveland` §§ 16.44.010 to 16.44.060 line, citation):
> 16.44.010 to 16.44.060; 1.32.040; 1.12.010 (notice, deadlines, city abatement and lien, review, penalty)

with:
> 16.44.010 to 16.44.060; 1.32.040; 1.12.010; 1.01.010 (notice, deadlines, city abatement and lien, review, penalty; code enacted under the City Charter)

Replace (citations-local-CO.csv, `edu-chronic-nuisance-loveland` §§ 16.04.050, 16.44.010 line, citation):
> 1.32.010 to 1.32.070; 1.12.010 (notice and order, appeals, penalty)

with:
> 1.32.010 to 1.32.070; 1.12.010; 1.01.010 (notice and order, appeals, penalty; code enacted under the City Charter)

Replace (citations-local-CO.csv, `edu-noise-loveland` §§ 9.28.010 line, citation):
> 9.28.010, 6.20.020, 1.04.040, 1.12.010 (disturbing the peace; animal noise; permitting; penalty)

with:
> 9.28.010, 6.20.020, 1.04.040, 1.12.010, 1.01.010 (disturbing the peace; animal noise; permitting; penalty; code enacted under the City Charter)

Replace (citations-local-CO.csv, `edu-smoking-common-areas-loveland` §§ 9.41.010, 9.41.020 line, citation):
> 9.41.010, 9.41.020 (public place includes common areas; open and public marijuana use)

with:
> 9.41.010, 9.41.020; 1.12.010 (public place includes common areas; open and public marijuana use; general penalty)

New citation lines (12; every row whose body states C.R.S. 13-10-113's $2,650 figure; each checked as a valid 10-column CSV line):
```
edu-property-maintenance-code-loveland,LANDLORD_EDUCATION,0846465,"C.R.S. § 13-10-113(1)(a), (b) (municipal court fines: up to $2,650, adjusted for inflation each January 1; up to 364 days)",READ,NEEDS_REVIEW,,2026-12-05,,Read whole 2026-12-05 in the 2026 C.R.S. title 13 text (round 2 checker); the cap Loveland Municipal Code 1.12.010(A) refers to.
edu-owner-stays-liable-loveland,LANDLORD_EDUCATION,0846465,"C.R.S. § 13-10-113(1)(a), (b) (municipal court fines: up to $2,650, adjusted for inflation each January 1; up to 364 days)",READ,NEEDS_REVIEW,,2026-12-05,,Read whole 2026-12-05 in the 2026 C.R.S. title 13 text (round 2 checker); the cap Loveland Municipal Code 1.12.010(A) refers to.
edu-contractor-license-loveland,LANDLORD_EDUCATION,0846465,"C.R.S. § 13-10-113(1)(a), (b) (municipal court fines: up to $2,650, adjusted for inflation each January 1; up to 364 days)",READ,NEEDS_REVIEW,,2026-12-05,,Read whole 2026-12-05 in the 2026 C.R.S. title 13 text (round 2 checker); the cap Loveland Municipal Code 1.12.010(A) refers to.
edu-trash-refuse-loveland,LANDLORD_EDUCATION,0846465,"C.R.S. § 13-10-113(1)(a), (b) (municipal court fines: up to $2,650, adjusted for inflation each January 1; up to 364 days)",READ,NEEDS_REVIEW,,2026-12-05,,Read whole 2026-12-05 in the 2026 C.R.S. title 13 text (round 2 checker); the cap Loveland Municipal Code 1.12.010(A) refers to.
edu-weeds-trees-loveland,LANDLORD_EDUCATION,0846465,"C.R.S. § 13-10-113(1)(a), (b) (municipal court fines: up to $2,650, adjusted for inflation each January 1; up to 364 days)",READ,NEEDS_REVIEW,,2026-12-05,,Read whole 2026-12-05 in the 2026 C.R.S. title 13 text (round 2 checker); the cap Loveland Municipal Code 1.12.010(A) refers to.
edu-nuisances-outdoor-storage-graffiti-loveland,LANDLORD_EDUCATION,0846465,"C.R.S. § 13-10-113(1)(a), (b) (municipal court fines: up to $2,650, adjusted for inflation each January 1; up to 364 days)",READ,NEEDS_REVIEW,,2026-12-05,,Read whole 2026-12-05 in the 2026 C.R.S. title 13 text (round 2 checker); the cap Loveland Municipal Code 1.12.010(A) refers to.
edu-chronic-nuisance-loveland,LANDLORD_EDUCATION,0846465,"C.R.S. § 13-10-113(1)(a), (b) (municipal court fines: up to $2,650, adjusted for inflation each January 1; up to 364 days)",READ,NEEDS_REVIEW,,2026-12-05,,Read whole 2026-12-05 in the 2026 C.R.S. title 13 text (round 2 checker); the cap Loveland Municipal Code 1.12.010(A) refers to.
edu-unlawful-vehicles-loveland,LANDLORD_EDUCATION,0846465,"C.R.S. § 13-10-113(1)(a), (b) (municipal court fines: up to $2,650, adjusted for inflation each January 1; up to 364 days)",READ,NEEDS_REVIEW,,2026-12-05,,Read whole 2026-12-05 in the 2026 C.R.S. title 13 text (round 2 checker); the cap Loveland Municipal Code 1.12.010(A) refers to.
edu-living-in-vehicles-tents-loveland,LANDLORD_EDUCATION,0846465,"C.R.S. § 13-10-113(1)(a), (b) (municipal court fines: up to $2,650, adjusted for inflation each January 1; up to 364 days)",READ,NEEDS_REVIEW,,2026-12-05,,Read whole 2026-12-05 in the 2026 C.R.S. title 13 text (round 2 checker); the cap Loveland Municipal Code 1.12.010(A) refers to.
edu-noise-loveland,LANDLORD_EDUCATION,0846465,"C.R.S. § 13-10-113(1)(a), (b) (municipal court fines: up to $2,650, adjusted for inflation each January 1; up to 364 days)",READ,NEEDS_REVIEW,,2026-12-05,,Read whole 2026-12-05 in the 2026 C.R.S. title 13 text (round 2 checker); the cap Loveland Municipal Code 1.12.010(A) refers to.
edu-animals-loveland,LANDLORD_EDUCATION,0846465,"C.R.S. § 13-10-113(1)(a), (b) (municipal court fines: up to $2,650, adjusted for inflation each January 1; up to 364 days)",READ,NEEDS_REVIEW,,2026-12-05,,Read whole 2026-12-05 in the 2026 C.R.S. title 13 text (round 2 checker); the cap Loveland Municipal Code 1.12.010(A) refers to.
edu-sidewalk-snow-loveland,LANDLORD_EDUCATION,0846465,"C.R.S. § 13-10-113(1)(a), (b) (municipal court fines: up to $2,650, adjusted for inflation each January 1; up to 364 days)",READ,NEEDS_REVIEW,,2026-12-05,,Read whole 2026-12-05 in the 2026 C.R.S. title 13 text (round 2 checker); the cap Loveland Municipal Code 1.12.010(A) refers to.
```

All other lines checked: every section cited exists under that number, the ranges cover the sections the bodies cite, and every line is READ / NEEDS_REVIEW, last checked 2026-12-05. A third round (the last) is pending, then rule 80 reads and the place spot-check.
