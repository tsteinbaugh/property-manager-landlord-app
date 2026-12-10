# [Local law] Lafayette (city, Boulder County, GEOID 0841835): independent check, round 2 (2026-12-10)

Checker: a fresh agent that drafted none of the rows and did not run round 1. Read only from disk: nothing fetched, no Chrome, no git writes, no repo CSV, log or corpus file edited. Status and last_checked left alone.

## What was read
- `docs/local-law.md`; the 9 rows whose id ends `-lafayette` in `local-clauses-CO.csv` and their 32 lines in `citations-local-CO.csv`; the log sections "Lafayette: drafting (2026-12-10)" and "Lafayette: round 1 applied (2026-12-10)"; `check-lafayette-2026-12-10-r1.md`; round 1's commit (d26e87f: only the 9 Lafayette rows and one appended citation line changed); `needs-taylor.md` item 40.
- Corpus `~/local-corpus-build/CO/lafayette/`, read whole: the STR licence page (/3959), the Lafayette Listens STR page, Resolution No. 2026-25, the Rates, Imposition and Business Tax & License Overview pages, Code Compliance (/112, identical to /291), Snow and Ice Control (/222) and its FAQ (/599), Ordinance No. 10, Series 2025, Ordinance No. 12, Series 2026 (30-2-1(b)(11), art. V, section 3's 1-10, section 8), Ordinance No. 9, Series 2025 (115-21 to 115-23, 115-47 to 115-49), and the 2026 Building Code at 101.3.1.10, 104.4, 104.4.1, 112.3, 114.1-114.4.1, 115, 116.1-116.5, IBC 202, 508.6, 508.6.1, IRC R309.1/R309.2, IPMC 302.4, 304.14, 602.3, 602.4.
- Page images read myself: Ord. No. 10, Series 2025 pages 2, 3, 4, 5 (Table 26-A, 26-20-2(a), 26-14-19(b)); Ord. No. 12, Series 2026 pages 24, 25 (art. V).
- Saved 2026 C.R.S.: 13-10-113(1); 31-15-401(1)(c), (d).
- Parent rows from `library.py join` (scratchpad): `no-sublet-assign`, `edu-rent-tax-co`, `edu-accessory-dwelling-unit-co`, `edu-habitability-operational-duties-co`, `edu-heating-duty-co`, `landscaping-irrigation`, `snow-removal`, `parking-vehicle-rules`, `edu-no-single-family-zone-lease-limit-rule-co`: all exist, CO-tagged, VERIFIED, topic_keys match.
- For consistency: Thornton's VERIFIED snow row (its closing paragraph), Parker's VERIFIED STR row and its NEEDS_REVIEW snow row, Commerce City's VERIFIED heat, snow and lodging rows.

## Counts
- **SHA-256:** all 140 raw files match MANIFEST.sha256 (`sha256sum -c` from `raw/`, 140 OK, 0 failed) and the 140 hashes in SOURCES.txt (0 failed).
- **Quotes:** 31 double-quoted passages in the 9 bodies, all found in the cited source (curly quotes, dashes, whitespace and case normalized).
- **Near-miss negatives (13), all absent:** "plant growth in excess of 18 inches", "for periods of less than 90 days", "between the hours of 8:00 p.m. and 6:00 a.m.", "Renters, without owner permission", "lodging rentals of less than 31 days", "within 48 hours of the last measurable snow", "exceeds ten (10) feet", "not less than ten dollars", "minimum temperature of 70", "from October 1 to June 1", "shall not exceed eight hundred", "allow four (4) hours", "minimum 18 mesh".
- **Figures re-read against the source:** 30 days, $200, two years, $100, October 6, 2026, January 11 to February 8, 2027, June 1, 2027, two per bedroom plus two, 1 1/2 square feet, 3.87% and 2%, 750 square feet, 10 and 6 feet, May 20, 2025, August 1, 2026, April 1 to November 30, 16 mesh, 68°F, 65°F, 45°F, 1°F, September 1 to June 1, 12 inches, one business day, 24 hours, three hours, 12 months, $25 to $300, 8:00 p.m. to 7:00 a.m., eight feet, 72 hours, $2,650.
- **Round 1 edits:** every "New" text in the round 1 report is in the live rows word for word, and every replaced "Old" text is gone. Each is correct against its source:
  - the solid fuel sworn statement (30-5-3(b) on the text layer and page 24) and its cautious course;
  - the STR tenant-applicant sentence and the festival bullet (resolution paragraphs 2, 3, 5(b), 6, 7, 8; the city page's table);
  - 304.14's exception;
  - 114.3's "In addition";
  - the snow owner-duty sentence and Thornton's paragraph (word for word);
  - the parking cautious course and its new citation line (10 fields, CRLF, READ, names a saved file that holds what it says).
- **Citation lines:** 32 lines, each 10 fields, CRLF (no bare LF in the file), 25 READ and 7 LEAD. Each READ line names a saved file that holds what it says; each LEAD line is an unsaved code section or ordinance.
- **Rows:** 20 fields each, LF (no CR in the file). Every row is `relation` ADDS with jurisdiction 0841835, and every parent exists.
- **rule_types** match the comparable VERIFIED rows: STR CONSTRAINED as Parker's; lodging REQUIRED/CONDITIONAL and heat CONDITIONAL/REQUIRED as Commerce City's; snow REQUIRED as Thornton's.
- **Process words:** a scan of titles and bodies (Municode, lead, saved, row, research, corpus, fetch, Claude, Taylor, checker, draft, verified, not read, unread, PDF, page image, text layer, shell, OCR, citation, round, row ids) found none. The only hits are "the library's ... clause", the wording the VERIFIED rows use.
- **`check-local.py`:** OK on a scratch copy before and after the apply script.

**Findings: 0 serious, 7 minor** (6 text edits in 4 rows, 1 citation line added). Apply script: `/tmp/claude-1000/s/073765674145/scratchpad/lf2/tools/apply-lafayette-r2.py`, with `--dry-run` and `--root`. It was tested on a scratch copy: 15 field edits (6 text edits plus 9 notes) and 1 citation line, only the named fields of the named rows changed, and `check-local.py` OK. A second run refuses, since the old texts are gone.

## Minor

**M1. `edu-short-term-rental-lafayette`, title: "Only Your Primary Residence".** The licence rule is the host's primary residence (the Listens page: "the operator's primary residence"). The row's body, since round 1, says a tenant who lives there may apply with your permission, and the festival licence's "Who can apply" is "Any person or organization (with owner permission)". So "Your" tells a landlord the wrong thing.
- title, Old: `Short-Term Rentals: Only Your Primary Residence, With a City License, and a Festival License for Event Windows`
- New: `Short-Term Rentals: Only the Host's Primary Residence, With a City License, and a Festival License for Event Windows`

**M2. Same row, "Running one" bullet: the residence sentence isn't scoped.** The city page lists the requirements that "remain unchanged for both licenses": occupancy, local responsible party, safety standards, signage and parking, trash, advertising, insurance. Primary residence isn't among them, and its table contrasts "Primary residence only" with "Any person or organization". The bullet's last sentence reads as binding every licence and every host.
- bodyText, Old: `The home must stay your primary residence (Short Term Rental Licenses page; Lafayette Listens page).`
- New: `Under the standard license, the home must stay the host's primary residence (Short Term Rental Licenses page; Lafayette Listens page).`

**M3. `edu-sidewalk-snow-lafayette`: the unread section's content is stated as the code's.** "section 70-18 of the city's code, which includes removing …" says what 70-18 contains. Only the FAQ says it ("Residents' responsibilities are outlined in the City Code 70-18 and include removal of all snow or ice from the sidewalks within 24 hours of the end of a storm"). 70-18 is LEAD.
- bodyText, Old: `Its snow FAQ points to section 70-18 of the city's code, which includes removing "all snow or ice from the sidewalks within 24 hours of the end of a storm" (City of Lafayette, FAQs - Snow & Ice Control).`
- New: `Its snow FAQ says the responsibilities set out in section 70-18 of the city's code include removing "all snow or ice from the sidewalks within 24 hours of the end of a storm" (City of Lafayette, FAQs - Snow & Ice Control).`
- The row stays NEEDS_REVIEW until 70-18 is read (round 1, M12), which I agree with.

**M4. `edu-street-parking-trailers-lafayette`: 115-21's exception dropped.** 115-21 adopts the 2024 Model Traffic Code "with the local amendments set forth in this article; provided, however, that such local amendments shall not apply to any street which is a state highway within the city". 115-47, which replaces section 1203, and 115-48, which replaces 1204(8), are local amendments. So the trailer hours, the motor home 72 hours and the for-sale rules as stated don't reach a state highway street.
- bodyText, Old: `reenacted by Ordinance No. 9, Series 2025). Its parking rules include`
- New: `reenacted by Ordinance No. 9, Series 2025); the local changes don't apply on any street that is a state highway (section 115-21). Its parking rules include`

**M5. Same row: a claim about the unread code.** "those rules are in other chapters of the city's code" is in no source read. It is also partly wrong: parking on private property without consent is 115-48, in this very chapter. The Code Compliance page only lists the violations.
- bodyText, Old: `among its common violations; those rules are in other chapters of the city's code.`
- New: `among its common violations.`

**M6. `edu-solid-fuel-high-pollution-days-lafayette`: the two cautious courses pull against each other.** Since round 1, the exemption bullet says "in a home with any other permanently installed heating system, don't count on an exemption" (30-5-1: such a home is never sole-source heated). The closing paragraph then tells every tenant to "apply for and renew the exemption each year". Most rentals have a furnace, so scope the second to homes that can qualify.
- bodyText, Old: `doesn't say whether one granted to you covers your tenant, so the cautious course is for the tenant who will use the device`
- New: `doesn't say whether one granted to you covers your tenant, so where the home can qualify, the cautious course is for the tenant who will use the device`
- Everything else in the row matches 30-5-1 to 30-5-5 on the text layer and pages 24 and 25. The only markup is "administrator" struck and "manager" underlined in 30-5-2(b). 30-5-5 is a definite penalty, so 1-10 doesn't apply.

**M7. `edu-property-maintenance-code-lafayette`: no citation line for C.R.S. 13-10-113.** The body states the $2,650 fine limit, adjusted each January 1. The ADU, weeds and parking rows each carry a READ line for it; this row's notes say it was read, but it has no line. 1-10 is covered by the Ord. No. 12, Series 2026 line. Added after the row's chapter 70 LEAD line (CRLF):
- `edu-property-maintenance-code-lafayette,LANDLORD_EDUCATION,0841835,C.R.S. 13-10-113(1),READ,NEEDS_REVIEW,,2026-12-10,,"Read 2026-12-10 in the saved 2026 C.R.S. (~/local-corpus-build/CO/_state/statutes/crs2026-title-13.txt): municipal court fines up to $2,650, adjusted for inflation each January 1."`

**Notes on every row.** The script replaces each row's `Rounds 2-3 (at most), rule 80 reads and the place spot-check pending.` with `Check round 2 (2026-12-10, check-lafayette-2026-12-10-r2.md): … Round 3 (at most), rule 80 reads and the place spot-check pending.` On the five rows with no finding, the summary reads "no change" (the ADU row adds that its page images were re-read). The exact text is in the script.

## Rows with no finding
- **`edu-lodging-tax-lafayette`:** 3.87%; the 2% on "lodging rentals of less than 30 days"; Lodging Services taxable on a separate return; home-rule collection on separate returns; MuniRevs with Lodger's Tax on the Business Tax & License Overview page; platform remittance. The furnished-stay cautious course is Commerce City's VERIFIED course.
- **`edu-accessory-dwelling-lafayette`, upheld on the page images:**
  - Table 26-A: AG, DR and P "*" struck with "P" added; B1 and C1 "* ; #" with the new key; RSR and M1 "*"; single-family in RSR S struck to "*".
  - 26-14-19(b): old (1)e. to g. and i. struck, "eh." made e., new f.; old e. and f. moved under (2), detached; (3) struck.
  - 26-20-2(a): the one-space rule added; the 750-square-foot rows struck.
  - The owner-occupancy sentence, section 9's pointer to 1-10, and 1-10(a)(1) and (c).
- **`edu-property-maintenance-code-lafayette`:** 101.3.1.10's three quotes, 104.4 and 104.4.1, 114.1 to 114.4.1 (the round 1 "In addition" wording is right), 116.1 to 116.1.2, 112.3, and 304.14 with its exception. It keeps 114.4's narrower "after due notice". The screens bullet leaves out 304.14's commercial food areas, which is fine for homes.
- **`edu-indoor-heat-lafayette`:** 602.3 and both exceptions match page 137. The figures are paraphrased because the text layer prints "o" for the degree sign.
  - **Heat flag:** the proposed "Exception due to local rule" on `edu-heating-duty-co` marks "Colorado sets no minimum indoor temperature, so if you want a temperature floor you have to put one in the lease." That sentence states silence. The flag text keeps the furnish-heat condition, and September 1 to June 1 covers the state's October to April window. It meets the flag rule.
- **`edu-weeds-lafayette`:**
  - 302.4, the definition with its cultivated flowers and gardens exception, and prosecution under 114 plus chapter 70 abatement.
  - The Code Compliance summary: one business day, the warning to the owner, contractor abatement with inspection fees, a summons to the owner and/or tenant.
  - C.R.S. 31-15-401(1)(c), with the home rule point left "for the courts" and a cautious course.
- **STR row, beyond M1 and M2:**
  - The definitions (city page; IBC 202, "in much the same way").
  - The proof-of-residence list, the signed letter and the safety list (page; 508.6.1).
  - The inspection before occupancy and at intervals (508.6).
  - The tax account first, the operating list (Listens and page), the festival bullet against Resolution No. 2026-25, and the pointer to 26-14-22 and chapter 55 (the resolution names both; the page cites 55-68(f)).
  - NEEDS_REVIEW until 26-14-22 and chapter 55 are read, as round 1 said.
- **Parking row, beyond M4 and M5:** 115-47(1), (4), (5), (6)(b), (c), (g), (h), 115-48 and 115-23(4) are stated correctly. The cautious course on for-sale displays stands.

## Leads (no row; for the next pass with code text)
- **115-47(6)(a)** ("No person shall park a vehicle upon private property belonging to another for the principal purpose of displaying such vehicle for sale") may reach a tenant selling a car at the rental. It supports the parking row's cautious course and could be named in it once a reader settles whether a leasehold is "belonging to another".
- **Festival licence and primary residence.** Which rules 26-14-22(1), (3), (4) and (9) hold, and so whether a landlord's non-residence home may carry a festival licence, can only be read in the code (item 40). The row now claims neither way.
- **The STR page's exclusion** (renting a home for meetings, banquets, parties, weddings and the like isn't a short-term rental) isn't stated. It is not a landlord point, but it is part of the definition if the row is ever reworded.
- Round 1's leads stand: the business licence (110-37), the Phase II route under 30-5-3, IRC R309 exception 3, and Ord. No. 25, Series 2025 (the saved file is No. 24).
