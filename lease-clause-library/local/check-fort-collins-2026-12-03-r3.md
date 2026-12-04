# Fort Collins local rows: independent check, round 3 (2026-12-03)

Scope: the 24 rows in `local-clauses-CO.csv` whose id ends in `-fort-collins`, and their rows in `citations-local-CO.csv`. Each row was read fresh against the Municode publication of the City Code (Supp. No. 155) in `~/local-corpus-build/CO/fort-collins/code-2026-12-03/` (reading-order text, the layout text `municipal-code.txt`, and the OCR copies p921 to p924 for chapter 20's snow, inoperable-vehicle and parking pages), and against the state statutes the rows cite (C.R.S. 30-11-107.5(1), 31-15-401(1)(c), 25-14-203, -204, -207(2)(a)(II), 38-12-505(1), 38-12-506). Nothing was fetched and no CSV was edited.

Sections read whole for this round include: 1-15; 4-116, 4-117, 4-121, 4-196; 5-221, 5-238 to 5-240, 5-257, 5-261, 5-262, 5-267, 5-275, 5-280 to 5-309 (with 5-283(b)); 5-46 and 5-47 (every IPMC item the rows describe: 102.2, 105.3, 107.3, 107.4, 109.4.1, 109.10, 302.3.1, 302.5, 304.14, 304.20, 305.4.1, 309.2, 309.3, 602.2, 602.3, 602.6, 605.2, 702.4); 9-2 items 57, 58, 60 and 9-4; 12-16 to 12-33; 12-56 to 12-67; 12-141 to 12-143; 12-201 to 12-208; 12-222 to 12-224; 13-16 to 13-25; 15-640 to 15-653; 17-129 to 17-133; 20-2 to 20-5; 20-30 to 20-34; 20-41 to 20-45 (with 20-42.5, 20-42.6); 20-91 to 20-96; 20-100 to 20-103; 20-104 to 20-107; 20-110 to 20-146 (the 66-item list counted); 24-42 to 24-46; 25-73(b)(7), (c)(10), 25-241 to 25-266; 26-95, 26-96, 26-166, 26-257, 26-519, 26-712, 26-713, 26-715, 26-718, 26-723; 27-57 to 27-62.

## FINDINGS

### edu-weeds-refuse-fort-collins: MINOR (the vermin and fire hazard rule stated wider than 20-42(m), and its health and safety hazards dropped)

Source, F.C.C. 20-42(m): "It shall be unlawful for the owner or occupant of any property to permit the accumulation of refuse or rubbish which constitutes or may create a fire, health or safety hazard or a harborage for rodents, insects or other vermin in such numbers as may be harmful to the health or safety of occupants or passersby."

F.C.C. 20-45: "Any person who violates any provision of this Article, except Subsections 20-42(i) and 20-42(m), commits a civil infraction ... Any person who violates Subsection 20-42(i) or 20-42(m) commits a misdemeanor criminal offense ..."

The row says "anything" may not accumulate if it harbors vermin or is a fire hazard. The rule reaches only refuse or rubbish, and it also covers health and safety hazards, which the row and its penalty sentence leave out.

Replace:
> - let anything accumulate that harbors rodents or vermin or is a fire hazard;
with:
> - let refuse or rubbish accumulate so that it is, or may become, a fire, health or safety hazard or a harborage for rodents, insects or other vermin;

Replace:
> Violations are civil infractions, except burning and vermin or fire hazards, which are misdemeanors (section 20-45).
with:
> Violations are civil infractions, except burning and hazardous or vermin-harboring accumulations of refuse or rubbish, which are misdemeanors (section 20-45).

### edu-housing-standards-fort-collins: MINOR (the hearing request goes to the code official, not to the Building Review Commission)

Source, F.C.C. 5-47, IPMC 109.4.1 as amended, item 2: "The notice shall also state that if the owner desires a hearing before the Building Review Commission to contest the declaration and order of vacation, condemnation, repair, removal or demolition, such owner shall request a hearing, in writing, to the code official within ten days of mailing of the notice. The notice shall further state that failure to timely file a request for such hearing shall be a waiver of the right to contest the declaration, assessment or order at any later date."

The row tells the landlord to ask the Commission itself. The code has the written request go to the code official; a landlord who writes to the wrong office within the 10 days risks the waiver the same section imposes.

Replace:
> To contest the city's order, ask the Building Review Commission for a hearing in writing within 10 days of the notice's mailing;
with:
> To contest the city's order, ask the code official in writing, within 10 days of the notice's mailing, for a hearing before the Building Review Commission;

## OK

- edu-rental-registration-fort-collins
- edu-indoor-heat-fort-collins
- edu-certificate-of-occupancy-fort-collins
- edu-owner-stays-liable-fort-collins
- edu-short-term-rental-fort-collins
- edu-lodging-tax-fort-collins
- edu-utility-owner-liable-fort-collins
- edu-vacancy-utilities-election-fort-collins
- edu-water-sewer-lines-fort-collins
- edu-trash-service-fort-collins
- edu-noise-gatherings-fort-collins
- edu-public-chronic-nuisance-fort-collins
- edu-marijuana-hemp-grow-fort-collins
- edu-smoking-common-areas-fort-collins
- edu-energy-benchmarking-fort-collins
- edu-fire-extinguishers-alarms-fort-collins
- edu-poultry-goats-consent-fort-collins
- edu-housing-discrimination-fort-collins
- edu-sidewalk-snow-repair-fort-collins
- edu-yards-fences-trees-fort-collins
- edu-inoperable-vehicles-fort-collins
- edu-front-yard-parking-fort-collins

The citation rows for all 24 rows cover every source cited in their bodyText. No title or bodyText carries research or team notes. No row says local law overrides state law. Quotes checked verbatim: 5-262, 109.10 item 1, 26-712(c), 26-723(a), 12-61's substance, 17-129(a), 20-102(a), 20-42.5(a), 20-105(a).
