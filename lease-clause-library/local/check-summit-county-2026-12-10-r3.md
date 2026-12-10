# [Local law] Summit County (unincorporated, 08117): independent check, round 3 (2026-12-10)

This is the last round (SOP rule 80). The checker was a fresh Claude Code agent, read-only on the repo apart from this report. It worked from:
- the saved corpus (`~/local-corpus-build/CO/summit-county/`);
- the 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`);
- the joined library (`library.py join` to a scratch file, deleted after use);
- rounds 1 and 2 (reports and the diffs of commits cd977aa and 4efc1b0);
- the decision log's Summit County sections and needs-taylor item 42.

Nothing was fetched from the web. Status and last_checked were not touched.

## Counts

- **Rows:** 9 checked (all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS, jurisdiction 08117).
- **Citation lines:** 27 checked (lines 2318-2344): 24 READ and 3 LEAD, 10 fields each.
  - The citations file is CRLF throughout (2,397 lines now, no bare LF), and local-clauses has 0 CR.
  - READ vs LEAD is right on every line: the 3 LEAD lines are the Municode texts (the STR sections, 3809.03 and the current Chapter 11), and every READ line names a saved source that was read.
- **SHA-256:**
  - All 851 `MANIFEST.sha256` entries verify (`sha256sum -c`).
  - All 123 `SOURCES.txt` hashes were recomputed from `raw/`, and all match.
  - These files were relied on this round:

    | File | SHA-256 |
    |---|---|
    | `ord-12-noise.pdf` | f4ccdb73... |
    | `ord-20c-str.pdf` | 90986337... |
    | `housing-guidelines-2026.pdf` | 394ae47d... |
    | `sales-tax.html` | 027063e4... |
    | `business-licenses.html` | b2eb8a4e... |
    | `res-2026-45.pdf` | 55020614... |
    | `res-2026-21.pdf` | f81e1f4b... |
    | `owts-regs-2026.pdf` | 83e6a580... |
    | `weed-ludc-dev11.pdf` | f672b6c0... |

- **Findings: 0 serious, 1 minor.** The 8 rows other than `edu-unvented-heaters-summit-county` have no finding.
- **Parents:** all 9 exist, carry CO and are VERIFIED and active.
  - Every topic_key matches its parent's, except the fire row: `fire-safety-grilling` under `edu-fire-code-standard-co` (`fire-code-standard`). Five VERIFIED local rows pair them the same way, so this is not a finding.
  - Each rule_type is the one VERIFIED local rows on the same topic use.
- **Landlord text:**
  - No title or body has research or process words, row ids, the GEOID or rule numbers.
  - The only "for example" is in the septic body's own text, not an empty box.
  - All text is ASCII, and no title names a jurisdiction.

## Round 2's edits: correct word for word

The round 2 diff (commit 4efc1b0) changed only the 3 fields and 1 citation line that round 2 listed.

- **Noise, VI.b and the cautious course.**
  - VI.b was read on the page image (`ocr/ord-12-noise-7.png`, page 7): "b. Property used for: Manufacturing, industrial, or commercial business purposes; public utilities regulated pursuant to title 40, C.R.S.; and oil and gas production ...". The row's "property used for manufacturing, industrial or commercial business purposes" is exact, and the utilities and oil and gas items are covered by "among other things".
  - 20-C 7.2(c) was read on the page image (`ocr/ord-20c-str-13.png`, page 13): "c. Noise: Renters shall be informed of the Summit County noise ordinance, which is enforced by the County Sheriff's Office for all properties located in unincorporated Summit County." The row's paraphrase matches.
  - "Whether a rental home is property used for commercial business purposes is for the courts" is right: the ordinance has no definition that settles it.
  - The cautious course (treat the ordinance as applying) follows from 7.2(c). The definition of "Residential zone" points the same way ("single-family or multifamily dwellings where businesses may or may not be conducted in such dwellings ... may include areas containing accommodations for transients"); see the leads.
- **Deed-restricted, "(Housing Guidelines, Article 4.G.5)".** In the Guidelines, G (Rental Procedures) sits between 4.F (line 222) and 4.H (line 314) under "ARTICLE 4". G.5 reads: "Housing Helps Rentals: If an owner of a unit restricted through a Housing Helps deed restriction desires to rent their unit, all unrelated tenants shall be qualified as 'Qualified Occupants' through the SCHA, Summit County, or its designee." The cite and the sentence are right.
- **ADU citation line 2326.**
  - The Sales Tax page has "please refer to the Property Information Map on the Summit County GIS Department page" (the map the body cites).
  - The Business Licenses page lists "Town of Keystone" (the body's "Keystone is now a town").
  - Both pages are in `raw/` with matching hashes. The line has 10 fields, CRLF and READ.

## Read against the source this round

- **Ordinance 20-C** (OCR, pp. 5-16): 1.3, 2.2, 2.7-2.9, 3.1-3.3, 4.1-4.2, 5.1, 6.2(k), (l), 7.1, 7.2, 8.1-8.2, 9.1-9.2, 10.1 and 12.4-12.6 all match the STR row.
- **Ordinance 12** (OCR, whole): II.a-d, VI.a-m, VII.a-d and the action-to-abate section (printed "VI.") match the noise row's figures and exemptions.
- **Resolution 2026-45 Exhibit A:**
  - R1004.4 ("Installation of unvented gas log heaters is prohibited").
  - G2425.8 (item 7 dropped).
  - G2433 ("Log lighters are prohibited. Exception: Log lighters are allowed if listed as a component of EPA phase II or III appliances and approved by the Building Official.").
  - G2445, IMC 903.3, IFGC 603.1 ("Log lighters are prohibited.") and 621 (repealed).
  - IBC 2113.21 a-c and the certified device definition.
- **Resolution 2026-21:** the Summit Fire & EMS text, P101.1, P201.1, P301.1 conditions 1-7 and both exceptions, P301.2, P601.1, P801.1-2 (explosives have the same town or county exception) and 105.5 (recreational fires excepted from the general open-fire permit).
- **OWTS Regulations:** 43.4.L.1-3 (five years, any older component), 43.4.P, 43.4.Q.1-5.
- **Housing Guidelines:** 4.G.1-5.
- **ADU covenant (no fee waiver):** sections 2-4.
- **Chapter 11 (2019 PDF):** 11101.C, 11301, 11302, 11304.A, 11305, 11306.
- **Weed Management Plan:** "Adopted April 20, 2022", and Enforcement ("codified in ... Chapter 11, Section 11-300").
- **County pages:** the Short-Term Rental Tax Information page and the Sales Tax page.
- **Resolution 2025-66:** the recital ("would continue to not apply within any municipality in Summit County").
- **C.R.S.:**
  - 30-11-107.5(1) and (2)(c).
  - 30-28-124(1)(a), (b)(II), (d) and (f).
  - 35-5.5-104, 104.5(1) and 113.
  - 39-26-704(3)(a) and (b).
- **Planted near misses** (alphanumeric-normalized search over `txt/` and `ocr/`): 9 positives built from round 2's passages and the citation pages were each found (1-4 hits). These are the altered negatives, all absent as they should be:
  - "or residential business purposes"
  - "for all commercial properties located in"
  - "Summit County, or its agent"
  - "Town of Copper Mountain"
  - "Property Ownership Map"
  - "EPA phase I or II"
  - "at least four (4) consecutive months in duration"
  - "The sound made by livestock"
  - "Housing Helps Leases"

  The control `zzqqxx` was 0.
- **Additions and exceptions:**
  - Each row only adds to its state parent. None says a state row is untrue.
  - No "Exception due to local rule" flag is called for, agreeing with the drafter and rounds 1 and 2.
  - The source exceptions are kept: noise VI, P301.1's two exceptions, 43.4.L.3, 43.14.D.3's disinfection component, 35-5.5-109(5)(b) and (c), and G2433 in the body. G2433's exception is not in the heater row's title, which is the one finding.
- **Points for the courts:**
  - Noise (whether a rental home is "commercial business" property).
  - Deed restrictions (whether a unit's cap falls within the 38-12-301 exceptions).
  - Both are stated as for the courts, with a cautious course.

## Finding

**m1 (minor). Heater row: the title and the closing advice say log lighters are banned outright, but the residential code allows one exception.** IRC G2433 as amended allows a log lighter "if listed as a component of EPA phase II or III appliances and approved by the Building Official", and most rentals are under the IRC. The body's bullet states the exception (round 1, M5), but:
- the title, "No Unvented Room Heaters, Unvented Gas Logs or Log Lighters", says more than the source;
- the closing advice repeats the flat ban without the exception.

Round 1 kept the title because "the ban is the rule". The brief for this round asks that titles say no more than the sources, so the title should carry the exception.
- title old: "No Unvented Room Heaters, Unvented Gas Logs or Log Lighters; Limits on Wood Stoves and Fireplaces"
- title new: "No Unvented Room Heaters or Unvented Gas Logs, Log Lighters Only in Approved EPA-Listed Appliances, and Limits on Wood Stoves and Fireplaces"
- bodyText old: "Don't supply or allow an unvented fuel-burning room heater, unvented gas logs or a log lighter in a rental,"
- bodyText new: "Don't supply or allow an unvented fuel-burning room heater, unvented gas logs or a log lighter (apart from the approved exception above) in a rental,"
- notes old: "(4) IRC G2433's log lighter exception (EPA phase II or III component, building official approval) stated after check round 1."
- notes new: "(4) IRC G2433's log lighter exception (EPA phase II or III component, building official approval) stated after check round 1; (5) the title and the closing advice name that exception after check round 3, so neither says log lighters are banned outright."
- No citation change: line 2338 already cites G2433.

## Apply script

`/tmp/claude-1000/s/073765674145/scratchpad/sm3/tools/apply-summit-r3.py`

Usage, from the repo root:

`python3 -I /tmp/claude-1000/s/073765674145/scratchpad/sm3/tools/apply-summit-r3.py [--dry-run] lease-clause-library/local`

The script applies 3 field edits to one row, by id, and changes no citation line. It refuses:
- any unrecognized argument (`--help` included);
- any old text not found exactly once, both in its field and in the raw row;
- any edit that would change another field.

It works against the live files and keeps local-clauses LF and citations CRLF.

It was tested on a scratch copy of the five `local/` files `check-local.py` reads:
- `--help` was refused.
- `--dry-run` passed, and the files were unchanged (md5).
- The real run applied, and `check-local.py` was OK.
- A second run refuses (the old text isn't found).
- Only the heater row's title, bodyText and notes changed (611 records, same order).
- local-clauses still has 0 CR, and the citations file is byte-identical.

## Rule 80 reads (Claude Code, before VERIFIED)

These are the last-edited passages, each with the source to read it against:
1. **Noise** (round 2): the "Exemptions" bullet. Read it against Ordinance 12 section VI (page image `ocr/ord-12-noise-7.png`) and Ordinance 20-C 7.2(c) (page image `ocr/ord-20c-str-13.png`).
2. **Deed-restricted** (round 2): "(Housing Guidelines, Article 4.G.5)". Read it against the Housing Guidelines, Article 4.G.5 (`txt/housing-guidelines-2026.txt`, lines 309-312).
3. **ADU citation line 2326** (round 2): read it against the Sales Tax page (Property Information Map) and the Business Licenses page ("Town of Keystone").
4. **Heaters** (this round, if applied): the title and the closing advice sentence. Read them against Resolution 2026-45 Exhibit A, IRC G2433 as amended (`txt/res-2026-45.txt`, lines 839-842), and IFGC 603.1 (line 1389).

## Recommendation on status

- **All 9 rows can be VERIFIED** once the script is applied and the four rule 80 reads pass. Their 24 READ citation lines can be VERIFIED too, and the 3 LEAD lines stay open.
- **None needs to wait for the Municode code (needs-taylor item 42):**
  - **STR:** the row rests on Ordinance 20-C and 22 themselves (official text, read whole) and says of the code only that it "also regulates short-term rentals". This is unlike Lafayette's STR row, which rested on city summary pages.
  - **ADU:** the row rests on the county's current covenant form, its ADU pages and design manual, and state law. It names 3809.03 only as the covenant's recital does, and tells the landlord that the recorded covenant governs.
  - **Weeds:** the row attributes the code sections to "the copy of Chapter 11 the county posts". Its duties, notice, county control and penalties are state law (35-5.5-104.5, 109, 113, 118.5), and the 2022 plan confirms that the county's enforcement is still in Chapter 11, section 11-300.
  - **The other six rows** rest wholly on ordinances, resolutions, regulations, guidelines and the C.R.S.
- **Place spot-check (about five high-stakes rules), suggested:**
  - 20-C 2.2 and 2.9 (license in the owner's name);
  - 20-C 3.2(a)(i) and (iv)(b)(iii) (Type I and the ADU);
  - the ADU covenant section 2 (six months; the owner can't occupy the restricted unit);
  - OWTS 43.4.L.1-3 (Use Permit before transfer);
  - P301.1 conditions 6 and 7 (no recreational fires at multi-family homes, townhouses or STR-licensed properties).

## Leads (no change proposed)

- **Noise:** Ordinance 12's definition of "Residential zone" (dwellings "where businesses may or may not be conducted", and "accommodations for transients such as motels and hotels") also supports reading the residential limits as reaching rental homes. It could be added to the notes if the commercial-purposes question comes up again.
- **Septic:** the penalty sentence names 3 of the 7 acts in 43.4.Q.1. It doesn't say "only these", so this is not a finding; an "among others" could be added on a later pass.
- **Fire:** the row's "outdoor wood fires" in the closing advice is narrower than "recreational fire" (other fuels too). It says less than the source, not more.
- **Rounds 1 and 2's leads stand:**
  - IFC 304.1.3 (weeds) in the fire row;
  - Ordinance 14 section 2 (an emergency ban lapses unless ratified);
  - Keystone's GEOID and town sales tax;
  - the 1997 Uniform Code for the Abatement of Dangerous Buildings in Resolution 2026-45;
  - the drafting log's raw-file count (122; it is 123);
  - needs-taylor item 42 (the LUDC on Municode: 3804, 3809, the STR sections, the current Chapter 11, Chapter 15).
