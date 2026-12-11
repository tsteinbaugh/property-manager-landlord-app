# [Local law] Grand County, unincorporated (GEOID 08049): independent check, round 2 (2026-12-10)

Checker: a fresh Claude Code agent, round 2 of at most 3 (SOP rule 80). I worked read-only from:
- the saved corpus (`~/local-corpus-build/CO/grand-county/`: `txt/`, `ocr/`, and the scans still in `raw/`);
- the saved 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`, titles 25, 29, 30), each section read whole;
- the 8 rows and their 38 citation lines, found by id (the citation lines now sit at 4080-4117, three higher than in round 1, because other units' lines were added above them);
- the decision log's two Grand County sections, the round 1 report, and the Fort Morgan and Aspen round 2 and 3 reports.

Nothing was fetched from the web. Status and last_checked are untouched. I read two page images in scratch (October 6 minutes page 2; Ordinance No. 6 page 2) and deleted them afterwards.

## Result
- **Rows checked:** 8. **Citation lines checked:** 38 (32 READ, 6 LEAD), all CRLF, 10 fields.
- **Findings: 0 serious, 4 minor.** The round is **not clean**.
  - The four minor findings touch 3 rows: short-term rental, camping and blight.
  - The other five rows have no finding: registered offenders, accessory dwelling, septic, fire and lodging tax.
- **Fixes:** 8 field edits on 7 cells in 3 rows (title, bodyText, notes). No citation line changes.
  - Script: `/tmp/claude-1000/s/073765674145/scratchpad/gc2/tools/apply_grand_county_r2.py`.
- **All eight rows can be VERIFIED after this round,** once Claude Code applies the fixes and does the rule 80 read below. Round 3 isn't needed for the closing test. Whether to run it anyway is Claude Code's call; the edits are small.

## Round 1's edits, checked fresh
- **S1, short-term rental revocation** (Zoning 14.7.14.a, 14.7.15; `txt/dc-27506-zoning-regulations.txt` lines 4446-4549).
  - **What holds:**
    - "suspend or revoke ... at any time" rests on 14.a ("may suspend or revoke a Short-Term Rental Permit, and/or bring enforcement proceedings ... at any time for failure to comply"). 15's lead says only "may revoke", but 15.a governs "Any such decision for suspension or revocation". And 14.7.12 makes failing to comply with any law a violation of the short-term rental regulations, so 14.a's suspension also reaches the law violations. **"suspend or revoke" is right.**
    - The hearing on at least 10 days' written notice (15.a), the findings (15.a(1)) and the one year (15.b) match.
  - **The condition the drafter raised:** 15.a(1) reads "... endanger the public health, safety or welfare, including peaceful use of property by others, or the Property Owner or Property Manager has failed to resolve repeated violation after notice of violation, **and requires immediate revocation or suspension** of the Short-Term Rental Registration."
    - It is a second, conjunctive finding that limits the Board. Leaving it out makes the bar for losing a permit look lower than it is.
    - That errs toward caution for the landlord, so the finding is **minor**. But it is a dropped condition, so it goes in (m1).
    - 15.a(2), "may take other action, in its sole discretion", is added in the same edit. It tells the landlord a lesser outcome is possible.
- **Fire row:**
  - **The minutes.** Page 2 of the October 6, 2026 minutes, read on the image: "Sheriff Schroetlin recommended allowing the current Stage 1 resolution to expire naturally at the end of the day on October 8, 2026 ...", and "Board Chair Edward Raegner and Commissioner Randy George voiced full support". Page 1 lists three commissioners present (Raegner, Linke, George). Page 4 is signed ("Approved this ... day of October, 2026", the Chair, attested by the Clerk). "recommended allowing ... to expire" and "two of the three commissioners voiced support" are right.
  - **The towns sentence.** The Fire Restrictions page reads "each municipality (town) within Grand County retains the authority to implement its own fire restrictions". It is now attributed to the page. Right.
  - **"or undeveloped area".** Ordinance No. 20 D.3 reads "Locating open fires more than 30 feet from any structure or undeveloped area." Right.
  - **Ordinance No. 19:**
    - 8.7's "unless an Air Curtain Destructor is used" is right;
    - 13.3's "or the maximum fine allowed per statute, whichever is less, in addition to penalties and surcharges identified in section 30-15-402" is right;
    - 12.2's restitution is conditioned on a violation that "causes a fire that requires response from the local fire protection district or Sheriff's Office responders". Right.
  - **Currency.** I re-read the agendas. The standing Sheriff item "Fire Conditions / Restrictions and Action" is on the August 25, September 1, September 8 and October 6, 2026 agendas. It is on none of the nine from October 13 to December 8. No later agenda names fire, burn or restriction except the October 20 "FirePermits Contract". Round 1's conclusion holds. (It listed September 1, 8 and October 6; August 25 also carries the item, which changes nothing.)
- **Blight, "unused tires" and the restored phrases.** I read I.A.4 on the page 2 image: "parts of machinery or motor vehicles parts, and unused tires, ... remnants of wood, metal, plastic, ... or any other material or other castoff material of any kind, whether or not the same could be put to any reasonable use." The row matches.
- **Septic:**
  - **43.4.B.8** (lines 1048-1052): "A permit must be required for the expanded use of an OWTS, or replacement of existing components, including the septic tank, ..., as determined by Grand County Building & Sanitation. The OWTS must be replaced or modified to handle the increased design flow unless ...". The row's "as the county determines, for expanded use of a system or replacing its components, such as the septic tank; for expanded use, the system must be replaced or modified ... unless it is already adequately designed and built for it" is right.
  - **The covenant's item 2** (`txt/dc-23777-owts-declaration-covenants.txt`): "If at any time hereafter, the on-site wastewater treatment system shall adversely affect the quality of the waters of this County, the owner ... shall use such other sewage disposal system as will maintain the quality ...". The row's "to use another disposal system if the system ever harms the quality of the county's waters" is right. It is attributed with the page.
- **ADU:**
  - 13.1.2.f opens "On properties served by household use only wells and commercial wells"; the title and the cautious course now name both. Right.
  - 13.1.1.c: "the property must be located outside of a designated Growth Area ..., and the structure shall be set back a minimum of 100 feet from all property lines. Additionally, a Notarized Affidavit of Non-Habitation must be executed". The row matches.
- **Camping:**
  - **11.8.5:** mobile home parks are a Section XI special use, by special review in M (7.1) and Business (9.1, line 902). Right.
  - **The notes' district list.** Private camping is:
    - permitted in Forestry and Open (line 610, "subject to the provisions of Section 11.8");
    - by special review in Accommodations (533), Mobile/Manufactured Home (697), Tourist (795) and Business (901).
    - The notes match. Commercial camping is by special review in Accommodations (532), Forestry and Open (613), Tourist (794) and Business (900).
- **The HB 26-1239 citation lines:**
  - Fire line 4108 and blight line 4111 read "30-15-402(1) (as amended by HB 26-1239, eff. Aug. 12, 2026), (2)(a)". The statute's source note: "L. 2026: (1) amended, (HB 26-1239), ch. 207, p. 1181, § 3, effective August 12." Right.
  - The four zoning rows' "30-28-124(1), (2), (3) (as amended by HB 26-1239 ...)" is right because 30-28-124's source note says "L. 2026: Entire section amended, (HB 26-1239) ... effective August 12". 30-28-124.5 is "Entire section repealed, (HB 26-1239) ... effective August 12".

## Quotes and near-misses
- **The check:** my own tool (`tools/qc2.py`) took every double-quoted passage in the 8 titles and bodies, split at ellipses, and normalized each to letters and digits. It searched `txt/`, `ocr/` and the DR 1003 transcript.
- **Result:** 19 passages, 18 found. The miss is OWTS 43.2.D.1, which runs across a page footer and the "43.3 Definitions" running header. I read it whole at lines 117-125, and the row's sentence matches word for word.
- **Planted near-misses:** 15, all absent:
  - "requires immediate revocation or suspension of the Short-Term Rental Permit";
  - "may suspend or revoke a Short-Term Rental Permit at any time";
  - "A Short-Term Rental Permit is required for any dwelling";
  - "shall be of a bear proof design at all times";
  - "unless related by blood or marriage to all other occupants";
  - "one (1) registered sex offender over the age of 21";
  - "The owner shall be responsible for maintenance of an OWTS";
  - "extends over all unincorporated areas and over all municipal corporations that maintain";
  - "or is regularly used as an additional dwelling";
  - "There shall be no fee to the owner of the parcel";
  - "will not be rented, leased, or occupied";
  - "owned, leased or occupied by such person";
  - "Failure by the owner and the occupant to remove";
  - "and can be turned off";
  - "FOR A PERIOD OF LESS THAN THIRTY (30) DAYS".
- **A dropped negative:** a 16th planned negative, "LESS THAN THIRTY (30) DAYS", was found. It is the zoning regulations' own definition 69 ("Temporary means less than thirty (30) days"), not a misquote, so I replaced it with the last one above.
- **The fixes add no body quotes.**

## Findings (all minor)

**m1. Short-term rental: 14.7.15.a(1)'s last condition was left out (the drafter's question).**
- **Source:** "A decision to suspend or revoke a Permit must be supported by facts showing that violations ... endanger the public health, safety or welfare, including peaceful use of property by others, or the Property Owner or Property Manager has failed to resolve repeated violation after notice of violation, and requires immediate revocation or suspension of the Short-Term Rental Registration." Also 15.a(2): "The Board of County Commissioners at the public hearing, may take other action, in its sole discretion as they deem appropriate."
- **Old:** `or that repeated violations went unresolved after notice, and it lasts one year (section 14.7.14.a, 15).`
- **New:** `or that repeated violations went unresolved after notice, and that immediate suspension or revocation is required; the Board may instead take other action as it sees fit, and a suspension or revocation lasts one year (section 14.7.14.a, 15).`
- **Why minor:** the omission overstated the county's power, the cautious direction, but it is a dropped condition on a "may".

**m2. Short-term rental: 14.7.10's noise rule was widened.**
- **Source:** "While occupying or visiting a Short-Term Rental, no person shall make, cause or Permit unreasonable noise to be emitted from the Short-Term Rental that is audible upon private premises in excess of the limits set forth in Title 25, Article 12 ..., or constitutes disorderly conduct under C.R.S. § 18-9-106".
- **The problem:** the row's "or commit disorderly conduct" reaches any disorderly conduct. The source reaches only noise that is disorderly conduct, and it also covers "cause or permit".
- **Old:** `and no one may make unreasonable noise beyond the state's noise limits or commit disorderly conduct;`
- **New:** `and no one occupying or visiting the rental may make, cause or permit unreasonable noise from it that exceeds the state's noise limits or is disorderly conduct;`

**m3. Camping: the title and the cautious course make all camping unpaid.**
- **Title:** "Camping Is Short, Unpaid and Only on 35 Acres or More" states 11.8.2's private camping limits as if they covered all camping. Commercial camping is camping "for a fee" (definition 16), a special review use in the Accommodations, Forestry and Open, Tourist and Business districts. The row's own second bullet describes it. This is the same kind of title widening Aspen's round 2 m9 and Fort Morgan's m5 fixed.
  - **Title old:** `Camping Is Short, Unpaid and Only on 35 Acres or More;`
  - **Title new:** `Private Camping Is Short, Unpaid and Only on 35 Acres or More;`
- **Cautious course:** "don't rent a camper, RV, tent or other camping unit on your land to anyone, for a night ...: private camping can't be paid for". That passes over the lawful paid route. The advice stays; the reason now names it.
  - **Old:** `private camping can't be paid for, and an RV lived in that way`
  - **New:** `private camping can't be paid for (paid camping is commercial camping, which needs the county's special review), and an RV lived in that way`

**m4. Blight: "may get" a warrant states a court's act as the county's.**
- **Source:** III.A(1)(4) and (2): the Director "may apply to the County Court for an administrative entry and seizure warrant by affidavit". Whether to issue it is the court's decision. Fort Morgan's round 2 m5 fixed the same kind of thing.
- **Old:** `the county may get an administrative entry and seizure warrant from the County Court to remove it.`
- **New:** `the county may apply to the County Court for an administrative entry and seizure warrant to remove it.`

Each fixed row's notes get a "Check round 2 (2026-12-10): ..." sentence before the drafting sentence.

## Full pass: checked and right
- **Short-term rental:**
  - 14.7.1 to 13 read whole (lines 4305-4445), and so were definition 73, 18.1, 19.1 and 19.2.
  - The seven district lists are E, R, A, F, M, T and B. The Unclassified district has no short-term rental use, and the row doesn't claim one.
  - The figures match: 16, design volume plus 2, one hour, five business days, 24 hours, fifteen feet, 7:00 PM to 7:00 AM, warning, $500, $1,000, the fourth within two years, 10 days, appeal within 10 days, 30 and 10 days under 18.1.1.
  - "renewal is discretionary and may be denied or conditioned" and "platforms must require it" keep the source's may and shall.
  - The fee is attributed to the undated page. The page says: "The fee is $100 per occupant" of the maximum advertised occupancy, and "Grand County is unable to issue short term rental permit fee refunds".
  - The address sign's "No other identification signs are permitted" (14.7.7.f) isn't stated. That is outside what a landlord needs; no change.
- **Registered offenders:**
  - Definitions 22, 23, 25 and 27 match, and 27's last sentence is quoted exactly.
  - 29-20-111(3) and (4) read whole: the statute bars limits "based on familial relationship" and keeps only (a) and (b). "is for the courts" with the stricter cautious course stands.
  - The parent's sentence exists once in `clauses/CO.csv` ("no limit on how many registrants may share a dwelling"). The proposed flag is unchanged from round 1 and holds.
  - **Title:** "Unless Each Is Related to Everyone Else There" is the stricter reading, as the cautious course is, and matches the VERIFIED Routt row. No change.
- **Accessory dwelling:**
  - 13.1.2.f (i to vi) and g (i to iv) read whole. The 50 percent or 1,500 square feet figure, the continuous enclosure, the kitchen test (stove or oven, 240-V hookup or gas piping, a refrigerator over 6 cubic feet) and the caretaker sentence (limited to household-use-only wells, as in the row) all match.
  - The 400 square feet is definition 25.
  - **The title's "May Not Be Rented"** is shorter than f.iii's "by a party other than a member of the family". The body and the cautious course give the full test, and the title errs toward caution. Observation only, no change.
- **Camping:**
  - 11.8.1, 11.8.2 (a to d, exemption) and 11.8.5, 6 read whole, and so were 7.1, 13.1.2.h and definitions 16, 61 and 68 (lines 5039-5282).
  - The figures match: 35 acres, fourteen days in any three consecutive months, 150 days, one continuous year from the footing inspection. Both quotes are exact.
- **Septic:**
  - 43.2.D.1, 43.4.B.1, 7, 8, D.1, K to M, O.2 to 4, P and Q, and 43.14.A, B, D.4, 5 read whole. The figures match: two business days, 48 hours, thirty days, $50 a day, thirty days to appeal.
  - The penalty paragraph matches 25-10-113(1)(a), (b), (c), (f), (g), (2) and (3), read whole. Round 1's note on the omitted (d), (e) and catch-all stands; the VERIFIED Chaffee, Logan, Delta and Teller rows do the same.
  - The fees are on the undated page and attributed: "$850 for new OWTS and for complete system replacements or $400 for septic repairs".
  - The page's covenant summary ("within 400 feet of the property line") is rightly not stated; the form doesn't say it.
- **Fire:**
  - Ordinance No. 20 read whole (A to H and the certificates). B.1.a, e, f and g, B.2, C.1 to 4 (stated as "such as"), D.1 to 4 and 8, and F.1 to 4 match. The B.1.e quote is exact.
  - Ordinance No. 19 sections 4, 6 to 8, 12 and 13 match. Resolution 2022-06-16 gives the effective date of August 13, 2022.
  - The statute sentence matches 30-15-402(1) and (2)(a), read whole: "Except for a traffic offense"; "upon conviction"; $1,000; the $10 surcharge.
  - **The title's "Start and End by Board Resolution"**: the ordinance's recitals say restrictions are "instated and rescinded by resolution", and A.1 to 3 have each resolution set its own duration. That is how the October 2026 restriction ended. No change.
- **Blight:**
  - I.A.1 to 5, II.A and B, III.A and B, IV.A to C and V match the OCR and the page images.
  - The figures match: twenty days, 5 percent, sixty days, 10 percent, ten acres, one acre, $1,000, $10. The penalty paragraph matches II.B and 30-15-402(1), (2)(a).
  - The Board's November 10, 2026 agenda does list "Resolution 2026-11-08, Certification of Blight Violation Penalties".
  - **The title's "With Notice and County Removal at Your Cost"** names the process the ordinance sets out and doesn't say the county will remove. No change.
- **Lodging tax:**
  - 30-11-107.5(1) and (2)(a) to (c) read whole.
  - The county page reads "Effective January 1, 2025, Grand County's Lodging Tax rate is 2 percent" and "approved by voters in the November 5, 2024 General Election". The same page says a Colorado sales tax license is needed to collect "State Sales Tax, County Sales and Lodging Tax".
  - The ballot quote and "(Winter Park omitted)" are exact.
- **Research wording:** no title or body uses research words ("read", "posted", "found", "search", "LEAD", "scan", "check round", "Claude", "Taylor", row ids). The only hit is "the address posted", which is the rule's own subject.
- **Page advice stated as rules:**
  - Every page-sourced statement is attributed: the STR fee and refunds, the septic fees and covenant, the towns' fire restrictions, and the lodging page's license and voter approval.
  - The cautious courses are worded as advice ("the cautious course is", "So don't ...").
- **Penalty paragraphs, against the statutes read whole:**
  - **30-28-124:** the four zoning rows' paragraph matches (1)(a), (1)(b)(II), (1)(d), (1)(f), (2)(c) and (3)(a).
  - **30-15-402:** the fire and blight rows match (1) and (2)(a).
  - **25-10-113:** the septic row matches, as above.
- **Exceptions kept:**
  - Blight: I.A.5 and V (stated whole in substance), the 30-day closed container.
  - Fire: the smoking exceptions, Ordinance No. 19's no-permit fires, the air curtain.
  - ADU: the caretaker sentence, the wet bar (not stated; it is only an example of what passes the kitchen test).
  - Camping: the seasonal crews exemption.
  - Septic: "unless the responsibility has been contractually assigned".

## The closing test, row by row
A row closes only when every rule rests on regulation text printed whole in a dated county document, the county's own dated, signed ordinance, resolution, form, handout or minutes, or statutes read whole. An undated page may carry only attributed statements that no rule depends on.

| Row | VERIFIED after this round? | Rests on |
|---|---|---|
| `edu-short-term-rental-grand-county` | **Yes**, after m1 and m2 are read | Zoning Regulations (printed whole; cover dated July 28, 2026; amendments list through Resolution 2026-7-16, August 11, 2026) 14.7, 18.1, 19.1, 19.2, definition 73; 30-28-111(1), 30-28-124 whole. The fee and refunds are attributed to the undated page, and no rule depends on them. |
| `edu-registered-offenders-grand-county` | **Yes** (no edits) | Zoning Regulations definitions 22 to 25 and 27, 18.1, 19; 29-20-111 and 30-28-124 whole. |
| `edu-accessory-dwelling-grand-county` | **Yes** (no edits) | Zoning Regulations 13.1, definition 25, 18.1, 19; 30-28-124 whole. Guideline 2016-1 and 29-35 stay residual leads; the row states nothing from them. |
| `edu-camping-rv-living-grand-county` | **Yes**, after m3 is read | Zoning Regulations 7.1, 9.1, 11.8.1, 2, 5, 6, 13.1.2.h, 14.7.11, definitions 16, 61, 68; 30-28-124 whole. |
| `edu-septic-grand-county` | **Yes** (no edits) | OWTS Regulations (adopted 2014, amended July 10, 2018, effective August 24, 2018; printed whole); 25-10-113 and 38-12-506 whole. The fees and the covenant are attributed to the undated page and blank form, and no rule depends on them. The towns' own agencies stay "can reach". |
| `edu-fire-restrictions-grand-county` | **Yes** (no edits) | Ordinance No. 20 (recorded, signed) and No. 19 with Resolution 2022-06-16 (signed); the signed minutes of September 8 and October 6, 2026; dated agendas through December 8, 2026; 30-15-401 and 30-15-402 whole. Nothing waits on Resolution 2026-9-5's text. |
| `edu-blight-grand-county` | **Yes**, after m4 is read | Resolution 2022-3-1 and Ordinance No. 6 (recorded, signed); 30-15-402 and 38-12-505 whole. |
| `edu-lodging-tax-grand-county` | **Yes** (no edits) | Resolution 2024-8-7 (recorded, signed); 30-11-107.5 whole; 39-26 as read for the VERIFIED Logan and Teller rows. |

**Judgment call on the lodging row.** The rate actually collected (2 percent, Winter Park omitted) rests on DR 1003 (July 2026). That is a dated publication of the Department of Revenue, which collects the tax under 30-11-107.5(2)(a); it is not a county document. The January 1, 2025 date and the voter approval are attributed to the county page. This is the footing the VERIFIED Logan and Teller County lodging rows closed on, so I count it as meeting the test. The canvass LEAD stays residual.

## Rule 80: passages for Claude Code to read after applying
- **Short-term rental:**
  - the sentence ending "(section 14.7.14.a, 15).", against 14.7.15.a(1) and (2) at `txt/dc-27506-zoning-regulations.txt` lines 4526-4548 (m1);
  - the "Quiet and camping" bullet's noise clause, against 14.7.10 at lines 4420-4425 (m2).
- **Camping:**
  - the title, against 11.8.2 (lines 1168-1195) and definition 16 (lines 5039-5043);
  - the cautious course's parenthesis, against definition 16 and the special review lists (lines 532, 613, 794, 900) (m3).
- **Blight:** the "Notice and removal" sentence, against III.A(1)(4) and (2) in `ocr/dc-20288-res-2022-3-1-ord-6-blight.ocr.txt` page 3 (m4).
- **Notes:** the three rows' new "Check round 2" sentences.

## Apply script
`/tmp/claude-1000/s/073765674145/scratchpad/gc2/tools/apply_grand_county_r2.py`

- **Usage:** `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/gc2/tools/apply_grand_county_r2.py [--dry-run] [--root DIR]`. DIR defaults to the live `lease-clause-library/local/`. Any other argument is refused.
- **What it edits:** named fields (title, bodyText, notes) of 3 rows by id in `local-clauses-CO.csv`, byte-exact. The file stays LF only, and quoting is kept. It changes no citation line and doesn't write `citations-local-CO.csv`.
- **Refusals:** every old text must be found exactly once in its field, or nothing is written.
- **Scratch test:**
  - I ran it on a scratch tree holding `check-local.py` and its five CO files (places, local clauses, citations, topics, subjects).
  - Dry run, then the real run: 8 field edits on 7 cells in 3 rows. Afterwards there were 872 records before and after, no CR bytes, and only the 7 named cells differed (checked cell by cell). The citations file was byte-identical.
  - `check-local.py`: OK.
  - A second run refused ("old text found 0 times") and wrote nothing. `--bogus` was refused.
- **Live:** `--dry-run` against the live files passes.

## Log notes (not in the script)
- The citation lines for Grand County are now 4080-4117. Round 1's line numbers (4077-4114) are three lower than today's, because other units' lines were added above them since.
- Round 1 named September 1, September 8 and October 6 as the agendas carrying the Sheriff's fire item; August 25 has it too. This doesn't change the currency finding.
