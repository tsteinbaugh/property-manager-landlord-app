# Independent check, round 2 (SOP rule 80): 7 El Paso County rows, 2026-12-05

Checker: a fresh agent that drafted none of the rows and did not do round 1. Read only: no CSV edits, nothing fetched, no git. Sources, all from disk:
- El Paso County Land Development Code, Municode publication text (`~/local-corpus-build/CO/el-paso-county/code-2026-12-03/land-development-code.txt`): 1.15 (Accessory Living Quarters, Boarding and Rooming House, Family, Notice of Violation, Recreation Camp, Recreational Vehicle, Recreational Vehicle Park, Tiny House); 4.2.2(B)(2); 4.2.5(A); 5.1.2; 5.1.3; 5.2.1(H)(3) and (I) (CD5:7); 5.2.17(C)(2); 5.2.22 (printed 5.2.21); 5.2.36 (printed 5.2.33); 5.2.53-5.2.55 (printed 5.2.50-5.2.52) to the cut-off; 5.3.4(A)-(E); 11.2, 11.3.1, 11.3.2 whole; Table 5-1 notes 1-9, the header and the Boarding House, Dwelling Two-Family, Mobile Home Post-1976, Recreation Camp, Temporary Housing and Tiny House lines (Boarding House by column: A in RM-12, RM-30, CS, M; S in CC, CR, C-1, C-2, as the row says). Recreation Camp maps to PDF p. 72, the page the RV row's 1.15 citation line names.
- Transcripts of Ordinances 18-01, 18-02, 18-03 (`municode-chrome-2026-12-05/`), read whole, bracketed text treated as summary only; README.txt.
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`), read whole: 16-2-201; 29-20-111; 29-35-402; 29-35-403; 30-15-401(1)(a)(I), (I.5), (1)(q), (2)(a)-(d)(IV) and the HB 26-1239 source note ((2)(d) added, effective August 12, 2026); 30-15-402 and 402.5; 30-28-124(1)-(3)(b) with its source note; 31-15-402. Census files (`_state/census/b25003.dat`, `st08_co_place2020.txt`).
- Parent rows in `lease-clause-library/lease-clauses.csv`: `landscaping-irrigation`, `edu-nuisance-co`, `edu-no-sex-offender-occupancy-rule-co`, `edu-no-single-family-zone-lease-limit-rule-co`, `permitted-occupants` read; the library clauses the bodies name (`landscaping-irrigation`, `tenant-maintenance`: "regularly dispose of garbage and waste") say what the rows say.
- **Quote check:** my own script (`python3 -I`, paths as arguments, case, punctuation, whitespace and line-break hyphens normalized, bracketed transcript text stripped) pulled all 25 double-quoted passages from the 7 bodies and found 25 of 25 in the LDC text, the transcripts' non-bracketed text or C.R.S. titles 16, 29, 30, 31. Eight planted negatives (among them "materially dilapidated and used by the owner", "during the time that a mortgage is being foreclosed upon", "or used for short-term rental purposes", "attractive nuisances" (bracket-only)) were all reported missing. With every replacement below applied to a copy, the 25 still match; each old text was checked by script to occur exactly once in its row and field; the source wording my replacements rely on ("ordinarily grows without cultivation", "to the detriment of public health or safety", "The owner shall be notified", "subjects adjoining property owners to danger of damage") was found and two planted near misses were not.

**Round 1 applied:** all 25 replacements are in place (new text present once; old text gone, except where the new text keeps the old and adds to it), the citation edit (Recreation Camp in the RV row's 1.15 line) and the new LEAD line for Res. 26-372 are in `citations-local-CO.csv`, checked by script against round 1's report.

**Result: 0 serious, 5 minor findings (weeds, unsafe buildings, boarding house, registered offenders, accessory dwelling), 2 rows OK (rubbish, RVs); no citation change. Counts by row: OK 2 / MINOR 5 / SERIOUS 0.**

- **Round 1's changes, re-read:**
  - *The meanwhile course* ("the cautious course is to correct a violation within the time the county's notice gives") in the three ordinance rows: right. 30-15-401(2)(d)(I)-(II) turn on written notice and a failure "to abate the violations described in the notice", so acting within the notice's time is the step that avoids any (2)(d) penalty under either reading.
  - *Court costs:* 16-2-201(3): "customary court costs may be assessed against him in addition to the fine"; "may be added" matches. 16-2-201(1) now opens "When a person is arrested for a civil infraction", which fits the civil infraction under amended 30-15-402(1), whose penalty-assessment sentence ("If authorized by the county ordinance") the ordinances' 8.4/9.4 satisfy.
  - *"Otherwise it is final" dropped* from the rubbish and unsafe rows: right; only 18-01's 6.5.2 says it in full, and the weeds row keeps it.
  - *4.9(2)'s dilapidation condition:* the securing-only (11.1) and no-prosecution (9.1) sentences now carry it; both match 18-03's text ("deemed unsafe only through application of Section 4.9 (2)(c)"). One wording slip remains in 4.9(2)(b) (finding 2).
  - *ADU row:* 403(3)(g) is stated correctly ("Enacting or applying a local law concerning the short-term rental of an accessory dwelling unit or any other dwelling on the same lot"); 402(18)(d) sits under "may not" with "whichever is greater"; (9), (21)(b), 403(1), (2)(a)-(c), (3)(c), (4) stated correctly. The population sentence states the test without saying any place meets it: sound. A notes figure was off (finding 5).
  - *Recreation Camp:* 1.15: temporary occupancy "not to exceed 30 consecutive days or a total of 90 days in one calendar year" and "would include land uses commonly considered as campgrounds"; Table 5-1 lists it S. "A campground approved as a recreation camp" matches.
  - *"Once recorded":* 30-28-124(1)(f) ("is, as of recording, a lien") and 30-15-401(2)(d)(II) (the same words); (2)(c)'s abatement lien "plus ten percent": all correct.
- **Each title's own penalty section:** LDC rows: 11.3.2(D) remedies "pursuant to state statute" with 30-28-124 as amended (no misdemeanor; (1)(b)(I) and (III) deleted). Ordinance rows: 18-01 and 18-02 section 8, 18-03 section 9, with 30-15-402(1) as amended making the "class 2 petty offense" a civil infraction of up to $1,000; the rows give the ordinance's words first and then the statute, without calling the ordinance void. Surcharge $10 (402(2)(a)). No row gives jail.
- **Definitions on both sides:** ordinance "owner" includes the occupant in 18-01 and 18-02, not in 18-03 (4.7); 30-15-401(2)(d) and the warrant subsections say "property owner", and the rows use "property owner" for (2)(d); 30-15-402(1) "any person"; LDC notice "to the owner or tenant" (1.15) and mailed to the "alleged violator" (11.3.2(A)); 30-28-124 "Any person, firm, or corporation". 30-15-401(1)(q)'s "subjects adjoining property to danger of damage" and 18-03's "subjects adjoining property owners to danger of damage" both carry "danger" (finding 2).
- **Exceptions kept:** 2.5 acres residential, agricultural land, foreclosure (18-01); industrial tracts of 10+ acres, agricultural land, used tires (18-02); mined land and surface coal mining land, the 4.9(2)(c) limits (18-03); 5.1.2's A-35 and commercial/industrial exceptions and special use or variance approvals; 5.2.1(I)'s "unless otherwise allowed within the applicable zoning district"; 5.2.53's "where the zoning allows", extension and active-permit rule; 4.2.2(B)(2)'s 5 percent and one-year permit; 5.2.17(C)(2)'s related and foster-care exception. Two dropped qualifiers in 18-01's weeds definition (finding 1).
- **Local and state rows:** no row says a local rule makes a state row untrue; the boarding row's family-cap sentence has the state rule control the local one (as the VERIFIED Mesa County row); the registrant flag stays a notes-only proposal. The ADU row's "Elsewhere ... the county's rules above control" follows from 403(4) and 402(21)(b), not from a local rule overriding the state.
- **Landlord-facing text:** a script scan of titles and bodies for process and research words (Chrome, transcript, Municode, row, research, lead, PDF, Supp., unread, Claude, Taylor, citation, SOP, checker, round, printed, page, publication, drafting) found only "issue citations" (the ordinances' own sense). No title names the place. No row sends the landlord to an office with questions; the ADU row's cautious course ("get the county's approval in writing before renting one") is an approval, not a question.
- **Leads (no row change):** Security-Widefield's 2020 decennial count (not on disk; ACS place-level households 13,439, so it may fall either side of 40,000) and PPACG's MPO status, for the ADU row's test; Res. 26-372 and 26-202 from the county's own records (LEAD line in place).

## FINDINGS

### 1. edu-weeds-brush-el-paso-county: MINOR (two qualifiers in the weeds definition dropped; the hearing notice attributed to the Board)

18-01 section 4: Weeds and Brush is a plant that "a. ordinarily grows without cultivation", and the sight-line extension covers vegetation that impedes traffic or sight vision along public access ways "to the detriment of public health or safety". The body drops "ordinarily" and the detriment condition, which widens the rule. 7.2: "The owner shall be notified of the date, time, and place of the hearing via first class mail ... no less than five (5) calendar days prior to the hearing": the code doesn't say the Board gives the notice (7.1 has the Director place the matter on the agenda).

### 2. edu-unsafe-buildings-el-paso-county: MINOR (4.9(2)(b) stated as exposure to damage, not to danger of damage)

18-03 4.9(2)(b): "which condition subjects adjoining property owners to danger of damage by storm, soil erosion, or rodent infestation" (30-15-401(1)(q)(I) has the same "danger of damage"). The body's "exposes adjoining owners to damage by storm" drops "danger of", which reads as requiring actual damage.

### 3. edu-boarding-house-household-el-paso-county: MINOR (the cautious course's "it" can be read as the statute)

"Whether the statute also reaches the boarding house count, which leaves out the operator's immediate family, is for the courts; the cautious course is to follow it." The nearest noun is "the statute", which would point the landlord the wrong way; the intended course (the drafting log: "The registrant limit and the boarding house count: for the courts, cautious course to follow them") is to follow the count.

### 4. edu-registered-offenders-el-paso-county: MINOR (same ambiguity)

"This rule turns on whether a registrant is related, and whether the statute reaches it is for the courts; the cautious course is to follow it in a home shared by unrelated people." Less likely to mislead than finding 3, but "follow the rule" removes the doubt.

### 5. edu-accessory-dwelling-el-paso-county: MINOR (the lead-in overstates; a notes figure)

"So guest quarters can't be rented out:" is followed by bullets that allow a rented structure as a second dwelling by variance of use, in A-35 (5.2.22), or where the district otherwise allows it (5.2.1(I): "unless otherwise allowed within the applicable zoning district"; 5.1.2). The lead-in should say they can't be rented as guest quarters. Notes: round 1's "about 7,089 households" for Cimarron Hills is the county-subdivision part; the place-level line (`1600000US0814587`) is 7,098, which the notes give earlier; the 5.6-per-household conclusion holds (40,000 / 7,098 = 5.64).

## OK rows (text checked; no change)

### edu-rubbish-el-paso-county
Every sentence checked against 18-02 sections 3-12 and the statutes: scope (3.1-3.3, 4 County "including public and state lands"), the Rubbish definition with the used-tire exception, 5, 6.1, 6.2 and 6.4-6.5.2 (summaries carry the 14 days, the less-time rule and the 10-day written appeal at no cost), 6.3, 9, 10.2-10.3 (10 percent; 30 days; tax-sale laws), 12.1-12.5 (impound on court order, salvage value, storage fees, 60 days, the four release conditions), penalties (8.1-8.4, 8.6). The trash receptacle pointer matches `edu-no-recycling-notice-rule-co`; the 31-15-402 sentence matches the statute's "If a municipality serves".

### edu-rvs-temporary-housing-el-paso-county
1.15 definitions (RV, RV Park, Recreation Camp, Tiny House), 4.2.2(B)(2), 4.2.5(A), 5.2.53 (12 months, renewal or extension, removal at the earlier of the period's end or completion, RV or tiny house only with an active building permit), 5.2.54, 5.2.55(B)-(D), 5.2.36, Table 5-1 lines; the LDC penalty paragraph as in the other LDC rows. The manufactured-home-park line uses the library's wording.

## REPLACEMENTS

Replace (edu-weeds-brush-el-paso-county, bodyText):
> A plant that grows without cultivation,

with:
> A plant that ordinarily grows without cultivation,

Replace (edu-weeds-brush-el-paso-county, bodyText):
> any vegetation that blocks or obscures traffic or sight lines along public access ways (section 4, Weeds and Brush)

with:
> any vegetation that blocks or obscures traffic or sight lines along public access ways to the detriment of public health or safety (section 4, Weeds and Brush)

Replace (edu-weeds-brush-el-paso-county, bodyText):
> The Board gives at least 5 days' mailed notice of the hearing and may overturn or affirm the determination

with:
> You get at least 5 days' mailed notice of the hearing, and the Board may overturn or affirm the determination

Replace (edu-weeds-brush-el-paso-county, notes):
> the (2)(d) 'for the courts' sentence now gives the cautious course. C.R.S. 30-15-401(2)(d)

with:
> the (2)(d) 'for the courts' sentence now gives the cautious course. Round 2 (checker, 2026-12-05): the weeds and brush definition (4) keeps 'ordinarily grows without cultivation' and the sight-line clause's 'to the detriment of public health or safety'; 7.2's hearing notice is in the passive ('The owner shall be notified'), so the body no longer says the Board gives it. C.R.S. 30-15-401(2)(d)

Replace (edu-unsafe-buildings-el-paso-county, bodyText):
> exposes adjoining owners to damage by storm

with:
> exposes adjoining property owners to danger of damage by storm

Replace (edu-unsafe-buildings-el-paso-county, notes):
> 'otherwise it is final' removed, as the summary doesn't carry it).

with:
> 'otherwise it is final' removed, as the summary doesn't carry it; round 2, checker, 2026-12-05: 4.9(2)(b) is 'subjects adjoining property owners to danger of damage', so the body says 'danger of damage').

Replace (edu-boarding-house-household-el-paso-county, bodyText):
> is for the courts; the cautious course is to follow it.

with:
> is for the courts; the cautious course is to follow the count.

Replace (edu-boarding-house-household-el-paso-county, notes):
> the five-cap sentence follows the VERIFIED Mesa County household row.

with:
> the five-cap sentence follows the VERIFIED Mesa County household row. Round 2 (checker, 2026-12-05): 'the cautious course is to follow it' could be read as following the statute; now 'follow the count'.

Replace (edu-registered-offenders-el-paso-county, bodyText):
> the cautious course is to follow it in a home shared by unrelated people.

with:
> the cautious course is to follow the rule in a home shared by unrelated people.

Replace (edu-registered-offenders-el-paso-county, notes):
> (abatement costs plus ten percent). The Dwelling definitions

with:
> (abatement costs plus ten percent). Round 2 (checker, 2026-12-05): 'follow it' now 'follow the rule' (the antecedent could be read as the statute). The Dwelling definitions

Replace (edu-accessory-dwelling-el-paso-county, bodyText):
> So guest quarters can't be rented out:

with:
> So guest quarters can't be rented out as guest quarters:

Replace (edu-accessory-dwelling-el-paso-county, notes):
> ACS B25003 shows about 7,089 households,

with:
> ACS B25003 shows about 7,098 households at the place level (7,089 in its county-subdivision part),

Replace (edu-accessory-dwelling-el-paso-county, notes):
> Security-Widefield (about 13,411 to 13,439 households) is the only one near the threshold.

with:
> Security-Widefield (about 13,411 to 13,439 households) is the only one near the threshold. Round 2 (checker, 2026-12-05): 'can't be rented out' now 'can't be rented out as guest quarters', since the bullets that follow allow a rented second dwelling by variance of use, in A-35, or where the district otherwise allows it (5.2.1(I), 5.1.2).

## CITATIONS

No change. Every body citation has its line in `citations-local-CO.csv` (including the Recreation Camp edit and the Res. 26-372 LEAD line from round 1); no new source is cited by the replacements above.

## For round 3

Re-read findings 1-5 as applied; the Security-Widefield count and Res. 26-372 stay leads.
