# Independent check, round 3: crt-co-adams-money-mediation-2020 (2026-12-05)

Checker: a fresh agent that did not draft the row and did not do rounds 1 or 2. Row: `staging/court-adams-money.csv` (1 row, NEEDS_REVIEW), with the round 1 and round 2 edits applied. This is the final round (SOP rule 80). Nothing was fetched, and everything was read from disk.

Read:
- the row;
- `check-adams-money-2026-12-05-r1.md` and `-r2.md`;
- `docs/court-research.md`;
- the decision log sections "Search-redo changes: independent check applied", "Adams money mediation row: round 1 applied" and "Adams money mediation row: round 2 applied";
- the 11 VERIFIED crt-co-adams-* rows, plus crt-co-mediation-affidavit and crt-co-4jd-mediation-office-fees;
- `search-redo/txt/doc-broomfield-media-7297-mandatory-mediation-money.txt` (whole);
- `search-redo/doc-county-court-civil-page.html` (tags stripped; the title is "County Court - Civil", and the media/7297 link sits under "Mandatory Mediation Order: Civil Monetary Cases, issued on January 25, 2021");
- C.R.S. 13-22-301 to -313 in the official 2026 title 13 text, with ANNOTATION blocks and page headers cut.

**Machine check** (`chk.py` in the scratchpad `chk-adams-money-r3/`, run with `python3 -I`). The quote was split on `[...]`, NFKC applied, curly quotes and dashes folded, and whitespace collapsed.
- **Quote pieces:** 17 pieces, 0 missing. 12 are in the order, 1 is on the page and 4 are in the statute. The round 2 piece from 13-22-305(3) is found verbatim, across its line break.
- **Annotation cut:** the raw extract holds "Oral agreement not enforceable" and "Pearson" (4 hits). Neither is in the text after the cut.
- **Near misses:** 22 planted near misses were all caught. Six of them target the new 305(3) piece:
  - "order of the chief justice" and "rule of the supreme court";
  - "section 13-22-311" in place of 13-22-313;
  - the piece with "or ancillary forms ... 13-22-313" dropped;
  - "Each party that uses";
  - "may pay a fee".

  The other 16:
  - "Any fee shall be waived";
  - a three-hour minimum and $50;
  - 30 days and 90 days;
  - the corrected "Plaintiff shall file" and "with plaintiff";
  - "denied the right to proceed in court because of" (the words "in the action filed" dropped);
  - ten days for the objection, "may not refer" and "regardless of any prior participation";
  - JDF 76, "Andersen", June 29 and January 12, 2021;
  - "Parties split the cost of mediation."
- **Controls:** four true sentences that the row doesn't quote were all found: 305(3)'s fee-level and waiver sentences, 311(1)'s equitable-relief sentence, and the page label.
- **Check script:** `scripts/legal-tracker/check-court-research.py CO` returns OK (151 courts, 726 rule rows, staging included).

**Pointers:** crt-co-mediation-affidavit and crt-co-adams-sc-no-local-info exist in `court-rules-CO.csv` and are VERIFIED. 13-22-305(3), 311(1) and 311(4) exist in the 2026 text. The rule never sends the landlord to the clerk.

## FINDINGS

### crt-co-adams-money-mediation-2020: OK

**Round 2's 13-22-305(3) sentence: exact and safe**
- **The statute:** "Each party who uses the mediation services or ancillary forms of alternative dispute resolution in section 13-22-313 of the office of dispute resolution shall pay a fee as prescribed by order of the supreme court."
- **The row:** "The Office of Dispute Resolution's own fees are set by order of the Colorado Supreme Court (C.R.S. 13-22-305(3))". This is no wider than the statute: it speaks only of ODR's fees, not a private mediator's. The order itself puts private mediators' rates outside the court's control ("at the rate required by the mediator ... of which the court has no control over").
- **"So the order's 2020 rate may no longer be current":** this is a hedge, not a claim that the fee changed. The VERIFIED crt-co-4jd-mediation-office-fees row (Rev. 08/2025) shows another district's office charging $100 per party for county civil, so the hedge is warranted.
- **The quote piece and citation:** the quote piece is verbatim and the citation lists 305(3).
- **What the row leaves out:** 305(3)'s "Any fee may be waived at the discretion of the director" isn't stated. Leaving it out makes nothing in the row wrong, and the row already points a party who can't pay to JDF 211. No change needed.

**The course's "($120 ...; ODR's current fee may differ)": safe**
- $60 per party per hour with a two-hour minimum is $120 per party (recomputed).
- The course labels it "the order's 2020 rate" and "at least", and it applies only to the ODR path.
- If the true fee is higher or lower, the landlord is told it may differ. No reading leads to a missed step.

**"Keep to the order's deadlines until the court rules on it": safe under every reading**
- 13-22-311(1) says "the court may exempt from referral any case in which a party files ... within five days of a referral order, a motion objecting to mediation". An exemption is the court's call, so filing the motion alone doesn't excuse compliance.
- **If the court grants the motion:** a landlord who kept to the deadlines has only done the contact, the booking and the status report early. Nothing is lost at law.
- **If the court denies it:** the landlord hasn't missed the 35-day booking or the five-day status report.
- "The order's" could mean the 2020 order or a referral order in the case. Both readings lead to the same safe conduct, and the row ends with "Follow the court's orders in your case, which control". So a court that stays the deadlines pending its ruling is followed.
- "At once, within five days of any order in your case" covers both cases: a case-specific referral order (five days) and no such order (the 2020 order's five days long passed; move promptly).
- The example is stated at the statute's width: "the costs of mediation would be higher than the requested relief and previous attempts to resolve the issues were not successful" becomes "its cost would exceed what you are suing for and earlier attempts to settle failed".

**The rest of the row, read whole**
- **The order's steps all match the file:** contact after the answer; a private mediator, else ODR; $60 per party per hour with a two-hour minimum; JDF 211; 35 and 75 days; the cost split; the five-day status report; JDF 75 and JDF 106 within five days of the session; the Notice of Completion and hearing request within five days, then trial. Defaults:
  - the non-cooperation default reaches the defendant only;
  - for a no-show, the appearing party must file a Notice and Motion for Default, with costs including the mediation's;
  - either side's failure to appear "may well" bring a default.
- **13-22-311(1):** the abuse bar ("at any time and regardless of prior participation") and the five-day motion with the full compelling-reasons example are stated at their width. The section's last sentence (it doesn't apply where injunctive or similar equitable relief is the only remedy sought) doesn't reach a money claim, so leaving it out is correct.
- **13-22-311(4):** "can't cost a party the right to proceed in court" is stated at its width. The course's no-show default motion is only a request, so under a reading where a no-show caused by non-payment can't support a default, the court decides it. That is not unsafe.
- **Abuse course:** "don't press mediation or ask for a default over it; ask the court to set the case for a hearing" only gives up a remedy and puts the point to the court. It is safe whether or not a standing district order is a 311 referral, which the row rightly leaves to the courts.
- **Scope:**
  - Evictions are excluded (quoted).
  - Whether the order reaches small claims isn't stated, and small claims are pointed to crt-co-adams-sc-no-local-info, which agrees.
  - Whether the order is still followed isn't published.
  - The eviction pre-filing mediation pointer says "where the statute requires it", which matches crt-co-mediation-affidavit's benefit-recipient conditions and exemptions.
- **Fields:** effective_date 2020-05-29 matches "Issued May 29, 2020" and "SO ORDERED this 29th day of May, 2020". Topic, layer and court follow the VERIFIED district-order precedents.
- **Quotes and citations:** every statement has a quote and a citation. The one exception is the absence statement about the published order listings, which, as in crt-co-adams-sc-no-local-info, has no text to quote.
- **Wording:** `rule` has no research-process text. "Measured against the statute" and "17th JD" are used in many VERIFIED rows (69 and 191 rows). "ODR" is spelled out before use. The order's misspellings are kept in the quote and listed in the notes.

**Fixes:** none. The row can be set VERIFIED and merged.

**Not this row (decision log):** the "Adams money mediation row: round 2 applied" section labels round 2's second fix "**Abuse objection:** while it is pending, keep to the order's deadlines." The fix was to the compelling-reasons objection under 13-22-311(1)'s five-day motion, not the abuse claim. The course gives no deadline instruction for an abuse claim, and should not. A suggested relabel is "**Objection motion:**". This report doesn't edit the log.

**Leads carried:** round 1's lead on crt-co-adams-sc-no-local-info ("linked only from") stands. The decision log's Broomfield money-case lead stands.

## Spot-check
1. **C.R.S. 13-22-305(3)** (official 2026 text). Each party that uses ODR's mediation services or ancillary ADR "shall pay a fee as prescribed by order of the supreme court". Fees are set to cover the program's reasonable and necessary expenses, any fee may be waived by the director, and fees go to the dispute resolution fund. The row's sentence and its course hedge match. The order's $60 is the chief judge's 2020 statement of the rate, not a rate the chief judge sets.
2. **C.R.S. 13-22-311(1) and (4)** (official 2026 text; amended by HB 21-1228, effective June 22, 2021, which is after the order's date).
   - **The abuse bar:** "shall not refer ... where one of the parties claims that the party has been the victim of physical or psychological abuse by the other party, at any time and regardless of prior participation, and states that the party is thereby unwilling". The row matches.
   - **The motion:** "may exempt ... within five days of a referral order". This supports the course's "keep to the deadlines until the court rules".
   - **(4):** "In no event shall a party be denied the right to proceed in court in the action filed because of failure to pay the mediator." The row matches.
3. **The 2020 order** (media/7297, whole text). Matches on the 35-day scheduling and 75-day completion, the five-day status report "Within five (5) days of scheduling of mediation", and the five-day JDF 75 and JDF 106 filing "within five (5) days of the mediation session". The Notice of Completion is due "within five (5) days of the completion of mediation", and the course's "within five days after the session" is never later than that. The rate is "$60 per party/per hour, with a minimum of two (2) hours". The default for non-cooperation reaches only the defendant.

Totals: 1 row; 1 OK, 0 MINOR, 0 SERIOUS; 0 field edits. Round 2 added no error. A decision-log label is noted above, outside the row.
