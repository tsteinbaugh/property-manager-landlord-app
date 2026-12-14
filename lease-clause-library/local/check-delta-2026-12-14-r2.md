# Delta city (GEOID 0819850): independent check, round 2 (2026-12-14)

Scope: the 10 Delta city rows in `local-clauses-CO.csv` (ids ending `-delta`, not `-delta-county`) and their 90 lines in `citations-local-CO.csv` (85 drafted, 6 inserted and 1 deleted in round 1), as round 1 left them. I did not draft, edit or check these rows before. I read every passage round 1 changed against its cited source, then made a lighter pass over all 10 rows. Sources: the saved corpus (`~/local-corpus-build/CO/delta/`: `txt/`, `ocr/`, `raw/`, `derived/`), the DR 1003 transcript and rate workbook (`~/local-corpus-build/CO/county-lodging-2026-12-02/`), the saved C.R.S. titles 29, 30 and 38, and the parent rows (read through `library.py`). I edited no row, made no web request and ran no backend tests.

**Result: 1 serious and 5 minor findings.** Six rows can close now, two after a stated fix, and three must stay NEEDS_REVIEW on Municode chapters (see "Closing list"). Because of S1, this round isn't clean.

## Integrity

- **Hashes.** All 143 `raw/` files listed in `SOURCES.txt` check out (`sha256sum -c`). The two outside files it lists live in their own folder, as round 1 noted.
- **Page images.** I rendered and read these on the image:
  - Chapter 15.04 as posted (DocumentCenter 2610), PDF pages 17 to 19: IFC 304.1.2 through 308.1.6.3. There are no strikeouts or markings, and the text layer matches word for word.
  - Ordinance No. 8, 2026, PDF page 4 (`derived/img-ord8-2026-4.png`): 8.16.020(A)(1) to (3), (B) and (C) and the definitions match the row. The blue "or is an approved commercial use" is the Litera Compare insertion, as round 1 said.
- **Quotes.** Every double-quoted passage in the 10 titles and bodies (55 passages) is found in `txt/`, `ocr/`, `derived/weed-control-image-read.txt`, the DR 1003 transcript or the C.R.S. titles. Whitespace, quote marks and hyphens were normalized; the script is in the scratchpad, not the repo. The one miss is the 8.16.020(A) quote, which spans a page break in the text layer; it matches the page image.
- **Statutes.** C.R.S. 29-20-111(2) to (4) (title 29 lines 28032 to 28057) and 30-11-107.5(1) and (2)(c) (title 30 lines 15061 to 15109) are stated correctly in the edited passages.
- **Citations.** 90 `-delta` lines. Round 1's new and changed lines match the row text: the 15.04 line for the utility row, the county-row line for the lodging row, the 8.08 LEAD line, the 12.08 LEAD line, and the 1.08 lines for the open burning row. The snow row's 31-15-401(1)(c) line is gone. `check-local.py` passes.
- **Research notes in bodyText:** none.
- **New may/must or and/or flips:** none in the edited passages.

## Round 1 findings: resolved?

| Finding | Resolved? | Note |
|---|---|---|
| S1 (city sales tax) | Yes | "Which rentals the city taxes" and "Ordinary leases" state the Sales Tax page and `edu-rent-tax-co` fairly. "or for longer rentals too" leans toward the tax reaching short stays, but the state sales tax already reaches accommodations, so it doesn't mislead. Neither bullet says the city does or doesn't tax long-term rent. |
| S2 (open burning) | Mostly | Each sub-bullet's text is accurate. The two reworded passages are closer to the code than the checker's text: 307.5's "other approved means ... ready for immediate use and sufficient for the fire", and 308.1.4.1's "in or near ... interior living space", where "in or near" governs the whole list in the source. The amendment list isn't complete and one list is shortened in a way that changes how its exception reads: see m1 to m3. |
| m1 (county lodging tax) | Yes | "is liable for it and files" matches 30-11-107.5(2)(c) ("is liable and responsible for the payment"). The spelled-out cautious course matches the parent's "register and collect if in doubt". |
| m2 (hotels and motels) | **No, it introduced an error** | See S1 below. |
| m3 (household) | Yes | The 17.04.010(C) quote is exact. "the regulation of land" shortens "the regulation and development of land, including regulation by these zoning regulations" without changing it. "says conflicting state statutes are superseded" is fair. "never a reason to turn away a household because of its children" follows from a figure that counts adults only. |
| m4 (code currency) | Yes | Present in the short stays, travel homes, housing and weeds rows. |
| m5 (penalties) | Yes | "As amended by" is right. The June 16, 2026 minutes take Ordinance #5 at the public hearing and #6 later, and #6 was adopted unanimously as an emergency ordinance. The uniform check sentence is acceptable in rows 1, 2 and 4: "it" plainly means Ordinance No. 6, and one wording in every row is better. The 15.04.050 sentence is exact, but see m4 below. |
| m6 (fences, cistern) | Yes | "(or treated or painted)" and "(or treated)" follow 15.04.060(A). "chain link not properly attached to its supports" is (E)(4) almost word for word. Dropping the Fort Uncompahgre proviso is right, since it doesn't apply to rentals. |
| m7 (alarms) | Yes | IBC 915.2.1, IRC 315.3 and IFC 1101.1 Exceptions 1 and 3 (lines 209 to 212, 418 to 421, 996 to 1044) are stated correctly. The pointer is now `edu-alarm-duties-co`. |
| m8 (travel homes) | Yes | 15.52.020(B) and 15.52.030(B), and 17.04.220(B)(1)(a) ("may be parked anywhere upon property"), are stated correctly, and the cautious course is right. |
| m9 (utilities) | Yes | The table heading on line 631 is right. The 15.04 READ line was added. |
| m10 (litter and junk) | Yes | Read on the page image. |
| m11 (weeds title) | Yes | |
| m12 (snow) | Yes | The paragraph and its line are gone, and 12.08 is on the LEAD line (2.14.020(I), Ordinance No. 6, 2025 line 59). |

## Findings

### Serious

**S1. Short stays: hotels and motels aren't a B-1-only use, and "Downtown" in the title is wrong** (`edu-short-term-rental-delta`; introduced by round 1's m2).

- Round 1 wrote that hotels and motels are "a use by right in the B-1 (central business) district only", and the title ends "and Hotels and Motels Downtown". The round 1 checker had said "no other district lists them".
- But two other districts take in B-1's list by reference:
  - 17.04.150(B)(1), B-2: "Those listed in the B-1 District as “uses by right.”"
  - 17.04.160(B)(1), B-3: "Uses listed as “uses by right” in the B-1 and B-2 Districts."
- So hotels and motels are a use by right in B-1, B-2 and B-3 (`txt/...2601...` lines 679, 749 to 756, 913 to 920). No other district takes in the B lists: I-R takes in the I district's list, and I excludes residential uses.
- The row, its title and the "Whole-home stays" bullet all say the use is downtown only. A landlord in a B-2 or B-3 district would read the hotel and motel use as not reaching them.
- **Fix:**
  1. Title: "Short Stays: The Posted Zoning Code Has No Short-Term Rental Permit; It Names Bed and Breakfasts of Thirty Days or Less With a Manager Living There, and Hotels and Motels in the Business Districts".
  2. Replace "The short-stay uses the chapter names are hotels and motels, a use by right in the B-1 (central business) district only and not defined in the chapter (sections 17.04.140, 17.04.230), and the bed and breakfast operation:" with "The short-stay uses the chapter names are hotels and motels, not defined in the chapter and a use by right in the B-1 (central business), B-2 and B-3 districts (sections 17.04.140 to 17.04.160, 17.04.230; the B-2 and B-3 districts take in the B-1 district's uses by right), and the bed and breakfast operation:".
  3. In "**Whole-home stays.**", change "(including the undefined hotel and motel use in the B-1 district)" to "(including the undefined hotel and motel use in the B-1, B-2 and B-3 districts)".
  4. In the notes, after round 1's "no other hit for hotel or motel in the chapter and no definition in 17.04.020" add: "; but 17.04.150(B)(1) (B-2: 'Those listed in the B-1 District as') and 17.04.160(B)(1) (B-3: 'Uses listed as') take in the B-1 uses by right, so hotels and motels are a use by right in B-1, B-2 and B-3 (check round 2, S1)". If the row's 17.04 citation line names sections, add 17.04.150 and 17.04.160.

### Minor

**m1. Open burning: the 307.1.1.1 list drops "permanent fire pits and fire places", which widens the LP-gas exception** (`edu-open-burning-delta`).

- 307.1.1.1 prohibits "Open burning, bonfires, recreational fires, portable outdoor fireplaces, fire pits (non-portable wood burning), and permanent fire pits and fire places" when conditions are hazardous. It then excepts "Permanent fire pits and fire places or portable outdoor fire places operated with LP-gas containers" (page 17 image).
- The row's list leaves out permanent fire pits and fireplaces. Read that way, the exception looks like it frees every permanent fire pit, wood ones included, from the red flag and wind rule.
- The source puts them on the prohibited list, so the exception is best read as reaching only LP-gas units.
- **Fix:** replace the first sub-bullet with:
  "- Open burning, bonfires, recreational fires, portable outdoor fireplaces, wood-burning fire pits, and permanent fire pits and fireplaces "shall be prohibited when atmospheric conditions or local circumstances make such fires hazardous", and burning isn't permitted when sustained winds exist or under a National Weather Service red flag warning. The amendment excepts "Permanent fire pits and fire places or portable outdoor fire places operated with LP-gas containers"; since permanent fire pits and fireplaces are on the prohibited list, the cautious reading is that the exception covers only those that burn LP-gas (IFC 307.1.1.1)."

**m2. Open burning: the IFC amendment list isn't complete** (`edu-open-burning-delta`; checked against `txt/...2610...` lines 702 to 837 and page images 17 to 19).

- Present and exact: 307.1 (to 8.08), 307.1.1.1 (but see m1), 307.1.2, 307.1.3, 307.3, 307.4.2 to 307.4.5 (distances and fuel size), 307.5 (as reworded), and 308.1.4.1.
- Missing or narrowed:
  - **307.4.1, bonfires.** Not within 50 feet of a structure, property line or combustible material. Fuel no more than 8 feet across and 4 feet high unless the fire code official approves.
  - **307.2's first sentence.** A permit is needed for ceremonial bonfires.
  - **The clearing sentence in 307.4.1 to 307.4.5.** "Conditions which could cause a fire to spread within [the distance] ... shall be eliminated prior to ignition."
  - **307.2's second sentence.** It says these fires "must adhere to all requirements listed in the most recently adopted version of the IFC"; the row's "must meet these rules" is narrower.
  - **307.5's rating.** The extinguisher must have a "minimum 4-A rating".
  - **308.1.6.3, sky lanterns.** No one may release one, tethered or untethered (line 833, page 19).
- Rightly left out: 304.1.2 (a vegetation exception, not burning) and 307.1's general kindling sentence (it is covered by the rest).
- **Fix:**
  1. Replace the sub-bullet beginning "A recreational fire or wood-burning fire pit may not be within 25 feet" with:
     "- A bonfire may not be within 50 feet of a structure, property line or combustible material (combustible fences included), and its fuel may be no more than 8 feet across and 4 feet high unless the fire code official approves; a ceremonial bonfire needs a permit from the fire code official (IFC 307.4.1, 307.2). A recreational fire or wood-burning fire pit may not be within 25 feet of a structure, property line or combustible material, and its fuel may be no more than 3 feet across and 2 feet high; a portable outdoor fireplace burning gas or wood may not be used within 15 feet, and a permanent fire pit or fireplace burning gas or wood not within 5 feet. Anything that could spread the fire within those distances must be cleared before it is lit (IFC 307.4.1 to 307.4.5). Recreational fires, portable outdoor fireplaces, wood-burning fire pits and permanent fire pits and fireplaces need no permit but must meet every requirement of the fire code as the city adopts it (IFC 307.2)."
  2. In the 307.5 sub-bullet, change "with a portable fire extinguisher or other approved means" to "with a portable fire extinguisher rated at least 4-A or other approved means".
  3. Add a last sub-bullet: "- No one may release a sky lantern, tethered or untethered (IFC 308.1.6.3)."
  4. In the 15.04 citation line's note, change "IFC 307.1 to 307.5 and 308.1.4.1 amendments" to "IFC 307.1 to 307.5, 308.1.4.1 and 308.1.6.3 amendments". Record the additions in the notes (check round 2, m2).

**m3. Open burning title: "High Winds" for the code's "sustained winds", and no sign that it rests on the posted text** (`edu-open-burning-delta`; this answers round 1's question 2).

- 307.1.1.1 says "when sustained winds exist". "High winds" is a different test.
- The short stays title says "The Posted Zoning Code". The open burning title states the posted 2022 amendments as current rules, while its body says the code was recodified in 2026.
- **Fix:** Title: "Outdoor Fires: Under the Posted Fire Code Amendments, Wood Fire Pits Must Be 25 Feet From Structures and Property Lines, Always Attended and Never in Sustained Winds or Red Flag Warnings; No Burning Trash or Yard Waste; City and County Burn Bans Apply".

**m4. Chapter 15.04's penalty names a fine only, but the next sentence gives the general fine-or-jail penalty without tying the two together** (`edu-housing-maintenance-delta`, `edu-open-burning-delta`; from round 1's m5).

- 15.04.050(A): "may be punished by a fine in accordance with the Chapter 1.08". It doesn't mention jail.
- The rows then quote 1.08.010's "fine ... or ... imprisonment ... unless a lower maximum sentence is specified". A reader may take jail to apply to a fence or fire-code violation.
- **Fix:** in both rows, change "and the city may go to court to stop a violation (section 15.04.050)." to "and the city may go to court to stop a violation (section 15.04.050); the chapter names a fine, not jail."

**m5. Lodging: the rate table's PSI tax isn't a special district tax** (`edu-lodging-tax-delta`; drafted text, lighter pass).

- The row says "two 0.8 percent special district taxes".
- The workbook's legend defines PSI as "Public Safety Improvements sales tax" and HSD as "Health Services District sales tax". PSI is a public safety improvements tax, not a special district's.
- **Fix:** change "and two 0.8 percent special district taxes" to "and two 0.8 percent taxes the table lists as a public safety improvements sales tax and a health services district sales tax". In the notes, record the legend (check round 2, m5).

## Lighter pass (all 10 rows)

- **Household:** clean. The family and dwelling unit quotes are exact; 17.04.300(D) to (F) is exact.
- **Short stays:** S1. The bed and breakfast districts are right (A-1 conditional use 3; R-2 use by right 8; R-3, R-4, MHR, MR and OR). No B district lists bed and breakfasts.
- **Lodging:** m5. The rest is clean.
- **Travel homes:** clean. 15.52.010(C), 15.52.030(A), 15.52.040(B) and 15.52.120(B) to (E) are exact; 2.14.020(N) is right.
- **Housing upkeep:** m4. The rest is clean. The 15.04.010 code list, the IEBC 1401.2 deletion, 15.04.070(A)(1), (4) and (B), and 2.14.020(M) are right.
- **Utilities:** clean. The fees match Tables 8A to 8D and E; the sewer note is right (footnote ** "permanent residential customers"); the Refuse page quotes are exact.
- **Litter and junk:** clean (page image read).
- **Weeds:** clean against the flier transcript.
- **Snow:** clean against the Snow Removal page.
- **Open burning:** m1 to m4. The FAQ paraphrase matches the FAQ. "Only in agriculturally zoned areas" is narrower than the FAQ's permission, which is the cautious direction, so it isn't a finding.

## Closing list

| Row | Can it close? |
|---|---|
| `edu-household-definition-delta` | **VERIFIED now** (posted chapter 17.04, stated as posted, check sentence present) |
| `edu-short-term-rental-delta` | **VERIFIED after S1's fix** |
| `edu-lodging-tax-delta` | **Must stay NEEDS_REVIEW** on Municode chapter 3.04 (whether the city's tax reaches any rent, and any city lodging tax). Apply m5 now. |
| `edu-travel-home-delta` | **VERIFIED now** |
| `edu-housing-maintenance-delta` | **VERIFIED after m4's fix** |
| `edu-utility-service-delta` | **Must stay NEEDS_REVIEW** on Municode Title 13 (13.04 and the other utility chapters: accounts, deposits, shut-off, owner liability, liens) and chapter 8.12 (trash) |
| `edu-litter-junk-delta` | **VERIFIED now** (Ordinance No. 8, 2026, draft 4, adopted after the recodification) |
| `edu-weeds-delta` | **VERIFIED now** (stated as the flier's; check sentence present) |
| `edu-sidewalk-snow-delta` | **VERIFIED now** (stated as the page's; no code claims) |
| `edu-open-burning-delta` | **Must stay NEEDS_REVIEW** on Municode chapter 8.08 (open burning, to which 15.04.030 sends it) and the recodified 15.04 and 1.08. Apply m1 to m4 now. |

S1 is a serious finding introduced in round 1, so this round isn't clean. A round 3 should read S1's fix, and the open burning fixes if they are applied with it.
