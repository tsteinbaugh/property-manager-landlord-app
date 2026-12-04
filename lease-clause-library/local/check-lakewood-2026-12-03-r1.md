# Independent check, round 1 (SOP rule 80): 16 Lakewood rows, 2026-12-03

Checker: fresh agent, did not draft the rows. Read only; no CSV edits, nothing fetched. Sources, all from disk: `~/local-corpus-build/CO/lakewood/code-2026-12-03/derived/reading-order.txt` (Supp. No. 15, through Ord. No. O-2026-16). Read whole: 1.16.020, 3.01.230 (Lodging Services, Person, Retailer, Marketplace definitions), 3.01.240, 3.01.250, 3.01.310, 3.01.320, 3.01.410, 3.01.420 intro and (M), 3.01.430 intro and (I), 3.01.510, 3.03.010 to 3.03.080, 5.55.005 to 5.55.140, 6.04.015 to 6.04.017, 8.12, 8.14, 9.26.010, 9.31, 9.38, 9.43.020, 9.43.040, 9.43.085, 9.52.080, 9.80.010 to 9.80.170, 9.85, 13.04.010, 13.04.080, 13.04.090, 14.19, 14.30, 15.03. State corpus: `crs2026-title-18.txt` (18-18-406(3)(a)), `-25.txt` (25-7-106.3, 25-7-142(2)(j), 25-14-203(7), 25-14-204(1)(p), (ff)), `-31.txt` (31-15-401(1)(c), (d)), `-38.txt` (38-12-505(1)(b)(IX)), `-39.txt` (39-26-704(11)); parent rows in `lease-clause-library/lease-clauses.csv`.

**Result: 0 serious, 4 minor (in 3 rows).** Every quote matches the code. No row says local law overrides state law (the vehicles row rightly leaves out 9.80.140(A)'s "Any section of the Colorado Revised Statutes in conflict with this chapter is superseded"). No research or team notes in any title or bodyText. Every cited source has a citation row except as noted below.

State-law interplay checked:
- **Lodging and sales tax exemption:** 3.01.430(I) and 3.03.080(A) both say "natural Person" and "written agreement", and 3.01.430 says exemptions "shall not be expanded by implication or similarity" and need "clear and convincing evidence". The row's reading (a company lease and an unwritten tenancy of 30 days or more are taxed on the code's words) and its cautious course are right. The state's own exemption, 39-26-704(11), also turns on a "natural person" with a written agreement, so the row's reading is consistent with it. The state's 2021 piggyback rule (in `edu-rent-tax-co`) reaches only local taxes collected with the state's. Lakewood collects its own taxes, so the row's "the city's taxes are separate" is right. 3.03.040(A) incorporates 3.01.230 to 3.01.280 and Part 5, so 3.01.240, 3.01.250 and 3.01.510 apply to both taxes, as the row says. 3.01.250(B)'s joint liability for a third-party collector of lodging payments is stated accurately.
- **Property maintenance code and state habitability:** 102.2, 109.2, 109.3, 304.14 and 602.3 are paraphrased accurately from the replacement text in 14.19.040. The row states the 68-degree floor only where the lease furnishes heat, and the October 31 to May 31 period and both exceptions. Its last paragraph says the state's "no minimum indoor temperature" sentence is about state law. It does not say the city displaces the state's heating rules, which still apply. The proposed "Exception due to local rule" flag on `edu-heating-duty-co` is appropriate, as for Frederick, Boulder and Denver.
- **Vacant property registration for a unit between leases:** 15.03.010(L) has no exception for a rental between tenants. The exclusions are permitted rehabilitation and the regulations, which are not in the corpus. The row says so and gives the cautious course without overstating it. It states the registration clock correctly: 30 days after the property first meets the definition, which itself needs more than 30 days without lawful inhabitants. The candidate flag on `edu-no-landlord-registration-rule-co` isn't needed. On 020(C)(2)'s words, "residing within 25 miles" attaches to "any other designated natural person", so an owner may be the agent wherever they live. The row's "cautious course is to name a local agent" is advice, not a requirement, and the state sentence describes state law.
- **Marijuana and 18-18-406:** (3)(a)(II)(A) is quoted rightly: knowingly grow, or knowingly allow, more than twelve plants on or in a residential property. (II)(B)'s exception needs a local law expressly permitting more than twelve, and 9.43.085(A)(4) caps the residence at six. The row's six-plant limit and its cautious course on "cause, allow, or permit" are right. The parent's constitutional six-plant point agrees with it.
- **31-15-401(1)(c):** a municipal ordinance may impose liability on the owner for a tenant's nuisance only after notice to both the owner and the tenant. The parent `edu-nuisance-co` states this, but the Lakewood nuisance row doesn't. The Fort Collins and Denver nuisance rows do (finding below).
- **Smoking:** 9.38.030(A)(15) matches C.R.S. 25-14-204(1)(p). The state entryway rule (25-14-203(7), 204(1)(ff)) is described accurately and without deciding the apartment question.
- **Benchmarking:** 25-7-142(2)(j) is 50,000 sq ft, and single-family homes, duplexes and triplexes are excluded. That is right.
- **Woodburning:** 25-7-106.3(1) and (2) are read accurately. The row's "may also" is properly hedged.

## FINDINGS

### edu-lodging-tax-lakewood: MINOR (sales tax license: the code's exception and the fee's adjustment left out)

Source, 3.01.310(F): "Exceptions. No License is required for any Person/Business that: 1. Is an informal commercial enterprise with an annual income of less than $5,000.00; or ..." 3.01.310(E)(3) and (G): a license lasts "Two years from the date of issuance". 3.01.320: "A nonrefundable fee, in the amount of $20.00 ... A. Beginning in November 2024 and thereafter annually, the Chief Financial Officer will review and evaluate the license fee ... the Chief Financial Officer may increase the license fee by up to $5.00."

The row states the $20 fee as fixed, and it drops the code's one exception to the license.

Replace:
> - Get a city sales and use tax license before you start, one for each location ($20; a $30 late charge if you apply more than 30 days after you start), and report changes within 30 days (sections 3.01.310, 3.01.320).
with:
> - Get a city sales and use tax license before you start, one for each location (a $20 fee as the code prints it, which the city may raise each year; a $30 late charge if you apply more than 30 days after you start). Renew it every two years, and report changes within 30 days. An informal enterprise with annual income under $5,000 needs no license (sections 3.01.310, 3.01.320).

### edu-lodging-tax-lakewood: MINOR (citation row names 3.01.250(A) only; the row relies on 3.01.250's opening, (B) and (C), and on 3.01.430's introduction)

Source, 3.01.250(B)(2)(a): "Third-Party Collectors are deemed to be collection agents for the city ... Third-Party Collectors and the Retailers for which Third-party Collectors collect, withhold and/or remit Taxes hereunder are jointly liable". 3.01.250(C)(1): "every Taxpayer shall make a Return and payment of taxes to the city before the 20th day of each month for the preceding calendar month." 3.01.430: "This section sets forth the only exemptions ... shall not be expanded by implication or similarity ... clear and convincing evidence."

In `citations-local-CO.csv`, in `citation`, replace:
> Lakewood Municipal Code §§ 3.01.230, 3.01.240, 3.01.250(A), 3.01.310, 3.01.320, 3.01.410(A), 3.01.420(M), 3.01.430(I), 3.01.510 (Sales and Use Tax Code)
with:
> Lakewood Municipal Code §§ 3.01.230, 3.01.240, 3.01.250, 3.01.310, 3.01.320, 3.01.410(A), 3.01.420(M), 3.01.430 (introduction and (I)), 3.01.510 (Sales and Use Tax Code)

### edu-vacant-property-registration-lakewood: MINOR (service response fee trigger stated wider than the defined term)

Source, 15.03.030(D): "The City shall assess a service response fee for any Vacant Property that has been the subject of one or more Service Responses in the preceding six months." 15.03.010(J): "Service Response means: 1. Any police-initiated call for emergency service to a Vacant Property that results in a criminal justice record being generated. 2. A City of Lakewood enforcement action against a Vacant Property or an Owner in response to either a call for emergency or code enforcement services to a Vacant Property, or in response to a citizen complaint about a Vacant Property that is a verified violation of this Chapter. 3. A City of Lakewood enforcement action ... in response to ... an activity occurring within a Vacant Property's surrounding neighborhood ... associated with the Vacant Property".

"A police or code enforcement response" takes in any police visit. The fee needs a criminal justice record or a city enforcement action.

Replace:
> a service response fee is due with the registration fee if the property had a police or code enforcement response in the past six months
with:
> a service response fee is due with the registration fee if, in the past six months, a police-initiated emergency call to the property produced a criminal justice record or the city took enforcement action after a call or complaint about it

### edu-weeds-rubbish-rodents-lakewood: MINOR (state rule on owner liability for a tenant's nuisance not stated; Fort Collins and Denver rows state it)

Source, C.R.S. 31-15-401(1)(c): "To declare what is a nuisance and abate the same and to impose fines upon parties who may create or continue nuisances or suffer nuisances to exist; except that a municipal ordinance may impose liability on the owner of real property for a nuisance committed on the property by a tenant in lawful possession of the property only if the municipality notifies the property owner and tenant of the nuisance before a fine or other liability is imposed". L.M.C. 9.80.080(A): the posted notice is mailed "to the owner of such property"; 9.80.090(A) makes "the person or persons responsible" liable, with the costs a lien on the property.

The row tells a landlord that costs, fees and a lien follow a tenant's weeds, junk or rodents. It doesn't give the state limit, which the place's other nuisance rows state, leaving its reach over a home rule city to the courts (`edu-public-chronic-nuisance-fort-collins`). Lakewood is a home rule city.

Replace:
> Colorado's entry on nuisance fines explains when you can recover a nuisance fine and abatement costs from a tenant who caused the nuisance.
with:
> Colorado law says a city may hold you liable for a nuisance committed by a tenant in lawful possession only if it notifies both you and the tenant before imposing a fine or other liability (C.R.S. 31-15-401(1)(c)). Lakewood is a home rule city, and whether that state rule limits its own code is for the courts, so the cautious course is to act on any notice at once. Colorado's entry on nuisance fines explains when you can recover a nuisance fine and abatement costs from a tenant who caused the nuisance.

In `notes`, replace:
> Whether C.R.S. 31-15-401(1)(c) (notice to owner and tenant before liability for a tenant's nuisance) limits this home-rule city's chapter was not checked; not stated.
with:
> C.R.S. 31-15-401(1)(c) read 2026-12-03 (crs2026-title-31.txt): notice to owner and tenant before liability for a tenant's nuisance; stated as in the Fort Collins and Denver rows, its reach over a home rule city left to the courts.

In `citations-local-CO.csv`, add:
> edu-weeds-rubbish-rodents-lakewood,LANDLORD_EDUCATION,0843000,C.R.S. § 31-15-401(1)(c),READ,NEEDS_REVIEW,,2026-12-03,,"Read 2026-12-03 (state corpus, crs2026-title-31.txt). Notice to owner and tenant before liability for a tenant's nuisance; reach over a home rule city is for the courts."

## OK

- `edu-short-term-rental-lakewood`: 5.55 read whole. The license, primary residence, "A long-term renter is not an 'Owner'", one contract at a time, application contents, notice to neighbors, renewal, revocation grounds, penalties and the general penalty are all accurate.
- `edu-property-maintenance-code-lakewood`: the 14.19.040 replacement text is paraphrased accurately, the penalty and each-day rule are from 14.19.050, and the interplay is right (above).
- `edu-energy-benchmarking-lakewood`: 14.30 read whole. Deadlines, owner definition, state-schedule rule, exemptions, the $2,000 penalty, lien and the 14-day appeal are accurate, and so is the state threshold.
- `edu-water-sewer-owner-liable-lakewood`: 13.04.080(A) to (F) are accurate, and so are the service entities in 13.04.010(B) and 13.04.090.
- `edu-trash-containers-removal-lakewood`: 8.14 read whole. Containers, dumpster triggers, storage, weekly removal, the 72-hour notice, fees and lien amounts are accurate, and the state receptacle rule (38-12-505(1)(b)(IX)) is described rightly.
- `edu-sidewalk-snow-lakewood`: 9.31 read whole; accurate.
- `edu-vehicles-parking-lakewood`: 9.80.010, 9.80.020(B) to (D), (G), 9.80.050 to 9.80.090 and 9.80.140 are accurate.
- `edu-graffiti-lakewood`: 9.85 read whole. The five-day notice, hearing, city removal, fees and lien are accurate, and so are "no fine in the chapter" and 15.03.060(B).
- `edu-smoking-common-areas-lakewood`: 9.38 read whole and the state provisions read. Accurate, and the two open questions are stated with the cautious course.
- `edu-home-marijuana-grow-lakewood`: 9.43.020, 9.43.040 and 9.43.085 are accurate, and 18-18-406(3)(a)(II) is right (above).
- `edu-solid-fuel-high-pollution-days-lakewood`: 8.12 read whole and 25-7-106.3 read. Accurate.
- `edu-animal-noise-dog-license-lakewood`: 9.52.080 and 6.04.015 to 6.04.017 are accurate.
- `edu-discarded-appliances-lakewood`: 9.26.010 is accurate, seller exception included.
- `edu-lodging-tax-lakewood` and `edu-vacant-property-registration-lakewood`: apart from the findings above, accurate.
