# [Local law] Independent check, round 1: Logan County (unincorporated), GEOID 08075

*Checker: Claude Code, 2026-12-10. SOP rule 80, round 1 of at most 3. Read-only apart from this report and the apply script.*

## Scope and method
- **Rows:** the 9 rows ending `-logan-county` in `local-clauses-CO.csv` and their 39 lines in `citations-local-CO.csv`.
- **Log:** "### Logan County: drafting (2026-12-10)" in the decision log.
- **Corpus:** `~/local-corpus-build/CO/logan-county/` and the statutes under `~/local-corpus-build/CO/_state/`.
- **Hashes:**
  - All 131 `SOURCES.txt` entries match the files in `raw/`.
  - All 333 `MANIFEST.sha256` entries pass `sha256sum -c`.
- **Read whole, against the rows:**
  - Zoning Resolution sections 3.1 (with Resolution 2010-23), 3.301 to 3.304, 3.310 to 3.313, 3.320 to 3.323, 6.1 to 6.3, 7.5 (A to R), 9.3, 9.6, 9.15 (A to R), 10.1 to 10.3, and 12.3 definitions 1 to 33.
  - Ordinance 08-01, whole.
  - Ordinances 06-01 (from the OCR) and 2009-01, whole.
  - Resolution 99-50, whole (OCR).
  - NCHD OWTS Regulations, pages 1 to 10.
  - Regulation 43 sections 43.4.O and 43.14.A, and the Secretary of State's rule page.
  - Resolutions 2026-4, 2026-6 and 2026-11 (OCR).
  - The April 28, June 16 and January 6, 2026 work session minutes.
  - DR 1003 transcript line 41, and the rate workbook's LOGAN rows (read from its XML).
  - C.R.S. 29-20-111 (whole), 29-35-402(21), 30-11-107.5 (1) to (3), 30-15-101(1), 30-15-102, 30-15-401(1)(a), (e), (n.5), (n.7), 30-15-402, 30-28-106(3)(a), 30-28-124 (whole), 25-10-113(1) and 35-3.5-102 (whole).
- **Page images**, rendered to scratch and deleted after reading:
  - The Zoning Use Grid, pages 2 and 3 at 110 dpi. Every grid cell the rows cite was confirmed.
  - NCHD Appendix A, pages 9 and 10 at 90 dpi.
- **Quote check:** my own script (alphanumerics only) over the county, NCHD, Regulation 43, DR 1003 and C.R.S. 25, 29, 30 and 35 text.
  - All 17 body quotes were found, both before and after the fixes.
  - Eight planted near-miss negatives were all reported missing, as they should be. Among them: "a group of more than three", "owners and tenants employed", "leash, voice command", "lodging, are provided", premises without "used", "transferor may provide", "assigned to a tenant", and "on a foundation".
- **Format:** all 39 citation lines have 10 fields, CRLF, READ or LEAD, NEEDS_REVIEW and jurisdiction 08075. The 9 rows have 20 fields and LF. `check-local.py` passes on the live files.
- **Parents:** all exist in the joined library (`library.py join`), and each parent's topic matches the row's. The fire row's `fire-safety-grilling` under `edu-fire-code-standard-co` follows every VERIFIED fire row.

## Findings

### Serious

**S1. Accessory row: section 7.5.H dropped, which widens where accessory buildings may be lived in.**
- **What the text says.** Section 7.5.H reads: "no accessory building shall be used for dwelling purposes except in those districts in which the use 'living quarters for hired personnel' is specifically stated as an allowable use", and the Zoning Inspector inspects any accessory building to be used for dwelling purposes. The grid lists living quarters for hired personnel only in EP and A. The Atwood RRA and RSA sections separately allow family accommodations.
- **What the row says.** It tells the landlord a guest house "on a lot" may be lived in by the owner, employees and their families in any district. That changes where the rule reaches.
- **Related gaps.** The row also omits section 7.5.O and P: more than one main building may stand on a lot only where it is used for farming, commerce or industry, or for a multiple-dwelling, institutional, motel or hotel group. It also doesn't say that an owner, operator or caretaker unit (CC, CH, I) is not a home to lease to anyone else.
- **Fix (script):**
  - Body sentence and title rewritten.
  - The second-home bullet opens with 7.5.O and P.
  - The caretaker bullet gets its "so it isn't a home to lease" clause.
  - 6.3, 7.5.H, 7.5.O and 7.5.P added to the citation line.

**S2. Fire row: the gas grill course doesn't hold for the stricter reading.**
- **The stricter reading.** The Stage I exceptions (section 7's list, 9.2.C) and the Red Flag exceptions (2009-01, 8.1.D) name only charcoal grills and wood-burning stoves. A gas grill is not a charcoal grill. If it isn't a "gas-fueled stove" either, nothing excepts it during Stage I, Stage II or a Red Flag Warning Day.
- **What the row allows.** The row's course permits "any outdoor grill" on a Red Flag day or during Stage I. That fails for a gas grill under the stricter reading.
- **Fix (script):**
  - No gas grill during Stage I, Stage II or a Red Flag Warning Day without the Sheriff's written authorization.
  - A charcoal grill only during Stage I or on a Red Flag day, at the home, in a cleared area.

**S3. Dog row: "for the courts" where the ordinance's own definitions answer, and a title that says more than the ordinance.**
- **Landlord as owner.** Owner includes anyone who "shall cause, encourage or suffer the same to remain on his or her premises for a period of three (3) days or more". Premises means real property "owned, rented, leased, used, kept or occupied by a person". By its words, then, the definition reaches a landlord who lets a tenant's dog stay on the rental three days or more. The row leaves this to the courts, which understates the landlord's own exposure (whose duty).
- **Shared grounds.** "Used" in the premises definition answers the shared-grounds point.
- **Accompaniment.** An accompanied, unleashed dog off the premises is "running at-large" (sections 7 and 8(B)). It is unlawful under 8(A) only when unaccompanied. Section 17 (bodily injury) reaches any dog running at large "as defined by Sections 7 and/or 8", accompanied or not. Only "accompaniment" itself is undefined.
- **Title.** "Dogs Must Be Leashed or Contained Off Their Owner's Premises" is more than the ordinance requires: it bars only unaccompanied running at large.
- **Cautious course.** The leash course still holds, and is kept.
- **Fix (script):** premises and owner bullets restated from the text; title rewritten; drafting calls in the notes revised.

**S4. Right-to-farm row: shouldn't exist as drafted; the text answers the question it leaves to the courts.**
- **The disclosure has no binding force.** Resolution 99-50 adopts the policy "as an Amendment to the Logan County Comprehensive Master Plan" (paragraph B). A county master plan "is an advisory document" unless made binding by inclusion in adopted regulations (C.R.S. 30-28-106(3)(a)). The only regulation that carries the policy is the subdivision regulations' plat note (OCR page 94). The resolution itself calls the disclosure a "voluntary process" for buyers of agricultural property at closings, sets no penalty, and takes effect whether or not disclosure was made (paragraph G).
- **What the row says.** "Whether a lease is a 'transfer of real property' that calls for the statement is for the courts" is therefore wrong. The rule_type `CONDITIONAL/REQUIRED` and the parent `edu-required-disclosures-co` ("Everything a Colorado Lease Has to Say or Hand Over") overstate it.
- **Consistency.** Delta (Resolution 99-R-020: "a policy statement; not used") and Alamosa (Resolution 2000-G-010: "policy, read, no rental rule") drafted no row for the same kind of resolution.
- **On C.R.S. 35-3.5-102.** The row's sentence fairly states (1)(a) and (2)(a) with "except as the statute provides", but the statute adds no landlord duty.
- **Recommendation:** drop the row and its 3 citation lines, and record the resolution under "Not drafted" (policy; advisory master plan amendment; voluntary). This is a removal, so it's not in the apply script, which only edits fields.
- **If the drafter instead keeps the row as education:**
  - The body must say the policy is advisory and the disclosure voluntary, with giving tenants the notice only a courtesy.
  - The "for the courts" sentence goes.
  - The rule_type must not be REQUIRED.
  - Round 2 would then read the new text.

### Minor
- **m1. Dog row, impoundment.** The row drops section 11(B)'s limit "in violation of this Ordinance", so it reads as if any dog off its owner's premises may be impounded, a lawfully leashed one included. Restored (script).
- **m2. Dog row, penalties.** Section 4 names 30-15-401(1)(e) as authority, and 30-15-402 (as amended, effective August 12, 2026) makes a violation of a part 4 ordinance a civil infraction (up to $1,000 plus a $10 surcharge). The row gave only 30-15-102. Added, with the "for the courts" sentence now covering both; the citation line updated (script).
- **m3. Dog row.** "Sterling and the towns otherwise have their own dog rules" has no source, and the June 16, 2026 work session suggests Crook has none. Removed (script).
- **m4. Fire row, farm burning.** The (n.5)(III) bullet stood alone. Both ordinances count the prescribed burning of fields, farmlands and rangelands as an open fire, and 06-01 section 9.3 limits ditch burning during a stage. A farm tenant could read the bullet as a free pass. Added: how these fit is for the courts, and the cautious course is the Sheriff's written permission (script).
- **m5. Septic row, variances.** "Never the department's staff" drops an exception: Appendix A checks "Allow LPHA determination for certain property line setback reductions" (43.7.D.1), which 1.8.A.1's bracket refers to. Restated (script).
- **m6. Septic row, continued-use permits.** Section 1.9 provides an emergency continued-use permit, while Appendix A checks "Not used in local regulation" for continued-use permits (confirmed on the page image). Section 1.9 is still stated, with not counting on such a permit as the cautious course (script).
- **m7. Septic row, Regulation 43 edition.**
  - The Secretary of State's rule page (saved 2026-12-02) lists June 15, 2025 as the current edition and no 2026 edition.
  - So 1.3.A's "Effective date, June 15, 2026" matches no edition. It reads as a slip for the attached 2025 edition.
  - Citing Regulation 43 without a date is right. Notes updated (script).
- **m8. Code currency wording.** The drafter's notes sentence keeps the four Zoning Resolution rows NEEDS_REVIEW "until a checker confirms nothing later changed these sections". No checker can do that from what the county publishes, so as written the rows could never close.
  - **What the 2026 resolutions show.** Resolutions 2026-4, 2026-5, 2026-6 and 2026-11 name Resolution 2025-25 (a moratorium, not posted). 2026-6 and 2026-11 amend earlier solar and wind regulations the posted PDF doesn't carry. So the posted PDF is not complete for energy facilities, and the grid lacks those uses too.
  - **What they confirm.** 2026-6 and 2026-11 state that section 3.1 "remains in effect, unchanged" apart from their own uses. No saved source names an amendment to any section these rows cite.
  - **Fix (script).** The sentence is replaced in all four rows with that record, plus a next-pass recheck. This matches how Montezuma and Alamosa closed on what is published, and it is a statement later rounds can close.
- **m9. Citation lines.** The household and accessory bodies cite section 6.3, but their citation lines didn't list it. Added (script; the accessory line also gets 7.5.H, O and P).

### Checked and right (no change)
- **Household row:**
  - Definition 22 is printed "a group or more than three" (layout text and the drafter's page image).
  - The Mesa County state-controls wording fits: 29-20-111(3) was read whole, including "based only on" (a) health and safety standards or (b) affordable housing program guidelines.
  - Definitions 6, 17 and 18 are whole and quoted right.
  - The grid cells are right: PUD C in RS, RM, CH and I; RM-only two-family, multifamily and rooming houses.
  - Atwood 3.302, 3.311 and 3.321 list no duplex.
  - The room-by-room course holds for the stricter reading.
  - The septic sizing bullet matches Appendix A.
  - The 10.1 and 10.2 summary and the 30-28-124 paragraph match the statute as amended.
  - The "for the courts" sentence on 10.1's misdemeanor is fair: 30-28-124 now provides only civil penalties and doesn't answer whether a county may keep a criminal one.
- **Short-term rental row:**
  - Section 3.1's exclusion and determination route are right, and so is 9.6.D.2.
  - Definition 28 is quoted whole.
  - The grid cells are right: tourist home R in CH; hotel and motel R in CC, CH and I; resort lodges C in EP and R in A.
  - The cautious course holds.
- **Lodging tax row:**
  - DR 1003 line 41 ("Logan County limits (Sterling omitted)", 2%) and the DR 1485 sentence are right.
  - The workbook's unincorporated figures are 3.9 total (state 2.9, county 1).
  - 30-11-107.5(1) ("does not apply within any municipality levying a lodging tax"), (2)(a) and (2)(c) are right, and so is the board page's purpose.
  - No 2026 minutes change the tax. The adopting resolution is correctly a LEAD (30-11-107.5(3) requires an election).
- **Junk row:**
  - 9.15 A to R were read whole. The exceptions are kept (industrial tracts of 10 acres or more, agricultural land in use, idle land over 12 months, junkyards).
  - "AG" is kept as printed.
  - The container quote, the owner's weed duty, the vehicle numbers, and the notice, service, abatement, 5 percent and objection figures are right.
  - The 30-15-401(1)(a)(I) and (I.5) warrant requirement and the "for the courts" sentence are fair.
- **Dog row, other parts:**
  - Sections 8(C) and 8(D), barking (A) to (D) and (G), and impoundment fees, vaccination and five days are right.
  - The penalty figures are right: $40, $80, $250 and $300 with up to 90 days; assessments of $25, $50 and $200; section 17's schedule.
- **Fire row, other parts:**
  - 06-01 sections 7, 9, 10, 11.4 and 14 are right, and so are 2009-01 sections 6 to 10.4.
  - The adoption dates are right.
  - The (n.7) fireworks course holds: it is stricter.
  - The 30-15-402 paragraph is right.
  - The 2026 minutes record no stage resolution or new fire ordinance through November 24. The April 28 work session was discussion only.
- **Septic row, other parts:**
  - 1.1, 1.2.B to D, 1.3.A, 1.4.A.1 and A.5, 1.7.A.1.a and c, and 1.7.B.1.a are right, and so is the Appendix A sizing and transfer-of-title choice.
  - 43.14.A is quoted right, and 43.4.O.2.a and O.4 are right.
  - The 38-12-506 and 25-10-113 paragraphs are the VERIFIED wording.
- **Research wording.** No research or process words were found in any body or title.

## Answers to the drafter's questions
1. **Household.**
   - Definition 22 is printed "a group or more than three". Reading it as "of" is right, and the state rule controls either way.
   - The Mesa wording is right here. Logan's limit applies only to people not related by blood or marriage, so it is a limit based on familial relationship.
2. **Zoning Use Grid.**
   - Relying on the grid is right: 3.1 adopts "the following schedule" as part of the resolution, and the grid is the county's posted form of it.
   - The cited cells are confirmed on the images: PUD C in RS, RM, CH and I; tourist home R in CH; resort lodges C in EP and R in A.
   - The grid is not current for energy facilities (2026-6 and 2026-11 list them in 3.1), but no row relies on those uses. This is recorded under m8.
3. **Accessory row.**
   - Definition 1.D reaches only accessory uses.
   - A second principal dwelling is governed by the district use lists and by 7.5.O and P, and an accessory building used as a dwelling by 7.5.H (S1).
   - The Board of Adjustment's written determination (3.1, 9.6.D.2) is the right cautious route.
4. **Dog row.**
   - Accompaniment: see S3. The text answers it except for the meaning of "accompaniment".
   - The landlord as "owner": by the definition's words, yes (S3).
   - The June 16, 2026 work session: don't mention it. It is a report of contacts, not law, and section 6's opt-in sentence already covers towns.
5. **Fire row.**
   - The gas grill course is fixed (S2).
   - Stages are posted only by resolution, press release and the county website (section 10). The row says so, and needs no "standing page" claim.
   - No 2026 fire ordinance or stage resolution appears through November 24. Recheck on the next pass.
6. **Junk row.** Yes, "for the courts" is fair for the 9.15 misdemeanor and the 30-15-402 and 30-28-124 routes. 9.15 sits in a zoning resolution adopted by resolution, while 30-15-401(1)(a) and 30-15-402 speak of ordinances, and the text doesn't settle which applies.
7. **Septic row.**
   - Regulation 43's edition: see m7.
   - Section 1.9 against Appendix A: see m6.
   - Filing under the county unit is fine. The body states the municipal reach (1.2.C), so Sterling and the towns should point to this entry when their units are done.
8. **Right-to-farm row.** Don't draft it (S4). The area question then falls away, and paragraph J's reviews stay a recheck lead in the log only.
9. **Wording checks.**
   - No may/must flip, and no and/or change in the bodies.
   - Dropped exceptions and limits were found and fixed in m1, m5 and S1.
   - Section 11(B)'s "in violation of this Ordinance" was the one dropped condition among the quotes (m1).

## Status after this round (for round 2)
| Row | After the script |
|---|---|
| `edu-household-definition-logan-county` | Body unchanged; notes (m8) and citation line (m9) only. Can be VERIFIED at round 2. |
| `edu-accessory-living-quarters-logan-county` | S1 and m8. Round 2 reads the new passages. |
| `edu-short-term-rental-logan-county` | Notes only (m8). Can be VERIFIED at round 2. |
| `edu-lodging-tax-logan-county` | No change. Can be VERIFIED. Its LEAD line stays NEEDS_REVIEW. |
| `edu-dogs-logan-county` | S3, m1, m2 and m3. Round 2 reads the new passages. Its LEAD line stays. |
| `edu-open-fires-logan-county` | S2 and m4. Round 2 reads the new passages. |
| `edu-junk-weeds-vehicles-logan-county` | Notes only (m8). Can be VERIFIED at round 2. |
| `edu-septic-logan-county` | m5, m6 and m7. Round 2 reads the new passages. Its LEAD line stays. |
| `edu-right-to-farm-disclosure-logan-county` | Drop, with its 3 citation lines (S4; not in the script). |

## Rule 80 reads (passages last edited by this round)
- **Accessory row:**
  - The title.
  - The second sentence onward of the "Accessory living quarters" bullet (7.5.H).
  - The "Commercial and industrial districts" bullet.
  - The first sentence of "A second home to rent" (7.5.O, P).
- **Dog row:**
  - The title.
  - The first paragraph's last sentence, now removed.
  - "The tenant's premises" bullet.
  - "Who is an owner" bullet.
  - The impoundment sentence.
  - The 30-15-402 sentence and the last sentence of the penalties paragraph.
- **Fire row:**
  - The "Grills" bullet after its first sentence.
  - The "Farm burning" bullet after its first sentence.
- **Septic row:**
  - The "Variances" bullet.
  - The sentence after section 1.9's.
- **Notes:**
  - The m8 currency sentence in four rows.
  - The accessory notes' 7.5 addition.
  - The dog drafting calls.
  - The fire drafting calls (1) and (3).
  - The septic Regulation 43 and Appendix A sentences.
- **Citation lines:** the household and accessory zoning lines, and the dog C.R.S. line.

## Apply script
`/tmp/claude-1000/s/073765674145/scratchpad/lg1/tools/apply-logan-county-r1.py`

```
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/lg1/tools/apply-logan-county-r1.py --dry-run
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/lg1/tools/apply-logan-county-r1.py
```
- **Defaults and options.** It edits the live files by default. `--root DIR` points it at another repository root (used for the scratch test).
- **Safeguards:**
  - It refuses unrecognized arguments.
  - It refuses any edit whose old text isn't found exactly once in its row or line, so a second run refuses.
  - It refuses a change to any field not named, or to status or `last_checked`.
  - It keeps local-clauses LF and citations CRLF.
- **What it edits:** 24 field edits on 7 rows and 3 citation lines.
- **Tested** on a scratch copy of the live files:
  - The dry run, the real run and the refused second run all behaved as intended.
  - `check-local.py` reports OK.
  - Rows and citation lines outside the named ones are byte-identical.
  - All body quotes are still found in the sources.
