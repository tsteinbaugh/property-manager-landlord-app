# Check round 2: Superior town (GEOID 0875640), 2026-12-10

[Local law] Independent check, round 2 of at most 3 (SOP rule 80). The only repo file written is this report. No web fetching, no git writes, no tests.

## Counts
- **0 serious, 7 minor findings, 5 observations.** The round is **not clean**. Every finding is a wording fix, and the apply script below carries them all.
- **Rows edited by the script:** 4 of 7 (short-term rentals, lodging fee, utility billing, wildfire code). **Citation lines edited:** 5 notes.
- **Can be VERIFIED after this round:** `edu-lodging-fee-superior` and `edu-utility-billing-superior`. Each needs its round 2 fixes and Claude Code's rule 80 read of the passages listed below. They don't need a round 3.
- **The other five wait on item 61.** See the closing section.

## What was read
- The 7 `-superior` rows, read whole: titles, bodies and notes, found by id in the live `local-clauses-CO.csv`.
- Their 65 citation lines in `citations-local-CO.csv`.
- The decision log sections "Superior town: drafting (2026-12-10)" and "Superior town: round 1 applied (2026-12-10)".
- Round 1's report and its observations.
- Needs-taylor item 61.
- Glenwood Springs' round 2 and 3 reports. Checkers keep finding these faults:
  - dropped conditions;
  - research wording in landlord text;
  - row-closing tests that rest on undated pages.
- **Town sources, read whole from `~/local-corpus-build/CO/superior/`:**
  - **Ordinance O-11, Series 2024:** all six pages. I read page 6 as an image: it is signed by the mayor and the clerk and sealed, "INTRODUCED, READ, PASSED AND ORDERED PUBLISHED this 26th day of August, 2024".
  - **Short-term rentals:** the Short-Term Rentals page, the accessible flyer (raw `.gz`, a PDF), and the June 10 draft two-pager.
  - **Lodging and tax:** the Lodging Fee Report Guidelines; the 2026 fee schedule (lodging, STR, trash and landscape lines); the Sales, Use & Property Tax page.
  - **Utility:** the Utility Billing page and its FAQ; SMD No. 1 Rules 1.1 to 1.8, 6.13 to 6.16, 7.1 to 7.5 and 8.1 to 8.4; Appendix A's fee lines; the Garbage, Recycling, Compost and Yard Waste page.
  - **Building and ADU:** the ADU Code page; the Building Codes and Zoning Regulations page; the Planning & Building page.
  - **Snow:** the Snow Removal page; the Code Enforcement page.
  - **Wildfire:** the CWRC page, whole (including Enforcement and the permit lists); the WUI flow chart; the Permit Guidance page (saved as `Services__Building-Permits`, reached by a 302 from /Services/Building-Permits per `fetch-log.tsv`).
  - **Home rule and penalties:** the Home Rule Information page; charter 6.07, 7.02, 14.01 and 14.02; the court's advisement (MAXIMUM PENALTIES, whole); the December 8, 2026 council news post.
- **Statutes, read whole in the saved 2026 C.R.S.:**
  - 13-10-103 and 13-10-113;
  - 29-35-402(9), (21) and 29-35-403;
  - 31-10-201 (all of (3));
  - 31-15-401(1)(c);
  - 32-1-1001(1)(j);
  - 38-12-103(1)(b);
  - 38-12-503(1) to (4)(a).

## Mechanical checks (my own tools)
- **Hashes:**
  - `sha256sum -c MANIFEST.sha256`: 296 of 296 lines OK.
  - All 134 SOURCES.txt entries with a raw file match their hash. HTML was compared after zcat.
- **PDF dates** (from `pdfinfo`):
  - accessible flyer: created June 17, 2026;
  - draft two-pager: created June 10, 2026;
  - lodging guidelines: created September 18, 2019;
  - fee schedule: created March 11, 2026; its face says "FINAL 2026 03/09/26";
  - Appendix A: created March 11, 2026; its face says "Revised/Current – March 11, 2026".
- **Quotes:** `su2/tools/qc.py` normalizes to lowercase alphanumerics and searches `txt/` plus C.R.S. titles 13, 29, 31, 32 and 38.
  - **Before the fixes:** 43 of 43 double-quoted passages in the 7 titles and bodies are found.
  - **After the fixes, on the scratch copy:** still 43 of 43.
  - **10 planted near-misses, all absent:**
    - "within 48 hours after it stops snowing";
    - "principal place of residence is in the County";
    - a $250 first violation;
    - "seven (7) calendar days of the date of the notice";
    - "including weekends";
    - "the tenant is the Customer";
    - "No more than 30 rental days per home per year";
    - an 800-square-foot ADU;
    - "may be issued to a resident of";
    - "does qualify".
  - **2 planted positives, both found:** the snow sentence and the lodging fee sentence.
- **Figures:** every figure in the 7 bodies was read in its source, and all match. They include:
  - STR: $1,000,000; 60 and 30 minutes; 11 p.m. to 7 a.m.; $150 and $300; 14 days; 3 years; 24 hours; 2 per bedroom plus 2; October 31; $200, $100 and $200; 29 days; January 21-31, 2027; January 11 to February 10.
  - Lodging and tax: $4; 3.775%; 18% and 1.5%; 9.11%, which sums correctly from 3.775 + 2.90 + 1.00 + 0.10 + the eight Boulder County rates; 3 years; the 15th.
  - Utility: the 11th and the 5th; 20, 3 and 10 calendar days; 2 business days; $5, $30, $15, $25, $50 and $2,000; carts $19.85, $31.85 and $43.85; landscape $40.14, $33.46 and $26.76.
  - ADU: 50% or 750 sq ft.
  - Wildfire: 500 sq ft; 25%; 35 acres; 5, 8, 10 and 30 feet; 1/8 in; 1 3/4 in; 1-hour; 20-minute.
  - Penalties: $2,650; 180 days; 364 days.
  - Habitability: 24 and 72 hours; 7 and 14 days.
- **May and must:** no flips. Each "may" is in a permissive source: the inspection, summary suspension and revocation; the past due charge ("shall have the right"); the emergency shut-off; platform payment; the ADU size.

## Round 1's edits, checked fresh
- **Principal-residence affidavit and definition (s1): correct.**
  - O-11 6-9-30(b)(2) requires the affidavit "that the owner's principal place of residence is in the Town".
  - 6-9-20 defines it as the home "in which one's habitation is fixed and to which one has a present intention of returning after a departure or absence therefrom", and "the Town shall consider the criteria set forth in C.R.S. § 31-10-201(3)".
  - Read whole, 31-10-201(3)(a) lists the circumstances, and (3)(c) says one doesn't gain a residence "while retaining his home or domicile elsewhere". So "a second home in Superior isn't enough" follows.
  - The title, the Applying bullet and the course are consistent.
  - "Weighed by the criteria" is a fair plain form of "shall consider" (see o2 for (3)(f)).
- **Penalty paragraph (m2): correct.**
  - The Camp limit restates the advisement's line faithfully.
  - "(its file is dated August 18, 2026)" is accurate: no date is printed on the form.
  - The paragraph's other sentences match the charter's 6.07, 7.02(1) and 14.01, and 13-10-113(1)(a) and (b).
  - 13-10-103 says "home rule city"; round 1's o4 still holds.
- **Festival condition (m3), "the declared period the page announces" (m4) and 6-9-90 (m6): correct.**
  - The page's "so long as each dwelling unit complies with STR regulations" is kept.
  - The Sundance dates match.
  - 6-9-90(c)(3)'s "no opportunity to challenge" and (f)'s occupancy injunction are stated accurately.
- **The 29-day cautious course (m5): right in substance, but its wording carries research language (see m1 below).** The page's limit is per festival and the flyer's is per home per year, so the flyer's is the stricter limit whenever more than one festival falls in a year.
- **Department of Revenue line (m7): correct.** The course now sends the state sales tax license question to the Department, and the town question stays with the town.
- **Utility hearing, the 10 days and the door hanger (m8): correct against rule 7.2 read whole.**
  - The notice goes to the Customer and gives "ten (10) calendar days from the date of the notice".
  - The door hanger goes only "If the District has not received payment ... or if the Customer has not requested a hearing and made the appropriate deposit".
  - It is posted "at the Customer's residence", with 2 business days.
  - Disconnection follows unless payment or a hearing request "with the accompanying deposit" arrives.
  - Section 8.3 confirms that the hearing deposit is set in the Town's Rates & Fees.
- **ADU title, vacant lot and exempt parcels (m9, m11): correct.**
  - The title no longer says "must".
  - The page's vacant-lot exception is quoted whole.
  - The state paragraph's exempt-parcel limit matches 402(9)(a) to (c) and 403(4), and the citation line now reads "402(9), (21)".
  - The connections sentence (m10) says only "expect", which the page and rule 1.8 support.
- **Wildfire coverage, option lists and permit statement (m12, m13): correct as far as they go.**
  - "None of these areas" fits the page's red-to-Class-2 mapping.
  - The wall, glazing and door lists match the page.
  - "(the town says landscaping and gutters need none)" matches "Building permits are NOT required for: Landscaping; Gutters/downspouts".
  - Two neighbouring items still drop a condition or an option, and the course still names only yellow and orange (m6 and m7 below).

## Findings (all minor)

**m1. Short-term rental row: research wording in the festival course.**
- "Until the town's festival ordinance can be read, plan on..." is team language in landlord text. It is the same kind of wording Glenwood's round 2 removed in its m5 and m6.
- **Fix:** "Unless the town confirms in writing that the limit is per festival, plan on the flyer's stricter limit of 29 rental days per home per year."

**m2. Short-term rental and lodging rows: the flyer's "June 2026" date is only its file's.**
- Neither version of the flyer prints a date.
- June 2026 comes from the PDF metadata (accessible version created June 17, 2026) and the draft's file name ("2026.06.10-draft").
- That is the same footing as the advisement, which round 1 corrected to "its file is dated".
- **Fix:**
  - STR: "(Short-Term Rental Information flyer; its file is dated June 2026)".
  - Lodging: "the town's short-term rental flyer (its file is dated June 2026) says".
  - Notes go on both flyer citation lines.

**m3. Lodging row: "a combined sales tax rate of 9.11% in Superior".**
- The tax page's table lists only Boulder County's county taxes. The row's own notes say the Jefferson County part "may carry different county taxes" and that the body doesn't apply the rate there, but "in Superior" does apply it there.
- **Fix:** drop "in Superior" and add "(the page lists only Boulder County's county taxes, so the rate may differ in the part of Superior in Jefferson County)".

**m4. Lodging row: the audit sentence moves "subject to audit" from the report to the records.**
- The guidelines say records "must be retained for a period of three (3) years" and "Information reported herein is subject to audit by the Town of Superior".
- **Fix:** "Records backing a report must be kept three years, and the information reported is subject to audit by the town".

**m5. Utility row: the landscape fee is tied to the class map area, which the sources don't say.**
- The row says: "In the area the town's class map shows, the monthly Landscape Maintenance Fee is...".
- The Utility Billing page says the map "shows the area in Superior maintained by this fee". The billing questions page calls it "a Town imposed fee assessed on residential units within the Town of Superior". The 2026 fee schedule lists it by type of residence, with no area.
- A landlord outside the green area could read the row as saying they don't owe it.
- **Fix:** "The monthly Landscape Maintenance Fee, a town fee on residential units that pays for enhanced landscaping in the area the town's class map shows, is $40.14...". The billing questions page is added to that sentence's sources, with a note on the FAQ citation line. Chapter 4, Article IV stays a LEAD.

**m6. Wildfire row: the course names only yellow and orange areas.**
- The body's first paragraph says red (high) is Class 2 too. The page: "High and Moderate (red/orange) fire intensity classifications correspond to Class 2".
- The course still reads "at a rental in a yellow or orange area". That is the same gap round 1 closed in "neither".
- **Fix:** "in a yellow, orange or red area".

**m7. Wildfire row: two Class items drop a condition or an option.** These are the same kind of gap as round 1's m12.
- **Retaining walls.** The page requires noncombustible or ignition-resistant materials when the wall is within 8 feet (or to the property line), **or** "is integral to the support of a structure", **or** "is integral to the egress from a structure ... to a public way, easement, or private road". The row gives only the 8-foot case.
- **Underfloor.** The page: "underfloor areas enclosed to the ground **or** comply with exterior walls in accordance to WUI Code". The row says only "enclosed underfloor areas".
- **Fix:**
  - Add the two retaining-wall conditions.
  - Underfloor becomes "underfloor areas enclosed to the ground or built to the exterior wall rules".

## Observations (no change)
- **o1. ADU row's short-term rental sentence.** It states O-11 6-9-50(d)(1) accurately (no STR in a dwelling and its ADU at the same time) and points to the STR entry. That entry carries the page's festival exception. No change, since the sentence is attributed to the ordinance.
- **o2. 31-10-201(3)(f).** A person whose home is destroyed (the Marshall Fire) may keep it as their residence while intending to return. O-11 makes the town "consider" all of (3), so such an owner might still have a Superior principal residence. It doesn't change the row's course or the second-home sentence. No change.
- **o3. Utility title.**
  - It also rests on dated rules, not only the undated FAQ. Rule 1.8 makes the owner the Customer "including ultimate payment responsibilities". Rule 6.16 consolidates billing of "landscape maintenance, trash and recycling, storm drainage, water and sewer" fees under the Superior Districts' agreement.
  - The script adds this to the notes and to the rules' citation line.
- **o4. Item 61's "Depends on it" line** says closing every Superior row depends on the code read. After this round, the lodging and utility rows don't. Claude Code may update the line at wrap-up (I don't write `needs-taylor.md`).
- **o5. Fence Maintenance for Private Fences.**
  - The Building Codes page lists this link. `fetch-log.tsv` shows that it redirects (302) to the May 2026 news post on waste collection and Rock Creek fence maintenance, which the drafter read (private fences; no row).
  - The Fence Permit Requirements page answered 503 four times.
  - Sagamore's regulation summary has an install rule for new fences, not an upkeep rule.
  - No row fault. Fence permit rules are a lead for the item 61 code read.

## Closing test (the Glenwood test)
A row closes when every rule in it rests on one of the following:
- code printed whole in a dated town document;
- the town's own dated ordinance, form, handout or rules;
- statutes read whole.

Undated pages may carry only attributed statements that no rule depends on. File-dated documents are treated as dated, as round 1 did for the advisement. The body now says "its file is dated", so nothing overstates the date.

### `edu-lodging-fee-superior`: **can be VERIFIED** after m2 to m4 and the rule 80 reads
Sentence by sentence:
- **The fee: definition, $4 per night per occupied room, the inclusion list, whole house as one unit, 24-hour period as one sale.** This rests on the Lodging Fee Report Guidelines (a town form instruction; created September 18, 2019; "Commencing January 1, 2012 pursuant to ... Sec. 4-1-90") and the 2026 fee schedule ("FINAL 2026 03/09/26": "Lodging $4.00/room/night"). Both are dated. 4-1-90's exemptions are unread, but exemptions could only narrow the duty, and the course is safe either way.
- **STR page statements: 3.775%, $4, 18% interest, "you must pay sales tax and lodging fees for all STRs".** These are attributed.
  - The 18% also rests on the guidelines.
  - The 3.775% and "collect and pay" also rest on the file-dated flyer.
  - The tax duty also rests on O-11 6-9-70 (a signed, dated ordinance): "All applicable taxes for short-term rentals shall be timely collected and remitted".
- **Tax page: 9.11%, "collected by the State of Colorado".** Attributed. No rule rests on it alone: the course has the landlord ask the town and the Department of Revenue in writing.
- **When to pay.**
  - Monthly by the 15th rests on the guidelines and the flyer.
  - Quarterly is the undated page's, attributed; the course (monthly unless the town says otherwise in writing) meets it.
  - The weekend rule rests on the guidelines.
  - Three years of records and the audit rest on the guidelines (wording per m4).
- **Platforms.** Attributed to the page, with its quoted warning. The course (get the platform's written confirmation; pay what it doesn't collect) holds however the page is read.
- **The renewal's proof of taxes.** Attributed to the page; it is also on the October 2026 renewal form (cited).
- **Course.**
  - "Rentals of 30 consecutive days or more aren't charged" rests on the guidelines' "less than thirty (30) consecutive days".
  - The rest is course.
  - Colorado's entry and the subletting clause are pointers.
- **No penalty paragraph,** so 1-3-20 and the canvass don't block this row.

### `edu-utility-billing-superior`: **can be VERIFIED** after m5 and the rule 80 reads
Sentence by sentence:
- **"The Town's Utility Billing Department bills water, sewer and trash service".** Attributed to the page. It also follows from rule 6.16's consolidated billing.
- **The Rules and 1.8, "For billing purposes, including ultimate payment responsibilities, the property owner is the Customer".** Dated rules ("Revision July 17, 2020" on every page); quoted exactly.
- **The three FAQ quotes and the transfer form.** Attributed to undated pages. Owner responsibility, the only rule here, also rests on 1.8 and 6.16. The transfer form timing is the page's own procedure, and the course follows it.
- **Due dates.** "Dated the 11th, due the 5th", and "Collections ... begin 20 days after the due date" are attributed (FAQ).
- **Shut-off.** Rules 6.14, 7.2, 7.4 and 7.5 are dated and read whole; the summary matches (see round 1's edits above).
- **Fees.** Appendix A ("Revised/Current – March 11, 2026") and the fee schedule (03/09/26) are dated.
- **Liens.** 32-1-1001(1)(j)(I) was read whole. Rule 6.15 is dated. (I.5) doesn't reach these charges (round 1's o1).
- **Trash areas.** Attributed to the Utility Billing and Garbage pages; no rule depends on them beyond "the town provides". Cart prices rest on the fee schedule.
- **Landscape fee.** The amounts and classes rest on the fee schedule. The town-fee statement is attributed to the FAQ (m5).
- **No opt-out.** Attributed (page, "as a matter of policy").
- **Course.**
  - The Montrose sentences are VERIFIED wording, and 38-12-103(1)(b)(II) was read whole.
  - "Pay it" points to the state entry.
  - "Ask the tenant to tell you at once about a door hanger" fits 7.2's "at the Customer's residence", whichever home that is.

### The other five: **not VERIFIED**; what each waits on (needs-taylor item 61)

| Row | Waits on | In item 61? |
|---|---|---|
| `edu-short-term-rental-superior` | Ordinance No. 7, Series 2026 (503): the festival license, the non-resident festival operator, 29 days per festival or per year, and whether 6-9-30(b)(2) was amended. Also chapter 6, Article X as codified (Municode). The standard and festival affidavits (503) would confirm what is sworn. | Yes ("Ordinances No. 7", "chapter 6 Article X", "the short-term rental affidavits") |
| `edu-property-maintenance-code-superior` | Chapter 18 or the 2024 codes' adopting ordinance. The Building Codes page is an undated list of unread code. | Yes ("chapters ... 18") |
| `edu-sidewalk-snow-superior` | The chapter 10 sidewalk section. The 24-hour rule is a page summary of unread code, and whom it names is unknown. | Yes ("chapters 7, 10 and 18") |
| `edu-accessory-dwelling-superior` | 16-6-160 and the ordinance that enacted it. The ADU page is undated and names no section. | Yes ("16-6-160") |
| `edu-wildfire-code-superior` | Ordinance No. 1, Series 2026 (503): adoption date, local amendments, and whether the town's classes and lists match the page. The state CWRC text isn't in the corpus. | Yes ("Ordinances No. 7 and No. 1 of 2026") |

The penalty paragraph in four of these rows can close on what is read:
- the charter's 6.07, 7.02(1) and 14.01;
- the Home Rule Information page, as attributed;
- the dated December 8, 2026 post, as proof the charter is in operation;
- the file-dated advisement;
- 13-10-103 and 13-10-113, read whole.

1-3-20 isn't quoted, so it doesn't hold the paragraph.

## Rule 80: passages for Claude Code to read after applying
- **STR:**
  - the new festival course sentence: the page's "29 days per declared festival" against the flyer's "29 rental days per home per year";
  - "(Short-Term Rental Information flyer; its file is dated June 2026)": `pdfinfo` on the accessible flyer, and the draft's file name.
- **Lodging:**
  - the flyer phrase, as above;
  - the 9.11% sentence, against the tax page table, which lists only Boulder County's taxes;
  - the audit sentence, against the guidelines' item 5.
- **Utility:** the landscape fee sentence, against the Utility Billing page ("shows the area in Superior maintained by this fee"), the FAQ ("a Town imposed fee assessed on residential units within the Town of Superior") and the fee schedule's landscape lines.
- **Wildfire:**
  - the retaining wall clause, against the CWRC page's Class 1 "Retaining Walls" (three conditions);
  - the underfloor item, against the Class 2 "Underfloor Enclosure";
  - "yellow, orange or red area", against "Superior Mapping".
- **Notes:** the round 2 notes in 4 rows, and the 5 citation-line notes.

## Apply script
`/tmp/claude-1000/s/073765674145/scratchpad/su2/tools/apply-superior-r2.py`

```
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/su2/tools/apply-superior-r2.py --dry-run
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/su2/tools/apply-superior-r2.py
```

**What it changes:**
- `local-clauses-CO.csv` (LF): 14 field edits in 4 rows, by id. Round 2 notes are appended in those rows.
- `citations-local-CO.csv` (CRLF): 5 notes edits on 5 lines, found by clause_id plus citation text.

Only the edited records are rewritten. Every other byte stays as it was, and each edited record must first round-trip byte for byte. Status and last_checked are untouched.

**Options:** `--dry-run`, and `--root DIR` (a folder holding `lease-clause-library/local/`; the default is the repo). Any other argument is refused.

**It refuses, writing nothing, if:**
- a row or line isn't found exactly once;
- an old text isn't found exactly once in its field;
- the round 2 note is already present;
- a file changed during the run.

**Tested on a scratch copy of the two CSVs** (the other files `check-local.py` reads were symlinked, read-only):
- the dry run and the real run worked;
- a second run was refused (old text found 0 times);
- `--bogus` was refused;
- `check-local.py`: OK;
- only the 4 Superior rows and 5 Superior citation lines differ (853 and 4,004 records, unchanged in number);
- LF and CRLF counts are unchanged;
- 43 of 43 quotes are still found.
