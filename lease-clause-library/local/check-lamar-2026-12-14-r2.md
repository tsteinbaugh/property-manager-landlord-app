# Lamar city (GEOID 0843110): independent check, round 2 (2026-12-14)

Scope: the 10 Lamar rows in `local-clauses-CO.csv` (ids ending `-lamar`; all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS) and their 53 lines in `citations-local-CO.csv` (5299 to 5351), as they stand after "Lamar city: round 1 applied (2026-12-14)". I didn't draft these rows, edit them, or run round 1. I read them against:

- the saved corpus (`~/local-corpus-build/CO/lamar/`: `raw/`, `txt/`, `ocr/`);
- the Prowers County form (`~/local-corpus-build/CO/prowers-county/raw/lodging-events-app.pdf`);
- the saved 2026 C.R.S. (title 29, last match of the 29-20-111 heading);
- the VERIFIED `edu-household-definition-la-junta` and `edu-accessory-dwelling-la-junta` rows;
- the parent rows (through `library.py join`).

I edited no row, left status and last_checked alone, and made no web request.

**Result: 0 serious and 4 minor findings.** Every round 1 change reads correctly against its source. The four findings are small: one sentence in the short-term rental row is narrower than 30-174(b); the household row lacks La Junta's "for the courts" sentence on the ADU cap; and two fixes touch only notes and citations (utilities, taxes). The round isn't clean, so the four rows named below need their fixes. Six rows can close now.

## Integrity

- **Hashes.** `sha256sum -c` against `SOURCES.txt` for the files I rendered or read for the round 1 passages: `fee-schedule-2026.pdf`, `ch30-zoning-code.pdf`, `llp-customer-service.html`, `llp-fee-schedule-2026.pdf`: 4 OK. The Prowers County form against `../prowers-county/SOURCES.txt` line 32: OK.
- **Page images, my own renders** (pdftoppm, scratchpad `r2/`, each viewed):
  - **Fee schedule, PDF page 17, printed page 16** (110 dpi). Section 11, Police Department. Impoundment With License $25.00 and Without License $35.00, "Each Time Less Than 24 Hours". $35.00 and $45.00 "Each Day Over First 24 Hours". Dog Running At Large, "Per Year": 1st Offence Warning, 2nd $50.00, 3rd and Up $100.00. "Administrative Fee (City Clean-up Fee plus equipment and manpower)": 1st Offense $250.00, 2nd $500.00, 3rd or More $1,000.00. Confirmed.
  - **Fee schedule, PDF page 24, printed page 23** (110 dpi). Section 17, "Labor and Equipment Rates". Labor Rate Per Manhour: $26.25 "During Regular Working Hours" and $40.00 outside them, each "Per Hour" under a "2026 Fee" heading. Then the equipment list under "2026 Hourly Rate", each line "Per Hour". Last comes "CODE ENFORCEMENT (MOWING/DEBRIS CLEAN UP) **Labor Only**, / Equipment / disposal will be additional / Per Established Rates", with $37.00 in the Hourly Rate column beside "additional" and no "Per Hour" of its own. Confirmed. The OCR puts "$37.00" between "additional" and "Per Established Rates", so my quote check flags "additional Per Established Rates". On the image they are consecutive lines of one entry.
  - **Table 30-D, Chapter 30 PDF page 25** (100 dpi whole page, 250 dpi crop of the table):
    - Single-family homes: P everywhere but E-A (N).
    - Accessory dwelling units: P in A-L, R-1, R-2 and R-3; N in O-E; C in M-H; N in E-A.
    - Short-term rentals: P in A-L, O-E, R-1, R-2, R-3 and M-H; N in E-A.
    - "Uses not listed": C in all seven districts.
    - Note 1: "The standards referenced herein are in addition to all other applicable standards of this Zoning Code."
    - There is no boardinghouse row.
    - Above the table, 30-38(a)(2): "The planning commission shall conduct a public hearing".
    - Confirmed.
  - **Chapter 30 PDF page 24** (130 dpi). Sec. 30-37(a), word for word as the household row quotes it. 30-38(a) and (a)(1)'s "if applicable". Confirmed.
  - **Chapter 30 PDF page 63** (130 dpi; printed "Page 63 of 81", the text layer's page 62 footer is the page before). Sec. 30-174(a) to (c). (b) reads: "The owner or tenant of any building, structure, premises or part thereof, and any architect, builder, contractor, agent or other person who commits, participates in, assists in or maintains such violation, may each be found guilty of a separate offense and suffer the penalties herein provided." The four rows' quote is exact and stops at "separate offense". Confirmed.
  - **Prowers County Special Events Funding Application** (100 dpi, all 4 pages). Page 2: "Combined State/County/City sales tax in Lamar is 8.9%. Lodging Tax is 2% of this". No date appears on the form's face. The PDF's own metadata (pdfinfo) gives CreationDate February 23, 2026 and ModDate April 30, 2026. See m4.
- **Customer Service page** (HTML; read in `raw/llp-customer-service.html` and `txt/llp-customer-service.txt` lines 29-47):
  - "This is the office you will need to visit, when you Start, Stop or Transfer your electric, water, sewer, and trash service".
  - "*You must go into the City Complex Utility office to complete any of these Transactions.*"
  - Under "Disconnecting Utility Services": "The best way ... is to go into the City Complex Utility office. You will be required to fill out and sign necessary paperwork, and provide your forwarding address if applicable. If you have relocated to another city, you may call the City offices to disconnect service and can verify your account with your driver's license number, or the last 4 digits of your social security number *(if on file).*"
  - The row's new sentence matches, with "on file" attached to the Social Security number as the page has it. Confirmed.
- **Quote check (my own, `scratchpad/r2/qc2.py`).** Every double-quoted passage in the 10 titles and bodies, normalized and split at ellipses, against `txt/`, `ocr/`, tag-stripped `raw/*.html`, the Prowers County text, the county-lodging folder and C.R.S. titles 29, 30, 31, 38 and 39: 105 passages, 104 found. The one miss is "additional Per Established Rates", the OCR split above, exact on the image.
- **Research notes in bodyText.** I searched the 10 titles and bodies for "wasn't read", "not read", "unread", "corpus", "LEAD", "not requested", "Cloudflare", "OCR", "drafting", "checker", "page image", "text layer", "scanned", "item 85", "rule 80" and "round": 0 hits.
- **`check-local.py`:** OK.
- **Parents.** All 10 parents are active, tagged CO, and match each row's topic_key.

## Findings

### Serious

None.

### Minor

**m1. Short-term rentals: the tenant sentence names only two of 30-174(b)'s four acts** (`edu-short-term-rental-lamar`; round 1 question 2).

- After round 1 the penalty paragraph quotes 30-174(b) whole. But the "What it means" paragraph still says "section 30-174 lets a tenant who commits or maintains a violation be charged too". The section reaches anyone who "commits, participates in, assists in or maintains" the violation. That covers a tenant who helps a guest or a co-tenant run short stays, not only one who runs them. The sentence is narrower than the source it summarizes.
- **Fix:** replace "section 30-174 lets a tenant who commits or maintains a violation be charged too" with "section 30-174 lets a tenant who commits, participates in, assists in or maintains a violation be charged too".
- The owner sentence ("may be charged too if you participate in, assist in or maintain the violation (section 30-174(b))") is fair as it stands. It speaks of a tenant's short stays, so the owner who "commits" them isn't its case. It says "if", not "only if". The paragraph's first clause already puts the code's duties on the owner.

**m2. Household: the ADU cap listed among lawful limits with no word on 29-20-111(3)** (`edu-household-definition-lamar`; round 1 question 3).

- C.R.S. 29-20-111(3) (title 29, last match): "A local government shall not limit the number of people who may live together in a single dwelling based on familial relationship. Local governments retain the authority to implement residential occupancy limits based only on: (a) Demonstrated health and safety standards ... or (b) ... affordable housing program guidelines."
- Lamar's cap counts people "related or unrelated", so it doesn't turn on relationship. Whether a flat two-person cap rests on demonstrated health and safety standards is a separate question that the text doesn't settle.
- La Junta's VERIFIED household row, on the same 17.40.190(C)(4) wording, says: "That limit doesn't turn on family relationship; whether it rests on the health and safety standards the state law allows is for the courts."
- Lamar's row quotes the state rule's "only" in the paragraph just before. It then lists "in an ADU, the two-person cap" as a source of the limit with no qualifier. A reader would take the cap as settled under the state law.
- **Fix:**
  1. Body: replace "and, in an ADU, the two-person cap, not from family ties." with "and, in an ADU, the two-person cap, not from family ties. That cap doesn't turn on family relationship; whether it rests on the health and safety standards the state law allows is for the courts, so follow the cautious course in the city's entry on accessory dwelling units."
  2. Notes: add "Round 2 (2026-12-14): m2: La Junta's VERIFIED 'for the courts' sentence on the ADU cap added (C.R.S. 29-20-111(3), 'based only on'; Lamar's cap counts people 'related or unrelated')."
- The ADU row needs no change. Its cautious course ("lease the ADU to no more than two people and name them, or get the city's answer in writing first") is the course this sentence points to.

**m3. Utilities: the Customer Service citation note carries only "You must go into"; a notes slip on the FAQs' figures** (`edu-city-utilities-lamar`; round 1 question 5).

- Citation line 5321's note quotes "You must go into the City Complex Utility office to complete any of these Transactions." and nothing about disconnecting. The body now states the phone disconnect from the same page. The line should carry the sentence the body relies on, since it qualifies the quoted one.
- The row's notes list the FAQs' "$40 after-hours electric connect" among the figures that "differ from the 2026 schedules". It doesn't differ: the Utilities Board's 2026 Fee Schedule prints "Electric After Hours Connect Fee $40 (After 3:00 pm)", and the FAQs print $40.00. This touches only the notes; the body's $40 is right.
- **Fix:**
  1. Citation line 5321, note: after "'You must go into the City Complex Utility office to complete any of these Transactions.';" insert " under 'Disconnecting Utility Services', 'If you have relocated to another city, you may call the City offices to disconnect service and can verify your account with your driver’s license number, or the last 4 digits of your social security number (if on file).';".
  2. Notes: replace "and a $23 water connect and $40 after-hours electric connect, differ from the 2026 schedules and aren't used" with "and a $23 water connect, differ from the 2026 schedules and aren't used (its $40 after-hours electric connect matches)".

**m4. Taxes: the Prowers County form called "undated" when its PDF dates it to 2026** (`edu-sales-tax-lamar`; notes and citation only).

- The form has no date on its face. pdfinfo gives CreationDate February 23, 2026 and ModDate April 30, 2026, and the row's notes date other PDFs the same way ("PDF made January 9, 2025, no printed date"). After round 1, the notes keep the form out of the body "because it is undated". Notes-only is still the right course, but the reason should be stated accurately: it is a funding application, not a tax source.
- **Fix:**
  1. Notes, drafting call (5): replace "(undated; ../prowers-county/txt/lodging-events-app.txt line 60)" with "(no date on its face; PDF made February 23, 2026, modified April 30, 2026; ../prowers-county/txt/lodging-events-app.txt line 60)". Then replace "and isn't quoted in the body because it is undated (check round 1, m1)." with "and isn't quoted in the body because it is a county funding application, not a tax rate source (check round 1, m1; check round 2, m4)."
  2. Citation line 5308, source: replace "Special Events Funding Application (undated PDF)" with "Special Events Funding Application (PDF made February 23, 2026, modified April 30, 2026; no date on its face)".

## Round 1's questions for round 2

1. **S1 (labor only at $37.00 an hour):** yes, fair. On the page image the $37.00 sits in the "2026 Hourly Rate" column of section 17, under which every line is hourly. The entry's own bold "Labor Only" supports "labor only", and "additional Per Established Rates" is exact. "The schedule doesn't say when these are charged or to whom" is still right for both charges. The Administrative Fee (section 11, printed page 16) and the code enforcement labor line (section 17, printed page 23) both state an amount and no trigger or payer.
2. **m2 (30-174(b)):** the quote is now exact in all four rows (page image, PDF page 63). The short-term rental row's "a tenant who commits or maintains a violation" is narrower than the section (m1 above). The owner sentence's leaving out "commits" is fair, for the reasons given under m1.
3. **m3 (the household row and "for the courts"):** yes, add it (m2 above). The cap doesn't turn on relationship, but 29-20-111(3) lets a local government set occupancy limits "based only on" health and safety standards or affordable housing guidelines. Whether a flat two-person cap is one is the same open point La Junta's VERIFIED row leaves "for the courts".
4. **m4 (the boardinghouse sentence):** yes, it gives the cautious course clearly, with no change. Both sources are stated in their own words: Table 30-D's "Uses not listed" C in every residential district (verified on the image) and 30-37's written determination. Neither is chosen over the other. The definition's "meals, or lodging and meals ... for three or more persons, but not exceeding 20" isn't stated as a lease limit. "Ask the Building Department before you do" is a fair course: Chapter 30 has the building official administer the zoning regulations (30-6), and the Building Department runs its applications (30-12).
5. **m5 (the Customer Service citation note):** yes (m3 above).

## Lighter pass over all 10 rows

Nothing new beyond the four findings.

- **Taxes:**
  - line 1's list and the 3A to 3K deductions (none names rent; 3K "Other deductions (list)");
  - filing by the 20th, "Return must be filed even when NO tax is due", and line 12's 10 percent penalty and 1 percent a month interest;
  - "Lamar's 3.00% sales/use tax rate";
  - DR 1003's Logan and Prowers lines;
  - 30-11-107.5(1) and 704(3)(a), (b);
  - all as the sources print them.
- **Short-term rentals:**
  - the 30-6 definitions (short-term rental with its exclusion line; vacation rental with its two exclusions);
  - 30-39(c)(1) to (3), with the printed double negative shown;
  - 30-39(b)(4);
  - Table 30-D and note 1;
  - 30-38(a)(1)'s "if applicable".
- **ADU:**
  - the definition;
  - 30-39(b)(1) to (6);
  - 30-86;
  - Table 30-D, and the M-H hearing under 30-38(a)(2);
  - the state paragraph, unchanged since round 1, which agreed with it.
  - The round 1 cautious-course text matches La Junta's VERIFIED wording.
- **Household:** the 30-6 family, dwelling unit and boardinghouse quotes are exact. 29-20-111(3), (4) is as the statute reads; (4) is the definition that includes home rule cities.
- **Utilities:** every figure matches the Utilities Board's 2026 Fee Schedule (text layer): deposits $100, $94 and $155; connect $25 and $27; non-pay disconnect $20 and $20; after hours $40 and $61 "(After 3:00 pm)"; trash $21 and $15; "Effective 1/1/26".
- **Nuisance:** 30-173(a) to (d) are exact, and so is the clean-up bullet after S1 (page images, printed pages 16 and 23).
- **Building codes:** the codes list, the 3-mile reach, the permit sentence, the page's quotations of 6-2 and "6.5", the inspections and DORA. Round 1's m6 sentence states only what the page doesn't say.
- **Dogs and chickens:**
  - Secs. 4-23(a), 4-28(b), 4-91(a) and 4-57(a) as the Live in Lamar page quotes them;
  - the free license with proof of vaccination and mailing address;
  - the shelter page's "Only 3 dogs per household within Lamar city limits" and its pit bull line;
  - 4-93(c) to (e) of Ordinance 1233;
  - the fee figures (printed page 16 image).
- **Parking:** 30-84 and 30-99(a), (b) are exact. 30-99(a)4's exemption is kept.
- **Water restrictions:** the Stage 2 page's applicability line, schedule, limits and usage rules are exact.

## Closing test

- **VERIFIED now:**
  - `edu-accessory-dwelling-lamar`;
  - `edu-nuisance-lamar`;
  - `edu-building-codes-lamar`;
  - `edu-dogs-chickens-lamar`;
  - `edu-parking-rv-lamar`;
  - `edu-water-restrictions-lamar`.
- **VERIFIED after the stated fix:**
  - `edu-short-term-rental-lamar` (m1, body);
  - `edu-household-definition-lamar` (m2, body and notes);
  - `edu-city-utilities-lamar` (m3, citation note and notes only);
  - `edu-sales-tax-lamar` (m4, notes and citation only).
- **Stays NEEDS_REVIEW:** none. Municode stays a LEAD on each row and holds none of them.

Round 2 isn't clean (0 serious, 4 minor). The fixes are single-sentence or notes-only. m1 and m2 change landlord-facing text and should be read against 30-174(b) and 29-20-111(3) when they're applied (a round 3 or the rule 80 read).
