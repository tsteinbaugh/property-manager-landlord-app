# Independent check, round 2: Clear Creek County Court, its Small Claims Division, and the Clear Creek County Sheriff

Staging file: `legal-tracker/research/staging/court-clear-creek.csv` (11 rows, all NEEDS_REVIEW, with round 1's fixes applied). I checked it on 2026-12-05 from disk only. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I didn't draft the rows or do round 1. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 11 checked. OK 7, MINOR 4, SERIOUS 0** (11 edits in staging; no contact edits).

Round 1's fixes all hold. None of them added an error:
- **Rule 312(a), counted back.** "Counted back the same way" points to the row's own 306(a) count (306(a)(1)'s "backward when measured before an event", 306(a)(2)'s list with Columbus Day and closed days, and 24-11-101(1)-(2)). Read against crcp-312.txt (a) and crcp-306.txt (a)(1)-(2). It holds. The course still doesn't say how to pick the appearance date when the landlord fills it in (finding below).
- **The 13-40-110(3.5) disclosure.** The returns row quote matches the 2026 text word for word ("on the complaint or with the return of service filed with the court"), and the citation lists it. The course ("file the return ... with the victim-survivor disclosure if that tenant consents") uses one of the statute's two routes, and the duty is conditioned as the statute conditions it.
- **The co-tenant prepayment and fee-bill wording, (h.5)(II), under both readings.**
  - Prepayment parenthetical:
    - a co-tenant served at another time or place is a separate (a.5) service at $35, since 105.5(2) reaches only "the same time and place";
    - the zone fee again in a later operational period fits both readings;
    - the zone fee again in the same period, "under one reading", fits the one-fee-per-paper reading, and the other reading gives none;
    - another zone draws that zone's fee.

    All four are right.
  - Fee-bill step: "more than one zone fee for one paper, or for papers served together, in one operational period" is an overcharge under both readings: (h.5)(II)'s "regardless of the number of attempts" for one paper, and 105.5(2)'s single fee for papers served together. Under the all-papers reading, a second zone fee for a paper served separately in the same zone and period would also be an overcharge, and the step doesn't flag it. That is narrower, so it is safe.
- **The return dates agree.** The returns row says to choose "the latest day in the 7-to-14-day window that the court is open". The eviction-service row says "the latest day in the 7-to-14-day window that the court is open (14 days after the summons issues, if the court is open that day)". The two agree. I recomputed the service window when day 14 or day 7 is a Monday holiday or Columbus Day:
  - With the latest open return day, the last day to serve is never earlier than day 4 after issue. I checked this by script for every weekday issue date from 2026-12-01 to 2027-12-31, using 24-11-101's holidays, the Sunday-to-Monday shift and Columbus Day; the closest case is a summons issued January 4, 2027.
  - For example, a summons issued Monday with day 14 a Monday holiday: the return is Friday day 11, and service is due by Friday day 4.
  - So Chaffee's Monday-only squeeze doesn't arise here.
- **(y)'s $100 cap.** The extended piece ("but no fee shall be charged for an auctioneer ... and in no case shall such commission exceed the sum of one hundred dollars;") is found whole in 30-1-104. The rule's "never more than $100 ((y))" now rests on it.
- **Columbus Day in the guides row.**
  - The new 306(a)(2) piece is found in crcp-306.txt, and the citation is now 306(a)(1)-(2).
  - The course's wording matches the VERIFIED crt-co-summit-sheriff-guides-outdated word for word.
  - It still leaves out 306(a)(2)'s closing words, "any other day except Saturday or Sunday when the court is closed" (finding below).
- **The search-claim removals.**
  - No `rule`, `quote` or `citation` in any row now mentions a site search. The two rows' notes say why the searches are void.
  - I grepped the six pages the rules now rest on: the county, location, Judges and Staff, virtual courtrooms, collections and order listing pages, both their text and their link lists. I searched for "small claim", "evict", "return", "civil", "docket" and "mediat".
  - The only hits are a banner biography's "civil" and "returned to private practice", and the county page's /find-odr-mediator link. So "not published" holds on the pages read.
  - The two rows' citations don't yet name every page the rule now rests on (findings below).
  - The contact edit on line 233 holds.

What I did:
- **Quotes.** I wrote my own scripts (`python3 -I`, paths as arguments, in `/tmp/claude-1000/s/955936699601/scratchpad/chk-clear-creek-r2/`), without the drafter's builder or round 1's scripts.
  - Normalization: NFKC, curly quotes and dashes folded, soft hyphens, zero-width spaces, BOMs and no-break spaces handled, whitespace collapsed. Each source is tried three ways: a lowercase hyphen at a line break joined, the hyphen kept and the line joined, and as is.
  - HTML through my own parser (script and style skipped); PDFs through my own `pdftotext` runs, plain and `-layout`; the Word resource list through my own reader of `word/document.xml`, tabs as spaces.
  - Sources:
    - every Clear Creek HTML, PDF, `txt/` and `ocr/` file;
    - the Eagle unit's media-21444, -21445, -13828 and -5609 (PDF and OCR text);
    - the Douglas unit's E-Filing for Non-Attorneys HTML;
    - `federal/*.htm` and the 2023 CO 24 PDF;
    - every `rules/lexis/*.txt`, cut at its first "Annotations" line;
    - C.R.S. titles 2, 13, 24, 30 and 38, split into sections at their headings, page headers dropped, each ANNOTATION block cut to the next section heading.
  - **All 247 pieces are found, none only in an annotation or an uncut file.** Each statute piece maps to a section its row cites:
    - 13-40-110 in the returns, mediation, eviction-service and guides rows;
    - 13-6-501, 24-11-101 and 13-40-111 to 115 in the returns row;
    - 30-1-104, 105.5, 106, 108, 109, 116 and 30-10-515 in the fee row;
    - 13-40-115, 122, 38-20-102 and 116 in the writ row;
    - 13-52-111 and 30-1-104 in the collection row;
    - 2-4-108, 13-40-104, 106, 108 and 122, 38-12-1303 and 1502 in the guides row;
    - 13-6-407, 410 and 411.5 in the small claims row.

    One returns piece, "Nothing in this section shall", also occurs in title 2 sections; it sits in 24-11-101(2) in this quote, as its continuation "prevent the issuing or serving of process" confirms.
  - **Quoted spans inside `rule`.** 98 single-quoted spans were checked against the same sources. All are found except one span with an ellipsis (the service-fees row's 'highest allowable fee ... plus one mileage fee'), whose two parts are each in `quote`.
  - **Planted tests: 34, all passed.** There were 25 near misses, 6 positive controls and 3 annotation-only pieces. None is taken from the drafter's or round 1's lists. The near misses:
    - Statutes and rules:
      - Rule 306(a)(2) with Columbus Day on the first Monday;
      - "may disclose" in 13-40-110(3.5);
      - 60 days, and 21 days, in Rule 312(a), and "served at least 14 days after";
      - (y) capped at two hundred dollars;
      - (h.5)(II) "during a sheriff's business day";
      - "twenty dollars" in 105.5(2);
      - Columbus day in 24-11-101;
      - "consented" in 13-6-501(5);
      - Rule 511(b) "seven days after";
      - 2-4-108(1) with the first day included;
      - fourteen days in Rule 515(a);
      - 180 days in 13-52-111;
      - seventy-two hours in 13-40-122(1)(a).
    - Fee table and sheriff's pages:
      - Eviction (move out) $165;
      - a Zone 6 subpoena of $113.56;
      - Evergreen in Zone 4;
      - the card line "Monday through Friday";
      - a 3.7% card fee;
      - evictions at 1:30 p.m.;
      - a writ valid 90 days.
    - Court pages:
      - a staff meeting on the second Tuesday;
      - SRLC hours every Thursday;
      - Courtroom J code 925 749 227.

    The annotation-only pieces were title 13's "Section limits time of enforcement of" (13-40-122), title 30's "Elevator Co. v. Smith, 79 Colo. 277" (30-1-104) and Rule 306's "Under the Rule of Seven, a day is a day". Each was confirmed present in the uncut file first. A fourth annotation candidate, title 30's "The provisions of this section are", was dropped from the set because it also occurs in statute text. That was a fault in the test, not in the checker.
- **Pointers.** Every crt-/co-/edu- id in `rule`, `quote`, `citation` and `notes` exists, in `court-rules-CO.csv` (all VERIFIED), in this staging file, or in `lease-clauses.csv` (edu-landlord-lien-co). No staging id is already merged. Each notes field has "Drafted 2026-12-05; no independent check yet." and round 1's line once each.
- **The fixes below were applied to a scratch copy** (`fixed/court-clear-creek.csv` in my folder). Every old text occurs exactly once in its field and once in the whole row. All 253 pieces of the fixed copy are found: the 247, plus the following six.
  - (h.5)(II) in the eviction-service row.
  - Rule 306(a)(2)'s closed-day clause in the guides row.
  - Four in the small claims row:
    - 306(a)(1)'s last-day and backward sentences;
    - Columbus Day;
    - the closed-day clause;
    - the virtual page's prior-approval sentence.

---

## FINDINGS

### crt-co-clear-creek-clerk-filing: OK

I machine-checked the address, phones, fax, hours, lunch and staff-meeting closings, payment routes, Collections number and email, "**Auto-payments are not available" and the $25 plan fee tied to sentencing. The statewide e-filing lines match the Douglas unit's HTML. 13-40-113.5(1)(b) and (e) are stated as the statute words them. The course uses the narrower hours and is safe:
- counter or mail, early enough to arrive;
- no email or fax;
- e-filing only for later papers, and not with a fee waiver.

### crt-co-clear-creek-returns-not-published: MINOR (the money case gives no rule for choosing the appearance date; the citation doesn't name two of the pages "not published" now rests on)

Round 1's three changes hold (above). These are stated rightly against the official text:
- 13-6-501(5);
- 13-40-111(1), 112(1)-(3), 113(4)(a) and 115(1);
- 24-11-101(1)-(2);
- C.R.C.P. 303.1(b), 304(b)(2) and (c), 306(a)(1)-(2), 312(a) and 355(a)-(b).

Process "may still be served on a holiday or a Sunday ... but service then doesn't meet that earlier deadline" is right: under the backward count, the holiday itself falls inside the 7 days.

Two gaps:
1. In the eviction step, where the landlord fills in the return date, the course says how to choose it. In the money case it says only "serve at least 14 days before the appearance date". Rule 312(a) caps the appearance date at 63 days after issue, and 306(a)(2) makes a closed day a legal holiday. A landlord who fills in the date needs to pick an open day far enough out to serve. The VERIFIED crt-co-chaffee-returns course has this (Chaffee round 3). Rule 312(a) and 306(a)(2)'s closed-day clause are already quoted, so no new quote is needed.
2. Round 1 rested "not published" on "The Clear Creek County page and the other court pages read (location, Judges and Staff, virtual courtrooms, collections, and the 5th JD order listing)". The citation names the county page, Judges and Staff, virtual courtrooms and the listing, but not the location or collections pages. Those are the pages the claim now rests on, so they are added.

Replace:
> in a money case, serve at least 14 days before the appearance date, counted back the same way;
with:
> in a money case, where the appearance date is yours to fill in, choose a day the court is open, no more than 63 days after the summons issues and far enough out to leave time to serve, and serve at least 14 days before it, counted back the same way;

In `citation`, replace:
> Clear Creek County page; Clear Creek Judges and Staff page; Clear Creek County Livestream and Virtual Courtrooms page;
with:
> Clear Creek County page; Clear Creek County Courthouse location page; Clear Creek Judges and Staff page; Clear Creek County Livestream and Virtual Courtrooms page; Collections & Payments D05 Clear Creek page;

### crt-co-clear-creek-remote: OK

These match the saved pages and order:
- the virtual page's prior-approval and livestream sentences;
- Courtroom J, 925 749 277, 720-650-7664, and the interpretation line;
- the 2022 order's Webex sentence (Eagle OCR).

13-40-113.5(1)(a) and (2), 113(4)(c) and Rule 343(i) are stated rightly, and "within about a week" is no wider than "no later than one week ... to the extent practicable". The statute controls in residential county court evictions. The course is safe under every reading:
- mark the complaint;
- file JDF 105 at least 48 hours ahead;
- be ready in person;
- call (303) 569-0820 if disconnected.

### crt-co-clear-creek-self-help: OK

These match the county page, Judges and Staff page and resource list:
- 970-328-7036 and 05selfhelp@;
- Friday 11-1, Webex 2661 236 7715, SRLC;
- Claudia Gallardo for all four counties;
- Colorado Legal Services (800) 521-6968;
- the County Housing Authority, (303) 679-4238;
- interpreters at (970) 328-8563 "at least one week prior".

The housing step is hedged.

### crt-co-clear-creek-mediation-not-published: OK

The listing and county page have no mediation order or program (grepped). 13-40-110(1)(a)(I)-(III) and (d) are stated with every exception, read against the whole section. The course sends the inquiry, mediates where required, and follows any referral in the case's papers.

### crt-co-clear-creek-sheriff-service-fees: OK

Round 1's two changes hold under both readings of (h.5)(II) (above). These are stated rightly:
- 30-1-104(1)(a.5), (b.5), (h.5)(I)-(II) and (2), 105.5(1)-(2), 106(1), 108, 109 and 116(1), and 30-10-515;
- the table's $42.25 to $88.65;
- the six zones.

The card fee and "set by resolution" are left to the courts conditionally. The course is safe: prepay by cash, check or money order; ask for only as many days as end before the last day to serve; get a refund for unused days; get a certified fee bill for a double zone fee.

### crt-co-clear-creek-sheriff-eviction-service: MINOR (the (h.5)(II) passage the row relies on isn't quoted; the course's "by mail" filing of the return has no arrival or fee-waiver caution)

Round 1's return-date change agrees with the returns row (above). These are stated rightly:
- the Evictions page and the PDF's item 4;
- 13-40-110(3.5), 111(1), 112(1)-(3), 115(1)-(2) and 123;
- C.R.C.P. 304(b)(2), (c) and (d)(1), 306(a), 355(a)-(b) and 515(a);
- (a.5) and 105.5(2).

Two gaps:
1. Item (6) states mileage under "(h.5)", and it prices co-tenants "under both readings of (h.5)(II)". The citation lists (h.5), but `quote` has no (h.5) text. The VERIFIED crt-co-summit-sheriff-eviction-service quotes the (h.5)(II) passage (Summit round 2 added it for this reason). The fix adds the same passage, which is already verbatim in this unit's service-fees row.
2. The course files the return "before the return date (at the counter, by mail, or by E-Filing for Non-Attorneys)". Two things are missing that the clerk-filing row and contact line 229 carry: a mailed paper must arrive in time, and the statewide page bars e-filing with a fee waiver. The fix says the first and points to the clerk-filing row for the second, adding no new rule text.

In `quote`, replace:
> on each party served, in counties of every class, actual expenses, but not more than thirty-five dollars; [...] If a county has adopted
with:
> on each party served, in counties of every class, actual expenses, but not more than thirty-five dollars; [...] The zone- or zip code-based mileage fee structure shall establish a single mileage fee for the service of any writ, subpoena, or other process in an action, other than a criminal action, in each separate zone or zip code, as applicable, in the county. The applicable single mileage fee for a zone or zip code shall be charged for all papers served in the zone or zip code regardless of the number of attempts or actual mileage traveled by a sheriff within the zone or zip code during a sheriff's operational period. [...] If a county has adopted

Replace:
> file it before the return date (at the counter, by mail, or by E-Filing for Non-Attorneys),
with:
> file it before the return date (at the counter, by mail early enough to arrive before it, or by E-Filing for Non-Attorneys where crt-co-clear-creek-clerk-filing allows it),

### crt-co-clear-creek-sheriff-writ: OK

I read 13-40-122 whole again in the 2026 text. What the row states rightly:
- (1)(a)-(c), (a.5), (2), (2.5)(a)-(c), (3) and (4), with the 30-day exceptions attached only to the SSI, SSDI and Colorado Works 30 days;
- 13-40-115(3)'s 49 days;
- (gg) both ways, with the $220 and "for each trip";
- the $50 cancellation fee, left to the courts.

The lien text matches 38-20-102(3)(a) and 38-20-116(1)-(2) as I read them: whole-house caution, exempt list, thirty days, fifteen days by registered or certified mail signed by the addressee only, one year's records, one day's publication in the county or an adjoining one. The course is safe under every reading.

### crt-co-clear-creek-sheriff-collection-fees: OK

Round 1's extended (y) piece is found whole. These are stated rightly:
- (x), (y) and (z), with their $100, $100 and $150 caps;
- (f), (g), (i), (j), (k), (l), (m), (r), (s), (t), (ee) and (ff);
- (2), 106(1), 109 and 116(1);
- 13-52-111;
- C.R.C.P. 403 to 304(c).

The course doesn't mention (y)'s bar on an auctioneer's fee, which is narrower and safe. Storage is at the right width.

### crt-co-clear-creek-sheriff-guides-outdated: MINOR (the forward count names Columbus Day but not 306(a)(2)'s other closed days)

Round 1's Columbus Day change holds and matches the VERIFIED Summit wording. These are stated rightly:
- 13-40-104(1)(d), 106(1)-(4), 108(1)-(2), 110(1)(a) and (d), 111(1) and 122(1)(a);
- 38-12-1303(1) and 1502(1);
- 2-4-108(1)-(2);
- 9058(c) and 2023 CO 24 ¶ 17;
- C.R.C.P. 303.1(b) and 355(b).

One gap. The course waits past a last day that is "a weekend or legal holiday (counting Columbus Day ...)". Under the Rule 306 reading, which the row keeps open, 306(a)(2)'s "legal holiday" also includes "any other day except Saturday or Sunday when the court is closed". Suppose a notice period's last day falls on a weekday the court is closed (a weather or other closure). Under that reading the period runs through the next day, and filing on that next day would be a day early. It is rare, but the course should be safe under every reading. The fix adds the closed-day clause and its quote; the citation already has 306(a)(1)-(2).

Replace:
> (counting Columbus Day, the second Monday in October, a legal holiday under C.R.C.P. 306(a)(2), as one)
with:
> (counting Columbus Day, the second Monday in October, a legal holiday under C.R.C.P. 306(a)(2), as one, and under that rule any other weekday the court is closed)

In `quote`, replace:
> the second Monday in October, observed as Columbus Day; [...] The residential tenant receives
with:
> the second Monday in October, observed as Columbus Day; [...] and any other day except Saturday or Sunday when the court is closed. [...] The residential tenant receives

### crt-co-clear-creek-sc-not-published: MINOR (the 15 days aren't counted back; the citation doesn't name the pages "not published" rests on; the virtual page's rule isn't quoted)

Round 1's search removal holds. These are stated rightly:
- 13-6-407(2)(b), 410 and 411.5(1)-(2), each with the damage-to-property words;
- Rules 504(a), 507, 511(b) and 515(a);
- (b.5);
- 2024-6.

Venue and the moved-away sentence follow lesson 6.

Three gaps:
1. "Have the summons served at least 15 days before trial" doesn't say the 15 days are counted back over weekends, holidays (Columbus Day included) and closed days. Rule 306(a)(1) applies to Rule 504(a)'s period as it does to Rule 312(a)'s 14 days (Chaffee round 2). As written, a landlord could serve on a holiday that falls on the fifteenth day before trial, which is late under Rule 306. The fix points to the returns row's count and adds 306(a)'s quote and citation.
2. The citation, like the returns row's, doesn't name the location, virtual courtrooms and collections pages that "not published" now rests on.
3. The rule says "to appear virtually the virtual page requires the court's prior approval". The page isn't cited, and its sentence isn't in `quote`. The fix adds both.

Replace:
> have the summons served at least 15 days before trial by another adult who isn't a party or by the sheriff,
with:
> have the summons served at least 15 days before trial, counted back as crt-co-clear-creek-returns-not-published describes (C.R.C.P. 306(a)), by another adult who isn't a party or by the sheriff,

In `quote`, replace:
> shall be served at least fifteen days prior to the trial date. [...] Each defendant
with:
> shall be served at least fifteen days prior to the trial date. [...] The last day of the period so computed shall be included, unless it is a Saturday, a Sunday, or a legal holiday, in which event the period runs until the end of the next day which is not a Saturday, a Sunday, or a legal holiday. The “next day” is determined by continuing to count forward when the period is measured after an event and backward when measured before an event. [...] the second Monday in October, observed as Columbus Day; [...] and any other day except Saturday or Sunday when the court is closed. [...] Each defendant

In `quote`, replace:
> County Court Judges Cynthia J Jones County Court Judge, Magistrate 5th Judicial District Clear Creek County Primary Phone 303-569-0820 [...] 2024-6
with:
> County Court Judges Cynthia J Jones County Court Judge, Magistrate 5th Judicial District Clear Creek County Primary Phone 303-569-0820 [...] You will not be allowed to appear for court virtually without prior approval from the court. [...] 2024-6

In `citation`, replace:
> Clear Creek County page; Clear Creek Judges and Staff page;
with:
> Clear Creek County page; Clear Creek County Courthouse location page; Clear Creek Judges and Staff page; Clear Creek County Livestream and Virtual Courtrooms page; Collections & Payments D05 Clear Creek page;

In `citation`, replace:
> C.R.C.P. 504(a), 507
with:
> C.R.C.P. 306(a), 504(a), 507

---

## Contact edits

None. I checked the six Clear Creek rows (lines 229-234 of `court-contacts-CO.csv`) whole. I machine-checked every phone number, meeting code, email, dollar figure and time in them against the saved text. All are found (one email only differs by the sentence's closing period).

Rows checked:
- **Clerk and small claims clerk:**
  - 405 Argentine and P.O. Box 367, 303-569-0820;
  - the hours with the lunch and staff-meeting closings;
  - fax 720-784-6179, not a filing route;
  - Katrina Lovato 303-569-0821;
  - Collections 303-569-0824.
- **Self-help:** the coordinator, Webex 2661 236 7715, SRLC, interpreters 970-328-8563, and Laurie Mactavish 970-328-8566.
- **County courthouse:** Courtroom J, 925 749 277, 720-650-7664, and the interpretation line.
- **Sheriff civil:**
  - 405 Argentine Street and P.O. Box 2000;
  - 303-679-2376 and 303-679-2453;
  - Monday-Thursday 7:30-4:00 "(excluding holidays)";
  - the fee figures and zones;
  - dispatch and records numbers.
- **5th JD courthouse:** Judge Cheroutes, (303) 569-0820, Courtroom C 51*22663860 and the three phone numbers.

Round 1's line 233 edits hold. Its notes now rest on the pages read, and its source files are the county and location pages.

Leads, not edits (outside these rows):
- The VERIFIED small claims rows give "at least 15 days before trial" without the backward count: crt-co-eagle-, -teller-, -lake-, -summit- and -chaffee-sc-not-published, crt-co-moffat-sc-tuesday-returns and crt-co-routt-sc-returns-mediation. They may need the same pointer and 306(a) quote as the fix above.
- The VERIFIED crt-co-eagle-sheriff-guides-outdated and crt-co-summit-sheriff-guides-outdated forward counts name Columbus Day but not 306(a)(2)'s closed-day clause. They may need the same fix as this unit's guides row.

---

## Spot-check

Five high-stakes rules, read against the official text:
1. **C.R.S. 13-40-110(3.5).** If the tenant gives "written or actual notice" of being a victim-survivor "and the tenant consents to the landlord sharing the information with the court, the landlord shall disclose the information on the complaint or with the return of service filed with the court." The returns and eviction-service rows match.
2. **C.R.C.P. 312(a) and 355(a).** The appearance date is "not ... more than 63 days from the date of the issuance of the summons", and "the summons must have been served at least 14 days before the appearance date". A default needs a return proving service 14 days before, and venue proper. The returns row matches, with the appearance-date fix.
3. **C.R.C.P. 306(a)(1)-(2) and C.R.S. 24-11-101(1)-(2).**
   - Rule 306 counts "backward when measured before an event".
   - Its legal holidays include "the second Monday in October, observed as Columbus Day" and "any other day except Saturday or Sunday when the court is closed".
   - 24-11-101(1) lists Juneteenth and Cabrini Day and days the governor or the President appoints or recommends, with the Sunday-to-Monday shift in (2).
   - Under (2), process may be issued and served on those days.

   The returns and guides rows match, with the closed-day fix in the guides row.
4. **C.R.S. 30-1-104(1)(h.5)(II) and 30-1-105.5(2).**
   - (h.5)(II): a single zone fee "charged for all papers served in the zone ... regardless of the number of attempts ... during a sheriff's operational period", set by resolution and posted.
   - 105.5(2): in a zone county, papers on the same person, or on different persons at the same time and place, draw "the single zone- or zip code-based mileage fee for the first process and an additional ten dollars for each subsequent process".

   The service-fees and eviction-service rows match under both readings.
5. **C.R.S. 30-1-104(1)(y) and 38-20-116(1)-(2).**
   - (y): 5%, 6% and 7% by the sum bid, no auctioneer's fee, and "in no case shall such commission exceed the sum of one hundred dollars".
   - 38-20-116: thirty days' presumption, then fifteen days' notice by registered or certified mail "signed by the addressee only", records kept a year, and one day's publication if unclaimed.

   The collection and writ rows match.
