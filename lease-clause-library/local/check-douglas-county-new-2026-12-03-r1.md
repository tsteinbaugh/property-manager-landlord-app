# Douglas County new rows: independent check, round 1 (2026-12-03)

Rows: `edu-home-marijuana-grow-douglas-county`, `edu-short-term-rental-douglas-county`, and their citation rows (107-112 in `citations-local-CO.csv`). Worked from disk only; nothing fetched, no CSV edited.

Read: O-016-002 whole (OCR, 7 pp.) and O-023-003 whole (OCR, 14 pp.; p. 2's definitions checked against the page image at 110 dpi); C.R.S. 18-18-406(3) whole, 25-1.5-106(8.5)(a.5), (8.6)(a)(I.5) and (13.5), 30-15-401(1)(s) and (s.5), 30-15-402 whole, 30-11-101(2) (2026 C.R.S. text in `~/local-corpus-build/CO/_state/statutes/`); parents `edu-cannabis-co` and `no-sublet-assign`; sibling rows for Jefferson and Boulder Counties.

## FINDINGS

### edu-short-term-rental-douglas-county: MINOR (tenant conclusion wider than the ordinance: it reaches only a whole home)

Source, O-023-003 § II (p. 2, checked against the image): "\"Lodging Unit\" means any Dwelling, but not a portion thereof, that is available for Short-Term Rental"; "\"Short-Term Rental\" means the rental of a Lodging Unit for a term of less than thirty (30) consecutive days."

The row's own first paragraph says "whole home", and its notes say renting a room for short stays isn't covered, but the bullet concludes that a tenant can't lawfully "host short-term guests", which also reads on renting a spare room (not covered by this ordinance) and even on unpaid visitors. The conclusion should match the definition.

Replace:
> So a tenant can't lawfully host short-term guests in the home they rent from you. Because the ordinance also makes
with:
> So a tenant can't lawfully rent out the whole home for stays of less than 30 days. Because the ordinance also makes

### edu-home-marijuana-grow-douglas-county: MINOR (state external-lock rule stated without its limit to adult-use grows)

Source, C.R.S. 18-18-406(3)(b): "(I) The person is lawfully cultivating medical marijuana pursuant to the authority granted in section 14 of article XVIII of the state constitution in an enclosed and locked space; (II) The person is lawfully cultivating marijuana in an enclosed and locked space pursuant to the authority granted in section 16 of article XVIII of the state constitution; except that, if the cultivation area is located in a residence and: ... (B) If no person under twenty-one years of age lives at the residence, the external locks of the residence constitutes an enclosed and locked space. If a person under twenty-one years of age enters the residence, the person must ensure that access to the cultivation site is reasonably restricted for the duration of that person's presence in the residence."

The external-locks rule is in (b)(II) only (adult-use grows under section 16); a medical grow under (b)(I) gets no such rule. The row's sentence states it as state law generally, and the row applies to patients and caregivers too (its first paragraph).

Replace:
> The county's locked-space rule is stricter than state law, which in a home where no one under 21 lives treats the home's outside locks as enough (C.R.S. 18-18-406(3)(b)(II)).
with:
> The county's locked-space rule is stricter than state law, which, for an adult's personal-use grow in a home where no one under 21 lives, treats the home's outside locks as enough (C.R.S. 18-18-406(3)(b)(II)).

### edu-home-marijuana-grow-douglas-county: MINOR (notes misidentify the recital's cite as missing; it is 25-1.5-106(13.5))

Source, C.R.S. 25-1.5-106(13.5) (2026 text): "Nothing herein shall reduce or eliminate the existing power of a statutory municipality or county through the \"Local Government Land Use Control Enabling Act of 1974\", article 20 of title 29, C.R.S., to regulate the growing of marijuana, commercially or otherwise." The ordinance's recital: "authorized pursuant to Section 29-1.5-106(13.5), C.R.S., to regulate the growing of marijuana, commercially or otherwise" (same words; "29" for "25" is a slip, not a renumbering). Notes only; bodyText unaffected.

In `notes`, replace:
> and '29-1.5-106(13.5)', which is not in the 2026 C.R.S. title 29 text (likely a since-renumbered 2016 cite); whether a non-part-4 authority changes the offense class is for the courts
with:
> and '29-1.5-106(13.5)', which matches the words of C.R.S. 25-1.5-106(13.5) (read 2026-12-03: preserves a county's power under the Local Government Land Use Control Enabling Act, article 20 of title 29, to regulate growing marijuana), so '29' is read as a slip for '25'; whether a non-part-4 authority changes the offense class is for the courts

## OK

- Quotes: § III.g of O-016-002 and § III.A, III.D, V.R, V.T, XI.A of O-023-003 match the OCR verbatim (V.R's letter is missing in the OCR only).
- Both ordinances read whole, with their exceptions: O-016-002 § I (any person, unincorporated territory), § II.c (one primary residence), § III.a-g, IV-VIII; O-023-003 § I's exclusions (long-term leases over 30 days, the 14-day rule; hotels, B&B and country-club exclusions are irrelevant to a landlord), PD rule, § II definitions, § III-XI. The 30-day edge case (neither under 30 nor over 30) is handled correctly in notes.
- Who and where: unincorporated Douglas County in both rows; tenant's duty (III.g) and owner/lessee/occupant liability (XI.A) correctly attributed; owner-only license (II, III.C, III.D), agent not a lessee (II), owner's nondelegable strict liability (V.R).
- Penalties within state limits: O-016-002's up to $1,000 per violation, each day separate, penalty assessment $1,000, and O-023-003's $250/$500/$1,000 graduated schedule with each day separate all fit 30-15-402(1) (fine not more than $1,000 per separate violation; graduated schedules allowed) and (2)(a)'s $10 surcharge. Stating O-016-002's "class 2 petty offense" as a civil infraction under current 30-15-402(1) matches the 2026 text.
- State interplay: the 12-plant statement fits 18-18-406(3)(a)(II)(A); (II)(B)'s local-law exception and 25-1.5-106(8.5)(a.5)/(8.6)(a)(I.5)'s 24-plant exception both need a jurisdiction that permits more or doesn't limit, and Douglas County limits to 12, so neither applies. The landlord's right to ban growing is carried by reference to `edu-cannabis-co`, and the row says the county rule doesn't change it. STR authority is 30-15-401(1)(s); the ordinance stays within it (owner or owner's agent). V.T's no-overlap rule and the lessee bar are stated correctly.
- Zoning Resolution gap: noted in both rows' notes only (eCode360 403, needs-taylor item 21).
- No sentence says local law overrides state law; no "Exception due to local rule" flag is needed (neither parent has a silence sentence these rules touch).
- No research or team notes in titles or bodyText; "The library's subletting clause already bars short-term rental programs" matches the wording in three sibling rows.
- Citation rows 107-112 cover every source the bodyText cites (O-016-002, 18-18-406, 30-15-402; O-023-003, 30-15-401(1)(s), 30-15-402); effective dates (2016-08-09, 2023-07-11) match the certificates.
- Landlord text is plain and grammatical.
