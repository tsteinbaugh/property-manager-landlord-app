# Check round 1: Gunnison city (GEOID 0833640), 2026-12-10

Independent checker, round 1 of at most 3 (SOP rule 80). This round read the 11 `-gunnison` rows in `local-clauses-CO.csv`, their 70 lines in `citations-local-CO.csv`, the corpus at `~/local-corpus-build/CO/gunnison/` and the statutes the rows cite (2026 C.R.S., `~/local-corpus-build/CO/_state/statutes/`). No web fetching. The fixes are in `/tmp/claude-1000/s/073765674145/scratchpad/gu1/tools/apply-gunnison-r1.py` (usage at the end).

## Counts

- Rows: 11 (all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS). Citation lines: 70 (the script edits 8 and adds 3).
- Hashes: all 250 SOURCES.txt entries match (91 raw files; 146 saved pages hashed after gunzip; 13 deleted large files whose hashes in `derived/deleted-large-files.sha256` equal SOURCES). All 498 MANIFEST.sha256 entries pass.
- Quotes: 59 double-quoted passages in titles and bodies searched in the corpus text and the cited statute titles. 57 are found word for word. The other 2 are fine: the Utility Billing page quote is broken in the saved text by a link, and the IPMC adoption quote is on scanned page 2 of Ordinance No. 9, Series 2022, which I read on the page image.
- Planted near-miss negatives: 15. 14 are absent, as they should be (wrong set-out hours, ADU size, abandoned-vehicle hours, camping days, screen and heat dates, "units" for "users", appeal days, street width, congregate living count, workforce income percent, tag hours, late penalty). 1 is present: "One Thousand Five Hundred Dollars" appears in an unrelated city document. No row states $1,500, so this is not a finding.
- Page images read: Ordinance No. 7, Series 2022 pages 3 and 6. Ordinance No. 9, Series 2022 pages 1 to 3 and 11 to 13. Ordinance No. 8, Series 2025 page 9. Ordinance No. 3, Series 2024 pages 1 and 2 (missed by the drafter). All images are deleted.
- Findings: 2 serious, 12 minor. The script covers every finding except m12, which is a log fix at sync.

## Serious findings

**S1. Property maintenance: a later ordinance may have replaced the city's IPMC amendments, and the heat title says more than the source.** Ordinance No. 4, Series 2025, Section 2 says that "Title 14 Technical Codes, Chapter 14.10, Building Codes, Section 14.10.030 Amendments, is hereby amended to read as follows". The text that follows is only IBC section 113 (Means of Appeals). Read literally, 14.10.030 now holds only that text, and the IPMC amendments of Ordinance No. 9, Series 2022 (104.1, 304.14, 403.2, 602.3, 602.4) are gone. Read as intended, only the appeals part changed. The row presents the 2022 amendments as current and doesn't mention the question. The codified 14.10.030 settles it, and that text is on eCode360, which is unread (needs-taylor item 63).

Separately, the title "Heat Required All Year" is wider than the source. Sections 602.3 and 602.4 are "amended by the addition of the following dates in the spaces provided: January 1 to December 31". That fills the model code's blanks. Who must supply heat, and to what temperature, is in the 2021 model text, which isn't in the corpus. The 304.14 screen bullet has the same problem.

Fix: retitle the row to name the dates as the city's heat supply and insect screen dates. Reword both bullets to say the city filled in those sections' dates. Add a sentence on Ordinance No. 4, Series 2025, with a course that holds whichever way it is read: follow the heat and screen dates, and don't rely on the 403.2 re-circulating fan exception unless the city confirms in writing that it still stands.

Also corrected in this row: under 2.80.020 the five days run from "receipt of written notification", and 2.80.010 sends that notice to the property owner (the row said "within five days of the written notice of violation"). The notes also stated a second-reading date of "August 26, 2025" for Ordinance No. 4, Series 2025, as if it were printed. The saved copy is the council packet copy with the August 21 proof of publication. Its text layer prints only "this 26th" with no month, and the PDF itself was deleted for disk, so it can't be read on an image. The body no longer gives the date.

**S2. Utility billing: the sewer course and the move-out advice leave a landlord exposed.** The row says C.R.S. 31-35-617 bars disconnecting a sewer user inside city limits. It then says whether that statute governs a home rule city is "for the courts", and gives a cautious course that covers only the lien. But 31-35-614 says part 6 "confers additional powers" and that "Nothing in this part 6 shall be considered as amending or repealing any other power". So a landlord can't count on the bar on disconnection, and the cautious course has to include keeping sewer charges paid.

The parent row (edu-utility-shutoff-statute-co, VERIFIED) also warns that willfully cutting a tenant's utilities is unlawful removal. That is C.R.S. 38-12-510(1), which I read: "Unlawful removal or exclusion includes the willful termination of utilities". This row tells a landlord to decide whose name each account is in, but never warns against closing an account at a home a tenant still lives in.

Fix: cite 31-35-614 and 615 and widen the cautious course. Add the 38-12-510(1) warning. Add the deposit rule for unpaid utility charges, C.R.S. 38-12-103(1)(a) and (b)(II) (minor on its own).

## Minor findings

**m1. Trash: "units" for "users", and four exceptions dropped.** The rule is "A property containing 4 or more residential users", and a residential user is a person or business whose parcel has a dwelling unit. That is not "a building of four or more units". The Master Account Holder duty falls on "Properties requiring use of a dumpster", and the director can deem otherwise. The title and the lease sentence overstate both points.

The opening "Every residential property in the city uses the city's trash service" drops 12.60.040's exception (if the director finds the city can't serve the property, a commercial hauler is used). The body bullet keeps that exception but not the hauler. Also dropped: 12.60.130(D)'s "other than leaves or grass" and 12.60.080(E) (a rejected pickup doesn't reduce the obligation to pay).

I confirmed the drafter's two "(B)"s on page 3. The first is the dumpster and Master Account Holder rule; the second is the container size choice. Neither mentions recycling, so the dumpster rule doesn't reach recycling. The residential dumpster fee carries an asterisk that neither fee document explains (noted only).

**m2. Lodging: the title is wider than the sources.** "a Written Agreement of 30 Days or More Is Exempt" drops two conditions in 3.10.030.A.1.e: the occupant must be a permanent resident, and the 30 days must be consecutive. "All Paid Through the State" goes further than the sources while the DR 1003 "Cities with Local Lodging Tax" table is unread. The body's LMD description is no wider than the transcript.

**m3. Short-term rental: three small gaps and an unread lead.**
- The row puts Inn under "the principal use table allows its uses only in these zones", but Table 15.50.30 doesn't list Inn, so it goes by the unlisted-use rule.
- 15.50.30.C.2.b (no interpretation without evidence of compliance with the code) is dropped.
- "hired the Gunnison Country Chamber of Commerce" should be "authorized the Mayor to execute a Contract for Services" (April 14 minutes).
- The April 14 minutes speak of "potential updates to short-term rental regulations", which implies rules may already exist outside the LDC.
- Ordinance No. 3, Series 2025 "Repealing and Reenacting Chapter 8.40" (Title 8 is business regulation; subject not given) is on the city's site in the 2025 Packets folder and was not saved. Read it before the row closes.

**m4. Street vehicles and camping: the title and lease sentence drop the 18-foot limit, and camping exceptions are missing.** The title and lease sentence drop "under 18 feet" from 1802(1)(c). The lease sentence also turns an abandonment definition into a stay limit, which the drafter's own drafting call said to avoid. The title "Living in a Vehicle on the Street Needs a City Permit" omits 5.10.071's by-right camping (24 hours on U.S. Highway 50 east of Teller Street, events, designated spaces). The body omits its 15-foot mailbox rule.

**m5. Deed-restricted homes: the row attributes the City Manager's words to the Council.** The June 23, 2026 minutes record the Council moving "to authorize the City Manager to execute a Contract for Services ... subject to final legal review". The phrase "will continue to hold decision-making authority" is from the City Manager's overview, not the motion, and authorizing a contract doesn't show it was executed. The title "With Decisions Left to the City" and the body rest on that phrase. Reworded to attribute it, with a written ask that names both the City and the Housing Authority. Ordinance No. 2, Series 2023 (major change to the Lazy K PUD) is listed by title only (LEAD).

**m6. Property maintenance fees: the alternative is dropped.** 104.1 is the hourly rate in Appendix L, minimum one hour, "or the total actual cost to the jurisdiction, whichever is greatest". The row says only "by the hour".

**m7. Snow: the title is wider than 9.50.010.** "Snow From the Property Can't Go Into the Street" drops the agreement and center-windrow exceptions that the body gives. Retitled "Generally Can't".

**m8. Lodging notes: the second-reading date can be stated.** The notes leave the date of Ordinance No. 8, Series 2025 open. Page 9 shows "4th day of No...ber, 2025" partly under the seal. Ordinance No. 9, Series 2025, introduced and published with it, was adopted November 4, 2025, and Section 3 prints the effective date of January 1, 2026. That is enough to state November 4, 2025.

**m9. Penalty paragraph (8 rows): an exception is dropped.** "each day ... is a separate offense" drops 4.20.020's "unless otherwise specifically provided in this code". Otherwise the both-rules form is right: 4.10.030 gives a verbatim record by electric recording devices, no attorney-judge text is in the corpus, and 13-10-103 makes 13-10-113(1.5) non-supersedable.

**m10. Notes (all 11 rows): the deleted-file count is wrong.** The notes say "eleven large PDFs read in their text layer". 13 files were deleted, and one of them (the snow flip brochure) is a scan with no text layer. The decision log's "239 kept files" is 237.

**m11. Utility shutoff timeline: two steps dropped.** The pamphlet adds a warning on the next statement and says "The full past-due balance must be paid by 5:00PM the following Tuesday to avoid service interruption". The row drops both. A landlord who reads only the row would think there is no deadline before Wednesday.

**m12. Utility: a missed ordinance, mislabeled in the log.** Ordinance No. 3, Series 2024 (two scanned pages, no text layer) reenacts 12.40.030.G as the Equal Pay Program. It is open to customers with 12 months' service and no pending notice of discontinuance, is removed after three late payments, and its balance is due on termination. First reading April 9, second April 23, 2024; published April 18; signed and sealed. The decision log calls it employment. The script adds it to the row and citations; the log line is a sync fix.

**m13. Utility: the September 22, 2026 special session.** The row mentions the September 22, 2026 special session only in its notes. The minutes show the city holds hearings on possible termination under 12.40.030(E)(4). That is a fact a landlord can use, so the script adds one sentence to the body (the case itself is not described).

**m14. Property maintenance handout: the date in the notes isn't a printed date.** The notes call it "file stamp 2023-03-16". The PDF's own metadata date is 2021-06-28, and the URL stamp is 2023. Neither is a printed date. The body already treats the handout as undated, so this is a notes fix only.

## Checked and holds

- **Habitability paragraph (property maintenance row):** byte-equal to the VERIFIED Glenwood Springs row, and right against 38-12-503 read whole. The 505(4)(l) elevator case falls inside the "materially interferes" presumption the paragraph states, as the Glenwood Springs round 1 report found. No change.
- **38-12-301 paragraph (deed-restricted row):** right against the statute read whole.
- **ADU:** 15.60.20.A.1 and the parking table are right. 29-35-402(21)(a) and 403(2), (3), (3)(g) are right, and the row doesn't depend on MPO status.
- **Household:** Table 15.60.20.A-1, Table 15.60.20.B, the 15.20 definitions, the SR/MR/HR cells and 29-20-111(3), (4) are right.
- **Business license:** Ordinance No. 9, Series 2025 was read whole (8.60.020 to 8.60.060, 90 days, effective January 1, 2026). Resolution No. 3, Series 2026 has $20. The page's "all businesses ... retail, service-based, home-based, and contractors" and its waivers match. The row is no wider than the sources.
- **Trash fees:** $41, $32, $51, $164 and overfill $38 and $72 match Resolution No. 3, Series 2026 (adopted May 26, effective June 1, 2026) and the January 1, 2026 table. 12.60.030(E) and 12.60.070(A) are right, and the set-out hours are right.
- **Snow:** the plan prints 9.30.110 and 9.50.010 whole, and the row matches.
- **Lodging tax:** 3.10.010, 020, 030.A.1.e, 060, 070, 080 and 180 are right. 39-26-102(11), 104(1)(f) and 704(3)(a), (b) are right. The workbook row for GUNNISON 400027 (8.9: State 2.9, County 1, City 4, RTA 1) is right.
- **Street vehicles:** 1802(1)(a), (c), 1202(2), the inoperable definition, 1204(7)(b), (c), (e), 5.20.030 and the $150 fine are right.
- **Later ordinances:** no ordinance in the 2025 or 2026 title lists changes 9.30, 9.50, 12.60, 5.10.071 or chapter 5.20. Ordinance No. 5, Series 2026 is noise (5.30.20), and Ordinance No. 7, Series 2026 changes only the wildfire code in 14.10.020.

## The drafter's questions

1. **Penalty form.** The both-rules form is right. 4.10.030 (Ordinance No. 7, Series 2025) gives the verbatim record. No charter or ordinance text in the corpus requires an attorney judge, and the court page names the judge without saying so. Keep both 13-10-113(1) and (1.5). One fix (m9).
2. **STR unlisted-use reading.** The reading is fair: the interpretation is the City's, applied by the Director (legend A.5), and the effect clause is right. Add 15.50.30.C.2.b, say Inn isn't in the table, and keep "ask Community Development in writing" (m3).

   Table 15.50.30's legend A.1 says P uses aren't subject to specific use standards, which contradicts the table's standards column. The cautious course in the row holds either way.
3. **Business license breadth.** Fine as drafted. "Business" is undefined, the page doesn't name rentals, and the row gives the cautious course without stating a duty.
4. **The two "(B)"s in 12.60.050.** Confirmed on the page 3 image. The first is the dumpster and Master Account Holder rule; the second is the yearly container size choice. The row's citations (A), (B), (D) to (G) and (H) point to the right text. See m1 for the "users" wording.
5. **Ordinance No. 8, Series 2025 date.** Enough to state November 4, 2025 (m8).

## Closing test, row by row (after the script's fixes)

| Row | Could close? | Waits on |
|---|---|---|
| edu-accessory-dwelling-gunnison | Yes | Nothing: the dated, effective LDC (effective December 18, 2025, edition updated October 27, 2026) and statutes read whole |
| edu-household-occupancy-gunnison | Yes | Nothing: the LDC and 29-20-111 read whole |
| edu-sidewalk-snow-gunnison | Yes | Nothing: the plan prints both sections whole under a printed revision date, and no later ordinance touches them |
| edu-street-vehicles-camping-gunnison | Yes | Nothing: Ordinances No. 5, 6 and 13, Series 2025 (dated, signed) and the dated fine schedule |
| edu-deed-restricted-homes-gunnison | Yes | Nothing: the LDC, the dated minutes and 38-12-301 read whole. Ordinance No. 2, Series 2023 stays a LEAD |
| edu-short-term-rental-gunnison | Not yet | A read of Ordinance No. 3, Series 2025 (chapter 8.40), on the city's own site, which the shell can fetch at sync. If chapter 8.40 isn't about lodging or rentals, it closes on the LDC. If it is, the row needs redrafting |
| edu-lodging-tax-gunnison | Not yet | The DR 1003 "Cities with Local Lodging Tax" row for Gunnison (Chrome). Neither item 63 nor the 2027 fees |
| edu-trash-wildlife-gunnison | Not yet | The 2027 fee resolution. The rules themselves rest on signed Ordinance No. 7, Series 2022 |
| edu-business-license-gunnison | Not yet | The 2027 fee resolution. The rule rests on signed Ordinance No. 9, Series 2025 |
| edu-utility-billing-gunnison | Not yet | Item 63 (chapter 12.40; the shutoff timeline rests on an undated pamphlet and page) and the 2027 fee resolution |
| edu-property-maintenance-code-gunnison | Not yet | Item 63: the codified 14.10.030, to show whether Ordinance No. 4, Series 2025 kept the IPMC amendments (S1). Also the codification of section 7's penalty |

## Passages for the rule 80 read

Every passage the script writes is new since the last check. All of them are in `apply-gunnison-r1.py`:

- **All 11 rows:** the deleted-files clause in the notes, and "Check round 1" in the notes. The penalty sentence (8 rows): "unless the code provides otherwise".
- **Short-term rental:** the Inn bullet, the unlisted-use sentence, the April 2026 sentence and the new sentence after "no action taken".
- **Lodging:** the title and the second-reading note.
- **Trash:** the title, the opening sentence, the "Who" and "Four or more residential users" bullets, the prohibited-items clause, the recycling clause and the Master Account Holder lease sentence.
- **Utility:**
  - the shutoff timeline sentence
  - the Sewer bullet
  - the 12.40 paragraph: the Equal Pay Program and the hearing sentence
  - the deposit and unlawful-removal sentences
  - the notes' statute line and the Ordinance No. 3, Series 2024 source line
- **Street vehicles:** the title, the camping exceptions and the lease sentence.
- **Snow:** the title.
- **Property maintenance:** the title, the Heat and Insect screens bullets, the Fees bullet, the Ordinance No. 4, Series 2025 and appeals paragraph, and the notes on Ordinance No. 4, Series 2025 and closing.
- **Deed-restricted:** the title and the Lazy K paragraph.
- **Citations:** the 8 edited lines and the 3 added lines for edu-utility-billing-gunnison (Ordinance No. 3, Series 2024; the September 22, 2026 minutes; C.R.S. 38-12-103(1) and 38-12-510(1)).

The script doesn't touch the status or last_checked fields.

## Sync items outside the script

- Decision log, Gunnison section: Ordinance No. 3, Series 2024 is the utility Equal Pay Program, not employment. Change "eleven large PDFs" to thirteen and "239 kept files" to 237.

## Apply script

`python3 /tmp/claude-1000/s/073765674145/scratchpad/gu1/tools/apply-gunnison-r1.py [--dry-run] [--root REPO_DIR]` (default root `/home/tsteinbaugh/property-manager-landlord-app`).

- **What it changes:** 59 field edits (titles, bodyText and notes) in 11 rows by id, 8 citation line edits and 3 citation lines added. The clause file keeps LF and the citations file keeps CRLF.
- **When it refuses:** if any old text isn't found exactly once, if a row won't parse back to the expected fields, or if any untouched row, status or last_checked would change. Nothing is written when it refuses. It also refuses unrecognized arguments.
- **Testing:** run on a fresh scratch copy of the live files, followed by `check-local.py` (OK). A diff showed only the 11 Gunnison rows and their citation lines changed. A second run refuses. A dry run against the live files at 2026-12-10 finds every edit.
