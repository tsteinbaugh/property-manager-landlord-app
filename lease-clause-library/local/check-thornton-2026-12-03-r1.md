# Independent check, round 1 (SOP rule 80): 17 Thornton rows, 2026-12-04

Checker: a fresh agent that did not draft the rows. Read only: no CSV edits, nothing fetched. Sources, all from disk:
- `~/local-corpus-build/CO/thornton/code-2026-12-03/derived/columns.txt` (the word-box column copy), sections read whole: 1-8; 1-13 to 1-19; 6-37, 6-53, 6-54, 6-102; 10-160, 10-161 (113.4, 907.9, 907.9.1 with exceptions 1-4), 10-178; 10-300, 10-306, 10-307, 10-311 to 10-316; 18-54, 18-173, 18-174; 18-901 (Short-term rental, Family, Dwelling unit, Accessory dwelling unit); 22-61 to 22-65; 26-389(12), 26-391(a), (b), (d)(1)-(3), 26-466 to 26-469; 38-297(a), (l), (n); 38-298; 38-386 (vehicle definitions); 38-387, 38-388, 38-391, 38-393, 38-394, 38-396; 38-400; 38-421, 38-430; 38-444, 38-452, 38-453; 38-457 to 38-462; 38-972; 38-994; 58-56 to 58-61, 58-63 to 58-65; 70-106, 70-117; 74-122 to 74-125. Article headings checked (38-387 to 38-453 sit in Article X; the municipal court is a qualified court of record).
- State corpus (2026 C.R.S.): 13-10-113 (whole); 18-3-414.5(1)(a); 18-18-406(2), (3); 25-14-204(1)(p); 29-20-111 (whole); 29-35-401, 29-35-402 (whole), 29-35-403 (whole); 31-15-401(1)(c), (d).
- Parent rows in `lease-clauses.csv`: `snow-removal`, `permitted-occupants`, `smoking-policy`, `edu-no-sex-offender-occupancy-rule-co`, `edu-rent-tax-co`, `edu-cannabis-co`, `edu-accessory-dwelling-unit-co`, `edu-heating-duty-co`, `edu-fire-code-standard-co`, `edu-municipal-utility-lien-co`, `edu-nuisance-co`.

**Result: 0 serious, 13 minor findings in 9 rows (8 bodyText replacements, 1 notes replacement, 1 citation note fix, 4 citation rows added).**
- Quotes match the column copy. No row says local law overrides state law; the household and ADU rows say the state rule controls, which is right (29-20-111(2)-(4): mixed concern, home rule cities included; 29-35-403(2)(b), (4)). No research or team notes in any title or bodyText.
- **Penalties:** 1-8(a) (fine only) and 1-8(b)/(c) (fine, up to 364 days, or both) are applied to the right sections (18-174(a), 26-468(c), 38-387, 38-458, 58-58, 70-117, 22-62 and 10-178/113.4 name 1-8(a); 38-994 names 1-8(b); 38-298 and 38-972 have none, so 1-8(c)). "$2,650, adjusted for inflation each January 1" states 13-10-113(1)(a)-(b) right (adjusted from January 1, 2014). 6-37's printed one year with the state's 364-day cap is right. The administrative civil penalties are claimed only for provisions 1-13(b) lists (Ch. 10, Ch. 18 Art. IV, 38-393, 38-394, 38-396, 38-421, 38-444, 38-462(a), 70-106).
- **31-15-401(1)(c):** the nuisance property row states it in the statute's terms and correctly contrasts 38-994's notice to owner and occupants with 38-391(a) and 1-14/1-15. "For the courts" on its reach over a home rule city is consistent with Fort Collins and Longmont. The weeds row's version drops two of the statute's conditions (below).
- **Subject jurisdiction (29-35-402(21)(a)):** what disk can settle: the statute's test (population of 1,000 or more "as reported by the state demography office", and within a metropolitan planning organization) and that Thornton is a municipality (Census place file: incorporated place, Adams and Weld Counties; home rule). What it can't: no state demography office figure is in the corpus (the Census files hold housing counts, not that office's population report; `places-CO.csv`'s 13,320 renter-occupied homes is an ACS order figure), and no source on disk says which municipalities are in an MPO (the C.R.S. names the Denver regional council of governments in titles 32 and 43 but not as an MPO with a member list). The row's "appears to be one", with the state entry pointing to exempt parcels, is the right hedge; the open item in the notes stands.
- **Chapter 18 caveat:** present in the STR, offender, household and ADU rows; missing in the lodging tax row, which cites 18-54(d)(4)c (below). The pet, weeds and vehicle rows correctly note that their district references point to the current Development Code.
- **Offender rows narrow:** (d)(2) is stated as reaching only sexually violent predators and only with knowledge, with all three (e)(2) exceptions; (d)(3)'s registrants are those required to register with the Thornton Police Department, as written.
- **Snow:** the row's account of the library clause matches `snow-removal`.

## FINDINGS

### edu-neglected-derelict-buildings-thornton: MINOR (ungrammatical sentence; stay conditions dropped)

Source, 10-316(b)(1): "Any owner who fails to designate an agent to accept service or who fails to file a registration statement as required by this section is subject to a separate civil penalty of not more than $500.00 per day for each day the owner has failed to designate an agent or remains unregistered, up to a maximum total of $15,000.00. If the owner is in compliance with the registration requirements at the time of the initial hearing pursuant to this section, and it is the first time that the owner has failed to comply with this section, this penalty shall not exceed $500.00."

"failing to costs" is missing words.

Replace:
> failing to costs up to $500 a day, to a total of $15,000.
with:
> failing to do so costs up to $500 a day, to a total of $15,000 (no more than $500 for a first failure corrected by the initial hearing).

Source, 10-312(c)(3): "Except for placement on the neglected and derelict building list in accordance with Section 10-314(b) and the requirements under Section 10-316, all further enforcement action under this code shall be stayed if the building official approves the remedial plan and the owner: a. Complies with the approved remedial plan; b. Complies with all property related provisions of the City Code with regard to that property; and c. Pays all fees and penalties related to or arising out of any violation of Section 10-311."

Replace:
> an approved plan that is followed stays further enforcement.
with:
> an approved plan stays further enforcement, apart from the list and the agent registration below, while you follow it, comply with the city's property rules and pay the related fees and penalties.

### edu-fire-alarms-apartments-thornton: MINOR (sprinkler exception's installation standard dropped)

Source, 10-161, 907.9.1 exception 2: "A separate fire alarm system is not required in buildings that are equipped throughout with and approved supervised automatic sprinkler system installed in accordance with Section 903.3.1.1 or 903.3.1.2 and having a local alarm to notify all occupants."

The row's version reaches any approved sprinkler system, widening the exception.

Replace:
> in a building equipped throughout with an approved, supervised automatic sprinkler system with a local alarm to notify all occupants;
with:
> in a building equipped throughout with an approved, supervised automatic sprinkler system installed under fire code section 903.3.1.1 or 903.3.1.2, with a local alarm to notify all occupants;

### edu-sidewalk-snow-thornton: MINOR (subsection (b) binds the owner, agent or tenant, not everyone)

Source, 70-106(b): "It shall be unlawful for any owner or the agent or the tenant of such owner of any lot, block, or parcel of land within the city to deposit or cause to be deposited any snow, sleet, ice, or other obstruction onto a public street or sidewalk ..."

Replace:
> No one may put snow, sleet or ice onto a public street or sidewalk, or against a fire hydrant or traffic control device, so as to interfere with traffic or block drainage along the street (section 70-106(b)).
with:
> The owner, agent or tenant may not put snow, sleet or ice onto a public street or sidewalk, or against a fire hydrant or traffic control device, so as to interfere with traffic or block drainage along the street (section 70-106(b)).

In `citations-local-CO.csv`, add:
> edu-sidewalk-snow-thornton,LANDLORD_EDUCATION,0877290,Thornton City Code § 38-994(c)(1)b.17 (nuisance activity: snow and ice),READ,NEEDS_REVIEW,,2026-12-04,,"Read 2026-12-04. Snow, ice and other obstructions under 70-106, 38-207 and 70-76 are nuisance activity per se under the nuisance property code."

### edu-water-sewer-owner-liable-thornton: MINOR (deposit refund is discretionary)

Source, 74-122(d): "The deposit may be refunded if and when charges have been timely paid for a period of 12 months."

Replace:
> refundable after 12 months of timely payment (section 74-122(d)).
with:
> which may be refunded after 12 months of timely payment (section 74-122(d)).

In `citations-local-CO.csv`, in `notes`, replace:
> deposit, refundable after 12 months (d).
with:
> deposit, which may be refunded after 12 months of timely payment (d).

### edu-weeds-blight-thornton: MINOR (continuing order misdescribed; state notice rule loosened; citation missing)

Source, 38-400(d)(3)b: "In cases where the basis of the violation is noncompliance with Section 38-444, the city may request, and the city manager or designee may issue, an order denoted as a continuing order. Any continuing order issued shall remain in effect for one year ..." and (d)(3)a: "If the city is seeking a continuing order ... evidence shall be presented establishing the public necessity for such order, which evidence may include, but not be limited to, that the property subject to the order is vacant, foreclosed, or abandoned, or is property where the owner has demonstrated a pattern of repeatedly failing to comply with administrative orders."

A continuing order needs a weed violation and shown public necessity, not repeated weed violations.

Replace:
> for repeated weed violations it may issue a continuing order lasting one year.
with:
> for a weed violation, where the city shows a public need (for example a vacant property or an owner's pattern of ignoring orders), it may issue a continuing order lasting one year.

Source, C.R.S. 31-15-401(1)(c): "a municipal ordinance may impose liability on the owner of real property for a nuisance committed on the property by a tenant in lawful possession of the property only if the municipality notifies the property owner and tenant of the nuisance before a fine or other liability is imposed".

Replace:
> State law lets a city impose liability on you for a nuisance your tenant commits only if it first notifies both you and the tenant (C.R.S. 31-15-401(1)(c));
with:
> State law lets a city impose liability on you for a nuisance committed on the property by a tenant in lawful possession only if it notifies both you and the tenant before a fine or other liability is imposed (C.R.S. 31-15-401(1)(c));

The bodyText cites 38-994(c)(1)b.16, which has no citation row.

In `citations-local-CO.csv`, add:
> edu-weeds-blight-thornton,LANDLORD_EDUCATION,0877290,Thornton City Code § 38-994(c)(1)b.16 (nuisance activity: accumulation of junk and litter),READ,NEEDS_REVIEW,,2026-12-04,,Read 2026-12-04. Accumulation to constitute nuisance under 38-396 is nuisance activity per se under the nuisance property code.

### edu-vehicles-parking-thornton: MINOR (cited section has no citation row)

The bodyText cites "section 38-994(c)(1)b.14, b.18 to b.20"; the row has no 38-994 citation row. Source, 38-994(c)(1)b.14: "Motor vehicle repair, service, or maintenance at any residential property or upon the adjacent public right of way."; b.18-20: "Recreational vehicle and trailer parking violations, TCC §§ 38-430."; "Prohibited vehicle violations, TCC §§ 38-421(6)."; "Tow truck violations in residential areas, TCC §§ 38-421(7)."

In `citations-local-CO.csv`, add:
> edu-vehicles-parking-thornton,LANDLORD_EDUCATION,0877290,"Thornton City Code § 38-994(c)(1)b.14, b.18 to b.20 (nuisance activity: vehicles)",READ,NEEDS_REVIEW,,2026-12-04,,"Read 2026-12-04. Motor vehicle repair, service or maintenance at a residential property or the adjacent right of way (b.14); RV and trailer parking under 38-430 (b.18); prohibited vehicles under 38-421(6) (b.19); tow trucks under 38-421(7) (b.20): nuisance activity per se."

### edu-registered-offenders-thornton: MINOR (cited statute has no citation row)

The bodyText cites "C.R.S. 18-3-414.5" (38-972(d)(1): "found to be a sexually violent predator pursuant to C.R.S. § 18-3-414.5 et seq."); there is no citation row for it. Read in the state corpus: 18-3-414.5(1)(a) defines a "sexually violent predator" as an offender convicted of listed sexual offenses who meets the section's further criteria and assessment.

In `citations-local-CO.csv`, add:
> edu-registered-offenders-thornton,LANDLORD_EDUCATION,0877290,C.R.S. 18-3-414.5 (sexually violent predators),READ,NEEDS_REVIEW,,2026-12-04,,"Read (1)(a) 2026-12-04 in the 2026 C.R.S. title 18 (state corpus): the definition of sexually violent predator, which 38-972(d)(1) adopts by reference; the row states only that reference."

### edu-home-marijuana-grow-thornton: MINOR (state 12-plant rule stated without its exceptions)

Source, C.R.S. 18-18-406(3)(a)(II)(B): "Except as provided in section 25-1.5-106 (8.5)(a.5)(I) or section 25-1.5-106 (8.6)(a)(I.5) for a medical marijuana patient or a primary caregiver with a twenty-four-marijuana-plant-count exception to subsection (3)(a)(II)(A) of this section, it is not a violation of subsection (3)(a)(II)(A) of this section if a county, municipality, or city and county law expressly permits the cultivation ... of more than twelve marijuana plants ..."; (3)(b)(I): "It is not a violation of this subsection (3) if: (I) The person is lawfully cultivating medical marijuana pursuant to the authority granted in section 14 of article XVIII of the state constitution in an enclosed and locked space;"

Thornton's own 12-per-lot cap binds whatever the state exceptions allow, so the practical advice holds, but the state sentence should carry its exceptions.

Replace:
> more than 12 plants on or in a residential property (C.R.S. 18-18-406(3)(a)(II)(A)).
with:
> more than 12 plants on or in a residential property, with narrow exceptions for some medical marijuana patients and caregivers (C.R.S. 18-18-406(3)(a)(II), (3)(b)); the city's 12-plant cap per lot applies in any case.

### edu-lodging-tax-thornton: MINOR (Chapter 18 caveat missing)

The bodyText's license sentence rests on 18-54(d)(4)c, in the printed 2011 Development Code that the other Chapter 18 rows flag (needs-taylor item 25); this row's notes don't.

In `notes`, replace:
> Compare edu-lodging-tax-lakewood, edu-lodging-tax-longmont. Basis:
with:
> Compare edu-lodging-tax-lakewood, edu-lodging-tax-longmont. CHAPTER 18 CAVEAT: the license sentence cites 18-54(d)(4)c in the printed Chapter 18, the 2011 Development Code (Ord. No. 3165, newest amendment Ord. No. 3679, October 22, 2024), which seems out of date (needs-taylor item 25); recheck it against the current Development Code before VERIFIED. Basis:

## OK

- edu-short-term-rental-thornton
- edu-nuisance-property-thornton
- edu-household-definition-thornton
- edu-accessory-dwelling-thornton
- edu-trash-carts-thornton
- edu-pet-limits-thornton
- edu-smoking-common-areas-thornton
- edu-solid-fuel-high-pollution-days-thornton
