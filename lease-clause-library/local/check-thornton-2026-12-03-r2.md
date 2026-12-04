# Independent check, round 2 (SOP rule 80): 17 Thornton rows, 2026-12-04

Checker: a fresh agent that did not draft the rows or run round 1. Read only: no CSV edits, nothing fetched. Sources, all from disk:
- `~/local-corpus-build/CO/thornton/code-2026-12-03/derived/columns.txt` (column copy), sections read whole: 1-8; 1-13 to 1-19; 6-37, 6-53, 6-54, 6-102 (and 6-103 to 6-105); 10-160; 10-161 (113.4, 907.9, 907.9.1 with exceptions 1-4); 10-178; 10-300, 10-301, 10-306, 10-307, 10-311 to 10-316; 18-4 (Enforcement, through (f)); 18-54; 18-173; 18-174; 18-901 (Accessory dwelling unit, Dwelling unit, Family, Short-term rental); 22-61 to 22-65; 26-389(12); 26-391(b); 26-466 to 26-469; 38-297; 38-298; 38-386 (vehicle definitions); 38-387 to 38-396; 38-400; 38-421; 38-430; 38-444; 38-452; 38-453; 38-457 to 38-462; 38-972; 38-994; 58-56 to 58-65; 70-106; 70-117; 74-122 to 74-126.
- State corpus (2026 C.R.S.): 13-10-113(1); 18-18-406(3)(a), (b); 25-14-204(1)(p); 29-20-111 (whole); 29-35-402(21); 29-35-403 (whole); 31-15-401(1)(c).

**Result: 1 serious, 8 minor findings in 8 rows.**
- **Round 1's fixes** (neglected buildings, fire alarms, snow, water, weeds, marijuana, lodging-tax notes, and the four added citation rows) are accurate against the sources, grammatical, and drop no exception. The water citation note fix is applied.
- **Quotes** match the column copy in every row.
- **State-law interplay:** the household and ADU rows correctly say the state rule controls (29-20-111(3), (4); 29-35-403(2)(b), (4)) and never call the city rule void. "For the courts" is used only for 31-15-401(1)(c)'s reach over a home rule city, the fire code's three-year start, and the offender lease-renewal question, all genuinely unsettled. No row says local law overrides state law. No research or team notes in any title or bodyText.
- **Chapter 18 caveat** is in the notes of the STR, lodging tax, offender, household and ADU rows.
- **New point:** 18-4(f), the Development Code's own penalty clause, says anyone who violates Chapter 18 "shall be subject only to the fines provided for in Section 1-8(a)". The ADU row claims jail under 1-8(b), (c) (below). The STR row's 1-8(a) is right.

## FINDINGS

### edu-accessory-dwelling-thornton: SERIOUS (Chapter 18 violations carry a fine only; no jail)

Source, 18-4(f): "If any person, including but not limited to the officers and agents of a corporation responsible for its actions or inaction and the partners or members of a partnership, firm or joint venture, shall violate or cause the violation of any of the provisions of this chapter, they and each of them shall be guilty of a separate offense for each and every day or portion thereof during which a violation is committed, permitted, or continues. Upon conviction thereof, any person, including but not limited to such partners, members, officers or agents, shall be subject only to the fines provided for in Section 1-8(a)."

18-173 sits in Chapter 18, so 1-8(c)'s default ("In the absence of provisions to the contrary") doesn't apply. The row says a violation can bring up to 364 days in jail.

Replace:
> A violation is also punishable by a fine of up to the state limit for municipal court fines (C.R.S. 13-10-113: $2,650, adjusted for inflation each January 1), up to 364 days in jail, or both (section 1-8(b), (c)).
with:
> A violation is also punishable by a fine of up to the state limit for municipal court fines (C.R.S. 13-10-113: $2,650, adjusted for inflation each January 1), each day a separate offense (sections 18-4(f), 1-8(a)).

In `notes`, replace:
> Not stated: (1) new-development timing,
with:
> Penalty: 18-4(f) (printed Chapter 18) makes a Chapter 18 violation subject only to the fines in 1-8(a), each day a separate offense; corrected in round 2 from 1-8(b), (c). Not stated: (1) new-development timing,

In `citations-local-CO.csv`, add:
> edu-accessory-dwelling-thornton,LANDLORD_EDUCATION,0877290,Thornton City Code § 18-4(f) (Chapter 18 violation and penalty),READ,NEEDS_REVIEW,,2026-12-04,,"Read 2026-12-04 (printed 2011 Chapter 18; may be superseded, needs-taylor item 25). Unlawful to do what the chapter prohibits or fail to do what it requires; each day a separate offense; violators subject only to the fines in 1-8(a)."

### edu-neglected-derelict-buildings-thornton: MINOR (unsafe-alone case for land or a utility dropped; pending-appeal exception dropped)

Source, 10-307(h)(1): "The property is unsafe, however this factor shall be considered only in the following circumstances: a. In combination with one or more of the circumstance listed in subsections (2) through (6), below; or b. When the term "property" references a utility or parcel of land."

Replace:
> - it is unsafe, together with one of the other conditions;
with:
> - it is unsafe, together with one of the other conditions (for a parcel of land or a utility, being unsafe is enough on its own);

Source, 10-315(d): "Until a civil penalty, cost, or fee, including interest thereon, assessed under this code that is not pending appeal has been paid in full, the city shall not issue or renew any license or permit to the owner."

Replace:
> the city won't issue or renew your city licenses and permits until they are paid (sections 10-312(k), 10-315).
with:
> the city won't issue or renew your city licenses and permits until they are paid, unless they are under appeal (sections 10-312(k), 10-315).

### edu-short-term-rental-thornton: MINOR (primary-residence reasoning too broad for an owner who lives in the home)

Source, 18-174(d)(1)a: "All or a portion of a single-family attached or detached dwelling shall be permitted to be used as a short-term rental."; (d)(5): "It shall be unlawful to operate a short-term rental in any location that is not the licensee's primary residence."

An owner who lives in the home and rents a room to a long-term tenant still has it as a primary residence and could license another portion, so "a home you rent out isn't your primary residence" holds only for a home rented out in full.

Replace:
> A tenant doesn't hold title, and a home you rent out isn't your primary residence, so neither your tenant nor you can lawfully take paying guests there for stays under 30 days.
with:
> A tenant doesn't hold title, and a home you rent out in full isn't your primary residence, so neither your tenant nor you can lawfully take paying guests there for stays under 30 days.

### edu-nuisance-property-thornton: MINOR (state notice rule loosened; same fix round 1 made in the weeds row)

Source, C.R.S. 31-15-401(1)(c): "a municipal ordinance may impose liability on the owner of real property for a nuisance committed on the property by a tenant in lawful possession of the property only if the municipality notifies the property owner and tenant of the nuisance before a fine or other liability is imposed".

Replace:
> Colorado law says a city may hold you liable for a nuisance committed by a tenant in lawful possession only if it notifies both you and the tenant before imposing a fine or other liability (C.R.S. 31-15-401(1)(c)).
with:
> Colorado law says a city may hold you liable for a nuisance committed on the property by a tenant in lawful possession only if it notifies both you and the tenant before imposing a fine or other liability (C.R.S. 31-15-401(1)(c)).

### edu-weeds-blight-thornton: MINOR (surface-distress exception widened to attached single-family homes)

Source, 38-400(c)(7): "This paragraph does not apply to single-family detached residential, or duplex, two units attached, triplex, or quadplex residential uses off-street parking or driveways."

Replace:
> except the driveways and parking of single-family homes, duplexes, triplexes and fourplexes.
with:
> except the driveways and parking of detached single-family homes, duplexes, triplexes and fourplexes.

### edu-vehicles-parking-thornton: MINOR (permit exception widened to every prohibited vehicle; tow truck rule's districts and loading exception dropped)

Source, 38-421(6): "Prohibited motor vehicles of type (a) or (b), as defined in Section 38-386, within any area zoned residential district or Manufactured Home Legacy district unless the vehicle is being loaded or unloaded or currently being used for on-site construction work or, if a type (b) prohibited motor vehicle, the vehicle has been granted a permit pursuant to Section 38-429." 38-386: type (b) is "Commercial, nonpassenger vehicles weighing 8,000 pounds or more gross vehicle weight which are not designated as a type (a) prohibited motor vehicle". 38-421(7): "In residential and mixed-use zoning districts, tow trucks or flatbed tow trucks except when loading or unloading motor or recreational vehicles, provided, however, unladen emergency tow trucks may be kept, parked or stored in the driveway of a home in a residential zoning district or in the side or rear yard of a home in a residential zoning district only upon a durable and drainable surface."

Replace:
> - in residential districts, semitrucks, dump trucks, buses, box trucks, vehicles with three or more axles, construction equipment and similar vehicles, or commercial non-passenger vehicles of 8,000 pounds or more, except while loading or unloading, during on-site construction work or with a city permit; or tow trucks, except an unladen emergency tow truck in the driveway or on a durable side or rear yard surface; or
with:
> - in residential districts, semitrucks, dump trucks, buses, box trucks, vehicles with three or more axles, construction equipment and similar vehicles, or commercial non-passenger vehicles of 8,000 pounds or more, except while loading or unloading or during on-site construction work (a city permit can allow only the commercial vehicles of 8,000 pounds or more); or, in residential and mixed-use districts, tow trucks, except while loading or unloading a vehicle and except an unladen emergency tow truck in the driveway or on a durable side or rear yard surface; or

### edu-solid-fuel-high-pollution-days-thornton: MINOR (three-hour burndown applies only to high pollution days and alerts)

Source, 22-63: "However, such prohibition shall not take effect until the expiration of three hours from the time of public declaration of the high pollution day or air pollution alert by the state department of health in order to permit burndown of existing fires."

Replace:
> or during an air pollution alert, warning or emergency, starting three hours after the declaration so existing fires can burn down.
with:
> or during an air pollution alert, warning or emergency; for a high pollution day or an alert, the ban starts three hours after the declaration so existing fires can burn down.

### edu-home-marijuana-grow-thornton: MINOR (citation row doesn't cover (3)(b), which round 1 added to bodyText)

The bodyText now cites "C.R.S. 18-18-406(3)(a)(II), (3)(b)"; the citation row covers only (3)(a). Source, (3)(b)(I): "It is not a violation of this subsection (3) if: (I) The person is lawfully cultivating medical marijuana pursuant to the authority granted in section 14 of article XVIII of the state constitution in an enclosed and locked space;"

In `citations-local-CO.csv`, in `citation` (row edu-home-marijuana-grow-thornton, C.R.S.), replace:
> C.R.S. 18-18-406(3)(a)
with:
> "C.R.S. 18-18-406(3)(a), (b)"

In `citations-local-CO.csv`, in `notes` (same row), replace:
> local law may expressly permit more in an enclosed locked space.
with:
> local law may expressly permit more in an enclosed locked space, apart from the 24-plant medical patient and caregiver exceptions ((3)(a)(II)(B)); lawful medical cultivation in an enclosed and locked space is not a violation ((3)(b)(I)).

## OK

- edu-lodging-tax-thornton
- edu-registered-offenders-thornton
- edu-water-sewer-owner-liable-thornton
- edu-fire-alarms-apartments-thornton
- edu-household-definition-thornton
- edu-sidewalk-snow-thornton
- edu-trash-carts-thornton
- edu-pet-limits-thornton
- edu-smoking-common-areas-thornton
