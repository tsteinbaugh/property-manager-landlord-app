# [Local law] Glenwood Springs city (GEOID 0830780, Garfield County, home rule): independent check, round 2 (2026-12-10)

Checker: a fresh Claude Code agent, read-only on the repo apart from this report. Read from the saved corpus (`~/local-corpus-build/CO/glenwood-springs/`: `raw/`, `txt/`, `SOURCES.txt`) and the saved 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`). Amended ordinance pages were read on page images (pdftoppm, scratch, deleted). Nothing was fetched from the web. Status and last_checked are not touched.

## Counts
- **Rows checked:** 10 (all `-glenwood-springs` rows; NEEDS_REVIEW, inactive, ADDS, 0830780).
- **Citation lines:** 111 (93 READ, 18 LEAD), all 10 fields, CRLF (3,800 CRLF in the file), NEEDS_REVIEW.
- **Findings:** **0 serious, 8 minor**, plus one correction to round 1's closing table (no row change).
- **Is the round clean?** **No.** Every finding is minor, but m1, m3 and m4 change what a row tells a landlord (an added removal duty; the leave request need not be "written"; a third way to meet employment area one). m5 and m6 remove research wording from landlord text. The rest are notes and citation lines.
- **Fixes:** 16 field edits in 10 rows (3 bodies, 10 notes) and 3 citation-line edits. No title changes. Script: `/tmp/claude-1000/s/073765674145/scratchpad/gs2/tools/apply-glenwood-springs-r2.py`.
- **Quotes:** every double-quoted passage of 6 or more characters in the 10 titles and bodies, paired per quote (65), compared as lowercase alphanumerics against `txt/` and C.R.S. titles 12, 13, 29, 31 and 38 (`gs2/tools/qc.py`, `python3 -I`): **65 found, 0 missing.**
  - Planted near-misses, 9 absent: 6:00 a.m. to 8:00 p.m. on the collection day; twenty-five nights; more than $100.00 in lodging taxes; twenty days to ask for a hearing; the room-area sentence reordered; organics for multifamily from May 1, 2028; deposits at 2 times rent; snow in twelve hours; multifamily at four units.
  - Three controls found: 1.5 times the monthly rent; multifamily from May 1, 2029; twenty-four hours for snow.

## Round 1's edits, checked fresh
**Trash row:**
- **(e) collection-day rule.** On the page image of Ordinance No. 1, Series of 2025 (raw/adid-3061.pdf, page 4), "non-wildlife-resistant" is struck in 100.010.090(e). The secure-location and recyclables sentences are struck too. Added: "After pick up, all containers must be removed from the curb, alley or public right-of-way on the same day", and a new (f) on storage in any public right of way; old (f) is relettered (g). Second reading March 6, 2025, "PASSED ... TO BE EFFECTIVE IMMEDIATELY". The row states the rule as amended. **Holds.**
- **2024-18 recycling paragraph.** Page image of ADID 3048, page 3:
  - who is bound: the residential occupant or owner, and the owner, manager or operator of any multi-family residence (also owners of vacant land and commercial or industrial establishments, which aren't landlord cases);
  - containers "and recyclables" of sufficient size and number, collected so lids stay closed and nothing overflows "their separate" containers;
  - recyclables are collected and hauled separately, only to a permitted recycling transfer facility or materials recovery facility (underlined).
  - Second reading October 3, 2024, effective ten days after second publication, signed (page 2 image).
  - **Holds.**
- **2026-15 organics paragraphs.** Page images of ADID 3179, pages 2 to 4:
  - definitions all double-underlined;
  - (a)(1) restaurants May 1, 2027; (a)(2) grocery, food processing and packing, convenience and general retail May 1, 2028;
  - (a)(3) "Dwelling, Multifamily residences as defined by 070.070.020 which are not serviced by the City's Pay-As-You-Throw waste program", May 1, 2029, with the responsible party's access duty;
  - (a)(4) proof, training, city training, inspection; (a)(5) containers without training is a violation; (a)(6) labels, "only an address" not enough.
  - Responsible Party: for a multifamily property with individually owned units, the property manager or housing authority.
  - Second reading July 16, 2026 (Mayor Pro Tem), effective ten days after second publication.
  - The multifamily definition (ADID 3043, page 23 image) is "A building or buildings located on a single lot including three (3) or more dwelling units", not single-family townhouses.
  - Dates, thresholds, responsible party and exceptions all **hold**. But see m1: the (a) lead-in is existing code text, not new.
- **New title.** "Carts Out Only 6 a.m. to 7 p.m. on Pickup Day; Enough Trash and Recycling Containers; Multifamily Buildings Off the City's Program Must Divert Organics From May 1, 2029" is no wider than the sources. **Holds.**

**Deed-restricted row:**
- **III.J.9 (listed for sale).** dc-9908 lines 1588-1601, identical in /8574. All four conditions hold:
  - "listed for sale and the owner must relocate to another area prior to completing the sale";
  - city approval;
  - "at the owner's cost as described in Part III Section H";
  - two years; a written request to the Administrator; tenants qualified per III.G; lease terms (listed for sale, showings with sufficient notice, termination after six months on sixty days' notice).
- **Leave request (III.H, lines 1401-1430).** The reasons, expected duration and intent to rent hold. But III.H doesn't say the request is written (m3).
- **Reporting (lines 515-527).** "shall annually provide a report and proof", items "may include". **Holds.**
- **Application (dc-10143).** Letter of qualification and employment areas: holds, but area one is incomplete (m4).
- **Rent-cap course.** The page's RO "no income or rental maximum" against II.D's "any deed-restricted unit" holds, and keeping within the cap works under either reading. The rental application also says "Income restrictions do not apply to Resident Occupied Units (RO)" (income only).
- **The three properties.** The page lists Residences On Grand and Mountain View Flats at 100 percent AMI. **Holds.**

**Short-term rental row:**
- **Cap and GID.** Page image of ADID 3040, page 6:
  - "eighteen (18)" struck, "fifteen (15)" added;
  - "not" struck in "GID short-term rental permits shall not count";
  - the 5 percent cap "includes existing permitted units";
  - the three buffer exceptions are attached to the outside-GID paragraph.
  - The guide (dc-10694, 4.b.i.1) says "Properties within the General Improvement District (GID) are exempt from this 250' buffer limit".
  - **Holds.**
- **ATR traffic bar.** (e)(7)c.6 matches, including the Hillside Preservation single-family special use permit and home occupation permit exceptions. The guide's "minimum of two (2) bedrooms" holds.
- **Renewal minimums.** Ordinance 2026-22 (ADID 3215, page images 3-4): "rent the unit for at least twenty nights and" and "and remit more than $150.00 in" (one night and $0.00 for an ATR) are underlined, and the documentation sentence is added. The state-penalty cap is existing text. **Holds.**

**Lodging row:**
- **"visitors and lodgers".** Both Workforce Housing Fund pages (757, 844) say "the tax paid by visitors and lodgers". **Holds.**
- **The 040.010.010 sentence.** Holds as to substance, but it carries research wording (m6).
- **Rates.** On the 2024-19 page image (ADID 3049, page 3), 3.70 is struck and 4.20 underlined. The 5 percent accommodations sentence is unmarked. The half-cent street tax, which expires December 31, 2026, is struck and replaced by the one-cent tax voters approved in November 2024, so the 4.2 percent doesn't drop on January 1, 2027.

**ADU row:**
- **29-35-403 words.** (2)(a) "in connection with the construction or conversion of an accessory dwelling unit, except as described in subsections (3)(a) and (3)(b)" is read whole. The (3)(a), (b) and (g) paraphrases hold.
- **Parking course.** The ADU page (332) says "There is 1 off-street parking space provided on site for each bedroom in the unit". **Holds.**

**Other rows:**
- **060.060.010(c).** dc-8461: "Where there is a conflict between a general requirement and a specific requirement, the specific requirement shall be applicable." **Holds.**
- **090.040.070(b).** Page image of ADID 2142, page 3: (b) is double-underlined; old (b) to (d) are relettered (c) to (e). The row's wording holds.
- **Watering title.** (c)(1) on the 2026-10A page image (ADID 3167, page 3): drip or hand watering "is permitted to water on any day, but encouraged to water in the mornings or evenings". The narrowed title ("Except by Drip or Hand") is a fair reading of an exception to (b) whose hours are only encouraged. **Holds.**
- **Utility row, 31-35-617.** Read whole, with 31-35-601 and 614 to 616 for context: a user "shall not be disconnected from said sewerage system or refused the use of said sewer unless the user is outside the municipal limits". Charges may be certified to the county commissioners, become a lien on the real property served and are "collected in the manner as though they were part of the taxes". The paragraph holds.
  - The "for the courts" course is right. It also covers a second doubt the row doesn't name: 31-35-614 says Part 6 "confers additional powers of which the municipality may take advantage", so even its reach over a city that sets sewer rates under other powers is unsettled. No change needed, since the cautious course (treat unpaid sewer charges as a possible lien) holds under every reading.

## Findings (all minor)
**m1. Trash row: the 100.010.060(a) removal duty is missing.**
- Ordinance No. 15, Series of 2026 prints the (a) lead-in, which is existing code text with only "solid waste," underlined (page 3 image): "It shall be the responsibility of the residential customer including the homeowner, property manager and/or resident to remove solid waste, furniture, appliances, dirt, rocks, or construction debris from their property", with "Each violation shall constitute a separate and distinct offense".
- It is a landlord duty, relevant at turnover and move-out, printed whole in a dated, signed ordinance.
- Round 1's "All of its text is new" holds only for the definitions and (a)(1) to (6).
- **Fix:** one sentence after the recycling paragraph, a notes sentence, and the 3179 citation line.

**m2. Trash row notes: the proposed flag isn't there.**
- The round 1 log says the flag on `edu-no-recycling-notice-rule-co` is "in the report and the trash row's notes", but the notes don't carry it. Steamboat's bear row does carry its flag.
- **Fix:** the flag goes in the notes, using the state row's first sentence verbatim, with "the responsible party" as 2026-15 (a)(3) puts it.

**m3. Deed-restricted row: "on a written request" for the leave of absence.**
- Part III.H says only "The owner must submit a request to rent the unit at least 30 days prior to when the owner plans to leave the area". III.J.9's listed-for-sale request is the one that "must be sent" in writing.
- **Fix:** "on a request". Putting it in writing stays sensible, but it isn't stated as a rule.

**m4. Deed-restricted row: employment area one is incomplete.**
- dc-10143 defines area one as employees of an employer with a physical address in the city limits, employees "directly employed by a company that has its principal office located in the city limits", or the self-employed there. The row dropped the principal-office case.
- **Fix:** the case is added, and the citation line too.

**m5. Deed-restricted row: research wording in the body.**
- "and the code isn't read here" is a team note in landlord text. It is the same kind of wording Steamboat round 3 removed.
- **Fix:** dropped. The sentence still sends the landlord to the recorded restriction.

**m6. Lodging row: research wording in the body.**
- "which isn't read here" (the 040.010.010 definition).
- **Fix:** dropped. The previous sentence already says the definition isn't on the city's pages.

**m7. Lodging row notes: the 2C sunset.**
- Round 1 said a 20-year sunset "is not in any saved file". The saved Workforce Housing Fund (AKA 2c Budget) page (`txt/844__...`) says "(A 20-year sunset was also included in the question ...)".
- It doesn't change a landlord's duties now, so it goes in the notes and the 844 citation line, not the body. This partly answers item 59's 2C ballot question; the ballot text itself is still unread.

**m8. Utility row notes: a citation silently corrected.**
- The notes say (b)(2)b cites "4 CCR 723-3-3408(c)", but the ordinance prints "4 CCR 923-3-3408(c)".
- **Fix:** the notes give it as printed.

**Round 1's closing table (no row change).** The property maintenance code row was held back because "dc-8461 ... is the code as the city posts it, and the adopting ordinance's date isn't on it". That is wrong:
- DocumentCenter/View/8461 ("Ord-2022-06-Title-060-Adoption...") is Ordinance No. 6, Series of 2022 itself.
- It was signed by the mayor and clerk on both readings (page 2 image): first reading February 17, 2022, and second reading March 3, 2022, "PASSED ... TO BE EFFECTIVE 90 DAYS FOLLOWING THE DATE OF SECOND PUBLICATION".
- Its Section 2 "repeals and reenacts Title 060 ... in its entirety, consistent with Exhibit A", so 060.060.010 and 060.060.020 are code printed whole in a dated city ordinance.
- See the closing section.

## Observations, no change
- **"Passed on second reading."** The second-reading clauses of 2021-11, 2024-18, 2025-06, 2026-10A, 2026-12, 2026-15 and 2026-22 read "READ ON SECOND READING, AND ORDERED PUBLISHED ... TO BE EFFECTIVE ...", without "PASSED". All are signed and ordered effective, which is the city's form of adoption, so "passed on second reading" doesn't change what a row tells a landlord.
- **ADU row.** It omits 29-35-403(2)(c), a subject jurisdiction's bar on restrictive design or dimension standards. That bears on building an ADU, not leasing one, and the MPO question is left open with a cautious course. No change.
- **ADU page wording.** The ADU page says ADUs are allowed in "most" residential zones; the zoning reform page says "everywhere that single-family homes are allowed". The row's "Where" bullet rests on the code's use table, so no change.
- **Garfield County overlap.** No change from round 1.

## Closing question
The test: a row closes only when every rule in it rests on one of the following. A page's summary of unread code doesn't close a row.
- code printed whole in a dated city document;
- the city's own dated ordinance, form, handout or minutes;
- statutes read whole.

### `edu-deed-restricted-homes-glenwood-springs`: **yes**, after the round 2 fixes and the rule 80 reads
Sentence by sentence:
- **"This applies only to a unit with a recorded deed restriction":** framing.
- **The RO sentence and "Regardless of unit type ... governed by the Glenwood Springs Housing Guidelines":** the Deed Restricted Units page, which is undated. They are attributed and quoted. No rule rests on the RO statement alone: the row's course keeps rent within the guidelines' cap, and the dated 2025 rental application independently says income limits don't apply to RO units.
- **"Adopted the guidelines by Resolution No. 14, Series 2021, and updates them from time to time":** the About Housing Stability page (undated). It is a description of where the guidelines come from, not a rule. The resolution is a LEAD.
- **The rent cap, tenants' primary residence, yearly report, leave of absence (rent, $20, deposits, tenant, statement, lease copy) and the listed-for-sale rental:** the Community Housing Guidelines, Parts II.D, III.G, III.H and III.J.9.
  - These are the city's own rules document. The DocumentCenter/View/8574 copy is printed "Last updated 4/01/2021" on every page and named "Approved June 2021".
  - /9908, the copy the Deed Restricted Units page links today, carries the same rules word for word (checked on six key passages). It was created March 9, 2021.
  - So the rules rest on a dated city document.
- **Qualification packet, property manager submits, requalification:** the dated 2025 Community Housing Program Rental Application (the city's form) and the 2026 Occupancy Affidavit. The page says the same.
- **The application bullet (letter of qualification, employment areas):** the dated 2025 application.
- **"A unit's own restriction can set a lower cap (the city's page lists properties capped at 100 percent)":** attributed to the page, as a description.
- **The inclusionary sentence:** now makes no rule claim, only "rely on your unit's recorded restriction".
- **38-12-301 paragraph:** read whole.
- **Residual risk:** a guidelines version later than 2021 (the page says they are "updated from time to time"); Resolution 14 is unread. The recorded restriction controls, as the row says.

### `edu-utility-disconnection-glenwood-springs`: **yes**, after the rule 80 reads
Sentence by sentence:
- **"Runs its own electric, water and wastewater utilities":** the Utilities page. A fact, not a rule.
- **When, notices, one meter, no shutoff, reconnection rule:** Ordinance No. 12, Series of 2026 (ADID 3168). It repeals and replaces 080.010.060 in clean text (Exhibit A). It was signed (page 2 image), with second reading June 18, 2026.
- **The 31-35-617 sentences:** the statute, read whole, with the home rule and Part 6 reach "for the courts".
- **The fee figures ($75, $100, $25, $50, 12 months):** the Utility Fees and Sign-Up pages, which are undated and attributed. The rule that a reconnection fee is set by resolution and that all charges for the service must be paid rests on (g) of the ordinance.
- **The lease advice:** follows from (b)(2) and (b)(2)f.
- **Residual risk:**
  - the fee amounts are only the city's current pages (attributed);
  - Title 080's lien and owner-account provisions are unread, and the row states none;
  - the 4 CCR notice contents are cited, not summarized.

### `edu-sidewalk-snow-glenwood-springs`: **yes**, after the rule 80 reads
Sentence by sentence:
- **090.040.080 (a) to (c) and (e), and 090.040.070 (a) to (e):** Ordinance No. 11, Series of 2021 (ADID 2142). It prints both sections whole, with marks (page images 3-4), and was signed (page 2 image), second reading October 7, 2021.
- **The library snow clause sentences:** the library's own clause.
- **31-15-401(1)(c):** read whole.
- **Penalty paragraph:**
  - the court page quote (undated, attributed, quoted);
  - the general penalty as Ordinance No. 6, Series of 2025 prints it (dated; "110.020.080" in its heading, 010.020.080 in the row);
  - 13-10-113 and 13-10-103, read whole;
  - the court-of-record question is left open in words.
- **Residual risk:** a later amendment outside the ordinance lists read; the charter's court provisions.

### `edu-property-maintenance-code-glenwood-springs`: **passes the test too** (correcting round 1)
- **The 2021 IPMC adoption (a), conflicts (c), discretion (d) and every local amendment quoted (§107.1, 404.4.1, 404.5, 404.5.1, 404.5.2):** Ordinance No. 6, Series of 2022 (dc-8461). It is dated and signed, and it reenacts Title 060 whole.
- **The penalty (b):** Ordinance No. 6, Series of 2025 (dated).
- **"Short-term rental permits set their occupancy by this code":** Ordinance No. 9, Series of 2024 (dated).
- **The Building Department page's June 6, 2022 date:** attributed. The ordinance itself says effective 90 days after second publication.
- **The habitability paragraph:** 38-12-503 read whole again in this round, matching (2)(a), (b)(I) to (III), (3)(a)(II), (b)(I), (3)(e)(I) and (4)(a)(II). So the row doesn't need to wait on the Alamosa row's review.
- **Penalty paragraph:** as for snow.
- **Later amendments:** the 2023-2026 lists show only 2024-12 (snow loads, Title 060 construction) and 2026-04 (060.095 Wildfire Resiliency Code); neither amends Article 060.060.
- **Recommendation:** close with the deed, utility and snow rows, after the rule 80 reads. If Claude Code prefers to keep it with item 59, the code read must confirm only that Article 060.060 is unchanged since 2022-06 and 2025-06.

### The other six: what the code read (needs-taylor item 59) must confirm
- **Short-term rentals:**
  - 070.030.030(e)(7) and (e)(9) as Ordinances 2024-09 and 2026-22 left them;
  - the short-term rental definition (070.070.020; only the Dining and Lodging page and the 2018 code edition print it);
  - the August 1, 2019 buffer date (only the guide gives it);
  - Resolution 2023-20's fee indexing (the page's current figures).
- **Lodging tax:**
  - 040.010.010's definition of accommodations and any exemption for longer stays (the row's key open point);
  - 040.010.030(a) and 040.020.030(a) as 2024-19 and 2026-03 print them;
  - the business license rule in Title 050;
  - optionally the 2C ballot text (the page already gives the 20-year sunset).
- **ADU:**
  - 070.030.040(d)(1) (the 2022 edition's 070.30.040(d)(1)) in the current code, including the parking rule (page one per bedroom against the use table's one per unit);
  - whether ADUs are allowed in every zone where single-family homes are;
  - 070.100.080(e)(1).
- **Trash:**
  - 100.010.060 (a) and (f)(1), 100.010.090, 100.010.100 as 2024-17, 2024-18, 2025-01, 2026-11 and 2026-15 left them;
  - the adopting action for the spring 2027 wildlife-resistant cart rule (council action or minutes, CivicClerk);
  - the PAYT exclusions (only the page gives them).
- **Contractor license:** Article 050.040, especially the exemptions (the page's homeowner, owner/leaseholder and utility exemptions and the homeowner limits) and whether the primary-residence exemption reaches a rented unit in an owner-occupied building.
- **Watering:** 080.040.060 whole, including (a), which 10A elides, and the (d)/(e) lettering after 10A and 2026-11.
- **Every row with a penalty paragraph:** the charter's municipal court provisions (court of record) and 010.020.080 as codified.

## Rule 80: passages for Claude Code to read after applying
- **Trash row:**
  - the new removal sentence, against the page image of ADID 3179, page 3, 100.010.060(a) (lead-in; "solid waste," underlined; "Each violation shall constitute a separate and distinct offense");
  - the flag text in the notes, against `edu-no-recycling-notice-rule-co`'s first sentence and the row's own recycling and organics paragraphs;
  - the 3179 citation line.
- **Deed-restricted row:**
  - "on a request", against `txt/dc-9908.txt` lines 1403-1408 (III.H);
  - the employment-area sentence, against `txt/dc-10143.txt` lines 61-69;
  - the inclusionary sentence as shortened;
  - the 10143 citation line.
- **Lodging row:**
  - the shortened last-paragraph sentence;
  - the notes and the 844 line, against `txt/844__Workforce-Housing-Fund-AKA-2c-Budget.txt` line 3.
- **Utility row:** the notes' citation, against `txt/adid-3168.txt` ((b)(2)b, "4 CCR 923-3-3408(c)").
- **Property maintenance code row:** the notes sentence, against dc-8461's Section 2 and second-reading block (txt lines 40-67).
- **All 10 rows:** the "Check round 2" notes sentence.

## Apply script
`/tmp/claude-1000/s/073765674145/scratchpad/gs2/tools/apply-glenwood-springs-r2.py` (SHA-256 d8fd4869e2c5a489a1533e8264baa4662f3b8294799f4b7295c59e49f24adb3d)

- **Usage:** `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/gs2/tools/apply-glenwood-springs-r2.py [--dry-run] [--root REPO_ROOT]`.
  - The default root is the live repo; `--root` is only for a scratch tree.
  - Any other argument is refused.
- **How it edits:**
  - Rows are found by id. Only the named fields change (bodyText, notes; never title, status or last_checked).
  - Each field round-trips byte for byte before it is edited.
  - Each old text must occur exactly once in its field. Citation lines are found by one exact prefix and edited by exact text, exactly once.
  - Otherwise it refuses and writes nothing.
  - The clauses file stays LF with no CR; the citations file stays CRLF with the same line count.
- **Tested** on a scratch copy of the two CSVs plus places, topics, subjects and `check-local.py`:
  - dry run, then a real run: 10 rows, 16 field edits, 3 citation edits;
  - a field diff shows only `-glenwood-springs` rows changed, only bodyText and notes, with status and last_checked the same;
  - the citations file kept 3,800 CRLF lines, 3 lines changed, each still 10 fields;
  - `check-local: OK`;
  - a second run refuses (old text found 0 times) and writes nothing; `--bogus` is refused;
  - a dry run against the live files passes (live SHA-256 prefixes: clauses e3210f7098b4d967, citations 204f31607a66642b).
  - The scratch tree was deleted.
