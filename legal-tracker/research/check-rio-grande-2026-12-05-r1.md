# Independent check, round 1: Rio Grande County Court and its Small Claims Division (12th JD)

Staging file: `legal-tracker/research/staging/court-rio-grande.csv` (8 rows, all NEEDS_REVIEW): 7 rows for Rio Grande County Court (two of them statute-only sheriff rows) and 1 for its Small Claims Division. I checked it on 2026-12-05 from disk only. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I didn't draft the rows. I read every row whole (`rule`, `quote`, `citation`, `notes`) and the 5 Rio Grande contacts (lines 242-246 of `court-contacts-CO.csv`).

**Counts: 8 checked. OK 4, MINOR 4, SERIOUS 0** (8 staging edits; 1 contact edit).

The rows are in good shape. The two statute-only sheriff rows are, word for word, the VERIFIED Las Animas rows with the county name, the pointers and the 18-06 sentence changed (machine word diff), and they need nothing. The Wednesday 9:00 a.m. returns course holds on a full recomputation. The findings are small:
- the small claims row's holiday pointer leads to a returns row that, for Rio Grande, describes only the holidays that can fall on a Wednesday, while a small claims trial day isn't published and the fifteenth day before it can be a Monday holiday;
- the returns row's "one or two days to serve" isn't true in a week like July 4, 2029, which the row itself uses as an example, and the course says nothing about an emergency closure on the return day, which the 12th JD's own closure order covers;
- the mediation quote has one statute piece out of the statute's order;
- the clerk-filing row ties the Collections page's list of payment types to the Rio Grande window, which the page doesn't do.

What I did:
- **Quotes.** My own scripts (`python3 -I`, paths as arguments, in `/tmp/claude-1000/s/955936699601/scratchpad/chk-rio-grande-r1/`), not the drafter's.
  - Normalization: NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs and no-break spaces handled; whitespace collapsed. Each quote split on `[...]`; each piece tried three ways: as is, with a lowercase hyphen at a line break joined, and with the hyphen kept (for "self-represented" and "victim-survivor").
  - Sources: the Rio Grande `txt/` pages (search pages excluded) and my own tag strip of the saved HTML; the Alamosa unit's copies of 2003-06 and 2011-04 (OCR), 2017-01, 2021-01, 2005-06, 2017-02 and the clinic slides; the Eagle copy of `e-filing-non-attorneys.txt`; every `rules/lexis/*.txt`, cut at the "Annotations" line; C.R.S. 2026 titles 13, 24, 30 and 38, with page headers removed and every ANNOTATION block cut to the next section heading.
  - **All 146 pieces are found, 0 missing**, each in the source its citation names (page pieces in their own pages; 2003-06's listing entry in `cjo-list-p6`; the orders in their Alamosa copies; statutes only in their titles; small claims rules only in `small-claims-5xx.txt`).
  - **Planted negatives: 34 near misses, all caught.** Thursday and 8:30 a.m. returns; 8-5 courthouse hours; 925 5th Street; 719-657-3349; a December 23-24 closure; 2011-04 open to 5:00 p.m.; 2021-01 counters to 4:30 p.m.; "must file documents in paper format" in 2017-01; a $35 payment plan fee; Courtroom B code 2594 004 3642; Courtroom Z/advisement code 2598 753 7901; virtual appearance "allowed ... without prior approval"; 719-589-7612 for self-help; Ms. Mizell's office in the Rio Grande court; a "weekly" Call4All clinic; mediation court ordered "in all counties"; five days in 13-40-111(1); "Indigenous Peoples Day" in Rule 306(a)(2); "forward when measured before"; Columbus Day as "the first Monday in October" in 24-11-101; "next succeeding business day" in 24-11-110; 35 days in Rule 312(a); $40 in (a.5); $15 in 105.5(2); $300 in (gg); forty-five days in 13-40-115(3); cooking utensils dropped from 38-20-102(3)(a); ten days in Rule 504(a); 2005-06 "will provide copies"; 2017-02 "shall return the exhibit"; "the plaintiff's property" in 13-6-411.5(2); a server "twenty-one years or older" in Rule 304(c); "ten or fewer single-family rental homes" in 13-40-110(1)(a)(III)(B).
  - **Controls:** 4 positive controls found (the return line, Rule 306's Columbus Day, the Courtroom B code, (gg)'s two hundred dollars). Title 13's annotation-only "An actual appearance always cures a" is in the raw file and absent once annotations are cut.
  - **Inside `rule`:** every passage in single quotes is in the row's own quote (machine-checked; the only hits were possessives such as "(a.5)'s").
  - **With my edits applied to a scratch copy:** every old text occurs once in its row, applied in order; the edited file has 149 pieces, 0 missing (the 3 added 24-11-101 pieces are the returns row's own); the contact old text occurs once in the whole file.
- **Order listing.** Rio Grande's saved listing pages 0 and 6 have the same media links as Alamosa's (hash of the sorted links, 10 and 3 items) and both have seven pages; since every one of Alamosa's 63 orders is tagged for all six counties, the two listings hold the same orders. The "same orders" claim holds.
- **Pointers.** Every `crt-`, `co-` and `edu-` id in `rule`, `notes` and `citation` exists, VERIFIED in `court-rules-CO.csv`, in staging or in `lease-clauses.csv` (machine-checked; "co-tenant" and "co-sponsored" excluded). `check-court-research.py CO` (151 courts, 726 rule rows) and `check-court-contacts.py CO` both pass.
- **The Wednesday returns calendar** (`cal.py`): every weekday issue date from 2026-12-01 to 2028-12-31, with 24-11-101(1)-(2) (Sunday-to-Monday shifts), Rule 306(a)(2)'s second Monday in October and the December 24-25, 2026 closure. Results:
  - No Wednesday in that span is a legal holiday or a published closure (the next Wednesday holidays are July 4, 2029, June 19, 2030 and December 25, 2030). The notes' claim holds.
  - Every window holds an open Wednesday; no issue date is left without one.
  - The fewest days to serve, counting back 7 days from the latest open Wednesday: Wednesday issue 7, Thursday 6, Friday 5, Monday 2, Tuesday 1, as the row says. The backward count never moves a deadline in the span (the seventh day before a Wednesday is a Wednesday, and none is a holiday), so the Monday-holiday squeeze doesn't arise, as the row says.
  - Both dated examples hold: January 5, 2027 is a Tuesday, its window is January 12-19 with only January 13 a Wednesday, and service is due January 6; July 4, 2029 is a Wednesday, so a July 11, 2029 return needs service by Tuesday, July 3.
  - Outside the span, the row's own July 2029 week gives a Tuesday issue zero days (finding below). "File on a Wednesday, Thursday or Friday" still leaves 4 or more days that week (June 27, 28 and 29, 2029 give 6, 5 and 4).
  - The money case: 14 days before a Wednesday is a Wednesday, so its backward count works the same way. The small claims 15 days count back to a Tuesday from a Wednesday trial (July 4, 2028 is the one Tuesday holiday in the span), but the trial day isn't published, so the count can land on any weekday (finding below).
- **Read whole or in the part a row states:** C.R.S. 13-6-501; 13-6-411.5; 13-40-110(1); 13-40-111(1)-(4); 13-40-112; 13-40-115(1)-(3); 24-11-101; 24-11-110; 30-1-104(1)(a.5), (b.5), (h.5), (gg), (1.5); 30-1-105.5; 38-12 part 1's section list; C.R.C.P. 306, 312(a)-(c), 504(a)-(c); 12th JD AO 2003-06, 2011-04 and 2021-01 (OCR and text) and 2017-01; every saved Rio Grande page; the VERIFIED `crt-co-12jd-filing-efiling-hours`, `-which-orders-govern`, `-ao-2016-06-closures`, `crt-co-alamosa-civil-return-dates`, `-mediation-not-published`, `co-cjd-13-01-self-help-limits`, `co-cjd-23-03-trials-in-person`, `co-rule-511-b-small-claims-magistrate`, `co-form-jdf109-writ-stay`, and word diffs of every row against its VERIFIED Las Animas (and Alamosa self-help) counterpart. I also read `docs/court-research.md` and the decision-log sections named in the prompt.

**The drafter's questions:**
1. The weekday counts (14, 13, 12, 9, 8; 7, 6, 5, 2, 1) and both dated examples are right under Rule 306(a), with the one gap below for a Wednesday-holiday week. "File on a Wednesday, Thursday or Friday if you can" is the right course: it always leaves at least 4 days to serve, and the summons issued any day up to the next Wednesday still has the pre-filled latest Wednesday in its window. Reading "County Court Civil" as including evictions is safe, since the course puts the date on the summons and lets the court's papers control.
2. Stating 13-6-501(5) is sound and no wider than the statute: the row says no page has a magistrate hearing county civil cases, gives the waiver rule (the statute's traffic and civil infraction exceptions aren't landlord matters), and leaves who hears a case to the court's papers, as the VERIFIED Clear Creek and Las Animas rows do.
3. Mailing a money or small claims complaint to the street address is right: the Collections page gives that address as the "mailing address" for the courthouse and no post office box is published; a new eviction stays at the counter, as the settled mail-filing fix requires.
4. Citing the Alamosa clinic slides through the Rio Grande self-help page's pointer is the right width: one sentence, called a clinic's education, "without naming Rio Grande", with the course following the court's papers.

---

## FINDINGS

### crt-co-rio-grande-clerk-filing: MINOR (the Collections page's payment types are tied to the Rio Grande window)

The address, Room 204, phone, email, Clerk of Court, the two hours statements and the orders' hours, the December 24-25, 2026 closure, the no-fax order, 2017-01's paper filings, the collections block (both collections numbers, the payment plan's $25 limited to fines at sentencing), the three e-filing lines, and 13-40-112(2), 113.5(1)(b) and (e) all match their sources.

**The hours.** The pages' "Monday-Friday: 8:00 a.m. - 4:00 p.m." and 2011-04's and 2021-01's 8-noon and 1-4 are both quoted. They are a difference within the court's own sources, not a conflict with a higher rule, as the VERIFIED `crt-co-12jd-filing-efiling-hours` already treats Alamosa's. The course uses the narrower hours, which is safe under either. 2011-04's other lines (the Mineral court's Fridays, Collections Investigators, judges not holding court after 4:00 p.m.) don't change a Rio Grande landlord's course.

**Counter filing for a new eviction.** It matches the settled mail-filing fix and 13-40-112(2)'s "no later than the next business day following the day on which the plaintiff files". Mail is offered only for money and small claims complaints and for later papers. The fee-waiver sentence says "later papers ... (a new eviction still at the counter)".

**The gap.** The row says the Collections page lists Rio Grande in-person payments "by check, cash, money order, Visa, Master Card or Discover Card". The page doesn't say that. The list ("We accept the following payment types: Check, Cash, Money Order, Visa, Master Card, Discover Card") sits inside the Collections Investigator Office's block (Alamosa address, email, phone and hours), before the "In-Person and Pay-By-Phone Information by County" list. It may be a page-wide list, but the page doesn't tie it to the Del Norte window. Nothing in the course depends on it, so this is minor. The fix states where the list sits. The quoted words are already in the quote.

Replace:
> pay-by-phone 719-657-3394, by check, cash, money order, Visa, Master Card or Discover Card, and mail payments
with:
> pay-by-phone 719-657-3394 (the page's 'We accept the following payment types: Check, Cash, Money Order, Visa, Master Card, Discover Card' follows the Collections Investigator Office's details and doesn't name a county), and mail payments

### crt-co-rio-grande-returns: MINOR (a Tuesday issue in a Wednesday-holiday week leaves no days; no course for a closure on the return day)

The rest holds:
- the return line, the two "under construction" pages, the judges, Courtroom B and Z codes and the county page's advisement code;
- 13-6-501(5) at its width (above);
- 13-40-110(3.5), 111(1), 112(1)-(3), 113(4)(a), 115(1); 24-11-101(1)-(2), 24-11-110;
- C.R.C.P. 303.1(b), 304(b)(2), (c), 306(a), 312(a), 355(a)-(b).

The latest-Wednesday course, service from the day the summons issues by another adult or a process server, service in hand after victim-survivor notice, the 13-40-110(3.5) disclosure, the alias summons with mailing, and the money case's 14 days counted backward all match their sources and the VERIFIED Las Animas and Chaffee rows. The calendar recomputation above confirms the weekday counts, the December 2026 to 2028 claim and both examples.

**Gap 1.** The row says "a summons issued on a Monday or Tuesday leaves only one or two days to serve". That is true from December 2026 through 2028, but not in a Wednesday-holiday week. The row's own July 2029 example shows it. A summons issued Tuesday, July 3, 2029 has only Wednesday, July 11 in its 7-to-14-day window (July 10-17). The seventh day before July 11 is July 4, a holiday. So service is due Tuesday, July 3, the day the summons issues: zero days, not one. The course ("file on a Wednesday, Thursday or Friday") already avoids this (June 27-29, 2029 leave 6, 5 and 4 days), so the fix is a statement only, using sources the row already quotes.

Replace:
> leaves only one or two days to serve (for example, a summons issued Tuesday, January 5, 2027 has only Wednesday, January 13 in its window, so service is due by Wednesday, January 6, 2027).
with:
> leaves only one or two days to serve (for example, a summons issued Tuesday, January 5, 2027 has only Wednesday, January 13 in its window, so service is due by Wednesday, January 6, 2027), and none when the seventh day before that Wednesday is a holiday (a summons issued Tuesday, July 3, 2029 has only Wednesday, July 11 in its window, so service is due that same day, July 3).

**Gap 2.** The row states 24-11-110 (a return on a day the office is closed "shall stand continued to the next succeeding full business day ... at the same time and place") only as a reason to pick an open Wednesday. The course says nothing about a return day on which the court closes after the summons issues (weather, utilities). The 12th JD has its own process for that. The VERIFIED `crt-co-12jd-ao-2016-06-closures` has the parties contact the clerk's office or go to the window on the next business day to reschedule. Its course also says to check that service still leaves 7 days before a moved return. The clerk-filing row points to that closures row, but the returns row, where a landlord would look, doesn't. The cautious course does both: be at the courthouse at the continued time, and follow the district's process. The fix adds one clause. 24-11-110 is already quoted and cited. The closures row is a pointer, VERIFIED.

Replace:
> ask for a default only after the close of business on the return day;
with:
> ask for a default only after the close of business on the return day; if the court is closed on the return day, the return stands continued to the next full business day at the same time and place (24-11-110), so be at the courthouse then and also follow crt-co-12jd-ao-2016-06-closures;

### crt-co-rio-grande-remote: OK

The prior-approval sentence and the livestream warning are quoted. On the other side are 13-40-113.5(1)(a), (2), 113(4)(c) and Rule 343(i), and the statute controls in a residential county court eviction. The Courtroom B code (2594 004 3624), the Visiting Judges code (2598 463 5011) and 720-650-7664 match the virtual page. 719-657-3394 matches the location page. Outside a residential county court eviction, the page and `co-cjd-23-03-trials-in-person` apply. The course (complaint choice, JDF 105 at least 48 hours ahead, be ready in person, the court's connection information, call at once if disconnected) is safe under every reading. It matches the VERIFIED Las Animas row (word diff).

### crt-co-rio-grande-self-help: OK

These match the pages:
- Lisa Mizell, (719) 589-7621, 12selfhelp@, and her office in the Alamosa Justice Center;
- the pointer to the Alamosa page;
- Caitlin Mizell on Judges and Staff (all six counties);
- the Call4All line, with "free monthly clinic serving seniors and low-income individuals" and both sponsors;
- the San Luis Valley attorney list;
- the Important Links.

"No self-help room or walk-in hours in Del Norte are published" holds on the pages read. `co-cjd-13-01-self-help-limits` does say what a party tells self-help staff "is neither confidential nor privileged". The coordinator is offered for forms and procedure only. No row sends the landlord to the clerk.

### crt-co-rio-grande-mediation-not-published: MINOR (one 13-40-110 piece is out of the statute's order)

The rule holds:
- the three affidavit grounds match 13-40-110(1)(a)(I), (II)(A)-(B) and (III)(A)-(B), read whole;
- (d)'s affirmative defense and dismissal without prejudice are quoted;
- the slides' one sentence is at its width, a clinic's education "without naming Rio Grande";
- "none of the district's chief judge orders is on mediation" matches the VERIFIED district rows. 2021-01's "Any Court Ordered Mediation" is only a list of in-person services, not an order on mediation.

The course is safe. The wording matches the VERIFIED Las Animas row (word diff).

**The gap.** The quote runs (I), (II)(A), (III)(A)-(B), (d), then (II)(B) ("Does not receive supplemental security income ..."). The VERIFIED Las Animas row has (II)(B) in its place, after (II)(A). Pieces from one section should follow the source's order, so a reader can match each to its subsection. The fix moves it back. The text is unchanged.

Replace:
> [...] A 501(c)(3) nonprofit organization
with:
> [...] Does not receive supplemental security income, social security disability insurance under Title II of the federal [...] A 501(c)(3) nonprofit organization

Replace:
> a new complaint must be filed. [...] Does not receive supplemental security income, social security disability insurance under Title II of the federal
with:
> a new complaint must be filed.

### crt-co-rio-grande-sheriff-service-not-published: OK

This row is the VERIFIED `crt-co-las-animas-sheriff-service-not-published` word for word, except for:
- the county name;
- "Rio Grande County's own site";
- the returns pointer;
- the dropped 18-06 sentence and its quote and citation, which were Las Animas-only.

It carries all of Las Animas round 3's 105.5(2) wording. The $35 for the first paper in a zone county stays for the courts, in both the rule text and the course. The co-tenant readings under (h.5)(II), the notice-to-quit question and the "surer server from the start" course are as settled. I read 30-1-104(1)(a.5), (b.5), (h.5)(I)-(II), (2), 30-1-105.5(1)-(2), 106(1), 108, 109, 116(1), 30-10-515, 13-40-112(1)-(3), 115(1) and C.R.C.P. 304(c), (d)(1) against it, and it matches. Not linking the sheriff is stated as "no page or order read". The notes call the sheriff's own pages a lead. The row measures no practice and says so.

### crt-co-rio-grande-sheriff-writ-not-published: OK

This row is the VERIFIED `crt-co-las-animas-sheriff-writ-not-published` word for word, except for the county name and pointers. The quote and citation are identical. The following match the statute text read:
- 13-40-122(1)(a)-(c), (a.5), (2)-(4), (2.5) and 115(3);
- (gg) with both readings, and "once per location for each service or execution";
- (1.5)'s "shall contract" and its execution sentence;
- the whole of 122(4);
- the whole-house lien caution, the 38-20-102(3)(a) exempt list and the 38-20-116(1)-(2) steps.

The 30-day exceptions attach to the benefits 30 days only. The course is safe under every reading.

### crt-co-rio-grande-sc-not-published: MINOR (the 15-day count's holidays point to a row that lists only Wednesday holidays)

The rest holds:
- venue in 13-6-411.5(1)-(2) with lesson 6's cautious course;
- 13-6-407(2)(b), 410, 2005-06 and 2017-02 (both quoted from the Alamosa copies);
- Rules 504(a), 507, 511(b) ("at least seven days", as the VERIFIED statewide row), 515(a) and 519;
- (b.5);
- the 38-12 part 1 range (101 to 106, with 102.5 inside it).

"No magistrate" is the Judges and Staff page's empty heading. The course stays within Rule 504(b) and doesn't rely on the clerk's certified mail.

**The gap.** The course counts the 15 days back "if the fifteenth day before is a Saturday, Sunday, legal holiday or a weekday the court is closed", and says "the legal holidays are those crt-co-rio-grande-returns lists, Rule 306(a)(2)'s second Monday in October included". In Las Animas that pointer worked, because that returns row lists the Monday holidays. The Rio Grande returns row was rewritten for a Wednesday docket. Its `rule` lists only the fixed-date holidays that can fall on a Wednesday (January 1, June 19, July 4, November 11, December 25), the appointed days and Columbus Day. The small claims trial day isn't published, so the fifteenth day before it can be any weekday. Take a Tuesday, February 2, 2027 trial: its fifteenth day before is Monday, January 18, 2027 (Dr. Martin Luther King, Jr. day), so service is due by Friday, January 15. A landlord who took the pointer's list as complete could serve on January 18, which is late under Rule 306(a)(1). That is the same kind of error as Chaffee round 1's. It is minor here, because the course's own words ("legal holiday") and the `co-rule-306-a-time-computation` pointer are right. The fix lists the holidays in the row, adds 24-11-101(1)-(2) to the quote (the returns row's own pieces, machine-checked) and adds it to the citation.

Replace:
> the legal holidays are those crt-co-rio-grande-returns lists, Rule 306(a)(2)'s second Monday in October included;
with:
> the legal holidays are those C.R.S. 24-11-101(1) lists (January 1, the third Mondays in January and February, the last Monday in May, June 19, July 4, the first Mondays in September and October, November 11, the fourth Thursday in November, December 25, and any day the governor or the President appoints or recommends as a day of fasting or prayer or thanksgiving), the Monday after one of them that falls on a Sunday (24-11-101(2)), and Rule 306(a)(2)'s second Monday in October;

Replace:
> and any other day except Saturday or Sunday when the court is closed.
with:
> and any other day except Saturday or Sunday when the court is closed. [...] The first day of January, commonly called New Year's day; the third Monday in January, which shall be observed as the birthday of Dr. Martin Luther King, Jr.; the third Monday in February, commonly called Washington-Lincoln day; the last Monday in May, commonly called Memorial day; the nineteenth day of June, commonly called Juneteenth; the fourth day of July, commonly called Independence day; [...] the first Monday in September, commonly called Labor day; the first Monday in October, commonly called Frances Xavier Cabrini day; the eleventh day of November, commonly called Veterans' day; the fourth Thursday in November, commonly called Thanksgiving day; the twenty-fifth day of December, commonly called Christmas day; and any day appointed or recommended by the governor of this state or the president of the United States as a day of fasting or prayer or thanksgiving, are hereby declared to be legal holidays [...] In case any of said holidays or any other legal holiday so designated falls upon a Sunday, then the Monday following shall be considered as the holiday,

Replace:
> 13-6-411.5, 30-1-104(1)(b.5);
with:
> 13-6-411.5, 24-11-101(1)-(2), 30-1-104(1)(b.5);

---

## Contact edits

One. I checked lines 242-246 field by field against the saved pages (machine grep):
- the phones: 719-657-3394, 719-589-7621, 719-589-4996 ext. 2, 719-589-7626, 719-589-7679 (jury line) and 720-650-7664;
- the emails;
- the codes: Courtroom B 2594 004 3624, Courtroom 7 927 191 190, Courtroom C 927 426 348 (Division D), 922 772 189;
- the hours statements, with the orders' hours beside the pages';
- the Alamosa Justice Center address.

Line 242 keeps a new eviction at the counter and offers mail only for money and small claims complaints and later papers, which agrees with the row. Line 245 rests "not published" on the pages, not a search. None sends the landlord to the clerk with questions. Line 242's payment note has the same payment-type point as the clerk-filing row:

Replace:
> pay-by-phone 719-657-3394 (check, cash, money order, Visa, Master Card, Discover), or by mail
with:
> pay-by-phone 719-657-3394 (the page lists check, cash, money order, Visa, Master Card and Discover as accepted payment types with the Collections Investigator Office's details, naming no county), or by mail

---

## Spot-check

Five high-stakes rules, read against the official text:
1. **C.R.S. 13-40-111(1) and 13-40-112(1)-(4).** Checked:
   - the summons is issued by the clerk or the landlord's attorney "upon filing", with a return "not less than seven days but not more than fourteen days after the day of issuing";
   - no default for possession before the close of business on the return day;
   - personal service only after victim-survivor notice;
   - posting only after diligent effort;
   - the plaintiff's first-class mailing by the next business day after filing;
   - service at least seven days before the appearance;
   - "business days" excluding legal holidays.

   With the calendar recomputation, the returns, clerk-filing and service rows match.
2. **C.R.C.P. 306(a)(1)-(2) with C.R.S. 24-11-101(1)-(2) and 24-11-110.** Checked:
   - the backward count before an event;
   - Rule 306's list ("includes" the second Monday in October and "any other day except Saturday or Sunday when the court is closed");
   - 24-11-101's fixed dates, Monday holidays, appointed days and Sunday-to-Monday shift;
   - 24-11-101(2)'s "Nothing in this section shall prevent the issuing or serving of process";
   - 24-11-110's continuance to the next full business day at the same time and place.

   The returns row matches; the small claims row matches with the fix.
3. **C.R.S. 13-6-501(5).** "Except in class A and class B traffic infraction matters and civil infraction matters", all parties must waive on the record before a county court magistrate hears a matter, and an objecting party's case goes back to a county judge. The returns row's sentence matches for every landlord matter.
4. **C.R.S. 30-1-105.5(1)-(2) with 30-1-104(1)(a.5), (b.5), (h.5), (gg) and (1.5).** Checked:
   - (1) yields to (2) in a zone county, and (2) names only the zone fee and $10 for each later paper;
   - $35 and $20;
   - (h.5)(II)'s operational period;
   - (gg)'s $200, the two-hour exception, the detailed accounting and "once per location for each service or execution";
   - (1.5)'s "shall contract" for service only.

   Both sheriff rows match.
5. **C.R.S. 13-6-411.5(1)-(3) with C.R.C.P. 504(a) and 515(a).** Checked:
   - the defendant's county at filing;
   - (2)'s part 1 actions "for the recovery of a security deposit or for damage to property" in the county where "the defendant's property" is;
   - (3)'s waiver by defending at trial;
   - fifteen days' service;
   - default only with the court satisfied on venue.

   The small claims row matches, and its cautious venue course is safe under either reading of (2).
