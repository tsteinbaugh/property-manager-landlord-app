# [Local law] Cortez city (GEOID 0817375, Montezuma County, home rule): independent check, round 3 of 3 (2026-12-10)

Checker: a fresh Claude Code agent. The repo was read-only for this check apart from this report. I fetched nothing from the web, ran no git writes or tests, and didn't touch status or last_checked. Page images were rendered to scratch a few at a time, read as images and deleted.

## Result
- **Not clean, but only by 3 minor findings and 0 serious ones.** Nothing a landlord reads changes in substance. One finding (m1) is in the lodging row's body: a quote is credited to the wrong document. The other two (m2, m3) are in notes only.
- **Every round 2 change holds** against its source, including the contractor row's gas bullet (S1). Chapter 13 in the 1991 printing is the gas chapter, and nothing else in any row still rests on the repealed chapter 13 or chapter 21.
- **Lodging tax can be VERIFIED now,** once m1 is applied and Claude Code does the rule 80 read of the one changed sentence. Every other sentence, quote and figure in that row checks out against a dated source or the statute.
- **The other eight rows stay open.** Each waits on what round 2 named, confirmed below.

## What I read
- `docs/local-law.md`.
- The 9 `-cortez` rows (live, with round 2's edits applied) and their 64 citation lines.
- The decision log's three Cortez sections: drafting, round 1 applied and round 2 applied.
- Rounds 1 and 2's reports, Gunnison's round 3 report, and needs-taylor item 64.
- The corpus `~/local-corpus-build/CO/cortez/` (`txt/`, `derived/ocr/`, `raw/` for the page images, `fetch-log.tsv`).
- **Page images read this round:**
  - Ordinance No. 1246: page 1, page 2 (Section 3's start), page 3 (Section 3's end, Section 4, the first-reading signatures) and page 4 (the second-reading signatures);
  - Ordinance No. 1249: page 3 (Section 3, Section 4) and page 4 (both sets of signatures);
  - Ordinance No. 1242: page 1;
  - the gas chapter (dc-271): page 1;
  - Ordinance No. 1109: page 1;
  - Ordinance No. 1187: page 1.
- **Statutes,** saved 2026 C.R.S., each section read whole:
  - 39-26-102(11) and 39-26-704 (lodging);
  - 38-12-503(2) to (4) (property maintenance, spot-check);
  - 12-115-116(1) to (4) and 12-155-118(2) (contractors, spot-check);
  - 29-35-402(21) (short-term rentals, spot-check).

## Counts
- **Rows:** 9 checked. Lodging got a full pass, every sentence. Contractors, snow, property maintenance, short-term rentals, trash and water were checked on every passage round 2 changed. Weeds and pets got their wait points confirmed.
- **Citation lines:** 64 checked. Round 2's edited and new lines were read against the corpus and `fetch-log.tsv`. Line 4159's fetch dates hold: dc-1134 and dc-1136 at 23:58 and 23:59Z on 2026-12-10, dc-1137 at 00:00Z on 2026-12-11. No citation finding.
- **Quotes:** my own checker (`cz4/tools/qc4.py`, run with `python3 -I`) compares lowercase alphanumerics, with line-end hyphens joined, against `txt/`, `derived/ocr/` and C.R.S. titles 12, 13, 29, 31, 38 and 39.
  - It found 65 double-quoted passages of 12 or more characters in the titles and bodies, and missed 8.
  - All 8 misses come from quotes nested inside other quotes in the weeds and water rows (and the 3/4" meter mark), which throw off the checker's pairing. I re-ran each real passage as a needle, and all are found: both "undesirable plants" quotes, the 12-9A and 30-day sentences, the watering hours, "Upon a second observed offense ...", "to the offending home or business" and "New Lawn Permit".
- **Planted near-miss negatives (lodging), 20, all absent:**
  - "the 3% Lodger's Tax";
  - "FROM 2% TO 5% EFFECTIVE JANUARY 1, 2027" and "FROM 2% TO 6% EFFECTIVE JULY 1, 2027";
  - "tax question has failed" and "appears to have passed";
  - "certified by November 24, 2026";
  - "from one percent (1%) to three percent (3%)";
  - "residential lodging accommodations";
  - "four percent (4%) of gross taxable rent";
  - "remitted to the State of Colorado and not the City";
  - "from 4.05% to 3.75%";
  - "Hospital District - 0.45%" and "Fire Protection District - 0.45%";
  - "beginning October 1, 2026";
  - "at least thirty-one consecutive days" and "at least thirty days during the calendar year";
  - "on or after January 1, 2020";
  - "all retail purchases";
  - and, for the other rows, "Upon a first observed offense" and "within 60 days of receiving the notice".
- **True-version controls, all found:**
  - the true version of every lodging quote above (dc-6460, dc-6794, pg-131);
  - "natural person who is a permanent resident" and "expressly subjects such sale to its sales or use tax for the applicable period" (title 39);
  - "eligible retail purchases" and "Lodger's Tax" among the taxes that stay in effect (pg-131).

## Findings
**m1 (minor). Lodging: the 1979 quote is credited to the wrong document.**
- **What the row says:** In 1979 the city "imposed a lodger's tax applicable to persons using commercial lodging accommodations in the City of Cortez" (Ordinance No. 537, Series 1979).
- **What the source shows:** those words are a recital of Ordinance No. 1375 ("WHEREAS, in 1979, pursuant to Ordinance No. 537, Series 1979, the City imposed a lodger's tax applicable to persons using commercial lodging accommodations in the City of Cortez"). No. 537 itself wasn't read, and neither was No. 563.
- **Why it matters:** the parenthetical reads as the source of the quote. The facts are right; only the credit is wrong.
- **Fix:** the sentence now credits all three points to No. 1375's recitals: the 1979 quote, the 1981 increase (now "from 1 percent to 2 percent", as the recital says) and the "since 1981" quote. Added to the notes.

**m2 (minor, notes only). Property maintenance: No. 1317 is in the posted lists.**
- **What the notes say:** Nos. 1307, 1308, 1317, 1367, 1371 and 1373 aren't listed.
- **What the source shows:** the 2023 list (`pg-840-2023-Ordinances`) has "rdinance 1317: Zoning Map". The "O" is missing, and it links to DocumentCenter/View/3438, the same document as "Ordinance 1323: Adopt Budget". So the unlisted numbers are 1307, 1308, 1367, 1371 and 1373.
- **Why it doesn't change the closing call:** a zoning map isn't a property maintenance code adoption.
- **Fix:** the notes now give the corrected list and say why.

**m3 (minor, notes only, all 9 rows). The shared notes paragraph calls Ordinance No. 1378 "the 2026 budget adoption".**
- **What the notes say:** the ordinance pages run to No. 1378, "the 2026 budget adoption".
- **What the source shows:** the 2026 list titles No. 1378 only "Budget Adoption" (DocumentCenter/View/6830, not fetched), and the 2025 list has "Ordinance No. 1351, Series 2025 - Fiscal Year 2026 Budget". So No. 1378 is more likely the 2027 budget.
- **Context:** round 2 raised this as an observation and made no fix. Since this round has fixes anyway, the script corrects it in all 9 notes fields. It also bears on the fee waits: a 2027 budget suggests a 2027 fee schedule may be near.

**Observation, no fix (short-term rental and lodging rows).** "Stays of under 30 days bring the city's lodger's tax and sales taxes into play" (short-term rental row) and "A tenant who hosts paid short stays brings these taxes into play too" (lodging row) aren't hedged. The notes say no source read shows whether the city's 3.85 percent sales tax reaches lodging rent.
- **Why no fix:** "into play" reads as "becomes relevant", not "applies". The state sales tax does reach stays under 30 days (39-26-102(11), 39-26-704(3)). The lodging row's own course for short stays is put as the cautious course.

## 1. Round 2's changed passages, checked fresh
**Contractors: the gas bullet holds.**
- **No. 1246** (2015 IBC):
  - Section 3 (page 2 image at the foot, page 3 image at the top): "That Ordinance No. 1137 Series 2010 of City of Cortez entitled 'An Ordinance Adopting by Reference the International Fire Code, The International Building Code, and Related Codes, 2009 Editions, as Referenced Herein' and Chapter 13 of the Cortez City Code, and all other ordinances or parts of laws in conflict herewith are hereby repealed."
  - Page 3: first reading February 27, 2018. Page 3 to 4: "PASSED, ADOPTED AND APPROVED ON SECOND AND FINAL READING THIS 13th DAY OF MARCH, 2018", signed by the Mayor, attested by the City Clerk and approved as to form.
- **No. 1249** (2015 IRC): Section 3 on the page 3 image has the same words ("... 'An Ordinance Adopting by Reference the International Residential Code, The International Building Code, and Related Codes, 2009 Editions, as Referenced Herein' and Chapter 13 of the Cortez City Code ..."). Page 4: second and final reading March 13, 2018, signed.
- **Chapter 13 is the gas chapter.** The dc-271 page 1 image prints "CHAPTER 13. GAS.", with sections 13-1 (Gas Code adopted) to 13-12 and the footer "(Cortez 11-91)". Its cross-reference, "As to plumbing generally, see ch. 21 of this Code", matches No. 1242's "Chapter 21 Plumbing" in 2018. That supports the same chapter numbers in 1991 and 2018. The row's careful wording, "the gas chapter's number in that printing", is right.
- **No. 1242** (2015 IPC), page 1 image: the recital "repeals Ordinance No. 1137 Series 2010 and Chapter 21 Plumbing of the Cortez City Code", and Section 2 a) "Ordinance No. 1137 Series 2010 and Chapter 21 Plumbing of the Cortez City Code are hereby repealed." Second reading March 13, 2018 (OCR).
- **The Business Licenses page:** "International code requires plumbers and gas fitters to be licensed and insured." It links the Gas Fitter Regulations (View/271) and Plumber Regulations (View/1978).
- **The codes pages:** Adopted Codes lists "2009 International Fuel Gas Code", and Building Codes & Design Standards lists "2015 International Fuel Gas Code". Both are undated, and the row says they differ.
- **Nothing else rests on the repealed chapters:**
  - The title's "City Licenses for Plumbers, Gas Fitters" rests on the dated 2026 fee schedule ("Plumber / Gas Fitter $25.00").
  - The 13-4, 21-3 and 21-4 mentions are only in notes, which describe what was read.
  - The water row's chapter 21A is a separate chapter, and round 2's notes say so.
  - The property maintenance row's No. 1137 repeal is No. 1243's own.
- **Notes and citation lines:** the two notes edits, the edited chapter 13 READ line, the chapter 13/21 LEAD line and the new line 4159 all match the above.

**Snow: holds.**
- The caveat now follows the sentence it qualifies. The Sidewalks page and FAQ both give "The property owner is responsible for removing the snow from the sidewalks, whether the lot has a business on it, or is vacant." right after their downtown paragraph.
- 24-20(c) on the No. 1109 page 1 image: "a notice shall be sent to the owner of the property at his last known address". "Send" is right.
- I re-read (a), (b), (d) and (e) on the same image. They match the bullets and the penalty sentence.

**Property maintenance notes: hold, apart from m2.**
- The 2021 list gives only "Ordinance 1283" to "Ordinance 1291", with no titles.
- No 2022 to 2026 title adopts a property maintenance code. No. 1361 is the "Colorado Wildfire Resiliency Code", and No. 1321 (2023, "Amending City Ordinances", which I read in OCR) amends only Council Rules 2-3.
- The Building Codes & Design Standards page links View/1133 as "IPMC Amendments", and the FAQ says "The 2015 Family of International Building Codes".

**Short-term rental caveat: holds.**
- No. 1349's title names "Enforcement and Penalties".
- Its Exhibit A lists "1.06.1.D.6: typo" and 3.06.3.B.2.a.i's "at the time of application for the ADU permit".
- It says "The full redline of the Land Use Code is not included".

**Trash and water notes: hold.**
- The 2026 resolutions list has Nos. 1 to 9, 11 to 18 and 21, so 19 and 20 are missing, as stated. No. 10 is missing too, but it is earlier and irrelevant.
- The Fee Schedule page links only the July 1, 2026 schedule.
- The water notes on No. 1242 and chapter 21A match the page 1 image.

## 2. Lodging tax: last full pass
- **"Cortez has its own lodger's tax."** No. 1375 is signed (first reading July 28, 2026; second and final reading August 11, 2026) and recites the 2% "Current Rate". **Holds.**
- **1979, 1981, "since 1981":** the recital words match. **m1** fixes the credit.
- **The 2026 vote bullet:**
  - The ballot question's capitals "THE CITY LODGERS' TAX FROM 2% TO 6% EFFECTIVE JANUARY 1, 2027" match.
  - Section 4's proposed 14A-4, "There is imposed an occupancy tax on revenues of six percent (6%) of gross taxable rent for lodging paid to vendors beginning January 1, 2027.", is exact, and it takes effect only "Subject to approval of the ballot issue".
  - The City Manager's Report, dated November 10, 2026, says: "The City's lodgers' tax question appears to have failed. ... The official election results should be certified by November 26, 2026." The row attributes "appears to have failed" to that dated report by name and date. "To be certified by" is a fair restatement of "should be certified by".
  - The report is the last one posted: the 2026 list ends at 11-10-2026. No later ordinance on the 2026 list touches the lodger's tax: Nos. 1376 and 1377 are historic designations, and 1378 is "Budget Adoption".
  - "the rate stays 2 percent unless the certified result says otherwise; check ... before charging for a stay from January 1, 2027" is a sound course.
  - The title's "Appears to Have Failed" has no attribution, but a title can't carry one, and the body gives it.
- **Other taxes bullet:**
  - The quotes "self-collects its sales tax" and "City sales tax is directly remitted to the City of Cortez and not the State of Colorado" match the Taxes page.
  - 3.85 percent from January 1, 2026 ("change from 4.05% to 3.85%"), and the holiday at 0 percent from October 18 to December 31, 2026, back to 3.85 percent on January 1, 2027. The dated August 5, 2026 release confirms the holiday dates and the 3.85 percent standard rate.
  - "eligible retail purchases" matches. "The holiday applies only to City sales tax", and the "Lodger's Tax" stays in effect.
  - The state 2.90 percent, hospital 0.40 percent and fire 0.54 percent are on the page, and the release's aggregate 7.69 percent equals 3.85 + 2.90 + 0.40 + 0.54.
  - MuniRevs is mandatory for new licenses and returns.
  - **Holds.**
- **Ordinary leases bullet (the 30-day exemption and its definition):**
  - 39-26-102(11) defines "sale" to include furnishing "rooms or accommodations" in "a hotel, apartment hotel, lodging house, motor hotel, guesthouse, guest ranch, trailer coach, mobile home, auto camp, or trailer court and park". The row's list matches, including "court and park".
  - 39-26-704(3)(a) exempts sales "to any natural person who is a permanent resident of any hotel, ... and who enters into or has entered into a written agreement for occupancy of a room or accommodations for a period of at least thirty consecutive days during the calendar year or preceding year". "Permanent resident" isn't defined in article 26, and the row doesn't define it.
  - 704(3)(b) covers the same sales "on or after January 1, 2021" for a local tax "based on" the state tax, to "any occupant", "unless the local government ... expressly subjects such sale to its sales or use tax for the applicable period at the time of adoption of its initial sales or use tax ordinance or resolution or subsequent amendment thereto".
  - The row's "if a natural person" correctly goes with the state exemption only. Its "since January 1, 2021", "based on it" and the express-taxation exception all match. Leaving the reach of the city's own self-collected tax to the code, with a 30-day written lease as the cautious course, is right.
  - **Holds.**
- **Short stays bullet:** it is put as the cautious course, and the Finance number 970-565-3402 is on the Taxes page. **Holds.**
- **The last sentence** points to the subletting clause, as the VERIFIED Montezuma County row does. **Holds.**
- **Citation lines** 4176 to 4181 match the corpus and the fetch log. The certified result and chapter 14A are LEADs, and the row states nothing from them.
- **Verdict: can be VERIFIED after m1 and its rule 80 read.** Recheck the certified November 3 result on the next pass.

## 3. Spot-check: five high-stakes rules, quoted against source (none of round 2's five)
1. **Unauthorized dumping (trash)**, No. 1187, 18-60(a) and (c), page 1 image. **Matches the row.**
   - (a): "It is unlawful for any person, and it is a theft of services to throw, deposit, or place without the consent of the owner or authorized user of any dumpster or trash receptacle, any refuse, rubbish, ruin, solid waste, weed, wreckage, yard waste, combustible trash, ashes or any other waste material in any dumpster or trash receptacle located within the City of Cortez."
   - (c): violators are "guilty of a municipal offense and shall be punished as set forth in Cortez City Code Section 17-16A".
2. **Land Use Code penalties (short-term rentals)**, 1.06.1.A and E (dc-4994). **Matches.** The 30-day notice limit (B.2), the emergency exception (C) and D.3's lien "specifically applicable to remedying safety issues" also match.
   - A: "guilty of a civil offense punishable by a penalty as determined herein".
   - E: "$100 for the initial violation, $200 for the second violation, and $300 for the third violation. Each day that a violation remains uncorrected shall constitute a distinct and separate violation of this Code."
3. **ADU owner occupancy and long-term use (short-term rentals)**, 3.06.3.B.2.a.i and iv. **Matches.**
   - i: "Either the single-family dwelling or the ADU must be occupied by the property owner."
   - iv: "The ADU may be used for long-term rental purposes (greater than thirty (30) days) and shall be reserved for occupancy of one family."
   - 29-35-402(21)(a): "A municipality that both has a population of one thousand or more ... and is within a metropolitan planning organization".
4. **Habitability timelines (property maintenance)**, 38-12-503. **Matches the row's paragraph.**
   - (2)(b)(I)(A) and (B): "Twenty-four hours, where the condition materially interferes with the tenant's life, health, or safety" and "Seventy-two hours ...".
   - (3)(a)(II): "Fourteen calendar days" and "Seven calendar days".
   - (3)(e)(I): "Written notice from a governmental entity regarding the condition".
   - (4)(a)(II): at the tenant's request and "within twenty-four hours", "A comparable dwelling unit ... at no cost to the tenant; or ... A hotel room".
   - The row leaves out (4)(a)(II)'s second trigger (a 38-12-505(4)(l) condition). That narrows the statement but doesn't misstate it, and it is the VERIFIED Fort Morgan wording. No finding.
5. **State licensing on a rental (contractors)**, 12-115-116(2). **Matches.** 12-155-118(2) has the same tenant clause for plumbing ("rental property that is occupied or is to be occupied by tenants for lodging, either transient or permanent ... subject to the provisions of this article 155 pertaining to licensing").
   - The owner exemption applies "if all such electrical work, except for maintenance or repair of existing facilities, is inspected"; but where the property "is rental property that is occupied or is to be occupied by tenants for lodging, either transient or permanent, ... the owner shall be responsible for, and the property shall be subject to, all of the provisions of this article 115 pertaining to inspection and licensing, unless specifically exempted therein."

## 4. What each other row waits on (confirmed)
| Row | VERIFIED now? | Waits on |
|---|---|---|
| `edu-lodging-tax-cortez` | **Yes**, after m1 and its rule 80 read | Recheck the certified result on the next pass (not a block). |
| `edu-property-maintenance-code-cortez` | No | The 2018 to 2020 ordinance lists (DocumentCenter/View/2266, 2267, 2268, linked from the Historical Resolution and Ordinance List page; not fetched, confirmed in `fetch-log.tsv`) and the titles of Nos. 1283 to 1291 (2021), all on the city's own site. Or the codified 6-1(d) (item 64: chapter 6). |
| `edu-sidewalk-snow-cortez` | No | The current 24-20, chapter 24 (item 64). The city posts no ordinance lists before 2018, so a later amendment of No. 1109 (2008) can't be ruled out. |
| `edu-trash-service-cortez` | No | The current 18-60, chapter 18 (item 64; no lists from 2014 to 2017). Also the 2027 fee schedule: only the July 1, 2026 schedule is posted, Resolutions No. 19 and 20, Series 2026 aren't in the posted list, and No. 1378 is probably the 2027 budget (m3). |
| `edu-water-service-cortez` | No | The current Chapter 27, Section 6 and chapter 21A (item 64: chapters 21A and 27), and the 2027 fee schedule. |
| `edu-contractor-licensing-cortez` | No | The 2027 fee schedule only. Round 2's S1 is applied and holds. |
| `edu-weeds-cortez` | No | Chapter 12, 12-9A (item 64). |
| `edu-pet-licenses-cortez` | No | The animal chapter (item 64; chapter 5 per the drafting log's leads). |
| `edu-short-term-rental-cortez` | No | The current Land Use Code, or the redlines of Nos. 1349 and 1374 (item 64 lists both, the redlines under "from the city's own site"). |

Item 64 lists every chapter these rows need: the Charter, 17-16A, and chapters 5, 6, 12, 13, 14A (with the sales tax chapter), 16, 18, 21, 21A, 24 and 27. From the city's own site it lists No. 742, the 1349 and 1374 redlines, and the certified lodger's tax result. It doesn't list the 2018 to 2020 ordinance lists or the 2027 fee schedule; those are plain fetches for the next pass, not Taylor items.

## Rule 80: passages for Claude Code's read
- **Lodging body (m1):** the new opening sentence. Read it against `txt/dc-6460.txt`, the third, fourth and fifth WHEREAS clauses.
- **Lodging notes:** the round 2 and round 3 sentences that replace "Rounds 2 and 3 (at most) ...".
- **Property maintenance notes (m2):** the missing-number list and the round 3 sentence. Read them against `txt/pg-840-2023-Ordinances.txt` ("rdinance 1317: Zoning Map", View/3438) and `txt/pg-704-2022-Ordinances.txt`.
- **All 9 notes (m3):** the No. 1378 parenthetical. Read it against `txt/pg-1006-2026-Ordinances.txt` ("Ordinance No. 1378, Series 2026 - Budget Adoption") and `txt/pg-953-2025-Ordinances.txt` ("Ordinance No. 1351, Series 2025 - Fiscal Year 2026 Budget").

## Apply script
`python3 -I /tmp/claude-1000/s/073765674145/scratchpad/cz4/tools/apply-cortez-r3.py [--dry-run] [--root REPO_ROOT]`

The root defaults to `/home/tsteinbaugh/property-manager-landlord-app`.

**What it changes:** 13 field edits in the 9 `-cortez` rows of `lease-clause-library/local/local-clauses-CO.csv`, found by id:
- the lodging body;
- the lodging notes;
- 2 edits in the property maintenance notes;
- the No. 1378 parenthetical in all 9 notes.

It edits no citation lines.

**When it refuses (nothing is written):**
- an old text isn't found exactly once in its field, or in the raw record;
- the file doesn't split back byte for byte;
- a record or field other than the named ones would change;
- an id, verification_status or last_checked would change;
- a line ending would change;
- an unrecognized argument is given (argparse exits 2).

**How I tested it.** I ran it on a scratch copy of the repo's local files (the clauses and citations CSVs, `places-CO.csv`, `topics-CO.csv`, `subjects-CO.csv` and `check-local.py`):
- `check-local.py` gave OK before and after;
- only the 9 rows changed, and only in the named fields: 9 notes fields plus the lodging body;
- the record count (886) and the line count were unchanged, with no CR added (the clauses file is LF);
- the citations file was untouched;
- a second run refused;
- `--bogus` exited 2;
- my quote checker on the patched copy gave the same result as before, with the moved lodging quotes found.

A dry run against the live files applies cleanly.
