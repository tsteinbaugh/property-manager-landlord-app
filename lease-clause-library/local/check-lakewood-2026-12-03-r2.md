# Independent check, round 2 (SOP rule 80): 16 Lakewood rows, 2026-12-03

Checker: fresh agent. It drafted none of the rows and did not write round 1. Read only: no CSV edits, nothing fetched. Sources, all from disk: `~/local-corpus-build/CO/lakewood/code-2026-12-03/derived/reading-order.txt` (Supp. No. 15). Read whole: 1.16.020(A); 3.01.230 (Lodging Services); 3.01.240; 3.01.250; 3.01.310; 3.01.320; 3.01.410(A) and (B); 3.01.420 intro and (M); 3.01.430 intro and (I); 3.01.510(A) to (E)(1); 3.03.010 to 3.03.080; 5.55.005 to 5.55.140; 6.04.015 to 6.04.017; 8.12; 8.14; 9.26.010; 9.31; 9.38; 9.43.020, 9.43.040 and 9.43.085; 9.52.080; 9.80.010 (the definitions used), 9.80.020 to 9.80.170; 9.85; 13.04.010, 13.04.080 and 13.04.090; 14.19; 14.30; 15.03. State corpus: 18-18-406(3)(a); 25-7-106.3; 25-7-142(2)(j); 25-14-203(7) and 25-14-204(1)(p), (ff); 31-15-401(1)(c), (d).

**Result: 0 serious, 4 minor (in 3 rows).**

**Round 1's fixes** (lodging license fee, the under-$5,000 exception and its citation; the vacant property service response fee; the weeds row's 31-15-401(1)(c) sentence and citation row):
- Each is accurate and grammatical, and none drops an exception.
- The lodging fix's "informal enterprise" drops the code's word "commercial" and doesn't say the tax is still owed (finding 2 below).
- The weeds fix sets a standard that the vehicles row, built on the same chapter, doesn't meet yet (finding 3 below).

**Quotes:** every quote matches the code.

**Local law over state law:** no row says local law overrides state law. 9.80.140(A)'s own "superseded" sentence is rightly left out.

**Notes in landlord text:** none in any title or bodyText.

## FINDINGS

### edu-lodging-tax-lakewood: MINOR (held-in-trust rule stated for both taxes; it is in the sales tax code only, and 3.03 doesn't incorporate it)

Source, 3.01.410(A)(2): "All sums of money paid by purchasers to Retailers as Sales Taxes imposed by this Tax Code shall be and remain public money and the property of the city. Each Retailer shall hold such monies in trust for the sole use and benefit of the city until paid to the city." 3.03.040(A): incorporated are "Sections 3.01.230 through 3.01.280, 3.01.370, 3.01.410(E) and (F), 3.01.430(D); Part 5, except section 3.01.520; and all of Parts 6 and 7."

The bullet sits under "If you provide taxable lodging" after both taxes are introduced, so "Tax you collect" reads as both taxes. 3.01.410(A)(2) is not among the incorporated provisions.

Replace:
> - Tax you collect is the city's money, held in trust until you pay it (section 3.01.410(A)(2)).
with:
> - City sales tax you collect is the city's money, held in trust until you pay it (section 3.01.410(A)(2)).

### edu-lodging-tax-lakewood: MINOR (license exception: "commercial" dropped, and the text doesn't say the tax is still due)

Source, 3.01.310(F): "Exceptions. No License is required for any Person/Business that: 1. Is an informal commercial enterprise with an annual income of less than $5,000.00". 3.01.430: "This section sets forth the only exemptions from the City Sales and Use Tax. The exemptions set forth in this section shall not be expanded by implication or similarity."

310(F) excuses only the license. The tax exemptions are only those in 3.01.430, and that list has no small-income exemption. Read in a list of duties for taxable lodging, "needs no license" can be taken to mean no tax is owed.

Replace:
> An informal enterprise with annual income under $5,000 needs no license (sections 3.01.310, 3.01.320).
with:
> An informal commercial enterprise with annual income under $5,000 needs no license, but the tax is still due (sections 3.01.310, 3.01.320, 3.01.430).

### edu-vehicles-parking-lakewood: MINOR (state rule on owner liability for a tenant's nuisance not stated; the weeds row from the same chapter now states it)

Sources:
- C.R.S. 31-15-401(1)(c): "except that a municipal ordinance may impose liability on the owner of real property for a nuisance committed on the property by a tenant in lawful possession of the property only if the municipality notifies the property owner and tenant of the nuisance before a fine or other liability is imposed".
- L.M.C. 9.80.010: "Junk is: 1. ... inoperable/unlicensed trailers and inoperable/unlicensed motor vehicles as defined herein".
- 9.80.090(A): "The person or persons responsible for any weeds, junk, rubbish, rodent infestation, or nuisance ... shall be liable for ... or assessed against the property".

The row tells a landlord that a tenant's vehicle violation brings costs, fees and a lien on the property under chapter 9.80. After round 1, `edu-weeds-rubbish-rodents-lakewood` states the state rule for that same chapter, and so do the Frederick vehicles row and the Fort Collins and Denver nuisance rows. This row doesn't.

Replace:
> Colorado's entry on towing explains what must be in place first.
with:
> Colorado's entry on towing explains what must be in place first. Colorado law says a city may hold you liable for a nuisance committed by a tenant in lawful possession only if it notifies both you and the tenant before imposing a fine or other liability (C.R.S. 31-15-401(1)(c)). Lakewood is a home rule city, and whether that state rule limits its own code is for the courts, so the cautious course is to act on any notice at once.

In `notes`, replace:
> Parent parking-vehicle-rules (the library clause); no silence sentence; no flag.
with:
> C.R.S. 31-15-401(1)(c) read 2026-12-03 (crs2026-title-31.txt): notice to owner and tenant before liability for a tenant's nuisance; stated as in edu-weeds-rubbish-rodents-lakewood, its reach over a home rule city left to the courts. Parent parking-vehicle-rules (the library clause); no silence sentence; no flag.

In `citations-local-CO.csv`, add:
> edu-vehicles-parking-lakewood,LANDLORD_EDUCATION,0843000,C.R.S. § 31-15-401(1)(c),READ,NEEDS_REVIEW,,2026-12-03,,"Read 2026-12-03 (state corpus, crs2026-title-31.txt). Notice to owner and tenant before liability for a tenant's nuisance; reach over a home rule city is for the courts."

### edu-home-marijuana-grow-lakewood: MINOR (the under-21 defense stated for every grow; the code limits it to a medical grow)

Source, 9.43.085(B): "It shall be an affirmative defense to prosecution under subsection (A)(3) that the cultivation area for medical marijuana is accessible to a person under the age of 21 if such person is a primary caregiver or if such person is in possession of a valid registry identification card authorizing the medical use of marijuana".

Replace:
> It is a defense that the person under 21 with access is a primary caregiver or holds a valid medical marijuana registry card (section 9.43.085(B)).
with:
> For a medical marijuana grow, it is a defense that the person under 21 with access is a primary caregiver or holds a valid medical marijuana registry card (section 9.43.085(B)).

## OK

- `edu-short-term-rental-lakewood`: 5.55 read whole. Accurate: the license, the 29-day definition, owner only ("A long-term renter is not an 'Owner'"), primary residence and ADU, one contract at a time, the license number, the application contents, notice to abutting occupants, renewal, transfer, the denial and show-cause grounds ("among other things"), 080(C), 120(A), (C), (D) and (E), and the general penalty.
- `edu-property-maintenance-code-lakewood`: 14.19 read whole. The replacement texts of 102.2, 109.2, 109.3, 304.14 and 602.3, with both exceptions, are paraphrased accurately. So are the deletions, the Title 9 conflict rule and 14.19.050. The 68-degree paragraph doesn't say the city displaces state law.
- `edu-vacant-property-registration-lakewood`: 15.03 read whole. Round 1's service response fee wording fits 010(J)(1) to (3). Accurate: the definitions, the exclusions, the registration timing and contents, the plan, the inspection, the upkeep and sign, 070(A), 080, 085, 090(B), 100 and 110.
- `edu-energy-benchmarking-lakewood`: 14.30 read whole. Accurate: the deadlines, the owner, the state schedule, the exemptions ("for example"), the penalty, the lien, 080(G) and the 14-day appeal. The state's 50,000 square feet and its exclusions are right (25-7-142(2)(j)).
- `edu-water-sewer-owner-liable-lakewood`: 13.04.080(A) to (F), 13.04.010(B) and 13.04.090 are accurate.
- `edu-trash-containers-removal-lakewood`: 8.14 read whole. Accurate: the containers, bags, the dumpster triggers, placement, roll-offs, weekly removal by the owner, disposal, the 72-hour notice, the fees ($108, $216, $352, $514, $162, $270) and the lien.
- `edu-sidewalk-snow-lakewood`: 9.31 read whole; accurate.
- `edu-weeds-rubbish-rodents-lakewood`: 9.80.020 to 9.80.170 read. Accurate: each listed condition, the rodent duty, 025, the remedies, the fees and the lien. Round 1's 31-15-401(1)(c) sentence quotes the statute's effect rightly and leaves its reach to the courts.
- `edu-graffiti-lakewood`: 9.85 read whole. Accurate: the five-day notice, immediate city removal, the hearing demand, the 30-day order, the fees and the lien, "no fine in the chapter", and 15.03.060(B).
- `edu-smoking-common-areas-lakewood`: 9.38 read whole; 25-14-203(7) and 204(1)(p), (ff) read. Accurate, and the two open questions are stated with the cautious course.
- `edu-solid-fuel-high-pollution-days-lakewood`: 8.12 read whole and 25-7-106.3 read. Accurate, and "may also" is properly hedged under 106.3(2).
- `edu-animal-noise-dog-license-lakewood`: 9.52.080 and 6.04.015 to 6.04.017 are accurate.
- `edu-discarded-appliances-lakewood`: 9.26.010 is accurate, including the seller exception.
- `edu-lodging-tax-lakewood`, `edu-vehicles-parking-lakewood`, `edu-home-marijuana-grow-lakewood`: accurate apart from the findings above.
- Citation rows cover every cited source, except the new one added above.
