# Independent check, round 1 (SOP rule 80): 15 Pueblo rows, 2026-12-04

Checker: a fresh agent that did not draft the rows. Read only: no CSV edits, nothing fetched. Sources, all from disk:
- `~/local-corpus-build/CO/pueblo/code-2026-12-03/derived/columns.txt` (the drafter's column-split copy, printed section by section with `tools/sc.py`), and `derived/ocr-joined.txt` for scanned page 813 (12-3-12 to 12-3-23). Sections read whole: 1-1-5; 1-2-1; 1-2-4; 1-2-7; 4-1-1 to 4-1-27 (4-1-2, 4-1-9, 4-1-11 in full; the rest by heading and opening text); 4-7-1, 4-7-2; 4-8-1 to 4-8-9; 4-9-1 to 4-9-11; 4-13-1 to 4-13-5 (4-13-2(a) to (n)); 7-1-1 to 7-1-4; 7-3-1, 7-3-5, 7-3-16, 7-3-39 to 7-3-44; 7-4-1 to 7-4-5; 7-6-1 to 7-6-14; 9-1-2; 9-5-1 to 9-5-9; 9-13-3, 9-13-6, 9-13-12; 11-1-103; 11-1-201; 11-1-405; 11-1-607(a) to (d)(1); 11-4-1, 11-4-9, 11-4-20, 11-4-31 to 11-4-33, 11-4-43; 11-9-2, 11-9-7 to 11-9-9; 12-3-14 to 12-3-16, 12-3-21, 12-3-22, 12-3-28, 12-3-30 (chapter 12-3 headings checked for a penalty section; none besides 12-3-30); 12-11-9; 14-4-21(15) to (17), 14-4-61, 14-4-76(15), 14-4-85(g), (h); 14-9-1 to 14-9-14; 16-6-21; 16-12-11; 17-2-2(20), (22); 17-4-10; 17-4-27, 17-4-28; 17-7-3; 17-15-20, 17-15-30 to 17-15-34.
- State corpus (2026 C.R.S., `~/local-corpus-build/CO/_state/statutes/` and `read/`): 18-18-406(3); 25-1.5-106(8.5)(a.5)(I), (8.6)(a)(I.5); 25-14-204(1)(p), 25-14-205(1); 30-11-107.5(1); 31-15-401(1)(c), (d); 38-12-402(1); 38-12-503(1), (2), (10); 38-12-505(1)(b)(IX); 38-12-506.
- Library rows: `edu-nuisance-co`, `edu-no-recycling-notice-rule-co`, `edu-maintenance-duty-shift-co`, `edu-habitability-operational-duties-co`, `edu-municipal-utility-lien-co`, `edu-no-landlord-registration-rule-co`, `edu-security-devices-co`, `no-sublet-assign`, `snow-removal`, `no-disturbance`, `pet-policy`, `landscaping-irrigation`, `parking-vehicle-rules`.
- Drafter's notes: the decision log's "Pueblo: rows drafted (2026-12-04)"; the 54 Pueblo citation rows in `citations-local-CO.csv`.

**Result: 1 serious and 13 minor findings in 10 rows (14 text replacements, 4 citation rows added); 5 rows OK.**

- **Quotes** match the column copy (and the OCR for 12-3-14 to 12-3-16) in every row. Some quotes stop before the end of the code's sentence (11-1-201(a)(4), 17-2-2(20)(a)); the words quoted match and the cut doesn't change the meaning.
- **No row says local law overrides state law.** The home grow row applies the state plant limits; the smoking row adds the state Clean Indoor Air Act. But the trash row's closing advice would have the lease do what state habitability law voids (serious, below). No research or team notes, process words, rule numbers or row ids in any title or bodyText.
- **Penalties:** each row's penalty is matched to its own chapter's section: 1-2-1 and 11-1-103 (Class 1 and 2), 4-8-8 (Class 1, $25 surcharge), 4-9-9 (Class 1, strict liability), 7-3-16 (no class, up to $1,000, $50 surcharge), 7-4-5 ($50 to $1,000, $25), 7-6-12, 9-13-12, 11-4-20 (Class 2), 14-9-13 (up to $1,000), 17-7-3 (up to $1,000, strict liability, $25 for 17-4-27 and 17-4-28). Pueblo's own code prints 364 days for Class 1 (11-1-103(b)), so no row applies or needs the state cap, and the 13-10-103 home rule point doesn't arise.
- **Drafter's open points:**
  - 11-4-1(1) "owner" of an animal against a landlord: the definition reaches "any person who permits or suffers any animal to remain on or about his or her premises for a period of thirty (30) days". Whether a landlord's rental is "his or her premises" is for the courts; the row should give the cautious course (below).
  - 7-3-16(4) and the lease: the city keeps the owner liable, but state law voids a lease term shifting the trash service duty (below).
  - 9-13 alarm row (UNSURE in the findings): the reading is right; 9-13-3(8) and 9-13-6(g) are quoted exactly.
  - 4-9-1(4) against (11) (consecutive days against "a total"): the cautious course (register) holds.
  - 17-15-20(2)(b) "150 contiguous feet": quoted as printed, right.

## FINDINGS

### edu-trash-collection-pueblo: SERIOUS (the closing advice lets the lease shift weekly collection to the tenant, which state law voids)

Source, C.R.S. 38-12-505(1)(b)(IX): a residential premises is deemed uninhabitable if it substantially lacks "An adequate number of appropriate exterior receptacles for garbage, waste, and rubbish, in good repair and scheduled to be serviced and emptied at sufficient intervals to ensure containment and proper disposal of all trash, waste, and rubbish".

Source, C.R.S. 38-12-503(10): "Except as set forth in this part 5, any agreement waiving or modifying any right, remedy, obligation, or prohibition provided in this part 5 is void as contrary to public policy."

Source, C.R.S. 38-12-506(1): "For a single-family residence premises for which a landlord does not receive a subsidy from any governmental source, a landlord and tenant may agree in writing that the tenant is to perform specific repairs, maintenance tasks, alterations, and remodeling necessary to comply with section 38-12-503, subject to the following requirements: (a) The agreement of the landlord and tenant is entered into in good faith and is set forth in a writing that is separate from the rental agreement, signed by the parties, and supported by adequate consideration; and (b) The tenant has the requisite skills ..."

Source, P.M.C. 7-3-16(4): "Every real property owner remains liable for violations of obligations imposed upon an owner by this Chapter even though an obligation is also imposed on the occupant of the property and even though the owner has by agreement imposed on the occupant the duty of maintaining the property or furnishing required containers and collection."

The row's last sentence tells the landlord that "if the tenant is to arrange it, say so in the lease". The parent rows (`edu-no-recycling-notice-rule-co`, `edu-maintenance-duty-shift-co`) say this habitability duty "cannot be waived or shifted to the tenant by the lease". The city rule only adds owner liability; it can't make a lease shift valid under state law. The row has to say the state rule controls.

Replace:
> Colorado's habitability law already makes enough trash receptacles, on a frequent enough service schedule, your duty (see Colorado's entry on trash receptacles). So arrange collection at least weekly with a city-licensed collector yourself, or, if the tenant is to arrange it, say so in the lease and check that it happens, since you remain liable either way.
with:
> Colorado's habitability law already makes enough exterior trash receptacles, serviced and emptied often enough, your duty, and a lease term shifting that duty to the tenant is void, except under a separate signed agreement for a single-family home that receives no government subsidy (C.R.S. 38-12-505(1)(b)(IX), 38-12-503(10), 38-12-506; see Colorado's entries on trash receptacles and on shifting repair duties). So arrange collection at least every seven days with a city-licensed collector yourself. Under the city's code you remain liable even where the tenant has also taken on the duty (section 7-3-16(4)).

In `citations-local-CO.csv`, add:
> edu-trash-collection-pueblo,LANDLORD_EDUCATION,0862000,"C.R.S. 38-12-505(1)(b)(IX), 38-12-503(10), 38-12-506 (trash receptacles a habitability characteristic; waivers void; single-family exception)",READ,NEEDS_REVIEW,,2026-12-04,,"Read 2026-12-04 in the 2026 C.R.S. title 38 (state corpus). Premises uninhabitable if substantially lacking adequate exterior receptacles scheduled to be serviced and emptied at sufficient intervals (505(1)(b)(IX)); any agreement waiving or modifying a part 5 obligation void except as part 5 provides (503(10)); tenant may take on specific work only by a separate signed writing with consideration, for an unsubsidized single-family residence, tenant having the skills, never endangering health or safety (506)."

### edu-owner-liable-tenant-nuisance-pueblo: MINOR (7-1-3(c)'s condition and 7-1-3(d)'s "entity failed to comply" dropped; 1-1-5's lead-in narrowed; the state notice rule stated for "every city")

Source, 7-1-3(c): "In the event that the Mayor or the Health Officer determines that the City may be unable to abate the nuisance due to the actual or anticipated expense to the City, the City may initiate a civil action against the owner and/or occupant ..." Source, 7-1-3(d): "... upon showing that such member, officer and/or director knew or should have known of the order and the entity failed to comply."

Replace:
> The city may also sue the owner or occupant, and where the record owner is an entity, its members, officers or directors who knew or should have known of the order may be held jointly and severally liable,
with:
> If the Mayor or Health Officer finds the city may be unable to abate the nuisance because of the expense, the city may also sue the owner or occupant, and where the record owner is an entity that failed to comply with the order, its members, officers or directors who knew or should have known of the order may be held jointly and severally liable,

Source, 1-1-5: "In the construction of this Code and of all ordinances, the following definitions shall be observed, unless the context clearly indicates otherwise: ... (18) The word owner applied to a building or land shall include any part owner, joint owner, tenant in common, joint tenant, contract purchaser or lessee of the whole or of a part of such building or land."

Replace:
> Unless a chapter defines it otherwise, "owner" in the code includes a lessee
with:
> Unless the context clearly indicates otherwise, "owner" in the code includes a lessee

Source, C.R.S. 31-15-401(1)(c): "except that a municipal ordinance may impose liability on the owner of real property for a nuisance committed on the property by a tenant in lawful possession of the property only if the municipality notifies the property owner and tenant of the nuisance before a fine or other liability is imposed". Whether it reaches a home rule city isn't settled (Greeley's row says "for the courts"); Pueblo's own 1-2-7 makes that moot here, but the row shouldn't say "every city".

Replace:
> Colorado law sets the same notice rule for every city (C.R.S. 31-15-401(1)(c)).
with:
> Colorado law sets the same notice rule among its municipal powers (C.R.S. 31-15-401(1)(c)).

### edu-home-marijuana-grow-pueblo: MINOR (the ten-day notice offense applies only to nuisances that aren't per se; the complaints nuisance is per se)

Source, 17-15-30(2): "Receipt by the City of three (3) or more sustained complaints within a ninetyday period that a property on which a home cultivation exists has violated this Article III shall be considered a nuisance per se." Source, 17-15-31: "Any violation of this Chapter designated herein as a nuisance per se ... may be summarily abated pursuant to Pueblo Municipal Code Section 7-1-1 et seq. without right of appeal." Source, 17-15-32(1): "With regard to all violations of this Chapter not designated as a nuisance per se, it shall be unlawful and a Class two municipal offense for the owner or the occupant of any property to permit, continue or suffer the existence of any nuisance ... for a period of ten (10) days after service by certified mail or posting on the property notice of the nuisance." Source, 17-15-34: unpaid abatement cost after 30 days "shall be charged against the owner of the property ... and be considered an unpaid debt owed to the City. Upon recording ... shall be and constitute a perpetual lien".

Replace:
> and three or more sustained complaints within 90 days make it a nuisance per se (section 17-15-30). It is a Class 2 municipal offense for the owner or the occupant to let such a nuisance continue for ten days after notice by certified mail or posting, and the city's abatement costs are charged against the owner of the property as a perpetual lien (sections 17-15-32, 17-15-34).
with:
> and three or more sustained complaints within 90 days make it a nuisance per se, which the city may abate summarily, without appeal (sections 17-15-30, 17-15-31). For a nuisance that isn't one per se, it is a Class 2 municipal offense for the owner or the occupant to let it continue for ten days after notice by certified mail or posting (section 17-15-32). Abatement costs left unpaid are charged against the owner of the property as a debt and, once recorded, a perpetual lien (section 17-15-34).

### edu-property-maintenance-code-pueblo: MINOR ("only" rests on 4-1-9 alone; the license rule it excepts from isn't stated)

Source, 4-1-11: "Except as specifically otherwise provided in this Code: (1) It shall be unlawful for any person to perform construction work ... without first having received the appropriate license or registration from the appropriate Board. (2) It shall be unlawful for any person to hire, employ, contract with or engage another person to perform any construction work unless the person so hired ... shall be licensed or registered as provided in this Code." Source, 4-1-2(m): "Construction work means and includes any and all work or services performed or to be performed in the building, constructing, altering, renovating, modifying, repairing, moving, wrecking, demolishing or adding additions to any building or structure." Source, 4-1-9: "The record owner of a single-family dwelling or manufactured home ... may perform construction work on such dwelling or manufactured home without a license provided the dwelling or manufactured home upon which the work is to be performed will be occupied by the owner as the owner's principal place of residence, and a permit is issued by the Department for such work."

Replace:
> Repairs. The code lets an owner do permitted work without a contractor's license only on a single-family dwelling or manufactured home that the owner will occupy as the owner's principal place of residence (section 4-1-9); that exception doesn't cover a rental.
with:
> Repairs. Unless the code provides otherwise, construction work, which includes repairing a building, needs a city license, and it is unlawful to hire an unlicensed person for it (sections 4-1-2(m), 4-1-11). An owner may do the work without a license, under a permit, on a single-family dwelling or manufactured home the owner will occupy as the owner's principal place of residence (section 4-1-9); that exception doesn't cover a rental.

In `citations-local-CO.csv`, add:
> edu-property-maintenance-code-pueblo,LANDLORD_EDUCATION,0862000,"Pueblo Municipal Code §§ 4-1-2(m), 4-1-11 (construction work defined; licenses required)",READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04. Construction work includes repairing any building or structure (4-1-2(m)); except as otherwise provided in the Code, unlawful to perform construction work without the appropriate license or registration, or to hire an unlicensed person for it (4-1-11(1), (2)); owner exception in 4-1-9."

### edu-smoking-common-areas-pueblo: MINOR (an exemption reaching apartment and condominium meeting rooms dropped)

Source, 7-6-8(a): "the following areas shall be exempt from the provisions of this Chapter: ... (4) Restaurants; attached bars; freestanding bars; apartment, condominium, hotel and motel conference or meeting rooms; and public and private assembly rooms, when these places are being used for private functions".

Replace:
> are exempt unless used as a licensed child care, adult day care or health care facility (sections 7-6-3(13), 7-6-8(a)(1)).
with:
> are exempt unless used as a licensed child care, adult day care or health care facility (sections 7-6-3(13), 7-6-8(a)(1)). An apartment or condominium building's conference or meeting rooms are also exempt while used for private functions (section 7-6-8(a)(4)).

### edu-weeds-pueblo: MINOR (the "land" exclusion dropped)

Source, 7-4-1(3): "Land shall mean all real property located within the jurisdictional boundaries of the City, except natural wildlife land areas, including the river trails system along the floodway of the Fountain and Arkansas Rivers, the Wild Horse and Dry Creek Arroyos, and land located within two hundred (200) feet of the high-water marks of Lake Minnequa."

Land within 200 feet of Lake Minnequa can include residential lots, so the exception matters.

Replace:
> The land runs from the center of the alley behind the lot to and including the curb and gutter in front or at the side (section 7-4-1(4)).
with:
> The land runs from the center of the alley behind the lot to and including the curb and gutter in front or at the side (section 7-4-1(4)). Natural wildlife land areas are excluded, among them the river trails along the Fountain and Arkansas Rivers' floodway, the Wild Horse and Dry Creek Arroyos, and land within 200 feet of Lake Minnequa's high-water marks (section 7-4-1(3)).

### edu-utility-liens-pueblo: MINOR (the Board of Water Works billing condition dropped)

Source, 16-6-21: "The sewer user charge shall be billed and collected monthly by the Board of Water Works with the monthly water bill; provided, however, that in cases when water is supplied by sources other than the Board of Water Works, the sewer user charge shall be billed and collected by the City's Department of Finance."

Replace:
> In Pueblo, the city's sewer charge is billed and collected by the Board of Water Works on the monthly water bill (Pueblo Municipal Code section 16-6-21).
with:
> In Pueblo, the city's sewer charge is billed and collected by the Board of Water Works on the monthly water bill, or by the city's Department of Finance where the water comes from another source (Pueblo Municipal Code section 16-6-21).

### edu-noise-disorderly-premises-pueblo: MINOR ((a)(6)'s exceptions dropped; the state police-call protection stated wider than 38-12-402(1))

Source, 11-1-201(a)(6): "This Subsection (a)(6) of this Section shall not apply to noise emanating from any publicly owned parks or facilities, nor from public or private property at an event for which the City has issued a revocable permit or a special event permit."

Replace:
> so that it is plainly audible 25 feet or more from the curb line next to the property (section 11-1-201(a)(1), (6)).
with:
> so that it is plainly audible 25 feet or more from the curb line next to the property, except from publicly owned parks or facilities or at an event with a city permit (section 11-1-201(a)(1), (6)).

Source, C.R.S. 38-12-402(1): "A landlord shall not include in a residential rental agreement or lease agreement for housing a provision authorizing the landlord to terminate the agreement, or to impose a penalty on or take any adverse action against a tenant, for calls made by the tenant for peace officer assistance or other emergency assistance in response to a situation involving unlawful sexual behavior, stalking, domestic violence, or domestic abuse. A residential rental agreement, lease agreement, or other agreement must not contain a waiver of the tenant's right to call for police or other emergency assistance."

The same finding was made for Greeley's chronic nuisance row (round 1).

Replace:
> and the bar on penalizing a tenant for calling the police.
with:
> and the bar on lease terms that penalize a tenant for calling the police or for emergency help in a situation involving domestic violence, domestic abuse, unlawful sexual behavior or stalking, or that waive the right to call (C.R.S. 38-12-402(1)).

In `citations-local-CO.csv`, add:
> edu-noise-disorderly-premises-pueblo,LANDLORD_EDUCATION,0862000,C.R.S. 38-12-402(1) (calls for police or emergency assistance),READ,NEEDS_REVIEW,,2026-12-04,,"Read 2026-12-04 in the 2026 C.R.S. title 38 (state corpus). No lease provision may let the landlord terminate, penalize or take adverse action against a tenant for calls for peace officer or other emergency assistance in a situation involving unlawful sexual behavior, stalking, domestic violence or domestic abuse; no agreement may waive the tenant's right to call for police or other emergency assistance."

### edu-vehicles-rvs-pueblo: MINOR (the collector's item exception from "inoperable vehicle" dropped)

Source, 17-4-28(a)(1): "The term inoperable vehicle does not include a registered and licensed or stickered collector's item kept by the owner on his or her private property for the purposes of maintenance, repair, restoration, rebuilding or renovation."

Replace:
> Collector's items and parts cars must be kept in an enclosed accessory building or a screened outdoor storage area in the rear yard.
with:
> A registered and licensed or stickered collector's item that its owner keeps on his or her own property for maintenance, repair or restoration isn't an inoperable vehicle, but collector's items and parts cars must be kept in an enclosed accessory building or a screened outdoor storage area in the rear yard.

### edu-pet-limits-pueblo: MINOR (11-4-32(h)'s agricultural exception dropped; 11-4-1(1)'s "owner" left without a cautious course)

Source, 11-4-32(h): "Nothing contained in Subsections (d), (e), (f) and (g) of this Section shall be construed to limit the number of animals kept or maintained upon land zoned for agricultural use, provided that said animals are kept or maintained in compliance with all applicable ordinances of the City."

Replace:
> no more than ten units in all, and no more than two units kept as pets (section 11-4-32).
with:
> no more than ten units in all, and no more than two units kept as pets; these counts don't limit animals on land zoned agricultural (section 11-4-32).

Source, 11-4-1(1): "Owner shall mean any person who owns, keeps or harbors any animal or any person who permits or suffers any animal to remain on or about his or her premises for a period of thirty (30) days." Source, 11-4-43(a): "It shall be unlawful and a Class 2 municipal offense for any person to own, keep or harbor an animal over the age of four (4) months within the City without obtaining a license for such animal."

Replace:
> If you allow pets, keep the number for the whole household within these limits.
with:
> If you allow pets, keep the number for the whole household within these limits, and have the tenant license each animal. The code counts as an animal's owner anyone who lets it stay on or about his or her premises for 30 days (section 11-4-1(1)); whether that reaches a landlord whose tenant keeps the animal is for the courts, so the cautious course is to treat the limits and licenses as yours to see to as well.

## OK

- edu-lodging-tax-pueblo
- edu-short-term-rental-pueblo
- edu-sidewalk-snow-pueblo
- edu-vacant-property-registration-pueblo
- edu-alarm-permits-pueblo
