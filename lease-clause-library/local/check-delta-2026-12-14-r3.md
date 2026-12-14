# Delta city (GEOID 0819850): independent check, round 3 (2026-12-14)

Scope (narrow, as set in `lease-clause-decision-log-local-CO.md`, "### Delta city: round 2 applied (2026-12-14)"): the passages round 2 changed in four Delta city rows of `local-clauses-CO.csv`, as round 2 left them.

1. `edu-short-term-rental-delta`: the title, the uses sentence and "Whole-home stays" (round 2's S1), against chapter 17.04 as posted.
2. `edu-open-burning-delta`: the title and the 307.1.1.1, distances (307.2, 307.4.1 to 307.4.5), 307.5 and sky lantern sub-bullets (round 2's m1 to m3), against chapter 15.04 as posted.
3. `edu-housing-maintenance-delta` and `edu-open-burning-delta`: "the chapter names a fine, not jail" (round 2's m4), against 15.04.050.
4. `edu-lodging-tax-delta`: the PSI and HSD names (round 2's m5), against the rate workbook.
5. In those passages: any may/must or and/or flip, dropped condition, or claim wider than the source.

I did not draft, edit or check these rows before. Sources: the saved corpus (`~/local-corpus-build/CO/delta/`: `txt/`, `derived/`), the page images named below (viewed), and the saved rate workbook (`~/local-corpus-build/CO/county-lodging-2026-12-02/Colorado_Jurisdiction_Codes_Rates_July-Dec2026.xlsx`, unzipped in the scratchpad and its sheet XML read directly). I edited no row, made no web request and ran no backend tests.

**Result: 0 serious and 2 minor findings.** No serious finding, so this round is clean on the serious scale. Both minor findings are optional to apply before closing: m1 narrows a prohibition slightly; m2 is in a note, not in landlord text.

## What I read

- **Chapter 17.04** (`txt/DocumentCenter__View__2601__Chapter-17-04-Zoning-Regulations.txt`) and page images `derived/img-zoning-1704-16-16.png`, `-17-17`, `-18-18` and `-21-21`. The text layer matches the images.
  - 17.04.140(B)(11) (line 679): "Hotels and motels (off-street parking required)."
  - 17.04.150(B)(1) (lines 755 to 756): "Those listed in the B-1 District as “uses by right.”"
  - 17.04.160(B)(1) (lines 919 to 920): "Uses listed as “uses by right” in the B-1 and B-2 Districts."
  - 17.04.140(D) (lines 712 to 727) and 17.04.150(D) (lines 794 to 807) don't name hotels or motels. 17.04.160 has no (D) exclusion list; its (D) is performance standards.
  - 17.04.020 has no hotel or motel definition. The only other hit for hotel or motel in the chapter is 17.04.230's parking line (line 1376).
- **Chapter 15.04** (`txt/DocumentCenter__View__2610__...Chapter-1504-Building-Regulations.txt`) lines 702 to 837 and 1395 to 1430, and page images `derived/img-1504-17-17.png` to `-20-20.png`. The text layer matches the images word for word. There are no strikeouts or markings.
- **Ordinance No. 6, 2026** (`txt/DocumentCenter__View__3462__...`) lines 55 to 76: 1.08.010(A), read for item 3.
- **The rate workbook:**
  - Sheet "Tax Codes" (`xl/worksheets/sheet4.xml`): PSI "Public Safety Improvements sales tax" and HSD "Health Services District sales tax".
  - Row 180011 on "By Name" and "By Juris Codes": DELTA, self-collected; total rate 9.5; State 2.9, County 2, City 3, PSI 0.8, HSD 0.8.

## Item by item

### 1. Short stays (`edu-short-term-rental-delta`): clean

- **Title** ("... and Hotels and Motels in the Business Districts"): correct. B-1, B-2 and B-3 are the chapter's only B districts (table of contents, lines 28 to 31; B-4 was folded into B-2, line 752). The chapter names hotels and motels only in B-1's list, which B-2 and B-3 take in.
- **Uses sentence:** correct. "not defined in the chapter" matches 17.04.020. "a use by right in the B-1 (central business), B-2 and B-3 districts" matches 17.04.140(B)(11), 17.04.150(B)(1) and 17.04.160(B)(1). "the B-2 and B-3 districts take in the B-1 district's uses by right" states the two cross-references fairly. The citation "17.04.140 to 17.04.160, 17.04.230" is right.
- **Whole-home stays:** correct. "isn't settled by its text" and the advice to ask the Planning Department are unchanged and still fit.
- **No flips and nothing wider than the source.** The row doesn't say hotels and motels are allowed *only* in the B districts.
- **Observation, not a finding.** The I and I-R conditional-use lists open with "Any commercial or industrial use" (I, 17.04.190(C)(1)) and "Any industrial or commercial use" (I-R, 17.04.210(C)(1)), "other than the uses by right ... which comply with the performance standards". Those words don't name hotels or motels. The row says only where the chapter *names* them, and its whole-home advice (ask the Planning Department) covers any doubt, so no change is needed.

### 2. Open burning (`edu-open-burning-delta`): one minor finding (m1)

- **Title:** correct.
  - "25 Feet From Structures and Property Lines" matches 307.4.4; it drops "or combustible material", which is fine in a title.
  - "Always Attended" matches 307.5.
  - "Never in Sustained Winds or Red Flag Warnings" matches 307.1.1.1's second sentence. A wood-burning fire pit is not in the LP-gas exception.
  - The trash and yard-waste and burn-ban clauses come from the police FAQ and the county row, after semicolons. "Under the Posted Fire Code Amendments" reads as scoping the first clause. Acceptable.
- **307.1.1.1 sub-bullet:** correct.
  - The prohibited list matches the source, with "fire pits (non-portable wood burning)" rendered as "wood-burning fire pits".
  - The quote is exact.
  - "when sustained winds exist or under a National Weather Service red flag warning" keeps both triggers and their "or".
  - The exception is quoted exactly, and the LP-gas reading is labeled "the cautious reading". That is right: the source is ambiguous about whether "operated with LP-gas containers" reaches permanent pits and fireplaces, and putting them on the prohibited list supports the cautious reading.
- **Distances sub-bullet:** correct.
  - 307.4.1: 50 feet from "a structure, property line, or combustible material (including combustible fences)". Fuel no more than 8 feet in diameter and 4 feet in height "unless approved by the fire code official". The row correctly attaches the approval to the fuel size only, not to the distance.
  - 307.2: a permit for ceremonial bonfires from the fire code official.
  - 307.4.2 and 307.4.4: 25 feet; fuel 3 feet by 2 feet.
  - 307.4.3: "shall not be used within 15 feet".
  - 307.4.5: "shall not be operated within 5 feet".
  - The clearing sentence ("shall be eliminated prior to ignition") is stated fairly as "must be cleared before it is lit".
  - 307.2's second sentence is stated as "need no permit but must meet all the requirements of the most recently adopted version of the fire code". That matches "do not require a permit, but must adhere to all requirements listed in the most recently adopted version of the IFC"; "the fire code" stands for "the IFC", which the bullet's parent names as the International Fire Code.
  - No must/may flip.
- **307.5 sub-bullet:** correct.
  - "constantly attended by a competent adult until it is out" matches "competent person (adult) until the fire is extinguished".
  - "a portable fire extinguisher rated at least 4-A or other approved means, such as dirt, sand, a water barrel or a garden hose" matches the source. "Water truck" is dropped from an illustrative list, which is harmless.
  - "ready for immediate use and sufficient for the fire" matches.
- **Sky lantern sub-bullet:** m1 (below).
- **Observation, not a finding.** 307.1 sends "Any reference to open burning" to chapter 8.08 "and not the International Fire Code", yet 307.1.1.1, 307.3 and 307.5 still name open burning. The row reports what the amendments say and stays NEEDS_REVIEW on chapter 8.08, which is where this gets settled.

### 3. "The chapter names a fine, not jail" (both rows): clean

- 15.04.050(A): "may be punished by a fine in accordance with the Chapter 1.08"; no jail in (A) to (D). The added clause states the chapter's text accurately.
- 1.08.010(A), as Ordinance No. 6, 2026 prints it, reaches "any code adopted by reference" with fine, jail or both "unless a lower maximum sentence is specified".
- The rows' next sentence quotes that proviso, so a reader has both pieces. The row doesn't claim jail is barred, only what chapter 15.04 names. Nothing is wider than the source.

### 4. Lodging tax names (`edu-lodging-tax-delta`): body clean; one minor finding in the notes (m2)

- **Body:** correct. "two 0.8 percent taxes the table lists as a public safety improvements sales tax and a health services district sales tax" matches the legend. The rest of the sentence matches row 180011: self-collected 3 percent, State 2.9, County 2, total 9.5.
- **Notes:** m2 (below).

### 5. Flips, dropped conditions, wider claims

None in the passages in scope, apart from m1's dropped "cause to be released".

## Findings

### Serious

None.

### Minor

**m1. Sky lanterns: the row drops "or cause to be released"** (`edu-open-burning-delta`).

- 308.1.6.3 (`txt/...2610...` lines 833 to 837; page image `img-1504-20-20.png`): "A person shall not release or cause to be released a tethered or untethered sky lantern."
- The row's "No one may release a sky lantern, tethered or untethered" leaves out causing a release, for example by handing one to a guest. That makes the prohibition read narrower than the source.
- **Fix:** replace the sub-bullet with "- No one may release, or cause to be released, a sky lantern, tethered or untethered (IFC 308.1.6.3)." In the notes: "Round 3 (2026-12-14): m1: 308.1.6.3's 'or cause to be released' restored."

**m2. Lodging notes: the legend's row numbers are off by one** (`edu-lodging-tax-delta`, notes only; no landlord text affected).

- The round 2 note says the "Tax Codes" sheet defines PSI at "row 17" and HSD at "row 19".
- The sheet XML (`xl/worksheets/sheet4.xml`, `<row r="18">` and `<row r="20">`) puts them on spreadsheet rows 18 and 20. `derived/workbook-tax-codes-legend-r2.txt` carries the same numbers as the note, so it was likely counted from the first data row.
- **Fix:** in the row's Round 2 note, change "(row 17)" to "(row 18)" and "(row 19)" to "(row 20)". If the transcript is touched, add a line saying its row numbers are one less than the spreadsheet rows 18 and 20. The definitions themselves are right.

## Closing list

| Row | Status |
|---|---|
| `edu-household-definition-delta` | **VERIFIED** (round 2's list stands; not in round 3's scope) |
| `edu-short-term-rental-delta` | **VERIFIED** (S1's fix reads correctly against 17.04.140 to 17.04.160). The Municode LEAD line for Titles 3, 5 and 17 stays a lead. |
| `edu-lodging-tax-delta` | **NEEDS_REVIEW** on Municode chapter 3.04 (whether the city's tax reaches any rent, and any city lodging tax). Apply m2 to the notes. |
| `edu-travel-home-delta` | **VERIFIED** (round 2's list stands) |
| `edu-housing-maintenance-delta` | **VERIFIED** (m4's clause reads correctly against 15.04.050) |
| `edu-utility-service-delta` | **NEEDS_REVIEW** on Municode Title 13 (13.04 and the other utility chapters) and chapter 8.12 (round 2's list stands) |
| `edu-litter-junk-delta` | **VERIFIED** (round 2's list stands) |
| `edu-weeds-delta` | **VERIFIED** (round 2's list stands) |
| `edu-sidewalk-snow-delta` | **VERIFIED** (round 2's list stands) |
| `edu-open-burning-delta` | **NEEDS_REVIEW** on Municode chapter 8.08 (open burning, to which IFC 307.1 as amended sends it) and the recodified chapters 15.04 and 1.08. Apply m1 now. |

This is the last allowed round (SOP rule 80). The m1 and m2 edits are small enough for Claude Code's rule 80 read at sync.
