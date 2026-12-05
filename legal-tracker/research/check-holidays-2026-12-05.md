# Targeted check: Rule 306(a)(2) holidays (Columbus Day) in 22 VERIFIED rows

File: `legal-tracker/research/court-rules-CO.csv`. Checked 2026-12-05, from disk only (no fetches). The CSV was not edited.

Lead: decision log, "### Chaffee: round 1 applied (2026-12-05)". Reference rows read first: `crt-co-kc-closures`, `crt-co-den-closures-vs-legal-holidays` (both name Columbus Day and the closed-court clause correctly).

**Counts: 22 checked. OK 12, MINOR 9, SERIOUS 1.**

SERIOUS: `crt-co-teller-fed-cmo-exhibits`.

MINOR: `co-cjd-11-01-efile-return-date`, `crt-co-18jd-cjo-26-02-closures`, `crt-co-8jd-ao-2016-7-closures`, `crt-co-10jd-ao-13-06-notice-to-set`, `crt-co-pueblo-sheriff-faq-procedure`, `crt-co-fremont-sheriff-civil-service`, `crt-co-la-plata-sheriff-eviction-service`, `crt-co-eagle-sheriff-guides-outdated`, `crt-co-summit-sheriff-guides-outdated`.

Sources read:
- C.R.C.P. 306 (`~/court-corpus-build/CO/rules/lexis/crcp-306.txt`, Lexis, read 2026-12-02), (a)(1)-(2) whole.
- C.R.S. 2-4-108 (`crs2026-title-02.txt`) and 24-11-101 (`crs2026-title-24.txt`), annotations cut.
- Chief Justice Directive 11-01 (`~/court-corpus-build/CO/rules/cjd/CJD_11-01_eff_2026-01-01.pdf`): "business days" in Attachment A (10) is not defined anywhere in the directive.

Test used: does the row count or advise a deadline over a day that Rule 306(a)(2) makes a legal holiday but a reader of the row (or of 24-11-101's list) would treat as an ordinary day? The trap is a Monday holiday counted backward: in 2026, Columbus Day is Monday, October 12 (Rule 306(a)(2) names it; 24-11-101(1) doesn't, and lists Frances Xavier Cabrini Day, the first Monday in October, October 5, instead). A step due 2 or 7 days before an event whose last day is October 12 moves back to Friday, October 9.

Every fix's added quote text was machine-checked: each `[...]`-separated piece (labels such as "C.R.C.P. 306(a):" stripped) is found verbatim in `crcp-306.txt` or, for 24-11-101, in `crs2026-title-24.txt` (whitespace collapsed). Every "old" text was checked to occur exactly once in its field of that row, and every fix applies cleanly in order.

## FINDINGS

### co-cjd-11-01-efile-return-date: MINOR (business days undefined; Rule 306's backward move not stated)

The row says Rule 306(a) "counts every day, weekends and holidays included" and stops there; the rule also moves a last day that is a Saturday, Sunday or legal holiday, backward for a period before an event. The cautious course, 7 business days, is always earlier than Rule 306's 7-day mark, so it is safe against Rule 305.5(d). But the clerk rejects under Attachment A (10), counted in "business days", which CJD 11-01 doesn't define. Example: return Friday, October 16, 2026. Counting Columbus Day (October 12) as a business day gives October 7; leaving it out gives October 6. A landlord who files October 7 can be rejected by a clerk who doesn't count the holiday. The fix leaves out every day on either holiday list, and closed days.

Replace:
> Rule 306(a) counts every day, weekends and holidays included.
with:
> Rule 306(a) counts every day, weekends and holidays included, and a seventh day that falls on a Saturday, Sunday or legal holiday moves back to the nearest earlier day that isn't one; Rule 306(a)(2)'s legal holidays include Columbus Day, the second Monday in October, and any other weekday the court is closed.

Replace:
> so the cautious course is to e-file at least 7 business days before the return date.
with:
> so the cautious course is to e-file at least 7 business days before the return date, counting as a business day no Rule 306(a)(2) legal holiday (Columbus Day included), neither Juneteenth nor Frances Xavier Cabrini Day (the first Monday in October; legal holidays under C.R.S. 24-11-101(1)), and no other day the court is closed.

In `quote`, replace:
> Courts are not required to reject documents that are identified in Attachments A and B.
with:
> Courts are not required to reject documents that are identified in Attachments A and B. [...] C.R.C.P. 306(a): [...] The last day of the period so computed shall be included, unless it is a Saturday, a Sunday, or a legal holiday, in which event the period runs until the end of the next day which is not a Saturday, a Sunday, or a legal holiday. The “next day” is determined by continuing to count forward when the period is measured after an event and backward when measured before an event. [...] “Legal holiday” includes [...] the second Monday in October, observed as Columbus Day; [...] and any other day except Saturday or Sunday when the court is closed. [...] C.R.S. 24-11-101(1): [...] the nineteenth day of June, commonly called Juneteenth; [...] the first Monday in October, commonly called Frances Xavier Cabrini day;

In `citation`, replace:
> C.R.C.P. 306(a)(1);
with:
> C.R.C.P. 306(a)(1)-(2); C.R.S. 24-11-101(1);

### crt-co-18jd-cjo-26-02-closures: MINOR (forward only)

The row says a deadline falling on a closed day "runs to the next day the court is open". For a period measured before an event (service at least 7 days before a return) Rule 306(a)(1) moves it to an earlier day, so as written the row would have service one day late. The sibling closure rows (10th, 11th, 12th, 20th, 7th, 9th JD) all say so. Forward, "the next day the court is open" is never later than the rule's day (if that day is Columbus Day and the court is open, the rule gives one more day), so it stays.

Replace:
> so a deadline falling on it runs to the next day the court is open (co-rule-306-a-time-computation);
with:
> so a deadline falling on it runs to the next day the court is open, except that in county court a deadline measured before an event (such as service at least 7 days before a return) moves back to the nearest earlier day that isn't a Saturday, Sunday or legal holiday, and Rule 306(a)(2)'s legal holidays include Columbus Day, the second Monday in October (co-rule-306-a-time-computation);

In `quote`, replace:
> unless instructed otherwise.
with:
> unless instructed otherwise. [...] C.R.C.P. 306(a): [...] The “next day” is determined by continuing to count forward when the period is measured after an event and backward when measured before an event. [...] “Legal holiday” includes [...] the second Monday in October, observed as Columbus Day; [...] and any other day except Saturday or Sunday when the court is closed.

In `citation`, replace:
> Closures (Apr. 29, 2026)
with:
> Closures (Apr. 29, 2026); C.R.C.P. 306(a)(1)-(2)

### crt-co-8jd-ao-2016-7-closures: MINOR (forward only)

The statewide sentence says a deadline on a closed day "runs to the end of the next day that isn't a Saturday, Sunday or legal holiday", leaving out the rule's backward count for a period before an event. The row gives no count of its own, so the risk is small; the fix matches the sibling closure rows and names Columbus Day.

Replace:
> so a deadline that falls on it runs to the end of the next day that isn't a Saturday, Sunday or legal holiday (C.R.C.P. 306(a)(1)-(2); co-rule-306-a-time-computation).
with:
> so a deadline that falls on it runs to the end of the next day that isn't a Saturday, Sunday or legal holiday, counting forward for a period after an event and backward (to an earlier day) for one before an event, such as service at least 7 days before a return; the rule's legal holidays also include Columbus Day, the second Monday in October (C.R.C.P. 306(a)(1)-(2); co-rule-306-a-time-computation).

In `quote`, replace:
> All Court Proceedings will be held as scheduled. [...] and any other day except Saturday or Sunday when the court is closed.
with:
> All Court Proceedings will be held as scheduled. [...] The last day of the period so computed shall be included, unless it is a Saturday, a Sunday, or a legal holiday, in which event the period runs until the end of the next day which is not a Saturday, a Sunday, or a legal holiday. The “next day” is determined by continuing to count forward when the period is measured after an event and backward when measured before an event. [...] “Legal holiday” includes [...] the second Monday in October, observed as Columbus Day; [...] and any other day except Saturday or Sunday when the court is closed.

In `citation`, replace:
> C.R.C.P. 306(a)
with:
> C.R.C.P. 306(a)(1)-(2)

### crt-co-10jd-ao-13-06-notice-to-set: MINOR (backward count over an unnamed "holiday")

This row counts backward over holidays, the Chaffee pattern: "moving to an earlier business day if the seventh day falls on a weekend or holiday". "Holiday" isn't defined, and "business day" can include Columbus Day where the court is open. Example: setting Monday, October 19, 2026; the seventh day before is Columbus Day, October 12, so under Rule 306 the notice is due Friday, October 9, but a reader using the state list files on October 12. Lower stakes than service (the presiding judge may allow exceptions), so MINOR.

Replace:
> moving to an earlier business day if the seventh day falls on a weekend or holiday.
with:
> moving to the nearest earlier day that isn't a Saturday, Sunday or legal holiday if the seventh day falls on one (Rule 306(a)(2)'s legal holidays include Columbus Day, the second Monday in October, and any other weekday the court is closed).

In `quote`, replace:
> [...] The “next day” is determined by continuing to count forward when the period is measured after an event and backward when measured before an event.
with:
> [...] The last day of the period so computed shall be included, unless it is a Saturday, a Sunday, or a legal holiday, in which event the period runs until the end of the next day which is not a Saturday, a Sunday, or a legal holiday. The “next day” is determined by continuing to count forward when the period is measured after an event and backward when measured before an event. [...] “Legal holiday” includes [...] the second Monday in October, observed as Columbus Day; [...] and any other day except Saturday or Sunday when the court is closed.

In `citation`, replace:
> C.R.C.P. 306(a)
with:
> C.R.C.P. 306(a)(1)-(2)

### crt-co-pueblo-sheriff-faq-procedure: MINOR (service deadline without the holiday move)

The landlord course "serve at least 7 days before it" doesn't say the seventh day moves back when it is a legal holiday under Rule 306, which the row invokes. Example: return Monday, October 19, 2026; serving on Columbus Day, October 12, looks like 7 days but is late under Rule 306(a) (due Friday, October 9).

Replace:
> serve at least 7 days before it,
with:
> serve at least 7 days before it (if the seventh day before falls on a Saturday, Sunday or legal holiday, which under C.R.C.P. 306(a)(2) includes Columbus Day, the second Monday in October, serve by the nearest earlier day that isn't one),

In `quote`, replace:
> shall not be charged any fee, charge, or cost for filing an answer in response to a forcible entry and detainer complaint
with:
> shall not be charged any fee, charge, or cost for filing an answer in response to a forcible entry and detainer complaint [...] C.R.C.P. 306(a): [...] The last day of the period so computed shall be included, unless it is a Saturday, a Sunday, or a legal holiday, in which event the period runs until the end of the next day which is not a Saturday, a Sunday, or a legal holiday. The “next day” is determined by continuing to count forward when the period is measured after an event and backward when measured before an event. [...] “Legal holiday” includes [...] the second Monday in October, observed as Columbus Day;

In `citation`, replace:
> C.R.C.P. 306(a)
with:
> C.R.C.P. 306(a)(1)-(2)

### crt-co-fremont-sheriff-civil-service: MINOR (service deadline without the holiday move)

Same as Pueblo: "at least 7 days before the return (counting backward from the return under C.R.C.P. 306(a))" without the holiday move; the citation field also lacks Rule 306.

Replace:
> (counting backward from the return under C.R.C.P. 306(a))
with:
> (counting backward from the return under C.R.C.P. 306(a), so a seventh day that falls on a Saturday, Sunday or legal holiday, which includes Columbus Day, the second Monday in October, moves to the nearest earlier day that isn't one)

In `quote`, replace:
> regardless of the number of attempts or actual mileage traveled by a sheriff within the zone or zip code during a sheriff's operational period.
with:
> regardless of the number of attempts or actual mileage traveled by a sheriff within the zone or zip code during a sheriff's operational period. [...] C.R.C.P. 306(a): [...] The last day of the period so computed shall be included, unless it is a Saturday, a Sunday, or a legal holiday, in which event the period runs until the end of the next day which is not a Saturday, a Sunday, or a legal holiday. The “next day” is determined by continuing to count forward when the period is measured after an event and backward when measured before an event. [...] “Legal holiday” includes [...] the second Monday in October, observed as Columbus Day;

In `citation`, replace:
> 30-1-109; 13-40-112
with:
> 30-1-109; 13-40-112; C.R.C.P. 306(a)(1)-(2)

### crt-co-la-plata-sheriff-eviction-service: MINOR (service deadline without the holiday move)

The row corrects the sheet's "five working days, not including Sundays and holidays" to seven days "counted under C.R.C.P. 306(a)", without saying the count is backward and moves off a legal holiday. A reader carrying over the sheet's "holidays" would use the state list and miss Columbus Day.

Replace:
> the seven days are counted under C.R.C.P. 306(a) (co-rule-306-a-time-computation)
with:
> the seven days are counted backward from the appearance under C.R.C.P. 306(a), so a seventh day that falls on a Saturday, Sunday or legal holiday, which includes Columbus Day, the second Monday in October, moves to the nearest earlier day that isn't one (co-rule-306-a-time-computation)

In `quote`, replace:
> through any commercial mail courier if the notice includes a receipt or other documentation demonstrating proof of delivery.
with:
> through any commercial mail courier if the notice includes a receipt or other documentation demonstrating proof of delivery. [...] C.R.C.P. 306(a): [...] The last day of the period so computed shall be included, unless it is a Saturday, a Sunday, or a legal holiday, in which event the period runs until the end of the next day which is not a Saturday, a Sunday, or a legal holiday. The “next day” is determined by continuing to count forward when the period is measured after an event and backward when measured before an event. [...] “Legal holiday” includes [...] the second Monday in October, observed as Columbus Day;

In `citation`, replace:
> C.R.C.P. 306(a)
with:
> C.R.C.P. 306(a)(1)-(2)

### crt-co-eagle-sheriff-guides-outdated: MINOR (pre-filing notice period: "legal holiday" undefined)

The row leaves open whether 2-4-108 or Rule 306(a) governs a pre-filing notice period, and its cautious course "waits past a last day that falls on a weekend or legal holiday". Forward count, so a missed holiday means filing too early: a ten-day breach notice whose tenth day is Columbus Day runs through Tuesday under Rule 306(a)(2), and filing that Tuesday (day 11) would be premature. A reader using 24-11-101(1)'s list wouldn't treat Columbus Day as a holiday. The cautious course should count it.

Replace:
> and waits past a last day that falls on a weekend or legal holiday.
with:
> and waits past a last day that falls on a weekend or legal holiday, counting Columbus Day (the second Monday in October, a legal holiday under C.R.C.P. 306(a)(2)) as one.

In `quote`, replace:
> Thereafter, every day shall be counted including holidays, Saturdays or Sundays. [...] The landlord must give written notice
with:
> Thereafter, every day shall be counted including holidays, Saturdays or Sundays. [...] “Legal holiday” includes [...] the second Monday in October, observed as Columbus Day; [...] The landlord must give written notice

In `citation`, replace:
> C.R.C.P. 306(a)(1), 355(b)
with:
> C.R.C.P. 306(a)(1)-(2), 355(b)

### crt-co-summit-sheriff-guides-outdated: MINOR (pre-filing notice period: "legal holiday" undefined)

Same as Eagle: "filing on the 11th day fits only ... if the tenth day isn't a Saturday, Sunday or legal holiday" and the course "if the last day falls on a weekend or legal holiday, treat the period as running through the next day that isn't" don't say that Rule 306(a)(2)'s list includes Columbus Day.

Replace:
> if the last day falls on a weekend or legal holiday, treat the period as running through the next day that isn't;
with:
> if the last day falls on a weekend or legal holiday (counting Columbus Day, the second Monday in October, a legal holiday under C.R.C.P. 306(a)(2), as one), treat the period as running through the next day that isn't;

In `quote`, replace:
> in which event the period runs until the end of the next day which is not a Saturday, a Sunday, or a legal holiday. [...] The residential tenant receives
with:
> in which event the period runs until the end of the next day which is not a Saturday, a Sunday, or a legal holiday. [...] “Legal holiday” includes [...] the second Monday in October, observed as Columbus Day; [...] The residential tenant receives

In `citation`, replace:
> C.R.C.P. 306(a)(1), 355(b), 520(b)
with:
> C.R.C.P. 306(a)(1)-(2), 355(b), 520(b)

### crt-co-teller-fed-cmo-exhibits: SERIOUS (a course called "safe under every reading" files late after Columbus Day)

The order: exhibits for a Webex trial at least two days before trial; the row counts that period backward under Rule 306(a)(1). Its course is "at least two business days before trial", called "the course that is safe under every reading". Trial Wednesday, October 14, 2026: two days before is Monday, October 12, Columbus Day, a Rule 306(a)(2) legal holiday, so the deadline moves back to Friday, October 9. A landlord who counts Columbus Day as a business day (the courts may be open, and 24-11-101(1) doesn't list it) files Monday, October 12: late, with the exhibits at risk at trial. The same happens with any Monday closure. Leaving out every legal holiday and closed day when counting business days makes the course safe again (it is then never later than Rule 306's date).

Replace:
> at least two business days before trial whether you appear in person or by Webex,
with:
> at least two business days before trial, counting as a business day no legal holiday (C.R.C.P. 306(a)(2)'s list includes Columbus Day, the second Monday in October, even where the court is open that day) and no other day the court is closed, whether you appear in person or by Webex,

In `quote`, replace:
> continuing to count forward when the period is measured after an event and backward when measured before an event.
with:
> continuing to count forward when the period is measured after an event and backward when measured before an event. [...] “Legal holiday” includes [...] the second Monday in October, observed as Columbus Day; [...] and any other day except Saturday or Sunday when the court is closed.

In `citation`, replace:
> C.R.C.P. 306(a)(1)
with:
> C.R.C.P. 306(a)(1)-(2)

### crt-co-20jd-ao-03-105-weather: OK

Reports the weather policy; states the forward and backward counts and that a closed day is a legal holiday. No count over a named holiday list; its advice (a governor's closing doesn't close the court) doesn't depend on Columbus Day.

### crt-co-10jd-ao-16-07-closures: OK

Closure procedure; states both directions; no holiday list. Its 7-day reminder ("check the new date still leaves 7 days") is generic.

### crt-co-11jd-cjd-16-05-closures: OK

Closure procedure; both directions stated; lists the Fremont page's planned closures (November 27, December 10 at 3:00, December 24), none on or next to a Monday holiday.

### crt-co-9jd-ao-16-01-closures: OK

Closure policy; both directions stated; no holiday list or count of its own.

### crt-co-7jd-ao-2016-05-closures: OK

Closure procedure; quotes the closed-court clause and both directions; no holiday list.

### crt-co-12jd-ao-2016-06-closures: OK

Closure procedure; both directions stated, with the warning that a closed last day moves a before-event deadline earlier.

### crt-co-la-plata-closures: OK

Lists the posted closures (November 26-27, December 24-25, 2026) and counts them as legal holidays; both directions stated. No Monday holiday involved.

### crt-co-otero-closures: OK

Closures December 4 (partial), December 25, January 1. Its backward course ("finish by the last earlier day that isn't a Saturday, Sunday or legal holiday ... unless that day is itself a legal holiday") is the rule's own test; it lists holidays with "include", not as a closed list. No listed date sits next to a Monday holiday.

### crt-co-logan-closures: OK

Afternoon closures November 25, November 27, December 24, 2026. The 24-11-101(1) mention only shows those afternoons aren't statutory holidays. The worked date (December 24 back to Wednesday, December 23) is right; no Monday holiday nearby.

### crt-co-morgan-closures: OK

Same pattern as Logan; worked dates (December 11 back to December 10, December 24 back to December 23) are right.

### crt-co-montezuma-closures: OK

Worked dates: forward from December 24/25 to Monday, December 28; backward to Wednesday, December 23. Both right (no holiday on December 23 or 28, 2026).

### crt-co-teller-clerk-filing: OK

"file anything due on a closure day the next day the court is open, unless it is a deadline counted back from a hearing, which moves earlier". Forward, the next open day is never later than Rule 306's day (an open Columbus Day only gives the landlord less time than the rule allows), and backward it says the deadline moves earlier. No holiday list.

## Spot-check

1. **C.R.C.P. 306(a)(2)** (`crcp-306.txt`, "reflects all rule changes adopted and effective as of October 12, 2026"): "“Legal holiday” includes the first day of January, observed as New Year’s Day; [...] the first Monday in September, observed as Labor Day; the second Monday in October, observed as Columbus Day; the eleventh day of November, observed as Veteran’s Day; [...] and any other day except Saturday or Sunday when the court is closed." Confirmed: Columbus Day is listed; Juneteenth and Cabrini Day are not. October 12, 2026 is the second Monday in October.
2. **C.R.C.P. 306(a)(1)**: reaches "any period of time prescribed or allowed by these rules, by order of court, or by an applicable statute"; a last day that is a Saturday, Sunday or legal holiday runs to "the next day which is not", and "The “next day” is determined by continuing to count forward when the period is measured after an event and backward when measured before an event." Confirmed: it reaches the 10th JD notice-to-set order and the Teller case management order (orders of court) and 13-40-112(3)'s seven days (a statute), each counted backward.
3. **C.R.S. 24-11-101(1)** (`crs2026-title-24.txt`): lists New Year's, Martin Luther King Jr., Washington-Lincoln, Memorial, "the nineteenth day of June, commonly called Juneteenth", Independence, Labor, "the first Monday in October, commonly called Frances Xavier Cabrini day", Veterans', Thanksgiving, Christmas and days appointed by the governor or President. No Columbus Day. Confirmed: the statute's list alone misses Rule 306's Columbus Day. Also read: **C.R.S. 2-4-108(1)-(2)** ("If the last day of any period is a Saturday, Sunday, or legal holiday, the period is extended to include the next day which is not"), which doesn't define "legal holiday", consistent with the Eagle and Summit fixes taking the longer list.

## Lead (not in the 22)

`co-rule-306-a-time-computation`, the statewide row most of these rows point to, says "A 'legal holiday' is one of the listed holidays or any other weekday the court is closed" without naming the list. Naming Columbus Day there (and that the statute's Cabrini Day and Juneteenth aren't on it) would cover every row that points to it.
