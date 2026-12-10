# [Local law] Delta County, unincorporated (GEOID 08029): independent check, round 3 of 3 (2026-12-10)

Checker: a fresh Claude Code agent. It worked read-only from:
- the saved corpus (`~/local-corpus-build/CO/delta-county/`, including `derived/chrome-online-code-2026-12-10.txt`);
- the 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`, titles 18, 25, 30, 38, 39);
- the DR 1003 transcript and the rate workbook (`~/local-corpus-build/CO/county-lodging-2026-12-02/`);
- the joined library (scratch copy, deleted);
- the round 1 and 2 reports and the Delta County log sections.

Nothing was fetched. Status and last_checked aren't touched.

## Counts
- **Checked:** 9 rows. The five rows on other sources were checked in full, with 15 citation lines (13 READ, 2 LEAD). For the four Land Use Code rows, only the round 2 edits were checked.
- **Format:** every citation line has 10 fields and CRLF endings, with no bare LF. READ and LEAD are right on each line. The clauses file is LF only.
- **Findings:** 0 serious, 4 minor (one is for the log only).
- **Fixes:** 9 field edits in 4 rows and 1 changed citation line, all in `/tmp/claude-1000/s/073765674145/scratchpad/dl3/tools/apply_delta_county_r3.py`.
- **How the fixes were tested:** on a scratch copy of the five files `check-local.py` reads.
  - `check-local.py`: OK.
  - Clauses file: every byte before the first edited passage (line 5950) and after the fire row's notes (the last 65,206 bytes) is unchanged. It stays LF only.
  - Citations file: only the septic line changed (8 bytes added). It stays CRLF with 10 fields per line.
  - A second run refuses (old text found 0 times) and writes nothing. An unrecognized argument is refused too.
  - Unchanged fields of the edited rows re-serialize byte for byte, and the script checks this for every Delta County record.
  - The scratch tree was deleted; only `tools/` is kept.
- **Hashes:**
  - All 59 `raw/` files match `SOURCES.txt`, and all 145 `MANIFEST.sha256` entries pass, the Chrome read file included.
  - The workbook and DR 1003 transcript match their `SOURCES.txt` hashes (14c1d97d..., 16e48cc2...).
  - The workbook row reads as the notes say: UNINCORPORATED | 180206 | DELTA | 6.5 | State 2.9 | County 2 | PSI 0.8 | HSD 0.8.
- **Quotes:**
  - Every body quotation in the five rows was found in its source: 1.10.A; 5.2 and 5.3; "as well as any tenant, occupant or inhabitant of the property"; "Delta County limits" and 2%.
  - So were the phrases this round restores.
  - 13 planted near-miss negatives (changed days, percentages, fences, fuels, bedroom counts, hours, plant sizes and counts, fines) were all absent, and their 12 true twins were all found.
- **Page images** (rendered, read, deleted):
  - Ordinance 2022-01 page 4: definitions (a) to (d). The OCR matches.
  - Ordinance 2024-02 pages 6-7: the Stage I and II lists. The text layer matches.
- **Figures checked against the source; all match:**
  - Rubbish: ten acres; 90 days; six feet; 20 days; 90-day plan; five days; 5 and 10 percent; $1,000; $10.
  - Grow: twelve plants; four inches.
  - Septic: 2 per bedroom for 1-3, then 1; half an acre; more than 3 business days; 72 hours; 30 and 10 days; 25 percent; $50 a day.
  - Fire: (970) 399-2955; three feet; $50, $250, $500, $1,000; $10.
  - Lodging: 2 percent; 6.5, 2.9 and 2 percent.
- **Statutes read, each stated correctly:** 30-15-402(1), (2)(a); 30-11-107.5(1), (2)(a), (2)(c); 39-26-102(11); 39-26-704(3)(a), (b); 18-18-406(3)(a)(II)(A), (B); 25-10-113(1)(a), (c), (g), (2); 38-12-506(1)-(3).
- **Parents:** all five are active, VERIFIED CO rows in the joined library: `edu-rent-tax-co`, `edu-nuisance-co`, `edu-cannabis-co`, `edu-habitability-operational-duties-co` and `edu-fire-code-standard-co`. Each row is ADDS.
- **Research wording in titles and bodies:** none. Titles stay within their sources: "Can Become" follows 10.1; "Twelve Plants ... Whatever the Number of Residents" follows 5.3; "Can Ban Fire Pits and Charcoal Grills" follows X.b.i.4.
- **Court-only points:** the one in these five rows is the grow row's multi-unit count. Its cautious course (twelve in all on a lot with more than one home) answers it. The lodging row's 30-day point is "isn't settled by the statutes' text", and the cautious course (a written lease of 30 days or more) answers it.

## Do the five rows depend on Land Use Code text that R-22 or R-23 could have changed?
No.
- **Lodging tax:** rests on DR 1003, the CDOR rate table and the C.R.S. It only points to the short-term rental entry for zoning.
- **Rubbish:** rests on Ordinance 2022-01. The notes say the Land Use Code's "Junk" definition isn't stated. Section 14.4's mention of the Land Use Code isn't stated.
- **Home grow:** rests on Ordinances 2018-01 and 2013-01 and the C.R.S. The Land Use Code's "Marijuana Uses" use group isn't relied on.
- **Septic:** rests on the Board of Health's OWTS Regulations and Appendix A and the C.R.S. OWTS 1.4.A.11 quotes the Land Use Code's RV sentence, but the septic body doesn't state it.
- **Fire:** rests on Ordinance 2024-02, the county's Fire Restrictions page and the C.R.S.
- **Why R-22 and R-23 can't reach them:** they are resolutions listed in the Land Use Code's history. Ordinances 2022-01, 2018-01 and 2024-02 are county ordinances under C.R.S. 30-15-401, and a resolution doesn't amend them. The OWTS Regulations are the Board of Health's.
- **A small remaining risk:** the online code carries Ordinance 2006-10 as appendix A.8. When item 45's download comes, also look for any other appendix ordinance. This bears on the RV row only.

## Round 2 edits in the four Land Use Code rows
- **Notes:** the replaced sentence in all four rows reads as round 2 proposed. No row says or implies that the 2024 PDF is current:
  - no body uses "current" or "as amended" for the Land Use Code;
  - each row's notes say it stays NEEDS_REVIEW until item 45's download is compared;
  - each row has the LEAD line for the online text.
- **Short-term rental septic limit:** "the number of occupants beyond which wastewater would exceed the septic system's permitted flow" is a fair reading of OWTS 1.11.1.a(ii).
- **RV (Pre-HUD):**
  - The two "removed from the county or otherwise legally disposed of" phrases match sections 4 and 5.
  - The Exhibit A list now names the gas piping and water and sewer pressure tests.
  - Item (4)'s "same property" is kept.
  - Item (3) is right in order but still shortened. See M1.
- **ADU and household:** the notes-only edits are right.

## Minor findings

**M1. Rubbish definition (c), and the RV row's matching Pre-HUD "Abandoned" item (3), still shorten the closed definition.**
- **Source:** "subjects adjoining property to danger or damage by storm, soil erosion, or rodent infestation, or which becomes a place frequented by trespassers and transients seeking a temporary hideout or shelter" (2022-01 p. 4, read on the page image; Pre-HUD § 10, round 2's page-image quote).
- **Both bodies say:** "exposes neighboring property to damage by storm, soil erosion or rodents, or that has become a place where trespassers and transients seek shelter".
- **What's lost:** dropping "danger or" narrows the definition to actual damage. "Frequented ... temporary hideout" is lost too.
- **Fix (both rows):** "subjects neighboring property to danger or damage by storm, soil erosion or rodent infestation, or that has become a place frequented by trespassers and transients seeking a temporary hideout or shelter". Add a notes sentence.

**M2. Rubbish definition (a) drops its exception.** The source reads "Outside storage of used tires (except as otherwise regulated pursuant to the Solid Wastes Disposal Sites and Facilities Act ...)".
- **Fix:** "Used tires stored outside, except where the state's solid waste disposal sites law regulates them instead;". Add a notes sentence.

**M3. Fire row: two lists are shortened.**
- **Stage I item 2** is "Burning of trash or debris"; the body says "trash burning".
- **Stage II permitted item 1** covers fires fueled by "propane, natural gas, jellied petroleum, or pressurized liquid fuels ... equipped with a shut-off valve". The body says "propane, natural gas or other pressurized fuel", which drops jellied petroleum.
- Both were checked on the page images (pp. 6-7).
- **Fix:** "burning trash or debris" and "fueled by propane, natural gas, jellied petroleum or pressurized liquid fuel and equipped with a shut-off valve". Add a notes sentence.

**M4. Septic citation line doesn't cite § 1.11.**
- The body states that "short-term rentals have a guest limit tied to the system", which is OWTS 1.11.1, but the row's OWTS citation line stops at 1.10.
- **Fix:** add "1.11.1" to that citation line, and a notes sentence.
- **Pointer to the short-term rental entry:** the pointer can stay. That entry is held for item 45, and the place can't go live until all its rows are VERIFIED, so the pointer won't dangle.

**Log only (not in the script):** round 2's proposed log edits still stand as proposals. Apply them when the round 3 log entry is written:
- the drafting "Overlap with the towns" sentence on DR 1003 and the towns (the transcript copied only the Boulder and Weld municipal rows);
- judgment call (1): the "Historical Land Use Code" label, and that the code rows await the current code.

## Other points read and found right
- **Lodging:**
  - "Liable ... unless otherwise provided by law" matches 2(c).
  - The municipal exception matches (1).
  - The natural-person qualifier is attached only to the state exemption, as 704(3)(a) and (b) have it.
- **Rubbish:**
  - The Owner definition (quoted).
  - 6.1 and 6.4.
  - Written complaints; staff act without one (7.2).
  - Service (8.3).
  - Costs:
    - 5 days after invoice;
    - 5 percent;
    - the lien;
    - 90 days from mailing;
    - 10 percent (10.1, 10.2).
  - The warrant (13.1).
  - Emergency orders (11).
  - 15.1 to 15.4.
- **Home grow:**
  - 4.6, 4.7 and 5.1 to 5.3.
  - The 2013-01 recital list.
  - Enforcement through state statutes (6.1, 6.2).
  - The state paragraph follows 18-18-406(3)(a)(II)(A), (B).
- **Septic:**
  - Jurisdiction (1.2.C) and Regulation 43 (1.3.A).
  - 1.4.A.1-3.
  - Burden of proof (1.10.B).
  - The recommended schedule (1.10.E).
  - Pit privies (1.5.A.4.b) and portable toilets with the Occupied Building definition (1.5.A.4.d).
  - Access, notice, and the cease and desist order (1.6.C.3-5, 1.6.D).
  - Appendix A (Transfer of Title "Not required").
  - The 25-10-113 and 38-12-506 sentences.
- **Fire:**
  - IV.a.
  - III.b and V.a.iii (Red Flag), VII (same-day call), V.a.iv (burn list).
  - III.c (open fire and its exclusions).
  - IX.b.
  - The X.a.i smoking, explosives and spark arrester items.
  - X.a.ii.1 and 3; X.b.i.1 and 4.
  - XI.d (lessees).
  - XIII ($50 to $1,000; penalty assessment), XIV, and 30-15-402(2)(a).
  - Dates: the notes record the effective-date conflict (May 7 on the county's Fire Restrictions page, May 27 in the closing statement), so the body gives only the adoption date.

## Recommendation per row
| Row | Recommendation |
|---|---|
| `edu-lodging-tax-delta-county` | VERIFIED (no finding). |
| `edu-rubbish-delta-county` | VERIFIED after M1 and M2 are applied and read (rule 80). |
| `edu-home-marijuana-grow-delta-county` | VERIFIED (no finding). |
| `edu-septic-delta-county` | VERIFIED after M4 is applied. |
| `edu-fire-restrictions-delta-county` | VERIFIED after M3 is applied and read (rule 80). |
| `edu-short-term-rental-delta-county` | Stays NEEDS_REVIEW (item 45). Round 2 edits right. |
| `edu-accessory-dwelling-delta-county` | Stays NEEDS_REVIEW (item 45). Round 2 edits right. |
| `edu-rv-tiny-home-dwelling-delta-county` | Stays NEEDS_REVIEW (item 45). Round 2 edits right after M1. |
| `edu-household-definition-delta-county` | Stays NEEDS_REVIEW (item 45). Round 2 edits right. |

## Spot-check (five high-stakes rules among the five rows)
1. **Rubbish § 4, "Owner":** a tenant, occupant or inhabitant is an "owner", so 6.1 binds tenant and landlord alike. 8.3 serves the notice by personal service or by certified mail to the assessment-roll address.
2. **Rubbish § 10.1-10.2:** five days after the invoice, the cost plus 5 percent "may be assessed" and is then a lien. After 90 days from mailing it may be certified to the Treasurer with a 10 percent penalty.
3. **OWTS § 1.10.A-B:** the owner maintains the system unless the duty is contractually assigned, and anyone denying responsibility bears the burden of proof. Read it with C.R.S. 38-12-506 (the separate signed writing).
4. **Ordinance 2018-01 §§ 4.7, 5.2-5.3:** twelve plants per residential property, regardless of the number of residents. This includes the land around a structure with one or more units, which is the basis of the multi-unit cautious course.
5. **Ordinance 2024-02 §§ V, VII, X, XIII:** the same-day Burn Line call, the Red Flag ban, the Stage I and II lists, and the $50/$250/$500/$1,000 schedule. Add the 30-15-402(2)(a) $10 surcharge.

## Rule 80: passages last edited (read these against the source after applying)
- **Rubbish body:** definition (a)'s tire exception, and definition (c) from "that is a fire hazard" to "temporary hideout or shelter".
- **RV body:** the Pre-HUD "Abandoned" item (3), from "that is a fire hazard" to "temporary hideout or shelter".
- **Fire body:** Stage I's "burning trash or debris" and Stage II's permitted fuels sentence.
- **Notes:** the new "Check round 3" sentences in the rubbish, RV, fire and septic rows.
- **Citation line:** the septic OWTS line (now ending "1.10, 1.11.1; Appendix A").
- **Round 2 passages, read in this round and right:** the fire explosives phrase and surcharge sentence; the short-term rental septic clause; the RV Exhibit A list and "removed from the county" phrases; the four rows' notes and the four LEAD lines.

## Files
- **Report:** this file.
- **Apply script:** `/tmp/claude-1000/s/073765674145/scratchpad/dl3/tools/apply_delta_county_r3.py`.
  - Usage: `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/dl3/tools/apply_delta_county_r3.py [--dry-run] [--dir DIR]`.
  - DIR defaults to the live `lease-clause-library/local`.
  - It edits only the named fields (bodyText, notes) of the named rows by id, and the one named citation line.
  - It refuses any edit whose old text isn't found exactly once, refuses unrecognized arguments, and writes nothing if any check fails.
  - It keeps the clauses file LF and the citations file CRLF, and never touches verification_status or last_checked.
