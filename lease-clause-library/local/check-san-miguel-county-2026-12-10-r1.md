# [Local law] San Miguel County, unincorporated (GEOID 08113, statutory county): independent check, round 1 of 3 (2026-12-10; SOP rule 80)

Checker: a fresh Claude Code agent that didn't draft the rows. Read-only on the repo apart from this report. Nothing was fetched from the web. Status and last_checked are not touched. Page images were rendered in scratch a few at a time, read, then deleted.

## Result
- **Findings: 1 serious, 12 minor** (numbered m1 to m14; m7 and m13 are folded into S1 and m11). Rows with no finding of their own: none, but the ADU row's only finding is a missing source line, and the lodging row's is one phrase.
- **Fixes:** the script makes 25 field edits on 11 cells in all 6 rows (bodyText in 5 rows, notes in all 6), replaces 1 citation line and inserts 1. Status and last_checked are left alone.
- **Could close after this round's fixes (and a clean later round, rule 80 reads, spot-check):** ADUs, septic, lodging tax. **Wait on needs-taylor item 65:** short-term rentals, deed-restricted rentals, fire restrictions (details under "Closing test").

## What was read
- `docs/local-law.md`; the decision log's "San Miguel County: drafting (2026-12-10)"; needs-taylor item 65.
- Grand County's round 1 report (septic, fire, ADU, lodging patterns) and Aspen's round 1 and 3 reports (deed-restricted patterns, stricter-document rule).
- **The 6 `-san-miguel-county` rows** by id (20 fields each; the clauses file is LF only) and their **33 citation lines** (27 READ, 6 LEAD; 10 fields, CRLF). READ and LEAD are right on every line.
- **Parents** (by id in `clauses/CO.csv` and `shared.csv`): `no-sublet-assign`, `edu-rent-control-co`, `edu-accessory-dwelling-unit-co`, `edu-habitability-operational-duties-co`, `edu-fire-code-standard-co`, `edu-rent-tax-co`: all exist, VERIFIED, active. Also `edu-security-deposit-cap-co` and `edu-deposit-last-month-rent-co` (VERIFIED), which the deed row points to. Every row is ADDS; no flags proposed or needed.
- **Corpus, read whole where cited:**
  - LUC 5-30 excerpt (dc14207, 2 pages) and the 2025 fee schedule (dc12588);
  - the March 2023 LUC excerpt, pages 5-263 to 5-280 (5-1303 G.XIX tail, 5-1304, 5-1305 A to L, Exhibit A);
  - the 2023, 2016 and 2021 covenant forms: sections 3, 8, 9 and the definitions used (11.42 to 11.45; 11.43 Qualifying Income in 2016 and 2021);
  - Resolution 2025-23 pages 1 to 5 (OCR), Resolution 2026-30 (OCR, page 2 on the page image), Resolution 2026-23 (OCR, pages 1 lower half and 2 on the page images), the IGA pages 1 and 2 (OCR);
  - Covenant Procedures section III (all of III.A to D); both Notification of Intent to Rent forms; the housing authority's fine schedule scan (OCR) and the SMRHA San Miguel page's FAQ;
  - Resolution 2026-16 with Exhibit A and Appendix A (page 2 on the page image: signed by the Chair, attested, three Aye marks); Resolution 2023-1 with its DocuSign certificate; the Septic page;
  - Ordinance 2024-04, all 12 pages (OCR), with pages 3, 5, 7 and 9 on the page images; the Fire Information page; the Ordinances and Resolutions list;
  - the Land Use Code page (the "Land Use Code (external link)" goes to library.municode.com), the Lodging Tax Panel page;
  - DR 1003 transcript (July 2026), and the July-December 2026 rate workbook read from its XML (500206: 4.97 = 2.9 + 1 + 1.07 RTA; 500209: 3.9 = 2.9 + 1).
- **Statutes read whole** (2026 C.R.S. text in `~/local-corpus-build/CO/_state/statutes/`): 30-15-401(1) lead-in, (n.5) and (n.7); 30-15-402; 30-28-111; 30-28-124 and 124.5's repeal note; 30-11-107.5(1) to (3)(a.7); 43-4-605(1)(i.5); 25-10-113; 38-12-102.5; 38-12-103(1)(a); 38-12-506; 38-12-1301, 1302, 1303; 39-26-704(3); 29-35-402(21) and 29-35-403(1) to (3)(a); 29-20-104(1)(e.5), (e.7). Regulation 43 (eff. June 15, 2025): 43.4.B.7 to 11, 43.4.D.1, 43.4.Q, 43.14.A to D.3.
- **Shared wording checked:** the 30-28-124 paragraph in the STR and ADU rows is byte-identical to the VERIFIED Grand County STR row's; the "Ordinary leases" lodging bullet differs from Grand's only by the stated widening to the visitor benefit tax; the 38-12-506 sentence matches Grand's septic row.

## Hashes
- All 85 `raw/` files match `SOURCES.txt` (85 lines; `fetch-log.tsv` has 85 requests, all 200). `raw/dc12158.xlsx` is logged as `dc12158.pdf`, as the log says; it is an affordable housing impact fee calculator, used by no row.
- All 195 entries of `MANIFEST.sha256` pass.

## Quotes and figures
- **Quotes:** 18 double-quoted passages in the titles and bodies, normalized to letters and digits, ellipses split, against `txt/`, `ocr/`, Regulation 43, the DR 1003 transcript and C.R.S. titles 25, 30, 38, 39, 43 (`tools/qc_sm.py`): 18 found, 0 missing. The fixes add no body quotes; the check run on the fixed scratch copy still finds 18 of 18.
- **Planted near-misses, all absent as they should be** (`tools/nearmiss-san-miguel.txt`): a deposit of three times the rent; rent more than two months in advance; an ADU minimum of three months; six weeks; the dispatch call "on the previous day"; "The owner must not be responsible"; the OWTS jurisdiction "including the territory of any municipal corporation that maintains its own public health agency"; "Telluride included"; "less than sixty (60) consecutive days"; vacate "within 30 days"; a covenant minimum of six months; a fee review "every five years"; a $500 fire fine; a $2,000 roommate maximum.
- **Figures checked and matching:** 30 consecutive days, two years, $90 three times, 2 per bedroom, 10 people, one space per bedroom, 24-hour contact; 30 hours, eight months, 60 years, five of eight years, eight of 12 months, five days, 15 days, 60 days, twice the monthly rental, one month in advance; 1,200 hours, 40 hours in 8 months, over 50 percent, ten business days, five business days, 30 days and 12 months; all 17 fine lines and the 14-day cure; 800 square feet, sixteen feet, six months; $800, $350, $150, $20, four hours; two business days; $50 a day, thirty days; (970) 728-1911, three feet, $1,000, fourteen days, one year, $10; 2%, 1.25%, 4.97 and 3.9 percent.
- **Ordinance 2024-04 numbering:** the drafter numbered sections by their place because the OCR showed "I.", "VII.", "XI.", "XVI." where III, VIII, XIII and XVII belong. The page images print III (p. 3), VIII (p. 5), XIII (p. 7) and XVII (p. 9) correctly, so the body's numbering is the ordinance's own; the notes are corrected (m11).

## Serious finding

**S1. Deed-restricted row: the remedies that can force an owner to sell are left out.** The row lists notices, hearings, fines and the occupant's 60 days, but not what happens to the owner:
- **LUC restriction.** 5-1304 and 5-1305 C.VIII make the restriction enforceable by "specific performance, injunction, ... eviction of non-complying Owners, users or occupants", and 5-1305 I.III lets the Housing Authority, if "an Owner fails to remedy any violation", seek specific performance "requiring the sale of Affordable Housing by the Owner".
- **Covenants.** All three forms make an occupant's violation a violation by the owner (9.5). The owner then has 182 days from the violation date to cure (2023 form, 9.4) or one year (2016 and 2021 forms, 9.4), after which the owner "shall immediately list the Subject Property for sale at a price not to exceed 90% of the Appraised Value and shall accept the first offer that complies with the Complying Offer Terms" (9.4.2), with 3 percent cuts every three months (9.4.3), and if the owner doesn't comply, "the County may, at its option, purchase the Subject Property for 75% of the Appraised Value". The prevailing party recovers "costs, fees and expenses, including reasonable attorney fees and expert witness fees" (9.7).
- The row's covenant enforcement bullet also said "Under the 2023 form" although 9.1 and 9.5 read the same in the 2016 and 2021 forms.
- **Why serious:** a landlord whose tenant stops qualifying is told about fines and a 60-day vacate rule, but not that an uncured violation can end in a forced sale below appraised value. That changes the decision to rent.
- **Fix:** a sentence on the restriction's remedies at the end of the LUC enforcement bullet, and the covenant bullet rewritten for all three forms with 9.4 and 9.7.

## Minor findings

**Short-term rental row**
- **m1. Taxes bullet names only two taxes.** 5-3001B.II names the state sales tax and the county lodging tax, which the row states correctly. But 5-3001A's purpose names "State and County Sales Tax and County Lodging Tax", and the rate table shows a 1.07 percent RTA sales tax and DR 1003 a SMART visitor benefit tax in part of the unincorporated county. Fix: name 5-3001A's county sales tax and say the RTA sales tax and visitor benefit tax may apply at the address, pointing to the lodging entry.
- **m2. "A deed-restricted home can't be a short-term rental at all"** (also in the deed row) is wider than 5-3001, which makes only "County R-1 Housing Deed-Restricted Units" ineligible. Covenant homes are ruled out by the covenants' minimum terms instead (3.2: thirty days in the 2016 and 2021 forms, twelve months in 2023). Other developments' own covenants weren't read. Fix: say each in its own terms in both rows.

**Deed-restricted rentals row**
- **m3. Scope and version.**
  - The opening says the restrictions "limit ownership and occupancy to people who work" in the district. Ownership also extends to Project Developers, Non-occupant Owners of multi-family units, the Housing Authority, the county and the towns (5-1305 C.I, as amended by Resolution 2026-30). Fix: "limit occupancy, and with some exceptions ownership".
  - Resolution 2025-23 finding 1 says the LUC version in effect when the home was first restricted applies. Yet the LUC bullets don't say they are the March 2023 printing. Fix: one sentence that they are as the code printed them in March 2023, and an earlier version may bind a home first restricted earlier.
- **m4. Advance rent.** G.IV is quoted exactly, and both limits come through: the deposit at most "twice the monthly rental" and no more than one month's rent "in advance". But the next sentence points to Colorado's last-month's-rent entry without saying what G.IV means in practice. Fix: add "So under this restriction you can't require both the first and the last month's rent at signing." This is consistent with the state row (which already says not to take a separate last month's rent). 38-12-102.5(1)'s cap is "two monthly rent payments", matching the row's "also two months' rent" (the 2027 post-closing exception in (2) doesn't concern a lease).
- **m5. Covenant Procedures III.A cut.** The row cites III.A for the Leave of Absence note. It drops that section's first rule: the Notice of Intent to Rent goes to SMRHA "at least seven days prior to offering the Subject Property for rent". Fix: add it, still attributed to the procedures.
- **m6. Definition cut.** "Qualifying Income" (2016 and 2021 forms, 3.3) is a defined term (11.43: income from employment that requires one's physical presence in the district, or that needs it to provide goods or services to residents or visitors there). Fix: give the definition.
- **m8. Fine schedule currency.**
  - The 2021 schedule is the one SMRHA posts and links from its FAQ ("See the fine schedule HERE"). 5-1305 I.III.a says the current schedule is posted there. The schedule's own note says it "will be reviewed and updated every five years or sooner" (due by July 2026; no later schedule found). Fix: say it may be amended, is reviewed every five years or sooner, and that the housing authority posts the current one.
  - The 2021 covenant (9.8) uses the schedule too, not only the LUC and the 2023 form. Fix: name both covenant forms.
- **m9. For-cause eviction caution.** 38-12-1301 to 1303 were read whole. The caution holds, including for the stricter case:
  - Where part 13 applies, 1303(1) bars a notice to terminate, a demand for possession or an eviction "unless there is cause". Cause exists "only" under 1303(2). None of (2)(a) to (m) or the no-fault grounds in (3) is loss of a housing qualification.
  - So a landlord facing the Housing Authority's 60-day vacate rule (H.II.a) or covenant 9.5 can't serve a notice on that ground alone. The row's course (end a tenancy only on a ground and through the process Colorado law allows; how the two fit is for the courts) is the safe one under every reading.
  - Two gaps:
    - (a) The row names only the under-twelve-months exemption. But 1302(1)(b), homes where the owner lives in the home or next door, matters here: the LUC requires single-family and duplex units to be owner-occupied (C.II), and covenant 3.1 contemplates owners sharing the home. Fix: name it as Englewood's VERIFIED row does.
    - (b) The landlord isn't told that the fines and remedies keep running against the owner meanwhile (H.III; covenant 9.5). Fix: one sentence.

**ADU row**
- **m12. Missing source line.** The deed-restricted bullet rests on 5-1305 C.I.a. The row's citations name only Resolution 2026-23, LEADs and 30-28-124. Resolution 2026-30 (signed August 5, 2026, recorded) reprints C.I.a with no underline or strike-through (page 2 read on the page image). Fix: add a READ citation line and a notes sentence. The rest of the row checks out:
  - On the page images, 5-1302A and B are printed whole with no "***" gap. Only "maximum-size floor area" in B.II.b is marked, and B.I.a ("Rented for a term less than six (6) months") is unmarked existing text.
  - The Article 7 definition matches.
  - Unincorporated San Miguel County can't be a 29-35-402(21) subject jurisdiction for the county part (no census designated place of 40,000 or more), so the parent's state rules don't reach it, as the notes say.

**Septic row**
- **m10. Surcharge stated too widely.** "each including the state's $20 surcharge" puts the surcharge in the $350 variance fee too. Resolution 2023-1 says "This fee includes a $20 surcharge that will be collected for each permit issued", and its recital ties the surcharge to "each OWTS permit issued for a new, repaired, or upgraded OWTS". Fix: follow the resolution's words.
- The rest matches:
  - Resolution 2026-16's dates, signature and Appendix A choices;
  - 1.2.C.1 jurisdiction, 1.3 incorporation, 1.4.A.1, 5, 7;
  - Regulation 43 43.4.B.7, 43.4.D.1, 43.14.A and B;
  - 25-10-113(1) to (3), and the 2025 Regulation 43.4.Q.1's "civil infraction" (so dropping the "class 1 petty offense" clause was right);
  - 38-12-506.

**Fire restrictions row**
- **m11. "Adopted" status, custody, numbering note.**
  - The body's first sentence says the ordinance "restricts" open fires. The second sentence discloses that only first reading is shown, but the bullets read as rules in force. Fix: add "The rules below are the ordinance's text as posted."
  - Section XIV also lets "a Post Certified Deputy ... take such person or persons into temporary custody". The penalties paragraph drops this. Fix: state it.
  - The notes' numbering caveat is corrected (see above).
  - The rest matches the ordinance read whole: V, VI (quoted), VII, IV.F, IX, XI, XII, XIII, XV.A to H, XVI. 30-15-402(1) and (2)(a), as amended effective August 12, 2026 (HB 26-1239), also match.

**Lodging tax row**
- **m14. Short stays.** "stays of under 30 days need the county's short-term rental permit" reads as if a permit is always available. 5-3001 bars ADUs, caretaker units, R-1 units and three zone districts. Fix: "where they're allowed at all". The rest matches:
  - DR 1003 (July 2026): CLD 2% with "(Mountain Village, Telluride omitted)" and the CLD return DR 1485, quarterly; VBT, SMART 1.25%;
  - the rate workbook lines;
  - 30-11-107.5(1), (2)(a), (2)(c);
  - 43-4-605(1)(i.5)(I), (II), (V): a tax "on persons who purchase overnight rooms or accommodations", in addition to other taxes, collected by the Department of Revenue;
  - 39-26-102(11) and 39-26-704(3).

The count is 12 minor because m7 (the covenant bullet's "Under the 2023 form") is folded into S1's fix, and m13 (fire custody) into m11's.

## The drafter's 6 questions
1. **Current LUC 5-30 and 5-1305 against the posted excerpt and forms.** The saved sources can't settle this.
   - **5-1305:** what supports the March 2023 text:
     - the "updated 12/17/24" LUC intent-to-rent form reprints G.I to IV word for word;
     - Resolution 2026-30 reprints C.I.a and F.VI unchanged apart from its amendment;
     - the Land Use Code page's Pending Updates (June to November 2026) list no other 5-1305 change.

     But Resolution 2026-30 prints Qualified Owner as an unnumbered definition with I and II, where the March 2023 printing has 5-1305 B.XVI a and b. So the June 2025 online code is laid out differently, and other changes between March 2023 and June 2025 can't be ruled out.
   - **5-30:** the excerpt is undated (its PDF metadata, April 27, 2026, isn't a printed date).

   Both still need the Municode code (item 65).
2. **A dated short-term rental fee schedule.** Only the unsigned schedule marked "*Effective 1/1/2025" is saved. No 2026 or 2027 schedule is on the Land Use Code or Planning pages, and the Pending Updates list's "Appendix E Residential Impact Fees, June 2026" is the impact fee, not application fees. The row attributes the figures ("marked effective January 1, 2025"), which is right. A later schedule stays a lead.
3. **Ordinance 2024-04's second reading.** Not shown in any saved source:
   - page 11's "ADOPTED ON SECOND AND FINAL READING ... this ____ day of ______, 2024" and page 12's certificate are blank on the page images;
   - the undated ordinance list and Fire Information page treat it as in force;
   - minutes are on CivicClerk (not requested).

   The row can't close without the minutes or the published notice (item 65).
4. **Is the 2021 fine schedule current?**
   - What shows it is: it is the schedule SMRHA posts and links as "the fine schedule" (the scan's PDF was made August 18, 2023), and 5-1305 I.III.a says the current schedule is posted on SMRHA's site.
   - What leaves it open: its five-year review fell due by July 2026, with no record either way.

   The row now says so (m8). This doesn't by itself hold the row: the 2021 schedule is dated and printed whole as Exhibit A to the March 2023 code, and the 2021 and 2023 covenants (9.8) adopt it by reference.
5. **For-cause caution for a tenant who no longer qualifies.** Read 38-12-1301 to 1303 whole. The caution holds for the stricter case. Two gaps are fixed (m9): the owner-occupied exemption, and the owner's continuing exposure.
6. **SMART's tax boundaries.** Not in any saved source:
   - DR 1003's VBT table gives no boundary;
   - the rate workbook's two unincorporated lines (with RTA 1.07 and "NO RTA") show the authority covers only part of the unincorporated county.

   The row claims no boundary and tells the landlord to look up the address's rates, which is right. Nothing to change, and the lodging row doesn't depend on it.

## Closing test (rule 80 and "before a place goes live")
- **`edu-accessory-dwelling-san-miguel-county`: can close after this round's fixes.** Everything rests on:
  - Resolution 2026-23 (signed, adopted June 3, 2026, recorded; 5-1302A and B and the definition printed whole);
  - Resolution 2026-30 (signed, adopted August 5, 2026, recorded) for C.I.a;
  - 30-28-124, read whole.
- **`edu-septic-san-miguel-county`: can close after this round's fixes.** Everything rests on:
  - Resolution 2026-16 (signed and attested, June 3, 2026; effective June 15, 2026);
  - Regulation 43 (official text, eff. June 15, 2025);
  - Resolution 2023-1 (signed May 3/4, 2023; the fees are attributed to it with its date);
  - 25-10-113 and 38-12-506, read whole.

  The undated Septic page only repeats the fees and carries no rule.
- **`edu-lodging-tax-san-miguel-county`: can close after this round's fixes.** Everything rests on:
  - DR 1003 (dated July 2026) and the July-December 2026 rate table (the state's dated publications, as in the VERIFIED Grand, Logan and Teller rows);
  - 30-11-107.5, 43-4-605(1)(i.5), 39-26-102(11) and 39-26-704(3), read whole.

  The Lodging Tax Panel page's Resolution 1993-60 is attributed, and no rule rests on it.
- **`edu-short-term-rental-san-miguel-county`: waits (item 65).** The current 5-30 is only on Municode. The posted excerpt and the fee schedule carry no printed date or no signature. 1-16, 1-301, 3-101 and the Article 7 definitions (Primary Residence) are unread.
- **`edu-deed-restricted-rentals-san-miguel-county`: waits (item 65).** The LUC bullets rest on the March 2023 printing (dated, printed whole, posted by SMRHA). Whether that is still the text for homes restricted since then needs the current 5-1305 (see question 1).

  The covenants, Resolution 2025-23, the IGA and the statutes would support closing. A fallback, if Municode stays out of reach: the body now attributes the LUC bullets to the March 2023 printing. A later round could close the row on that basis only if it also says a later version may bind a home restricted after March 2023. I didn't add that sentence, since item 65 may settle it.
- **`edu-fire-restrictions-san-miguel-county`: waits (item 65).** Its rules rest on an ordinance whose posted copy shows only first reading, and it "shall take effect immediately upon adoption on the second and final reading". A dated record of second reading (minutes or the published notice) is needed.

## Last-edited passages for the rule 80 read
Read each against the source named.
- **STR row:**
  - the taxes bullet's new sentence (5-3001A, DR 1003, rate table);
  - the last paragraph's deed-restricted sentence (5-3001; covenant 3.2 in the 2016, 2021 and 2023 forms);
  - the notes' round 1 sentence.
- **Deed row:**
  - the opening sentence ("limit occupancy, and with some exceptions ownership"; 5-1304, 5-1305 C.I as amended);
  - the March 2023 sentence (Resolution 2025-23 finding 1);
  - the G.IV consequence sentence;
  - the LUC enforcement bullet's new last sentence (5-1304, C.VIII, I.III);
  - the procedures' seven-day notice (III.A);
  - the Qualifying Income definition (11.43);
  - the rewritten covenant enforcement bullet (9.1, 9.4, 9.4.2, 9.4.3, 9.5, 9.7 in all three forms);
  - "2021 and 2023 covenant forms" and the schedule's review sentence (Exhibit A note; I.III.a; 2021 and 2023 9.8);
  - the for-cause sentence's added exemption (38-12-1302(1)(b)) and the new "fines and other remedies" sentence (H.III; covenant 9.5);
  - the closing short-term rental sentence;
  - the notes' round 1 sentence;
  - citation line "San Miguel County Amended and Restated Deed Restriction and Covenant forms ...".
- **ADU row:** the notes' round 1 sentence; the new citation line for Resolution 2026-30, § 5-1305 C.I.a.
- **Septic row:** the fees bullet's surcharge clause (Resolution 2023-1); the notes' round 1 sentence.
- **Fire row:**
  - "The rules below are the ordinance's text as posted.";
  - the custody clause (XIV);
  - the notes' numbering sentence and round 1 sentence.
- **Lodging row:** "where they're allowed at all" (5-3001); the notes' round 1 sentence.

## The apply script
`/tmp/claude-1000/s/073765674145/scratchpad/sm2/tools/apply_san_miguel_county_r1.py`

- **Usage:** `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/sm2/tools/apply_san_miguel_county_r1.py [--dry-run] [--root REPO_ROOT]`. REPO_ROOT defaults to the live repo.
- **How it edits:**
  - Rows are found by id, and fields edited by exact old text. An old text must appear exactly once in its row's record and once in the named field. After each edit the record is re-parsed: only the named field may change, and only as intended.
  - Citation lines are replaced or inserted by exact whole-line match, found once.
  - Bytes are kept exactly; the clauses file is checked LF-only and the citations file CRLF throughout, with 10 fields per line.
  - Any other argument is refused, and nothing is written on any refusal.
- **Scratch test:** run on a scratch tree holding `check-local.py` and the five CO files it reads (places, clauses, citations, topics, subjects).
  - Dry run, then a real run.
  - Exactly 11 cells changed, in the 6 named rows; the record count is unchanged (886, LF only).
  - The citations file went from 4,212 to 4,213 CRLF lines, with one line replaced and one inserted, and no bare LF.
  - `check-local.py` in the scratch tree: OK.
  - The quote check on the fixed copy finds 18 of 18.
  - **Refusals:** a second run refuses (old text found 0 times) and writes nothing; `--bogus` is refused.
  - **Live dry run:** passes. Other units' lines have since shifted the deed citation line to 4188; the script finds lines by content.
- `check-local.py` on the live files (read-only): OK.

## Outside this unit (not acted on)
Grand County's VERIFIED septic row says "the regulations' section 43.4.Q, which still calls these acts a class 1 petty offense". The saved Regulation 43 (eff. June 15, 2025) 43.4.Q.1 says "civil infraction". If "the regulations" there means Grand County's own older adoption, it may be right; I didn't check Grand's corpus. Worth a scalpel look at Grand's next pass.
