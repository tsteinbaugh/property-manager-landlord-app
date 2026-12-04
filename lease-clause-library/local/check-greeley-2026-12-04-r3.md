# Independent check, round 3 (SOP rule 80, last round): 19 Greeley rows, 2026-12-04

Checker: a fresh agent that did not draft the rows or apply rounds 1 and 2. Read only: no CSV edits, nothing fetched. Sources, all from disk:
- `~/local-corpus-build/CO/greeley/code-2026-12-03/derived/columns.txt` (column-split copy of the publication PDF); table 24-4-2 (pages 932-934) read in the PDF's layout text. Sections read whole: 1-5; 1-229, 1-230; 1-261, 1-262; 1-292 to 1-297; 2-1029, 2-1036, 2-1045 to 2-1048, 2-1050; 6-90(4), 6-112; 6-277 to 6-295; 12-2(a); 12-3, 12-6 to 12-8, 12-10 to 12-12; 12-152 to 12-156; 12-240, 12-242, 12-243, 12-245; 12-269 to 12-271, 12-273; 12-325, 12-329; 12-410 to 12-414; 12-502, 12-503, 12-563 to 12-568; 12-606 to 12-608; 14-1, 14-2 (opening); 14-283 to 14-285; 14-382 to 14-386; 14-490 to 14-492; 16-610; 18-194 to 18-196; 20-152 to 20-158; 20-193; 20-223; 20-226; 20-330, 20-331; 22-192 to 22-205; 24-104; 24-402 (Dwelling, single-family; Boarding house; Home occupation accessory; Lodging short-term rental); 24-403.c; 24-706; 24-1104.e to h; 24-1301 (Family; Dwelling unit).
- State corpus (2026 C.R.S.): 13-10-103; 18-18-406(3)(a); 25-1.5-106(8.5)(a.5)(I), (8.6)(a)(I.5); 25-14-204(1)(p); 25-18.5-104(1); 29-20-111 (whole); 30-11-107.5(1); 31-15-401(1)(c).
- Library rows: `snow-removal`, `landscaping-irrigation`, `smoking-policy`, `guest-policy`, `permitted-occupants`, `parking-vehicle-rules`, `landlord-maintenance`, `edu-heating-duty-co`, `edu-maintenance-duty-shift-co`, `edu-municipal-utility-lien-co`, `edu-nuisance-co`, `edu-cannabis-co`, `edu-rent-tax-co`, `edu-meth-contamination-co`, `edu-no-sex-offender-occupancy-rule-co`, `edu-home-business-co`, `edu-habitability-operational-duties-co`, `edu-towing-co`.

**Result: 0 serious and 7 minor findings in 7 rows (4 text replacements, 5 citation-note replacements); 12 rows OK.**

- **Quotes** match the column copy in every row.
- **Rounds 1 and 2's fixes hold** in the bodyText (13-10-103 wording, IPMC 307/308, drug-lab state duties, lodging definition, 38-12-402(1), 2-1029(h), 2-1050, smoking "in any direction", "excessive" runoff, 16-610(e), titles). Four citation notes still carry the wording those rounds replaced in the rows (below).
- **Penalties** match each chapter's own section: chapter 9 of title 1 (6-295, 14-386, 14-491(c), 14-285 through 1-229(b); 12-156 and 12-329 misdemeanor infractions under 1-229(c); 12-12's $1,000 floor for 12-325); chapter 10 (12-11, 12-240/12-245, 12-273, 12-410, 12-503(c), 12-607(2), 18-195, 20-193(g)(3), 22-194, 22-196, 24-104.c, 24-1104.g); 20-223(d) and 20-226(e) their own fines. The three home-rule jail sentences cite 13-10-103 correctly (it excepts 13-10-113(1.5), not (1)(a)).
- **State law:** no row says local law overrides state law; the household row says the state rule controls (29-20-111(3), (4) read). "For the courts" appears only on open points (31-15-401(1)(c) against a home rule city, smoking reach into homes, room-by-room leases).
- No research or team notes in any title or bodyText; no field wrapped in literal quotation marks; every source cited in a bodyText has a citation row.

## FINDINGS

### edu-self-referral-lease-greeley: MINOR (opening sentence wider than 12-6)

Source, 12-6: "Every owner remains liable for violations of responsibilities imposed upon such owner by this environmental sanitation code even though an obligation is also imposed on the occupants of the owner's building or premises and even though the owner has, by agreement, imposed on the occupant the duty of furnishing required equipment or of complying with this environmental sanitation code."

12-6 keeps the owner liable for the owner's own duties under the environmental sanitation code, not for every condition at the property.

Replace:
> In Greeley, the owner stays answerable to the city for conditions at the property even when the lease puts them on the tenant.
with:
> In Greeley, the owner stays answerable to the city for the duties the city's environmental sanitation code puts on owners, even when the lease puts them on the tenant.

### edu-chronic-nuisance-greeley: MINOR (stale citation note on 2-1050)

Source, 2-1050(1), (2): "The party or someone acting on their behalf promptly reported the nuisance activity or activities to the proper law enforcement agency; and ... At the time the activity or activities occurred, the party, owner or lessee of the property, had reasonably effective means in place to prevent such activity or activities from occurring on the property or to manage them if prevention is not reasonably practicable."

Round 2 added "or to manage them" to the row; the citation note still says prevention only.

In `citations-local-CO.csv`, in `notes`, replace:
> mitigation for victims who reported and had prevention in place (2-1050)
with:
> mitigation for victims who promptly reported the activity and had reasonably effective means in place to prevent it or, where prevention isn't reasonably practicable, to manage it (2-1050)

### edu-property-maintenance-code-greeley: MINOR (stale citation note states the rubbish section as deleted)

Source, 22-204: "Sec. 22-204. Section 308 deleted; rubbish and garbage. Sec. 307 of the property maintenance code is deleted in its entirety." Source, 1-5(a): catchlines "shall not be deemed or taken to be the titles of such sections, nor any part of the section".

Since round 1 the row says it isn't clear which section is gone; the 22-192 to 22-206 citation note still says rubbish and garbage is deleted.

In `citations-local-CO.csv`, in `notes`, replace:
> rubbish and garbage deleted, text says 307 (22-204)
with:
> heading names section 308 (rubbish and garbage), text deletes section 307 (22-204)

### edu-lead-service-lines-greeley: MINOR (stale citation note on the 48 hours' notice)

Source, 20-193(c): "the city will provide no less than 48 hours notice to the property owner if testing requires potholing or similar ground disturbance, except in cases of emergencies."

Round 1 limited the notice to digging in the row; the citation note still gives it for all access.

In `citations-local-CO.csv`, in `notes`, replace:
> access with 48 hours' notice (c)
with:
> access, with at least 48 hours' notice to the owner when testing requires potholing or similar ground disturbance, except in emergencies (c)

### edu-weeds-greeley: MINOR (collection with taxes is discretionary)

Source, 12-502: "Failure to pay an assessment as provided for at section 12-608 within such period of 30 days described therein shall cause such assessment to become a lien against such lot, block or parcel of land and shall have priority over all liens, except general taxes and prior special assessments and the same may be certified at any time after such failure to so pay the same within 30 days, by the director of finance to the county treasurer to be placed upon the tax list for the current year, to be collected in the same manner as other taxes are collected, with a ten percent penalty to defray the cost of collection, as provided by state law."

The lien is automatic; certification for collection with taxes is something the city "may" do.

Replace:
> collected with property taxes plus a 10 percent penalty (sections 12-608, 12-502).
with:
> which the city may certify to the county treasurer for collection with property taxes plus a 10 percent penalty (sections 12-608, 12-502).

In `citations-local-CO.csv`, in `notes`, replace:
> Unpaid 12-608 assessments a lien, certified to the county treasurer with a 10 percent penalty (12-502)
with:
> Unpaid 12-608 assessments a lien, which may be certified to the county treasurer for collection with taxes, with a 10 percent penalty (12-502)

### edu-watering-rules-greeley: MINOR (stale citation note drops "excessive")

Source, 20-223(c): "It is unlawful for any person or entity to cause or knowingly allow the excessive runoff or pooling of city water from, upon, or adjacent to property under such person's or entity's ownership or control."

Round 2 added "excessively" to the row; the 20-223 citation note still says any runoff.

In `citations-local-CO.csv`, in `notes`, replace:
> waste, leakage or runoff on property owned or controlled
with:
> waste, leakage, or excessive runoff or pooling on property owned or controlled

### edu-camping-greeley: MINOR ("one exception" after a quote that already gives another)

Source, 14-491(a): "It is unlawful for any person to camp on any public or private property, except in any location where camping is expressly authorized by the city. It is not a violation of this section if a person is camping on a residential property with permission of the property owner for less than seven days in a calendar year."

The row's first paragraph quotes the city-authorized exception, then says "There is one exception" for the residential one.

Replace:
> There is one exception: camping on a residential property
with:
> There is also an exception for residential property: camping on a residential property

## OK

- edu-registered-offenders-greeley
- edu-indoor-heat-greeley
- edu-water-sewer-owner-liable-greeley
- edu-drug-lab-cleanup-greeley
- edu-home-marijuana-grow-greeley
- edu-lodging-tax-greeley
- edu-smoking-common-areas-greeley
- edu-home-occupation-greeley
- edu-sidewalk-snow-greeley
- edu-refuse-graffiti-greeley
- edu-vehicles-rvs-greeley
- edu-household-definition-greeley
