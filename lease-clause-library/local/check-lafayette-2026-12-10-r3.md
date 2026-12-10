# [Local law] Lafayette (city, Boulder County, GEOID 0841835): independent check, round 3 (2026-12-10)

Checker: a fresh agent that drafted none of the rows and ran neither round 1 nor round 2. This is the last round (SOP rule 80). Everything was read from disk: nothing fetched, no Chrome, no git writes, no backend tests, and no repo CSV, log or corpus file edited. Status and last_checked were left alone.

## What was read
- `docs/local-law.md`.
- The 9 rows whose id ends `-lafayette` in `local-clauses-CO.csv`, and their 33 lines in `citations-local-CO.csv`.
- The log sections "Lafayette: drafting", "round 1 applied" and "round 2 applied" (2026-12-10), the round 1 and round 2 reports, and `needs-taylor.md` item 40.
- Each round's commit. Round 1 is d26e87f. Round 2 is 90ea833: a field-by-field diff against 90ea833^ shows only the 9 Lafayette rows changed, and every "New" text in the round 2 report is in the live rows word for word. No Lafayette row has changed since 90ea833.
- Corpus `~/local-corpus-build/CO/lafayette/`, read in full:
  - the STR licence page (/3959) and the Lafayette Listens STR page;
  - Resolution No. 2026-25;
  - the Rates (/954), Imposition (/3861) and Business Tax & License Overview (/119) pages;
  - Code Compliance (/112), Snow and Ice Control (/222) and the snow FAQ (/599);
  - Ordinance No. 9, Series 2025 (115-21 to 115-24, 115-47 to 115-50);
  - Ordinance No. 10, Series 2025, all of it;
  - Ordinance No. 12, Series 2026 (30-2-1(b)(11), art. V 30-5-1 to 30-5-5, section 3's 1-10, section 8);
  - the 2026 Building Code at 101.3.1.10, 104.4, 104.4.1, 112.3, 114.1-114.4.1, 115.4, 116.1-116.5, IBC 202, 508.6, 508.6.1, and IPMC 302.4, 304.14, 602.3, 602.4;
  - the ADU checklist.
- Page images I rendered and read myself (pdftoppm, from `raw/`): Ord. No. 10, Series 2025 pages 1, 2 (Table 26-A, Table 26-B), 4 and 5 (26-14-19(b)); Ord. No. 12, Series 2026 page 24 (art. V).
- Saved 2026 C.R.S.: 13-10-113(1), (1.5); 31-15-401(1)(c), (d).
- Parent rows, from `library.py join` into the scratchpad: `no-sublet-assign`, `edu-rent-tax-co`, `edu-accessory-dwelling-unit-co`, `edu-habitability-operational-duties-co`, `edu-heating-duty-co`, `landscaping-irrigation`, `snow-removal`, `parking-vehicle-rules`. All exist, are CO-tagged and VERIFIED, and their topic_keys match.
- For consistency: the rule_type spread of VERIFIED local rows by topic, and the log's "Parker: rounds 2 and 3" outcome for rows that rest on city pages.

## Counts
- **SHA-256:** all 140 raw files match `MANIFEST.sha256` (`sha256sum -c`: 140 OK, 0 failed) and the 140 hashes in `SOURCES.txt` (my own script: 140 match, 0 differ). There are 140 files in `raw/`.
- **Quotes:** I found 31 double-quoted passages in the 9 bodies, and every one is in the cited source (curly quotes, dashes, whitespace and case normalized). That includes round 2's FAQ quote ("all snow or ice from the sidewalks within 24 hours of the end of a storm", p599).
- **Near-miss negatives:** I planted 30 near misses and none is in the corpus. Among them:
  - "weeds or plant growth in excess of 15 inches", "for periods of less than 60 days", "between the hours of 8:00 p.m. and 8:00 a.m."
  - "within 24 hours of the start of a storm", "minimum 14 mesh", "from September 15 to June 1"
  - "effective for six (6) months", "sole source of heat or a person using a Phase III", "natural gas, electricity or propane, only when connected"
  - "shall expire on June 1, 2028", "fee for a Short-Term Rental Festival License shall be $150", "two persons per bedroom, plus three persons"
  - "more than a forty-eight-hour period", and "such local amendments shall apply to any street which is a state highway" (round 2's proviso with "not" removed).
- **Figures re-read against the source:**
  - 30 days, $200, two years, $100, October 6, 2026, January 11 to February 8, 2027, June 1, 2027;
  - two per bedroom plus two, 1 1/2 square feet, 3.87% and 2%;
  - 750 square feet, 10 and 6 feet, May 20, 2025, August 1, 2026;
  - April 1 to November 30, 16 mesh, 68°F, 65°F, 45°F, 1°F, September 1 to June 1, 12 inches;
  - one business day, 24 hours, three hours, 12 months, $25 to $300;
  - 8:00 p.m. to 7:00 a.m., eight feet, 72 hours, $2,650 (13-10-113(1)(a), adjusted each January 1 under (1)(b)).
- **Round 2's edits are in place and correct:**
  - **The host's primary residence (title and the "Running one" sentence).** The Listens page says "the operator's primary residence". The /3959 table contrasts "Primary residence only ... Renters, with owner permission" with the festival column's "Any person or organization (with owner permission)". The page's "Several requirements remain unchanged for both licenses" list doesn't include residence. The scoping is right. (M1 carries the same scoping into the title.)
  - **The snow FAQ attribution.** The FAQ reads "Residents' responsibilities are outlined in the City Code 70-18 and include removal of all snow or ice from the sidewalks within 24 hours of the end of a storm." The new sentence claims nothing about what 70-18 itself says.
  - **115-21's state highway exception.** The ordinance reads "with the local amendments set forth in this article; provided, however, that such local amendments shall not apply to any street which is a state highway within the city". 115-47 and 115-48 are local amendments, so the sentence is right.
  - **"Where the home can qualify" (solid fuel).** 30-5-1 says a home with a permanently installed oil, gas, electric or propane system "whether connected or disconnected" is never sole-source heated, and 30-5-3(b)'s sworn statement binds every applicant. The scoped course no longer pulls against the exemption bullet.
  - **The 13-10-113 line.** It has 10 fields and CRLF, is READ, and sits right after the row's chapter 70 LEAD line. The saved title 13 holds what it says.
- **Citation lines:** 33 lines, each 10 fields and CRLF (the file has 2316 CRLF and no bare LF or CR). 26 are READ and 7 LEAD; all are NEEDS_REVIEW, jurisdiction 0841835, last_checked 2026-12-10.
  - Each READ line names a saved file that holds what it says. Each LEAD line is an unsaved code section or ordinance: 26-14-22 and chapter 55 with Ord. 15/2023; chapter 110; 26-14-19 (rest), chapter 26 and chapter 120 with Ord. 16/2023; chapter 70 (twice); 70-18; and the junk-vehicle provisions.
  - Every section a body cites is covered by a line.
- **Rows:**
  - Format: 20 fields each, LF (the file has no CR byte). All are `relation` ADDS, jurisdiction 0841835, inactive, NEEDS_REVIEW, last_checked 2026-12-10.
  - rule_types match the VERIFIED local rows on the same topics: sublet-assign CONSTRAINED (27 of 29), rent-tax REQUIRED/CONDITIONAL (19 of 19), ADU CONDITIONAL/CONSTRAINED (24), landlord-maintenance REQUIRED (42), heating CONDITIONAL/REQUIRED (19), landscaping REQUIRED (29), snow REQUIRED (21), parking PROHIBITED (18).
- **Process words:** I scanned titles and bodies for Municode, lead, saved, row(s), research, corpus, fetch, Claude, Taylor, checker, draft, verified, not read, unread, PDF, page image, text layer, shell, OCR, citation, round, NEEDS_REVIEW, row ids (`edu-`, `-co`), SOP, "rule 80", "we" and "our". There were no hits.
- **ADDS only, exceptions kept:**
  - Every row adds to its parent and none edits or contradicts a state row.
  - Each of these exceptions is in its row: 304.14's equivalent-means exception, 602.3's two exceptions, 302.4's cultivated flowers and gardens, 115-47(4)'s three trailer exceptions, (6)(g) and (h), 30-5-1's barbecue and gas-log exclusions, 31-15-401(1)(c)'s notice condition, and 26-14-19(b)(2)d.'s alley exemption.
  - Exceptions left out, none of them a landlord point: 115-47(6)(e) (land zoned for commercial vehicle sales) and the /3959 exclusion of event rentals (round 2 lead).
- **Points for the courts:** three points are stated as open, each with a cautious course:
  - weeds: whether 31-15-401(1)(c) limits a home rule city's code ("is for the courts");
  - parking: whether a tenant's for-sale car counts against the owner ("is for the courts");
  - solid fuel: how 30-5-3(b) fits a Phase II applicant, and whether an owner's exemption covers a tenant (stated as the code's silence).
  None is stated as settled.
- **Heat flag:** the proposed "Exception due to local rule" on `edu-heating-duty-co` marks "Colorado sets no minimum indoor temperature, so if you want a temperature floor you have to put one in the lease.", which is in the parent's body word for word. That sentence states silence. The flag keeps the furnish-heat condition, and September 1 to June 1 covers the state's October-April window. It adds without switching off any state duty, so it meets the flag rule.
- **`check-local.py`:** OK on a scratch copy before and after the apply script.

**Findings: 0 serious, 6 minor** (5 text edits in 4 rows' titles or bodies, 1 notes correction).
- Apply script: `/tmp/claude-1000/s/073765674145/scratchpad/lf3/tools/apply-lafayette-r3.py`, with `--dry-run` and `--root`. It makes 16 field edits: 7 in titles and bodies, 1 notes correction, and the round 3 summary in all 9 rows' notes. It doesn't touch any citation line.
- I tested it on a scratch copy of `lease-clause-library/local/` plus `check-local.py`. Only the named fields of the 9 named rows changed. `citations-local-CO.csv` stayed byte-identical. The local-clauses file kept LF with no CR, and `check-local.py` passed. A second run refuses, because the old texts are gone.

## Minor

**M1. `edu-short-term-rental-lafayette`: the title and first bullet claim a primary residence for every licence.**
- Round 2 scoped the "Running one" sentence to the standard licence and listed as a lead that "the row now claims neither way" on whether the festival licence needs a primary residence.
- The title still reads "Only the Host's Primary Residence, With a City License, and a Festival License", and the first bullet's heading, "Only a primary residence.", isn't scoped either.
- The /3959 festival column ("Any person or organization (with owner permission)") and Resolution No. 2026-25's exemption from 26-14-22(1), (3), (4), (9) (unread) leave the festival point open. So the title should claim it only for the standard licence. The quoted sentence ("The property must be your primary residence.") stays as the page prints it.
- title, Old: `Short-Term Rentals: Only the Host's Primary Residence, With a City License, and a Festival License for Event Windows`
- title, New: `Short-Term Rentals: A Standard License for the Host's Primary Residence, and a Festival License for Event Windows`
- bodyText, Old: `- **Only a primary residence.** "The property must be your primary residence."`
- bodyText, New: `- **Only a primary residence, for the standard license.** "The property must be your primary residence."`

**M2. Same row: "sections 26-14-22 and chapter 55".** This is a grammar slip in landlord text. The pointer itself is supported: Resolution 2026-25, paragraphs 4 and 5, names 26-14-22 "Short-term rentals", chapter 55 and 55-68 "Required acts", and /3959 cites 55-68(f).
- Old: `The license rules themselves are in the city's code (sections 26-14-22 and chapter 55,`
- New: `The license rules themselves are in the city's code (section 26-14-22 and chapter 55,`

**M3. `edu-accessory-dwelling-lafayette`: "your primary residence" survived round 2.** Round 2 (M1) changed the STR row from "your" to "the host's" primary residence, because a tenant who lives there may hold the standard licence with the owner's permission (/3959: "Renters, with owner permission"). The ADU row's pointer to that entry still says "your".
- Old: `under the standard license only one home on the lot may be a short-term rental, and only one that is your primary residence.`
- New: `under the standard license only one home on the lot may be a short-term rental, and only one that is the host's primary residence.`

**M4. `edu-property-maintenance-code-lafayette`: 101.3.1.10's "a reasonable level of" was dropped.** The section sets standards for "a reasonable level of safety from fire and other hazards, and for a reasonable level of sanitary maintenance". The paraphrase made both unqualified, so it says more than the code.
- Old: `protection from the elements, safety from fire and other hazards and sanitary maintenance, and covers`
- New: `protection from the elements, a reasonable level of safety from fire and other hazards and of sanitary maintenance, and covers`

**M5. `edu-street-parking-trailers-lafayette`: 115-23 doesn't "replace" MTC 103(4).** It reads: "Subsections (3) and (4) of Section 103 of the Model Traffic Code are enacted to provide". By contrast, 115-22, 115-47 and 115-48 each say "repealed ... and reenacted".
- Old: `(section 115-23, replacing Model Traffic Code section 103(4); section 1-10)`
- New: `(section 115-23, which enacts Model Traffic Code section 103(4); section 1-10)`

**M6. Same row, notes: a claim about the unread code that round 2 removed from the body is still in the notes.** Round 2 (M5) dropped "those rules are in other chapters of the city's code" as unsupported. The notes still say "Junk vehicles on private property (Code Compliance page) are in other chapters, not readable (LEAD)." The LEAD citation line already words it correctly ("Named only on the city's Code Compliance page").
- notes, Old: `Junk vehicles on private property (Code Compliance page) are in other chapters, not readable (LEAD).`
- notes, New: `Junk vehicles on private property (Code Compliance page): the code provisions weren't found in what was read (LEAD).`

**Notes on every row.** The script replaces each row's `Round 3 (at most), rule 80 reads and the place spot-check pending.` with `Check round 3 (2026-12-10, check-lafayette-2026-12-10-r3.md): … Rule 80 reads and the place spot-check pending.` On rows with no finding the summary says "no change", with what was re-read. The exact text is in the script.

## Rows with no finding
- **`edu-lodging-tax-lafayette`:**
  - The row matches its pages: 3.87% (Rates); "Lodging Services**" taxable with the separate lodging return (/3861); the 2% "on lodging rentals of less than 30 days" (Rates); home-rule collection and the city's own taxability rules (/3861); MuniRevs with Lodger's Tax (/119); platform remittance and the tax account first (/3959).
  - "its tax rules are in chapter 110" rests on the Resources page's link title, so it claims nothing about chapter 110's content.
  - The furnished-stay course is Commerce City's VERIFIED course.
- **`edu-indoor-heat-lafayette`:** 602.3 and both exceptions match page 137, and the figures are rightly paraphrased (the text layer prints "o" for the degree sign). The heat flag is above.
- **`edu-weeds-lafayette`:**
  - 302.4 matches, with its definition and the cultivated flowers and gardens exception, plus 114 prosecution and chapter 70 abatement.
  - The Code Compliance summary is attributed.
  - 31-15-401(1)(c) is stated with its notice condition, and the home-rule point is "for the courts".
- **`edu-sidewalk-snow-lafayette`:**
  - Both pages' wording is quoted and attributed.
  - Ice, driveways, the HOA tracts and the cluster-mailbox points rest on the FAQ and /222.
  - The owner-duty sentence and Thornton's paragraph stand.
- **`edu-solid-fuel-high-pollution-days-lafayette`:**
  - 30-5-1 to 30-5-5 on the text layer and page 24: the only markup is "administrator" struck and "manager" underlined in 30-5-2(b).
  - 30-5-5 is a definite penalty, so 1-10 doesn't reach it.
- **`edu-accessory-dwelling-lafayette`, beyond M3:** all upheld on the page images:
  - Table 26-A: AG, DR and P "*" struck with "P" added; B1 and C1 "*" with "; #" added and the new # key; RSR "*"; M1 "*".
  - 26-14-19(b)(1): old e. to g. and i. struck, "eh." made e., new f. (Historic Preservation Commission).
  - (2)e. and f. added; (3) struck.
  - 26-20-2(a): the one-space rule, with the 750-square-foot rows struck.
  - Section 9's pointer to 1-10.
- **`edu-property-maintenance-code-lafayette`, beyond M4:** 104.4, 104.4.1, 114.1-114.4.1 (round 1's "In addition" is right), 116.1, 116.1.1, 116.1.2, 112.3, 304.14 with its exception, and 114.4's narrower "after due notice" wording.
- **STR row, beyond M1 and M2:**
  - The definitions (/3959; IBC 202, "in much the same way").
  - The proof list, the signed letter, the safety list (/3959; 508.6.1) and inspection before occupancy (508.6).
  - "only one rental per lot; no dual rental" (the /3959 standard column).
  - The ADU primary-residence sentence (Listens).
  - The operating list (Listens and /3959).
  - The festival bullet, against paragraphs 2, 3, 5(b), 6, 7 and 8 of Resolution 2026-25.
- **Parking row, beyond M5 and M6:** 115-47(1), (4), (5), (6)(b), (c), (g), (h), 115-48 and round 2's 115-21 proviso are stated correctly. "Street or roadway" for (1)'s "highway or roadway" is fine: the Model Traffic Code treats street and highway alike.

## Rule 80 reads (Claude Code, before VERIFIED)
These are the passages edited after the last check, each with the source to read it against:
1. **STR title and "Running one" last sentence (round 2), and the title and first bullet heading (M1, this round):** `txt/p3959-str-licenses.txt`, its comparison table ("Who can apply", "Eligible properties") and the "Several requirements remain unchanged for both licenses" list; `txt/lafayette-listens-str.txt`, "Primary Residence: ... the operator's primary residence".
2. **STR "section 26-14-22 and chapter 55" (M2):** `txt/res-R-26-25.txt`, paragraphs 4 and 5.
3. **Snow FAQ sentence (round 2):** `txt/p599-snow-faq.txt`, the answer that begins "Residents' responsibilities are outlined in the City Code 70-18".
4. **Parking: 115-21's state highway proviso (round 2) and "which enacts Model Traffic Code section 103(4)" (M5):** `txt/ord-Ordinance-No-09-Series-2025.txt`, Sec. 115-21 and Sec. 115-23 (page 1 of the ordinance).
5. **Solid fuel "where the home can qualify" (round 2):** `txt/ord-Ordinance-No-12-Series-of-2026.txt`, 30-5-1 ("Sole source of heat") and 30-5-3(a), (b); page image 24.
6. **Property maintenance code, C.R.S. 13-10-113 line (round 2):** `~/local-corpus-build/CO/_state/statutes/crs2026-title-13.txt`, 13-10-113(1)(a), (b).
7. **Property maintenance code, "a reasonable level of" (M4):** `txt/building-code-2026.txt`, 101.3.1.10 (printed page 6).
8. **ADU "the host's primary residence" (M3):** `txt/p3959-str-licenses.txt` (table: "Renters, with owner permission"; "only one rental per lot; no dual rental").
9. **Parking notes (M6):** notes only. Check against `txt/p112-code-compliance.txt` ("Illegally parked vehicles/trailers/junk vehicles on private property").

## Recommendation on status
- **Can be VERIFIED after the rule 80 reads (7 rows):** `edu-lodging-tax-lafayette`, `edu-accessory-dwelling-lafayette`, `edu-property-maintenance-code-lafayette`, `edu-indoor-heat-lafayette`, `edu-weeds-lafayette`, `edu-solid-fuel-high-pollution-days-lafayette`, `edu-street-parking-trailers-lafayette`.
  - Each rests on official text (ordinances, the adopted building code, the C.R.S.) or on the city's own rate statements with a cautious course, and states nothing about the unread code beyond pointers.
  - Their 20 READ citation lines can be VERIFIED; their 5 LEAD lines stay open.
  - Needs-taylor item 40 names the lodging tax row among those that depend on the code. Rounds 1 and 3 both find it can close as Commerce City's did, so item 40's "Depends on it" line can drop it at wrap-up.
- **Stay NEEDS_REVIEW until the Municode chapters are read (needs-taylor item 40):**
  - `edu-short-term-rental-lafayette`: its operating rules rest on the city's summary pages. 26-14-22 and chapter 55 are unread, and which rules the festival licence escapes can't be known without them.
  - `edu-sidewalk-snow-lafayette`: the two city pages paraphrase 70-18, differently. This follows Parker's precedent.
  - Their 6 READ lines stay NEEDS_REVIEW with them (4 on the STR row, 2 on the snow row), and their 2 LEAD lines stay open.
- **Place spot-check (about five high-stakes rules):** suggested set: 602.3 (heat), 304.14 (screens), 30-5-3 (exemption and sworn statement), 115-47(4) and (6)(b) (trailers, for-sale), and Resolution 2026-25 paragraphs 3 and 8 (expiry).

## Leads (no row; for the next pass with code text)
- **26-14-22(1), (3), (4), (9):** whether the primary-residence rule is one the festival licence escapes. If it is, the STR title can say so; if not, the festival bullet needs the residence rule.
- **115-47(6)(a)** and a tenant selling a car at the rental (round 2's lead) still stands.
- **13-10-113(1.5):** a court not of record may fine no more than $300. Every row that states the $2,650 limit assumes Lafayette's municipal court is a court of record, which is the same assumption the VERIFIED rows elsewhere make. Whether it is can be read in the city's code (chapter 2 or the municipal court chapter) or charter.
- Round 1's and round 2's other leads stand: the business licence (110-37), the Phase II route under 30-5-3, IRC R309 exception 3, the /3959 exclusion of event rentals, and Ord. No. 25, Series 2025 (the saved file is No. 24).
