# Independent check, round 3 (SOP rule 80, last round): 8 Larimer County rows, 2026-12-05

Checker: a fresh agent. I drafted none of the rows and checked neither earlier round. I worked read-only: nothing fetched, no git, no CSV edits. I read each row whole against its sections before opening the round 1 and round 2 reports, then re-read round 2's three edits against the sources.

Sources, all from disk:
- `~/local-corpus-build/CO/larimer-county/txt/lc-land-use-code-effective-december-8-clean.txt`: 1.4.1, 1.9.3 (A to G), 1.9.4.A; 3.3.3.E (1 to 6) and F.1 (a to j); 3.3.5.A and 3.3.5.B (1, 2.a to hh); 3.4.5.A to E with Table 3-15; 3.5.3.D and F (1 to 6); 13.2.2.D (EV E-1S); 13.3.2 (use table procedures); Table 13-1 (accommodation rows); Table 13-4 (residential and accommodation rows); 13.6.1.C and D; 13.6.2.A and B.1, B.2.a to e with Table 13-6; 13.8.2.C.29; 13.8.3 Household; 20.2.2.A (1 to 12); 20.2.4.C.2, 5, 6; 20.3 Junk Vehicle. Tables 3-1 to 3-4 I took from the text and the two earlier rounds' page-image reads.
- `txt/1-2024-building-code-amendments-final0.txt`: IPMC 101.1 to 111.3, 201.3, 202, Chapters 3 to 8; IRC R202 (Cabin, Primary Heat Source, Short-Term Rental), R309.2, R310.2.2, R310.4, R311.2.1, R311.2.2, R311.5, R325.8, R334 (R334.1 to R334.3); IBC 907.2.11; IEBC 307.1, 308.1 with exceptions; Appendix BC (BC101.1, BC101.1.1, BC101.2).
- 2026 C.R.S.: 30-28-124(1)(a) to (f), (3)(a); 30-28-209(1)(a) to (f), (2)(a) to (c), (3)(a), (b)(I); 29-20-111(3); 29-35-402(21); 38-45-104(1) to (4). `_state/census/st08_co_place2020.txt`: Laporte and Red Feather Lakes are the county's only census designated places.

**Quote check.** My own script (`python3 -I`, the rows CSV and both county texts as arguments, whitespace and curly quotes normalized, line-break hyphens tolerated) pulled all 6 double-quoted passages from the eight bodies. All 6 were found. Three planted negatives were reported missing: "the accessory living area may be rented for any term", "cannot be rented for any purpose" and "at all times, even when the structure is occupied". A second script confirmed each old text below occurs exactly once in its row, in bodyText only. Neither replacement adds or changes a quoted passage.

**Citation check.** A script parsed every 08069 line of `citations-local-CO.csv`: 49 lines, each a valid 10-column CSV line, READ or LEAD. The file is CRLF throughout (1,642 of 1,642 line ends); keep it. A planted 9-field line was caught. Every section the bodies cite is covered by a line or a range. The two LEAD lines stand: the enforcement ordinance (3.3.5.B.2.m) isn't published, and no statement rests on the adopting resolution. No fix needs a new citation line.

**Across the rows.** The zoning penalty paragraph matches LUC 1.9.3.A, F and 1.9.4.A and 30-28-124(1)(a), (b)(II), (d), (f), (2)(c), (3)(a). The building paragraph matches 30-28-209(1)(a), (b)(II), (d), (f), (2)(c), (3)(a). That includes the day count tied to erection, construction, reconstruction or alteration, the $1,000 civil infraction and the code-in-effect proviso. Each row's opening on unincorporated scope rests on LUC 1.4.1 or 30-28-201(1). No row says a state row is untrue. The open questions are each "for the courts" with a safe course: separate room leases; the Estes Valley eight-person cap under 29-20-111(3); and the existing-building proviso for the property maintenance code. No row sends the landlord to the county with questions. A scan of titles and bodies found no process or research words.

**Result: 0 serious, 2 minor, no citation edits.**

**Round 2's edits, rechecked:**
- Short-term rentals under Table 13-4: right. The short-term rental row (max. ten guests) is SP in EV A, EV A-1 and EV CO and "–" in EV O and EV I-1. Hosted small is SP in EV A, EV A-1 and EV CO. Hosted large is AS* in EV A and EV A-1 and S in EV CO. The new hosted sentence ("site plan review, administrative special review (in some districts with a public hearing) or special review, by district and number of guests") covers Tables 3-1, 3-2, 13-1 and 13-4 without widening. The citation line now names 13-4. One wording point remains in the 3.3.5.B.2.a exception. The code exempts "Preexisting lodging facilities" and "Preexisting multi-unit dwellings" in EV A and EV A-1. The row's "preexisting lodging facilities and multi-unit buildings" can be read as exempting any multi-unit building there, including a new one. Fixed below.
- Vehicles, residential-district scope: right. 13.6.2.B.2 is headed "Additional Requirements for Specific Accessory Uses/Structures Permitted in the Residential Zoning Districts", and d.vii extends the vehicle counts to hosted and unhosted short-term rentals and bed and breakfast inns in "Residential Zoning Districts". The counts (RVs 2/3/4; other vehicles 4/5/6/8; one RV per 10 town home or multi-unit units; outside a fully enclosed garage) match d.v and d.vi, including the five-acre gap as printed.
- Property maintenance, 110.5's exception: the exception belongs in the row, but "after a locally declared emergency or disaster" widens it in time. 110.5 reaches only "a locally declared emergency or disaster causing the abatement work to be completed", not any emergency work done after a declaration. Fixed below.

## Rows

### edu-short-term-rental-larimer-county: MINOR (3.3.5.B.2.a: only preexisting multi-unit dwellings)

Replace (edu-short-term-rental-larimer-county, bodyText):
> except preexisting lodging facilities and multi-unit buildings in the EV A and EV A-1 districts

with:
> except preexisting lodging facilities and preexisting multi-unit dwellings in the EV A and EV A-1 districts

### edu-accessory-living-area-larimer-county: OK

### edu-household-rooming-larimer-county: OK

### edu-rvs-manufactured-homes-larimer-county: OK

### edu-vehicle-storage-larimer-county: OK

### edu-property-maintenance-code-larimer-county: MINOR (110.5: the emergency must be what caused the abatement work)

Replace (edu-property-maintenance-code-larimer-county, bodyText):
> though after a locally declared emergency or disaster the Board of County Commissioners may decide

with:
> though where a locally declared emergency or disaster caused the abatement work, the Board of County Commissioners may decide

### edu-smoke-co-alarms-larimer-county: OK

### edu-primary-heat-larimer-county: OK

## Citations

No citation edits and no new citation lines.
