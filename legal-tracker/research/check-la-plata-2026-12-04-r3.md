# Independent check, round 3 (last): La Plata County Court, Small Claims Division, 6th JD, La Plata County Sheriff

Staging file: `legal-tracker/research/staging/court-la-plata.csv` (16 rows, all NEEDS_REVIEW). I checked it on 2026-12-04 from disk only. I fetched nothing and edited nothing but this report. I didn't draft the rows or run rounds 1 or 2. I read every row fresh and in full, including `quote`, `citation` and `notes`, and didn't limit the check to the round 2 fixes.

**Counts: 16 checked. OK 12, MINOR 4, SERIOUS 0** (6 edits).

MINOR: `crt-co-6jd-ao-2021-15-county-dismissal`, `crt-co-la-plata-sheriff-notice-sheet`, `crt-co-la-plata-sheriff-writ-timing`, `crt-co-la-plata-sheriff-collection-fees`.

What I did:
- **Round 2's fixes.** I parsed all 22 fix blocks in `check-la-plata-2026-12-04-r2.md` with my own script and checked each "with" text against the current row and field. All 22 are in place word for word, and no "old" text remains. None added an error: the notice sheet's narrowed landlord line now leaves 13-40-107.5's three-day notice to terminate alone; the collection row's levy measurement matches 30-1-104(1)(a.5), (m), (r), (s), (dd) and (ff) as I read them; the small claims note's "Notice & Summons to Appear" line is in the fee transcript as quoted; the civil-service "Other lines ... include" no longer reads as complete.
- **Round 1's fixes** still hold (2005-8's undated form, 2021-24's exclusions, 30-1-105.5(2), the (e.5) and (j) periods, the orange-posting reading, (a.5)'s victim-survivor statement, (z)'s trigger and liability, 515(a)).
- **Quotes.** My own script: split on `[...]`, NFKC, curly quotes and dashes folded, whitespace collapsed; searched in `courts/la-plata/txt/`, `ocr/`, `chrome/`, `courts/douglas/txt/`, `rules/lexis/` and C.R.S. 2026 titles 13, 30 and 38. **All 166 pieces found verbatim.** Two planted negatives ("Release of Levy or Attachment | 30.00 | ASAP"; a "forty dollars" fragment) were both caught. No fix below adds a quote piece.
- **Related ids.** Every `crt-`, `co-` and `edu-` id in `rule` and `notes` exists in `court-rules-CO.csv` or the staging file (0 missing). Every "old" text below occurs exactly once in its row and field (machine-checked).
- **Sheriff transcripts.** I read all three in full (`chrome/sheriff-civil-fees.txt`, 50 lines; `sheriff-evictions.txt`; `sheriff-request-form.txt`) and took them as the source text, as the rows' notes now say. Every fee, serve time and sentence the rows use matches. The table's other lines (writ of attachment and of replevin at $75.00, writ of ne exeat, deed, interrogatories, criminal lines) aren't relied on by any row.
- **Higher law read for this round** (official 2026 C.R.S. on disk and the saved rules):
  - 13-40-104(1)(d), (d.5), (e), (e.5), (j), (4)(a); 13-40-106 (whole); 13-40-107.5 (whole); 13-40-108; 13-40-112; 13-40-113(4); 13-40-113.5; 13-40-116; 13-40-117; 13-40-118; 13-40-122(1)-(2.5);
  - 13-6-405 and 13-6-410;
  - 30-1-104 (whole, with (1.5) and (2)); 30-1-105.5; 30-1-106; 30-1-108; 30-1-109; 30-1-116;
  - C.R.C.P. 411(b), 511(b) (and 341, 312, 306, 507, 515 through the verified pieces);
  - the orders 2005-8 (fresh OCR, pages 1-3, with the CD form) and 2021-24 (OCR) in full.
- **Conflicts.** Each is sized no wider than the texts, and in each the statute or rule above controls; no lower layer switches off a higher one: remote (113.5(1)(a), (2), residential county court evictions only); 2005-8 against 13-6-410 (small claims appeals only); 2021-15 against 341(a)(1)'s two-dismissal rule; the fee-waiver e-filing bar (left for the courts); the sheriff's three-day demand and contents list; posting tied to money judgments and "five working days"; the writ sheet's omissions; "each attempted service" (stated as "may not mesh", with the reading that fits).
- **Notes on round 2's records.** Round 2 changed `rule`, `quote` or `citation` in two rows (notice sheet; collection fees), and neither row's notes record round 2. The decision log's round 2 entry says only that "the 8 rows changed in round 1 record it". As in Garfield round 3, I ask for a round 2 entry only where round 2 changed more than the notes.
- **Process words in `rule`.** None found; "Read by title only" and similar are in `notes`.

---

## FINDINGS

### crt-co-6jd-which-orders-govern: OK

The listing (three pages, 10, 10 and 1 items, 2005 to 2023), the three courthouse addresses, the orders with their own rows, and the orders that set nothing for a landlord's case match the saved pages and OCR. "No results found." is rightly called weak evidence.

### crt-co-6jd-ao-2005-8-recordings: OK

The order's paragraphs 1(a)-(c), 2 and 3 match the fresh OCR word for word, and so does the attached La Plata Combined Court form, including its own restatement of the order's bar ("prohibits copies of all or part of tapes or digital records unless good cause shown and ordered by the court"), the $10.00 search fee, $35.00 a CD and "approximately 10 business days". Round 1's "undated" and "no current La Plata page restates it" hold. These are stated correctly:
- 13-6-410 (a record of all small claims proceedings; a tape recording satisfies the transcript requirement on a nominal fee);
- 13-40-117(1);
- 13-40-118, which reaches only appeals in actions founded on 104(1)(d) ("In an eviction for nonpayment"), with "at the time of the filing thereof", "not perfected" and "shall affirm ... upon motion of the appellee";
- C.R.C.P. 411(b)'s designated transcription prepared in or under the supervision of the county clerk's office within 42 days.

### crt-co-6jd-ao-2021-24-devices: OK

I read the OCR in full. The scope list, the five exclusions, the north-courtroom rule, the courtroom rules (muted; written communication and the Internet if not disruptive and not restricted; no photographs, recordings or streaming except by security and court personnel; no calls unless the presiding officer authorizes), the other-areas rule and its "unless specifically permitted" exception, the banned devices, and enforcement under C.R.C.P. 107 all match. Leaving out the media exception and the law-enforcement carve-outs is right for a landlord-facing row.

### crt-co-6jd-ao-2021-15-county-dismissal: MINOR (notes say article 40 wasn't searched for a dismissal rule, but its dismissal section is short and settles the point)

The order's text, 341(a)(1) with "whichever first occurs" and the two-dismissal exception, and 341(a)(2) with the counterclaim limit are stated in full. The two-dismissal conflict is sized right, and the cautious course works under either reading of "before the service or filing of an answer".

The notes say nothing in article 40 "was found to set a different dismissal procedure (13-40-104 to 123 not searched for that point ...)". Article 40's own dismissal section is 13-40-116:

> If the plaintiff's action brought for any of the causes mentioned in this article, upon the trial thereon, is dismissed or the action fails to prove the plaintiff's right to the possession of the premises described in the complaint, the defendant shall have judgment and execution for his costs.

It speaks only of a dismissal "upon the trial", so it sets no pre-answer procedure and doesn't change the row. The notes should say it was read rather than that the article wasn't searched.

In `notes`, replace:
> (13-40-104 to 123 not searched for that point beyond the VERIFIED crt-co-fed-civil-rules-apply)
with:
> (13-40-116, the article's dismissal section, read 2026-12-04 in the official 2026 text: it gives the tenant judgment for costs when the action is dismissed 'upon the trial thereon' or fails to prove the right to possession, and sets no procedure for a dismissal before an answer; see also the VERIFIED crt-co-fed-civil-rules-apply)

### crt-co-la-plata-clerk-filing: OK

The address, phone, email, hours and the e-filing page's three statements match. 113.5(1)(b) is stated accurately for pro se parties; the fee-waiver question is rightly left for the courts with a paper-filing course.

### crt-co-la-plata-closures: OK

The closures, the advisement notes and the seven early-close dates match the county page. The 306(a) reading (a closed day counts as a legal holiday, counting forward after an event and backward before one; a 3:00 p.m. early close isn't a closed day) is right. The notes are current.

### crt-co-la-plata-returns-not-published: OK

The judges, divisions and magistrate match both pages. 13-40-111(1) (7 to 14 days; no default for possession before the close of business on the appearance date) and C.R.C.P. 312(a) with both exceptions, including Rule 304(e), are stated in full. The trial-setting line keeps "with the statute's exceptions" (113(4)(a)'s substantial-violation, 38-12-203(1)(f) and victim-survivor cases).

### crt-co-la-plata-remote: OK

113.5(1)(a) is stated with its 48-hour discretion; 113(4)(c) is tied to "after an answer"; 113.5(2) is stated with "to the extent practicable" and the no-default rule. The conflict is limited to residential county court evictions, and the approval rule applies elsewhere.

### crt-co-la-plata-self-help: OK

The coordinator, her three counties and the linked pages match. The roster is rightly described only as linked.

### crt-co-la-plata-sheriff-civil-service: OK

Every fee and serve time matches the full table, which has no mileage line. 30-1-104(1)(a.5), (b.5), (c.5), (g) and (h.5)(I)-(II), 30-1-105.5(1)-(2), 30-1-106(1)-(2), 30-1-109 and 30-1-116(1) (with "if the same can be ascertained" and the 106 billing-account exception) are stated in full. The "each attempted service" point is sized right: the readings that fit are named, and only a further $35 per attempt is said not to fit. Round 2's notes edits hold.

### crt-co-la-plata-sheriff-notice-sheet: MINOR (notes don't record round 2)

Round 2's narrowed landlord line holds. It now limits "don't use a three-day demand" to rent, lease-violation and nuisance demands, and names 107.5's notice to terminate apart, which matches 107.5(4)(a) ("effective three days after service of written notice to terminate tenancy"). These are stated in full against the official text:
- 104(1)(d), (e), (e.5)(II), (j)(I), with their three- and five-day cases;
- the (5)(c)-(d) definitions;
- (1)(d)'s waiver bar as limited to "this subsection (1)(d)";
- 106(1)-(4).

The CARES line matches the VERIFIED `crt-co-cares-30-day-notice`. Round 2 changed `rule`, but the notes record only round 1.

In `notes`, replace:
> Round 1 (check-la-plata-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.
with:
> Round 1 (check-la-plata-2026-12-04-r1.md) applied 2026-12-04 by Claude Code. Round 2 (check-la-plata-2026-12-04-r2.md) applied 2026-12-04 by Claude Code.

### crt-co-la-plata-sheriff-eviction-service: OK

112(1)-(4) are stated in full: personal service only for a victim-survivor who gave written or actual notice; posting after diligent effort "Except as provided in subsection (1)"; mailing by the next business day; seven days; endorsement. 115(1)-(2) and 108(1)-(2) are stated in full. The citation-slip readings and the "usually six calendar days" note are right. The Source-note dates match (112(3) by SB 12-175; 112(1)-(2) by HB 25-1168; 108 by HB 24-1098 and HB 25-1168).

### crt-co-la-plata-sheriff-writ-timing: MINOR (the 30-day exceptions can be read as reaching the 10-day wait; notes understate 30-1-104(1.5))

The sheet's lines match the transcript, and 122(1)(a), (a.5) and (c) and 115(3) are stated correctly.

In 122(1)(b), the "except in the case" of a substantial-violation judgment or a small landlord attaches to the thirty-day wait for a tenant on SSI, SSDI or Colorado Works ("except that the officer shall not execute ... until at least thirty days ... as specified in the writ; except in the case: (I) ... (II) ..."). The ten-day wait for every residential tenancy has no exception. The row's sentence runs the exceptions on after both waits ("ten days ..., or thirty days if ..., except where the judgment was for a substantial violation or the landlord has five or fewer ..."). So a small landlord could read it as needing no wait at all. The landlord line gets this right ("for benefits only, unless the substantial-violation or small-landlord exception applies"), but `rule` should not leave the condition open.

The notes say 30-1-104(1.5) "lets a county contract out serving writs of restitution where cheaper". The statute says the county "shall contract with a private provider" by competitive bidding when serving them can be done at lower cost. It also says the subsection doesn't authorize contracting out "services related to the execution". This doesn't affect the row's rule.

In `rule`, replace:
> and for a residential tenancy not until at least ten days after entry of judgment, or thirty days if the tenant receives SSI, SSDI or Colorado Works cash assistance as the writ specifies, except where the judgment was for a substantial violation or the landlord has five or fewer single-family rental homes and no more than five rental units in all;
with:
> and for a residential tenancy not until at least ten days after entry of judgment in every case, or thirty days if the tenant receives SSI, SSDI or Colorado Works cash assistance as the writ specifies (the thirty-day wait, not the ten-day one, doesn't apply where the judgment was for a substantial violation or the landlord has five or fewer single-family rental homes and no more than five rental units in all);

In `notes`, replace:
> 30-1-104(1.5) lets a county contract out serving writs of restitution where cheaper, but not their execution, which the row doesn't need.
with:
> 30-1-104(1.5) requires a county to contract with a private provider, by competitive bidding, for serving writs of restitution where that costs the county less, and doesn't authorize contracting out their execution; the row doesn't need it.

### crt-co-la-plata-sheriff-writ-fee: OK

These match the transcript:
- the three lines ($35.00 'ASAP'; $60.00 per hour 'BY APPT'; $60.00 '5 days');
- the 2020 sheet's "$60.00 per hour plus mileage".

(gg) and (2) are stated in full: transportation besides actual expenses; $200 unless the work exceeds two hours; a detailed accounting first; transportation once per location; actual expenses not including mileage. $155 and $275 are correct. Not calling the per-deputy point a conflict is right, since the number of deputies isn't published. The row wasn't changed in round 1 or 2 except its notes, so it needs no round record.

### crt-co-la-plata-sheriff-collection-fees: MINOR ("money collected by a sale" is wider than (y); notes don't record round 2)

Round 2's levy measurement and quotes hold against 30-1-104 as I read it. The quote pieces are all verbatim, and the citation now lists (a.5), (m), (r), (s), (dd) and (ff).

The `rule` says "money collected by a sale, or collected or settled without a sale ..., carries the percentage fees in 104(1)(y)-(z)". (y) is only "For money collected by sale of personal property". A sale of real estate on an execution carries a different commission under (x): $20 on bids under $3,000, 1 percent above, at most $100. The notes already say "(y) (sale of personal property ...)". The rule should match.

Round 2 changed `rule`, `quote` and `citation`. The notes describe its measurement ("Round 2 measured ..."), but they have no record that round 2 was applied, as the other rows have.

In `rule`, replace:
> and money collected by a sale, or collected
with:
> and money collected by a sale of personal property, or collected

In `notes`, replace:
> Round 1 (check-la-plata-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.
with:
> Round 1 (check-la-plata-2026-12-04-r1.md) applied 2026-12-04 by Claude Code. Round 2 (check-la-plata-2026-12-04-r2.md) applied 2026-12-04 by Claude Code.

### crt-co-la-plata-sc-not-published: OK

Round 2's note on the unlabeled "Notice & Summons to Appear | 35.00 | 15 days" line is accurate and no wider than the table. These are stated correctly:
- 507 ("on or before the trial date");
- 515(a) (return proving service at least fifteen days before trial; venue under 503; evidence may be required);
- 511(b) with 13-6-405(4) (a timely written objection, "seven days prior to the first scheduled trial date");
- 13-6-410.

---

## Spot-check: five high-stakes rows

1. `crt-co-la-plata-sheriff-notice-sheet`: C.R.S. 13-40-104(1)(d), (e), (e.5)(II), (j)(I), (5)(c)-(d); 13-40-106(1)-(4); 13-40-107.5(4)(a)-(b). Check the ten, three and five days in each, the (1)(d) waiver bar, and the narrowed landlord line.
2. `crt-co-la-plata-sheriff-eviction-service`: C.R.S. 13-40-112(1)-(4); 13-40-108(1)-(2); 13-40-115(1)-(2); C.R.C.P. 306(a). Check personal service only for a victim-survivor who gave notice, posting after diligent effort with next-business-day mailing, seven days before the appearance, and two separate days for notices.
3. `crt-co-la-plata-sheriff-writ-timing`: C.R.S. 13-40-122(1)(a), (a.5), (b), (c); 13-40-115(3). Check 48 hours before issue, daytime only, ten days in every residential case, thirty days for benefits with the (I)/(II) exceptions only to that wait, thirty days with no exception in the victim-survivor case, and 49 days to expiry (after this round's fix).
4. `crt-co-la-plata-remote`: C.R.S. 13-40-113.5(1)(a), (2); 13-40-113(4)(c). Check the party's choice, the 48-hour discretion, no default for a disconnection, rescheduling in person within a week "to the extent practicable", and that 113(4)(c) applies after an answer.
5. `crt-co-6jd-ao-2021-15-county-dismissal`: AO 2021-15 (`txt/media-141.ocr.txt`); C.R.C.P. 341(a)(1)-(2) (`rules/lexis/crcp-341.txt`); C.R.S. 13-40-116. Check "whichever first occurs", the two-dismissal exception, the counterclaim limit, and that the minute order's "without prejudice" is said to yield to the rule.
