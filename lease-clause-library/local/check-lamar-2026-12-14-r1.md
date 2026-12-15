# Lamar city (GEOID 0843110): independent check, round 1 (2026-12-14)

Scope: the 10 Lamar rows in `local-clauses-CO.csv` (ids ending `-lamar`; all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS) and their 49 lines in `citations-local-CO.csv` (5299 to 5347), as drafted in commit 407745f, with the drafting record "Lamar city: drafting (2026-12-14)". I didn't draft them. I read them against:

- the saved corpus (`~/local-corpus-build/CO/lamar/`: `raw/`, `txt/`, `ocr/`, `derived/img/`);
- Prowers County's VERIFIED lodging tax row and its corpus (`~/local-corpus-build/CO/prowers-county/`);
- the DR 1003 transcript and the July-December 2026 rate workbook (`~/local-corpus-build/CO/county-lodging-2026-12-02/`);
- the saved 2026 C.R.S. (titles 29, 30, 31, 38 and 39, last match of each heading);
- the parent rows (through `library.py join`);
- today's VERIFIED Fruita, Sheridan and La Junta rows as wording models.

I edited no row, left status and last_checked alone, and made no web request.

**Result: 1 serious and 7 minor findings.** Every row can close after its fixes and a clean round 2. None waits on Municode: each row states its source as what it is (the posted Chapter 30, a posted ordinance, a city or Lamar Light and Power page, a fee schedule, a form, a notice) and points the landlord to Municode or the city for the current text.

## Integrity

- **Hashes.** All 107 `raw/` files in `SOURCES.txt` check out (`sha256sum -c` from `raw/`: 107 OK, 0 failures).
- **Page images.** I read the drafter's PNGs and rendered my own with `pdftoppm` (scratchpad):
  - Table 30-D, residential schedule of uses (`derived/img/ch30-25-tableD.png`; my render of PDF page 25). Accessory dwelling units are P in A-L, R-1, R-2 and R-3, C in M-H, and N in O-E and E-A. Single-family homes are P in every district but E-A, where they are N. Short-term rentals are P in every district but E-A, where they are N. Accessory buildings are C in O-E. "Uses not listed" is C in every district. Note 1 is "in addition to all other applicable standards". Confirmed.
  - Table 30-B (my render of PDF page 21). Side setbacks for a primary building: A-L 15, O-E 10, R-1 7, R-2 5, R-3 5, M-H 10. Side setbacks for a detached accessory building: 15, 10, 5, 5, 5, 5. Rear setbacks for an accessory building: 25, 10, 10, 5, 5, 5. Density (lot area per dwelling unit): A-L 2 ac, O-E 21,780, R-1 8,000, R-2 2,000, R-3 1,500, M-H 2,000. Confirmed.
  - Rate and Fee Schedule, printed page 2 (`fees-03.png`): Hotel/Motel $19.00, plus a per-room charge of $4.50, "as set forth in Ordinance 987". Confirmed.
  - Rate and Fee Schedule, printed page 16 (`fees-17.png`):
    - Impoundment: $25.00 or $35.00 "Each Time Less Than 24 Hours", and $35.00 or $45.00 "Each Day Over First 24 Hours".
    - Dog running at large: a warning, then $50.00, then $100.00, counted per year.
    - The Administrative Fee "(City Clean-up Fee plus equipment and manpower)": $250.00, $500.00 and $1,000.00.
    - Confirmed.
  - Rate and Fee Schedule, printed page 23 (`fees-24.png`; the OCR file marks it as `fees-23.png`). The general labor rate is $26.25 an hour. There is also a line of its own, "CODE ENFORCEMENT (MOWING/DEBRIS CLEAN UP) Labor Only, Equipment / disposal will be additional Per Established Rates", at $37.00 in the "Hourly Rate" column. See S1.
  - Ordinance No. 1233 is posted as HTML text on the Chicken License page, not as a PDF, so I read it in the saved page. I rendered the Chicken License Application PDF (one page): "DO YOU RENT PROPERTY? ... IF YES PROVIDE WRITTEN CONSENT FROM PROPERTY OWNER". Confirmed.
- **DOR workbook.** I read sheets 1 and 2 from the XML. "LAMAR | 170017 | PROWERS | Self-collected | 6.9 | State 2.9 | County 1 | City 3" (confirmed).
- **DR 1003 transcript.**
  - "Prowers County | Prowers County limits | 2% | -" (line 48).
  - Some counties' boundaries name the towns left out: Archuleta, Clear Creek, Dolores, Logan, Montezuma, Ouray, Routt, San Miguel and Sedgwick. Others don't.
  - The transcript copies the Cities with Local Lodging Tax table only for the Boulder- and Weld-area cities. Lamar's line, if there is one, wasn't read; the citations' LEAD line says so.
- **Statutes read** (last match of each heading):
  - 30-11-107.5(1) and (2)(a);
  - 39-26-704(3)(a), (b);
  - 29-35-402 (whole) and 403 (whole);
  - 29-20-111;
  - 31-35-402(1)(f);
  - 31-20-105;
  - 31-15-401(1)(c);
  - 38-12-103(1)(b).
- **Quote check (my own, `scratchpad/lm/qc.py`).** It matched every double-quoted passage in the 10 titles and bodies, normalized for quotes, dashes and whitespace and split at ellipses. It searched `txt/`, `ocr/`, the tag-stripped `raw/*.html`, the Prowers County text, the DR 1003 transcript and C.R.S. titles 29, 30, 31, 38 and 39.
  - Result: 106 passages, all found.
  - I also planted 17 near-misses, kept outside the corpus. All were absent:
    - "Only 4 dogs per household within Lamar city limits"
    - "nine hundred fifty (950) square feet"
    - "A maximum of three (3) related or unrelated people including children may inhabit"
    - "Lamar's 4.00% sales/use tax rate"
    - "complaints within 2 hours"
    - "for less than 28 days"
    - "Persons occupying rental property may present the written permission of the landlord"
    - "for not to exceed 48 hours"
    - "Each week such violation continues"
    - "No watering is permitted on Sundays"
    - "Failure to comply will result in fines"
    - "on or before the 15th day of the month"
    - "allowed per parcel"
    - "or in front of"
    - "2009 International Property Maintenance Code"
    - "does not apply within any county levying a lodging tax"
    - "any dog over four months of age"
- **`check-local.py`:** OK.
- **Parents and topics.** All 10 parent rows exist, are active and are tagged CO, and each row's topic_key matches its parent's. No row says a state row is untrue, so no flag is needed.
- **Research notes in bodyText.** I searched all 10 titles and bodies for "wasn't read", "not read", "unread", "corpus", "LEAD", "not requested", "Cloudflare", "OCR", "drafting", "checker", "page image", "text layer", "scanned", "item 85" and "rule 80": 0 hits. "pages read" (row 1, row 5) and "is on Municode" are the wording the VERIFIED Craig and La Junta rows use; I left them.

## Findings

### Serious

**S1. Nuisance clean-up charges: the general labor rate given where the schedule has a code enforcement rate** (`edu-nuisance-lamar`; drafter's question 6).

- The "Clean-up charges" bullet gives "labor at $26.25 an hour in regular working hours". That is section 17's general labor rate. The same section has a line of its own for this case, on printed page 23 (page image `fees-24.png`): "CODE ENFORCEMENT (MOWING/DEBRIS CLEAN UP) Labor Only, Equipment / disposal will be additional Per Established Rates", at $37.00 in the "Hourly Rate" column. A landlord reading the row would expect the city's clean-up of a nuisance lot to be billed at the lower rate, with no equipment or disposal charges on top. That is the cost the bullet exists to tell them.
- **Fix:**
  1. Body: replace "and labor at $26.25 an hour in regular working hours; the schedule doesn't say when the fee is charged or to whom." with "and, for code enforcement mowing and debris clean-up, labor at $37.00 an hour, with equipment and disposal \"additional Per Established Rates\"; the schedule doesn't say when these are charged or to whom."
  2. Notes: replace "and section 17 (labor $26.25 an hour, OCR)" with "and section 17 read on the page image (derived/img/fees-24.png, printed page 23: 'CODE ENFORCEMENT (MOWING/DEBRIS CLEAN UP) Labor Only, Equipment / disposal will be additional Per Established Rates' $37.00 in the Hourly Rate column; the general labor rate of $26.25 isn't the one used (check round 1, S1))".
  3. Citation line 5330: replace the note "'Administrative Fee (City Clean-up Fee plus equipment and manpower)': $250.00, $500.00, $1,000.00; labor $26.25 an hour." with "'Administrative Fee (City Clean-up Fee plus equipment and manpower)': $250.00, $500.00, $1,000.00; section 17 'CODE ENFORCEMENT (MOWING/DEBRIS CLEAN UP) Labor Only, Equipment / disposal will be additional Per Established Rates' $37.00 an hour (printed page 23, page image)." In the same line's source, replace "(printed page 16 on the page image)" with "(printed pages 16 and 23 on the page images)".
- Question 6: otherwise the Administrative Fee is stated fairly, its trigger left unstated because the schedule doesn't give it.

### Minor

**m1. Taxes: the 3A deduction set beside "rent receipts"; "for other counties"; the county form misread in the notes** (`edu-sales-tax-lamar`; drafter's question 1).

- Rent isn't a service. Putting line 3A's "Deduct all services, which are nontaxable" right after "rent receipts" invites the reader to treat rent as a deductible service, which the instructions don't say. None of the deduction lines (3A to 3K) names rent.
- The row says DR 1003 names the towns left out "for other counties". It does so only for some (for example "Logan County limits (Sterling omitted)"); many others read just "... County limits", as Prowers does.
- The notes, and the drafting record's judgment call 1, set aside the Prowers County Lodging Tax Tourism Panel form's "Combined State/County/City sales tax in Lamar is 8.9%. Lodging Tax is 2% of this" as conflicting with the rate table's 6.9. It doesn't conflict: 6.9 plus the 2 percent lodging tax is 8.9, and the form says the lodging tax "is 2% of this". It is the county's own statement that its lodging tax is counted in Lamar. It supports the row's course; it is undated, so it belongs in the notes only.
- **Fix:**
  1. Body: replace "including \"rent receipts; and all amounts both taxable and nontaxable\", and then deduct \"all services, which are nontaxable\" (line 3A); they don't say" with "including \"rent receipts; and all amounts both taxable and nontaxable\", before the deductions, none of which names rent (lines 3A to 3K); they don't say".
  2. Body: replace "while for other counties it names each town or city left out (DR 1003, July 2026)" with "while for some other counties it names the towns left out, such as \"Logan County limits (Sterling omitted)\" (DR 1003, July 2026)".
  3. Notes: replace drafting call "(5) the Prowers County Lodging Tax Tourism Panel form's 'Combined State/County/City sales tax in Lamar is 8.9%' conflicts with the rate table's 6.9 and isn't used (as in the Prowers County row)." with "(5) the Prowers County Lodging Tax Tourism Panel form (undated; ../prowers-county/txt/lodging-events-app.txt line 60) says 'Combined State/County/City sales tax in Lamar is 8.9%. Lodging Tax is 2% of this': 6.9 plus the county's 2 percent lodging tax, so the county counts its lodging tax in Lamar; it supports the collect course and isn't quoted in the body because it is undated (check round 1, m1)."
  4. At sync, correct the drafting record's judgment call 1 the same way ("conflicts with the rate table's 6.9 and isn't used" → "is 6.9 plus the 2 percent lodging tax, consistent with the course; notes only").
- Question 1:
  - The self-collected 704(3)(a)/(b) paragraph and its "for the courts" sentence match Sheridan's VERIFIED wording (also a self-collected home rule city). Rightly, the La Junta and Fruita 29-2-204(1) form isn't used.
  - Apart from the 3A clause, the "rent receipts" sentence is no wider than the instructions.
  - The county lodging tax course is right. 30-11-107.5(1) excepts only a municipality "levying a lodging tax". DR 1003 gives Prowers' boundary as the whole county with no town omitted. The county's own form counts the tax in Lamar's combined rate. No city lodging tax appears on any city page, form, fee schedule or set of 2026 minutes.
  - Leaving the Hotel/Motel license open ("ask the City Clerk") is right: the schedule names it, and it doesn't say whether it reaches a home.

**m2. The penalty paragraph splits 30-174(b)'s list; "you, as owner, may be answerable"** (`edu-short-term-rental-lamar`, `edu-accessory-dwelling-lamar`, `edu-nuisance-lamar`, `edu-parking-rv-lamar`; drafter's question 2).

- 30-174(b) reads "The owner or tenant of any building, structure, premises or part thereof, and any architect, builder, contractor, agent or other person who commits, participates in, assists in or maintains such violation, may each be found guilty". The row closes the quote after "part thereof" and attaches "who commits, participates in, assists in or maintains" only to "any agent or other person". Read that way, an owner or tenant is guilty whether or not they took part. The section's relative clause is better read as covering the whole list, and the rows shouldn't settle it the other way. In the short-term rental row, "and you, as owner, may be answerable as well" has the same gap.
- **Fix:**
  1. In each of the four rows replace "\"The owner or tenant of any building, structure, premises or part thereof\", and any agent or other person who commits, participates in, assists in or maintains a violation, \"may each be found guilty of a separate offense\"" with "\"The owner or tenant of any building, structure, premises or part thereof, and any architect, builder, contractor, agent or other person who commits, participates in, assists in or maintains such violation, may each be found guilty of a separate offense\"".
  2. `edu-short-term-rental-lamar`: replace "and you, as owner, may be answerable as well." with "and you, as owner, may be charged too if you participate in, assist in or maintain the violation (section 30-174(b))."
- Question 2: rendering 30-39(c)(3)'s double negative by its evident sense, with the printed words shown, is fair. The rest of the row is exact: the definitions, the Table 30-D districts, 30-38(a)(1)'s "if applicable", 30-39(c)(1) and (2), and 30-39(b)(4).

**m3. The ADU's two-person cap: the lease course, aligned with La Junta's VERIFIED wording** (`edu-accessory-dwelling-lamar`, `edu-household-definition-lamar`).

- The ADU row tells the landlord to "Limit the ADU's lease to two occupants, children included". It then says the cap "may raise fair housing questions" and points to the permitted-occupants entry only "before you turn away a household". La Junta's ADU cap is the same 17.40.190(C)(4) wording without "including children". Its VERIFIED household row (check m7 there) gives the cautious course as a choice, adds "get the city's answer in writing first", and says how to apply the cap without discriminating. Lamar's cap names children outright, so the framing matters more here. The household row repeats the cap with no such sentence. And "The one number the code sets" overlooks the boardinghouse's three to 20 persons, stated two sentences earlier.
- **Fix:**
  1. `edu-accessory-dwelling-lamar`: replace "Limit the ADU's lease to two occupants, children included, and name them; a cap that counts children may raise fair housing questions, so see Colorado's entry on permitted occupants before you turn away a household." with "The cautious course is to lease the ADU to no more than two people and name them, or get the city's answer in writing first. The cap counts everyone who lives in the unit, children included; apply it the same way to every applicant, and don't choose or turn away tenants because of whether they're related, have children or have a disability (see Colorado's entry on permitted occupants)."
  2. `edu-household-definition-lamar`: replace "The one number the code sets is for an accessory dwelling unit:" with "The one cap the code sets on how many may live in a home is for an accessory dwelling unit:". Then replace "(section 30-39(b)(4); see the city's entry on accessory dwelling units)." with "(section 30-39(b)(4); see the city's entry on accessory dwelling units). The cap counts everyone who lives in the unit, children included; apply it the same way to every applicant, and don't choose or turn away tenants because of whether they're related, have children or have a disability (see Colorado's entry on permitted occupants)."
  3. Notes (ADU row): replace drafting call "(4) the two-person cap counts children: per today's lesson the row points to Colorado's permitted occupants entry rather than stating a fair housing conclusion" with "(4) the two-person cap counts children: the cautious course and the equal-treatment sentence follow La Junta's VERIFIED household row, with the pointer to Colorado's permitted occupants entry and no fair housing conclusion (check round 1, m3)".

**m4. Household: 30-37's "if" made "only if"** (`edu-household-definition-lamar`; drafter's question 4).

- 30-37 says an unlisted use "may be considered a conditional use in that zone district if the Administrator determines, in writing, that the proposed use is substantially similar to a use specifically described". Table 30-D also marks "Uses not listed" C in every residential district, with no condition. "Only if" adds a limit that neither the section nor the table states.
- **Fix:** replace "and an unlisted use may be considered a conditional use only if the Administrator determines in writing that it is substantially similar to a listed one (section 30-37; Table 30-D)." with "the table marks \"Uses not listed\" as a conditional use in every residential district, and section 30-37 says an unlisted use \"may be considered a conditional use in that zone district if the Administrator determines, in writing, that the proposed use is substantially similar to a use specifically described in that particular zone district\" (Table 30-D; section 30-37)."
- Question 4: otherwise the boardinghouse sentence is no wider than 30-6. It speaks of rooms "with meals", as the definition does, and doesn't read as a limit on an ordinary lease. The family definition is stated as setting no number, and the 29-20-111(3), (4) paragraph is Fruita's VERIFIED wording.

**m5. Utilities: stopping service by phone after a move dropped** (`edu-city-utilities-lamar`; drafter's question 5).

- The Customer Service page quotes "You must go into the City Complex Utility office", but under "Disconnecting Utility Services" it adds: "The best way ... is to go into the City Complex Utility office ... If you have relocated to another city, you may call the City offices to disconnect service and can verify your account with your driver's license number, or the last 4 digits of your social security number (if on file)." The title and the bullet say service stops only in person. A tenant who has already moved away is exactly who uses the exception.
- **Fix:**
  1. Title: replace "Service Starts and Stops in Person at the City Complex, With Deposits" with "Service Starts and Stops at the City Complex, With Deposits".
  2. Body: replace "to disconnect, the customer signs the paperwork and gives a forwarding address if applicable (Lamar Light and Power's Customer Service page)." with "to disconnect, the customer signs the paperwork and gives a forwarding address if applicable, though a customer who has moved to another city may call the City offices to disconnect and verify the account by driver's license number or the last four digits of a Social Security number on file (Lamar Light and Power's Customer Service page)."
  3. Bullet heading: replace "**Start and stop in person.**" with "**Start and stop at the City Complex.**".
- Question 5:
  - CONDITIONAL is the right rule type: no city source puts a tenant's bill on the owner.
  - Every deposit and fee figure matches the Utilities Board's 2026 Fee Schedule: electric $100; water $94 (3/4") and $155 (1"); connect $25 and $27; non-pay disconnect $20 and $20; after hours $40 and $61 "(After 3:00 pm)"; trash $21 to reconnect and $15 to disconnect after non-payment.
  - They also match the city's schedule, sections 14 to 16 (OCR and page): in-city water deposits $94.00 and $155.00; residential sewer in the city $19.00; residential trash in the city $20.50 for the first tub and $15.00 for each added one.
  - The statutes go no further than they should: 31-35-402(1)(f) creates no lien, 31-20-105 applies only "if by ordinance it so elects", and 38-12-103(1)(b)(II) is stated as written.

**m6. Building codes: a statement about the property maintenance code's reach with no source** (`edu-building-codes-lamar`).

- "The property maintenance code sets standards for existing homes, rented ones included" describes the 2006 IPMC's scope, which isn't in the corpus. Nor does the city's page say how it applies that code. The page says only that the Building Department "is enforcing" it. The rest of the row states the page as the page's: the code list, the 3-mile reach, the permit rule with the page's quotations of 6-2 and "6.5", the DORA inspections and the contractor license.
- **Fix:** replace "The property maintenance code sets standards for existing homes, rented ones included; check the Municipal Code for the ordinances adopting these codes and any local changes." with "The page doesn't say how the city applies the property maintenance code to homes already built, rented ones included; check the Municipal Code for the ordinances adopting these codes and any local changes, and ask the Building Department."

**m7. Citations: lines missing for sources the bodies use** (`edu-sales-tax-lamar`, `edu-dogs-chickens-lamar`).

- Row 1 rests "Lamar is a home rule city" on the 2025 zoning ordinance, but none of its citation lines names the ordinance. Row 8 quotes the Municipal Court page's "Codified through Ordinance No. 1273" and says "the zoning code was replaced in 2025", but cites neither page. Row 1's notes also rely on the county form after m1.
- **Fix (add these lines, CRLF, 10 fields):**
  1. `edu-sales-tax-lamar,LANDLORD_EDUCATION,0843110,"City of Lamar, Ordinance repealing and replacing Chapter 30 (posted copy, unsigned and unnumbered, dated 10/14/2025; the city's page calls it ""Ordinance No. 1283 - Series 2025"", approved on second reading 11/17/2025, in effect 12/17/2025), https://ci.lamar.co.us/files/71754d129/Ord.+No.+_%2C+Series+2025+Chapter+30+Repeal+Replace.pdf, read 2026-12-14",READ,NEEDS_REVIEW,,2026-12-14,,"Recital 'Home Rule Municipal Chater' [sic]; Section 3 'Pursuant to the City of Lamar Home Rule Charter Section 5-4 and 5-9'."`
  2. `edu-sales-tax-lamar,LANDLORD_EDUCATION,0843110,"Prowers County, Lodging Tax Tourism Panel, Special Events Funding Application (undated PDF), saved for the Prowers County unit (../prowers-county/raw/lodging-events-app.pdf), read 2026-12-14",READ,NEEDS_REVIEW,,2026-12-14,,"'Combined State/County/City sales tax in Lamar is 8.9%. Lodging Tax is 2% of this' (6.9 plus the county's 2 percent lodging tax); notes only."`
  3. `edu-dogs-chickens-lamar,LANDLORD_EDUCATION,0843110,"City of Lamar, Municipal Court page, https://ci.lamar.co.us/municipal-court, read 2026-12-14",READ,NEEDS_REVIEW,,2026-12-14,,"'LAMAR, COLORADO MUNICIPAL CODE Codified through Ordinance No. 1273, enacted September 23, 2024. (Supp. No. 3)'; links the code to Municode."`
  4. `edu-dogs-chickens-lamar,LANDLORD_EDUCATION,0843110,"City of Lamar, Chapter 30: Zoning Code page, https://ci.lamar.co.us/chapter-30-zoning-code, read 2026-12-14",READ,NEEDS_REVIEW,,2026-12-14,,"'Changes were approved on second reading by the Lamar City Council on 11/17/2025 ... They went into effect on 12/17/2025.' (Ordinance 1233's zone names predate it.)"`
- READ and LEAD are otherwise right. Every Municode line is a LEAD. The DR 1003 cities line is a LEAD. Every source the bodies quote has a READ line once these are added.

## Drafter's questions

1. **Taxes (Q1):** see m1. The 704(3)(a)/(b) paragraph is Sheridan's VERIFIED self-collected wording. "Rent receipts" is no wider than the instructions once the 3A clause is reworded. The county lodging tax course is right, and the county's own form supports it.
2. **Short-term rentals (Q2):** the double negative is fairly given. Tie "you, as owner" to 30-174(b)'s conditions (m2).
3. **ADU (Q3):** the "may not hold" items are right. They are (b)(3)'s added space under 403(2)(a), where 403(3)(a) still lets the city require an existing space to be designated; the O-E "N"; and the M-H "C" with its public hearing, where single-family homes are "P", under 403(1) and 402(5)(a)(II). None of these falls under 402(18)(a) to (f) or 403(2):
   - Alley access isn't a design or dimension standard in 402(18).
   - The two-person cap is an occupancy rule (see m3).
   - The permanent foundation and city utilities apply to every ADU alike, so they aren't 402(18)(f)'s stricter standard for factory-built units; 403(3)(i) also keeps local utility codes.
   - Leaving mobile homes and RVs out of the definition is a definition matter of the kind 403(3)(l) allows.
   - The rule that a detached unit go "in or above a garage or lawful accessory building" isn't on 402(18)'s list either.
   - One thing the row doesn't mention: Table 30-B's density standard (lot area "per dwelling unit", 8,000 square feet in R-1, 2 acres in A-L) would, if it counts an ADU, work like a stricter lot size for an ADU (402(18)(e)). The code doesn't say whether it does. "Ask the Building Department which standards it applies" covers it, so no change is needed.

   The setback sentence is right (Table 30-B, my render). 402(5), (9), (18) and 403(2), (3), (4) are worded as the statute words them.
4. **Household (Q4):** see m4. The boardinghouse sentence is otherwise no wider than 30-6, and it doesn't read as a lease limit.
5. **Utilities (Q5):** yes on both (see m5 for the dropped phone-disconnect sentence).
6. **Clean-up fee (Q6):** the Administrative Fee is stated fairly; the labor rate needs S1.
7. **Chickens (Q7):** yes on both counts.
   - A home with an ADU is a fair example under 4-93(d): 30-6 defines an ADU as an "independent residential dwelling unit", so such a lot holds two dwelling units.
   - The zone paragraph is right: Ordinance 1233 names "A-1, E-A and O-E" and a special exception in R-1, R-2 and R-3, and the 2025 Chapter 30 renamed the districts.
   - 4-93(d) and (e) are quoted exactly, and the application asks a renter for the owner's written consent.
8. **Parking (Q8):** yes. 30-99(a)'s three approvals and its item 4 ("The redevelopment, repair, change of use, or an expansion of less than 25% of an existing structure shall not be subject to the off-street parking requirements below") are stated exactly. 30-84's "residential district", carport or enclosed building, "behind the nearest portion of a building to a street", 24 hours "during loading or unloading", and "living, sleeping or housekeeping purposes" are all kept.

## Checked and agreed, no change

- **Tax row:**
  - home rule, from the ordinance's recital and Section 3;
  - self-collected, 6.9 = 2.9 + 1 + 3, from the workbook;
  - "Lamar's 3.00% sales/use tax rate"; filing by the 20th; "Return must be filed even when NO tax is due."; the penalty of 10 percent of line 11 and interest of 1 percent a month;
  - the $10.00 license for 2026 and 2027;
  - 30-39(c)(1);
  - 30-11-107.5(1) quoted;
  - DR 1485.
- **STR row:**
  - 30-6's short-term rental and vacation rental definitions;
  - the Table 30-D districts and note 1;
  - 30-38(a)(1);
  - 30-39(c)(1) to (3) and (b)(4);
  - the subletting clause's short-term rental bar (the parent `no-sublet-assign` says so).
- **ADU row:**
  - the 30-6 definition;
  - 30-38(a)(2)'s hearing;
  - 30-39(b)(1) to (6) (the row's quote of (b)(1) stops before "on a permanent foundation", which the definition sentence carries);
  - 30-86;
  - no owner-occupancy rule in 30-39(b).
- **Household row:**
  - 30-6's family, dwelling unit and boardinghouse;
  - 29-20-111(3), (4).
- **Utilities row:**
  - the Lamar Residents and Live in Lamar paragraph;
  - the Utilities Board "created under our Home Rule City Charter to plan, manage, operate, and maintain, and expand the Light and Power Department";
  - bills mailed on the 1st and due by the 10th;
  - the discontinuance notice and "our policy requires your balance be paid in full";
  - reinstatement only in business hours;
  - Resolution No. 26-11-03 as the minutes title it;
  - the FAQs' older figures rightly left out;
  - the security deposit and utility-transfer sentences as in Fruita.
- **Nuisance row:**
  - 30-173(a) to (d) quoted; (d) as printed;
  - the storm cleanup guidelines named as the page's ("Storm Cleanup Policy", "guidelines");
  - the 31-15-401(1)(c) paragraph, in the Fruita home-rule wording, present only here, where 30-173 calls the matter a nuisance. It is rightly absent from the building codes, parking and STR rows; 30-39(c)(3)'s "nuisances" is a standard for short-term rentals, not a nuisance ordinance.
- **Building codes row:**
  - the codes list, which the page itself gives as "2018 Mechanical Code";
  - the 3-mile reach quoted;
  - "A building permit is required except when the type of work is considered to be aesthetic (e.g. painting, changing carpet).";
  - LMC 6-2 and "6.5" as the page quotes them (90 days; two years);
  - the 24-hour inspection notice and DORA's inspections;
  - the contractor license requirements;
  - no rental license or inspection program on any page.
- **Dogs and chickens row:**
  - Secs. 4-23(a), 4-28(b), 4-91(a) and 4-57(a) as the Live in Lamar page quotes them, and its "* ALL MUNICIPAL CODE IS Subject to change by Lamar City Council";
  - the free license with proof of vaccination and mailing address;
  - the shelter page's "City Ordinances" summary named as such;
  - the fee schedule's running-at-large and impoundment fees;
  - Ordinance 1233's ten hens, $50 and $25, no roosters.
- **Parking row:** see Q8.
- **Water restrictions row:**
  - "MANDATORY WATER RESTRICTIONS", "all customers using the City of Lamar's water system", "may result in fines or service restrictions";
  - the days, hours, 3-hour and 15-minute limits, landscaping methods, the pool and fountain ban, hard surfaces and car washing, all as the page prints them;
  - the site-wide notice found in the saved HTML;
  - named as a notice.
- **Penalties:**
  - 30-174(a) is quoted in every Chapter 30 row that has a penalty paragraph (see m2 for (b));
  - Ordinance 1233's "Section I-21" isn't stated as a fine;
  - no row states a fine amount, because 1-21 is on Municode.
- **"Not drafted" list:** agreed. No rental license, registration or inspection; no noise, snow or smoking rule on the city's pages; 30-39(n) is a placement rule for owners. Prowers County's rows reach only unincorporated land.

## Closing test

- **Can close after their fixes and a clean round 2:**
  - taxes (m1, m7);
  - short-term rentals (m2);
  - ADU (m2, m3);
  - household (m3, m4);
  - utilities (m5);
  - nuisance (S1, m2);
  - building codes (m6);
  - dogs and chickens (m7);
  - parking (m2);
  - water restrictions (no change).
- **Must wait:** none. Municode stays a LEAD on each row and holds none of them. The chapters that would add to the rows later:
  - Chapter 1, Sec. 1-21 (general penalty);
  - the sales and use tax chapter and any lodging tax;
  - the business license chapter (Ordinance 987, including the Hotel/Motel license's reach);
  - Chapter 4 (animals: Secs. 4-23 to 4-93, the source of the three-dog limit and the pit bull rule);
  - Chapter 6 (Secs. 6-2 and 6-5, and the ordinances adopting the listed codes, including the 2006 IPMC and any amendments);
  - the water, sewer, electric and sanitation chapters (owner responsibility, nonpayment, any lien or certification ordinance, water restriction stages);
  - the nuisance, weed, snow and sidewalk, noise, and traffic and parking chapters;
  - the ordinances after No. 1273, including No. 1283 as signed.

Round 1 isn't clean, so a round 2 is needed.
