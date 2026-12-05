# Independent check, round 1: Bent County Court, its Small Claims Division and 16th JD order 2024-04

Staging file: `legal-tracker/research/staging/court-bent.csv` (9 rows, all NEEDS_REVIEW): one 16th JD district row (`crt-co-16jd-ao-2024-04-firearms`), seven Bent County Court rows and one Small Claims Division row. I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/bent/CONTACTS-PROPOSED.csv`.

I checked from disk only on 2026-12-05. I fetched nothing, ran no git and no backend tests, and edited nothing but this report. I didn't draft the rows. I read every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`) and the drafter's "Bent: drafting (2026-12-05)" section.

**Counts: 9 checked. OK 8, MINOR 1, SERIOUS 0.**
- Row edits: 1 (in `rule`).
- Contact edits: 0.

## What I did

### Quotes
My own checker (`python3 -I`, paths as arguments: `/tmp/claude-1000/s/688424418302/scratchpad/bentchk/qc.py`).
- **Normalizing:** NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs, no-break spaces and form feeds handled; whitespace collapsed. HTML stripped by my own regex. Each quote split on `[...]`; each piece tried as is, with a line-break hyphen dropped, and with all whitespace removed (reported separately).
- **Sources:** every `bent/txt/` and `otero/txt/` file (the OCR of 2021-01 included); `eagle/txt/e-filing-non-attorneys.txt` and `grand/txt/holidays.txt`; every `rules/lexis/` file cut at "Annotations"; the 2026 C.R.S. titles 13, 18, 24, 30 and 38, each ANNOTATION block cut to the next section heading and page headers removed.

**Result: 195 pieces, 0 missing.** Two pieces matched only with spaces removed: the two victim-survivor pieces (13-40-110(3.5) and 13-40-122(1)(a.5)), where my hyphen folding joined "victim-" and "survivor"; the words are in the text (as in Elbert and Lincoln).

**Single quotes in `rule`:** 74 single-quoted passages by my match (possessive-tolerant; the drafter counted 58 with a different pattern). Every one is in that row's own quote.

**Planted negatives: 20.** 19 caught: a "non-holiday Wednesday" and a Thursday county return; 2024-04 read as the first, second and third floors and as the third floor being the basement; a 2025 signing; Resolution 2024-51; "may enforce" for "shall enforce"; a transposed Courtroom C code and self-help phone; Division D "designated for County Civil and Eviction cases"; payments "8 AM - 4:30 PM"; exhibits "will be accepted via email"; a December 11 closure; a "reasonable fee" in 13-6-410; "five" days in 13-40-111(1); a $45 audio recording; Columbus Day as the first Monday in October; "court closures" added to 13-40-112(4)'s business days; 49 days in Rule 312(a). The one found was expected: "is a class 2 misdemeanor" appears elsewhere in title 18 (the union holds it; no row says it, and 105.3(3)'s "class 1" is right).

**No process notes in landlord-facing fields:** none of Drafted, checker, tools/, .py, VERIFIED, NEEDS_REVIEW, Claude, builder or scratch in any `rule`. Row ids in `rule` are cross-references, as in the VERIFIED Lincoln rows.

**Diff against the VERIFIED Lincoln rows:** the returns, sheriff service, sheriff writ, small claims, mediation, clerk-filing and remote rules differ from Lincoln's only as the drafter's notes say (court facts, 8:30 a.m., the closure step on 24-11-110 alone, the FAQs and fax sentences dropped, the Bent facts added).

### Pages and orders read
The county page whole (hours, "Closed Daily", Courthouse Closures and Delays, Civil Return Dates, Self-Help Information, Family Court Facilitator, Other Information, Important Links), the location page (phone, fax, hours), the Judges and Staff page (Vigil A, Eiring B, Clark C, Brewer D, Fouracre M, Montoya, Kuhn, Ramirez, Tompkins at (719)-384-4951), the virtual page (Courtroom C, 2592 208 5765, 720-650-7664), the collections page (8 AM - 5 PM, Pay-by-Phone 719-456-1353, $25 plan fee, mailing), the order listing (four items; 2024-04 tagged Bent County only), order 2024-04 whole (five pages, certificate of mailing included), 2021-01 (Otero OCR), the 2027 holiday closure page, JDF 4 and the Otero location page (719-384-4951). 2021-02 and 2021-03 (Otero OCR) say nothing of weapons.

### Dates and counts (recomputed independently)
`/tmp/claude-1000/s/688424418302/scratchpad/bentchk/cal.py`, Python's datetime. Holidays: 24-11-101(1) with the Sunday rule (Cabrini Day closed); Columbus Day for Rule 306(a) counting only (a filing day; the 2027 page closes Cabrini Day, October 4, not October 11); the 2027 Friday closures (June 18, December 24, December 31) and an assumed Friday closure before each later Saturday holiday (only November 10, 2028 in range); December 4, 2026. Filing days Monday, December 7, 2026 through December 31, 2030: **1,017, 4 of them Columbus Days.**

**Money case** (latest open Wednesday 63 days or less out whose fourteenth day before, counted back under 306(a), is on or after the filing day):

| Filing day | Days to serve (number of dates) | Total |
|---|---|---|
| Wednesday | 49 (201), 48 (4), 42 (3), 35 (1) | 209 |
| Thursday | 48 (198), 47 (4), 41 (3), 34 (1) | 206 |
| Friday | 47 (198), 46 (4), 40 (3), 33 (1) | 206 |
| Monday | 44 (180), 43 (3), 37 (3), 30 (1) | 187 |
| Tuesday | 43 (201), 42 (4), 36 (3), 29 (1) | 209 |

Matches the notes exactly: 15 week-less (May 2-8, 2029; April 17-23, 2030; October 23-29, 2030), 5 two-week-less (October 30-November 5, 2030), 19 day-less (May 16-22, 2029; May 1-7, 2030; November 6-19, 2030, Veterans Day, Monday, November 11, not a filing day). The rule's 49/48/47/44/43 sentence and its week-less, two-week-less and day-less clauses are right.

**Eviction, if the Wednesday returns include evictions:** latest open Wednesday 7 to 14 days out leaves Wednesday 7 (203), 6 (2), 0 (3); Thursday 6 (199), 5 (3); Friday 5 (199), 4 (3); Monday 2 (180), 1 (3); Tuesday 1 (202), 0 (3). 17 filing days have no open Wednesday 7 to 14 days out: June 21, 22, 25, 26, 2029; June 6, 7, 10, 11, 2030; December 12, 13, 16-20, 23, 24, 2030; 8 of them Thursdays or Fridays. A Wednesday filing's nearer Wednesday is open on 206 of 209 (2 closed, and December 18, 2030 has neither). All match the notes. The rule's advice is right: "in most weeks", Tuesday then due the next day, Monday by the Wednesday, a Wednesday filing possibly set for the next Wednesday (the issue day only), so file on a Thursday or Friday when you can; the June 21, 2029 example (only July 4 in reach) is right. The course never depends on a Wednesday: the clerk's date on the summons, a server ready from the issue day.

**Dated examples, all right:** Monday, October 18, 2027 eviction return, served by Friday, October 8 (Columbus Day October 11); Friday, June 25, 2027, by Thursday, June 17; the Columbus Day 7-day case (no day to serve; every Columbus Day 2027-2030 backs to the Friday before); Wednesday, July 18, 2029 money appearance, by Tuesday, July 3, 2029; continuances July 4, 2029 to Thursday, July 5, 2029 and December 24, 2027 to Monday, December 27, 2027; small claims trial Monday, January 10, 2028, by Thursday, December 23, 2027.

### Legal statements
**Read whole against the text:** C.R.S. 18-12-105.3, 18-12-114.5, 18-12-214(3.5), 13-6-410, 24-11-101, 24-11-110; C.R.C.P. 303.1, 306(a), 312(a), 504, 511(b).
- **Eviction return dates:** 303.1(b) has the clerk issue all process for a party without an attorney; the course takes the date, time, place and judge on the summons as issued at the counter and never has the landlord phone anyone. Right.
- **306(a)(1):** counted backward, the "next day" moves back; (a)(2) lists Columbus Day and "any other day except Saturday or Sunday when the court is closed" (which takes in Juneteenth and Cabrini Day, not in its list, when the courts close). The row's backward counts are right.
- **24-11-110 and the "non-holiday" point:** no 16th JD closure order exists (the four orders are decorum, firearms, conduct, devices), so the row rests on 24-11-110 (next full business day, same time and place) and 24-11-101(2); the "doesn't say 'non-holiday'" point is stated as a fact about the line and the course treats a holiday return as continued. Right, with Lincoln's partial-day fallback kept.
- **13-40-112(2), (4) mailing:** the 2027 Fridays are stated both ways and mailing that day or at the latest the Friday is safe under both; Columbus Day isn't in 24-11-101(1) (Cabrini Day is) but is in 306(a)(2), and "mail that day or at the latest the Monday" is safe under both. Right. Gap: the course names only the 2027 Fridays, so a landlord filing the day before another weekday closure (the assumed Friday, November 10, 2028, or a training closure like December 4, 2026) could take "next business day" to skip it; 13-40-112(4) excludes only Saturdays, Sundays and legal holidays. Fix below.
- **Firearms (2024-04 against 18-12-105.3 whole):** the order's five exceptions track (2)(a)-(e), with (e) narrowed to the Bent County Courthouse's parking area; item 4 tracks (5); the row keeps every exception, the class 1 misdemeanor ((3)), (4)(b)'s reach (only (1)(b) places), 114.5's storage rules with the disability and peace officer exceptions (the row omits a locked recreational vehicle and the farm, hunting, vehicle-dweller and on-duty armed forces exceptions under "a few other exceptions", and its course is stricter, so safe), and 214(3.5)(b). The first-floor point is at the right width: the order's own recital says the building is a courthouse shared with county offices, (4)(b) can't lift (1)(c), and whether a county-use floor of a courthouse is within (1)(c) is for the courts; the course (carry nowhere in the building, permit holders only a concealed handgun in the parking area, storage as 114.5 requires) is safe under every reading.
- **13-6-410 (whole):** a record of every small claims proceeding; appeal under county court rules; "A tape recording of the trial proceedings shall satisfy any requirements of a transcript for appeal, upon the payment of a nominal fee by the appellant." JDF 4's $35 audio "For Small Claims Appeals only" fits; the course (JDF 4 at once, the $35 audio, cite 13-6-410, order the written transcript too if told only that will do) is safe, and "nominal fee" isn't decided.
- **511(b):** an objection to a magistrate is filed seven days before the first scheduled trial date and the case goes to a judge. The row says so.
- **No row sends the landlord to the clerk with questions:** contacts are for filing, paying, self-help, an interpreter request and reconnecting to a remote hearing; "ask the court before the hearing" about evidence security might bar is the settled phrasing of the VERIFIED 7th, 22nd and 23rd JD weapons rows.

## Answers to the drafter's questions
1. Yes to the first-floor point ("for the courts", the statute controlling, a course safe under every reading). Yes to "Otherwise the order fits the statute": the parking area is outside item 1's judicial facility, so only the statute governs there, as the row says, and the order's exceptions for the parking area (2(e), 4) only restate (2)(e) and (5).
2. Yes: 49/48/47/44/43; 15, 5 and 19; 1,017; 17 no-Wednesday days, 8 Thursdays or Fridays; the continuance examples; the "non-holiday" point. One mailing gap, fixed below.
3. Yes. The county page's email sentence names an address that isn't published, and the fax number is listed without any page inviting faxed filings, so in person or by mail, early, with no email or fax, is safe. The 8-5 payment hours and Pay-by-Phone line are stated as published, the page is said to be written for fines and fees, and the course pays filing fees in person or by mail. Right width.
4. Yes. 2021-01's video requirement sits beside the prior-approval sentence as an added condition the statute overrides in a residential county court eviction, and both apply as written elsewhere; the course adds 2021-01's quiet place, no driving and muting, and allows audio only when the judicial officer agrees.
5. Yes. The other three orders are the same media ids as the VERIFIED Otero rows.

### crt-co-16jd-ao-2024-04-firearms: OK
Every fact checked against the order (title, date, signer, floors, entrances, exceptions, item 3's two sentences, item 4, enforcement), the listing (Bent County only) and the statutes read whole.

### crt-co-bent-clerk-filing: OK
### crt-co-bent-returns: MINOR (mailing course names only the 2027 Fridays)
Under 13-40-112(4) only Saturdays, Sundays and legal holidays are not business days, so a weekday closure that isn't a legal holiday (a training closure like December 4, 2026) is still a business day for the mailing, and a later Friday closed for a Saturday holiday is in the same doubt as the 2027 Fridays. Mailing on that day is on time under every reading.

Replace (rule):
> without waiting for the court to reopen;
with:
> without waiting for the court to reopen, and do the same whenever the court is closed on the weekday after you file for any other reason (a later Friday closed for a holiday that falls on a Saturday, as Veterans Day does on Saturday, November 11, 2028, or a closure for training or weather, as on Friday, December 4, 2026), since mailing that day is on time under every reading;

### crt-co-bent-remote: OK
### crt-co-bent-self-help: OK
### crt-co-bent-mediation-not-published: OK
### crt-co-bent-sheriff-service-not-published: OK
### crt-co-bent-sheriff-writ-not-published: OK
### crt-co-bent-sc-not-published: OK
The JDF 4 lines, 13-6-410, 504(a)-(c), 511(b), 519 and the January 10, 2028 example are right.

## Contacts
All 6 checked against the county, location, Judges and Staff and collections pages and the Otero location page: 725 Bent Avenue, Las Animas, CO 81054, phone 719-456-1353, fax 719-456-0040, the hours and noon closure, Kuhn, Clark (C), Vigil (A), Eiring (B), Brewer (D), Fouracre (M), the collections window, phone and La Junta investigator (719-383-7146, 16Collections@), the self-help email and both phones, the Wednesday and non-holiday Monday returns, and the 2024-04 floors. No filing email or fax filing is offered. No edits.

Not in this unit, for the merge: the VERIFIED `crt-co-16jd-which-orders-govern` rule says the listing holds three orders and its course says to follow "the orders in these rows"; once these rows merge, the drafter's lead (a fix there naming 2024-04 for Bent County) should be taken up so a Bent landlord reaching that row finds the firearms order.
