# [Local law] San Miguel County, unincorporated (GEOID 08113, statutory county): independent check, round 3 of 3 (2026-12-10; SOP rule 80)

Checker: a fresh Claude Code agent. It didn't draft the rows or run rounds 1 and 2. It was read-only on the repo apart from this report, and it fetched nothing from the web. Status and last_checked are not touched. Two page images were rendered in scratch one at a time, read, then deleted.

## Result
- **Findings: 0 serious, 1 minor.** The round is **not clean**, but only by one phrase in the septic row's penalty sentence. Round 2's two edits hold, word for word against their sources.
- **Fix:** 2 field edits in 1 row (septic bodyText and notes). No citation line changes. Script: `/tmp/claude-1000/s/073765674145/scratchpad/sm4/tools/apply_san_miguel_county_r3.py`.
- **Can be VERIFIED now:**
  - ADUs: yes.
  - Lodging tax: yes.
  - Septic: yes, once the fix is applied and Claude Code reads the changed phrase against 25-10-113(1)(b) and (f) (rule 80).
- **Still wait on needs-taylor item 65:** short-term rentals, deed-restricted rentals and fire restrictions (details at the end).

## What was read
- `docs/local-law.md`.
- The decision log's three San Miguel County sections: drafting, round 1 applied, round 2 applied.
- Needs-taylor item 65, the round 1 and round 2 reports, and Gunnison County's round 3 report (how rows were closed).
- **The 6 rows** by id (20 fields, LF). Their **34 citation lines** are at lines 4181 to 4215 today (10 fields, CRLF; the file has 4,215 CRLF lines and no bare LF). The 15 lines for the ADU, septic and lodging rows were read one by one. READ and LEAD are right on each, and each names what was read.
- **Corpus, read where a row rests on it:**
  - **Resolution 2026-23:** the OCR, all 4 pages, with page 2 read on the page image (see below).
  - **Resolution 2026-30:** the OCR, all 4 pages (C.I.a; signed by the Vice Chair August 5, 2026, recorded August 20, 2026, reception 494466).
  - **The March 2023 LUC excerpt:** 5-1303 G.XIX, the deed-restricted ADU credit under the R-1 restriction.
  - **Resolution 2026-16:** the text with Exhibit A 1.1 to 1.4 and Appendix A's decision points; page 2 read on the page image.
  - **Resolution 2023-1:** whole, with its DocuSign certificate.
  - **The county's septic pages (349, 499, 723):** the same three fees on each.
  - **The Lodging Tax Panel page.**
  - **DR 1003 (July 2026) transcript:** the header, info note, CLD note and table line, and the VBT table.
  - **The July-December 2026 rate workbook:** read from its XML. The 500206 and 500209 lines match the row; the towns' lines (Telluride and Mountain Village "Self-collected") match its exclusions.
- **Statutes read whole** (2026 C.R.S. in `~/local-corpus-build/CO/_state/statutes/`):
  - 30-28-124 (as amended by HB 26-1239);
  - 25-10-113;
  - 38-12-506;
  - 30-11-107.5 (1) to (3)(h);
  - 43-4-605(1)(i.5);
  - 39-26-102(11);
  - 39-26-704 with its source note.
- **Regulation 43** (eff. June 15, 2025), from the saved state text: 43.4.B.6 to 9, 43.4.D.1, 43.4.Q, 43.14.A to C, and the statement of basis on 43.4.Q.1.

## Hashes
- All 85 `raw/` files match `SOURCES.txt`.
- `MANIFEST.sha256` passes with no failures.
- The statutes folder's `MANIFEST.sha256` passes (45 entries).
- The DR 1003 transcript and the rate workbook match their lines in `county-lodging-2026-12-02/SOURCES.txt`.

## Quotes and planted near-misses
- **Quote check** (`sm4/tools/qc_r3.py`):
  - **Method:** every double-quoted passage in the three closing rows' titles and bodies, normalized to letters and digits, ellipses split.
  - **Sources searched:** `txt/`, `ocr/`, Regulation 43, the DR 1003 transcript, and C.R.S. titles 25, 29, 30, 38, 39 and 43.
  - **Result: 6 found, 0 missing.** The six are 5-1302B.I; county regulations 1.2.C.1; 43.14.A; 43.4.D.1; Resolution 2023-1's annual review; and DR 1003's boundaries.
- **19 planted near-misses, all absent as they should be:**
  - ADU: three-month and thirty-day minimum terms, "of less than six (6) months", a 1,000 square foot ADU, and "The ownership restriction shall apply to accessory dwelling units".
  - Septic: a tenant-maintains OWTS sentence, a five-business-day repair permit, $100 a day, a sixty-day appeal, a $25 surcharge, and review "every five years".
  - Lodging: a 2% line omitting only Telluride, a 3% county rate, SMART at 1.5%, "remitted monthly", and a sixty-day permanent-resident exemption.
  - Zoning penalties: a $50 minimum, a $1,000 first-violation presumptive maximum, and a $5,000 civil infraction fine.
- **14 matching positives, all found.**
- The fixed scratch copy still finds 6 of 6 (the fix adds no quotes).

## 1. Round 2's two edits, checked fresh
**Lodging row, short-stays bullet:**

> If you rent a home or rooms in the unincorporated county for stays of under 30 days, the cautious course is to treat them as lodging: get a state sales tax license, and collect and remit the state, county and regional transportation authority sales taxes, the county lodging tax and the visitor benefit tax that apply at the address through the Colorado Department of Revenue. ... The county's zoning rules on short stays, including where they're allowed and its short-term rental permit, are in the county's entry on short-term rentals.

The bullet holds:
- **What counts as lodging:** 39-26-102(11) makes "furnishing rooms or accommodations" in a hotel, lodging house, guesthouse and the rest a sale.
- **The 30-day line:** 39-26-704(3)(a) and (b) exempt only a permanent resident under a written agreement of "at least thirty consecutive days". So treating stays under 30 days as lodging is the cautious course.
- **County lodging tax:** 30-11-107.5(1) reaches the same 39-26-102(11) sales. Under (2)(c) the provider is "liable and responsible" and returns it to the executive director of the Department of Revenue.
- **Visitor benefit tax:** 43-4-605(1)(i.5)(I) is a tax "on persons who purchase overnight rooms or accommodations", and under (V) the Department of Revenue's executive director collects it.
- **Sales taxes:** the rate table shows the unincorporated county's state, county and RTA sales taxes as state-collected (the 500206 line has no "Self-collected" mark; the two towns' lines do).
- **"That apply at the address":** this keeps the bullet from claiming where SMART's boundary runs, which no saved source shows.
- **The stricter case:** if every tax named applies to a stay, the course still holds: it collects all of them. If a platform remits some, the next sentence covers the rest.
- **The pointer sentence** claims no rule. It matches the form of the VERIFIED Delta, Logan and Fremont rows.
- **Notes:** the round 2 sentence is accurate.
- **One observation, no finding:** the round 1 notes sentence still says "'where they're allowed at all' added". Read with the round 2 sentence right after it, the notes are a true history, and they aren't landlord-facing.

**ADU row, the six-month sentence:**

> "An accessory dwelling unit shall not be: a. Rented for a term less than six (6) months" (section 5-1302B.I). So a lease of an accessory unit must run at least six months, which also rules out renting it for short stays (see the county's entry on short-term rentals).

- **Page 2 image of Resolution 2026-23:**
  - 5-1302B opens "I. An accessory dwelling unit shall not be: a. Rented for a term less than six (6) months." with no underline or strike-through.
  - The only marks on the page are "maximum-~~size~~ floor area" in B.II.b, "floor area" underlined in the definition, and the underlined Footprint definition.
  - 5-1302A and B are printed with no "***" gap, so they are printed whole.
  - The page shows "DONE AND APPROVED ... on June 3, 2026". The recording stamp reads "493657 06-04-2026". Page 3's OCR shows the Chair's signature and three Aye marks.
- **"Must run at least six months" is the rule restated.** "Rules out ... short stays" follows from it with no other source.
- **The stricter case:** a month-to-month or other term under six months is also barred. The sentence ("must run at least six months") already says so.
- **Notes:** the round 2 sentence is accurate.

## 2. Last full pass: ADU, septic, lodging
### `edu-accessory-dwelling-san-miguel-county`: no finding
- **Opening paragraph:**
  - 5-1302A: "One (1) accessory dwelling unit per lot or parcel may be approved in the HD, MD and LD Zone Districts subject to compliance with the standards in this section and the applicable Zone District". Matches.
  - The Article 7 definition matches in substance: 800 square feet of floor area, accessory to a single-family residence in HD, MD or LD.
- **Standards (B.II.a to f):** each matches the page image: parking under 5-702; 800 square feet of floor area; the adopted building code; attached unless no higher than sixteen feet or inside a customary residential accessory building such as a garage; the zone district's maximum floor area with the principal residence; and the San Miguel County Sanitation Regulations.
- **Deed-restricted units:**
  - B.III makes an ADU "voluntarily deed-restricted in exchange for an Employee Housing Impact Fee credit" subject to the R-1 restriction and the ADU Deed Restriction Covenant.
  - The March 2023 printing of 5-1303 G.XIX is the credit "for the construction of a Deed-restricted Accessory Dwelling Unit ... subject to the County R-1 Housing Deed-Restriction". This ties B.III to the definition's "voluntarily deed restricted pursuant to LUC Section 5-1303G.XIX". The 2026 texts don't depend on the excerpt for the rule.
  - C.I.a in Resolution 2026-30 ("The ownership restriction shall not apply to accessory dwelling units or caretaker units that are accessory to a principal single-family dwelling and deed-restricted pursuant to ... 5-1303 G.XIX") supports "apart from its limit on who may own the unit". Every ADU is by definition accessory to a single-family residence.
  - "Otherwise, the unit's floor area counts" follows the definition's "unless".
- **Penalties paragraph** (30-28-124, read whole), each figure matching:
  - (1)(a): at the county's request, by court order, $100 to $2,650, each day a separate offense;
  - (1)(b)(II): the ten-day written notice;
  - (1)(d): the presumptive maxima of $500, $1,000 and $2,650, and higher where aggravating factors are present;
  - (1)(f): a lien as of recording, collected like taxes;
  - (2)(c): abatement costs plus 10 percent, a lien until paid;
  - (3)(a): a civil infraction, up to $3,000 for each violation under the Board's fine schedule.
- **Rests on dated sources only:** the two signed and recorded 2026 resolutions and the statute. The pointers to the short-term rental and deed-restricted entries carry no rule.
- **State ADU law:** 29-35-402(21) and 403 were read in round 2. Nothing places this county in a subject jurisdiction, and the notes say so.

### `edu-septic-san-miguel-county`: one minor finding (m1)
- **Opening paragraph:**
  - The resolution recites the May 20, 2026 hearing. It reads "is hereby adopted and will become effective on June 15, 2026". It was "DONE AND APPROVED ... on June 3, 2026", and the page 2 image shows it signed by Lance Waring, Chair, attested by Carmen Warfield, with three Aye marks.
  - 1.1 designates San Miguel County Public Health to implement the regulations.
  - 1.3.A.1 and 2 incorporate Regulation 43 (eff. June 15, 2025) and Appendix A.
  - The 1.2.C.1 quote is exact, and "can reach" is the right hedge.
- **Upkeep:**
  - The 43.14.A quote is exact.
  - The 38-12-506 sentence matches (1), (1)(a), (1)(b) and (3) whole.
  - The 43.14.B label sentence matches.
- **Permits and repairs:**
  - County 1.4.A.1 ("Prior to installing, altering, expanding or repairing an OWTS, the applicant must obtain a permit"), 1.4.A.5 and 1.4.A.7 ("may require a new application") match.
  - Regulation 43.4.B.7.a and b (two business days; the agency's notice; nuisance or hazard; a reasonable period; the emergency use permit) match.
- **Access:** the 43.4.D.1 quote is exact. "Reasonable times and upon reasonable notice" is the same paragraph.
- **County choices:** Appendix A matches: licensing "None (Do not license any OWTS practitioners)" (43.4.K); transfer of title "Not required" (43.4.L.1); continued use "Not used in local regulation"; and "All bedrooms: 2 persons per bedroom" (43.6.A.2.f).
- **Fees** (Resolution 2023-1):
  - $800, $350 and $150 match.
  - "This fee includes a $20 surcharge that will be collected for each permit issued" matches.
  - The sentence on review engineer time over 4 hours, billed "at cost", matches.
  - The annual-review quote is exact.
  - The fees are attributed to the 2023 resolution with its date, and the row says the schedule is reviewed yearly. The undated septic pages list the same fees, and no rule rests on them.
- **Penalties:** 25-10-113 and 43.4.Q were read whole.
  - (1)(a), (c) and (g), the civil infraction, (2)'s $50 a day and (3)'s thirty-day appeal match.
  - Leaving out (d) and (e) is right: Appendix A licenses no one.
  - **m1 (minor): two items are narrower than the statute.**
    - "a knowing and material departure from the permit" drops "application" and "variance". (1)(b) reads "a knowing and material variation from the terms or specifications contained in the application, permit, or variance", and 43.4.Q.1.b reads the same.
    - "false cleaning records" drops improper records. (1)(f) reads "Falsifies or maintains improper record keeping concerning system cleaning activities not performed or performed improperly".
    - **Why it matters:** a landlord who builds or repairs under a variance (which Appendix A allows, 43.4.N) could read the row as not reaching a departure from the variance's terms. The wording came from the VERIFIED Grand County row. Gunnison County's VERIFIED row already reads "a knowing and material variation from its application, permit or variance".
    - **Fix:** "a knowing and material variation from the application, permit or variance, ... false or improper records of cleaning that wasn't done or was done improperly", plus a notes sentence.

### `edu-lodging-tax-san-miguel-county`: no finding
- **Opening paragraph:**
  - 30-11-107.5 and Resolution 1993-60 are attributed to the Lodging Tax Panel page, which reads "C.R.S. 30-11-107.5 and Resolution 1993-60 adopted by the ... (BOCC) on August 12, 1993, and approved by the electorate of San Miguel County on November 2, 1993".
  - The rate and boundaries match DR 1003 (July 2026), quoted exactly.
  - "Doesn't apply within a municipality levying a lodging tax" is 30-11-107.5(1).
  - The visitor benefit tax sentence matches 43-4-605(1)(i.5)(I), (II) ("in addition to any fee or tax imposed by the state or any other governmental unit") and (V).
- **Who pays it in:**
  - 30-11-107.5(2)(c) matches: liable, quarterly "unless otherwise provided by law", returned to the executive director of the Department of Revenue.
  - DR 1003 reads "CLD tax is remitted quarterly on the DR 1485, "County Lodging Tax Return."" The row matches.
  - The two rate-table lines match the workbook.
- **Ordinary leases:**
  - 39-26-102(11)'s list of places is whole.
  - 39-26-704(3)(a) is right: "natural person" is kept for the state tax.
  - 39-26-704(3)(b) is right: "since January 1, 2021", with the express-subjection exception kept.
  - The "isn't settled by the statutes' text" sentence is fair. 30-11-107.5 and 43-4-605(1)(i.5) carry no 30-day text.
- **Short stays:** see section 1.
- **Rests on dated sources only:** DR 1003 (July 2026), the July-December 2026 table, and the statutes. The undated page is attributed, and no rule rests on it.

## 3. Spot-check: five high-stakes rules, quoted against their sources
These are different from round 2's five (the ADU minimum term, C.I.a, 43.14.A, the repair permit and its penalty, and the county lodging rate).
1. **ADU zoning penalties** (C.R.S. 30-28-124(1)(d), (3)(a), as amended effective August 12, 2026):
   - "The presumptive maximum penalty for a first violation is five hundred dollars. The presumptive maximum penalty for a second violation is one thousand dollars. The presumptive maximum penalty for a third or subsequent violation is two thousand six hundred fifty dollars."
   - "commits a civil infraction and, upon conviction thereof, shall be punished by a fine of up to three thousand dollars for each separate violation, according to the fine schedule adopted by the board of county commissioners."
   - Matches the row.
2. **Shifting septic upkeep to a tenant** (C.R.S. 38-12-506(1), (3)):
   - "For a single-family residence premises for which a landlord does not receive a subsidy from any governmental source, a landlord and tenant may agree in writing that the tenant is to perform specific repairs ... (a) ... entered into in good faith and is set forth in a writing that is separate from the rental agreement, signed by the parties, and supported by adequate consideration; and (b) The tenant has the requisite skills".
   - (3): no agreement "that would endanger the health or safety of the tenant".
   - Matches the row.
3. **Access for inspections** (Regulation 43, 43.4.D.1): "The owner or occupant of every property having an OWTS must permit the local public health agency access to the property to make inspections, conduct required tests, take samples, and monitor compliance." The row's quote is exact.
4. **The visitor benefit tax** (C.R.S. 43-4-605(1)(i.5)(I), (V); DR 1003):
   - "a visitor benefit tax on persons who purchase overnight rooms or accommodations".
   - "The executive director of the department of revenue shall collect, administer, and enforce the visitor benefit tax".
   - DR 1003: "San Miguel Authority for Regional Transportation (SMART) 1.25%".
   - Matches the row, which claims no boundary.
5. **The 30-day permanent-resident exemption** (C.R.S. 39-26-704(3)(a), (b)):
   - "(a) ... any natural person who is a permanent resident of any hotel ... and who enters into or has entered into a written agreement for occupancy of a room or accommodations for a period of at least thirty consecutive days during the calendar year or preceding year."
   - (b): local taxes based on the state's are exempt "on or after January 1, 2021", "unless the local government or political subdivision expressly subjects such sale to its sales or use tax".
   - Matches the row's "Ordinary leases" bullet.

## 4. The three rows that wait (needs-taylor item 65)
None of the three can close on what is saved. Nothing in the corpus has changed since round 2: 85 raw files, all hashes matching.
- **`edu-short-term-rental-san-miguel-county`** waits on three things:
  - **The current Land Use Code section 5-30 (5-3001)** from Municode (marked "Effective June 3, 2025"). The county's excerpt (dc14207) has no printed date; a text search finds no date in it.
  - **A dated, signed short-term rental fee schedule.** The only one saved is marked "*Effective 1/1/2025" and is unsigned.
  - **Article 7's definitions** (Primary Residence) and sections 1-16, 1-301 and 3-101.
- **`edu-deed-restricted-rentals-san-miguel-county`** waits on **the current section 5-1305 from Municode.**
  - The row's LUC bullets rest on the printing footed "March 2023".
  - Resolution 2025-23 finding 1 makes the version in force when a home was first restricted the one that applies. So a home restricted after March 2023 may be bound by later text.
  - Resolution 2026-30 lays out Qualified Owner differently from the March 2023 printing, so the code has been reorganized since.
- **`edu-fire-restrictions-san-miguel-county`** waits on **a dated record that Ordinance 2024-04 passed second reading** (the Board minutes or the published adoption notice).
  - The ordinance "shall take effect immediately upon adoption on the second and final reading".
  - The posted copy's second-reading line ("this day of , 2024") and the clerk's certificate are blank in the OCR (page images read in round 1).

## Closing test
| Row | VERIFIED now? | Rests on |
|---|---|---|
| `edu-accessory-dwelling-san-miguel-county` | **Yes** | Resolutions 2026-23 and 2026-30 (signed, dated, recorded); 30-28-124 |
| `edu-septic-san-miguel-county` | **Yes, after m1 and its rule 80 read** | Resolution 2026-16; Regulation 43; Resolution 2023-1; 25-10-113; 38-12-506 |
| `edu-lodging-tax-san-miguel-county` | **Yes** | DR 1003 (July 2026); the July-December 2026 rate table; 30-11-107.5, 43-4-605(1)(i.5), 39-26-102(11), 39-26-704(3) |
| `edu-short-term-rental-san-miguel-county` | No | Item 65: current 5-30, a dated fee schedule, definitions |
| `edu-deed-restricted-rentals-san-miguel-county` | No | Item 65: current 5-1305 |
| `edu-fire-restrictions-san-miguel-county` | No | Item 65: record of second reading |

The ADU and lodging rows point to the county's short-term rental and deed-restricted entries, which stay NEEDS_REVIEW. This is the same pattern as the VERIFIED Delta, Chaffee and Lone Tree lodging rows, whose short-term rental rows also wait. It isn't a finding.

## Passages for Claude Code's rule 80 read (after applying)
- **Septic row, Penalties paragraph:**
  - the phrase "a knowing and material variation from the application, permit or variance", against C.R.S. 25-10-113(1)(b) and Regulation 43.4.Q.1.b;
  - the phrase "false or improper records of cleaning that wasn't done or was done improperly", against 25-10-113(1)(f) and 43.4.Q.1.f;
  - the notes' round 3 sentence.
- **Nothing else changed.** Round 2's two passages were read fresh in section 1 above. The ADU sentence was read on the page image.

## The apply script
`/tmp/claude-1000/s/073765674145/scratchpad/sm4/tools/apply_san_miguel_county_r3.py`

- **Usage:** `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/sm4/tools/apply_san_miguel_county_r3.py [--dry-run] [--root REPO_ROOT]`. REPO_ROOT defaults to the live repo.
- **What it does:** 2 field edits in `edu-septic-san-miguel-county`, found by id:
  - bodyText (m1);
  - notes (a round 3 sentence inserted before "Drafted 2026-12-10 by Claude Code; ...").
  - No citation line changes. The citations file is checked for CRLF throughout and is not written. Status, last_checked and id are refused as fields.
- **How it edits:**
  - Each old text must appear exactly once in the row's record and once in the named field.
  - After each edit, the record is re-parsed: only the named field may change, and only to the expected value.
  - The clauses file must be LF only before and after, and the record count must be unchanged.
  - Any other argument is refused. Nothing is written on any refusal.
- **Scratch test** (a tree holding `check-local.py` and the five CO files it reads, since deleted):
  - `check-local.py` was OK before and after.
  - The dry run wrote nothing (hashes unchanged).
  - The real run changed only `local-clauses-CO.csv`. The changed bytes lie within the septic row, and only its bodyText and notes differ. There are 886 records, LF only, and the citations file is byte-identical.
  - The quote check on the fixed copy finds 6 of 6, with no near-misses present.
  - **Refusals:** a second run refuses ("old text found 0 times in the record"), and `--bogus` is refused.
  - **Live dry run:** passes. `check-local.py` on the live files (read-only): OK.

## Outside this unit (not acted on)
`edu-septic-grand-county` (VERIFIED) has the same narrower penalty wording ("a knowing and material departure from the permit", "false cleaning records"). This is a scalpel-fix lead for Grand's next pass, beside round 1's note on its "class 1 petty offense" clause.
