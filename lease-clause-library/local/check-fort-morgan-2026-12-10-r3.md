# [Local law] Fort Morgan city (GEOID 0827810, Morgan County, home rule): independent check, round 3 of 3 (2026-12-10)

Checker: a fresh Claude Code agent, read-only on the repo apart from this report. Nothing was fetched from the web. Page images were rendered to scratch a few at a time, read as images and deleted. Status and last_checked are not touched.

## Result
- **Rows checked:** the 9 rows ending `-fort-morgan` (found by id in the live `local-clauses-CO.csv`), with round 2's edits applied. **Citation lines:** the 75 Fort Morgan lines, with the 7 dc-7327 lines read closely.
- **Findings: 0 serious, 0 minor. This round is clean:** no finding changes what any row tells a landlord. No apply script is needed, so none was written.
- **Observations (no change now):** 3, below (o1 to o3). Two are for the code read that already holds the contractor and pet rows; one is a notes-only point Claude Code may take or leave at close.
- **Can be VERIFIED now, after Claude Code's rule 80 reads of round 2's applied edits (listed at the end):** weeds, nuisances, vehicles, building maintenance, trash, utility billing. All six: **yes**.
- **Still wait on needs-taylor item 60:** snow, pets, contractor (the contractor row also on the 2027 Schedule of Fees). What the code read must confirm is listed below.
- `check-local.py` on the live files: OK. `git status` shows no change to the library files from this round.

## What was read
- `docs/local-law.md`; the decision log's three Fort Morgan sections (drafting, round 1 applied, round 2 applied); rounds 1 and 2's reports; Steamboat Springs' and Glenwood Springs' round 3 reports (the closing test).
- **Page images (rendered, read, deleted):**
  - Ordinance No. 1320 page 5 (6-2-30(c), 6-2-40(a) and (b), Section 7, first-reading signatures);
  - Ordinance No. 1337 pages 11, 12, 13 (21-9-10; 21-9-20(b), "[A] 105.2 Work Exempt from permit"; 21-11-10) and 16 (the clerk's certificate: second reading and adoption June 16, 2026);
  - Ordinance No. 1281 pages 6 and 7 (6-2-10 to 6-2-60 as enacted).
- **OCR text, read whole:** Nos. 1281 (its OCR pages), 1320 and 1331, including 1320's recitals and clerk's certificate (adopted November 4, 2025) and 1331's (February 17, 2026).
- **City documents, read for every sentence that uses them:** the Weeds, Code Enforcement Officers, Nuisance, Abandoned Vehicles, Parking, Sanitation Department, Building Department (all five saved copies agree), Contractor Registration, Gas Appliance and In Brief pages; the Municipal Court Authority page; the FAQ (weeds, snow, dumpsters, large items, Spring Clean Up, utility deposit, billing, moving out, at large, vicious dog, contractor registration and fine); the rollout handout; the Sidewalk Replacement Program; the utility application, Home Owners Statement, Property Disclosure form and Customer Information sheet; the Utility Billing Schedule of Fees (dc-10174); the 2026 Schedule of Fees (`txt/dc-7327.txt`, Code Enforcement, Police and Building sections, and the docx header and footer); the minutes of March 3, March 17, November 3 and November 17, 2026 and the December 1, 2026 agenda (fee and code items).
- **Statutes, saved 2026 C.R.S., read whole:** 38-12-503 (1) to (14); 38-12-103 (1) to (3.5); 13-10-103; 13-10-113; 31-15-401(1)(a) to (d).
- **Library rows for comparison:** `landscaping-irrigation`, `snow-removal`, `parking-vehicle-rules` (shared.csv) and the parent `edu-municipal-utility-lien-co` (CO.csv); `edu-property-maintenance-code-alamosa` (the habitability paragraph is byte-identical to Fort Morgan's); `check-repair-notice-2026-12-10-r2.md` (that fix closed clean).

## Quotes and near-misses
- **Quote check** (`fm3/tools/qc3.py`, `python3 -I`, my own): every double-quoted passage of 12 or more characters in the 9 titles and bodies, lowercase alphanumerics, against `txt/`, `derived/ocr/` and C.R.S. titles 12, 13, 31 and 38: **81 found, 0 missing.**
- **Planted near-misses: 18, all absent**, among them:
  - "within twenty-four (24) hours after being notified orally";
  - "the responsible party is deemed to have consented to abatement by the owner";
  - "is unmanaged and exceeds eight (8) inches in height";
  - "after 5:00 p.m. the night before the day of the collection"; "not later than 9:00 p.m. the day of collection"; "a minimum of four (4) feet from each other";
  - "utilities will be shut off on the 25th"; "deposit is applied after customer has paid 12 consecutive"; "leave utilities turned off between renters"; "These charges are lienable if not paid";
  - "validly existing as a statutory city"; "a court of record that hears felony and traffic offenses";
  - "Any vehicle parked on public property except on a weed-free surface";
  - "which will be fully enforced July 01, 2025";
  - "Homeowners doing their own work, who must own or reside in the residence".
- **No. 1337** has no text layer, so its paraphrases were read on the page images (21-2-10 and 21-7-10 were read on images by rounds 1 and 2; 21-11-10 and the certificate by me).

## 1. Round 2's edits, checked fresh: all hold
- **6-2-40 (weeds, nuisances, vehicles, building maintenance): holds.** Page 5 image, underlined new text of 6-2-40(b): "The reasonable cost of any City-performed abatement will be charged to the owner, occupant, or person responsible. By failing to abate the nuisance after notice, the responsible party is deemed to have consented to abatement by the City and to the assessment of costs." The four rows now read "the reasonable cost is charged to the owner, occupant or person responsible, and the responsible party, by failing to abate after notice, is deemed to have consented to abatement and to the assessment of costs (section 6-2-40)". The four sentences are identical. 6-2-40(a)'s new text ("If a nuisance is not abated within the time specified in a notice issued pursuant to § 6-2-30, the City may abate or remove the nuisance using City resources") matches "If it isn't abated in time, the city may abate it". The struck 2023 (a) and (b) aren't used.
- **Curb clause (nuisances): holds.** Nuisance page: "by the trash dumpsters in the alleys, or by the curb for those who do not have dumpsters". Row: "by the alley dumpster, or at the curb where a home has no dumpster, for free pickup" ("at no charge"). The FAQ puts it as "Residents with no alley can place items near the curb"; the row attributes the Nuisance page's wording, which is right as attributed.
- **Energy code date (building maintenance): holds.** Page 13 image, 21-11-10: "2018 2024 edition" (2018 struck), "which will be fully enforced ~~July 1, 2019~~ July 01, 2026". The Building Department page: "enforcing such, will be phased in as outlined in the 2024 IECC Code Adoption Implementation Plan ... with the City currently enforcing the 2018 Energy Conservation Code". The row's parenthesis states both, each with its source. The adoption date is on the clerk's certificate (page 16: "passed, approved and adopted ... on the 16th day of June, 2026").
- **Snow title: holds.** "the City Can Clear It at Your Cost After 24 Hours' Written Notice"; 11-1-40(c): the Chief of Police "may cause" removal.
- **Trash attribution: holds.** "The city asks that large items such as a couch or mattress not be left by the dumpster; call the Sanitation Department to schedule a pickup (Sanitation Department page; FAQ)." Sanitation page: "please do not leave it by your dumpster"; FAQ: "please DO NOT leave it by your dumpster". (The Sanitation page names the Streets & Sanitation Superintendent's number, the Nuisance page "the Sanitation Department"; either way the row's "call the Sanitation Department" is right.)
- **Pets sentence: holds.** No. 1331, 7-4-10(a): "within thirty (30) days of acquisition of said pet animal, or within thirty (30) days of the owner moving into the city whichever occurs last". Row: "within 30 days of the tenant's moving into the city or of getting the pet, whichever is later (a move within the city doesn't start a new 30 days)". See o2 for one point for the code read.
- **Utility moving-out bullet: holds.** FAQ: "You will need to sign an order with the Utility Billing Office ... If you have already moved, a letter or fax with your name, old address, new address, and your signature will be acceptable. You will be responsible for utilities until they are taken out of your name." Row matches.
- **Contractor fines: hold.** dc-7327: permit fine "The greater of $150.00 or 25% of Permit Fee / Fine is assessed in addition to cost of permit"; "Working w/o Contractor Reg. $75.00 / Fine is assessed in addition to cost of registration"; "Work w/o Required Inspection(s) $50.00 / Per Occurrence". The row puts each "on top of" where the schedule does. The FAQ's "$100.00 or 25%" is attributed as the undated FAQ's.
- **dc-7327 notes (7 citation lines): hold.** `word/header1.xml` reads "EXHIBIT A to RESOLUTION NO. 2026-03-03 – MARCH 3, 2026"; `word/footer1.xml` "Fee Schedule Exhibit A to Resolution No. 2026-03-03 – Mar. 03, 2026". The March 3, 2026 minutes have no fee item; the March 17 minutes record "RESOLUTION AMENDING AND APPROVING THE 2026 SCHEDULE OF FEES" (dogs $100, cats $35, feral cats $10, microchipping $35), and the schedule's Animal Adoption lines match ($100, $35, $10). The 2025 Resolutions page lists "Resolution No. 2025-10-02 - Adopting the 2026 Schedule of Fees". "A Word document" is right.

## 2. Full pass over the six closing rows
Every sentence was read against its source. Nothing in these six rows rests only on an undated page or on a page's summary of unread code, except attributed statements no rule depends on (listed per row).

**Weeds (`edu-weeds-fort-morgan`): right.**
- 6-1-100 as added by No. 1320 Section 4 (OCR and the round 2 reading of its images): the six bullets, the presumptions A and B, C (right-of-way), D (exception). Noxious weed: 6-1-10 as enacted by No. 1281 ("listed on the Colorado Agricultural Commissioner's 'A,' 'B' or 'C' noxious weed list, as amended").
- Notice paragraph: 6-2-30(a) to (c) and 6-2-40 against No. 1320 (OCR; page 5 image); 6-2-50 and 6-2-60 against No. 1281 pages 6 and 7 (images); 6-1-170(a), (b) against No. 1320's OCR ("No notice shall be required for summons or complaint"; "beginning once notice has been given under Article 2. Fines may be assessed for each day until the violation is corrected").
- Fees: dc-7327 Code Enforcement ("When a property owner has been properly notified ... in addition to the actual costs of abatement ... weeds, junk, snow removal, etc."; $200.00, $500.00, $1,000.00). The 2027 sentence matches the November 3, 2026 minutes; nothing in the November 17 minutes or the December 1 agenda touches fees in the rows (the December 1 item is water and wastewater rate studies, which no row states).
- Attributed, no rule depends on them: the Weeds page (owner, tenant or agent; sidewalks and alleyways) and the FAQ ("must be cut close to the ground ..."). The advice to treat the weeds as the landlord's duty is the stricter course, and the sidewalk and alley edges are also reached by 6-1-100(6)C (dated) and 31-15-401(1)(d).
- The landscaping clause sentence matches `landscaping-irrigation` ("Unless Landlord provides landscaping service, Tenant is responsible ... including lawn mowing").

**Nuisances (`edu-nuisances-junk-fort-morgan`): right.**
- 6-1-30(a) as amended (No. 1320); 6-1-40, 6-1-10 (Junk, Refuse), 6-1-70(a) to (c), 6-1-80(a), 6-1-90, 6-1-120 against No. 1281's OCR, word for word where quoted and fairly where paraphrased (Refuse's list is shortened with "among much else").
- The Nuisance page's list and requests are attributed and are the city's own requests, not a summary of code.
- The notice, home rule and penalty paragraphs are the same as the weeds row's.

**Vehicles (`edu-vehicles-fort-morgan`): right.**
- 6-1-150(a), (b) and 6-1-10 (Inoperable vehicle) quoted whole against No. 1281's OCR.
- The Abandoned Vehicles page (moved "on a regular basis", the street sweeper, the signs officers look for) and the Parking page are attributed descriptions.
- The parking clause sentence matches `parking-vehicle-rules` ("Only operable, currently registered passenger vehicles may be parked at the property").

**Building maintenance (`edu-building-maintenance-fort-morgan`): right.**
- 6-1-130 and 6-1-140(a) to (c) against No. 1281's OCR: every standard in the bullets is in the text, and 6-1-130's list ends "and endangers the health and safety of the public".
- The codes sentence: the Building Department page lists the 2024 Building, Residential, Mechanical, Fire, Existing Buildings and Energy Conservation Codes as adopted by No. 1337, and the 2018 Plumbing and Fuel Gas Codes. No. 1337's own date for the IECC is stated beside the page's phase-in (above). The 2018 Plumbing and Fuel Gas Codes rest on the page alone; they are attributed and no duty is drawn from them.
- **Habitability paragraph, against 38-12-503 read whole:**
  - "written notice from a governmental entity" is notice: (3)(e)(I).
  - 24 hours where the condition materially interferes with life, health or safety; 72 hours "where the residential premises are uninhabitable as described in section 38-12-505 or otherwise": (2)(b)(I)(A), (B). The row's "72 hours otherwise" covers both.
  - The comparable unit or hotel room "at the request of the tenant and within twenty-four hours after the tenant's request": (4)(a)(II). The row leaves out (4)(a)(II)'s second trigger (a 38-12-505(4)(l) condition), as the Alamosa paragraph does; the row doesn't say the list is complete ("This adds to your repair duties ... see Colorado's entries").
  - Begin, keep at it as needed, finish within a reasonable time: (2)(b)(I) to (III). "And by the time the notice gives" is the city notice's own time, not a statute claim.
  - The 7- and 14-calendar-day presumption "unless you show one of the reasons it allows": (3)(a)(II)(A), (B) and (3)(b)(I).
  - Left to the state rows, as the repair-notice fix chose and its round 2 accepted: (6)(a)(I)'s 24-hour contact duty, (3)(a)(I), (9).
  - The paragraph is byte-identical to `edu-property-maintenance-code-alamosa`'s, and the repair-notice fix that wrote it closed clean in its round 2.
- The adoption-clause paraphrases (21-2-10, 21-7-10) were read on the images by rounds 1 and 2; I didn't re-render those two pages and found nothing in the text around them that would change that reading.

**Trash (`edu-trash-rollouts-fort-morgan`): right.**
- The handout prints "Updated December 4, 2025" and "Pursuant to Section 15-1-60 of the Municipal Code: (b) ...": every bullet matches (b)2.a to h (4:00 p.m., 6:00 a.m., 8:00 p.m.; right or left of the driveway at the curb line; "two (3) feet"; four feet without a driveway; wheels to the curb; not in the street or on the sidewalk; 45 degrees, bagged above the rim, an additional container; 335 pounds). The "Violations" paragraph is quoted as the handout's.
- Collection days and the holiday shifts are from the handout's opening paragraph.
- 6-1-70(c) and 6-1-160 against No. 1281's OCR, with the city-dumpster exception, the stands and "by a trash hauler".
- Attributed, no rule depends on them: the FAQ's dumpster users ("Any person who resides in the city limits, and is charged for trash collection by the city ... may not dispose of trash generated outside of the city limits") and the large-item request.
- Code currency: no ordinance on the city's lists touches chapter 15 after the handout's date (log, drafting).

**Utility billing (`edu-utility-billing-fort-morgan`): right.**
- The In Brief quote; the application (manager, owner or tenant; both quoted questions; the certification and the tenant's release; 18 or older; no electronic signatures); the Home Owners Statement ("is renting", starting date); the deposit (dc-10174 and the 2026 schedule: "$25.00 per service ... 6 consecutive, monthly bills by the due date", new account or shut off several times); the FAQ's letter of credit; billing on the last working day and due the 10th (FAQ); 10 percent by the 15th, reminders on the 16th, arrangements before the 26th, "utilities will be shut off on the 26th", $15.00, $50.00, $50.00, $100.00 after 4 PM (Customer Information sheet); the reconnect hours (dc-10174: "8:00 am to 4:00 pm, Monday through Friday. At all other hours ... $100"); moving out (FAQ); the Property Disclosure form (a scheduled closing; both quotes).
- **Against 38-12-103 read whole:** (1)(b): "a landlord has actual cause to retain reasonable amounts from the security deposit only for: ... (II) Nonpayment of utility charges". The row's sentence is right. The "except as provided in subsection (3.5)(a)(IV)" lead-in is the bad-faith rule (an unlawful, retaliatory or discriminatory purpose) and doesn't narrow the utility ground.
- **Against the parent `edu-municipal-utility-lien-co` (VERIFIED):** consistent. The parent advises keeping water and sewer in the landlord's name and treating an unpaid utility bill as a deposit deduction only if the lease lists utility charges as a tenant obligation; the row's "say in the lease which city charges the tenant pays" is the same course. The parent's "A home-rule city may have its own billing, deposit and shut-off rules, so check locally" is what this row answers.
- The row states no code rule. The shut-off date, reminder date and the $15.00 charge rest on the undated Customer Information sheet and the FAQ, quoted and attributed; under the log's adopted view (round 2: a posted form or sheet, fixed by the fetch and SHA-256, is evidence of what it says) that is enough. Every other figure is in the dated 2026 schedule.

**Penalty paragraph (8 rows) and home rule sentences (4 rows): right.**
- 13-10-113(1)(a): "three hundred sixty-four days or ... two thousand six hundred fifty dollars"; (1)(b)(I): adjusted "on January 1 of each year". 13-10-103: a home rule city's charter or ordinance may supersede article 10 except the listed provisions, which include (1.5) but not (1). The court-of-record quote (Municipal Court Authority page) and No. 1320's recital (OCR, line 8 to 10) match.
- 31-15-401(1)(c): "a municipal ordinance may impose liability on the owner of real property for a nuisance committed on the property by a tenant in lawful possession of the property only if the municipality notifies the property owner and tenant of the nuisance before a fine or other liability is imposed". The row's sentence matches; "for the courts" stays right.

## 3. Spot-check: five high-stakes rules
1. **24 hours to abate (6-2-30(b)(2), No. 1320).** OCR and image: "direct the responsible party to abate or remove the nuisance within twenty-four (24) hours of service or posting". Row: "within twenty-four (24) hours of service or posting". Match. Ten days only where "the nuisance does not constitute a great and immediate danger" (6-2-30(c), page 5 image): row matches.
2. **Deemed consent and cost (6-2-40(b), No. 1320 page 5 image).** Quoted in section 1. Match.
3. **Parking surface (6-1-150(b), No. 1281).** "Any vehicle parked on private property except on a weed-free surface made of gravel, crushed stone, asphalt or Portland cement concrete." Row quotes it exactly. Match.
4. **Rollout times (15-1-60(b)2.a, b, handout of December 4, 2025).** "after 4:00 p.m. the night before the day of the collection and no later than 6:00 a.m. on the day of collection"; "not later than 8:00 p.m. the day of collection". Row quotes both. Match.
5. **Repair clocks and hotel room (C.R.S. 38-12-503).** (2)(b)(I): "(A) Twenty-four hours, where the condition materially interferes with the tenant's life, health, or safety; or (B) Seventy-two hours, where the residential premises are uninhabitable ... or otherwise"; (4)(a)(II): "a comparable dwelling unit ... or ... a hotel room ... at no cost to the tenant", "at the request of the tenant and within twenty-four hours after the tenant's request". Row: 24 and 72 hours; at the tenant's request and within 24 hours, a comparable unit or hotel room at no cost. Match.

## 4. Lighter pass: snow, pets, contractor
Nothing earlier rounds missed that changes these rows today. Their sentences were read against the sources they cite; the figures and quotes match. They stay NEEDS_REVIEW on the closing test, as round 2 said.

**Snow (`edu-sidewalk-snow-fort-morgan`): waits on item 60.** The code read (chapter 11 on Municode) must confirm:
- 11-1-40(a) and (b): who must clear (owner, tenant, agent in charge), what ("ice, mud, dirt, rubbish and filth" and snow), and when ("immediately" after snowfall, as the FAQ puts it, or a set time), and the punishment in (b);
- 11-1-40(c), (d) as codified (No. 1281 printed them; check they still read "within twenty-four (24) hours after being notified in writing" and cost plus 10 percent);
- 11-2-10 and 11-2-100 (sidewalk repair by the abutting owner, now only from the 2017 program's summary);
- 11-1-10(a), (b) (the obstruction rule's base; (d) cites "Subsection (b)");
- whether chapter 6's abatement article (and so the abatement fees) reaches snow, and the 2027 Schedule of Fees' abatement lines.

**Pets (`edu-pet-licenses-fort-morgan`): waits on item 60.** The code read (chapter 7) must confirm:
- 7-1-20: the definition of "pet animal" (does it reach cats, and other animals?);
- 7-4-10 as codified (No. 1331), and see o2 on a young animal;
- 7-2-20 (at large) and its penalties, now only from the Animals and Fowl page and FAQ;
- 7-2-410 (rabies vaccination), now only named by the page;
- any limit on the number of animals per home (the row says only that "the city's pages give no limit");
- the vicious dog division (the FAQ's definition is attributed) and 7-2-10 (barking, not stated).

**Contractor (`edu-contractor-registration-fort-morgan`): waits on item 60 and the 2027 Schedule of Fees.** The code read (chapter 21) must confirm:
- 21-12 (21-12-20 and its neighbors): who must register, whether an owner working on their own property is exempt, the classes, insurance, and the June 30, 2025 start (no adopting act found on the city's lists);
- 21-1-90 (penalties, named by dc-6377);
- the permit sections as amended by No. 1337, including the permit exemptions (o1);
- the **2027 Schedule of Fees**: registration fees, permit flat fees, and the three fines (the row's figures are the 2026 ones and are central to the row).

## Observations (no change needed now)
**o1. Contractor: No. 1337 prints the city's own permit exemptions for repairs.** Pages 11 to 13 (images): 21-9-20(b) revises the Existing Building Code's "[A] 105.2 Work Exempt from permit", among them "Painting, papering tiling, carpeting, cabinetry, countertops, and similar finish work"; minor electrical repair; replacing a minor gas or mechanical part "that does not alter approval of equipment or make such equipment unsafe"; and under Plumbing, "The stopping of leaks in drains, water, soil, waste or vent pipe" (unless defective pipe must be replaced) and "The clearing of stoppages or the repairing of leaks in pipes, valves or fixtures, and the removal and reinstallation of water closets" where no valves, pipes or fixtures are replaced. The row says nothing wrong (it doesn't say every repair needs a permit), but a landlord would find the list useful. Consider adding it, from the dated ordinance, when the contractor row is reopened after item 60, together with whatever the residential code's own 105.2 says as codified.

**o2. Pets: a pet that turns four months old during the tenancy.** 7-4-10(a) requires a license for a pet "over the age of four (4) months", within 30 days of acquisition or of moving into the city, "whichever occurs last". The text doesn't say when the 30 days run for an animal acquired younger than four months; the row's lease advice inherits that gap. The code read (7-1-20 and 7-4-10 as codified) should settle it; if it doesn't, the cautious lease course is a license within 30 days of the pet reaching four months.

**o3. Building maintenance notes: "(in review)" is now stale.** The notes say the habitability paragraph was copied from the Alamosa row "after the 2026-12-10 repair-notice fix (in review ...)". That fix's round 2 was clean (`check-repair-notice-2026-12-10-r2.md`: "Round 3 isn't needed for these 11 rows"). Notes only; Claude Code can say so in the closing note.

## The closing test, row by row
The test, as Glenwood Springs, Steamboat Springs and round 2 applied it: every rule in a row rests on code printed whole in a dated city document, on the city's own dated ordinance, form, handout or minutes, or on statutes read whole; an undated page or a summary of unread code may carry only attributed statements that no rule depends on.

| Row | VERIFIED now? | Basis |
|---|---|---|
| `edu-weeds-fort-morgan` | **Yes** | Nos. 1281 and 1320 (dated, signed, read on images and OCR); dc-7327 (header-dated exhibit, the March 17, 2026 minutes); the November 3, 2026 minutes; statutes. Weeds page and FAQ attributed, stricter course only. |
| `edu-nuisances-junk-fort-morgan` | **Yes** | Nos. 1281 and 1320; dc-7327; statutes. Nuisance page attributed as the city's requests. |
| `edu-vehicles-fort-morgan` | **Yes** | No. 1281 (6-1-150, 6-1-10); statutes. Abandoned Vehicles and Parking pages attributed. |
| `edu-building-maintenance-fort-morgan` | **Yes** | Nos. 1281 and 1337 (certificate-dated June 16, 2026); 38-12-503 read whole; statutes. The 2018 Plumbing and Fuel Gas Codes and the IECC phase-in attributed to the Building Department page. |
| `edu-trash-rollouts-fort-morgan` | **Yes** | The handout (printed "Updated December 4, 2025", printing 15-1-60(b)); No. 1281; statutes. FAQ and Sanitation page attributed. |
| `edu-utility-billing-fort-morgan` | **Yes** | No code rule stated. The dated 2026 schedule and dc-10174 for fees; the posted forms and sheet for what they say (fetched with SHA-256), attributed; 38-12-103 read whole. |
| `edu-sidewalk-snow-fort-morgan` | No | The duty (11-1-40(a), (b)) rests on the undated FAQ; repair on the 2017 program's summary. Item 60. |
| `edu-pet-licenses-fort-morgan` | No | At large, rabies and "pet animal" rest on the page or are unread. Item 60. |
| `edu-contractor-registration-fort-morgan` | No | Who must register rests on the undated page; 21-12-20 and 21-1-90 unread; the 2027 figures unfetched. Item 60 and the 2027 Schedule of Fees. |

## Rule 80: passages for Claude Code to read before closing
These are round 2's applied edits (this round adds none). I read each against its source and they match; Claude Code reads them for rule 80:
- **Weeds, nuisances, vehicles, building maintenance:** the 6-2-40 sentence ("the reasonable cost is charged to the owner, occupant or person responsible, and the responsible party, by failing to abate after notice, is deemed to have consented ..."), against No. 1320 page 5 (image; or `derived/ocr/ord-1320.ocr.txt` lines 164 to 179).
- **Weeds:** the paragraph ending "So treat the weeds as your duty whoever mows.", against `txt/pg-461-Weeds.txt` and `txt/faq.txt` line 342 onward.
- **Nuisances:** the Spring Clean Up clause, against `txt/pg-467-Refuse-Junk.txt`.
- **Building maintenance:** the parenthesis "(Ordinance No. 1337, adopted June 16, 2026, which says the 2024 energy code will be fully enforced July 1, 2026; ...)", against No. 1337 page 13 and page 16 (images; no text layer) and `txt/pg-350-Building-Department.txt` line 22.
- **Trash:** the large-item sentence, against `txt/pg-399-Sanitation-Department.txt` and `txt/faq.txt` line 247.
- **Utilities:** the moving-out bullet, against `txt/faq.txt` line 264.
- The six rows' notes ending ("Check round 2 (2026-12-10): ... Round 3 (at most), ..."), to be replaced by the closing note.

## Scratch
`/tmp/claude-1000/s/073765674145/scratchpad/fm3/` holds only `tools/` (`qc3.py`, the quote checker, and `near.txt`, the planted near-misses). Page images were deleted after reading. No apply script: there are no fixes.
