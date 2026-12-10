# [Local law] Steamboat Springs city (GEOID 0873825, Routt County, home rule): independent check, round 1 (2026-12-10)

Checker: a fresh Claude Code agent, read-only on the repo apart from this report. Read from the saved corpus (`~/local-corpus-build/CO/steamboat-springs/`, HTML read with zcat or from `txt/`), the saved 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`, titles 13, 29, 31, 38), the DR 1003 transcript (`~/local-corpus-build/CO/county-lodging-2026-12-02/`), the joined library (`library.py join`, scratch copy deleted afterwards), Routt County's VERIFIED rows, and today's reports for Teller County, Sterling, Cañon City and Evans. Nothing was fetched from the web. Status and last_checked are not touched.

## Counts
- **Rows checked:** 10 (all `-steamboat-springs` rows). Every row is LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS, jurisdiction 0873825, 20 fields; the clauses file is LF only (818 records).
- **Citation lines checked:** 79 (66 READ, 13 LEAD), all 10 fields, CRLF, NEEDS_REVIEW, 2026-12-10.
- **Findings:** **0 serious, 14 minor.** No row is free of findings, but none states a rule the sources contradict.
- **Fixes:** 37 field edits in 10 rows (3 titles, bodies, notes), 7 citation-line edits, 1 inserted citation line, and the content_type of all 79 lines (m14). Script: `/tmp/claude-1000/s/073765674145/scratchpad/ss1/tools/apply-steamboat-springs-r1.py`.
- **Hashes:** all 237 `raw/` files match `SOURCES.txt`. The HTML pages were compared through zcat. The 5 deleted files match `derived/deleted-large-files.sha256` (242 entries in all). All 498 `MANIFEST.sha256` entries pass. The 2026 C.R.S. PDFs for titles 13, 29, 31 and 38 pass the statutes manifest.
- **Quotes:** `tools/qc.py` (`python3 -I`) compares lowercase alphanumerics against `txt/` and the four C.R.S. titles, splitting quotes at ellipses.
  - Before the fixes, all 60 double-quoted passages of 12 characters or more in the titles and bodies were found. After the fixes (scratch copy), all 62 were found.
  - 15 planted near-miss negatives were all absent: 20 occupants; seven vehicles; two hours; 5:00AM; forty-eight hours; 750 sq ft; even days swapped; 20 feet; $400 a day; two years; "including domestic workers"; 9 a.m. to 5 p.m.; 7:00am; 5.5% city tax; 500 sq ft.
  - 4 planted positives were found: $300.00 a day; Even Tuesday and Friday; 400 sq ft; six vehicles.
- **Figures read against the source, matching unless a finding says otherwise:**
  - Short-term rentals: $350; caps 5/20/18/17/12/10; 150 sq ft, 2 and 16 occupants, twice for outdoor activities; six vehicles; one hour, and the 30-minute night response; 400 sq ft; 2 occurrences and 30 days; 70 sq ft and 7 ft.
  - Taxes: 4.5/2.9/1/1/9/2 percent, combined 9.4/18.4/20.4; 14.5%; the 20th; 10% or $15.00; 1% a month; three years; November 8, 2022; November 4, 1986.
  - Deed restrictions: three years; 10 of 12 months; $150; 24 months; $300 a day; 8 a.m. to 5 p.m.; 24 hours.
  - Secondary units: 650 sq ft; February 13, 2009.
  - Trash: 6:00AM; seven days; seventy-two hours; April 15 to November 15; May 10, 2020.
  - Snow: five feet.
  - Parking: November 1 to April 30, with the hours for each area.
  - Watering: midnight to 10 a.m. and 6 p.m. to midnight; 14 and 25 days.
  - Fire: 8 inches, 25 feet, 3 feet, 6-inch lip, 15 feet, 3 by 2 feet, 4-A, 6:00am to midnight, 970-879-1110; October 1, 2026.
- **Statutes read whole:** 13-10-103, 13-10-113, 29-20-111, 29-35-402(15), (21), 29-35-403, 31-15-401(1)(a) to (d), 38-12-301, 38-12-505(1) (lead-in, (a), (b)(I) to (IV), (IX)). Each row states them correctly, apart from m5's form point.
  - The penalty paragraph (four rows) matches 13-10-113(1)(a), (b) and 13-10-103, which lists (1.5) but not (1). It states no city figure.
  - The 31-15-401(1)(c) paragraph (trash, snow) is word for word the VERIFIED Montrose, Durango and Brighton wording.
  - The 38-12-505(1)(b)(IX) sentence matches the VERIFIED Commerce City wording.
- **Parents:** all exist and are VERIFIED with matching topic keys. The exception is `edu-fire-code-standard-co` (fire-code-standard), which the fire row's `fire-safety-grilling` key uses, as 20 VERIFIED fire rows do. The snow, landscaping and subletting clause sentences match `snow-removal`, `landscaping-irrigation` and `no-sublet-assign`.
- **Every row only adds; no flags are needed:**
  - The secondary unit code has no owner-occupancy rule.
  - No offender, recycling-notice, heat, inspection or registration rule was found.
  - The household row needs no flag on `permitted-occupants`, which is a clause.
- **No research wording** in titles or bodies, apart from m13's "pages read".

## Serious findings
None.

## Minor findings

**m1. Short-term rental row: two exemptions dropped.**
- The Licensing page says 12-571(d) "allows the City Manager to exempt short-term rentals from certain operational standards and the requirement for licensing" for a group of short-term rentals in a Zone A development whose management has an on-site 24-hour staffed desk, a monitored 24-hour line and 24-hour staff who can respond within one hour. Legal nonconforming and VHR properties and home exchanges are not exempt. The body said every STR needs a license.
- The Enforcement page's advertising rule opens "Unless granted an exemption per section 12-571(d)".
- Fix: one exemption sentence after the 12-571(d) quote, and the exemption clause on the advertising rule.

**m2. Short-term rental row: two rules where a long-term lease ends short-term rental eligibility.**
- The Legal Nonconforming Registration page (`txt/1328__Legal-Nonconforming-Registration.txt`): a legal nonconforming STR is "a multiple-family unit located within Short-Term Rental (STR) Overlay Zone B or C that was lawfully used as an STR within the 12 months prior to the effective date of the STR Overlay Zone on June 15, 2022". Its status "terminates immediately if the use has been abandoned or discontinued for any period of 12 consecutive months regardless of any intent to resume operation of the use".
- The 2025 annual report (doc 42320): Ordinance No. 3015 (adopted August 5, 2025) lets a Zone B lottery or waiting-list license "only be renewed if a short-term rental use occurred within the prior license period".
- A landlord who moves such a home to a 12-month lease loses the ability to go back. The notes had this; the body didn't.
- Fix: two sentences in the "Where" bullet; a new READ citation line for the page; the annual report line's note extended.

**m3. Short-term rental row, notes: "the CDC overlay section 238 agrees" overclaims.**
- What 238 says: Zone C STRs are prohibited (238.D.4.a), hosted and temporary STRs are allowed in every zone and exempt from the Zone B caps, and Zone B STRs are by right "subject to" the licensing article.
- What it doesn't list: the VHR, legal nonconforming or lottery routes.
- Fix: drafting call (1) narrowed.

**m4. Lodging row: the 30-day exemption is widened to the short-term rental tax, and the handout is non-binding (question 2).**
- The handout lists "Long-term accommodations rentals (30 days or more)" among examples "exempt from City of Steamboat Springs sales and/or accommodations tax". It names no exemption from the 9% STR tax.
- It ends: "Important Note: This information is not binding on the City of Steamboat Springs, nor does it replace, alter or supersede the Steamboat Springs Revised Municipal Code".
- The title ("the City Lists Rentals of 30 Days or More as Exempt") and the body read as covering all three taxes.
- Fix:
  - title: "... as Exempt From Its Sales and Accommodations Taxes";
  - body: the exemption tied to the sales and accommodations taxes, with the non-binding note;
  - a sentence that the handout lists no STR-tax exemption, that the city's licensing and zoning definition of a short-term rental covers only stays under 30 consecutive days, and that the tax's own definitions are in the code;
  - the citation line's note.
- The course (a written lease of 30 consecutive days or more) is unchanged and still the cautious one.

**m5. Deed-restricted row: the price-capped form, the title, and dropped FAQ conditions (question 3).**
- *Form compared line by line* (whitespace-normalized diff of doc 42231 against doc 42235).
  - The same in substance:
    - Use and Occupancy A to K (the RO form prints it as a second "Section 2", the PC form as Section 3);
    - three years of owner occupancy (B);
    - leasing after that (C);
    - the employer-owned rent limits (D, reworded, same terms);
    - prior written approval, the income-producing bar, the maximum term, the signed lease before occupancy and the rent cap quoted word for word (G);
    - the STR bar (I in RO, J in PC);
    - annual certification (J in RO, K in PC);
    - inspection on reasonable cause (5.A in RO, 6.A in PC);
    - immediate STR cure;
    - $300 a day (Section 7).
  - Different in the PC form: the maximum sales price (Section 5: average-wage growth capped at 3%), a lender acknowledgment (Section 9) and the numbering.
  - So the body can describe both forms. Fix: "The city's deed restriction forms for resident-occupied and price-capped homes (which differ in their resale terms, not in these) say:"; notes and citation line updated.
- *Title wider than the source.*
  - "Can't Be Leased for Three Years, Then Only With Approval, to a Qualified Employee": the FAQ says a roommate "is generally allowed with advance YVHA approval" while the owner lives there, and "The roommate doesn't have to be a qualified employee".
  - Fix: "... Must Be Lived In by Its Owner for Three Years, and After That the Whole Home May Be Leased Only With Approval, to a Qualified Employee, at Capped Rent".
  - The body gains "the roommate doesn't have to be a qualified employee".
- *An exception dropped from the three-year bar.* The FAQ answer continues: "Active military duty receives protected treatment under the Servicemembers Civil Relief Act." Added.

**m6. Deed-restricted row: a penalty dropped and a condition misplaced.**
- Affordable Housing Guidelines 7.3: "the city may require disgorgement of any rents, fees, or other consideration received in connection with an unauthorized short-term rental or other illegal leasing of a deed-restricted unit". The body gave disgorgement only for short-term rentals; an unapproved long-term lease carries it too. Added.
- Inspection: "Notice to occupants may be provided by posting notice on the door". The body attached the posting to the owner's notice as well. Fixed: "(notice to the occupants may be posted on the door)".

**m7. Secondary unit row: wrong table number.** The Secondary Unit line is in Table 300-2 (Permitted Use Matrix, Accessory Uses), not 300-1, and its "1 per du" is that table's required-parking column.
- Body: `(sections 300.D.2, 300-1)` → `(section 300.D.2, Table 300-2)`.
- Notes and citation line corrected.

**m8. Household and secondary unit rows: Ordinance 3044 stated as adopted (question 4).**
- What the source shows:
  - The CDC page lists "Routine CDC Text Amendment, changes to various sections: PL20250306" under "Adopted CDC Text Amendments", with no date.
  - The combined file prints "Ordinance 3044 / Exhibit A / PL20250306", also with no date.
  - The Amendment History (doc 40450) stops at Ord. 3001 (03-18-2025).
- What the rows said: the household row said 3044 "replaced" the definition and "A family is now"; the secondary unit row cited 306.D.3 "as Ordinance 3044 amends it".
- Fix: state it as the page's undated listing, and keep the course resting on 29-20-111 either way ("So, whichever definition is on the books, go by the new one").
- The household row's 29-20-111 reading is right. (3) bars any local government from limiting "the number of people who may live together in a single dwelling based on familial relationship", leaving only (a) demonstrated health and safety standards or (b) affordable housing program guidelines. (4) names home rule cities. The posted Version 7 definition (six or fewer persons; any number related plus one; two unrelated with their children plus one) caps unrelated people where it doesn't cap related ones. That is a relationship-based limit, so the course holds whichever definition is in force.

**m9. Bear trash row: a condition dropped and a source misattributed.**
- The FAQ's 72-hour rule applies when the dumpster or enclosure "is damaged, allowing access to wildlife". The condition was dropped. Added.
- "is a warning only. A repeat violation will be subject to a Municipal Court summons" is on the Trash Containers page, not in the FAQ. Attribution fixed.
- The owner-liability quote is the FAQ's answer to "I rent my property – who is responsible", quoted whole, and is correctly left as the FAQ's statement. The 38-12-505(1)(b)(IX) sentence is right.

**m10. Snow row: the section is named more narrowly on the page.** The Winter page cites "Sec. 15-6, Paragraph 7". Body and LEAD citation line corrected.

**m11. Winter parking row: the title made the alley ban read as winter-only.** The Parking page states "There is no parking in any alley" with no season. Title reordered: "No Parking in Any Alley, and From November 1 to April 30 No Overnight Parking on City Streets (2 a.m. to 8 a.m. in Most Areas)".

**m12. Watering row: the title ties the schedule to Stage 2, and an ordinance was missed.**
- The Watering Schedule page states the two-day schedule before and apart from its "Stage 2 Drought Restrictions In Effect" list. The Water Conservation page says "Outdoor watering schedule is mandatory year-round".
- Title: "..., Under Stage 2 Drought Restrictions" → "..., Plus Any Drought Restrictions in Effect".
- The Water Conservation page says the city and the Mount Werner Water and Sanitation District adopted "an ordinance implementing a new watering schedule in 2020". The notes said no ordinance was named. Body sentence added; notes and citation line updated.

**m13. Fire row: research wording and a redirected URL.**
- "The pages read don't say" → "The city's pages don't say".
- The Downloadable Permits and Forms citation pointed at /720/Fire-Pit-Open-Burn-Permits, which redirects to /201/Downloadable-Permits-and-Forms (`SOURCES.txt`). It now gives the final URL; the notes record the redirect.

**m14. All 79 citation lines carry content_type `LEAD`.**
- Every other row-tied line in `citations-local-CO.csv` (3,487) carries the row's content type (LANDLORD_EDUCATION). `LEAD` as content_type appears only on the 103 place-level lines with a blank clause_id.
- READ or LEAD belongs in `citation_status`, which is right on every line.
- Fix: column 2 set to LANDLORD_EDUCATION on all 79 lines, and on the inserted line.

## The drafter's questions
1. **The night response time, and zone eligibility without 12-574.**
   - Night response:
     - Giving both is right. The Rules and Enforcement pages print 12-542's "within one (1) hour". The Applicant Acknowledgement Form, which the responsible party signs, commits to one hour from 6 a.m. to 10 p.m. and thirty minutes from 10 p.m. to 6 a.m.
     - The form binds the signer as signed, and the row attributes each figure to its source.
     - No cautious-course sentence is needed: a party who signed the form meets both figures by meeting the form's.
   - Zone eligibility:
     - The FAQ list is acceptable for a NEEDS_REVIEW row when attributed, as it is. The Rules page also says "Certain properties in subzones B and C are exempt from the caps and prohibition", and CDC 238 agrees only in part (m3).
     - It can't close the row. The VHR, legal nonconforming and lottery routes rest on 12-574 and CDC 103 (unread). The row waits on item 58 for other reasons anyway.
2. **Is a stay of 30 days or more exempt from the 9% STR tax?**
   - The sources don't say. The handout's exempt list covers only "sales and/or accommodations tax", and the handout says it is not binding.
   - What is known: the STR is defined (CDC 302.E.4, the Licensing and STR pages) as a stay under 30 consecutive days, and the November 2022 vote was a tax "on STRs".
   - So a 30-day lease is outside the tax on every definition read, but the tax's own definition (chapter 22) is unread. Fixed as m4. The cautious course (30 consecutive days or more) is unchanged.
3. **The price-capped form compared line by line:** done (m5). Its leasing, STR, inspection, certification and damages terms match. The body now describes both forms.
4. **Does the CDC page's "Adopted" heading put Ordinance 3044 in force?**
   - No. It is an undated listing, and nothing saved gives an adoption or effective date: no minutes, no ordinance text with its signature block, no CDC version printing the new text, and the amendment history ends at Ord. 3001.
   - The rows should say "Ordinance 3044, which the city's Community Development Code page lists among its adopted amendments (no adoption or effective date is shown)". The household course should rest on 29-20-111, which gives the same answer either way (m8).
   - The secondary unit row's only 3044 change is "in a Manufactured Home Park", which doesn't touch standards a to g.
5. **DOLA's ADU list and "subject jurisdiction".**
   - Not needed to close. The row rests its STR point on 29-35-403(3)(g) ("Nothing in this section prevents ... Enacting or applying a local law concerning the short-term rental of an accessory dwelling unit or any other dwelling on the same lot"), which holds either way.
   - The row also states correctly that 306.D.3 has no owner-occupancy rule.
   - The 650 sq ft cap is stated as the city's standard, without claiming state law allows it. If the city were a subject jurisdiction, 403(2)(c) might reach the cap, but a dimension cap governs building, not leasing an existing unit.
   - A state source on MPO membership would be worth a line in the notes when someone with web access reads DOLA's list (a lead). It is not a blocker, as Cañon City round 1 held for its ADU row.
6. **The fire row's grills course.**
   - Keep it. The pages give no restriction content, and the course pauses every outdoor flame, grills included, only "until you've read the city's notice of what is allowed". That holds for the strictest restriction and isn't a statement of what the restrictions ban.
   - It rightly doesn't import Routt County's Stage One and Two exemption for "Commercially designed and enclosed cooking device[s] located at a private residence". That exemption is in the county ordinance, which covers lands "outside municipal boundaries" (VERIFIED `edu-fire-restrictions-routt-county`).
   - The Restrictions and Closures page says only that the city ended its restrictions "along with Routt County"; nothing saved shows the city adopted the county's stages.
7. **may/must, and/or, exceptions.**
   - None flipped. Kept right:
     - "owners/tenants";
     - "owner and/or manager";
     - "and/or a fire extinguisher";
     - "brick, concrete or steel";
     - the hosted ("residing and present") and temporary ("not present") definitions;
     - the city-customers-only watering exceptions, with the "except on Wednesdays" exception;
     - the reasonable-cause condition on inspection.
   - Exceptions dropped or misplaced: m1 (two), m5 (SCRA), m6 (door posting), m9 (wildlife access).
   - Page advice stated as rule: none. The trash FAQ's "Your lease may have specific provisions ..." is rightly left out, and the watering midnight sentence is quoted as the page's own "is not allowed".

## Other checks
- **Household row and 29-20-111(3), (4), read whole:** right (m8).
- **Deed-restricted row:**
  - Leasing limits, rent cap (quoted word for word from G), penalties (5.C, 7.A, 7.B; 7.3 added) and inspection (5.A, with its reasonable cause) match after m5 and m6.
  - The 38-12-301 point is right. Home Base is a voluntary agreement between the city and an owner, paid for (Deed Restriction Purchase Agreement), with the restriction placed on title under it, which is what (2)(a) and (b) describe. (3) lets it bind later owners. The body also gives (5) correctly. No "for the courts" sentence is needed.
- **Bear trash row:** owner liability is quoted whole and attributed. 38-12-505(1)(b)(IX) is stated as in VERIFIED rows (the "substantially lacks" lead-in is implicit, as there).
- **Snow, parking, watering and fire rows:** every list item matches its page.
  - The Winter page's own "No Parking 2:00 am - 8:00 am" agrees with the parking row.
  - The fire permit's seven requirements and the hours are given whole.
  - The open-burn ban rests only on the Open Burn/Fire Pits page. The 2025 "Open Burning vs. Agricultural Burning" handout doesn't repeat the city-limits ban, and it excludes recreational fires from "open burning", consistent with the row.
- **Lodging row:**
  - Rates match the Municipal Tax page. The handout's combined "11.4%" with LMD (without the STR tax) differs from the page's "20.4%", and the body follows the page with the notes recording both. Fine.
  - DR 1003 matches ("Routt County limits (Hayden, Steamboat Springs omitted) | 6%"; "Steamboat Springs 2%").
  - The home-exchange rate is 14.5% (4.5 + 1 + 9).
  - All four taxes are named; no question names only one.
- **Routt County overlap:** the log's overlap note holds. The county's lodging, fire, dog, septic, property maintenance and heater rows don't reach the city as written.
- **Titles:** none names a jurisdiction or says "(Optional)". Apart from m4, m5, m11 and m12, none is wider than its source.
- **Code currency:** the CDC page says "The CDC link above will always include the most recent Version". So Version 7 plus the listed (unincorporated) amendments is the posted state. Ordinances 3002 to 3036 aren't in the combined file. Any CDC change among them would be in a later Version, and none is posted.

## Log notes (not in the script)
- The log lists "the penalty paragraph's shape (Alamosa)" under "Wording reused from VERIFIED rows". All 12 Alamosa rows are NEEDS_REVIEW. The paragraph stands on its own reads (13-10-103, 13-10-113 read whole; the court and tax pages), so nothing changes, but the log should not call it VERIFIED wording.
- The log calls the Evans and Golden lodging rows "in review". Both are VERIFIED now, and the platform course matches them.
- The landscaping clause sentence comes from `edu-watering-restrictions-evans` (NEEDS_REVIEW). It was read here against the library's `landscaping-irrigation` clause itself, so it rests on the clause.
- `SOURCES.txt` has 242 entries: 237 raw files plus 5 deleted ones, as the log says.
- For needs-taylor item 58, add to the Municode list:
  - chapter 22's definitions of a short-term rental and lodging for the 9% tax;
  - 12-574 and CDC 103 (the Zone B and C eligibility routes).

  Off Municode:
  - Ordinance 3044's adoption (minutes or the signed ordinance);
  - the 2020 watering ordinance's number and text;
  - DOLA's subject jurisdiction list (state site; a lead, not a blocker).

## What can close (the closing test)
**The test:** a row closes only when every rule it states rests on one of these, with what remains stated as residual risk. A page's or FAQ's summary of unread code doesn't close a row.
- code printed whole in a dated city document;
- the city's own dated ordinance, form, handout or minutes;
- statutes read whole.

| Row | Could close after this round's fixes? | Rests on / waits on |
|---|---|---|
| `edu-deed-restricted-homes-steamboat-springs` | **Yes**, after the rule 80 reads | The city's own deed restriction forms (RO and PC, files dated 2026-02-17), the Affordable Housing Guidelines (same file date), and the Home Base FAQ (dated by content: launch June 16, 2026, "Fall 2026"). The $150 and 24-month terms are attributed to the FAQ. 38-12-301 is read whole. Residual: the Administrative Procedures (not posted); a given home's recorded restriction controls, as the row says. |
| `edu-secondary-unit-steamboat-springs` | **Yes**, after the rule 80 reads | CDC Version 7 (May 2025) prints 306.D.3 and Table 300-2 whole. The 3044 change is attributed to the undated listing and touches only the definition. 29-35-402, 403 are read whole. Penalty paragraph: 101.A, C, H printed whole, 13-10-103 and 113; no city figure. Residual: 3044's date; 1-15 and the charter unread; MPO status (holds either way). |
| `edu-household-occupancy-steamboat-springs` | **Yes**, after the rule 80 reads | Version 7 (301.B, 802), the 3044 listing as attributed, and 29-20-111 read whole, which carries the course either way. Residual: 3044's adoption date. |
| `edu-short-term-rental-steamboat-springs` | No | Operating rules, advertising, zones and eligibility rest on undated pages' prints of 12-542, 12-543, 12-571, 12-574 (unread). Waits on item 58 (ch. 12, art. IX). |
| `edu-lodging-tax-steamboat-springs` | No | The rates page is undated, and the handout is dated 4/2025 but says it is "not binding". Waits on item 58 (ch. 22: definitions, exemptions, the STR tax). |
| `edu-bear-resistant-trash-steamboat-springs` | No | Page and FAQ statements of ch. 19 (Ord. 2899 unread). Waits on item 58. |
| `edu-sidewalk-snow-steamboat-springs` | No | The Winter page's statement of 20-5 and 15-6(7). Waits on item 58. |
| `edu-winter-parking-steamboat-springs` | No | The undated Parking page; no section named. Waits on item 58. |
| `edu-watering-schedule-steamboat-springs` | No | Undated pages; the 2020 ordinance is unnumbered and unread. Waits on item 58 (or the ordinance through the city or the Mount Werner district). |
| `edu-fire-pits-steamboat-springs` | No | The permit and pit sheets are 2025 forms, but the open-burn ban and the fire-pit permit rule rest on undated pages, and the fire code adoption (Ord. 2939) is unread. Waits on item 58, as Sterling's open burning row does. |

## Rule 80: last-edited passages for round 2
Read each against the source named:
- **STR row:**
  - the new exemption sentence, against `txt/1360__Licensing.txt`;
  - the legal nonconforming and Ordinance 3015 sentences, against `txt/1328__Legal-Nonconforming-Registration.txt` and `txt/doc-42320.txt` lines 49-56;
  - the advertising clause, against `txt/1364__Enforcement-and-Complaints.txt`;
  - notes drafting call (1), against doc-40759 238.D;
  - the new citation line and the annual report line's note.
- **Lodging row:**
  - the title;
  - the exemption sentence and the new STR-tax sentence, against `txt/doc-40615.txt` ("What is not taxable?", "Important Note");
  - the 40615 citation note.
- **Deed-restricted row:**
  - the title;
  - "forms ... say";
  - the SCRA and roommate clauses, against `txt/doc-42496.txt` ("Can I rent out my home?", "Can I rent out a room");
  - the Guidelines 7.3 sentence, against `txt/doc-42213.txt` lines 508-512;
  - the inspection parenthesis, against doc-42231 5.A;
  - notes and the 42235 citation line.
- **Secondary unit row:** the 306.D.3 parenthesis, against doc-42576 item 15; "(section 300.D.2, Table 300-2)"; the notes; the CDC citation line.
- **Household row:** the 3044 sentence and "So, whichever definition is on the books, go by the new one", against `txt/246__Community-Development-Code.txt` and 29-20-111.
- **Bear trash row:** the dumpster sentence (FAQ, "What happens if my dumpster or enclosure is damaged?") and the "(Trash Containers page)" attribution.
- **Snow row:** "section 20-5 and section 15-6, paragraph 7" and the LEAD line.
- **Parking row:** the title.
- **Watering row:**
  - the title;
  - the new ordinance sentence, against `txt/251__Water-Conservation.txt`;
  - the notes sentence;
  - the 251 citation note.
- **Fire row:** "The city's pages don't say"; the notes; the 201 URL.
- **All 10 rows:** the new "Check round 1" notes sentence. **All 80 citation lines:** the content_type.

## Apply script
`/tmp/claude-1000/s/073765674145/scratchpad/ss1/tools/apply-steamboat-springs-r1.py` (SHA-256 6753b7e69ac2ebe4c70fabf0277c1ce9d5c22482ff5a48ae00c04dc924762550)

- Usage: `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/ss1/tools/apply-steamboat-springs-r1.py [--dry-run] [--root REPO_ROOT]`. The default root is the live repo; `--root` is only for testing on a scratch tree. Any other argument is refused.
- How it edits:
  - Only the named fields of the 10 named rows (title, bodyText, notes; never status or last_checked), by id.
  - Each record is re-serialized only after the unedited record round-trips byte for byte. Each old text must occur exactly once in its field, or it refuses and writes nothing.
  - Citation lines are found by exact prefix and edited by exact text; one line is inserted after the STR Lotteries line; the 79 content_type values are fixed with a count check.
  - LF is kept in the clauses file and CRLF in the citations file.
- Tested on a scratch tree (the five CO files plus `check-local.py`):
  - dry run, then a real run: 10 rows, 37 field edits, 23 cells changed, all in `-steamboat-springs` rows (title, bodyText, notes only);
  - every byte before the first Steamboat Springs record is unchanged, and the clauses file has no CR and 818 records;
  - the citations file goes from 3,682 to 3,683 CRLF lines, with 159 diff lines (79 out, 80 in), all on Steamboat Springs lines;
  - `check-local.py`: OK; the quote check after the fixes finds 62 of 62.
- A second run refuses (old text found 0 times) and writes nothing. `--bogus` is refused. A dry run against the live files passes.
