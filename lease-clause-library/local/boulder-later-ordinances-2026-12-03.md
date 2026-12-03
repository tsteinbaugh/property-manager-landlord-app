# Boulder (city) ordinances after Ord. 8767, read 2026-12-03

Scope: the 41 Boulder city rows (jurisdiction 0807850) in `local-clauses-CO.csv`. No CSV was edited. Files fetched today are in `~/local-corpus-build/CO/boulder/council/2026-12-03/` (56 files), each listed in its `SOURCES.txt` (file, URL, UTC time, SHA-256, HTTP status). The code corpus is `~/local-corpus-build/CO/boulder/code/p1-p4.txt`.

**Result: not closed.** The city's official lists of adopted ordinances are its OneMeeting (PrimeGov) portal and its Laserfiche records archive. Neither can be read with plain curl under the rules (section 4). The city's other pages name no ordinance adopted after 8767 that amends a section a row relies on. Those pages aren't an ordinance list, so the 41 rows stay blocked on this source. The leads below say where a change is likely.

## 1. What was searched, and how far it reaches

**The corpus's own reach.** The newest ordinance cited in any history note is 8767 (2026), at 4-11-16, 4-12-3 and 8-6-10 (special festival events). The corpus gives no adoption date for it. City pages date its neighbors:
- Ord. 8751 was adopted June 18, 2026.
- The ballot-measure ordinances 8761 (charter § 73, firefighters) and 8762 (charter § 97, debt limit), and the vacancy excise tax measure, were approved by council on Aug. 6, 2026 (`pg-news_city-council-voices-support-four-november-ballot-measures.html`, `ballot-measures-2026.html`).

So 8767 dates from about August 2026 or later, and **the gap to read runs from about August 2026 through Dec. 3, 2026.**

Many numbers between 8700 and 8767 never appear in the corpus: 8701-05, 8707-08, 8711, 8714, 8716-18, 8722-25, 8728-30, 8732-34, 8736-38, 8741-42, 8744, 8746-47, 8749-50 and 8753-66. These are probably uncodified ordinances (appropriations, ballot, zoning map, annexations), but that can't be confirmed without the list.

**Earlier ordinances in the corpus that take effect later.** I searched the corpus for "effective", "take effect" and "beginning" followed by 2026-2029. The only hits are:
- the minimum wage steps (Jan. 1, 2027 and 2028);
- council compensation (Jan. 1, 2028);
- the November election (charter).

None touches a section a row cites.

Not in the corpus, adopted before 8767 but taking effect later:
- the vacancy excise tax (voter-approved Nov. 3, 2026; the tax takes effect Jan. 1, 2028, with an administering ordinance due in 2027);
- 8761 and 8762 (charter amendments, approved by voters).

None of these amends a cited section. The vacancy tax is a new landlord rule with no row (section 3, end).

**Effective dates (Charter § 18, corpus p1).** An ordinance "shall not take effect until thirty days after final passage". The exceptions take effect on passage or publication: emergency ordinances, the tax levy and annual appropriation ordinances, ordinances submitted to the people, and special assessments. § 18A allows publication by title.

**What was read on bouldercolorado.gov** (plain curl, one request at a time, 5 seconds apart, no user-agent change):
- the City Council, Agendas and Materials, City Clerk, Central Records and Records Archive pages;
- the site's own `sitemap.xml` (4 pages, 6,550 URLs with last-modified dates). I filtered it for pages changed since Aug. 13, 2026 and for council, ordinance, code-change, fee and landlord topics.
- 2026 ballot measures and results;
- the Planning & Development Code Changes guide (the city's list of Land Use Code ordinances, through 2026);
- the 2027 Budget At-A-Glance and Budget pages;
- PDS fees, the Transportation Maintenance Fee facts and water utilities pages;
- the Heads Up newsletter of Aug. 14, 2026 (the last in the sitemap);
- the Council Hotline page;
- the landlord-tenant, rental licensing (long-term, short-term, festival lodging, FAQ), SmartRegs, EPRAS and Tenant Advisory Committee pages;
- the inclusionary housing, ADU, occupancy, WUI, outdoor lighting, zero waste, compost, graffiti, snow, backflow, parking and open data pages.

Each page was searched for "Ordinance NNNN" and for adoption and effective dates. The site search (`/search/`) is disallowed by robots.txt and wasn't used.

**Not reached:** the two official ordinance lists, PrimeGov and Laserfiche (section 4); Municode (not fetched, per instructions); the Daily Camera's publication of ordinances under Charter § 18. That last one is a secondary source: `publicnoticecolorado.com` has a postback search form, and I didn't go past its home page.

**Is the list complete through today? No.** From the city's pages, only these ordinances or measures after 8767 are known (table below), and none with its text.

## 2. Ordinance table

Only what the city's own pages say. "Not found" means the page didn't give it, not that it doesn't exist.

| Ordinance | Title or subject (city page wording) | Adopted | Effective | Code sections amended | Source |
|---|---|---|---|---|---|
| Not found (Land Use Code) | "Affordable Housing Expedited Review": a new expedited review process for affordable housing projects (Prop. 123 fast-track, due by Dec. 31, 2026) | Scheduled: first reading Oct. 15, second reading Nov. 19, 2026; passage not confirmed | If passed Nov. 19: Dec. 19, 2026 (Charter § 18) | Not stated (Land Use Code, title 9) | `pds-code-changes.html` |
| Not found (2027 budget cycle) | 2027 fee and rate changes: Stormwater and Flood Management +7%, Water +5%, Wastewater +7%; recreational marijuana tax 3.5% to 5.5%; marijuana and liquor license fees; downtown parking permits; domestic partnership fee. The city also starts collecting the Transportation Maintenance Fee in early 2027 | Not found (the page describes the *Recommended* budget) | Not found (usually Jan. 1) | Not stated. Fee schedules are in ch. 4-20; the row-relevant ones are 4-20-45 and 4-20-78, and possibly 3-20-2 and 4-20-18 | `pg-budget-glance.html` |
| Not found (vacancy excise tax; council approved the ballot measure Aug. 6, 2026, so likely in 8753-8766) | Residential Vacancy Excise Tax, Ballot Issue 2J: $4,000 a year on homes occupied 183 days or less, CPI-indexed up to $7,000. Passed Nov. 3, 2026 | Aug. 6, 2026 (council, ballot referral); voters Nov. 3, 2026 | Tax from Jan. 1, 2028; "an ordinance will be adopted by the City Council in 2027" | New (not in the corpus) | `ballot-measures-2026.html`, `news-ballot-2026.html` |
| 8761 | Charter Sec. 73, Collective Bargaining for Firefighters (Ballot Question 2L). Passed | Aug. 6, 2026 (referral) | On certification of the vote | Charter § 73 | same |
| 8762 | Charter Sec. 97, debt limit (Ballot Question 2M). Passed | Aug. 6, 2026 (referral) | On certification of the vote | Charter § 97 | same |

Already in the corpus, confirmed from city pages, with no later change named:
- 8743 (festival lodging updates, Apr. 2, 2026);
- 8745 (omnibus, adopted May 21, 2026, effective June 20);
- 8748 (metro districts, Apr. 16, 2026);
- 8751 (special festival events, June 18, 2026);
- 8721 (landscaping and wildland, Jan. 8, 2026, effective Mar. 7);
- 8712 (affordable housing impact fee).

No ordinance text was downloaded, so there were no page images to read for strikeouts.

## 3. Row by row

For every row: no ordinance after 8767 is *known* to amend a section it relies on. Because the list is incomplete, none of these is a clean "no section changed". Leads are marked. No bodyText edit is proposed, because no amending text could be read. The fee rows already say their amounts are the download's and may change.

### edu-deposit-interest-boulder
- Sections relied on (citations and bodyText): 12-2-2, 12-2-4, 12-2-5, 12-2-6, 12-2-7, 12-2-8 (no citation rows; taken from bodyText)
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.
- The 2027 interest rate is set and published by the city manager each December, not by ordinance. The row already tells the landlord to use the published rate. Nothing to change.

### edu-written-lease-boulder
- Sections relied on (citations and bodyText): 12-2-3, 12-2-4, 12-2-8, 38-12-801, 5-2-4; also C.R.S. 38-12-801 (no citation rows; taken from bodyText)
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.

### edu-solid-fuel-heat-boulder
- Sections relied on (citations and bodyText): 38-12-505, 6-9-2, 6-9-6, 6-9-7; also C.R.S. 38-12-505 (no citation rows; taken from bodyText)
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.

### edu-required-disclosures-boulder
- Sections relied on (citations and bodyText): 1-2-1, 10-2-2, 10-2.5-5, 10-2.5-6, 12-2-4, 12-2-8, 12-2-9, 5-11-3, 5-3-11, 5-4-12, 5-4-16, 5-6-6, 6-14-13, 6-16-13, 6-2-3, 6-3-12, 6-3-3, 7-6-13, 8-2-13; also 101.3, 404.4.1, 404.4.4, 404.5, 404.5.1, 404.5.2, 404.6, IPMC
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.

### edu-indoor-heat-boulder
- Sections relied on (citations and bodyText): 10-2-2, 5-2-4; also 101.3, 102.2, 107.1, 602.3, 602.5
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.

### city-rental-disclosures-boulder
- Sections relied on (citations and bodyText): 10-2.5-5, 10-2.5-6, 12-2-2, 12-2-4, 12-2-6, 12-2-7, 13-40-104, 5-10-6, 5-11-3, 6-14-13, 6-16-13; also C.R.S. 13-40-104 (no citation rows; taken from bodyText)
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.

### edu-rental-license-boulder
- Sections relied on (citations and bodyText): 10-1-1, 10-3-1, 10-3-10, 10-3-11, 10-3-12, 10-3-13, 10-3-14, 10-3-15, 10-3-16, 10-3-17, 10-3-19, 10-3-2, 10-3-3, 10-3-4, 10-3-5, 10-3-6, 10-3-7, 10-3-8, 6-3-3
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.

### edu-rental-license-fees-tax-boulder
- Sections relied on (citations and bodyText): 10-3-12, 10-3-2, 10-3-3, 3-20-1, 3-20-2, 3-20-3, 3-20-5, 3-20-6, 3-20-7, 3-20-8, 4-20-18
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.
- **Lead, not confirmed:** the 3-20-2 rate ($80.71) was set by the yearly fees ordinances (Ords. 8656, 2025; 8727, 2026, per the row's notes), so a 2027 fees ordinance would probably reset it, and it could also change 4-20-18. The budget page links a "Comprehensive Fee Inventory" on stories.opengov.com, which is a third-party host and wasn't read. The body already says "check the current figure" for the excise tax. It states the 4-20-18 amounts without that caveat. No edit is proposed until the ordinance is read.

### edu-trash-hauling-contract-boulder
- Sections relied on (citations and bodyText): 10-3-3, 5-2-4, 6-3-17, 6-3-18, 6-3-2, 6-3-3, 6-3-9
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.

### edu-recycling-compost-tenants-boulder
- Sections relied on (citations and bodyText): 5-2-4, 6-3-13, 6-3-16, 6-3-17, 6-3-18
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.

### edu-water-sewer-owner-liable-boulder
- Sections relied on (citations and bodyText): 11-1-45, 11-1-47, 11-1-60, 11-2-32
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.
- **Lead, not confirmed:** the 2027 Recommended Budget proposes Water +5 percent and Wastewater +7 percent. This row states no rates, so a rate ordinance wouldn't change it, unless the same ordinance amends 11-1-45, 11-1-47, 11-1-60 or 11-2-32, which isn't known.

### edu-fire-systems-sprinklers-boulder
- Sections relied on (citations and bodyText): 10-8-2, 11-1-45, 5-2-4; also 113.1, 401.9, 901.6, 901.6.1, 901.6.3, 901.6.3.1, 903.8, IFC
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.

### edu-smoking-common-areas-entrances-boulder
- Sections relied on (citations and bodyText): 25-14-204, 25-14-205, 5-2-4, 6-4-2, 6-4-3, 6-4-6, 6-4-7, 6-4-9; also C.R.S. 25-14-204
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.

### edu-floodplain-sign-warning-boulder
- Sections relied on (citations and bodyText): 1-2-1, 10-2-2, 9-15-1, 9-15-3, 9-15-4, 9-3-3; also 107.1, 312.1
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.

### edu-weeds-brush-trees-boulder
- Sections relied on (citations and bodyText): 5-2-4, 6-2-2, 6-2-3, 6-2-4, 6-2-5, 6-2-6, 6-2-7, 6-2-8, 6-6-2, 8-2-25
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.

### edu-sidewalks-snow-boulder
- Sections relied on (citations and bodyText): 5-2-4, 8-2-13, 8-2-5, 8-2-6, 8-2-8
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.

### edu-rats-pests-boulder
- Sections relied on (citations and bodyText): 10-2-2, 5-2-4, 6-5-1, 6-5-2, 6-5-3, 6-5-4; also 107.1, 309.3
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.

### edu-pesticide-notice-boulder
- Sections relied on (citations and bodyText): 10-2-2, 5-2-4, 6-10-2, 6-10-7, 6-10-8; also 107.1, 309.6
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.

### edu-towing-signs-boulder
- Sections relied on (citations and bodyText): 7-1-1, 7-2-4, 7-6-14, 7-6-2, 7-7-5
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.

### edu-inoperable-vehicles-boulder
- Sections relied on (citations and bodyText): 7-1-1, 7-7-1, 7-7-3, 7-7-4, 7-7-7
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.

### edu-for-rent-signs-boulder
- Sections relied on (citations and bodyText): 9-9-21
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.
- Ord. 8751 (June 18, 2026, Special Festival Events) amended 9-9-21. It is already in the corpus, which cites 8751 and 8767 at 9-9-21. No later change was found.

### edu-housing-discrimination-boulder
- Sections relied on (citations and bodyText): 12-1-1, 12-1-13, 12-1-14, 12-1-15, 12-1-2, 12-1-5, 12-1-6, 12-1-8, 12-1-9, 24-34-502, 5-2-4; also C.R.S. 24-34-502
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.

### edu-right-to-counsel-notice-boulder
- Sections relied on (citations and bodyText): 12-2-1, 12-2-2, 12-2-4, 12-2-8, 12-2-9, 5-2-4
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.

### edu-condo-conversion-notice-boulder
- Sections relied on (citations and bodyText): 10-4-1, 10-4-2, 10-4-3, 5-2-4
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.

### edu-adu-second-kitchen-legal-units-boulder
- Sections relied on (citations and bodyText): 9-15-1, 9-15-3, 9-15-4, 9-15-5, 9-15-7, 9-15-8, 9-15-9, 9-16-1, 9-6-3
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.
- **Lead (pending ordinance):** the city's Planning & Development Code Changes guide (`pds-code-changes.html`) lists "Affordable Housing Expedited Review", a Land Use Code ordinance with a schedule of Oct. 15 first reading and Nov. 19 second reading. The sections it amends aren't stated. If it was adopted on Nov. 19, Charter section 18 makes it effective 30 days after final passage, Dec. 19, 2026. Whether it passed, and whether it touches 9-6-3, 9-15 or 9-16-1, is unknown.

### edu-short-term-rental-license-boulder
- Sections relied on (citations and bodyText): 1-2-1, 10-1-1, 10-3-16, 10-3-17, 10-3-19, 4-20-18, 5-6-4
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.
- The festival lodging rules (Ords. 8715 and 8743) are both in the corpus, and the row cites 8743. The city's festival lodging page (updated Dec. 1, 2026) names no later ordinance.

### edu-short-term-rental-tax-boulder
- Sections relied on (citations and bodyText): 10-1-1, 3-1-1, 3-15-1, 3-15-2, 3-15-3, 3-15-5, 3-17-1, 3-17-13, 3-17-3, 3-2-6
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.

### edu-permanently-affordable-units-boulder
- Sections relied on (citations and bodyText): 29-20-104, 38-12-301, 9-13-12, 9-13-13, 9-13-16, 9-15-1, 9-15-3, 9-15-4, 9-16-1
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.
- **Lead (pending ordinance):** the same Affordable Housing Expedited Review ordinance (scheduled second reading Nov. 19, 2026). Its subject is affordable housing review, so it could touch ch. 9-13 or 9-16-1 definitions. Sections, passage and text are unknown.

### edu-smoke-co-alarms-boulder
- Sections relied on (citations and bodyText): 10-2-2, 5-2-4; also 107.1, 704.1, 704.10, 704.6.1, 704.6.1.2, 704.6.1.4, 704.6.2, 704.6.3, 704.7, 704.7.1, 704.8, 704.9, 705.2, 705.3, 705.4, 705.5, IPMC
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.

### edu-smartregs-breakers-boulder
- Sections relied on (citations and bodyText): 10-2-2, 4-20-18, 5-2-4; also 107.1, 605.5, C101.1, C101.2, C101.2.1, C101.2.2, IPMC
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.

### edu-open-burning-outdoor-fireplaces-boulder
- Sections relied on (citations and bodyText): 10-8-2, 5-2-4; also 113.1, 308.1.7, IFC
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.

### edu-valet-trash-boulder
- Sections relied on (citations and bodyText): 10-8-2, 5-2-4; also 113.1, 304.1.1, 304.1.1.1, IFC
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.

### edu-wildland-fences-junipers-boulder
- Sections relied on (citations and bodyText): 10-8.5-1, 10-8.5-2, 5-2-4; also 102.4.1, 109.3.6, 508.1, 603.2, 603.2.4, 603.2.5, 603.2.6
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.

### edu-trash-containers-bears-boulder
- Sections relied on (citations and bodyText): 10-3-14, 5-2-4, 5-4-13, 6-3-12, 6-3-18, 6-3-2, 6-3-4, 6-3-5, 6-3-7, 6-3-8
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.

### edu-owner-fees-stormwater-transportation-boulder
- Sections relied on (citations and bodyText): 11-5-12, 11-5-13, 11-5-14, 11-5-15, 11-5-16, 11-5-21, 11-5-23, 11-5-9, 4-20-45, 4-20-78, 5-2-4, 8-2-26, 9-16-1
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.
- **Lead, not confirmed:** the city's 2027 Budget At-A-Glance page (`pg-budget-glance.html`) says the 2027 Recommended Budget proposes Stormwater and Flood Management user rates up 7 percent, and that the Transportation Maintenance Fee, "approved as part of the 2026 Budget", starts being collected in early 2027. The row's amounts come from 4-20-45 and 4-20-78 as set by Ord. 8727 (2026), the yearly fees ordinance. A 2027 fees ordinance adopted in the fall budget cycle would postdate 8767 and would likely reset 4-20-45. Its number, adoption date and text weren't found. The body already says the amounts are the download's and may change by ordinance, so it isn't wrong today. But the $29.88 / $36.15 / $42.44 / $4.79 / $0.010941 figures may be out of date from January 1, 2027. No edit is proposed until the ordinance is read.

### edu-pesticide-outdoor-spills-boulder
- Sections relied on (citations and bodyText): 35-10-103, 35-10-104, 35-10-112, 35-10-112.5, 5-2-4, 6-10-11, 6-10-12, 6-10-13, 6-10-2, 6-10-4, 6-10-5, 6-10-6, 6-10-8; also C.R.S. 35-10-112, C.R.S. 35-10-112.5
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.

### edu-public-chronic-nuisance-boulder
- Sections relied on (citations and bodyText): 10-2.5-1, 10-2.5-10, 10-2.5-11, 10-2.5-12, 10-2.5-13, 10-2.5-17, 10-2.5-18, 10-2.5-2, 10-2.5-20, 10-2.5-21, 10-2.5-22, 10-2.5-23, 10-2.5-3, 10-2.5-4, 10-2.5-5, 10-2.5-6, 10-2.5-7, 10-2.5-9, 12-2-4, 5-2-4
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.

### edu-graffiti-removal-boulder
- Sections relied on (citations and bodyText): 5-2-4, 5-4-14
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.

### edu-water-lines-meters-backflow-boulder
- Sections relied on (citations and bodyText): 10-10-3, 11-1-13, 11-1-21, 11-1-25, 11-1-25.5, 11-1-36, 11-1-45, 11-1-49, 11-1-51, 11-1-60, 11-2-8, 5-2-4
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.
- **Lead, not confirmed:** the same 2027 utility rate ordinance (Water +5 percent, Wastewater +7 percent proposed). The row states water-waste charges ($100, $300, $15 processing) and backflow civil penalties ($650, $1,500, $250). If any of these sit in a fee schedule that the 2027 ordinance amends, they could change. Not checked, because the ordinance wasn't found.

### edu-outdoor-lighting-boulder
- Sections relied on (citations and bodyText): 9-15-1, 9-15-3, 9-15-4, 9-15-5, 9-15-7, 9-15-9, 9-9-16
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.
- **Lead (pending ordinance):** the Affordable Housing Expedited Review ordinance could amend 9-15 enforcement. That isn't likely from the title, and nothing is known.

### edu-landmark-opportunity-zone-upkeep-boulder
- Sections relied on (citations and bodyText): 9-11-20, 9-15-1, 9-15-3, 9-15-4, 9-15-5, 9-15-7, 9-15-9, 9-3-12; also 122.03
- Result: No later ordinance was found that changes one of these sections. The list is incomplete (section 1), so this isn't a clean result.
- **Lead (pending ordinance):** as for outdoor lighting (9-15).

### A new rule with no row (not a change to the 41)
The Residential Vacancy Excise Tax (Ballot Issue 2J, passed Nov. 3, 2026; collection from Jan. 1, 2028) reaches a landlord whose rental home is occupied 183 days or less in a year. It needs a row once the 2027 administering ordinance is adopted and read. For now it's a backlog lead, not a row.

## 4. Blocks

- **PrimeGov OneMeeting** (`bouldercolorado.primegov.com`), the city's official portal for council agendas and materials from July 24, 2025 (Agendas and Materials page):
  - Its `robots.txt` is `User-agent: * / Disallow: /`.
  - I fetched robots.txt and the portal home page in the same command, before reading robots.txt. I then stopped and made no further PrimeGov requests. The saved home page is a JavaScript shell with no meeting list.
  - Logged as blocked by robots.txt.
- **Laserfiche WebLink** (`documents.bouldercolorado.gov`), the records archive (council records before July 24, 2025; ordinance PDFs such as Ord. 8745 at DocView id 201220):
  - The server sends an incomplete certificate chain (missing the DigiCert Global G2 TLS RSA SHA256 2020 CA1 intermediate). I added the intermediate, downloaded from DigiCert's own `cacerts.digicert.com` and saved with its SHA-256, to a local CA bundle. This is the same fix used for Mississippi's bill site.
  - Browse and DocView then need cookies. With a cookie jar, they return only a "Loading..." JavaScript shell. The folder lists and documents load only through the app's internal data service, which I didn't call.
  - I didn't guess document ids.
  - `robots.txt` there is 404.
  - Logged as unreadable with plain requests (JavaScript app over an internal service). It isn't a 403 or CAPTCHA.
- **Municode** (library.municode.com): not fetched, per instructions.
- **stories.opengov.com** (the 2027 budget book and fee inventory linked from the budget page): a third-party host, not tried.

What would close this: read the PrimeGov meeting list (Aug. 6 to Dec. 3, 2026) or the Laserfiche "Ordinances" folder in Taylor's Chrome, one page at a time, under the Chrome rule in CLAUDE.md, if the caller approves. PrimeGov's robots.txt disallows all agents, so Laserfiche is the better target. Then:
1. Pull the numbers after 8767.
2. Read each title.
3. Read the text, on the page image, of the 2027 fees and utility-rate ordinances and the Affordable Housing Expedited Review ordinance first.
