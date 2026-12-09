# Independent check, round 2 (SOP rule 80): 8 Garfield County rows, 2026-12-08

Checker: a fresh agent that drafted none of the rows and did not check round 1. Read only: nothing fetched, no git writes, no CSV edits. I read the rows and the sources first, then read the round 1 report and its applied edits and rechecked each against the text.

Sources, all from disk:
- Garfield County corpus (`~/local-corpus-build/CO/garfield-county/`): `txt/Complete-Land-Use-and-Development-Code.txt`, read for 1-103, 3-101 (district names), 6-401.A (PUD permitted uses), Article 7 Division 4 opening and 7-401 whole, 7-701 whole with its Workforce Housing note, 7-1201.C whole with Table 7-1201 C, 8-102, 8-301.A and B, 8A-106 whole, 8A-107, 12-102 to 12-104 whole, and the Article 15 definitions (Cabin, Short Term Rentals, Lodging Facility, Enclosed Locked Space, Dwelling Unit Accessory and Secondary). Table 3-403 read on page images I rendered myself with pdftoppm (PDF pp. 47, 48, 53): Short Term Rentals P in every district, ● in PL; Cabin P in R, RL-P, RL-GS only; Dwelling Unit, Accessory P in every district, ● in PL; Dwelling Unit, Secondary A in every district, ● in PL; the grow use P in every district, PL blank. `planning-zoning.txt` (PUD paragraph). `OWTS-Regulation-43-2026.txt`: adopting resolution, 43.2.D, 43.4.A.1, B.7, B.8, D.1, O, P, Q; 43.6.A.2.c, i, j; 43.14.A to D. `noxious-weed-management-plan-2016.txt`: cover, 1.03, 1.04 opening, Section V whole (5.01.A to G, 5.02.A). Resolution 2017-23 on my own page renderings, pp. 3, 16, 31, 35.
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`): 18-18-406(3) whole, 29-20-104(1) to (1)(e.7)(IV), 29-35-402(21), 35-5.5-104, -113, -118, -118.5 whole (with its source note: R&RE by HB 26-1239, effective August 12, 2026), 38-12-301 whole, 38-12-506 whole; the 35-5.5-109 phrase "Assess the whole cost thereof, including up to twenty percent for inspection and other incidental costs". Census: `st08_co_place2020.txt` (Garfield County's six CDPs and seven towns and cities; the "Garfield CDP" is in Chaffee County) and `b25003.dat` (Battlement Mesa, 2,268 households).
- VERIFIED rows compared: `edu-permanently-affordable-units-boulder`, `edu-affordable-housing-deed-restriction-loveland`, `edu-affordable-housing-covenant-fort-collins` (rent control); the Pueblo County, El Paso County and Jefferson County zoning penalty sentences; Larimer County's 30-28-209 paragraph; Pueblo County's 35-5.5-118.5 paragraph; the Denver and Boulder County grow rows. Parents in `lease-clauses.csv` (`no-sublet-assign`, `landscaping-irrigation`, `edu-heating-duty-co`, `edu-habitability-operational-duties-co`, `edu-no-single-family-zone-lease-limit-rule-co`), all VERIFIED and active.
- **Quote check:** my own script (`/tmp/claude-1000/s/247620952700/scratchpad/qc/qc2.py`, `python3 -I`, the rows CSV and the LUDC, OWTS, weed plan, Resolution 2017-23 text and derived text, and Planning and Zoning page as arguments; case, punctuation and whitespace normalized) found 6 of the 8 double-quoted passages in the titles and bodies. The 2 missing are the heater row's Resolution 2017-23 quotes, which the garbled text layer runs together; I read both word for word on my own page renderings ("Unvented heaters are not allowed.", p. 16, item 44; "Unvented room heaters are prohibited in Garfield County.", p. 35, item 9). Five planted negatives (OWTS "in all cases", "two (2) years or less", "Unvented heaters are allowed.", "shall not exceed the owner's costs plus ten percent", "restricted to fee simple interest") were all reported missing. Every old text below occurs exactly once in its row and field (checked by script); no replacement adds a double-quoted passage.
- **Process words:** a script scan of the eight titles and bodies (Chrome, PDF, research, lead, citation, SOP, rule numbers, checker, drafter, statuses, row, corpus, page image, text layer, OCR, fetched, searched, round, ask or contact the county) found only "year-round" in the cabin row. No row sends the landlord to the county with questions or says a state row is untrue.

**Result: 0 serious, 8 minor (on 5 rows), plus 3 new citation lines, 2 citation line repairs and 1 citation line edit. Not a clean round.**

**Round 1's edits, rechecked:**
- **Mitigation units, 38-12-301(2) and 29-20-104(1)(e.5), (e.7):** right. The voluntary-agreement half matches 38-12-301(2)(a), (b) and the VERIFIED Loveland wording (with "county" for "city"); the land use half and "Such a land use rule never allows control of rent on existing units" match (e.5), (e.7) and the VERIFIED Boulder wording word for word apart from "county"; the "is for the courts" course follows the VERIFIED Fort Collins row and is the right strength, since Article 8 requires the units (8-102.A, 8-301.A), 38-12-301(4) bars denying a permit for declining a rent agreement, and (e.7) asks the local government to show its prior steps "at the time it enacts" the regulation. One comma from the Loveland wording was lost, which lets the sentence be read as an agreement between the county and a deed restriction (below). The title, "among the methods the county may approve" (8-301.B.1 to 4 and its catch-all) and the grievance clock (8A-107) are right.
- **Home grow:** right. The 18-18-406(3)(a)(II) sentence matches (A) and (B) and the VERIFIED Denver wording; the (3)(c)(III) definition and the multi-home doubt match the VERIFIED Boulder County wording; the cautious course is no wider than the doubt. Table 7-1201 C matches the row's figures.
- **Zoning paragraph (ADU, grow, cabins) and heater row's 12-102.B:** "and without first getting" matches 12-102.A and B; the 12-103.B immediate-order clause is right. The state-law sentences are the VERIFIED Pueblo County (and El Paso County) text word for word, and the heater row's 30-28-209 sentences the VERIFIED Larimer County text word for word (checked by script).
- **Weed penalty sentence:** right. The 118.5 sentences are the VERIFIED Pueblo County wording, adjusted to the Act's own reach as 118.5(1) and (2)(a) state it ("this article 5.5, any rule ... or any county ordinance, resolution, rule, or other regulation implementing"), and "Since August 12, 2026" matches the source note. Leaving the plan's status open as a question for the courts, with the cautious course of acting by the notice's deadline, is right: only the cover's "Adopted by Board of County Commissioners" is saved.
- **ADU worker units and density incentive:** right. They match 7-701.A.4.b, c and A.6.a, b ("if the lot meets the minimum lot size and is located in the UGA").
- **Heater row:** right. 7-401.C is stated as a standard for divisions of land (Division 4 opens "The following standards apply to all divisions of land"); "fuel-burning room heater" fits G2445 and IFGC 303.3; IMC 903.3 (p. 31) and the effective date in the notes match the images.
- **Septic:** right. The 43.4.Q.1.a restatement matches; 38-12-506(1)(a), (b) and (3) match.
- **Short-term rentals:** right. The PUD sentence follows the Planning and Zoning page, and LUDC 6-401.A.2 confirms that a PUD's own guide sets its uses. That same section applies to the ADU, grow and cabin rows, which still state the use table as if it reached every zone district (below).

## Rows

### edu-short-term-rental-garfield-county: OK

The definition, the table reading, the Lodging Facility exclusion and the 43.6.A.2.i sentence match. (43.6.A.2.i's intent clause reads "short-term rental units and other similar uses"; the row's "meant for short-term rental units" is narrower, not wider, so I didn't raise it.)

### edu-accessory-dwelling-garfield-county: MINOR (PUD-zoned land)

The row says an ADU is "allowed by right in every zone district" and a secondary unit allowed "with administrative review in every zone district". On PUD-zoned land, "the uses that shall be permitted in any particular PUD shall be those permitted by the PUD Guide" (LUDC 6-401.A.2), and Battlement Mesa, which the row names, is a PUD.

Replace (edu-accessory-dwelling-garfield-county, bodyText):
> (Article 15, Dwelling Unit, Accessory; Dwelling Unit, Secondary).

with:
> (Article 15, Dwelling Unit, Accessory; Dwelling Unit, Secondary). On land zoned as a planned unit development, the uses permitted are those its PUD guide permits, so check the guide as well (section 6-401.A.2).

New citation line:
```
edu-accessory-dwelling-garfield-county,LANDLORD_EDUCATION,08045,Garfield County Land Use and Development Code § 6-401.A (PUD permitted uses),READ,NEEDS_REVIEW,,2026-12-08,,Read 2026-12-08.
```

### edu-home-marijuana-grow-garfield-county: MINOR (PUD-zoned land)

Same issue as the ADU row: "allowed by right in every zone district except the Public Lands district".

Replace (edu-home-marijuana-grow-garfield-county, bodyText):
> (Table 3-403; section 7-1201.C.1). The code's standards:

with:
> (Table 3-403; section 7-1201.C.1); on land zoned as a planned unit development, the uses permitted are those its PUD guide permits, so check the guide as well (section 6-401.A.2). The code's standards:

New citation line:
```
edu-home-marijuana-grow-garfield-county,LANDLORD_EDUCATION,08045,Garfield County Land Use and Development Code § 6-401.A (PUD permitted uses),READ,NEEDS_REVIEW,,2026-12-08,,Read 2026-12-08.
```

### edu-cabins-garfield-county: MINOR (PUD-zoned land; notes)

"Cabins are allowed by right only in" three districts reads as a rule for all unincorporated land; a PUD guide sets its own uses.

Replace (edu-cabins-garfield-county, bodyText):
> Cabins are allowed by right only in the Rural, Resource Lands Plateau and Resource Lands Gentle Slopes districts (Table 3-403).

with:
> Cabins are allowed by right only in the Rural, Resource Lands Plateau and Resource Lands Gentle Slopes districts (Table 3-403); on land zoned as a planned unit development, the uses permitted are those its PUD guide permits (section 6-401.A.2).

New citation line:
```
edu-cabins-garfield-county,LANDLORD_EDUCATION,08045,Garfield County Land Use and Development Code § 6-401.A (PUD permitted uses),READ,NEEDS_REVIEW,,2026-12-08,,Read 2026-12-08.
```

Notes: replace "to confirm at check" with "confirmed at check 2026-12-08 (3-101; RL-GS is Gentle Slopes and Lower Valley Floor)". Round 1 confirmed the names.

### edu-mitigation-units-garfield-county: MINOR (the restated 38-12-301(2) sentence; leave of absence)

1. The restated sentence lost the Loveland comma, so it can be read as "a voluntary agreement between the county and ... a deed restriction". 38-12-301(2)(b) is a deed restriction placed "pursuant to a voluntary agreement".

Replace (edu-mitigation-units-garfield-county, bodyText):
> a voluntary agreement between the county and a permit applicant or owner or a deed restriction placed on the title under one, or a land use rule

with:
> a voluntary agreement between the county and a permit applicant or owner, or a deed restriction placed on the title under such an agreement, or a land use rule

2. 8A-106.D.3 limits the absence ("The maximum initial term of absence is 1 year"), and D.4 needs GCHA approval for an extension. The row's "the first term" can be read as the lease term.

Replace (edu-mitigation-units-garfield-county, bodyText):
> the first term is at most one year, and an extension is case by case (section 8A-106.D).

with:
> the first leave of absence is at most one year, and an extension is case by case, with the Housing Authority's approval (section 8A-106.D).

### edu-septic-garfield-county: MINOR (citation line only)

The body is OK. The `C.R.S. 25-10-113` citation line that round 1 rewrote has an unquoted notes field with commas, so it parses as 12 fields, not 10. Replace that line (file line 1790; CRLF, keep it) with:
```
edu-septic-garfield-county,LANDLORD_EDUCATION,08045,C.R.S. 25-10-113,READ,NEEDS_REVIEW,,2026-12-08,,"Read 2026-12-08 in the 2026 C.R.S.; 43.4.Q restates (1)(a), (c), (g) and (2)."
```

### edu-noxious-weeds-garfield-county: MINOR (the 20 percent; unincorporated territory; notes)

1. 5.01.D.1.e: "assess the whole cost of compliance, including up to 20% for inspection and other incidental costs" (C.R.S. 35-5.5-109: "including up to twenty percent"). The row's "plus" puts the 20 percent on top of the whole cost.

Replace (edu-noxious-weeds-garfield-county, bodyText):
> assess the whole cost, plus up to 20 percent for inspection and incidental costs, on the land

with:
> assess the whole cost, including up to 20 percent for inspection and other incidental costs, on the land

2. The row never says the county's plan covers only unincorporated land. 1.03.B ties the county plan to "all unincorporated land within its jurisdiction", and 1.03.C and 5.02.A give the towns their own plans. The "under Colorado's Noxious Weed Act" statement also rests on 1.03, which the row doesn't cite.

Replace (edu-noxious-weeds-garfield-county, bodyText):
> sets how the county enforces their control on private land; each city and town in the county adopts its own plan for land within it (Garfield County Noxious Weed Management Plan sections 1.04, 5.01, 5.02.A).

with:
> sets how the county enforces their control on private land; the plan covers the unincorporated county, and each city and town in the county adopts its own plan for land within it (Garfield County Noxious Weed Management Plan sections 1.03.B, 1.03.C, 1.04, 5.01, 5.02.A).

Citation: replace the line
```
edu-noxious-weeds-garfield-county,LANDLORD_EDUCATION,08045,Garfield County Noxious Weed Management Plan § 1.04 (county noxious weed list),READ,NEEDS_REVIEW,,2026-12-08,,Read 2026-12-08 (headings).
```
with
```
edu-noxious-weeds-garfield-county,LANDLORD_EDUCATION,08045,"Garfield County Noxious Weed Management Plan §§ 1.03, 1.04 (enactment authority; county noxious weed list)",READ,NEEDS_REVIEW,,2026-12-08,,Read 2026-12-08 (1.03 whole; 1.04 headings).
```

3. Notes: two leftovers contradict round 1. Replace "-113 not re-read (the public nuisance sentence follows the plan)" with "-113 read at check 2026-12-08". Replace "The plan isn't an ordinance; whether" with "The plan was adopted by the Board (adopting instrument not saved); whether". Round 1 deliberately left open whether the plan is an ordinance.

### edu-unvented-heaters-garfield-county: MINOR (a stray comma; citation line)

Replace (edu-unvented-heaters-garfield-county, bodyText):
> without a building permit, also violates

with:
> without a building permit also violates

Citation: the "§ IV and IRC §§ R101.1, R108.6.1" line that round 1 rewrote has an unquoted notes field with commas (12 fields). Replace that line (file line 1800) with:
```
edu-unvented-heaters-garfield-county,LANDLORD_EDUCATION,08045,"Garfield County Building Code of 2017 (Resolution 2017-23), § IV and IRC §§ R101.1, R108.6.1 as amended",READ,NEEDS_REVIEW,,2026-12-08,,"Read 2026-12-08 on the page images (pp. 3, 5, 8)."
```

## Citations

There are 48 lines for 08045 (44 drafted plus round 1's 4). The file is CRLF throughout (1,804 of each). 46 lines parse as 10 fields; the two round 1 rewrites above parse as 12, and `check-local.py` didn't catch them. The two LEAD lines stand: Resolution 2015-68, and Ordinance 2023-2, on which no body statement rests.

## Not raised

- **Zoning paragraph:** "the county may then revoke or withhold building permits and land use approvals" leaves out that the BOCC revokes an existing land use approval only after a noticed hearing where the original approval needed one (12-103.D.2). This limits the county's power, not the landlord's duty, so I didn't raise it.
- **Mitigation row penalties:** it has no penalty paragraph, only 12-102.C. That was the drafter's documented choice: the restriction's own remedies aren't saved. Round 1 accepted it.
- **ADU row's subject-jurisdiction sentence:** it compares ACS households with a population threshold. 2,268 households is far under 40,000 people however counted, and "doesn't appear to reach" is the right strength.

## Leads (no fix)

The drafter's and round 1's leads stand. Add none.
