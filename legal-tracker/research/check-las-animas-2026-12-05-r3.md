# Independent check, round 3 (final): Las Animas County Court, its Small Claims Division and the 3rd JD

Staging file: `legal-tracker/research/staging/court-las-animas.csv` (10 rows, all NEEDS_REVIEW): 2 rows for the 3rd Judicial District, District Court, 7 for Las Animas County Court (two of them statute-only sheriff rows) and 1 for its Small Claims Division. Round 1's 26 staging edits and 3 contact edits and round 2's 4 staging edits and 2 contact edits are applied. I checked it on 2026-12-05 from disk only. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I didn't draft the rows or do rounds 1 or 2. I read every row whole (`rule`, `quote`, `citation`, `notes`) and the 7 Las Animas contacts (lines 235-241 of `court-contacts-CO.csv`).

**Counts: 10 checked. OK 7, MINOR 3, SERIOUS 0** (6 staging edits; no contact edits).

Round 2's four fixes hold, with one exception. Its zone-fee course fix took one side of an open question. 30-1-105.5(2) gives a zone county "the single zone- or zip code-based mileage fee for the first process", and it doesn't say whether the $35 service fee is charged on top. The VERIFIED `crt-co-teller-sheriff-service-fees` leaves that to the courts. The Las Animas course assumes the $35 is charged too. That is the "a fix can add a new error" pattern, though only a minor one: it widens a bill-checking ceiling.

The other two findings are about counting backward. The money-case course says "serve at least 14 days before it" but doesn't repeat the backward count with Columbus Day and closed days, which the rule text states and the VERIFIED Chaffee row's course spells out. The small claims course counts the 15 days back only by pointing to a statewide row, and it doesn't quote or cite Rule 306.

What I did:
- **Quotes.** My own script (`python3 -I`, paths as arguments, in `/tmp/claude-1000/s/955936699601/scratchpad/chk-las-animas-r3/`), not the drafter's, round 1's or round 2's.
  - Normalization: NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs and no-break spaces handled; whitespace collapsed. Each quote is split on `[...]`. Each piece was tried three ways: as is, with a lowercase hyphen at a line break joined, and with that hyphen kept (for "victim-survivor").
  - Sources: the Las Animas `txt/` copies (search pages excluded; the 18-06 transcript, not the empty scan text) and my own tag strip of the saved HTML; the Eagle copy of `e-filing-non-attorneys.txt`; every `rules/lexis/*.txt` except the C.R.S. copies, cut at the "Annotations" line; C.R.S. 2026 titles 13, 18, 24, 30 and 38, with page headers removed and every ANNOTATION block cut to the next section heading.
  - **All 163 pieces are found, 0 missing**, each in the source its citation names. 18-9-117 is only in title 18. The small claims rules are only in `small-claims-5xx.txt`. 13-40-110(3.5) and 122(1)(a.5) are only in title 13. 105.5(2) is only in title 30. Each page piece is in its own page.
  - **Planted negatives: 27 near misses, all caught.** Aimed at round 2's fixes:
    - 18-06's date: "2019"; "Chief Judge" without "District"; "Appell"; the date and signature run together without "BY THE COURT";
    - 18-9-117: "class 1 petty offense"; "posted" without "prominently";
    - e-filing page: "you can E-File if you have received a fee waiver"; "An Eviction case can be started in CCE";
    - 13-40-112(2): "the second business day"; "serves the complaint";
    - 105.5(2): "for each process"; "fifteen dollars"; "same time or place";
    - (h.5)(II): "number of papers".

    Also caught:
    - pages: "does accept fax filings"; a 9:30 a.m. return; 719-846-3371; Courtroom C code 2664 599 8624##; 719-497-8225;
    - Rule 306(a): "Indigenous Peoples Day"; "forward when measured before"; "including Saturday or Sunday";
    - other rules and statutes: 21 days in Rule 312(a); ten days in Rule 504(a); 35 days for the appearance date; Columbus Day as the first Monday in 24-11-101; "next succeeding business day" in 24-11-110.
  - **Controls:** 4 positive controls found ("Dated September 26, 2018"; 105.5(2)'s whole sentence; the fee-waiver line; Rule 306's Columbus Day). Title 13's annotation-only "An actual appearance always cures a" is present in the raw file and absent once annotations are cut.
  - **With my edits applied to a scratch copy:** every old text occurs once in its row (machine-checked), applied in order; the edited file has 166 pieces, 0 missing (the 3 added Rule 306 pieces are the ones the returns and which-orders rows already quote).
- **Order of pieces.** Every multi-piece run from one statute or order is in the source's order, except for steps back to an earlier subsection of the same title, which follow the rule text (as round 2 found). Three page quotes reorder whole listing entries: 18-06 before 22-09 on the order listing, the payment-plan line after the payment options on D03, and the coordinator before the family facilitator on Judges and Staff. Each piece is a self-contained entry, so nothing is misattributed; no fix needed.
- **Round 2's fixes, read against the text:**
  - **18-06 quote order:** the transcript ends "Dated September 26, 2018 / BY THE COURT: / [signature] / Claude W. Appel, Chief District Judge" (lines 121-127), and the quote now runs date, signature, then 18-9-117(1), (2), (3)(a) in the statute's order. I read 18-9-117(1)-(3) whole; the petty-offense sentence and the posted-notice condition match. It holds.
  - **Fee-waiver sentence:** "file those later papers at the counter or by mail (a new eviction still at the counter)" is now limited to papers after the case is open. It agrees with the counter course and with 13-40-112(2)'s "no later than the next business day following the day on which the plaintiff files the complaint". It holds.
  - **Zone fee once for co-tenants served together:** right as far as it goes. Read against 30-1-105.5(1)-(2) whole, (2) replaces (1)'s rule in a zone county, and it names only the zone mileage fee and $10 for each later paper. The fix's "$35 for the first paper ... (in a zone county, the zone's single mileage fee is charged for the first of those papers only)" assumes the $35 is still charged on top. That is one reading. The VERIFIED Teller row (Teller round 3) says "whether (2) there replaces only (1)'s mileage charge or its service-fee charge as well is for the courts". Fix below.
  - **Contact edits, lines 235 and 238:** both now keep a new eviction at the counter, with 13-40-112(2) cited and `crt-co-las-animas-clerk-filing` named. Line 238 offers mail only for money and small claims cases, and says later eviction papers may be e-filed but not with a fee waiver. Both agree with the row. They hold.
- **Counts before an event (Rule 306(a)):**
  - **Calendar:** I recomputed every weekday issue date from 2026-12-01 to 2027-12-31. The holidays were 24-11-101(1)-(2) (Sunday-to-Monday shifts included) plus Rule 306(a)(2)'s second Monday in October. Taking the latest open weekday in the 7-to-14-day window as the return and counting the 7 days back past weekends and holidays, the landlord always has at least 4 calendar days to serve (fewest: issue dates the week of a Monday holiday, for example January 4 and 11, 2027). The row's claim that the every-weekday docket doesn't force same-day service holds.
  - **The example:** October 18, 2027 is a Monday, October 11, 2027 is the second Monday in October, and October 8, 2027 is a Friday. It holds.
  - **The eviction course:** it counts "as above", with Columbus Day and closed days.
  - **The money and small claims courses:** gaps, fixed below.
- **Pointers.** Every `crt-`, `co-` and `edu-` id in the ten rows and the 7 contacts exists in `court-rules-CO.csv`, the staging file or `lease-clauses.csv` (machine-checked; "co-tenant" excluded). No staging id is already merged; only the three unit courts are used; `lease_row` is blank on all ten; all are NEEDS_REVIEW.
- **Read whole:** C.R.S. 18-9-117; 13-40-110(1); 13-40-112; 24-11-101; 30-1-105.5; 30-1-106(1); C.R.C.P. 306 and 312(a)-(b) (rule text); C.R.C.P. 501 and 504; 411(a)-(d) (opening); the end of the 18-06 transcript; and these VERIFIED rows: `crt-co-chaffee-returns`, `crt-co-teller-sheriff-service-fees`, `crt-co-summit-sheriff-service-fees`, `crt-co-summit-sc-not-published`, `crt-co-eagle-sc-not-published`, `crt-co-moffat-sc-tuesday-returns` and `co-rule-306-a-time-computation`. I also read `docs/court-research.md` and the decision-log sections named in the prompt.

---

## FINDINGS

### crt-co-3jd-which-orders-govern: OK

Round 1's and round 2's work holds. The listing has 18-06 and 22-09 only. The rest matches its pages:
- the judges and Court Executive;
- the Walsenburg address (D03 page, line 150);
- 22-09's five business days and Attachment A;
- Rule 306(a)(1)-(2), including the backward count and the closed-day clause.

The void-search sentence is in notes only.

### crt-co-3jd-ao-2018-06-devices: OK

Round 2's reorder is right: date, then signature, then the statute, each in its source's order. Every statement is at the order's width (consent exceptions, the presiding officer's approval, attorneys only, contempt, confiscation, and search by consent or warrant). 18-9-117 is measured as in the VERIFIED Moffat row, with (2)'s notice condition and (3)(a)'s petty offense. The course (phone off in the courtroom, no recording anywhere, printed exhibits, ask before using a device) is narrower than the order and safe.

### crt-co-las-animas-clerk-filing: OK

Round 2's fee-waiver fix holds (above). The address, hours, phone, fax and "does NOT accept fax filings", the clerk, the collections block (the payment plan's $25 limited to fines at sentencing), the three e-filing lines, and 13-40-112(2), 113.5(1)(b) and (e) all match their sources. The course is safe under every reading: a new eviction at the counter; money and small claims complaints by mail only "early enough to arrive before any deadline"; no fax or email.

### crt-co-las-animas-returns: MINOR (the money-case course doesn't repeat the backward count)

The eviction part is right and safe. It covers:
- 13-6-501(5); 13-40-110(3.5), 111(1), 112(1)-(3), 113(4)(a), 115(1);
- 24-11-101(1)-(2), 24-11-110;
- C.R.C.P. 303.1(b), 304(b)(2), (c), 306(a), 355(a)-(b).

The latest-weekday return date, service "counted as above" with Columbus Day and closed days, service in hand after victim-survivor notice, the disclosure and the alias summons all match their sources. The calendar claim and the October 2027 example hold.

The gap: the rule text says the money case's 14 days are "counted backward the same way", but the course says only "serve at least 14 days before it". A landlord following the course alone could serve on the fourteenth day before when that day is Columbus Day, the second Monday in October. 24-11-101 doesn't make that a holiday, but Rule 306(a)(2) does, so service that day would be late under Rule 306(a)(1). This is the same gap Chaffee round 1 found in an eviction course. The VERIFIED `crt-co-chaffee-returns` course says "counted backward the same way" and gives the holidays. The fix states the count in the course. It is already quoted and cited (Rule 306(a), 312(a)).

Replace:
> far enough out to leave time to serve, and serve at least 14 days before it;
with:
> far enough out to leave time to serve, and serve at least 14 days before it, counted backward the same way (if the fourteenth day before is a Saturday, Sunday, legal holiday under 24-11-101 or Rule 306(a)(2), the second Monday in October included, or a day the court is closed, by the last earlier day that isn't one);

### crt-co-las-animas-remote: OK

The prior-approval sentence and 13-40-113.5(1)(a), (2), 113(4)(c) and Rule 343(i) are quoted on both sides, and the statute controls in a residential county court eviction. The Courtroom C code, Magistrate Williams's code and 415-655-0001 match the virtual page (lines 127 and 163). The course (complaint choice, JDF 105 at least 48 hours ahead, be ready to appear in person, the court's own connection information) is safe under every reading.

### crt-co-las-animas-self-help: OK

Sam Benson (719-497-8252, both counties), Kerry Gabrielson (719-497-8246) and the Important Links match the pages. The coordinator is asked only for forms and procedure; no row sends the landlord to the clerk.

### crt-co-las-animas-mediation-not-published: OK

The three affidavit grounds match 13-40-110(1)(a)(I), (II)(A)-(B) and (III)(A)-(B), read whole. (d)'s affirmative defense and dismissal without prejudice are quoted. "Doesn't wait for the tenant to ask" follows from (I) and (c) (the landlord requests it). The course is safe.

### crt-co-las-animas-sheriff-service-not-published: MINOR (round 2's zone-fee fix assumes one reading of 30-1-105.5(2))

The rest of the row holds:
- 30-10-515; 30-1-104(1)(a.5), (b.5), (h.5)(I)-(II), (2); 106(1); 108; 109; 116(1);
- the notice-to-quit and co-tenant questions as in the VERIFIED Summit rows;
- C.R.C.P. 304(c), (d)(1) and 13-40-112(1)-(3), 115(1);
- the process-server course.

The gap: 105.5(1) applies "Except as provided in subsection (2)". In a zone county, (2) says the sheriff "shall charge the single zone- or zip code-based mileage fee for the first process and an additional ten dollars for each subsequent process served", and doesn't say whether (a.5)'s service fee is also charged for the first process. The VERIFIED `crt-co-teller-sheriff-service-fees` states this as open ("whether (2) there replaces only (1)'s mileage charge or its service-fee charge as well is for the courts"). Round 2's course fix says the zone fee is charged for the first paper only, and it keeps "no more than $35 for the first paper served". That sets a ceiling of $35 plus the zone fee, which is right only under one reading. The fix states the open question in the rule text and the course. A landlord comparing a bill then knows the $35 on papers served together in a zone county isn't settled.

Replace:
> it charges the highest fee (or, in a zone county, the single mileage fee) for the first process and $10 for each one after (30-1-105.5(1)-(2));
with:
> it charges the highest fee (or, in a zone county, the single mileage fee) for the first process and $10 for each one after (30-1-105.5(1)-(2)), and whether (2) in a zone county replaces only (1)'s mileage charge or the service fee for the first process as well is for the courts;

Replace:
> (in a zone county, the zone's single mileage fee is charged for the first of those papers only, 30-1-105.5(2))
with:
> (in a zone county, the zone's single mileage fee is charged for the first of those papers only, and whether the $35 is also charged for the first is for the courts, 30-1-105.5(2))

### crt-co-las-animas-sheriff-writ-not-published: OK

13-40-122(1)(a)-(c), (a.5), (2)-(4), (2.5); 115(3); 30-1-104(1)(gg) with both readings; (1.5)'s "shall contract" and its execution sentence; (2); 106(1); 109; 116(1); and the lien caution with 38-20-102(3)(a) and 38-20-116(1)-(2) all match their sources and the VERIFIED Summit writ row. The 30-day exceptions attach to the benefits 30 days only. The course is safe under every reading.

### crt-co-las-animas-sc-not-published: MINOR (the 15-day count before trial isn't stated, quoted or cited in the row)

Venue (13-6-411.5(1)-(2) with lesson 6's cautious course), 13-6-407(2)(b), 410, Rules 504(a), 507, 511(b), 515(a), 519 and (b.5) are at their width and quoted. The service course stays within Rule 504(b).

The gap: the course says "counted back from the trial date as co-rule-306-a-time-computation describes". That pointer is right (the VERIFIED row names Columbus Day and closed days), but the row itself doesn't say how the count works, and it neither quotes nor cites Rule 306. The returns row states the count, and Clear Creek round 2 made the same fix to its small claims row. Small claims rules are "additions to C.R.C.P." (Rule 501(a)), and counting back with Rule 306's list is the cautious course whichever count governs Rule 504(a). The fix states the count, points to the returns row for the 24-11-101 holidays, and adds the Rule 306(a) quote and citation.

Replace:
> have the summons served at least 15 days before trial, counted back from the trial date as co-rule-306-a-time-computation describes,
with:
> have the summons served at least 15 days before trial, counted back from the trial date (if the fifteenth day before is a Saturday, Sunday, legal holiday or a weekday the court is closed, by the last earlier day that isn't one; the legal holidays are those crt-co-las-animas-returns lists, Rule 306(a)(2)'s second Monday in October included; C.R.C.P. 306(a); co-rule-306-a-time-computation),

Replace:
> actual expenses, but not more than twenty dollars;
with:
> actual expenses, but not more than twenty dollars; [...] The “next day” is determined by continuing to count forward when the period is measured after an event and backward when measured before an event. [...] the second Monday in October, observed as Columbus Day; [...] the twenty-fifth day of December, observed as Christmas Day, and any other day except Saturday or Sunday when the court is closed.

Replace:
> C.R.C.P. 504(a), 507, 511(b), 515(a), 519
with:
> C.R.C.P. 306(a), 504(a), 507, 511(b), 515(a), 519

---

## Contact edits

None. I checked lines 235-241 field by field against the saved pages (machine grep):
- the phones: 719-846-3316, 719-846-3317, 719-497-8242, 719-497-8267 (location fax, not a filing route), 719-793-7100, 719-497-8252 and 719-497-8246;
- the emails;
- the five virtual codes (Berumen in Courtroom C; Fowler, Mann, McKisson and Williams in Courtroom D);
- the Walsenburg address (D03 page) and Room 301.

Round 2's line 235 and 238 edits hold (see above). Line 241's "at the counter or by mail" is for small claims, which may be mailed. None sends the landlord to the clerk with questions.

---

## Spot-check

Five high-stakes rules, read against the official text:
1. **C.R.S. 30-1-105.5(1)-(2) with 30-1-104(1)(a.5), (h.5)(II).** (1) yields to (2) in a zone county. (2) charges the single zone fee for the first process and $10 for each later one, and is silent on (a.5)'s fee. The service row matches with the fix above.
2. **C.R.C.P. 306(a)(1)-(2) with C.R.S. 24-11-101(1)-(2).** Checked:
   - the backward count before an event;
   - Rule 306's list naming the second Monday in October;
   - the closed-day clause;
   - 24-11-101's first-Monday Cabrini day and Sunday-to-Monday shift.

   The which-orders and returns rows match; the money and small claims courses match with the fixes.
3. **C.R.S. 18-9-117(1)-(3) against 18-06's text and signature block.** The order limits conduct in a public building (matter (b)). Checked (2)'s "prominently posted at all public entrances" or "actually first given" condition and (3)(a)'s petty offense ((3)(b) is for fire orders only). The devices row matches.
4. **C.R.S. 13-40-112(1)-(4).** Checked:
   - personal service only after victim-survivor notice;
   - posting only after diligent effort;
   - the plaintiff's first-class mailing by the next business day after filing;
   - service at least seven days before;
   - "business days" excluding legal holidays.

   The clerk-filing, returns and sheriff-service rows and contact lines 235 and 238 match.
5. **C.R.C.P. 312(a) and 504(a).** Checked: the appearance date no more than 63 days after issuance, with service at least 14 days before it; and small claims service at least fifteen days before trial. The returns and small claims rows match, with the counting fixes above.
