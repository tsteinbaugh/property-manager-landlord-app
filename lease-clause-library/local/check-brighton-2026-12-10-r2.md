# [Local law] Brighton (GEOID 0808675): independent check, round 2 (2026-12-10)

Checker: a fresh Claude Code agent, read-only on the repo except this report. It worked from the saved corpus (`~/local-corpus-build/CO/brighton/`), the saved 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`, titles 31 and 38) and the joined library (`library.py join`). Nothing was fetched from the web. Status and last_checked were not touched.

## Counts
- **Rows and citations.** All 12 `-brighton` rows checked whole, not only round 1's edits. All 39 citation lines checked: 27 READ, 12 LEAD, 10 fields each, CRLF, and READ vs LEAD right on every line.
  - Every row is LANDLORD_EDUCATION, inactive, ADDS, jurisdiction 0808675, states CO, NEEDS_REVIEW, last_checked 2026-12-10.
  - Every parent exists, is tagged CO and is VERIFIED.
  - `check-local.py` OK on the live files.
- **Findings.** 0 serious, 4 minor:
  - 2 titles;
  - 1 dropped exception (watering);
  - 1 citation note.
- **Fixes.** The script `/tmp/claude-1000/s/073765674145/scratchpad/br2/tools/apply_brighton_r2.py` makes 4 field edits on 3 rows (2 titles, 1 bodyText, 1 notes) and replaces 1 whole citation line.
  - Tested on a scratch copy (`/tmp/claude-1000/s/073765674145/scratchpad/br2/test/`). The field diff shows only those 4 fields changed. The record count is unchanged at 588 (LF), and the citations file changed in one line and stays all CRLF with 10 fields.
  - `check-local.py` OK on the copy. `--dry-run` writes nothing, and a second run refuses (old text not found).
- **Round 1's edits are in place word for word.** All 14 field edits and the Animal Welfare READ line are in place, and each is right against the source:
  - M1, M2 (lodging tax): the code pointer, and the state exemption.
  - M3 (snow).
  - M4 and M5 (watering): body and notes, and the November 15 end date.
  - M6 (alarm trigger).
  - M7 (codes control, in alarms and fire pits; the manufacturer's instructions).
  - M8 (farms, shelter height and setback, the new citation line).
  - M9 (NEC July 1, 2023).
  - M10 (graffiti dispatch line, 7 a.m. to 5 p.m.).
- **SHA-256.** `sha256sum -c ../MANIFEST.sha256` from `raw/`: 110 of 110 OK.
  - Every hash in `SOURCES.txt` matches its `raw/` file. The only line without a hash is the Municode 403, which wasn't saved.
  - Every raw file named on a citation line exists, and each URL on a line matches its `SOURCES.txt` entry.
  - `268`, `113` and `153` are byte-identical.
- **Quotes.** All 19 double-quoted passages (12 characters or more) in titles and bodies were found in the saved city text or C.R.S. 31 and 38. Matching normalized whitespace, case and typographic quotes, over `txt/`, `ocr/` and plain `pdftotext` of every PDF.
  - The tool was written fresh for this round: `/tmp/claude-1000/s/073765674145/scratchpad/br2/tools/qc2.py`.
- **Planted near-miss negatives.** 46 pairs (`br2/tools/pairs.tsv`), covering:
  - snow 24 hours; graffiti 7 days and 7 a.m. to 5 p.m.;
  - weeds 6 inches;
  - lodging 3%, November 8, 2011, January 1, 2012; sales tax 3.75%;
  - the five utility fees and October 21, 2025;
  - watering: April 7, November 15, the hours, 200 sq ft, September 30, the three fines and the three day pairs;
  - 8000 pounds, two tons, 1 hour, 48 hours;
  - poultry six; hives 15 feet, 2 and 8 hives, 200 feet;
  - fires 25, 15 and 10 feet, 4-A, 15 mph;
  - CO 15 feet; inspection age 18; next business day; NEC "7-1/2023";
  - "(or his or her tenant)", "does not impact farms", "height and setback".

  Every true twin was found, except "within 25 feet": the handout prints "with 25 feet", which was found.

  Three negatives occur in the corpus, but only in the C.R.S. titles, never in a city file: "no later than five days", "effective January 1, 2011" and "within two business days". No city page carries a planted figure.
- **Research wording.** A scan of titles and bodies found none:
  - doesn't/don't say, don't give, not read, unread, couldn't, saved, Municode, LEAD, fetch, corpus, shell, status, SOP, rule numbers, check round;
  - Claude, Taylor, "for example", row ids, the GEOID.

## Serious findings
None.

## Minor findings

**m1. `edu-chickens-bees-brighton`: the title widens the housing type.** The handout limits the practice to "single family detached homes" and excludes attached homes, townhomes and duplexes among them. The body says so, but the title says "Single-Family Homes Only", which a townhome owner could read as covering an attached single-family home.
- Title, old: `Backyard Chickens, Ducks and Bees: Single-Family Homes Only, With the Owner's Written Agreement`
- Title, new: `Backyard Chickens, Ducks and Bees: Detached Single-Family Homes Only, With the Owner's Written Agreement`

**m2. `edu-property-maintenance-code-brighton`: the title says a permit is due by the next business day; the page says the application is.** The Permitting page says "Permit application must be made by the next business day and the work cannot be concealed". The body quotes this correctly, but the title doesn't.
- Title, old: `The City's 2021 Codes, and a Permit by the Next Business Day for Emergency Furnace and Water Heater Work`
- Title, new: `The City's 2021 Codes, and a Permit Application by the Next Business Day for Emergency Furnace and Water Heater Work`

**m3. `edu-watering-restrictions-brighton`: the sod permit exception to the days and hours was dropped.** The page makes both limits "unless a sod permit has been issued to the property as of Oct. 1, 2026":
- "Watering schedule is limited to twice a week, unless a sod permit has been issued ...";
- irrigation is prohibited from 10 a.m. to 6 p.m., with the same "unless".

The permit's own schedule then runs six weeks:
- up to three times a day in weeks one and two;
- twice a day in weeks three and four, and once a day in weeks five and six, both outside 10 a.m. to 6 p.m.;
- "After six weeks: All City of Brighton watering restrictions must be followed."

The row's bullets state the two limits flat. The 2026 term has ended, so the effect is small, but the row should keep its source's exception.
- Body, old: `and from October 1, 2026 only with a free city sod permit and its watering schedule;`
- Body, new: `and from October 1, 2026 only with a free city sod permit, whose watering schedule for the new sod's first six weeks applies in place of the twice-a-week and 10 a.m. to 6 p.m. limits;`
- Notes, old: `read whole, including the sod permit schedule (not stated beyond the permit).`
- Notes, new: `read whole, including the sod permit schedule (its six-week schedule not stated beyond replacing the days and hours; check round 2 restored the page's 'unless a sod permit has been issued' exception to the twice-a-week and 10 a.m.-6 p.m. limits).`

**m4. Citation line: the Building Code Editions READ line for `edu-property-maintenance-code-brighton` lacks the NEC date the body now states (round 1's M9).** The sheet prints "Effective date of NEC adoption – 7-1/2023". The whole line is replaced; only its notes change.
- Old notes: `Fetched by the shell 2026-12-10 (raw/dc-36419.pdf) and read whole: the 2021 codes the city reviews and enforces, NEC 2023, revisions effective 1/1/2023.`
- New notes: `Fetched by the shell 2026-12-10 (raw/dc-36419.pdf) and read whole: the 2021 codes the city reviews and enforces, NEC 2023, revisions effective 1/1/2023, NEC adoption effective '7-1/2023' (as printed: July 1, 2023).`

## Checked, no finding
- **Utility row.**
  - Every sentence matches the Utility Services & Rates and Tenant Accounts pages. That includes the management agreement, the one-meter rule and prorations, the opt-out sentence, the move-out notice and transfer back, and the South Beebe Draw fee.
  - The fee figures match Attachment 13 of Resolution 2025-76: $20, $10, $45 turn-off, $45 disconnect and reconnect, and the lien filing fee of $30 plus actual filing fees.
  - "treat unpaid utility charges as a deposit deduction only if the lease lists them as the tenant's obligation" goes beyond C.R.S. 38-12-103(1)(b)(II), which lists nonpayment of utility charges as its own ground. But it is the VERIFIED parent row's own cautious course ("treat an unpaid utility bill as a deposit deduction only if the lease actually lists utility charges as a tenant obligation"), so the row stays consistent with it. No change; state rows aren't re-audited.
- **Lodging tax.**
  - "Taxable transactions are specified in the City of Brighton Municipal Code" and the page's pointer to "taxable transactions and exemptions" in 3-38-75 and 3-28-80 support "are set there".
  - Rate, election, effective date, separate return, the business-license sentence and the mailing-address warning all match.
  - The state-exemption sentence matches the parent row, which extends the exemption only to a piggybacking local tax. Brighton is home rule and collects its own tax.
- **Snow, sidewalk repair, weeds, junk and graffiti, vehicles.**
  - Each matches the Community Services Unit and 50/50 pages.
  - 12-8-20 is quoted exactly as the 50/50 page prints it.
  - The reused Thornton snow paragraph and Greeley landscaping sentence match the library's `snow-removal` and `landscaping-irrigation` clause text.
  - The 31-15-401(1)(c) sentence matches the statute and the VERIFIED Commerce City wording, with the home-rule point "for the courts" and a cautious course.
- **Chickens and bees.** The body matches the handout. That includes the conditions round 1 restored (farms, shelter height and setbacks) and the written-agreement quote.
- **Alarms.**
  - The CO trigger, placement, power and 15 feet, and the smoke trigger with both exceptions, the locations and the hard-wiring exception, match the handout.
  - The summary sentence after round 1 is right.
  - The C.R.S. 38-45-104 paragraph matches (1) to (3).
- **Property maintenance code.** The code list and the two dates match the sheet. The amendments pointer, the enforcement page, the emergency-repair quote and the 18-or-older quote all match their pages.
- **Fire pits.**
  - Definitions, the 25, 15 and 10 foot distances, fuel and the prohibited list, attendance, 4-A or other means, the Action Day and wind rule, the gas fireplace permit and the manufacturer's instructions all match the handout.
  - The handout's "with 25 feet" is its own typo for "within".
- **Rule types and parents.**
  - Each rule type matches the VERIFIED Colorado rows on its topic: rent-tax REQUIRED/CONDITIONAL; snow, weeds, utility and nuisance REQUIRED; vehicles PROHIBITED; pets and fire-safety-grilling CONSTRAINED.
  - Watering and alarms are CONDITIONAL/REQUIRED, as in earlier units.
  - Every row only ADDS, and no flag is needed (agreeing with round 1).
- **Unread code.** No body states what the Municipal Code says beyond what a city page quotes or summarizes, attributed to the page. Each chapter is a LEAD line (needs-taylor item 41).

## Leads (no change this round)
- **Vehicles.** The page's trucks sentence lists "any truck, tractor, trailer, semitrailer, truck of two tons carrying capacity or more ..." on private property in a residential zone.
  - "truck, tractor" may be the code's "truck tractor". Read literally, it reaches any truck or trailer at a home, while the private-property paragraph allows RVs over 8,000 pounds.
  - The row reproduces the page and its title says "Heavy Trucks". Chapter 10 should settle it when Municode is read (item 41).
- **Utility row.** The notes rely on the Utility Billing page (`raw/295_Utility-Billing.html`), which has no citation line. The body doesn't need it: the rates page carries the same point.
- **Watering.** Paragraph 3 repeats paragraph 2's point that fines go by tap size. Style only.
- **Chickens.** The handout's beekeeping practices (an elevated hive, a water source, non-aggressive queens, a 6-foot flyway and a 10-foot flight path) are left out. They are duties on the keeper, not exceptions.
- **Carried from round 1.** The handout dates come from PDF metadata, whether a rental qualifies for the 50/50 program is open, and the Municode chapters wait on item 41.

## Files
- Apply script: `/tmp/claude-1000/s/073765674145/scratchpad/br2/tools/apply_brighton_r2.py`.
  - From the repo root, run `python3 -I <script> lease-clause-library/local [--dry-run]`.
  - It refuses everything if any old text isn't found exactly once in its field and in the row's bytes, if the old citation line isn't found exactly once as a whole line, or if any other row would change.
- Quote and negatives check: `/tmp/claude-1000/s/073765674145/scratchpad/br2/tools/qc2.py <local-clauses-CO.csv> [pairs.tsv]`, with pairs in `br2/tools/pairs.tsv`.
- Scratch test copy: `/tmp/claude-1000/s/073765674145/scratchpad/br2/test/`.
