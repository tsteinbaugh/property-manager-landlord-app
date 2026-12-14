# Rifle city (GEOID 0864255): independent check, round 2 (2026-12-14)

Scope: the 10 Rifle rows in `local-clauses-CO.csv` (ids ending `-rifle`; all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS) and their 53 lines in `citations-local-CO.csv`, as they stand after "Rifle city: round 1 applied (2026-12-14)" (commit f5bfecf). I did not draft these rows, edit them or run round 1. I read every passage round 1 changed against its source, answered the applier's 6 questions, then made a lighter pass over all 10 rows. I edited no row and made no web request.

**Result: 0 serious and 3 minor findings.** Every round 1 change reads true to its source; none narrows or widens it. The three findings are in passages round 1 didn't touch (one dropped condition in the ADU row, one narrowed title word, one citation line's description of how a source was read).

## Sources read for this round

- **Page images, my own renders** (pdftoppm, 130 dpi, scratchpad; not the drafter's `derived/img/`):
  - Ordinance No. 23 (2026), PDF pages 2 to 5: 16-3-60(2) ("Detached" underlined; attached sentence underlined), (2)(a) in plain type (livable-area cap, one per residential lot, 50 percent / 850 / 750), (2)(b) (commercial and light industrial), (c), (d), (e) and its 11 criteria, (3), (4), (5) to (8); the 16-3-320 table (ADU P P P; ALA P P P underlined) and the 16-3-420 table ("CS¹", "TC¹", "LI", "I"; attached P, P, P with LI's C struck, "*"; detached P, P, P each with C struck, "*").
  - Ordinance No. 20, PDF pages 2 and 3: (2)(a)'s first two sentences plain, the 50 percent / 850 / 750 sentences underlined; (2)(b) plain; (3) "landscaping" and "be substantially the same" struck; (4) "per bedroom" struck; (6) plain; 16-3-510(b)(3) underlined.
  - Ordinance No. 16, PDF page 1: recital (home rule; "remove conditional use approval requirements for accessory dwelling units located within commercial or industrial zones"); (2) "Conditional use permit required. An application for the approval of an accessory dwelling unit within a commercial or industrial zone district shall be processed ..." struck whole.
  - Ordinance No. 08, PDF pages 1 and 2: title, recitals, 18-10-10, 18-10-30 (C101.3.4 whole), Section 4 ("July 1, 2026").
- **Statutes** (saved 2026 C.R.S., last heading match): 29-35-402(5), (18) whole and 403 whole (title 29, lines 37311 and 37490 on); 39-26-704(3)(a) and (b) (title 39, lines 72835 to 72872, across the page header).
- **City text** (`~/local-corpus-build/CO/rifle/txt/`): `728_...` (the Animal, Parking, & Code Enforcement page, whole), `DC14040-util-faq.txt`, `DID733-snow-faq.txt`, `DC6377-snow-policies.txt`, `138_Utility-Billing.txt`, `755_Utility-Billing-Rates.txt`, `432_Solid-Waste-Collection.txt`, `720_Residential-Information.txt`, `72_Building.txt`, `538_...` (Ord. 24-2015's title). PDF dates by `pdfinfo`: FAQs created April 4, 2023; snow letter November 17, 2016; 2014 policy January 5, 2015.
- **Quote check** (my own, scratchpad): all 45 double-quoted passages in the 10 titles and bodies found in `txt/`, `ocr/`, `derived/image-reads-2026-12-14.txt` and C.R.S. titles 29, 31, 38, 39 (letters and digits, lowercased). Planted near-misses absent: "allow a hazard to exist and fail", "Trash cans must be placed", "for loading only", "fifty percent (50%) of the total livable area (including garage)".
- **Research words in bodyText:** none left. No body says "wasn't read", "documents read", "none was found", names a rule number, a row id or a search.

## Findings

### Serious

None.

### Minor

**m1. ADU: section 16-3-60(2)(b)'s limits for commercial and light industrial districts left out** (`edu-accessory-dwelling-rifle`; lighter pass, beside round 1's m2).

- The row now says the CS, TC and LI columns list attached and detached units as permitted, but not (2)(b), printed plain in both Ord. 20 (page 2) and Ord. 23 (pages 2 and 3): "Accessory dwelling units in commercial and light industrial zone districts that have commercial or light industrial uses may be detached. Attached accessory dwelling units shall be limited to only the top floor of the building, and the total area developed with an attached accessory dwelling unit(s) shall not exceed the total interior area of the commercial space in the building." The "Number and size" bullet's sizes are general and the 50 percent rules are residential, so an owner of a commercial building reads no limit on where an attached unit goes. (4)'s shared parking for those districts is left out too; less weighty, but it belongs in the same sentence.
- **Fix:** in the "Where" bullet, after "so check it in the code." insert: " In commercial and light industrial districts with commercial or light industrial uses, a unit may be detached; an attached unit is limited to the top floor of the building, and the total area of attached units may not exceed the total interior area of the building's commercial space (section 16-3-60(2)(b)); and a unit there may share parking with the main commercial use if that use allows enough parking for it (section 16-3-60(4))." Citation line for Ordinance No. 23: in its note, replace "16-3-60(2) detached and attached sizes," with "16-3-60(2) detached and attached sizes, (2)(b) commercial and light industrial limits, (4) shared parking,".

**m2. Parking: the title drops "unloading"** (`edu-parking-vehicles-rifle`; lighter pass).

- The page says unattached trailers may be parked "for 48 hours for the purpose of loading and unloading only"; the body quotes it, but the title says "Trailers 48 Hours Only to Load".
- **Fix:** title: replace "Trailers 48 Hours Only to Load" with "Trailers 48 Hours Only to Load or Unload".

**m3. Permits: the Ordinance No. 08 citation line says OCR, though the quoted penalty was read on the page image** (`edu-permits-contractors-rifle`; question 5).

- Round 1 now quotes C101.3.4 whole and the round 1 note says it was read on the page 2 image (it matches mine), but the citation line still says "(scanned; OCR)", unlike the ADU ordinance lines.
- **Fix:** citation line "City of Rifle, Ordinance No. 08, Series of 2026 (Colorado Wildfire Resiliency Code; second reading April 1, 2026), https://www.rifleco.org/Archive.aspx?AMID=54 (scanned; OCR), read 2026-12-14": replace "(scanned; OCR)" with "(scanned; read on page images)".

## The 6 questions from round 1

1. **m1 (two caps).** Yes. "an ADU is also limited to "...livable area (excluding garage)...", and "The square footage ... whichever is less. Except that ..."" puts both caps side by side, each quoted, so both apply and the lower one governs, as (2)(a) prints them in one paragraph. Carrying the paragraph's opening scope ("In residential districts, or on a commercial lot whose only use is residential") over to the second sentence is the paragraph's own structure, not a widening. "the two 50 percent caps can keep a unit under 750 square feet" stays within 403(2)(c) and 402(18)(b) ("Does not allow for accessory dwelling unit sizes between five hundred and seven hundred fifty square feet"): it says only that the caps can do so, and 403(3)(c)'s allowance (no larger than the principal dwelling) doesn't cover a 50 percent cap, so "may then not hold" is fair.
2. **m2 (commercial table).** Yes, no wider than page 5. "lists attached and detached units as permitted uses" is true of CS, TC and LI; "Ordinance No. 23 changed the table's conditional entries to permitted" is true and doesn't claim it changed CS or TC attached (already P). "section 16-3-60's conditional use permit rule for commercial and industrial districts" matches Ord. 16's struck (2) ("within a commercial or industrial zone district"). The "¹" note is flagged and "I" left out. See m1 for (2)(b), which this sentence doesn't need but the row does.
3. **m4 (704(3)).** Faithful. (a): "natural person who is a permanent resident of any hotel, apartment hotel, lodging house, ...", "written agreement ... at least thirty consecutive days during the calendar year or preceding year" (the row's "the preceding year" matches (a); (b) says "preceding calendar year", and the row's (b) sentence doesn't restate the period, so no conflict). (b): "on or after January 1, 2021", "based on the sales or use tax levied by the state", "unless ... expressly subjects such sale to its sales or use tax for the applicable period at the time of adoption of its initial ... ordinance or resolution or subsequent amendment thereto"; the row's "when it adopted or amended its sales tax ordinance" is a fair paraphrase. Two small compressions don't change what it claims: the statute exempts sales to the person (the row says it exempts the person), and (b) says "occupant who is a permanent resident" (the row's "such a resident"). The open questions ("based on" the state's; reach of (3)(b) in a home rule city) are stated without a conclusion ("the city's pages don't say ...; ... is for the courts"), and the Finance Department course is kept.
4. **m9 on the parking row.** Fits. The paragraph opens "The page lists inoperable cars on private property among its nuisance code violations", which is exactly what the page does ("Inoperable Cars on Private Property" under the "Nuisance Code Violations" heading, line 17 to 22); the street rules sit under "Unlawful Parking" / "Abandoned Vehicles", and the paragraph doesn't call them nuisances. The statute sentence is general ("a nuisance your tenant ... commits") and conditional, so it doesn't extend to street parking. Placement before the closing Municode paragraph is fine.
5. **m12 (C101.3.4).** Faithful to the page 2 image: the hazard sentence is quoted whole, so the "when ordered or notified" reading is left to the text; "for each day or part of a day" for "for each and every day or portion thereof", "a violation of the code" for "any violation of any provision of this code", "committed, continued or permitted" verbatim, "on conviction are to be punished by a fine of not more than $1,000" for "upon a conviction of any violation, such person, firm or corporation shall be punished by a fine of not more than $1,000", and the strict liability sentence quoted. "(section 18-10-30, amending section C101.3.4 in Appendix C of the adopted code)" matches the image. Only the citation line's "OCR" is off (m3).
6. **The six "changed from the checker" wordings.** No narrowing or widening:
   - m2 "section 16-3-60's": right (the struck (2) was in 16-3-60).
   - m6 ADU "pages and ordinances": right; the ordinances read are the city's and none says whether Rifle is in an MPO.
   - m7 "lists charges for": right (rates page lines 87 and 88 list the $5.00 / $15.00 and $50.00 charges).
   - m8 "undated ... (its PDF was created in November 2016)": right (the letter prints no date; `pdfinfo` CreationDate Nov 17 2016). "describes the policy "enacted in 2014"" is the letter's own words.
   - m12 "committed, continued or permitted" and "are to be punished": both closer to the source than the checker's text.

## Lighter pass, all 10 rows

- **ADU:** sizes, bedrooms, (c), (d), (e)'s criteria, (3) (three design features, pre-approved plans, siding and roofing), (4) ("one (1) dedicated off-street parking space", alley at staff's grant, "per bedroom" struck by Ord. 20), (5) to (8), the ALA definition sentences and the state paragraph (403(1), (2)(a) to (c), (3)(g), (4); 402(5), (9), (18), (21)) all match. Only m1.
- **Taxes:** quotes and the DOR row match; no lodging tax asserted; course kept. Clean.
- **Utilities:** due dates, FAQ answers, base charges, sewer averaging ("Sewer is not metered"), $26.25, late notice and interruption charges, "paid in full", business hours, the 31-35-402(1)(f) and 38-12-103(1)(b)(II) sentences match. The Utility Billing page also mentions a "Service Interruption Notice", which supports the row's "differ". Clean.
- **Snow:** page and letter quotes exact; the 48-hour plow sentence and driveway sentence match the letter; the 31-15-401(1)(c) paragraph matches the page's heading. Clean.
- **Weeds, junk, dogs:** quotes exact; "Who" now no wider than the page; tire rule keeps "in residential districts" in the body. Clean.
- **Parking:** only m2.
- **Trash:** "should be placed" kept; "at least 3 feet from any obstacle, including the recycling bin" rests on "should not be within 3 feet of any obstacle including the recycle bins", governed by "should". Clean.
- **Permits:** permit list ("including but not limited to"), 2015 International Codes, 2009 IECC, contractor licensing and insurance, septic pointer, wildfire code (18-10-10; recital's "construction and maintenance of habitable structures" in WUI areas; July 1, 2026) match. Only m3.

## Closing list

- `edu-accessory-dwelling-rifle`: VERIFIED after m1.
- `edu-sales-tax-rifle`: VERIFIED now.
- `edu-city-utilities-rifle`: VERIFIED now.
- `edu-sidewalk-snow-rifle`: VERIFIED now.
- `edu-weeds-rifle`: VERIFIED now.
- `edu-junk-nuisance-rifle`: VERIFIED now.
- `edu-parking-vehicles-rifle`: VERIFIED after m2.
- `edu-dog-license-rifle`: VERIFIED now.
- `edu-trash-service-rifle`: VERIFIED now.
- `edu-permits-contractors-rifle`: VERIFIED after m3.

None has to stay NEEDS_REVIEW. All three fixes are exact text; the applier reads m1's new sentence against Ord. 23 pages 2 to 4 at the rule 80 read. Round 2 isn't clean, so a round 3 may run on the three fixed passages if the routine calls for it.
