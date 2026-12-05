# Independent check, round 1 (SOP rule 80): 9 Pueblo County rows, 2026-12-05

Checker: a fresh agent that drafted none of the rows. Read only: no CSV edits, nothing fetched, no git. Sources, all from disk:
- Pueblo County capture (`~/local-corpus-build/CO/pueblo-county/chrome-2026-12-05/`): README.txt; the chapter pages text, read whole for 15.07, 15.09, 15.01, 8.12, 8.20, 6.04 and Title 1 (1.01, 1.04, 1.08.010's table); the UDC text (`udc.txt`) for 17.01.050, 17.02.060(a), 17.03.020(a), (b), 17.03.030(c)(1) to (3), (d)(2), 17.03.040(a) to (q), 17.03.050(a) to (c), 17.04.020(h) with Table 17.04.8, 17.11.010 to 17.11.030, and the 17.12.030 definitions each row names (Bed and Breakfast, Dwelling and its kinds, Dwelling Unit, Family, Group Home FHAA, Household Living, Junked Vehicle, Kennel, Lodger, Manufactured Home, Mobile Home, Owner, Pet, Primitive Camping, Recreational Vehicle and RV as Temporary Housing, Short-Term Rental, Single-Room Occupancy, Stored Vehicle). Table cells checked page by page with `pdftotext -layout -f N -l N` on the PDF: pp. 84 (residential uses), 87 (B&B, campground or RV park), 93 to 95 (accessory and temporary uses) and 157 (Table 17.04.2). On those pages the per-page layout keeps the columns: every cell the rows state matches (ADU P A1 to HR; caretaker's S CC, LI, HI, PP; farmstead P A1, A2; STR P A1 to MC; primitive camping P A1 to HR; urban agriculture P RR to MC and PP; vehicle storage P A1 to HR; RV as temporary housing T A1 to HR; campground S A1, A2; SRO, multi-family and large FHAA group homes P HR, MN, MC, PP; small FHAA group homes, single-family and manufactured homes P A1 to MC and PP; 1.5 per unit for attached, cottage court, multi-family and two-family, 1 per unit for live/work, single-family and manufactured homes).
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`), read whole: 30-28-201, 30-28-209 (with 30-28-210 shown repealed), 30-28-124 (124.5 repealed), 30-15-101(1), 30-15-102, 30-15-401(1)(a)(I), (I.5), (2)(a), (2)(d) and the section's source note ((2)(d) added by HB 26-1239, effective August 12, 2026), 30-15-402, 35-5.5-104, 35-5.5-118, 35-5.5-118.5 (R&RE by HB 26-1239), 18-1.3-501(1)(a), (a.5), 18-1.3-503(1.5), (1.6), 29-20-111, 29-35-402, 29-35-403, 31-15-402, 38-12-503(2), (3)(e), (4)(a); 38-12-505(1)(b)(IX).
- Census (`~/local-corpus-build/CO/_state/census/b25003.dat`): Pueblo West CDP (1600000US0862220) 12,335 occupied units (+/-397), the drafter's figure.
- Parent rows in `lease-clause-library/lease-clauses.csv`: all nine exist, VERIFIED and active; the library clause text the rows describe (`landscaping-irrigation`, `no-sublet-assign`, `parking-vehicle-rules`) read.
- **Quote check:** my own script (`python3 -I`, CSV and sources as arguments, whitespace and curly quotes normalized, UDC page footers and C.R.S. page headers stripped) extracted all 17 double-quoted passages from the nine titles and bodies and found 17 of 17 in the county chapters, `udc.txt` or the C.R.S. Four planted negatives ("all dwellings now in existence or hereafter demolished", "covered by a loosely fitted lid", the primitive camping sentence with "is permitted.", "owned, leased, rented or occupied by that tenant") were all reported missing. Every old text below occurs once in its row and field; the replacements add no double-quoted passage, and the single-quoted passages in the proposed notes are in the UDC text ("Use Permit depending on the timeframe", "All other site types have a stay limit of 10 consecutive days").

**Result: 0 serious, 9 minor (no row OK as drafted; two are citation-only or wording-only), plus two citation edits and two new citation lines.**

- **Form:** all nine rows are jurisdiction 08101, ADDS, inactive, NEEDS_REVIEW, LANDLORD_EDUCATION. A script scan of titles and bodies for process words (Chrome, capture, PDF, research, lead, unread, not saved, Claude, Taylor, citation, SOP, rule numbers, checker, drafter, statuses, row, corpus, page image, office) found only "census designated place" and "decennial census" (the statute's own terms) and "Census estimates" (the ADU row's population basis, landlord-readable). No title names the place. No row sends the landlord to an office with questions. No row says a state row is untrue; the litter row states 31-15-402 as written for cities, which is what the statute says.
- **Penalties, each chapter's own:** right throughout, and no borrowed 1.08 penalty (1.08.010's table lists only retired section numbers, confirmed). 15.07.080 and 15.09.100 make violations civil infractions and still cite 30-28-210, which the 2026 C.R.S. shows repealed; 15.01.150's $100-a-day applies to "the Code" that 15.01.010 names (the Pueblo County Building Code: IBC, IECC, IEBC), so leaving it out is right. 8.12.070's schedule and classes (A: 8.12.030(E), 8.12.040(C), 8.12.060(B); B: 8.12.050(F); C: 8.12.040(B)(1), (2)) are stated correctly. 8.20.110(C) adopts 35-5.5-118's amounts, correctly stated as the commissioner's penalty with doubling. 6.04.080(A), (B) are right; 18-1.3-503(1.5) matches. The UDC rows' paragraph matches 30-28-124(1)(a), (d), (f), (2)(b), (c), (3)(a) and the VERIFIED El Paso County pattern.
- **Housing and dangerous buildings (question 3):** every bullet checked against 15.07.010 to 15.07.090, 15.09.110, 15.09.120, 15.09.140(a) to (aa), 15.09.170 and 15.01.140. (a) The 30-28-209 paragraph is right on the civil penalty, presumptive maximums, recording lien, the $1,000 civil infraction under a county fine schedule and the 10 percent abatement lien; but 209(1)(a)'s day-count is "Each day during which such illegal erection, construction, reconstruction, or alteration continues", without "use" (unlike (3)(a) and 30-28-124(1)(a)), so "each day a separate offense until it is fixed" overstates it for a landlord's use or upkeep violation; restated. Stating 209 for the UHC without a further hedge is fair: 15.07.010 adopts it "pursuant to C.R.S. 30-28-201", which authorizes "ordinances and a building code", and 15.07.080 itself invokes 209; the existing-building sentence's "for the courts" with "meet the housing code" is the right course. (b) Ten-day appeal: right. 15.01.140(a) covers any "minor code", and 15.01.090 names the Unsafe Structures Regulations (Chapter 9) as one; 15.09.140(d) sends UDBC appeals to Title 15. Ten days is safe under both texts. (c) "A rental left empty between tenancies can be a vacant building" is true of "vacant", but 15.09.120(a) needs both characteristics; tied to them. (d) 401.3 as amended mails copies to the occupant, lessee of record and lienholders only "if known to the Building Official or disclosed from the Pueblo County Assessor's records"; the body's "the county knows of" attached to lienholders only; restated. (e) 38-12-503(3)(e)(I) is notice "of a condition described in subsection (2)(a)"; the body's "a county notice about a condition" now says which condition.
- **Litter (question 4):** fair. The chapter cites no enabling statute, is an "Ordinance" (part 4 form), defines solid waste by 30-15-401(1)(a), and tracks (1)(a)(I)(A), (B) (warrant, lien priority, treasurer, tax-sale laws); "a county ordinance adopted under the county police-power statute" without saying this one was is the right hedge. One addition: 8.12.070(A) still calls a violation a "Class 2 petty offense" while 30-15-402(1) as amended makes part 4 violations civil infractions; the labels don't mesh but every scheduled fine fits under $1,000 either way, now said in one sentence. The (2)(d) "for the courts" sentence is right: (2)(d)(II) "The civil penalty must be in accordance with the county ordinance" and 8.12 sets none. Everything else matches 8.12.010, 8.12.030(A), 8.12.040(A) to (C), 8.12.050(A) to (F), 8.12.060(A).
- **Weeds (question 5):** ten days from mailing is right: 8.20.060(F) deems the Notice and Order "issued upon mailing", 8.20.080(A) counts "from the date of the Notice and Order", and 8.20.060(G)'s count from receipt can only be later. One fix: 8.20.040(C) says the county "shall prioritize applying equivalent or greater weed management measures" to its adjacent land and rights-of-way "before compelling or encouraging management on said private property"; "it first applies" turned a priority into a completed precondition. 8.20.050, 060, 070, 080, 090(A), 110(C), 140, 35-5.5-104 and 118.5 otherwise right.
- **Animals (question 6):** "for the courts" on the landlord as owner is fair: the definition reaches anyone who "shall cause, encourage or allow" an animal to remain "on or about their premises", and "Premises" includes property "rented, leased"; requiring the tenant to vaccinate, license and tag is safe either way. Stating only the state maximums for the class 2 misdemeanor is right: 18-1.3-501(1)(a.5) has no minimums for offenses on or after March 1, 2022, and 6.04.080(C) itself prints the same maximums. Three fixes: 6.04.020(D) requires showing the vaccination certificate only of "any owner of any dog" (and (F) the exemption form of any animal's owner); the body widened it to every owner. 6.04.110(H) lets the Board change the license fees by resolution, and later resolutions aren't read, so the fee figures now say so. "are enforced as zoning rules" for the UDC animal limits becomes "can be". UDC 17.12.030 Pet and Kennel, 17.03.040(h)(3)(ii), (o)(1), (2) right; the rooster rule ((o)(1)(iii)a. names SR1 to MC, not RR) is right. New citation line for the UDC penalty the row states.
- **ADU (question 1):** (a) "Likely not a subject jurisdiction" is stated as a likelihood, not fact, and the course is safe either way: if 29-35-403 did apply it would only loosen county rules (owner occupancy, design), and the row already says the county has no owner-occupancy rule. The household figure (12,335) checks against the census file; 40,000 people would need about 3.24 per occupied unit. "well under" is stronger than an estimate-based inference needs; now "under". (b) 17.03.040(a)(3): the ADU is listed as an accessory use in Table 17.03.1, so (a)(3) can reach it. The drafter's reading (the landlord "operates" both the principal rental and the ADU) is plausible, but the body states it as settled ("fits that"). Restated as the likely reading with the question for the courts and the same cautious course. Number, size (Table 17.03.5's greater-of rule, basement excluded, 500 square feet always allowed), larger-dwelling rule, covenant, caretaker's and farmstead limits, 17.03.040(b)(5) and the state paragraph (402(9), (21)(b); 403(2)(b), (3)(g), (4)) all right.
- **Short-term rentals (question 2):** OK as drafted. Two per bedroom is the cautious course between the definition ("maximum occupancy of two people per bedroom") and (m)(1)(ii) ("two persons per bedroom, plus two additional renters"). The 28-day sentence is right: Household Living is occupancy "not ... for less than 28 continuous days" and a short-term rental is "28 days or less", so exactly 28 days fits both, and "longer than 28 days" is clear of the overlap. Every standard matches 17.03.040(m)(1) to (3). Citation fix only: the body relies on 17.03.040(a)(3), (d)(1), (f)(5), (k)(1), 17.03.050(c)(4) and 17.12.030 Owner, which no citation line names; new line.
- **Rooms and household:** 29-20-111(3) and (4) stated correctly (a county is a "local government"); the Family definition and its non-use, SRO's definition and districts, 17.03.020(a)(8), Household Living, and the FHAA group home sizes (small "no more than eight", large "nine or more") match. The title says renting rooms separately "Is" single-room occupancy while the body leaves roommates on separate leases for the courts; title softened to "Can Be".
- **RVs, camping, mobile homes (question 7):** "don't rent out" as a cautious course is right: 17.03.020(b) lets the Director classify unlisted uses, no listed use rents an RV or tent site as a home outside a campground or RV park, and primitive camping for pay is barred outright ((k)(1)(iv)). But "outside an RV park" hints that a landlord may rent RV sites as homes inside one; RV parks are a special use with their own standards (17.03.030(d)(2)), including stay limits ((d)(2)(iii)f.: "All other site types have a stay limit of 10 consecutive days"; e. is garbled). Dropped from the sentence; the notes' "no stay limit there" corrected. "A new or replacement home must be a manufactured home" reads as covering every new home; 17.03.030(c)(2)(i) is a use-specific standard for the Manufactured Home use; narrowed. Park lots: "have their own rules", right. Parent-row relation and "Exception" flag (none) agreed.
- **Vehicles:** 17.03.040(p), 17.04.020(d), (h), Tables 17.04.2 and 17.04.8 and the Stored and Junked Vehicle definitions right; the cautious course on "inoperable" is fair. One fix: the library's parking clause doesn't let the landlord consent to an inoperable vehicle; its consent exception is for commercial and recreational vehicles, trailers and oversized vehicles. Citation column adds Table 17.03.1.
- **Unincorporated only:** every body opens with the territory, matching 15.07.060, 15.09.060, 8.20.040(A), 17.01.050(b) and, for 8.12 and 6.04, the hedged wording ("written for"; "reaches ... and several sections also name the Towns of Rye and Boone").
- **Citations:** 30 lines; each names sections its row relies on, and section numbers match. Gaps: the STR row (sections above), the animal row (17.11.010 to 17.11.030 and 30-28-124), the RV row (17.03.030(d)(2)) and the vehicle row (Table 17.03.1).

Counts by row: edu-housing-dangerous-buildings-pueblo-county MINOR; edu-litter-trash-pueblo-county MINOR; edu-noxious-weeds-pueblo-county MINOR; edu-animal-control-pueblo-county MINOR; edu-accessory-dwelling-pueblo-county MINOR; edu-short-term-rental-pueblo-county MINOR (citation only); edu-rooms-household-pueblo-county MINOR (title only); edu-rvs-camping-mobile-homes-pueblo-county MINOR; edu-vehicle-storage-pueblo-county MINOR.

Leads (no fix): the drafter's leads stand (Title 5 and any lodging tax or STR license; 10.06 noise; the UHC and UDBC base texts, including the UHC's occupancy standards; the Weed Management Plan; later resolutions, including any fee change under 6.04.110(H) and any civil infraction fine schedule; Pueblo West's 2020 decennial count and PACOG's MPO status).

## Rows

### edu-housing-dangerous-buildings-pueblo-county: MINOR (209 day-count; vacant-building sentence; copies of orders; 503 notice)

Replace (edu-housing-dangerous-buildings-pueblo-county, bodyText):
> and a copy is mailed to the occupant, to anyone holding a lease of record, and to mortgage and other lienholders the county knows of;

with:
> and a copy is mailed to the occupant, to anyone holding a lease of record, and to mortgage and other lienholders, where the county knows of them or the assessor's records show them;

Replace (edu-housing-dangerous-buildings-pueblo-county, bodyText):
> A rental left empty between tenancies can be a vacant building.

with:
> A rental left empty between tenancies is vacant for this rule, so the board-up order can reach it when both of those conditions are present.

Replace (edu-housing-dangerous-buildings-pueblo-county, bodyText):
> A county notice about a condition is written notice from a governmental entity

with:
> A county notice about a condition that makes the home uninhabitable under that law is written notice from a governmental entity

Replace (edu-housing-dangerous-buildings-pueblo-county, bodyText):
> order a civil penalty of $100 to $2,650 for each violation, each day a separate offense until it is fixed;

with:
> order a civil penalty of $100 to $2,650 for each violation, each day an unlawful erection, construction or alteration continues counting as a separate offense;

Replace (edu-housing-dangerous-buildings-pueblo-county, notes):
> Drafted 2026-12-05 by Claude Code; independent check pending (at most 3 rounds), then rule 80 reads and the place spot-check.

with:
> Drafted 2026-12-05 by Claude Code; round 1 (checker, 2026-12-05): 30-28-209(1)(a)'s day-count names only 'erection, construction, reconstruction, or alteration' (not use, unlike (3)(a)), so the body's per-day sentence now says so; 401.3 as amended mails copies only to those 'known to the Building Official or disclosed from the Pueblo County Assessor's records', now attached to all three; the vacant-building sentence tied to 15.09.120(a)'s two characteristics; 38-12-503(3)(e)(I) notice is of a condition described in (2)(a), now said; ten-day appeal confirmed (15.01.090 makes the Unsafe Structures Regulations a minor code under 15.01.140(a)); stating 209 for the UHC confirmed (15.07.010 adopts it pursuant to 30-28-201; 15.07.080 invokes 209); further check rounds (at most 3 in all) pending, then rule 80 reads and the place spot-check.

### edu-litter-trash-pueblo-county: MINOR (petty offense label)

Replace (edu-litter-trash-pueblo-county, bodyText):
> plus a $10 surcharge on conviction; the chapter's fines are within that amount (C.R.S. 30-15-402(1), (2)(a)).

with:
> plus a $10 surcharge on conviction; the chapter's fines are within that amount (C.R.S. 30-15-402(1), (2)(a)). The chapter still calls a violation a petty offense; whichever label applies, the scheduled fines are the same.

Replace (edu-litter-trash-pueblo-county, notes):
> Drafted 2026-12-05 by Claude Code; independent check pending (at most 3 rounds), then rule 80 reads and the place spot-check.

with:
> Drafted 2026-12-05 by Claude Code; round 1 (checker, 2026-12-05): 8.12.070(A)'s 'Class 2 petty offense' against 30-15-402(1)'s civil infraction as amended now noted in the body (every scheduled fine is within $1,000 either way); the part 4 hedge and the (2)(d) for-the-courts sentence confirmed; offense classes and schedule confirmed; further check rounds (at most 3 in all) pending, then rule 80 reads and the place spot-check.

### edu-noxious-weeds-pueblo-county: MINOR (county land priority)

Replace (edu-noxious-weeds-pueblo-county, bodyText):
> and it first applies equal or greater management to its own land next to yours

with:
> and it is to give priority to equal or greater management on its own land and rights-of-way next to yours before compelling management on yours

Replace (edu-noxious-weeds-pueblo-county, notes):
> Drafted 2026-12-05 by Claude Code; independent check pending (at most 3 rounds), then rule 80 reads and the place spot-check.

with:
> Drafted 2026-12-05 by Claude Code; round 1 (checker, 2026-12-05): 8.20.040(C) ('shall prioritize applying equivalent or greater weed management measures ... before compelling or encouraging management on said private property') restated as a priority, not a completed precondition; ten days from mailing confirmed as the cautious course; further check rounds (at most 3 in all) pending, then rule 80 reads and the place spot-check.

### edu-animal-control-pueblo-county: MINOR (certificate on demand; fees by resolution; "can be"; citation)

Replace (edu-animal-control-pueblo-county, bodyText):
> and the owner must show the certificate on demand (section 6.04.020).

with:
> and a dog's owner must show the vaccination certificate, and the owner of an exempted animal the exemption form, on demand (section 6.04.020).

Replace (edu-animal-control-pueblo-county, bodyText):
> renewal needs a current vaccination certificate (sections 6.04.090, 6.04.100(D), 6.04.110).

with:
> renewal needs a current vaccination certificate, and the Board of County Commissioners may change the fees by resolution (sections 6.04.090, 6.04.100(D), 6.04.110).

Replace (edu-animal-control-pueblo-county, bodyText):
> The development code's animal limits are enforced as zoning rules

with:
> The development code's animal limits can be enforced as zoning rules

Replace (edu-animal-control-pueblo-county, notes):
> Drafted 2026-12-05 by Claude Code; independent check pending (at most 3 rounds), then rule 80 reads and the place spot-check.

with:
> Drafted 2026-12-05 by Claude Code; round 1 (checker, 2026-12-05): 6.04.020(D) requires showing the certificate of 'any owner of any dog' ((F): the exemption form, any animal), now stated; 6.04.110(H) lets the Board change fees by resolution (later resolutions not read), now stated; 'are enforced' became 'can be enforced'; owner-as-landlord for the courts and the state maximums for the misdemeanor confirmed; citation line added for 17.11.010-.030 and 30-28-124; further check rounds (at most 3 in all) pending, then rule 80 reads and the place spot-check.

### edu-accessory-dwelling-pueblo-county: MINOR (17.03.040(a)(3) reading; "well under")

Replace (edu-accessory-dwelling-pueblo-county, bodyText):
> renting out both the main home and the accessory dwelling yourself fits that, so the cautious course is to keep both under your own management rather than letting the main home's tenant sublet the accessory dwelling.

with:
> renting out both the main home and the accessory dwelling yourself likely fits that, since you operate both; how the rule applies when both are rented is for the courts, so the cautious course is to keep both under your own management rather than letting the main home's tenant sublet the accessory dwelling.

Replace (edu-accessory-dwelling-pueblo-county, bodyText):
> which points to a population well under 40,000

with:
> which points to a population under 40,000

Replace (edu-accessory-dwelling-pueblo-county, notes):
> Drafted 2026-12-05 by Claude Code; independent check pending (at most 3 rounds), then rule 80 reads and the place spot-check.

with:
> Drafted 2026-12-05 by Claude Code; round 1 (checker, 2026-12-05): the 17.03.040(a)(3) reading kept as the likely one, with the question for the courts and the same cautious course (the ADU is listed as an accessory use in Table 17.03.1, so (a)(3) can reach it); 'well under 40,000' became 'under 40,000' (12,335 occupied units would need about 3.24 people each); 'likely' not a subject jurisdiction confirmed as a hedge with a course safe either way; further check rounds (at most 3 in all) pending, then rule 80 reads and the place spot-check.

### edu-short-term-rental-pueblo-county: MINOR (citation only)

Replace (edu-short-term-rental-pueblo-county, notes):
> Drafted 2026-12-05 by Claude Code; independent check pending (at most 3 rounds), then rule 80 reads and the place spot-check.

with:
> Drafted 2026-12-05 by Claude Code; round 1 (checker, 2026-12-05): body confirmed against 17.03.040(m) and 17.12.030 (two per bedroom as the cautious course; 'longer than 28 days' clears the 28-day overlap of Household Living and Short-Term Rental); citation line added for 17.03.040(a)(3), (d)(1), (f)(5), (k)(1), 17.03.050(c)(4) and 17.12.030 Owner; further check rounds (at most 3 in all) pending, then rule 80 reads and the place spot-check.

### edu-rooms-household-pueblo-county: MINOR (title)

Replace (edu-rooms-household-pueblo-county, title):
> Renting Rooms Separately Is Single-Room Occupancy, Allowed Only in Some Districts; No Family-Based Cap on a Household

with:
> Renting Rooms Separately Can Be Single-Room Occupancy, Allowed Only in Some Districts; No Family-Based Cap on a Household

Replace (edu-rooms-household-pueblo-county, notes):
> Drafted 2026-12-05 by Claude Code; independent check pending (at most 3 rounds), then rule 80 reads and the place spot-check.

with:
> Drafted 2026-12-05 by Claude Code; round 1 (checker, 2026-12-05): title softened to 'Can Be' to match the body's for-the-courts sentence on roommates with separate leases; definitions, districts, 17.03.020(a)(8) and 29-20-111(3), (4) confirmed; further check rounds (at most 3 in all) pending, then rule 80 reads and the place spot-check.

### edu-rvs-camping-mobile-homes-pueblo-county: MINOR ("outside an RV park"; new or replacement homes; notes; citation)

Replace (edu-rvs-camping-mobile-homes-pueblo-county, bodyText):
> A new or replacement home must be a manufactured home, meaning

with:
> A new or replacement factory-built home must be a manufactured home, meaning

Replace (edu-rvs-camping-mobile-homes-pueblo-county, bodyText):
> So don't rent out an RV, camper or tent site as a place to live on a lot outside an RV park, and

with:
> So don't rent out an RV, camper or tent site on your lot as a place to live, and

Replace (edu-rvs-camping-mobile-homes-pueblo-county, notes):
> 17.03.030(c)(2), (3), (d)(2) (RV park standards; no stay limit there)

with:
> 17.03.030(c)(2), (3), (d)(2) (RV park standards; (d)(2)(iii)e. prints only 'Use Permit depending on the timeframe', and f. says 'All other site types have a stay limit of 10 consecutive days'; not stated)

Replace (edu-rvs-camping-mobile-homes-pueblo-county, notes):
> Drafted 2026-12-05 by Claude Code; independent check pending (at most 3 rounds), then rule 80 reads and the place spot-check.

with:
> Drafted 2026-12-05 by Claude Code; round 1 (checker, 2026-12-05): 'outside an RV park' dropped (RV parks are a special use with stay limits, 17.03.030(d)(2), not a way to rent a home site); 17.03.030(c)(2)(i) is the Manufactured Home use's standard, so 'new or replacement home' narrowed to factory-built homes; the RV park stay-limit note corrected; 'don't rent out' as a cautious course under 17.03.020(b) confirmed; 17.03.030(d)(2) added to the citation line; further check rounds (at most 3 in all) pending, then rule 80 reads and the place spot-check.

### edu-vehicle-storage-pueblo-county: MINOR (library clause sentence; citation)

Replace (edu-vehicle-storage-pueblo-county, bodyText):
> The library's parking clause already lets only operable, currently registered passenger vehicles park at the property without your written consent.

with:
> The library's parking clause already lets only operable, currently registered passenger vehicles park at the property, and commercial and recreational vehicles, trailers and oversized vehicles only with your written consent.

Replace (edu-vehicle-storage-pueblo-county, notes):
> Drafted 2026-12-05 by Claude Code; independent check pending (at most 3 rounds), then rule 80 reads and the place spot-check.

with:
> Drafted 2026-12-05 by Claude Code; round 1 (checker, 2026-12-05): the parking clause sentence restated (its consent exception covers commercial and recreational vehicles, trailers and oversized vehicles, not inoperable ones); Table 17.03.1 added to the citation line; Tables 17.04.2 and 17.04.8 and the inoperable cautious course confirmed; further check rounds (at most 3 in all) pending, then rule 80 reads and the place spot-check.

## CITATIONS

Replace (citations-local-CO.csv, `edu-rvs-camping-mobile-homes-pueblo-county` UDC §§ 17.03.050(c) line, citation):
> Pueblo County Unified Development Code §§ 17.03.050(c), 17.03.040(k), 17.03.030(c)(2), 17.12.030; Table 17.03.1

with:
> Pueblo County Unified Development Code §§ 17.03.050(c), 17.03.040(k), 17.03.030(c)(2), (d)(2), 17.12.030; Table 17.03.1

Replace (citations-local-CO.csv, `edu-vehicle-storage-pueblo-county` UDC §§ 17.03.040(p) line, citation):
> Pueblo County Unified Development Code §§ 17.03.040(p), 17.04.020(d), (h); Tables 17.04.2, 17.04.8; 17.12.030 (Stored Vehicle; Junked Vehicle)

with:
> Pueblo County Unified Development Code §§ 17.03.040(p), 17.04.020(d), (h); Tables 17.03.1, 17.04.2, 17.04.8; 17.12.030 (Stored Vehicle; Junked Vehicle)

New citation rows (10 columns):
```
edu-short-term-rental-pueblo-county,LANDLORD_EDUCATION,08101,"Pueblo County Unified Development Code §§ 17.03.040(a)(3), (d)(1), (f)(5), (k)(1), 17.03.050(c)(4); 17.12.030 (Owner)",READ,NEEDS_REVIEW,,2026-12-05,,"Read 2026-12-05 (UDC PDF Amended 07092026, udc.txt) (round 1 checker)."
edu-animal-control-pueblo-county,LANDLORD_EDUCATION,08101,"Pueblo County Unified Development Code §§ 17.11.010-.030; C.R.S. 30-28-124 (as amended by HB 26-1239)",READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05 (round 1 checker)."
```
