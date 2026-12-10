# [Local law] Summit County (unincorporated, 08117): independent check, round 2 (2026-12-10)

Checker: a fresh Claude Code agent, read-only on the repo apart from this report. Worked from the saved corpus (`~/local-corpus-build/CO/summit-county/`), the 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`), the DR 1003 transcript (`~/local-corpus-build/CO/county-lodging-2026-12-02/`), the joined library (`library.py join`) and the VERIFIED Eagle, La Plata, Garfield and Fremont County rows. Nothing fetched. Status and last_checked untouched.

## Counts

- Rows checked: 9 (all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS, 08117). Citation lines: 27 (24 READ, 3 LEAD), all 10 fields; citations file 2,344 lines, all CRLF; local-clauses 0 CR.
- SHA-256: all 851 `MANIFEST.sha256` entries verify; all 123 `SOURCES.txt` entries match `raw/` (123 files).
- Findings: **0 serious, 3 minor.** Rows with no finding: short-term rental, lodging tax, ADU (body), septic, unvented heaters, noxious weeds, outdoor fires.
- `check-local.py`: OK on the live files and on the scratch copy after the fixes.

## Round 1 edits: all correct, word for word

Field diff of commit cd977aa: only the 12 field edits and 3 citation lines round 1 listed changed.
- **Lodging tax reach:** Res. 2025-66 section 2 (OCR) reads "a short-term period, which is a period of less than thirty consecutive days", and the recitals name Blue River, Breckenridge, Dillon, Frisco, Keystone and Silverthorne as towns with their own lodging tax. The reworded cautious course is right: the county tax doesn't reach 30+ day stays, and the sales tax exemption (39-26-704(3)(a), (b), read) still turns on a written agreement.
- **ADU attribution:** the county's ADU page reads "All ADU's in Summit County are required to have a deed restriction, limiting them to occupancy by a Qualified Occupant (local worker) or a Relative of the Property owner"; the current covenant section 2 reads "Either the ADU or the primary residence shall be restricted". Matches.
- **Deed-restricted title and 11.D:** template Art. 4, section 11 ("should be inserted and customized"), 11.D "shall not be for a term of less than [30 days/3 months/6 months]"; sections 5 and 11 both fall in Article 4. Matches.
- **43.14.D:** D.3 "or the installation of a disinfection component"; D.4.a-c owner duties, 30 days. Matches.
- **IRC G2433:** "Log lighters are prohibited. Exception: Log lighters are allowed if listed as a component of EPA phase II or III appliances and approved by the Building Official." IFGC 603.1 has no exception. Matches.
- **Weeds:** the posted Chapter 11 PDF (revision table to Res. 12-48, 2012) and the 2022 plan's Enforcement section ("codified in the Land Use and Development Code, Chapter 11, Section 11-300"); 35-5.5-109(1)(a)-(c), (2)(a), (b), (5)(b), (c) read in the 2026 C.R.S. All match.

## Read against the source this round

- **Ordinance 20-C** (OCR, pp. 1-19 read whole): every figure and condition in the STR row matches. Ordinance 22 1.3(a), (b) (7 days). County STR Regulations ("no new Type II applications are being accepted at this time"), License Applications (Resort zone description) and Tax Information pages match.
- **Lodging:** county tax page (November 8, 2022; January 1, 2023 "regardless of when the reservation was made"; 6.375%; managers, Airbnb/VRBO/HomeAway); DR 1003 line 56 and DR 1485; C.R.S. 30-11-107.5(1), (2)(a), (2)(c); 39-26-102(11); 39-26-704(3).
- **ADU:** covenant sections 2-6; AAP covenant section 5; AAP guidelines' 2026 caps ($2,807/$3,008/$3,610 at 110% AMI, utilities listed); design manual (one per parcel; "cannot be rented for periods of less than 6-months"; owner may build an ADU and rent the main home); "Is an ADU right for me" (10 years); OWTS 43.6.A.2.j(2); C.R.S. 30-28-111(1).
- **Deed restrictions:** Guidelines (Adopted on June 23, 2026) Introduction, Arts. 3, 4.A, 4.C, 4.E, 4.G.1-5, 6.A, 6.D, 6.F, 6.G.1; template definitions 15, 17, Art. 4 sections 5.A-C, 11.D. Rent-control paragraph identical to Eagle's VERIFIED one apart from its last pointer.
- **Septic:** OWTS 43.2.D.1, 43.3 (major remodel), 43.4.B.7, 43.4.L.1-12, 43.4.M.1, 43.4.O.2, 4, 5, 8, 43.4.P, 43.4.Q.1-4, 43.14.A, D; C.R.S. 38-12-506 read.
- **Noise:** Ordinance 12 (OCR) read whole; figures match. See m1.
- **Heaters:** Res. 2026-45 pp. 1-2 (OCR) and Exhibit A sections 1-3, IBC 101.4.4, 2113.21 (definitions), IRC R102.6, R1004.4, R1005.11, G2425.8, G2432.4, G2433, G2445, IMC 903.3, IFGC 602.1, 602.4, 603.1, 621.
- **Weeds:** Chapter 11 PDF 11101.C, 11301-11306; plan; 35-5.5-104, 104.5, 109, 118.5 read.
- **Fire:** Res. 2026-21 pp. 1-2 (OCR); Summit Fire & EMS 113.4, P101.1 (scope: conditions not covered by other fire restrictions), P301.1, P301.2, P601.1, P801 in the text layer; **RWB page image p. 60 viewed**: conditions 6 and 7 and both exceptions as the row states. Ordinance 14 read whole; **its page-3 image viewed**: "READ, PASSED, AND ADOPTED ... THIS 21ST DAY OF JULY 2026" (the OCR prints "218").
- **Planted near misses** (alphanumeric-normalized search over `txt/`, `ocr/`, `derived/pages/`): 16 positives each found; 16 altered negatives ("no more than 25 bookings per year", "Lower Blue Basin: 500", "less than thirty-one consecutive days", "unvented gas log heaters is allowed", "within three business days after receiving notice", "at least six (6) consecutive months in duration and no short", "twelve consecutive (12) months as the sole residence", "equal to 80% AMI", "LOCATED AT LEAST 25 FEET", "Residential 60 db(A) 50 db(A)", "within 10 days of signing", "[60 days/3 months/6 months]", "Studio= $2,870", "DOES NOT HAVE A LONG-TERM RENTAL LICENSE") absent; "minimum period of 5 years" hit only the aquatic health code, not an ADU source.
- **Landlord text:** no research or process words, row ids or rule numbers in any title or body. Parents, topic keys, groups and rule_types match the VERIFIED rows on the same topics. No flag is called for (agreeing with the drafter and round 1).

## Findings (all minor)

**m1. Noise row drops the ordinance's exemption for property used for commercial business purposes (VI.b).** Section VI: "This Ordinance shall not apply to: ... b. Property used for: Manufacturing, industrial, or commercial business purposes". The row lists exemptions "among other things" but leaves out the one a landlord, especially one running a short-term rental, could think reaches a rental home. Whether it does is for the courts. Ordinance 20-C 7.2(c) points the cautious way: the noise ordinance "is enforced by the County Sheriff's Office for all properties located in unincorporated Summit County".
- bodyText old: "- **Exemptions.** The ordinance doesn't apply, among other things, to the sound made by animals, emergency vehicles, warning devices, snowmaking and grooming, permitted fireworks displays or activities under a county special use permit that addresses noise (section VI)."
- bodyText new: "- **Exemptions.** The ordinance doesn't apply, among other things, to property used for manufacturing, industrial or commercial business purposes, the sound made by animals, emergency vehicles, warning devices, snowmaking and grooming, permitted fireworks displays or activities under a county special use permit that addresses noise (section VI). Whether a rental home is property used for commercial business purposes is for the courts; the county's short-term rental ordinance has renters told about the noise ordinance, which it says the Sheriff's Office enforces for all properties in the unincorporated county, so the cautious course is to treat it as applying to your rental (Ordinance 20-C, section 7.2(c))."
- notes old: "(3) Ordinance 20-C 7.2(c), (e) for the STR link and barking."
- notes new: "(3) Ordinance 20-C 7.2(c), (e) for the STR link and barking; (4) VI.b's exemption for property used for manufacturing, industrial or commercial business purposes stated after check round 2, with whether a rental home is such property left to the courts and 20-C 7.2(c) (the noise ordinance 'is enforced by the County Sheriff's Office for all properties located in unincorporated Summit County') as the cautious course."
- Citation line 2337 already cites 20-C 7.2(c); no change.

**m2. Deed-restricted row: an ambiguous cite.** The Housing Helps sentence follows a template-covenant cite, so "(Article 4.G.5)" reads as the template's Article 4. 4.G.5 is the Housing Guidelines'.
- bodyText old: "through the Housing Authority, the county or its designee (Article 4.G.5)."
- bodyText new: "through the Housing Authority, the county or its designee (Housing Guidelines, Article 4.G.5)."

**m3. ADU row: two county pages its body cites are missing from its citation lines.** The body cites the "county Sales Tax page" (the property information map) and the "county Business Licenses page" ("Town of Keystone"); both are in the corpus and say so, but no ADU citation line names them.
- Citation line 2326, citation field old: "Summit County Accessory Dwelling Units page; information sheet ""Is an ADU right for me""; ADU Design Manual (September 2024), development standards"
- new: "Summit County Accessory Dwelling Units page; information sheet ""Is an ADU right for me""; ADU Design Manual (September 2024), development standards; Sales Tax page; Business Licenses page"

## Apply script

`/tmp/claude-1000/s/073765674145/scratchpad/sm2/tools/apply-summit-r2.py`. Usage: `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/sm2/tools/apply-summit-r2.py [--dry-run] lease-clause-library/local` (run from the repo root). It applies 3 field edits in 2 rows (by id) and 1 citation line. It refuses any unrecognized argument (`--help` included), any old text not found exactly once in its field and in the raw row, and any edit that would change another field. Tested on a scratch copy of the five `local/` files `check-local.py` reads:
- `--help` refused.
- `--dry-run` passed and left the file unchanged.
- The real run applied; `check-local.py` OK.
- A second run refuses (old text not found).
- Only the three named fields and line 2326 changed (597 rows, same order); local-clauses still 0 CR; citations 2,344 CRLF lines.

## Leads (no change proposed)

- **Heaters:** Res. 2026-45 also adopts the 1997 Uniform Code for the Abatement of Dangerous Buildings. It isn't a temperature rule, so the row's "not a temperature to keep" stands. Worth a look if a dangerous-buildings or habitability row is drafted.
- **Counts in the log:** the drafting log says 122 raw files; `raw/` and `SOURCES.txt` hold 123, all hashes matching. The log count is off by one; no row is affected.
- **Round 1's leads stand:** IFC 304.1.3 weeds in the fire row; Ordinance 14 section 2's lapse of an emergency ban; Keystone's GEOID and town sales tax; needs-taylor item 42 (LUDC on Municode).
