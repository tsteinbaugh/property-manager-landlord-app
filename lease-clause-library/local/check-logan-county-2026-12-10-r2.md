# [Local law] Independent check, round 2: Logan County (unincorporated), GEOID 08075

*Checker: Claude Code, 2026-12-10. SOP rule 80, round 2 of at most 3. Read-only apart from this report and the apply script.*

## Scope and method
- **Rows:** the 8 rows ending `-logan-county` in `local-clauses-CO.csv` other than `edu-right-to-farm-disclosure-logan-county` (to be dropped; skipped with its citation lines), and their 36 lines in `citations-local-CO.csv`.
- **Read:** `docs/local-law.md`; the log's "Logan County: drafting" and "round 1 applied" sections; round 1's report and its edits (`git show 8b29b9f`).
- **Hashes:** all 131 `SOURCES.txt` entries match `raw/`; all 333 `MANIFEST.sha256` entries pass `sha256sum -c`.
- **Read whole, against the rows:**
  - Zoning Resolution 3.1 (with Resolution 2010-23), 3.301 to 3.304, 3.310 to 3.313, 3.320, 3.321, 6.1 to 6.3, 7.5 (A to T), 9.2, 9.3, 9.6.D, 9.15 (A to R), 10.1 to 10.3, 12.3 definitions 1 to 63 (headings; 1, 6, 17 to 22, 28 whole).
  - Ordinance 08-01, whole. Ordinance 06-01 (OCR), whole. Ordinance 2009-01, sections 5 to 10.
  - NCHD OWTS Regulations 1.1 to 1.11 and Appendix A.
  - Regulation 43 sections 43.4.O and 43.14.A; the Secretary of State's rule page for 5 CCR 1002-43.
  - The April 28, 2026 work session, and every 2026 business meeting OCR text searched for "fire" (only fireworks display permits).
  - C.R.S. 29-20-111 (whole); 30-11-107.5(1), (1.5), (2); 30-15-102 (whole); 30-15-401(1)(a)(I), (I.5), (e), (n.5), (n.7); 30-15-402 (whole) and 402.5; 30-28-124(1), (2); 25-10-113(1) to (3); 18-1.3-503(1.5) and 18-1.3-501's table; DR 1003 transcript line 41.
- **Page images** (rendered to scratch, deleted after reading): Zoning Use Grid pages 2 (110 dpi) and 3 (100 dpi); NCHD Appendix A pages 9 and 10 (80 dpi).
  - Confirmed: living quarters for hired personnel R in EP and A only; owner, operator or caretaker dwelling R in CC, CH, I; mobile home as principal dwelling R in EP, A; hotel and motel R in CC, CH, I; PUD C in RS, RM, CH, I; tourist home R in CH; resort lodges C in EP, R in A; rooming houses, two-family and multifamily R in RM only; single-family R in RE, RS, RM, EP, A.
  - Appendix A: variances allowed; 2 per bedroom for bedrooms 1 to 3, 1 after; unfinished-area sizing; "Allow LPHA determination for certain property line setback reductions" checked; transfer of title inspections "Not required"; continued-use permits "Not used in local regulation".
- **Quote check:** my own script (alphanumerics only) over the county text and OCR, Regulation 43 and C.R.S. titles 25, 29, 30, 35, 38, 39. All 16 body quotes found (the DR 1003 quote in its transcript), before and after the fixes. Ten planted near-miss negatives all reported missing, as they should be, among them "three (3) days or longer", "owned, rented, leased, kept or occupied", "a leash and a containing device", "living quarters for hired employees", "with no space offered for rent to persons", "but not exceeding twelve persons" and "Logan County limits (Sterling included)".
- **Format:** the 36 citation lines have 10 fields, CRLF (no LF-only line in the file), READ or LEAD, NEEDS_REVIEW, jurisdiction 08075. `check-local.py` passes on the live files and on the scratch copy after the script.
- **Parents** (`library.py join`): all exist, VERIFIED, tagged CO, and each topic matches the row's, except the fire row's `fire-safety-grilling` under `edu-fire-code-standard-co`, which follows every VERIFIED fire row.
- **Research wording:** none in any body or title (the only hit, "rows", is the ordinance's "fence lines or rows").

## Round 1's edits, each read against its source
- **Accessory row:**
  - The 7.5.H sentence is right: "no accessory building shall be used for dwelling purposes except in those districts in which the use 'living quarters for hired personnel' is specifically stated as an allowable use", and the Zoning Inspector inspects any accessory building to be used for dwelling purposes. EP and A are right on the page image. The Atwood carve-out holds: 3.311 and 3.321 item 2 allow accessory buildings for immediate family; AA (3.302) lists no hired-personnel quarters, and its manufactured homes come by Zoning Use Permit (3.304), which the row states.
  - The caretaker clause is right: the grid lists only owner, operator or caretaker dwellings in CC, CH and I, and 3.1 excludes the rest.
  - The 7.5.O and P sentence says more than the text: see m2.
  - The title: see m3.
- **Fire row:**
  - The grill course: section 7's Stage I list and 9.2.C name charcoal grills and wood-burning stoves, 9.2.C "during Stage 1 Restrictions" only; 2009-01 8.1.D names them without a stage limit; 9.2.A and 8.1.B name only "liquid-fueled or gas-fueled stoves". The gas grill course holds for the stricter reading, and "written authorization from the Sheriff" matches 9.4 and 8.2. The charcoal half reads as allowing a charcoal grill on a Red Flag day during Stage II: see m5.
  - Farm burning: (n.5)(III) is right; 06-01 section 7 and 2009-01 section 6 count the prescribed burning of fields, farmlands and rangelands (2009-01 also ditches). The 9.3 summary drops two conditions: see m4.
- **Dog row:**
  - Owner: "or who shall cause, encourage or suffer the same to remain on his or her premises for a period of three (3) days or more", and premises: "real property owned, rented, leased, used, kept or occupied by a person". "Three days or more" is exact, and the words support a landlord who lets a tenant's dog stay on the rental being an owner.
  - Section 17 reaches injury "while said dog is running at-large as defined by Sections 7 and/or 8", accompanied or not. Right.
  - The title matches 8(A) ("without the accompaniment") and 9(A).
  - Impoundment: 11(B)'s "in violation of this Ordinance" is kept; the officers' entry limit (not dwellings or enclosed buildings) is right.
  - 30-15-402 against 30-15-401(1)(e): 402(1) reaches "any county ordinance adopted ... pursuant to this part 4", and section 4 names 401(1)(e) in part 4, so stating 402 is right; HB 26-1239 amended (1) effective August 12, 2026, per the source note. The petty offense and class 2 misdemeanor figures match 30-15-102 and title 18.
- **Septic row:**
  - The variance exception matches 1.8.A.1's bracket and Appendix A (43.7.D.1, checked on the image).
  - 1.9 is stated right ("Health Officer or designated representative", "through no fault of the owner or occupant", "only if the owner or occupant will continue to make repairs"), and Appendix A's "Not used in local regulation" is on the image.
  - Regulation 43's date: 1.3.A says "Effective date, June 15, 2026"; the attached edition's history ends at June 15, 2025, and the saved rule page lists 06/15/2025 as current. Citing it without a date is right.
- **Code-currency notes (four rows):** they now give the record (the 2026 energy resolutions; 3.1 otherwise unchanged by 2026-6 and 2026-11) and a next-pass recheck. A later round can close them: nothing in them waits on a checker, and `docs/local-law.md` rechecks later records on the next pass (as Montezuma and Alamosa closed).
- **Citation lines:** the household line's 6.3, the accessory line's 6.3, 7.5.H, O, P, and the dog line's 30-15-402(1), (2)(a) are right and match the bodies.

## Findings

### Serious
None.

### Minor
- **m1. Section 10.2's qualifiers dropped (household, accessory and short-term rental rows).** The text: the Zoning Administrator orders the correction "within a period of ten (10) days, or within a reasonable time, at the discretion of the County Zoning Administrator", and "If, in the judgment of the county Zoning Administrator, irreparable harm may be caused or the public health, safety and welfare is endangered ..., notice shall not be required." The rows say he "gives no notice where" harm may be caused, which turns "need not, in his judgment" into "never does". Restated with both qualifiers (script).
- **m2. Accessory row, 7.5.O and P stated as an "only" rule, conditions dropped.** O and P provide that more than one main building "may be located" on a farm, commercial or industrial lot "but only when such buildings conform to all open space requirements", and on a lot for a group of related multiple-dwelling, institutional, motel or hotel buildings with set spacing. No section says a lot may have more than one main building only in those cases, and the row dropped both conditions. Restated as what the resolution provides, with the conditions; the course that follows doesn't rest on it (script; notes updated).
- **m3. Accessory row title.** "Two-Family and Multifamily Homes Only in the RM District" is more than the text: section 6.3 lets a PUD (conditional in RS, RM, CH and I) include "Single, two, and multi-family residences", as the body says. Now "by Right Only in the RM District" (script). The household title's "Rooming Houses Only in RM" is fine: 6.3's list names lodging places and dormitories, not rooming houses.
- **m4. Fire row, farm bullet: 9.3's conditions dropped.** 9.3 excepts only "ditches located within, and completely surrounded by, irrigated farmlands where such burning is necessary for crop survival", with the Sheriff's written permission first. The row said "surrounded by irrigated farmland", which widens the exception. Restored (script).
- **m5. Fire row, charcoal course.** "Use a charcoal grill only during Stage I or on a Red Flag Warning Day, at the home ..." can be read as allowing one on a Red Flag day that falls during Stage II, when 06-01 excepts no charcoal grill. Now: no charcoal grill during Stage II without the Sheriff's written authorization, and during Stage I or on a Red Flag Warning Day only at the home in a cleared area (script).
- **m6. Fire row, penalties.** Both ordinances make a violation "a Class 2 Petty Offense under Section 30-15-402(1)" (06-01 11.4, 2009-01 10.4), while 402(1) now makes it a civil infraction; the row states both with no word on how they fit, unlike the dog row. Added the dog row's "for the courts" sentence (script).
- **m7. Notes: open questions closed.** The accessory notes' "checker to confirm on the page" (7.5.J's "substantially completed": the text layer reads so) and "question for the checkers" (no owner-occupancy rule: I agree, no flag); the dog notes' June 16 work session question (round 1: don't mention); the fire notes' "checker to confirm on the OCRed business minutes" (the 2026 business minutes mention fire only for fireworks display permits). Each now records the answer (script).

### Checked and right (no change)
- **Household row:** definition 22 quoted as printed; 29-20-111(3), (4) whole, including "based only on"; definition 6 whole; the room-by-room course; the 10.1 misdemeanor; the 30-28-124 paragraph (figures $100, $2,650, $500, $1,000, the lien, the $3,000 infraction) as in the VERIFIED Pueblo and Fremont rows.
- **Accessory row, other parts:** definition 1.D quoted right with its lead-in; footnote 2; Resolution 2010-23 item 3; 3.304 item 3; 7.5.J and 9.3; the building permit application's 2006 codes; the census sentence.
- **Short-term rental row:** 3.1's exclusion and determination route; 9.6.D.2; definition 28 quoted right; the grid cells; the cautious course holds.
- **Lodging tax row:** DR 1003 line 41; 30-11-107.5(1) and (2)(c), "unless otherwise provided by law" kept; the Lodging Tax Board's purpose. Its LEAD line stays LEAD.
- **Dog row, other parts:** 8(C) and (D), barking 9(A) to (D) and (G), 12, 13, 15 to 18 and their figures.
- **Fire row, other parts:** 06-01 sections 6, 7 (open fire definition and both stage lists, whole), 9.1 to 9.6, 10, 11.4, 14; 2009-01 sections 5 to 10.4 (Red Flag Warning Day "until 12:00 o'clock midnight the same day"; strict liability); (n.7) and its course.
- **Junk row:** 9.15 A to R read whole: the exceptions in A, the B and C lists and periods, E quoted right, G's weed duty, H's numbers with "AG" as printed, K, L, M, O to R; the 30-15-401(1)(a)(I), (I.5) warrant requirement and the "for the courts" sentence.
- **Septic row, other parts:** 1.1, 1.2.B to D, 1.3.A, 1.4.A.1 and A.5, 1.7.A.1.a and c, 1.7.B.1.a; 43.14.A quoted right; 43.4.O.2.a and O.4; 25-10-113(1), (2).
- **Closed lists and definitions:** owner, premises, control, containing device and running at-large whole; open fire whole; the two stage lists and both exception lists whole; the 9.15.B list whole; the Appendix A choices the row states.

## Status after this round
| Row | After the script |
|---|---|
| `edu-household-definition-logan-county` | m1. VERIFIED after the rule 80 read of the 10.2 sentence. |
| `edu-accessory-living-quarters-logan-county` | m1, m2, m3, m7. VERIFIED after the rule 80 reads below. Its LEAD line (2006 codes resolution) stays LEAD. |
| `edu-short-term-rental-logan-county` | m1. VERIFIED after the rule 80 read of the 10.2 sentence. |
| `edu-lodging-tax-logan-county` | No change. Can be VERIFIED. Its LEAD line stays LEAD. |
| `edu-dogs-logan-county` | Notes only (m7). Can be VERIFIED. Its LEAD line stays LEAD. |
| `edu-open-fires-logan-county` | m4, m5, m6, m7. VERIFIED after the rule 80 reads below. |
| `edu-junk-weeds-vehicles-logan-county` | No change. Can be VERIFIED. |
| `edu-septic-logan-county` | No change. Can be VERIFIED. Its LEAD line stays LEAD. |

No serious finding and no change to any citation line. A round 3 isn't needed if the rule 80 reads match; the 32 READ lines can then be VERIFIED and the 4 LEAD lines stay LEAD.

## Rule 80 reads (passages last edited by this round)
- **Household, accessory and short-term rental rows:** the penalty paragraph's second sentence ("The Zoning Administrator notifies ..."), against section 10.2.
- **Accessory row:**
  - The title's last clause ("by Right Only in the RM District"), against section 6.3 and the grid.
  - The first sentence of "A second home to rent", against 7.5.O and P.
- **Fire row:**
  - The last sentence of "Grills", against 06-01 sections 7 and 9.2.C, 9.4 and 2009-01 8.1.D, 8.2.
  - The 06-01 clause in the second sentence of "Farm burning", against 06-01 section 9.3.
  - The last sentence of the penalty paragraph, against 06-01 11.4, 2009-01 10.4 and C.R.S. 30-15-402(1).
- **Notes:** the accessory 7.5.O, P parenthesis, 7.5.J and owner-occupancy sentences; the dog June 16 sentence; the fire minutes parenthesis and the round 2 sentence after drafting call (3).

## Apply script
`/tmp/claude-1000/s/073765674145/scratchpad/lg2/tools/apply-logan-county-r2.py`

```
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/lg2/tools/apply-logan-county-r2.py --dry-run
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/lg2/tools/apply-logan-county-r2.py
```
- Edits the live `local-clauses-CO.csv` by default; `--root DIR` points it at another repository root (used for the scratch test). No citation line edits this round.
- Refuses unrecognized arguments; refuses any edit whose old text isn't found exactly once in its row (so a second run refuses, writing nothing); refuses a change to any field not named, or to status or `last_checked`; keeps LF.
- 14 field edits on 5 rows (household, accessory, short-term rental, dogs, fire).
- Tested on a scratch copy of the live files: dry run, real run and refused second run behaved as intended; `check-local.py` OK; only the 5 named rows differ; `citations-local-CO.csv` byte-identical; all body quotes still found.
