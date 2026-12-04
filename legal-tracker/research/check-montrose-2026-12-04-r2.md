# Independent check, round 2: Montrose County Court, Small Claims Division, 7th JD, Montrose County Sheriff

Staging file: `legal-tracker/research/staging/court-montrose.csv` (23 rows, all NEEDS_REVIEW). I checked it on 2026-12-04 from disk only. I fetched nothing and edited nothing but this report. I didn't draft the rows or run round 1. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 23 checked. OK 12, MINOR 11, SERIOUS 0** (16 edits).

MINOR: `crt-co-7jd-ao-2023-04-return-remote`, `crt-co-7jd-ao-2014-2-cost-bond`, `crt-co-montrose-returns-not-published`, `crt-co-montrose-self-help`, `crt-co-montrose-sheriff-writ-fee`, `crt-co-7jd-transcripts-recordings`, `crt-co-montrose-sc-not-published`, `crt-co-7jd-ao-2003-05-interrogatories`, `crt-co-7jd-ao-97-4-clerk-practices`, `crt-co-7jd-ao-96-04-settlement-conferences`, `crt-co-7jd-exhibits`. Each is a row round 1 changed whose `notes` don't record it; three also have a substantive point (2014-2: the landlord's appeal steps; 2003-05: notes on what was read; exhibits: the claim window in a district court case).

What I did:
- **Round 1's fixes.** All 20 of round 1's edits are in the staging file (machine-checked: each "with" text present, each "old" text gone). None added an error. The serious fix holds: the Bell v. Simpson annotation is out of `rule` and `quote` of `crt-co-7jd-ao-2014-2-cost-bond` and is kept in `notes` as a lead only.
- **Quotes.** My own script: split on `[...]`, NFKC, curly quotes and dashes folded, whitespace collapsed. It searched `courts/montrose/txt/` and `ocr/`, `courts/douglas/txt/`, every `rules/lexis/` file **with the rule text and the "Annotations"/"ANNOTATION" part kept apart**, and C.R.S. 2026 titles 13, 30, 37 and 38 **with every statute ANNOTATION block cut out** (from the heading to the next section). **All 287 pieces are found in rule, order, page or statute text; none is found only in an annotation.** After applying this report's fixes to a scratch copy, all 290 pieces are found the same way (the three new pieces are C.R.C.P. 411(a) and C.R.S. 13-40-118 text).
- **Pointer ids.** Every `crt-`, `co-` and `edu-` id in `rule`, `notes` and `lease_row` exists in `court-rules-CO.csv`, the staging file or the lease library (0 missing). Every "old" text below occurs exactly once in its row and field (machine-checked).
- **Higher law read** (official 2026 C.R.S. on disk; the saved rules, rule text only):
  - 13-6-410; 13-32-103(6), (8); 13-40-108; 13-40-111; 13-40-112; 13-40-113 (all); 13-40-113.5; 13-40-115; 13-40-117; 13-40-118; 13-40-122 (all);
  - 30-1-104 (all), 30-1-105.5, 30-1-106, 30-1-109, 30-1-116; 38-20-116(1)-(2);
  - C.R.C.P. 304(e)-(f), 306(a), 369 (all), 411 (all), 504, 507, 511, 515.
  - Statewide rows compared: `co-rule-411-a-notice-of-appeal-bond`, `crt-co-fed-appeal-stay-rent-deposit`, `co-form-mandatory-mediation-odr`, `crt-co-mediation-affidavit`, `crt-co-small-claims-service`, `co-cjd-06-03-interpreters-parties`, `co-rule-511-b-small-claims-magistrate`; and the VERIFIED La Plata, Garfield and Fremont rows for wording (the 48-hour parenthetical in the remote rows and the interpreter line in self-help match eight and five VERIFIED rows respectively, so they aren't flagged).
- **OCR.** I viewed the 95-5 and 96-04 OCR texts against what the rows say. 95-5's notice form reads "30 days after judgment is entered and the appeal period has passed"; 96-04 (b) and (c) match the row's restatement.
- **Conflicts.** Each is sized no wider than the texts and in each the rule above controls; no lower layer switches off a higher one: 2023-04's "not a court proceeding" (113.5(1)(a)'s "any return"); virtual prior approval; the sheriff's 48 hours (122(1)(a) issue vs. (b) execution, with the exceptions reaching only the 30-day benefits wait, (a.5) with none); "removal and storage" (122(3)); "Refunds under $5.00" (30-1-106(1)); the certificate-of-levy and sale lines ((m), (dd); (r), (s), (x), (y)); certified-mail interrogatories (369(d), (g); 304(f)); the fee-waiver e-filing bar (113.5(1)(b)).
- **Process words in `rule`.** None beyond "row(s)" used as a cross-reference, which the VERIFIED rows also do.
- **Notes.** Every row still ends "Drafted 2026-12-04; no independent check yet." The 11 rows round 1 changed don't record it, as the Garfield and La Plata rows do ("Round 1 (check-...-r1.md) applied 2026-12-04 by Claude Code."). Fixes below, one per row. Unchanged rows keep the drafting line, as in the earlier units.

---

## FINDINGS

### crt-co-7jd-ao-2023-04-return-remote: MINOR (notes: round 1 not recorded)

Round 1's trial-line fix holds ("with the statute's exceptions"), matching 13-40-113(4)(a), (a.5). The rest is OK: 113.5(1)(a), (b), (e), the HB 24-1099 source note, 111(1)'s no-default sentence; the conflict sized to "any return".

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-montrose-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-7jd-ao-2014-2-cost-bond: MINOR (the landlord's appeal steps stop at the bond; the later-deposit remedy is missing; notes)

Round 1's serious fix holds, and the annotation is now only a lead in `notes`. The order, 411(a)'s 14 days, sureties and bond conditions, and 13-40-118's first deposit are right. "Whether it does is for the courts" is sized right.

Two gaps in the landlord line, both in the rule above and in the VERIFIED `co-rule-411-a-notice-of-appeal-bond`:
- An appellant also deposits the estimated record fee (411(a): the county court stops proceedings only on the notice, the approved bond "and the deposit by the appellant of an estimated fee in advance for preparing the record"), and "shall also, within 35 days after the filing of the notice of appeal, docket the case in the district court and pay the docket fee." A landlord who files only the notice and bond, as the line says, can lose the appeal.
- 13-40-118: if the tenant misses a later rent deposit, the court "upon motion of the appellee, shall affirm the judgment appealed from with costs". The rule says the tenant must "keep depositing it" but the landlord line gives no step; the transcripts row has "if the tenant misses a later deposit, move to affirm".

Replace:
> file the notice of appeal and the Rule 411(a) appeal bond within 14 days unless the court tells you in writing that no bond is needed; if the tenant appeals a nonpayment judgment, check that the rent deposit was made, and if it wasn't, ask the court to go ahead on the judgment;
with:
> file the notice of appeal and the Rule 411(a) appeal bond within 14 days unless the court tells you in writing that no bond is needed, deposit the estimated record fee, and docket the case in the district court and pay its docket fee within 35 days after filing the notice; if the tenant appeals a nonpayment judgment, check that the rent deposit was made, and if it wasn't, ask the court to go ahead on the judgment; if the tenant misses a later deposit, move to affirm the judgment;

In `quote`, replace:
> if the appealing party fail. [...] Unless
with:
> if the appealing party fail. [...] the deposit by the appellant of an estimated fee in advance for preparing the record [...] The appellant shall also, within 35 days after the filing of the notice of appeal, docket the case in the district court and pay the docket fee. [...] Unless

In `quote`, replace:
> proceedings upon such judgment shall thereupon be had accordingly.
with:
> proceedings upon such judgment shall thereupon be had accordingly. [...] upon such fact being made to appear and upon motion of the appellee, shall affirm the judgment appealed from with costs

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-montrose-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-7jd-ao-2016-05-closures: OK

The amended order, the county page line and 306(a) (legal holiday includes "any other day except Saturday or Sunday when the court is closed"; counting forward or backward) match.

### crt-co-7jd-ao-2010-05-devices: OK

Every sentence matches the order. The landlord line is a cautious reading of the order's bans.

### crt-co-montrose-clerk-filing: OK

Matches the saved pages and 113.5(1)(b). The fee-waiver question is left for the courts with a paper course, as in the VERIFIED units.

### crt-co-montrose-nucla-location: OK

13-6-208(4) and 13-6-209(1) are read correctly from the statute text, not the Sanders annotation (kept in `notes` as a lead). The hours difference is a difference, and the course works under both.

### crt-co-montrose-returns-not-published: MINOR (notes: round 1 not recorded)

Round 1's mediation fix holds and matches `crt-co-mediation-affidavit` and `co-form-mandatory-mediation-odr`. 111(1), 312(a) with both exceptions (Rule 312.5 and 304(e)), and the judge lines are right.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-montrose-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-montrose-remote: OK

113.5(1)(a), (2) and 113(4)(c) (which sits under "(4) After an answer is provided") are stated in full; the conflict is limited to residential county court evictions; consistent with the VERIFIED La Plata and Garfield rows.

### crt-co-montrose-self-help: MINOR (notes: round 1 not recorded)

Round 1's fix holds: the line now points to the Office of Dispute Resolution with the "where ... required" condition, as `co-form-mandatory-mediation-odr` says.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-montrose-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-montrose-sheriff-civil-service: OK

Every fee and sentence matches. 30-1-104(1)(a.5), (b.5), (c.5), (h.5)(I), 105.5(1), 106(1)-(2), 109 and 116(1) (with its 30-1-106 exception and "if the same can be ascertained") match the 2026 text. Both readings of "Refunds under $5.00" are fair and the conflict is stated only on the reading that fails.

### crt-co-montrose-sheriff-eviction-service: OK

13-40-112(1)-(4), 115(1)-(2) and 108(1)-(2) are stated with their conditions (victim-survivor "written or actual notice"; "Except as provided in subsection (1)"; two separate days; three attempts plus certified mail or courier). The ten-day lead time is rightly a difference.

### crt-co-montrose-sheriff-writ-timing: OK

122(1)(a), (a.5), (b) match the 2026 text: 48 hours is when the writ may issue; 10 days in every residential case; the substantial-violation and small-landlord exceptions reach only the 30-day benefits wait; (a.5) has none; daytime only. 115(3)'s 49 days. The conflict is sized right.

### crt-co-montrose-sheriff-writ-fee: MINOR (notes: round 1 not recorded)

Round 1's fix holds: the accounting now conditions "any execution fee, the listed $60 included", as (gg) says. (gg) and (2) are stated in full.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-montrose-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-montrose-sheriff-property-pets: OK

122(2), (2.5), (3), (4) and 38-20-116(1)-(2) (good faith, fifteen days, "signed by the addressee only", publication) match. Both readings of "removal and storage" are fair; the course works under both.

### crt-co-montrose-sheriff-collection-fees: OK

Every line matches the fee list and every statute piece matches 30-1-104. The garnishment arithmetic ((g)'s $20 plus mileage), the certificate-of-levy condition, and the sale comparison (real estate (x) kept apart from personal property (y)) are sized no wider than the texts. (z)'s trigger and the settler's liability are in full.

### crt-co-7jd-transcripts-recordings: MINOR (notes: round 1 not recorded)

Round 1's fix holds. The new landlord line matches 411(a)-(b) (the appellant's record-fee deposit; the parties designate what is transcribed), and the added quote pieces are 411's own text. 13-6-410 and 13-40-118 (including "shall affirm") are stated in full.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-montrose-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-montrose-sc-not-published: MINOR (notes: round 1 not recorded)

Round 1's 504(c)(1) fix holds. 507, 515(a) and 511(b) ("seven days prior to the first scheduled trial date") match.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-montrose-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-7jd-ao-2003-05-interrogatories: MINOR (notes say only 13-32-103(6) was read; round 1 not recorded)

Round 1's fixes hold: 13-32-103(8) is effective July 1, 2027 and puts the $10 surcharge on each filing under (6); the citation now names (8). The certified-mail conflict is sized right against 369(d), (g) and 304(f) (mail only on a verified motion and order, in rem, "Except as otherwise provided by law"), and the docket-fee question is rightly left to the courts.

The notes still say only "(6)" was read, though the row now states (8).

In `notes`, replace:
> C.R.S. 13-32-103(6) read 2026-12-04 in the official 2026 text (two versions, the $70 one effective until July 1, 2027).
with:
> C.R.S. 13-32-103(6) and (8) read 2026-12-04 in the official 2026 text ((6)(a) in two versions, the $70 one effective until July 1, 2027; (8) effective July 1, 2027).

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-montrose-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-7jd-ao-97-4-clerk-practices: MINOR (notes: round 1 not recorded)

Round 1's split at "self [...] addressed" holds. 504(c)(1), (3) are stated correctly.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-montrose-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-7jd-which-orders-govern: OK

The listing, the titles, the orders with rows and the set-nothing-now list (each "past by its own terms" or opt-in only) match. Every pointer exists.

### crt-co-7jd-efiling-paper-fax: OK

2008-05, its procedures, 2010-04, 97-2 and § 1-26(3)(b), (13) match. Treating 97-2's "only means" sentence as a difference within the orders is right.

### crt-co-7jd-ao-96-04-settlement-conferences: MINOR (notes: round 1 not recorded)

Round 1's split at the OCR's "shail" holds. The restatement of (a)-(d) matches the OCR text ("(c) No later than five days prior to the settlement conference cach party shall file, with the settlement conference judge, ...").

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-montrose-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-7jd-exhibits: MINOR (round 1's claim window can't be met in a district court case; notes)

Round 1 changed the window to "within 30 days after judgment and as soon as the appeal period has passed". That is right for a county court case (14-day appeal under 411(a)). The line also covers district court trials, though, where the appeal period is longer than 30 days, so "within 30 days after judgment" and "after the appeal period has passed" can't both be met. The notice form ("30 days after judgment is entered and the appeal period has passed") is met by a line that works for both.

Replace:
> claim them within 30 days after judgment and as soon as the appeal period has passed, since
with:
> claim them as soon as the appeal period has passed, and no later than 30 days after judgment where the appeal period ends sooner (as in a county court case), since

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-montrose-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.
