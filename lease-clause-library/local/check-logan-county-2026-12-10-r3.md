# [Local law] Independent check, round 3: Logan County (unincorporated), GEOID 08075

*Checker: Claude Code, 2026-12-10. SOP rule 80, round 3 of 3 (the last). Read-only apart from this report and the apply script.*

## Scope and method
- **Rows:** the 8 rows ending `-logan-county` in `local-clauses-CO.csv` other than `edu-right-to-farm-disclosure-logan-county` (to be dropped; skipped with its citation lines), and their 36 lines in `citations-local-CO.csv`.
- **Read first:** `docs/local-law.md`; the log's Logan County sections (drafting, round 1 applied, round 2 applied); the round 1 and round 2 reports; round 2's edits (`git show c523fe1`, the last commit touching these rows; nothing has changed them since).
- **Hashes:** all 131 `SOURCES.txt` entries match `raw/`; all 333 `MANIFEST.sha256` entries pass `sha256sum -c`.
- **Read whole, against the rows:**
  - Zoning Resolution 3.1 (with Resolution 2010-23), 3.301 to 3.304, 3.310 to 3.313, 3.320 to 3.322, 6.1 to 6.4, 7.5 (A to U), 9.1, 9.15 (A to R), 9.2 to 9.6 (9.6.D whole), 10.1 to 10.3, 12.3 definitions 1 to 33.
  - Zoning Use Grid text, all 4 pages, and page 3 on the image (110 dpi): multiple-family, two-family, and rooming and boarding R in RM only; PUD C in RS, RM, CH, I; single-family R in RE, RS, RM, EP, A; tourist home R in CH; resort lodges C in EP, R in A.
  - Ordinance 06-01 (OCR), whole. Ordinance 2009-01, sections 5 to 13. Ordinance 08-01, sections 4 to 23 and the preamble.
  - NCHD OWTS Regulations 1.1 to 1.11 and Appendix A (page 10 on the image, 75 dpi: transfer of title inspections "Not required" and continued-use permits "Not used in local regulation" both checked).
  - Regulation 43 sections 43.4.O.2.a, O.4 and 43.14.A (the June 15, 2025 edition).
  - The DR 1003 transcript, line 41; the DOR Jurisdiction Codes and Rates workbook's Logan rows (unincorporated 130206: 3.9, state 2.9, county 1); the county's Lodging Tax Board page; the building permit application's code list.
  - The 2026 minutes searched for fire actions (business and special meetings OCR; work sessions text).
  - C.R.S. 29-20-111 (whole); 30-11-107.5(1), (1.5), (2); 30-15-101(1)(a); 30-15-102 (whole); 30-15-401(1)(a)(I), (I.5), (e), (n.5), (n.7); 30-15-402 (whole); 30-28-124 (whole); 25-10-113(1) to (3); 38-12-506 (whole); 18-1.3-503(1.5); 18-1.3-501(1)(a.5)'s table.
- **Quote check:** my own script (alphanumerics only) over the county text and OCR, the C.R.S. titles, Regulation 43 and the DR 1003 transcript. All 16 body quotes found, before and after the fixes. Fourteen planted near-miss negatives all reported missing, as they should be, among them "a group of more than three individuals" (the text prints "a group or"), "but not exceeding twelve persons", "real property owned, rented, leased, kept or occupied", "for a period of three (3) days or longer", "with no space offered for rent to any persons", "Logan County limits (Sterling excluded)", "Not used in local regulations" and "shall be deemed prohibited".
- **Format:** the 36 citation lines have 10 fields, CRLF (no LF-only line in the file), READ or LEAD, NEEDS_REVIEW, jurisdiction 08075. `check-local.py` passes on the live files and on the scratch copy after the script.
- **Parents** (`library.py join`): all 8 exist, VERIFIED, tagged CO and active. Each topic matches the row's, except the fire row's `fire-safety-grilling` under `edu-fire-code-standard-co`, which is how all 12 VERIFIED fire rows are filed.
- **Research wording:** none in any body or title (the only hit, "rows", is the ordinance's "fence lines or rows").

## Round 2's edits, each read against its source
- **Section 10.2 sentence (household, accessory and short-term rental rows):** right. The section orders the correction "within a period of ten (10) days, or within a reasonable time, at the discretion of the County Zoning Administrator", and "If, in the judgment of the county Zoning Administrator, irreparable harm may be caused or the public health, safety and welfare is endangered ..., notice shall not be required." The judgment covers both halves, as the row says.
- **Accessory title, "by Right Only in the RM District":** right. The grid (page 3 image) has two-family and multiple-family dwellings R in RM only, and 6.3 lets a PUD (C in RS, RM, CH, I) include "Single, two, and multi-family residences".
- **"A second home to rent", first sentence:** right. 7.5.O allows more than one main building on a farming, commercial or industrial lot "but only when such buildings conform to all open space requirements around the lot for the district", and 7.5.P allows it for "a group of two or more related buildings to be used for multiple dwelling, institutional, motel or hotel purposes" with minimum spacing. P's spacing applies to buildings that are parallel or within 45 degrees of parallel; the row's "with minimum open space between the buildings" doesn't claim more than that.
- **Fire row, last "Grills" sentence:** right. Stage I (section 7) and 9.2.C except charcoal grills and wood-burning stoves at private residences, 9.2.C "during Stage 1 Restrictions" only. 2009-01 8.1.D excepts them with no stage limit. 9.2.A and 8.1.B name only "liquid-fueled or gas-fueled stoves". 9.4 and 8.2 give the Sheriff's written authorization. The course bars a gas grill in all three cases and a charcoal grill in Stage II without that authorization, so it holds for the stricter reading, including a Red Flag Warning Day during Stage II.
- **Fire row, farm-burning clause:** 9.3's conditions ("within, and completely surrounded by", "necessary for crop survival", the Sheriff's written permission first) are now kept. The clause still says "allows ... only", which leaves out 9.4: see m2.
- **Fire row, penalty sentence:** right. 06-01 11.4 and 2009-01 10.4 each make a violation "a Class 2 Petty Offense under Section 30-15-402(l) C.R.S.", while 30-15-402(1) now says a violation of a part 4 ordinance "commits a civil infraction" with a fine of up to $1,000 per violation, plus (2)(a)'s $10 surcharge. "How the ordinances' petty offense penalties fit with that is for the courts" is the right sentence.
- **m7 notes:**
  - The accessory notes' 7.5.J wording, "substantially completed", matches the text.
  - The owner-occupancy sentence holds: no owner-occupancy rule in the sections read.
  - The dog notes' June 16 sentence stays.
  - The fire notes' minutes parenthesis holds for fire restriction actions: the only business-meeting fire actions are fireworks display permits (February 3, May 5). The August 4 minutes mention fire only in a facility's permit conditions (training for fire departments).

## Findings

### Serious
None.

### Minor
- **m1. Household row title, "Rooming Houses Only in RM".** The body is exact: rooming and boarding houses are "uses by right only in the RM" district, and the grid agrees. But section 6.3 lets a planned unit development, a conditional use in RS, RM, CH and I, include "Lodging places, including motels, hotels, lodges, dormitories", an open list a rooming house can fall under. Round 2 fixed the accessory title the same way. The script makes it "Rooming Houses by Right Only in RM" and records why in the notes.
- **m2. Fire row, farm burning: "allows irrigation ditch burning only for ditches ...".** Section 9.3 is an exception to a prohibition ("prohibited by this Order EXCEPT for ditches ..."), and section 9.4 separately excepts "Persons with a permit or written authorization from the Sheriff ... specifically authorizing the otherwise prohibited act or omission". So ditch burning outside 9.3's conditions can still be authorized; "allows ... only" closes a route the ordinance leaves open. The script now says 06-01 "excepts irrigation ditch burning only for ditches ..., with the Sheriff's written permission first, apart from its general exception for anyone with a permit or written authorization from the Sheriff", citing 9.4 as well.
  - The cautious course after it (burn during a stage or a Red Flag Warning Day only with the Sheriff's written permission) holds under both routes and is unchanged.
  - The sentence still doesn't say 9.3's prohibition is limited to "the designated areas", a phrase the ordinance doesn't define. Leaving it out is the stricter reading. The notes record why.

### Checked and right (no change)
- **Household row:**
  - Definitions 17, 18 and 22 (22 quoted as printed) and definition 6 quoted whole.
  - 29-20-111(3), (4), whole, "based only on" kept.
  - The Atwood districts (3.302, 3.311, 3.321: farm or single-family dwellings, no duplex or apartment).
  - The room-by-room course (definition 6 says "meals or lodging and meals"; the course holds if lodging alone counts).
  - The Appendix A sizing.
  - 10.1's misdemeanor and the abatement suit.
  - The 30-28-124 paragraph: $100 to $2,650, presumptive $500, $1,000 and $2,650, the lien as of recording, abatement costs plus 10 percent, the $3,000 civil infraction.
- **Accessory row:**
  - Definition 1.D quoted with its lead-in.
  - 7.5.H, and the grid's hired-personnel quarters in EP and A only (Atwood lists none; 3.311 and 3.321 item 2 allow accessory buildings for immediate family).
  - Footnote 2 quoted right.
  - Resolution 2010-23 item 3 ("at or above forty (40) acres", "with no space offered for rent") and 3.304 item 3 (35 acres, five dwelling units or twenty-four people per well).
  - The CC, CH and I owner, operator or caretaker dwelling.
  - 7.5.J and 9.3.
  - The building permit application's code list. The row gives the 2006 International Fuel Gas Code its proper name; the form prints "Fuel and Gas".
  - The census sentence.
- **Short-term rental row:**
  - 3.1's lead-in and 9.6.D.2 ("requests for interpretation").
  - Definition 28 quoted right.
  - The grid cells.
  - The cautious course and the subletting paragraph.
- **Lodging tax row:**
  - DR 1003 line 41 quoted right.
  - The workbook's 2.9 + 1 = 3.9.
  - 30-11-107.5(1)'s municipal exclusion and (2)(c)'s quarterly return "unless otherwise provided by law".
  - The Lodging Tax Board page's purpose.
- **Dog row:**
  - Sections 6, 7 (owner, premises, control, containing device and running at-large whole), 8(A) to (D), 9(A) to (D) and (G), 10 to 13, 15 to 18, and every figure ($40, $80, $250, $300 and 90 days; $25, $50, $200; 3, 6 and 12 months with $250, $500 and $1,000).
  - 30-15-101(1)(a), 30-15-102(1), (2) and 30-15-401(1)(e) ("unleashed or unclaimed animals").
  - 18-1.3-503(1.5) ($300 and ten days) and 18-1.3-501(1)(a.5) (class 2: 120 days, $750).
  - 30-15-402(1), (2)(a).
- **Fire row, other parts:**
  - 06-01 sections 6 and 7 (open fire definition and both stage lists, whole), 9.1 to 9.6, 10, 11.4 ($600 and $1,000; $100 and $500; $10), 14.
  - 2009-01 sections 5 to 10.4 (Red Flag Warning Day "until 12:00 o'clock midnight the same day"; strict liability; $1,000 and $250).
  - (n.5)(III) and (n.7) stated right, and the (n.7) course holds.
- **Junk row:**
  - 9.15 A to R whole: A's exceptions and the twelve-month idle rule; B's list whole; C's 30 days and three days; E quoted right; F; G; H and I (with "AG" as printed); K's service list; L; M; O's 5 percent; P's ten days; the lien and collection; R.
  - 30-15-401(1)(a)(I) and (I.5), each requiring an administrative entry and seizure warrant, and the "for the courts" sentence.
  - 30-15-402(1).
- **Septic row:**
  - 1.1, 1.2.B to D, 1.3.A, 1.4.A.1 and A.5, 1.7.A.1.a and c, 1.7.B.1.a, 1.8.A.1 (the bracket on property line variances) and 1.8.C.1, 1.9 whole, and Appendix A's choices.
  - 43.14.A quoted right; 43.4.O.2.a and O.4.
  - 38-12-506(1) to (3).
  - 25-10-113(1)(a), (c), (g) and (2) ($50 a day). The sentence names three of (1)'s acts without claiming they are the whole list.
- **Citation lines:**
  - Every section a body cites is on a READ line.
  - The fire lines (06-01 §§ 6-11, 14) already cover the 9.4 the fix adds, so no citation line changes.
  - The 4 LEAD lines (2006 codes resolution, lodging tax adoption, the signed 08-01, the NCHD adopting action) stay LEAD.
- **Cautious courses for the stricter case:**
  - Household: room-by-room.
  - Accessory: a second dwelling, and accessory quarters.
  - Short-term rental: under 30 days.
  - Lodging tax: the 30-day lease, and short stays.
  - Dogs: leash off the leased home, and the landlord as owner.
  - Fire: gas and charcoal grills, fireworks, and farm burning.
  - Junk: containers in the lease.
  - Septic: no continued-use permit.

### Observation (not a finding on these rows)
- The April 28, 2026 work session mentions "Darcy's law" on reporting controlled burns. That is C.R.S. 29-22.5-105, the "Darcy's Last Call Act", in the state corpus (title 29): before a controlled burn, a person must give notice under local rules, or where there are none, to the fire department. No library row cites it. It is state law, so it belongs at the state level, not in this county row; worth a backlog line for the Colorado fire rows. The farm-burning course here is unaffected.

## Status after this round
| Row | After the script |
|---|---|
| `edu-household-definition-logan-county` | m1 (title and notes). VERIFIED after the rule 80 read of the title. |
| `edu-accessory-living-quarters-logan-county` | No change. Can be VERIFIED. Its LEAD line stays LEAD. |
| `edu-short-term-rental-logan-county` | No change. Can be VERIFIED. |
| `edu-lodging-tax-logan-county` | No change. Can be VERIFIED. Its LEAD line stays LEAD. |
| `edu-dogs-logan-county` | No change. Can be VERIFIED. Its LEAD line stays LEAD. |
| `edu-open-fires-logan-county` | m2 (body and notes). VERIFIED after the rule 80 read of the farm-burning sentence. |
| `edu-junk-weeds-vehicles-logan-county` | No change. Can be VERIFIED. |
| `edu-septic-logan-county` | No change. Can be VERIFIED. Its LEAD line stays LEAD. |

No serious finding and no change to any citation line. Once the rule 80 reads below match, all 8 rows and their 32 READ lines can be VERIFIED; the 4 LEAD lines stay LEAD.

## Rule 80 reads (passages last edited by this round)
- **Household row:**
  - The title's last clause ("Rooming Houses by Right Only in RM"), against the Zoning Use Grid page 3 and section 6.3.
  - The new notes sentence beginning "Title:".
- **Fire row:**
  - The second sentence of "Farm burning" (from "Both ordinances, though," to the citation), against 06-01 sections 7, 9.3 and 9.4 and 2009-01 section 6.
  - The new notes sentence beginning "Check round 3:".

## Apply script
`/tmp/claude-1000/s/073765674145/scratchpad/lg3/tools/apply-logan-county-r3.py`

```
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/lg3/tools/apply-logan-county-r3.py --dry-run
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/lg3/tools/apply-logan-county-r3.py
```
- **What it edits:** the live `local-clauses-CO.csv` by default; `--root DIR` points it at another repository root (used for the scratch test). No citation line edits this round; it confirms `citations-local-CO.csv` is unchanged.
- **4 field edits on 2 rows:** household title and notes; fire bodyText and notes.
- **What it refuses:**
  - unrecognized arguments;
  - a file that doesn't round-trip byte for byte through the csv module, or that has CRLF;
  - any edit whose old text isn't found exactly once in its row's field, so a second run writes nothing;
  - any change to a field not named;
  - any change to `verification_status` or `last_checked`.
- **What it keeps:** LF line endings.
- **Tested on a scratch copy of the live files:**
  - An unrecognized argument is refused.
  - The dry run wrote nothing.
  - The real run wrote the 4 edits, and a second run was refused.
  - `check-local.py` OK.
  - Only the 2 named rows differ, and `citations-local-CO.csv` is byte-identical.
  - All 16 body quotes are still found.
- Scratch copies deleted afterward.
