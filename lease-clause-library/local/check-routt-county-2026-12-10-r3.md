# [Local law] Routt County (08107, unincorporated): independent check, round 3 (2026-12-10)

Checker: a fresh Claude Code agent with no part in the drafting or in rounds 1 and 2. This is the last round (SOP rule 80). Read-only on the repo apart from this report; nothing applied. Status and last_checked are left alone.

## Counts
- Rows checked: **14** (every row ending `-routt-county`, found by id). All are LANDLORD_EDUCATION, ADDS, inactive, NEEDS_REVIEW, jurisdiction 08107.
- Citation lines checked: **50** (48 READ, 2 LEAD). Every line has 10 fields, CRLF, jurisdiction 08107 and NEEDS_REVIEW. The file has no bare LF.
- Round 2's edits: all 3 body edits and both citation line edits are in the live files (commit f625214), and each was read in its own sentence against its source. All correct.
- Findings: **0 serious, 1 minor**.
- Apply script: `/tmp/claude-1000/s/073765674145/scratchpad/rt3/tools/apply-routt-r3.py` (2 field edits in 1 row; no citation line changes).
- With that fix applied and its rule 80 read done, the unit can be VERIFIED.

## What was read
- `docs/local-law.md`; the round 1 and 2 reports; the decision log sections "Routt County: drafting", "round 1 applied" and "round 2 applied"; `git show f625214`.
- **Hashes:**
  - The corpus `MANIFEST.sha256` passes.
  - All 80 `raw/` files match `SOURCES.txt`.
  - The Department of Revenue files (the xlsx, the DR 1003 page and transcript, the rate-changes page) match `county-lodging-2026-12-02/SOURCES.txt`.
  - The Regulation 43 PDF matches its `SOURCES.txt`.
  - The statutes pass `MANIFEST.sha256`.
- **Page images**, rendered, read and deleted:
  - UDC pp. 39 and 40, the use table. Bed and Breakfast: AF C, MRE S, C R, SOR C, SMR C, HT C. Dwelling Unit, Secondary: R in AF, HDR, LDR, MR, MRE, SOR, SMR and HT; blank in MHR, C, I and M. Camping: commercial AF S and C R; extended private AF M only; private AF R only. The C, I, M and SOR columns are hatched throughout.
  - Resolution 2024-120 p. 13: section 1.D reads "occupants" (the OCR has "eccupants"), and the deletions are "Chapters 3, 4, 5, 6, 7, 8, and Chapter Appendix A".
- **County text, read whole:**
  - Ordinance 2024-001.
  - UDC 2.22.G.2 (a to g), 2.32, 2.33 to 2.35, 2.43, 2.44, 2.80, 2.90, 2.97.A and B, 3.12, 3.21, 6.1, 6.2, and 9.3 definitions 46, 47, 51 and 126.
  - Resolution 07-026, sections 1 to 13 and the definitions.
  - Ordinance 2026-001 (the OCR of pages 1 to 5, and Exhibit A).
  - Ordinance 2024-002.
  - The OWTS Regulations, 1.0 to 8.0.
  - The Community Housing Guidelines: Purpose, Policy Statements, Part I, Part II sections 1 to 5 and 8, and Part IV.
  - Resolutions 2025-070 and 2025-103 (the recitals and section 1).
  - Resolution 2024-120 in the OCR: 1.D, R1001.1.2 with its exception, G2445.2, 621.2, and IMC 902.2.1 and 903.1.1.
  - The Fire Restrictions, Open Burning and 584 Permitting Process pages.
- **State text (saved 2026 C.R.S. and CCR), read whole:**
  - 30-28-124, with its source note (HB 26-1239, effective August 12), and 30-28-124.5 (repealed).
  - 30-15-102.
  - 18-1.3-503(1), (1.5), (1.6).
  - 30-15-401(1)(n.5)(V) and (n.7).
  - 35-5.5-118.5(1) to (3), with its source note.
  - 30-11-107.5(1) to (3)(a.7).
  - 25-10-113.
  - 38-12-505(1)(b).
  - Regulation 43: 43.4.O.2.a and 43.14.A.
- **Census:** the 2020 place file lists five Routt County places. Phippsburg is the only CDP. B25003 gives Phippsburg 170 households.
- **Parents** (a joined copy, deleted after use):
  - All 13 parents exist, are tagged CO, active and VERIFIED, and share each row's topic_key.
  - The fire row's `fire-safety-grilling` under `edu-fire-code-standard-co` is the accepted Alamosa pairing.
  - The `no-sublet-assign` clause does bar short-term rental programs, as the short-term rental and lodging rows say.
- **Quote check:** my own script matched every double-quoted passage in the 14 titles and bodies (25) against the Routt corpus, the OCR, the Department of Revenue files, Regulation 43 and the saved titles 18, 25, 29, 30, 35, 38 and 39, alphanumerics only.
  - All 25 are found except the IPMC purpose clause, because of the OCR's "eccupants". It was confirmed on the page image.
  - I planted ten near-miss negatives of my own, and all ten fail, as they should:
    - "plus an additional three persons";
    - "over the age of 21";
    - "in any dwelling units";
    - "as soon as practicable" changed to "immediately";
    - "shall be responsible" for "must be responsible";
    - the cooking device list without "wood pellet";
    - "mandatory agreement";
    - "stored in a building";
    - "LESS THAN 31 CONSECUTIVE DAYS";
    - "invited, paying personal guests".
- **Wording scan:** no research or process words in any title or body. "The library's ... clause" is the wording used in 139 VERIFIED local rows.
- **Guard:** `check-local.py` OK on the live files.

## Round 2's edits, each read against its source
- **Dogs, the 2(i)(iv) clause** ("the definition also counts as under control a dog whose owner keeps it from nuisance barking (section 2(i))"): matches Resolution 07-026 2(i)(iv), "A dog whose owner prevents the dog from nuisance barking." The definition is now whole: (i) to (iii) with the exceptions a to c, then (iv). Correct.
- **Camping, the "Paying campers" bullet** ("a special use permit in the AF zone and is allowed by right, with a site plan review, in the Commercial (C) zone ... (sections 2.22.G.2.g, 2.35; use table)"): the p. 40 image shows commercial camping S in AF and R in the hatched C column, blank elsewhere. 2.22.G.2.g reads "All development in the Commercial (C), Industrial (I), Mining (M), and Stagecoach Outdoor Recreation (SOR) zone districts require a Site Plan Review. This is denoted through hatching in the table." Correct.
- **Short-term rental body citation** (2.32.A added): 2.32.A is the source of "A use within a single-family dwelling". Correct.
- **Citation lines:** the short-term rental UDC line now reads `§§ 2.22.G.2.g, 2.32, 2.80; use table (Bed and Breakfast)`, and the camping UDC line reads `§§ 2.22.G.2.f, g, 2.33, 2.34, 2.35, 2.90, 9.3 (definitions 46, 126); use table (camping)`. Both match what the bodies cite, and both still have 10 fields and CRLF. Correct.

## Minor finding (applied by the script)

**M1. Registered offenders row: the cautious course doesn't settle the reading its own title takes.**
- The source: "A family shall not include more than one registered sex offender over the age of 18, unless related by blood, marriage, or legal adoption to all other occupants" (UDC 9.3, Family (b)). The text doesn't say whether the exception is read registrant by registrant, or whether it needs every registrant to be related to all the other occupants.
- The two readings part where a home has two adult registrants and only one of them is related to everyone else. Registrant by registrant, only one counts, so the home is allowed. Under the stricter reading it isn't.
- The title takes the stricter reading: "Only One ... Unless Each Is Related to Everyone Else There". The notes take the other one: "a registrant related to some but not all occupants counts toward the limit".
- The cautious course, "follow the rule in any home where more than one registrant over 18 would live", doesn't say which reading to follow, so it doesn't clearly hold for the stricter case.
- Body, new text: `the cautious course is to follow the rule in any home where more than one registrant over 18 would live, and to treat it as met only where every registrant is related in those ways to all the other occupants.`
- Notes: one clause is added after "counts toward the limit", saying the text leaves the two readings open and the cautious course takes the stricter one, as the title does (round 3).
- No other sentence changes. "So a group ... isn't a family under the code if it includes more than one registrant over 18 who isn't related ..." is true under both readings, and so is the safe-harbor sentence.

## Confirmed without change (beyond rounds 1 and 2)
- **Short-term rental:**
  - Paragraph 5 is quoted as printed ("have been issued"), and so is 2.80.B.
  - The paragraph 2 to 4 definitions, including the hotel unit exclusion.
  - The platform's seven calendar days and its $1,000 a day.
  - Paragraph 12's advertising list.
  - The UDC penalty paragraph against 6.1.C, E and H and 6.2.B, C and E.
  - 30-28-124 as amended: $100 to $2,650; presumptive $500, $1,000 and $2,650; the lien as of recording; abatement costs plus 10 percent; the (3) civil infraction up to $3,000.
- **Lodging tax:**
  - Section 1 and the start date of January 1, 2026.
  - The ballot's short-term period.
  - The 1B recital in Resolution 2025-103.
  - The DR 1003 transcript: 6% and DR 1485, quarterly.
  - 30-11-107.5(1) and (2)(c).
- **Household:**
  - 3.12.A, and Family (a) quoted whole.
  - Definition 46 summarized fairly.
  - 6 and 8 people for two and three bedrooms.
  - Appendix A's septic occupancy figures.
- **Secondary unit:**
  - 2.43.A to D and 2.44.A.
  - The use table line.
  - The 2020 place file and B25003 for Phippsburg.
- **Deed-restricted rentals:**
  - 2.97.B.3 and B.4.
  - 3.21.C, E.2.a and F.2.
  - Guidelines Part II sections 1 to 5 and 8.C, kept per category: five or four retirement years; no income or county-employer test for employee housing; spouses and dependents.
  - The draft preface.
- **Dogs:**
  - Sections 1, 2(i), (j), (y), (bb) and (ii), 3(a), (c), (d), (f), 4(a), (b)(vi), 5(a) to (e), 6(a) and (b), 7(a) and (b), 8(a) to (d), 9(a) and (e), 12(a), (c) and (d), and 13.
  - Against state law: 30-15-102(1) and (2), and 18-1.3-503(1.5) ($300, ten days).
  - "For the courts" on the resolution's figures.
- **Fire:**
  - Sections 1, 2, 6, 7, 8 and 9.
  - Exhibit A: the Stage One list (items 1 to 5) and exemptions 1, 3, 4 and 7; the Stage Two list (items 1 to 6), exemptions 1 and 2, and note 9.
  - The Fire Restrictions page: the October 1, 2026 rescission and the Sheriff's year-round Stage 2 authority.
  - 30-15-402 for the penalty.
- **Weeds:**
  - Paragraph 3, I.5, II.1 to II.5, III.2, III.3 and III.5, IV.1 and IV.2, V.1, VI.1.a and c to e, and VI.2, VI.4 and VI.5.
  - 35-5.5-118.5(2) and (3), effective August 12, 2026 (source note).
- **Septic:**
  - 1.0.A, 2.0.B and C, 3.0.A, 4.0.A.1 and A.5, 5.0.A.1 and A.2, 5.0.H, 6.0.B.1, and 8.0.A.1 and C.1.
  - 43.14.A and 43.4.O.2.a.
  - 25-10-113(1) and (2): the three acts named are among (1)(a), (c) and (g), and the body doesn't call the list complete.
- **Camping:**
  - 2.33.A and B, 2.34.A and B.2, 2.35.A and B.2 to B.7, and 2.90.B and C.2 to C.4.
  - Definitions 46 and 126.
- **Trash:**
  - 3.1.A and J quoted exactly.
  - 38-12-505(1)(b)(IX).
- **Property maintenance code:** 1.D's purpose clause and deletions, on the page image. The 584 page's "Dangerous or Unsafe Buildings".
- **Heaters:**
  - G2445.2 and 621.2 are quoted exactly.
  - R1001.1.2 and its Steamboat Springs fireplace rights exception (IRC only); IMC 902.2.1 and 903.1.1 without it.
- **Penalties against the right state law:**
  - 30-28-124 for the zoning rows;
  - 30-15-402 for the ordinances;
  - 35-5.5-118.5 and 30-15-402 for weeds;
  - 30-15-102 for dogs;
  - 30-28-209 for the building codes;
  - 25-10-113 for septic.
  - Every row is ADDS, and no row says a local rule makes a state row untrue.
- **Court-only points:** each holds for the stricter case (after M1):
  - room-by-room leasing;
  - 29-20-111 on the per-bedroom limit and on the registrant rule;
  - the lodging tax exemption;
  - unvented gas log deletions;
  - "open burn";
  - fireworks;
  - deed restriction exceptions;
  - 30-28-209 on existing structures;
  - the resolution's dog penalties;
  - the weed penalty regimes.

## For the log (not applied)
- **Fire row, "open burn":** 30-15-401(1)(n.5)(V)(C) defines "open burning", "for purposes of this subsection (1)(n.5)", as "fire that a person starts and that is intentionally used for forest management". The ordinance rests on (n.5) but doesn't adopt that definition. A narrower reading of section 7 would favour the landlord, so the row's cautious course (call dispatch first) still covers the stricter case. No change. Recorded so a later pass knows the state definition exists.
- **Heater row:** "get a permit from the Regional Building Department before you add or replace a heater ..." rests on the 584 page's list of mechanical and building permits and the VERIFIED Summit wording. It is a cautious course, not a quoted rule. No change.
- Rounds 1 and 2's leads stand:
  - the Housing Guidelines adoption;
  - Resolution 91-032;
  - the Milner and Phippsburg rules;
  - the Wildfire Resiliency Code;
  - minutes after August 25, 2026;
  - the wood burning policy (404);
  - 2.34.B.1's pointer to 2.32.B.

## Rule 80 reads (passages this round's script edits)
- **Registered offenders:**
  - the closing clause of the 29-20-111 paragraph (the cautious course, "and to treat it as met only where every registrant is related in those ways to all the other occupants"), read against UDC 9.3 Family (b);
  - the notes clause added after "counts toward the limit".
- No citation lines change.

## Code currency
No change from rounds 1 and 2. The UDC rows rest on V5 (July 28, 2026), checked through the December 8, 2026 Tuesday agenda. The resolutions, ordinances and OWTS Regulations are the versions the county posts. No row must wait.

## Verdict
After M1 and its rule 80 read, all 14 rows can be VERIFIED, and so can their 50 citation lines (the 2 LEAD lines stay LEAD). The spot-check of about five high-stakes rows is still to do at merge, as for every unit.

## Apply script
`/tmp/claude-1000/s/073765674145/scratchpad/rt3/tools/apply-routt-r3.py`
- **What it changes:** two named fields (bodyText and notes) of `edu-registered-offenders-routt-county` in `local-clauses-CO.csv` (LF), byte-exact, against the live file. `citations-local-CO.csv` isn't touched.
- **What it refuses:**
  - unrecognized arguments;
  - a file that isn't LF;
  - an old text not found exactly once in the named field and in the whole file;
  - any change to another row or field, or to the field or row count.
- It writes nothing unless every edit applies.
- **Tested on a scratch copy** (deleted afterwards):
  - `--dry-run` wrote nothing, and the real run applied both edits.
  - `check-local.py: OK`.
  - Only the two named lines differed, and the clauses file is still LF.
  - The citations file was byte-identical to the original.
  - A second run is refused (old text no longer found), and so is `--bogus`.
- **Usage:**
  - `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/rt3/tools/apply-routt-r3.py --dry-run`
  - `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/rt3/tools/apply-routt-r3.py`
  - `--root DIR` points it at a copy holding `lease-clause-library/local/`; the default is the project folder.
