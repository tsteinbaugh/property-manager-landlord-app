# Independent check, round 1 (SOP rule 80): 8 Parker rows, 2026-12-09

Checker: a fresh agent that drafted none of the rows. Read only from disk: nothing fetched, no Chrome, no git writes, no repo CSV edited. Rows (jurisdiction 0857630, all NEEDS_REVIEW, inactive): `edu-short-term-rental-parker`, `edu-accessory-dwelling-parker`, `edu-secondary-family-space-parker`, `edu-household-definition-parker`, `edu-property-maintenance-code-parker`, `edu-weeds-parker`, `edu-sidewalk-snow-parker`, `edu-stormwater-fee-parker`, and their 36 citation lines (`citations-local-CO.csv` lines 2033-2068).

## Sources (all from disk)
- **Parker corpus** (`~/local-corpus-build/CO/parker/`): all 59 files listed in `SOURCES.txt` re-hashed (SHA-256), all OK. Read whole:
  - Ord. 4.101.7 (2026 PMC);
  - Ord. 4.91.9 (2026 Residential Code), R202, R302.3.7, 11.02.060, .080;
  - the 2021 PMC ordinance (4.101.6) and 2021 Administrative Code 101.2 and definitions (`building-regs-2021.txt`);
  - the 2026 Administrative Code OCR (101-103);
  - LDO 13.01.010, 13.01.080, 13.02.020 (family, dwelling, dwelling unit, ADU, single-family detached, household living, short-term rental), 13.05.010, 13.05.020 (a)-(e), Table 13.05.A residential and lodging rows (text layer), 13.05.050(d)(1), (d)(6), the parking table's STR row;
  - the Building Codes, Code Compliance, Stormwater Fees, Services by Other Agencies, Sales Tax pages; the Sales Tax and Licensing Information PDF; the HOA Resources, Snow, Community Development and all-FAQs pages.
- **2026 C.R.S.** (`_state/statutes/`): 29-20-111 whole; 29-35-401(1)(b), 402 whole, 403(1)-(3)(f); 31-15-401(1)(c), (d)(I); 38-12-505(1); 6-1-737(1)-(2) (no row turns on it).
- **Model IPMC transcripts** (`_model-codes-2026-12-02/chrome/`): 301.2, chapter 4, 6 and 7 headers and sections.
- **Parent rows** (joined library): `no-sublet-assign`, `edu-accessory-dwelling-unit-co`, `permitted-occupants`, `edu-habitability-operational-duties-co`, `landscaping-irrigation`, `snow-removal`, `edu-municipal-utility-lien-co` (all VERIFIED, active). Each Parker row only adds; none says a state row is untrue. Finding S1 is about the one row that sits uneasily with its parent.
- **VERIFIED siblings**, compared sentence by sentence:
  - Greeley and Englewood household (the 29-20-111 paragraph; Parker adds "and towns", right under 111(4));
  - Thornton ADU (the 403(2)(b) and 402(21)(a) sentences, word for word);
  - Littleton and Englewood snow (the snow-clause paragraph; its last clause dropped, rightly, since no town clearing charge is saved);
  - Littleton weeds and nuisances (the 31-15-401(1)(c) and home rule sentences, "town").

## Checks
- **Quote check.** My script, `/tmp/claude-1000/s/247620952700/scratchpad/parker-r1/tools/qc.py` (`python3 -I`; CSV, negatives file and sources as arguments; lowercase letters and digits only):
  - Title and body quotes: 21 of 21 double-quoted passages found in the saved Parker text, C.R.S. titles 29 and 31, and the model transcripts.
  - Notes: every single-quoted source quotation found. The misses are ellipsis quotes or the rows' own phrases.
  - Controls: 17 planted negatives all missing, including:
    - 28 days, four unrelated, permitted in all districts, "shall be rented", ten inches, 24 hours, "and a tax", $999;
    - "may order" for 302.9's "shall order", "blank ... permitted", "subject to a public hearing", "blood, marriage or adoption", $9.35, "plus $50", R-1;
    - "Parker Residential Property Maintenance Code";
    - `zzqqxx`.
  - Their 12 true counterparts, among them "Parker Nonresidential Property Maintenance Code", were all found.
  - The edited copy re-checks the same.
- **Form.** All 8 rows are CO, ADDS, LANDLORD_EDUCATION, inactive and NEEDS_REVIEW, and each parent exists.
  - Groups and rule types match the VERIFIED siblings on the same topics. CONDITIONAL/PROHIBITED is in use on 18 local rows.
  - Titles and bodies are ASCII except the snow row's quoted typographic apostrophes, which the notes explain.
  - A process-word scan (Municode, Chrome, PDF, saved, research, lead, read, row, OCR, fetch, Claude, Taylor and so on) found none. It did find five referrals to "ask the town" (minors 2-5 and S1).
- **Parse check.**
  - `local-clauses-CO.csv`: 530 records when run, 20 fields each, LF, and a byte-for-byte csv round trip before and after the edits.
  - `citations-local-CO.csv`: 2,102 lines when run, CRLF throughout, 10 fields each.

## Result
**Not clean: 1 serious and 9 minor findings.**
- 24 field edits on 7 rows.
- 1 new citation line, no citation line edited.
- The stormwater row has no finding.

## Serious

1. **`edu-secondary-family-space-parker`: the state ADU law is missing, so a doubtful restriction is stated as settled.**
   - The row says flatly that the home "can't be rented, neither the basement nor the main home". Its title says the same.
   - The parent row says that a subject jurisdiction may not require the ADU, "or any other dwelling on the same lot", to be owner-occupied.
   - C.R.S. 29-35-402(2) defines an ADU by its facilities: an internal, attached or detached dwelling unit with complete independent living facilities, including facilities for living, sleeping, eating, cooking and sanitation, on the same lot as a primary residence. It does not go by what the town calls it.
   - Parker's R202 defines the space as "A secondary Dwelling Unit ... This is not an accessory dwelling unit", and the declaration's items a and b require owner occupancy and bar any rental. The town readopted them in June 2026, after June 30, 2025.
   - Item c (occupants "related by blood or marriage") also sits against 29-20-111(3).
   - Whether either state law reaches the space and its recorded declaration is for the courts.
   - The row also says "the declaration says nothing about how it ends except by a violation", but item a, which the row itself lists, is an end condition. And it sends the landlord to the Building Division where a cautious course would do.
   - **Fix:**
     - Title: "A Basement Secondary Family Space: The Recorded Declaration Bars Renting the Home".
     - Replace the last paragraph before the penalties with:
       - the declaration bars renting either part while it stands;
       - the state definition; 403(2)(b); 29-20-111(3);
       - "for the courts";
       - the cautious course: no rental of either part while a declaration stands, unless the town releases it in writing.
     - Notes updated.
     - New READ citation line: C.R.S. 29-35-402(2), (21)(a), 403(2)(b), 29-20-111(3).

## Minor

1. **`edu-accessory-dwelling-parker`: 13.01.010(b) is misdescribed.**
   - The body says the LDO "applies the state's land use statutes only 'to the extent that such state statutes are consistent with the Parker Land Development Ordinance'".
   - In 13.01.010(b) the phrase qualifies the LDO's own sources of authority: Article 23 of Title 31 and Article 20 of Title 29. The ADU law is Article 35 of Title 29.
   - **Fix:** "Parker is a home rule town, and it adopted its Land Development Ordinance under its home rule powers (section 13.01.010(b))." The "for the courts" sentence stays.
   - Notes: record this, and that "Amended January 2025" is only on the table of contents page (ii). The ADU ban (page 166) and the use table (page 143) carry "Adoption Draft - May 2024".
2. **`edu-accessory-dwelling-parker`: referral.** Cut "Ask the town's Planning Division for its current position before you plan one." The cautious course already requires the town's written approval.
3. **`edu-short-term-rental-parker`: tax referral.**
   - "Where a short-term rental is allowed, ask the town's Sales Tax Division which taxes apply before you rent." becomes "Where a short-term rental is allowed, the cautious course is to get that license before the first stay."
   - The license rests on the saved "Every person engaged in business" page. The lodging tax's reach stays unstated.
   - Notes updated.
4. **`edu-property-maintenance-code-parker`: the "Non-Residential" label.**
   - The paragraph sends the landlord to the Planning Division. It should state both readings with the cautious course.
   - New: "...while the adopting ordinance doesn't limit it to non-residential property. So it can be read as reaching only non-residential property, or every property, rental homes included; the cautious course is to keep your rental home to it."
   - Notes add two saved facts not used in the draft:
     - the 2021 Administrative Code 101.2 listed the "Parker Nonresidential Property Maintenance Code", while its definitions say "PARKER PROPERTY MAINTENANCE CODE";
     - the 2021 PMC ordinance deleted IPMC Chapter 1, while the 2026 one keeps it except 106. The model 101.2 scope text isn't saved.
5. **`edu-weeds-parker`.**
   - The same reach sentence gets the same fix.
   - The 301.2 sentence drops "except as otherwise provided for in this code" and says only "the exterior property". New: "must maintain the structures and exterior property in compliance, except as the code otherwise provides".
   - Notes updated.
6. **`edu-property-maintenance-code-parker`: may/shall flip.**
   - The body's "the Chief of Police or a designee may order" becomes 302.9's "shall order".
   - Title: "...Graffiti Comes Off Within 24 Hours of a Police Order". The 24 hours runs from the order, or longer if set in writing.
   - Notes updated.
7. **`edu-property-maintenance-code-parker`: chapter 5's subject rests on unsaved text.**
   - The body calls chapter 5 "plumbing". The notes admit the model text isn't saved. The chapter 4, 6 and 7 subjects are in the saved transcripts.
   - **Fix:** "(among them light, ventilation and occupancy limits; mechanical and electrical requirements, including heat; and fire safety)" and "such as heat or occupancy limits".
   - Notes updated.
8. **`edu-household-definition-parker`.**
   - "the town's definition itself gives way where state law provides otherwise" is wider than the definition's "unless otherwise specifically authorized ... or by the provisions of state or federal law". New: `makes an exception where a group is otherwise specifically authorized "by the provisions of state or federal law".`
   - The cautious course's first half ("not to treat the town's number as a reason to turn away or limit a group of unrelated renters") is not cautious: it invites acting against an ordinance in force while the row says the question is for the courts. "Adults" also narrows the definition's "persons".
   - New: "The cautious course is to rent one home to a group of more than five people who aren't related to one another only with the town's written confirmation that it won't apply the limit."
   - Notes updated.
9. **`edu-sidewalk-snow-parker`.**
   - "The town puts the duty on the owner" states as code what only the FAQ says ("the homeowner's responsibility"). The notes say the code's addressee isn't known.
   - New: "The town's page puts the duty on the homeowner, so a lease that makes the tenant shovel doesn't take it off you."
   - Notes updated.

## Upheld (no edit)
- **STR:**
  - the 13.02.020 definition;
  - 13.05.020(a)(3) and (e)(2);
  - the Short-Term Rental row under Lodging Facilities, blank across the table in the text layer as on the image. The parking table's "N/A" row grants nothing, and 13.05.020(b) bars unlisted uses;
  - 13.05.050(d)(6)a.1; household living excludes STRs;
  - the PD cautious course;
  - the lodging-tax sentence: a town summary, attributed. The 11 percent matches 2.9 + 1.1 + 1.0 + 3 + 3;
  - the subletting-clause sentence matches the parent's text ("short-term rental program").
- **ADU:**
  - the 13.05.050(d)(1) quote, the table's "Not permitted" and the three-part 13.02.020 definition;
  - 29-35-403(1), (2)(b) and 402(21)(a). These match the statute and Thornton's wording.
  - "Appears to be one" (Q2) is upheld, as for Thornton. The snow FAQ also says the town follows DRCOG agreements, though not that it is a member.
  - "For the courts", never "void".
- **Secondary family space:** R202 and R302.3.7 items 1-3 and a-g are summarized faithfully; 11.02.060. Q3: the topic and CONDITIONAL/PROHIBITED are upheld. The lapse reading of item a doesn't free a rental, since item b bars renting either part and item g binds successors.
- **Household:**
  - the family, dwelling unit and single-family detached quotes;
  - the PD-supersession sentence;
  - the 29-20-111 paragraph;
  - the PMC chapter 4 cross-reference;
  - 13.01.080. Its paraphrase in four rows matches (a)(1), (a)(2) and (b)(1): $499, "each day of the documented existence".
- **PMC:** 11.16.020, the 103.1 Planning Division, 301.2's quote, the deleted chapters and sections, 302.9's 24 hours (or longer in writing) and its cost recovery against "the occupant and/or owner", 11.16.060 ("In addition to any remedies", $499, each day after due notice), the effective date, the 31-15-401(1)(c) sentence and the home rule "for the courts" sentence. The notes rightly leave 11.16.080's "permit applications" formula unstated.
- **Weeds:** the 302.4 quote and its definition paraphrase.
- **Snow:** the FAQ quote, the group mailbox and hydrant sentences, and the Littleton paragraph.
- **Stormwater:**
  - "fee for service, not a tax";
  - "$9.53 a month" (Q6): the residential "2026: $9.53" with the "monthly bill", and the FAQ's "Monthly fee = (SFR fee) x ...", which makes the SFR fee monthly;
  - the three districts;
  - the 30-, 60- and 90-day steps and the lien with Douglas County;
  - "whatever the lease says", which agrees with the parent row;
  - the water and sewer sentence. The page lists the three districts under "Water"; sewer rests on their names, "Water and Sanitation District", which is fair.
- **No void lease term invited:** the lease sentences in the PMC, weeds and snow rows keep the owner's duty, and 38-12-506 isn't engaged.
- **Citations:** all 36 lines checked against the bodies. Every section a body cites has a line. READ and LEAD are right: the five LEAD lines are the unsaved Municode chapters. The only addition is the new SFS line for the state statutes S1 adds.

## Answers to the log's questions
1. **Q1, STR.** Yes, the blank row is read right, and the PD framing (cautious course, written confirmation) is right.
2. **Q2, ADU.** "Appears to be one" is enough.
3. **Q3, secondary family space.** The topic and rule_type are upheld. The lapse reading of item a gives no route to rent. But the row needs the state ADU law (S1).
4. **Q4, household.** "For the courts" is right. Parker doesn't claim preemption, but its exception is narrower than "gives way" (minor 8).
5. **Q5, PMC.** The label: both readings with the cautious course, not a referral (minor 4). Chapter 5 is unnamed (minor 7). On the graffiti order, "or such period in excess of twenty-four (24) hours as designated in writing" is kept, but "may" was wrong (minor 6).
6. **Q6, snow and stormwater.** Rows resting on the town's own pages are acceptable while NEEDS_REVIEW because the bodies attribute them ("The Town of Parker says", "the town calls it"). But Municode is reachable in Chrome, so read 10.01.020 and the stormwater chapter before these two rows are VERIFIED, and conform the bodies to the code. "$9.53 a month" is right.
7. **Q7, may/must, and/or, dropped exceptions.**
   - One may/shall flip (minor 6).
   - Dropped qualifiers: 301.2's "except as otherwise provided" (minor 5) and the definition's "specifically authorized" (minor 8).
   - No and/or flips.

## Apply
`/tmp/claude-1000/s/247620952700/scratchpad/parker-r1/tools/apply_r1.py IN_DIR OUT_DIR` (`python3 -I`; IN_DIR = OUT_DIR edits in place).

It reads both files as they are when it runs, so rows other agents append are kept. It refuses unless:
- each old text occurs exactly once in its own field of its own row;
- any other occurrence among the 8 rows' fields is itself targeted by the same edit (the PMC and weeds reach sentence);
- the clauses file is LF, has 20 fields per record and round-trips byte for byte before and after;
- only title, bodyText and notes of these rows change;
- the citations file is CRLF with 10 fields on every line, and its only change is the new line inserted after the last `edu-secondary-family-space-parker` line.

Dry run on copies of the files as of this check: 24 edits on 7 rows, 1 line added, OK. The ids and the other records were unchanged, and the quote check re-run on the output found 21 of 21.

## Log notes (not findings)
- **Before VERIFIED:** read in Chrome Municode 10.01.020 (snow), the stormwater utility chapter, ch. 11.16's other sections (the PMC's scope) and the LDO as now amended (ADUs after June 30, 2025; STRs). S1 and minor 4 stand however those read.
- **Territory:** the Community Development FAQ says "Many people who have Parker addresses actually do not live in the Town limits", and LDO 13.01.010(c)(1) applies "to all properties within the legal boundaries of the Town". The rows rely on "In Parker" and the code's own reach, as other city rows do. The app's "inside the place's limits" confirmation matters more here than usual.
- **ADU ban in PD districts:** 13.05.050(d)(1) says "all districts", while PD uses follow their Development Guides (13.05.020(e)(2)). The row's written-approval course covers both readings.
- **S1 affects the proposed flag:** the log's proposed "Exception due to local rule" flag on `edu-accessory-dwelling-unit-co` should, if added, also bear on the secondary family space.
