# Independent check, round 1: crt-co-adams-money-mediation-2020 (2026-12-05)

Checker: a fresh agent that did not draft the row. Row: `staging/court-adams-money.csv` (1 row, NEEDS_REVIEW). Nothing fetched; read from disk only.

Read: the row; `docs/court-research.md`; decision log "Site search evidence void", "Targeted fix: site searches redone", "Search-redo changes: independent check applied" and the Adams sections (unit 2, rounds 1-3); the VERIFIED crt-co-adams-* and crt-co-17jd-* rows; `search-redo/txt/doc-broomfield-media-7297-mandatory-mediation-money.txt` (re-extracted from the saved PDF with `pdftotext -layout`: identical; PDF created May 29, 2020); `search-redo/doc-county-court-civil-page.html` (title "County Court - Civil", Broomfield Division 1, links media/7295-7300); `search-redo/txt/doc-broomfield-county-cmo-2021-01-12.txt` and `doc-broomfield-media-7296-money-advisement.txt` (context only); C.R.S. 13-22-301 to -313 in the official 2026 title 13 text, ANNOTATION blocks cut.

**Machine check** (`chk.py`, `apply.py` in the scratchpad `chk-adams-money-r1/`): the quote split on `[...]`, whitespace collapsed, curly quotes and dashes folded, NFKC, line-break hyphens joined; statutes with ANNOTATION blocks and page headers cut. 16 pieces, 0 missing (12 in the order, 1 on the page, 3 in 13-22-311). The order's own misspellings in the quote ("shall filed", "medication", "again the non-appearing") match the file. 18 planted near misses were all caught: lowercase "plaintiff shall contact", $50 per hour, a three-hour minimum, 30 days, 90 days, ten days for the status report, the corrected "Plaintiff shall file" and "place of the mediation" (both in the 2021 Broomfield CMO, not in this order), "default judgment against the non-appearing party", June 29, January 12, 2021, "including" FED cases, ten days for the objection, "may not refer", "failure to pay the court", JDF 76, "Andersen", JDF206. An annotation-only phrase (13-22-308's "Oral agreement not enforceable") is in the raw title file and absent after the cut. The fixes below were applied to a scratch copy: every old text occurs exactly once in its field, and the edited quote still has 0 missing pieces.

**Pointers:** crt-co-mediation-affidavit and crt-co-adams-sc-no-local-info (added by a fix) exist in `court-rules-CO.csv`.

## FINDINGS

### crt-co-adams-money-mediation-2020: MINOR (default sentence wider than the order; statute example missing its second half; "controls over the cost split" wider than 13-22-311(4); course left the order's own steps conditional on a case paper)

**What checks out**
- **Topic, layer, court:** `money-claim-court` fits (as crt-co-boulder-civil-adr and crt-co-4jd-mediation-office-fees). Layer `district` with court "Adams County Court" follows the VERIFIED crt-co-weld-ao-13-06-county-civil-efile: a district order that governs one county court only. Adams County Court is in the queue.
- **Scope:** the row says evictions are excluded ("excluding Forcible Entry & Detainer cases") and that the order doesn't say whether it reaches small claims; both are correct to the text.
- **Referral, (1):** the statute lets a court "in its discretion, refer any case"; the row leaves whether a standing district-wide order is such a referral to the courts. Sound.
- **Order steps:** contact after the answer, private mediator or ODR, $60 per party per hour with a two-hour minimum, JDF 211, 35 and 75 days, cost split, five-day status report, JDF 75 and JDF 106 within five days, Notice of Completion and hearing request within five days, trial set: each matches the order. "The session is scheduled within 35 days" keeps the order's own ambiguity (book within 35 days, or hold within 35 days); the fixed course takes the safer reading (a session date no later than day 35).
- **Still in force:** the Adams unit's saved listings (topics 9 and 15, unfiltered) show no orders, so "whether it is still followed isn't published" is right.
- **No clerk:** the row never sends the landlord to the clerk.

**Minor findings**
1. **Default sentence too wide.** "A party who doesn't cooperate or appear may face a default judgment" has the order punishing either side's non-cooperation. The order punishes only the defendant's documented failure to cooperate. For non-appearance, either side "may well" face a default, and the appearing party "must notify the court via Notice and Motion for Default", with costs including the mediation's. Neither of those passages was quoted, so both are added to the quote.
2. **Statute example cut in half.** 13-22-311(1)'s example of a compelling reason is that the costs of mediation "would be higher than the requested relief and previous attempts to resolve the issues were not successful". The row gave only the first half, and the sentence wasn't quoted. The row also left out "at any time and regardless of prior participation" from the abuse bar, although that text was quoted.
3. **"The statute controls over the order's cost split" is wider than (4).** Splitting the cost doesn't conflict with the statute. What controls is: (1)'s abuse bar, which the order leaves out, and (4)'s rule that not paying the mediator can't cost a party the right to proceed in court.
4. **The course was conditional where the order isn't.** The order mandates mediation in every Adams County Court civil money case after an answer. The course said "if the court's papers in your case order mediation". Under the reading that the 2020 order is in force with no separate case order, a landlord following that course would miss the 35-day booking and the five-day status report.
   - The safe course under both readings: follow the order unless the case papers say otherwise.
   - The course also lacked four things: the default motion for a no-show, the abuse bar (don't press mediation or seek a default over it), the five-day objection with its compelling-reasons test, and a cost figure.
5. **Process wording in `rule`:** "the saved 17th JD order listings" now reads "published". "Linked only from the Broomfield ... page" claims more than the pages read show. It now reads "linked from the Broomfield ... page and not from the Adams pages".
6. **Pre-filing mediation:** "an eviction's own pre-filing mediation is statewide" read as if every eviction has one. It now reads "where the statute requires it" (crt-co-mediation-affidavit's benefit-recipient cases and exceptions).
7. **Notes:**
   - The notes said 'plainiff' and 'medition' are kept in the quote. Neither was in it ('plainiff' is now, through finding 1).
   - The notes said the page's "Civil Monetary Cases" label doesn't match the file. It does match the title; only the January 25, 2021 date doesn't.
8. **Empty fields:** `effective_date` was blank and the citation lacked the page's URL. The order is dated, and the VERIFIED district orders fill this field.

**Fixes**

In `rule`, replace:
> linked only from the Broomfield 'County Court - Civil' page (labeled
with:
> linked from the Broomfield 'County Court - Civil' page and not from the Adams pages (labeled

In `rule`, replace:
> a party who doesn't cooperate or appear may face a default judgment.
with:
> a defendant's documented failure to cooperate in arranging mediation may bring a default judgment against the defendant for what the complaint asks; if one party doesn't appear for mediation, the appearing party must notify the court by a Notice and Motion for Default, and the court may enter judgment for that party and award costs, including the cost of mediation; and either side's failure to appear may well bring a default judgment.

In `rule`, replace:
> and the saved 17th JD order listings show no orders,
with:
> and the 17th JD's published order listings show no orders,

In `rule`, replace:
> victim of physical or psychological abuse by the other party and are unwilling to mediate,
with:
> victim of physical or psychological abuse by the other party, at any time and whatever their earlier participation, and are unwilling to mediate,

In `rule`, replace:
> (for example, mediation costing more than the relief sought)
with:
> (for example, that mediation would cost more than the relief sought and earlier attempts to settle failed)

In `rule`, replace:
> The statute controls over the order's cost split and default warnings;
with:
> Where they differ, the statute controls: an abuse claim bars a referral although the order lists no such exception, and failing to pay the mediator can't cost a party the right to proceed in court, whatever the order's cost split and default warnings say;

In `rule`, replace:
> an eviction's own pre-filing mediation is statewide (crt-co-mediation-affidavit).
with:
> an eviction's pre-filing mediation, where the statute requires it, is statewide (crt-co-mediation-affidavit).

In `rule`, replace:
> (not small claims): after the tenant answers, contact the tenant about scheduling mediation; if the court's papers in your case order mediation, take part as they direct, choosing a mediator together or using ODR, and file what the order asks within its deadlines; if mediation fails, ask for a hearing; and follow the court's orders in your case, which control.
with:
> (not small claims; crt-co-adams-sc-no-local-info): follow the 2020 order unless the court's papers in your case say otherwise. After the tenant answers, contact the tenant about scheduling mediation; agree on a private mediator or use ODR (at the order's rate, at least $120 for your share); book a session on a date no later than 35 days after the answer and finish mediation within 75 days of it; file the status report within five days of booking; and within five days after the session file the signed Stipulation (JDF 75) and Order Re: Stipulation (JDF 106), or the Notice of Completion of Mediation with a request for a hearing. If the tenant doesn't come to the mediation, notify the court by a Notice and Motion for Default; keep a record if the tenant won't help arrange it. If the tenant says you abused them and won't mediate, don't press mediation or ask for a default over it; ask the court to set the case for a hearing. To object to mediation (for example, its cost would exceed what you are suing for and earlier attempts to settle failed), file a motion showing compelling reasons at once, within five days of any order in your case sending it to mediation. Follow the court's orders in your case, which control.

In `quote`, replace:
> to discuss scheduling of mediation after an answer is filed. [...] If the parties
with:
> to discuss scheduling of mediation after an answer is filed. Documented failure by defendant to cooperate with plainiff in arranging mediation may result in the court entering default judgment against defendant for the relief requested in the plaintiff’s complaint. [...] If the parties

In `quote`, replace:
> so the court can set an appropriate non-appearance status review. [...]
with:
> so the court can set an appropriate non-appearance status review. If one party fails to appear for mediation, the appearing party must notify the court via Notice and Motion for Default who may then enter judgment on behalf of the complying party and award costs including the cost of mediation. [...]

In `quote`, replace:
> why mediation should not be ordered. [...]
with:
> why mediation should not be ordered. Compelling reasons may include, but are not limited to, that the costs of mediation would be higher than the requested relief and previous attempts to resolve the issues were not successful. [...]

In `citation`, replace:
> Broomfield County 'County Court - Civil' page;
with:
> Broomfield County 'County Court - Civil' page (coloradojudicial.gov/county-court-civil);

In `notes`, replace:
> The order's own spellings ('plainiff', 'medition', 'shall filed', 'medication', 'again the non-appearing') are kept in the quote.
with:
> The order's own spellings are kept in the quote ('plainiff', 'shall filed', 'medication', 'again the non-appearing'; 'medition' is in a sentence not quoted).

In `notes`, replace:
> The 'Civil Monetary Cases' and January 25, 2021 label on the Broomfield page doesn't match the file.
with:
> The Broomfield page's 'Civil Monetary Cases' matches the order's title, but its 'issued on January 25, 2021' doesn't match the file, which is dated May 29, 2020.

In `effective_date` (now blank), set:
> 2020-05-29

**Leads (not this row):**
- VERIFIED crt-co-adams-sc-no-local-info says "linked only from the Broomfield 'County Court - Civil' page". Its quote includes the page label "Mandatory Mediation Order: Civil Monetary Cases, issued on January 25, 2021:", but its notes name only `adams/adams-county.html` as saved.
  - A notes-only fix could name `search-redo/doc-county-court-civil-page.html` as the label's source.
  - "only" could become "and not from the Adams pages".
- The Broomfield money-case row lead stands. The 2021 CMO's paragraph 9 and the 7296 advisement ("a Mandatory Mediation Order will be mailed to you by the Court") show that Broomfield issues a case order. Whether Adams does is not published.

## Spot-check
1. **C.R.S. 13-22-311(1), abuse bar and five-day objection** (official 2026 text, annotations cut). The relevant passages:
   - "the court shall not refer the case ... where one of the parties claims that the party has been the victim of physical or psychological abuse by the other party, at any time and regardless of prior participation, and states that the party is thereby unwilling";
   - "may exempt from referral any case in which a party files with the court, within five days of a referral order, a motion objecting";
   - compelling reasons "may include, but are not limited to, that the costs of mediation would be higher than the requested relief and previous attempts to resolve the issues were not successful."

   The row matches once the abuse-bar and compelling-reasons fixes are made.
2. **C.R.S. 13-22-311(4):** "In no event shall a party be denied the right to proceed in court in the action filed because of failure to pay the mediator." This matches the row, including the narrower "Where they differ, the statute controls" fix.
3. **The 2020 order's scheduling and default paragraphs** (media/7297, re-extracted from the saved PDF):
   - the 35 and 75 days;
   - "Parties split cost of mediation.";
   - the status report "Within five (5) days of scheduling";
   - the defendant-only "Documented failure by defendant to cooperate";
   - the appearing party's "Notice and Motion for Default", with costs "including the cost of mediation";
   - "Failure of either side to appear ... may well result in ... default judgment again the non-appearing party."

   The row matches once the default-sentence and course fixes are made.

Totals: 1 row; 0 OK, 1 MINOR, 0 SERIOUS; 15 field edits (14 replacements, 1 set).
