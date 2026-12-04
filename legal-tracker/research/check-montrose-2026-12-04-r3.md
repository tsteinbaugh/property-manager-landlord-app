# Independent check, round 3 (last): Montrose County Court, Small Claims Division, 7th JD, Montrose County Sheriff

Staging file: `legal-tracker/research/staging/court-montrose.csv` (23 rows, all NEEDS_REVIEW). I checked it on 2026-12-04 from disk only. I fetched nothing and edited nothing but this report. I didn't draft the rows or run rounds 1-2. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 23 checked. OK 20, MINOR 3, SERIOUS 0** (5 edits).

MINOR: `crt-co-7jd-exhibits` (2010-03's reach into county court stated more firmly than its text allows; notes don't record round 2), `crt-co-7jd-ao-2014-2-cost-bond` (notes don't record round 2), `crt-co-7jd-ao-2003-05-interrogatories` (notes don't record round 2).

What I did:
- **Rounds 1-2's fixes.** All of round 2's 16 edits are in the staging file (each "with" text present, each "old" text gone); round 1's hold as round 2 found. None added an error. The Bell v. Simpson annotation is only in `notes` of the 2014-2 row, as a lead.
  - **Exhibits claim window** against 95-5's notice form ("30 days after judgment is entered and the appeal period has passed", read in the OCR text): destruction comes only once both have happened. The row's "as soon as the appeal period has passed, and no later than 30 days after judgment where the appeal period ends sooner (as in a county court case)" is safe under both readings of the form (30 days and the appeal period both passed, or 30 days after the appeal period has passed): in county court (14 days under C.R.C.P. 411(a)) it claims between day 14 and day 30; in district court, where the appeal to the Court of Appeals runs past 30 days, it claims on the earliest day destruction could come. Holds.
  - **Appeal periods.** County court: 411(a)'s 14 days (from mailing if the notice of judgment is mailed; the row's "within 14 days after the judgment" is the cautious count, and the statewide `co-rule-411-a-notice-of-appeal-bond` it points to carries the mailing rule), the estimated record fee, and docketing within 35 days with the docket fee: all match 411(a)'s rule text. 13-40-118's deposit and "shall affirm" on the appellee's motion match. No row states a district court appeal period.
- **Quotes.** My own script: split on `[...]`, NFKC, curly quotes and dashes folded, whitespace collapsed; searched `courts/montrose/txt/` and `ocr/`, `courts/douglas/txt/`, every `rules/lexis/` file cut at its "Annotations"/"ANNOTATION" heading (rule text only), and C.R.S. 2026 titles 13, 30, 37 and 38 with every ANNOTATION block cut out. **All 290 pieces found in rule, order, page or statute text; none only in an annotation.** Negative test: three planted pieces (72 hours, seven days, the Bell v. Simpson sentence) were all missed, as they should be.
- **Pointer ids.** Every `crt-`, `co-` and `edu-` id in `rule`, `notes`, `citation` and `lease_row` exists (0 missing). Every "old" text below occurs exactly once in its row and field (machine-checked).
- **Higher law read** (official 2026 C.R.S. on disk; rule text only): 13-6-208, 13-6-209, 13-6-410; 13-40-108, 111(1), 112, 113(4), 113.5 (all), 115, 117, 118, 122 (all); 30-1-104 (all, letter by letter against the collection-fees and civil-service rows), 30-1-105.5, 30-1-106, 30-1-109, 30-1-116; C.R.C.P. 304(e)-(f), 369 (all), 411 (all), 121 § 1-26(3)(b), (13).
- **Orders and pages re-read:** 2023-04, 2014-2, 2016-05 (amended 2025), 2019-03 (OCR), 2008-06 (amended 2026), 2018-04 (OCR), the Transcript Ordering Policy, 2021-12, 95-5 (OCR, with both sample notices), 2010-03, 97-2 (OCR, embedded layer, and page 2's image: "within 30 days of receipt", "Done this 4th of May 2011"), and the sheriff's writ sheet.
- **Conflicts.** Each is sized no wider than the texts, and in each the rule above controls; no lower layer switches off a higher one: 2023-04's "not a court proceeding" (113.5(1)(a)'s "any return"); virtual prior approval (113.5(1)(a), limited to residential county court evictions); the sheriff's 48 hours (122(1)(a) issue vs. (b) execution; the exceptions reach only the 30-day benefits wait; (a.5) has none); "removal and storage" (122(3), both readings); "Refunds under $5.00" (30-1-106(1), both readings); the certificate-of-levy and sale lines ((m), (dd); (r), (s), (x), (y)); certified-mail interrogatories (369(d), (g); 304(f)); the fee-waiver e-filing bar (113.5(1)(b), for the courts). The differences (the 10-day lead time, 105.5's $10, 97-2's "only means", Nucla's hours, "writ of execution") are rightly not called conflicts.
- **Process words in `rule`.** None beyond row ids used as cross-references, as the VERIFIED rows do.
- **Notes.** As in Garfield and La Plata, a row records a round only where that round changed it beyond adding the earlier round's note line. Round 2 changed three rows that way (2014-2's landlord line and quote, 2003-05's notes on what was read, the exhibits claim window); none records it.

---

## FINDINGS

### crt-co-7jd-ao-2023-04-return-remote: OK

Matches the order (born digital, read in full), 113.5(1)(a), (b), (e) with the HB 24-1099 source note, 111(1) and 113(4)(a)'s exceptions. The conflict is sized to "any return".

### crt-co-7jd-ao-2014-2-cost-bond: MINOR (notes don't record round 2)

Round 2's landlord line (record fee deposit; docketing within 35 days with the docket fee; move to affirm on a missed later deposit) and its quote pieces match 411(a) and 13-40-118. The rest is OK.

In `notes`, replace:
> Round 1 (check-montrose-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.
with:
> Round 1 (check-montrose-2026-12-04-r1.md) applied 2026-12-04 by Claude Code. Round 2 (check-montrose-2026-12-04-r2.md) applied 2026-12-04 by Claude Code.

### crt-co-7jd-ao-2016-05-closures: OK

Matches the December 11, 2025 order (I.a-c, II.a) and 306(a).

### crt-co-7jd-ao-2010-05-devices: OK

### crt-co-montrose-clerk-filing: OK

### crt-co-montrose-nucla-location: OK

13-6-208(4) and 13-6-209(1) match the statute text; 2019-03 (OCR) matches.

### crt-co-montrose-returns-not-published: OK

2008-06 (amended 2026) and 2019-03 match; 312(a) keeps both exceptions.

### crt-co-montrose-remote: OK

113.5(2)'s "first available date ... but no later than one week after ..., to the extent practicable" is fairly restated.

### crt-co-montrose-self-help: OK

### crt-co-montrose-sheriff-civil-service: OK

(a.5) $35, (b.5) $20, (c.5) $60, (h.5)(I), 105.5(1), 106(1)-(2), 109 and 116(1) match.

### crt-co-montrose-sheriff-eviction-service: OK

13-40-108(1)-(2), 112(1)-(4) and 115(1)-(2) are stated with their conditions.

### crt-co-montrose-sheriff-writ-timing: OK

The sheet matches the saved text; 122(1)(a), (a.5), (b) and 115(3) match the 2026 text, and the line matches the VERIFIED La Plata wording.

### crt-co-montrose-sheriff-writ-fee: OK

### crt-co-montrose-sheriff-property-pets: OK

### crt-co-montrose-sheriff-collection-fees: OK

Each letter checked: (a.5), (g), (h.5), (j), (m), (r), (s), (t), (x), (y), (z), (dd), (ff) match their descriptions; the levy and sale readings are conditional and no wider than the list.

### crt-co-7jd-transcripts-recordings: OK

2018-04 (OCR), the policy (items 1-10) and 2021-12 match; 411(a)-(b) and 13-6-410 match.

### crt-co-montrose-sc-not-published: OK

### crt-co-7jd-ao-2003-05-interrogatories: MINOR (notes don't record round 2)

369(d), (f), (g), 304(f) (with "Except as otherwise provided by law") and 13-32-103(6)(a), (8) are stated correctly; the certified-mail conflict is sized to 304(f), and the docket-fee question is rightly left to the courts.

In `notes`, replace:
> Round 1 (check-montrose-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.
with:
> Round 1 (check-montrose-2026-12-04-r1.md) applied 2026-12-04 by Claude Code. Round 2 (check-montrose-2026-12-04-r2.md) applied 2026-12-04 by Claude Code.

### crt-co-7jd-ao-97-4-clerk-practices: OK

### crt-co-7jd-which-orders-govern: OK

### crt-co-7jd-efiling-paper-fax: OK

97-2's 30-day fax bill sentence and its date read from page 2's image ("within 30 days of receipt"; "4th of May 2011") match the row.

### crt-co-7jd-ao-96-04-settlement-conferences: OK

### crt-co-7jd-exhibits: MINOR (2010-03's reach stated more firmly than its text; notes don't record round 2)

Round 2's claim window holds (see above). One point is new: 2010-03's civil part sits under the heading "DISTRICT COURT TRIAL EXHIBITS", but its operative sentence reaches "all Civil, Criminal, Domestic Relations, Juvenile, Mental Health or Probate cases set for court or jury trial" (quoted in the row). Reading it as district court only is reasonable, but "doesn't reach county court cases" is firmer than the text, and the landlord line gives no course for a county court trial if it does reach one. The fix states the reading and adds a course that works either way.

Replace:
> 2010-03's civil part is headed 'DISTRICT COURT TRIAL EXHIBITS' and doesn't reach county court cases such as evictions or small claims.
with:
> 2010-03's civil part is headed 'DISTRICT COURT TRIAL EXHIBITS', so it appears not to reach county court cases such as evictions or small claims, though its operative sentence names 'all Civil, Criminal, Domestic Relations, Juvenile, Mental Health or Probate cases set for court or jury trial'; whether it reaches a county court trial is for the courts.

Replace:
> in a district court trial, mark your exhibits and submit them electronically as well;
with:
> in a district court trial, mark your exhibits and submit them electronically as well, and before a county court trial ask the clerk whether the court wants them in electronic format too;

In `notes`, replace:
> Round 1 (check-montrose-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.
with:
> Round 1 (check-montrose-2026-12-04-r1.md) applied 2026-12-04 by Claude Code. Round 2 (check-montrose-2026-12-04-r2.md) applied 2026-12-04 by Claude Code. Round 3 (check-montrose-2026-12-04-r3.md): 2010-03's district-court-only reading is now stated as a reading, from its heading, with a course that works either way.

---

## Spot-check: five high-stakes rows

1. `crt-co-montrose-sheriff-writ-timing`: C.R.S. 13-40-122(1)(a), (a.5), (b) (48 hours before issue; 10 days in every residential case; 30 days for the listed benefits, with the substantial-violation and small-landlord exceptions reaching only that wait; (a.5)'s statement and 30 days with no exception; daytime only) and 13-40-115(3) (49 days); the sheriff's sheet (`montrose/txt/sheriff-writ-execution.txt`).
2. `crt-co-7jd-ao-2023-04-return-remote`: 13-40-113.5(1)(a) ("at any return, conference, hearing, trial, or other court proceeding"), (1)(b), (1)(e) and the HB 24-1099 source note; 13-40-111(1); the order (`montrose/txt/media-12017.txt`).
3. `crt-co-montrose-sheriff-eviction-service`: 13-40-112(1)-(4) (victim-survivor personal service only; posting after diligent effort; mailing by the next business day; 7 days before appearance), 13-40-108(1)-(2), 13-40-115(1)-(2).
4. `crt-co-7jd-ao-2014-2-cost-bond`: C.R.C.P. 411(a) rule text only (14 days, from mailing if mailed; bond conditions; the record fee deposit; 35-day docketing), 13-40-118 (deposit at filing; "shall affirm" on the appellee's motion); the order (`montrose/txt/media-12177.txt`); confirm nothing from the Lexis annotations is in `rule` or `quote`.
5. `crt-co-7jd-exhibits`: 95-5's notice form ("30 days after judgment is entered and the appeal period has passed"; `montrose/txt/media-14288.ocr.txt` against `ocr/media-14288/` images), 2010-03's "DISTRICT COURT TRIAL EXHIBITS" paragraph (`media-12199.txt`), and C.R.C.P. 411(a)'s 14 days.
