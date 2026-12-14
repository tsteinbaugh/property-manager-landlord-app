# Check round 1: targeted fix, Denver sheriff pages, Clear Creek minutes, Broomfield's FAQs link, group G (2026-12-14)

Independent check of commit 77f8036 (decision-log-CO.md, "Targeted fix: Denver sheriff pages, Clear Creek minutes, Broomfield's FAQs link, group G (2026-12-14)"): 5 edited VERIFIED rows in court-rules-CO.csv and 1 NEW row, `crt-co-den-sheriff-eviction-steps`, in staging/court-group-g.csv. I read these myself:

- the three Denver Sheriff pages in `statewide/fetch-2026-12-14b/txt/` (Civil Processes, Eviction Information Sheet, Civilian Division Fee Schedule), each read whole past the site navigation;
- D.R.M.C. §§ 14-122 and 14-123 whole (`local-corpus-build/CO/denver/code/denver-flow.txt`);
- C.R.S. 13-40-115 and 13-40-122 whole, from the 2026 title 13, last match of each heading;
- C.R.S. 30-1-104(1)(a.5), (b.5), (h.5), (z), (gg), (2) and its source note, plus 30-1-105.5, 30-1-106 and 30-1-109, from the 2026 title 30;
- C.R.S. 38-20-116, from the 2026 title 38;
- the Clear Creek 2010 minutes (the August 11, 2010 consent agenda) and the county's saved fee table (`courts/clear-creek/txt/sheriff-fees-2026.transcript.txt`);
- `SOURCES.txt` and `REQUESTS.log`, the sha256 of `broomfield-media-7304.pdf` against `courts/prowers/faqs-tenants-2021.pdf`, and the link on `search-redo/doc-county-court-civil-page.html`.

No web, no browser.

**Result: 0 serious, 7 minor.** The new row can merge VERIFIED once findings 1 to 3 are applied and read under rule 80. Each of the five edited rows stays VERIFIED with its finding applied; the FAQs row needs no fix.

## What was checked and held up

- **Fields and diff.** My own csv compare of 77f8036^ and 77f8036 found the same 1,011 ids in the same order. Only these fields changed:
  - rule, quote, citation and notes in the writ fee, service fees, collection fees and Clear Creek rows;
  - notes only in the FAQs row.

  A word-level diff of each rule and citation shows only the passages the log lists under "Rule-text changes". The staging file has the same header and is LF, with one row.
- **Quotes.** `python3 -I fix-group-g-qcheck.py` on the rules file plus the staged row covered 6 rows and 100 pieces, with 0 missing. All 49 single-quoted passages are in their quotes. I planted 19 near misses of my own across all six rows, and the tool caught all 19:
  - "after delivery" for "after issuance";
  - 5:00 for 4:00 p.m., and three for two hours;
  - 80202 in the sheet and 80204 in the Civil Processes page (each ZIP swapped);
  - "will be rescheduled";
  - seven for ten days;
  - five for four movers, and 72 for 48 hours;
  - "civil liability" for "civil and criminal liability";
  - the pets given "to the landlord";
  - 2013 for 2012, and $18.70 for $18.15;
  - "lowest" for "highest" individual fee;
  - $100.00 and $50.00 for $150.00 and $60.00;
  - three for two hours on the writ line;
  - #10-91 for #10-81;
  - "for Landlords" for "for Tenants".
- **Fee figures.** Every page figure matches the ordinance as stated:
  - summons $35.00 served and $20.00 not served match § 14-123(a)(2) and (4);
  - garnishment $20.00 matches (a)(11), and return on execution $60.00 matches (a)(36);
  - the writ of restitution's $120.00 "Plus actual costs after two hours" matches (a)(38).

  Each is within 30-1-104(1)(a.5) ($35), (b.5) ($20), (gg) ($200 unless over two hours) and (ee). (a)(31) and 30-1-104(1)(z) give 3%, 2% and 1.5% with a $150 cap; the row's example of $12 on $400 is right. I recomputed the mileage table from the saved page: 38 ZIP figures, every one a multiple of $0.55, from $0.55 (80264) to $18.15 (80249), under "The current mileage rate for 2012 is 55.5 cents per mile".
- **"Ordinance controls on its face" and "for the courts".**
  - *Several papers, service fees row.* 30-1-105.5(1) applies "Except as provided in subsection (2)", and § 14-123(c) is (2)'s wording. So the text settles that Denver's rule is (c), and the page's "highest individual fee" sentence gives way: that use of "controls on its face" is right. Whether (a)(2)'s $35 for each party served survives for the first paper is a real gap between (a)(2) and (c), because (c) names only the mileage fee and $10. "For the courts" fits there, as in the VERIFIED Clear Creek row.
  - *Settlement fee, collection fees row.* The ordinance plainly gives percentages with a cap, so "controls on its face" is right there too.
  - *Clear Creek.* "For the courts" stays only for the conditional "if a rate" branch, which the text doesn't settle.
  - *The eviction row.* It uses "for the courts" nowhere. Everything it measures, the text settles.
- **Eviction steps row against the statutes.**
  - *Execution timing.* 13-40-122(1)(b) is "only in the daytime and between sunrise and sunset", not until ten days after judgment for a residential tenancy, and thirty in the listed cases. The (1)(a.5) victim-survivor thirty days is in `crt-co-writ-timing`, which the row points to. The sheet's "between sunrise and sunset per Colorado law" fits.
  - *The 49 days.* 13-40-115(3) says "shall remain in effect for forty-nine days after issuance and shall automatically expire thereafter". The sheet ties its 49 days to the period "during which the Writ of Restitution is valid", so they run from issuance. The row and its course say so correctly.
  - *Pets.* (2.5)(a)(II)-(III): the officer gives a present tenant the pets, and contacts animal control if the tenant isn't present. The sheet's "Animals abandoned on the premises will be impounded" fits the absent-tenant case. See finding 3 for the landlord's own duties.
  - *Immunity.* (2)'s landlord immunity is "for any act or omission related to a tenant's personal property that was removed from the premises during or after the execution". The sheet's bare "immune from civil and criminal liability" is wider, and the row says so fairly. (3)'s no-duty-to-store matches the sheet.
  - *The tenant's property.* 38-20-116 is the lienholder's abandoned-property sale notice. The row advises no sale, disposal, holding or inventory of the tenant's property. It points to `crt-co-writ-property-immunity` (which carries the lien and 38-20 limits). The dumpster and removal are under the deputy's direction. Nothing in the row runs against (2.5)(b) (no pet left unattended) or 122(3)-(4).
- **The sheet, sentence by sentence.** Every sheet sentence the row states, I read against the sheet: issuance, posting and scheduling, cancelling, rescheduling, presence, the second cancellation, entry, removal, the movers' numbers, the dumpster, the locksmith, animals, hazards, business records and 48 hours. The hazards paragraph does appear twice, as the notes say.

  Two course steps go a little past the sheet, and both are harmless:
  - the sheet gives bags and boxes "If you are not using a commercial moving company";
  - the sheet says a locksmith "may also be necessary".

  The course names both without those conditions. Both are things a landlord can do, and neither changes a legal outcome.
- **Cancellation (question 5).** The sheet says "by 4:00 p.m. the business day (not including Saturday or Sundays) prior", with the Monday and day-after-holiday sentence. Read with it, "the last business day before the date, skipping weekends and holidays" is faithful. It is also the earliest deadline under any reading of "business day", so it is safe either way.
- **ZIP 80204/80202.** The sheet says 80204. The Civil Processes page (twice) and the fee schedule page say 80202. The row names both, and so do the notes. The service fees row's course uses 80202 from the Civil Processes page. That is handled.
- **Civil Processes page (service fees row).** Every requirement stated matches the page:
  - Denver-only service, with the complete-address list;
  - the form;
  - "One court certified copy";
  - prepayment by check or money order;
  - the 201 W. Colfax address, 80202;
  - 720-865-9556, Monday to Friday 8:00 to 4:00, closed on holidays;
  - the return as proof of service;
  - a partial refund from the Auditor's Office four to six weeks after the return.

  The course's "file the return ... with the court" is safe. The page says only that the return "will serve as proof of service to the court".
- **Clear Creek.** Minutes, August 11, 2010, consent item 10: "CONSIDERATION OF APPROVAL OF RESOLUTION #10-81, RESOLUTION CONCERNING MILEAGE FEES CHARGED BY CLEAR CREEK COUNTY SHERIFF'S OFFICE FOR SERVING PROCESS IN NON-CRIMINAL ACTIONS", and "Carl Small noted on item #10 was per a statutory change". The consent agenda passed unanimously. August 25, item 6 is #10-95. The rule says no more than this.
- **FAQs row.** media/7304 redirected (REQUESTS.log) to `FAQs for Tenants English y Español 8.9.21.pdf`. Its SHA-256 (3b4115f5...d3418) is identical to the Prowers file. The County Court - Civil page links it as "Colorado Department of Local Affairs (DOLA) - Division of Housing: Frequently Asked Questions for Tenants". The notes are right.
- **Pointers.** Every id the six rows name exists: `crt-co-writ-timing`, `crt-co-writ-expires-49-days`, `crt-co-writ-pets`, `crt-co-writ-property-immunity`, `crt-co-summons-service` and `crt-co-clear-creek-sheriff-service-fees`, all VERIFIED. The writ fee row's pointer to the staged row holds once it merges, and its notes say to drop the pointer otherwise.

## Findings

### 1. Minor: the eviction row's immunity sentence attaches "no duty to store" to the complying landlord and says the sheet doesn't contradict the statutes

`crt-co-den-sheriff-eviction-steps` says "a landlord who follows the officer's lawful directions is immune ... and has no duty to store it (13-40-122(2)-(3) ...)". That ties (3)'s no-duty-to-store to (2)'s complying landlord. (3) has no such condition: "A landlord has no duty to store or maintain a tenant's personal property that is removed from the premises during or after the execution of a writ of restitution." The quoted immunity phrase also stops at "removed from the premises", where the statute goes on "during or after the execution of a writ of restitution". Separately, the sentence opens "Measured against the statutes, which the sheet doesn't contradict:", and then says the sheet's immunity line is wider than the statute.

Fix text. In the rule, make two replacements.

First, replace "Measured against the statutes, which the sheet doesn't contradict:" with:

> Measured against the statutes, which the sheet doesn't contradict except that its immunity line is wider:

Second, replace "and a landlord who follows the officer's lawful directions is immune from civil and criminal liability 'for any act or omission related to a tenant's personal property that was removed from the premises', and has no duty to store it (13-40-122(2)-(3); crt-co-writ-property-immunity), which is narrower than the sheet's unqualified 'immune from civil and criminal liability'." with:

> and a landlord who complies with the officer's lawful directions is immune from civil and criminal liability 'for any act or omission related to a tenant's personal property that was removed from the premises during or after the execution of a writ of restitution' (13-40-122(2)), which is narrower than the sheet's unqualified 'immune from civil and criminal liability'; and any landlord has no duty to store or maintain the tenant's property removed during or after the execution (13-40-122(3); crt-co-writ-property-immunity).

No quote change is needed: the full (2) sentence is already a piece.

### 2. Minor: the eviction row states the past-two-hours charge as fixed ("charges ... hourly deputy rates")

The rule says "the ordinance charges $120 for the first two hours and hourly deputy rates beyond them (crt-co-den-sheriff-writ-fee)". § 14-123(a)(38) is permissive and conditional:

- "besides transportation costs necessarily incurred";
- "a sheriff may charge for additional actual expenses if the work performed exceeds two (2) hours in duration";
- "Those charges shall include" the hourly rates, "plus other actual expenses";
- the fee only "after the sheriff has provided a detailed accounting of actual expenses".

Fix text: replace "the ordinance charges $120 for the first two hours and hourly deputy rates beyond them (crt-co-den-sheriff-writ-fee)" with:

> the ordinance sets $120 for the first two hours, besides transportation costs, and lets the sheriff charge additional actual expenses, at hourly deputy and sergeant rates plus other actual expenses, if the work takes longer, after a detailed accounting (crt-co-den-sheriff-writ-fee)

No quote change is needed for the first sentence of (38). The pointer row carries the rest of (38).

### 3. Minor: the eviction row's course leaves the landlord's own pet duties to a pointer

This row is the landlord's eviction-day checklist. 13-40-122(2.5)(a)(III) puts three "shall" duties on the landlord that day, where the tenant is absent and pets are found:

- give animal control timely access to the premises;
- give animal control the tenant's name and contact information, if available;
- post notice at the premises of where the pets were taken, and tell the tenant on request.

The course says only "plan for pets (crt-co-writ-pets)". The pointer row states the duties, but a landlord following this row's steps would miss them.

Fix text: in the course, replace "plan for pets (crt-co-writ-pets)" with:

> if the tenant isn't there and the deputy finds pets, give animal control timely access and the tenant's name and contact information if you have them, post a notice at the home saying where the pets were taken, and tell the tenant if asked (C.R.S. 13-40-122(2.5)(a)(III); crt-co-writ-pets)

Quote: the (III) piece already in the quote ends at "to take custody of the pet animals." Extend that piece through "shall provide the tenant with the name and contact information of the organization where the pet animals have been taken." (the rest of (III), as printed in the 2026 title 13). Citation: (2.5)(a) already covers it.

### 4. Minor: the service fees course pays $35 and mileage for each tenant, which (c) doesn't charge for tenants served together

`crt-co-den-sheriff-service-fees`'s course says "a check or money order for $35 for each tenant plus the mileage for the tenant's ZIP code". The very next clause then provides for "the first paper's $35 as well as $10 for each later paper served at the same time and place". For co-tenants served at one time and place in the same case, § 14-123(c) charges the single ZIP code mileage fee for the first and $10 for each one after; under the other reading, the first paper's $35 is due as well. Neither reading charges $35 and mileage for every tenant. The prepayment step overpays under both readings and doesn't square with the next clause. It is safe, since the landlord loses only money, which a fee bill can recover, but it isn't what the ordinance charges.

Fix text: in the course, replace "and a check or money order for $35 for each tenant plus the mileage for the tenant's ZIP code, asking the Civil Unit (720-865-9556) for the current mileage figure first, since the posted table may be out of date;" with:

> and a check or money order for the fees, asking the Civil Unit (720-865-9556) for the amount first, since the posted mileage table may be out of date (for one tenant, $35 plus the mileage for the tenant's ZIP code; for a tenant served at another time or place, the same again);

The following clause ("where the Civil Unit asks for the first paper's $35 as well as $10 ...") stays. It covers tenants served together.

### 5. Minor: the collection fees row calls the page's $150.00 "flat"

The page's line is "Money Collected on Settlements Made without Sale $150.00 N/A", with no percentage. Whether it means a flat fee or only the cap isn't said (the log's question 3). "As a flat $150.00" reads a meaning into the page. The course (check against the percentages, then ask for the fee bill) is safe either way, and doesn't change.

Fix text: in the rule, replace "but lists 'Money Collected on Settlements Made without Sale' as a flat $150.00, while" with:

> but lists 'Money Collected on Settlements Made without Sale' at $150.00 with no percentage (the page doesn't say whether that is the fee or only the most), while

### 6. Minor: the writ fee row says the ordinance "sets" the transportation costs, and leaves out the page's "Order for Possession" line

`crt-co-den-sheriff-writ-fee`'s new sentence ends "(the page doesn't print the hourly rates or the transportation costs; the ordinance sets them)". (a)(38) sets the hourly rates. Transportation is the costs "necessarily incurred", charged once per location, not a figure the ordinance sets.

The same page also lists "Order for Possession / Execute / Actual cost / N/A". (a)(38) puts "a writ of restitution, or order of possession of premises" under the same $120-for-two-hours fee. The page doesn't match the ordinance there, and the fix, which measured the page against the ordinance, doesn't mention it. An article 40 eviction ends in a writ of restitution, so the landlord's figure is the $120 line, and only the notes need the point.

Fix text:
- In the rule, replace "(the page doesn't print the hourly rates or the transportation costs; the ordinance sets them)" with:

  > (the page doesn't print the hourly rates, which the ordinance sets, or mention the transportation costs actually incurred, which the ordinance adds once per location)
- In the notes, after "matches D.R.M.C. § 14-123(a)(38) (read again 2026-12-14 in local-corpus-build/CO/denver/code/denver-flow.txt);", insert:

  > the page also lists 'Order for Possession' to 'Execute' at 'Actual cost', while (a)(38) puts an order of possession of premises under the same $120 fee as a writ of restitution; an eviction under article 40 ends in a writ of restitution, so that line isn't measured further;

### 7. Minor: the Clear Creek notes tie 'per a statutory change' to HB 10-1057 as though the minutes said so, and give the bill only as adding 30-1-105.5

The notes read "noted 'per a statutory change' (HB 10-1057, which the fee table names, added 30-1-105.5 effective August 11, 2010)". The minutes don't name the bill. The link to HB 10-1057 comes from the county's fee table: "as amended in accordance with House Bill 10-1057, and approved by the Clear Creek County Board of Commissioners under resolution number R-10-81, August 11, 2010". As written, the parenthesis reads as the minutes identifying the change.

The bill also did more. Per the 2026 source notes, it amended 30-1-104(1)(b.5), (d.5) and (h.5), and (h.5) is the zone structure itself. Stating only 30-1-105.5 understates the most relevant change.

Fix text: in the notes, replace "noted 'per a statutory change' (HB 10-1057, which the fee table names, added 30-1-105.5 effective August 11, 2010)" with:

> noted 'per a statutory change' (the minutes don't name the bill; the county's fee table says its structure follows House Bill 10-1057 and was approved under R-10-81, and per the 2026 source notes HB 10-1057 amended 30-1-104(1)(b.5), (d.5) and (h.5) and added 30-1-105.5, effective August 11, 2010, the day of the meeting)

The rule needs no change (question 6).

## Answers to the questions for the checker

1. Yes, it is handled right. 30-1-105.5(1) yields "Except as provided in subsection (2)", and § 14-123(c) is (2)'s wording. So the page's (1)-wording gives way on the text's face. Whether (a)(2)'s $35 per party also falls due for the first paper is a real gap that only a court could settle, and paying it if asked is the cautious course. Both match the VERIFIED Clear Creek row. One problem: the course's prepayment step charges every tenant $35 plus mileage, which doesn't match (c) for tenants served together (finding 4).
2. Yes, it is fair. The page itself calls 55.5 cents "the current mileage rate for 2012", and all 38 figures are multiples of $0.55 (I recomputed them). The ordinance uses the "prevailing" IRS rate. The row correctly states no figure for today. Asking the Civil Unit before paying is the right course; finding 4's fix keeps it and folds it into asking for the whole amount.
3. Partly right. The ordinance's percentages with a $150 cap control on their face. The page's single figure could mean only the cap, so "flat" should go (finding 5). The course is safe under either meaning.
4. A separate row is right: the writ fee row is a fee, and the sheet covers the landlord's eviction-day duties under the same topic. The 49 days are rightly tied to 13-40-115(3) and run from issuance; the sheet's own words ("the 49-day period during which the Writ of Restitution is valid") agree. The immunity comparison is fair: (2) covers acts or omissions about the removed property only. But "no duty to store" belongs to every landlord under (3), and the "doesn't contradict" lead-in needs the exception (finding 1).
5. Yes, it is faithful. The sheet's Monday and day-after-holiday sentence means the business day before, and skipping weekends and holidays gives the earliest deadline under any reading of "business day". So the course is safe.
6. The rule says no more than the minutes show: a resolution on non-criminal mileage fees, approved on consent, "per a statutory change", with the text unknown. The HB 10-1057 remark in the notes is grounded, because the county's own fee table ties R-10-81 to that bill. But it is placed as though the minutes identify the change, and it understates what the bill did. Reword it as a juxtaposition with its source (finding 7).

## Merge status

| Row | After fixes |
|---|---|
| `crt-co-den-sheriff-eviction-steps` (new) | VERIFIED (findings 1, 2, 3) |
| `crt-co-den-sheriff-writ-fee` | stays VERIFIED (finding 6) |
| `crt-co-den-sheriff-service-fees` | stays VERIFIED (finding 4) |
| `crt-co-den-sheriff-collection-fees` | stays VERIFIED (finding 5) |
| `crt-co-clear-creek-sheriff-service-fees` | stays VERIFIED (finding 7) |
| `crt-co-form-faqs-tenants-2021` | clean |
