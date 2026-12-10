# [Local law] Montezuma County (08083, unincorporated): independent check, round 3 (2026-12-10)

Checker: a fresh Claude Code agent, no part in the drafting or in rounds 1 and 2. This is the last round (SOP rule 80). Read-only on the repo apart from this report; nothing applied.

## Counts
- Rows checked: **7** (every row ending `-montezuma-county`, found by id), all LANDLORD_EDUCATION, ADDS, inactive, NEEDS_REVIEW, jurisdiction 08083.
- Citation lines checked: **29** (27 READ, 2 LEAD), each with 10 fields and NEEDS_REVIEW, last_checked 2026-12-10. `citations-local-CO.csv` is CRLF throughout (2,675 of 2,675 line ends). `local-clauses-CO.csv` is LF with 20 fields in every row.
- Round 2's edits: **9 field edits and 1 citation notes field, all live.** Each was read in its own sentence against its source, and all hold.
- Findings: **0 serious, 2 minor**, plus 4 notes-only items.
- Apply script: `/tmp/claude-1000/s/073765674145/scratchpad/mz3/tools/apply-montezuma-county-r3.py`. It makes 8 field edits in 4 rows (4 bodies, 4 notes appends) and no citation edits. Status and last_checked are left alone.

## What was read
- **Background:** `docs/local-law.md`; the log sections "Montezuma County: drafting", "round 1 applied" (with the M9 answer) and "round 2 applied"; the r1 and r2 reports; `git log` for the three Montezuma commits (6ac4273, 9db9c1e, e8dfde6). Each round 2 new text is found once in the live rows, and each old text is gone.
- **Hashes:**
  - `sha256sum -c MANIFEST.sha256` passes for all 238 entries.
  - All 105 `raw/` files match their SHA-256 in `SOURCES.txt`.
  - `fetch-log.tsv` has 108 lines.
  - The DR 1003 transcript (`16e48cc2...`) and the rates workbook (`14c1d97d...`) match `county-lodging-2026-12-02/SOURCES.txt`.
- **County text, read whole in the saved text:**
  - Ordinance 1-2010.
  - Ordinance 2-2015, and its copy attached to Resolution 2-2026.
  - Resolutions 2-2026, 11-2026 and 7-2026; the Fire Restriction page.
  - The OWTS Regulations, and Appendix A's occupancy, variance and transfer-of-title lines.
  - The TABOR notice's Ballot Issue 1B.
  - Land Use Code 1101.3, 1302, 2101.3-2101.4, 2201.1.A-B, 3102, 3106.1, 3106.4, 3106.5, 3304.3-3315.5, the 3317 chart and 9101.
  - The Building page and the Planning FAQ.
  - The three special-meeting minutes (June 4, July 6, August 31): the minutes text at lines 305-320; the rest of each file is the page sidebar.
- **Minutes:** every 2026 minutes file was searched for "short-term", "short term" and "Land Use Code". No adoption was found.
  - The county's list holds exactly 38 regular and 3 special 2026 minutes, all in the corpus.
  - The sidebar shows meetings on December 7 and 8, 2026, whose minutes aren't posted (the existing December lead).
- **State text, whole sections:**
  - C.R.S. 30-15-101, 30-15-102.
  - 18-1.3-503(1.5) and 18-1.3-501(1)(a.5) (class 2: 120 days, $750).
  - 30-15-401(1)(n.5), (n.7); 30-15-402 (source note: (1) amended by HB 26-1239, effective August 12).
  - 30-28-124(1)(a)-(f).
  - 30-11-107.5(1)-(3)(a).
  - 29-20-111; 29-35-402(21).
  - 25-10-113(1)-(3); 38-12-506.
  - 5 CCR 1002-43 43.4.O (whole) and 43.14.A.
- **Data:**
  - DR 1003 line 44: "Montezuma County | Montezuma County limits (Cortez omitted) | 2% | -".
  - The workbook (UNINCORPORATED MONTEZUMA 3.3 = State 2.9 + HSD 0.4; UNINCORPORATED(CORTEZ FPD) 3.84 adds FPD 0.54).
- **Parents:** from a joined copy (`library.py join`; deleted), all seven parents exist, are VERIFIED and active, and are tagged CO; topic keys match. The fire row's `fire-safety-grilling` under `fire-code-standard` follows the VERIFIED fire rows. `no-sublet-assign` bars "any short-term rental program such as Airbnb, VRBO, or similar service", as the short-term rental row says.

## Round 2's edits, each in its sentence
- **Dogs (m1).** The course now reads: "require each dog to be physically restrained to prevent its freedom of action, or in its keeper's immediate presence and under command, whenever it is outside the home, the yard included."
  - This matches 2(b)(I) and (II) ("physically restrained to prevent freedom of action"; "in the immediate presence of said dog's custodian who is enforcing said dog's obedience to said custodian's commands").
  - It holds for a dog that isn't vicious. For a vicious dog it doesn't yet hold under the reading it exists for: see **r3-1**.
- **Fire title (m2).** "...; Residential Charcoal and Gas Grills Aren't Open Fires" matches 2(b) "Residential charcoal and gas barbeque grills". The rest of the title holds:
  - "Banned Unless Suspended": 3(a).
  - "Never on Red Flag or High Wind Days": 3(b), (b)(1), (b)(2).
- **Septic (m3).** "They set minimum standards for septic systems with a design capacity of up to 2,000 gallons a day" matches 1.2.B ("to establish the minimum standards ... of OWTS with a design capacity less than or equal to 2,000 gallons per day within Montezuma County"). The sentence's other half holds too: "and they apply in the unincorporated county and in the cities and towns in the county, except any that maintains its own public health agency" matches 1.2.C.
- **Currency notes (m4)** on the guest unit, household and short-term rental rows, and the minutes citation line: "38 regular, 3 special" matches the county's list. The three special minutes are what the notes say:
  - June 4 and July 6: executive sessions under 24-6-402(4)(b).
  - August 31: HR software.
  - n1 below covers one date slip in the June 4 minutes.

## Quotes, figures, lists, penalties
- **Quotes.** All 14 double-quoted title and body passages were found in the corpus, normalized to alphanumerics (`mz3/tools/qc.py`).
- **Planted near-misses.** 21 were planted and all were correctly absent:
  - "physically restrained to prevent its freedom of action" (the row's paraphrase, rightly not quoted)
  - "...freedom of movement"
  - "Residential charcoal and wood barbeque grills"
  - "Residential charcoal, gas and pellet barbeque grills"
  - "to establish the standards for the location"
  - "less than or equal to 2,500 gallons per day"
  - "2,000" changed to "1,500 sq. ft."
  - "group home for up to six persons"
  - "(Cortez and Dolores omitted)"
  - "FROM 2% TO 4%"
  - "970-565-8411"
  - "exceeds 35-39 mph sustained"
  - "within 60 days of signing"
  - "two inspections at three month intervals"
  - "assigned to a tenant or a landlord"
  - "submitted or in the permit issued"
  - "4 or more dwelling units"
  - "family members and guests"
  - "determined by the Public Health Department"
  - "$2,000 for each separate violation"
  - "...and two hundred" (dog penalty assessment)
- **Positive controls.** Seven true counterparts were found, including "within 30 days of signing" (1.7.E.2.b), "to establish the minimum standards for the location" and "a fine not to exceed $1,000 for each separate violation".
- **Figures.** All match their sources:
  - 2,000 sq. ft.; eight persons; 3 or more units; July 20, 1998.
  - $1,000, 90 days, $50/$100 (1-2010 §6); $300 and ten days; 120 days and $750.
  - $1,000 and the $10 surcharge.
  - 30-39 and over 40 mph; 970-565-8441; 6:00 a.m. October 7, 2026; May 2026.
  - 20-foot, 2.5 gallon, 5 pound, 1/4 inch.
  - Two inspections six months apart, then yearly; 30 days; $50 a day; 2/1 per bedroom.
  - 2%, 5%, 2.9, 0.4, 3.3, 0.54, 3.84.
  - $100-$2,650 and $500/$1,000/$2,650; ten days; 10 percent; $3,000.
  - About 120 and 280 households (117 and 279).
- **Closed lists and definitions.** These are given whole:
  - 2-2015 §2 (a)-(e), with (d)'s "either ... or".
  - 3106.5.A.
  - 1-2010 §§ 3-5, with premises' road right-of-way exception.
- **Penalties against the right state law:**
  - Zoning rows: 30-28-124 as amended, with 124.5 repealed.
  - Dogs: 30-15-102 with 18-1.3-503(1.5) and 501(1)(a.5); the ordinance's higher figures are left to the courts.
  - Fire: 30-15-402.
  - Septic: 25-10-113.
- **ADDS only.** No row says a state row is untrue or switches off a state duty. The septic row puts 38-12-506 ahead of 43.14.A ("A clause in the lease isn't enough"). No flags are proposed, and none are needed.
- **Court-only points.** Each has a cautious course that holds under every reading, with r3-1 applied:
  - guest unit leasing;
  - room-by-room leasing;
  - whole-home short stays;
  - the dog premises question;
  - the dog penalty fit;
  - fireworks under (n.7).
- **Research or process wording in titles and bodies:** none.
- **Nothing beyond the sources, titles included:**
  - Each title's claims trace to the body's cited sections.
  - The lodging tax title ("2 Percent in 2026, a Vote on 5 Percent From 2027") states only what DR 1003, Resolution 7-2026 and Ballot Issue 1B say.
- **Citation lines.** Every section a body cites is covered by a READ line. The two LEAD lines (the proposed short-term rental ordinance; the 1B result and the 2% adopting resolution) are rightly LEAD.

## Findings

### Minor
**r3-1. Dogs: the cautious course doesn't hold for a vicious dog under the reading it exists for.**
- **The rule.** 2(a): a vicious dog is under control only if it "is physically restrained to the premises of its custodian" or is in the custodian's immediate presence, enforcing commands.
- **Why the course falls short.** The course exists for the reading where the rented yard, or a building's shared grounds, isn't the tenant's premises. Under that reading:
  - a vicious dog tied in the yard is outside the premises and alone, so it isn't under control;
  - on shared grounds the same is true under any reading;
  - but the course ("physically restrained to prevent its freedom of action ... whenever it is outside the home") reads as allowing it.
- **Why only minor.** The vicious-dog rule is stated whole in the next bullet, so the law itself isn't misstated; only the course falls short, and only for the narrower vicious-dog case.
- **Fix.** Append to the course: "..., the yard included, and a vicious dog to be outside the home only in its keeper's immediate presence and under command." A notes sentence is appended.

**r3-2. Guest unit, household and short-term rental rows: "the zones that allow a home as a use by right" also reads on the Commercial Zone.**
- **What's wrong.** COMZ allows "multi-family dwellings" (and group homes) by right (3314.3.A.21), so it allows homes by right too. The household and short-term rental rows name no zones, so their next words ("a lot's residential use is 'One primary single-family residence, or' ...", "a duplex ... isn't among those uses") read as true in COMZ, where they aren't. The household row's own COMZ sentence then contradicts it.
- **The fix.** The six zones are those whose uses by right are "Residential, Residential Accessory" (3304.3.B, 3305.3.B, 3306.3.B, 3307.3.B, 3308.3.B, 3309.3.A, R-3 read past its cross-reference error), so name them by that and list them in all three rows:
  - **Guest unit:** "In the zones whose uses by right include the code's residential and residential accessory uses (A-80+, AGZ, A/R 35+, A/R 10-34, A/R 3-9 and R-3), those accessory uses include".
  - **Household:** "In the zones whose uses by right include the code's residential uses (A-80+, AGZ, A/R 35+, A/R 10-34, A/R 3-9 and R-3), a lot's residential use is".
  - **Short-term rental:** "In the zones whose uses by right include the code's residential uses (A-80+, AGZ, A/R 35+, A/R 10-34, A/R 3-9 and R-3), those residential uses are".
  - A notes sentence is appended to each.
- **No citation change.** The cited sections (3304.3 to 3309.3) already cover this.

### Notes-only
- **n1.** The June 4 special minutes say "held on Monday, June 4, 2026", but June 4, 2026 is a Thursday (as round 2 found). It's immaterial.
- **n2.** The three special-minutes text files hold the whole page. After the minutes (about lines 305-320), the county's sidebar follows: the resolution list, including "21-2020 – Land Use Code" and a 2025 public notice on a variance section, and a list of meeting videos. Neither touches a row:
  - The Land Use Code is current through November 18, 2025.
  - The minutes for the December 7 and 8, 2026 meetings aren't posted. They are the existing December lead.
- **n3.** The septic row's "send the county a copy within 30 days each time it is renewed or replaced" reads fairly as 1.7.E.2.b's "within 30 days of signing" (the renewal is the signing). No change.
- **n4.** Round 2's n4 (three Land Use Code rows, not four) is already corrected in the log's round 2 entry.

## VERIFIED recommendation, row by row (after r3-1 and r3-2 are applied and the rule 80 reads match)
| Row | Recommendation |
|---|---|
| `edu-guest-caretaker-unit-montezuma-county` | VERIFIED (code currency closed: all 41 posted 2026 minutes read) |
| `edu-household-definition-montezuma-county` | VERIFIED |
| `edu-short-term-rental-montezuma-county` | VERIFIED. Its LEAD line (the proposed ordinance) stays NEEDS_REVIEW as a recheck lead. |
| `edu-lodging-tax-montezuma-county` | VERIFIED. Both LEAD lines stay NEEDS_REVIEW. |
| `edu-dogs-montezuma-county` | VERIFIED (with r3-1) |
| `edu-fire-ban-montezuma-county` | VERIFIED |
| `edu-septic-montezuma-county` | VERIFIED |

**The lodging tax question: can a row dated to 2026 that says to check the state rate list be VERIFIED with Ballot Issue 1B's result unread? Yes.**
- **No sentence depends on the result.** The row's sentences hold whatever the vote was:
  - "was 2 percent in 2026" is a past fact (DR 1003 July 2026; Resolution 7-2026's "current rate of two percent").
  - The ballot question is quoted, not its outcome.
  - "Check the Department of Revenue's current list for the rate in force before charging for a stay from January 1, 2027" is a course that is right whether 1B passed or failed.
  - The short-stay bullet names the tax without a rate.
- **Local precedent.** 92 LEAD lines sit on VERIFIED local rows. Two examples:
  - El Paso County Resolution 26-372: the rows say only what holds without it.
  - Englewood Ord. 30-2026 Exhibit D.
- **What the rule asks.** The rule ("only an unreachable primary source keeps a row open") is about rows whose claims rest on the unread source; this row is written not to.
- **Better later, not required now.** Read the result:
  - in Taylor's Chrome, one page: Clarity refused the shell with a 403, and `docs/local-law.md` allows a Chrome read of a blocked site;
  - or on the January 2027 DR 1003.
  Then make a scalpel edit stating the 2027 rate, read under rule 80.

## Spot-check: five high-stakes rules to read against official text
1. **Dogs:** Ordinance 1-2010 §§ 2(a), 2(b), 5 against the row's two bullets and the cautious course as amended by r3-1 (OCR and the county's HTML copy).
2. **Septic upkeep:** 5 CCR 1002-43 43.14.A ("contractually assigned to a tenant") against C.R.S. 38-12-506(1)(a), (b) and (3), and the row's "A clause in the lease isn't enough".
3. **Zoning penalties:** C.R.S. 30-28-124(1)(a), (1)(b)(II), (1)(d), (1)(f) as amended by HB 26-1239 (effective August 12, 2026) against the three Land Use Code rows' penalty paragraph, with 30-28-124.5 repealed.
4. **Fire ban:**
   - Ordinance 2-2015 §§ 2(b), 3(b), 3(b)(1)-(2), 3(c) and 4 against the row and its title;
   - Resolution 11-2026's "effective at 6:00 a.m. on October 7, 2026";
   - C.R.S. 30-15-402(1), (2)(a).
5. **Lodging tax:**
   - DR 1003 line 44 (2%, "Cortez omitted");
   - C.R.S. 30-11-107.5(1)'s "does not apply within any municipality levying a lodging tax" and (2)(c);
   - 39-26-704(3)'s 30-day exemption, against the row.

## Rule 80: passages edited after this check (read against the source after applying)
- `edu-dogs-montezuma-county`, bodyText: the cautious course's new last clause, "and a vicious dog to be outside the home only in its keeper's immediate presence and under command" (1-2010 §§ 2(a), 3, 5).
- `edu-guest-caretaker-unit-montezuma-county`, bodyText: the sentence beginning "In the zones whose uses by right include the code's residential and residential accessory uses" (3304.3.B to 3308.3.B, 3309.3.A, 3106.5.B; 3314.3.A.21 for why COMZ isn't among them).
- `edu-household-definition-montezuma-county`, bodyText: the sentence beginning "In the zones whose uses by right include the code's residential uses" (same sections, 3106.5.A).
- `edu-short-term-rental-montezuma-county`, bodyText: the sentence beginning "In the zones whose uses by right include the code's residential uses" (same sections, 3106.5).
- The four notes appends ("Check round 3 ...").

## Apply script
`python3 -I /tmp/claude-1000/s/073765674145/scratchpad/mz3/tools/apply-montezuma-county-r3.py [--dry-run] [--root DIR]`

- **What it does.** It makes 8 field edits by id in `local-clauses-CO.csv` (LF): 4 body edits (dogs r3-1; guest unit, household and short-term rental r3-2) and 4 notes appends.
  - `citations-local-CO.csv` (CRLF) is checked for line endings and 10 fields, and never written.
  - `--root` defaults to the live `lease-clause-library/local`.
- **What it refuses:**
  - an unrecognized argument;
  - an old text not found exactly once in its field and in the raw row;
  - a notes append whose anchor isn't once at the field's end;
  - an edit to verification_status or last_checked;
  - a re-parse that changes another field;
  - a wrong field or row count;
  - wrong line endings.
  It writes only after every edit passes.
- **Tested on a scratch copy** (`mz3/repo/`, since deleted):
  - `--bogus` is refused.
  - The dry run reports 8 edits and leaves the file byte-identical.
  - The real run applies 8.
  - A second run refuses (old text gone).
  - Only the 4 named rows differ, each only in bodyText and notes.
  - The citations file is byte-identical, and `local-clauses-CO.csv` stays LF with 20 fields.
  - `check-local.py` on the copy reports "check-local: OK".
  - All 14 body quotes are still found in the corpus.

## Verdict
There is no serious finding. Round 2's four edits all hold in their sentences. With r3-1 and r3-2 applied and the rule 80 reads above matching, all seven Montezuma County rows can be VERIFIED (inactive), with the three LEAD lines kept as recheck leads:
- the proposed short-term rental ordinance;
- the 1B result;
- the 2% adopting resolution.
