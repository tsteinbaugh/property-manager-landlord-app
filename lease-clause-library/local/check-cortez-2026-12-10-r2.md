# [Local law] Cortez city (GEOID 0817375, Montezuma County, home rule): independent check, round 2 (2026-12-10)

Checker: a fresh Claude Code agent. The repo was read-only for this check apart from this report. Nothing was fetched from the web; status and last_checked were not touched. Page images were rendered to scratch a few at a time, read, and deleted.

## Result
**Not clean: 1 serious and 5 minor findings.** The serious one changes what the contractor row tells a landlord: the 1991 gas chapter it states as rules was repealed in 2018.

**Can be VERIFIED after this round: the lodging tax row only.** The other five rows round 1 said could close each wait on something named in the closing table below. That means I disagree with round 1 on four of them (property maintenance, snow, trash, water), and on contractors until S1 is applied.

## What I read
- `docs/local-law.md`; the 9 `-cortez` rows and their 63 citation lines; the decision log's "Cortez city: drafting" and "round 1 applied" sections; `check-cortez-2026-12-10-r1.md`; Gunnison's r1 to r3 reports (and, for the closing standard, Louisville's and Superior's r3); `needs-taylor.md` item 64.
- The corpus `~/local-corpus-build/CO/cortez/` (`txt/`, `derived/ocr/`, `raw/` for images, `fetch-log.tsv`).
- **Statutes, whole, in the saved 2026 C.R.S.:**
  - 13-10-103 and 13-10-113;
  - 31-15-401(1)(c) and (d);
  - 38-12-505(1)(b)(IX);
  - 29-35-402(21) and 29-35-403(1) to (3);
  - 39-26-704(3)(a) and (b), the 30-day exemption, against the row's bullet.
- **Page images read this round:**
  - Ordinance No. 1243, page 2;
  - Ordinance No. 1109, page 1;
  - Ordinance No. 1013, pages 1 and 2;
  - chapter 21A, page 1;
  - the gas chapter (dc-271), page 2;
  - **Ordinance No. 1246**, pages 2 to 4 (Section 3 and the signatures);
  - **Ordinance No. 1249**, pages 3 and 4 (Section 3 and the signatures);
  - **Ordinance No. 1242**, page 1.

## Counts
- **Rows:** 9 checked: 6 in full (property maintenance, snow, trash, water, contractors, lodging), 3 in a lighter pass (weeds, pets, short-term rentals).
- **Citation lines:** 63 checked.
- **Quotes:** my own checker (`cz3/tools/qc3.py`, `python3 -I`) compares lowercase alphanumerics with line-end hyphens joined, against `txt/`, `derived/ocr/` and C.R.S. titles 12, 13, 29, 31, 38 and 39.
  - It found 72 double-quoted passages of 12 or more characters in the bodies.
  - Every real quote is found. The checker's misses were nested-quote pairing artifacts in the weeds and water rows. I re-ran each of those passages as a needle and all are found: the 1013 passages, "Enforcement of noxious weeds ...", "The Code requires ...", and both halves of 13-9.
- **Planted near-miss negatives, all absent:**
  - "12:00 noon of the third day";
  - "owner or occupant of any commercial premise";
  - "Upon a first observed offense";
  - "between the hours of 9:00 a.m. and 5:00 p.m.";
  - "per occupied unit/ year";
  - "IT IS THE TENANT'S RESPONSIBILITY";
  - "within sixty days of the receipt of the notice";
  - "must be designated for snow storage";
  - "is piled in the parking lot itself";
  - "fine not to exceed three hundred dollars";
  - "the City shall notify the owner";
  - "all retail purchases";
  - "Chapter 14 of the Cortez City Code".
- **True positives found:**
  - "should be designated for snow storage" and "is to be piled in the parking lot itself" (handout);
  - "within ninety days of the receipt of the notice" (21A);
  - "a perpetual lien until such time" (No. 1109);
  - "Chapter 13 of the Cortez City Code" (Nos. 1246 and 1249).
- **Fixes:**
  - 13 field edits in 6 rows: the contractor, snow and short-term rental bodies, plus notes;
  - 4 edits on 3 citation lines;
  - 1 inserted citation line;
  - the weeds, pets and lodging rows are unchanged.

## Serious finding
**S1. Contractors: the 1991 gas chapter was repealed in 2018, yet the row states its sections as rules.**
- **What the ordinances say.** Ordinances No. 1246 (2015 IBC) and No. 1249 (2015 IRC) were both signed and passed on second and final reading March 13, 2018. Each Section 3 repeals Ordinance No. 1137 "and Chapter 13 of the Cortez City Code, and all other ordinances or parts of laws in conflict herewith". Chapter 13 is the gas chapter's number in the 1991 printing the city posts (dc-271).
- **Same day, same pattern.** No. 1242 (2015 IPC) repeals "Chapter 21 Plumbing" (page 1 image), and No. 1247 repeals "Chapter 10 Fire Protection" (OCR).
- **What the row says now.** The gas bullet states 13-4, 13-8, 13-9 and 13-3(d) as rules "as printed". Round 1 strengthened it with 13-9's owner-liability sentence ("you answer for gas piping work ... whoever did it") and with 13-3(d).
- **Two more defects in that bullet, both removed by the fix:**
  - **13-3(d)'s condition dropped.** The gas is turned off only "If the owner or agent fails to comply with this notice" (page 2 image). The row had the shut-off follow the notice directly.
  - **Only one codes page named.** The row named only the Adopted Codes page's "2009 International Fuel Gas Code". But the Building Codes & Design Standards page (pg-184, undated) lists the "2015 International Fuel Gas Code", and the FAQ says "The 2015 Family of International Building Codes".
- **Fix:**
  - **The gas bullet is rewritten.** It says the city posts the 1991 printing, but Nos. 1246 and 1249 each repeal "Chapter 13 of the Cortez City Code" (the gas chapter's number in that printing), so don't rely on it. It quotes the Business Licenses page ("International code requires plumbers and gas fitters to be licensed and insured."), gives both codes pages' editions, and gives a course: a licensed plumber or gas fitter, any permit the city requires, and a check with the Building Department.
  - **Notes:** two edits.
  - **The chapter 13 READ line:** the repeal is noted.
  - **The chapter 13/21 LEAD line:** it now names "the current gas fitter and plumber licensing rules", with both repeals.
  - **A new READ line** for Nos. 1246, 1249 and 1242 and the Building Codes & Design Standards page.
- **Title and fee lines:** unchanged. The title's "City Licenses for Plumbers, Gas Fitters" still rests on the dated 2026 fee schedule ("Plumber / Gas Fitter $25.00").

## Minor findings
- **m1. Snow: the caveat sat after the wrong sentence.**
  - Round 1's sentence "Both pages give that last sentence right after the downtown rule, so it may mean only downtown lots" was placed after the handout's parking-lot sentence. A reader takes "that last sentence" to be the handout's.
  - The pages it means are the Sidewalks page and the FAQ, and the sentence is theirs: "whether the lot has a business on it, or is vacant".
  - **Fix:** the caveat moved to follow that sentence, and it now reads "that sentence".
- **m2. Snow: "mail" is narrower than the ordinance.**
  - 24-20(c): "a notice shall be sent to the owner of the property at his last known address".
  - The 31-15-401 paragraph said the city must "mail the assessment notice".
  - **Fix:** "send".
- **m3. Property maintenance (notes): the ordinance-list claim was wider than the lists.**
  - The notes said no later IPMC adoption "appears in the 2021 to 2026 ordinance lists". But the 2021 list gives only "Ordinance 1283" to "Ordinance 1291", with no titles and not fetched.
  - These numbers aren't in any posted list: 1307 and 1308 (2022), 1317 (2023), and 1367, 1371 and 1373 (2026).
  - **Fix:** narrowed to 2022 to 2026, with the gaps named, plus a round 2 note on what the saved sources show (see the closing table).
- **m4. Short-term rentals: the caveat didn't reach the penalty paragraph.**
  - No. 1349's title names "Enforcement and Penalties" among the subjects it revises, and its list of changes touches 1.06.1.D.6 ("typo").
  - The row's penalty paragraph (1.06.1) comes from the January 17, 2025 copy, but the caveat said only "before relying on the use table".
  - **Fix:** the 1349 parenthetical now names enforcement and penalties, and the caveat reads "the use table or the penalties below".
- **m5. Water (notes only): the chapter 21 repeal and chapter 21A.**
  - No. 1242 (2018) repeals "Chapter 21 Plumbing". Chapter 21A (Cross-Connection Control) is a separate chapter: it is printed 12-17, the city still posts it as its "Plumber Regulations", and No. 1242 doesn't name it.
  - The body's "as printed in the code pages the city posts (dated 12-17)" stays right.
  - **Fix:** a note naming the point; the current 21A is item 64.

**Observation, no fix:** the shared notes paragraph in all 9 rows calls Ordinance No. 1378 "the 2026 budget adoption". The 2026 list titles it only "Budget Adoption", and No. 1351, Series 2025 is the "Fiscal Year 2026 Budget", so No. 1378 is more likely the 2027 budget. It wasn't fetched. Claude Code may reword the paragraph at close; nothing a landlord reads depends on it.

## Round 1's changed passages, read against their sources
All of these hold except those S1 removes.

**Property maintenance**
- The No. 1137 clause matches Section 3 on the page 2 image ("An Ordinance Adopting by Reference the International Fire Code, The International Building Code, and Related Codes, 2009 Editions").
- The notes now say this (and m3).

**Weeds**
- The title's "6-Inch Weeds Height" matches item i) ("Section 302.4 Weeds insert 6 inches").
- The brochure's alley-drainage sentence matches dc-5408 ("This include drainage in alleys").
- The penalty sentence ("for the property maintenance code, Ordinance No. 1243 names section 17-16A") matches 1243's 106.4 and Section 4.

**Snow**
- "any commercial premise" in the listed downtown area matches 24-20(a) on the image.
- "should be designated" matches the handout.
- The page-context caveat is right in substance but sat in the wrong place (m1).

**Trash**
- "below fifty (50) pounds per bag or can" and "tied together" match the 2022 flyer.
- The Unacceptable Waste list, electronics first and construction or demolition debris, matches the page.
- 38-12-505(1)(b)(IX) matches the statute, quoted in the row's own words: "in good repair and scheduled to be serviced and emptied at sufficient intervals".
- The new citation line is right.

**Water**
- On the 21A page 1 image:
  - 21A-1(b) "within ninety days of the re-ceipt of the notice";
  - 21A-2(a)'s right of entry "By previously-arranged appointment ... shall be a condition of water service";
  - 21A-3(b).
- 21A-3(c)'s "or the safety of the water system" (page 2, OCR; round 1 read it on the image).
- No. 1013 on the images:
  - the title "Establishing Water Use Restrictions Due to Severe Drought Conditions";
  - II.D "The permit shall be displayed in a prominent, visible area in the front lawn".
- The Drought Management and Mitigation Plan sentence follows the Water Conservation page ("Resolution No. 12, Series 2023"; "five drought stages").

**Contractors**
- The title and first sentence match the Business Licenses page.
- 13-4's "within the service area of the city natural gas system" matches the page 2 image.
- The deck fee matches the schedule ("Residential Deck ... over 30" high, no roof").
- The 13-9 extension matches the page 4 OCR; round 1 read the image.
- **But** the chapter is repealed (S1), and 13-3(d) lost its condition (folded into S1).

**Short-term rentals**
- 3.06.3.B.2.a.i matches the Land Use Code; "at the time of application for the ADU permit" matches No. 1349's Exhibit A.
- 29-35-402(21)(a) and 29-35-403(2)(b)(I) are right: a subject jurisdiction may require the owner to show residence "when an application is submitted ... To construct or convert", except for an ADU built with a new primary dwelling.
- The ADU course and the 1.06.1.D.3 limit ("This provision is specifically applicable to remedying safety issues") are right.
- The 29-35 citation line is right.

**Lodging tax**
- The holiday clause matches the Taxes page: "City sales tax (3.85%) should not be charged on eligible retail purchases made within the city limits"; the lodger's tax is listed among taxes that "remain in effect".

## Full pass over the six rows (every sentence)
**Property maintenance**
- Every amendment matches No. 1243 items c) to k), as does Section 4's penalty: 101.1, 103.5 ("annual fee resolution(s)"), 106.4, 111, 112.4, 202, 302.4, 602.3 and 602.4.
- "section 6-1(d)" matches the enacting clause.
- The Code Enforcement page sentences and quotes match and are attributed.
- The habitability paragraph is the VERIFIED Fort Morgan wording, which round 1 read against 38-12-503 whole. I didn't re-read 503 (not in my list), and I found nothing in the paragraph that the row's own sources contradict.

**Snow**
- 24-20(a) to (e) on the image match the bullets: commercial premise, noon of the second day, plus 24 hours for city or state plowing, extra streets by resolution; city removal "If the City determines ... and a hazardous condition exists", cost plus up to $25.00, with the inform-first proviso; 30-day notice, certification, mechanic's lien, perpetual lien; (d)'s no snow in streets.
- (e) prints "on both such fine and imprisonment"; the row's "or both" is the plain reading.
- The FAQ and Sidewalks quotes match; the handout matches.

**Trash**
- The Refuse and Rates pages match, including the "Ordinance No. 742, Series 1991" sentence.
- The 2026 Refuse Rates sheet: $29.75 "per polycart" and "per occupied unit/ month", $14.88, $25.00 call-back, $150.00 alley, $50.00 bear cart, dumpsters from $32.25 a yard.
- The flyer: 96-gallon cart, 6:00 a.m., overweight, cleanliness, hot ashes and dead animals, recycling.
- No. 1187's 18-60(a) and (c) on the images.

**Water**
- The Utility Payments, Sewer and Water Providers quotes match. 970-565-3402 is the Water Dock and Rates page's number for a new account.
- The 2026 Water Rates sheet: $33.40, $4.12, $31.75, $3.03 and $3.95 with the 36,000-gallon break, the 50 percent out-of-city line, $38.00, $63.00, $35.00, and $60.00, $60.00 and $160.00.
- No. 1013 I.A to E and II.A, B, D on the images.
- 21A-4(g) and (i) match the OCR (page 2).
- 38-12-510(1)'s phrase and 38-12-103(1)(b)(II) are as in the VERIFIED Northglenn and Fort Morgan wording.

**Contractors**
- Besides S1, the following match:
  - the Business Licenses quotes;
  - the fee schedule's $25.00 licenses;
  - "$1.00 to $500.00 ... $75.00";
  - Roof "Up to 5000 sq ft $150.00";
  - the stop-work $250.00;
  - the FAQ's permit list and owner-work quote;
  - the application's acknowledgment.
- The state plumbing and electrical paragraphs and the 38-12-503(6) paragraph are the VERIFIED Evans wording; round 1 read 12-115-116 and 12-155-118.
- No. 1249's R105.2 item 10 (decks "not more than 30 inches above grade ... and/or do not have a roof" exempt from permit) fits the fee line, so there is no conflict.

**Lodging tax**
- No. 1375's recitals and ballot text match, including "Current Rate" 2%, the 1979 and 1981 history, and the proposed 14A-4.
- The November 10, 2026 report matches: "appears to have failed", with certification "should be" by November 26, 2026.
- The Taxes page matches: 3.85% from January 1, 2026; the holiday October 18 to December 31, 2026; back to 3.85% on January 1, 2027; state 2.90%, hospital 0.40%, fire 0.54%; MuniRevs; "self-collects".
- The 30-day bullet matches 39-26-704(3)(a) and (b) as read.

**Penalty paragraphs**
- **13-10-113(1)(a):** 364 days or $2,650 "in a municipal court of record"; (1)(b) adjusts the fine for inflation each January 1.
- **13-10-113(1.5):** no incarceration and at most $300 in a court "not of record".
- **13-10-103** lists "the sentencing limitation in section 13-10-113 (1.5)" among what a home rule city can't supersede; (1) isn't listed. The paragraph is right.
- **Charter:** article VI, section 3 ("The council shall provide for the enforcement of its ordinances by fine or imprisonment or both, as established by ordinance.") carries no [Deleted]/[Added] marks in No. 1353's Exhibit A. Section 1's "in like manner as a court of record may do" covers contempt and judgments only. The City Charter & Codes page gives October 22, 1957.

## Property maintenance: can it close without the 2018 to 2020 ordinance lists?
**No.**
- **Ordinance No. 1243 itself:** a signed ordinance (final reading March 13, 2018).
- **The lists:** only 2018 onward are posted; the 2018 to 2020 lists are documents 2266 to 2268, not saved. The 2021 list has numbers without titles, and six numbers are missing from the posted 2022 to 2026 lists (m3). None of the 2022 to 2026 titles adopts a property maintenance code. No. 1361 (2026) is the Wildfire Resiliency Code.
- **The Adopted Codes page** lists the "2015 International Property Maintenance Code". It is undated.
- **The Building Codes & Design Standards page** lists the 2015 IPMC and links No. 1243 as "IPMC Amendments". It is undated.
- **The FAQ** says "The 2015 Family of International Building Codes". It is undated.
- **The fee resolutions:** the 2026 schedules (Resolution No. 15, Series 2025; No. 12, Series 2026) name no code edition, and none of the posted 2023 to 2026 resolution titles adopts or amends a building or property maintenance code (the only code titles are Land Use Code items).
- **What the rest shows:** the undated pages corroborate that No. 1243 is still the city's IPMC amendment set, but they can't date it.

The closing test lets an undated page carry only attributed statements that no rule depends on. Here the currency of every rule in the row depends on them. Reading the 2018 to 2020 lists and the 2021 titles would settle it. Both are on the city's own site, a plain fetch, not a Taylor item. So would the codified 6-1(d) (item 64).

## Spot-check: five high-stakes rules, quoted against source
1. **Downtown sidewalk duty (snow)**, No. 1109, 24-20(a), page 1 image: "It shall be the duty of the owner, tenant and occupant of any commercial premise abutting or adjoining any public sidewalk to remove all snow and ice from such sidewalk by 12:00 noon of the second day following the last measureable snowfall". **Matches.**
2. **Backflow notice (water)**, chapter 21A-1(b), page 1 image: "the cross-connection administrator shall give written notice to the owner to install an approved backflow prevention device or devices at his or her own expense within ninety days of the receipt of the notice, or the customer's water service will be discontinued until the proper device or devices are installed". **Matches.**
3. **Watering shut-off (water)**, No. 1013, I.D, page 1 image: "Upon a second observed offense, the person who is violating this Ordinance shall have his/her water shut off." **Matches.**
4. **Heat supply (property maintenance)**, No. 1243, item h), page 2 image: "Wood stoves or other sources of heat that require human intervention to keep in operation are not considered a heat supply for purposes of compliance of section 602." Items j) and k) give "1 October – 31 May". **Matches.**
5. **Not-of-record penalty cap (every penalty paragraph)**, 13-10-113(1.5): "A municipal court shall not sentence to incarceration a person convicted of violating a municipal ordinance in a municipal court that is not of record or fine the person in an amount that exceeds three hundred dollars." 13-10-103 puts it beyond home rule supersession. **Matches.**

Also checked as high stakes: the contractor row's gas rules. They **don't hold**: Nos. 1246 and 1249, Section 3 (images), each repeal "Chapter 13 of the Cortez City Code" (S1).

## Lighter pass: weeds, pets, short-term rentals
- **Weeds:**
  - **Quotes and attributions:** every quote matches the Noxious Weeds page and the brochure, and the who and where statements are attributed.
  - **Height:** the 6 inches rests on No. 1243.
  - **Nothing new.**
  - **Waits on item 64:** chapter 12 (12-9A).
- **Pets:**
  - **Quotes:** "All cats and dogs within the City Limits of Cortez must be licensed." and the rabies sentence match the page.
  - **Fees:** $10.00 and $25.00; reclaim $70.00, $80.00, $100.00 and $120.00, cats $40.00 and $50.00; boarding $20.00 a day.
  - **Enforcement list:** matches the Reporting Animal Issues list.
  - **Nothing new.**
  - **Waits on item 64:** the animal chapter. The rule rests on an undated page.
- **Short-term rentals:**
  - **Finding:** m4.
  - **Quotes:** every quote matches the Land Use Code and No. 1349.
  - **1.06.1 A to E:** matches the January 17, 2025 copy.
  - **Waits on item 64** (or a current copy on the city's site): the current Land Use Code, including the Nos. 1349 and 1374 redlines (Table 3.4, 3.06.3.B, 1.06).

## Closing table
Standard applied: every rule rests on a dated source that is current, or on a source shown not to have been amended since; undated pages carry only attributed statements. This follows Louisville r3 ("later amendments can't be ruled out") and Gunnison r2 and r3, where rows closed only where later ordinance lists were complete, and trash and business license waited on the coming fee resolution.

Round 1's test asked only for a dated, signed source. It didn't ask whether that source still stands, which is where I differ.

| Row | VERIFIED after this round? | Rests on / waits on |
|---|---|---|
| `edu-property-maintenance-code-cortez` | **No** | No. 1243 (signed, 2018). Waits on the 2018 to 2020 ordinance lists (DocumentCenter/View/2266 to 2268) and the titles of Nos. 1283 to 1291 (2021) from the city's own site, or the codified 6-1(d) (item 64). Also m3's note. |
| `edu-sidewalk-snow-cortez` | **No** | No. 1109 (signed, 2008). The city posts no ordinance lists before 2018, and 2018 to 2020 aren't saved, so a later amendment of 24-20 (penalty included) can't be ruled out. Waits on the current 24-20 (item 64). Also m1 and m2. |
| `edu-trash-service-cortez` | **No** | The 2026 rates (dated), the 2022 flyer and No. 1187 (signed, 2014). Waits on two things. First, the current 18-60 (item 64; no lists from 2014 to 2017). Second, the 2027 fee schedule: No. 1378, Series 2026, "Budget Adoption", is posted, and Resolutions No. 19 and 20, Series 2026 are missing from the posted list. The second is a fetch from the city's site. |
| `edu-water-service-cortez` | **No** | The 2026 rates, No. 1013 (2004) and chapter 21A (printed 12-17). Waits on the current Chapter 27, Section 6 and 21A (item 64) and the 2027 fee schedule. Also m5's note. |
| `edu-contractor-licensing-cortez` | **No** | S1 must be applied and its passages get the rule 80 read. After that, the rows' rules rest on the 2026 fee schedule (dated), attributed pages, Nos. 1246, 1249 and 1242 (signed), and statutes read. So it then waits only on the 2027 fee schedule, for consistency with Gunnison. |
| `edu-lodging-tax-cortez` | **Yes** (no edits this round) | No. 1375 (signed, August 11, 2026) for the 2 percent, the dated November 10, 2026 report (attributed, with a check before January 1, 2027), the Taxes page's dated releases and 39-26-704(3). Recheck the certified November 3 result on the next pass. |
| `edu-weeds-cortez` | No | Item 64 (chapter 12). |
| `edu-pet-licenses-cortez` | No | Item 64 (the animal chapter). |
| `edu-short-term-rental-cortez` | No | Item 64, or the current Land Use Code on the city's site, after m4. |

**Fetches from the city's own site that would close rows without Taylor:**
- DocumentCenter/View/2266 to 2268;
- the 2021 ordinance titles (or Nos. 1283 to 1291);
- the 2027 fee schedule when posted;
- the certified lodger's tax result.

## Rule 80: passages for Claude Code's read (all in `apply-cortez-r2.py`)
- **Contractors:**
  - The new gas bullet. Read it against:
    - No. 1246 Section 3 (`raw/dc-1134`, pages 2 and 3 images: "and Chapter 13 of the Cortez City Code, and all other ordinances or parts of laws in conflict herewith are hereby repealed") and its signature page (page 3 and 4);
    - No. 1249 Section 3 and the signatures (`raw/dc-1136`, pages 3 and 4);
    - `txt/pg-680-Business-Licenses.txt` (the license sentence);
    - `txt/pg-195-Adopted-Codes.txt` and `txt/pg-184-Building-Codes-and-Design-Standards.txt` (the 2009 and 2015 Fuel Gas Code);
    - the dc-271 footers.
  - The two notes edits.
  - The edited chapter 13 READ line and the chapter 13/21 LEAD line.
  - The new citation line: No. 1242's "Chapter 21 Plumbing", `raw/dc-1137` page 1.
- **Snow:** the moved caveat sentence (`txt/pg-239-Sidewalks.txt`, `txt/pg-299-FAQs.txt`); "send" (`raw/dc-759` page 1, 24-20(c)); the notes.
- **Property maintenance:** the narrowed list claim and the round 2 note (`txt/pg-677-2021-Ordinances.txt`, `pg-704`, `pg-840`, `pg-1006`; `txt/pg-184-Building-Codes-and-Design-Standards.txt`); the edited city-pages citation line.
- **Short-term rentals:** the 1349 parenthetical and the caveat's last clause (`txt/dc-5642.txt`: the title line and Exhibit A's "1.06.1.D.6: typo"); the notes.
- **Trash, water:** the round 2 notes only (no body change).

## Apply script
`python3 -I /tmp/claude-1000/s/073765674145/scratchpad/cz3/tools/apply-cortez-r2.py [--dry-run] [--root REPO_ROOT]`

The root defaults to `/home/tsteinbaugh/property-manager-landlord-app`.

**What it changes:**
- 13 field edits in 6 `-cortez` rows, found by id: contractors (body and notes), snow (body and notes), short-term rentals (body and notes), property maintenance (notes), trash (notes) and water (notes);
- 4 edits on 3 citation lines;
- 1 citation line inserted after the chapter 13 READ line.

**When it refuses (nothing is written):**
- an old text isn't found exactly once in its field or line;
- a record doesn't round-trip byte for byte;
- any record other than the 6 would change;
- an id, verification_status or last_checked would change, or a citation line's status or last_checked would change;
- an unrecognized argument is given (argparse exits 2).

**What it keeps:** the clauses file LF and the citations file CRLF.

**How I tested it.** I ran it on a scratch copy of the two CSVs, with `places-CO.csv`, `topics-CO.csv`, `subjects-CO.csv` and `check-local.py` alongside:
- `check-local.py` gave OK before and after;
- only the 6 rows and the 3 citation lines changed, plus 1 line added (887 records; 4,214 to 4,215 CRLF lines);
- a second run refused;
- `--bogus` exited 2;
- a dry run against the live files applies cleanly.
