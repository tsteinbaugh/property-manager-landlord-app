# Fort Lupton city (GEOID 0827700): independent check, round 2 (2026-12-14)

Scope: the 10 Fort Lupton rows in `local-clauses-CO.csv` (ids ending `-fort-lupton`; all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS) and their 53 lines in `citations-local-CO.csv`, as they stand after round 1 was applied (commit c212895). I also read the log entries "Fort Lupton city: drafting (2026-12-14)" and "Fort Lupton city: round 1 applied (2026-12-14)" and the round 1 report `check-fort-lupton-2026-12-14-r1.md`. I didn't draft, edit or check these rows before. I edited no row, left status and last_checked alone, and made no web request.

**Result: 0 serious and 4 minor findings.** Every passage round 1 changed matches its source, with one exception: round 1's m9 now gives the backflow technician more of the job than the page does (m4 below). Three findings are older wording that round 1 didn't reach: a short-term rental standard and a home business standard each drop "or site", the child care waiver drops its condition, and the ADU row's short-stay sentence leaves out the MH district, where short stays aren't allowed at all. Six rows can close now and four after their fixes. None needs a round 3.

## Integrity

- **Hashes.** All `raw/` files in `SOURCES.txt` check out (`sha256sum -c`, run from `raw/`, 0 failures).
- **Round 1's write.** A field-by-field compare of `local-clauses-CO.csv` at bbc8a71 and c212895 shows only bodyText and notes changed, in 9 Fort Lupton rows (the sales tax row in notes only); the other new rows in that range are Carbondale's, from da4974b. In `citations-local-CO.csv`, the Fort Lupton changes are 1 changed line (Lodging Fees, page 24) and 2 added lines (pets, Code Enforcement page; repairs, Building Department page). There are now 53 Fort Lupton lines.
- **`check-local.py`:** `check-local: OK`.
- **Page images.** I rendered these myself (pdftoppm, 100 dpi, scratchpad) and read the images, not the text layer:
  - Article 4, pages 4-3 and 4-4 (Table 4-2), 4-6 and 4-7 (4.03(A), (B), (C)(1) to (6)) and the two pages printed "4-11" (4.04(A), (B), (C), (D)).
  - Article 2, page 2-21 (2.08(B) to (D)).
  - Article 11, pages 11-9 (Residential Dwelling, ADU) and 11-13 (Lodging, Short Term Rental).
  - Fee Schedule, PDF page 24 (Lodging Fees, "Updated 6/23/2025 Section 6-184").
  - I also viewed the drafter's `derived/img/art05-03.png` (Table 5-1) and `art02-01.png` (Table 2-1).
- **Text read:**
  - Article 4, 4.03(C)(7) to (10), text lines 446-457.
  - The Code Enforcement page (`txt/237_...`, lines 13-38, with 8-52(d) in full).
  - Common Animal Violations (`txt/665_...`, lines 4-20), Animal Control (`236`), Dog Licensing (`663`), Residential Users (`352`), Building Department (`208`), Permit Information (`210`), Contractor Licensing (`214`), Q & A (`1219`), Current Adopted Codes (`955`), Sales Tax (`1323`), Water Restrictions 2026 (`1391`), Utility Billing (`205`), Clean-Up Days (`454`).
  - The rate schedule PDF and the fee schedule, text lines 288-292 and 502-514.
  - The RV permit application (`rv-permit-13020.txt`).
- **Statutes** (title 29, last heading match, from line 37311): 29-35-402 whole, including (2), (5), (9), (17), (18) and (21); 29-35-403 whole.
- **Quote check (my own, scratchpad).** I checked every double-quoted passage in the 10 titles and bodies, normalized for quotes, dashes and whitespace. I checked them against `txt/`, `ocr/`, the county-lodging transcripts and C.R.S. titles 29, 31 and 39. All 87 passages were found.
- **Research notes in bodyText.** None. I searched the titles and bodies for "wasn't read", "not read", "corpus", "LEAD", "not requested", "Cloudflare", "scan", "OCR", "drafting", "checker", "page image", "text layer", "round 1", "searched" and "copy slip". The only hit was "may lead to" in the weeds row's quotation, which is the page's own wording.
- **County rows.** I read the VERIFIED `edu-meth-lab-report-weld` and `edu-sewage-system-weld` against S1's new text. The VERIFIED Rifle and Sheridan ADU rows were the drafter's wording sources.

## Round 1's changes, each read against its source

- **S1 (repairs).** It matches the county rows. The septic regulations "cover the whole county including its cities" (`edu-sewage-system-weld`). The meth lab row's "They don't say whether they reach properties inside cities and towns; ask the department about a property there" matches the new sentence.
- **m1 (short-term rentals).**
  - "A dwelling "is owned by the resident or leased or rented on a monthly basis or longer"" matches page 11-9.
  - The (4) to (6) list matches page 4-11 (second), except "or site" (m1 below).
  - "Table 2-1; section 2.08(C)(5)" matches page 2-21's (C)(5) and Table 2-1.
- **m2 (ADU, city).** "For a detached or attached unit" matches 4.03(B)(1)(e) to (g) on page 4-6. The path condition matches (3)(a) and (b) on page 4-7, and the on-street condition matches (3)(f).
- **m3 (ADU, state).** It matches 402(5)(a)(I), (II); 402(18)(a), (c), (d); and 403(2)(a). The setback point holds on Table 5-1: Small Lot and Compact Lot have a 4' interior side setback in R-2 (courtyard pattern only), R-3 and M-H, all districts where the ADU is allowed.
- **m4 (31-15-401).** "Fort Lupton is a statutory city, so its powers come from state law, including title 31 ..., where this section is" is accurate. 31-15-401 is in title 31, and the city's Taxes page calls it a statutory city.
- **m5, m6 (Code Enforcement).** Both match lines 36 and 32 word for word.
- **m7 (barking).** It matches 7-161(a) to (c) on the Common Animal Violations page. "Or" for the page's "and/or" between the three periods is fair, since any one of them is a violation.
- **m8 (sign).** It matches 4.03(C)(9).
- **m9 (backflow).** It adds the technician, but it now ties the technician to "approved, inspected and tested", while the page names the technician only for the test (m4 below).
- **m10 (citations).** Lodging Fees is on page 24, as my render shows. The two added lines quote the Code Enforcement page (lines 13-19) and the Building Department page (line 25) correctly.

## Findings

### Serious

None.

### Minor

**m1. Short-term rentals: "or site" dropped from (5), and the "home occupation" note is unclear** (`edu-short-term-rental-fort-lupton`; question 4).

- Section 4.04(C)(5) on page 4-11 reads: "No alteration of the exterior of the building or site shall be made which changes the residential character of the building or site." The row's "the outside can't be changed" speaks only of the home, so a landlord could read yard and lot changes as outside the rule.
- The tail "the last speaks of "the home occupation"" tells a landlord something is odd but not what. The wording is the code's own and belongs in the row, but it needs to say plainly that the standard is printed among the short-term rental standards.
- **Fix:** replace "the outside can't be changed in a way that alters its residential character, and no traffic, services or deliveries abnormal to a residential neighborhood may be generated (section 4.04(C)(4) to (6); the last speaks of "the home occupation")." with "the outside of the building or site can't be changed in a way that alters its residential character, and no traffic, services or deliveries abnormal to a residential neighborhood may be generated (section 4.04(C)(4) to (6); the last is worded for "the home occupation" but is printed among the short-term rental standards)."

**m2. Home business: "or site" dropped from (5), and the child care waiver's condition dropped** (`edu-home-occupation-fort-lupton`).

- Section 4.03(C)(5) on page 4-7 reads: "No alteration of the exterior of the building or site shall be made which changes the residential character of the building or site." The row says "no outside change to the home's residential character".
- Section 4.03(C)(10) allows the waiver only "if the in-home daycare has demonstrated that potential impacts have been mitigated through submittal of appropriate documentation as determined by the Planning Director". The row's "may waive some of these for in-home child care" leaves that condition out.
- **Fix:**
  1. Replace "no outside change to the home's residential character;" with "no change to the outside of the building or site that alters its residential character;".
  2. Replace "The Planning Director may waive some of these for in-home child care (section 4.03(C)(10))." with "The Planning Director may waive one or more of these for in-home child care if the provider shows, with documents the Planning Director accepts, that the impacts have been mitigated (section 4.03(C)(10))."

**m3. ADU: the short-stay sentence leaves out the MH district** (`edu-accessory-dwelling-fort-lupton`).

- The row says "Short stays in either are lodging and need a special use permit". Table 4-2 (page 4-3, per round 1, and the row's own first paragraph) allows an ADU in MH. But page 4-4 leaves "Lodging – Short Term Rental" blank in MH, which means not permitted. In MH no permit makes short stays possible. 29-35-403(3)(g) leaves the city free to regulate short-term rental of an ADU, so this is the city's call.
- **Fix:** replace "Short stays in either are lodging and need a special use permit (see the city's entry on short-term rentals)." with "Short stays in either are lodging, allowed only by special use permit and not at all in the MH district (see the city's entry on short-term rentals)."

**m4. Backflow: the technician tied to approval and inspection too** (`edu-weeds-irrigation-fort-lupton`; from round 1's m9).

- The Residential Users page, line 4, reads: "Devices must be approved, inspected and tested prior to the system being turned on. A certified cross connection control technician must test the approved device and have test results submitted to Aqua Backflow." The page doesn't say who approves or inspects. The row's "approved, inspected and tested by a certified cross connection control technician" gives the technician all three.
- **Fix:** replace "approved, inspected and tested by a certified cross connection control technician before the system is turned on," with "approved, inspected and tested before the system is turned on, the test by a certified cross connection control technician,".

## May/must, and/or, exceptions (lighter pass, all 10 rows)

- **May/must.** No flips. Each "may" or "must" in the rows matches its source: the 403(3) "may still" items, 7-161(c)'s "shall have the authority", "May be increased based on circumstances", the officer's discretion and 4.03(B)(3)(f)'s "may be identified".
- **And/or.** 7-161's "and/or" is read as "or" (fair; see above). 8-52(d)'s list is complete in the quotation. 7-81's "owner, lessee, occupant or person in control" is kept.
- **Exceptions.** The ones round 1 restored stand. The ones found this round are m1 to m3. 7-31's zoning exception is in the quotation. 4.03(B)(1)(d)'s garage bar and the alley-loaded garage exception are stated. The roofing permit exception (under 100 square feet) and the fence repair exception (under half) are stated.
- **Rows 1, 4, 6, 7, 8, 10, read in full against their pages:**
  - Row 1: the Sales Tax page's four parts and dates (2041, 2031, from January 1, 2027) and the fee schedule's Lodging Fees.
  - Row 4: the base fees, the late fee in both wordings, the $15 turn-on fee and "whether water is turned on or off".
  - Row 6: Clean-Up Days (two pickup-sized loads, proof of residency, no curbside trash or household hazardous waste).
  - Row 7: the RV permit (14 days, four a year, registration, placement, owner's certification).
  - Row 8: the Animal Control, Dog Licensing and fee schedule lines.
  - Row 10: the permit list, the emergency rule, IBC 109.4's added fee, the HOA paragraph, the contractor licensing lines and the code adoption page.
  - All accurate. I found nothing new.

## Answers to round 1's questions for round 2

1. **Garage bar (m3).** Fair as written. The sentence sits in a list introduced by "Some of the city's standards above may then not hold". 4.03(B)(1)(d) lets a garage that the main home's required parking depends on be converted only if that parking is met some other way. In practice that means a new space "in connection with the ... conversion of an accessory dwelling unit", which 403(2)(a) bars requiring, outside (3)(a) and (b). "Which would call for a new space to replace it" describes that effect, not the city's words, and the "may" keeps it a possibility. No change.
2. **Three-of-six rule (m3).** No wider than 402(18)(a). The row quotes (18)(a) in full just before. The list item says only that the rule "may count", as in the VERIFIED Rifle row. Meeting the rule with color palette, roof pitch and height alone doesn't take it outside (18)(a): palette, pitch and window proportions are plausibly "architectural style", so every way of meeting the rule involves style or material. No change.
3. **Interior unit size (m2).** Enough as written. 4.03(B)(1)(e) to (g) each open "For a detached or attached ADU", and the row says exactly that. Writing "the section sets no size limit for a unit inside the main building" would go a step further than the text supports, given the building code and the main building's own limits. No change.
4. **"The last speaks of "the home occupation"" (m1).** Not clear enough for a landlord. Fixed in m1 above, keeping the code's word.
5. **S1's "ask the department about a home in Fort Lupton".** Right. It is the county row's own course ("ask the department about a property there"), applied to a home in Fort Lupton, and it states nothing the county row doesn't.
6. **Sync item (S1, the drafting record's "Overlap" line).** Still open for the sync. Round 1's replacement text ("reach homes in Fort Lupton as written; the county's meth lab reporting row says its rules don't say whether they reach cities") matches `edu-meth-lab-report-weld` and the septic rows. It isn't a row edit, so it doesn't hold any row.

## Closing list

| Row | Status |
|---|---|
| `edu-sales-tax-fort-lupton` | VERIFIED now |
| `edu-short-term-rental-fort-lupton` | VERIFIED after m1 |
| `edu-accessory-dwelling-fort-lupton` | VERIFIED after m3 |
| `edu-city-water-billing-fort-lupton` | VERIFIED now |
| `edu-weeds-irrigation-fort-lupton` | VERIFIED after m4 |
| `edu-junk-nuisance-fort-lupton` | VERIFIED now |
| `edu-parking-vehicles-fort-lupton` | VERIFIED now |
| `edu-pets-fort-lupton` | VERIFIED now |
| `edu-home-occupation-fort-lupton` | VERIFIED after m2 |
| `edu-permits-contractors-fort-lupton` | VERIFIED now |

Each fix is a replacement of the row's own words with text drawn from a source I read on its page image or page text. None widens a row or needs a new source, so the fixes can be applied and checked at the rule 80 reads without a round 3. The Municode LEAD lines stay LEADs. Each row already sends the landlord to Municode or to the city's posted article for the current text.
