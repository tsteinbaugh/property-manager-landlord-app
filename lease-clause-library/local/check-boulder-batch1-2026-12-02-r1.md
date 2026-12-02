# Independent check, round 1 (SOP rule 80): Boulder batch 1 (GEOID 0807850), 2026-12-02

Checker: Claude Code agent, not the drafter. Rows read from `local-clauses-CO.csv` and `citations-local-CO.csv` as they stood at the start of this check. I formed my reading from the code before I read the decision log's "Boulder: rows drafted from the whole-code search, batch 1" section. Sources: `~/local-corpus-build/CO/boulder/code/p1-p4.txt` (every section printed whole by heading, with character counts; `s10-2-2.txt`'s IPMC 107.1, 309 and 312.1 text matched p3.txt after normalizing), and `~/local-corpus-build/CO/_state/statutes/` (C.R.S. 31-35-401, -402, -407, -601, -617, -701, -708; 30-20-401, -420; 38-12-503(9), 38-12-505(1); 35-10-112(3), 35-10-112.5). Nothing was fetched, committed or run beyond read-only scripts.

A finding here can be wrong, either by missing bad work or by faulting good work. Every old text below was checked to occur exactly once in the current row.

**Result:** no serious error in the twelve rows' bodies. One serious finding sits outside the batch, in two **state** rows (the water shutoff sentence, item W). Fourteen minor fixes, five notes fixes, and one flag candidate for Taylor.

## Per row

### edu-rental-license-boulder: minor errors (4)
10-3-2, -3, -4, -5, -6, -7, -8, -10 to -17 and 10-1-1 (operator) were read whole. The exemptions, affidavit, advertising, inspection, trash, SmartRegs, 72-hour availability, transfer, vacate order, 10-3-16 and 10-3-17 (including (c)(1) and (d)) are right.
- R1 (minor, dropped qualifier). 10-3-4(a)(4): "There is an **outstanding** violation of Chapter 10-2.5 ... within the past two years."
  - old: `or of the nuisance chapter within the past two years`
  - new: `or an outstanding violation of the nuisance chapter within the past two years`
- R2 (minor, wider than the source). 10-3-6(a)(1), 10-3-7(a)(1): "The operator shall make a copy of the inspection form **available** to city staff and tenants of inspected units within fourteen days of a request."
  - old: `Give a copy of the inspection form to city staff and to tenants of the inspected units within 14 days of a request`
  - new: `Make a copy of the inspection form available to city staff and to tenants of the inspected units within 14 days of a request`
- R3 (minor, dropped defined term). 10-3-14: "neither the owner nor the operator is a **natural person domiciled** within Boulder County". As written, an LLC owner based in Boulder County could think it doesn't need an agent.
  - old: `If neither the owner nor the operator is a person living in Boulder County`
  - new: `If neither the owner nor the operator is an individual whose home (domicile) is in Boulder County, as when a company owns the property and no manager lives in the county`
- R4 (minor, internal tension). 10-3-3(a) says a license expires "when ownership of the licensed property is transferred", and 10-3-10(b) says "Thirty days after the date upon which transfer of ownership ... occurs". The row states both, in different bullets.
  - old: `and ends earlier when ownership is transferred (section 10-3-3(a))`
  - new: `and ends earlier after a transfer of ownership (sections 10-3-3(a), 10-3-10(b))`
- Citations: OK.

### edu-rental-license-fees-tax-boulder: OK
4-20-18 (a)-(f), 3-20-1 to -8, 10-3-3(c) and 10-3-12 were read whole, and every figure matches. Handling the stale "49 U.S.C. § 1437(b)" cite by naming the contract without a cite is right. The row says "owned or operated" where (d)(1)-(2) say "owned by or leased and operated by". That is close enough; optional fix: `owned by or leased and operated by`.

### edu-trash-hauling-contract-boulder: minor errors (2)
6-3-2, -3, -9, -17, -18 were read whole. The zones, dates, hauler duties, the (d) and (e) defenses, both penalty schedules and the notice methods are right.
- T1 (minor, narrower than the source). 6-3-3(a)(2) requires removing trash "located on such property and on the public right-of-way adjacent", not only trash visible to the public ((a)(1)).
  - old: `must also keep trash, recyclables and compostables visible to the public from accumulating on the property and on the public right-of-way next to it, remove them,`
  - new: `must also keep trash, recyclables and compostables visible to the public from accumulating on the property and on the public right-of-way next to it, remove all of them from the property and that right-of-way,`
- T2 (minor, title). The code never mentions the university. The second zone (Fifteenth, Folsom, Arapahoe, Canyon) isn't University Hill, although the log calls 6-3-9 the "University Hill special trash service zone".
  - title old: `A Trash Hauling Contract, and Daily Service in Peak Weeks Near the University`
  - title new: `A Trash Hauling Contract, and Daily Service in Peak Weeks in Two Zones`
  - The log line `6-3-9 (University Hill special trash service zone)` should become `6-3-9 (special trash service zone: two bounded areas)`.
- Cap wording: see item G.

### edu-recycling-compost-tenants-boulder: minor errors (2)
6-3-13, -16, -17, -18 were read whole. The exemptions are correctly limited to the ones that name a property owner, and the 60-day window's cautious course is right.
- C1 (minor). 6-3-13(c): "provide new tenants with this information within 30 days of tenant move-in and no later than the thirtieth day after a substantive change". After a change, the information isn't only for the new tenants who already got it.
  - old: `and give it again within 30 days after any substantive change`
  - new: `and give it to tenants within 30 days after any substantive change`
- C2 (minor, wider than the source). The deadline is "within 30 days of tenant move-in". A lease signed months before move-in is not plainly within that window.
  - old: `Giving the written information with the lease at signing meets the 30-day deadline for new tenants.`
  - new: `Handing the written information to a new tenant at move-in meets the 30-day deadline.`
- Flag on `edu-no-recycling-notice-rule-co`'s first sentence: valid (the sentence states silence).
- Cap wording: see item G.

### edu-water-sewer-owner-liable-boulder: body OK; notes error (W, serious, state rows)
11-1-45, 11-1-47, 11-1-60 and 11-2-32 were read whole, and every sentence is supported. 11-1-47(a)'s "Except as provided in subsection (d)" is covered by the row's condominium sentence.

**What state law allows a municipal water provider to do.** I read the state statutes behind the state rows' sentence whole. They are named in `edu-utility-shutoff-statute-co`'s own notes ("§ 31-35-617 and § 30-20-420 both bar disconnecting a user inside the municipal or county limits"), so they were findable.
- C.R.S. 31-35-617 (part 6, "Sewer Connections - Compulsory"): "said user shall not be disconnected from said **sewerage system** or refused the use of said **sewer** unless the user is outside the municipal limits, but the rates and charges ... may be certified ... and shall become a lien". This covers sewer only, sits in the compulsory-connection part, and contains no word about water.
- C.R.S. 31-35-708 (part 7, "Sewer Rates - Area Outside Cities or Towns"): the property "shall not be disconnected from said sewerage system". This covers sewer only, and only for service outside the city.
- C.R.S. 30-20-420: county systems only ("the rates ... fixed by the board of county commissioners"). It doesn't reach a city.
- C.R.S. 31-35-402(1)(f) (part 4, municipal "Sewer and Water Systems") authorizes "disconnection fees, reconnection fees". C.R.S. 31-35-407(1)(a) lets a bond ordinance covenant on "the discontinuance of services, facilities, or commodities or use of any water system, any sewer system, or any joint system".
- A search of every C.R.S. title for `not be (disconnected|discontinued|shut off)|shall not (disconnect|discontinue|shut off)|refused the use` found only 31-35-617 and 30-20-420 on utilities; 31-35-708 is phrased "denied the use".

**Conclusion.** State law, as read, doesn't bar a city's water utility from shutting off water for unpaid charges, and it contemplates disconnection. The only bars are on disconnecting a municipal **sewer** user (part 6) and on county systems. So B.R.C. 11-1-45 doesn't conflict with the statutes. Two points remain open. Boulder's 11-2-32(b) bars using water while sewer charges are unpaid, so a water shutoff can enforce sewer charges. Whether that "refuse[s] the use of said sewer" under 31-35-617, whether part 6 governs a city's general sewer billing at all, and how home rule bears on it are for the courts. None of that makes the local row wrong.

The error is in the **state rows**. Their sentence is wider than their own statutes: it says "water and sewer providers" and "municipal", with no sewer-only limit. That isn't a statement of silence, so no flag can mark it. It should get a targeted state-row fix, on state-law grounds, not because of the local rule (CLAUDE.md: read the statute first; done above). Proposed errata:
- `edu-utility-shutoff-statute-co`, bodyText.
  - old: `Municipal and county water and sewer providers generally cannot disconnect a user inside their limits at all; they certify the unpaid charges as a lien on the property instead, which is your exposure, not the tenant's.`
  - new: `A city or town sewer system generally cannot disconnect a user inside its limits for unpaid charges, and a county water or sewer system cannot disconnect a user inside the county; they certify the unpaid charges as a lien on the property instead, which is your exposure, not the tenant's. State law doesn't stop a city's own water utility from shutting off water for unpaid charges, so check your city's rules.`
- `edu-utility-landlord-account-co`, bodyText.
  - old: `inside municipal or county limits the provider generally cannot disconnect the user, and instead certifies the unpaid charges as a lien on the property itself, collected like taxes;`
  - new: `a city or town sewer system, or a county water or sewer system, generally cannot disconnect a user inside its limits, and instead certifies the unpaid charges as a lien on the property itself, collected like taxes (a city's own water utility may still be able to shut off water; check your city's rules);`
- Each state row's CO notes segment should add: `2026-12-02: sentence narrowed; § 31-35-617 is in part 6 (compulsory sewer connections) and covers sewer only; § 30-20-420 covers county systems; § 31-35-402(1)(f) authorizes disconnection and reconnection fees and § 31-35-407(1)(a) contemplates discontinuance of water service; statute-wide search for disconnection bars found no other.` Both rows are shared-tag CO rows, so check their other states' segments before the merge.

Notes fix for the local row (minor):
- old: `the statute behind the state rows' sentence wasn't found tonight.`
- new: `the state rows' sentence rests on C.R.S. 31-35-617 (sewer only, part 6), 31-35-708 (sewer outside the city) and 30-20-420 (county systems), read 2026-12-02 by the round-1 check; none bars a city water shutoff, and 31-35-402(1)(f) and 31-35-407(1)(a) contemplate one; a targeted fix to the two state rows is proposed (check r1, item W).`

### edu-fire-systems-sprinklers-boulder: minor errors (2)
10-8-2(a); (b)(9) 113.1 and 113.4.1, (16) 401.9, (21) 901.6, (22)-(25), (33), (48) 903.8 and (50) 1103.5 were read.

**Retrofit reach.** 903.8 says "All existing structures in the following categories shall be protected", so the row is right that it reaches existing buildings. The Ord. 7566 sentence only makes structures already covered before that ordinance comply "immediately". No later date appears, so stating the duty as current is the right course. It reaches an ordinary rental only through (a) R-1/R-2 over 55 feet and (c) R-4. Basements under residential occupancies are excepted (Exception 1), and the row says so.
- F1 (minor). 901.6 says "except as authorized under Section 11-1-45", which covers a shutoff for unpaid charges **or** for breaking the water rules, not only nonpayment.
  - old: `The one exception is a city water shutoff for nonpayment under section 11-1-45.`
  - new: `The one exception is a city water shutoff under section 11-1-45, for unpaid charges or for breaking the water utility's rules.`
- F2 (minor, dropped limb of an exception). 903.8(e) Exception 3 continues: "When openings are provided on only one side and the opposite wall of said basement is more than seventy-five feet from such openings, said basement shall be provided with an approved automatic sprinkler system, or openings ... on at least two sides".
  - old: `and basements with the above-ground openings the section specifies, reachable by the fire department, are excepted`
  - new: `and basements with the above-ground openings the section specifies, reachable by the fire department, are excepted (openings on one side only don't count where the opposite wall is more than 75 feet away)`
- Flag on `edu-no-fire-sprinkler-duty-co`'s first sentence: valid (it states silence, and 903.8 is a retrofit duty).

### edu-smoking-common-areas-entrances-boulder: minor errors (3)
6-4-1, -2, -3, -6, -7, -9, -10 were read whole. The chapter has no penalty section (headings 6-4-1 to 6-4-10 checked), so pointing to 5-2-4 is right. PROHIBITED is right.

**The sign duty and "exempt dwelling".** The term isn't defined anywhere in the code (a whole-corpus search finds only 6-4-6(5)). The doubt about it is real for the **sign** rule, but 6-4-7(a)(1) has no dwelling exemption. It binds the owner "of a building" to "Ask smokers to refrain from smoking in any smoke free area", and the common areas of attached dwellings are smoke-free under 6-4-3(a)(1). So the "for the courts" line is wider than the doubt.
- S1 (minor, dropped exception). 6-4-3(a)(6) excludes a home "being used for child care or day care".
  - old: `in private homes and residences (section 6-4-3(a)(1), (6)), unless`
  - new: `in private homes and residences, but not in a home used for child care or day care (section 6-4-3(a)(1), (6)), unless`
- S2 (minor). The 6-4-2 definition also covers "the possession of any lighted cigarette, cigar, pipe or **activated electronic smoking device**".
  - old: `Smoking means lighting or holding a lit cigarette, cigar or pipe, or activating an electronic smoking device, whatever it contains`
  - new: `Smoking means lighting or holding a lit cigarette, cigar or pipe, or activating or holding an activated electronic smoking device, whatever it contains`
- S3 (minor, doubt stated wider than it is).
  - old: `The sign rule doesn't apply to an "exempt dwelling", which the chapter doesn't define, and whether these two duties reach the common areas and entrances of a private apartment building is for the courts.`
  - new: `The sign rule doesn't apply to an "exempt dwelling", which the chapter doesn't define, so whether the sign rule reaches the common areas and entrances of a private apartment building is for the courts.`
- Cap wording: see item G.

### edu-floodplain-sign-warning-boulder: OK
9-3-3(a)(9) and (a)(10) (both corpus copies are identical), IPMC 312.1 and 107.1 (s10-2-2 text matches p3), 9-15-1, -3, -4 and the 1-2-1 rooming house definition were read whole. The sign wording, plaque, letters and fasteners are right, and so are the warning-system uses and the penalties (9-15-4 is fine only, with adjustment from 2025, as stated). REQUIRED/CONDITIONAL is right.

Flag on `edu-no-flood-disclosure-rule-co`'s first sentence: valid (it states silence, and an entrance sign tells the occupants of the flood risk).

### edu-weeds-brush-trees-boulder: OK
6-2-2 to -8, 6-6-2 and 8-2-25 were read whole. The duty-holders, definitions, defenses (each tied to the right section), wetlands exemption, notice, charges and the 6-2-3(b) schedule are right, and so is 6-6-2(c)'s arborist rule. The (d) "except in cases of extreme emergency" is a reasonable reading. Cap wording: see item G.

### edu-sidewalks-snow-boulder: minor error (1)
8-2-5, -6, -8 and -13 were read whole. The duty-holders, the 24-hour rule, the five-foot width, the season notice, the hearing limits and the (g) penalties are right. The snow-clause paragraph matches `snow-removal`'s body.
- N1 (minor, dropped condition). 8-2-13(c): the city may charge only where it "finds that any portion of a sidewalk or walkway has not been cleared ... **and that a hazardous condition exists**".
  - old: `The city may charge the cost plus up to $50 to the person notified and the owner, jointly and severally.`
  - new: `If the city finds the walk wasn't cleared and was hazardous, it may charge the cost plus up to $50 to the person notified and the owner, jointly and severally.`
- Cap wording: see item G.

### edu-rats-pests-boulder: body OK; notes framing (minor)
6-5-1 to -4 and IPMC 309.1-309.6 and 107.1 were read whole. The row quotes the code accurately and keeps (e)(4) and (f) in separate sentences.

**Against the state habitability duty.** C.R.S. 38-12-505(1)(b)(VIII) lists "Appropriate extermination in response to the infestation of rodents, vermin, pests, or insects throughout a residential premises" as a habitability characteristic, and (VII) covers common areas. IPMC 309.3 ("The occupant of a one-family dwelling or single-tenant structure shall be responsible for eradication on the premises") gives the occupant a city-code duty. It doesn't excuse the landlord from the state duty, so the two duties stand side by side. The row's sentence "That doesn't change your duty under state law" is right, and it stays a pointer without rewording the state row.

Note that the state duty has its own exception: C.R.S. 38-12-503(9) says a condition substantially caused by the tenant's, household's or guests' misconduct "does not constitute a basis for a breach". The row's "recover the cost from the tenant only where the law allows" leaves room for that, so no body fix is needed.
- Notes fix (minor; the framing in the log and notes is off: the city doesn't allow what the state forbids, it adds an occupant duty):
  - old: `LOCAL ALLOWS WHAT STATE FORBIDS (drafting judgment, per docs/local-law.md): 309.3 puts single-dwelling eradication on the occupant, while`
  - new: `LOCAL ADDS AN OCCUPANT DUTY BESIDE THE STATE DUTY (drafting judgment, per docs/local-law.md): 309.3 puts single-dwelling eradication on the occupant for city-code purposes, while`
  - The log line `**Local allows what the state forbids:**` should become `**Local adds an occupant duty beside the state duty:**`.
- Cap wording: see item G.

### edu-pesticide-notice-boulder: body OK; notes fix (minor)
6-10-2, -7, -8, -10 and IPMC 309.6 and 107.1 were read whole. Timing, contents, delivery methods, common-area posting, indoor-only scope and the pesticide definition are right.

**State limit.** C.R.S. 35-10-112(3) says a home-rule municipality "shall retain the authority to impose any notification requirements upon private individuals, property owners, and the general public", but such a requirement "shall not be held to be applicable to any commercial applicator". The row binds the property owner or contracting party, not the applicator, so it respects that limit. One reach question is for the courts: whether 35-10-112.5(2)(c) ("Except as specifically provided in this article, any ... notifications") reaches an owner who sprays the property themselves as a limited commercial applicator. The cautious course is to give the notice, which the row already advises.
- Notes fix (minor):
  - old: `(C.R.S. 35-10-112, as the state row describes it; not re-read tonight)`
  - new: `(C.R.S. 35-10-112(3), read 2026-12-02 by the round-1 check: local notification duties on property owners are kept, but don't apply to a commercial applicator; 35-10-112.5(2)(c)'s reach to an owner acting as a limited commercial applicator is for the courts, and the row's cautious course is to give the notice)`
- Flag on `edu-pest-control-notice-co`'s first sentence: valid (it states silence).
- Cap wording: see item G.

## Many-row item G (minor): the general-penalty cap
5-2-4(e) reads: "The limitation on municipal court fines set forth in this section shall be adjusted for inflation on January 1, 2022, and on January 1 of each year thereafter." The figure printed in (a) is still $2,650, and 5-2-4 was last amended by Ord. 8473 (2021). So the current cap is probably above $2,650, and "up to $2,650" can understate it. The exact phrase occurs in 10 Boulder rows: the 7 in this batch (trash, recycling, smoking, weeds, snow, rats, pesticide) and 3 outside it (edu-housing-discrimination-boulder, edu-right-to-counsel-notice-boulder, edu-condo-conversion-notice-boulder). Sweep all 10 by script:
- old: `a fine of up to $2,650 per violation (the cap is adjusted for inflation each January 1)`
- new: `a fine of up to $2,650 per violation as the code prints it (the cap is adjusted for inflation each January 1, so ask the city for the current figure)`

## The five proposed flags
All five mark a sentence stating silence, and each is met by a local duty, so all are valid: `edu-rental-inspection-co` ("Nothing in Colorado law makes your rental subject to a periodic government inspection." versus a license tied to an inspection dated within 12 months before each four-year application), `edu-no-recycling-notice-rule-co`, `edu-no-fire-sprinkler-duty-co`, `edu-no-flood-disclosure-rule-co` and `edu-pest-control-notice-co` (each first sentence).

**One candidate the drafter didn't raise (for Taylor):** `edu-no-landlord-registration-rule-co`'s second sentence ends "and no requirement that an out-of-state individual owner appoint an in-state agent or broker." That clause states silence, and B.R.C. 10-3-14 requires a local agent where no owner or operator is an individual domiciled in Boulder County. The drafter declined to flag this row because its sentences describe what the state does and it says a city may license. The row's last paragraph does say a city may require you to "name a local contact", so this is a judgment call, not an error.

## Rule-type and parents
The REQUIRED tags on the education rows match the other local rows, and REQUIRED/CONDITIONAL on the flood and pesticide rows is consistent. Every row is ADDS, and every parent exists in `lease-clauses.csv`. No title names a jurisdiction. I found no research or team notes in any bodyText.

## Couldn't reach
The IFC 2024, IBC and IPMC 2024 base texts (occupancy classes), the 4-20-52 alarm fees and the city manager's 6-3-9 regulation aren't in the corpus, as the row notes say. Ordinances after 8767 were not checked.
