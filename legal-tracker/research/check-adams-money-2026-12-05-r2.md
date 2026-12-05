# Independent check, round 2: crt-co-adams-money-mediation-2020 (2026-12-05)

Checker: a fresh agent that did not draft the row or do round 1. Row: `staging/court-adams-money.csv` (1 row, NEEDS_REVIEW), with round 1's 15 edits applied. Nothing fetched; read from disk only.

Read: the row; `check-adams-money-2026-12-05-r1.md`; `docs/court-research.md`; decision log "Search-redo changes: independent check applied" and "Adams money mediation row: round 1 applied"; the VERIFIED crt-co-adams-* rows, crt-co-weld-ao-13-06-county-civil-efile (layer and effective-date precedent), crt-co-boulder-civil-adr and crt-co-4jd-mediation-office-fees; `search-redo/txt/doc-broomfield-media-7297-mandatory-mediation-money.txt` (whole); `search-redo/doc-county-court-civil-page.html` (tags stripped); C.R.S. 13-22-301 to -313 in the official 2026 title 13 text, ANNOTATION blocks and page headers cut.

**Machine check** (`chk.py`, `apply.py` in the scratchpad `chk-adams-money-r2/`, run with `python3 -I`): the quote split on `[...]`, NFKC, curly quotes and dashes folded, whitespace collapsed. 16 pieces, 0 missing (12 in the order, 1 on the page, 3 in 13-22-311). The annotation-only phrase "Oral agreement not enforceable" is absent after the cut. 22 planted near misses were all caught, among them: lowercase "plaintiff shall contact", $50, three hours, 30 days, 90 days, ten days for the status report, the corrected "shall file", "place of the mediation", "default judgment against the", "with plaintiff", June 29, "including Forcible", ten days for the objection, "may not refer", "failure to pay the court", JDF 76, "Andersen", JDF206, January 12, 2021, "regardless of any prior participation", "award costs including attorney fees", "Documented failure by either party". The fixes below were applied to a scratch copy: each old text occurs exactly once in its field, and the edited quote has 17 pieces, 0 missing (the new piece found in the statute).

**Pointers:** crt-co-mediation-affidavit and crt-co-adams-sc-no-local-info exist in `court-rules-CO.csv`. The rule never sends the landlord to the clerk.

## FINDINGS

### crt-co-adams-money-mediation-2020: MINOR (the $120 figure reads as a current cost though ODR's fees are set by Supreme Court order; the objection step doesn't say to keep to the order's deadlines while the motion is pending)

**Round 1's changes, checked against the text (no error added)**
- **Default, defendant only:** the order: "Documented failure by defendant to cooperate with plainiff in arranging mediation may result in the court entering default judgment against defendant for the relief requested in the plaintiff's complaint." The row's "a defendant's documented failure to cooperate ... may bring a default judgment against the defendant for what the complaint asks" matches. The no-show paragraph ("must notify the court via Notice and Motion for Default who may then enter judgment on behalf of the complying party and award costs including the cost of mediation") and "Failure of either side to appear ... may well result in ... default judgment" are stated at their own width. The course's "keep a record if the tenant won't help arrange it" fits "Documented failure".
- **35 days and the five-day filings:** "scheduled ... within 35 days of the filing of the answer" keeps the order's ambiguity in the statement; the course takes the safer reading (a session date no later than day 35). The status report is "Within five (5) days of scheduling"; the course says within five days of booking. The order runs the success filings from "the mediation session" and the failure filings from "the completion of mediation"; the course runs both from the session, which is never later. Safe.
- **Abuse bar and five-day objection:** both match 13-22-311(1), including "at any time and regardless of prior participation" and the full compelling-reasons example. The abuse bar binds "the court"; the course (don't press mediation or seek a default over it; ask for a hearing) only gives up a remedy and puts the point before the court, so it is safe whether or not the standing order counts as a referral (left to the courts).
- **(4) on payment:** "In no event shall a party be denied the right to proceed in court in the action filed because of failure to pay the mediator." The row's "failing to pay the mediator can't cost a party the right to proceed in court, whatever the order's cost split and default warnings say" is no wider: it limits the order only where non-payment is the cause.
- **$120:** $60 per party per hour times the two-hour minimum is $120 per party; recomputed, correct to the order. See finding 1 on whether it is current.
- **effective_date 2020-05-29:** the order reads "Issued May 29, 2020" and "SO ORDERED this 29th day of May, 2020"; the VERIFIED district orders (Weld AO 13-06, 2019-11-12; Boulder, 2012-12-11) use the order's own date. The page's January 25, 2021 label is recorded in the rule and notes. Correct.

**What else checks out**
- Topic `money-claim-court`, layer `district`, court "Adams County Court", and source URL media/7297 follow the precedents.
- Scope: Evictions are excluded, and the row says the order doesn't say whether it reaches small claims. The row also says whether the order is still followed isn't published. All three are correct.
- Private mediator or ODR, JDF 211, cost split, JDF 75/JDF 106, the Notice of Completion and the trial setting all match the order.
- No research-process text in `rule`. The order's misspellings are kept in the quote and listed in the notes.

**Minor findings**
1. **The $120 figure can read as today's cost.** The course says "(at the order's rate, at least $120 for your share)". ODR's fees are not the chief judge's to set. C.R.S. 13-22-305(3): "Each party who uses the mediation services ... of the office of dispute resolution shall pay a fee as prescribed by order of the supreme court". The director may also waive any fee. The 2020 rate may not be current. The VERIFIED crt-co-4jd-mediation-office-fees row (Rev. 08/2025) shows another district's office charging $100 per party for county court civil, with a two-hour minimum. Overstating the cost doesn't make the course unsafe, but the statement should be no wider than its text. Fix: name the rate as the order's 2020 rate, add the 305(3) sentence to `rule` and the quote, and cite it.
2. **The objection step can be read as pausing the order.** 13-22-311(1) says the court "may exempt". A motion doesn't excuse compliance until the court grants it. Under the reading where the motion is denied, a landlord who stopped after filing it would miss the 35-day booking and the status report. Fix: add "and keep to the order's deadlines until the court rules on it."

**Fixes**

In `rule`, replace:
> (C.R.S. 13-22-311(1), (4)). Where they differ,
with:
> (C.R.S. 13-22-311(1), (4)). The Office of Dispute Resolution's own fees are set by order of the Colorado Supreme Court (C.R.S. 13-22-305(3)), so the order's 2020 rate may no longer be current. Where they differ,

In `rule`, replace:
> (at the order's rate, at least $120 for your share)
with:
> (at the order's 2020 rate, at least $120 for your share; ODR's current fee may differ)

In `rule`, replace:
> within five days of any order in your case sending it to mediation.
with:
> within five days of any order in your case sending it to mediation, and keep to the order's deadlines until the court rules on it.

In `quote`, replace:
> because of failure to pay the mediator.
with:
> because of failure to pay the mediator. [...] Each party who uses the mediation services or ancillary forms of alternative dispute resolution in section 13-22-313 of the office of dispute resolution shall pay a fee as prescribed by order of the supreme court.

In `citation`, replace:
> C.R.S. 13-22-311(1), (4)
with:
> C.R.S. 13-22-305(3), 13-22-311(1), (4)

In `notes`, replace:
> C.R.S. 13-22-311 read 2026-12-05
with:
> C.R.S. 13-22-305(3) and 13-22-311 read 2026-12-05

**Lead (not this row):** the round 1 lead on crt-co-adams-sc-no-local-info ("linked only from") stands.

## Spot-check
1. **C.R.S. 13-22-311(1)** (official 2026 text, annotations cut). The row matches on the abuse bar ("at any time and regardless of prior participation"), the five-day motion and the compelling-reasons example. The section's last sentence (no application where injunctive or similar equitable relief is the only remedy) doesn't reach a money claim.
2. **C.R.S. 13-22-311(4) and 13-22-305(3).** (4) is stated at its width. 305(3) sets ODR fees "as prescribed by order of the supreme court", and "Any fee may be waived at the discretion of the director." This is the basis for finding 1.
3. **The 2020 order** (media/7297, whole text). The row matches: the defendant-only non-cooperation default, the no-show Notice and Motion for Default with costs, the 35, 75 and five-day periods, "$60 per party/per hour, with a minimum of two (2) hours", "Parties split cost of mediation.", and the date.

Totals: 1 row; 0 OK, 1 MINOR, 0 SERIOUS; 6 field edits (6 replacements). Round 1 added no error.
