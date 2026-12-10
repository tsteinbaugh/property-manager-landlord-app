# Montrose County (unincorporated, GEOID 08085): independent check, round 2 (SOP rule 80)

Checked 2026-12-10 by a fresh agent, from the saved corpus only (`~/local-corpus-build/CO/montrose-county/`, `~/local-corpus-build/CO/_state/statutes/`); no web fetches. Read-only on the repo apart from this report. Status and last_checked left alone. Library read through `library.py join`.

## Counts
- Rows checked: 10 (all `-montrose-county`, LANDLORD_EDUCATION, ADDS, NEEDS_REVIEW, inactive), whole unit, not only round 1's edits. Citation lines checked: 36 (34 READ, 2 LEAD).
- Findings: **0 serious, 8 minor** (6 in landlord-facing text, 1 in citation lines, 1 in the log's record only).
- Round 1's edits: all 19 field edits and 11 citation edits are in the live files word for word (`git show e562e45` against the current rows), and each is right against the source.
- SHA-256: 63 of 63 files in `SOURCES.txt` match `raw/`; none missing, none extra.
- Quotes and figures: the 3 body quotes (household, "one occupant or living unit", septic 11.2) found; 41 figures and phrases confirmed in the saved text (among them 30 consecutive days, 5.7 sq ft, 10 sq ft sign, 500 feet, three years, three complaints in a calendar year, one year, 10:30/11:30 p.m., 1,100 sf, 12 + 6 months, 90 and 180 days, 35 acres, 21/14/90 days, 5% and 10%, $1,000, 10 feet, 24 months, 25 days, three days, 100 yards, two business days, 48 hours, 30 days, 10 days, four years, 12 plants, April 5, 2010, $100/$250/$500 within sixty days, $10, 10 calendar days, $100, one year). 20 planted near misses (e.g. "and another person", "jointly responsible", "one occupant or one living unit", "five (5) years", "less than 90 consecutive days", "5.0 square feet", "1,200 sf", "three businesses days", "seventy-two (72) hours", "six (6) marijuana plants", "eighteen (18) month", "within ninety days", "fine of $500") all absent.
- Page image read: fire ban ordinance p. 1 (2.1's punctuation is as printed; see m6).
- Statutes read in the 2026 C.R.S.: 30-28-124(1)(a), (b)(II), (d), (f), (2)(a)-(c); 30-28-124.5 "(Repealed)"; 30-28-201(1); 30-28-209(1)(a), (b)(II), (d), (f), (2)(a)-(c), (3)(a); 38-12-503(2)(b), (3)(e)(I); 25-10-113(1), (2); 29-20-111(3), (4); 29-35-402(21); 18-18-406(3)(a)(II); 30-15-402(1), (2)(a); 30-15-102(2); 18-1.3-501(1)(a.5) table; Regulation 43 section 43.6.A.2.j.

## Confirmed without change
- **Penalty paragraph** (STR, ADU, RV): VII.A.5, VII.C.3-4 (certified mail, owner of record and property address, 10 calendar days to show error, comply or ask for more time), VII.C.5.a, b, d, e, c(1) ($100, each day of illegal use), c(2) (points to repealed 30-28-124.5) and 30-28-124 as amended all match; identical to the VERIFIED Garfield/Pueblo wording.
- **STR:** VIII definition, III.A.9.a-e read whole; use tables (STR "R" in A, R, R-MHP, B, C, I; none in R-MF); II.C.2-3.a supports round 1's R-MF sentence. No research notes in title or body.
- **ADU:** III.C.2.a(1)-(8), Table T-III.1 and its footnote, VIII definition; no owner-occupancy text (searched "owner occup", "occupied by the owner", "reside on"); 43.6.A.2.j(2) and OWTS 3.A.1 match; 29-35-402(21)(b) and the Redvale hedge are right.
- **Household:** definitions quoted exactly; no Family or Living Unit definition; "Boarding" in no use table (lodging tables list only Hotel/Motel), so II.C.3's route is open for it; courts point and cautious course stand; 29-20-111 matches.
- **Rubbish:** Ordinance 2023-01 read whole; every statement matches (sections 3-13).
- **IPMC:** Resolution 28-2023 read whole (adoption, effective June 27, 2023, Scope, most restrictive, dangerous buildings, section 1's fire/electrical/plumbing sentence, section 10); no IPMC amendments; the 30-28-209 and 38-12-503 paragraphs match.
- **Septic:** 2.C.1, 3.A.1, 4.A.1, 4.B.1, 10.A, 10.B, 11.1-11.3 read; 11.2 quoted exactly; Appendix A as round 1 read it. Two small gaps, m4.
- **Home grow:** Ordinance 2017-01 read whole (II(8), 3.1, 4.1-4.3, 5.1-5.4); 18-18-406(3)(a)(II) and 30-15-402(1) match.
- **Dogs:** sections 1-11 read; round 1's vicious-dog sentence matches 2.20, 2.21 and 6.3; figures match. Gaps in barking, m5.
- **Fire bans:** sections 1-4, 7 read; round 1's 2.2 engine sentence matches. See m6.
- **Parents and topics:** all nine parents exist (VERIFIED, active) with matching topics; the fire row's topic `fire-safety-grilling` under `edu-fire-code-standard-co` follows the VERIFIED La Plata and Boulder rows. The library sentences match `no-sublet-assign` and `tenant-maintenance`. Every row only ADDS; no flag needed.

## Findings (all minor)

**m1. `edu-short-term-rental-montrose-county`, bodyText: the appeal drops its limit.** III.A.9.e: appeals "shall only be for the purpose of determining whether the Planning and Development Department has misread, misinterpreted, or misapplied a provision ..., not for the relief from a standard or requirement itself."
- Old: `A department decision can be appealed in writing to the Board of County Commissioners (section III.A.9.d, e).`
- New: `A department decision can be appealed in writing to the Board of County Commissioners, but only on whether the department misread or misapplied the short-term rental rules, not for relief from a standard (section III.A.9.d, e).`

**m2. `edu-accessory-dwelling-montrose-county`, title: "One" understates Table T-III.1,** which allows more than one ADU on General Agricultural lots of 20 acres or more (the body says so).
- Old: `One Accessory Dwelling Unit, Never Sold Apart From the Main Home; Not With a Duplex or Apartments`
- New: `One Accessory Dwelling Unit (More on Large Agricultural Lots), Never Sold Apart From the Main Home; Not With a Duplex or Apartments`

**m3. `edu-rvs-temporary-occupancy-montrose-county`, title and bodyText: "None of these is a tenancy" says more than the text.** Only III.B.2.b(6)(b) is limited to "guests of a property owner"; (a) (vacant property during construction) and (c) (35+ acres in A, 180 days a year) don't say who may occupy the RV. The El Paso and Larimer rows rested on text that does say it (Larimer: "cannot be rented"; El Paso: "for the owner"). Same cautious course, stated as a question for the courts.
- Title old: `An RV or Tiny Home Can't Be Rented Out as a Home: Short Stays for Guests, While Building, or on Large Agricultural Lots`
- Title new: `Living in an RV or Tiny Home Only for Limited Stays: Guests, While Building, or on Large Agricultural Lots`
- Body old: `None of these is a tenancy, so the cautious course is not to rent an RV or tiny home parked on a lot to a tenant as a home. Whether a guest who pays is still a guest is for the courts.`
- Body new: `Each is limited in time, and the regulations don't say whether an RV occupied while a home is built or on a large agricultural lot may be rented to a tenant, or whether a guest who pays is still a guest; those questions are for the courts, so the cautious course is not to rent an RV or tiny home parked on a lot to a tenant as a home.`

**m4. `edu-septic-montrose-county`, bodyText: two qualifiers dropped.** 10.A.2: "Application for a permit, if required"; 10.B.1: the order takes effect only after notice of at least 48 hours, "at which the owner and occupant may be present with counsel, and be heard" (Garfield's VERIFIED row keeps its hearing).
- Old: `the owner or occupant must apply for a permit within two business days, and the permit sets`
- New: `the owner or occupant must apply for any permit needed within two business days, and the permit sets`
- Old: `- **Cease and desist.** After at least 48 hours' written notice to the owner or occupant, the county may order`
- New: `- **Cease and desist.** After at least 48 hours' written notice to the owner or occupant, who may be heard, with a lawyer, before the order takes effect, the county may order`

**m5. `edu-dogs-cats-montrose-county`, bodyText: the barking bullet drops its exceptions, defense and repeat rule; the vicious-dog bullet drops 2.20's exclusions.** 8.2 (a warning only if none in the past year), 8.5 (a complaint within a year of a citation brings a citation without warning; each day a separate violation), 8.7 (working, hunting, police and training dogs; licensed kennels, boarding and training facilities, veterinary offices), 8.8 (complainant provoked the dog); 2.20 (police dogs on duty; livestock protection or working dogs).
- Old: `assaulting another person or animal. Anyone who knows a dog has bitten`
- New: `assaulting another person or animal. A police dog on duty isn't vicious, nor is a livestock protection or working dog for protecting or working livestock. Anyone who knows a dog has bitten`
- Old: `After a complaint, an animal control officer gives a warning,`
- New: `After a complaint, if no warning or citation was issued in the past year, an animal control officer gives a warning,`
- Old: `or one where there is just one occupied home within 100 yards (section 8).`
- New: `or one where there is just one occupied home within 100 yards; a complaint within a year after a citation can bring another citation without a warning, each day complained of a separate violation. Dogs working livestock, hunting, assisting police or in training for those, and licensed kennels, boarding and training facilities and veterinary offices are excepted, and it is a defense that the complainant provoked the dog (section 8).`

**m6. `edu-fire-bans-montrose-county`, bodyText: a reading of garbled text is stated as the rule.** 2.1 reads, on the page image as in the text layer, "including camp and cooking fires; except smoking, except within an enclosed vehicle ...; or welding, or operating an acetylene or other torch with open flame." Round 1 agreed with the drafter's reading (section 7 asks for the reading that reduces wildfire danger), and so do I, but "except smoking" can also be read literally; that is for the courts. Keep the reading, say it is one, and give the cautious course.
- Old: `- **Open fires** are any exposed flame, including camp and cooking fires, welding and open-flame torches.`
- New: `- **Open fires** are any exposed flame, including camp and cooking fires.`
- Old: `The definition also reaches smoking, except inside an enclosed vehicle or building, at a developed recreation site, or while stopped in a spot at least three feet across that is cleared of anything flammable.`
- New: `The definition's punctuation is garbled; read to reduce the danger of wildfires, as the ordinance asks (section 7), it also reaches welding, open-flame torches and smoking, except smoking inside an enclosed vehicle or building, at a developed recreation site, or while stopped in a spot at least three feet across that is cleared of anything flammable. How a court would read it is for the courts, so the cautious course is to treat them as covered.`

**m7. Citation lines.** (a) The IPMC body cites C.R.S. 30-28-201(1), which has no citation line; read in the 2026 C.R.S. ("not embraced within the limits of any incorporated city or town"). Insert after the IPMC row's 30-28-209 line:
`edu-property-maintenance-code-montrose-county,LANDLORD_EDUCATION,08085,C.R.S. 30-28-201(1),READ,NEEDS_REVIEW,,2026-12-10,,Read at check round 2 (2026-12-10) in the 2026 C.R.S.: a county building code reaches only land not within an incorporated city or town.`
(b) Round 1 made the STR and ADU bodies cite II.C.2, 3; their zoning lines don't match:
- STR old: `use tables T-II.2 to T-II.14",READ` / new: `use tables T-II.2 to T-II.14, § II.C.2-3 (unlisted uses)",READ`
- ADU old: `use tables, § II.C.3",READ` / new: `use tables, § II.C.2-3",READ`

**m8. Log record only (no script change).** The drafting log and round 1 both say "36 lines (33 READ, 3 LEAD)"; the file has 34 READ and 2 LEAD (Resolutions 10-2026 and 22-2026 share one LEAD line). After m7: 37 lines, 35 READ, 2 LEAD. Say so in the round 2 log entry.

Each edited row's notes gain one "Check round 2 (2026-12-10): ..." sentence before the "Drafted 2026-12-09 ..." sentence (in the script).

## Apply script
`/tmp/claude-1000/s/073765674145/scratchpad/mc2/tools/apply-r2.py [--dry-run] [ROOT]` (ROOT defaults to the repo). It edits only named fields of 7 named rows (by id; 18 field edits: 9 in bodies, 2 titles, 7 notes) in `local-clauses-CO.csv` (LF), edits 2 citation lines and inserts 1 after a named line in `citations-local-CO.csv` (CRLF), byte-exact elsewhere, finding rows by id so other places' rows changing meanwhile don't matter. It refuses any edit whose old text isn't found exactly once in its record and field (or line), any change to status or last_checked, and an insert already present; it checks after each row that no other field changed. Tested on a scratch copy: all edits applied; only the 7 rows' named fields changed (compared field by field against the live file); line endings kept (citations 2,211 CRLF lines before, 2,212 after; local clauses LF only); `check-local.py` OK; a second run refuses (old text gone). A dry run against the live files applies cleanly.

## Leads (no row change proposed)
- Whether the county's 1% and 0.75% sales taxes reach stays under 30 days (STR row mentions no tax; carried from round 1).
- Fire ban 3.6 (the Sheriff may exempt an inspected fire from a ban) and 3.7 (a Sheriff's ban must be ratified or repealed at the Board's next regular meeting): optional additions.
- Resolutions 10-2026 and 22-2026 (titles only, LEAD); the 2018 IPMC base text.
- The household row cites only II.C.3 for the Director's route; II.C.2 is the prohibition (cosmetic, left).
