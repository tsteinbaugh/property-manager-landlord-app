# Check round 1: Superior town (GEOID 0875640), 2026-12-10

[Local law] Independent check, round 1 of at most 3 (SOP rule 80). Read-only on the repo apart from this report. No web fetching.

**What was checked:** the 7 rows ending `-superior` in `local-clauses-CO.csv`, their 65 lines in `citations-local-CO.csv`, and the decision log section "### Superior town: drafting (2026-12-10)". Each was read against `~/local-corpus-build/CO/superior/` and the saved 2026 C.R.S.

**Read whole:**
- Ordinance O-11, Series 2024.
- The Short-Term Rentals page, the STR flyer and the renewal form.
- The 2026 fee schedule (page 1) and the Lodging Fee Report Guidelines.
- The Sales, Use & Property Tax page.
- The Utility Billing page and its FAQ.
- SMD No. 1 Rules sections 1.1 to 1.8, 2.1.3, 3.14, 4.7 and 6.12 to 9.4, plus Appendix A's fee lines.
- The Garbage page.
- The ADU Code, Building Codes, Planning & Building, Snow Removal, Code Enforcement, CWRC and Permit Guidance pages.
- The WUI flow chart.
- The Home Rule Information page and charter articles 1, 6.07, 7 and 14.
- The court's advisement (penalty section), the fine schedule, the HR page line and the December 8, 2026 council news post.
- Resolution R-25 (OCR and page image; see m1).
- Statutes: 13-10-103; 13-10-113; 29-35-402(9), (21); 29-35-403; 31-2-207 and 31-2-208; 31-10-201(3); 31-15-401(1)(c), (d); 32-1-1001(1)(j); 38-12-103(1) to (4); 38-12-503(1) to (4)(c).

**Mechanical checks:**
- **Hashes:** all 134 SOURCES.txt entries with a raw file match (HTML gzipped, compared after zcat). The two missing ones are explained: the zoning map was deleted for disk, with its hash kept, and the weed-quadrant map was over the size cap. `sha256sum -c MANIFEST.sha256` passes on every line.
- **Quotes:** my own checker (`su1/tools/qc.py`, normalized to alphanumerics, run over `txt/` plus C.R.S. titles 13, 29, 31, 32 and 38) found all 43 double-quoted passages in the titles and bodies.
  - 10 planted near-misses were absent: $2,500; 48 hours; "two STRs"; tenant as Customer; 3 days from notice; "does qualify"; 60%; 300 sq. ft.; "not of record"; 30 days per festival.
  - 2 planted positives were found.
- **Figures** read against their sources:
  - STR: $1,000,000; 60 and 30 minutes; $150 and $300; 14 days; 3 years.
  - Fees: $200, $100 and $200; $4; 3.775%; 18%; 9.11% (the eight Boulder County rates sum correctly).
  - Utility: carts $19.85, $31.85 and $43.85; landscape $40.14, $33.46 and $26.76; Appendix A $5, $30, $15, $25, $50 and $2,000.
  - ADU: 50% or 750 sq ft.
  - Wildfire: 500 sq ft; 25%; 35 acres; 8 ft; 1/8 in; 1 3/4 in.

  All match.
- **Other:** ADDS only and parents as stated; no research wording in titles or bodies; no flags proposed (agreed).

## Findings

**Totals:** 1 serious and 13 minor findings, plus observations. The apply script carries every proposed fix.

### Serious

**s1. STR row: "lives in Superior" is wider than the ordinance's test (the definition is cut).** This affects the title and the course.
- **The source:** O-11 6-9-30(b)(2) requires an affidavit, under penalty of perjury, "that the owner's principal place of residence is in the Town". 6-9-20 defines principal place of residence as the home "in which one's habitation is fixed and to which one has a present intention of returning", weighed by the criteria in C.R.S. 31-10-201(3) (read whole: employment, income, tax residence, family, vehicle registration and so on; one can't gain a residence while keeping a home elsewhere).
- **The fault:** the title ("an Owner Who Lives in Superior") and the course ("If you don't live in Superior...") let an owner with a second home in town believe they qualify. They would then sign that affidavit.
- **Fix:** the title says "Whose Principal Home Is in Superior". The Applying bullet gives the definition and says "a second home in Superior isn't enough". The course reads "If your principal home isn't in Superior".

### Minor

- **m1. A scanned file wasn't OCR'd or logged (procedure 2).** `resolution-25-home-rule-ballot-questions.pdf` has 0 words of text. I read it by OCR and on the page image.
  - Resolution R-25, Series 2024, adopted June 10, 2024, says the commission submitted the proposed charter on May 13, 2024. It set the charter question for "the regular Town election on November 5, 2024", coordinated with Boulder County.
  - The Home Rule Information page says "adopted Dec. 10, 2024" and links a canvass of a "Home Rule Special Election Held December 10, 2024" (503).
  - The two dates don't conflict outright: the question was evidently moved to a special election. But the December 10 date rests only on the page.
  - The posted charter ("final-dr", PDF created May 6, 2024) predates the May 13 submission.
  - **Fix:** recorded in the notes of the 4 penalty rows and on their charter citation lines (see q1). No body change. The other files under 20 words are script-loaded pages (logged) and a map, so nothing else is affected.
- **m2. Penalty paragraph (STR, property maintenance, snow, ADU): two problems with the advisement.**
  - It drops the advisement's limit: "the Court will not impose a maximum penalty that exceeds the maximum penalty allowed under state law for comparable state misdemeanor and petty offenses" (In re People vs. Camp).
  - It calls the advisement "dated August 18, 2026", but that date is only in the file name and PDF metadata, not in the text.
  - **Fix:** "(its file is dated August 18, 2026)", and the limit added in plain words.
- **m3. STR festival bullet drops a condition.** The page allows more than one dwelling unit on the same property during festivals "so long as each dwelling unit complies with STR regulations". **Fix:** add that condition.
- **m4. STR "The first declared period".** The page doesn't say "first". **Fix:** "The declared period the page announces".
- **m5. STR festival limits (q2).** The row gives both figures but no course. **Fix:** while O-7 is unread, the cautious course is the flyer's stricter "29 rental days per home per year".
- **m6. STR 6-9-90 leaves out two points.**
  - (c)(3): "If the civil violation is paid, there shall be no opportunity to challenge".
  - (f): the injunction "to prohibit the occupancy of any property in violation".

  **Fix:** add both.
- **m7. Lodging row: the state sales tax question goes to the wrong office (q3).** It asks the town whether the landlord needs a state sales tax account. The state side belongs with the Department of Revenue, as the parent row `edu-rent-tax-co` advises. **Fix:** "ask the Colorado Department of Revenue whether you need a state sales tax license for the state, RTD, district and county taxes".
- **m8. Utility row: the shut-off summary drops a step and an exception (q4).** Rule 7.2 posts the door hanger only "If the District has not received payment ... or if the Customer has not requested a hearing and made the appropriate deposit" within 10 days "of the date of the notice". After the door hanger, a hearing request with deposit within 2 business days also stops the disconnection. The door hanger goes "at the Customer's residence". **Fix:** the full sequence, with the exception.
- **m9. ADU title drops the vacant-lot exception.** "You Must Live on the Property When You Apply" ignores the page's exception for an ADU built on a vacant lot. **Fix:** "Living on the Property When You Apply to Build".
- **m10. ADU "both homes share one water and sewer account, which stays yours" goes beyond the page.** The page bars separate connections. One account is an inference (SMD 3.14 is about joint service, not accounts). **Fix:** "expect the two homes to be served through the principal home's connections and billed together to you as the owner".
- **m11. ADU state paragraph drops 403(4).** The ban on owner-occupancy requirements applies only to a parcel that isn't an exempt parcel (402(9): no domestic water and sewer, an isolated historic property, or floodway or 100-year floodplain). **Fix:** add the limit and cite 402(9) and 403(4). The citation line becomes `29-35-402(9), (21)`.
- **m12. Wildfire row: the colour mapping and the option lists.**
  - "A parcel in neither isn't covered" conflicts with the row's own red, which the page puts in Class 2. **Fix:** "in none of these areas".
  - "Fire-resistant exterior walls" and "tempered or multilayered glazing" narrow the page's lists of options. The page allows walls with a 1-hour rating, of noncombustible materials, of heavy timber or log, or of other approved materials; and glazing of tempered glass, multilayered panels or glass block, or with a 20-minute rating. A landlord could read the row as ruling out the other options. **Fix:** list every option.
- **m13. Wildfire course sends landscaping to a permit.** The CWRC page says "Building permits are NOT required for: Landscaping; Gutters/downspouts". **Fix:** "pull any permit the work needs (the town says landscaping and gutters need none)".

### Observations (no change)

- **o1. Lien sentence (32-1-1001(1)(j)).** It drops "except as provided in (1)(j)(I.5)", which bars a district's foreclosure of covenant-enforcement liens. SMD No. 1's water, sewer and storm charges aren't covenant-enforcement liens, so the sentence holds. This is recorded in the utility notes by the script.
- **o2. The 38-12-103(1)(b)(II) sentence (VERIFIED Montrose wording) is right as read.** The section allows "reasonable amounts ... only for" the four causes. The landscape fee may not be a "utility charge", but the sentence's "say in the lease which town charges the tenant pays" brings it under (III).
- **o3. Habitability paragraph.** It matches the final repair-notice wording (check-repair-notice r2, the 12-row paragraph), with "town". Read against 38-12-503 whole: (2)(a)(I), (II); (2)(b)(I)(A), (B), (II), (III); (3)(a)(II)(A), (B); (3)(b)(I); (3)(e)(I); (4)(a)(II), with 505(4)(l). All correct.

  The notes call it "the applied repair-notice wording (fix-repair-notice-2026-12-10.md, as Louisville's row carries it)". It is the later round-2 wording, from a row in review, now read here against the statute. The citation line already cites (3)(a)(II) and (b)(I).
- **o4. 13-10-103 says "home rule city".** The rows say "home rule town". Article XX covers towns, so no change.
- **o5. Lodging title "per Room per Night".** The title follows the town's words, and the body explains that a whole house counts as one unit. No change.
- **o6. Contractor licensing has no row.** The decision log notes the page's $200/$100 against the fee schedule's $75. This is for a later round once the code section is read.

## The drafter's questions

1. **Home rule without the canvass. Yes, keep "home rule" and the court-of-record shape.**
   - The town's own Home Rule Information page says the charter was adopted. C.R.S. 31-2-207(2) makes an approved charter effective "at such time as the charter provides", and the charter's 14.01 says on certification.
   - There is dated proof the charter is in operation. The town's December 8, 2026 news post describes "Superior's seven-member Town Council" with "Council Members". A statutory town is governed by a board of trustees, and charter 14.02 turns the Board of Trustees into the Town Council.
   - The court's 2026 advisement lists $2,650 and 180 days in jail. A court not of record can't do that under 13-10-113(1.5): no jail, and fines up to $300.
   - The HR page's "statutory town" line is stale.

   **If the effective date stays unproven,** the paragraph should keep what it says now: the charter "took effect on certification of the election (Home Rule Charter section 14.01)", with no date. It should never give a date for certification. The canvass, the adopted (not draft) charter text and R-25's November-to-December change stay as leads (m1).
2. **Festival figures while O-7 is unread.** Giving both is right, attributed to the page and the flyer, with the flyer's per-year limit as the cautious course (m5). The non-resident festival rule may stay as the page's statement, since it's the town's own. The row can't close on it, though: O-7 may have amended O-11's 6-9-30(b)(2) residency affidavit and 6-9-50(d) itself.
3. **Monthly lodging filing.** Yes. Filing and paying monthly by the 15th meets the 2019 guidelines, the June 2026 flyer and the page's quarterly schedule, since an early payment is never late. For the conflicting collection statements, keep both and the course to ask the town in writing which report its 3.775% goes on. Send the state side to the Department of Revenue (m7).
4. **Utility shut-off.** The draft had the notice, the 10 days, the hearing, the door hanger and the 2 business days. It dropped two things: the hearing request with deposit stops the door hanger and the disconnection, and the 10 days run from the notice's date (m8). The rest checks out:
   - Customer is the owner (1.8);
   - more than 3 days late, a past due charge (6.14, discretionary: "shall have the right");
   - emergency (7.4);
   - reconnect (7.5).
5. **Property maintenance row on an undated "adopted Codes" list.** Keep the row as worded. It says the town "lists" the code, gives no adoption date and tells the landlord to get the code and Chapter 18. But under the closing test it can't be VERIFIED until Chapter 18 or the adopting ordinance is read: a page's summary of unread code doesn't close a row. No wording change is needed beyond the penalty fix.

**Question 6 (meaning flips):**
- **Problems found:** none of "may"/"must" placement or "and"/"or".
- **Advice stated as rules:** none. The snow row's "shovel onto your property" is given as the page's request; the WUI tips are left out.
- **Exceptions on the wrong item or dropped:** see s1, m3, m6, m8, m9, m11 and m13.

## Closing test, row by row

| Row | Could close after round 1 fixes? | Waits on |
|---|---|---|
| `edu-short-term-rental-superior` | No | O-7 of 2026 (503) and the codified chapter 6, Article X (Municode, item 61); 1-3-20 only matters to the penalty paragraph |
| `edu-lodging-fee-superior` | **Yes, if round 2 is clean.** Each rule is in a dated town document: the 2019 guidelines ($4, under 30 days, monthly due date, interest, records); the 2026 fee schedule ($4); the June 2026 flyer (3.775%, $4, by the 15th); O-11 6-9-70. The undated pages are given as what they say. | Nothing; 4-1-90 stays a LEAD (exemptions) |
| `edu-utility-billing-superior` | **Yes, if round 2 is clean.** SMD No. 1 rules (revision July 17, 2020), Appendix A (March 11, 2026), the 2026 fee schedule, and 32-1-1001 and 38-12-103 read whole. Owner responsibility rests on rule 1.8. Service areas and the transfer form are the pages' own statements. | Nothing |
| `edu-property-maintenance-code-superior` | No | Chapter 18 or the 2024 codes' adopting ordinance (item 61) |
| `edu-sidewalk-snow-superior` | No | the chapter 10 sidewalk section (item 61); the 24-hour rule is a page summary of unread code |
| `edu-accessory-dwelling-superior` | No | 16-6-160 and its adopting ordinance (item 61); the ADU page is undated |
| `edu-wildfire-code-superior` | No | Ordinance No. 1, Series 2026 (503; item 61) |

The penalty paragraph itself can close on the charter, the page, the December 8, 2026 post, the advisement and 13-10-103 and 13-10-113 read whole. 1-3-20 isn't quoted.

## Last-edited passages for the rule 80 read (after applying)

- **STR:**
  - the title;
  - the "so long as each one complies" clause;
  - "The declared period the page announces";
  - the festival course sentence;
  - the principal-place sentence (O-11 6-9-20; 31-10-201(3)(a), (c));
  - "(paying it gives up any challenge)" (6-9-90(c)(3));
  - the occupancy injunction (6-9-90(f));
  - "If your principal home isn't in Superior";
  - the penalty sentence.
- **Lodging:** the Department of Revenue sentence.
- **Utility:** the 7.2 sentence (rules 7.2 and 7.3 whole).
- **ADU:** the title, the connections sentence, and the exempt-parcel clause with its cite (29-35-402(9); 403(4)).
- **Wildfire:** "none of these areas"; the walls and glazing lists (CWRC page, Class 2); the permit course (CWRC page, Enforcement).
- **Property maintenance, snow, ADU, STR:** the advisement sentence (advisement, MAXIMUM PENALTIES).
- **Notes and citation notes:** the round-1 notes in all 7 rows and on 13 citation lines (12 lines; the 29-35 line gets two edits).

## Apply script

`/tmp/claude-1000/s/073765674145/scratchpad/su1/tools/apply-superior-r1.py`

```
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/su1/tools/apply-superior-r1.py --dry-run
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/su1/tools/apply-superior-r1.py
```

**What it changes:**
- `local-clauses-CO.csv` (LF): 29 field edits in the 7 rows, by id.
- `citations-local-CO.csv` (CRLF): 13 edits on 12 lines, by clause_id plus citation text.

Only the edited records are rewritten. Every other byte stays as it was, and each edited record must first round-trip byte for byte. Status and last_checked are untouched.

**Options:** `--dry-run`, and `--root DIR` (a folder holding `lease-clause-library/local/`). Any other argument is refused.

**It refuses, writing nothing, if:**
- a row or line isn't found exactly once;
- an old text isn't found exactly once;
- the round-1 note is already present;
- a file changed during the run.

**Tested on a scratch copy of the two CSVs:**
- the dry run, the real run and a refused second run;
- `check-local.py` OK;
- only the 7 Superior rows and their citation lines differ;
- line endings are kept;
- 43 of 43 quotes are still found after the edits.
