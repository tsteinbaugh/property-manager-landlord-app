# Independent check, round 2 (SOP rule 80): 8 Larimer County rows, 2026-12-05

Checker: a fresh agent that drafted none of the rows and did not check round 1. Read only: nothing fetched, no git, no CSV edits. I formed my own view from the sources first, then read round 1 and rechecked each of its applied edits against the text.

Sources, all from disk:
- `~/local-corpus-build/CO/larimer-county/txt/lc-land-use-code-effective-december-8-clean.txt`, read whole for 1.4.1, 1.9.3 (A to G), 1.9.4, 3.3.3.E and F.1, 3.3.5.A and B (a to hh), 3.4.2, 3.4.5.A to E with Table 3-15, 3.5.3.D and F (1 to 6), 13.1.2, 13.2.1, 13.2.2, 13.2.3, 13.3.2, 13.6.1.C and D, 13.6.2.A, 13.6.2.B.1 and B.2.a to e with Table 13-6, 13.6.2.B.3 (Table 13-7 lead-in), Tables 13-1 and 13-4 (residential and nonresidential use tables), 13.8.1, 13.8.2.C.29, 13.8.3 Household, 20.2.2.A (1 to 12), 20.2.4.C.2, 5, 6, 20.3 (Dwelling, Family, Junk Vehicle, Living Unit), 20.2.8.G. Tables 3-1, 3-2, 3-3 and 3-4 read on page images I rendered myself (PDF pp. 65, 72, 76, 78): every district list the rows and notes state matches (short-term rental AS* in FO, A, UR-1 to UR-3, MU-N, MU-C, CD, AP and S in RR-1, RR-2, O, IR; boarding or rooming house S in MR, MU-N, MU-C, CD only; accessory living area AC/AS in NR, FO, A, RR-1, RR-2, O, IR, RC, UR-1 to UR-3, MR, MU-N, AP; outside storage of vehicles as the notes say).
- `txt/1-2024-building-code-amendments-final0.txt`: IBC 101.4.4, 907.2.11; IEBC 307.1, 308.1; the IPMC part whole (101.1 to 111.3, 201.3, 202, Chapters 3 to 8); IRC R101.2, R202 (Cabin, Primary Heat Source, Short-Term Rental), R310.2.2, R310.4, R311.2.1, R311.2.2, R311.5, R325.8, R334 whole; Appendix BC (BC101.1, BC101.1.1, BC101.2 items 1 to 7).
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`): 29-20-111 whole, 29-35-402(21), 30-28-124 (1) to (3)(a), 30-28-209 (1) to (3)(b), 38-12-503 (2), (3)(e), (f), (4)(a), (b), 38-45-103, 38-45-104 whole. `_state/census/st08_co_place2020.txt`: Laporte and Red Feather Lakes are the county's only census designated places.
- **Quote check:** my own script (`python3 -I`, the rows CSV and all eleven source texts as arguments, whitespace and curly quotes normalized) found all 6 double-quoted passages in the eight titles and bodies; two planted negatives ("Owner occupancy is required for the principal single-unit", the RV sentence with "can be rented") were reported missing. Every old text below occurs once in its row and field (checked by script); no replacement adds a double-quoted passage.
- **Citations:** 49 lines for 08069, each a valid 10-column CSV line with READ or LEAD (script; file CRLF throughout, keep it). The two LEAD lines stand.

**Result: 0 serious, 3 minor, 1 citation edit.**

**Round 1's edits, rechecked:**
- Short-term rentals in the Estes Valley under Table 13-1: right as far as it goes (AS* in EV RE-1, RE, E-1, RM; AS in E-1S; S in E and R; hosted small AS everywhere, hosted large S except E and R). But Table 13-4 also allows short-term rentals in three nonresidential Estes Valley districts (site plan review in EV A, EV A-1 and EV CO; hosted small SP, hosted large AS* in EV A and EV A-1 and S in EV CO), which the row leaves out while its own transfer bullet names EV A and EV A-1. Fixed below, with 3.3.5.B.2.a's one-per-property exception for those two districts.
- Accessory living area AC/AS and 3.3.5.B.2.d: right ("may need administrative special review" is the safe strength; 3.4.5.A.2.a covers only the two layouts "Unless otherwise noted"); the new citation line is present.
- RV construction home: matches 3.5.3.D.2 to D.4 (18 months, one 18-month extension, removal at the end of the period or on completion, whichever first).
- Estes Valley vehicles 13.6.2.B.2.d.ii: right; "every vehicle on a lot counts as parked or stored" is the code's own rule. One scope point remains: 13.6.2.B.2 sets requirements for accessory uses "Permitted in the Residential Zoning Districts", so the d limits are residential-district rules. Fixed below.
- IPMC 109.2 and what the adoption leaves: right (vacant, unfit "for human habitation and occupancy", not in danger of collapse; Chapters 3 to 7 deleted; 109.1.3 kept). One exception dropped from 110.5: after a locally declared emergency or disaster the commissioners may decide owners won't be held responsible for abatement costs. Fixed below.
- State CO alarm statute: right. 38-45-104(1) reaches a rental with fuel-fired appliances or an attached garage; (2) through 38-45-102 and -103; (3)(a)(I) to (IV) are the four duties, (III) and (IV) after the tenant's written notice under (4)(c) and (d).
- 68°F heat rule's scope and R202: right. R325.8 ("Every dwelling unit ... at the design temperature"; no space heaters) and R202 Primary Heat Source and Cabin match; "built or converted under the code, and for additions and heating work done under it" doesn't widen it; the no-flag call against `edu-heating-duty-co` stands.

**My own checks, no fix needed:** the zoning penalty paragraph matches LUC 1.9.3.A and F and 1.9.4.A and 30-28-124(1)(a), (b)(II), (d), (f), (2)(c), (3)(a); the building paragraph matches 30-28-209(1)(a), (b)(II), (d), (f), (2)(c), (3)(a), including the day count tied to erection, construction, reconstruction or alteration and the code-in-effect proviso in (1)(a) and (3)(a). The household row's 29-20-111(3) analysis and both "for the courts" courses are sound; the rooming-house definition, the Living Unit and Family definitions and 13.8.1's Estes-Valley-only supersession match. The 29-35-402(21)(b) sentence is at the right strength. The alarm row matches each county amendment, and the plumbing or mechanical inference rests fairly on the R310.4 and R311.5 exceptions. The 38-12-503 paragraph matches the VERIFIED Pueblo County wording and the statute. No row sends the landlord to the county with questions, says a state row is untrue, or carries research or process notes in a title or body.

## Rows

### edu-short-term-rental-larimer-county: MINOR (Estes Valley nonresidential districts; one-per-property exception)

Replace (edu-short-term-rental-larimer-county, bodyText):
> special review in the EV E and EV R districts; a hosted short-term rental needs administrative special review, site plan review or (with more than 10 guests) special review in the districts the tables list (Tables 3-1, 3-2, 13-1).

with:
> special review in the EV E and EV R districts, and site plan review in the Estes Valley's EV A, EV A-1 and EV CO districts; a hosted short-term rental needs site plan review, administrative special review (in some districts with a public hearing) or special review, by district and number of guests, in the districts the tables list (Tables 3-1, 3-2, 13-1, 13-4).

Replace (edu-short-term-rental-larimer-county, bodyText):
> - **Standards.** One short-term rental per property;

with:
> - **Standards.** One short-term rental per property, except preexisting lodging facilities and multi-unit buildings in the EV A and EV A-1 districts;

### edu-accessory-living-area-larimer-county: OK

### edu-household-rooming-larimer-county: OK

### edu-rvs-manufactured-homes-larimer-county: OK

### edu-vehicle-storage-larimer-county: MINOR (Estes Valley limits are residential-district rules)

Replace (edu-vehicle-storage-larimer-county, bodyText):
> In the unincorporated Estes Valley, only vehicles

with:
> In the unincorporated Estes Valley's residential districts, only vehicles

### edu-property-maintenance-code-larimer-county: MINOR (110.5's disaster exception)

Replace (edu-property-maintenance-code-larimer-county, bodyText):
> or as a personal obligation of the person causing the violation; if an owner doesn't comply with a demolition order

with:
> or as a personal obligation of the person causing the violation, though after a locally declared emergency or disaster the Board of County Commissioners may decide that recovering abatement costs would cause the community undue hardship and not hold property owners responsible for them; if an owner doesn't comply with a demolition order

### edu-smoke-co-alarms-larimer-county: OK

### edu-primary-heat-larimer-county: OK

## Citations

Replace (citations-local-CO.csv, `edu-short-term-rental-larimer-county` Tables line, citation):
> Larimer County Land Use Code Tables 3-1, 3-2, 13-1 (allowed uses)

with:
> Larimer County Land Use Code Tables 3-1, 3-2, 13-1, 13-4 (allowed uses)

Replace (citations-local-CO.csv, `edu-short-term-rental-larimer-county` Tables line, notes):
> Read on the page images 2026-12-05 (PDF pp. 65, 72; Table 13-1 text).

with:
> Read on the page images 2026-12-05 (PDF pp. 65, 72; Tables 13-1 and 13-4 text).

No new citation lines.
