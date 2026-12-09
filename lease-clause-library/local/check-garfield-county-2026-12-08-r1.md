# Independent check, round 1 (SOP rule 80): 8 Garfield County rows, 2026-12-08

Checker: a fresh agent that drafted none of the rows. Read only: no CSV edits, nothing fetched, no git. Sources, all from disk:
- Garfield County corpus (`~/local-corpus-build/CO/garfield-county/`): SOURCES.txt; `txt/Complete-Land-Use-and-Development-Code.txt`, read for 1-103, 3-101 (district names, PL and RL subdistricts), Article 7 Division 4 opening and 7-401 whole, 7-701 whole with its Workforce Housing note, 7-1201 whole (A to C.7, Table 7-1201 C), 8-102, 8-301.A and B, 8A-101, 8A-102.A, 8A-106 whole, 8A-107, 12-101 to 12-104 whole, Article 15 (Cabin, Dwelling Unit and subtypes, Enclosed Locked Space, Lodging Facility, Short Term Rentals, Temporary Housing Facilities); Table 3-403 read on my own renderings of the page images (PDF pp. 47, 48, 53); `10-17-24-ludc-list-amendments.txt` (Resolutions 2014-47, 2014-59, 2015-68, 2016-66, 2023-33, 2024-30, 2024-31); `planning-zoning.txt` (PUD paragraph); `OWTS-Regulation-43-2026.txt` (adopting resolution, 43.4.A.1, B.7, B.8, D.1, O, P, Q; 43.6.A.2.i, j; 43.14 A to D); `noxious-weed-management-plan-2016.txt` (cover, 1.03, Section V whole, 5.01, 5.02.A). Resolution 2017-23 read on my own page renderings, pp. 2, 3, 5, 8, 9, 12, 16, 31, 34, 35 (with `pdftotext -layout` to place IMC Part IV on p. 28 and IFGC Part VI on p. 33); Resolution 2023-21 on its three page images; Ordinance 2018-02 (`raw/FireCode-1.pdf`) p. 7 on the page image, the rest in the drafter's OCR.
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`): 18-18-406(3) whole (with (3)(c)(III)), 25-1.5-106(8.5)(a.5), 25-10-113, 29-20-104(1)(e.5), (e.7), 29-35-402(21), 30-28-124 (to (1)(e)), 30-28-201(1), (2), 35-5.5-104, -113, -118.5(1) to (3), 38-12-301 whole, 38-12-506 whole. Census place file: Garfield County's places are the seven towns and cities the rows name plus the six CDPs.
- Parent rows in `lease-clause-library/lease-clauses.csv`: `no-sublet-assign`, `landscaping-irrigation`, `edu-cannabis-co`, `edu-rent-control-co`, `edu-accessory-dwelling-unit-co` (all VERIFIED, active); sibling VERIFIED local rows compared for wording (Pueblo County, Larimer County, Denver, Longmont, Westminster, Boulder County grow rows; Boulder, Fort Collins, Loveland, Denver deed-restriction rows).
- **Quote check:** my own script (`/tmp/claude-1000/s/247620952700/scratchpad/qc.py`, `python3 -I`, CSV and source texts as arguments, case, punctuation and whitespace normalized) found 6 of 8 double-quoted passages in the text layers. The 2 missing are the heater row's Resolution 2017-23 quotes ("Unvented heaters are not allowed." and "Unvented room heaters are prohibited in Garfield County."), which the garbled text layer runs together; both are word for word on the page images (p. 16, item 44; p. 35, item 9, under Part VI, IFGC). Four planted negatives ("The owner must be responsible for maintenance of an OWTS in all cases", "Unvented heaters are allowed", the cabin definition with "12 months", the short-term rental definition with "six (6) months") were all reported missing. Every old text below occurs once in its row and field (checked by script); the replacements add no double-quoted passage.

**Result: 1 serious, 8 minor (every row has at least one), plus 4 new citation lines and 3 citation note edits.**

- **Form:** all eight rows are jurisdiction 08045, ADDS, inactive, NEEDS_REVIEW, LANDLORD_EDUCATION, with the parents the drafter names. A script scan of titles and bodies for process words (Chrome, PDF, research, lead, unread, citation, SOP, rule numbers, checker, drafter, statuses, row, corpus, page image, text layer, OCR, fetched, searched, ask or contact the county) found nothing. No row sends the landlord to the county with questions. No row says a state row is untrue.
- **Penalties:** the state-law sentences of the three zoning rows are the VERIFIED Pueblo County text word for word, and the heater row's 30-28-209 paragraph is the VERIFIED Larimer County text word for word (both checked by script); the weed row's 35-5.5-118.5 sentences are the VERIFIED Pueblo County text. 30-28-124 as amended ((1)(b)(I), (III) deleted) and 124.5's repeal are confirmed in the 2026 C.R.S. The county-code half of the zoning paragraph needs one fix (below).
- **Unincorporated only:** LUDC 1-103 supports the zoning rows' opening; IRC R101.1 (p. 5 image: "This code shall apply to all of the unincorporated area of Garfield County, Colorado"), IFGC 101.1 (p. 34) and IPC 101.1 (p. 31) as amended and 30-28-201(1) support the heater row's. The towns listed match the census place file.
- **Question 8 (heater images):** confirmed on the page images. IMC 903.3 as amended, "Unvented gas log heaters are prohibited." (p. 31, item 13, under Part IV, IMC); IRC R101.1 (p. 5); IRC R108.6.1, "Work being done without a permit will be subject to a fee or penalty equal to the permit fee. This fee or penalty is in addition to the permit and plan check fees." (p. 8). Section IV (p. 3) adopts the 2015 IBC, IRC, IMC, IPC, IFGC, IEBC, ISPSC and the 2009 IECC; Resolution 2023-21 (images) repeals the 2009 IECC and adopts the 2018 IECC, effective June 30, 2023 (its finding G.3 says "2015 Energy Conservation Code", a slip; the title and resolving clause say 2018; the row's "2018" is right). One notes error: section V on p. 3 makes the resolution effective "on the 1st day April 2017", not April 15 (dated May 18, 2017). Section III (p. 2) limits the resolution to "future construction or alteration", which the row's "standards for heating equipment" respects. Ordinance 2018-02 p. 7: "Chapter 11, Construction Requirements For Existing Buildings is deleted from this code and used as reference only", and Section 3 limits it to the unincorporated county; the drafter's no-row call stands.
- **Question 1 (short-term rentals):** Table 3-403 (p. 48) shows Short Term Rentals P in R, RS, RU, RMHP, CL, CG, I, RL-P, RL-E, RL-TS, RL-GS and ● in PL; the legend reads "Exempt from County Review and Standards", so "the Public Lands district is exempt from county review" fits, and PL is land owned by the United States or the state (3-101.E). The Use-Specific Standards cell is blank; the header's "Unless exempted, all uses must comply with Article 7 Standards" supports the Article 7 sentence. Resolution 2015-68's entry in the list reads "TO ALLOW SHORT-TERM RENTALS AS A USE-BY-RIGHT IN ALL ZONE DISTRICTS"; the LEAD line is right, and "Since 2015" rests on the list. The PUD sentence overstates its source (below). On the definition: a 12-month lease is a short term rental by the code's words, and with the use allowed by right in every district there is nothing for a court to settle there; but the row's "doesn't restrict a long-term lease" holds only in the code's districts, not under a PUD guide (below).
- **Question 2 (ADU):** 7-701.B.4's "d." and "e." are printed so; "at least 2 acres, or twice the district's minimum lot size where that minimum is under 2 acres" is faithful. 7-701.A.4.b says "four (4) ADU's", by right only in CL, CG and I and with administrative review elsewhere, and c allows up to four more at four per acre beyond the first acre with administrative review; the row's "up to four ... with more possible" drops the review and misstates b (below). 7-701.A.6 has a minimum-lot-size condition the row dropped (below). The subject-jurisdiction sentence is right: 29-35-402(21)(b) needs a CDP of 40,000 or more in the decennial census, and Battlement Mesa's 2,268 households (ACS) put it far below; "doesn't appear to reach" is the right strength. The ownership and workforce sentences match 7-701.A.2, A.5 and its note, and B.2.
- **Question 3 (grow):** Table 3-403 (p. 53) shows the grow use P in every district but PL, whose cell is blank (not ●), so "every zone district except the Public Lands district" is right. 7-1201.C.1 to C.7 and Table 7-1201 C match. The 36-plant course is right and matches the VERIFIED Denver wording. But the row misses a second, related doubt: on a lot with three or more homes the county allows 12 plants per home, and state law counts a home together with the surrounding land owned in common with the building, which can hold more than one home, as one residential property (18-18-406(3)(c)(III)); the VERIFIED Boulder County row treats that as for the courts. The row also drops (B)'s note that medical patients and caregivers with the 24-plant exception follow their own rule; that exception needs a county that doesn't limit plant numbers (25-1.5-106(8.5)(a.5)(I)(A)), and Garfield's table does, so a short pointer is enough (below).
- **Question 4 (cabins):** the Cabin row of Table 3-403 (p. 48) is P in R, RL-P and RL-GS only, and 3-101 names them Rural, Resource Lands Plateau (RLP) and Resource Lands Gentle Slopes and Lower Valley Floor (RLGS). The definition is quoted and paraphrased correctly. The commercial-purposes course ("is for the courts"; don't rent a cabin at all) is right, and so is reading the six-month, personal-use cap as ruling out a tenant's home. Only the shared zoning-paragraph fix applies.
- **Question 5 (mitigation):** the parent fits (VERIFIED Boulder, Fort Collins, Loveland and Denver rows use it), and the 12-102.C sentence matches the code. Every 8A-106.C to F detail matches, including "Unless otherwise provided by the Deed Restriction". The serious finding is the rent-control sentence (below).
- **Question 6 (septic):** the 38-12-506 summary matches (1)(a), (b) and (3). "Using a system without a required permit" narrows 43.4.Q.1.a, which reaches anyone who "Constructs, alters, installs, or permits the use of" a system without first applying for and receiving a permit; "permits the use" is the part a landlord meets, so it is restated (below). I read 25-10-113: 43.4.Q restates (1)(a), (c), (g) and (2) word for word in substance, so the LEAD line can be READ. B.7, B.8.a, D.1, O.2.a, O.4, P and 43.14.A, B match. "Within the jurisdiction of GCPH" kept without a territory claim is the right call.
- **Question 7 (weeds):** the arbitration summary matches 5.01.C.2, C.5 and C.5.c ("The decision of the arbitration panel shall be final"), and the cost and lien summary matches 5.01.D.1.e, D.2, D.3 and G. Three fixes: the penalty paragraph states the Act's reach correctly but leaves the plan's status unstated, which the brief names as a doubt for the courts (below); the title's "Ten Days" is 5 days for State List A and eradication-designated List B species; and 5.01.C gives the notice to the landowner, with 5.01.E adding the occupant only when the county knows of one, so "A notice can go to you or to your tenant" is loose. The body cites 35-5.5-113, which no line names; I read it and it supports the sentence.
- **Zoning paragraph (ADU, grow, cabins):** 12-102.A makes it unlawful to use property "in a way inconsistent with, not in accordance with, or not specifically allowed by this Code and without first obtaining all land use approvals or permits required by this Code"; the rows' "or without first getting" is wider than the printed "and". 12-103.B also calls for an immediate order to cease where there is a severe risk to health, safety and welfare, which the 10-day sentence leaves out. The heater row's 12-102.B sentence has the same "or" for "and".
- **Citations:** 44 lines, each a valid 10-column CSV line (file CRLF, kept). Section numbers match what the rows rely on, with the gaps listed below. The 3 LEAD lines: Resolution 2015-68 and Ordinance 2023-2 are justified (no body statement rests on either alone); 25-10-113 can become READ. Two heater lines still say "in the text layer"; I read them on the page images.
- **Search for misses:** my own term scan of every corpus text (landlord, tenant, lessee, lease, rental, renter, boarding, roomer, occupan-, employee housing, junk, trash, refuse, nuisance, smoke alarm and detector, carbon monoxide, snow, egress, manufactured home, recreational vehicle, temporary housing, camper, wildfire, defensible; plus household, unrelated, lock-out, lodging unit) found no rental rule the drafter missed. The LUDC's carbon monoxide alarm rules (7-705 to 7-707) are for temporary employee housing facilities on state or federally permitted industrial sites (Article 15 definitions), not rentals; "landlord" appears once (8A residency evidence); no occupancy or unrelated-persons limit exists in the code. The site's ordinance searches show only fireworks bans, the OHV ordinance and the 2023 weed ordinance's first reading. Two leads to add: the 2015 IFC's section 603.4 on portable unvented fuel-fired heaters (an existing-building rule outside the deleted Chapter 11 that may reach rentals; the base IFC text isn't saved, so no statement); and whether Garfield County levies a county lodging tax on short stays (the 2026-12-02 county lodging-tax notes don't list Garfield).

Counts by row: edu-short-term-rental-garfield-county MINOR (plus citation); edu-accessory-dwelling-garfield-county MINOR; edu-home-marijuana-grow-garfield-county MINOR; edu-cabins-garfield-county MINOR; edu-mitigation-units-garfield-county SERIOUS (plus minor and citation); edu-septic-garfield-county MINOR (plus citation status); edu-noxious-weeds-garfield-county MINOR (plus citation); edu-unvented-heaters-garfield-county MINOR (plus notes and citation notes).

## Rows

### edu-short-term-rental-garfield-county: MINOR (the long-term-lease sentence and the PUD sentence; citation)

Replace (edu-short-term-rental-garfield-county, bodyText):
> since that use is allowed by right everywhere, the label doesn't restrict a long-term lease.

with:
> since that use is allowed by right in every zone district, the label doesn't restrict a long-term lease there, though a planned unit development's own guide may treat rentals differently (below).

Replace (edu-short-term-rental-garfield-county, bodyText):
> Many properties are zoned as a planned unit development with its own map and guide, which the county publishes; check your property's zoning and any PUD guide before renting short term (the county's Planning and Zoning page).

with:
> A property may instead be zoned as a planned unit development (PUD) or planned development (PD) with its own map and guide, and the county links the maps and guides it has; check your property's zoning and any guide before renting (the county's Planning and Zoning page).

Why: the page says "A property may have" a PUD or PD zone and offers the guides "if available to the county"; "Many" and "which the county publishes" go further, and the long-term-lease sentence holds only where Table 3-403 governs.

New citation line:
```
edu-short-term-rental-garfield-county,LANDLORD_EDUCATION,08045,Garfield County Community Development: Planning and Zoning page (PUD and PD zone districts; maps and guides),READ,NEEDS_REVIEW,,2026-12-08,,Read 2026-12-08 (page saved 2026-12-06).
```

### edu-accessory-dwelling-garfield-county: MINOR (worker units; density incentive condition; zoning paragraph)

Replace (edu-accessory-dwelling-garfield-county, bodyText):
> up to four accessory dwelling units may house workers, with more possible on a lot over one acre (sections 7-701.A.4.b, c).

with:
> four accessory dwelling units may house workers, by right in the CL, CG and I districts and with administrative review in the others, and on such a lot of more than one acre up to four more may be allowed, at four units per acre of the land beyond the first acre, with administrative review (sections 7-701.A.4.b, c).

Replace (edu-accessory-dwelling-garfield-county, bodyText):
> In the RS and RU districts inside the urban growth area, more units may be allowed

with:
> In the RS and RU districts inside the urban growth area, on a lot that meets the district's minimum lot size, more units may be allowed

Plus the zoning-paragraph fix under edu-cabins-garfield-county, applied to this row.

### edu-home-marijuana-grow-garfield-county: MINOR (multi-home lots; medical pointer; zoning paragraph)

Replace (edu-home-marijuana-grow-garfield-county, bodyText):
> within the county's limit (C.R.S. 18-18-406(3)(a)(II)). Whether the county's 36-plant figure for larger lots expressly permits more than 12 is for the courts, so the cautious course is no more than 12 plants on a residential property.

with:
> within the county's limit; medical marijuana has its own plant-count rules (C.R.S. 18-18-406(3)(a)(II)). State law counts a single home together with the land around it owned in common with the building, which can hold more than one home, as one residential property (C.R.S. 18-18-406(3)(c)(III)). Whether the county's 36-plant figure for larger lots, or its 12 plants for each home on a lot with three or more homes, expressly permits more than 12 is for the courts, so the cautious course is no more than 12 plants on a residential property, and no more than 12 in all on a lot whose homes are owned together.

Plus the zoning-paragraph fix under edu-cabins-garfield-county, applied to this row.

### edu-cabins-garfield-county: MINOR (zoning paragraph, shared with the ADU and grow rows)

In each of edu-accessory-dwelling-garfield-county, edu-home-marijuana-grow-garfield-county and edu-cabins-garfield-county:

Replace (bodyText):
> in a way the code doesn't allow, or without first getting the land use approvals and permits it requires,

with:
> in a way the code doesn't allow and without first getting the land use approvals and permits it requires,

Replace (bodyText):
> The county's notice of violation gives no more than 10 days to correct it;

with:
> The county's notice of violation gives no more than 10 days to correct it, or orders it stopped at once where it poses a severe risk to health, safety and welfare;

Why: 12-102.A joins the two with "and"; 12-103.B requires "An immediate order to cease the violation ... in the case of a severe risk to health, safety, and welfare of other citizens".

### edu-mitigation-units-garfield-county: SERIOUS (rent-control sentence); MINOR (title, methods, grievance clock)

Serious. The row says Colorado "leaves voluntary deed restrictions like these in place". That calls the county's restrictions voluntary, which no source read supports: Article 8 requires mitigation units in every covered development (8-102.A, 8-301.A), and 38-12-301(4) bars denying a permit to an applicant who declines a rent-limiting agreement. Whether these restrictions, and the guidelines' own rent limit (8A-106.E applies "Unless otherwise provided by the Deed Restriction"), fall within 38-12-301(2) or 29-20-104(1)(e.5) is for the courts, as the VERIFIED Fort Collins row says of its covenants. The wording below follows the VERIFIED Boulder and Loveland rows.

Replace (edu-mitigation-units-garfield-county, bodyText):
> Colorado bars local rent control but leaves voluntary deed restrictions like these in place (see Colorado's entry on rent control).

with:
> Colorado bars local rent control, but its ban doesn't reach a rent limit in a voluntary agreement between the county and a permit applicant or owner or a deed restriction placed on the title under one, or a land use rule restricting rents on newly built or redeveloped units that gives the owner or developer a choice of options, including at least one alternative to building the affordable units on site, adopted after the county has taken steps the statute lists to add housing (C.R.S. 38-12-301(2); 29-20-104(1)(e.5), (e.7)). Whether a particular unit's restriction, or the guidelines' rent limit, falls within those exceptions is for the courts, so the cautious course is to follow the recorded restriction and the guidelines (see Colorado's entry on rent control).

New citation line:
```
edu-mitigation-units-garfield-county,LANDLORD_EDUCATION,08045,"C.R.S. 38-12-301, 29-20-104(1)(e.5), (e.7)",READ,NEEDS_REVIEW,,2026-12-08,,Read 2026-12-08 in the 2026 C.R.S.
```

Minor. Replace (edu-mitigation-units-garfield-county, title):
> Deed-Restricted Housing Mitigation Units: Leasing Needs the Housing Authority's Approval, and Rent Can't Exceed Your Costs

with:
> Owned Housing Mitigation Units: Leasing Needs the Housing Authority's Approval, and Rent Usually Can't Exceed Your Costs

(The leasing rules are for owned units, as the body says, and the rent cap yields to the deed restriction.)

Replace (edu-mitigation-units-garfield-county, bodyText):
> deed restricted either as for-sale units

with:
> deed restricted, among the methods the county may approve, either as for-sale units

(8-301.B also allows a donation to a nonprofit builder, off-site units and other methods.)

Replace (edu-mitigation-units-garfield-county, bodyText):
> must reach it in writing within 10 days (section 8A-107).

with:
> must reach it in writing within 10 days of the decision (section 8A-107).

### edu-septic-garfield-county: MINOR (the permit infraction; citation status)

Replace (edu-septic-garfield-county, bodyText):
> Using a system without a required permit,

with:
> Building, altering or installing a system, or allowing its use, without first applying for and getting a required permit,

Citation: change the `C.R.S. 25-10-113` line from LEAD to READ, with notes "Read 2026-12-08 in the 2026 C.R.S.; 43.4.Q restates (1)(a), (c), (g) and (2)." (and the row's notes sentence "25-10-113 not re-read" to "25-10-113 read at check 2026-12-08").

### edu-noxious-weeds-garfield-county: MINOR (penalty reach; title; who gets the notice; citation)

Replace (edu-noxious-weeds-garfield-county, bodyText):
> order the property owner to abate the violation or authorize the county to do it (C.R.S. 35-5.5-118.5(2), (3), (4)).

with:
> order the property owner to abate the violation or authorize the county to do it (C.R.S. 35-5.5-118.5(2), (3), (4)). The county's plan was adopted by the commissioners, not as an ordinance; whether it is a resolution, rule or other regulation implementing the Act is for the courts, so the cautious course is to act on any county weed notice by its deadline.

Replace (edu-noxious-weeds-garfield-county, title):
> Ten Days After a County Notice

with:
> Up to Ten Days After a County Notice

Replace (edu-noxious-weeds-garfield-county, bodyText):
> When land is occupied by someone other than the record owner,

with:
> When the county knows the land is occupied by someone other than the record owner,

Replace (edu-noxious-weeds-garfield-county, bodyText):
> A notice can go to you or to your tenant, but the cost lands on your land,

with:
> A notice goes to you, and to your tenant as well when the county knows of one, but the cost lands on your land,

New citation line:
```
edu-noxious-weeds-garfield-county,LANDLORD_EDUCATION,08045,C.R.S. 35-5.5-113 (public nuisance),READ,NEEDS_REVIEW,,2026-12-08,,Read 2026-12-08 in the 2026 C.R.S.
```

### edu-unvented-heaters-garfield-county: MINOR (subdivision standards' reach; heater wording; 12-102.B; notes and citation notes)

Replace (edu-unvented-heaters-garfield-county, bodyText):
> - **Subdivisions.** In a subdivision, any new solid-fuel burning stove is limited to one per lot, open hearth solid-fuel fireplaces are prohibited, and every dwelling unit may have natural gas stoves and appliances (Land Use and Development Code section 7-401.C).

with:
> - **Subdivisions.** The code's standards for dividing land limit any new solid-fuel burning stove to one per lot within a subdivision, prohibit open hearth solid-fuel fireplaces and allow every dwelling unit natural gas stoves and appliances; since they are standards for dividing land, check your subdivision's plat and covenants for them (Land Use and Development Code section 7-401.C and Article 7, Division 4).

Why: Division 4 opens "The following standards apply to all divisions of land"; the row stated 7-401.C as a rule for every lot in any subdivision.

Replace (edu-unvented-heaters-garfield-county, bodyText):
> Don't supply or allow an unvented space heater or unvented gas logs in a rental,

with:
> Don't supply or allow an unvented fuel-burning room heater or unvented gas logs in a rental,

(The amendments are about fuel-burning equipment; "space heater" could be read to reach an electric heater.)

Replace (edu-unvented-heaters-garfield-county, bodyText):
> in a way the building code doesn't allow, or without a building permit,

with:
> in a way the building code doesn't allow and without a building permit,

(12-102.B: "inconsistent with ... the Building Code and without first obtaining a Building Permit".)

Notes: replace "section V (effective April 15, 2017)" with "section V (effective April 1, 2017, as printed on p. 3; dated May 18, 2017)", and "IMC 903.3 ('Unvented gas log heaters are prohibited.') and IRC R101.1, R108.6.1 read in the text layer and to confirm on the page images at check;" with "IMC 903.3 ('Unvented gas log heaters are prohibited.', p. 31) and IRC R101.1 (p. 5), R108.6.1 (p. 8) confirmed on the page images at check 2026-12-08;".

Citation notes: the IMC § 903.3 line, "Read 2026-12-08 on the page image (p. 31)."; the § IV and IRC §§ R101.1, R108.6.1 line, "Read 2026-12-08 on the page images (pp. 3, 5, 8)."

## Leads (no fix)

The drafter's leads stand (Noxious Weed Ordinance 2023-2; any LUDC amendment after September 9, 2024; Resolution 2015-68 itself; the septic maintenance scheduling regulation and the state's approval of the 2026 regulation; the Wildfire Resiliency Code resolution; PUD guides; the base 2015 model codes). Add: 2015 IFC section 603.4 (portable unvented fuel-fired heaters in R occupancies), adopted by Ordinance 2018-02 and not deleted with Chapter 11, base text not saved; and whether Garfield County levies a county lodging tax.
