# Trinidad city (0878610), round 2 check, 2026-12-10

Independent check, round 2 of at most 3 (SOP rule 80), on the 19 `-trinidad` rows in `local-clauses-CO.csv` (all NEEDS_REVIEW, inactive) after round 1's fixes (commit 2c2dd22).

**Result: not clean.** 1 serious and 7 minor findings, plus one coverage gap that needs a new row. The serious finding changes what a row tells a landlord.

## What was read

- **Corpus:** `~/local-corpus-build/CO/trinidad/` (`sha256sum -c MANIFEST.sha256`: 320 files OK). Read in it:
  - the City Code chapters cited by the rows;
  - the Land Use Code (`luc-rev-9-27-24.txt`; printed page 76, Table 14-42, and page 91, 14-49.2(C), also read as page images);
  - the city pages;
  - the 2024 to 2026 agenda listings and agendas.
- **State statutes,** read whole in `_state/statutes/`:
  - C.R.S. 12-115-116;
  - 12-155-118;
  - 31-15-401(1);
  - 38-12-503(10), 505(1)(b)(IX), 506;
  - 6-1-737(4);
  - 13-10-103, 113;
  - 29-20-111;
  - 39-26-102(11), 704(3).
- **Model code:** the IPMC 2024 chapter 4 and 6 transcripts (`_model-codes-2026-12-02/chrome/`; the ch6 SHA-256 matches its manifest).
- **Quote check (own tool):**
  - 67 quoted passages across the 19 rows, normalized and matched against the corpus and statutes: 0 missing.
  - 12 planted near-miss negatives, among them "within three (3) hours", "more than four (4) cats and three (3) dogs", "a 5% lodging tax", "for a term of not less than three (3) months", "not more than four (4) persons who need not be so related", "the tenant, occupant, or lessee of any premises shall not be deemed the agent" and "any more than ten (10) marijuana plants". None was found.
  - The positive control was found.
- **Copied paragraphs,** byte-exact against their VERIFIED sources:
  - the Evans contractor paragraph (`edu-contractor-license-evans`);
  - the Westminster trash paragraph (`edu-trash-junk-westminster`);
  - the habitability paragraph (`edu-building-maintenance-fort-morgan`).
  - Each fits Trinidad: the same state statutes, and no local rule conflicts.

## Findings

### S1 (serious): `edu-junk-vehicles-rv-parking-trinidad` misses the Land Use Code's RV and trailer storage rules

- **What the code says:** Land Use Code 14-49.2(C) ("Storage and parking of recreational vehicles, campers, trailers, and boats"; printed pages 91 and 92) allows parking or storage only as it lists:
  - inside a lawful enclosed structure;
  - every part on a hard-surfaced area;
  - nothing in front of the principal building, in the front setback, or over a sidewalk or right-of-way;
  - on private property only when it is registered, in repair, at the property where it is registered, and at a legally occupied residence;
  - no storage in the MHR district;
  - in any district, no dwelling use beyond incidental overnight sleeping (3 consecutive nights, 21 a calendar year, with the owner's permission), no permanent hookups, and no storing other goods;
  - the owner may park it on the street in front of the owner's house for 48 hours, with 48 hours between;
  - moving it to evade the rules is unlawful.
- City Code 20-12(6) points to the same residence condition.
- **What the row says:** it gives only chapter 20's 48-hour street limits and so tells a landlord less than the code does, in particular about a tenant living in an RV at the rental.
- **Fix:**
  - add a paragraph stating 14-49.2(C) literally;
  - add the cautious advice (no living in one beyond the overnight allowance; say in the lease whether and where one may be kept);
  - add the short-term rental row's Land Use Code penalty sentence (14-5, 14-8; 14-8 reaches "this Article", so whether it reaches 14-49.2(C) isn't stated);
  - widen the title;
  - add two citation lines.

### m1 (minor): junk vehicles, the 20-12(5) definition, and the ordinance note

- **The definition:** "wrecked or junked" includes a vehicle with flat tires, a broken window or windshield, or missing parts, one in general disrepair, one that can't be operated, and one that is unregistered. The row's advice said only "inoperable".
  - **Fix:** add the definition and widen the advice to damaged or unregistered vehicles.
- **The ordinance note:** the row's notes said 20-17 had no ordinance note, but the Article 3 heading notes Ord. 3020 (20-12 to 20-18 amended, effective 5-14-21).
  - **Fix:** correct the notes and citation line 4333.

### m2 (minor): `edu-pet-limits-trinidad`, the judge's fine schedule

- The 10-5 code page links a "Schedule of Fines", "a list of the minimum fines as set by the Judge of this Court" (`Document Center/Government/Municipal Court/FINE SCHEDULE.pdf`). It wasn't saved or read.
- The row said 10-5 "as posted sets no such fines", which is true of the section's text but leaves out the linked schedule.
- **Fix:**
  - the body says the page links the judge's schedule;
  - a LEAD citation line is added;
  - the row waits on reading that PDF (a plain fetch from the city's store).

### m3 (minor): currency of the Land Use Code rows (household, offenders, short-term rental, ADU, marijuana; junk after S1)

- The Land Use Code's last amendment note is Ord. 4008 (effective 9/13/24), and the file is "rev. 9-27-24".
- The city's 2024 agenda page lists 17 agendas from September 3 to December 30, 2024 (minutes posted through October 7, 2024). None was saved.
- So a late-2024 Land Use Code text amendment isn't ruled out.
- **Fix:** a notes sentence in each Land Use Code row. Those rows wait on reading the 17 agendas.

### m4 (minor, notes only): dating Resolution No. 1683 (short-term rental, pets)

- The May 6, 2025 agenda lists a "Resolution setting forth Municipal Fees" (the April 21, 2025 work session had "Discussion of Municipal Fees"). That is the same night as Ord. 4029, whose Excess Dog/Cat Permit the fee page prices.
- So No. 1683 is likely that resolution, but nothing printed dates it.
- **Fix:** record this in the notes; the fees stay a LEAD.

### m5 (minor, notes only): lodging, the November 2025 sales tax referendum

- The August 5, August 19 and September 2, 2025 agendas list the ordinance extending the one percent sales tax indefinitely (likely Ord. 4037, effective 9-12-25, codified in 7-13 and 7-19(2)) and a referendum on the extension at the November 2025 election.
- The result isn't in the saved sources (no 2025 minutes are posted).
- **Fix:** a notes sentence and a citation line. The row waits on the state's published local rate, or on the city's posted result, for the 4 percent figure.

### m6 (minor, notes only): utility, trash and watering currency

- **Utility:** the November 23, 2026 special meeting repeated the water rate ordinance's first reading (hearing December 15, 2026). The utility row's pending-rates sentence needs updating after December 15.
- **Trash:** the November 17, 2026 landfill item is a fee ordinance (11-12, not stated in the row). No action is seen touching 11-3 or 11-8 to 11-13.
- **Watering:** the November 23 work session's "Discussion of Water Restrictions" has no text posted.

### m7 (minor): `edu-accessory-dwelling-trinidad`, the penalty caveat

- The Land Use Code penalty sentence lacked the caveat the short-term rental and offender rows carry: 14-8 reaches "this Article" (Article 1).
- **Fix:** add "the code doesn't say whether that section reaches the accessory dwelling unit standards in section 14-49.9.1(A)".

### Coverage gap (minor; needs a new row, not in the script)

- City Code 8-2 adopts the 2024 International Wildland-Urban Interface Code with the 2025 Colorado Wildfire Resiliency Code map (effective 6-26-26):
  - fences and gates within 8 feet of a structure noncombustible on installation or replacement (508.1);
  - no junipers planted (603.2.6);
  - low-flammability plants in Class 1 and 2 areas (603.2.5);
  - a noncombustible zone for new buildings (603.2.4).
- No Trinidad row covers it. Peers that do: `edu-wildland-fences-junipers-boulder`, `edu-wildfire-code-lone-tree`, `edu-defensible-space-jefferson-county` (VERIFIED).
- Claude Code should draft the row; round 3 checks it.

### Observations (no fix)

- **Contractor row:** 5-10(4) sets a fine only, and the general penalty paragraph follows 1-8's condition (where no penalty is set), so it holds.
- **Ord. 4052** (effective 6-26-26) was adopted in the window of the two 404'd regular agendas (May 19 and June 16, 2026) and is codified.
- The city posts no 2025 or 2026 minutes. Agendas show items considered, not adopted.

## Round 1's changes: all hold

Each was read against its source:

- **S1, contractor:** the Evans paragraph; fits 12-115-116(2), (4) and 12-155-118(2), (6)(a).
- **S2, trash:** the Westminster paragraph; fits 38-12-505(1)(b)(IX), 503(10), 506 and 6-1-737(4)(f). "Use a licensed hauler ..." fits 11-3(1) and 11-8(2).
- **S3, nuisance:** the home rule sentence against 31-15-401(1)(c).
- **m1, property maintenance:** Article 1, as reenacted by Ord. 4052.
- **m2, short-term rental:** 14-13(79), (124), (133).
- **m3, contractor:** 5-10(1), (3); 5-12(1).
- **m4, marijuana:** 14-146.2(A); 14-152(A).
- **m5, the 1-8 condition:** in eleven rows.
- **m6:** 17-10, 17-12.
- **m7:** 12-69(5).
- **m8, nuisance trees:** 19-4, 19-5, 19-7(3) to (6), 19-11. "Serves" covers personal service or certified mail.
- **m9, junk vehicles:** 20-2(2), 20-3(2).
- **Table 14-42 on the page image:** O blank; RE, LDR, MDR, HDR, MHR and NS conditional; CC, HP and TMU permitted; I blank.

## The six rows round 1 didn't edit

Every sentence was read against its source:

| Row | Sources read | Result |
|---|---|---|
| business license | chapter 9 (9-3 to 9-17); the Clerk page | holds |
| household definition | Land Use Code 14-13(52), (53); C.R.S. 29-20-111; IPMC 404.4.1, 404.5 | holds; currency m3 |
| lodging tax | 7-42 to 7-45, 7-10, 7-12, 7-13; C.R.S. 39-26 | holds; m5 |
| weeds | chapter 19 Article 2; the Code Enforcement page | holds |
| watering | 12-62; the Stage 3 page; agendas | holds; m6 |
| pets | 4-1(21), 4-2 to 4-8, 4-34; the fee page | m2, m4 |

The penalty paragraphs were read against 1-8, 1-9 and each section's own penalty; all match.

## Statute spot-check (five high-stakes rules)

1. **IPMC 602.3 with City Code 5-8** ("January 1 to December 31"): 68°F in habitable spaces all year, exceptions 1 and 2. Matches.
2. **C.R.S. 38-12-505(1)(b)(IX), 503(10), 506 and 6-1-737(4)(f):** the trash receptacle duty, the void waiver and its single-family exception, and no charge for a service needed to meet the duty. Matches.
3. **C.R.S. 13-10-113(1), (1.5), (2) and 13-10-103 with City Code 10-1(1)(b):** a court of record, $2,650 adjusted each January 1 from 2014, and 364 days. Matches.
4. **City Code 20-17(4):** "the tenant, occupant, or lessee of any premises shall be deemed the agent of the owner". Matches.
5. **C.R.S. 29-20-111(3), (4) against Land Use Code 14-13(53)** (household), and **14-146.2(A)(1)(b)** (the owner's written consent for a home grow). Matches.

## Currency and closing

**Known pending or recent actions:**

- the 2025 10-5 fines ordinance (pets);
- the Water Use Restriction Code ordinance (July 21, 2026) and the December 1, 2026 Level 3 resolution (watering);
- the December 15, 2026 rate ordinances (utility; trash only through 11-12, which isn't stated);
- Resolution No. 1683's date (short-term rental, pets);
- the November 2025 referendum (lodging);
- the September to December 2024 agendas (Land Use Code rows).

**What remains for City Code rows that can close:** the two 404'd regular agendas (May 19 and June 16, 2026), and the code pages lagging for 10-5 and 12-62. Following the Montrose round 3 precedent, that residual gap is stated in the notes and doesn't keep City Code rows open.

| Row | Waits on | Can close? |
|---|---|---|
| business-license | nothing | yes, now |
| weeds | nothing | yes, now |
| property-maintenance-code | round 1's rule 80 read | yes, after it |
| heat | round 1's rule 80 read | yes, after it |
| vacant-property | round 1's rule 80 read | yes, after it |
| snow | round 1's rule 80 read | yes, after it |
| nuisance | round 1's rule 80 read | yes, after it |
| contractor-licensing | round 1's rule 80 read | yes, after it |
| trash | round 1's and this round's rule 80 reads | yes, after them |
| household-definition | m3 (late-2024 agendas) | no |
| registered-offenders | m3 | no |
| accessory-dwelling | m3; m7's rule 80 read | no |
| home-marijuana-grow | m3 | no |
| short-term-rental | m3; Resolution No. 1683's date (fee only) | no |
| junk-vehicles-rv-parking | S1 and m1's rule 80 read; m3 | no |
| lodging-tax | m5 (the referendum result or the state rate table) | no |
| utility-service | the December 15, 2026 ordinances | no |
| watering-rules | the ordinance and resolution texts | no |
| pet-limits | the 10-5 ordinance; m2 (the fine schedule PDF) | no |

## Passages for Claude Code's rule 80 read

- **junk vehicles:**
  - the new RV paragraph against 14-49.2(C)(1) to (9) and 20-12(6);
  - the 20-12(5) sentence;
  - the added Land Use Code penalty sentence against 14-5 and 14-8;
  - the new title.
- **pets:** the 10-5 sentence.
- **ADU:** the penalty caveat.

The other changes are notes and citation lines only.

## Apply script

`/tmp/claude-1000/s/073765674145/scratchpad/tr3/tools/apply-trinidad-r2.py`

```
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/tr3/tools/apply-trinidad-r2.py --dry-run
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/tr3/tools/apply-trinidad-r2.py
```

**What it does:**

- 21 field edits in 11 rows (title, bodyText and notes only), with each row found by id.
- In the citations file, 2 lines replaced and 4 inserted.
- It never touches status or last_checked.
- Both files are kept byte for byte: clauses LF, citations CRLF.

**What it refuses:**

- old text that isn't found exactly once;
- an unrecognized argument;
- a run where the reused short-term rental penalty text no longer matches.

**How it was tested,** on a scratch copy (with `--root`):

- the dry run, then the real run;
- `check-local: OK`;
- only the intended 15 fields changed (907 rows before and after);
- the citations diff is exactly 8 lines, all CRLF;
- a second run refuses.
