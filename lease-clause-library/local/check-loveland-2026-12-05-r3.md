# Independent check, round 3 (SOP rule 80, last round): 16 Loveland rows, 2026-12-05

Checker: a fresh agent. I drafted none of the rows and checked neither earlier round. I worked read-only: nothing fetched, no git, no CSV edits. I read each row whole and checked it against its sections before opening the round 1 and round 2 reports. Then I re-read round 2's changes against the sources.

Sources, all from disk:
- `~/local-corpus-build/CO/loveland/chrome-2026-12-05/loveland-municode-2026-12-05.txt` (Supp. 14, through Ord. No. 6832). I made a whitespace-collapsed copy and pulled each section out by script (heading to next heading, digit-bounded). Sections read whole: 1.01.010, 1.04.040, 1.12.010, 1.28.015, 1.32.040; 6.04.010 ("Owner"), 6.08.010 to 6.08.030, 6.08.050, 6.12.010, 6.20.010, 6.20.020, 6.20.040, 6.20.050, 6.28.020, 6.28.040; 7.16.020 (customer definitions), 7.16.030, 7.16.220 to 7.16.260, 7.28.040, 7.32.010, 7.32.040, 7.32.060, 7.36.010, 7.40.020 ("Entryway"), 7.40.030(A)(16), (29), 7.40.040, 7.40.045, 7.40.050, 7.40.060; 9.41.020; 12.24.030, 12.24.035, 12.24.037; 13.02.010 to 13.02.050, 13.02.070, 13.02.080, 13.02.130, 13.02.135; 15.04.200(A) to (F); 15.12.020(B), (K), (Q); 16.04.040 ("Owner", "Property", "Residential", "Residing Therein", "Temporary", "Unlawful vehicle", "Chronic nuisance property", "Abandoned property"), 16.04.060, 16.04.080, 16.04.090, 16.04.100, 16.08.030, 16.08.040, 16.12.020, 16.12.040, 16.12.050, 16.12.070, 16.12.080, 16.16.020, 16.20.020, 16.24.010 to 16.24.030, 16.28.020 to 16.28.040, 16.32.020, 16.36.020, 16.40.010, 16.44.010, 16.44.020, 16.44.040, 16.44.050, 16.44.060; 17.03.01.04, 17.04.040.
- 2026 C.R.S.: 13-10-113(1) to (3) and (1.5); 38-12-402(1).
- VERIFIED rows: `edu-chronic-nuisance-greeley`, `edu-no-utility-transfer-cutoff-rule-co` and `edu-nuisance-co`.

**Quote check.** My own script (`python3 -I`, CSV and capture as arguments, whitespace and curly quotes normalized) pulled all 41 double-quoted passages from the 16 bodies. All 41 were found in the capture. Three planted negatives were reported missing: "the rental of the property is allowed", "to a height of more than six inches" and "within two days from the time". After I applied every replacement below to a copy, each old text occurred exactly once in its row (in bodyText and in no other field), and a planted old phrase was gone. No replacement adds or changes a quoted passage.

**Citation check.** A script parsed every `*-loveland` line of `citations-local-CO.csv`: 52 lines, each 10 columns, valid CSV. Each section the bodies cite is covered by a line or a range. Round 2's 12 C.R.S. 13-10-113(1)(a), (b) lines are right: $2,650, adjusted each January 1, and 364 days. Section 1.28.015 makes Loveland's municipal court a court of record, so the (1)(a) cap applies, not the $300 cap in (1.5) for courts not of record. None of my fixes needs a new citation line.

**Across the rows.** The penalty paragraph matches 1.12.010(A), (C) in every row. Smoking's own $200/$300/$500 fines (7.40.060(C)) and the $500 minimum for tampering (13.02.130(D)) are kept. Who is responsible is carried correctly from 16.04.040 "Owner", 16.04.100, 6.04.010, 7.16.250(B), 16.44.050(A) and 12.24.035. No row says a state row is untrue. The home-rule sentence on 31-15-401(1)(c) and the other open legal questions are "for the courts", each with a safe course. A scan for process words found none in any title or body. The only places a row mentions contacting the city are code procedures: 20-day petitions to the City Manager and the chronic-nuisance contact the code requires.

**Result: 0 serious, 7 minor, 9 OK. 7 body replacements, no citation edits.**

## Round 2's changes, re-read

All hold.
- **Trash, stacking:** 16.12.020(A): "Any refuse or rubbish which by its nature is incapable of being stored in refuse containers may be neatly stacked or stored." The new parenthesis matches it.
- **Utility, eight days:** 13.02.070 says the notice of intent is mailed "not less than eight days prior to the issuance of any notice of termination". The bullet now says exactly that.
- **Weeds, alley and easements:** 16.04.040 "Property" 2 reads "the area to the center of an alley abutting the lot or tract of land, if any, all easements of record, and the sidewalk, curb, gutter and parking areas of any street abutting such lot". The row matches.
- **Chronic nuisance, 38-12-402(1):** "lease terms ... and on any lease waiver" is closer to the statute than the VERIFIED Greeley row's "bar on penalizing a tenant", which reads as a general bar. It still leaves out the statute's "terminate the agreement" and "take any adverse action", and it limits the waiver bar to leases, where the statute says "residential rental agreement, lease agreement, or other agreement". I tighten it below.
- **Dog waste:** 6.20.050(C) exempts a person who is blind (C.R.S. 26-2-103) and uses a guide dog, and any person using a certified service dog. The row's sentence matches.
- **New citation lines:** all valid and correct (above).

## Rows

### edu-property-maintenance-code-loveland: OK
15.12.010 and 15.12.020(B) (102.2) are quoted exactly. 304.14 as amended is right, including the owner-occupied exception, and it sets no season. 110.5 as amended is right. The enforcement paragraph and the penalty are faithful.

### edu-owner-stays-liable-loveland: OK
16.04.100 is quoted exactly. 16.04.040 "Owner", 16.12.020(A) and 16.12.070(A) are faithful. The state's trash duty is stated by pointer.

### edu-contractor-license-loveland: OK
15.04.200(B)(2), (C)(1) and (C)(4)(b) are quoted exactly. The exemptions in (C)(4)(a) and (d) are faithful, and so are the fire alarm and sprinkler carve-out and (C)(2), (C)(3), (D) to (F). The rented part of the owner's own home is "for the courts", with a safe course.

### edu-trash-refuse-loveland: OK
16.12.020(A), (B), 16.12.070(A) to (C), 16.12.040, 16.12.080, 7.36.010, 7.16.030(B)(3), 16.08.030, 16.08.040, 16.44.020(A), (C), 16.12.050 and 16.44.050 are faithful.

### edu-trash-fee-lien-loveland: MINOR (multifamily exemption dropped)
7.16.260 makes the fee payable regardless of use "Except when an exemption has been granted pursuant to Section 7.16.230". 7.16.230 has two exemptions: (A), "Multifamily customers who have provided for alternative means of solid waste collection and disposal, and have notified the city thereof", and (B), the vacant-premises exemption. The row gives only (B). Under 7.16.020, a multifamily customer is a property of four or more units using a communal collection system, so (A) is the one that matters to an apartment owner.

Replace (edu-trash-fee-lien-loveland, bodyText):
> A vacant home can be exempted:

with:
> A multifamily property (four or more homes sharing a communal trash system) that has provided its own collection and told the city is exempt (section 7.16.230(A)). A vacant home can also be exempted:

### edu-utility-accounts-loveland: MINOR (ambiguous "may only be posted")
13.02.070 lets the city post the notice of termination "on the premises" or mail it to the billing address and the service address. "If you hold it, the termination notice may only be posted at the rental" can be read as a limit on the city ("is only allowed to be posted"). The intended point is that a landlord who holds the account may never get that notice by mail. Everything else matches 13.02.010 to 13.02.050, 13.02.070, 13.02.080, 13.02.130 and 13.02.135.

Replace (edu-utility-accounts-loveland, bodyText):
> if you hold it, the termination notice may only be posted at the rental, so watch

with:
> if you hold it, the termination notice may be posted at the rental and not mailed to you at all, so watch

### edu-weeds-trees-loveland: OK
16.32.020(A) to (D), 16.04.040 "Owner" and "Property", 16.04.100, 16.28.020 to 16.28.040, 16.44.020(D), (H), (I), 16.44.050 and 16.44.060 are faithful.

### edu-nuisances-outdoor-storage-graffiti-loveland: MINOR (outdoor storage reach widened)
16.36.020(A) applies "only to locations that are visible from a public street, sidewalk, alley or from abutting properties". The row's "neighboring property" goes further than "abutting". 16.04.050, 16.16.020(C) and 16.04.090 are quoted exactly. 16.36.020(B) to (D), 16.08.030, 16.08.040, 7.28.040, 16.44.010, 16.44.020, 16.44.050, 16.44.060, 16.04.060 and 16.04.080 are otherwise faithful.

Replace (edu-nuisances-outdoor-storage-graffiti-loveland, bodyText):
> in view of a street, sidewalk, alley or neighboring property

with:
> in view of a street, sidewalk, alley or abutting property

### edu-chronic-nuisance-loveland: MINOR (38-12-402(1) still narrower than it reads)
16.04.040 and 16.40.010(A) are quoted exactly. 16.40.010(B) to (F) and 1.32.040 are faithful. 38-12-402(1) bars a lease provision "authorizing the landlord to terminate the agreement, or to impose a penalty on or take any adverse action against a tenant" for those calls, and bars a waiver of the right to call in "A residential rental agreement, lease agreement, or other agreement". The row should state both halves as the statute does.

Replace (edu-chronic-nuisance-loveland, bodyText):
> including its bar on lease terms that penalize a tenant for calling the police or for emergency help in a situation involving domestic violence, domestic abuse, unlawful sexual behavior or stalking, and on any lease waiver of the right to call (C.R.S. 38-12-402(1)).

with:
> including its bar on lease terms that let you end the lease, penalize the tenant or take other adverse action for the tenant's calls for police or other emergency help in a situation involving domestic violence, domestic abuse, unlawful sexual behavior or stalking, and on any waiver, in a lease or other agreement, of the tenant's right to call for police or other emergency help (C.R.S. 38-12-402(1)).

### edu-unlawful-vehicles-loveland: OK
16.04.040 "Unlawful vehicle", 16.20.020 and its exceptions (A) to (C), including the cover and ownership conditions, are faithful. So are 16.04.100, 16.44.010, 16.44.020(G) and 16.44.050.

### edu-living-in-vehicles-tents-loveland: OK
16.24.020 and "Residing Therein" are quoted exactly. 16.24.010, 1.04.040 and 16.44.020(J) are faithful. The "for the courts" sentence and its course stand.

### edu-noise-loveland: MINOR ("decide on the spot" overstates a prima facie determination)
7.32.010(C): "peace officers are empowered to make a prima facie determination as to whether a noise is unreasonable." The officer's call is a first, rebuttable finding, not a final decision. 7.32.010(A) to (C) and 7.32.020 are quoted exactly. The 7.32.040 table and its proviso, 7.32.060(A), (F), 7.32.070, 9.28.010 and 6.20.020 are faithful.

Replace (edu-noise-loveland, bodyText):
> Police may decide on the spot whether a noise is unreasonable,

with:
> Police officers may make the first determination whether a noise is unreasonable,

### edu-animals-loveland: MINOR (pot-bellied pig exceptions dropped)
6.28.020(A)(4) requires a pot-bellied pig to be spayed or neutered, except where a licensed veterinarian states in writing that sterilization would jeopardize its health, or where the procedure would be unsafe (a serious medical problem, sexual immaturity or advanced age). Breeding is barred. The row says only "spayed or neutered". 6.28.010 and 6.04.010 are quoted exactly. 6.08.010 to 6.08.030, 6.08.050(B), 6.12.010, 6.20.010, 6.20.020, 6.20.040, 6.20.050 (with the exemption round 2 added), the dwarf goat terms and 6.28.040 are faithful.

Replace (edu-animals-loveland, bodyText):
> pot-bellied pigs (spayed or neutered, with a veterinary inspection certificate)

with:
> pot-bellied pigs (with a veterinary inspection certificate, spayed or neutered unless a veterinarian excuses it in writing or the procedure would be unsafe, and never bred)

### edu-smoking-common-areas-loveland: OK
7.40.030(A)(16), 7.40.060(A) and 7.40.010 are quoted exactly. 7.40.020 "Entryway" (15-foot radius), 7.40.030(A)(29), 7.40.040(A)(1), 7.40.045, 7.40.050(A), 7.40.060(C), (D), 9.41.020(D) and the state paragraph are faithful.

### edu-sidewalk-snow-loveland: OK
12.24.030(A) and (C) are quoted exactly. 12.24.030(B), 12.24.035 (service, 24 hours, 5 percent, 30 days, tax-collection laws) and 12.24.037 are faithful. The interaction with Colorado's injury-claim law is "for the courts", with a safe course.

### edu-affordable-housing-deed-restriction-loveland: MINOR (early end of the rental deed restriction dropped)
17.04.040(B)(3)(b) ends the rental deed restriction on transfer to an institutional lender by foreclosure or deed in lieu. Each term of 5 to 50 years runs only "provided there is no existing default". The for-sale bullet states both conditions; the rental bullet states neither. 17.04.040(A)(3)(b), (B)(2)(a) and 17.04.080 are quoted exactly. 17.03.01.04(B) is otherwise faithful.

Replace (edu-affordable-housing-deed-restriction-loveland, bodyText):
> it lasts from five to 50 years from the first certificate of occupancy, depending on the fees waived (section 17.04.040(B)).

with:
> it lasts from five to 50 years from the first certificate of occupancy, depending on the fees waived, if there is no default, and ends early on foreclosure by an institutional lender (section 17.04.040(B)).

## CITATIONS

No changes. All 52 lines are valid 10-column CSV and cover every section the bodies cite, including those named in the replacements above (7.16.230, 7.16.020, 6.28.020, 17.04.040, 38-12-402(1)).
