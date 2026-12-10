# Check round 2: Adams County (unincorporated, GEOID 08001), 2026-12-10

[Local law] Independent checker, round 2 of at most 3 (SOP rule 80). I worked only from the saved corpus and the repo. Nothing was fetched, and no repo file was edited apart from this report. I checked the whole unit again from the start, not only round 1's edits.

## Counts
- **Rows:** 10, all `-adams-county`: LANDLORD_EDUCATION, ADDS, jurisdiction 08001, NEEDS_REVIEW and inactive. Every parent row exists in the joined library, is VERIFIED and is tagged CO.
  - Nine rows share their parent's topic.
  - The grill row is `fire-safety-grilling` under `edu-fire-code-standard-co` (`fire-code-standard`). The VERIFIED La Plata County row and the Boulder open-burning row use the same pairing, so this is consistent.
- **Citation lines:** 36, of which 29 are READ and 7 LEAD.
  - `local-clauses-CO.csv` is LF only. `citations-local-CO.csv` is CRLF only (2,212 line ends, no bare LF).
  - `check-local.py` passes on the live files.
- **Hashes:** `sha256sum -c MANIFEST.sha256` is OK for all seven files, including the new `o4-5601-1-3-marked.txt` (d0713855...). Each file's size matches SOURCES.txt. Each hash prefix that a row's notes cite matches its file: 4dac5ee7, db58ed17, 8c35a011, ba570d48, df72a9f5 and 68c2f99f.
- **Round 1's edits:** all 14 fields in 7 rows, and the citation line, are in place word for word. None of the old wordings is left in a title or body. The only old wording left anywhere is "no one may occupy", in the property maintenance row's notes, where round 1's own note quotes it.
- **Quotes:**
  - All 12 double-quoted body passages were found in the saved text. Amended sections were checked against the marked copies, with `[--...--]` removed and the `[++ ++]` marks dropped.
  - The weeds quote fails only on a space that removing the deletion leaves before the period. Without that space it matches.
  - The fireworks quote matches `o4-5601-1-3-marked.txt`.
- **Planted near-miss negatives:** 19, all absent as they should be. Examples:
  - "in excess of 8 inches"
  - "within 15 feet (3 m) of any structure"
  - "a fine of $20 and a surcharge of $6"
  - "more than four (4) cars"
  - "consecutive period in excess of fifteen (15) minutes"
  - "water capacity not greater than 5 pounds"
  - "Three extra 1 pound LP-gas containers"
  - "sixty-six percent (66%) of the households"
  - "For a minimum of one (1) year following revocation"
  - "minimum fine of $600 per day"
  - "not exceed 50% of the principal"
  - "shall not exceed thirty (30) feet"
- **Figures:** I re-read every body figure against its source and found none wrong. The sources were:
  - DSR sections and the use table;
  - Ordinance Nos. 3, 4, 6, 11, 12, 16 and 17;
  - the Animal Control Code's 6-3 table;
  - IPMC 301.2, 304.14, 404, 601.2 and 602;
  - C.R.S. 29-20-111(3) and (4), 29-35-402(21), 30-15-102, 30-15-402(1) and (2)(a), and 30-28-124(1).
- **Findings:** 0 serious, 4 minor. All four are fixed by the apply script: 7 row fields in 2 rows, and 1 citation line.

## Findings (old text → new text)

**R2-1, minor. `edu-grills-fireworks-adams-county`: the notes and a citation line still describe the fireworks section as unconfirmed.** After round 1, the section was read on the page and saved as `o4-5601-1-3-marked.txt`. I read that file. It has no `[--` text, so none of model Exceptions 1 to 4 is struck. Exceptions 5 and 6 carry a second `[++`, which makes them the county's additions. The body's quote and its summary ("except, among others, ... permissible fireworks, their sale from temporary stands ..., and displays the code allows") match the file. Only the notes and the citation line are stale.
- notes: "5601.1.3 was read in the plain text only (no marked copy saved): whether its Exceptions 5 ('The sale or use of permissible fireworks, as defined in C.R.S. § 12-28-101(8)') and 6 (temporary stands, DSR 4-05-02-06) are additions isn't shown, and the plain text would also carry any struck words: confirm on the page at check." → "5601.1.3 was first read in the plain text; after check round 1 it was read on the page and saved marked (o4-5601-1-3-marked.txt, SHA-256 d0713855...): nothing in the section is struck, so model Exceptions 1-4 stand as printed, and Exceptions 5 ('The sale or use of permissible fireworks, as defined in C.R.S. § 12-28-101(8)') and 6 (temporary stands, DSR 4-05-02-06) carry a second underline, the county's additions; the body's quote and summary match the marked copy (check round 2, 2026-12-10)."
- The citation line "Adams County Ordinance No. 4 (2024 IFC; ...) §§ 1, 3, 5 (IFC 4104.2, 5601.1.3 as amended), 6", notes: "; 5601.1.3 plain text only." → "; 5601.1.3 in o4-5601-1-3-marked.txt (read on the page 2026-12-10 after check round 1: no struck text; Exceptions 5 and 6 added by the county)."

**R2-2, minor. The same row: the lease advice ignores the library's own grill clause.** The body tells the landlord to "put the grill rule in your lease or house rules". The library already has a VERIFIED, CO-tagged lease clause, `fire-safety-grilling`, which reads: "Tenant will not cook or use a barbecue, grill, or other open-flame device on a porch, balcony, or within 15 feet of any building." A landlord who uses that clause already has a broader rule for buildings. The county's rule reaches "any structure", which the clause doesn't.
- bodyText: "tell tenants which grills they may use; the rule binds whoever lights the grill." → "tell tenants which grills they may use; the rule binds whoever lights the grill. The library's fire safety and grilling clause already bars the tenant from using a barbecue, grill or other open-flame device on a porch or balcony or within 15 feet of any building; the county's rule also reaches other structures within 10 feet."
- notes: a round-2 sentence is appended (it covers R2-2 only; R2-1 is a replacement in place).

**R2-3, minor. `edu-accessory-dwelling-adams-county`: a dropped exception in the design standard.** The Design Standards say a new detached ADU and exterior changes "shall be designed consistent with the existing color, façade treatment, roof pitch, siding, lighting, and windows of the principal single-family dwelling unit, unless these design standards are more restrictive than those currently required for single-family dwelling units." The body keeps the duty but drops the "unless" clause. The rule is to keep the source's exceptions.
- bodyText: "and a new detached ADU or an exterior change must be designed consistent with the main home." → "and a new detached ADU or an exterior change must be designed consistent with the main home's color, façade, roof pitch, siding, lighting and windows, unless that is more restrictive than what a single-family home must currently meet."

**R2-4, minor. The same row: two places where the body says slightly more than the source.**
- Applicability reads "One ADU on an **existing** legal lot is permitted by right".
  - bodyText: "One ADU on a legal lot is allowed by right" → "One ADU on an existing legal lot is allowed by right"
- Round 1 (M9) limited the title's owner-occupancy point to the ADU section, because the rest of the DSR wasn't searched. The body's conclusion still reads as general.
  - bodyText: "The ADU section sets no owner-occupancy requirement, so either home may be rented." → "The ADU section sets no owner-occupancy requirement, so under that section either home may be rented."
- notes: a round-2 sentence covering R2-3 and R2-4 is appended.

## Considered and left as drafted
- **The grill title, "Fireworks Only of the Kinds State Law Permits".** Exception 5's "permissible fireworks, as defined in C.R.S. § 12-28-101(8)" supports this plain gloss. Displays and the storage and manufacture exceptions are covered by the body's "among others", and they don't matter at a rental. "Apartment Balconies" is a fair short form of Exception 1, which exempts IRC buildings.
- **The blight and stormwater cost sentences, "the whole cost plus 10 percent" and "plus 5 percent".** The source says "including ten [five] percent for inspection and other incidental costs". Read in context, the percentage is added to the cost. Round 1 accepted this, and I do too.
- **The 5.D sentence in the stormwater row, "Everyone owning, leasing or otherwise occupying".** It uses the parties the ordinance's own sentence names, which follows the drafter's rule. 5.D's agricultural-practices carve-out for animal waste isn't stated, and it doesn't bear on a rental.
- **The property maintenance row's 301.2 summary.** It drops "and the code under which the building was constructed, except as otherwise provided for in this code". The VERIFIED Larimer and Littleton rows summarize the owner's duty the same way, and the 30-28-209 paragraph already covers code-at-construction for the state penalties.
- **The dogs row's confinement sentence (round 1's M7).** It is right at the edges. 4-03-03-02-08 covers parcels "Less than 35 Acre". 4-25-01 exempts agricultural districts from penning, and its "not regulated" line covers "more than thirty-five (35) acres". So only agricultural land of 35 acres or more is left out of the penning rules.
- **Plain language.** I scanned every title and body for process words, research notes, row ids, source-host names and disclaimers, and found none.
- **Points only the courts could settle.** All three are stated with a cautious course:
  - how Exception 2 applies month by month (keep 68°F);
  - whether a home leased room by room is still one family's dwelling (one lease for the whole home);
  - how 30-28-209's grandfathering applies to the IPMC (act on any county order).
- **The flag proposed on `edu-heating-duty-co`.** The heating parent's sentence still states silence, and the proposed flag is accurate. No other parent sentence that states silence is contradicted.

## Leads (no change this round)
- C.R.S. 12-28-101(8), the definition of permissible fireworks. It is still a LEAD line, and the body states only what Exception 5 says.
- Already logged: the 2020 decennial populations of the county's census designated places; the rest of the DSR (household and dwelling-unit definitions, owner occupancy elsewhere, code enforcement and Chapter 2 appeals, 4-20 and 4-22 animal keeping, 4-03-03-02-12 parking, 4-15-03 signs); IPMC chapter 1; which parking districts are in force; and C.R.S. 30-15-401(2)(a)(I) as the territory basis for Ordinance No. 6.

## Apply script
`/tmp/claude-1000/s/073765674145/scratchpad/ad2/tools/apply-adams-county-r2.py <repo>/lease-clause-library/local [--dry-run]`.
- **What it edits:** 7 named fields in 2 rows, found by id (LF file), and 1 citation line, found by clause_id plus a citation prefix (CRLF file).
- **Safeguards:** it is round 1's script with new edit lists.
  - It refuses any edit whose old text isn't found exactly once in its field and in the raw row or line.
  - It re-parses each edited row and checks that only the named field changed, and that a citation line's field count is unchanged.
  - It finds rows by id in the live files, so other rows can change in the meantime.
  - It doesn't touch status or last_checked, and it writes nothing unless every edit passes.
- **Test:** I ran it on a scratch copy (`/tmp/claude-1000/s/073765674145/scratchpad/ad2/scratchrepo/`).
  - The dry run and the real run were both clean, and `check-local: OK`.
  - `git diff` showed only the 2 rows and the 1 citation line (7 insertions, 7 deletions).
  - The local-clauses file is still LF only, and the citations file still has 2,212 CRLF line ends and no bare LF.
  - The live repo files were not changed.
