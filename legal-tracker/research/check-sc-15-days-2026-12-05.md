# Targeted check: small claims 15 days counted back, and the guides rows' closed-day clause (2026-12-05)

Lead: decision log, "### Clear Creek: round 2 applied (2026-12-05)" (leads for a targeted fix), with "### Targeted fix: Rule 306 holidays in VERIFIED rows" read first. Reference wording: the staging row `crt-co-clear-creek-sc-not-published` (round 2), read only.

Sources read: `~/court-corpus-build/CO/rules/lexis/crcp-306.txt` (306(a)(1)-(2)), `small-claims-501.txt`, `small-claims-504.txt`, `small-claims-515.txt`, `small-claims-520.txt`, `crcp-301.txt`, `crcp-6.txt` (for comparison). Nothing fetched; nothing edited except this report. Scripts: `/tmp/claude-1000/s/955936699601/scratchpad/chk-sc15/` (`search.py`, `search2.py`, `fixes.py`, `check.py`, `emit.py`).

Result: 9 rows checked: 0 OK, 9 MINOR, 0 SERIOUS; 25 fixes (9 rule text, 9 quote, 7 citation). The whole-file search found 59 more VERIFIED rows with a 14- or 15-day service period before trial or the appearance date and no backward count (a lead, below).

## Machine check of the fixes

`check.py` applies every fix below to an in-memory copy of `court-rules-CO.csv` (the file is never written) and checks: each old text occurs exactly once in its field; each new text occurs once after the edit; each added quote piece (split on `[...]`, whitespace collapsed, curly quotes and dashes folded, NFKC, a hyphen at a line break joined) is found in the saved rule text, read from the Lexis files up to their "Annotations" heading. Result: 25 fixes applied, every old text unique, 23 added quote pieces found, 0 problems. Five planted negative tests were all caught: "backward when the period is measured after an event", "the first Monday in October, observed as Columbus Day", "any other day including Saturday or Sunday when the court is closed", "at least fourteen days prior to the trial date" (as 504(a)) and "the period runs until the end of the previous day".

## Does Rule 306 reach a small claims period?

The small claims chapter (Rules 501-521) has no time-computation rule of its own; no small claims file mentions computing time. 501(a): the small claims rules "for the small claims division for the county court are additions to C.R.C.P."; 301(a): the county court rules "govern the procedure in all county courts"; 306(a)(1) applies to "any period of time prescribed or allowed by these rules, by order of court, or by an applicable statute". Whether 306(a) or C.R.C.P. 6(a) (district court) is the rule, both say "backward when measured before an event"; 6(a)(2)'s list has Juneteenth and Cabrini Day instead of Columbus Day, and courts are closed on those state holidays, so the closed-day clause in the fix covers them. The count back is safe under every reading, which is why it is the course.

## FINDINGS

### crt-co-eagle-sc-not-published: MINOR ("at least 15 days before trial" without the backward count; no Rule 306 quote or citation)

The course says "have the summons served at least 15 days before trial" with no count. C.R.C.P. 504(a) is a period measured before an event, so under 306(a)(1) a fifteenth day before trial that is a Saturday, Sunday or legal holiday moves back to the last earlier day that isn't one; 306(a)(2)'s holidays include Columbus Day and any other weekday the court is closed. As written, a landlord could serve on such a fifteenth day, which is late under Rule 306, so a default could be refused under 515(a) and the trial reset. Neither the row's quote nor its citation has Rule 306. The rest of the row (venue, 13-6-410, 504(a), 507, 511(b), 515(a)) is not in this check's scope and was not re-read.

The Clear Creek round 2 form ("counted back as crt-co-clear-creek-returns-not-published describes") points to the unit's returns row. This unit's returns row gives no backward count (see the lead below), so the fix states the count in place, with the same 306(a) quote and citation as Clear Creek.

Replace:
> have the summons served at least 15 days before trial by the sheriff or another adult who isn't a party;
with:
> have the summons served at least 15 days before trial (counted back: if the fifteenth day before trial is a Saturday, Sunday, legal holiday, which under Rule 306(a)(2) includes Columbus Day, the second Monday in October, or any other weekday the court is closed, service must be made by the last earlier day that isn't one; C.R.C.P. 306(a); co-rule-306-a-time-computation) by the sheriff or another adult who isn't a party;

In `quote`, replace:
> shall be served at least fifteen days prior to the trial date. [...] Each defendant
with:
> shall be served at least fifteen days prior to the trial date. [...] The last day of the period so computed shall be included, unless it is a Saturday, a Sunday, or a legal holiday, in which event the period runs until the end of the next day which is not a Saturday, a Sunday, or a legal holiday. The “next day” is determined by continuing to count forward when the period is measured after an event and backward when measured before an event. [...] the second Monday in October, observed as Columbus Day; [...] and any other day except Saturday or Sunday when the court is closed. [...] Each defendant

In `citation`, replace:
> C.R.C.P. 504(a), 507
with:
> C.R.C.P. 306(a), 504(a), 507

### crt-co-teller-sc-not-published: MINOR ("at least 15 days before trial" without the backward count; no Rule 306 quote or citation)

The course says "have the summons served at least 15 days before trial" with no count. C.R.C.P. 504(a) is a period measured before an event, so under 306(a)(1) a fifteenth day before trial that is a Saturday, Sunday or legal holiday moves back to the last earlier day that isn't one; 306(a)(2)'s holidays include Columbus Day and any other weekday the court is closed. As written, a landlord could serve on such a fifteenth day, which is late under Rule 306, so a default could be refused under 515(a) and the trial reset. Neither the row's quote nor its citation has Rule 306. The rest of the row (venue, 13-6-410, 504(a), 507, 511(b), 515(a)) is not in this check's scope and was not re-read.

The Clear Creek round 2 form ("counted back as crt-co-clear-creek-returns-not-published describes") points to the unit's returns row. This unit's returns row gives no backward count (see the lead below), so the fix states the count in place, with the same 306(a) quote and citation as Clear Creek.

Replace:
> have the summons served at least 15 days before trial by the sheriff or another adult who isn't a party;
with:
> have the summons served at least 15 days before trial (counted back: if the fifteenth day before trial is a Saturday, Sunday, legal holiday, which under Rule 306(a)(2) includes Columbus Day, the second Monday in October, or any other weekday the court is closed, service must be made by the last earlier day that isn't one; C.R.C.P. 306(a); co-rule-306-a-time-computation) by the sheriff or another adult who isn't a party;

In `quote`, replace:
> shall be served at least fifteen days prior to the trial date. [...] Each defendant
with:
> shall be served at least fifteen days prior to the trial date. [...] The last day of the period so computed shall be included, unless it is a Saturday, a Sunday, or a legal holiday, in which event the period runs until the end of the next day which is not a Saturday, a Sunday, or a legal holiday. The “next day” is determined by continuing to count forward when the period is measured after an event and backward when measured before an event. [...] the second Monday in October, observed as Columbus Day; [...] and any other day except Saturday or Sunday when the court is closed. [...] Each defendant

In `citation`, replace:
> C.R.C.P. 504(a), 507
with:
> C.R.C.P. 306(a), 504(a), 507

### crt-co-lake-sc-not-published: MINOR ("at least 15 days before trial" without the backward count; no Rule 306 quote or citation)

The course says "have the summons served at least 15 days before trial" with no count. C.R.C.P. 504(a) is a period measured before an event, so under 306(a)(1) a fifteenth day before trial that is a Saturday, Sunday or legal holiday moves back to the last earlier day that isn't one; 306(a)(2)'s holidays include Columbus Day and any other weekday the court is closed. As written, a landlord could serve on such a fifteenth day, which is late under Rule 306, so a default could be refused under 515(a) and the trial reset. Neither the row's quote nor its citation has Rule 306. The rest of the row (venue, 13-6-410, 504(a), 507, 511(b), 515(a)) is not in this check's scope and was not re-read.

The Clear Creek round 2 form ("counted back as crt-co-clear-creek-returns-not-published describes") points to the unit's returns row. This unit's returns row gives no backward count (see the lead below), so the fix states the count in place, with the same 306(a) quote and citation as Clear Creek.

Replace:
> have the summons served at least 15 days before trial by the sheriff or another adult who isn't a party;
with:
> have the summons served at least 15 days before trial (counted back: if the fifteenth day before trial is a Saturday, Sunday, legal holiday, which under Rule 306(a)(2) includes Columbus Day, the second Monday in October, or any other weekday the court is closed, service must be made by the last earlier day that isn't one; C.R.C.P. 306(a); co-rule-306-a-time-computation) by the sheriff or another adult who isn't a party;

In `quote`, replace:
> shall be served at least fifteen days prior to the trial date. [...] Each defendant
with:
> shall be served at least fifteen days prior to the trial date. [...] The last day of the period so computed shall be included, unless it is a Saturday, a Sunday, or a legal holiday, in which event the period runs until the end of the next day which is not a Saturday, a Sunday, or a legal holiday. The “next day” is determined by continuing to count forward when the period is measured after an event and backward when measured before an event. [...] the second Monday in October, observed as Columbus Day; [...] and any other day except Saturday or Sunday when the court is closed. [...] Each defendant

In `citation`, replace:
> C.R.C.P. 504(a), 507
with:
> C.R.C.P. 306(a), 504(a), 507

### crt-co-summit-sc-not-published: MINOR ("at least 15 days before trial" without the backward count; no Rule 306 quote or citation)

The course says "have the summons served at least 15 days before trial" with no count. C.R.C.P. 504(a) is a period measured before an event, so under 306(a)(1) a fifteenth day before trial that is a Saturday, Sunday or legal holiday moves back to the last earlier day that isn't one; 306(a)(2)'s holidays include Columbus Day and any other weekday the court is closed. As written, a landlord could serve on such a fifteenth day, which is late under Rule 306, so a default could be refused under 515(a) and the trial reset. Neither the row's quote nor its citation has Rule 306. The rest of the row (venue, 13-6-410, 504(a), 507, 511(b), 515(a)) is not in this check's scope and was not re-read.

The Clear Creek round 2 form ("counted back as crt-co-clear-creek-returns-not-published describes") points to the unit's returns row. This unit's returns row gives no backward count (see the lead below), so the fix states the count in place, with the same 306(a) quote and citation as Clear Creek.

Replace:
> have the summons served at least 15 days before trial by the sheriff or another adult who isn't a party;
with:
> have the summons served at least 15 days before trial (counted back: if the fifteenth day before trial is a Saturday, Sunday, legal holiday, which under Rule 306(a)(2) includes Columbus Day, the second Monday in October, or any other weekday the court is closed, service must be made by the last earlier day that isn't one; C.R.C.P. 306(a); co-rule-306-a-time-computation) by the sheriff or another adult who isn't a party;

In `quote`, replace:
> shall be served at least fifteen days prior to the trial date. [...] Each defendant
with:
> shall be served at least fifteen days prior to the trial date. [...] The last day of the period so computed shall be included, unless it is a Saturday, a Sunday, or a legal holiday, in which event the period runs until the end of the next day which is not a Saturday, a Sunday, or a legal holiday. The “next day” is determined by continuing to count forward when the period is measured after an event and backward when measured before an event. [...] the second Monday in October, observed as Columbus Day; [...] and any other day except Saturday or Sunday when the court is closed. [...] Each defendant

In `citation`, replace:
> C.R.C.P. 504(a), 507
with:
> C.R.C.P. 306(a), 504(a), 507

### crt-co-chaffee-sc-not-published: MINOR ("at least 15 days before trial" without the backward count; no Rule 306 quote or citation)

Same gap, in the course's "have the notice served at least 15 days before trial by the sheriff or another adult". The VERIFIED `crt-co-chaffee-returns` does count back for the 7- and 14-day periods, but the small claims row doesn't point to it, and the 15-day count is a different period, so the fix states it in place, in the same words as the other six. The "in time" for the clerk's certified mail reads as by the same deadline (504(c)(2): service is complete on delivery or refusal); left as is.

Replace:
> have the notice served at least 15 days before trial by the sheriff
with:
> have the notice served at least 15 days before trial (counted back: if the fifteenth day before trial is a Saturday, Sunday, legal holiday, which under Rule 306(a)(2) includes Columbus Day, the second Monday in October, or any other weekday the court is closed, service must be made by the last earlier day that isn't one; C.R.C.P. 306(a); co-rule-306-a-time-computation) by the sheriff

In `quote`, replace:
> shall be served at least fifteen days prior to the trial date. [...] Personal service of the notice
with:
> shall be served at least fifteen days prior to the trial date. [...] The last day of the period so computed shall be included, unless it is a Saturday, a Sunday, or a legal holiday, in which event the period runs until the end of the next day which is not a Saturday, a Sunday, or a legal holiday. The “next day” is determined by continuing to count forward when the period is measured after an event and backward when measured before an event. [...] the second Monday in October, observed as Columbus Day; [...] and any other day except Saturday or Sunday when the court is closed. [...] Personal service of the notice

In `citation`, replace:
> C.R.C.P. 504(a)-(c), 507
with:
> C.R.C.P. 306(a), 504(a)-(c), 507

### crt-co-moffat-sc-tuesday-returns: MINOR ("at least 15 days before it" without the backward count; no Rule 306 quote or citation)

The course says "have the summons served at least 15 days before it, by the clerk's certified mail, the sheriff or another adult", with no count. Same gap and same risk as the Eagle row; the count applies to every means of service, since certified mail service is complete on the date of delivery (504(c)(2)). This unit's returns rows give no backward count either. The Tuesday return and the sheriff's "up to two weeks" are unchanged.

Replace:
> have the summons served at least 15 days before it, by the clerk's certified mail,
with:
> have the summons served at least 15 days before it (counted back: if the fifteenth day before trial is a Saturday, Sunday, legal holiday, which under Rule 306(a)(2) includes Columbus Day, the second Monday in October, or any other weekday the court is closed, service must be made by the last earlier day that isn't one; C.R.C.P. 306(a); co-rule-306-a-time-computation), by the clerk's certified mail,

In `quote`, replace:
> shall be served at least fifteen days prior to the trial date. [...] Within three days after the action
with:
> shall be served at least fifteen days prior to the trial date. [...] The last day of the period so computed shall be included, unless it is a Saturday, a Sunday, or a legal holiday, in which event the period runs until the end of the next day which is not a Saturday, a Sunday, or a legal holiday. The “next day” is determined by continuing to count forward when the period is measured after an event and backward when measured before an event. [...] the second Monday in October, observed as Columbus Day; [...] and any other day except Saturday or Sunday when the court is closed. [...] Within three days after the action

In `citation`, replace:
> C.R.C.P. 504(a), (c)(1), 507
with:
> C.R.C.P. 306(a), 504(a), (c)(1), 507

### crt-co-routt-sc-returns-mediation: MINOR ("at least 15 days before it" without the backward count; no Rule 306 quote or citation)

The course says "have the summons served at least 15 days before it, by the clerk's certified mail, the sheriff or another adult", with no count. Same gap and same risk as the Eagle row; the count applies to every means of service, since certified mail service is complete on the date of delivery (504(c)(2)). This unit's returns rows give no backward count either. The sheriff pointer and mediation text are unchanged.

Replace:
> have the summons served at least 15 days before it, by the clerk's certified mail,
with:
> have the summons served at least 15 days before it (counted back: if the fifteenth day before trial is a Saturday, Sunday, legal holiday, which under Rule 306(a)(2) includes Columbus Day, the second Monday in October, or any other weekday the court is closed, service must be made by the last earlier day that isn't one; C.R.C.P. 306(a); co-rule-306-a-time-computation), by the clerk's certified mail,

In `quote`, replace:
> shall be served at least fifteen days prior to the trial date. [...] Within three days after the action
with:
> shall be served at least fifteen days prior to the trial date. [...] The last day of the period so computed shall be included, unless it is a Saturday, a Sunday, or a legal holiday, in which event the period runs until the end of the next day which is not a Saturday, a Sunday, or a legal holiday. The “next day” is determined by continuing to count forward when the period is measured after an event and backward when measured before an event. [...] the second Monday in October, observed as Columbus Day; [...] and any other day except Saturday or Sunday when the court is closed. [...] Within three days after the action

In `citation`, replace:
> C.R.C.P. 504(a), (c)(1), 507
with:
> C.R.C.P. 306(a), 504(a), (c)(1), 507

### crt-co-eagle-sheriff-guides-outdated: MINOR (the forward count names Columbus Day but not 306(a)(2)'s closed-day clause)

Yes, it lacks the clause. The course "waits past a last day that falls on a weekend or legal holiday, counting Columbus Day (the second Monday in October, a legal holiday under C.R.C.P. 306(a)(2)) as one." Under the Rule 306 reading, which the row keeps open, a "legal holiday" also includes "any other day except Saturday or Sunday when the court is closed", so a notice period whose last day is a weekday closure runs through the next day, and filing on that day would be a day early. Rare, but the course should be safe under every reading. This matches the Clear Creek round 2 guides fix. The citation already has C.R.C.P. 306(a)(1)-(2), so no citation fix. The quote already has 2-4-108's last-day sentence and 306(a)(1)'s first two sentences; the fix adds only the closed-day clause.

Replace:
> counting Columbus Day (the second Monday in October, a legal holiday under C.R.C.P. 306(a)(2)) as one.
with:
> counting Columbus Day (the second Monday in October, a legal holiday under C.R.C.P. 306(a)(2)) as one, and under that rule any other weekday the court is closed.

In `quote`, replace:
> the second Monday in October, observed as Columbus Day; [...] The landlord must give
with:
> the second Monday in October, observed as Columbus Day; [...] and any other day except Saturday or Sunday when the court is closed. [...] The landlord must give

### crt-co-summit-sheriff-guides-outdated: MINOR (the forward count names Columbus Day but not 306(a)(2)'s closed-day clause)

Yes, it lacks the clause. Same gap as Eagle; the course's parenthesis is word for word the one Clear Creek round 2 fixed, so the fix is the same. The row's other 306 sentence ("filing on the 11th day fits only ... if the tenth day isn't a Saturday, Sunday or legal holiday") reads "legal holiday" in 306(a)(2)'s sense, which after the fix includes closed days; left as is. The citation already has C.R.C.P. 306(a)(1)-(2), so no citation fix.

Replace:
> (counting Columbus Day, the second Monday in October, a legal holiday under C.R.C.P. 306(a)(2), as one)
with:
> (counting Columbus Day, the second Monday in October, a legal holiday under C.R.C.P. 306(a)(2), as one, and under that rule any other weekday the court is closed)

In `quote`, replace:
> the second Monday in October, observed as Columbus Day; [...] The residential tenant receives
with:
> the second Monday in October, observed as Columbus Day; [...] and any other day except Saturday or Sunday when the court is closed. [...] The residential tenant receives

## Whole-file search (task 2)

Run on `court-rules-CO.csv` (read only):

1. `search.py`: every row whose `rule` has `(at least|no later than|not less than)? N (calendar|business|court|full)? day(s) (before|prior to|ahead of)`; flags small claims or money-case context (`small claims|appearance date|money case|money judgment|rent or damages|trial date|312|504|515|355`, an id with `-sc-`, or a Small Claims Division court) and a backward count (`306\(a\)|backward|counted back|count(ed|ing)? back|earlier day|day before (that|it)|moves back`). 165 rows have such a period; 134 lack a backward count; 101 of those are small claims or money-case context (most are eviction 7-day or other periods).

2. `search2.py`, narrowed to service periods before trial or appearance: `(15|fifteen|14|fourteen) days? (before|prior to) (the )?(trial|appearance|first|it\b|that)` in `rule`, with the backward pattern `306\(a\)|backward|counted back|earlier day|moves back` over the whole `rule`. 67 rows match; only `crt-co-chaffee-returns` carries the count. Besides the seven rows above, 59 VERIFIED rows match.

**Statewide rule rows (6):** co-rule-312-a-civil-appearance-date, co-rule-355-a-default-venue-check, co-rule-515-a-small-claims-default-venue, co-rule-504-a-small-claims-service-15-days, co-rule-small-claims-tenant-left-state-after-filing, co-form-jdf248-service-15-days-not-self. These restate a rule's period (504(a), 312(a), 355(a), 515(a), JDF 248) and sit beside the VERIFIED `co-rule-306-a-time-computation`, which gives the backward count and Columbus Day. No landlord is told when to serve in them except JDF 248's "notify each defendant at least 15 days before trial". Recommendation: add one sentence and the 306(a) quote to `co-rule-504-a-small-claims-service-15-days` and `co-rule-312-a-civil-appearance-date`, the two rows the county rows point to, so the pointer carries the count.

**County rows (53):** crt-co-kc-civil-return-money, crt-co-kc-sc-no-local-information, crt-co-weld-sc-service-advice, crt-co-weld-sc-response-fees, crt-co-arap-sc-service-mediation, crt-co-adams-sc-no-local-info, crt-co-elpaso-money-case-practice, crt-co-jefferson-money-case-procedure, crt-co-larimer-civil-settings, crt-co-larimer-sc-service-exhibits, crt-co-douglas-civil-return-dates, crt-co-douglas-money-case-notice, crt-co-douglas-sc-published, crt-co-boulder-civil-returns, crt-co-boulder-sc-service-mediation, crt-co-pueblo-civil-returns, crt-co-pueblo-sc-not-published, crt-co-mesa-sc-not-published, crt-co-broomfield-sc-not-published, crt-co-fremont-money-returns, crt-co-fremont-sc-not-published, crt-co-garfield-returns-not-published, crt-co-garfield-sc-not-published, crt-co-la-plata-returns-not-published, crt-co-la-plata-sc-not-published, crt-co-montrose-returns-not-published, crt-co-montrose-sc-not-published, crt-co-otero-civil-return-dates, crt-co-otero-sheriff-return-of-service, crt-co-otero-sc-not-published, crt-co-alamosa-civil-return-dates, crt-co-alamosa-sc-not-published, crt-co-logan-returns-not-published, crt-co-logan-sheriff-eviction-papers, crt-co-logan-sc-not-published, crt-co-delta-returns-not-published, crt-co-delta-sheriff-eviction-papers, crt-co-delta-sc-not-published, crt-co-morgan-returns-not-published, crt-co-morgan-service-and-returns, crt-co-morgan-sheriff-eviction-papers, crt-co-morgan-sc-not-published, crt-co-montezuma-returns-not-published, crt-co-montezuma-sc-not-published, crt-co-eagle-returns-not-published, crt-co-teller-returns, crt-co-lake-returns-not-published, crt-co-moffat-returns, crt-co-moffat-sc-handout-2011, crt-co-routt-eviction-returns, crt-co-routt-money-returns, crt-co-routt-sc-handout-2011, crt-co-summit-returns. Each gives a landlord course of "serve at least 15 days before trial" (small claims) or "at least 14 days before" the appearance date (Rule 312(a) money cases) with no backward count, the same MINOR gap as the seven rows. Many of the returns rows also give the eviction 7-day period (13-40-112(3)) with no backward count. Not fixed here (outside the named rows); recommend one targeted fix using the parenthesis above (for 14 days: "if the fourteenth day before the appearance date is ...").

**Other lead (closed-day clause, from a second search):** rows whose `rule` names Columbus Day but has no "closed": `crt-co-pueblo-sheriff-faq-procedure`, `crt-co-fremont-sheriff-civil-service`, `crt-co-la-plata-sheriff-eviction-service` (besides the two guides rows above). Each counts the eviction 7 days back with Columbus Day but without "any other weekday the court is closed", so service on a closed seventh day before the return would be late under 306(a). Minor; same one-clause fix.

## Spot-check

Three rules read against the saved text:

1. **C.R.C.P. 306(a)(1)** (`crcp-306.txt`): "The last day of the period so computed shall be included, unless it is a Saturday, a Sunday, or a legal holiday ... The “next day” is determined by continuing to count forward when the period is measured after an event and backward when measured before an event." The fixes' "last earlier day that isn't one" for a period before trial matches; the guides rows' forward count matches.

2. **C.R.C.P. 306(a)(2)**: "Legal holiday" includes "the second Monday in October, observed as Columbus Day" and "any other day except Saturday or Sunday when the court is closed". The list says "includes". The fixes name both. (C.R.C.P. 6(a)(2) for district court lists Juneteenth and "the first Monday in October, observed as Frances Cabrini Day" instead; not the county court rule.)

3. **C.R.C.P. 504(a) and 515(a)** (`small-claims-504.txt`, `small-claims-515.txt`): "A copy of the notice, claim and summons to appear for trial shall be served at least fifteen days prior to the trial date"; a default needs the plaintiff to prove "by appropriate return that proper service was made upon the defendant as provided herein at least fifteen days prior to the trial date". 504(c)(2): "Service shall be complete upon the date of delivery or refusal." The seven rows state the 15 days rightly; the gap is only the count.
