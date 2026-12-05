# Independent check, round 2: Rio Grande County Court and its Small Claims Division (12th JD)

Staging file: `legal-tracker/research/staging/court-rio-grande.csv` (8 rows, all NEEDS_REVIEW), with round 1's fixes applied (`check-rio-grande-2026-12-05-r1.md`): 7 rows for Rio Grande County Court (two of them statute-only sheriff rows) and 1 for its Small Claims Division. I checked it on 2026-12-05 from disk only. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I didn't draft the rows or do round 1. I read every row whole (`rule`, `quote`, `citation`, `notes`) and the 5 Rio Grande contacts (lines 242-246 of `court-contacts-CO.csv`).

**Counts: 8 checked. OK 6, MINOR 2, SERIOUS 0** (8 staging edits; 0 contact edits).

Round 1's four fixes hold and added no error of their own: the small claims holiday list is complete and right, the payment types now sit with the Collections Investigator Office as the page has them, the mediation pieces are in the statute's order, and the Tuesday-before-a-Wednesday-holiday example is right. The findings:
- the returns row still says a Wednesday, Thursday or Friday filing leaves time to serve, but in the week two weeks before a Wednesday holiday a Wednesday filing leaves none, and Thursday to Tuesday filings have no open Wednesday at all (first in June 2029); its "none" for a Monday summons in a holiday week should be "one";
- the returns row's round 1 closure clause points to the 12th JD closure order without quoting it, and the order ("to reschedule the hearing for the next available date") and 24-11-110 ("stand continued to the next succeeding full business day") don't say the same thing;
- one spurious `[...]` inside the 24-11-101(1) holiday list, in both the returns and small claims rows, where the statute omits nothing.

What I did:
- **Quotes.** My own scripts (`python3 -I`, paths as arguments, in `/tmp/claude-1000/s/955936699601/scratchpad/chk-rio-grande-r2/`), not the drafter's or round 1's.
  - Normalization: NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs and no-break spaces removed; whitespace collapsed. Each quote split on `[...]`. Each piece tried three ways: as is, with a lowercase hyphen at a line break joined, and with the hyphen kept.
  - Sources: the Rio Grande `txt/` pages (search pages excluded); the Alamosa `txt/` copies of the 12th JD orders (OCR and text) and the clinic slides; the Eagle copy of `e-filing-non-attorneys.txt`; every `rules/lexis/*.txt`, cut at the "Annotations" line; C.R.S. 2026 titles 13, 24, 30 and 38, with page headers removed and every ANNOTATION block cut to the next section heading.
  - **All 149 pieces are found, 0 missing.** Each is in the source its citation names: the page pieces in their own Rio Grande pages; 2003-06's listing entry in `cjo-list-p6`; 2003-06, 2011-04, 2017-01, 2021-01, 2005-06 and 2017-02 in their Alamosa copies (media-17297, 17341, 17354, 17372, 17304, 17356); the clinic sentence in `fed-clinic-slides.txt`; statutes only in their titles; Rules 303.1, 304, 306, 312, 343, 355 and 504-519 in their own files.
  - **Planted negatives: 22 near misses, all caught.** Most are in round 1's new text:
    - 24-11-101: "the second Monday in January" (MLK); Cabrini day on "the second Monday in October"; "the twentieth day of June"; "the Friday before" for the Sunday shift; "the fourth Friday in November"; "the tenth day of November";
    - Rule 306: "observed as Indigenous Peoples Day"; "forward when measured before an event";
    - 24-11-110: "next succeeding business day"; "or on a Sunday";
    - Rule 504(a): "at least ten days";
    - 13-40-111(1): "not more than twenty-one days";
    - 13-40-110: "Did not receive"; "ten or fewer single-family"; "with prejudice";
    - the pages: an 8:30 a.m. return; Courtroom Z code 2598 753 7901; "American Express" added to the payment types; "Cash accepted by mail"; pay-by-phone 719-657-3349; a December 23-24 closure; a $35 payment plan fee.
  - **Controls:** a positive control (Rule 306's Columbus Day) is found. Two annotation-only phrases are absent once annotations are cut: title 24's "Jury verdict may be received on a legal" and title 13's "An actual appearance always cures a".
  - **Order and ellipses.** Pieces from one section follow the source's order in every row; the mediation row's 13-40-110 pieces now run (1)(a)(I), (II)(A), (II)(B), (III)(A)-(B), (d). A `[...]` between two pieces that are adjacent in the source omits nothing:
    - Most such cases are at a subsection label, a page break or a sentence boundary: "defaulted, [...] but"; "shall [...] prevent"; "(II) ... structure. [...] The zone-"; "writ. [...] A landlord"; "pet animals. [...] The landlord"; "real [...] property". These are harmless and are the same as in the VERIFIED Las Animas rows.
    - One is mid-list: "Independence day; [...] the first Monday in September" in 24-11-101(1). The statute runs straight on there, so the ellipsis suggests a holiday was dropped when none was. It is fixed below in both rows.
  - **Inside `rule`:** every passage in single quotes is in the row's own quote (machine-checked).
  - **With my edits applied to a scratch copy:** every old text occurs exactly once in its row, applied in order; the edited file has 148 pieces, 0 missing (two pieces merged by the ellipsis fixes, one 2016-06 piece added, found only in `alamosa/txt/media-17352.txt`); every pointer still exists.
- **Pointers.** All 78 `crt-`, `co-` and `edu-` ids in `rule`, `notes` and `citation` exist, VERIFIED in `court-rules-CO.csv`, in staging or in `lease-clauses.csv` (machine-checked; "co-tenant", "co-tenants" and "co-sponsored" excluded). A planted misspelling (`crt-co-12jd-ao-2016-06-closurez`) was caught in both rows that name the closures row.
- **Calendar** (`cal.py`):
  - **Holidays used:** 24-11-101(1), with (2)'s Sunday-to-Monday shift; Rule 306(a)(2)'s second Monday in October; the December 24-25, 2026 closure.
  - **Days checked:** every weekday issue date from 2026-12-01 to 2030-12-31.
  - **Wednesday holidays:** from December 2026 the next ones are July 4, 2029, June 19, 2030, December 25, 2030 and January 1, 2031. None falls from December 2026 through 2028, as the notes say.
  - **2026-2028:** every window holds an open Wednesday. The fewest days to serve are 7, 6, 5, 2 and 1 for a summons issued Wednesday, Thursday, Friday, Monday and Tuesday, as the row says. January 5, 2027 is a Tuesday, and its service is due January 6. A July 11, 2029 return needs service by Tuesday, July 3, 2029.
  - **2029-2030:** this is the finding below. In the week two weeks before each Wednesday holiday, a Wednesday issue leaves 0 days and Thursday to Tuesday issues have no open Wednesday. In the week before, the counts are 6, 5 and 4 days (June 27-29, 2029), and Monday and Tuesday give 1 and 0.
- **Small claims (2027-2028 examples)**, each 15 days back under Rule 306(a) with the row's own list:
  - Tuesday, February 2, 2027 trial: the 15th day before is MLK day (January 18), so serve by Friday, January 15.
  - Tuesday, July 20, 2027 trial: the 15th day before is Monday, July 5, the Monday after a Sunday July 4 (24-11-101(2)), so serve by Friday, July 2.
  - Tuesday, October 26, 2027 trial: the 15th day before is October 11, Columbus Day, a holiday under Rule 306(a)(2) only. Serve by Friday, October 8.
  - Tuesday, February 1, 2028 trial: the 15th day before is MLK day (January 17), so serve by Friday, January 14.
  - Wednesday, July 19, 2028 trial: the 15th day before is Tuesday, July 4, so serve by Monday, July 3.

  The row's list gives the right answer in each. Saturday holidays in 2027-2028 (June 19 and December 25, 2027; January 1 and November 11, 2028) don't move to the Friday under 24-11-101 or Rule 306. A Friday the court closes for one is caught by the row's "a weekday the court is closed". No source read publishes those closures, so that is a lead (below), not a finding.
- **Read whole or in the part a row states:**
  - C.R.S.: 13-6-501(5); 13-6-407(2)(b), 410, 411.5; 13-40-110(1)(a)-(f); 13-40-111(1); 13-40-112(1)-(3); 13-40-113(4)(a), (c); 13-40-113.5 (whole); 13-40-115(1), (3); 24-11-101 (whole); 24-11-110; 30-1-104(1)(a.5), (b.5), (gg), (h.5), (1.5), (2);
  - C.R.C.P. 306(a);
  - 12th JD AO 2016-06 (`media-17352.txt`);
  - the Collections & Payments D12 page (whole), the county, location, Judges and Staff, virtual, self-help, clinics and business resources pages;
  - the VERIFIED `crt-co-12jd-ao-2016-06-closures`, `co-rule-306-a-time-computation` and `co-rule-504-a-small-claims-service-15-days`;
  - word diffs of the sheriff rows (no change but the county, the pointers and the Las Animas-only 18-06 sentence) and of the small claims row against their VERIFIED Las Animas counterparts.

  I also read `docs/court-research.md`, the decision-log sections named in the prompt, and round 1's report.

---

## FINDINGS

### crt-co-rio-grande-clerk-filing: OK

Round 1's payment-types fix is right. On the Collections & Payments D12 page, "We accept the following payment types: Check, Cash, Money Order, Visa, Master Card, Discover Card" follows the Collections Investigator Office's Alamosa address, email, phone, hours and "include your name and case number" line. It comes before "In-Person and Pay-By-Phone Information by County", and nothing in it names a county; the page's own heading covers all six counties. The course no longer names payment types at the window.

The rest matches its sources:
- the address, Room 204, phone, email and Clerk of Court;
- the pages' 8-4 hours and the 8-noon and 1-4 hours of AO 2011-04 (media-17341 OCR) and 2021-01 (media-17372), with the course on the narrower hours;
- the December 24-25, 2026 closure;
- the fax and paper-filing orders;
- the in-person and pay-by-phone entry for Rio Grande (8:00 a.m.-4:00 p.m., 719-657-3394);
- mail by check or money order only;
- the $25 fee limited to fines and fees "due the day of sentencing";
- the three e-filing lines;
- 13-40-112(2), 113.5(1)(b) and (e), read in the statute.

A new eviction stays at the counter. The fee-waiver line is "for the courts", and the course works under either reading.

### crt-co-rio-grande-returns: MINOR (the week two weeks before a Wednesday holiday; "none" for a Monday summons; the closure order not quoted; one spurious ellipsis)

The rest holds, and round 1's two additions are right as far as they go:
- July 3, 2029 is a Tuesday, its 7-to-14-day window (July 10-17) holds only Wednesday, July 11, and the seventh day before is July 4, so service is due July 3.
- 24-11-110 continues an appearance or return due at a closed public office "to the next succeeding full business day at such public office at the same time and place". For a legal holiday, 24-11-101(2) continues a return "to the next succeeding day at the same time and place", which for a Wednesday holiday is the same Thursday. The row's sentence is right for every Wednesday case.
- The pointer `crt-co-12jd-ao-2016-06-closures` exists and is VERIFIED.

Also checked and holding:
- the return line;
- the two "under construction" pages;
- the judges, the empty "Magistrate" heading, and the Courtroom B, Z and Visiting Judges codes;
- 13-6-501(5) at its width;
- 13-40-110(3.5), 111(1), 112(1)-(3), 113(4)(a), 115(1);
- Rules 303.1(b), 304(b)(2), (c), 306(a), 312(a), 355(a)-(b);
- "the seventh day before a Wednesday is a Wednesday", so no Monday holiday lands on it;
- the money case's 14 days counted back.

**Gap 1 (the course's "Wednesday, Thursday or Friday").** The row says the latest Wednesday is "14 days after a summons issued on a Wednesday" and tells the landlord to "file on a Wednesday, Thursday or Friday if you can ... so there is time to serve". That fails in the week that starts two weeks before a Wednesday holiday:
- **Wednesday issue:** a summons issued Wednesday, June 20, 2029 has June 27 and July 4 in its window (June 27 to July 4). July 4 is a holiday, so the latest open Wednesday is June 27, and its seventh day before is June 20. Service is due the day the summons issues.
- **Thursday to Tuesday issues** (June 21-26, 2029) have only July 4 in their windows, so no open Wednesday at all. The course's parenthesis ("file on another day so that an open Wednesday falls in the window") covers these, but not the Wednesday.
- **Repeats:** the same happens June 5-11, 2030 (before June 19) and December 11-24, 2030 (before December 25 and January 1, 2031).
- **The week after works:** filing Wednesday, June 27 to Friday, June 29, 2029 leaves 6, 5 and 4 days.

Following the course in that week leads to late service and an alias summons. That costs a week or more, not a right, and no such week falls before June 2029, so it is minor. It is the same kind of gap as round 1's Gap 1, one week earlier.

**Gap 2 ("none" for a Monday).** Round 1's added clause says a Monday or Tuesday summons leaves "one or two days ... and none when the seventh day before that Wednesday is a holiday". A summons issued Monday, July 2, 2029 has a latest open Wednesday of July 11, with service due July 3: one day, not none. Overstating the squeeze is safe, but the rule should be no wider than the count. The fix says "a day fewer (none for a Tuesday summons)" and states Gap 1.

**Gap 3 (the closure order).** Round 1's clause has the landlord "follow crt-co-12jd-ao-2016-06-closures". That order (media-17352, II.A) has the parties "contact the Court Clerk's Office for the appropriate county on the next business day following the court closure to reschedule the hearing for the next available date". Its II.C lets a party come to the window instead.
- **The difference:** the order treats the hearing as cancelled and reset. 24-11-110 has it "stand continued to the next succeeding full business day ... at the same time and place". The row quotes only the statute side, and doesn't say which controls.
- **Which controls:** the statute, as far as it goes. The return isn't abated or defaulted, and the court may still continue the case (13-40-115(1)'s "The court may also continue the case for further hearing from time to time", already quoted).
- **The course:** doing both is safe under every reading.
- **Two small points:**
  - The VERIFIED closures row's course gives only Alamosa's clerk number. Its own notes say "contact the Court Clerk's Office" is the order's direction to parties, not a research step, so naming the Rio Grande number isn't sending the landlord to the clerk with questions.
  - A reset return needs service at least 7 days before it.

The fix quotes the order (a new piece, checked against `media-17352.txt`), cites it, states which controls, and spells out the course.

**Gap 4 (ellipsis).** In the 24-11-101(1) piece, "Independence day; [...] the first Monday in September" omits nothing: the statute reads "the fourth day of July, commonly called Independence day; the first Monday in September". The fix closes it.

Replace:
> which is off the Wednesday docket and may be outside the window.
with:
> which is off the Wednesday docket and may be outside the window. The district's emergency closure order has the parties 'contact the Court Clerk's Office for the appropriate county on the next business day following the court closure to reschedule the hearing for the next available date' (12th JD Administrative Order 2016-06; crt-co-12jd-ao-2016-06-closures); where the order and the statute differ, the statute controls: the return isn't lost or defaulted, and the court may still continue the case to a later date (13-40-115(1)).

Replace:
> and none when the seventh day before that Wednesday is a holiday (a summons issued Tuesday, July 3, 2029 has only Wednesday, July 11 in its window, so service is due that same day, July 3).
with:
> and a day fewer when the seventh day before that Wednesday is a holiday (none for a Tuesday summons: one issued Tuesday, July 3, 2029 has only Wednesday, July 11 in its window, so service is due that same day, July 3). The week two weeks before a Wednesday holiday is worse: a summons issued Wednesday, June 20, 2029 has only Wednesday, June 27 open in its window (the other Wednesday, July 4, is the holiday), so service is due that same day, and one issued from Thursday, June 21 through Tuesday, June 26, 2029 has no open Wednesday in its window at all.

Replace:
> file on a Wednesday, Thursday or Friday if you can, and put on the summons
with:
> file on a Wednesday, Thursday or Friday if you can, but not from the Wednesday two weeks before a Wednesday holiday or closure through the next Tuesday (for example, not from Wednesday, June 20 through Tuesday, June 26, 2029, before Wednesday, July 4, 2029; filing on Wednesday, June 27, Thursday, June 28 or Friday, June 29, 2029 leaves 6, 5 or 4 days), and put on the summons

Replace:
> so be at the courthouse then and also follow crt-co-12jd-ao-2016-06-closures;
with:
> so be at the courthouse then, and also follow the district's closure order by contacting the Rio Grande clerk's office (719-657-3394) on the next business day, or going to the clerk's window on the first day the courthouse is open, to reschedule (crt-co-12jd-ao-2016-06-closures), and if the court sets a new return date, make sure service comes at least 7 days before it;

Replace:
> at such public office at the same time and place. [...] The defendant shall file
with:
> at such public office at the same time and place. [...] In the event of a courthouse closure, the party or parties scheduled to appear for a court hearing are to contact the Court Clerk's Office for the appropriate county on the next business day following the court closure to reschedule the hearing for the next available date to the Court and party or parties. [...] The defendant shall file

Replace:
> Livestream and Virtual Courtrooms page; C.R.S. 13-6-501(5)
with:
> Livestream and Virtual Courtrooms page; 12th JD Administrative Order 2016-06; C.R.S. 13-6-501(5)

Replace:
> Independence day; [...] the first Monday in September
with:
> Independence day; the first Monday in September

### crt-co-rio-grande-remote: OK

The prior-approval sentence and the livestream warning are quoted. The other side is quoted too: 13-40-113.5(1)(a) and (2), and 113(4)(c), each read in the statute; Rule 343(i) says remote appearances in residential evictions are "governed by C.R.S. § 13-40-113.5". The statute controls in a residential county court eviction. The codes match the virtual page: Courtroom B 2594 004 3624, Visiting Judges 2598 463 5011, and 720-650-7664. The course is safe under every reading.

### crt-co-rio-grande-self-help: OK

These match the pages:
- Lisa Mizell at (719) 589-7621 and 12selfhelp@, with her office in the Alamosa Justice Center;
- the pointer to the Alamosa page;
- Caitlin Mizell for all six counties;
- the Call4All "free monthly clinic serving seniors and low-income individuals" and its two sponsors;
- the San Luis Valley attorney list;
- the Important Links.

The coordinator is offered for forms and procedure only. No row sends the landlord to the clerk.

### crt-co-rio-grande-mediation-not-published: OK

Round 1's reorder is right. The pieces now follow 13-40-110(1)(a)(I), (II)(A), (II)(B), (III)(A)-(B), then (d), with no text changed (machine-checked against the statute's order).

The rule's three affidavit grounds, (d)'s affirmative defense and dismissal without prejudice, and the course match (1)(a)-(d) read whole. (b)'s cost and waiver lines and (c)'s fourteen days are left to the statewide rows, as the notes say. The slides' sentence is at its width.

### crt-co-rio-grande-sheriff-service-not-published: OK

This is the VERIFIED Las Animas row word for word (machine word diff), except for:
- the county name;
- "Rio Grande County's own site, or";
- the returns pointer;
- the dropped Las Animas-only 18-06 sentence, with its quote and citation.

The statutes it states hold, with the readings left "for the courts" as settled.

### crt-co-rio-grande-sheriff-writ-not-published: OK

The quote and citation are identical to the VERIFIED Las Animas row, and the rule differs only in the county name and the pointer (machine word diff). (gg), (1.5), 13-40-115(3) and 122 hold, as read.

### crt-co-rio-grande-sc-not-published: MINOR (one spurious ellipsis in the holiday list)

Round 1's holiday fix is right and complete. 24-11-101(1)'s list is stated: January 1, the third Mondays in January and February, the last Monday in May, June 19, July 4, the first Mondays in September and October, November 11, the fourth Thursday in November, December 25, and days the governor or the President appoints or recommends. So are (2)'s Monday after a Sunday holiday, and Rule 306(a)(2)'s second Monday in October and closed weekdays.
- **Rule 306(a)(2):** its list "includes" its holidays, so 24-11-101's Juneteenth and Cabrini day still count, and Rule 306's Columbus Day is added. Together they are every legal holiday either text names.
- **The examples:** all five 2027-2028 examples above give the right deadline with the row's list.
- **The rest holds:** venue, representation, Rules 504(a), 507, 511(b), 515(a) and 519, 13-6-410, the two orders, and (b.5).

The one gap is the same `[...]` as in the returns row, inside the 24-11-101(1) piece round 1 added.

Replace:
> Independence day; [...] the first Monday in September
with:
> Independence day; the first Monday in September

---

## Contact edits

None. I checked lines 242-246 field by field against the saved pages (machine grep):
- the phones: 719-657-3394, 719-589-7621, 719-589-4996 ext. 2, 719-589-7626, 719-589-7679 (location page) and 720-650-7664;
- the email addresses;
- the codes: Courtroom B 2594 004 3624, Courtroom 7 927 191 190 (Chief Judge Hopkins), Courtroom C 927 426 348 (Division D, Judge Newmyer-Olsen), and Judge Gonzales's 922 772 189;
- the hours, with the orders' hours beside the pages';
- the Alamosa Justice Center address.

Round 1's edit to line 242 is in place: the payment types are given with the Collections Investigator Office's details, naming no county. Line 242 keeps a new eviction at the counter. Line 245 rests "not published" on the pages. None of the lines sends the landlord to the clerk with questions.

---

## Spot-check

Five high-stakes rules, read against the official text:
1. **C.R.S. 24-11-101(1)-(2) with C.R.C.P. 306(a)(1)-(2).** Checked:
   - every fixed date and Monday holiday;
   - the fourth Thursday in November;
   - the appointed days;
   - the Sunday-to-Monday shift and "Nothing in this section shall prevent the issuing or serving of process";
   - Rule 306's backward count, its list with Columbus Day, and "any other day except Saturday or Sunday when the court is closed".

   With the 2027-2028 examples, the small claims row matches.
2. **C.R.S. 24-11-110 with 24-11-101(2) and 12th JD AO 2016-06 II.A-C.** Checked:
   - 24-11-110's "next succeeding full business day ... at the same time and place";
   - 24-11-101(2)'s "next succeeding day" for a return on a holiday;
   - the order's contact-the-clerk or window reset.

   The returns row matches with the fix.
3. **C.R.S. 13-40-111(1) and 13-40-112(1)-(3).** Checked:
   - the 7-to-14-day return window;
   - no default before the close of business on the return day;
   - personal service only, after victim-survivor notice;
   - posting only after diligent effort;
   - mailing by the next business day after filing;
   - service at least seven days before.

   With the 2026-2030 calendar, the returns row's counts match, with the fix for the week two weeks before a Wednesday holiday.
4. **C.R.S. 13-40-110(1)(a)-(d).** Checked:
   - the three affidavit grounds with (II)(A)-(B) and (III)(A)-(B);
   - the ODR scheduling within fourteen days;
   - the affirmative defense and dismissal without prejudice.

   The mediation row matches.
5. **C.R.S. 13-40-113.5(1)(a), (b), (e), (2) and 13-40-113(4)(a).** Checked:
   - the remote choice and the 48-hour discretion;
   - pro se e-filing;
   - the court's free service of a pro se tenant's paper filing;
   - the disconnection rules;
   - trial 7 to 10 days after the answer, with its exceptions.

   The remote and clerk-filing rows match.

**Leads (not findings in these rows):**
- A Saturday holiday (June 19 and December 25, 2027; January 1 and November 11, 2028) doesn't make the Friday a legal holiday under 24-11-101 or Rule 306. If the courts close that Friday, it counts only through Rule 306(a)(2)'s closed-day clause, and no source read publishes those closures. This affects every county's backward counts alike, so it is a statewide question for `co-rule-306-a-time-computation` rather than a Rio Grande fix.
- The VERIFIED `crt-co-12jd-ao-2016-06-closures` doesn't mention 24-11-110's continuance. Adding the same "the statute controls" sentence there would help every 12th JD county.
