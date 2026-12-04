# Independent check, round 3 (last): Otero County Court, Small Claims Division, 16th JD, Otero County Sheriff

Staging file: `legal-tracker/research/staging/court-otero.csv` (16 rows, all NEEDS_REVIEW). I checked it on 2026-12-04 from disk only. I fetched nothing and edited nothing but this report. I didn't draft the rows or run rounds 1-2. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 16 checked. OK 10, MINOR 6, SERIOUS 0** (9 edits).

MINOR: `crt-co-16jd-ao-2021-03-devices` (the judicial officer's power narrowed; the law enforcement exception dropped), `crt-co-otero-closures` (the backward course misses a last day that moves back onto a closure, and its "day before" fails after a holiday), and four rows whose notes don't record round 2 (`crt-co-16jd-ao-2021-02-conduct`, `crt-co-otero-sheriff-return-of-service`, `crt-co-otero-sheriff-eviction-not-published`, `crt-co-otero-sc-not-published`). The closures row's round 2 record is folded into its finding.

What I did:
- **Rounds 1-2.** I parsed all 13 fix blocks in `check-otero-2026-12-04-r2.md` with my own script. Every "with" text is in its row and field, and no "old" text is left except where the new text contains it. Round 1's 10 edits still hold, as round 2 found. None added an error, with one exception. Round 2's closures fix is right in its main clause, but it is still incomplete (below).
- **The closures row against C.R.C.P. 306(a)** (`rules/lexis/crcp-306.txt`, rule text only). 306(a)(1) says:
  - every day is counted, holidays included;
  - "The last day of the period so computed shall be included, unless it is a Saturday, a Sunday, or a legal holiday, in which event the period runs until the end of the next day which is not a Saturday, a Sunday, or a legal holiday";
  - the next day is found "forward when the period is measured after an event and backward when measured before an event."

  (a)(2) names New Year's Day and Christmas and adds "any other day except Saturday or Sunday when the court is closed." I tested the row's course against a partial-day closure on each weekday, under both readings (the closure day is a legal holiday, or it isn't):
  - **Forward:** filing during open hours on the closure day is safe under either reading. That holds even when the last day reaches the closure day by rolling forward from a weekend or holiday.
  - **Backward, last day on the closure:** "the last earlier day that isn't a Saturday, Sunday or legal holiday" is right for a closure on any weekday.
  - **Backward, two gaps:**
    - The course only covers a last day that "falls on" the closure. A last day that falls on a weekend or holiday and moves back onto the closure isn't covered. Example: small claims service is due 15 days before a Monday trial. Its last day is a Sunday, which moves back to Friday. If that Friday is a partial-day closure that counts as a legal holiday, the last day is Thursday.
    - The parenthetical "the day before, for a closure on a Tuesday to Friday" is wrong when the day before is itself a legal holiday. Example: a Friday closure after Thanksgiving.

  The fix is below. The listed dates are right: December 4 and 25, 2026 and January 1, 2027 are all Fridays (checked).
- **Quotes.** I wrote my own script; it isn't the drafter's or an earlier checker's. It splits each quote on `[...]`, applies NFKC, folds curly quotes and dashes, and collapses whitespace. It searched these sources:
  - `courts/otero/txt/` (with the fresh OCR) and `chrome/`, plus the Douglas e-filing page text;
  - every `rules/lexis/` file cut at its first "Annotations"/"ANNOTATION" line;
  - C.R.S. 2026 titles 13, 18 and 30, with every ANNOTATION block (to the next section heading) and the page headers removed.

  **All 190 pieces are found; none only in an annotation.** Negative test: six planted pieces were all missed:
  - three near misses ("until the end of the previous day", "regardless of the number of papers", "three hundred dollars");
  - "Monday or Thursday at 2:30";
  - the title 30 annotation "This section is penal and must be" (confirmed present once in the raw file);
  - the Rule 306 Rule of Seven comment.

  I applied this report's fixes to a scratch copy, and all 190 pieces are found the same way, including the lengthened 2021-03 piece.
- **Page image.** I viewed `otero/ocr/media-17555/p-2.png`. It confirms 2021-03's section 4 begins "Except for authorized law enforcement officers, the following electronic devices are strictly prohibited". It also confirms "A judicial officer may further restrict or expand the use and possession of electronic devices in the Court facilities". I read the 2021-01, 2021-02 and 2021-03 OCR in full against their rows.
- **Higher law read** (official 2026 C.R.S. on disk, rule text only):
  - C.R.S.: 13-40-111 (all), 112 (all), 113(4), 113.5 (all), 122 (all); 30-1-104(1) (every paragraph), (1.5) and (2); 105.5, 106, 107, 108, 109, 116; 24-11-110.
  - Court rules: C.R.C.P. 306(a).
  - The sheriff's three transcripts, every line. Zone 6's $4.24 + $35.00 = $39.24, and Zones 6 and 7 are the lowest and highest.
  - Statewide rows compared: `co-rule-306-a-time-computation`, `co-rule-511-b-small-claims-magistrate`, `crt-co-small-claims-service`, `co-rule-504-a-small-claims-service-15-days`, `crt-co-form-jdf105-remote-48-hours`, `crt-co-posting-possession-only`, `crt-co-complaint-remote-and-type`, `crt-co-summons-service`, `crt-co-writ-timing`.
  - VERIFIED county row: `crt-co-la-plata-closures`.
- **Pointer ids.** Every `crt-`, `co-` and `edu-` id in `rule`, `notes`, `citation` and `lease_row` exists. Every one outside the staging file is VERIFIED. Every "old" text below occurs exactly once in its row and field (machine-checked).
- **Conflicts.** Each is sized no wider than the texts. The conditional ones (per-attempt zone mileage; the non-refundable writ fee) are stated as conditional. In each, the statute or rule above controls. These are:
  - the 2021-01 video rule against 113.5(1)(a);
  - the virtual page's prior approval;
  - the fee-waiver e-filing bar (left to the courts);
  - the balance refusal against 30-1-106(1).

  No lower layer switches off a higher one.
- **Plain words; the clerk.** `rule` holds no research notes beyond row ids and the site-search sentences, which the VERIFIED which-orders rows also carry. No row sends the landlord to the clerk for an answer. Clerk-filing sends the landlord to Room 207 only to file. The sheriff rows point to the sheriff's own fee line, as the VERIFIED La Plata and Montrose rows do.
- **Notes.** Round 2 changed `rule` or `quote` in five rows (2021-02, closures, return of service, eviction not published, small claims), and none records round 2. As in the La Plata and Garfield round 3, I ask for the record only where round 2 changed more than notes. 2021-03 and collection fees had notes-only edits in round 2.

---

## FINDINGS

### crt-co-16jd-which-orders-govern: OK

The three orders, their tags and listing dates (2021-01 06/06/2025; 2021-02 and 2021-03 05/18/2021) and the three courthouse addresses match. So do the "No results found." sentence and the sheriff-row pointers in the notes.

### crt-co-16jd-ao-2021-01-virtual-decorum: OK

The rule matches the OCR, read in full: Webex, "Courts of Law", the video and audio duty with the audio-only request, the four examples, dress, muting and the sanctions. The conflict is limited to a residential action in county court, as 113.5(1)'s opening words limit it. 113.5(2) is stated in full.

### crt-co-16jd-ao-2021-03-devices: MINOR (the judicial officer's power narrowed; the law enforcement exception dropped)

The rest of the rule matches the order and page image.

First, the rule says a judicial officer "may further restrict or expand device use in the courtroom or in a case". The order says two things:
- it doesn't limit orders "governing the use of electronic devices inside their courtrooms or in matters pending before them";
- "A judicial officer may further restrict or expand the use and possession of electronic devices in the Court facilities".

The rule narrows the second sentence to the courtroom.

Second, section 4's ban opens "Except for authorized law enforcement officers", which the rule drops. The quote starts just after those words, though the image reads them clearly.

Replace:
> and a judicial officer may further restrict or expand device use in the courtroom or in a case.
with:
> and a judicial officer may issue orders on devices in their courtroom or in a case before them, and may further restrict or expand device use in the court facilities.

Replace:
> devices used to photograph or record secretly are prohibited (cell phones
with:
> devices used to photograph or record secretly are prohibited, except for authorized law enforcement officers (cell phones

In `quote`, replace:
> [...] enforcement officers, the following electronic devices are strictly prohibited
with:
> [...] Except for authorized law enforcement officers, the following electronic devices are strictly prohibited

### crt-co-16jd-ao-2021-02-conduct: MINOR (notes: round 2 not recorded)

Round 2's quote cuts hold: the image reads "18-9-111" and "shoes.", and neither is left in the quote. The rule matches the OCR: the prohibited conduct, clothing, judicial officers' own orders, enforcement and "Failure to do so will constitute a violation".

In `notes`, replace:
> Round 1 (check-otero-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.
with:
> Round 1 (check-otero-2026-12-04-r1.md) applied 2026-12-04 by Claude Code. Round 2 (check-otero-2026-12-04-r2.md) applied 2026-12-04 by Claude Code.

### crt-co-otero-clerk-filing: OK

These match:
- the county page's Other Information paragraph, the hours, the phone and fax;
- the e-filing page's three lines;
- 113.5(1)(b).

The fee-waiver point is left to the courts, with a course (be ready to file on paper) that works either way.

### crt-co-otero-civil-return-dates: OK

These match:
- the return lines;
- the judges and divisions, against Judges and Staff and the Virtual Courtrooms page;
- 13-40-111(1), including the no-default-before-close-of-business line;
- 112(3), 113(4)(a) with its exceptions, and 312(a) with its Rule 304(e) exception.

The window point holds: days 7 to 14 are 8 days.

### crt-co-otero-remote: OK

The page's prior-approval and livestream lines, Courtroom 1's code and the phone number match. So do 113(4)(c), 113.5(1)(a) and (2). The rule matches the VERIFIED Montrose and La Plata remote rows.

### crt-co-otero-closures: MINOR (the backward course misses a last day that moves back onto a closure; "the day before" fails after a holiday; notes)

See "The closures row against C.R.C.P. 306(a)" above. Two cases need fixing:
- A last day that falls on a Saturday, Sunday or legal holiday and moves back onto a partial-day closure isn't covered. Small claims service 15 days before a Monday trial is the common case.
- "The day before" is wrong when that day is itself a legal holiday.

The main clause ("the last earlier day that isn't a Saturday, Sunday or legal holiday") is right. The fix keeps it, widens the trigger and qualifies the parenthetical. It also makes "that day" refer clearly to the closure day.

Replace:
> (such as service at least 7 days before a return) whose last day falls on a partial-day closure, finish by the last earlier day that isn't a Saturday, Sunday or legal holiday (the day before, for a closure on a Tuesday to Friday), which is safe whether or not that day counts as a legal holiday;
with:
> (such as service at least 7 days before a return, or 15 days before a small claims trial) whose last day falls on a partial-day closure, or moves back onto one from a Saturday, Sunday or legal holiday, finish by the last earlier day that isn't a Saturday, Sunday or legal holiday (the day before, for a closure on a Tuesday to Friday, unless that day is itself a legal holiday, such as Thanksgiving before a Friday closure), which is safe whether or not the closure day counts as a legal holiday;

In `notes`, replace:
> Round 1 (check-otero-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.
with:
> Round 1 (check-otero-2026-12-04-r1.md) applied 2026-12-04 by Claude Code. Round 2 (check-otero-2026-12-04-r2.md) applied 2026-12-04 by Claude Code.

(C.R.S. 24-11-110 speaks to filings, appearances and returns due at an office that is closed. It could only give more time, so the row's cautious course doesn't need it. No edit.)

### crt-co-otero-self-help: OK

Both phones, the coordinator, the facilitator, the links and the Housing Cases page match. The statewide pointers are VERIFIED.

### crt-co-otero-sheriff-civil-service: OK

These match the transcripts and the statute:
- every fee line;
- the information sheet's fields;
- the zone extremes and the $39.24 example;
- (a.5), (b.5), (c.5), (d.5), (h.5)(I)-(II), 105.5(1)-(2) and 109, stated in full.

The per-attempt point is rightly conditional on the operational period. The 105.5(2) reading is rightly a difference.

### crt-co-otero-sheriff-payment-and-balances: OK

106(1)-(3), 109 and 116(1) (with "Except as provided in section 30-1-106" and "if the same can be ascertained") are stated in full. The conflict is sized to a paper whose fee is tendered in full. The course works under either reading of "person entitled to such service".

### crt-co-otero-sheriff-return-of-service: MINOR (notes: round 2 not recorded)

Round 2's non-service line holds. Its 7, 14 and 15 days match 13-40-112(3), C.R.C.P. 312(a) and 355(a), and 515(a). 304(g)(1), 355(b) and 305.5(h)(3) match their quotes.

In `notes`, replace:
> Round 1 (check-otero-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.
with:
> Round 1 (check-otero-2026-12-04-r1.md) applied 2026-12-04 by Claude Code. Round 2 (check-otero-2026-12-04-r2.md) applied 2026-12-04 by Claude Code.

### crt-co-otero-sheriff-writ-fee: OK

These are stated in full: (gg) (the $200 cap, the two-hour exception, the accounting condition and transportation once per location), (2)'s definition, 106(1), 109 and 116(1). The refund point is rightly conditional.

### crt-co-otero-sheriff-collection-fees: OK

Every line matches its paragraph: (a.5), (b.5), (f), (g), (j), (k), (m), (r), (s), (t), (x), (y), (z), (cc), (dd), (ee) and (ff), with the rates and caps exact. The (z) label is rightly a difference, and the trigger and settlement liability are stated in full.

### crt-co-otero-sheriff-eviction-not-published: MINOR (notes: round 2 not recorded)

Round 2's quote of 112(1)-(2) is verbatim. The rule matches the VERIFIED `crt-co-summons-service` and `crt-co-writ-timing`, and 122(1)(c), (2), (2.5) and (3).

In `notes`, replace:
> Round 1 (check-otero-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.
with:
> Round 1 (check-otero-2026-12-04-r1.md) applied 2026-12-04 by Claude Code. Round 2 (check-otero-2026-12-04-r2.md) applied 2026-12-04 by Claude Code.

### crt-co-otero-sc-not-published: MINOR (notes: round 2 not recorded)

Round 2's "at least seven days" holds and matches the VERIFIED 511(b) row. 507, 515(a), the guide's small claims line and the statewide pointers match.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 2 (check-otero-2026-12-04-r2.md) applied 2026-12-04 by Claude Code.

---

## Spot-check: five high-stakes rows

1. `crt-co-otero-closures`:
   - C.R.C.P. 306(a)(1)-(2) (`rules/lexis/crcp-306.txt`, rule text before "Annotations");
   - the county page's Courthouse Closures and Delays;
   - test the fixed backward course on a Monday closure, a Friday closure after Thanksgiving, and a 15-day small claims period ending on a Sunday.
2. `crt-co-otero-sheriff-payment-and-balances`:
   - C.R.S. 30-1-106(1)-(3) and 30-1-116(1);
   - 13-40-112(3);
   - the Services panel transcript (`chrome/sheriff-services-civil-process.txt`).
3. `crt-co-otero-sheriff-civil-service`:
   - C.R.S. 30-1-104(1)(a.5), (b.5), (c.5), (d.5), (h.5)(I)-(II) and 30-1-105.5(1)-(2);
   - the fee guide's zone and per-attempt tables (`chrome/sheriff-civil-fees.txt`).
4. `crt-co-otero-sheriff-eviction-not-published`: C.R.S. 13-40-112(1)-(3) and 13-40-122(1)(a)-(c), (2), (2.5) and (3), against the VERIFIED `crt-co-summons-service` and `crt-co-writ-timing`.
5. `crt-co-16jd-ao-2021-01-virtual-decorum` (with `crt-co-otero-remote`):
   - the order's paragraph 2 and 2.a (`ocr/media-17743/` page images);
   - the Virtual Courtrooms page's prior-approval line;
   - C.R.S. 13-40-113.5(1)(a) and (2), and 13-40-113(4)(c).
