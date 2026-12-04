# Douglas County new rows: independent check, round 2 (2026-12-03)

Rows: `edu-home-marijuana-grow-douglas-county`, `edu-short-term-rental-douglas-county`, and citation rows 107-112 in `citations-local-CO.csv`. Worked from disk only; nothing fetched, no CSV edited.

Read: O-016-002 whole (OCR, 7 pp.) and O-023-003 whole (OCR, 14 pp.); C.R.S. 18-18-406(3)(a)-(b) whole, 25-1.5-106(8.5)(a.5), (8.6)(a)(I.5) and (13.5), 30-15-401(1)(s) and (s.5), 30-15-402(1)-(2) (2026 C.R.S. text in `~/local-corpus-build/CO/_state/statutes/`); round 1's report and the decision log's "Douglas County new rows: round 1".

## FINDINGS

### edu-short-term-rental-douglas-county: MINOR (says the ordinance makes a tenant's short-term subletting unlawful; it binds the owner, and bars only a lessee's license)

Source, O-023-003 § III.A: "It shall be unlawful for an Owner to use a Lodging Unit for Short-Term Rentals or to lease or advertise for lease, or to permit the leasing or advertising for lease any Short-Term Rental Property within the County without a valid license for the same issued pursuant to this Ordinance." § III.D: "Lessees of the Short-Term Rental Property may not be issued a Short-Term Rental license." § I: "This Ordinance shall not apply to: ... Properties with long-term leases of more than thirty (30) consecutive days." C.R.S. 30-15-401(1)(s)(I): "To license and regulate an owner or owner's agent who rents or advertises the owner's lodging unit for a short-term rental".

III.A's prohibition runs to the Owner; the county's state authority is over an owner or owner's agent; and § I excludes properties under long-term leases, which on its words could reach a home a tenant holds on a 12-month lease. XI.A's "Lessee, or occupant" is the short-term renter of a Short-Term Rental Property. So the ordinance doesn't clearly make the tenant's own subletting unlawful; what it settles is that a tenant can't be licensed, and that an owner who permits unlicensed short-term leasing violates III.A. "can put you in violation too" also implies the tenant is in violation. The cautious statement works under every reading and keeps the same advice.

Replace:
> So a tenant can't lawfully rent out the whole home for stays of less than 30 days. Because the ordinance also makes it unlawful for an owner to permit unlicensed short-term leasing or advertising, letting a tenant do it can put you in violation too (section III.A).
with:
> So a tenant can't get a license to rent out the whole home for stays of less than 30 days. Because the ordinance makes it unlawful for an owner to permit unlicensed short-term leasing or advertising, letting a tenant do it can put you in violation (section III.A).

In `notes`, replace:
> III.A's 'permit the leasing or advertising for lease' is read to reach an owner who lets a tenant list the home;
with:
> III.A's 'permit the leasing or advertising for lease' is read to reach an owner who lets a tenant list the home; III.A binds the Owner only, 30-15-401(1)(s)(I) reaches an owner or owner's agent, and section I excludes 'Properties with long-term leases of more than thirty (30) consecutive days', so whether the ordinance reaches a tenant's own short-term subletting is for the courts, and the row says only that a tenant can't be licensed (III.D) (round 2);

### edu-short-term-rental-douglas-county: MINOR (the agent's lessee bar is cited to IV.C; it is in the section II definition)

Source, O-023-003 § II: "\"Local Responsible Agent\" means an individual or the representative of a property management company, who is not a lessee of the Short-Term Rental Property and who is designated by an Owner, applicant, or Licensee". § IV.C sets the appointment, the 24/7 text-enabled phone and the two-hour onsite rule, but not the lessee bar.

Replace:
> within two hours of a county request during a stay (section IV.C);
with:
> within two hours of a county request during a stay (sections II and IV.C);

### edu-home-marijuana-grow-douglas-county: MINOR (location list splits one condition into two, reading as if any residential building qualifies)

Source, O-016-002 § III.b.1: "Marijuana may only be grown, cultivated, or processed in a primary residence where residential use is the primary use of the structure or in an accessory structure to the primary residence on the same property."

The ordinance has two places: the primary residence (where residential use is the structure's primary use) and an accessory structure to it. The row's "inside the home, in a building whose main use is residential, or in an accessory structure" reads as three alternatives, the second of which would allow any residential building.

Replace:
> inside the home, in a building whose main use is residential, or in an accessory structure on the same property
with:
> inside the home, where the building's main use is residential, or in an accessory structure to the home on the same property

## OK

- Round 1's three fixes are in, accurate and grammatical: "rent out the whole home for stays of less than 30 days" matches § II's "any Dwelling, but not a portion thereof" (the wording is changed again above for a separate reason); the outside-locks sentence is now limited to adult personal-use grows, matching 18-18-406(3)(b)(II) (section 16) as against (b)(I) (section 14); the notes now read '29-1.5-106(13.5)' as a slip for 25-1.5-106(13.5), whose words the recital repeats.
- Quotes verbatim: O-016-002 § III.g in the marijuana row matches the OCR word for word; the STR row quotes nothing directly, and its paraphrases of § I, II, III.A/C/D, IV.B, IV.C, V.A, V.B, V.D, V.E (1, 4-6, 8, 10, 11), V.G, V.H, V.M-P, V.R, V.T, VI.A.2, VII.B, XI.A, XI.D-G match the OCR.
- Both ordinances read whole with their exceptions: O-016-002 § I (any person, unincorporated territory), II (definitions, one primary residence), III.a-g, IV-XI; O-023-003 § I (PD rule; long-term lease and 14-day exclusions; hotel, B&B and country-club exclusions irrelevant here), II-XIII.
- Penalties within 30-15-402: O-016-002 up to $1,000 per violation, each day separate, penalty assessment $1,000, plus $10; O-023-003 $250/$500/$1,000 graduated, each day separate, plus $10. Current 30-15-402(1) makes these civil infractions with a fine of not more than $1,000 per violation and allows a graduated schedule; (2)(a) the $10 surcharge.
- State interplay: 18-18-406(3)(a)(II)(A)'s twelve-plant limit stated correctly; (II)(B)'s local-law exception and 25-1.5-106(8.5)(a.5)(I)/(8.6)(a)(I.5)'s 24-plant exception need a local law permitting more or a jurisdiction that doesn't limit, and Douglas County caps at 12, so neither applies; 25-1.5-106(13.5) preserves county land-use power to regulate growing; 30-15-401(1)(s) is the STR authority and the license stays with the owner.
- No sentence says local law overrides state law; the marijuana row says the landlord's state-law right to ban growing is unchanged.
- No research or team notes in either title or bodyText.
- Citation rows 107-112 cover every source the bodyText cites; effective dates (2016-08-09, 2023-07-11) match the certificates.
- Text otherwise plain and grammatical.
