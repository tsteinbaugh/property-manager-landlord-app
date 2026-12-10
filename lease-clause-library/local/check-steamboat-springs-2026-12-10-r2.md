# [Local law] Steamboat Springs city (GEOID 0873825, Routt County, home rule): independent check, round 2 (2026-12-10)

Checker: a fresh Claude Code agent, read-only on the repo apart from this report. Read from the saved corpus (`~/local-corpus-build/CO/steamboat-springs/`, HTML text from `txt/`, hashes spot-checked through zcat), the saved 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`, titles 13, 29, 31, 38), the DR 1003 transcript, the joined library (`library.py join`, scratch copy deleted afterwards), `docs/local-law.md`, the Steamboat Springs log section, round 1's report, and the round 3 reports for Cañon City, Evans, Sterling and Teller County. Nothing was fetched from the web. Status and last_checked are not touched.

## Counts
- **Rows checked:** 10 (all `-steamboat-springs` rows), with round 1's edits as applied. **Citation lines checked:** 80 (round 1's inserted line included); all carry content_type LANDLORD_EDUCATION, as m14 asked.
- **Findings:** **1 serious, 5 minor.** This round is **not clean**: s1 changes what the bear trash row tells a landlord of a building of three or more units.
- **Fixes:** 19 field edits in 10 rows (2 titles, 5 bodies, 10 notes sentences plus 1 notes correction), 2 citation-line edits, 5 inserted citation lines. Script: `/tmp/claude-1000/s/073765674145/scratchpad/ss2/tools/apply-steamboat-springs-r2.py`.
- **Hashes:** the raw files this round relied on that round 1 didn't (1298, 1426, 1428, doc 42221) and four others (42496, 42231, 42213, 1360) match `SOURCES.txt` through zcat.
- **Quotes:** my own `qc2.py` (`python3 -I`; lowercase alphanumerics against `txt/` and the C.R.S. text, quotes split at ellipses).
  - Before the fixes: all 62 double-quoted passages of 12 characters or more in titles and bodies found. After the fixes (scratch copy): all 64 found.
  - Planted near-miss negatives, all absent: "maximum of 3 occurrences"; "less than 31 consecutive days"; "within forty-eight hours after written notification"; "no earlier than 5:00AM"; "the first ten feet from the outside edge"; "800 square feet of net floor area"; "February 13, 2008"; "Long-term rentals are prohibited"; "one occupant per 200 square feet"; "Even Monday and Thursday"; "except on Tuesdays"; "4-B"; "10% of the tax or $25.00"; "November 8, 2021".
  - Planted positives, all found where expected: the SCRA sentence (doc 42496); "abandoned or discontinued for any period of 12 consecutive months" (1328); the Ordinance 3015 renewal sentence (doc 42320); the 12-571(d) exemption sentence (1360); "Unless granted an exemption per section 12-571(d)" (1364); "is damaged, allowing access to wildlife" (FAQ); "Sec. 15-6, Paragraph 7" (164); "within thirty (30) minutes" (doc 41836); "February 13, 2009" (CDC); "Outdoor watering schedule is mandatory year-round" (251); "This information is not binding on the City of Steamboat Springs" (doc 40615).

## Round 1's edits, checked fresh
Every one is as applied and right, except where a finding below says otherwise.
- **Zone A exemption** (1360 lines 35-44): City Manager; a group in a Zone A development; on-site 24-hour desk, monitored 24-hour line, staff within one hour; LNC registrations, former VHR permits and home exchanges not exempt. "Unless granted an exemption per section 12-571(d)" is on 1364 and the body carries it.
- **Long-term lease and eligibility:** the LNC definition (multiple-family unit in Zone B or C, lawful STR use in the 12 months before June 15, 2022) and the 12-consecutive-month termination "regardless of any intent to resume" match 1328; Ordinance 3015 (August 5, 2025; 12-576; a 12-574(f) lottery or waiting-list Zone B license "may only be renewed if a short-term rental use occurred within the prior license period") matches doc 42320 lines 49-55. The "So a long-term lease ... can end its short-term rental eligibility" sentence follows from both.
- **Lodging title:** matches the handout's "sales and/or accommodations tax" list; the non-binding note and the STR-tax sentence are right.
- **Deed-restricted:** the title, "forms ... (which differ in their resale terms, not in these)", the SCRA and roommate clauses (doc 42496 lines 143-154), Guidelines 7.3 (doc 42213 lines 508-512: "may require disgorgement of any rents, fees, or other consideration received in connection with an unauthorized short-term rental or other illegal leasing"), and the door notice (doc 42231 5.A: "Notice to occupants may be provided by posting notice on the door") all match.
- **Table 300-2:** the Secondary Unit line is in the Accessory to Residential Uses block (L-P in most columns, one C), and 300.D.2.a says L-P uses not meeting their standards are reviewed as conditional uses. Right.
- **Ordinance 3044:** both rows now describe the listing as undated. Item 15 and item 21 are quoted correctly (doc 42576 lines 735-739, 843-861). But see m4 and m5.
- **Bear trash 72 hours:** "If a bear resistant dumpster or enclosure is damaged, allowing access to wildlife, repairs must be made within seventy-two hours after written notification by the City to the person in charge of the property." Right; the warning sentence is on the Trash Containers page.
- **"15-6, paragraph 7":** right (164 page, twice).
- **Parking title:** right ("There is no parking in any alley" has no season). But see m2 for the body.
- **Watering title and 2020 ordinance:** the 2020 sentence is exact. One correction to round 1's reasoning, with no fix needed: on the Water Conservation page "Outdoor watering schedule is mandatory year-round" is an item in the "Stage 2 Drought Restrictions In Effect / What It Means to You" list. The body places it in its Stage 2 bullet, and "Plus Any Drought Restrictions in Effect" is right either way.
- **Fire row:** "The city's pages don't say" and the 201 URL are right.
- **content_type:** all 80 lines LANDLORD_EDUCATION.

## Serious findings

**s1. Bear trash row (`recycling-notice`): the city's recycling mandate for buildings of three or more units is missing, and the notes say the opposite.**
- The row's topic is `recycling-notice`. Its notes say: "Chapter 19 also carries the commercial recycling mandate (Ord. 2958), whose reach to rental housing isn't stated on the pages read, so it is left to a lead." The log's "Considered, no row" says the same.
- The Recycling Waiver Application page (`txt/1426__Recycling-Waiver-Application.txt`) states the reach: "Commercial waste customers are any triplexes or larger residential units and any non-residential customer including but not limited to stores, hotels, ... receiving curbside waste collection services." "What do I (a property manager/owner/HOA) need to do? Provide appropriate recycling capacity (at least 50% of trash) on your property. OR Complete the Recycling Waiver Application". It names "the minimum recycling capacity defined in subsection 19-29(a)(1)", a two-year waiver, and the $260 fee.
- The Recycling page (`txt/1298__Recycling.txt`): the mandate "required compliance by July 31, 2024, with fines beginning in March 2025 and states that recycling capacity shall be equal to at least 50 percent of trash service capacity when container size, number and collection frequency are considered."
- Ordinance No. 2958 is the Recycling Modification Plan process (1427), not the mandate. The mandate is Ordinance 2899 (1426).
- Also relevant: CDC section 408 (Version 7, printed whole): refuse management standards "shall apply to all land use and development in all zone districts", single-family and two-family residential principal uses are exempt, and "All refuse containers and dumpsters shall be screened on at least three sides", at least six feet high. The Refuse Screening page (1428) says the same for recycling containers.
- Why serious: a landlord of a triplex or larger reads this row and learns nothing of a rule with fines in force since March 2025 that falls on the owner or manager.
- Fix: a "Recycling in buildings of three or more units" bullet (mandate, 50 percent, dates, waiver, 19-29(a)(1) named as the page names it, the 408 screening rule); "(and, in a building of three or more units, the recycling capacity)" in the course; the title extended ("; a Building of Three or More Units With Curbside Pickup Must Also Have Recycling"); notes call (4) replaced; four READ citation lines (1298, 1426, 1428, CDC 408) and the ch. 19 LEAD line extended to 19-29(a)(1).

## Minor findings

**m1. Bear trash row: Ordinance 2899 misdated.** The body said Ordinance 2899 amended chapter 19 "in effect since May 10, 2020". The Recycling Waiver Application page says "City Council adopted Ordinance 2899 in March 2023". The FAQ's May 10, 2020 date is for the bear provision: "This provision went into effect on May 10, 2020." The duties stated don't change. Fix: the bear rules took effect May 10, 2020 (FAQ); Ordinance 2899, adopted in March 2023, amended chapter 19 (Trash Containers page; Recycling Waiver Application page).

**m2. Winter parking row: the parking clause sentence overstates the clause.** The body says "the library's parking clause lets you say where and how many vehicles may be parked at the property". The parent `parking-vehicle-rules` sets neither; the Colorado `parking` clause says "Tenant may park only in the area(s) designated by Landlord", and no clause sets a number of vehicles. Fix: "the library's parking clause has the tenant park only in the areas you designate."

**m3. Deed-restricted row: renewals and lease changes need approval too.** The FAQ's "Reporting Changes" list: "New lease, renewal, lessee change, or material lease modification (these require advance YVHA approval)." The city's Buyer, Owner Walkthrough (doc 42221): "Maximum fixed lease term is 24 months but may renew." The body gave approval only "before the tenant moves in". A renewal is a routine landlord event (and an app feature). Fix: "(which may be renewed, the city's Buyer and Owner Walkthrough says) ... says a new lease, a renewal, a change of tenant or a material change to the lease needs advance YVHA approval"; a READ line for doc 42221; the FAQ line's note extended. Form G's "may not rent or lease all or any portion ... without the prior written approval" already carries the approval rule, so this rests on a form as well as the FAQ.

**m4. Secondary unit row: Ordinance 3044's narrower rule stated as the rule.** The body said a secondary unit "may not be accessory to a manufactured home in a manufactured home park", attributing only the added words to 3044. Version 7 (306.D.3) says "A secondary unit shall not be accessory to a manufactured home" (any). If 3044 is not in force, the body is wrong for a manufactured home on its own lot. Fix: state Version 7's rule, and 3044's limit to a manufactured home "in a Manufactured Home Park" as the undated listing's. This also takes the row's last rule off the undated listing (closing question below).

**m5. Household row: the title states 3044's definition as the rule.** "Any Number of Related People, or of Unrelated People in a Home That Meets Health and Safety Codes, May Live Together as One Family" is item 21's definition; "as One Family" holds only if 3044 is in force. The substance is carried by C.R.S. 29-20-111(3) either way. Fix: "How Many People Live Together Can't Be Limited by Whether They Are Related; Building, Fire and Health Codes Still Apply". No "only": 29-20-111(3)(b) also allows affordable housing program limits, which the body points to through the deed-restricted entry.

## Full pass over the 10 rows (no other findings)
- **Exceptions kept:** the hosted ("residing and present") and temporary ("not present"; 2 occurrences, 30 days; proof of primary residence) definitions; the reissuance list on sale; LNC "regardless of any intent"; 12-543's exemption clause; the 30-day definition; the handout's non-binding note; three years then approval; form G's "except as otherwise provided" (kept as "except as the form provides"); 5.A's reasonable cause; 7.A's "after having failed to timely cure"; the yard-waste and recyclables exception; "allowing access to wildlife"; the watering exceptions and "with the exception of Wednesdays"; the fire ring's 15 feet and "not on combustible materials"; 403(2)(b)'s application exception.
- **No unsupported "only" or "allows":** "may be renewed only if" (3015) and "Recreation burns are only allowed" are the sources' own. "Hosted and temporary short-term rentals are allowed in every zone" is 1361 and CDC 238.D.
- **Research wording:** none in titles or bodies.
- **Titles:** none names a jurisdiction or says "(Optional)". After m5 and s1 none is wider than its source. The STR title ("Needs a City License") doesn't mention the Zone A group exemption, which a single landlord can't use (24-hour desk and staff); acceptable.
- **Advice not stated as rule:** the trash FAQ's "Your lease may have specific provisions ..." is still out; the Water Conservation tips (other than the midnight sentence, quoted with its own "is not allowed") are not stated as rules; the STR pages' HOA note is not used; the snow brochure (doc 17682, undated) adds "ice" but isn't used, which is fine.
- **Penalty paragraphs (STR, secondary unit, bear trash, snow):** identical, and right against 13-10-113(1)(a), (b) and 13-10-103 read whole (the only exception relevant here is 13-10-113(1.5)). "Is a court of record" is the Municipal Court page's, attributed, the same assumption VERIFIED rows make elsewhere; no city figure is stated. Rows without a penalty paragraph (lodging, deed-restricted, household, parking, watering, fire) say why in the notes.
- **Statutes read whole:** 38-12-301 (the deed row's (1) to (3) and (5) sentences exact in substance); 29-20-111 (all four subsections); 29-35-402(21) and 29-35-403 (the owner-occupancy bar and its (2)(b)(I), (II) exceptions; (3)(g)); 31-15-401(1)(c); 38-12-505(1)(b)(IX); 13-10-103; 13-10-113.
- **Clause sentences:** subletting (`no-sublet-assign`, Airbnb and VRBO), snow (`snow-removal`, "areas of the property Tenant uses for walking, parking and access", shared areas excluded) and landscaping (`landscaping-irrigation`, "If Landlord has set an irrigation schedule, Tenant will not modify it") match the clauses. Parking: m2.
- **Later CDC amendments:** Ordinances 3053 (PL20260037, Community Plan and Expedited Housing) and 3055 in the combined file don't touch 306.D.3, 301.B or the family definition. PL20260237 (child care) isn't relevant.

## The closing question
**The test:** a row closes only when every rule in it rests on code printed whole in a dated city document, the city's own dated ordinance, form, handout or minutes, or statutes read whole. A page's or FAQ's summary of unread code, or an undated "Adopted" listing, doesn't close a row.

**`edu-household-occupancy-steamboat-springs`: yes, once m5 is applied and the rule 80 read matches.**
- 301.B "Household living" and 802 "Dwelling unit": CDC Version 7, printed whole and dated by its own amendment history (doc 40450: "CDC Version 26-7: May 2025"; last ordinance 3001, 03-18-2025).
- The 3044 sentence and its two-item definition: the combined amendments file and the CDC page's undated listing, and the row says so ("no adoption or effective date is shown"). It is description, not a rule the row relies on.
- The old definition: Version 7, 802, stated whole.
- The rule ("whichever definition is on the books, go by the new one ... no city cap on unrelated adults as such, but the home must meet the building, fire and health codes"): C.R.S. 29-20-111(3), (4), read whole. It holds whichever definition is in force.
- After m5, the title rests on 29-20-111(3) too. Before m5, the title was the one statement resting on 3044 alone.
- Residual: 3044's adoption date.

**`edu-secondary-unit-steamboat-springs`: yes, once m4 is applied and the rule 80 read matches.**
- The definition, the TND clause, the manufactured home bar, and standards a to g (650 sq ft, one per lot, location, access and consent, single-family look, "The use of secondary units as short-term rentals is prohibited. Long-term rentals are permitted.", the certificates and February 13, 2009): Version 7, 306.D.3, printed whole.
- L-P and conditional use review: Version 7, Table 300-2 and 300.D.2.
- The 3044 wording: after m4, attributed as the undated listing's and carrying no rule alone. Before m4, the manufactured home rule rested on it.
- "306.D.3 sets no rule that the owner live in either home": Version 7, read whole.
- The state ADU paragraph: 29-35-402(21) and 29-35-403 read whole; the STR point rests on 403(3)(g), which holds whether or not the city is a subject jurisdiction.
- Penalties: Version 7, 101.A, C and H; 13-10-103 and 13-10-113 read whole; the Municipal Court page attributed for "court of record"; no city figure.
- Residual: 3044's date; section 1-15 and the charter unread; MPO status (holds either way).

**`edu-deed-restricted-homes-steamboat-springs`: yes, once m3 is applied and the rule 80 read matches.**
- The rules (three years of owner occupancy; leasing after that only to an approved qualified employee; a signed lease before occupancy; the rent cap quoted from G; the income-producing bar and the maximum term; the employer-owned outline; the STR bar; immediate cure; amounts paid to the city; $300 a day; inspection on reasonable cause, 8 to 5, 24 hours, door posting; annual certification): the city's resident-occupied and price-capped deed restriction forms (docs 42231, 42235), compared line by line in round 1.
- Guidelines 7.3: the Affordable Housing Guidelines (doc 42213).
- The forms and guidelines print no date inside. The city's own DocumentCenter file names date them "2026-02-17", and they are blank program forms, not code. The row describes them as the city's forms and tells the landlord that a given home's recorded restriction controls ("Read yours before you lease"), which doc 42213 1.6(a) also says. I accept the city's file-name date for forms the row only describes; it is the city's own dated document in the sense the test asks.
- The FAQ statements (the $150 supplement, the 24-month maximum, required lease provisions, roommates, roommate eligibility, SCRA, termination under Colorado law, and after m3 the approval list) are each attributed to the FAQ. The FAQ is the city's own program handout, dated by its content to 2026 (it announces the June 16, 2026 launch and "Fall 2026" pathways), as Evans' round 3 accepted for a content-dated city document. It summarizes the Administrative Procedures, which are not code and aren't posted. And the row quotes the FAQ's own "Where this FAQ and those documents differ, those documents control." The approval rule the FAQ items hang on is carried by form G ("all or any portion"). So no rule rests only on the FAQ, except the figures, which the row presents as the FAQ's description.
- The rent control paragraph: 38-12-301 read whole.
- Residual: the Administrative Procedures (not posted); each home's recorded restriction.

**The other seven: no.** Each waits on needs-taylor item 58 (Municode). What the code read must confirm:
- **Short-term rentals:** chapter 12, article IX: 12-542 (operating rules as the pages print them, including the one-hour response), 12-543 (camping, advertising, the exemption clause), 12-571 (the license requirement and (d)'s exemption), 12-574 (the Zone B and C eligibility routes, lottery, waiting list), 12-576 as Ordinance 3015 amended it (renewal only after STR use), the penalty sections; and CDC 103 (the LNC 12-month abandonment rule).
- **Lodging taxes:** chapter 22: the definitions (is a stay of 30 days or more outside the 9% STR tax?), the sales and accommodations tax exemptions, the license duty, due dates, penalty and interest, home exchanges.
- **Bear trash and recycling:** chapter 19: 19-101 to 19-105 (who is liable, the 6 a.m. and same-day rules, seven days, 72 hours, bird feeders), 19-29(a)(1) (the recycling mandate: who is a commercial waste customer, the 50 percent rule), Ordinance 2899's adoption date and the penalty schedule.
- **Sidewalk snow:** 20-5 and 15-6(7) (the same-day duty, who is liable, snow storage), and the penalty.
- **Winter parking:** the parking sections (seasonal hours, alleys, towing); none is named on the page.
- **Watering:** the 2020 watering ordinance (number and text, if codified) and the drought stage provisions; who is cited and the penalty.
- **Fire pits:** the 2021 International Fire Code adoption (Ordinance 2939) and its local amendments (recreational fires, permits, open burning in city limits), and whatever sets fire restriction stages.

## Log notes (not in the script)
- The Steamboat Springs section's "Considered, no row" entry ("the commercial recycling mandate (Ordinance 2958; reach to rental housing not stated)") should say it is in the bear trash row as of round 2 (Ordinance 2899; triplexes or larger per the Recycling Waiver Application page).
- Round 1's report gives "Outdoor watering schedule is mandatory year-round" as a reason the schedule stands apart from Stage 2. On the Water Conservation page it is inside the Stage 2 list. The row is right either way.
- Item 58's Municode list should add 19-29(a)(1).

## Rule 80: last-edited passages for Claude Code's read
- **Bear trash row:**
  - the new title clause;
  - the opening sentence (the dates), against the FAQ ("This provision went into effect on May 10, 2020") and `txt/1426__Recycling-Waiver-Application.txt` line 4;
  - the new recycling bullet, against `txt/1426__Recycling-Waiver-Application.txt` (lines 4-20), `txt/1298__Recycling.txt` (the "Solid Waste Code" paragraph), `txt/1428__Refuse-Screening.txt` and `txt/doc-40759.txt` lines 7388-7430 (408.B to 408.D.3);
  - the course clause;
  - notes call (4) and the round 2 sentence;
  - the four new citation lines and the extended ch. 19 LEAD line.
- **Winter parking row:** the parking clause sentence, against the library's `parking` clause.
- **Deed-restricted row:** the renewal and approval clause, against `txt/doc-42496.txt` (the "Reporting Changes" list) and `txt/doc-42221.txt` item 6; the new 42221 line; the FAQ line's note.
- **Secondary unit row:** the manufactured home sentence, against `txt/doc-40759.txt` line 6258ff (306.D.3) and `txt/doc-42576.txt` lines 735-739.
- **Household row:** the new title, against C.R.S. 29-20-111(3).
- **All 10 rows:** the "Check round 2" notes sentence.

## Apply script
`/tmp/claude-1000/s/073765674145/scratchpad/ss2/tools/apply-steamboat-springs-r2.py` (SHA-256 d228abf6055a5cf3fa09f3d264dea995f4b9f3a37b90e8cefd69d64645905c72)

- **Usage:** `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/ss2/tools/apply-steamboat-springs-r2.py [--dry-run] [--root REPO_ROOT]`. The default root is the live repo; `--root` is only for testing on a scratch tree. Any other argument is refused.
- **How it edits:**
  - Only title, bodyText and notes of the 10 named rows, by id (never status or last_checked).
  - Each record is re-serialized only after the unedited record round-trips byte for byte. Each old text must occur exactly once in its field, or it refuses and writes nothing.
  - Citation lines are found by exact prefix (exactly one match) and edited by exact text. Five lines are inserted: four after the bear row's Notice of Short-Term Rental Rules line, one after the deed row's FAQ line. It refuses if an inserted line already exists.
  - LF is kept in the clauses file (it refuses if a CR appears) and CRLF in the citations file.
- **Tested on a scratch tree** (the five CO local CSVs plus `check-local.py`):
  - a dry run, then a real run: 10 rows, 19 field edits, 16 cells changed, all in `-steamboat-springs` rows (title, bodyText, notes only);
  - row order and count unchanged (817 rows); every byte before the first Steamboat Springs record unchanged; no CR in the clauses file;
  - the citations file goes from 3,683 to 3,688 CRLF lines, with 9 diff lines (2 out, 7 in), all on Steamboat Springs lines; the file still ends in CRLF;
  - `check-local.py`: OK; the quote check after the fixes finds 64 of 64.
- **Refusals:** a second run refuses ("old text found 0 times") and writes nothing; `--bogus` is refused; a dry run against the live files passes.
