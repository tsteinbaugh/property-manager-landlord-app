# [Local law] Cañon City city (GEOID 0811810): independent check, round 3 of 3 (SOP rule 80)

*Checked 2026-12-10 by Claude Code, a fresh agent that didn't draft the rows or run rounds 1 and 2. Read-only on the repo apart from this report. Nothing was fetched from the web. The fixes are in an apply script in the checker's scratchpad (see the end); nothing has been applied. Status and last_checked are left alone.*

## Result

- **Serious findings: 0.**
- **Minor findings: 2.**
  - m1 changes one sentence a landlord reads: the property maintenance code row gains the city's own statement that its 2018 codes were adopted with "amendments and deletions", available from the Building Department.
  - m2 changes notes and citation lines only: a dated 2026 fee resolution backs the contractor and dog license fees.
- **Is the round clean?** Not quite. m1 changes what the property maintenance code row tells a landlord, though only by adding a step: ask for the city's changes to the code. Nothing a row now says was found wrong. Round 2's edits all hold. This is the last round, so Claude Code reads m1's sentence against its source at sync (rule 80; passages below).
- **Can the four rows be VERIFIED now?** Yes for all four: water, marijuana and contractor as they stand, and the property maintenance code once m1 is applied and read. The other seven still wait on needs-taylor item 54.

## What was read

- **Procedure and earlier rounds:**
  - `docs/local-law.md`;
  - the decision log's Cañon City sections (drafting; round 1 applied; round 2 applied);
  - `check-canon-city-2026-12-10-r1.md` and `-r2.md`;
  - Montrose (city)'s round 3 report (its "Code currency" section) and its VERIFIED log section, which give the closing test;
  - needs-taylor item 54.
- **Rows:** the 11 rows ending `-canon-city` in `local-clauses-CO.csv`, found by id. All are LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS, jurisdiction 0811810. The file is LF only (778 records at the time of reading).
- **Citation lines:** the 121 lines for those rows in `citations-local-CO.csv` (CRLF throughout), including round 2's new 18-18-406(3)(a)(II) and dc-209 lines.
- **Corpus** (`~/local-corpus-build/CO/canon-city/`; `txt/`, `ocr/`, and PDF metadata with `pdfinfo`):
  - **Handouts and code:** dc-455 (marijuana handout: the summary box and the code text, whole); dc-1970 (UDC 17.05.020(C), 17.05.070.B, 17.05.140.B, 17.05.150.F, 17.13 definitions).
  - **Forms and documents:** dc-209, dc-211, dc-749, dc-3498 and dc-4004 (Ordinance No. 19, Series of 2025, Schedules D, F and G).
  - **Pages:** Billing & Rate Changes (p_185); Building Department (p_176, p_383, p_442); 2018 International Codes (p_478); Contractor Licensing Information (p_188); the FAQ answers the rows use (p_437); Municipal Court (p_313); City Departments (p_149); Fines & Fees Schedule (p_330).
  - **Council packets:** November 2 and 16, 2026 (the Ordinance 19 of 2026 bill); December 7, 2026 (draft minutes of November 16).
  - **New this round:** the June 15, 2026 packet (Resolution No. 5, Series of 2026, the Master File Fee Schedule; draft minutes of June 1); the July 6, 2026 packet (draft minutes of June 15); the titles of every 2026 ordinance named in the June to December packets; and the April 22, 2026 Planning Commission packet's Municode printout of Table 17.03.040.B (Supp. No. 13, created 2026-03-02).
- **Saved 2026 C.R.S., read whole:**
  - 18-18-406(3) ((a) to (c));
  - 38-12-503(1) to (4)(a);
  - 38-12-103(1)(a), (b);
  - 12-115-116(1) to (5);
  - 12-155-118(1) to (6)(b);
  - 13-10-103 and 13-10-113;
  - 31-15-401(1)(c), (d).
- **Parents** (`library.py join` to a scratch copy, since deleted): `edu-cannabis-co` and `edu-municipal-utility-lien-co`; and, by title, Colorado's utility-transfer entry (`utility-transfer-reimbursement-co`). Also the VERIFIED `edu-home-marijuana-grow-fremont-county` and `edu-home-marijuana-grow-alamosa`, for the 18-18-406 sentence.

## Checks run

- **Quotes:** all 59 double-quoted passages of 12 characters or more in the 11 titles and bodies were found in `txt/`, `ocr/` or the saved C.R.S. (lowercase alphanumerics; `cc3/tools/qc.py`). After m1 on a scratch copy there are 60, all found.
- **Planted near-misses:** 41 false forms against 52 true ones (`cc3/tools/pairs.txt`), mostly in the four closing rows. Every true form was found, and every false form was absent.
  - One planted form ("required for Trades Licenses") was a substring of the true form ("not required for Trades Licenses"). It was a bad plant, discarded, and isn't counted above.
  - Examples of the false forms:
    - marijuana: twelve plants for persons "eighteen (18)" or in the same "dwelling unit"; a maximum of "eighteen (18)"; "more than six marijuana plants" under 18-18-406; "twenty-four" for knowingly allowing; local law that merely "permits" (without "expressly"); an "enclosed or locked" space; "drywall" or "fire code" in (j); entry "except through a locked door"; "jointly liable"; "the owner of the premises" for "that owner"; a "one thousand" minimum fine; "four (4)" mature plants; "ten (10)" feet; a fee "shall be charged"; inspections "twice annually"; chemicals in "any area";
    - water: bills in "the name of the tenant"; due dates swapped (25th and 26th); auto pay on "the preceding business day"; "the tenant" or "the occupant" of each connection; Ordinance 19 "Tabled" or "Denied"; "verbal permission"; sewer "provided by the City";
    - contractor: a "$150.00" fee; "A or B" without C; a "30-day" or "will be" wait; "June 30th" expiry; a license within thirty days of beginning work; "tenant or contractor"; a list updated "once a week"; "load-bearing walls";
    - property maintenance code: "2021" or "2024 Editions"; "2021 edition codes"; adoption on "January 1, 2020"; permits issued by the city's Building Department;
    - penalty: a "statutory municipality"; City Code "1.24.010".
- **Research wording in titles and bodies:** none found.
- **Every "must", "only", "may not" and "never" in the four closing rows** was read against its source. None is wider than its source.

## Round 2's edits, read fresh

- **Marijuana, the twelve-plant sentences (s1).**
  - **The handout's sentence:** the summary box (dc-455) reads "if grown by or for multiple persons twenty-one (21) years of age or older residing in the same primary residence, a maximum of twelve (12) plants may be grown by or for such persons." The row's "The handout's summary adds that where plants are grown by or for more than one person 21 or older living in the same primary residence, no more than twelve may be grown there" is exact in substance.
    - "adds" is right. The box credits the twelve to "§17.05.020(C), CCMC", but (C)(2)'s own text has only the per-person limits, so the row frames the twelve as the handout's.
    - The box sits under "Recreational:". The row's "21 or older" carries that.
  - **The state sentence:** 18-18-406(3)(a)(II), read whole.
    - (A): "Regardless of whether the plants are for medical or recreational use, it is unlawful for a person to knowingly cultivate, grow, or produce more than twelve marijuana plants on or in a residential property; or to knowingly allow more than twelve marijuana plants to be cultivated, grown, or produced on or in a residential property."
    - (B): it is not a violation "if a county, municipality, or city and county law expressly permits" more than twelve and the plants are "in an enclosed and locked space and within the limit set by the county, municipality, or city and county", except as provided in 25-1.5-106 for a patient or caregiver "with a twenty-four-marijuana-plant-count exception".
    - The row's sentence matches (A) and (B). It is the VERIFIED Fremont County row's wording, with the city words added.
  - **The course:** "and the twelve-plant limit there" holds.
  - **Citation line:** the new 18-18-406(3)(a)(II) line is accurate.
- **Marijuana firewall (m1 of round 2).** (C)(2)(j): "Any secured area within a garage or accessory structure, including all walls, doors, and the roof, shall be constructed with a firewall assembly of green board meeting the minimum building code requirements for residential structures and include material strong enough to prevent entry except through an open door." The row's clause matches. Leaving out "including all walls, doors, and the roof" doesn't narrow it, since the assembly covers the secured area.
- **Storage container list (m2 of round 2), against 17.05.150.F(1) to (5) in dc-1970.** Each part matches:
  - one per lot (1);
  - the site drawing (2);
  - 20 by 8 by 8 feet (3);
  - no encroachment on City property, City right-of-way, neighboring property or sidewalk (4);
  - "an approved hard paved surface between the front property line and the rear building line of the principal building" (4);
  - four feet to the interior side setback property line "or upon the approval by the Zoning Administrator and as agreed upon by written consent by the neighboring property owner" (4);
  - 30 days in any consecutive 12 months, with extensions (5).

  The Supp. No. 13 table (March 2026) still lists "Portable outdoor storage" under 17.05.150.F as P.
- **Property maintenance code, the contractor application sentence (m3 of round 2).** dc-209: "The current adopted codes are the 2018 Editions of the IBC / IRC / IMC / IFGC / IECC/ IEBC / ISPSC and IPMC. Effective January 1, 2021."
  - The row's 'lists the 2018 International Property Maintenance Code among "the current adopted codes"' is exact.
  - The new dc-209 citation line is accurate. The PDF was created April 21, 2026 (`pdfinfo`).
- **Water, monthly bills (m4 of round 2).** The Billing & Rate Changes page reads: "Bills will go out approximately on the 26th of the month and will be due by the 25th of the following month. All auto payments will be taken on the 20th of the month or the following business day." The bullet is exact. "Since January 1, 2026" matches the page's "Effective January 1, 2026".

## Full pass over the four closing rows

### Water (`edu-water-billing-canon-city`)
- **Title.** "No One Else Acts on the Account Without the Owner's Written Permission" matches dc-749: "Information may be released and changes in service may be ordered by any individual other than the property/account owner when the City receives the written permission of the property/account owner".
- **The FAQ quote** is exact. It is undated, but the rule it states is carried by dated instruments:
  - Schedule D makes "the owner of each water service connection" the one who pays, in the 2025 ordinance (effective January 1, 2026) and in the 2026 bill (from January 1, 2027);
  - dc-749 equates "the property owner, (the holder of the account)".
- **The FAQ is partly stale.** Its separate "billed quarterly" answer is out of date, and the notes record that it isn't used. The owner-name answer is backed by the ordinance and the form, so this doesn't touch the row.
- **Who pays.** Schedule D's words are exact. Schedules F (multi-unit) and G (outside the city) use the same "owner of each water service connection" words, so the bullet holds for any rental the city serves.
- **Adoption.**
  - 2025 ordinance: adopted December 1, 2025, per the Billing page's dated statement.
  - 2026 ordinance: "Council Adopted, by title only, ORDINANCE 19, SERIES 2026 ... REGARDING WATER RATES", in the November 16, 2026 draft minutes in the December 7 packet.
  - The second-reading bill (November 16 packet) carries the same Schedule D words from January 1, 2027.
- **Who can act.** The quote and the paraphrase of dc-749 are exact.
- **Sewer.** The FAQ quote is exact.
- **Course.**
  - 38-12-103(1)(b)(II) "Nonpayment of utility charges" is exact.
  - The parents `edu-municipal-utility-lien-co` and `utility-transfer-reimbursement-co` exist and say what the pointers claim.
- **No penalty paragraph,** rightly.

### Marijuana (`edu-home-marijuana-grow-canon-city`)
- Every bullet was read against 17.05.020(C)(2)(a) to (q) and (3) in dc-455, and again in dc-1970: same text.
- The (l), (m) and (C)(2)(c) quotes are exact.
- **Paraphrases checked:**
  - (b)'s odd "eighteen (18) years of age and a patient or caregiver" is kept as written;
  - (e) 20 feet, 100 square feet, 10 feet;
  - (f) "attached or detached garage" as "a garage";
  - (k) the yearly invitation to the fire district;
  - (o) "THC or other cannabinoid" as "THC";
  - (q) habitable areas;
  - (3)(a) the $500 minimum up to 1.28.010's maximum;
  - (3)(b) "Every day, or portion thereof, any nuisance exists or continues".
- **The tenant paragraph** stays a reading, with the courts named, as round 1 left it.
- **Penalty paragraph:**
  - 13-10-113(1)(a): "three hundred sixty-four days", "two thousand six hundred fifty dollars"; (1)(b) inflation each January 1;
  - 13-10-103: a home rule city's charter or ordinance may supersede, except the listed provisions;
  - the court and home-rule quotes are exact.

### Contractor (`edu-contractor-license-canon-city`)
- **Application and renewal.** The 5.12 sentence, the fees, the right-of-way license, the ICC exam ("not required for Trades Licenses"), the 10-day wait and the December 31 expiry match dc-209. The subcontractor sentence matches dc-211.
- **Hiring.** The six questions and "updated once a month" match p_188.
- **Permits.**
  - "Please submit ALL permits through the online services portal" and "Electrical and Plumbing permits and inspections are issued and scheduled by the State of Colorado Department of Regulatory Agencies (DORA)" match p_176.
  - The four documents match dc-3498 ("Stamped engineering documentation if removing any walls").
- **State paragraph.** 12-115-116(2), (4) and 12-155-118(2), (6) read whole. The rental-property carve-outs and the maintenance or repair exceptions are kept. This is the VERIFIED Glendale wording.
- **New dated support (m2).** Resolution No. 5, Series of 2026, the Master File Fee Schedule, is "Dated this 15th day of June, 2026". The July 6 packet's draft minutes of June 15 record "City Council adopted, by title only, RESOLUTION 5, SERIES 2026". It lists Contractor Licensing General, Mechanical and Trades ("four licenses max") at "$125.00 per license", authority "Res 13, 2020". The row's fees now rest on a 2026 instrument, not only on the application's PDF metadata.
- **2026 ordinances.** No 2026 ordinance named in the June to December packets touches chapter 5.12. Their subjects: rezonings, soils testing (14.04.030(L)), a vehicle lease, the municipal judge, sales tax, the Committee of the Whole, water and stormwater rates, e-motos and the budget.

### Property maintenance code (`edu-property-maintenance-code-canon-city`)
- **Adoption.**
  - "utilizes the following 2018 edition codes" and the list of eight codes (p_176) are exact.
  - "Effective date of the 2018 Code adoption January 1, 2021" (p_478) is exact.
  - The dc-209 sentence is exact (above).
  - The complaints sentence and the DORA sentence are exact.
- **Habitability paragraph,** read against 38-12-503 whole and 505(1)(b)(XII):
  - 24 hours for a condition that materially interferes with life, health or safety, 72 hours "or otherwise" ((2)(b)(I)(A), (B));
  - the begin, continue and finish course ((2)(b)(I) to (III));
  - 7 and 14 calendar days "after the landlord received notice" ((3)(a)(II)(B), (A)), with the rebuttal ((3)(b)(I));
  - governmental written notice ((3)(e)(I));
  - the comparable unit or hotel room "at the request of the tenant and within twenty-four hours" at no cost ((4)(a)(II)).

  Each is right, on the right condition.
- **m1 (below):** dc-211 says the adopted codes carry city "amendments and deletions".
- **Code edition.** No 2026 packet adopts a newer code edition: no "2021 International" or "2024 International" in any packet.

## Findings

### m1 (minor, landlord-facing). Property maintenance code row: the city's amendments and deletions

**Source.** The Contractor License Renewal Application (dc-211, PDF modified August 6, 2025), which the contractor row already cites, says:

> The 2018 Editions of the International Building Code, International Residential Code, International Mechanical Code, International Fuel Gas Code, International Existing Building Code, International Energy Conservation Code, International Swimming Pool and Spa Code and International Property Maintenance Code were adopted by the City of Cañon City and became effective January 1st 2021. Copies of the amendments and deletions are available by request at the City Building Department. These codes continue to be in effect.

**The fault.** The row tells the landlord to "get a copy of the 2018 edition and check your rental against it". It doesn't say the city adopted its codes with changes, though the city's own document says so. A landlord checking only against the model 2018 text could miss a city change, for example one to a heating or occupancy provision. The notes recognize "local amendments in the adopting ordinance" as unread, but the body is silent.

**Fix:**
- **Body:** after "check your rental against it." add: 'The city also says "Copies of the amendments and deletions are available by request at the City Building Department" (Contractor License Renewal Application), so ask the department for the city's changes to the 2018 codes too.'
  - This states no amendment's content, so nothing unread is summarized.
  - "Also" is right: the city statement adds to the page-based adoption sentences.
- **Citation lines:**
  - Add a READ line for dc-211 on this row.
  - Extend the Title 15 LEAD line's notes (next point).
- **Notes:** one dated sentence.

**Related, notes only.** Ordinance No. 9, Series of 2026, was adopted June 1, 2026 (draft minutes in the June 15 packet). It amended "SECTION 14.04.030(L) OF THE CAÑON CITY MUNICIPAL CODE CONCERNING SOILS TESTING FOR ADDITIONS TO RESIDENTIAL BUILDINGS". That looks like a building code amendment in Title 14. The row's LEAD line and item 54 say "Title 15 (building codes adoption)". The code read should check Title 14 as well as Title 15. The script adds this to the LEAD line's notes and the row's notes.

### m2 (minor, notes and citation lines only). Contractor and dog license fees: a dated 2026 instrument

Resolution No. 5, Series of 2026 (Master File Fee Schedule; dated and adopted June 15, 2026, per the draft minutes in the July 6, 2026 packet) lists:
- Contractor Licensing General, Mechanical and Trades ("four licenses max") at "$125.00 per license";
- Dog License: Spay and Neutered Dogs $12.50, Un-Altered Dogs $22.50, Dangerous Dogs $22.50.

These match the contractor row and the dogs row. Until now the contractor fees rested on the application's PDF metadata (April 2026), and the dog fees on Resolution No. 2, Series of 2022. Nothing in either body changes.

**Fix:** a READ citation line on each of the two rows, and one notes sentence each. The dogs row stays open for its other rules (below).

## Observations (no change)

- **o1. "medical marijuana has its own plant-count rules".** 18-18-406(3)(a)(II)(A) applies "Regardless of whether the plants are for medical or recreational use". The only medical carve-out in (B) is for a patient or caregiver with a 24-plant-count exception under 25-1.5-106. The row's phrase is the VERIFIED Fremont County wording and is loose rather than wrong. The row's course (hold the tenant to the twelve-plant limit) is the cautious course for any household, so nothing a landlord does changes. No edit, consistent with "no re-audits" of Fremont County. If the wording is ever revisited library-wide, "the limit applies to medical plants too, except for a patient or caregiver with a 24-plant exception under C.R.S. 25-1.5-106" is the closer reading.
- **o2. The FAQ is partly stale** (quarterly billing). See the water row above. It matters only for rows whose rules rest on the FAQ alone (dogs, vehicles' heavy-vehicle bullet), which already wait on item 54.
- **o3. Vehicles row, heavy vehicles.** The same FAQ answer also says "Vehicles hauling flammable liquids, explosives, or hazardous materials cannot be stored or parked anywhere within the residential zone districts." Round 1 judged the omission fine. When chapter 12.26 is read for item 54, decide whether that rule belongs in the row.
- **o4. Currency of 17.05.020(C).** The Municode printout of Table 17.03.040.B (Supp. No. 13, created 2026-03-02, April 22, 2026 Planning Commission packet) still lists "Marijuana cultivation for personal use" under 17.05.020.C as P in every residential column. With the March 2025 handout and the June to December 2026 packets, this narrows the unread window for the marijuana row to the 2022 to 2025 ordinances. The script records it in the row's notes.

## Spot-check: five high-stakes rules, each quoted against its source

1. **Marijuana, the twelve-plant limit (C.R.S. 18-18-406(3)(a)(II)(A), (B)).**
   - Source: "it is unlawful for a person to knowingly cultivate, grow, or produce more than twelve marijuana plants on or in a residential property; or to knowingly allow more than twelve marijuana plants to be cultivated, grown, or produced on or in a residential property", unless "a county, municipality, or city and county law expressly permits the cultivation, growth, or production of more than twelve marijuana plants" and the plants are "in an enclosed and locked space and within the limit set by the county, municipality, or city and county".
   - Row: "unlawful to knowingly grow, or knowingly allow, more than 12 plants on or in a residential property, unless a county, municipality, or city and county law expressly permits more and the plants are in an enclosed and locked space within the local limit".
   - **Matches.**
2. **Marijuana, the owner's and lessee's liability (UDC 17.05.020(C)(2)(l), (m), dc-455).**
   - Source: "the owner of the subject premises shall be liable for such conditions and shall be responsible for immediate, full clean-up and correction of such condition" and "In the event there is a lessee of the subject premises, the owner and the lessee shall be jointly and severally liable for such conditions."
   - Row: quoted word for word.
   - **Matches.**
3. **Water, the owner pays (Ordinance No. 19, Series of 2025, Schedule D, dc-4004; and the 2026 ordinance's adoption).**
   - Source: "on and after January 1, 2026, the owner of each water service connection making water service available to a residential structure (and/or other permitted residential accessory structure or use) shall pay on a monthly basis the Meter Charge ... and for water consumption". The December 7, 2026 packet's draft minutes of November 16: "Council Adopted, by title only, ORDINANCE 19, SERIES 2026 ... REGARDING WATER RATES".
   - Row: the owner "pays the monthly meter charge and the charge for water used"; Ordinance 19 of 2026 "was adopted on second reading on November 16, 2026".
   - **Matches.**
4. **Contractor licensing (application dc-209; Resolution No. 5, Series of 2026).**
   - Source: "Chapter 5.12 of the Cañon City Municipal Code requires each person, firm or corporation engaged in the business of contracting for a fixed or determinable amount of money or other compensation, including wages, to obtain a License as a general contractor or trade contractor"; "License fee of $125.00 for a General Contractor A, B or C"; the 2026 schedule: "$125.00 per license" for General, Mechanical and Trades.
   - Row: the 5.12 sentence is quoted whole; "$125 for a General Contractor A, B or C license, $125 for a Mechanical Contractor license, and $125 for each trades license".
   - **Matches.**
5. **Property maintenance code, the repair clock on a city notice (C.R.S. 38-12-503(2)(b)(I), (3)(e)(I), (4)(a)(II)).**
   - Source: remedial action within "Twenty-four hours, where the condition materially interferes with the tenant's life, health, or safety" or "Seventy-two hours, where the residential premises are uninhabitable as described in section 38-12-505 or otherwise"; notice includes "Written notice from a governmental entity regarding the condition"; for a condition that materially interferes, a comparable unit or hotel room "at the request of the tenant and within twenty-four hours after the tenant's request", "at no cost to the tenant".
   - Row: "24 hours where the condition materially interferes with the tenant's life, health or safety, and 72 hours otherwise"; a city notice "is written notice from a governmental entity"; "at the tenant's request and within 24 hours, a comparable unit or a hotel room at no cost to the tenant".
   - **Matches.**

## What can close (the Montrose round 3 test)

**The test:** a row can be VERIFIED with its code unread when each rule it states rests on code printed whole in a dated city document, or on the city's own dated instrument (an ordinance, resolution, form or minutes), with the gap left stated as residual risk. A row whose rule rests only on a page's or FAQ's paraphrase of an unread section waits for the code.

| Row | Can be VERIFIED now? | Basis, and the residual risk left |
|---|---|---|
| `edu-water-billing-canon-city` | **Yes** | Owner pays: the 2025 and 2026 ordinances (dated; adoption per the Billing page and the November 16, 2026 minutes). Who can act: the city's current form (dc-749). Billing dates: the Billing page's dated council action. The FAQ quote is attributed and carried by the ordinance and the form. Residual: chapter 13.08 unread (the lien is stated only as the FAQ's reason). |
| `edu-home-marijuana-grow-canon-city` | **Yes** | 17.05.020(C)(1) to (3) printed whole in the March 31, 2025 handout, word for word the 2021 adopted text. Still listed under 17.05.020.C in the March 2026 Municode table (o4). No June to December 2026 ordinance touches it. The state sentence rests on 18-18-406, read whole. Residual: the 2022 to 2025 ordinances; chapters 15.56 and 5.56 unread (the row states nothing from either). |
| `edu-contractor-license-canon-city` | **Yes** (m2 is notes only) | The city's application and renewal forms, plus Resolution No. 5, Series of 2026 for the fees (m2). Hiring advice is stated as the city's advice. The state paragraph rests on statutes read whole. Residual: chapter 5.12 unread; the row claims no owner exemption. |
| `edu-property-maintenance-code-canon-city` | **Yes, after m1** is applied and its sentence read (rule 80) | Adoption: dc-209 (April 2026) and dc-211 (August 2025), both the city's own forms, with the Building Department and 2018 Codes pages. The row summarizes no code content. With m1 it tells the landlord to get the city's amendments and deletions. The habitability paragraph is statute. Residual: the adopting ordinance and its amendments unread (Title 14 or 15). |

**The other seven: what the code read (item 54) must confirm.** Nothing found this round reopens any sentence in them; this is a lighter pass, quotes all found.

- **`edu-household-definition-canon-city`:**
  - current 17.13 "Family" and "Dwelling Unit";
  - current 17.13 "Boarding or Rooming House" and 17.05.070.B;
  - the 2022 to 2025 ordinances and January to May 2026 packets, for any amendment after HB 24-1007.
  - (The March 2026 table still lists boarding or rooming house under 17.05.070.B, C in four residential columns and P in the fifth.)
- **`edu-accessory-dwelling-canon-city`:**
  - current 17.05.140.B (size, owner occupancy in R-L and R-1, parking, pets, B.8.b, B.9, B.10), after HB 24-1152;
  - optionally, the MPO fact.
- **`edu-sidewalk-snow-canon-city`:** the Title 12 sidewalk duty (who: "property owners and tenants"; "immediately"), and 12.16.020.
- **`edu-weeds-canon-city`:** Title 8's weed and lawn height section (the 8-inch figure, its reach to the tree lawn, fences, alleys and easements) and its penalty.
- **`edu-outside-storage-canon-city`:**
  - 8.18.010, 8.34.010, 8.16.040, chapter 8.30;
  - the junkyard rule in Title 17 (17.03);
  - current 17.05.150.F and 17.13 "Portable Outdoor Storage Device".
- **`edu-vehicles-rv-canon-city`:**
  - chapter 8.30 (inoperable vehicles; the definition quoted);
  - chapter 12.26, including 12.26.030.C to E and the heavy-vehicle rule (o3);
  - current 17.06.010.I.2, 3;
  - current 17.05.140.B.8.b.
- **`edu-dogs-canon-city`:**
  - chapter 6.08 (6.08.040, 6.08.050; any four-dog limit; vicious or dangerous dogs);
  - current 17.05.140.B.7 and 17.05.140(D).
  - (Fees now confirmed by Resolution No. 5, Series of 2026, m2.)
- **All eight rows with a penalty paragraph:** 1.28.010 isn't needed to close, since no city figure is stated. Read it with the rest.
- **Item 54's list:**
  - add Title 14 (with Title 15) for the building codes and their amendments;
  - note that 2026 council minutes are posted inside the next meeting's packet (item 54 still says "No 2026 council minutes are posted").

## Rule 80: passages for Claude Code to read after applying

- **`edu-property-maintenance-code-canon-city`, body:** the new sentence after "check your rental against it.", against dc-211's "Copies of the amendments and deletions are available by request at the City Building Department."
- **`edu-property-maintenance-code-canon-city`, citation lines:**
  - the new dc-211 READ line;
  - the Title 15 LEAD line's added note, against the June 15, 2026 packet's draft minutes of June 1 (Ordinance No. 9, Series of 2026, 14.04.030(L)).
- **`edu-contractor-license-canon-city` and `edu-dogs-canon-city`:** the new Resolution No. 5, Series of 2026 citation lines and notes sentences, against `txt/cc-agenda_06152026-1148.txt` (Building Department and Dog License entries; "Dated this 15th day of June, 2026") and the adoption in `txt/cc-agenda_07062026-1161.txt`.
- **`edu-home-marijuana-grow-canon-city`, notes:** the Supp. No. 13 sentence, against `txt/pc-agenda_04222026-1117.txt` (the "Marijuana cultivation for personal use 17.05.020.C" line).

## Apply script

`/tmp/claude-1000/s/073765674145/scratchpad/cc3/tools/apply-canon-city-r3.py`

```
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/cc3/tools/apply-canon-city-r3.py --dry-run
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/cc3/tools/apply-canon-city-r3.py
```

`--dir DIR` points it at another copy of `lease-clause-library/local/`; the default is the live folder.

**How it works:**
- It finds each row by id, exactly once. Before editing, it proves the whole of `local-clauses-CO.csv` re-serializes byte for byte (LF).
- It finds each citation line by clause id and citation, exactly once, and proves that line re-serializes byte for byte (CRLF).
- It refuses any edit whose old text isn't found exactly once. A notes edit must also anchor at the end of the notes. A row edit already applied, or a citation line that already exists, is refused.
- It refuses if a CR would enter `local-clauses-CO.csv` or the citations' CRLF would change.
- Argparse refuses unrecognized arguments and abbreviations.
- Nothing is written on `--dry-run` or on any refusal. Writes are atomic (temporary file, then replace).
- It never touches verification_status or last_checked.

**Edits:**
- 5 row field edits in 4 rows: the property maintenance code body (m1) and 4 notes sentences (property maintenance code, contractor, dogs, marijuana).
- 1 citation line's notes extended: property maintenance code, Title 15 LEAD.
- 3 citation lines inserted:
  - dc-211 on the property maintenance code row, after its dc-209 line;
  - Resolution No. 5, Series of 2026 on the contractor row, after its dc-211 line;
  - the same resolution on the dogs row, after its Resolution No. 2 of 2022 line.

**Tested on a scratch copy** of the five files `check-local.py` reads, run with a copy of `check-local.py`:
- `check-local: OK` before and after.
- `--dry-run` left both files byte-identical.
- Only the 4 named rows changed: `bodyText` (one row) and `notes` only. 778 records; LF 7,502 before and after; no CR.
- The citations went from 3,416 to 3,419 records: 1 line changed, 3 added, nothing removed, CRLF on every line.
- The quote check found 60 quotes in the edited titles and bodies, all present.
- A second run refused ("already applied").
- `--bogus`, an extra argument and the abbreviation `--di` were refused.
- The scratch copy was deleted.
- A `--dry-run` against the live files passes (5 field edits, 1 extended, 3 inserted).

Other units may append rows while this waits. The script finds rows and lines by id and citation, so that doesn't matter.
