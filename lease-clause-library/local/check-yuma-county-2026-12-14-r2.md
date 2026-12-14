# Yuma County (GEOID 08125): independent check, round 2 (2026-12-14)

Scope: the 6 Yuma County rows still in play in `local-clauses-CO.csv` (ids ending `-yuma-county`; `edu-right-to-farm-yuma-county` is dropped and out of scope) and their lines in `citations-local-CO.csv`, as left by "Local law (Yuma County): round 1 (2 serious, 7 minor) applied" (8e67d79). I did not draft, edit or run round 1 on these rows. I edited no row and made no web request.

I started from the round 1 report (`check-yuma-county-2026-12-14-r1.md`), the log's "Yuma County: round 1 applied (2026-12-14)" old → new list and its 6 questions, and read every passage round 1 changed against its source:

- the Land Use Code as posted with Supplement No. 2 (`~/local-corpus-build/CO/yuma-county/txt/luc-s2-2026-11-ord-2026-03.txt`): 1-102, 2-102 opening, (A), (B), (C), (D), (F), 2-103, 4-101, 4-102(B)(1), 5-101 opening and (C), 5-103 opening and (C), 5-104(H), 6-102(6), Article 9's opening, 13-101 to 13-104 whole;
- the Land Use page (`txt/land-use.txt`, lines 55-152 and 300-315), the Eastern Transportation Planning Region page (`txt/eastern-tpr.txt`);
- the minutes of September 16, 2024 (page 2) and April 30, 2024 (page 4) on their page images (`derived/img/`), and of March 27, April 15 and May 14, 2025 and May 14, 2024 in the text and OCR;
- the fee schedule on its page image (`derived/img/fee-2025-1.png`);
- the Northeast Colorado Health Department rules 1.2.B to D and 1.8.A to C (`~/local-corpus-build/CO/logan-county/txt/nchd-owts-regs-2026.txt`) and Appendix A page 1, rendered from the Logan corpus PDF with pdftoppm (PDF page 9) and read on the image;
- C.R.S. 30-28-124 whole (saved 2026 title 30, lines 36461-36580) and 29-35-402(15), (21), 29-35-403(1), (2) (saved 2026 title 29, last match of each heading);
- ACS table B25003 (`~/local-corpus-build/CO/_state/census/b25003.dat`) and the 2020 place list (`st08_co_place2020.txt`);
- the VERIFIED Logan County household row and the other VERIFIED county ADU rows (`library.py`-joined library read through the CSV).

**Integrity.** `sha256sum -c` over `SOURCES.txt` from `raw/`: 92 OK, 0 failed (4 header lines aren't hash lines). `check-local.py`: OK. No non-ASCII character in any Yuma body or title.

**Result: 0 serious and 2 minor findings.** Every quote and figure round 1 added matches its source; no may/must flip, and/or change or dropped exception that matters. Both minor findings are about how far a sentence's close reaches, with exact fix text.

## Findings

### Minor

**m1. Second dwelling: the ADU sentence says "doesn't reach" on household estimates, but the statute counts decennial census population** (`edu-second-dwelling-yuma-county`; answers question 4).

- C.R.S. 29-35-402(21)(b): "The portion of a county that is both within a census designated place with a population of forty thousand or more, as reported in the most recent decennial census, and within a metropolitan planning organization."
- The row's basis is ACS B25003: occupied housing units, as estimates with margins of error (county 3,957 ± 115; Idalia 43 ± 35, Joes 34 ± 22, Kirk 18 ± 17, Laird 5 ± 7, Vernon 0 ± 13). That is neither the statute's measure (population) nor its source (the decennial census), and household counts leave out people in group quarters. No decennial population figure for the county or its census designated places is in the saved sources.
- The inference is overwhelmingly likely to be right (a 40,000-person place would need about ten people in every household in the county), but the sources don't settle it. Every VERIFIED county row that rests on household estimates says "doesn't appear to reach" or "likely doesn't reach" (Logan, Montezuma, Alamosa, Montrose, Delta, Garfield, Eagle, Adams, Fremont, Larimer; Archuleta and La Plata "likely"). The same wording fits here.
- "counts ... 43 or fewer in each" also states point estimates as counts.
- **Fix:**
  1. bodyText: replace "the Census Bureau's American Community Survey counts fewer than 4,000 occupied homes in the whole county and 43 or fewer in each of those places (table B25003), so no part of the county is in a census designated place with a population of 40,000 or more, and the state law doesn't reach unincorporated Yuma County" with:
     "census estimates count fewer than 4,000 households in the whole county and a few dozen or fewer in each of those places (American Community Survey, table B25003), which points to populations far under 40,000, so the state law doesn't appear to reach unincorporated Yuma County"
  2. notes: in the Round 1 note, replace "which rules out a 40,000-person CDP, so 29-35-402(21)(b) fails without reaching the MPO question; 'likely' and 'nothing read' removed" with "estimates of households, not the decennial census population 29-35-402(21)(b) counts, so the row says 'doesn't appear to reach', as the VERIFIED Logan, Montezuma and Alamosa County rows do (check round 2, m1); 'nothing read' removed". In the drafting notes, delete "; the checker should weigh whether that supports likely" (answered).
  3. Citation line (ACS B25003): change the note to "Occupied homes (estimates, margin of error): county 3,957 (115); Idalia 43 (35), Joes 34 (22), Kirk 18 (17), Laird 5 (7), Vernon 0 (13)."

**m2. Second dwelling and home occupation: the "for the courts" sentence gives only the reason the state statute might not reach the code** (`edu-second-dwelling-yuma-county`, `edu-home-occupation-yuma-county`; answers question 1).

- The close is right: whether 30-28-124 reaches the Land Use Code is open, and so is how 13-104(A)(2)'s criminal penalty fits with the 2026 civil-only statute. 30-28-124(1)(a) reaches "any zoning resolution or ordinance ... enacted or adopted by the board of county commissioners under the authority of this part 1".
- But the sentence names only the point against ("which sets no zoning districts"). The code's own text points the other way: section 1-102 says "Yuma County is authorized to regulate zoning, planning and the subdivision of land by inter alia. A. C.R.S. § 30-28-101 et seq." (part 1, County Planning, which holds the county zoning sections 30-28-111 and 30-28-113), and 13-104(A)(2), (2)(a) and (3) invoke 30-28-124 three times. A landlord reading only "which sets no zoning districts" could take the civil penalty of up to $2,650 a day as likely not to apply.
- "sets no zoning districts" is itself fair: the code has no base zones or zoning map; it lets the Board designate Community Overlay Districts by resolution (Article 9), and 6-102(6) and Article 14 mention "zone district" in passing.
- **Fix** (both rows, identical sentence): replace "Whether that statute reaches this code, which sets no zoning districts, and how the code's criminal penalty fits with it are for the courts." with:
  "Whether that statute reaches this code, which rests in part on the state's county planning and zoning statutes (section 1-102) but sets no zoning districts, and how the code's criminal penalty fits with it are for the courts."
  Citations: on `edu-second-dwelling-yuma-county`'s first code line change "sections 1-105, 2-101(A), (C), ..." to "sections 1-102, 1-105, 2-101(A), (C), ..."; on `edu-home-occupation-yuma-county`'s first code line change "sections 1-105(A), 2-101(A), ..." to "sections 1-102, 1-105(A), 2-101(A), ...". Notes (both rows): add "Round 2 (2026-12-14): m2: the for-the-courts sentence names 1-102 (authority includes C.R.S. 30-28-101 et seq.) beside 'sets no zoning districts'."

## Round 1 changes read

- **S1 (both rows).** Every clause of the inserted passage matches 13-102(A)(1)(a)(4), (5), 13-103(A)(3) and 13-104(A)(1), (2), (2)(a), (b):
  - "Fines begin to accumulate when the notice of violation is delivered" for "upon the delivery receipt of notice of violation"; "after the 30 days a cease and desist order may be issued while fines keep accumulating" for "After thirty (30) days a cease and desist may be ordered whiles fines will still be accumulated" (may kept).
  - "a finished project that violates the code is assessed a fine the Board sets" for "Finished projects under violation of this Code will be assessed a fine established by the BoCC".
  - "may also bring a civil or criminal action, or both, against the owner of property where a violation is confirmed or reasonably believed to exist" for "shall be empowered to bring either a civil or a criminal (or both) action against the owner ... alleged, and, following investigation, has been confirmed or is reasonably believed to exist": "owner" only, as (A)(1) reads; "shall be empowered" as "may" is the same grant.
  - The penalty ($100 per violation, ten days, or both, or the 30-28-124 amendment remedy, each day a separate offense) and "after written notice to correct the violation within thirty days" match (A)(2) and (2)(a), (b): the 30-day notice comes before the criminal referral, and the row ties it to the criminal remedy only.
  - The state sentence matches 30-28-124(1)(a), (b)(II), (f) and is the VERIFIED Logan County wording less the presumptive maxima and (2), (3) (narrower, not wrong). The ten-day notice in (1)(b)(II) is the step "to pursue a violation"; stating it as coming before the court's order, as Logan does, is fair.
- **S2 (septic).** "every land use permit is subject to the code's general standards" is 5-101's opening ("The following General Standards shall apply to all Land Use Permits"); "which call for adequate water and wastewater service, with a letter of approval from the State Engineer ... and one from the Northeast Colorado Health Department documenting that the wastewater system is adequate to serve the proposed use" is 5-101(C) (the letters are the applicant's to provide; "call for" doesn't say who provides them but doesn't widen the rule; the article's preface puts the showing on the applicant). The 5-103(C) sentence keeps its Minor/Major scope, its two exceptions, and "and/or" rendered as "or" inside a negative ("won't cause ... or ..."), which means the same. 4-102(B)(1)(i), (j) are on the Activity Notice application, whose (h) asks the dimensions "of building or addition", so "for a new home or addition" fits.
- **m1 (lodging).** September 16, 2024 (page image: "discussed the viability of adding a lodging tax as a ballot question to Yuma County citizens and its likelihood of passing"), March 27, 2025 ("the potential benefits of a lodging tax for Yuma County's revenue"), April 15, 2025 ("feasibility of conducting a survey to assess citizens' interest in implementing a lodging tax") and May 14, 2025 ("survey study ... to see the potential for introducing a ballot measure concerning a county lodging tax") support the new sentence; "citizens'" is the April minutes' own word. The DR 1003 caveat is in the transcript. Clean.
- **m2 (second dwelling, apart from m1 above).** 2-102's opening (class "shall be made at the time of the preapplication interview"), 2-102(B)'s "presented to the BoCC for approval of resolution", 4-101(B)(2) (Board or Planning Commission review of the class) and the Land Use page's Activity Notice list ("Moving a mobile home on to your land") all match.
- **m3 (septic).** NCHD 1.2.D "a municipality or special district" fits "city, town or special district". The variance bullet is the VERIFIED Logan wording; 1.8.A.1 ("Variances cannot be granted by staff"), 1.8.C.1 ("A Public Hearing must be held for all variance requests") and Appendix A page 1 on the image ("Variances Allowed" and "Allow LPHA determination for certain property line setback reductions" checked) support it.
- **m4 (home occupation).** See question 5.
- **m5 (burns).** April 30, 2024, page 4 on the image: "Commissioner Weaver moved to set fees ... Commissioner Gates seconded the motion which passed by a unanimous vote." "the Board passed a motion" is right; "Until the texts are available" is plain.
- **m7 (household).** The NCHD citation now carries "43.6.A.2.d & e"; Appendix A page 1 checks "Bedrooms 1 through 3: 2 people per bedroom / All additional Bedrooms: 1 person per bedroom" with that citation. Clean.

## Answers to the round 1 questions

1. **S1, scope and close.** The passage is no wider than 13-102(A)(1)(a)(4), (5), 13-103(A)(3) and 13-104(A) (detail above): it names "the owner" only for the judicial action, and puts the 30-day notice before the criminal remedy. It is also no wider than 30-28-124(1)(a), (b)(II), (f). "For the courts" is the right close, since the code rests in part on part 1 (1-102) and invokes 30-28-124, yet sets no zoning districts. The sentence should name both sides (m2).
2. **S1 citation note.** Right. The code's "C.R.S. § 30-28-124(b)(II)" leaves out the "(1)"; the saved 2026 text keeps (1)(b)(II), the ten-day notice and summons (only (I) and (III) are "Deleted by amendment, L. 2026"). If the note is touched again, clearer wording would be: "13-104(A)(2)(a) cites '30-28-124(b)(II)', that is (1)(b)(II), the ten-day notice the 2026 amendment kept; the code gives thirty days." Not a finding.
3. **S2's rendering of 5-101 and 5-103.** Fair (detail above). 5-101's opening reaches every class, Activity Notice included; 5-103's reaches only Minor and Major.
4. **ACS as the basis for "doesn't reach".** No: household estimates aren't the statute's test (decennial census population of the census designated place, plus an MPO). The fix (m1) states only what the sources settle and matches the VERIFIED county rows. The MPO half isn't needed, and the row doesn't lean on it beyond quoting the county's "a rural planning group" (`eastern-tpr.txt` line 18, exact).
5. **m4's plain words.** Fair. The page's heading reads "Request for an Exemption from Land Use Permit – Home Occupations" (`land-use.txt` line 138), and the row says the page "lists a request for an exemption from the land use permit for home occupations". The fee schedule's line (on the image: "request for Exemption from Land Use permit – Home Occupations" under MINOR LAND USE PERMIT, $300.00 plus fees) and 2-102(F)(1) ("shall not require a Land Use Permit so long as ...") are both stated, and the Administrator course fits the page's FAQ ("Home occupations are allowed with no permitting process if they meet the minimum standards").
6. **Flips and dropped conditions in the edited passages.** None found. May/must: "may be ordered" → "may be issued", "shall be empowered" → "may", "will be assessed" → "is assessed", "No Land Use Change shall be approved" → "can't be approved", all kept. And/or: 13-102's "and/or by hand delivery and by posting" kept; 5-103(C)'s "and/or" inside a negative kept in meaning. Conditions: 5-103's Minor/Major scope and both exceptions kept; 13-104(A)(1)'s "confirmed or reasonably believed" kept; the burn motion stated as a motion, with "the adopted resolution may differ". The only reach problems are m1 and m2.

## Lighter pass over the remaining text

- **Lodging.** Unchanged sentences match the rate workbook figures and the DR 1003 transcript as round 1 found; the short-stay and exemption bullets are the VERIFIED Teller wording less its local-tax clause, which fits a county with no local sales tax in the rate table. Clean.
- **Second dwelling.** 2-102(A)(1)(a) to (c), 2-102(B)(1), 2-102(D), 2-103(A) to (C), 5-104(H)(1) to (6) and the fee schedule (on the image: $100 residential, $150 / $300 / $500 plus mailing, admin and recording fees; "Construction of 2nd or 3rd dwelling on 35 acres or smaller") all match. The 13-102 and 13-103 sentences match. Clean apart from m1 and m2.
- **Household.** Clean.
- **Home occupation.** 2-102(F)(1) and its a to e match word for word in substance; "Should the BoCC receive a complaint on a home occupation, exempt status may be reconsidered or nullified" exact. Clean apart from m2.
- **Septic.** Clean.
- **Burns.** Clean as worded; stays open on the unposted texts.
- **Research notes in bodyText.** None.

## Closing list

- `edu-lodging-tax-yuma-county`: VERIFIED now.
- `edu-second-dwelling-yuma-county`: VERIFIED after m1 and m2.
- `edu-household-definition-yuma-county`: VERIFIED now.
- `edu-home-occupation-yuma-county`: VERIFIED after m2.
- `edu-septic-yuma-county`: VERIFIED now.
- `edu-burn-ban-controlled-burns-yuma-county`: stays NEEDS_REVIEW on the texts of Ordinance 2025-1 and Resolution 5.14.2024 A, which aren't posted (`needs-taylor.md` item 73).
- `edu-right-to-farm-yuma-county`: out of scope (dropped at round 1; removed at wrap-up).

Both fixes narrow or balance a sentence without adding a new claim, so they can be applied and read under rule 80 at sync without a round 3.
