# Independent check, round 2: Otero County Court, Small Claims Division, 16th JD, Otero County Sheriff

Staging file: `legal-tracker/research/staging/court-otero.csv` (16 rows, all NEEDS_REVIEW). I checked it on 2026-12-04 from disk only. I fetched nothing and edited nothing but this report. I didn't draft the rows or run round 1. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 16 checked. OK 9, MINOR 7, SERIOUS 0** (13 edits).

MINOR: `crt-co-16jd-ao-2021-02-conduct` (two OCR misreadings still in the quote), `crt-co-16jd-ao-2021-03-devices` (notes: round 1 not recorded), `crt-co-otero-closures` (the "day before" course fails for a closure on a Monday), `crt-co-otero-sheriff-return-of-service` (the non-service line gives only the eviction's 7 days), `crt-co-otero-sheriff-collection-fees` (notes: round 1 not recorded), `crt-co-otero-sheriff-eviction-not-published` (13-40-112(1)-(2) stated and cited but not quoted), `crt-co-otero-sc-not-published` (the magistrate objection's "at least"). Each of the six rows round 1 changed also gets the round 1 record in `notes`, as in the Montrose and La Plata rounds.

What I did:
- **Round 1's fixes.** I parsed all 10 fix blocks in `check-otero-2026-12-04-r1.md` and checked each against its row and field. All 10 "with" texts are in place word for word. Each "old" text is gone, except in the two edits that only add text (return of service, collection-fees notes), where the old text is part of the new one. None added an error. I re-read each one against its source:
  - 2021-02 "May 18, 2021": confirmed. I viewed the page image `otero/ocr/media-17553/p-2.png`.
  - Closures: the backward-counting line is right in principle, but the "day before" wording needs a weekend qualifier (below).
  - Return of service: C.R.C.P. 355(a)'s 14 days, right.
  - Collection fees: the (r) note matches (r) and (2).
  - Eviction not published: 13-40-112(1)-(3) and 122(1)(a)-(c), (2) were read in the 2026 text and match. The rule now matches the VERIFIED `crt-co-summons-service` word for word.
- **Quotes.** I wrote my own script; it isn't the drafter's or round 1's. It splits each quote on `[...]`, applies NFKC, folds curly quotes and dashes, and collapses whitespace. It searched these sources:
  - `courts/otero/txt/`, `ocr/*.txt` and `chrome/`, plus the Douglas e-filing page;
  - every `rules/lexis/` file cut at its first "Annotations"/"ANNOTATION" heading (rule text only);
  - C.R.S. 2026 titles 13, 18 and 30, with every ANNOTATION block (heading to the next section) and the page headers cut out.

  **All 186 pieces are found in rule, order, page, sheet or statute text, and none only in an annotation.** Negative test: four planted pieces were all missed, as they should be: "not less than ten days but not more", "Tuesday or Wednesday at 2:30", "$4.42", and the title 30 annotation "This section is penal and must be" (present once in the raw file). One genuine (h.5)(II) piece was found. I applied this report's fixes to a scratch copy, and all 190 pieces are found the same way. The four new ones are 13-40-112(1)-(2) text.
- **Page images.** I viewed `media-17553/p-2.png`. The enforcement paragraph reads "18-9-111" and the clothing line ends "including shoes." with a period. The quote still carries the OCR's "18-9-1 11" and "shoes,", although the notes say the quote is cut around the damage (fix below). The word before "employees" is a smudge, as round 1 found. I read the 2021-01 and 2021-03 OCR texts in full against the rows. Every restated item matches: the examples of disruptions, the dress lines, the facilities covered and excluded, and the GoPro and surreptitious devices.
- **Pointer ids.** Every `crt-`, `co-` and `edu-` id in `rule`, `notes`, `citation` and `lease_row` exists in court-rules-CO.csv, the staging file or lease-clauses.csv (0 missing). Every statewide row a `rule` points to is VERIFIED. Every "old" text below occurs exactly once in its row and field (machine-checked).
- **Higher law read** (the official 2026 C.R.S. on disk, rule text only):
  - C.R.S.: 13-40-111(1), 112 (all), 113.5 (all), 122 (all); 30-1-104 (all of (1), (1.5) and (2)), 105.5, 106, 107, 108, 109, 116.
  - The sheriff's fee guide: every line, against its paragraph. I recomputed every zone figure as round-trip miles x $0.53 (all nine zones) and every per-attempt column (one-attempt fee x n). The $39.24 example is right.
  - Statewide rows compared: `crt-co-summons-service`, `crt-co-writ-timing`, `crt-co-writ-pets`, `crt-co-complaint-remote-and-type`, `co-rule-306-a-time-computation`, `co-rule-511-b-small-claims-magistrate`, `co-cjd-23-03-trials-in-person`, `crt-co-form-jdf105-remote-48-hours`.
  - VERIFIED county rows compared: `crt-co-la-plata-closures`, `crt-co-la-plata-sheriff-civil-service`, `crt-co-la-plata-sheriff-eviction-service`, `crt-co-montrose-sheriff-civil-service`, `crt-co-montrose-remote`.
  - The e-filing page's "register" and "Opt-In" lines support the clerk-filing row's e-filing step.
- **Conflicts.** Each is sized no wider than the texts, and in each the rule above controls:
  - 2021-01's video requirement against 113.5(1)(a), limited to residential county court actions, as 113.5(1)'s opening words limit it;
  - the virtual page's prior approval;
  - the fee-waiver e-filing bar (left to the courts);
  - the balance refusal against 106(1);
  - the per-attempt zone mileage, conditional on the operational period;
  - the non-refundable writ fee, conditional on actual expenses and the accounting.

  No lower layer switches off a higher one. The 105.5(2) reading and the (z) label are rightly differences, not conflicts.
- **Plain words; the clerk.** `rule` has no process words beyond row ids and the site-search sentence, which the VERIFIED which-orders rows also carry. No row sends the landlord to the clerk. The sheriff rows point to the sheriff's own fee line for fee questions, as the VERIFIED La Plata and Montrose sheriff rows do.
- **Notes.** The six rows round 1 changed still end "Drafted 2026-12-04; no independent check yet." without the round 1 record that the Garfield, La Plata and Montrose rows carry. Fixes are below, one per row; the 2021-02 one is folded into that row's finding. Unchanged rows keep the drafting line, as in the earlier units.

---

## FINDINGS

### crt-co-16jd-which-orders-govern: OK

The three orders, their tags and listing dates, the three courthouse addresses and the "No results found." sentence match. The notes are current with the sheriff rows.

### crt-co-16jd-ao-2021-01-virtual-decorum: OK

The rule matches the order's OCR, read in full. It also matches 113.5(1)(a) and (2). The conflict is limited to a residential action in county court, and the landlord line's 48-hour step matches `crt-co-form-jdf105-remote-48-hours`.

### crt-co-16jd-ao-2021-03-devices: MINOR (notes: round 1 not recorded)

Round 1's notes edit holds (the headings and the signing date as the image reads them). The rule matches the order: the facilities covered and excluded, courtroom devices off "unless otherwise authorized by the Court", the other areas, media, the prohibited devices and enforcement.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-otero-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-16jd-ao-2021-02-conduct: MINOR (two OCR misreadings in the quote; notes)

Round 1's date fix holds: the page image reads "Entered this 18th day of May 2021". The rule matches the order. But the quote still carries two OCR misreadings the image doesn't have. The image reads "18-9-111", while the quote has the OCR's "18-9-1 11". The image reads "including shoes." with a period, while the quote has "shoes,". The notes say the quote is cut around the damage, which is true only of the "employees" smudge. Cut around both, as the Montrose round 1 did for its OCR misreadings.

In `quote`, replace:
> This specifically includes enforcement of 18-9-1 11 and 18-9-117, C.R.S., and enforcement
with:
> This specifically includes enforcement of [...] and 18-9-117, C.R.S., and enforcement

In `quote`, replace:
> appropriately and fully clothed, including shoes, [...]
with:
> appropriately and fully clothed, including shoes [...]

In `notes`, replace:
> The OCR reads the statute '18-9-1 11' (18-9-111) and garbles the words before 'employees' ('swrsemployees'); the quote is cut around the damage,
with:
> The OCR reads the statute '18-9-1 11' (18-9-111, as the page image reads) and 'shoes,' (the image reads 'shoes.'), and garbles the words before 'employees' ('swrsemployees'); the quote is cut around all three (round 2),

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-otero-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-otero-clerk-filing: OK

These match: the county page, the location page, the e-filing page (including "register" and "Opt-In", which the landlord line's later e-filing step relies on) and 113.5(1)(b). The course matches the VERIFIED Montrose row.

### crt-co-otero-civil-return-dates: OK

13-40-111(1), 112(3) and 312(a) keep their exceptions. The window point is right: days 7 to 14 are 8 consecutive days. The money-case 14 days is right.

### crt-co-otero-remote: OK

113(4)(c), 113.5(1)(a) and (2) match. The wording matches the VERIFIED Montrose and La Plata remote rows.

### crt-co-otero-closures: MINOR (round 1's "day before" fails for a closure on a Monday)

Round 1's point is right: for a period counted back from an event, a deadline on a day that may be a legal holiday must be met earlier. But C.R.C.P. 306(a) runs the period "until the end of the next day which is not a Saturday, a Sunday, or a legal holiday", counting backward for a period measured before an event. Take a partial-day closure on a Monday. If it counts as a legal holiday, the last day becomes the Friday before, and "the day before" (Sunday) would be two days late. Every closure now listed is on a Friday (December 4, December 25, January 1), but the rule is written for any partial-day closure.

Replace:
> finish by the day before, which is safe whether or not that day counts as a legal holiday;
with:
> finish by the last earlier day that isn't a Saturday, Sunday or legal holiday (the day before, for a closure on a Tuesday to Friday), which is safe whether or not that day counts as a legal holiday;

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-otero-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-otero-self-help: OK

Both pages' phones are given, the coordinator and links match, and the statewide pointers are VERIFIED.

### crt-co-otero-sheriff-civil-service: OK

Each fee line matches its paragraph:
- the $35.00 / $20.00 / $60.00 / $20.00 lines match (a.5), (b.5), (c.5) and (d.5);
- the zone figures are miles x $0.53 for all nine zones, and the per-attempt columns are exact;
- (h.5)(I)-(II), 105.5(1)-(2) and 109 match.

The per-attempt point is rightly conditional on the operational period, which neither text defines.

### crt-co-otero-sheriff-payment-and-balances: OK

These match: 106(1)-(3), 109, 116(1) (its "Except as provided in section 30-1-106" is carried) and 112(3). The conflict is sized to refusing a paper whose fee is tendered in full. "Person entitled to such service" is rightly left to the courts in the notes, with a course that works either way.

### crt-co-otero-sheriff-return-of-service: MINOR (the non-service line gives only the eviction's time)

Round 1's 14-day money-case check holds and matches 355(a). The row's check line now covers three case types: 7 days for an eviction, 14 for a county money case and 15 for small claims. But its last line, for a return of non-service, still gives only the eviction's "at least seven days before the appearance date". In a money case or small claims, service at 7 days would be too late.

Replace:
> service must still be made at least seven days before the appearance date in the summons, or the case needs a summons with a later appearance date.
with:
> service must still be made within the time above (at least 7, 14 or 15 days ahead), or the case needs a later appearance or trial date.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-otero-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-otero-sheriff-writ-fee: OK

(gg) (its $200, the two-hour exception, the accounting condition and the once-per-location transportation), (2), 106(1), 109 and 116(1) match. The refund point is rightly conditional.

### crt-co-otero-sheriff-collection-fees: MINOR (notes: round 1 not recorded)

Round 1's (r) note holds. I checked every line against its paragraph again:
- service and return lines: (a.5), (b.5), (f), (g);
- levy lines: (j), (k);
- certificates and deed: (m), (s), (dd), (ff), (t);
- advertising and execution: (r), (cc), (ee);
- commissions: (x), (y), (z), with the rates and caps exact.

The (z) label is rightly a difference.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-otero-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-otero-sheriff-eviction-not-published: MINOR (13-40-112(1)-(2) not quoted; notes)

Round 1's fix holds. The rule now states 112(1) (only personal service for a tenant who gave notice of being a victim-survivor) and 112(2) (posting after diligent effort, with the mailing "In addition"), and the citation names them. The quote, though, still holds only 112(3). Every other statute the rule states is quoted, so add 112(1)-(2) to the quote.

In `quote`, replace:
> [...] Personal service or service by posting shall be made
with:
> [...] If a defendant provides the plaintiff with written or actual notice that the defendant is a victim-survivor of unlawful sexual behavior, stalking, domestic violence, or domestic abuse, the plaintiff shall only perfect service through personal service to the defendant who provided the written or actual notice. [...] if personal service cannot be made upon the defendant by a person qualified under the Colorado rules of civil procedure to serve process, after having made diligent effort to make the personal service, the person may make service by posting a copy of the summons and the complaint in some conspicuous place upon the premises. In addition, the plaintiff shall mail, no later than the next business day following the day on which the plaintiff files the complaint, a copy of the summons, [...] and a copy of the complaint to the defendant at the premises by postage prepaid, first-class mail. [...] Personal service or service by posting shall be made

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-otero-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-otero-sc-not-published: MINOR (the magistrate objection's "at least")

507 and 515(a) match, and so does the guide's small claims line. The rule says a party "may object in writing seven days before the first scheduled trial date". The VERIFIED `co-rule-511-b-small-claims-magistrate` reads the rule's "seven days prior to" with the cautious course "at least seven days before", so the row should follow it.

Replace:
> a party may object in writing seven days before the first scheduled trial date
with:
> a party may object in writing at least seven days before the first scheduled trial date
