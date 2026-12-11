# [Local law] Cortez city (GEOID 0817375, Montezuma County, home rule): independent check, round 1 (2026-12-10)

Checker: a fresh Claude Code agent. The repo is read-only for this check apart from this report.

What I read:
- `docs/local-law.md`.
- The 9 `-cortez` rows and their 62 citation lines.
- The decision log's "Cortez city: drafting (2026-12-10)" section.
- Montezuma County's VERIFIED rows. Each one reaches only unincorporated land, and the county lodging row leaves out Cortez, so none overlaps these rows. The county septic row also reaches municipalities and is left alone.
- The rows the reused wording came from.
- Today's Gunnison, Fort Morgan, Aspen and Grand County round-1 reports.
- The saved corpus `~/local-corpus-build/CO/cortez/`.
- The saved 2026 C.R.S., read whole:
  - 13-10-103 and 13-10-113;
  - 31-15-401(1);
  - 31-35-614 to 617;
  - 38-12-103(1), 38-12-503, 38-12-505(1) and 38-12-510;
  - 12-115-116 and 12-155-118;
  - 29-35-402 (definitions) and 29-35-403(1) to (3);
  - 39-26-102(11) and 39-26-704(3).

I read these scanned documents whole on their page images:
- Ordinance No. 1243 (pages 1 to 3);
- Ordinance No. 1109 (2 pages);
- Ordinance No. 1013 (2 pages);
- chapter 21A, page 1, with the rest from the OCR text checked against it;
- the gas chapter, pages 2 and 4.

The page images were rendered to scratch and deleted. Nothing was fetched from the web, and status and last_checked were not touched.

## Counts
- **Rows checked:** 9. Every row is LANDLORD_EDUCATION, NEEDS_REVIEW and inactive, with relation ADDS, jurisdiction 0817375 and 20 fields. The clauses file is LF only.
- **Parents:** all 9 exist and are VERIFIED, active, tagged CO, with matching topic keys.
- **Citation lines checked:** 62 (44 READ, 18 LEAD). All have 10 fields, CRLF, NEEDS_REVIEW and 2026-12-10.
- **Fetch dates in the citation notes:** every one matches `fetch-log.tsv`. Fetches on or after 00:00Z are noted as 2026-12-11, and the rest as 2026-12-10.
- **Findings:** **2 serious and 20 minor.**
- **Fixes:** 32 field edits in 8 rows, 2 citation-line edits and 1 inserted citation line. The edited fields are bodies, notes and 2 titles. The pet row is unchanged.
  - Script: `/tmp/claude-1000/s/073765674145/scratchpad/cz2/tools/apply-cortez-r1.py`.
  - I tested it on a scratch copy of the two CSV files, with `places-CO.csv`, `topics-CO.csv` and `subjects-CO.csv` alongside. There:
    - `check-local.py` gave OK;
    - the 8 rows and 2 citation lines were the only records changed, plus the 1 inserted line;
    - the clauses file stayed LF, and the citations file stayed CRLF, one line longer;
    - a second run refused.
  - A dry run against the live files applies cleanly.
- **Hashes:**
  - All 147 `raw/` files match `SOURCES.txt`, and no raw file is unlisted.
  - All 335 `MANIFEST.sha256` lines pass.
  - None of the 7 files listed in `derived/deleted-large-files.sha256` is still present, and each has a `txt/` copy.
- **Quotes:** `cz2/tools/qc.py` (`python3 -I`) checks double-quoted passages of 12 or more characters. It compares lowercase alphanumerics against `txt/`, `derived/ocr/` and C.R.S. titles 12, 13, 29, 31, 38 and 39.
  - Before the fixes, 68 passages were found and 1 was missing. The miss is the gas chapter's 13-9 sentence: the OCR text reads "ter-titory" as "tertitory". I read the sentence on the page image and it is exact.
  - After the fixes (scratch copy), there are 72 passages and the same 1 OCR miss. Both halves of the extended 13-9 quote are found as separate needles and on the image.
- **Planted near-miss negatives:**
  - Absent: "third day", "12:00 noon of the third day" and "owner-occupied at all times".
  - Found only in files no row cites for that point: "9:00 a.m." (court and inspection pages) and "8 inches" (Land Use Code, fire page).
  - "within ninety days of receiving" is found only in the C.R.S., which is right: the code says "ninety days of the receipt of the notice".
  - True positives: "at the time of application for the ADU permit" (No. 1349), "specifically applicable to remedying safety issues" (Land Use Code 1.06.1.D.3), "should be designated for snow storage" (snow handout) and "eligible retail purchases" (Taxes page).
- **Figures read against the source:** all match unless a finding below says otherwise.
  - **Heat and weeds:** heat season "1 October – 31 May" and weeds "6 inches".
  - **Snow:**
    - "12:00 noon of the second day";
    - 24 hours more for city or state plowing;
    - up to $25.00;
    - thirty days;
    - $500 or 180 days.
  - **Refuse:**
    - $29.75 per polycart, and per occupied unit a month;
    - $14.88 for a second or third cart;
    - $25 call-back fee;
    - $150 alley cleanup;
    - $50 bear cart;
    - dumpsters from $32.25 a yard.
  - **Water rates:**
    - $33.40 base, plus $4.12 per 1,000 gallons over 1,000;
    - master meter $31.75, then $3.03 and $3.95 per 1,000 gallons, with 36,000 gallons the break;
    - 50 percent more for new out-of-city users;
    - $38 service fee;
    - $63 reconnect fee;
    - $35 new lawn fee;
    - $60, $60 and $160 for cross-connection inspection, re-inspection and non-compliance tests.
  - **Watering:** 10:00 a.m. to 5:00 p.m., May 15 to September 15, a warning first, shut-off on a second offense, and permits of 21 and 15 days.
  - **Contractors:**
    - $25 licenses;
    - permits from $75 up to $500;
    - $150 roof permit up to 5,000 sq ft;
    - $100 fence and deck permits;
    - $250 stop-work fee.
  - **Pets:** licenses $10 and $25; dog reclaim fees $70, $80, $100 and $120; cat reclaim fees $40 and $50; boarding $20 a day.
  - **Land Use Code fines:** $100, $200 and $300, with 30 days to comply.
  - **Taxes:** 2%, 6%, 3.85%, 2.90%, 0.40% and 0.54%; holiday October 18 to December 31, 2026.
- **Ordinance and document dates, all read on the signed pages:**

| Document | First reading | Final reading |
|---|---|---|
| No. 1243 | February 27, 2018 | March 13, 2018 |
| No. 1109 | March 11, 2008 | March 25, 2008 |
| No. 1013 | April 13, 2004 | April 27, 2004 |
| No. 1187 | April 22, 2014 | May 13, 2014 |
| No. 1353 | January 13, 2026 | January 27, 2026 |
| No. 1349 | November 12, 2025 | adopted November 25, 2025 |
| No. 1374 | August 25, 2026 | September 8, 2026 (effective 30 days after publication) |
| No. 1375 | July 28, 2026 | August 11, 2026 |

The City Manager's report is dated November 10, 2026. The flyer is printed "2022". The chapter 21A footers print "Supp. No. 14, 12-17" and "Supp. No. 18, 12-17", and the gas chapter footers print "Cortez 11-91".
- **Penalty paragraph and its sources:**
  - **Home rule:** No. 1353's ballot questions name the "Home Rule Charter of the City of Cortez", and No. 1375 recites "a Colorado home rule municipality".
  - **Charter text:** Charter article VI, sections 1 and 3, as No. 1353's Exhibit A prints them, carry no [Deleted]/[Added] marks; the only marks are on the deleted history notes. So the "fine or imprisonment or both, as established by ordinance" quote is current text, not proposed text.
  - **Charter date:** the October 22, 1957 date comes from the undated City Charter & Codes page. It is attributed, and no clerk's certificate is on the site. The prefatory statement gives only the convention's election, June 25, 1957.
  - **State limits:** 13-10-113(1) and (1.5), and 13-10-103, are stated correctly. 13-10-103 lists (1.5), not (1), among the limits a home rule city can't supersede.
- **31-15-401(1)(c):** the sentence matches the statute.
- **Reused wording:**
  - The habitability paragraph is byte-for-byte that of `edu-building-maintenance-fort-morgan` (VERIFIED). I read it against 38-12-503 whole, and it holds.
  - The state electrical and plumbing paragraph matches `edu-contractor-license-evans` (VERIFIED). The 38-12-503(6) paragraph also matches, less the Evans FAQ sentence.
  - The subletting paragraph matches `edu-short-term-rental-montezuma-county` with "county's" changed to "city's".
  - The ordinary-leases bullet differs from `edu-lodging-tax-montezuma-county` only in its last sentence, which is adapted to the city's taxes.
  - The utility course is `edu-utility-billing-fort-morgan`'s, less the application clause.
  - The 38-12-510(1) sentence uses the VERIFIED Northglenn form.
- **ADDS only:** no row contradicts a state sentence that states silence. No proposed flags.
- **Recycling mandate:** none. I searched every recycling hit (32 files, OCR text included) for a mandate. Recycling is voluntary ("If you want to recycle, let us know"), so no flag is needed on `edu-no-recycling-notice-rule-co`.

## Serious findings
**S1. Short-term rentals: the ADU owner-occupancy rule is left out.**
- The row quotes section 3.06.3.B.2.a.iv (ADU rentals over 30 days, one family) "among the code's other ADU standards". It drops the standard in the same list that matters most to a landlord: "Either the single-family dwelling or the ADU must be occupied by the property owner" (3.06.3.B.2.a.i).
- Ordinance No. 1349's change list says the council added that this is "at the time of application for the ADU permit".
- The drafter left it out because state law limits owner-occupancy rules in a "subject jurisdiction". But 29-35-403(2)(b)(I) lets even a subject jurisdiction require the owner to show residence on the parcel when applying to build or convert an ADU, so the amended rule stands either way. The only exception is an ADU built together with a new primary dwelling.
- **Fix:**
  - State the rule and the 1349 change, with the state-law limit (29-35-402(21)(a), 29-35-403(2)(b)) and a course that holds either way: live in the house or the ADU when applying.
  - Update the notes and the 29-35 citation line.

**S2. Contractors: the gas chapter's owner-liability sentence is cut.**
- Section 13-9 continues, after the quoted sentence: "The mere fact that such work has been done will be considered sufficient to hold and render such property owner amenable to this rule." I read this on the page image.
- That is who is liable: the owner answers for unpermitted gas piping work on the property, whoever did it, a tenant included.
- **Fix:** extend the quote and say so in plain words.

## Minor findings
**Property maintenance code**
- **m1.** "repealed the earlier adoption, Ordinance No. 1137 (2010)" implies No. 1137 adopted a property maintenance code. Section 3 of No. 1243 gives its title as the 2009 International Fire Code, International Building Code "and Related Codes". Fix: describe it by that title.

**Weeds**
- **m2.** The title "Weeds Over 6 Inches" is wider than the source. No. 1243 only inserts "6 inches" into 302.4, whose base text is unread. Fix: "a 6-Inch Weeds Height".
- **m3.** The brochure's "maintaining from their property line to the middle of the alleyway. (This include drainage in alleys.)" is dropped. Fix: added.
- **m4.** The penalty paragraph says 17-16A "sets the penalty", but the weeds rule's own chapter 12 (12-9A) is unread. Fix: "penalty sections"; No. 1243 names 17-16A for the property maintenance code.

**Snow**
- **m5.** "Downtown, the ordinance puts the duty on owner, tenant and occupant alike". 24-20(a) reaches only "any commercial premise" in the area. Fix: narrowed. "the lien falls on your property" is also made "the city's cost becomes a lien".
- **m6.** The handout says a parking space "should be designated" for snow storage, not "set aside" as a rule. Fix: the handout's word kept.
- **m7.** The Sidewalks page and FAQ give "whether the lot has a business on it, or is vacant" right after the downtown paragraph, so it may mean only downtown lots. The row reads it as citywide. Fix: say it may mean only downtown lots. The row's course still treats it as the city's expectation.

**Trash**
- **m8.** The flyer's fifty-pound limit is "per bag or can", phrased as a request, and the bundles are "tied together". The row's "each under fifty pounds" extends the limit to the bundles. Fix: follow the flyer.
- **m9.** The Unacceptable Waste page's first item, electronics, is dropped, and "building materials" narrows "Debris from construction or demolition". Fix: follow the page.
- **m10.** The lease advice on who sets up trash service leaves out the state floor. 38-12-505(1)(b)(IX) treats a home as uninhabitable if it substantially lacks adequate exterior receptacles "scheduled to be serviced and emptied". Fix: one sentence and a new citation line.

**Water**
- **m11.** Chapter 21A has three gaps:
  - 21A-1(b) runs the ninety days from "the receipt of the notice".
  - 21A-3(b) (unprotected cross-connections, or a defective, removed or bypassed assembly) is dropped, and so is 21A-3(c)'s "or the safety of the water system".
  - 21A-2(a)'s right of entry by appointment, "a condition of water service", is missing, though it bears on an occupied rental.

  Fix: all restored.
- **m12.** Ordinance No. 1013 has two gaps:
  - It is titled "Establishing Water Use Restrictions Due to Severe Drought Conditions".
  - Its II.D requires the new lawn permit to be displayed in the front lawn.

  The Water Conservation page names the Drought Management and Mitigation Plan (Resolution No. 12, Series 2023), with five drought stages. Fix: permit display added, and one sentence that stricter limits may apply in a drought, attributed to the page.

**Contractors**
- **m13.** "Cortez doesn't license general contractors" and the title's "No General Contractor License" are stated as rules. They rest on the undated Business Licenses page's list. The title's "State-Licensed Plumbers and Electricians on a Rental" is also wider than the state exemptions the body gives. Fix: attribute the sentence to the page, and retitle.
- **m14.** 13-4's license duty covers house piping "within the service area of the city natural gas system". Fix: limit kept.
- **m15.** 13-3(d) is missing. It lets the gas inspector give the owner or agent written notice of defects and have the gas turned off until they are repaired, which is a shut-off at a tenant's home. Fix: one sentence added.
- **m16.** "The city's adopted codes now include the 2009 International Fuel Gas Code" rests on the undated Adopted Codes page. That page still lists the 2009 plumbing and fire codes, although the 2018 ordinances' titles (Nos. 1242 and 1247, OCR only) name 2015 editions. Fix: "undated Adopted Codes page lists".
- **m17.** The deck fee is for a "Residential Deck ... over 30" high, no roof". Fix: condition kept.

**Short-term rentals**
- **m18.** The cautious course says "none in an ADU", but the code allows ADU rentals "greater than thirty (30) days". Fix: "or an ADU stay of 30 days or less".
- **m19.** 1.06.1.D.3's remedy, where the owner corrects or the city corrects and charges, with a lien, is "specifically applicable to remedying safety issues". Fix: limit kept.

**Lodging tax**
- **m20.** The Taxes page says city sales tax "should not be charged on eligible retail purchases" during the holiday. The row says the tax is "suspended to 0 percent" generally. Fix: the page's words added.

## The drafter's questions
1. **Penalties with no court-of-record finding.** Giving both 13-10-113 limits is right, and it is the VERIFIED Evans and Glenwood Springs form. Charter article VI, section 1's "in like manner as a court of record may do" covers contempt and judgments only, and doesn't settle it. Article VI, sections 1 to 3 are unchanged by No. 1353.
   - **Snow penalty:** keep No. 1109's $500 and 180 days, stated "as enacted in 2008". The handout still prints them. The row already says 17-16A may also apply, and the not-of-record limit can't be superseded.
2. **Snow outside downtown.** The row doesn't say clearing is the landlord's duty there. It says the pages are the city's expectation, and "treat the clearing as your duty too" was only in the downtown sentence. That sentence is now narrowed to commercial premises (m5), and the page-context caveat is added (m7). The course holds.
3. **The 1991 gas chapter.** "As printed in 1991", with a check, is enough under the closing test: it is code printed whole with a printed date (footers "Cortez 11-91"). Two things change:
   - its owner-liability sentence and 13-3(d) were missing (S2, m15);
   - the stale Adopted Codes page shouldn't be called current (m16).
4. **Short-term rental caveat and course.** The caveat is strong enough. No. 1349's change list and No. 1374's title both name the use table, and neither redline is posted. The course is right once the ADU wording follows the code's "greater than thirty (30) days" (m18) and the owner-occupancy rule is stated (S1).
5. **"Appears to have failed".** This is enough. It is the dated report's words, attributed, with "check the city's current rate before charging for a stay from January 1, 2027". Recheck the certified result on the next pass.
6. **Wrong exceptions, "may" and "must" flips, or page advice stated as rules.** Found in m6, m8, m13 and m16. No exception is attached to the wrong item.

## Statutes and specific checks
- **38-12-503 whole:** the property maintenance row's habitability paragraph holds. It covers notice from a governmental entity, the 24 and 72 hours, the comparable unit or hotel room, the 7- and 14-day presumption with its rebuttals, and continuing the work.
- **38-12-510(1):** the water row uses the statute's own phrase ("willful termination of utilities"), as the VERIFIED Northglenn row does.
- **31-35-614 to 617:** they only add powers. No Cortez row relies on them: sewer belongs to the Cortez Sanitation District, a separate entity, and the row says so.
- **Tax rows:** the lodging row names the city lodger's tax, the city sales tax, the state tax and both district taxes. The 30-day exemption carries its 39-26-102(11) definition and 39-26-704(3)(b)'s "expressly subjects" exception.
- **Owner exemptions in contractor rules:** the city's are stated only as the FAQ and application say them. The state exemptions are 12-115-116(2), (4) and 12-155-118(2), (6), which I read.

## Closing test (after this round's fixes)
"Could close" below means every rule in the row rests on a dated, signed city ordinance or rate sheet, a code printing or handout with a printed date, or statutes read whole. Undated pages are only attributed, with a course. The rows still need rounds 2 and 3 (at most), the rule 80 reads and the spot-check.

| Row | Could close after round 1? | Rests on / waits on |
|---|---|---|
| `edu-property-maintenance-code-cortez` | Yes | No. 1243 (signed) and 38-12-503. Recommended before closing: the 2018 to 2020 ordinance lists (DocumentCenter/View/2266 to 2268, on the city's site), to confirm no later IPMC adoption. |
| `edu-weeds-cortez` | No | The owner and alley duties rest on the undated Noxious Weeds page and brochure. Waits on chapter 12 (12-9A) on Municode (needs-taylor item 64). |
| `edu-sidewalk-snow-cortez` | Yes | No. 1109 (signed); pages attributed. The current 24-20 text stays a lead for item 64. |
| `edu-trash-service-cortez` | Yes | Rate sheet "Effective January 1, 2026", the July 1, 2026 schedule, the flyer printed "2022", No. 1187 (signed) and 38-12-505; pages attributed. |
| `edu-water-service-cortez` | Yes | 2026 rate sheet, No. 1013 (signed), chapter 21A printed whole (footers 12-17) and the statutes. The account, deposit and lien rules are stated as unread. |
| `edu-contractor-licensing-cortez` | Yes | Fee schedule; gas chapter printed whole ("Cortez 11-91"), stated as printed with a check; the FAQ, the application and the Business Licenses page attributed (m13); statutes. |
| `edu-pet-licenses-cortez` | No | "must be licensed" rests on the undated Pet Licensing page; the dated schedule shows only the fees. Waits on the animal chapter (item 64). |
| `edu-short-term-rental-cortez` | No | The Land Use Code copy (cover "1/17/2025") predates the adopted text of March 11, 2025 and Nos. 1349 and 1374, which have no posted redlines. Waits on the current Land Use Code (item 64, or a current copy on the city's site). |
| `edu-lodging-tax-cortez` | Yes | No. 1375 (signed), the dated November 10, 2026 report, the Taxes page's dated August 5, 2026 release and the statutes. The certified November 3 result is a next-pass recheck. |

## Last-edited passages for the rule 80 read
Read each one against the source named.
- **short-term-rental:**
  - the ADU bullet: 3.06.3.B.2.a.i and iv in `txt/dc-4994.txt`, No. 1349 in `txt/dc-5642.txt`, and 29-35-402(21)(a) and 29-35-403(2)(b);
  - the cautious-course sentence;
  - the 1.06.1.D clause (`dc-4994` 1.06.1.D.3);
  - the notes;
  - the 29-35 citation line.
- **contractor-licensing:**
  - the title;
  - the first sentence;
  - the 13-4 clause;
  - the 13-9 quote, the 13-3(d) sentence and the Adopted Codes sentence (`raw/dc-271`, pages 2 and 4, on the images);
  - the deck fee (`txt/dc-6462.txt`);
  - the notes;
  - the chapter 13 citation line.
- **property-maintenance-code:** the No. 1137 clause (`raw/dc-1133` page 2) and the notes.
- **weeds:** the title, the brochure sentence (`txt/dc-5408.txt`), the penalty sentence and the notes.
- **sidewalk-snow:**
  - the handout sentence (`txt/dc-107.txt`);
  - the page-context sentence (`txt/pg-239-Sidewalks.txt`, `txt/pg-299-FAQs.txt`);
  - the commercial-premise sentence (`raw/dc-759` page 1);
  - the notes.
- **trash-service:**
  - the yard debris sentence (`txt/dc-814.txt`);
  - the landfill list (`txt/pg-226-Unacceptable-Waste.txt`);
  - the 38-12-505(1)(b)(IX) sentence;
  - the notes;
  - the new citation line.
- **water-service:**
  - the 21A-1(b) clause, and the 21A-3 and 21A-2 sentences (`raw/dc-1978` pages 1 and 2);
  - the permit display clause and the drought sentence (`raw/dc-100`; `txt/pg-236-Water-Conservation.txt`);
  - the notes.
- **lodging-tax:** the holiday clause (`txt/pg-131-Taxes.txt`) and the notes.

## Apply script
`python3 -I /tmp/claude-1000/s/073765674145/scratchpad/cz2/tools/apply-cortez-r1.py [--dry-run] [--root REPO_ROOT]`

The root defaults to the live repo. The script:
- edits only the named fields of the named `-cortez` rows and the two named citation lines, and inserts one citation line after the No. 1187 line;
- refuses any old text not found exactly once, any record that doesn't round-trip byte for byte, any edit to status or last_checked, and any unrecognized argument;
- keeps the clauses file LF and the citations file CRLF.
