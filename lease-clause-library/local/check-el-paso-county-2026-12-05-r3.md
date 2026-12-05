# Independent check, round 3 (SOP rule 80, the last): 7 El Paso County rows, 2026-12-05

Checker: a fresh agent that drafted none of the rows and did neither round 1 nor round 2. Read only: no CSV edits, nothing fetched, no git. Sources, all from disk:
- El Paso County Land Development Code, Municode publication text (`~/local-corpus-build/CO/el-paso-county/code-2026-12-03/land-development-code.txt`): 1.15 (Accessory Living Quarters, Boarding and Rooming House, Family (both pages), Notice of Violation, Recreation Camp, Recreational Vehicle, Recreational Vehicle Park, RV Park Unit, Temporary Housing, Temporary Occupancy, Tiny House); 4.2.2(B)(2); 4.2.5(A); 5.1.2; 5.1.3; 5.2.1(H)(3) and (I); 5.2.17(C)(2); 5.2.22 (printed 5.2.21); 5.2.36 (printed 5.2.33); 5.2.53-5.2.55 (printed 5.2.50-5.2.52) to the cut-off; 5.3.4(A)-(H); 11.3.1 and 11.3.2(A)-(D)(3); Table 5-1 notes 1-9 and the Boarding House and Dwelling, Two-Family lines.
- Transcripts of Ordinances 18-01, 18-02, 18-03 and README.txt (`municode-chrome-2026-12-05/`), read whole; bracketed text treated as summary only.
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`), read whole: 16-2-201; 29-20-111; 29-35-402; 29-35-403; 30-15-401(1)(a)(I), (I.5), (1)(q)(I)-(III), (2)(a)-(d)(IV); 30-15-402 with its source note (L. 2026, HB 26-1239, (1) amended, effective August 12); 30-28-124(1)-(3)(e); 31-15-402.
- Parent rows in `lease-clause-library/lease-clauses.csv`: `landscaping-irrigation`, `permitted-occupants`, `edu-accessory-dwelling-unit-co`, `edu-no-sex-offender-occupancy-rule-co`, `edu-no-single-family-zone-lease-limit-rule-co`, `edu-habitability-operational-duties-co`. Rounds 1 and 2, the decision log's El Paso County sections, the 7 rows' notes and their 41 citation lines plus the Res. 26-372 LEAD line.
- **Quote check:** my own script (`python3 -I`, paths as arguments; case, punctuation, whitespace and line-end hyphens normalized; bracketed transcript text stripped) pulled every double-quoted passage of 8 or more characters from the 7 bodies (22) and found 22 of 22 in the LDC text, the transcripts' non-bracketed text or C.R.S. titles 16, 29, 30, 31. Eight planted negatives ("may be occupied only by non-paying guests ...", "more than 2 persons required to register", "subjects adjoining property owners to damage by storm", "grows without cultivation; is not grown", "during the time that a mortgage is being foreclosed upon", "... committed by the same person", "The civil penalty may be in accordance with the county ordinance", "used for short-term rental purposes") were all reported missing. Every old text below was checked by script to occur exactly once in its field; with the replacements applied to a scratch copy, the 22 quotes still match. A scan of titles and bodies for research or process words found only "Table 5-1, note 8" (a code cite).

**Result: 0 serious, 2 minor findings (boarding house, accessory dwelling), 5 rows OK; no citation change. Counts by row: OK 5 / MINOR 2 / SERIOUS 0.**

- **Round 2's changes, re-read for meaning and placement (the Centennial lesson):**
  - *Weeds definition:* "A plant that ordinarily grows without cultivation, isn't grown for landscaping or food, and reaches 9 inches or more ... or grows or accumulates into a ... hazard": matches 18-01 section 4 (a., b. and c., with c.'s "or"). The sight-line clause's "to the detriment of public health or safety" sits at the end, qualifying the vegetation, as in 4. Right.
  - *Hearing notice:* "You get at least 5 days' mailed notice of the hearing, and the Board may overturn or affirm the determination": 7.2 (passive, "no less than five (5) calendar days prior"), 7.4. Right.
  - *"Danger of damage":* "exposes adjoining property owners to danger of damage by storm, soil erosion or rodent infestation" (18-03 4.9(2)(b); C.R.S. 30-15-401(1)(q)(I) the same). Right.
  - *Boarding house "follow the count":* the antecedent fix is right, but the course is unscoped (finding 1).
  - *Registered offenders "follow the rule in a home shared by unrelated people":* right; the course is scoped to the case the family definition reaches.
  - *ADU "can't be rented out as guest quarters":* matches 1.15 ("occasional, non-paying guests") with 5.2.1(I)'s "unless otherwise allowed within the applicable zoning district", 5.1.2's A-35, commercial/industrial and special use or variance exceptions, and 5.2.22. Every "may" and "may not" in the state-law paragraph sits where 403 puts it: the residence showing is an exception to the owner-occupancy bar with (2)(b)(I)'s own exception in parentheses right after "build or convert the unit"; (3)(c)'s size limit is fenced in parentheses so the rear setback stays under "may not" (402(18)(d), 403(2)(c)); parking "except in limited cases" (403(2)(a), (3)(a)-(b)); "may still regulate short-term rental" ((3)(g)). The exempt-parcel list keeps all three parts of 402(9). One gap in the closing "check" sentence (finding 2).
- **Each title's own penalty section:** LDC rows: 11.3.2(A)-(D) (14 days, less on an immediate risk; executive determination; 10-day written appeal at no cost; injunction or county court civil remedies), with C.R.S. 30-28-124 as amended ((1)(a) $100-$2,650 a day, (1)(d) presumptive maximums and aggravating factors, (1)(f) lien "as of recording", (2)(c) abatement cost plus ten percent, (3)(a) civil infraction up to $3,000 under a county fine schedule; (1)(b)(I) and (III) deleted, so no misdemeanor). The Res. 26-372 sentence is cautious and correct as to what is known. Ordinance rows: 18-01 and 18-02 section 8, 18-03 section 9, each stated in its own words and then under 30-15-402(1) as amended (civil infraction, up to $1,000 per violation; graduated schedules allowed; penalty assessment "If authorized by the county ordinance", which 8.4/9.4 do); $10 surcharge (402(2)(a)); 16-2-201(2)-(3) ("pay the fine or appear"; the notice's fine on a finding of guilt; "customary court costs may be assessed"). "Only the Board" (18-01, 18-02 8.1) and "The Board may ... except" (18-03 9.1) are kept apart. The 30-15-401(2)(d) sentence matches (2)(d)(I)-(II) (written notice to the property owner, failure to abate, $100-$2,650 per day, "must be in accordance with the county ordinance", lien "as of recording"), and its cautious course is the step that avoids a (2)(d) penalty on either reading. No row gives jail.
- **Definitions on both sides:** 18-01/18-02 "Owner" includes "any occupant of the premises or property"; 18-03 4.7 doesn't; 30-15-401 uses "property owner" for notice, warrants and (2)(d), and the rows use "property owner" there. LDC notice "to the owner or tenant" (1.15) and 11.3.2's "alleged violator"; 30-28-124 "Any person, firm, or corporation". 18-01's weeds definition against 30-15-401(1)(a)(I.5) (weeds and brush, adjacent right of way): consistent. 18-03 4.9 against (1)(q)(I) (the ordinance adds "materially" and "substantial"; the row quotes the ordinance). 29-20-111(3) "based on familial relationship" against the Family definition: stated as the VERIFIED Mesa County row does.
- **Exceptions kept:** 18-01: residential lots under 2.5 acres, agricultural land (Assessor's classification; 5's "currently in agricultural use" folded in), foreclosure. 18-02: industrial tracts of 10+ acres, agricultural land, the used-tire exception, impound only on court order. 18-03: mined land and surface coal mining land, 9.1's and 11.1's limits for 4.9(2)(c). LDC: 5.1.2's exceptions; 5.2.1(I)'s "unless otherwise allowed"; 5.3.4's PUD bar; 5.2.53's "where the zoning allows", extension and active-permit rule; 4.2.2(B)(2)'s 5 percent and yearly permit; 5.2.17(C)(2)'s related and foster-care exception; Recreation Camp's 30/90-day limit.
- **Local and state rows:** no row says a local rule makes a state row untrue. The boarding row's "the state rule controls" has state law limit the local definition, not the reverse. The weeds and rubbish rows state 31-15-402 as written for municipalities ("If a municipality serves"), a fact about its words. The registrant row's flag stays a notes-only proposal.
- **Landlord-facing text:** no research or process words, rule numbers or row ids in titles or bodies; no title names the place. No row sends the landlord to an office with questions: the ADU row's cautious course is the county's written approval, and the weeds, rubbish and unsafe rows' courses are acting within the notice's time and asking the tenant to pass on notices.
- **Leads (no row change):** Security-Widefield's 2020 decennial count and PPACG's MPO status (ADU test); Res. 26-372 and 26-202 from the county's own records (LEAD line in place); later amendments to 18-01 to 18-03.

## FINDINGS

### 1. edu-boarding-house-household-el-paso-county: MINOR (the cautious course "follow the count" is unscoped and pulls against the sentence before it)

Paragraph 3 says the family cap "isn't a reason to turn away or limit a group of unrelated renters living together", then: "Whether the statute also reaches the boarding house count, which leaves out the operator's immediate family, is for the courts; the cautious course is to follow the count." Unscoped, "follow the count" can be read as keeping any home, including one leased whole to a group, to fewer than five unrelated people, which is the very limit the sentence before says the landlord shouldn't impose, and which paragraph 1 leaves for the courts ("Whether the definition reaches a whole home leased to one household under one lease is for the courts"). The drafting log frames the boarding house rule "for rooms rented separately", and paragraph 1's course is scoped that way; scoping paragraph 3's course the same way removes the conflict without changing the rule stated. Source: LDC 1.15 Boarding and Rooming House ("lodging for 5 or more persons, not including members of the operator's immediate family, is provided for compensation"); C.R.S. 29-20-111(3).

Replace (edu-boarding-house-household-el-paso-county, bodyText):
> is for the courts; the cautious course is to follow the count.

with:
> is for the courts; the cautious course, when you rent rooms separately, is to follow the count.

Replace (edu-boarding-house-household-el-paso-county, notes):
> now 'follow the count'.

with:
> now 'follow the count'. Round 3 (checker, 2026-12-05): that cautious course now says 'when you rent rooms separately', matching the first paragraph's framing; unscoped, it could be read as limiting a whole-home lease to fewer than five unrelated people, which the sentence before it says the family cap can't do and the first paragraph leaves for the courts.

### 2. edu-accessory-dwelling-el-paso-county: MINOR (the "check" sentence drops half of the subject-jurisdiction test)

C.R.S. 29-35-402(21)(b): a county's subject jurisdiction is "The portion of a county that is both within a census designated place with a population of forty thousand or more, as reported in the most recent decennial census, and within a metropolitan planning organization"; 403(4) excludes exempt parcels. The row states both conditions earlier, but its practical instruction reads: "If your property is in a census designated place, such as Security-Widefield, check the place's population in the most recent decennial census and whether the parcel is exempt." A landlord following it could take the population alone as deciding whether the state law applies. Adding the MPO test keeps the instruction whole.

Replace (edu-accessory-dwelling-el-paso-county, bodyText):
> check the place's population in the most recent decennial census and whether the parcel is exempt.

with:
> check the place's population in the most recent decennial census, whether it is within a metropolitan planning organization, and whether the parcel is exempt.

Replace (edu-accessory-dwelling-el-paso-county, notes):
> or where the district otherwise allows it (5.2.1(I), 5.1.2).

with:
> or where the district otherwise allows it (5.2.1(I), 5.1.2). Round 3 (checker, 2026-12-05): the 'check' sentence now names the metropolitan planning organization test too (402(21)(b) requires both), so a landlord doesn't take the population alone as deciding it.

## OK rows (text checked; no change)

### edu-registered-offenders-el-paso-county
Family definition (1.15, both pages: "more than one" / "more than 1", same substance), 5.2.17(C)(2) ("shall not include any person required to register ... unless related by blood, marriage or adoption or in foster care"), 29-20-111(3), the LDC penalty paragraph. "The rule doesn't stop you renting to one registrant, or to a household related to the registrant" follows from the definition. Title in line with the VERIFIED Lakewood and Broomfield titles.

### edu-rvs-temporary-housing-el-paso-county
1.15 (RV, RV Park "for temporary or long term occupancy as a housing unit", Recreation Camp, Tiny House), 4.2.2(B)(2), 4.2.5(A), 5.2.53 (owner only; 12 months unless renewed; removal at the earlier of the period's end or completion; extension by the PCD Director; RV or tiny house only with an active building permit), 5.2.54, 5.2.55(B)-(D), 5.2.36 ("permanent foundation or ... skirting ... prior to occupancy"). Right.

### edu-weeds-brush-el-paso-county
Every sentence against 18-01 sections 3-11 and the statutes, including round 2's three changes (above). 6.5.2 carries "final" in full, so "otherwise it is final" stays here only. 10.2-10.3: invoice 10 days, 10 percent, lien, Treasurer after 30 days with 10 percent, tax-sale laws. Right.

### edu-rubbish-el-paso-county
18-02 sections 3-12: scope (3.1-3.3; "County" in 4 includes public and state lands), Rubbish definition with the used-tire exception, 5, 6.1-6.3 (6.2 from a summary that states the 14 days and the shorter period), 6.4-7.5 (summary carries the 10-day written appeal at no cost; no "final" stated), 9, 10.2-10.3, 12.1-12.5. "Removed items with salvage or reuse value go to an impound lot" renders 12.2's "should be removed"; the course a landlord takes doesn't change. Right.

### edu-unsafe-buildings-el-paso-county
18-03 sections 3-12: 4.2, 4.8, 4.9 (with round 2's "danger of damage"), 5.1-5.2, 6.1-6.2, 4.7 (no occupant), 7.1-7.3 (mailed and posted, 30 days), 7.4-8 (summary: 10-day written appeal at no cost), 11.1 (securing only for a 4.9(2)(c) building), 11.2 (5 percent), 11.3 (30 days, Treasurer, 10 percent; the bracketed tax-sale sentence not stated), 9.1 (the Board "may", except 4.9(2)(c) cases), 9.6 ("ten dollars"). "Unused by the owner" for a rented home is for the courts; part (1) reaches any building or structure. Right.

## CITATIONS

No change. Every body citation has its line in `citations-local-CO.csv` (41 lines for the 7 rows, plus the Res. 26-372 LEAD line); the replacements above cite nothing new (C.R.S. 29-35-402(21) is on the ADU row's 29-35-402/403 line).

## Rows and citation lines proposed for change

- `edu-boarding-house-household-el-paso-county`: bodyText, notes (finding 1).
- `edu-accessory-dwelling-el-paso-county`: bodyText, notes (finding 2).
- Citation lines: none.

## Sources Claude Code must read for its rule 80 reads

- Finding 1: LDC 1.15, Boarding and Rooming House and Family (`land-development-code.txt`, lines about 1468-1472 and 2096-2101); C.R.S. 29-20-111(3) (title 29 text); the row's paragraph 1 (rooms rented separately; whole-home "for the courts").
- Finding 2: C.R.S. 29-35-402(9), (21)(b) and 29-35-403(4) (title 29 text).
- Rows edited after this round: the two above, bodies and notes; nothing else.
