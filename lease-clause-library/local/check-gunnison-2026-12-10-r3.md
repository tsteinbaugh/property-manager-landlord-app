# [Local law] Gunnison city (GEOID 0833640, Gunnison County, home rule): independent check, round 3 of 3 (2026-12-10)

Checker: a fresh Claude Code agent. I could write only this report and scratch files. I fetched nothing from the web and ran no git writes or tests. I rendered page images to scratch a few at a time, read them as images and deleted them. I didn't touch status or last_checked.

## Result
- **What I checked:**
  - the 11 rows ending `-gunnison`, found by id in the live `local-clauses-CO.csv`, with round 2's edits applied;
  - their 73 lines in `citations-local-CO.csv`, reading round 2's 4 edited lines closely.
- **Findings: 0 serious, 1 minor.** The round is **not clean**, but only by one minor finding: the camping definition in the street vehicles row still leaves out parts of 5.10.010 (m1). The fix is one sentence, and the apply script covers it. No other finding changes what a row tells a landlord.
- **Can be VERIFIED now:** all five rows round 2 named: ADU, household, snow, street vehicles and camping, and deed-restricted. Street vehicles first needs m1 applied and its rule 80 read. The other four need only Claude Code's rule 80 reads of round 2's applied edits (listed at the end).
- **Still waiting** (confirmed below):
  - short-term rentals: Ordinance No. 3, Series 2025 and the codified Title 8;
  - lodging: the DR 1003 cities table;
  - trash and business license: the 2027 fee resolution;
  - utility: item 63 and the 2027 fees and rates;
  - property maintenance: item 63.
- **Checks run:**
  - `check-local.py` on the live files: OK.
  - `sha256sum -c` on the corpus `MANIFEST.sha256`: every entry passes.
  - No library file was changed by this round.

## What was read
- `docs/local-law.md`.
- The decision log's three Gunnison city sections (drafting, round 1 applied, round 2 applied).
- Rounds 1 and 2's reports.
- Grand County's and Fort Morgan's round 3 reports and log sections, for the closing test and how rows were VERIFIED.
- **The Land Development Code** (Final LDC Updated 10.27.2026, text layer; the PDF was deleted for disk, its hash is kept). I read these whole:
  - the title page's revision list, through Ordinance No. 10, Series 2025 (December 18, 2025) and Ordinance No. 6, Series 2026 (October 27, 2026);
  - 15.20 (accessory dwelling unit, affordable housing, boarding house, congregate living, household, inn, rooming house, workforce housing);
  - 15.40.31.D.1;
  - 15.50.20.A.2;
  - 15.50.30.A legend, Table 15.50.30 (the residential and accommodations rows) and 15.50.30.C.1 to 3;
  - Table 15.60.20.A-1, 15.60.20.A.1.a to g, Table 15.60.20.B;
  - 15.60.40.B.6, Table 15.60.40.C-1 and C.1 to C.4.a;
  - 15.100.10, 15.100.20, 15.100.30;
  - the design and frontage tables that mention ADUs (nothing for a landlord).
- **Ordinances:**
  - No. 5, Series 2025: text layer read whole for 5.20.010, 1202, 1204(7) to (10), 1802(1)(a) and (c), and the Appendices definitions; last-page image read (signed, sealed, second reading October 28, 2025, effective January 1, 2026; amended title publication November 6, 2025).
  - No. 6, Series 2025: read whole.
  - No. 7, Series 2025: read whole.
  - No. 13, Series 2025: read whole.
  - No. 9, Series 2025: the home rule recital.
  - No. 4, Series 2025: text layer read whole (the PDF was deleted).
  - No. 9, Series 2022: pages 2, 12 and 13 on the images.
  - No. 7, Series 2022: OCR text read whole, and page 4 on the image.
  - No. 3, Series 2024: pages 1 and 2 on the images.
- **Other city documents:**
  - the Snow and Ice Removal Plan (text layer, whole: cover, Snow Removal Assistance Program, Private Roads and Driveways, Local Ordinances, the residents' list);
  - the Muni Court Fine Schedule, revised December 22, 2025;
  - the minutes of April 14, June 23, July 7 and July 28, 2026;
  - the December 8, 2026 agenda (items VII.C and VIII.A);
  - the Ordinances page (every title for 2022 to 2026).
- **Statutes,** 2026 C.R.S., each section read whole:
  - 13-10-102, 13-10-103, 13-10-113;
  - 29-20-111;
  - 29-35-402(21), 29-35-403;
  - 31-15-401(1)(a) to (d);
  - 38-12-301;
  - 38-12-510(1).
- **The library's `snow-removal` clause** (shared.csv), against the snow row's description of it.

## Quotes and near-misses
- **Quote check.** My own checker (`gu3/tools/qc.py`, run with `python3 -I`) compared every double-quoted passage of 12 or more characters in the 11 titles and bodies against the corpus `txt/` and C.R.S. titles 13, 29, 31, 38 and 39, all reduced to lowercase alphanumerics. **57 found, 2 not found,** and both are known and fine:
  - the Utility Billing page quote, which a link splits in the saved text;
  - the IPMC adoption clause, which I read on the image of Ordinance No. 9, Series 2022, page 2. It matches word for word.
- **Planted near-misses: 26, all absent.** These covered:
  - the ADU size and height;
  - congregate living's count and the boarding house's units;
  - tenancy length;
  - the abandoned-vehicle days and hours;
  - street width, camping days, the extension and the mailbox distance;
  - the U.S. 50 hours;
  - the snow notice hours and the "reasonable time" duty;
  - the emergency exception;
  - the workforce income percent and hours;
  - "decision-making authority";
  - the 13-10-113 fine, jail and $300 figures;
  - the Equal Pay months and count;
  - the recycling space condition;
  - the appeal days;
  - 403.2's fixture list.
- **True-version controls.** Four true versions were found, so the checker isn't missing real text.

## 1. Round 2's edits, checked fresh: all hold
- **Property maintenance title, two readings, "or a similar room": hold.**
  - Ordinance No. 9, Series 2022, page 12 image: "Section 304.14 Insect Screens, is hereby amended by the addition of the following dates in the spaces provided: May 1 to October 15"; 104.1 "whichever is greatest".
  - Page 13 image: 602.3 and 602.4 "January 1 to December 31"; 403.2 "Bathrooms that contain only a water closet, lavatory, or combination thereof and similar rooms may be ventilated with an approved mechanical re-circulating fan".
  - Page 2 image: 14.10.030 opens "The following amendments to the foregoing Codes are hereby adopted" and then gives the IBC's amendments first.
  - Ordinance No. 4, Series 2025, Section 2: "Section 14.10.030 Amendments, is hereby amended to read as follows:", then only "Section 113. Means of Appeals".
  - The title's attribution to the 2022 amendments, the two-readings sentence and "or a similar room" all match. The appeal sentences match 2.80.010 and 2.80.020 ("within five days of receipt of written notification"; ICC request "within 10 business days"; final "subject to judicial review").
- **Short-term rental RV park bullet and "among other limits": hold.**
  - Table 15.50.30: "RV Park -- -- C -- -- C C 15.60.40.C.4.", which is conditional in HR, C and I.
  - Table 15.60.40.C-1 lists Campground and Interval Occupancy Facility, and neither is in Table 15.50.30.
  - 15.50.30.C.2 has four limits (a to d). The row gives (a) and (b) under "among other limits", and C.3 as the permits-only effect.
- **Trash title and recycling condition: hold.**
  - 12.60.040 (OCR, page 2): "unless the Public Works Director determines that service cannot safely or adequately be provided", so "Generally Must Use" is right.
  - Page 4 image, 12.60.080(G): "In high density residential neighborhoods where space has been restricted by driveways, sidewalks or attached or detached buildings ... it may be necessary to reject recycle operations." The row matches.
- **Utility Equal Pay sentence and "never have service stopped": hold.**
  - Ordinance No. 3, Series 2024, page 1 image, 12.40.030.G: items 1 ("have had service for at least the twelve preceding months") and 3 ("If three equal pay billing obligations in any twelve-month period are late or not made ... the entire outstanding amount of the account for actual usage shall be due immediately or refunded as applicable").
  - 38-12-510(1): "Unlawful removal or exclusion includes the willful termination of utilities". The new wording no longer bars a transfer that keeps service on.
- **Camping definition and the U.S. 50 sentence: the U.S. 50 sentence holds; the definition is still incomplete (m1).**
  - 5.10.071.A.1 puts "by right" only on "U.S. Highway 50, East of Teller Street, for up to 24 hours".
  - A.2's events ("either sponsored or expressly permitted, in writing") and designated spaces are "may also be permitted". The row matches.
  - The definition, though, still leaves out "reside", "with or without bedding or other camping gear and with or without shelter" and "or to prepare to do the same". Round 2 called it "stated whole".
- **Snow emergency exception: holds.** The plan: "As a matter of policy, crews do not clear private roads or driveways. In extreme circumstances and only if an emergency situation arises that directly threatens individual life or property, a crew can be dispatched to open the private road or driveway."
- **"Whoever administers the restriction": holds.** The June 23, 2026 minutes, item VIII.A, give the City and GVRHA as beneficiaries, GVRHA dissolved in 2025, and the GCHA under a temporary agreement and then the new contract. Nothing read names the GCHA in the restrictions.
- **Notes and the 4 citation lines: hold.**
  - The eCode360 LEAD lines for short-term rentals and Title 14 say what is unread and why.
  - The Ordinance No. 3, Series 2024 line's dates match the page 2 image: first reading April 9, 2024, second reading April 23, 2024, published by title April 18, 2024, signed and sealed.
  - The Ordinance No. 6, Series 2025 line matches the ordinance.

## 2. Full pass over the five closing rows
I read every sentence against its dated source. None of the five rests only on an undated page.

**The penalty paragraph (in four of the five rows; the deed row has none).**
- Ordinance No. 7, Series 2025 (adopted on second reading October 28, 2025):
  - 4.10.010 (jurisdiction);
  - 4.10.030 (verbatim record "by means of electric recording devices");
  - 4.20.010(A), (B) ("not more than the maximum fine set by state statute for municipal courts of record");
  - 4.20.020 ("unless otherwise specifically provided in this code").
- Ordinance No. 9, Series 2025's recital: "a home rule municipality organized and existing under Article XX, Section 6 of the Colorado Constitution".
- 13-10-102(3): a qualified court of record needs both the verbatim record and an attorney judge.
- 13-10-113(1)(a), (b): $2,650 and 364 days, adjusted each January 1. (1.5): $300 and no jail in a court not of record.
- 13-10-103: (1.5) is among the provisions a home rule city can't supersede; (1) isn't.
- The both-rules form is right, since no attorney-judge requirement was read.
- For the two LDC rows, 15.100.30.A.1 sends LDC penalties to chapter 4.20, so the general penalty paragraph is the right one.

**ADU (`edu-accessory-dwelling-gunnison`): holds.**
- These match: the 15.20 definition; 15.60.20.A.1.a.i to iii, b.i, ii, c (quoted with the heading flagged), d, e, f and g; Table 15.50.30 (P in all seven districts); the parking table ("Exempt in all zone districts"); Table 15.60.20.A-1 (ADU is an accessory use to Household Living, which is "month-to-month or longer").
- 29-35-402(21)(a) is quoted in substance. 403(2)(a), (b) bar a parking requirement and owner occupancy; 403(3)(a), (b) are the parking exceptions; 403(3)(g) allows local STR rules for an ADU. The row's "add nothing here" holds whether or not the city is in an MPO, and the row doesn't depend on that.
- The permits sentence is general and safe (15.40.21 sends building permits to Title 14).

**Household (`edu-household-occupancy-gunnison`): holds.**
- These match: Table 15.60.20.A-1 (quoted); Table 15.60.20.B ("a group of eight or more people that do not meet the definition of Household Living"); the 15.20 boarding house ("up to 10 sleeping units ... for more than one week") and rooming house definitions; Table 15.50.30's congregate living row (SR "-", MR P, HR P, others "--").
- 29-20-111(3) and (4), read whole, match the row, home rule cities included. The two bases are "Demonstrated health and safety standards, such as international building code standards, fire code regulations, or ... wastewater and water quality standards" and affordable housing program guidelines.
- The IPMC adoption is in 14.10.020 (page 2 image), which Ordinance No. 4, Series 2025 doesn't touch.

**Snow (`edu-sidewalk-snow-gunnison`): holds.**
- The plan, adopted November 14, 2017 with revisions dated October 31, 2024, prints 9.30.110(A), (B) and 9.50.010(A) to (C) whole on its Local Ordinances page. The row matches each, including the parallel and perpendicular plowing rule, "24 hours' written notice" and the windrow conditions.
- The contractor sentence, the emergency exception and the assistance program match the plan.
- The trash-path sentence rests on the dated Ordinance No. 7, Series 2022, 12.60.050(E) ("deemed inaccessible ... unless a path through accumulated snow has been made").
- The library's `snow-removal` clause reads as the row describes it.
- 31-15-401(1)(c) matches, read whole.
- No ordinance of 2024 (after Ordinance No. 4's 9.80 events chapter), 2025 or 2026 touches chapters 9.30 or 9.50 (Ordinances page titles).

**Street vehicles and camping (`edu-street-vehicles-camping-gunnison`): holds except m1.**
- From Ordinance No. 5, Series 2025, these match: 1202(2), (3); 1204(7)(b), (c) 1 to 4, (e), (9); 1802(1)(a), (c); and the definitions of commercial vehicle, inoperable vehicle and passenger motor vehicle.
- 5.20.010 adopts the 2024 MTC under "section 6.6 of the city of Gunnison Municipal Home Rule Charter".
- 5.20.030(B), (C) (Ordinance No. 13, Series 2025) match.
- From Ordinance No. 6, Series 2025, 5.10.071.A.1.a to d, A.2 and B match.
- The fine schedule (revised December 22, 2025) lists "5.10.071 Camping prohibited M $150.00".
- The title's "Needs a City Permit" states a necessary condition, and the body gives the 36-foot limit, so it isn't read as enough by itself.

**Deed-restricted (`edu-deed-restricted-homes-gunnison`): holds.**
- These match: 15.40.31.D.1 (quoted); the 15.20 workforce housing ("a minimum of 80% ... a minimum of 30 hours/week") and affordable housing definitions; the June 23, 2026 minutes (signed by the Mayor), item VIII.A, the City Manager's statement and the motion "subject to final legal review"; 38-12-301(1) to (3) and (5), read whole.
- No rule rests on Ordinance No. 2, Series 2023 (the Lazy K PUD change), which stays a LEAD.

## 3. Spot-check: five high-stakes rules
1. **ADU size (15.60.20.A.1.c, LDC October 27, 2026).** Source: "Minimum floor area shall be no larger than the principal structure and in no case larger than 1,200 square feet, whichever is less." The row quotes it exactly and flags the heading. **Match.**
2. **No family-based occupancy cap (C.R.S. 29-20-111(3)).** Source: "A local government shall not limit the number of people who may live together in a single dwelling based on familial relationship." The row: the state bars a local government, home rule cities included ((4)), from limiting the number of people living together based on familial relationship. **Match.**
3. **Sidewalk snow duty and misdemeanor (9.30.110(A), (B), as the plan prints it).** Source: "to remove snow and ice from adjoining sidewalks within a reasonable time after every snowfall in order to give safe passage to pedestrians"; "Any violation of this section, which continues after the giving of 24 hours' written notice, is a misdemeanor". The row quotes (A) and states (B) exactly. **Match.**
4. **RV or trailer abandoned after 48 hours in seven days (MTC 1802(1)(c), Ordinance No. 5, Series 2025).** Source: "Any recreational vehicle or trailer less than 18' in length ... left unattended on public property, including any portion of a highway right-of-way, within the limits of the city for a period longer than forty-eight (48) hours in a seven-day period". The row's figures and "under 18 feet" match. **Match.**
5. **Camping by permit (5.10.071.A.1, A.1.b, Ordinance No. 6, Series 2025).** Source: "allowed by permit in residential zone districts where the paved roadway width is at least 36 feet, for no more than seven days within a 30-day period"; "A camping permit may be extended by an additional 7 days, for a total of 14 days". The row matches. **Match.**

## 4. Lighter pass over the other six rows
Nothing earlier rounds missed changes these rows today. I confirmed what each waits on:
- **`edu-short-term-rental-gunnison`: Ordinance No. 3, Series 2025 and the codified Title 8 (item 63).**
  - Ordinance No. 3, Series 2025 ("Repealing and Reenacting Chapter 8.40") is not in the corpus, and no saved file names what chapter 8.40 covers.
  - The April 14, 2026 minutes' "potential updates to short-term rental regulations" and the July 28, 2026 report-only item match the row.
  - The LDC sentences and 15.100.10.B.1 / 15.100.30.A match.
- **`edu-lodging-tax-gunnison`: the DR 1003 "Cities with Local Lodging Tax" row for Gunnison (Chrome).** 3.10.030.A.1.e and 3.10.060 are quoted correctly.
- **`edu-trash-wildlife-gunnison`: the 2027 fee resolution.**
  - The December 8, 2026 agenda, item VIII.A "2027 Proposed Fees and Rates", says "No action requested, discussion only".
  - The rules rest on the signed Ordinance No. 7, Series 2022, and no later ordinance title touches chapter 12.60.
- **`edu-business-license-gunnison`: the 2027 fee resolution.** The rule rests on Ordinance No. 9, Series 2025.
- **`edu-utility-billing-gunnison`: item 63 (chapter 12.40; the shutoff timeline rests on an undated pamphlet and page) and the 2027 fees and rates.** The agenda's item VII.C, the rate study "with utility rates to be established separately on an annual basis", matches the row.
- **`edu-property-maintenance-code-gunnison`: item 63.** It needs the codified 14.10.030 (which reading of Ordinance No. 4, Series 2025 holds), 14.10.040 and section 7's penalty, and chapter 2.80 as adopted.

## Finding

**m1 (minor). Street vehicles and camping: the 5.10.010 definition is still narrower than the ordinance.**
- **Source,** Ordinance No. 6, Series 2025, Section 1: "'Camping,' ... shall mean to sleep, spend the night, reside or dwell temporarily with or without bedding or other camping gear and with or without shelter, or to conduct activities of daily living, such as eating or sleeping, in such place, or to prepare to do the same."
- **The row now:** "Camping means sleeping, spending the night or dwelling temporarily in a place, or carrying on activities of daily living there, but not incidental napping or picnicking". It leaves out "reside", the bedding, gear and shelter clause, and "or to prepare to do the same". "Prepare to do the same" is a real extension: setting up to camp is itself camping. The row's notes say round 2 stated the definition whole.
- **Fix:** "Camping means sleeping, spending the night, or residing or dwelling temporarily in a place (with or without bedding, camping gear or shelter), carrying on activities of daily living there, or preparing to do any of these, but not incidental napping or picnicking," plus a "Check round 3" note.

## Observations (no change needed)
- **o1.** The ADU and household rows don't repeat the LDC's own enforcement steps (15.100.10.B.1: written notice with at least 21 days to comply; 15.100.30.B's remedies). The short-term rental row does. The penalty those rows give is right, because 15.100.30.A.1 points to chapter 4.20. Claude Code may add the 15.100 sentence to them at close for consistency; it's not needed for accuracy.
- **o2.** The saved Ordinance No. 5, Series 2025 is the amended copy: its last page says "Amended: Published by Title in the Gunnison Country Times Newspaper November 6, 2025". The row's dates (second reading October 28, 2025, effective January 1, 2026) are right; the notes could mention the November 6 republication.

## The closing test, row by row
The test is the one Glenwood Springs, Fort Morgan and Grand County used. Every rule in a row must rest on one of these:
- code printed whole in a dated city document;
- the city's own dated ordinance, resolution, form, handout or minutes;
- statutes read whole.

An undated page, or a summary of unread code, may carry only attributed statements that no rule depends on.

| Row | VERIFIED now? | Basis, or what it waits on |
|---|---|---|
| `edu-accessory-dwelling-gunnison` | **Yes** | The LDC, dated through Ordinance No. 6, Series 2026 (October 27, 2026); 29-35-402 and 403 read whole; the penalty paragraph on Ordinances No. 7 and No. 9, Series 2025 and 13-10-102, 103, 113 |
| `edu-household-occupancy-gunnison` | **Yes** | The LDC; 29-20-111 read whole; Ordinance No. 9, Series 2022 14.10.020 (page 2 image) for the IPMC adoption |
| `edu-sidewalk-snow-gunnison` | **Yes**, after the rule 80 read of round 2's private-roads sentence | The plan (revised October 31, 2024) printing 9.30.110 and 9.50.010 whole, and no later ordinance touching them; Ordinance No. 7, Series 2022 for the trash path; 31-15-401(1)(c) |
| `edu-street-vehicles-camping-gunnison` | **Yes**, after m1 is applied and both round 2's and m1's edits get the rule 80 read | Ordinances No. 5, 6 and 13, Series 2025 (signed, sealed, dated); the fine schedule revised December 22, 2025 |
| `edu-deed-restricted-homes-gunnison` | **Yes**, after the rule 80 read of round 2's "whoever administers" | The LDC; the signed minutes of June 23, 2026; 38-12-301 read whole |
| `edu-short-term-rental-gunnison` | No | Ordinance No. 3, Series 2025 (chapter 8.40), and the codified Title 8 (item 63) unless 8.40 is itself the short-term rental chapter |
| `edu-lodging-tax-gunnison` | No | The DR 1003 cities table row for Gunnison (Chrome) |
| `edu-trash-wildlife-gunnison` | No | The 2027 fee resolution |
| `edu-business-license-gunnison` | No | The 2027 fee resolution |
| `edu-utility-billing-gunnison` | No | Item 63 (chapter 12.40), and the 2027 fees and rates |
| `edu-property-maintenance-code-gunnison` | No | Item 63 (the codified 14.10.030, 14.10.040, section 7 and chapter 2.80) |

## Rule 80: passages for Claude Code to read before closing
**New this round (in `apply-gunnison-r3.py`).** In the street vehicles row:
- the Camping bullet's first sentence (the definition);
- the "Check round 3" note.

Read them against Ordinance No. 6, Series 2025, Section 1 (`txt/d_ordinance.no06.series2025.pdf.txt`).

**Round 2's applied edits.** I read each against its source and they match; Claude Code reads them for rule 80:
- **Snow:** the private roads sentence ("except in an emergency that directly threatens life or property"). Read against the plan's "Private Roads and Driveways" (`txt/d_Snow_and_Ice_Removal_Plan_revised_10-31-24_Public_Version_1_.pdf.txt`, lines 541 to 543).
- **Street vehicles:** the U.S. 50, events and designated spaces sentence. Read against 5.10.071.A.1 and A.2 in Ordinance No. 6, Series 2025.
- **Deed-restricted:** "ask in writing whoever administers the restriction (for a Lazy K home, the City and the Gunnison County Housing Authority)". Read against the June 23, 2026 minutes, lines 107 to 121.
- **The five rows' notes,** which end with the round 1 and round 2 check notes, to be replaced by the closing note.

Round 2's edits to the six rows that stay open (property maintenance, short-term rentals, trash, utility) also match their sources, as section 1 records. Their rule 80 reads can wait until those rows reopen.

## Apply script
`python3 /tmp/claude-1000/s/073765674145/scratchpad/gu3/tools/apply-gunnison-r3.py [--dry-run] [--root REPO_DIR]` (the default root is `/home/tsteinbaugh/property-manager-landlord-app`).
- **What it changes:** 2 field edits (bodyText and notes) in `edu-street-vehicles-camping-gunnison`, found by id. There are no citation edits.
- **When it refuses:** if any old text isn't found exactly once in the named field; if an edited row won't parse back to the expected fields; if any untouched row, any status or any last_checked would change; or if it's given an unrecognized argument (argparse exits 2). Nothing is written when it refuses.
- **Line endings:** the clause file keeps LF and the citations file is written back unchanged.
- **Testing:**
  - On a scratch copy of the live files, with places, topics and subjects copied in, `check-local.py` was OK before and after.
  - Parsing the output showed only the named row's bodyText and notes changed, with no CRLF added.
  - The citations file was byte-identical.
  - A second run refuses.
  - `--bogus` exits 2.
  - A dry run against the live files at 2026-12-10 finds both edits.

## Scratch
`/tmp/claude-1000/s/073765674145/scratchpad/gu3/` holds only `tools/`:
- `apply-gunnison-r3.py`;
- `qc.py` (the quote and near-miss checker);
- `show.py` (prints rows by id);
- `near.txt` (the planted near-misses).

The page images and the test tree were deleted.
