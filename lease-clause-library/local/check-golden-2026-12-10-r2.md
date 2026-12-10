# [Local law] Golden (GEOID 0830835): independent check, round 2 (2026-12-10)

Checker: a fresh Claude Code agent, read-only on the repo apart from this report. Sources:
- the saved corpus (`~/local-corpus-build/CO/golden/`: `raw/`, `txt/`);
- the saved 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`, titles 13 and 29);
- the joined library (`library.py join` to a scratch file, since deleted);
- the VERIFIED Arvada, Thornton, Lakewood, Commerce City, Lafayette, Durango and Brighton rows, and the round 1 report.

Nothing was fetched from the web. Status and last_checked were not touched.

## Counts
- **Rows and citations.**
  - 8 rows checked (every `-golden` row), all with round 1 applied. The local CSV is LF, 20 fields on every record, 618 data records.
  - 39 citation lines, 10 fields each, all CRLF, no bare LF: 31 READ and 8 LEAD. READ vs LEAD is right on every line.
- **Findings.** 0 serious, 4 minor (n1 to n4).
  - n1 is the known item: the two "The city's pages don't say whether ..." sentences.
  - No other process or research wording was found in any title or body.
  - No "Exception due to local rule" flag is called for.
- **Fixes.** The script `/tmp/claude-1000/s/073765674145/scratchpad/go2/tools/apply_golden_r2.py` makes:
  - 6 field edits on 2 rows (4 bodyText, 2 notes);
  - 2 citation edits on 2 lines (notes only).
- **Script test.** Tested on a scratch copy (deleted after):
  - `--dry-run` writes nothing (checksums unchanged). `--bogus`, `--dry-run --extra`, no argument and two directories are all refused.
  - The applied copy passes `check-local.py`.
  - Only `edu-lodging-tax-golden` and `edu-fire-restrictions-golden` changed, and only in bodyText and notes. Still 618 data records, LF, 20 fields each.
  - Only citation lines 2429 and 2434 changed, 10 fields each. Still 2,436 CRLF lines, no bare LF.
  - A second run is refused because the old text isn't found.
- **SHA-256.**
  - All 220 file lines in `SOURCES.txt` and every line of `MANIFEST.sha256` match their files. That includes the seven ordinances the rows rest on (2258, 2268, 2271, 2277, 2284, 2292, 2297) and the nine city pages.
  - C.R.S. titles 13 and 29 match the state `MANIFEST.sha256`.
- **Quotes.** A fresh tool (`go2/tools/quotes.py`) checked every double-quoted passage of 8 characters or more in the 8 titles and bodies against `txt/`. Matching was normalized for case, whitespace and typographic marks. Result: 16 of 16 found.
  - The ADU deed-restriction quote ("The CO for the ADU ...") only matches once the "ﬀ" ligature in "eﬀect" is normalized. It was read in place (Ordinance 2258 Exhibit A, 18.28.04.05(13)(c)) and is right.
  - The fixes add no quoted passages.
- **Planted near-miss negatives.** 31 pairs. Every true twin was found and every planted negative was absent:
  - ten/nine months; four/five adults; 70/80 sq ft; 500/600 and 200/250 sq ft;
  - ten/five calendar days; $500/$750 and $1,000/$1,500 fines; 2037/2036;
  - 30/60 days for the notice and order; 90/60 days for the lien; three/four dogs or cats; six/five hens;
  - 6:01/6:00 p.m.; six/ten feet; 1940/1950; $200/$250; $150/$100; $1/$2 million; $20/$25 renewal; $25/$20 transfer;
  - 30/20 feet travel to an extinguisher; two/three years; 500-750/500-800 sq ft;
  - $2,650/$2,500 and $300/$500 in 13-10-113; six/twelve months; ten/five business days; the 20th/25th; ten/fifteen percent; 30/15 days for an extension request.
- **Page images.** Ordinance 2292 pp. 3-4 were rendered and read, then deleted.
  - 8.25.120(g) adds "13.04.190 and".
  - 13.04.190(1)'s publication text is new, and its newspaper sentence is struck.
  - "It shall be unlawful for any person to violate such order" stays unmarked in (1) and (2).
  - (3), the council's resolution surcharge, is kept with only its number underlined.
  - So round 1's 13.04.190(1), (4) sentence rests on live text.

## Round 1's edits, each read against its source
Every one is right.
- **m1 (lodging title).** "6 Percent Tax on Commercial Lodging" matches the Taxes & Fees page's "6% tax on all overnight commercial lodging stays".
- **m3 (occupancy).** "the ordinance calls its sleeping-room requirements demonstrated health and safety standards" matches Ordinance 2271's recital: "addressing sleeping areas with emergency escape and rescue, smoke alarms, carbon monoxide alarms, and fire extinguishers are demonstrated health and safety standards".
- **m4 (occupancy).** 18.28.03.01(A)(3) reads "in excess of standard (1) and (2) above is limited to two (2) persons per Potential Sleeping Room". The body now names both readings, and its cautious course (count everyone) answers the question.
- **m5 (ADU districts).** 18.28.04.05(1) reads "in residential zone districts, including RE, R1, R1A, R2, R3, and PUD".
- **m6 (ADU and state law).**
  - 29-35-402(18)(b) ("Does not allow for accessory dwelling unit sizes between five hundred and seven hundred fifty square feet") is right.
  - So are 403(2)(c) and 403(3)(c) ("no larger than the size of the principal dwelling unit").
  - The "for the courts" sentence and its cautious course match the VERIFIED Arvada row.
- **m7 (ADU page).** The Declaration of Use sentence follows the page, including its ambiguity ("won't rent out or legally separate this part of your home as a different dwelling").
- **m8 (water).**
  - 13.04.190(1) "any person", and 190(4) "applied to the customer of record's utility bill" (see the page images above).
  - The tip's "if it is in yours, you are" follows 195(4)(b).
- **m9 (water penalty).** Ordinance 2292 section 12 matches. So does 1.01.110(a) as Ordinance 2268 section 11 reprints it ("and no definite fine or penalty is provided"), which is a reprint and not an amendment.
- **m10 (lead).** 13.04.009(2)(b) reads "shall be assessed and collected as set forth in section 5.01.050".
- **m11 (lead).** The inventory page reads: "Golden Water Utility staff may request permission to enter your home to identify the material of the water service line where it enters your foundation."
- **m12 (fine cap).** 13-10-113(1.5): "shall not sentence to incarceration ... or fine the person in an amount that exceeds three hundred dollars".
- **m13 (grills).** 16.05.040(2)(e), (j) say "not closer than 30 feet"; (b), (c) and (g) say "more than 30 feet".
- **m14 (citation lines).** Ordinance 2297 section 3 reprints 8.25.120: (a) to (g) are the same in substance, with (h) added.

## Serious findings
None.

## Minor findings

**n1. `edu-lodging-tax-golden`: two body sentences use research wording (the known item).**
- **The problem.** "The city's pages don't say whether ..." describes what was read, not the law. The code (Ordinance 2170, the sales tax chapter) is unread and may answer both questions, so the sentence also hints at a gap in the research.
- **The fix.** Restate each as the question plus its cautious course, as the VERIFIED Thornton and Arvada rows do. Say no more than the Taxes & Fees and Sales & Use Tax pages: "may count" claims only that the question is open, and the cautious courses are unchanged.
- Old: `The city's pages don't say whether a home let for short stays counts as commercial lodging for the 6 percent tax; the lodging tax ordinance, Ordinance 2170, sets its exemptions, and city taxes are due`
- New: `A home let for short stays may count as commercial lodging for the 6 percent tax, so the cautious course is to treat it as commercial lodging; the lodging tax ordinance, Ordinance 2170, sets its exemptions. City taxes are due`
- Old: `The city's pages don't say whether renting out a home on an ordinary long-term lease counts as running a business for this rule; the cautious course is to hold the license.`
- New: `Renting out a home on an ordinary long-term lease may count as running a business for this rule, so the cautious course is to hold the license.`
- Notes: a "Check round 2 ..." sentence before `Parent edu-rent-tax-co; no flag.`
- The title needs no change: it names the 6 percent tax "on Commercial Lodging" without saying it reaches short stays.

**n2. `edu-fire-restrictions-golden`: "industrial explosives work" says more than 16.05.040(2)(i).**
- (h) is "explosive waste by the manufacturer ... in an area zoned for industrial use". (i) is "The use of an explosive initiation system requiring a burning fuse line", with no industrial limit.
- Old: `(two more exceptions cover industrial explosives work)`
- New: `(two more exceptions cover explosives work)`

**n3. `edu-fire-restrictions-golden`: "may be posted" softens 16.05.060(2).**
- The section says the summons and complaint "shall be posted on the premises ... and ... shall be mailed by certified mail ... to the last known address of the owner, occupant, or both".
- Old: `For an unattended or abandoned property, the summons may be posted on the premises and mailed to the last known address of the owner, the occupant, or both (section 16.05.060).`
- New: `For an unattended or abandoned property, a copy of the summons and complaint is posted on the premises and mailed to the last known address of the owner, the occupant, or both (section 16.05.060).`
- Notes: one round sentence covering n2 and n3, before `Parent edu-fire-code-standard-co; no flag.`

**n4. Citations: the 1.01.110 lines for pets (2429) and fire (2434) leave out (a)'s condition, which the water line (2422) now gives.**
- In each line's notes, `(a) fine up to the current state maximum` becomes `(a) where no definite fine or penalty is provided, fine up to the current state maximum`.
- The bodies are right as they stand: Ordinance 2284 section 8 and 16.05.060(1) send violations to 1.01.110, and neither chapter sets a definite fine of its own.

## Checked and right (fresh reads, beyond round 1's edits)
- **Short-term rentals.**
  - 18.22.010, .080(a) to (k) and .090(a), (b) reserved, (e) match Ordinance 2271 Exhibit C. The struck "utility bill" and "unrelated persons" text is not stated.
  - The page's districts, $200 for two years, documents, ten business days, "starting at $150" and $1 million match.
  - The page's "four unrelated persons" paragraph contradicts the ordinance and is rightly not used.
- **Lodging.** The 3%, 0.5% and 4% rates, "collected by the State of Colorado", the 20th, the $20 renewal, the even-year expiry, one license per location and the state-exemption paragraph (as Brighton) are right.
- **Occupancy.**
  - The household, Loft and Potential Sleeping Room definitions are right (70 sq ft, 5 ft, two of four factors).
  - (A)(1), (2) and (4) are quoted right, and the equipment list is right (escape opening; smoke alarms with the split-level and 3-foot rules; CO alarms; extinguisher within 30 feet of travel).
  - 29-20-111(3), (4) is paraphrased right, home rule cities included.
- **ADUs.**
  - 18.28.04.05(2) to (8), (11) to (13) are right.
  - 403(2)(b) with both owner-residence exceptions, and 402(21)(a), are right.
  - "Appears to be one" uses the same wording as the VERIFIED Thornton, Northglenn and Centennial rows.
  - The cautious course (written confirmation or a release before renting both homes) is unchanged and right.
- **Water.**
  - 195(1) to (4): the times, "week", hand and drip watering, no pooling or runoff, the emergency override, the one-month exception, "all water utility customers".
  - The ten-day protest; the 30-day appeal to the city manager (195(6)(a)); the page's fee table (single-family and multifamily, normal and Stage 1); the leak "10 days" and "10 business days"; the $25 transfer charge to "the currently billed party".
- **Lead lines.**
  - 13.04.001's definition and 1940 presumption; 300's applicability, consecutive systems excluded, and its duty to cooperate; 310(a) to (c).
  - 200 (consent, administrative warrant); 210 (shutoff); 320 (after December 31, 2026; 30 and 90 days; extensions 30 days ahead; first-class mail to the assessor's address).
  - 325 ($1,000 plus $1,000 a year; December 31, 2037; the waiver and liens that stay); 330 (90 days, lien collected like taxes, 30-day objection to the clerk, city manager hearing).
  - The inventory page's "no cost" and consent.
- **Pets.**
  - The 7.05.000 quote and the 7.05.005 strict liability.
  - The 8.25.010 list (disturbing the peace, excrement, scattering trash).
  - The Small Animal License page (six hens, the owner's letter, site plan, no renewal, suspension or revocation).
  - The tip drops "older than six months", which is the stricter course.
- **Fire.**
  - 16.05.020's definitions (recreational fire, undeveloped area) and 030/035 (authority, website declaration, contents, withdrawal, the 035(3) reminder, attributed as such).
  - 040(1) and (2)(a) to (g); 050(1) and (2)(a) to (d), including the spark arrester, extinguisher and 36-inch shovel, and hot work with a permit and more than 30 feet cleared.
- **Penalties.**
  - 8.25.120(e) $500 for title 18 and (g) $1,000 for 13.04.190/.195, in both Ordinance 2292 and 2297.
  - 13-10-113(1)(a), (b), (1.5).
- **Parents.** All 8 exist in the joined library, tagged CO. Their topic keys match the rows', except the fire row: its parent `edu-fire-code-standard-co` has topic key fire-code-standard while the row uses fire-safety-grilling, as in the VERIFIED Durango and La Plata rows.
  - `no-sublet-assign`, `edu-rent-tax-co`, `permitted-occupants`, `edu-accessory-dwelling-unit-co`, `landscaping-irrigation`, `landlord-maintenance` and `pet-policy` are the other seven.
  - Every row is ADDS, jurisdiction 0830835, inactive, NEEDS_REVIEW.
- **ADDS only, exceptions kept.**
  - No row restates a state rule more narrowly or drops a state exception.
  - The ADU row keeps 403(2)(b)'s two exceptions, the exempt parcels (by pointer), and 403(3)(a), (b), (c).
  - The occupancy row keeps 29-20-111(3)(b) (affordable housing guidelines).
- **Court-only points.** Each gives a cautious course that answers its question:
  - occupancy: whether the four-adult figure is lawful, and how (A)(3) counts people (count everyone);
  - ADU: the size limits against the 500 to 750 range (written approval first);
  - water: municipal court prosecution beside the definite penalties (the row assigns watering and leaks in the lease and passes notices on);
  - lodging: n1's two questions (treat the stay as commercial lodging; hold the license).
- **Wording.**
  - No research or process words were found in titles or bodies besides n1. A scan looked for "saved", "unread", "searched", "LEAD", "round", "pages don't" and similar.
  - "As Ordinance N prints them" and "as amended by" are citation qualifiers, as round 1 said.
  - "The library's subletting clause" is the wording the VERIFIED STR rows use.

## The flag rule
No "Exception due to local rule" flag is called for. A fresh scan of the active CO rows found no statement of state silence on these subjects (pets, watering, lead lines, occupancy, short-term rentals, lodging, fire restrictions, ADUs) that the rule allows a flag on.
- **`edu-no-single-family-zone-lease-limit-rule-co`.** Not met while Golden appears to be a subject jurisdiction, as round 1 said and as Thornton and Arvada (VERIFIED) did.
- **`edu-no-landlord-registration-rule-co`** ("no state rental licence"). Golden licenses only short-term rentals and tourist homes. It has no long-term rental license or registry: the healthy housing page's registry is a voluntary program with no ordinance. The VERIFIED STR rows (Lafayette, Durango) raised no flag there.
- **`edu-no-fire-sprinkler-duty-co` and `edu-no-sprinkler-disclosure-rule-co`.** The latter itself says sprinkler requirements come from local building codes. Round 1's reason for not flagging the ADU page's sprinkler line stands.
- **`edu-no-lead-state-notices-co`, `edu-no-lead-safe-certification-co`.** These are about notices and certificates, not service lines.
- **`edu-no-sfr-occupancy-disclosure-rule-co`.** It is about lease statements to tenants. Golden's occupancy sentence goes on short-term rental listings, not leases.
- **Occupancy.** 29-20-111 states prohibitions, which may not be flagged.

## Rule 80: the last-edited passages to read at sync
- **Round 2 (this script):**
  - `edu-lodging-tax-golden` bodyText: the two restated sentences ("A home let for short stays may count as commercial lodging ..."; "Renting out a home on an ordinary long-term lease may count ..."). Read them against `raw/business_taxes_fees.php` and `raw/business_sales_use_tax.php`.
  - `edu-fire-restrictions-golden` bodyText: "(two more exceptions cover explosives work)" against 16.05.040(2)(h), (i); the summons sentence against 16.05.060(2) (Ordinance 2277 p. 22).
  - Citation lines 2429 and 2434: the notes' (a) condition, against Ordinance 2268 section 11.
- **Round 1, read and confirmed here:**
  - the lodging title;
  - the occupancy state-law sentence and cautious course;
  - the ADU district list, the state-law size sentence and its "for the courts" line, and the Declaration of Use sentence;
  - the water 13.04.190 sentence, the general-penalty sentence and the account-holder tip;
  - the lead line's 5.01.050 sentence and the entry tip;
  - the pet and fire fine-cap sentences, and the fire row's grills distance;
  - the 8.25 citation notes.
  - These need no further read beyond the sync's usual check that the applied text matches the script.

## Log notes (no edit; for the drafter at sync)
- The drafting log's fire call says "Stage 1's two industrial explosives exceptions are summarized"; after n2 the body says "explosives work".
- Round 1's log notes (31 READ and 8 LEAD; the December 8 agenda; Ordinance 2270) are already recorded in "Golden: round 1 applied".

## Leads (unchanged)
- Municode (needs-taylor item 44): 1.01.110's current text and whether the municipal court is of record; 5.01.050; Ordinance 2170 and the sales tax chapter (these could settle n1's two questions); 18.22's procedure sections; 18.26; title 7's license section; 13.04 billing and liens; and the current 18.28.04.05, 18.28.03.01 and 18.04.020.
- DRCOG membership and the state demography figure for "appears to be one".
- Resolution 3311 and the Drought Management Plan.

## Script
```
cd /home/tsteinbaugh/property-manager-landlord-app
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/go2/tools/apply_golden_r2.py lease-clause-library/local --dry-run
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/go2/tools/apply_golden_r2.py lease-clause-library/local
python3 scripts/clause-library/check-local.py
```
- **Scope.** It edits only bodyText and notes of `edu-lodging-tax-golden` and `edu-fire-restrictions-golden` (by id), and the notes of the two 1.01.110 citation lines (by clause id and the exact citation `Golden Municipal Code § 1.01.110 (general penalty)`).
- **Refusals.** It refuses everything if any old text isn't found exactly once, if anything else would change, or on any unrecognized argument.
- **Kept as is.** LF and CRLF are preserved. Status and last_checked are not touched.
- **SHA-256** of the script: `346b02ea7b9f9c7afeb72d0d30a3a6339224723b1e38b0f6b7cb6e2ada53ad24`.
