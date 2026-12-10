# [Local law] Delta County, unincorporated (GEOID 08029): independent check, round 2 (2026-12-10)

Checker: a fresh Claude Code agent. It worked read-only from:
- the saved corpus (`~/local-corpus-build/CO/delta-county/`);
- the 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`, titles 25 and 30);
- the census files;
- the DR 1003 transcript and the rate workbook (`~/local-corpus-build/CO/county-lodging-2026-12-02/`);
- the joined library (scratch copy, deleted);
- the VERIFIED Summit, Fremont, Montrose, La Plata and Adams County rows.

Nothing was fetched. Status and last_checked aren't touched.

The coordinator added one fact during the check: Claude Code's Chrome read of the online Land Use Code (`derived/chrome-online-code-2026-12-10.txt`, and the log paragraph "Chrome read of Delta County's online Land Use Code"). Finding S1 builds on it.

## Counts
- **Checked:** 9 rows and 36 citation lines (33 READ, 3 LEAD). Every line has 10 fields and CRLF endings, and READ and LEAD are right on each. The clauses file is LF only, with 20 fields in every record. `check-local.py` reports OK on the live files.
- **Findings:** 1 serious and 6 minor (one of the minor ones is for the log only).
- **Rows with no finding:** lodging tax, home grow and septic.
- **Fixes:** 16 field edits in 10 cells of 6 rows, 1 changed citation line and 4 added LEAD lines, all in `/tmp/claude-1000/s/073765674145/scratchpad/dl2/tools/apply_delta_county_r2.py`.
  - The script was tested on a scratch tree (`check-local.py` plus the five CO files it reads). Only the 10 named cells changed. Every byte before the first Delta County record and after the last edited record is unchanged. The clauses file is still LF only with 20 fields per record. The citations file is CRLF with 10 fields per line: one line changed and four added.
  - `check-local.py` on the scratch tree: OK.
  - A second run refuses (old text found 0 times) and writes nothing, and so does an unrecognized argument. The scratch tree is deleted; only `tools/` is kept.
- **Hashes:** all 59 `raw/` files match `SOURCES.txt`, and all 144 `MANIFEST.sha256` entries pass. The rate workbook row matches the notes: UNINCORPORATED 180206 DELTA, 6.5 = State 2.9 + County 2 + PSI 0.8 + HSD 0.8.
- **Quotes** (`tools/quotecheck_r2.py`): 119 quoted passages from the titles, bodies and notes, checked against `txt/`, `ocr/` and the DR 1003 transcript.
  - Every body quotation is found except the Table 2.b rentable-room row. The layout text splits that row across columns, so it was checked on the page image (PDF pages 43-44: "Up to 4 Rentable Rooms (e.g., Bed &Breakfast, Short- Term/Vacation Rental, etc.)" A in all six districts; 5-10 rooms L in all six; more than 10 rooms C, L, Ln, Ln, Ln, Ln; Campground/RV Park Ln, Ln, C, C, C, —).
  - The notes' misses are search terms, file names, the workbook row, the 2006-10 notes' paraphrases, a statute phrase ("area building code", read in title 30) and the round 1 heading quoted as old text.
- **Planted near-miss negatives:** 16, all absent, and 13 true twins, all found. One plant ("Allowed Uses do not require Site Plan Review") turned out to be real 2024 PDF text: chapter 8, section 1.A, PDF line 6709. It was replaced with another negative. It is useful evidence anyway: the online 8.1 now reads "Allowed Uses require Site Plan Review", so the PDF and the current code already differ at that section (S1).
- **Page images** (rendered, then deleted): Land Use Code PDF pages 43-44 (Table 2.b), and Ordinance 2006-10 page 5 (the "Abandoned" definition, matching the OCR).
- **Figures checked against the source:** all match.
  - Land Use Code: the 30-day definition; 4, 5-10 and 10+ rooms; 1 parking space per rentable room and 2 per home or ADU; 24 months; 2+ RV sites and 5+ park sites; 10 feet; 180 days (4.B.2.f).
  - Pre-HUD ordinance: June 15, 1976; 180, 120 and 90 days; 50 percent; $500-$1,000 and $100 a day.
  - Septic regulations: 2 people per bedroom for the first three, then 1; 75 gallons; 0.5 acre; more than 3 business days; 72 hours; 30 and 10 days; 25 percent.
  - Rubbish ordinance: six feet; 20, 90 and 5 days; 5 and 10 percent; $1,000 and $10.
  - Grow ordinance: 12 plants and four inches.
  - Fire ordinance: three feet; $50, $250, $500 and $1,000; (970) 399-2955.
  - Lodging: 2 percent and 6.5 percent; Lazear CDP 50 households, the only CDP among the county's places.
- **Statutes read:** 30-28-124 (whole), 30-28-124.5 and 30-28-210 (both repealed by HB 26-1239, effective August 12, 2026), 30-28-209(1), 30-11-107.5(1), (2), 30-15-402(1), (2)(a), and 25-10-113(1), (2). Each is stated correctly.
- **Parents** all exist and are active CO rows: `no-sublet-assign`, `edu-rent-tax-co`, `edu-accessory-dwelling-unit-co`, `edu-no-single-family-zone-lease-limit-rule-co`, `permitted-occupants`, `edu-nuisance-co`, `edu-cannabis-co`, `edu-habitability-operational-duties-co` and `edu-fire-code-standard-co`. The fire row's topic `fire-safety-grilling` under `edu-fire-code-standard-co` matches the VERIFIED La Plata, Montrose and Summit fire rows.
- **Other checks:**
  - Every row only adds.
  - No title or body carries research or process wording (searched for search, corpus, row, check round, lead, OCR, posted, transcript, Claude, Taylor, rule numbers and file names: none).
  - Every "for the courts" point has a cautious course that answers it: rentable rooms, the 2026-R-30 change of use, the cistern list, the Pre-HUD penalty and the multi-unit plant count.

## Round 1's 25 edits, each read in its sentence against its source
All are correct except where noted under S1, M1 and M2.
- **Rentable-room cautious course (STR row):** right. The term is undefined, Table 2.b lists a whole-home "Short-Term/Vacation Rental" under "Up to 4 Rentable Rooms", and the course (count each bedroom; four or fewer, the limited-use permit, or the Planning Department's written word) answers the question.
- **Resolution 2026-R-30 (STR and ADU rows):** the Planning page says it ("All new Table 2.b land uses, including 'Allowed Uses' (A), and changes of use require an Administrative Site Plan Review prior to site preparation, construction, or permit issuance"; adopted November 3, 2026, reception 771121), and the body attributes it to the page.
  - The round 1 log line "Resolution 2026-R-30: cited directly, not through the Planning page" is wrong; see M6.
- **Cistern rule (ADU row):** 5.3.B.3.a reads "1) ... ; or 2) ... ; and 3) ...", and Resolution 2026-R-26 proposes "or" to "and" ("erand" in the OCR, a strikeout), so the ambiguity and the stricter cautious course are right. The notes' "The FAQ page's cistern summary agrees" isn't right; see M5.
- **Pre-HUD (RV row):**
  - The "Abandoned" list now has all four items, but item (3) is reordered; see M1.
  - "At a minimum ... made safe" is right (section 4).
  - The penalty's cautious course answers the question. Section 8 incorporates 30-28-210(2), now repealed, and 30-28-209(1)(a) reaches an "area building code", which section 8 says the ordinance isn't.
  - $100 a day after the county court's order, and the lien as of recording, are right (section 8).
  - 4.B.2.f (180 days after notification) is right.
- **Household notes move:** right. The body now ends the quotation at "all areas and facilities", which is where the published definition stops.
- **Rubbish:**
  - "Can become" a lien is right (10.1: "may be assessed"; an assessment "shall be a lien").
  - Staff may act without a complaint (7.2) is right.
  - Section 11 (an emergency order without prior notice or hearing, then abatement and cost collection "in accordance with Section 10") is right.
  - Definition (d)'s last sentence is right.
  - Section 11 is in the citation line.
  - Definition (c) is still abbreviated; see M2.
- **Grow heading:** "Marijuana establishments" fits Ordinance 2013-01 as its title and the 2018-01 recital describe it.
- **Fire:**
  - "All or portions" (II.c) is right.
  - The three smoking exceptions (X.a.i.3) and the spark arrester item (X.a.i.5) are right.
  - Stage I item 4's explosives, exploding targets and tracer ammunition are still left out; see M4.

## Serious findings

**S1. The four Land Use Code rows can't rest on the 2024 PDF yet. Round 1's notes sentence says they can.** The online code's ordinance history (read in Chrome 2026-12-10, page text, not a saved copy) lists Resolutions 2026-R-22 and 2026-R-23 (both September 15, 2026) besides 2026-R-30. Its per-section HISTORY lines don't record every amendment: 8.1 already reads "Allowed Uses require an Administrative Site Plan Review pursuant to Chapter 7, Section 2.B prior to commencement of use or site preparation", 2026-R-30's change, under a history listing only 2024-R-03.
- This check found the same split from the other side. The 2024 PDF's chapter 8, section 1.A says "Allowed Uses do not require Site Plan Review".
- So round 1's inference doesn't hold. That inference was that the section histories in Resolution 2026-R-26, ending at 2024-R-03, show the PDF is current apart from 2026-R-30.
- R-22's and R-23's subjects are unknown, and neither is in the corpus. The county's "Land Use Code Update" page names only 2026-R-30 as an "Adopted Update", which doesn't show that R-22 and R-23 leave these sections alone.
- **Answer to the brief's question:** no. The Land Use Code rows must wait for the current code (download pending, needs-taylor item 45) and stay NEEDS_REVIEW after their check rounds until it is compared.
- **Rows that rest on Land Use Code text R-22 or R-23 could have changed:**
  - `edu-short-term-rental-delta-county`: ch. 1 2.C.4; ch. 2 2.A.2 legend and Table 2.b; ch. 4 3.A, 3.B and Table 4.a; ch. 13; ch. 14 definitions.
  - `edu-accessory-dwelling-delta-county`: Table 2.b; ch. 2 4.B.1, 4.B.5, 4.B.6; ch. 5 3.B.3; ch. 4 3.B, 3.D.4 and Table 4.a; ch. 13; ch. 14.
  - `edu-rv-tiny-home-dwelling-delta-county`: ch. 2 2.C, 3.B, 4.B.2 and Table 2.b; ch. 13; ch. 14. Its Pre-HUD bullet rests on Ordinance 2006-10 as posted, but the online code carries that ordinance as appendix A.8, with a history of "Ordinance No. 2006-10, 12/11/2006" and 2024-R-03, so compare A.8 too.
  - `edu-household-definition-delta-county`: ch. 1 2.C.4; ch. 14 "Household"; Table 2.b (Residential Assisted Living).
  - The search snippet the Chrome read saved shows the online Table 2.b rentable-room lines and ADU line unchanged (A in all six districts; 5-10 rooms L; more than 10 C, L, Ln, Ln, Ln, Ln). That covers those lines only.
- **Rows that rest on other sources and don't depend on the Land Use Code:**
  - `edu-lodging-tax-delta-county`: DR 1003, the CDOR rate table, C.R.S.
  - `edu-rubbish-delta-county`: Ordinance 2022-01.
  - `edu-home-marijuana-grow-delta-county`: Ordinances 2018-01 and 2013-01, C.R.S.
  - `edu-septic-delta-county`: the 2026 OWTS Regulations and Appendix A, C.R.S. It cross-refers to the STR row only for the guest limit, which is OWTS 1.11.1.
  - `edu-fire-restrictions-delta-county`: Ordinance 2024-02, C.R.S.
  - R-22 and R-23 are resolutions listed in the Land Use Code's history. The ordinances were adopted separately, so they are less exposed. The download's appendix should still be compared for any ordinance it carries; this is low risk.
- **Lead for the comparison:** the online 8.1 says Allowed Uses need review "prior to commencement of use or site preparation". That bears on the STR row's point, now for the courts, of whether starting short stays in an existing home needs the review. Reread that sentence against the downloaded text.
- **Fix:** in the notes of the four rows, replace round 1's "so the rows rest on the PDF ..." clause with the round 2 finding. Add a LEAD citation line to each of the four rows for the current online text (Resolutions 2026-R-22, 2026-R-23 and 2026-R-30; history read, amended sections not read). No body change: the bodies don't claim the code is current.
  - Old (notes, each of the four rows): `so the rows rest on the PDF as the code current through Resolution 2024-R-03, plus Resolution 2026-R-30 as the Planning page reports it (lead: compare Table 2.b, the 2.A.2 legend and chapters 13 and 14 with the online code when it can be read).`
  - New: `which suggested the rows could rest on the PDF as the code current through Resolution 2024-R-03 plus Resolution 2026-R-30. Check round 2: they can't yet. The online code, read in Chrome 2026-12-10 (...chrome-online-code-2026-12-10.txt; page text, not a saved copy), lists Resolutions 2026-R-22 and 2026-R-23 (both September 15, 2026) in its ordinance history besides 2026-R-30, and its section HISTORY lines don't record every amendment (chapter 8, section 1 already reads '...' under a history listing only 2024-R-03), so R-22 and R-23 are unread and may change the Land Use Code sections this row rests on (the online search snippet's Table 2.b rentable-room and ADU lines match the PDF). The row stays NEEDS_REVIEW until the current code is downloaded and compared (needs-taylor item 45; LEAD line).`
  - New citation line (one each, after the row's chapter 1 and 13 line; for the household row, after its Land Use Code line): `<id>,LANDLORD_EDUCATION,08029,"Delta County Land Use Code, current online text (hosting.civiclinq.com; Resolutions 2026-R-22 and 2026-R-23, Sept. 15, 2026; 2026-R-30, Nov. 3, 2026)",LEAD,NEEDS_REVIEW,,2026-12-10,,"Ordinance history read in Chrome 2026-12-10; the amended sections not read (download pending, needs-taylor item 45)."`

## Minor findings

**M1. RV row: the Pre-HUD "Abandoned" item (3) is reordered, and two details are dropped.** Item (3) is quoted on the page image: "one in a condition which presents a substantial danger or hazard to public health, safety, or welfare, which is unused by the owner, which is uninhabited because of deterioration or decay, which condition constitutes a fire hazard, or subjects adjoining property to danger or damage by storm, soil erosion, or rodent infestation, or which becomes a place frequented by trespassers and transients seeking a temporary hideout or shelter".
- **Item (3):** the body made "a danger to the public" one alternative among four and dropped "substantial" and the storm, erosion and rodent damage.
- **Item (4):** the body dropped "on the same property".
- **Removal:** sections 4 and 5 say removed "from Delta County or otherwise disposed of in a legal manner"; the body says "removed or disposed of".
- **Exhibit A list:** the summary leaves out the gas piping test (item 5).
- **Fix:** restate item (3) in its own order, keep "same property", "removed from the county or otherwise legally disposed of" (both places), and list the tests as "electrical and gas piping tests, and water and sewer pressure tests" with "gypsum board linings" (Exhibit A item 2). Add a notes sentence.

**M2. Rubbish row: definition (c), the junk mobile home, is cut to "uninhabited because of decay and a hazard".** Definition (c) is the same closed definition as Pre-HUD item (3), and the cut drops the trespasser and neighbor-damage branches.
- **Fix:** restate it whole, worded as M1. Add a notes sentence.

**M3. STR row: the septic limit reads as a count whose flow exceeds the permit.** The current text is "the lesser of ... and the number whose wastewater would exceed the septic system's permitted flow". OWTS 1.11.1.a(ii) ("The occupant count that would result in total wastewater flow exceeding the permitted flow") means the count at which the flow would go over. The cautious course already reads it that way.
- **Fix:** "and the number of occupants beyond which wastewater would exceed the septic system's permitted flow". Add a notes sentence.

**M4. Fire row: two gaps.**
- **Stage I item 4:** X.a.i.4 is "explosives or fireworks of any kind ... to include the use of exploding targets or tracer ammunition"; the body says only "fireworks".
- **The surcharge:** 30-15-402(2)(a) adds a $10 surcharge on conviction under any part 4 ordinance (Ordinance 2024-02 rests on 30-15-401). The rubbish and grow rows and the VERIFIED Summit fire row state it; this row doesn't.
- **Fix:** "explosives and fireworks (exploding targets and tracer ammunition included)"; "...under the state's statutes; state law adds a $10 surcharge on conviction (sections XII to XIV; C.R.S. 30-15-402(1), (2)(a))". Change the citation line `C.R.S. 30-15-401(2)(a)(I); 30-15-402(1)` to `"C.R.S. 30-15-401(2)(a)(I); 30-15-402(1), (2)(a)"`. Add a notes sentence.

**M5. ADU notes: the FAQ doesn't "agree with" 5.3.B.3; it takes one reading.** The FAQ says a cistern "may be allowed when the property being developed is located within the service area of a purveyor (agreement from purveyor) or if no other water source is available and the development consists of no more than one (1) dwelling unit and one (1) ADU". That ties the limit to the no-other-source case only, the less strict reading. The FAQ is a summary, so the body's ambiguity sentence and stricter cautious course stand.
- **Fix (notes only):** say so.

**M6. Log only (not in the script; for whoever applies round 2):**
- In "Delta County: round 1 applied", the line "Resolution 2026-R-30: cited directly, not through the Planning page" should read "Resolution 2026-R-30: its adoption date stated; still attributed to the Planning page". The bodies say "The county's Planning page says that, under Resolution No. 2026-R-30, adopted November 3, 2026, ...".
- Round 1's two proposed log edits weren't applied:
  - The drafting section's "Overlap with the towns" still says "DR 1003 lists no Delta County town with its own lodging tax". The transcript copied only the Boulder and Weld municipal rows.
  - Judgment call (1) doesn't mention the "Historical Land Use Code" label. With S1, it should now say the rows await the current code.
- Round 1's "So the rows rest on the PDF as the code current through 2024-R-03 plus 2026-R-30" is superseded by the Chrome paragraph and S1.

## Answers to the brief's checks
- **Can the rows rest on the 2024 PDF?** No; see S1. The four Land Use Code rows wait for the current code. The other five don't depend on it.
- **ADDS only, with exceptions kept:** yes, after M1, M2 and M4.
- **Nothing beyond the sources, titles included:** yes. The RV title's "Rented ... Can Stay" follows 3.a. The rubbish title's "Can Become" follows 10.1.
- **Definitions and closed lists kept whole:** the Pre-HUD "Abandoned" list (M1) and rubbish definition (c) (M2) are now whole. The other definitions are restated faithfully: short-term rental, household (quoted), ADU, residential property, plant, open fire, and "Owner" in Ordinance 2022-01 (quoted).
- **Court-only points:** each has a cautious course that answers it.
- **Research or process wording in titles or bodies:** none.

## Rule 80: passages last edited (read these against the source after applying)
- **Round 2 (this script):**
  - RV body: the Exhibit A list, the "Abandoned" definition and both "removed from the county or otherwise legally disposed of" phrases.
  - Rubbish body: definition (c).
  - STR body: the septic limit clause.
  - Fire body: the Stage I explosives phrase and the surcharge sentence.
  - Notes of STR, ADU, RV, household, rubbish and fire.
  - Citation lines: the fire C.R.S. line and the 4 new LEAD lines.
- **Round 1 (already read in this round):** the STR rentable-room course and the 2026-R-30 sentence (STR, ADU); the ADU cistern sentence; the RV Pre-HUD penalty and 4.B.2.f; the household quotation's end; the rubbish 7.2, 8.3/closing, 10.1 title, 11 and (d) passages; the grow heading; the fire "part ... they cover" and Stage I smoking and spark arrester passages.

## Files
- **Apply script:** `/tmp/claude-1000/s/073765674145/scratchpad/dl2/tools/apply_delta_county_r2.py`.
  - Usage: `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/dl2/tools/apply_delta_county_r2.py [--dry-run] [--dir DIR]`. DIR defaults to the live `lease-clause-library/local`.
  - It edits only the named fields of the named rows and the named citation lines.
  - It refuses any edit whose old text isn't found exactly once, refuses unrecognized arguments, and writes nothing if any edit fails.
  - It keeps the clauses file LF and the citations file CRLF, and never edits verification_status or last_checked.
- **Quote check:** `/tmp/claude-1000/s/073765674145/scratchpad/dl2/tools/quotecheck_r2.py` (`python3 -I ... [DIR]`).
