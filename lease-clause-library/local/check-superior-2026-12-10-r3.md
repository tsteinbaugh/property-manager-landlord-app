# [Local law] Superior town (GEOID 0875640, Boulder and Jefferson counties, home rule): independent check, round 3 of 3 (2026-12-10; SOP rule 80)

*Checked 2026-12-10 by a fresh Claude Code agent that didn't draft the rows or run rounds 1 and 2. The only repo file written is this report. Nothing was fetched from the web; no git writes, no tests. Read from the saved corpus (`~/local-corpus-build/CO/superior/`, `sha256sum -c MANIFEST.sha256`: 296 of 296 OK) and the saved 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`). Status and last_checked are left alone. The fixes are in an apply script in the checker's scratchpad (see the end); nothing has been applied.*

## Result
- **Rows checked:** 7 (all `-superior` rows, found by id; NEEDS_REVIEW, inactive, ADDS, 0875640). Their citation lines (CRLF).
- **Findings: 0 serious, 2 minor** (m1, m2), plus 5 observations.
- **Is the round clean?** Not strictly. One finding changes what a row tells a landlord, in a small way:
  - **m1**, utility: the foreclosure fee is $2,000 *plus engineer and attorney's fees*, and an overdue account can also be charged the district's collection costs (rule 6.14). The row understated the cost.
  - **m2** is notes only (the lodging notes still gave the flyer a plain date).
- **Can the two rows be VERIFIED now?** **Yes, both**, once Claude Code applies the script and reads the passages listed under "Rule 80" below:
  - `edu-lodging-fee-superior`: yes (m2 is notes only; no body change);
  - `edu-utility-billing-superior`: yes, after m1.
  - Both rows' notes keep the true residual-risk sentence ("later amendments to any rule here can't be ruled out until the code and the 2026 council minutes are read"). Neither row rests on the code, so it doesn't block closing; Claude Code may leave it or mark it as residual risk when setting VERIFIED.
- **The other five** wait on needs-taylor item 61. What that read must confirm is listed below. Nothing new was found in them, and round 2's edits to them hold.

## What was read
- `docs/local-law.md`; the decision log's three Superior sections (drafting; rounds 1 and 2 applied); the round 1 and round 2 reports; Glenwood Springs' round 3 report and its "round 3 applied" log section (the closing test, and how its four rows were VERIFIED); needs-taylor item 61.
- The 7 rows (titles, bodies, notes; LF, 20 fields) and the lodging and utility citation lines.
- **Town sources, afresh:**
  - Lodging Fee Report Guidelines (whole; `pdfinfo`: created September 18, 2019);
  - 2026 fee schedule ("FINAL 2026 03/09/26": lodging, STR, trash and landscape lines);
  - the Short-Term Rentals page (whole); the accessible flyer (raw PDF, `pdfinfo`: created June 17, 2026, no date printed) and the draft two-pager (`pdfinfo`: June 10, 2026);
  - the Sales, Use & Property Tax page (whole; the table sums to 9.11%: 3.775 + 2.90 + 1.00 + 0.10 + 1.335 for the eight Boulder County lines);
  - the Utility Billing page and its FAQ (whole); the Garbage, Recycling, Compost and Yard Waste page (service areas, cart prices);
  - SMD No. 1 Rules (footer "Revision July 17, 2020"): 1.1, 1.2, 1.8 (Customer and Owner definitions), 4.7, 6.13 to 6.16, 7.1 to 7.5, 8.1 to 8.4; Appendix A ("Revised/Current – March 11, 2026"), A-6 whole;
  - Ordinance O-11, Series 2024 (6-9-20, 6-9-30, 6-9-50(c) to (f), 6-9-60 to 6-9-100);
  - the CWRC page (whole) for round 2's wildfire edits;
  - the Home Rule Information page, charter 6.07, 7.01, 7.02(1), 14.01, 14.02, the court's advisement (MAXIMUM PENALTIES) and the December 8, 2026 council post.
- **Statutes, read whole:** C.R.S. 32-1-1001(1)(j) ((I), (I.5), (II)); 38-12-103(1)(a), (1)(b)(I) to (IV), (1.5) and (3.5); 13-10-103; 13-10-113(1), (1.5), (2); 29-35-403(1) to (3).

## Quotes and near-misses (my own tools)
`su3/tools/qc.py` (`python3 -I`; lowercase alphanumerics) over every double-quoted passage of 6 or more characters in the 7 titles and bodies, against `txt/` and C.R.S. titles 13, 29, 31, 32 and 38: **43 found, 0 missing**, before and after the fixes (scratch copy). Every lodging, utility and STR quote was also matched to the document the row attributes it to (`su3/tools/qsrc.py`); each is in that document.
- **Planted near-misses, 17 absent:** "they may collect all applicable taxes"; a $5.00 lodging fee; "thirty-one (31) consecutive days"; "is not subject to audit"; records kept five (5) years; interest at 12% a year; "due the following Friday"; "over thirty (30) calendar days past due"; "fifteen (15) calendar days from the date of the notice"; "three (3) additional business days"; "the tenant is the Customer"; a $10.00 late fee; a $50.00 re-connection fee; "Sales tax is collected by the Town of Superior"; $41.14 single-family; "may not be foreclosed"; "utility charges listed in the lease"; and for the new text, "engineer and accountant fees" and "To be paid by new occupant".
- **Controls, 7 found:** "over three (3) calendar days past due"; "Information reported herein is subject to audit"; "the property owner is the Customer"; "Service shall be revocable by the District upon non-payment"; "plus engineer and attorney's fees"; the 6.14 collection-costs clause; "To be paid by previous occupant".

## Round 2's edits, checked fresh
- **Festival course (STR):** "Unless the town confirms in writing that the limit is per festival, plan on the flyer's stricter limit of 29 rental days per home per year." The page: "not to exceed 29 days per festival" and "more than a total of 29 days per declared festival"; the flyer: "No more than 29 rental days per home per year". No research wording. **Holds.**
- **Flyer dating (STR and lodging bodies):** "its file is dated June 2026" matches `pdfinfo` (created June 17, 2026) and the draft's file name (2026.06.10); neither version prints a date. **Holds.** The lodging *notes* still say "flyer (June 17, 2026)" (m2).
- **9.11% qualifier (lodging):** the table's county lines are all "Boulder County ..."; no Jefferson County line. "(the page lists only Boulder County's county taxes, so the rate may differ in the part of Superior in Jefferson County)" is accurate. **Holds.**
- **Audit sentence (lodging):** guidelines item 5: "Records that provide support to back up the information reported in this fee report must be retained for a period of three (3) years. Information reported herein is subject to audit by the Town of Superior." Row: "Records backing a report must be kept three years, and the information reported is subject to audit by the town". **Holds.**
- **Landscape fee (utility):** Utility Billing page: "Monthly fee for enhanced landscaping within our community. The Class Map Designation ... shows the area in Superior maintained by this fee"; FAQ: "a Town imposed fee assessed on residential units within the Town of Superior". The row no longer limits who pays to the map area. Amounts and classes match the fee schedule and the page ("Single-Family Attached and Condominium Residence"). **Holds.**
- **Wildfire red areas:** "High and Moderate (red/orange) fire intensity classifications correspond to Class 2". Course now "a yellow, orange or red area". **Holds.**
- **Retaining walls:** the page's three conditions (within 8 feet or to a closer property line; "integral to the support of a structure"; "integral to the egress from a structure ... to a public way, easement, or private road") are all in the row. **Holds.**
- **Underfloor:** "underfloor areas enclosed to the ground or comply with exterior walls in accordance to WUI Code"; row: "enclosed to the ground or built to the exterior wall rules". **Holds.**
- **Notes:** round 2's notes in the four rows and the five citation-line notes match what was changed. **Hold** (but see m2).

## Findings (both minor)
**m1. Utility row: the foreclosure fee drops its add-on, and the collection costs are missing.**
- Appendix A, A-6: "Foreclosure Fee $2,000.00 (plus engineer and attorney's fees) per incident".
- Rule 6.14: "Further, the District has the right to assess to any Customer who is overdue in payment of his account, all legal, court and other costs necessary to or incidental to the collection of said account."
- Row: "... a $50.00 lien processing fee and a $2,000.00 foreclosure fee (Appendix A, revised March 11, 2026)." A landlord reads $2,000 as the cost of a foreclosure, and nothing about collection costs.
- **Fix:** "... a $2,000.00 foreclosure fee plus engineer and attorney's fees (Appendix A, revised March 11, 2026), and the district may also charge an overdue customer all legal, court and other costs of collecting the account (section 6.14)." Notes and the Appendix A and Rules citation lines record it.

**m2. Lodging notes: the flyer still carries a plain date.** "Sources read whole: ... the Short-Term Rental Information flyer (June 17, 2026)" becomes "(PDF created June 17, 2026; no date printed)", matching the body and the citation line. Notes only.

## Observations (no change)
- **o1. "The Town of Superior's Utility Billing Department bills water, sewer and trash service (Utility Billing page)."** The page doesn't say it in those words. It is the Utility Billing page, names the "Town of Superior Utility Billing Department", collects "your water bill" and lists the trash and landscape fees. Rule 6.16 (consolidated billing of landscape, trash, storm, sewer and water fees) supports it too. Fair as attributed.
- **o2. Transfer fee.** A-6 prints "Transfer Fee $15.00 (To be paid by previous occupant) per terminated account". Under 1.8 the owner is the Customer, so who "the previous occupant" is at a tenant turnover isn't clear. The body keeps "$15.00 transfer fee" without saying who pays. The script records the line in the notes and on the citation line.
- **o3. Trash neighbourhoods.** The FAQ's list names "Superior Shores" where the Utility Billing page names "Montmere at Autrey Shores", and adds "All other residents within Superior will need to contact their HOA". The row follows the page; the course (keep the account, file the transfer form) doesn't depend on the list.
- **o4. Lodging's 30-day line** rests on the 2019 guidelines ("less than thirty (30) consecutive days"); 4-1-90 stays unread (LEAD). The 2026 fee schedule confirms the $4 but not the 30-day line. The course (leases of 30 days or more for other rentals) is safe whichever way 4-1-90 reads. Residual risk, not a blocker under the closing test.
- **o5. STR row's dates.** O-11 6-9-50(f) made 6-9-50 (except (b)) effective October 1, 2024; 6-9-100 makes the Article effective January 1, 2025. The body cites only 6-9-20 and 6-9-30 with "in effect January 1, 2025", which is right.

## The two closing rows, sentence by sentence (the Glenwood test)
A row closes when every rule in it rests on code printed whole in a dated town document, the town's or district's own dated ordinance, form, handout or rules, or a statute read whole. Undated pages may carry only attributed statements that no rule depends on. File-dated documents count as dated, with "its file is dated" in the body.

### `edu-lodging-fee-superior`: **can be VERIFIED** (after m2, a notes fix, and the rule 80 reads)
- **Title** ($4 per room per night; stays of less than 30 days; sales tax): the guidelines (2019), the fee schedule ("FINAL 2026 03/09/26") and O-11 6-9-70 ("All applicable taxes for short-term rentals shall be timely collected and remitted"). Holds.
- **The fee, its inclusion list, whole house as one unit, each 24-hour period as one sale:** guidelines "WHO MUST FILE" and item 1. Quotes exact. Holds.
- **STR page statements** (3.775% "of the taxable receipts", $4/night, 18% and 1.5%, "you must pay sales tax and lodging fees for all STRs, including Standard and Festival STRs"): attributed. The 18% also rests on the guidelines ("Interest at 18% per year (1.5% per month) shall accrue on any unpaid balance"); 3.775% and the 15th also on the file-dated flyer. Holds.
- **Tax page statements** (9.11% with its parts; "is collected by the State of Colorado and distributed to the Town"): attributed; no rule depends on them alone (the course sends the town question to the town and the state question to the Department of Revenue). Holds.
- **When to pay:** monthly by the 15th (guidelines "WHEN YOU MUST FILE"; flyer); quarterly (page, attributed); the Saturday/Sunday rule (guidelines and page); three years and audit (guidelines item 5). Holds.
- **Platforms:** the page's remittance list ("Through an STR platform"), "Platform remittance must be accounted for on this form and supported with documentation", and its quoted note. Attributed; the course (written confirmation from the platform; pay what it doesn't) holds however it is read. Holds.
- **Renewal proof of taxes:** page, "Proof of Tax & Fee Remittance for previous year". Attributed. Holds.
- **Course:** "Rentals of 30 consecutive days or more aren't charged the lodging fee" rests on the guidelines; the rest is course and pointers. No penalty paragraph, so 1-3-20 and the canvass don't reach this row. Holds.
- **Residual risk:** 4-1-90 unread (o4); the STR taxes report and lodging fee form answered 503 (LEAD lines).

### `edu-utility-billing-superior`: **can be VERIFIED** (after m1 and the rule 80 reads)
- **Title** (charges billed to the property; the owner pays what a tenant doesn't): rule 1.8, "For billing purposes, including ultimate payment responsibilities, the property owner is the Customer", and 6.16's consolidated billing of "landscape maintenance, trash and recycling, storm drainage, water and sewer" fees; the FAQ quotes are attributed. 1.8's separate "Owner" definition (fee title holder, or a lessee with the right to develop) doesn't make a residential tenant the Customer. Holds.
- **Systems under the district's rules:** 1.1 and 1.2 (a metropolitan district under article 1 of title 32; "the comprehensive regulations governing the operations and functions of the District"). Holds.
- **FAQ quotes and the transfer form; the page's final reading, one day's notice, no same-day transfers:** attributed, quotes exact ("A final meter reading is necessary to transfer water services"; "Minimum one day advance notice required. No transfers will be processed same day."). The course ("at least one business day before") meets it. Holds.
- **Due dates and collections:** FAQ, attributed ("dates all monthly statements on the 11th of every month, due on the 5th of the following month"; "Collections on any unpaid balance begin 20 days after the due date"). Holds.
- **Shut-off:** 6.14 (over three calendar days past due, "shall have the right to assess ... a past due charge"); 7.2 read whole: over twenty calendar days, notice mailed to the Customer with items a. to f., ten calendar days "from the date of the notice", a hearing under Section 8, the door hanger "at the Customer's residence" only if neither payment nor "a request for a hearing and made the appropriate deposit" arrived, two business days, disconnection unless payment or "a request for a hearing with the accompanying deposit" arrives, re-connect fee and all charges first; 7.4 emergency with subsequent notice; 7.5. Section 8.3 confirms the hearing deposit is set in the Town's Rates & Fees (A-6 lists a $100.00 Formal Hearing Fee "plus engineer and attorney's fees"; the row doesn't state an amount, which is fine). Holds.
- **Fees:** A-6, "Revised/Current – March 11, 2026": late $5.00, re-connection $30.00, transfer $15.00, returned check/EFT $25.00, lien processing $50.00, foreclosure $2,000.00. Holds after m1.
- **Liens:** 32-1-1001(1)(j)(I) read whole: "Until paid, all fees, rates, tolls, penalties, or charges constitute a perpetual lien on and against the property served, and, except as provided in subsection (1)(j)(I.5) ..., any such lien may be foreclosed in the same manner as ... mechanics' liens." (I.5) is about covenant-enforcement liens and doesn't reach these charges (round 1 o1). 6.15: foreclosure fee "included in the amount then being foreclosed", and payment of it and all other fees "a precondition to the resumption of service". Holds.
- **Trash areas and prices:** Utility Billing page and Garbage page, attributed ("The Town also does not provide service to residents in apartment complexes"; Rock Creek, Saddlebrooke and the Summit through the Rock Creek HOA); cart prices match both the Garbage page and the fee schedule ($19.85, $31.85, $43.85). Holds.
- **Landscape fee and no opt-out:** see round 2's edits above; "as a matter of policy, do not allow individual residents to opt-out of specific fees ... This includes not allowing vacation or seasonal 'holds'". Attributed. Holds.
- **Course:** the Montrose sentences (VERIFIED wording); 38-12-103(1)(b) read whole: "a landlord has actual cause to retain reasonable amounts from the security deposit only for: (I) Nonpayment of rent; (II) Nonpayment of utility charges; (III) Nonpayment of other lawful charges listed in the lease; or (IV) ...". The row's "so say in the lease which town charges the tenant pays" keeps the landscape fee (perhaps not a "utility charge") under (III). "Ask the tenant to tell you at once about a door hanger" fits 7.2's "at the Customer's residence". Holds.
- **Residual risk:** chapter 4, Article IV (landscape fee) and 6-5-70 unread (LEAD); the transfer fee's payer (o2).

## Spot-check: five high-stakes rules, quoted against source
1. **Owner pays** (utility): SMD No. 1 Rules 1.8, "Revision July 17, 2020": "Customer shall mean any Person authorized to use the Systems ... For billing purposes, including ultimate payment responsibilities, the property owner is the Customer." Row quotes the second sentence exactly. **Matches.**
2. **Shut-off steps** (utility): Rule 7.2: "If the District has not received payment of the outstanding obligation from the Customer or if the Customer has not requested a hearing and made the appropriate deposit therefore with the District within ten (10) calendar days of the date of the notice, the District shall post, at the Customer's residence, a doorhanger stating that the Customer has two (2) additional business days ... If payment of the outstanding obligation or a request for a hearing with the accompanying deposit is not received by the District within two (2) business days from the date the doorhanger is posted, the Manager shall disconnect". Row's sequence keeps every step. **Matches.**
3. **Perpetual lien** (utility): C.R.S. 32-1-1001(1)(j)(I), quoted above. Row: "Until paid, a metropolitan district's fees and charges are a perpetual lien on the property served, which may be foreclosed like a mechanics' lien". **Matches.**
4. **The lodging fee** (lodging): Guidelines: "there is a lodging fee on every person and business that furnishes a lodging room or other accommodations within the Town of Superior for less than thirty (30) consecutive days. The lodging fee currently assessed is $4.00 per night per occupied room." Fee schedule: "Lodging $4.00/room/night". Guidelines: "Reports are to be filed monthly ... due, along with full payment, on the 15th day of the month following the month in which the fee is collected." **Matches.**
5. **Standard STR residence** (STR): O-11 6-9-30(b)(2): "An affidavit, signed by the owner, under penalty of perjury, certifying that the short-term rental is in habitable condition, that the owner's principal place of residence is in the Town, ..."; 6-9-20: "Principal place of residence means the home or place in which one's habitation is fixed and to which one has a present intention of returning after a departure or absence therefrom", with 31-10-201(3)'s criteria. Row: "so a second home in Superior isn't enough". **Matches.**

## The other five: lighter pass, and what the code read (needs-taylor item 61) must confirm
No new finding. Round 2's edits to the STR and wildfire rows hold (above); the habitability paragraph, the ADU state paragraph (29-35-403(2)(b)(I), including the simultaneous-construction exception the town's vacant-lot proviso mirrors) and the snow course read right.

**The penalty paragraph can close on what is read:** charter 6.07 ("Penalties for the violation of Town ordinances shall be established by ordinance"), 7.02(1) ("The Municipal Court shall be a qualified Municipal Court of record"), 14.01 (effective "immediately upon certification of the election"); the Home Rule Information page ("Home Rule Charter adopted Dec. 10, 2024", attributed); the dated December 8, 2026 post ("Superior's seven-member Town Council", proof the charter is in operation under 14.02); the file-dated advisement ($2,650; $2,650 and/or 180 days; the Camp limit); and 13-10-103 and 13-10-113(1), (1.5) read whole ((1) isn't in 103's list a home rule charter can't supersede; (1.5) is). It never quotes 1-3-20, so 1-3-20 doesn't hold it. Residual risk only: the posted charter is the "final-dr" file (PDF created May 6, 2024), and the canvass answered 503; the advisement's jail term independently fits a court of record.

| Row | What the code read must confirm |
|---|---|
| `edu-short-term-rental-superior` | Ordinance No. 7, Series 2026: the festival license, the non-resident operator, 29 days per festival or per home per year, and whether it amended 6-9-30(b)(2) (residence affidavit) or 6-9-50(d) (multiple STRs); chapter 6, Article X as codified (the 6-9 vs 6-10 numbering; any later change to fees, standards or 6-9-90's fines); the standard and festival affidavits (503). 1-3-20 only if the row is to state the code's own penalties. |
| `edu-property-maintenance-code-superior` | Chapter 18: the adoption of the 2024 IPMC, its adopting ordinance and date, and the town's amendments. |
| `edu-sidewalk-snow-superior` | The chapter 10 sidewalk section: whom it names (owner, occupant, resident), the 24-hour timing, and any town clearing and charge-back. |
| `edu-accessory-dwelling-superior` | 16-6-160 and the ordinance that enacted it: number, size, standards, parking, the owner-residence clause with its vacant-lot proviso, and the utilities clause, against the ADU page. |
| `edu-wildfire-code-superior` | Ordinance No. 1, Series 2026 (503): adoption date, local amendments, and whether the classes, lists and scope match the page; fence permit rules (round 2 o5) are a lead there. |

Not in item 61's list but not blocking: chapter 4, Article IV (landscape fee) and the state's rate lookup for the Jefferson County part. Item 61's "Depends on it" line can now read that the lodging and utility rows closed without the code (round 2 o4).

## Rule 80: passages for Claude Code to read after applying
- **Utility body (m1):** the new fees sentence, against `txt/files__assets__town__v__1__finance__images__2026-smd1-appendix-a-rates-and-fees-final.txt` lines 270-297 (A-6: "Foreclosure Fee $2,000.00 (plus engineer and attorney's fees)"; "Transfer Fee $15.00 (To be paid by previous occupant)") and `txt/files__assets__town__v__1__finance__images__smd1-rules-and-regulations.txt` lines 1983-1991 (6.14, "all legal, court and other costs necessary to or incidental to the collection of said account").
- **Utility notes and its two citation lines** (Appendix A; Rules and Regulations): the round 3 notes.
- **Lodging notes (m2):** "(PDF created June 17, 2026; no date printed)", against `pdfinfo` on the raw flyer (`raw/files__assets__town__v__1__planning-amp-building__documents__brochure-short-term-rental-regulations__28791.gz`, a gzipped PDF).
- **All 7 rows:** the "Check round 3" notes sentence.

## Apply script
`/tmp/claude-1000/s/073765674145/scratchpad/su3/tools/apply-superior-r3.py` (SHA-256 bfef72bbb28399c5d0ad84ec2e624cda2f58034c13ab32cf6a078ca972b8c98d)

```
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/su3/tools/apply-superior-r3.py --dry-run
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/su3/tools/apply-superior-r3.py
```

- **Options:** `--dry-run`; `--root DIR` (a folder holding `lease-clause-library/local/`; the default is the live repo, `--root` only for a scratch tree). Any other argument, or a bare `--root`, is refused.
- **Edits:** `local-clauses-CO.csv` (LF): 9 field edits in 7 rows, by id (1 bodyText, the utility row; 8 notes). `citations-local-CO.csv` (CRLF): 2 notes edits on 2 utility lines, found by clause_id plus citation text. Never title, status or last_checked.
- **It refuses, writing nothing, if:** a row or line isn't found exactly once; an old text isn't found exactly once in its field; the round 3 note is already present; an edited record doesn't round-trip byte for byte before editing; a file changed during the run. Only the edited records are rewritten; every other byte stays.
- **Tested** on a scratch copy of the two CSVs (places, topics and subjects symlinked read-only, `check-local.py` copied):
  - dry run, then a real run: 9 field edits, 2 citation edits;
  - `check-local: OK`;
  - a field diff shows only the 7 `-superior` rows changed (utility: bodyText and notes; the rest: notes) and 2 utility citation lines (notes); 853 and 4,006 records, unchanged in number; still 20 and 10 fields;
  - line endings kept: clauses 8,279 LF lines, no CR; citations 4,006 CRLF lines;
  - quote check 43 of 43 after the fixes;
  - a second run refuses (old text found 0 times) and writes nothing; `--bogus` and a bare `--root` are refused;
  - a dry run against the live files passes (live SHA-256 prefixes: clauses adcdaced4e8a3588, citations aa506bcfa8d64bb4).
  - The scratch tree was deleted; tools are kept.
