# [Local law] Montezuma County (08083, unincorporated): independent check, round 1 (2026-12-10)

Checker: a fresh Claude Code agent, no part in the drafting. Read-only on the repo apart from this report; nothing applied.

## Counts
- Rows checked: **7** (every row ending `-montezuma-county`, found by id), all LANDLORD_EDUCATION, ADDS, inactive, NEEDS_REVIEW, jurisdiction 08083.
- Citation lines checked: **29** (27 READ, 2 LEAD). Every line has 10 fields, CRLF, jurisdiction 08083, NEEDS_REVIEW, last_checked 2026-12-10. No bare LF in the file; `local-clauses-CO.csv` is LF.
- Findings: **1 serious, 9 minor**, plus 1 notes-only item (n1). Row with no finding: `edu-household-definition-montezuma-county`.
- Apply script: `/tmp/claude-1000/s/073765674145/scratchpad/mz1/tools/apply-montezuma-county-r1.py`. It makes 21 field edits in 6 rows (bodies, 3 titles, notes appends). There are no citation edits. M9 has no script edit: it is a read the drafter does before closing.

## What was read
- `docs/local-law.md`; the decision log section "Montezuma County: drafting (2026-12-10)"; the 7 rows and their 29 citation lines; the `places-CO.csv` line.
- Parents, from a joined copy (`library.py join`; the copy is deleted): `edu-accessory-dwelling-unit-co`, `permitted-occupants`, `no-sublet-assign`, `edu-rent-tax-co`, `pet-policy`, `edu-fire-code-standard-co`, `edu-habitability-operational-duties-co`. All exist and are tagged CO. Each topic_key matches its parent's, except the fire row's `fire-safety-grilling` under `edu-fire-code-standard-co`, which follows the VERIFIED Alamosa, Delta, Montrose, Summit, La Plata and Adams fire rows. Groups and rule types match the VERIFIED county rows of the same kinds.
- Hashes:
  - `sha256sum -c MANIFEST.sha256` passes for all 232 entries.
  - All 102 `raw/` files match their SHA-256 in `SOURCES.txt`.
  - `fetch-log.tsv` has 105 lines: 102 HTTP 200, plus the 404s for Resolution 21-2020 and the planning public notices page, and the 403 from the Clarity results page.
- County sources, read against the saved text:
  - The Land Use Code (`luc-res-29-2025`): 1101.3, 1302, 2101.3-2101.4, 2201.1.A-B, 3102 (whole), 3103, 3106.1-3106.5 (whole), 3304.3-3309.7, 3310.1-3310.5, 3314.1-3314.5, 3315 (whole), the 3317 summary chart, and 9101.1-9101.4. On the page images: PDF p. 21 (3106.5.B) and PDF p. 29 (3309.3.A reads "See 3106.4, a & b."). Both images were deleted after reading.
  - Ordinance No. 1-2010: the HTML and the OCR, whole. On the page image, p. 2 reads "Adopted this 25th day of January, 2010, at 10:53 o'clock A.m."
  - Ordinance No. 2-2015: the PDF text, whole. On the page images: p. 1 (sections 1-3(b)(1), including the "30-5-401" typo in the enacting clause) and p. 2 ("Adopted this 8th day of June, 2015").
  - Resolution 2-2026 (whole), Resolution 11-2026 (whole), and the Fire Restriction Information page.
  - The OWTS Regulations (whole) and Appendix A, whose check boxes were read on the images of PDF pp. 1-2: occupancy 43.6.A.2.d & e, variances not allowed, transfer of title not required.
  - The Building page, the Planning FAQ, Resolution 7-2026, the TABOR notice's Ballot Issue 1B, and the Resolutions & Ordinances page (its 2026 list and its minutes list).
  - Every 2026 minutes file, searched for short-term rental, resolution, Land Use Code, zoning, amendment, dog and fire.
- State sources, read in the saved 2026 C.R.S. and CCR:
  - 30-11-107.5(1), (2).
  - 30-15-101(1), (2) and 30-15-102 (whole).
  - 30-15-401(1) lead-in, (n.5) and (n.7), and 30-15-402 (whole).
  - 30-28-111(1) and 30-28-124(1)(a)-(g), (2).
  - 29-20-111 (whole) and 29-35-402(21).
  - 18-1.3-501(1)(a.5) table and 18-1.3-503(1.5).
  - 25-10-113(1)-(2) and 38-12-506 (whole).
  - 5 CCR 1002-43: 43.4.O (whole) and 43.14.A.
- Data:
  - DR 1003 transcript line: "Montezuma County limits (Cortez omitted) | 2%".
  - Rates workbook: UNINCORPORATED MONTEZUMA 320206 is 3.3 (State 2.9 and HSD 0.4). UNINCORPORATED(CORTEZ FPD) 320208 is 3.84 (adds FPD 0.54). Cortez is 7.69; Dolores and Mancos are 7.3. The legend gives HSD as "Health Services District sales tax".
  - Census: `st08_co_place2020.txt` lists Lewis CDP and Towaoc CDP as the county's only CDPs. `b25003.dat` gives 117 and 279 households.
- Consistency: today's reports for Alamosa r1-r3, and the VERIFIED Alamosa, Delta, Fremont, Montrose, La Plata, Summit, Garfield, Eagle and Adams rows of the same kinds.
  - The 30-28-124 paragraph and lien sentence, the 30-15-102 dog paragraph, the 30-15-402 sentence, the 38-12-506 and 25-10-113 sentences, the household course, and the subletting sentence all match their VERIFIED sources word for word, apart from the place names.
- Quotes: all 14 double-quoted body passages were found in the corpus, normalized to alphanumerics (`mz1/tools/qc.py`).
  - My near-miss negatives were all correctly absent except one:
    - "One guest or caretaker unit: 2,500 sq. ft. maximum"
    - "Residential charcoal and wood barbeque grills"
    - "...possess a dog that is under control"
    - "...consisting of 2 or more dwelling units"
    - "Montezuma County limits (Cortez and Dolores omitted)"
    - "The tenant must be responsible for maintenance of an OWTS"
    - "...FROM 2% TO 6%..."
  - The exception: my plant "a clear and present danger to the safety of persons and property" is correctly found, because the ordinance's WHEREAS clause uses "persons and property". The body's "persons or property" was confirmed against section 3 itself (n1).

## Confirmed without change
- **Figures.** These all match their sources:
  - 2,000 sq. ft.
  - The group home of eight.
  - "3 or more dwelling units".
  - July 20, 1998.
  - $1,000, 90 days, $50/$100 and class 2 misdemeanor (1-2010 §6).
  - $1,000 plus the 30-15-402 surcharge (2-2015 §4).
  - 30-39 mph and over 40 mph.
  - 970-565-8441.
  - 6:00 a.m. October 7, 2026.
  - The 20-foot radius, 2.5 gallon, 5 pound ABC and 1/4 inch figures.
  - Two inspections at six-month intervals, then annual.
  - 30 days.
  - $50 a day and 2/1 persons per bedroom.
  - 2%, 2.9, 0.4, 3.3, 0.54 and 3.84.
  - $100-$2,650, $500/$1,000/$2,650 and $3,000.
  - $300 and ten days; 120 days and $750.
- **Closed lists.** Both are given whole:
  - 2-2015 §2's list of what isn't an open fire ("except for the following", a-e), with (d)'s fire watch conditions and the "either ... or" extinguisher choice kept.
  - The 3106.5.A residential uses.
- **Definitions.** 1-2010 §§ 3-5 are given whole: vicious dog, custodian, and premises with its right-of-way exception.
- **Penalties against the right state law.** The zoning rows use 30-28-124 as amended August 12, 2026, with 30-28-124.5 shown as repealed. The fire row uses 30-15-402, the dog row 30-15-102 (with 18-1.3-503(1.5) and 18-1.3-501(1)(a.5)), and the septic row 25-10-113. The ordinance's dog figures (class 2 petty offense, $1,000 and 90 days) exceed 30-15-102(1) with 18-1.3-503(1.5), and the row says so and leaves the fit for the courts (Alamosa form).
- **ADDS only.** No row says a state row is untrue or switches off a state duty:
  - The septic row puts 38-12-506 ahead of 43.14.A's "contractually assigned to a tenant" ("A clause in the lease isn't enough").
  - The household row states 29-20-111 as a limit on local governments.
- **Whose duty.** Each duty is put on the party the source names:
  - landowner (LUC 9101.1)
  - custodian (1-2010 §§ 1, 4)
  - "Any person" (2-2015 §4)
  - owner (43.14.A)
  - property owner (1.7.E.1, E.2.a, b)
  - whoever provides the rooms (30-11-107.5(2)(c))
- **Cross-reference error (judgment call 1).** Confirmed on the page image: 3309.3.A reads "See 3106.4, a & b", which is Heavy Industrial. 3309.6.C prohibits "All Industrial", and the 3317 summary chart lists R-3's uses by right as "Residential, Residential Accessory". So the rows rightly read R-3 under 3106.5.
- **Other judgment calls.**
  - (2) The cautious courses rest on the Planning Department's written answer, since the code has no interpretation section. This is right; M1 completes the guest unit course.
  - (3) Owner occupancy: no rule, so no flag.
  - (6) Where the dog ordinance reaches: the row's wording is right.
  - (7) The fireworks point is for the courts.
  - (8) "30-5-401" is a typo for 30-15-401: confirmed on the image, and the title reads 30-15-401(1)(n.5).
  - (9) The public domain duties sit under 1.7.E.2: confirmed.
- **"Cortez omitted".** This is a verbatim quote of the DR 1003 boundary column, not research wording. Keep it, as the VERIFIED Alamosa row quotes "Alamosa County limits". It also means the county tax reaches Dolores and Mancos, which matches the overlap note. The entry's "unincorporated only" sentence is a scope statement, not a claim that the tax stops at town lines.
- **Research wording in the other rows.** None was found in the other titles or bodies. The census household figures follow the VERIFIED Alamosa and Montrose rows.
- **Flags.** None are proposed, and I agree. No county rule meets a state silence sentence: there is no owner occupancy, offender residency, recycling, heating or license rule. The rows only restate state law where they cite it.

## Findings

### Serious
**S1. Dog row: the cautious course exempts the very area the row calls doubtful.**
- **What's wrong.** The body says it is for the courts whether a rented home's yard (or shared grounds) is the tenant's "premises" (1-2010 §5: the custodian's "vehicle or real property"). It then advises a lease rule that applies only outside "the home and any yard the lease gives that tenant alone". If a leasehold isn't the tenant's real property, a non-vicious dog loose in that yard is not "under control" under §2(b), so that course doesn't hold under the reading it exists to cover.
- **Fix.** "...so the cautious course is to have the lease require each dog to be physically restrained, or in its keeper's immediate presence and under command, whenever it is outside the home, the yard included." "Physically restrained" is §2(b)(I)'s wording. A note is appended.

### Minor
**M1. Guest unit row: the cautious course doesn't say what to do without a yes.**
- **What's wrong.** "Ask the Planning Department in writing before leasing one on its own, and keep its answer" gives no course if the answer is no or never comes.
- **Fix.** Use the STR row's form: "not to lease one on its own to someone who is neither a guest nor a caretaker unless the Planning Department confirms in writing that the property's zoning allows it, and to keep its answer". This answers question 1.

**M2. Guest unit row: "On agricultural land, the accessory uses normally incident to farming and ranching".**
- **What's wrong.** 3106.1.B's agricultural accessory uses are uses by right in the zones whose 3xxx.3.A lists "Agricultural, Agricultural Accessory": A-80+, AGZ, A/R 35+, A/R 10-34 and A/R 3-9. R-3 prohibits all agricultural uses (3309.6.A). The source says "normally incident to primary agricultural uses".
- **Fix.** "In the zones that allow agricultural uses by right (all of those but R-3), the accessory uses normally incident to primary agricultural uses may include".

**M3. Guest unit and septic rows: 43.4.O.4's condition is cut.**
- **What's wrong.** "Unless the permit provides for it" drops the application. The source reads "unless such multiple connection was specified in the application submitted and in the permit issued for the system".
- **Fix.** "unless that was specified in the application and the permit for the system".

**M4. Septic and STR rows: "as the Planning Department determines" is attached to the wrong thing (SOP rule 79).**
- **What's wrong.** OWTS 1.4.A.7 says a change in use "may require a new application for a permit. The change in use will be determined by the Planning Department." The Planning Department decides whether the use has changed, not whether a permit is needed. The source also says a new application, not a permit.
- **Fix.** Septic: "may require a new permit application, the Planning Department deciding whether the use has changed". STR: "may require a new septic permit application; the Planning Department decides whether the use has changed". The guest unit row's "may require a new septic permit" carries no attribution and is left alone.

**M5. Septic row: the scope sentence.**
- **What's wrong.** "Apply to all septic systems" drops 1.2.B's limit to "OWTS with a design capacity less than or equal to 2,000 gallons per day". Also, "the county's posted copy is headed effective March 5, 2026" is source talk. The heading and the file name ("...Adopted-March-5-2026.pdf") agree; only the Environmental Health page's link text says 2022, and the notes keep that point.
- **Fix.** "...adopted them acting as the Board of Health, effective March 5, 2026. They set the standards for septic systems with a design capacity of up to 2,000 gallons a day, and they apply in the unincorporated county and in the cities and towns in the county, except any that maintains its own public health agency." Add 1.2.B to the section cite.

**M6. STR row: the title and the minutes bullet (answers question 3).**
- **What's wrong.** Reporting a pending ordinance is right: a landlord should check for it before offering short stays, as the La Plata and Eagle rows treat coming rules. But:
  - The title's "a County Ordinance Is Being Prepared" asserts a status that goes stale and that the sources support only through November 24.
  - The bullet's grant-form and Granicus-agreement details are drafting evidence, which belongs in notes.
- **The May 19 motion.** "Awarded" in the presentation sentence describes the DOLA grant program, not a result. The motion approves the "Montezuma County Grant Application Submission form". The drafter's "approved a grant application" is correct.
- **Fix.**
  - Title: "..., and a County Ordinance May Be Coming".
  - Bullet: "In 2026 the county began work on a short-term rental ordinance and an annual permit program, and it had not adopted them as of November 24, 2026 (Board of County Commissioners minutes, May 19 to November 24, 2026). Before offering short stays, check whether the county has adopted one."
  - The details stay in notes.

**M7. Fire row: three small fixes.**
- (a) The body joins 3(c) to the Red Flag sentence that opens "Even during a suspension". 3(c) itself opens "During a suspension of the fire ban, any person burning shall notify Dispatch", so the call is tied to a suspension. Fix: "...for any part of the unincorporated county (section 3(b)), and during a suspension anyone burning must notify Dispatch ... (section 3(c))."
- (b) The fireworks course: "whenever the county's ban is in force" should add "and on Red Flag and high wind days". 3(b) bans fireworks then even during a suspension, so the course should not read as allowing them.
- (c) The title's "Grills Aren't Open Fires" is wider than 2(b)'s closed list ("Residential charcoal and gas barbeque grills"). A wood or pellet grill isn't on the list. Fix: "Charcoal and Gas Grills Aren't Open Fires".

**M8. Lodging tax row: the rate should be dated while the 1B result is unread.**
- **What's wrong.** "The County's 2 Percent Lodging Tax" and "levies a county lodging tax of 2 percent" become wrong on January 1, 2027 if 1B passed.
- **Fix.**
  - Title: "The County Lodging Tax: 2 Percent in 2026, a Vote on 5 Percent From 2027, and Sales Tax on Stays Under 30 Days".
  - First sentence: "Montezuma County's county lodging tax was 2 percent in 2026."
- **The rest is right while the result is unread.** The body states the question, not its result, and tells the landlord to check the Department's current list before charging for a stay from January 1, 2027.

**M9. Code currency: three posted 2026 special-meeting minutes weren't read (no script edit).**
- **What's missing.** The minutes list on the Resolutions & Ordinances page also posts "Special BOCC Minutes June 4, 2026", "Special BOCC Minutes July 6, 2026" and "BOCC Special Meeting Minutes August 31, 2026". The drafter's 38 are the regular meetings only, and the notes' "38 meetings, January 6 to November 24" doesn't say the special meetings were left out.
- **What the unposted resolutions are.**
  - 4-2026 is the inmate-bond bank account (July 7 consent agenda).
  - 3, 5, 9 and 10 aren't named in any regular minutes. 9 and 10 fall between 8-2026 (July 28) and 11-2026 (October 6), the window that holds the August 31 special meeting.
- **Why the risk is low.** The County Attorney still called the revised Land Use Code a "proposal" on October 6. The short-term rental ordinance was "proposed" on October 13 and 20. A Land Use Code text amendment needs a noticed public hearing (C.R.S. 30-28-116). No regular minutes from January 6 to November 24 record one; the Land Use hearings were all site rezonings, subdivisions and permits. So the risk that an unposted resolution touches a row is low.
- **What to do.** The minutes are reachable on the county site. Before VERIFIED, fetch and read the three special-meeting minutes, add them to the notes' count, and record what Resolutions 3, 5, 9 and 10 are if those minutes say.
- **Verdict.** If they show no Land Use Code amendment, the four Land Use Code rows can be VERIFIED on the November 18, 2025 text. The county's own page labels that PDF "2026 Land Use Code". The December minutes stay a recheck lead, not a reason to hold the rows.

### Notes-only
**n1.** One of my planted negatives was a bad plant: "persons and property" is in the WHEREAS clause. The body's quote ("persons or property", §3) is right. No change.

## The drafter's questions
1. **Guest unit: "for the courts", and the Planning Department's written answer?** "For the courts" is right. The code allows "One guest or caretaker unit" as a residential accessory use, defines neither word, and says nothing on rent or occupancy. The written answer is the right course, since the code has no interpretation procedure (1302 covers only High Impact determinations, 3314.3.A.28 only COMZ similar uses). It needs the conditional form (M1).
2. **R-3's "See 3106.4, a & b"?** Confirmed on the page image (PDF p. 29). It is a cross-reference error, given 3309.6.C ("All Industrial" prohibited), the 3309.1 purpose ("a residential zone") and the 3317 summary chart ("Residential, Residential Accessory").
3. **STR: reporting the proposed ordinance; "awarded"?** Reporting it is right, in the plain form of M6. "Awarded" describes the DOLA program; the motion approved the application submission form.
4. **Dog row: is a leasehold "real property", and does the ordinance reach the municipalities?**
   - Neither the ordinance nor 30-15-101 says whether a leasehold is "real property". It is for the courts, which is why the cautious course must cover the yard (S1).
   - Reach: 30-15-101 sets no territorial limit. Its subsection (2) lets a county and a municipality make an intergovernmental agreement for dog control. The ordinance names no municipality, and the minutes name no such agreement. So the row rightly limits itself to the unincorporated county and says the three municipalities may have their own rules, without claiming the ordinance stops at their limits.
5. **Fire: does 3(c) reach grilling, and the fireworks point?**
   - 3(c) applies "During a suspension" to "any person burning" and speaks of "the burn location" and "the proposed burn". Grills aren't open fires (2(b)), and 3(c)'s words fit burns, not grilling. The body gives the words, the advice names only fire pits, and M7(a) ties the call to a suspension. Nothing more is needed.
   - Fireworks: (n.7)'s one-year limit and May 31-July 5 resolution rule against an ordinance in force since 2015 is for the courts. The course (M7(b)) holds either way.
6. **Ballot Issue 1B?** Not readable here: no web fetching, and the corpus has no result. Official routes are the Secretary of State's results for the November 3, 2026 election, the county clerk's certified abstract, or the Department of Revenue's January 2027 DR 1003, which the January 1 update will carry. The row's wording is right while the result is unread once M8 dates the 2% rate. The LEAD line stays LEAD.
7. **Tribal land (Ute Mountain Ute Reservation, Towaoc)?**
   - No row change. Montezuma's code, unlike La Plata's, says nothing about tribal land (1101.3.A: "all land in the unincorporated areas"). The ordinances and OWTS rules are silent too. Whether county rules reach trust land is a federal-law question the sources don't touch, so a row sentence would go beyond them.
   - Record it as a place-model lead instead: treat reservation trust land as its own place, so these rows don't show for a Towaoc property by default. The Fire Restriction page lists the Ute Mountain Ute Tribe separately.
8. **"May"/"must", "and"/"or", dropped exceptions?**
   - Found and fixed: M3 (application and permit), M4 (who determines what), M5 (the 2,000 gallon scope), M7(a) ("During a suspension") and M7(c) (the closed list's grill types).
   - Checked and fine:
     - 3106.1.B's "may include, but not limited to".
     - 2-2015 2(d)'s "either ... or".
     - 1-2010 2(a)/(b)'s "(I) ... or (II)".
     - 3315.1's "one or more of" (given as "a High Impact Permit, rezoning or other development approval").
     - 30-15-101(1)(b)'s "or" list.
     - 43.14.A's tenant/third party/public list.
     - 29-20-111(3)(a)/(b).

## Rule 80: passages edited after this check
These are the passages the drafter (or round 2) should read against the source after applying:
- `edu-dogs-montezuma-county`, bodyText: the cautious-course clause ending "whenever it is outside the home, the yard included." (1-2010 §§ 2(b), 5).
- `edu-guest-caretaker-unit-montezuma-county`, bodyText:
  - the sentence beginning "In the zones that allow agricultural uses by right" (3106.1.B, 3304.3-3309.6);
  - the cautious-course clause "not to lease one on its own ... and to keep its answer";
  - the Septic bullet's "unless that was specified in the application and the permit for the system" (43.4.O.4).
- `edu-septic-montezuma-county`, bodyText:
  - the opening paragraph's second and third sentences (1.1, 1.2.B, 1.2.C);
  - the Permits bullet's "may require a new permit application, the Planning Department deciding whether the use has changed" (1.4.A.7);
  - the Sewage bullet's "unless that was specified in the application and the permit for the system" (43.4.O.4).
- `edu-short-term-rental-montezuma-county`:
  - title;
  - the "A county ordinance may be coming" bullet (minutes May 19 to November 24, 2026);
  - the Septic bullet (1.4.A.7).
- `edu-fire-ban-montezuma-county`:
  - title;
  - the "When the ban is suspended" bullet's last two citations (3(b), 3(c));
  - the Fireworks bullet's last clause.
- `edu-lodging-tax-montezuma-county`: the title and the first sentence.
- Every edited row's notes gets a "Check round 1" sentence appended at its end.

## Apply script
`python3 -I /tmp/claude-1000/s/073765674145/scratchpad/mz1/tools/apply-montezuma-county-r1.py [--dry-run] [--root DIR]`

- **What it does.** Makes 21 field edits by id in `local-clauses-CO.csv` (LF), and makes no citation edits (`citations-local-CO.csv`, CRLF, is checked and not written). It leaves status and last_checked alone.
- **What it refuses.** It refuses:
  - an unrecognized argument;
  - an old text not found exactly once in its field and in the raw row;
  - an edit to verification_status or last_checked;
  - a re-parse that changes another field;
  - a wrong field count;
  - wrong line endings.
- **Tested on a scratch copy.**
  - The dry run reports 21 edits.
  - The real run applies 21.
  - A second run refuses, because the old text is no longer found.
  - `--bogus` is refused.
  - Only the 6 named rows differ, the citations file is byte-identical, and `check-local.py` on the copy reports "check-local: OK".
  - Every body quote is still found in the corpus.
