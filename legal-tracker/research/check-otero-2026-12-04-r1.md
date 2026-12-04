# Independent check, round 1: Otero County Court, Small Claims Division, 16th JD, Otero County Sheriff

Staging file: `legal-tracker/research/staging/court-otero.csv` (16 rows, all NEEDS_REVIEW). I checked it on 2026-12-04 from disk only. I fetched nothing and edited nothing but this report. I didn't draft the rows. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 16 checked. OK 10, MINOR 6, SERIOUS 0** (10 edits).

MINOR: `crt-co-16jd-ao-2021-02-conduct` (the signing date is legible on the page image), `crt-co-16jd-ao-2021-03-devices` (notes: the section headings are legible on the page image), `crt-co-otero-closures` (the cautious course isn't safe for a period counted back from an event), `crt-co-otero-sheriff-return-of-service` (no 14-day check for a county civil money summons), `crt-co-otero-sheriff-collection-fees` (notes: the "with publication" line against (r)), `crt-co-otero-sheriff-eviction-not-published` (13-40-112's victim-survivor rule left out and the mailing not tied to posting; citation missing the subsections the rule uses).

What I did:
- **Quotes.** I wrote my own script: it splits each quote on `[...]`, applies NFKC, folds curly quotes and dashes, and collapses whitespace. It searched `courts/otero/txt/`, `ocr/` and `chrome/`, the Douglas e-filing page, every `rules/lexis/` file cut at its "Annotations"/"ANNOTATION" heading (rule text only), and the C.R.S. 2026 titles 13, 18 and 30 with every ANNOTATION block and page header cut out. **All 186 pieces were found in rule, order, page, sheet or statute text; none only in an annotation.** Negative test: I planted four pieces ("at least ten days" for 112(3)'s seven, "Tuesday or Wednesday", the title 30 annotation "This section is penal and must be", and "$4.42" for Zone 6). All four were missed, as they should be, and one genuine (g) piece was found.
- **Pointer ids.** Every `crt-`, `co-` and `edu-` id in `rule`, `notes`, `citation` and `lease_row` exists in court-rules-CO.csv, the staging file or lease-clauses.csv (0 missing).
- **Page images.** I compared the OCR quotes with the scans. 2021-02 p. 2 matches the OCR; the word before "employees" is a smudge, and the signature line reads "Entered this 18th day of May 2021". 2021-03 pp. 2-3 match the OCR; the headings read "3. Media Exception in Designated Areas" and "4. Certain Recording and Photography Devices Prohibited", and the order was entered "this 18th day of May 2021". 2021-01's OCR is clean ("SO ORDERED this 26th day of March 2021"). The drafters' OCR question is settled: the quotes match the images.
- **Higher law read** (official 2026 C.R.S. on disk, rule text only): 13-40-111(1); 112 (all); 113(4)(c); 113.5 (all); 122 (all); 30-1-104 (all of (1), (1.5) and (2), letter by letter against the fee guide); 30-1-105.5; 30-1-106; 30-1-107; 30-1-116 (all). Court rules: C.R.C.P. 304(g); 305.5(h); 306(a); 312(a); 355 (all); 507; 511(b); 515 (all). The sheriff transcripts and the three orders were read in full.
- **Conflicts.** Each conflict is sized no wider than the texts, and in each the rule above controls; no lower layer switches off a higher one:
  - 2021-01's video requirement against 113.5(1)(a), limited to residential actions in county court, as 113.5(1)'s opening words limit it;
  - the virtual page's prior approval;
  - the fee-waiver e-filing bar (for the courts);
  - the balance refusal against 106(1);
  - per-attempt zone mileage, conditional on the operational period;
  - the non-refundable writ fee, conditional on actual expenses and the accounting.
- **Plain words.** No process words in `rule` beyond row ids and the site-search sentence in which-orders-govern, which the VERIFIED which-orders rows for the 6th, 9th, 10th, 11th and 21st JDs also carry. No row sends the landlord to the clerk or tells them to research the court.

**Drafters' questions, settled:**
1. **2021-01.** The video requirement is rightly called a conflict with 113.5(1)(a)'s "by phone or video". The row is right to leave the rescheduling sanction alone: rescheduling after a decorum violation isn't a default judgment for a disconnection under 113.5(2), and no text read bars it.
2. **Return dates.** The window point is right: "not less than seven days but not more than fourteen days" after issue is days 7-14, 8 consecutive days, so every weekday appears at least once. The row doesn't say evictions are included, and "unless holidays or closures" sizes it rightly.
3. **Clerk filing.** The cautious course fairly reads the county page: email is allowed only to "the appropriate county email address", and none is published.
4. **Closures.** Leaving the partial-day closure to the courts is right. Unlike La Plata's 3:00 p.m. early close of the clerk's office, this is a closure of "the Otero Combined Courts" for most of the day. The course, though, needs a line for a period counted back from an event (below).
5. **OCR.** Settled above.
6. **Per-attempt mileage.** `civil-service` sizes it rightly: (h.5)(II) charges a single fee "regardless of the number of attempts ... during a sheriff's operational period", and neither text defines the period. The 105.5(2) reading is rightly not a conflict. (2) displaces (1) only in what it names, and the guide charges no more than (1) plus (2) together. The VERIFIED La Plata, Douglas and Mesa rows read 105.5 the same way.
7. **Balance refusal.** `payment-and-balances` rightly calls it a conflict. 106(1) bars refusal "when offered or tendered the fees allowed by law for such service". The only statutory step for unpaid fees is suspending a billing account (106(3)), and 116(1) yields to 106. 107 makes violating 106 a misdemeanor; the row rightly doesn't rely on it.
8. **Writ refund.** `writ-fee` is right to make it conditional on (gg)'s actual expenses, its detailed accounting, (2)'s definition and 106(1).
9. **Collection lines.** `collection-fees` reads the two unheaded lines fairly. Both readings fit: $60.00 is within (cc) and (ee), and actual expenses fit (j). The (z) label is rightly a difference, not a conflict.
10. **Filing the return.** `return-of-service` is right that no rule read puts filing the return on the sheriff. 304(g)(1) has the sheriff certify the statement; 355(a)-(b) and 515(a) have the plaintiff prove service by the return.

---

## FINDINGS

### crt-co-16jd-which-orders-govern: OK

The three orders, their tags and dates match the listing. The addresses match the county and D16 pages. Notes are current with the sheriff rows.

### crt-co-16jd-ao-2021-01-virtual-decorum: OK

Matches the order, read in full in the OCR, and 113.5(1)(a) and (2). The conflict is limited to a residential action in county court.

### crt-co-16jd-ao-2021-03-devices: MINOR (notes: the headings are legible)

The rule matches the order (pages 1-3, checked against the images). The notes say the headings of sections 3 and 4 didn't OCR. They are legible on the page image.

In `notes`, replace:
> The headings of sections 3 and 4 didn't OCR; the row doesn't rely on them.
with:
> The headings of sections 3 and 4 didn't OCR; the page image (otero/ocr/media-17555/p-2.png) reads '3. Media Exception in Designated Areas' and '4. Certain Recording and Photography Devices Prohibited', and page 3 reads 'Entered this 18th day of May 2021'; the row doesn't rely on the headings.

### crt-co-16jd-ao-2021-02-conduct: MINOR (the signing date)

The page image (`otero/ocr/media-17553/p-2.png`) reads "Entered this 18th day of May 2021". The row can give the full date.

In `rule`, replace:
> (Prohibited Conduct in Court Facilities, May 2021)
with:
> (Prohibited Conduct in Court Facilities, May 18, 2021)

In `citation`, replace:
> (May 2021; media/17553)
with:
> (May 18, 2021; media/17553)

In `notes`, replace:
> The signature line's day doesn't OCR ('thisagthday of May 2021'); the listing dates it 05/18/2021, the same as 2021-03.
with:
> The signature line's day doesn't OCR ('thisagthday of May 2021'); the page image (otero/ocr/media-17553/p-2.png) reads 'Entered this 18th day of May 2021', the date the listing gives (05/18/2021), the same as 2021-03. The word before 'employees' is a smudge on the image too.

### crt-co-otero-clerk-filing: OK

The county page, location page, e-filing page and 113.5(1)(b) match. The course matches the VERIFIED Montrose row.

### crt-co-otero-civil-return-dates: OK

13-40-111(1), 112(3) and 312(a) keep their exceptions.

### crt-co-otero-remote: OK

113(4)(c), 113.5(1)(a) and (2) match.

### crt-co-otero-closures: MINOR (the cautious course for a period counted back from an event)

306(a)(1)-(2) match. Suppose the partial-day closure is a day "when the court is closed". Then a period counted back from an event, such as service at least 7 days before a return, whose last day falls on that day moves to the day before. "Don't count on a partial-day closure to move a deadline" then reads as "finish on that day", which could be one day late. Finishing by the day before is safe under both readings.

Replace:
> don't count on a partial-day closure to move a deadline, and file during the hours the courthouse is open that day;
with:
> don't count on a partial-day closure to move a deadline: for a period counted after an event, file during the hours the courthouse is open that day, and for one counted back from an event (such as service at least 7 days before a return) whose last day falls on a partial-day closure, finish by the day before, which is safe whether or not that day counts as a legal holiday;

### crt-co-otero-self-help: OK

### crt-co-otero-sheriff-civil-service: OK

(a.5), (b.5), (c.5), (d.5), (h.5)(I)-(II), 105.5(1)-(2) and 109 match. I checked the zone figures as miles x $0.53 (Zones 1, 2, 6, 7) and the per-attempt columns. The $39.24 example is right.

### crt-co-otero-sheriff-payment-and-balances: OK

106(1)-(3), 109, 116(1) and 112(3) match. 116(2)-(3) don't apply to a landlord.

### crt-co-otero-sheriff-return-of-service: MINOR (the money-case check)

The landlord line checks the 7-day eviction and 15-day small claims service times but not a county civil money summons. The Otero sheriff serves that summons at the same $35.00, and 355(a), already quoted in the row, needs a return showing service at least 14 days before the appearance date.

Replace:
> or at least 15 days before trial in small claims,
with:
> at least 14 days before the appearance date for a county civil money summons (C.R.C.P. 355(a)), or at least 15 days before trial in small claims,

### crt-co-otero-sheriff-writ-fee: OK

(gg), (2), 106(1), 109 and 116(1) match. 122(1)(c) is stated in its own row.

### crt-co-otero-sheriff-collection-fees: MINOR (notes: the "with publication" line)

Each letter matches its description: (a.5), (b.5), (f), (g), (j), (k), (m), (r), (s), (t), (x), (y), (z), (cc), (dd), (ee), (ff). The guide's "*with publication | $30.00 - Plus actual expenses" fits (r) only where the added amount is the advertising's actual cost. That is worth a line in the notes; the rule's wording ("up to $30 besides the actual cost of the advertising") is already right.

In `notes`, replace:
> 'Deed of Sale of Real Estate' is the heading of the $40.00 line.
with:
> 'Deed of Sale of Real Estate' is the heading of the $40.00 line. The 'with publication' line ('$30.00 - Plus actual expenses') fits (r) where the added amount is the actual cost of the advertising, which (r) allows besides the $30; (2) defines 'actual expenses' as personnel and processing costs, which (r) caps at $30, so an addition beyond the advertising's cost wouldn't fit (checker, round 1).

### crt-co-otero-sheriff-eviction-not-published: MINOR (13-40-112's conditions; citation)

The row's summary of service leaves out two things:
- 13-40-112(1): a tenant who has told the landlord they are a victim-survivor may be served only personally;
- 112(2): the mailing comes "In addition" to posting.

The VERIFIED `crt-co-summons-service`, whose wording the notes say is followed, states both. The rule also relies on 122(1)(a) (48 hours) and 122(2) (immunity), which the citation leaves out.

Replace:
> the summons is served personally, or by posting after diligent effort, with the landlord mailing a copy by the next business day after filing, at least seven days before the appearance date (crt-co-summons-service;
with:
> the summons and complaint are served personally, or, if a person qualified to serve can't make personal service after diligent effort, by posting them in a conspicuous place on the premises, and then the landlord must also mail a copy of the summons and complaint first-class to the tenant at the premises no later than the next business day after filing; a tenant who has told the landlord they are a victim-survivor may be served only personally; service is made at least seven days before the appearance date (crt-co-summons-service;

Replace:
> and mail the copy yourself by the next business day after filing;
with:
> and mail the copy yourself by the next business day after filing, since that mailing is needed if service ends up being by posting and can't be made later; if a tenant has told you they are a victim-survivor, tell the sheriff that only personal service may be made;

In `citation`, replace:
> C.R.S. 13-40-112(3), 13-40-122(1)(b)-(c), (2.5), (3)
with:
> C.R.S. 13-40-112(1)-(3), 13-40-122(1)(a)-(c), (2), (2.5), (3)

### crt-co-otero-sc-not-published: OK

507, 511(b) and 515(a) match. The guide's small claims line matches the transcript.
