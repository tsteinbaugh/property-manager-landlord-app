# Independent check, round 2 (SOP rule 80): 24 Fort Collins rows, 2026-12-03

Checker: a fresh agent that did neither the drafting nor round 1. Read only: no CSV edits, nothing fetched. Sources, all from disk:
- `~/local-corpus-build/CO/fort-collins/code-2026-12-03/derived/reading-order-joined.txt`, with the layout text `municipal-code.txt` (12-67, 13-16, 9-4) and the OCR copies `derived/ocr/p921.txt` to `p924.txt` (20-93 to 20-107).
- City Code sections read whole: 1-15; 4-116, 4-117, 4-121, 4-196; 5-46, 5-47 (all items); 5-221, 5-236 to 5-267, 5-275, 5-280 to 5-309; 9-2 items 57 to 60, 9-4; 12-16 to 12-33; 12-56 to 12-68; 12-140 to 12-143; 12-201 to 12-208; 12-221 to 12-224; 13-16 to 13-25; 15-640 to 15-653; 17-129 to 17-133; 20-2 to 20-6; 20-30 to 20-34; 20-41 to 20-45; 20-91 to 20-96; 20-100 to 20-108; 20-110 to 20-146; 24-42 to 24-46; 25-73(b)(7), (10) and the "lodging services" definition; 25-75; 25-241 to 25-266; 26-95, 26-96, 26-166, 26-257, 26-519, 26-711 to 26-723; 27-57 to 27-62.
- State corpus: C.R.S. 25-14-203(7), 25-14-204(1)(p), (ff), 25-14-207(2)(a); 30-11-107.5(1); 31-15-401(1)(c).
- Library rows: edu-no-recycling-notice-rule-co, edu-maintenance-duty-shift-co, edu-heating-duty-co, edu-rent-tax-co, edu-municipal-utility-lien-co, snow-removal, no-sublet-assign, no-disturbance, parking-vehicle-rules, landscaping-irrigation.

**Result: 0 serious, 10 minor findings in 10 rows (12 replacements: 9 bodyText, 3 citation rows). 14 rows OK.**

Round 1's fixes checked against their sources:
- Registration's inspection ground (5-290(a)(3)), the area-well rule (304.20), the primary-rental definition ("a portion"), the deposit rule (26-715), the leak order (26-166(c)) and the burning rule (20-42(i)) are accurate and grammatical.
- The poultry consent timing (4-117(b)(4)-(5), 4-121(b)(1)-(2)) is accurate and grammatical.
- The lodging row's county-tax sentence matches C.R.S. 30-11-107.5(1), and its new citation row is right.
- The smoking row's 25-14-203(7) matches the statute.
- The trash row's habitability sentence matches edu-no-recycling-notice-rule-co ("cannot be waived or shifted to the tenant by the lease").
- The snow paragraph matches the library's snow-removal clause.
- The two nuisance rows no longer contradict themselves.
- The § 1-15 citation additions are right.
- One round-1 fix has a problem: the short-term rental row's new tenant sentence opens a route the licensing rules close (finding below).

Every row read fresh:
- No row says local law overrides state law.
- No title or bodyText carries research or team notes.
- Quotes match the corpus: 5-262, 109.10, 12-56's common-area sentence, 17-129(a), 20-102(a), 20-105(a), 26-712(c) and 26-723(a).

## FINDINGS

### edu-short-term-rental-fort-collins: MINOR (non-primary definition narrowed; round 1's tenant sentence opens a route the code closes)

Source, 15-641: "Primary residence shall mean the dwelling unit in which a person resides for nine (9) or more months of the calendar year. ... Short term non-primary rental shall mean a dwelling unit that is not a primary residence and that is leased, in part or in whole, to one (1) party at a time for periods of less than thirty (30) consecutive days." 15-644(a)(1): "The applicant must provide documentation satisfactory to the Financial Officer that the applicant is the owner of the dwelling unit and that the dwelling unit is his or her primary residence." 15-644(a)(8) and (b)(8) set the zoning rule for both kinds.

1. A non-primary rental may be leased "in part or in whole", and it is a unit that isn't anyone's primary residence, not only the owner's. Both kinds are limited by zone district, not just non-primary rentals.

Replace:
> - a short-term non-primary rental: a whole dwelling unit that isn't the owner's primary residence. The zoning rules decide where these are allowed (sections 15-644(b), 15-646).
with:
> - a short-term non-primary rental: a dwelling unit, or part of one, that isn't anyone's primary residence. The zoning rules decide where each kind is allowed (sections 15-644(a)(8), (b)(8), 15-646).

2. Round 1's "unless you have licensed the home yourself" suggests the owner can license a home the tenant lives in. A home the tenant lives in nine months or more a year is a primary residence, so it can't be a non-primary rental. A primary rental license needs the unit to be the owner-applicant's own primary residence. Neither license fits a tenant's home.

Replace:
> A tenant can't hold a license, so a tenant can't lawfully host stays under 30 days in a home rented from you unless you have licensed the home yourself.
with:
> A tenant can't hold a license. A home your tenant lives in for nine months or more of the year is a primary residence, so it can't be licensed as a non-primary rental, and a primary rental license is the owner's, for the owner's own primary residence (sections 15-641, 15-644). So a tenant can't lawfully host stays under 30 days in a home they rent from you to live in.

### edu-water-sewer-lines-fort-collins: MINOR (26-96's exception dropped: the owner can be responsible for the whole line)

Source, 26-96: "The utility shall maintain all public water facilities and mains, public service lines, fire hydrants, other public system appurtenances and water meters. However, if the portion of the service line in use between the water main and the control valve is made of materials other than copper or ductile iron, then the entire service line will be deemed to be a private main of the premises serviced by the line, and the City will not be responsible for any part of its maintenance until such time as the line is replaced with conforming materials".

The row tells the owner their duty starts at the control valve. For an older line of other materials, it starts at the main.

Replace:
> (Fort Collins City Code section 26-95(b), (c)).
with:
> (Fort Collins City Code section 26-95(b), (c)). If the part of the line between the main and the control valve is made of anything other than copper or ductile iron, the whole service line counts as a private main and the city maintains none of it until it is replaced (section 26-96).

In `citations-local-CO.csv`, in `citation`, replace:
> Fort Collins City Code §§ 26-95, 26-166, 26-257, 26-718
with:
> Fort Collins City Code §§ 26-95, 26-96, 26-166, 26-257, 26-718

### edu-public-chronic-nuisance-fort-collins: MINOR (20-116 stated out of context)

Source, 20-116: "When fee title to a property is conveyed from one (1) person to another or a property is leased or subleased from one (1) person to another, any nuisance activity that occurred or is existing on the property at the time of the conveyance, lease, or sublease which could be used under this Article to prove that a public nuisance exists regarding such property or that the property is a chronic nuisance property, shall not be so used unless a reason for the conveyance, lease, or sublease was to avoid the property being subject to an enforcement action under this Article. It shall be a rebuttable presumption that a reason for the conveyance, lease, or sublease was to avoid the property being the subject of an enforcement action under this Article if: (1) the property was conveyed, leased, or subleased for less than fair market value; (2) ... to an entity or entities controlled directly or indirectly by the person conveying, leasing, or subleasing the property; or (3) ... to a relative(s)".

The presumption is rebuttable, and it decides only whether nuisance activity from before a sale or lease still counts. The row drops both points, including the rule that ordinarily favors a landlord who signs a new lease.

Replace:
> A lease or sale to a relative, to an entity you control or below market value is presumed to be an attempt to avoid enforcement (section 20-116).
with:
> After a sale or a new lease, nuisance activity from before it can't be counted against the property unless one reason for the sale or lease was to avoid enforcement; that reason is presumed, unless shown otherwise, for a sale or lease to a relative, to an entity you control or below market value (section 20-116).

### edu-housing-standards-fort-collins: MINOR (the 10-day hearing deadline reads as running from the lien)

Source, 5-47 item 15, 109.4.1(2): "The notice shall also state that if the owner desires a hearing before the Building Review Commission to contest the declaration and order of vacation, condemnation, repair, removal or demolition, such owner shall request a hearing, in writing, to the code official within ten days of mailing of the notice. The notice shall further state that failure to timely file a request for such hearing shall be a waiver of the right to contest the declaration, assessment or order at any later date." 109.4.1(4): certification with "a ten-percent penalty" if not paid "within thirty days after it has been certified ... and billed".

In the row the 10 days follow the lien, so a landlord could think the clock starts with the assessment. It runs from the mailing of the notice, and missing it waives the right to contest.

Replace:
> If the city acts or abates, its costs, plus up to 100 percent for carrying and administration, are charged against the property and become a lien; you have 10 days to ask the Building Review Commission for a hearing, and an unpaid assessment can be certified to the county treasurer with a 10 percent penalty (sections 107.3, 109.4.1).
with:
> If the city acts or abates, its costs, plus up to 100 percent for carrying and administration, are charged against the property and become a lien, and an unpaid assessment can be certified to the county treasurer with a 10 percent penalty. To contest the city's order, ask the Building Review Commission for a hearing in writing within 10 days of the notice's mailing; if you don't, you lose the right to contest it later (sections 107.3, 109.4.1).

### edu-trash-service-fort-collins: MINOR (dumpster-served units opt into a different program)

Source, 12-29(a): "multi-unit residential buildings containing eight (8) dwelling units or more may elect to participate in the City's residential waste collection program"; (b): "Any residential unit served by a dumpster ... is excluded from the City residential waste collection program"; (c): "owners or occupants of a residential unit served by a dumpster ... may elect to participate in the City's dumpster program".

The paragraph is about the residential program, and dumpster-served units can't opt back into it.

Replace:
> Buildings with eight or more units and units served by a dumpster are excluded unless they opt in (sections 12-16, 12-28, 12-29).
with:
> Buildings with eight or more units are excluded unless they opt in, and units served by a dumpster are excluded but may join the city's dumpster program (sections 12-16, 12-28, 12-29).

### edu-lodging-tax-fort-collins: MINOR (government exemption reworded wider)

Source, 25-243(1): "All lodging accommodations provided to the United States Government and to the State of Colorado, its departments or institutions and political subdivisions in their governmental capacities only, including the City".

The code exempts lodging provided to these governments in their governmental capacities. It doesn't turn on who pays directly, and it includes local governments.

Replace:
> lodging paid directly by the United States or the state;
with:
> lodging provided to the United States, or to Colorado, its agencies or its local governments, in their governmental capacities only;

### edu-marijuana-hemp-grow-fort-collins: MINOR (§ 1-15 not in the citation row)

Source: the bodyText cites "(sections 12-143, 12-224, 1-15)", but the citation row lists only 12-140 to 12-143 and 12-220 to 12-224.

In `citations-local-CO.csv`, in `citation`, replace:
> Fort Collins City Code §§ 12-140 to 12-143, 12-220 to 12-224
with:
> Fort Collins City Code §§ 12-140 to 12-143, 12-220 to 12-224; § 1-15

### edu-owner-stays-liable-fort-collins: MINOR (IPMC 107.3 and 107.4 not in the citation row)

Source: the bodyText cites "(sections 107.3, 107.4, 1-15)" for the civil infraction. The citation row names only IPMC 109.10 inside § 5-47.

In `citations-local-CO.csv`, in `citation`, replace:
> Fort Collins City Code § 5-47 (2024 IPMC 109.10 as amended); § 12-25; § 1-15
with:
> Fort Collins City Code § 5-47 (2024 IPMC 107.3, 107.4, 109.10 as amended); § 12-25; § 1-15

### edu-certificate-of-occupancy-fort-collins: MINOR (grammar: two colons in one sentence)

Source, 1-15(a): an unclassified misdemeanor is punished by "a fine and any surcharge, the total of which is not to exceed two thousand six hundred fifty dollars ($2,650), or by imprisonment not exceeding one hundred eighty (180) days, or by both".

Replace:
> so a violation falls under the city's general penalty: a misdemeanor: up to $2,650,
with:
> so a violation is a misdemeanor under the city's general penalty: up to $2,650,

### edu-energy-benchmarking-fort-collins: MINOR (grammar: "section" before two sections)

Replace:
> (section 12-207, 1-15)
with:
> (sections 12-207, 1-15)

## OK

- edu-rental-registration-fort-collins
- edu-indoor-heat-fort-collins
- edu-utility-owner-liable-fort-collins
- edu-vacancy-utilities-election-fort-collins
- edu-noise-gatherings-fort-collins
- edu-smoking-common-areas-fort-collins
- edu-fire-extinguishers-alarms-fort-collins
- edu-poultry-goats-consent-fort-collins
- edu-housing-discrimination-fort-collins
- edu-sidewalk-snow-repair-fort-collins
- edu-weeds-refuse-fort-collins
- edu-yards-fences-trees-fort-collins
- edu-inoperable-vehicles-fort-collins
- edu-front-yard-parking-fort-collins
