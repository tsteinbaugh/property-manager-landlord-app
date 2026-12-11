# [Local law] San Miguel County, unincorporated (GEOID 08113, statutory county): independent check, round 2 of 3 (2026-12-10; SOP rule 80)

Checker: a fresh Claude Code agent that didn't draft the rows or run round 1. Read-only on the repo apart from this report. Nothing was fetched from the web. Status and last_checked are not touched. Page images were rendered in scratch one or two at a time, read, then deleted.

## Result
- **Findings: 0 serious, 2 minor.** The round is **not clean** (two small fixes), but neither finding changes what a row tells a landlord: both remove a dependence on the undated section 5-30 excerpt from rows meant to close without it.
- **Rows with no finding:** septic, and (on the lighter pass) short-term rentals, deed-restricted rentals and fire restrictions.
- **Fixes:** 5 field edits on 4 cells in 2 rows (lodging bodyText and notes, ADU bodyText and notes). No citation line changes. Script: `/tmp/claude-1000/s/073765674145/scratchpad/sm3/tools/apply_san_miguel_county_r2.py`.
- **Can be VERIFIED after this round:** ADU, septic and lodging tax, once Claude Code applies the fixes and does the rule 80 read below. Round 3 isn't needed for their closing test (the Grand County round 2 practice); whether to run it anyway is Claude Code's call.
- **Still wait on needs-taylor item 65:** short-term rentals, deed-restricted rentals, fire restrictions (unchanged from round 1; reasons below).

## What was read
- `docs/local-law.md`; the decision log's "San Miguel County: drafting (2026-12-10)" and "San Miguel County: round 1 applied (2026-12-10)"; needs-taylor item 65; the round 1 report; Gunnison's round 2 and Grand County's round 2 report for how rows were closed.
- **The 6 rows** by id (20 fields, LF) and their **34 citation lines** (lines 4181-4214 today; 28 READ, 6 LEAD; 10 fields, CRLF). Round 1's replaced line (deed covenant forms, now naming 9.4, 9.7, 11.43) and inserted line (ADU, Resolution 2026-30 § 5-1305 C.I.a) are in place and say what was read.
- **Corpus, read whole where a row rests on it:**
  - Resolution 2026-23 (OCR, all 4 pages; page 2 on the page image): 5-1302A, B.I to III and the Article 7 definitions; the only marks are "maximum-size" struck and "floor area" underlined in B.II.b and the definition, and the underlined Footprint definition. B.I.a ("Rented for a term less than six (6) months") is unmarked existing text. Signed by the Chair, three Aye marks, recorded June 4, 2026, reception 493657.
  - Resolution 2026-30 (OCR, all 4 pages; page 2 on the page image): C.I.a printed whole with no underline or strike-through; signed August 5, 2026, recorded August 20, 2026, reception 494466.
  - The March 2023 LUC excerpt: 5-1303 G.XIX (the deed-restricted ADU credit, tying the ADU definition's "voluntarily deed restricted pursuant to LUC Section 5-1303G.XIX" to the R-1 restriction), 5-1304, 5-1305 A to I, L.V and Exhibit A.
  - Resolution 2026-16 with Exhibit A and Appendix A (text; page 2 on the page image: signed by Lance Waring, Chair, attested by Carmen Warfield, three Aye marks); Resolution 2023-1 with its DocuSign certificate; the Septic page.
  - The three covenant forms (2016, 2021, 2023): sections 3, 9.1, 9.4 to 9.8, 11.42 to 11.45. Resolution 2025-23 pages 1 to 3 (OCR). The IGA 1.2, 1.3 (OCR). Covenant Procedures III.A. Both Notification of Intent to Rent forms ("LUC Intent to Rent updated 12/17/24", "Cov Intent to Rent updated 12/17/24").
  - Ordinance 2024-04 sections IX to XVII (OCR); the 5-30 excerpt (dc14207) whole.
  - DR 1003 transcript (July 2026): the CLD table line, the "remitted quarterly on the DR 1485" note and the VBT table; the July-December 2026 rate workbook read from its XML (500206: 4.97 = State 2.9 + County 1 + RTA 1.07; 500209 "(NO RTA)": 3.9).
- **Statutes read whole** (2026 C.R.S. in `~/local-corpus-build/CO/_state/statutes/`): 30-28-124 (with its source note: entire section amended by HB 26-1239, effective August 12, 2026), 30-15-402(1), (2)(a), 30-11-107.5 (1) to (3)(a.7), 25-10-113, 38-12-102.5, 38-12-506, 38-12-1302, 38-12-1303(1) to (3)(b), 39-26-102(11), 39-26-704(3), 43-4-605(1)(i.5), 29-35-402(19) to (21) and 29-35-403. Regulation 43 (eff. June 15, 2025): 43.4.B.7, 43.4.D.1, 43.4.Q, 43.14.A to C.

## Hashes
- All 85 `raw/` files match `SOURCES.txt`; all `MANIFEST.sha256` entries pass.
- The statutes folder's `MANIFEST.sha256` passes. Regulation 43's PDF hash is the one in `_state/ccr-2026-12-02/SOURCES.txt`. The DR 1003 transcript and the rate workbook match their `SOURCES.txt` lines.

## Quotes and near-misses
- `tools/qc_r2.py` (mine, in sm3): every double-quoted passage in the 6 rows' titles and bodies, normalized to letters and digits, ellipses split, against `txt/`, `ocr/`, Regulation 43, the DR 1003 transcript and C.R.S. titles 25, 29, 30, 38, 39, 43: **18 found, 0 missing.** The septic jurisdiction quote was also confirmed in Resolution 2026-16 itself (not only the earlier draft, dc14064).
- **18 planted near-misses, all absent as they should be:** a three-month and a thirty-day ADU minimum; a 1,000 square foot ADU; "The ownership restriction shall apply to accessory dwelling units"; tenant-maintains and owner-not-responsible OWTS sentences; a five-business-day repair permit; a $100-a-day OWTS penalty; a sixty-day appeal; "Telluride included"; a 3% CLD rate; a 1.5% SMART rate; an annual lodging return; a sixty-day permanent-resident exemption; a $25 surcharge; the OWTS jurisdiction "including" the towns; 80% list price; a 70% county purchase. Seven matching positives were all found.
- The fixed scratch copy still finds 18 of 18 (the fixes add no quotes).

## Round 1's edits, checked fresh against their sources
- **STR row:**
  - The taxes bullet's new sentence: 5-3001A's purpose names "State and County Sales Tax and County Lodging Tax"; DR 1003 and the rate table support "a regional transportation authority sales tax and visitor benefit tax may apply at the address". Right.
  - The deed-restricted sentence: 5-3001 makes "County R-1 Housing Deed-Restricted Units" ineligible; covenant 3.2 reads "a term of less than thirty days" (2016, 2021) and "less than twelve (12) months" (2023). Right.
  - The notes' round 1 sentence matches.
- **Deed row:**
  - "limit occupancy, and with some exceptions ownership": C.I as amended by Resolution 2026-30 adds Project Developers, Non-occupant Owners, the Housing Authority, the county, Telluride and Mountain Village. Right.
  - The March 2023 sentence: Resolution 2025-23 finding 1 ("The version of the LUC Deed Restriction that was in effect at the time the property was first deed restricted applies, unless ... 'as amended'"). Right.
  - The G.IV consequence: "in no case shall an Owner require that the rent for more than one month be paid in advance", so first and last month's rent at signing can't both be required. Right, and no wider (the deposit cap is stated separately).
  - The LUC enforcement sentence: 5-1304 ("specific performance, injunction, abatement or eviction of non-complying Owners, users or occupants"), C.VIII ("eviction of non-complying owners and/or occupants") and I.III ("In the event an Owner fails to remedy any violation, the Housing Authority may resort to any and all available legal action, including ... specific performance ... requiring the sale"). Right.
  - The seven-day notice: Procedures III.A ("at least seven days prior to offering the Subject Property for rent"), with the Leave of Absence note. Right, and still attributed.
  - Qualifying Income: 11.43 in the 2016 and 2021 forms, word for word in substance. Right.
  - The covenant enforcement bullet, all three forms: 9.1 (notice to owners and, if applicable, occupants; hearing request within fifteen days), 9.4 (182 days in 2023; one year in 2016 and 2021), 9.4.2 (list at no more than 90% of the Appraised Value; first complying offer), 9.4.3 (3% cuts every three months, not below 60%; county option at 75%), 9.5 (sixty days, then vacate; an occupant's violation is the owner's), 9.7 (costs, fees, reasonable attorney and expert witness fees). Right. "with further price cuts if it doesn't sell" is a fair summary of 9.4.3.
  - Fines: the 2021 and 2023 forms' 9.8 adopt the schedule (the 2016 form has no 9.8, and the row doesn't name it); Exhibit A's note ("reviewed and updated every five years or sooner") and I.III.a ("may be amended from time to time ... posted on the SMRHA website"). Right.
  - The for-cause sentence: 38-12-1302(1)(b) (owner or master tenant living in the home, or the owner next door, single-family home with or without an ADU, duplex or triplex) fits "some homes where the owner lives in the home or next door"; the "fines and other remedies" sentence rests on H.III ("fines shall continue to accrue until the violation is cured") and covenant 9.5. Right.
  - The closing short-term rental sentence: 5-3001 and covenant 3.2. Right.
  - The replaced citation line names 9.4, 9.5 to 9.8 (2023), 9.1, 9.4, 9.5, 9.7, 11.43 (2016) and 9.1, 9.4, 9.5, 9.7, 9.8, 11.43 (2021). Right.
- **ADU row:** the notes' round 1 sentence and the new citation line for Resolution 2026-30 § 5-1305 C.I.a: confirmed on the page image (C.I.a unmarked; signed, recorded). Right.
- **Septic row:** the surcharge clause. Resolution 2023-1: "This fee includes a $20 surcharge that will be collected for each permit issued by San Miguel County. This surcharge must be transmitted to the Colorado Department of Public Health and Environment." The row's "the fees include the state's $20 surcharge collected for each permit issued" follows it; "collected for each permit issued" keeps it from reaching a variance request that issues no permit. Acceptable as written.
- **Fire row:** "The rules below are the ordinance's text as posted." is right; XIV's custody clause ("the right of a Post Certified Deputy to take such person or persons into temporary custody") is stated correctly; the numbering note matches the round 1 page-image reading.
- **Lodging row:** "where they're allowed at all" is right as far as 5-3001 goes, but see m1: the whole sentence it sits in rests on the undated excerpt.

## Full pass: the three rows that can close

### `edu-accessory-dwelling-san-miguel-county`
- Every sentence rests on Resolution 2026-23 (signed, adopted June 3, 2026, recorded), Resolution 2026-30 (signed, adopted August 5, 2026, recorded) or 30-28-124 read whole:
  - one ADU per lot or parcel in HD, MD and LD, subject to the section's and the zone district's standards (5-1302A);
  - the definition (800 square feet of floor area, accessory to a single-family residence in HD, MD or LD; floor area counts in the employee housing impact fee unless voluntarily deed restricted under 5-1303 G.XIX);
  - the six-month minimum (5-1302B.I.a), quoted;
  - the standards (B.II.a to f: parking under 5-702, 800 square feet, the building code, attached unless no higher than sixteen feet or inside an accessory building, the zone district's maximum floor area, the sanitation regulations);
  - the deed-restricted ADU (B.III) and C.I.a's exemption from the ownership restriction.
- **m2 (minor):** "an accessory unit can't be a short-term rental (section 5-3001; ...)" cites only the undated 5-30 excerpt. The conclusion follows from 5-1302B.I.a alone (a six-month minimum rules out any stay under 30 days), so nothing is wrong, but the cite makes the row rest on the excerpt the STR row is waiting on. **Fix:** "So a lease of an accessory unit must run at least six months, which also rules out renting it for short stays (see the county's entry on short-term rentals)." plus a notes sentence.
- **State ADU law:** 29-35-402(21) makes a county a subject jurisdiction only in the part within a census designated place of 40,000 or more and within a metropolitan planning organization; nothing saved places unincorporated San Miguel County there, so 29-35-403 (including its owner-occupancy and dimension limits) doesn't reach this row's rules, as the notes say. And 29-35-403(3)(g) leaves short-term rental rules for ADUs to local law in any case.
- **Penalties:** the paragraph matches 30-28-124(1)(a), (1)(b)(II), (1)(d), (1)(f), (2)(c) and (3)(a) as amended by HB 26-1239 (effective August 12, 2026), and is the VERIFIED Grand, Routt and Teller wording.

### `edu-septic-san-miguel-county`
- Every sentence rests on Resolution 2026-16 (hearing May 20, 2026; approved June 3, 2026; effective June 15, 2026; signed and attested on the page image), Regulation 43 (eff. June 15, 2025), Resolution 2023-1 (May 3, 2023, signed May 4) or the statutes read whole:
  - jurisdiction (1.2.C.1, quoted) and incorporation of Regulation 43 with Appendix A (1.3.A.1, 2); San Miguel County Public Health implements them (1.1);
  - 43.14.A (quoted) and 43.14.B; 38-12-506(1)(a), (b) and (3);
  - permits before installing, altering, expanding or repairing (1.4.A.1); change of use (1.4.A.7); the repair permit within two business days of notice, a reasonable time to repair, an emergency use permit (43.4.B.7.a, b; 1.4.A.5);
  - access (43.4.D.1, quoted);
  - Appendix A: no licensing (43.4.K), transfer of title inspections not required (43.4.L.1), continued-use permits not used (43.4.M.1), 2 persons per bedroom (43.6.A.2.f);
  - the fees and the annual-review sentence (Resolution 2023-1);
  - penalties: 25-10-113(1)(a), (b), (c), (f), (g), (2), (3) and 43.4.Q.1 to 3 (civil infraction; up to $50 a day; appeal within thirty days). Leaving out (d) and (e) is right: the county licenses no contractors or cleaners.
- The undated Septic page only repeats the fees and carries no rule. **No finding.**

### `edu-lodging-tax-san-miguel-county`
- The 2% rate, its boundaries ("San Miguel County limits (Mountain Village, Telluride omitted)", quoted), the DR 1485 quarterly return and the SMART 1.25% rest on DR 1003 (July 2026); the 4.97 and 3.9 percent lines on the July-December 2026 workbook; the rest on 30-11-107.5(1), (2)(c), 43-4-605(1)(i.5)(I), (II), (V), 39-26-102(11) and 39-26-704(3)(a), (b), each read whole and matching. Resolution 1993-60 is attributed to the Lodging Tax Panel page and no rule rests on it.
- **m1 (minor):** the short-stays bullet's first sentence ("Outside the West End zone district, stays of under 30 days need the county's short-term rental permit where they're allowed at all, and the county's short-term rental standards require owners to collect and remit ... (Land Use Code section 5-3001, 5-3001B.II; ...)") states rules that rest only on the undated 5-30 excerpt, the source the STR row waits on. The row has no citation line for that excerpt either. The cautious course that follows rests on the statutes and doesn't need it. **Fix:** open the bullet with the cautious course ("If you rent a home or rooms in the unincorporated county for stays of under 30 days, the cautious course is to treat them as lodging: ...") and end it with a pointer ("The county's zoning rules on short stays, including where they're allowed and its short-term rental permit, are in the county's entry on short-term rentals."), the form the VERIFIED Grand, Logan, Delta and Fremont County rows use; plus a notes sentence. Nothing a landlord needs is lost: the STR row carries the same rules.

## Spot-check: five high-stakes rules, quoted against their sources
1. **ADU minimum term** (Resolution 2026-23, 5-1302B.I.a, page image): "An accessory dwelling unit shall not be: a. Rented for a term less than six (6) months." Unmarked, so unchanged existing text. Matches the row.
2. **Deed-restricted ADUs' ownership exemption** (Resolution 2026-30, 5-1305 C.I.a, page image): "The ownership restriction shall not apply to accessory dwelling units or caretaker units that are accessory to a principal single-family dwelling and deed-restricted pursuant to the requirements of LUC Section 5-1303 G.XIX." Matches "apart from its limit on who may own the unit".
3. **Septic upkeep** (Regulation 43, 43.14.A): "The owner must be responsible for maintenance of an OWTS unless the responsibility has been contractually assigned to a tenant or a third party or a public, quasi-public, or political subdivision." With 38-12-506(1)(a): the agreement must be "set forth in a writing that is separate from the rental agreement, signed by the parties, and supported by adequate consideration". Matches.
4. **Septic repair permit and penalty** (43.4.B.7.a; 25-10-113(2)): "The applicant must apply for a repair permit within two business days after receiving notice from the local public health agency that the system is not functioning in compliance ..."; "the local board of health may assess a penalty of up to fifty dollars for each day of violation". Matches.
5. **County lodging tax** (DR 1003, July 2026; 30-11-107.5(1), (2)(c)): "San Miguel County | San Miguel County limits (Mountain Village, Telluride omitted) | 2%"; "CLD tax is remitted quarterly on the DR 1485"; the tax "does not apply within any municipality levying a lodging tax"; the provider "shall quarterly, unless otherwise provided by law, make a return to the executive director of the department of revenue". Matches.

## Lighter pass: the three rows that wait
- **`edu-short-term-rental-san-miguel-county`:** every bullet matches the excerpt read whole (5-3001, A, B.I to XV, C); the fee line is attributed to the schedule "marked effective January 1, 2025"; the 30-28-124 paragraph is right. Nothing round 1 missed. **Waits on item 65:** the current 5-30 (only on Municode; the excerpt is undated), a dated, signed fee schedule, and the code's definitions (Primary Residence), 1-16, 1-301 and 3-101.
- **`edu-deed-restricted-rentals-san-miguel-county`:** every LUC, covenant, resolution, procedures and fine-schedule sentence matches its source (above). Nothing round 1 missed. One observation, no finding: 38-12-1303(2)(f) lets a landlord evict for "a material violation of the lease", so a lease that makes continued qualification a term could give a listed ground. The row's sentence ("losing a deed-restriction qualification isn't one of them") is literally right, and its cautious course ("a ground ... that Colorado law allows") already covers that route. **Waits on item 65:** the current 5-1305 (the bullets rest on the March 2023 printing; homes restricted after March 2023 may be bound by a later version, and Resolution 2026-30 shows the current code is laid out differently).
- **`edu-fire-restrictions-san-miguel-county`:** sections V, VI, VII, IX, XI to XVI match the OCR text and round 1's page-image reading; 30-15-402(1), (2)(a) match. Nothing round 1 missed. **Waits on item 65:** a dated record that Ordinance 2024-04 passed second reading (the posted copy's second-reading lines are blank; it takes effect only on second reading).

## Closing test
| Row | VERIFIED after this round? | Rests on, or waits on |
|---|---|---|
| `edu-accessory-dwelling-san-miguel-county` | **Yes**, after m2 and the rule 80 read | Resolutions 2026-23 and 2026-30 (signed, dated, recorded); 30-28-124 |
| `edu-septic-san-miguel-county` | **Yes**, after the rule 80 read (no fix) | Resolution 2026-16; Regulation 43; Resolution 2023-1; 25-10-113; 38-12-506 |
| `edu-lodging-tax-san-miguel-county` | **Yes**, after m1 and the rule 80 read | DR 1003 (July 2026); the July-December 2026 rate table; 30-11-107.5, 43-4-605(1)(i.5), 39-26-102(11), 39-26-704(3) |
| `edu-short-term-rental-san-miguel-county` | No | Item 65: current 5-30, a dated fee schedule, definitions |
| `edu-deed-restricted-rentals-san-miguel-county` | No | Item 65: current 5-1305 |
| `edu-fire-restrictions-san-miguel-county` | No | Item 65: record of second reading of Ordinance 2024-04 |

## Passages for Claude Code's rule 80 read (after applying)
- **Lodging row:** the rewritten short-stays bullet (its opening now "If you rent a home or rooms in the unincorporated county for stays of under 30 days, the cautious course is to treat them as lodging:", and its new last sentence pointing to the short-term rental entry), against 39-26-102(11), 30-11-107.5(1), (2)(c) and 43-4-605(1)(i.5); the notes' round 2 sentence.
- **ADU row:** "So a lease of an accessory unit must run at least six months, which also rules out renting it for short stays (see the county's entry on short-term rentals).", against 5-1302B.I.a in Resolution 2026-23; the notes' round 2 sentence.
- **Round 1's passages** in the three closing rows, if not already read at round 1's sync: the ADU notes sentence and Resolution 2026-30 citation line; the septic surcharge clause against Resolution 2023-1; the lodging "where they're allowed at all" (now removed by m1).

## The apply script
`/tmp/claude-1000/s/073765674145/scratchpad/sm3/tools/apply_san_miguel_county_r2.py`

- **Usage:** `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/sm3/tools/apply_san_miguel_county_r2.py [--dry-run] [--root REPO_ROOT]`. REPO_ROOT defaults to the live repo.
- **What it does:** 5 field edits on 4 cells in 2 rows, found by id: lodging bodyText (2 edits) and notes; ADU bodyText and notes. No citation line changes (the citations file is checked for CRLF and left unwritten). Status and last_checked are refused if named.
- **How it edits:** each old text must appear exactly once in its row's record and once in the named field; after each edit the record is re-parsed and only the named field may change, and only as intended; the clauses file must be LF only before and after, and the record count unchanged. Any other argument is refused. Nothing is written on any refusal.
- **Scratch test:** a tree holding `check-local.py` and the five CO files it reads (places, clauses, citations, topics, subjects).
  - Dry run: wrote nothing (hashes unchanged). Real run: only `local-clauses-CO.csv` changed; exactly 4 cells in the 2 named rows; 886 records, LF only; the citations file byte-identical.
  - `check-local.py` in the scratch tree: OK. The quote check on the fixed copy: 18 of 18, near-misses OK.
  - Refusals: a second run refuses (old text found 0 times) and writes nothing; `--bogus` is refused.
  - Live dry run: passes. `check-local.py` on the live files (read-only): OK.
- Scratch was deleted after the test; `tools/` is kept.
