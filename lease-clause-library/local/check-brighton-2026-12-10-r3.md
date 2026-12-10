# [Local law] Brighton (GEOID 0808675): independent check, round 3, the last (2026-12-10)

Checker: a fresh Claude Code agent, read-only on the repo except this report. It worked from the saved corpus (`~/local-corpus-build/CO/brighton/`), the saved 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`, titles 31, 38 and 42) and the joined library (`library.py join`). Nothing was fetched from the web. Status and last_checked were not touched.

## Counts
- **Rows and citations.** All 12 `-brighton` rows checked whole. All 39 citation lines checked: 27 READ, 12 LEAD, 10 fields each, CRLF, every line NEEDS_REVIEW, and READ vs LEAD right on every line (READ only where the source was saved and read; every Municode chapter is LEAD).
  - Every row is LANDLORD_EDUCATION, inactive, ADDS, jurisdiction 0808675, states CO, NEEDS_REVIEW, last_checked 2026-12-10.
  - Every parent exists, is tagged CO and is VERIFIED; rule types are as rounds 1 and 2 found.
  - `check-local.py` OK on the live files.
- **Findings.** 0 serious, 4 minor:
  - 1 title that narrows its source, with its cautious course (vehicles);
  - 1 title that narrows its source (junk);
  - 1 condition of the sod permit's schedule (watering, round 2's edit);
  - 1 missing citation line (snow).
- **Not a finding, and a state-row candidate:** the utility row's deposit-deduction sentence (below).
- **Fixes.** The script `/tmp/claude-1000/s/073765674145/scratchpad/br3/tools/apply_brighton_r3.py` makes 7 field edits on 3 rows (2 titles, 3 bodyText, 2 notes) and inserts 1 citation line.
  - Tested on a scratch copy (`/tmp/claude-1000/s/073765674145/scratchpad/br3/test/repo/`). The field diff shows only those 7 fields changed. The record count is unchanged at 588 (LF). The citations file gained one line (2,317 lines, all CRLF, the new line 10 fields).
  - `check-local.py` OK on the copy. `--dry-run` writes nothing, and a second run refuses (old text not found).
- **Round 2's edits are in place word for word and right against the source:**
  - Chickens title "Detached Single-Family Homes Only": the handout says "This practice only applies for single family detached homes" and excludes "attached homes (condos, apartments, townhomes, duplexes, etc.)".
  - Property maintenance title "a Permit Application by the Next Business Day": the Permitting page says "Permit application must be made by the next business day and the work cannot be concealed".
  - Watering, the sod exception: both limits carry "unless a sod permit has been issued to the property as of Oct. 1, 2026" on the page. The edit is right, but it leaves out two terms of the permit's own schedule (m3).
  - Building Code Editions line: the sheet prints "Effective date of NEC adoption – 7-1/2023" beside "Effective date of code revisions – 1/1/2023". The line and the body's "the electrical code July 1, 2023" match.
- **SHA-256.** `sha256sum -c ../MANIFEST.sha256` from `raw/`: 110 of 110 OK. Every hash in `SOURCES.txt` was recomputed from its `raw/` file: 110 of 110 match. The only line without a hash is the Municode 403, which wasn't saved.
- **Quotes.** All 19 double-quoted passages (12 characters or more) in titles and bodies were found in the saved city text or C.R.S. 31 and 38. The match normalized whitespace, case, dashes and typographic quotes, over `txt/`, `ocr/` and plain `pdftotext` of every PDF. The tool was written fresh: `/tmp/claude-1000/s/073765674145/scratchpad/br3/tools/qc3.py`.
- **Planted near-miss negatives.** 54 pairs (`br3/tools/pairs.tsv`). Every true twin was found in a city file and no planted figure was. They cover:
  - round 2's points: detached vs attached; "Permit application must be made" vs "permit must be issued", and next business day vs three; the sod permit date, the 10-minute cap, "not permitted between 10 a.m. and 6 p.m.", six weeks vs eight; NEC 7-1/2023 vs 1/1/2023 and the reverse; NEC 2023 vs 2020; IPMC 2021 vs 2018;
  - snow 24 hours; graffiti seven days and 7am to 5pm; weeds 6" and the 20' perimeter;
  - 8000 pounds, two tons, 1 hour, 48 hours, and "any truck, tractor, trailer" vs "truck tractor";
  - six poultry; hives 15', 2 hives, 200';
  - fires "with 25 feet", 15 feet, 4-A, 15 mph; CO 15 feet; inspectors 18;
  - lodging 3%, sales tax 3.75%, November 8, 2011, January 1, 2012;
  - the $20, $10, $45 and $30 utility fees;
  - April 7 and November 15, the three fines, 200 square feet, the three day pairs;
  - 12-8-20's "owner (or his or her tenant)", 50%, the owner's unpaid-bill responsibility, "may transfer", "does not impact farms".
- **Research wording.** A scan of titles and bodies found none: doesn't/don't say, don't give, not read, unread, couldn't, saved, Municode, LEAD, fetch, corpus, shell, status, SOP, rule numbers, check round, research, searched, not found, Claude, Taylor, "for example", "e.g.", row ids, the GEOID, NEEDS_REVIEW, VERIFIED. No title names a jurisdiction.

## Serious findings
None.

## Minor findings

**m1. `edu-vehicles-brighton`: the title narrows the page's trucks sentence (round 2's lead).** The Community Services Unit page, under Parking on Public Property (Chapter 10), says "No person shall park, keep or store any truck, tractor, trailer, semitrailer, truck of two tons carrying capacity or more, construction equipment, or tow truck on any public right of way or on private property in a residential zone except while the driver is making deliveries."
- The body's second bullet copies that faithfully. It says no more than the page.
- The title, though, says "No Heavy Trucks at Home". That is our reading, not the page's. Read literally, the list reaches any truck and any trailer on a residential lot. The private-property paragraph above it bars vehicles over 8000 pounds "with the exception of RVs", which suggests the code means "truck tractor" (the term C.R.S. 42-1-102 uses). But chapter 10 is unread, so the row can't settle it. A landlord reading the title would let a tenant keep a trailer that the page, as printed, forbids.
- The fix makes the title neutral, states the literal reading and gives a cautious course. This is a point the unread code settles, not one for the courts.
- Title, old: `Vehicles: Licensed, Operable and on an Approved Surface; No Heavy Trucks at Home`
- Title, new: `Vehicles: Licensed, Operable and on an Approved Surface; Limits on Trucks, Trailers and Equipment`
- Body, old: `except while the driver is making deliveries (same page, under Parking on Public Property (Chapter 10)).`
- Body, new: `except while the driver is making deliveries (same page, under Parking on Public Property (Chapter 10)). Read literally, that list reaches any truck or trailer, while the weight limit above exempts RVs; the city code's own wording controls, so ask the city before a tenant keeps a truck, tractor or trailer at the property.`
- Notes, old: `read as a ban for more than 1 hour, as its exception for loading confirms.`
- Notes, new: `read as a ban for more than 1 hour, as its exception for loading confirms. The trucks sentence lists 'any truck, tractor, trailer, semitrailer, truck of two tons carrying capacity or more' (as printed); check round 3 replaced the title's 'No Heavy Trucks at Home', which narrowed that list, and added the literal reading with a cautious course (whether the code reads 'truck tractor' is chapter 10, LEAD).`

**m2. `edu-junk-graffiti-brighton`: "Kept Off the Yard" narrows "left outside on any residential property".** The page says "Junk, trash, debris, brush piles, and appliances cannot be left outside on any residential property in the city." A driveway, porch or side strip is outside but may not read as "the yard". The body quotes the page correctly; the title and one lease sentence narrow it.
- Title, old: `Junk, Trash, Brush and Appliances Kept Off the Yard, and Graffiti Removed Within Seven Days`
- Title, new: `Junk, Trash, Brush and Appliances Not Left Outside, and Graffiti Removed Within Seven Days`
- Body, old: `Say in the lease who keeps junk and brush off the yard,`
- Body, new: `Say in the lease who keeps junk and brush from being left outside,`

**m3. `edu-watering-restrictions-brighton`: round 2's sod edit can be read as lifting the hours ban for six weeks.** The bullet now says the permit's schedule "applies in place of the twice-a-week and 10 a.m. to 6 p.m. limits". That is right, but the schedule itself keeps a bar: in weeks three and four and in weeks five and six, "Watering is not permitted between 10 a.m. and 6 p.m.". In every week, "In no case shall each individual event exceed 10 minutes". A reader who never sees the permit could take the bullet as six weeks of watering at any hour.
- Body, old: `applies in place of the twice-a-week and 10 a.m. to 6 p.m. limits;`
- Body, new: `applies in place of the twice-a-week and 10 a.m. to 6 p.m. limits (that schedule caps each watering at 10 minutes and, from the third week, bars watering between 10 a.m. and 6 p.m.);`
- Notes, old: `(its six-week schedule not stated beyond replacing the days and hours;`
- Notes, new: `(its six-week schedule stated only as to the 10-minute cap and the 10 a.m.-6 p.m. bar from week three, added in check round 3;`

**m4. Citation line: `edu-sidewalk-snow-brighton` relies on 12-8-20 without citing the page that prints it.** Its body says "The city's code puts sidewalk repairs on the owner or the tenant". That rests on the 50/50 page's quote of 12-8-20, which has a READ line only on the repair row. This is the same kind of gap as round 1's M8 (the Animal Welfare line). The script inserts a line after the snow row's chapter 12 LEAD line:
- `edu-sidewalk-snow-brighton,LANDLORD_EDUCATION,0808675,"City of Brighton, 50/50 Sidewalk, Curb & Gutter Replacement Program page (brightonco.gov/836), quoting Brighton Municipal Code § 12-8-20",READ,NEEDS_REVIEW,,2026-12-10,,"Fetched by the shell 2026-12-10 (raw/836_5050-Sidewalk-Curb-Gutter-Replacement-Pr.html) and read whole: 12-8-20 puts sidewalk maintenance and repairs on 'the owner (or his or her tenant)', the basis for the snow entry's cautious course."`

## The utility row's deposit sentence against C.R.S. 38-12-103 (asked)
- **What the statute says.** Read in the saved 2026 title 38: "(b) Except as provided in subsection (3.5)(a)(IV) of this section, a landlord has actual cause to retain reasonable amounts from the security deposit only for: (I) Nonpayment of rent; (II) Nonpayment of utility charges; (III) Nonpayment of other lawful charges listed in the lease; or (IV) Necessary repair work ...". Ground (II) stands alone, and "listed in the lease" is in (III) only.
- **What the rows say.** The local row ("treat unpaid utility charges as a deposit deduction only if the lease lists them as the tenant's obligation") copies the VERIFIED parent `edu-municipal-utility-lien-co` ("treat an unpaid utility bill as a deposit deduction only if the lease actually lists utility charges as a tenant obligation"). Taken as advice, it is stricter than the statute, not unlawful. A landlord who follows it never retains wrongly; one whose lease is silent gives up a deduction (II) may allow. There is also a fair practical point: a charge is only the tenant's "nonpayment" if the tenant owed it, and a lease term is the plainest proof.
- **Local row: stay as is.** It matches its VERIFIED parent, and a local row that departed from it would read as a conflict between the layers. If the parent changes, the local sentence should follow it word for word.
- **Parent: a targeted-fix candidate (not a re-audit).** The issue is in its notes, which give the reason as "(III) covers only 'NONPAYMENT OF OTHER LAWFUL CHARGES LISTED IN THE LEASE', which is why the lease must actually list utility charges". That misreads the list: (II) doesn't depend on (III).
  - Proposed notes fix: say that (II) is its own ground, not tied to the lease, and that listing utility charges in the lease is the row's cautious course, so the unpaid bill is plainly one the tenant owed.
  - Proposed body fix (optional): "...make sure the lease lists utility charges as a tenant obligation, so an unpaid bill is plainly one the tenant owed - Colorado now limits deposit retention to ...". Its accurate list of the four grounds stays.
  - Either way the decision is Claude Code's at a targeted state-row fix, with every tagged local copy (Brighton's, and any other place that reused the sentence) updated to match.

## Checked, no finding
- **Utility.** Every sentence matches the Utility Services & Rates and Tenant Accounts pages and Attachment 13 of Resolution No. 2025-76 ($20, $10, $45 turn-off, $45 disconnect and reconnect, lien filing $30 plus actual filing fees; "RESOLVED this 21 st day of October 2025").
- **Lodging tax.** Rate, election, effective date, separate return, the "Taxable transactions are specified" pointer, the business-license rule and the mailing-address warning all match. No body sentence states the tax code's terms.
- **Snow, sidewalk repair, weeds, graffiti.** Each matches the Community Services Unit and 50/50 pages. 12-8-20 is quoted as the 50/50 page prints it, and the program's limits are right.
- **The 31-15-401(1)(c) sentence.** Matches the statute ("only if the municipality notifies the property owner and tenant of the nuisance before a fine or other liability is imposed"). The home-rule question is "for the courts", with the cautious course, in the snow, weeds, junk and vehicles rows.
- **Chickens and bees.** Every condition matches the handout, including farms, shelter height and setback, six birds, the hive setbacks and counts, and the written-agreement quote.
- **Alarms.** The CO trigger, placement and power; the smoke trigger, its two exceptions, the locations and the hard-wiring exception all match the handout. The reused 38-45-104 paragraph matches (1) to (3).
- **Property maintenance code.** The list of codes, both dates, the amendments pointer, the enforcement page, and the emergency-repair and 18-or-older quotes all match.
- **Fire pits.** Every distance, the fuel and prohibited list, attendance, 4-A or other means, Action Day and wind, the gas fireplace permit and the manufacturer's instructions all match the handout.
- **Unread code.** No body states what the Municipal Code says beyond what a city page quotes or summarizes, and each statement is attributed to its page. Each chapter is a LEAD line (needs-taylor item 41).
- **Exceptions kept.** After m1 to m3, every row keeps its source's exceptions: RVs, deliveries, loading, the 48-hour stay, farms, flyways, hives more than 200 feet out, the smoke-alarm exceptions, crop land over one acre, hand watering and the sod permit.

## Rule 80 reads (passages edited after this round's reading)
Round 2's edits were read in this round against their sources (above). If round 3's script is applied, these passages were edited after the last check and must be read at sync:
1. `edu-vehicles-brighton` title and the new sentence after bullet 2: against `raw/268_Code-Enforcement.html`, "Parking on Private Property (Chapter 10)" ("with the exception of RVs") and "Parking on Public Property (Chapter 10)" ("any truck, tractor, trailer ...").
2. `edu-junk-graffiti-brighton` title and "who keeps junk and brush from being left outside": against `raw/268_Code-Enforcement.html`, "Refuse and Rubbish/Junk (Chapter 8)" ("cannot be left outside on any residential property").
3. `edu-watering-restrictions-brighton`, the sod bullet's new parenthesis: against `raw/578_Watering-Restrictions.html`, "Sod Permits" (the 10-minute cap; the 10 a.m.-6 p.m. bar in weeks three to six).
4. The new snow citation line: against `raw/836_5050-Sidewalk-Curb-Gutter-Replacement-Pr.html` (the 12-8-20 quote).

## Recommendation on VERIFIED
- **All 12 rows can be VERIFIED** once the script is applied and the four rule 80 reads pass. They rest on the city's own pages and handouts, attributed as such, as Commerce City's did. No body claims what the unread code says. Where a page is silent on who is liable (snow, watering) or unclear (vehicles), the row gives the cautious course. The three handouts that predate the 2021 codes (alarms, fire pits, urban agriculture) each say the adopted code controls.
- **None needs to stay NEEDS_REVIEW** for its own text. The lodging tax row comes closest, since its whole subject is in the unread chapter 3. But it states only the rate and the city's own pointer, and gives the cautious course for everything else, so it can be VERIFIED. That is unlike Lafayette's and Parker's short-term rental rows, which needed an unread license section.
- **What stays open:**
  - The 12 LEAD lines stay NEEDS_REVIEW, as Commerce City's did.
  - The place stays HAS_RULES with "searched (PARTIAL)". The Municipal Code and LUDC were never searched, so a rule only in the code (a rental license, an occupancy limit, a short-term rental rule) can't have been found. Item 41's Municode read should re-search the code and recheck every row.

## Leads (no change this round)
- **Home rule.** The snow, weeds, junk and vehicles rows say "Brighton is a home rule city" but have no citation line for it. The source is the Sales Tax & Business Licensing page ("In 2000, Brighton residents voted to become Home Rule Jurisdiction and adopted a Charter"), cited only on the lodging row, plus Ordinance No. 2517's recital (in the snow notes). A sync could add a READ line to each, or accept the lodging row's line.
- **Vehicles.** C.R.S. 42-1-102 defines "truck tractor" in its (109) and (109.5) variants. If chapter 10 reads "truck tractor", the m1 sentence can come out at the Municode read.
- **Utility Billing page** (`raw/295_Utility-Billing.html`) is named in the notes without a line; the body doesn't need it (round 2).
- **Carried over:** the handout dates come from PDF metadata; whether a rental qualifies for the 50/50 program; the beekeeping practices; watering paragraphs 2 and 3 both mention tap size (style only).

## Files
- Apply script: `/tmp/claude-1000/s/073765674145/scratchpad/br3/tools/apply_brighton_r3.py`.
  - From the repo root, run `python3 -I <script> lease-clause-library/local [--dry-run]`.
  - It edits only the named fields of rows found by id, on the live files. It refuses everything if:
    - any old text isn't found exactly once, both in its parsed field and in the row's bytes;
    - anything but the named fields would change;
    - the record count would change;
    - the anchor citation line isn't found exactly once as a whole line;
    - the new line is already present.
- Quote and near-miss check: `/tmp/claude-1000/s/073765674145/scratchpad/br3/tools/qc3.py <local-clauses-CO.csv> [pairs.tsv]`, pairs in `/tmp/claude-1000/s/073765674145/scratchpad/br3/tools/pairs.tsv`.
- Scratch test copy: `/tmp/claude-1000/s/073765674145/scratchpad/br3/test/repo/`.
