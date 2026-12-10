# [Local law] Fort Morgan city (GEOID 0827810, Morgan County, home rule): independent check, round 2 (2026-12-10)

Checker: a fresh Claude Code agent, read-only on the repo apart from this report. Nothing was fetched from the web. Page images were rendered to scratch, read as images and deleted. Status and last_checked are not touched.

## Result
- **Rows checked:** 9 (`-fort-morgan`), all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS. Round 1's edits are applied in the live files.
- **Citation lines checked:** 75 (the 69 drafted and the 6 added in round 1).
- **Findings: 0 serious, 10 minor.** The round is not clean.
- **Fixes:** 21 field edits in 9 rows (bodies, notes, one title) and 7 citation-line edits (notes only). Script: `/tmp/claude-1000/s/073765674145/scratchpad/fm2/tools/apply-fort-morgan-r2.py` (usage at the end).
- **Can be VERIFIED after this round's fixes and the rule 80 reads:** weeds, nuisances, vehicles, building maintenance, trash, utility billing.
- **Wait on needs-taylor item 60:** snow, pets, contractor registration. The contractor row also waits on the 2027 Schedule of Fees.

## What was read
- `docs/local-law.md`; the 9 rows and their 75 citation lines; the decision log's two Fort Morgan sections (drafting; round 1 applied); round 1's report; Glenwood Springs' round 2 and 3 reports.
- **On the page images:**
  - Ordinance No. 1337, pages 2 (21-2-10), 8 (21-5-10, 21-7-10) and 13 (IEBC amendment (c), 21-11-10);
  - Ordinance No. 1320, pages 4 (6-2-30(a), (b)) and 5 (6-2-30(c), 6-2-40, signatures);
  - Ordinance No. 1281, pages 6 and 7 (6-2-10 to 6-2-60 as enacted).
- **OCR text, read whole:** Nos. 1281 (pages 2 to 5, 9, 10), 1320 and 1331.
- **City documents, read whole:**
  - the Weeds, Code Enforcement Officers, Nuisance, Abandoned Vehicles, Parking, Animals and Fowl, Sanitation Department, Building Department, Gas Appliance and Contractor Registration pages;
  - the FAQ answers the rows use;
  - the rollout handout and the Sidewalk Replacement Program;
  - the utility application, Home Owners Statement, Property Disclosure form and Customer Information sheet;
  - the Utility Billing and Building Department fee schedules (dc-10174, dc-6377);
  - the 2026 citywide Schedule of Fees, as `txt/dc-7327.txt`, with the docx header, footer and core properties;
  - the minutes of March 3, March 17, October 20 and November 3, 2026, for the fee items.
- **Statutes in the saved 2026 C.R.S., read whole:** 38-12-503 (1) to (8); 13-10-103; 13-10-113; 31-15-401(1)(c), with (b) and (d) around it.

## Quotes and near-misses
- **Quote check:** my own checker (`fm2/tools/qc2.py`, `python3 -I`) splits on quotation marks and compares lowercase alphanumerics against `txt/`, `derived/ocr/` and C.R.S. titles 12, 13, 31 and 38. Every double-quoted passage of 12 or more characters in the titles and bodies was checked.
  - Live rows: 81 passages, 81 found.
  - The scratch copy after this round's fixes: 81 found. The fixes add no quotes to any body.
- **Planted near-misses:** 14, all absent:
  - "within twelve (12) hours of service";
  - "within forty-eight (48) hours after being notified";
  - "unmanaged and exceeds eight (8) inches";
  - "four (4) feet from each other";
  - "no more than 300 pounds";
  - "after 5:00 p.m. the night before";
  - "not later than 9:00 p.m. the day of collection";
  - "over the age of six (6) months";
  - "within sixty (60) days of acquisition";
  - "utilities will be shut off on the 20th";
  - "$50.00 per service";
  - "must both own or reside";
  - "No notice shall be given for summons";
  - "any property owner or tenant to allow".
- **True positives:** 6 of 7 found. The seventh, 21-2-10's "regulating and governing the conditions and maintenance of all property", has no text in the corpus (No. 1337 has no OCR) and was read on the page 2 image instead.
- **Figures** were read against their sources and all match:
  - six inches; 24 hours, ten days; $200, $500, $1,000;
  - 24 hours, 10 percent, thirty days; three and thirty days; 125 lineal feet, 500 square feet;
  - 4:00 p.m., 6:00 a.m., 8:00 p.m.; three and four feet; 45 degrees; 335 pounds;
  - four months, 30 days; January 1, July 1; $15, $30, $15, $5;
  - $25 per service, 6 bills; the 10th, 15th, 16th and 26th; $15, $50, $50, $100;
  - $50, $37.50, $25, $12.50; $40; $150 or 25 percent, $75, $50; $100 (the FAQ);
  - $2,650 and 364 days.

## Round 1's edits, checked fresh
1. **Building code and fire code paraphrase (S1): holds.**
   - Page 2: 21-2-10 adopts the 2024 IBC "for regulating and governing the conditions and maintenance of all property, buildings and structures; by providing the standards for supplied utilities and facilities and other physical things and conditions essential to ensure that structures are safe, sanitary and fit for occupation and use; and the condemnation of buildings and structures unfit for human occupancy and use, and the demolition of such structures". Only "2015" is struck and "2024" underlined; the rest is carried-over text.
   - Page 8: 21-7-10 adopts the 2024 IFC for "the safeguarding of life and property from fire and explosion hazards arising from the storage, handling and use of hazardous substances, materials and devices, and from conditions hazardous to life or property in the occupancy of buildings and premises".
   - The row's "including those arising from conditions hazardous to life or property in the occupancy of buildings and premises" is a fair shortening of the second of the two sources the section names. "So the city's codes can reach the inside" is hedged ("can") and no wider than the adoption clauses.
   - "Section 6-1-140's standards are for the outside of buildings" matches 6-1-140(a) to (c).
   - New point: see m4.
2. **6-2-30(a)'s "person causing" (S2): right in all four rows.**
   - On page 4, (a) reads "to the owner and the occupant of the private property where the public nuisance exists or to the person causing, permitting or maintaining such nuisance, if such owner, occupant or person causing the nuisance can be found". That text is carried over, not struck.
   - The four home rule sentences are byte-identical, and "so it may reach only your tenant" follows from the "or".
   - The notice paragraph's 6-2-30(b) summary matches the underlined new text: (1) describe; (2) 24 hours; (3) "name and telephone number of the inspecting officer"; (4) "charge the cost to the responsible party as a lien on the subject property".
   - The ten-day sentence matches page 5's underlined text.
3. **The 2027 fee schedule sentence (S3): right course, attributed no further than the minutes.**
   - **What the minutes say** (November 3, 2026, `txt/min_11032026-498.txt` lines 95 to 101): the council "had reviewed the Schedule of Fees at the last meeting and discussed the only changes in the Building Department. These fees would not go into effect until Jan. 1 so there would be time to amend them." The resolution "to adopt the 2027 Schedule of Fees" passed unanimously. The October 20 minutes record the review with "No action was taken".
   - **What the body says:** "adopted ... on November 3, 2026, taking effect January 1, 2027, with changes to the Building Department's fees". The body doesn't say "only".
   - **The citation lines' "changes only in the Building Department"** is a reasonable reading of "discussed the only changes in the Building Department". It is in backend notes only, so no change.
   - **"Where these abatement fees also appear" is true.** The Building Department Fees & Fine Schedule (dc-6377, PDF made December 31, 2025) prints the Code Enforcement abatement fees after its Building lines (lines 230 to 238). In the citywide schedule they follow the Building section under "CODE ENFORCEMENT".
   - **Why "check the current figures" is the right course:**
     - the minutes don't say whether the abatement or contractor lines changed;
     - they add "so there would be time to amend them", so the 2027 figures may still move before January 1;
     - the body keeps the 2026 figures attributed to "The city's 2026 Schedule of Fees", which is accurate as dated.
   - Restating the figures waits on fetching the 2027 schedule, as round 1 said.
   - **Effect on closing:** for the four nuisance-type rows the abatement fees are a side figure, attributed and dated, so they don't hold those rows. For the contractor row the fees are central (see the closing test).
4. **Each minor fix from round 1: all hold.**
   - The vehicle repair exception (6-1-150(a), OCR and page 5).
   - The obstruction sentence (11-1-10(c): "any other thing so placed or installed", the revocable permit, "three (3) days or ... not to exceed thirty (30) days").
   - The sidewalk program's limit and prior approval (dc-824 section 2).
   - 6-1-160 whole, with the city-dumpster exception, container stands and "by a trash hauler".
   - The pet age and "whichever occurs last" (but see m7).
   - "Opening a new account or been shut off several times in a row" (dc-7327 line 2753 and dc-10174).
   - The "FAQ and Customer Information sheet" credit (the mailing date is only in the FAQ).
   - "Answer the ... question".
   - "The city's undated FAQ".
   - The weeds FAQ fix: the FAQ cites no section, though see m2 for where that sentence belongs.
   - The pet notes on No. 1328.

## Findings (all minor)
**m1. Weeds, nuisances, vehicles, building maintenance: 6-2-40's deemed consent is attached to everyone charged.**
- Row: "the reasonable cost is charged to the owner, occupant or person responsible, who is deemed to have consented to abatement and to the assessment of costs (section 6-2-40)".
- No. 1320, page 5 (underlined): "The reasonable cost of any City-performed abatement will be charged to the owner, occupant, or person responsible. By failing to abate the nuisance after notice, the responsible party is deemed to have consented to abatement by the City and to the assessment of costs."
- The consent is the responsible party's, by failing to act after notice. The same rows warn that the notice may reach only the tenant, so the row shouldn't say an un-notified owner has consented.
- **Fix:** "..., and the responsible party, by failing to abate after notice, is deemed to have consented ...", in all four rows.

**m2. Weeds: sourcing commentary in the body.**
- "The page cites section 6-1-20, which since Ordinance No. 1281 (2023) defines a public nuisance, and the FAQ cites no section" is a note on what the sources cite. It is the same kind of team note Glenwood rounds 2 and 3 removed ("isn't read here"), and the notes already record it.
- **Fix:** the body goes straight to "So treat the weeds as your duty whoever mows." The notes are unchanged apart from the round 2 sentence.

**m3. Nuisances: the Spring Clean Up curb option dropped its condition.**
- The Nuisance page: "residents are allowed to place oversized items by the trash dumpsters in the alleys, or by the curb for those who do not have dumpsters".
- **Fix:** "by the alley dumpster, or at the curb where a home has no dumpster, for free pickup".

**m4. Building maintenance: the energy code date in No. 1337 is missing beside the page's phase-in.**
- Page 13 image: 21-11-10 adopts the 2024 IECC, "which will be fully enforced ~~July 1, 2019~~ July 01, 2026".
- The row gives only the Building Department page's "currently enforcing the 2018 Energy Conservation Code" during a phase-in. Read alone, that tells a landlord in December 2026 that the 2018 code governs, though the ordinance's own date has passed.
- **Fix:** "(Ordinance No. 1337, adopted June 16, 2026, which says the 2024 energy code will be fully enforced July 1, 2026; the city's Building Department page says the 2018 energy code is enforced while the 2024 one is phased in)". This is a paraphrase, because there is no OCR text of No. 1337.

**m5. Snow: the title turns "may" into a fact.**
- "...and the City Clears It at Your Cost After 24 Hours' Written Notice". But 11-1-40(c) says the Chief of Police "may cause" removal.
- **Fix:** "and the City Can Clear It at Your Cost After 24 Hours' Written Notice".

**m6. Trash: a page request stated as a rule.**
- "Large items such as a couch or mattress aren't left by the dumpster; call the Sanitation Department to schedule a pickup." This is unattributed.
- The Sanitation Department page and the FAQ ask it ("please do not leave it by your dumpster"); no section is cited.
- **Fix:** "The city asks that large items ... not be left by the dumpster; call the Sanitation Department to schedule a pickup (Sanitation Department page; FAQ)."

**m7. Pets: the lease advice says "moving in" where 7-4-10(a) says moving into the city.**
- No. 1331: "within thirty (30) days of the owner moving into the city whichever occurs last".
- A tenant moving from elsewhere in Fort Morgan with a pet over four months old already needs a license. "Within 30 days of moving in" would give that tenant a later deadline than the code.
- **Fix:** "within 30 days of the tenant's moving into the city or of getting the pet, whichever is later (a move within the city doesn't start a new 30 days)".

**m8. Utilities: the letter-or-fax route dropped its condition.**
- The FAQ: "You will need to sign an order ... If you have already moved, a letter or fax with your name, old address, new address, and your signature will be acceptable."
- **Fix:** "or, after already moving, sends a signed letter or fax".

**m9. Contractors: "each on top of the permit or registration fee" also reaches the inspection fine.**
- The schedule (dc-7327 lines 1994 to 2008) has: "Fine is assessed in addition to cost of permit" for the permit fine; "in addition to cost of registration" for the registration fine; and only "Per Occurrence" for work without required inspections.
- **Fix:** each "on top of" placed where the schedule puts it.

**m10. Citation lines (7 rows): the 2026 Schedule of Fees is described as "an .xlsx workbook", and its own dating isn't recorded.**
- `raw/dc-7327` (and the identical `raw/pg-576-Citywide-Fee-Schedule.html`, the same SHA-256) is a Word document (docx), not a workbook.
- Its header reads "EXHIBIT A to RESOLUTION NO. 2026-03-03 – MARCH 3, 2026" and its footer "Fee Schedule Exhibit A to Resolution No. 2026-03-03 – Mar. 03, 2026". Its stale core title still names Resolution No. 2021-10-03.
- The March 3, 2026 minutes show no fee item. The March 17, 2026 minutes record "RESOLUTION AMENDING AND APPROVING THE 2026 SCHEDULE OF FEES". The 2025 Resolutions page lists "Resolution No. 2025-10-02 - Adopting the 2026 Schedule of Fees".
- So the citation field's "adopted by Resolution No. 2025-10-02 and amended March 17, 2026" is right. Only the file description is wrong, and the printed header (a date the city put on the document, which matters for the closing test) belongs in the notes.
- **Fix:** the notes field of the 7 lines that cite dc-7327: weeds, nuisances, vehicles, snow, pets, utilities, contractors.

## Checked and right (beyond round 1's list)
- **Weeds:** 6-1-100 as printed in No. 1320, (1) to (6) and A to D. No. 1281's 2023 text is struck.
- **6-1-170:**
  - (a): "No notice shall be required for summons or complaint" is new text.
  - (b): "beginning once notice has been given under Article 2".
- **6-1-30(a)** as amended. 6-1-30(c) (summons, abatement, or both) isn't stated and isn't needed.
- **6-2-50:** the row drops the street and public-way case. That isn't a landlord point.
- **6-2-60** as enacted (page 7 image).
- **Nuisances:** 6-1-40, 6-1-70, 6-1-80(a), 6-1-90 and 6-1-120 against the OCR text.
- **Vehicles:** the Abandoned Vehicles and Parking pages.
- **Building:** 6-1-130 and 6-1-140; and the habitability paragraph against 38-12-503 (2)(a), (b)(I) to (III), (3)(a)(II), (b)(I), (3)(e)(I) and (4)(a)(II), all matching.
- **Snow:**
  - The FAQ quote.
  - 11-1-40(c), (d) against the OCR text. "By the Police Department or by the City Manager or his or her deputy" is shortened to "the Police Department or the City Manager", which is harmless.
  - 11-1-10(c), (d).
  - dc-824.
- **Trash:** the handout prints "Updated December 4, 2025" on its face. Every item of (b)2.a to h and the "Violations" paragraph.
- **Pets:** 7-4-10(a) to (e) and (g) against the OCR text. The Animals and Fowl page and the FAQ answers, all attributed.
- **Utilities:** every quote on the application, the Home Owners Statement and the Property Disclosure form. The Customer Information sheet's dates and fees. The deposit, penalty and reconnect lines in both fee schedules.
- **Contractors:**
  - The Contractor Registration page's first sentence and classes.
  - The Building Department page: permits, 24 hours' notice, electrical.
  - The Gas Appliance page; its "(does not include residential cook stoves)" is under commercial cook stoves, and the row's "(residential cook stoves excepted)" reads right.
  - Registration fees, December 31 expiry, 21-12-20.
  - The state paragraph and the 38-12-503(6) entry paragraph against (6)(a)(III) and (b)(I) to (III).
- **Penalty paragraph (8 rows):**
  - 13-10-113(1)(a) and (b): $2,650, 364 days, adjusted each January 1.
  - 13-10-103 excludes only (1.5) from what a home rule city may supersede.
  - The court-of-record quote. The No. 1320 home rule recital, verbatim in the OCR text.
- **31-15-401(1)(c):** the row's sentence matches.
- **Titles:** none is wider than its body apart from m5.
- **May and must:** no other flips. "May allow ten days" matches "may require abatement within ten (10) days". "Must be removed" matches "shall be removed" and "must be promptly removed". The license "unlawful ... to fail to obtain" is stated as a requirement.

## The closing test
A row closes only when every rule in it rests on one of these:
- code printed whole in a dated city document;
- the city's own dated ordinance, form, handout or minutes;
- statutes read whole.

A page's or FAQ's summary of unread code doesn't close a row.

**PDF metadata as a date: I would not count it.**
- A PDF's creation or modification date isn't a date the city put on the document. A reader never sees it, any re-save changes it, and it says when a file was made, not when the city issued or last confirmed what it says.
- What fixes the version is the fetch: the city posts the file today (fetched 2026-12-10, SHA-256 in `SOURCES.txt`).
- That is enough where a row states what the city's own form or notice says and draws no code rule from it (a form is evidence of itself). It is not enough to rest a code duty on.
- The 2026 Schedule of Fees doesn't depend on metadata: its header prints its resolution and date (m10).

| Row | VERIFIED after this round? | Why, or what it waits on |
|---|---|---|
| `edu-weeds-fort-morgan` | **Yes** (after m1, m2 and the rule 80 reads) | Every rule is in Nos. 1281 and 1320 (dated, signed, printed whole) or the statutes. The Weeds page and FAQ (owner, tenant or agent) are attributed and draw no duty the code doesn't already put on the owner. The abatement fees come from the dated 2026 schedule; the 2027 sentence is attributed to the November 3 minutes. |
| `edu-nuisances-junk-fort-morgan` | **Yes** (after m1, m3) | Nos. 1281 and 1320. The Nuisance page's advice is attributed and is the city's own request, not a summary of code. |
| `edu-vehicles-fort-morgan` | **Yes** (after m1) | No. 1281 (6-1-150, 6-1-10). The Abandoned Vehicles and Parking pages are attributed descriptions. |
| `edu-building-maintenance-fort-morgan` | **Yes** (after m1, m4) | Nos. 1281 and 1337 (dated, signed, read on the images) and 38-12-503 read whole. Residual: the 2018 Plumbing and Fuel Gas Codes rest on the Building Department page (attributed; No. 1337 doesn't touch them; no duty is drawn from them). |
| `edu-trash-rollouts-fort-morgan` | **Yes** (after m6) | The handout prints its own date (December 4, 2025) and prints 15-1-60(b) whole. 6-1-70 and 6-1-160 are in No. 1281. The FAQ's dumpster sentence is the city's own rule for its own dumpsters, attributed, citing no section, and asking nothing new of the landlord. |
| `edu-utility-billing-fort-morgan` | **Yes** (after m8), on the reasoning above | It states no code rule. Every fee and penalty it gives is also in the dated 2026 Schedule of Fees, except the $15.00 shut-off-list charge and the shut-off and reminder dates (the Customer Information sheet and FAQ, quoted and attributed). The forms are quoted for what they ask. 38-12-103(1)(b)(II) was read. If Claude Code would rather count only printed dates for the sheet, the row would wait on item 60 (the utility sections) for the 26th and the $15.00 charge alone. |
| `edu-sidewalk-snow-fort-morgan` | **No** | The duty itself (11-1-40(a), (b)) rests on the undated FAQ. The repair duty (11-2-10, 11-2-100) is only the 2017 program's summary. Waits on **item 60** (chapter 11 on Municode). |
| `edu-pet-licenses-fort-morgan` | **No** | The license rule rests on No. 1331. The at-large and rabies sentences are the Animals and Fowl page's summary of 7-2-20 and 7-2-410, and "pet animal" (7-1-20) is undefined. Waits on **item 60** (chapter 7). |
| `edu-contractor-registration-fort-morgan` | **No** | The registration duty and classes rest on the undated Contractor Registration page. The dated schedule shows the fees and fines under 21-12-20 but not who must register. 21-12-20 and 21-1-90 are unread. Waits on **item 60** (chapter 21) and on **the 2027 Schedule of Fees** (its figures are central, and Building Department fees change January 1, 2027). |

## Rule 80: passages for Claude Code to read after applying
- **Weeds, nuisances, vehicles, building maintenance:** the 6-2-40 sentence ("and the responsible party, by failing to abate after notice, is deemed to have consented ..."), against No. 1320 page 5 (image) or `derived/ocr/ord-1320.ocr.txt`.
- **Weeds:** the shortened paragraph ending "So treat the weeds as your duty whoever mows.", which should still read on from the FAQ quote.
- **Nuisances:** the Spring Clean Up clause, against `txt/pg-467-Refuse-Junk.txt`.
- **Building maintenance:** the parenthesis "(Ordinance No. 1337, adopted June 16, 2026, which says the 2024 energy code will be fully enforced July 1, 2026; ...)", against No. 1337 page 13 on the image (no OCR text).
- **Snow:** the title, against `derived/ocr/ord-1281.ocr.txt` 11-1-40(c) ("may cause").
- **Trash:** the large-item sentence, against `txt/pg-399-Sanitation-Department.txt` and `txt/faq.txt`.
- **Pets:** the lease sentence, against `derived/ocr/ord-1331.ocr.txt` 7-4-10(a).
- **Utilities:** the moving-out bullet, against `txt/faq.txt` ("If you have already moved").
- **Contractors:** the fines sentence, against `txt/dc-7327.txt` lines 1994 to 2008.
- **All 9 rows:** the notes ending ("Check round 2 (2026-12-10): ... Round 3 (at most), ...").
- **Citation lines:** the 7 `2026 Schedule of Fees (DocumentCenter/View/7327 ...` lines' notes, against the docx header and footer (`word/header1.xml`, `word/footer1.xml` in `raw/dc-7327`) and `txt/min_03172026-453.txt`.

## Not for this round (the log is read-only here)
- The drafting log's "Code currency" bullet should mention the 2027 Schedule of Fees and the 2026 schedule's printed "Resolution No. 2026-03-03" header.
- Its question-3 lead should say No. 1337 is read whole. Round 1 said the same.

## Apply script
`python3 -I /tmp/claude-1000/s/073765674145/scratchpad/fm2/tools/apply-fort-morgan-r2.py [--dry-run] [--root REPO_ROOT]`

The script:
- edits only named fields of the 9 `-fort-morgan` rows, found by id (LF file), and the notes of 7 named citation lines, found by clause id and citation prefix (CRLF file);
- inserts and deletes nothing;
- checks that every record it touches round-trips byte for byte before editing, and refuses if any old text isn't found exactly once, if a citation edit would touch the status or date fields, or if any argument is unrecognized.

It was tested on a scratch copy of the two CSV files, with `places-CO.csv`, `topics-CO.csv`, `subjects-CO.csv` and `check-local.py` alongside:
- an unrecognized argument refused;
- the dry run left the files' SHA-256 unchanged;
- the real run reported 9 rows, 21 field edits and 7 line edits, and `check-local.py` gave OK;
- only the 9 Fort Morgan records and 7 Fort Morgan citation lines differ from the live files;
- record counts are unchanged (853 and 4,004 records);
- the clauses file has no CR bytes, and the citation file has 4,004 CRLF and no bare LF;
- the quote check gave 81 of 81;
- a second run refused.

A dry run against the live files applies cleanly. Status and last_checked are left alone.
