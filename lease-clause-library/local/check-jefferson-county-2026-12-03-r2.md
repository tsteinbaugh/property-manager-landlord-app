# Independent check, round 2 (SOP rule 80): 9 Jefferson County rows, 2026-12-03

Checker: fresh agent. Read only: no CSV edits, nothing fetched. The solid-fuel row is out of scope (its rounds are done).

Sources, all read from disk:
- `~/local-corpus-build/CO/jefferson-county/pdf/1828.txt`, the whole Zoning Resolution (March 10, 2026 edition). Read: 2.Q; 10.A to 10.B.4; 10.C.8.c; 10.C.10; 19 whole; the Special Uses tables of 25, 26, 27 and 30 to 34; the pet footnotes in 26.D, 30.C, 31.C, 32.C and 33.C; 34 whole; 39 whole; 46 whole; and the definitions Camping, Detached Living Space, Dwelling 1 to 8, Family, Manufactured Home, Mobile Home, Mobile Home Park, Recreational Vehicle, Registered Sex Offender, Short-Term Rental 1 to 7 and Temporary Living Quarters.
- `pdf/57852_.txt` (Wildfire Resiliency Code): 101, 301 to 304 and 501 to 503 read.
- `ord/54696_Vacation-Rental-Services-Ordinance.txt` (whole).
- `jcph-2026-12-03/owts-regs-2026.txt`: 1, 2, 4.6, 4.7, 6, 9, 10, 12.1, 14.26 and 19 read.
- `currency-2026-12-03/Regulation-Updates.html`.
- From the state corpus: C.R.S. 30-28-124 and 124.5 (2026), 30-15-402 (2026 text), 29-20-111, 29-35-402(9) and (21), 29-35-403, 18-18-406(3)(a), and 25-1.5-106(8.5)(a.5) and (8.6)(a)(I.5).

**Result: 0 serious, 8 minor (in 7 rows).**

Round 1's fixes all check out. They are accurate and grammatical, they add no new error, and no exception was dropped:
- **RV row:** the 34.G.3 sentence now follows the text (the mobile-home ban, then the two-week "shall not be construed to prevent" proviso for an RV or mobile home, with water and toilets "at all times"). The Camping definition and 10.A are restated correctly. The Mobile Home and Manufactured Home definitions are distinguished correctly, and the cautious-course parenthesis on G.4 is sound.
- **Other rows:** the 19.D.2.b relief sentence, the 29-35-402(21)(b)/403(4) fallback, the 29-20-111(3) "based only on" sentences, the 30-15-402(1) cap, the 46.B.8 cap, the H.3 transfer wording, 26.D, 39.D.1/D.3/D.5.d with WRC 501.1 Exc. 1, the 101.2 "distinct danger" condition and the OWTS 9.5 Form 900 wording all match their sources. Two round-1 sentences still leave out exceptions, though: the new 10.C.8.c sentence and the 403(2)(b) fallback (findings below).

State-law interplay:
- **30-28-124 (HB 26-1239):** the shared penalty paragraph is correct.
- **30-15-401/402:** the STR fine cap is stated.
- **29-20-111(3):** handled with "for the courts" and the cautious course.
- **29-35-402(21)(b)/403:** both conditions are stated, plus the exempt parcel, with population hedged as "appear to be smaller".
- **18-18-406(3)(a)(II):** the 24-plant routes for patients ((8.5)(a.5)) and caregivers ((8.6)(a)(I.5)) both need a county with no plant limit, so the 12-plant statement is right for Jefferson.

No row says local law overrides state law. No title or bodyText carries research or team notes. Park lots are handled with the "have their own rules" wording.

## FINDINGS

### edu-rvs-mobile-homes-guest-quarters-jefferson-county: MINOR (title wider than the row; the Board of Adjustment extension for temporary quarters dropped)

Source, ZR 34.B (Permitted Uses, MH): "Mobile Homes in rental parks X ... Recreational vehicles in rental parks X".

The title says RVs and older mobile homes "Can't Be Rented as Homes". The row itself says they are allowed in rental parks, and it explains how to rent out a mobile home in a park.

In `title`, replace:
> RVs, Older Mobile Homes and Guest Quarters Can't Be Rented as Homes

with:
> RVs and Older Mobile Homes Outside a Park, and Guest Quarters, Can't Be Rented as Homes

Source, ZR 10.C.10.c: "The approval may be granted for a period of up to 1 year and may be renewed for up to 6 months. Any extension beyond the maximum period must be granted by the Board of Adjustment." Definitions, TEMPORARY LIVING QUARTERS: "Mobile home or self-contained Recreational Vehicle (RV) in which residential occupancy may be allowed through an Administrative Exception or Board of Adjustment process."

Replace:
> It lasts up to a year, renewable once for six months, and must be removed

with:
> It lasts up to a year, renewable for up to six months, with any longer extension only from the Board of Adjustment, and must be removed

### edu-registered-offenders-jefferson-county: MINOR (in the corridor district the special use is listed only in the two residential subdistricts)

Source, ZR 26.E (Special Uses), columns LR, MR, O/LI, RS, RM, MU: "A group living facility, other than homes for social rehabilitation, or a home where up to 6 unrelated individuals are living together, that is occupied by more than one registered sex offender. X X". The X marks fall only under LR and MR.

The row says the line is a special use throughout the corridor district. In the CD-O/LI, RS, RM and MU subdistricts it isn't listed, so it isn't allowed even with approval (10.A).

Replace:
> and in the commercial, corridor and industrial districts,

with:
> and in the commercial and industrial districts and the corridor district's low and medium density residential subdistricts,

### edu-pets-chickens-bees-jefferson-county: MINOR (10.C.8.c's exclusions and conditions left out; "any zoning requirement" is wider than the text)

Source, ZR 10.C.8.c: "The Director of Planning and Zoning, after consultation with the County Attorney's Office, may permit, in writing, certain Administrative Exceptions modifying any requirement of this Zoning Resolution other than the separation requirements and occupancy limitations of group homes, in order to provide a reasonable accommodation for a disability where necessary to afford the resident(s) an equal opportunity to use and enjoy a dwelling. The reasonable accommodation shall not authorize a use listed as a Special Use in the underlying zone district."

Replace:
> but the planning director may grant an administrative exception to any zoning requirement as a reasonable accommodation for a disability (section 10.C.8.c).

with:
> but the planning director, after consulting the County Attorney's Office, may grant an administrative exception to a zoning requirement such as this limit where necessary as a reasonable accommodation for a disability (section 10.C.8.c).

### edu-accessory-dwelling-jefferson-county: MINOR (403(2)(b)(I)'s simultaneous-construction exception dropped)

Source, C.R.S. 29-35-403(2)(b)(I): "To construct or convert an accessory dwelling unit. This exception does not apply for an accessory dwelling unit that is being constructed simultaneously with a new primary dwelling unit."

Replace:
> when you apply to build or convert the unit or for a short-term rental license

with:
> when you apply to build or convert the unit (unless it is built at the same time as a new main home) or for a short-term rental license

### edu-home-marijuana-grow-jefferson-county: MINOR (the advice sentence says "space" where 2.Q requires a "structure")

Source, ZR 2.Q.2: "Cultivation or processing of marijuana is only allowed in an enclosed, locked structure located on a residential property which constitutes the primary residence of the cultivator/processor".

The row's notes say "space" was chosen so as not to decide whether a locked room counts. But "space" is the state law's word (18-18-406(3)(a)(II)(B): "an enclosed and locked space"; also in the state cannabis row). A landlord reading it in the county row would take it as the county's rule, and that is wider than 2.Q. The cautious advice repeats the county's word.

Replace:
> may grow there, in an enclosed, locked space,

with:
> may grow there, in an enclosed, locked structure,

### edu-defensible-space-jefferson-county: MINOR (Zone 1's mature-tree exception dropped; the source of the map-expansion sentence isn't cited)

Source, WRC 502.1.3: "Remove all plantings including shrubs, slash, combustible mulch and other woody debris." WRC 502.1.4(1) and 503.1.4(1): "There shall be no planting of new trees in the Immediate Zone. Mature trees of no less than 10-inch diameter at 4.5 feet above ground level may be maintained."

"No plants" within 5 feet reads as requiring mature trees there to come out. The code lets them stay.

Replace:
> no plants, combustible mulch or woody debris,

with:
> no plants, combustible mulch or woody debris (mature trees at least 10 inches across may stay, but no new trees may be planted),

Source, Regulation Updates page (`currency-2026-12-03/Regulation-Updates.html`): "The new regulations are effective as of July 1, 2026. The updated WUI Overlay Map expands the WUI boundary into the plains."

This page is the only source for the bodyText's "The map was expanded when the county's Wildfire Resiliency Code took effect on July 1, 2026". The row's notes name the page, but it has no citation row.

In `citations-local-CO.csv`, add:
> edu-defensible-space-jefferson-county,LANDLORD_EDUCATION,08059,"Jefferson County Planning and Zoning, Regulation Updates page (Wildfire Resiliency Code Updates, Case 25-127495AM)",READ,NEEDS_REVIEW,,2026-12-03,,"Fetched 2026-12-03 (jeffco.us/2613; saved as currency-2026-12-03/Regulation-Updates.html). New regulations effective July 1, 2026; the updated WUI Overlay Map expands the WUI boundary into the plains."

### edu-septic-permits-upkeep-jefferson-county: MINOR (the reduced inspection frequency applies only to treatment units, not vaults)

Source, OWTS 10.3.D (Higher Level Treatment Units): "After the first year of operation and upon approval by the DEPARTMENT, the DEPARTMENT may reduce the inspection frequency to no less than one inspection every 12 months." OWTS 10.4.F (Vaults): "Inspection and maintenance of the VAULT reported to the DEPARTMENT must be at minimum two inspections at six-month intervals".

The bullet covers both treatment units and vaults, and "until the county allows less" reads onto vaults too.

Replace:
> inspections reported at least twice a year until the county allows less,

with:
> inspections reported at least twice a year (for a treatment unit, the county may allow once a year after the first year),

## OK

- **edu-short-term-rental-jefferson-county:** checked 46.A to J, the STR definitions 1 to 7 and the whole ordinance. A.2 (leases of 30 days or longer), B.1 (operating or advertising), E.1.b (fines, $10 surcharge not stated) and the 30-15-402(1) cap all match. So do the H.3 transfer list and G.8 and G.9.
- **edu-household-roomers-jefferson-county:** checked the Dwelling 1 to 5 and Family definitions, 19.A.1 and 10.A, and 29-20-111(3) in full.
- The remaining contents of the seven rows above, apart from the fixes:
  - RV row: 34.G.3 and G.4, the definitions, 46.B.22 and 10.C.10.a, b and d;
  - registrant row: the Family and Registered Sex Offender definitions, the other seven special-use tables and the screening pointer;
  - pets row: the 30.C footnote columns (R-1 to R-3A), 31.C, 32.C and 33.C, and 19.C whole;
  - ADU row: 19.D whole, OWTS 2.6(D) and 46.B.13 and B.14;
  - marijuana row: 2.Q and 18-18-406(3)(a)(II)(A);
  - defensible-space row: 39 whole, 46.F.6, WRC 101.2, 101.2.1, 101.4, 101.6 and 502 to 503;
  - septic row: OWTS 2.1, 2.4, 2.5(B), 2.6(B) and (D), 4.6, 4.7, 6.0, 6.1, 9, 12.1(F), 14.26(A), 19.0, 19.2 and 19.4, and ZR 46.B.20.
- **Citation rows:** they cover every cited source except the Regulation Updates page (added above).
