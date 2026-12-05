# Independent check, round 2 (SOP rule 80): 9 Pueblo County rows, 2026-12-05

Checker: a fresh agent that drafted and checked none of the rows. Read only: nothing fetched, no git, no CSV edits. Every row read whole, as new.

Sources, all from disk:
- Pueblo County capture (`~/local-corpus-build/CO/pueblo-county/chrome-2026-12-05/`): README.txt; the chapter pages text, read whole for 15.07, 15.09 (with 15.09.140(a) to (aa) and 15.09.170), 15.01.090 and 15.01.140, 8.12, 8.20 and 6.04; the UDC text (`udc.txt`) for 17.01.050, 17.02.060(a), 17.03.030(c)(2), (3), 17.03.040(a) to (d), (f), (h)(3), (k), (m), (o), (p), 17.03.050(c), 17.04.020(h) with Table 17.04.8, Table 17.04.2, 17.11.010 to 17.11.030, and the 17.12.030 definitions the rows use (Dwelling, Accessory; Caretaker's and Farmstead Accessory; Family; Group Home, FHAA, Large and Small; Household Living; Junked Vehicle; Kennel; Lodger; Manufactured Home; Mobile Home; Owner; Pet; Primitive Camping; Recreational Vehicle and RV as Temporary Housing; Short-Term Rental; Single-Room Occupancy; Stored Vehicle; Commercial Vehicle). Table 17.03.1 checked with `pdftotext -layout -f N -l N` on PDF pp. 84, 87, 93, 94 and 95: every cell the rows state matches.
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`), read whole: 30-28-209 (and 30-28-210 shown repealed), 30-28-124, 30-15-102, 30-15-401(1)(a)(I), (I.5), (2)(a), (2)(d), 30-15-402, 31-15-402, 35-5.5-104, 35-5.5-118, 35-5.5-118.5, 18-1.3-501(1)(a.5), 18-1.3-503(1.5), (1.6), 29-20-111, 29-35-402, 29-35-403, 38-12-503(1) to (4)(b); 38-12-505(1)(b)(IX).
- Parent clause text in `lease-clause-library/lease-clauses.csv`: `no-sublet-assign`, `parking-vehicle-rules`, `landscaping-irrigation`, `pet-policy`, `permitted-occupants`; each row's description of the library clause matches.
- **Quote check:** my own script (`python3 -I`, CSV and sources as arguments, curly quotes and whitespace normalized) pulled all 17 double-quoted passages from the nine titles and bodies and found 17 of 17 in the county chapters, `udc.txt` or the C.R.S. Three planted negatives ("covered by a tightly fitted cover", "WARNING: GUARD DOG ON PREMISES", "owned, leased or occupied by that person") were all reported missing. No replacement below adds a double-quoted passage.

**Result: 1 serious (accessory dwelling), 3 minor (housing, litter, RVs), 5 rows OK as drafted (noxious weeds, animal control, short-term rentals, rooms and household, vehicle storage; the last three need a citation edit only), plus five citation edits.**

- **Round 1's edits, re-read:** all hold. 30-28-209(1)(a)'s day-count names only "erection, construction, reconstruction, or alteration", and (3)(a)'s adds "use", so the housing row's sentence is right; the existing-building sentence (209(1)(a), (3)(a)) with its for-the-courts course is right. Copies of the notice and order "if known to the Building Official or disclosed from the Pueblo County Assessor's records" now reach all three. The vacant-building sentence follows 15.09.120(a)'s two characteristics. Litter: 8.12.070(A)'s "Class 2 petty offense" against 30-15-402(1)'s civil infraction is stated as a label question with the same fines either way, which is true (every scheduled fine is within $1,000); the (2)(d)(II) "must be in accordance with the county ordinance" sentence is for the courts with a safe course. Animals: certificate on demand for dog owners only (6.04.020(D)), the exemption form for any animal (F), fees changeable by resolution (6.04.110(H)), "can be enforced". The class 2 misdemeanor maximums (120 days, $750) match 18-1.3-501(1)(a.5); the petty offense ($300, ten days) matches 6.04.080(A) and 18-1.3-503(1.5). RVs: "outside an RV park" gone; the manufactured home standard narrowed to new or replacement factory-built homes, as 17.03.030(c)(2)(i) reads. Vehicles: the parking clause sentence now matches the clause.
- **Penalties, fees and liens:** every figure checked against its own section: 15.09.120(c) (cost plus 25 percent or $100, 10 percent interest, perpetual lien ahead of all but general taxes), 905.1 as amended (15.09.140(w)), 911 (15.09.140(z)), 8.12.050(D) (5 percent, 180 days, 10 percent collection penalty), 8.12.070(B)'s table, 8.20.080(A), (B) (30 days, 5 percent, 90 days, 10 percent), 6.04.080, 6.04.110, 30-28-209(1), (2)(c), (3)(a), 30-28-124(1), (2)(c), (3)(a), 30-15-401(2)(d)(II), 30-15-402(1), (2)(a), 35-5.5-118(1)(a), 35-5.5-118.5(2), (3).
- **Occupancy against 29-20-111(3):** the rooms row states (3)(a), (b) correctly and draws the right line: the Family definition's cap of five unrelated people is a limit based on familial relationship, it isn't used elsewhere in the UDC, and the row tells the landlord it isn't a reason to turn away unrelated renters. The STR row's two per bedroom rests on the UDC's own short-term rental standards, not a household limit. OK.
- **Local only adds:** no row says a state row is untrue; the litter row describes 31-15-402 as written for cities, as it is; the ADU row says the state ADU law likely doesn't reach the county, with a course safe either way.
- **Form:** titles and bodies carry no research or process words, rule numbers or row ids ("Census estimates" in the ADU row is the plain basis for "likely", landlord-readable). No row sends the landlord to an office with questions. RV and mobile-home text stays within renting a home the landlord owns, and park lots "have their own rules".

## Serious

### edu-accessory-dwelling-pueblo-county: the 17.03.040(a)(3) cautious course isn't safe under every reading

17.03.040(a)(3) requires, in the residential districts, that an accessory use be "operated by the same persons who operate or inhabit the principal use or structure". The row's main reading (a landlord renting both units operates both) is plausible and is supported by the code's context (short-term rental of an accessory dwelling is allowed; only caretaker's and farmstead units are barred from rentals). But there is a second plausible reading: the principal use (Household Living) is operated by the household living in it, so the accessory unit must be operated by the main home's occupants. Under that reading, the row's cautious course ("keep both under your own management") is the risky arrangement, and the arrangement it warns against (the main home's tenant subletting the accessory dwelling) actually satisfies (a)(3) under both readings, since that tenant inhabits the principal structure. So the stated course is not safe under every reading, and its reason points the wrong way. Two arrangements are safe under both readings: living in the main home yourself and renting the accessory dwelling, or leasing both to one household. Renting them to different households while living in neither rests on the main reading. Subletting is already covered by the library's subletting clause, so the row needn't steer it here.

Replace (edu-accessory-dwelling-pueblo-county, bodyText):
> renting out both the main home and the accessory dwelling yourself likely fits that, since you operate both; how the rule applies when both are rented is for the courts, so the cautious course is to keep both under your own management rather than letting the main home's tenant sublet the accessory dwelling.

with:
> renting out both the main home and the accessory dwelling yourself likely fits that, since you operate both, but how the rule applies when you live in neither and rent them to different households is for the courts. The course that is safe under every reading is to live in the main home yourself and rent the accessory dwelling, or to lease the main home and the accessory dwelling together to one household.

Replace (edu-accessory-dwelling-pueblo-county, notes):
> further check rounds (at most 3 in all) pending, then rule 80 reads and the place spot-check.

with:
> round 2 (checker, 2026-12-05): the (a)(3) cautious course rewritten. Under a second plausible reading (the principal use is operated by the household living in it), the landlord managing both units for different households is the risky case, and the main tenant subletting the unit satisfies (a)(3) under both readings, so the old course ('keep both under your own management rather than letting the main home's tenant sublet') wasn't safe under every reading; the course safe under both is living in the main home or leasing both to one household; the main reading kept as likely; citation line adds 17.01.050. A third round (the last) pending, then rule 80 reads and the place spot-check.

## Minor

### edu-housing-dangerous-buildings-pueblo-county: MINOR (posted-notice sentence; appeal stay; "instead")

404.2 as amended (15.09.140(m)) has two bans: no one may remain in or enter a posted building except to work under permit, and no one may remove or deface the notice until the work is done and a certificate of occupancy is issued. As written, "or remove or deface the notice" reads as a third permitted purpose of entry.

Replace (edu-housing-dangerous-buildings-pueblo-county, bodyText):
> no one may remain in or enter it except to repair, demolish or remove it under permit, or remove or deface the notice until the work is done and a certificate of occupancy is issued

with:
> no one may remain in or enter it except to repair, demolish or remove it under permit, and no one may remove or deface the notice until the work is done and a certificate of occupancy is issued

15.01.140(b): an appeal doesn't stay the order unless the Building Official certifies "that performance of the work in violation or contrary to the order or decision would not increase the hazard to the health or safety of persons or property". "the work" in the row can read as the ordered repair work, which reverses the sense.

Replace (edu-housing-dangerous-buildings-pueblo-county, bodyText):
> it doesn't stop the order unless the Building Official certifies in writing that the work wouldn't increase the hazard

with:
> it doesn't stop the order unless the Building Official certifies in writing that going ahead contrary to the order wouldn't increase the hazard to people or property

30-28-209(4): the county attorney may pursue the remedies of (1), (2) or (3) "or any combination thereof", and "None of these remedies are intended to be mutually exclusive". "instead" says the civil infraction replaces the civil penalty; the UDC rows already say "also" for the same structure in 30-28-124.

Replace (edu-housing-dangerous-buildings-pueblo-county, bodyText):
> A violation may instead be charged as a civil infraction

with:
> A violation may also be charged as a civil infraction

Replace (edu-housing-dangerous-buildings-pueblo-county, notes):
> further check rounds (at most 3 in all) pending, then rule 80 reads and the place spot-check.

with:
> round 2 (checker, 2026-12-05): round 1's edits confirmed; 404.2's two bans (entry; removing the notice) separated; the 15.01.140(b) stay condition restated ('performance of the work in violation or contrary to the order'); 'instead' became 'also' (209(4): remedies not mutually exclusive). A third round (the last) pending, then rule 80 reads and the place spot-check.

### edu-litter-trash-pueblo-county: MINOR (an exception dropped)

8.12.040(B)(2) bars putting litter in another person's container "unless the person has been granted permission to so use that container and such permission has not been rescinded, or unless the person is a business invitee of the person maintaining the container and is disposing of litter generated on the premises where the container is located". The row keeps the permission exception and drops the invitee one.

Replace (edu-litter-trash-pueblo-county, bodyText):
> putting litter in another person's container without permission is unlawful;

with:
> putting litter in another person's container without permission is unlawful, unless you are a business invitee of that person disposing of litter made on the premises where the container is;

Replace (edu-litter-trash-pueblo-county, notes):
> further check rounds (at most 3 in all) pending, then rule 80 reads and the place spot-check.

with:
> round 2 (checker, 2026-12-05): round 1's petty offense sentence and the (2)(d) for-the-courts sentence confirmed; 8.12.040(B)(2)'s business-invitee exception added to the container sentence. A third round (the last) pending, then rule 80 reads and the place spot-check.

### edu-rvs-camping-mobile-homes-pueblo-county: MINOR (mobile home definition narrowed; an exemption widened)

17.12.030 Mobile Home is "Any vehicle or similar portable structure having no foundation other than wheels, jacks, or skirtings and so designed or constructed as to permit occupancy for dwelling or sleeping purposes", and it "includes" a structure meeting that description that wasn't subject to the HUD Code when made. The row's gloss ("one not built to those federal standards") makes the inclusion the whole definition.

Replace (edu-rvs-camping-mobile-homes-pueblo-county, bodyText):
> An existing mobile home, one not built to those federal standards, may stay

with:
> An existing mobile home (a portable dwelling with no foundation other than wheels, jacks or skirting, including one built before the federal standards) may stay

17.03.050(c)(5): "No outdoor storage of personal items is allowed. Exemptions may apply for daily use items (i.e., bicycles)." The row turns "may apply" into a standing exception.

Replace (edu-rvs-camping-mobile-homes-pueblo-county, bodyText):
> with no outdoor storage of personal items other than everyday items such as bicycles;

with:
> with no outdoor storage of personal items (exemptions may apply for everyday items such as bicycles);

Replace (edu-rvs-camping-mobile-homes-pueblo-county, notes):
> further check rounds (at most 3 in all) pending, then rule 80 reads and the place spot-check.

with:
> round 2 (checker, 2026-12-05): round 1's edits confirmed; the Mobile Home gloss restated from the definition (portable, no foundation other than wheels, jacks or skirting; the pre-HUD clause is an inclusion, not the definition); 17.03.050(c)(5)'s 'Exemptions may apply' kept as may; citation line adds 17.01.050. A third round (the last) pending, then rule 80 reads and the place spot-check.

### edu-short-term-rental-pueblo-county: OK (citation only)

Body OK as drafted: 17.03.040(m)(1) to (3), the definition's two per bedroom as the cautious course, and "longer than 28 days" against Household Living all check. The body cites 17.01.050, which no citation line names (edit below).

Replace (edu-short-term-rental-pueblo-county, notes):
> further check rounds (at most 3 in all) pending, then rule 80 reads and the place spot-check.

with:
> round 2 (checker, 2026-12-05): body confirmed; citation line adds 17.01.050. A third round (the last) pending, then rule 80 reads and the place spot-check.

## OK as drafted (notes only)

- **edu-noxious-weeds-pueblo-county:** 8.20.040, 050, 060, 070, 080, 090(A), 110(C), 140 and 35-5.5-104, 118(1)(a), 118.5(2) to (4) check; ten days from mailing is the right cautious course (8.20.060(F), 8.20.080(A)); the 8.20.040(C) priority sentence is right.
- **edu-animal-control-pueblo-county:** 6.04.010, 020, 030(B), 040, 050, 080, 090, 100(D), 110, 120; UDC Pet, Kennel, 17.03.040(h)(3)(ii), (o)(1), (2) check; the owner-as-landlord question for the courts with the lease course is safe under either reading.
- **edu-rooms-household-pueblo-county:** definitions, districts (PDF p. 84), 17.03.020(a)(8), FHAA group home sizes and 29-20-111(3) check. The body cites 17.01.050; citation edit below.
- **edu-vehicle-storage-pueblo-county:** 17.03.040(p), 17.04.020(d), (h), Tables 17.03.1, 17.04.2, 17.04.8, Stored, Junked and Commercial Vehicle check. The body cites 17.01.050; citation edit below.

Replace (edu-noxious-weeds-pueblo-county, notes):
> further check rounds (at most 3 in all) pending, then rule 80 reads and the place spot-check.

with:
> round 2 (checker, 2026-12-05): OK as drafted. A third round (the last) pending, then rule 80 reads and the place spot-check.

Replace (edu-animal-control-pueblo-county, notes):
> further check rounds (at most 3 in all) pending, then rule 80 reads and the place spot-check.

with:
> round 2 (checker, 2026-12-05): OK as drafted (round 1's edits confirmed). A third round (the last) pending, then rule 80 reads and the place spot-check.

Replace (edu-rooms-household-pueblo-county, notes):
> further check rounds (at most 3 in all) pending, then rule 80 reads and the place spot-check.

with:
> round 2 (checker, 2026-12-05): OK as drafted; citation line adds 17.01.050. A third round (the last) pending, then rule 80 reads and the place spot-check.

Replace (edu-vehicle-storage-pueblo-county, notes):
> further check rounds (at most 3 in all) pending, then rule 80 reads and the place spot-check.

with:
> round 2 (checker, 2026-12-05): OK as drafted (round 1's edits confirmed); citation line adds 17.01.050. A third round (the last) pending, then rule 80 reads and the place spot-check.

## Citations

32 lines read; each names sections its row relies on, and the section numbers match. One gap in five rows: each UDC row's body opens by citing 17.01.050 (applicability), which no line names.

Replace (citations-local-CO.csv, `edu-accessory-dwelling-pueblo-county` UDC §§ 17.03.040(a) line, citation):
> Pueblo County Unified Development Code §§ 17.03.040(a), (b)(5), (c), (d), (f); Table 17.03.1; 17.12.030

with:
> Pueblo County Unified Development Code §§ 17.01.050, 17.03.040(a), (b)(5), (c), (d), (f); Table 17.03.1; 17.12.030

Replace (citations-local-CO.csv, `edu-short-term-rental-pueblo-county` UDC § 17.03.040(m) line, citation):
> Pueblo County Unified Development Code § 17.03.040(m) (Short-Term Rental); 17.12.030 (Short-Term Rental; Household Living); Table 17.03.1

with:
> Pueblo County Unified Development Code §§ 17.01.050, 17.03.040(m) (Short-Term Rental); 17.12.030 (Short-Term Rental; Household Living); Table 17.03.1

Replace (citations-local-CO.csv, `edu-rooms-household-pueblo-county` UDC § 17.12.030 line, citation):
> Pueblo County Unified Development Code § 17.12.030 (Single-Room Occupancy; Household Living; Family; Group Home, FHAA); § 17.03.020(a)(8); Table 17.03.1

with:
> Pueblo County Unified Development Code § 17.12.030 (Single-Room Occupancy; Household Living; Family; Group Home, FHAA); §§ 17.01.050, 17.03.020(a)(8); Table 17.03.1

Replace (citations-local-CO.csv, `edu-rvs-camping-mobile-homes-pueblo-county` UDC §§ 17.03.050(c) line, citation):
> Pueblo County Unified Development Code §§ 17.03.050(c), 17.03.040(k), 17.03.030(c)(2), (d)(2), 17.12.030; Table 17.03.1

with:
> Pueblo County Unified Development Code §§ 17.01.050, 17.03.050(c), 17.03.040(k), 17.03.030(c)(2), (d)(2), 17.12.030; Table 17.03.1

Replace (citations-local-CO.csv, `edu-vehicle-storage-pueblo-county` UDC §§ 17.03.040(p) line, citation):
> Pueblo County Unified Development Code §§ 17.03.040(p), 17.04.020(d), (h); Tables 17.03.1, 17.04.2, 17.04.8; 17.12.030 (Stored Vehicle; Junked Vehicle)

with:
> Pueblo County Unified Development Code §§ 17.01.050, 17.03.040(p), 17.04.020(d), (h); Tables 17.03.1, 17.04.2, 17.04.8; 17.12.030 (Stored Vehicle; Junked Vehicle)

No new citation lines.

Counts by row: edu-housing-dangerous-buildings-pueblo-county MINOR; edu-litter-trash-pueblo-county MINOR; edu-noxious-weeds-pueblo-county OK; edu-animal-control-pueblo-county OK; edu-accessory-dwelling-pueblo-county SERIOUS; edu-short-term-rental-pueblo-county OK (citation only); edu-rooms-household-pueblo-county OK (citation only); edu-rvs-camping-mobile-homes-pueblo-county MINOR; edu-vehicle-storage-pueblo-county OK (citation only).

Leads (no fix): as before (Title 5 and any lodging tax or STR license; the UHC and UDBC base texts, including the UHC's occupancy standards; the Weed Management Plan; later resolutions, including fee changes under 6.04.110(H) and any civil infraction fine schedule; Pueblo West's 2020 decennial count and PACOG's MPO status).
