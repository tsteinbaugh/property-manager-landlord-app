# Centennial (GEOID 0812815, home rule): whole-code search findings, 2026-12-05

Claude Code, 2026-12-05. Search table: `centennial-whole-code-search-2026-12-05.csv`. Rows drafted from this file are in `local-clauses-CO.csv` (14 rows, NEEDS_REVIEW, inactive, jurisdiction 0812815) with 48 lines in `citations-local-CO.csv`.

## Method

- **Source:** Municode publication PDF of the Home Rule Charter and Code of the City of Centennial, saved through Taylor's Chrome 2026-12-04 (`~/local-corpus-build/CO/centennial/code-2026-12-03/municipal-code.pdf`, 1,502 pages, SHA-256 f5f7fdb31be4edc55ed12703b3518486eea0daf2d90e043429f3542a6ff73f5f; `sha256sum -c MANIFEST.sha256` OK). Page 1: "SUPPLEMENT NO. 26 November 2026 ... through: Ordinance No. 2026-O-13, enacted August 8, 2026." Chapters 1-18 with the Land Development Code as Chapter 12 (effective September 18, 2011, as amended), plus the code comparison and disposition tables and the indexes.
- **Text layer:** `tools/garble.py` flagged 15 pages; only pp. 23 and 25 are garbled (a font shift), and both are old supplement instruction sheets, not code text. Pages with under 20 words were OCR'd at 300 dpi (`tools/ocr.sh`, `derived/ocr-image-pages.txt`): blank backs, Municode logos, figures 12-3-202B and 12-6-706A, and the Appendix H/J maps. No code text was missing from the text layer.
- **Text forms searched:** the layout text, a reading-order text, its hyphen-joined form, a two-column split joined form (`derived/columns-joined.txt`) and the OCR text. The Land Development Code pages are single-column and were read in the per-page layout text.
- **Search:** all 16 subjects in `subjects-CO.csv` over the five forms; control `zzqqxx` 0 in every form; own-text positive found ("Short-term rental", Article 6-9; "Renter or Lessee means the party contracting to rent the short-term rental", 6-9-20). Every subject's known positive matched its own pattern.
- **Hits read in a rental context:** every hit for rent control (0), rental licensing, short-term rental, occupancy and zoning, housing code, pests and health, animals, discrimination, fees and taxes, building and energy and "other"; nuisance, property upkeep, parking, tenant protection and smoking hits read by section (`derived/pagemap-subjects.txt` maps each hit to its page and running-head section). "landlord" appears only in the sign program (12-6-601).
- **City site (centennialco.gov):** 6 plain curl requests 2026-12-05, 5 s apart, no retry, default user agent; all HTTP 200, no 403, bot page or timeout (`~/local-corpus-build/CO/centennial/site-2026-12-05/REQUESTS.txt`, `SOURCES.txt`, `MANIFEST.sha256`): the sitemap, the Building Division page, the ordinances page, the 2024 Centennial Property Maintenance Code PDF, the Legal Notices page and Ordinance No. 2026-O-20. Nothing was fetched from Municode.
- **Quote check:** the 20 quoted passages in the 14 bodies machine-checked against the column-joined text and the property maintenance code text (0 missing after one fix; a planted negative not found).

## General penalty and enforcement

- **Offense classes (2-3-20):** a major offense is one the provision calls major or that allows jail up to 364 days; a minor offense is one punishable by fine with no reference to jail, and "A minor offense shall constitute a civil matter and not a criminal violation"; any Chapter 8 (traffic) violation is a traffic infraction.
- **General penalty (1-4-10, Ord. 2021-O-01):** (a) major offense: up to $2,650, up to 364 days, or both, "except as may be otherwise imposed within the context of a specific section, subsection or chapter"; (b) minor offense or civil infraction: a civil penalty or fine up to $2,650 plus costs, damages and expenses, and the judge may order abatement; (c) each day a separate offense. Chapter 10 offenses are minor unless otherwise indicated (10-1-20). The land development code's violations are minor offenses unless otherwise specified (12-15-201(A)).
- **Administrative citations (2-9, Ord. 2018-O-18):** only for Chapter 7 Articles 1-6 (nuisances, storage containers, dumpsters, weeds), Chapter 12 (the LDC) and Chapter 18 (building codes); a notice and demand with at least 7 days first; $150, $300, $500 within 12 months (2-9-110); $50 late fee; appeal to a hearing officer.
- **Abatement (2-3-640 to 2-3-720):** court abatement orders, emergency summary abatement, costs including staff time, a lien certified to the County Treasurer with 10 percent for collection.
- **Each row states its own title's penalty.** No row states jail except the business registration row, which gives both classes and leaves the choice to the courts (6-1-160 points to 1-4-10 without naming a class). The short-term rental article states only administrative penalties and "any other legal action available" (6-9-90(d)); no court penalty is stated.

## What the code does not have

- No rent control (0 hits), no long-term rental license, registration or inspection program, no landlord-tenant ordinance (security deposits, notices, relocation, source of income, just cause), no housing or fair housing ordinance of its own (the discrimination hits are cable franchise terms and the LDC's reasonable accommodation procedure, 12-14-805, 12-14-901), no sex offender residency rule, no towing rule for private property (only tow-away zones, 8-1-110), no city trash service or trash fee, no lodging tax, no radon, lead or mold rule, no interior housing standards (the property maintenance code is exterior only).

## Topic groups

| Subject | Result |
|---|---|
| rent-control | 0 hits; the price gouging article (10-4) covers "housing" during a local disaster emergency (row) |
| rental-licensing | business registration (6-1, row); contractor licensing (6-3, no row) |
| short-term-rental | Article 6-9 (row); lodging sales tax (row); Commercial Lodging License 6-11 excludes licensed STRs (no row) |
| occupancy-zoning | family definition (12-16-201, up to five unrelated persons) not used as an occupancy cap; group homes (12-2-402, operators); no row |
| housing-code | 2024 Centennial Property Maintenance Code, exterior only (row); IBC/IRC/IFC/IEBC 2021 adopted with amendments (no existing-dwelling alarm rule beyond the model codes; no row) |
| pests-health | rodent harborage (CPMC 302.4, in the CPMC row); wildlife feeding (7-2-50, in the nuisance row) |
| nuisance-crime | nuisances, noise, graffiti (row); gang-related nuisances (10-8-40, not detailed) |
| property-upkeep | weeds (row), trash containers (row), sidewalk snow (row), storage containers and dumpsters (nuisance row) |
| animals | animal limits, pet fancier's permit, dog license, waste (row) |
| parking-towing | junk vehicles, RVs and trailers, 14-day limit, commercial vehicles, multifamily lots, permit districts (row) |
| discrimination | nothing for housing (see above) |
| tenant-protection | nothing for tenants beyond the nuisance "owner may include a tenant" definition (7-1-20) |
| fees-taxes | sales tax on lodging under 30 days (row); Ord. 2026-O-21 sales and use tax increase tabled |
| smoking-cannabis | smoking in multi-unit common areas (row); home grow and natural medicine (row) |
| building-energy | building codes (no row); noise-sensitive construction (18-15, builders; no row) |
| other | ADU (row); illicit discharge (13-1, a general ban on discharges to the storm drains that binds everyone; no row); firearms, fireworks (no row) |

## Real rules found (rows)

A. **Owner duties a landlord can't hand off:** `edu-property-maintenance-code-centennial` (owner answers for the exterior and for an occupant's failure; leasing under an order needs a notarized acceptance; no shutting off services); `edu-nuisance-centennial`; `edu-weeds-centennial`; `edu-trash-containers-centennial`; `edu-sidewalk-snow-centennial` (non-residential use only, which includes multifamily).

B. **Rules a lease should match:** `edu-short-term-rental-centennial` (owner-only license); `edu-pet-limits-centennial`; `edu-vehicles-parking-centennial`; `edu-smoking-public-places-centennial`; `edu-home-grow-centennial`; `edu-accessory-dwelling-centennial` (registration and neighbor notice where the owner lives elsewhere).

C. **Money and registration:** `edu-lodging-tax-centennial`; `edu-business-registration-centennial` (reach to long-term landlords for the courts, cautious course: register); `edu-emergency-price-gouging-centennial` (reach to rent and C.R.S. 38-12-301 for the courts).

**Conflicts with state law (drafting calls, each in its row):** nuisance notice to one responsible party against C.R.S. 31-15-401(1)(c) (nuisance, weeds, trash rows: for the courts, act on any notice at once); the ADU half-footprint size cap against C.R.S. 29-35-402(18)(b) and 29-35-403(3)(c), and the parking table against 29-35-403(2)(a), (3)(a), (3)(b) (for the courts; follow the city unless it approves otherwise in writing); the price gouging article against C.R.S. 38-12-301 (for the courts). The city's 30-plant residence cap is above the state's 12-plant limit; the row says the lower count is the cautious limit.

**Stale or odd references (notes only):** 6-5-510(a)(2)'s "Section 14-10" (for 1-4-10); 6-9-80(b)'s "Section 6-990" and 6-9-90(b)'s "Section 6-9100" (print run-ons); 7-7-170 has two subsections lettered (h); 10-6-20(a)(16) "multipleunit".

**Proposed "Exception due to local rule" flag:** none. No Centennial rule makes a state silence sentence hard to mesh.

## Open

- Ordinances after 2026-O-13: the Legal Notices page lists 2026-O-17 to 2026-O-24; 2026-O-20 (animal code, passed December 1, 2026) read and noted in the pet row; 2026-O-17 (boards), -18 and -19 (rezonings), -21 (sales tax increase, tabled), -22 and -23 (rezonings, hearing December 8, 2026), -24 (residential speed limits) by title only; 2026-O-14 to -O-16 are not on the page. Lead: Municode's adopted-not-yet-codified list in Chrome.
- The right-of-way regulations adopted by reference in Article 11-6 (sidewalk repair duties, if any) not read.
- Whether Centennial is in a metropolitan planning organization (DRCOG) not read in an official source (ADU row says "appears to be").
- Table 12-5-202A's ADU parking figure is stated by reference only.
