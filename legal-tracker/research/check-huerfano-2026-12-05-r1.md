# Independent check, round 1: Huerfano County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-huerfano.csv` (8 rows, all NEEDS_REVIEW). Seven rows are for Huerfano County Court (two of them statute-only sheriff rows) and one is for its Small Claims Division. There are no district rows: the `crt-co-3jd-*` rows are VERIFIED from Las Animas. I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/huerfano/CONTACTS-PROPOSED.csv`.

I checked from disk only on 2026-12-05. I fetched nothing, ran no git and no backend tests, and edited nothing but this report. I didn't draft the rows. I read every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`) and the drafter's "Huerfano: drafting (2026-12-05)" section.

**Counts: 8 checked. OK 6, MINOR 2, SERIOUS 0.**
- Row edits: 5 (3 in `rule`, 2 in `notes`).
- Contact edits: 0.

## What I did

### Quotes
I checked the quotes with my own script (`python3 -I`, paths as arguments: `/tmp/claude-1000/s/688424418302/scratchpad/hchk/qc.py`).
- **Normalizing:** NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs, no-break spaces and form feeds handled; whitespace collapsed. Each quote was split on `[...]`, and each piece was tried as is, with a line-break hyphen joined, and with the hyphen kept.
- **Sources:**
  - every `huerfano/txt/` file;
  - `eagle/txt/e-filing-non-attorneys.txt` and `grand/txt/holidays.txt`;
  - `las-animas/txt/cjo-18-06.transcript.txt`;
  - every `rules/lexis/` file, cut at "Annotations";
  - the 2026 C.R.S. titles 13, 24, 30 and 38 (`~/local-corpus-build/CO/_state/statutes/`), with page headers removed and each ANNOTATION block cut to the next section heading.

**Result: 145 pieces, 0 missing.** Two "victim-survivor" pieces match only with the line-break hyphen kept, and they are right as quoted: 13-40-110(3.5) in the returns row and 13-40-122(1)(a.5) in the writ row.

**Single quotes in `rule`:** a second script, `.../hchk/sq.py`, handles apostrophes inside a quoted passage. Every one of the 44 passages that a `rule` field puts in single quotes is in that row's own quote.

**Planted negatives: 21, all caught.** Each was a deliberate near-miss that should not match the sources:
- Tuesday money returns; "Option 1" for eviction return dates;
- Courtroom A code 928 356 885; coordinator 719-497-8225; telephone payment 719-793-7198; fax 719-738-5771;
- June 18, 2027 labeled Independence Day; Thanksgiving on November 18, 2027;
- Rule 306(a)(2)'s Columbus Day relabeled "Indigenous Peoples Day";
- five days in 13-40-111(1); Sundays only in 13-40-112(4);
- $45 in (a.5); $300 in (gg); cooking utensils dropped from 38-20-102(3)(a);
- transcripts through the Court Executive in 18-06; forty-five days in 13-40-115(3); ten days in Rule 504(a);
- "Collections and Payments" in Highlights; the coordinator for Huerfano only;
- two annotation-only pieces: title 13's "An actual appearance always cures a" and title 30's "This section is penal and must be". Each is present once in its raw file and was not found after the cut.

### Dates and counts
I recomputed every date and count independently (`.../hchk/money.py`), with Python's calendar.
- **Holidays used:** the 24-11-101(1) holidays, with the Sunday rule; Columbus Day (the second Monday in October) for Rule 306 counts only; the Judicial Branch's 2027 Friday closures; and the assumed Friday, November 10, 2028 closure. The 2027 list confirms Cabrini Day is a closure and Columbus Day isn't.

**Money case (Thursday 10:00 a.m. appearances).** For every weekday from Monday, December 7, 2026 through December 31, 2030 that isn't a closure, I found the latest Thursday 63 days or less out that isn't a holiday or closure. I then counted the fourteenth day before it back under Rule 306(a).

| Issue day | Days to serve (number of dates) |
|---|---|
| Thursday | 49 (195), 48 (5), 42 (6) |
| Friday | 48 (195), 47 (5), 41 (6) |
| Monday | 45 (176), 44 (5), 38 (6) |
| Tuesday | 44 (198), 43 (5), 37 (6) |
| Wednesday | 43 (198), 42 (5), 36 (6) |

**Total: 1,017.** This matches the drafter's tally except Monday's 44 (drafter: 1, total 1,013). The difference is the four Columbus Days (October 11, 2027; October 9, 2028; October 8, 2029; October 14, 2030). The courts are open those days, so they are filing days. It is the same slip the Gunnison round 1 found. It is a notes-only fix: the rule's figures and its "a day less" sentence are right.

The notes' description of the week-less dates is also incomplete. Week-less dates also fall on May 2, 3, 6, 7 and 8, 2030 (the latest Thursday is July 4, 2030) and on October 1-2, 2030 (Thanksgiving). I give a notes fix below.

**Dated examples, all right:**
- A Thursday, December 9, 2027 money appearance: service by Wednesday, November 24, 2027 (the fourteenth day before is Thanksgiving).
- A Friday, June 25, 2027 eviction return: service by Thursday, June 17 (June 18 is a closure).
- A Monday, October 18, 2027 eviction return: service by Friday, October 8 (October 11 is Columbus Day; October 4 is Cabrini Day).
- A return set on Friday, December 24, 2027: continued under 24-11-110 to Monday, December 27, 2027. Christmas 2027 falls on a Saturday and doesn't move, so the Monday is a business day.
- A small claims trial on Monday, January 10, 2028: service by Thursday, December 23, 2027. The fifteenth day before is Sunday, December 26; Saturday, December 25 is Christmas; Friday, December 24 is a closure.

### Legal statements and other checks
- **Statements against the text:**
  - 13-40-111(1), 112(1)-(4), 113(4)(a), 113.5(1)-(2), 115, 122;
  - 24-11-101(1)-(2) (Cabrini Day named as the first Monday in October) and 24-11-110;
  - C.R.C.P. 303.1(b), 304, 306(a)(1)-(2) (Columbus Day), 312(a), 355, 504, 507, 511(b), 515(a), 519;
  - 13-6-410, 411.5, 501(5); title 30 and 38-20 as quoted.
  
  Each statement matches the text, with its exceptions kept: the (a.5) 30 days and their separate exceptions; 411.5(2) left "for the courts" with the cautious course; the fee-waiver e-filing line against 113.5(1)(b).
- **The 2027 Friday mailing sentence** states both readings as the VERIFIED `crt-co-gunnison-returns` and `crt-co-park-closures` do. It quotes 'the legal holidays for the 2027 calendar year' against 13-40-112(4) and 24-11-101(2), leaves the question "for the courts", and gives a course that is safe either way (mail that day or the Friday).
- **The 24-11-110 continuance and the Gilpin partial-day course** are right.
- **Rows adapted from VERIFIED rows:** I diffed the remote, mediation, sheriff-service, sheriff-writ and small claims rows word by word against their VERIFIED sources (`crt-co-las-animas-remote`, `crt-co-las-animas-mediation-not-published`, `crt-co-gunnison-sheriff-*`, `crt-co-gunnison-sc-not-published`). Only the court facts and pointers change, and every changed fact is on the Huerfano pages.
- **Process notes:** no landlord-facing field carries one.

## Answers to the drafter's questions

### 1. Eviction return dates from the Clerk's Office
The page's direction itself is fine to report. The county page gives no eviction weekday or time and says "Contact the Clerk's Office at 719-793-7100 Option 2".

This fits the statute. The summons sets the return day, 7 to 14 days after it issues (13-40-111(1)), and for a landlord without an attorney the clerk issues it (C.R.C.P. 303.1(b): "All process shall be issued by the clerk except as otherwise provided by these rules"). So the date is set when the summons issues at filing. Getting it is part of filing, not a question to the clerk.

The course mostly works whatever date is set:
- it has a server ready on the day the summons issues;
- it states the 7-day minimum and counts back under Rule 306;
- it has the landlord mail by the next business day under 13-40-112(2) and (4), with the 2027 Fridays both ways;
- it has the landlord file the return and use an alias summons if service fails.

Two things need fixing:
- **The phone route.** The course offers "(at the counter when you file, or at 719-793-7100, option 2)". A phone call before filing reads as asking the clerk, and a date given before the summons issues may not fit its 7-to-14-day window. The fix makes the date part of issuing the summons at the counter and drops the phone route from the course. The page's text stays in the row's descriptive sentence and in the contact.
- **The worst case.** "Be ready to serve the day the summons issues" isn't always enough. A summons issued on Columbus Day (the courts are open) with a return 7 days later has its seventh day before on Columbus Day. Counted back under Rule 306(a)(2), service would be due the Friday before the summons issued. The row's own October 18, 2027 example is that return date. The fix sends that case straight to the alias step.

Both fixes are MINOR: the course is safe in every other case.

### 2. Money-case counts and examples
The landlord-facing counts (49/48/45/44/43, a week less, a day less) and every example are right. The notes' tally should be 1,017 with Columbus Days included, and the week-less dates also fall in May and October 2030. Both are fixed in the notes below. The same 1,013 figure is in the decision log's Findings, which this report doesn't edit.

### 3. Small claims
The January 10, 2028 example is right. "All other CIVIL RETURN Dates" doesn't say it reaches small claims trials, so following the court's notice of trial is the safe reading and the right one.

### 4. Judge Mann's dial-in
Giving the Huerfano page's number (720-650-7664, code 928 365 885, no "##") is right for a Huerfano row. The course has the landlord join "with the connection information the court gives you", which controls. The notes record the Las Animas form.

### 5. Telephone payments
Giving both numbers is right, since both are published (719-793-7189 on the location page, 719-846-3317 on the collections page). The course says only "by phone".

### 6. No district row
That is right. The order listing is item for item the Las Animas listing, and the refetched files are byte-identical. A later notes-only pointer in `crt-co-3jd-which-orders-govern` is the drafter's lead.

## Rows

### crt-co-huerfano-clerk-filing: OK
The address, suite, hours, fax, the no-fax/email line, the Clerk of Court, the collections details (window hours, accepted payments, no cash by mail, both phone numbers, the Trinidad investigator office, and the $25 fee being for fines at sentencing), the e-filing lines and 13-40-113.5(1)(b), (e) all match the pages and the statute. The course is safe, and its "get the return date for the summons there" is at the counter as part of filing.

### crt-co-huerfano-returns: MINOR (drop the phone route from the eviction course; make the return date part of issuing the summons; cover the Columbus Day worst case; the notes' tally leaves out Columbus Days)
The facts, the statute and rule pieces, the count-back, Cabrini Day and Columbus Day, the 24-11-110 and partial-day course, the 2027 mailing sentence, the money-case course and every dated example are right. There are three rule fixes and two notes fixes.

Replace (rule):
> no weekday or time is published for eviction returns, so the Clerk's Office gives the return date.

with:
> no weekday or time is published for eviction returns, and for a landlord without an attorney the return date is set on the summons when the clerk issues it (C.R.C.P. 303.1(b)).

Replace (rule):
> in an eviction, file at the clerk's counter in person (crt-co-huerfano-clerk-filing) and get the return date and time from the Clerk's Office, as the county page directs (at the counter when you file, or at 719-793-7100, option 2), rather than choosing one; use the return date, time, place and judge on the summons as issued and the court's papers in your case.

with:
> in an eviction, file at the clerk's counter in person (crt-co-huerfano-clerk-filing) and have the summons issued there with the return date and time the Clerk's Office sets, as the county page directs, rather than choosing one yourself; whatever date is set, use the return date, time, place and judge on the summons as issued and the court's papers in your case.

Replace (rule):
> (the sheriff's practice isn't published, crt-co-huerfano-sheriff-service-not-published), so the return shows service at least 7 days before the return day, counted back as above (by the last earlier day that isn't a Saturday, Sunday, legal holiday under 24-11-101 or Rule 306(a)(2) or a day the court is closed);

with:
> (the sheriff's practice isn't published, crt-co-huerfano-sheriff-service-not-published), so the return shows service at least 7 days before the return day, counted back as above (by the last earlier day that isn't a Saturday, Sunday, legal holiday under 24-11-101 or Rule 306(a)(2) or a day the court is closed); if the date set leaves no such day (a return 7 days after a summons issued on Columbus Day, for example), serve at once anyway and follow the alias summons step below if the return doesn't show timely service;

Replace (notes):
> from Monday, December 7, 2026 through December 31, 2030, 1,013 dates;

with:
> from Monday, December 7, 2026 through December 31, 2030, 1,017 dates, the four Columbus Days included (the courts are open);

Replace (notes):
> Monday 45 (176), 44 (1), 38 (6)

with:
> Monday 45 (176), 44 (5), 38 (6)

Replace (notes):
> The week-less dates are in September (the latest Thursday is Thanksgiving or, in 2027, Veterans Day);

with:
> The week-less dates are in September and October 1-2, 2030 (the latest Thursday is Thanksgiving or, in 2027, Veterans Day) and May 2-8, 2030 (July 4, 2030);

Each old text occurs once in its field and once in the file. The new rule text adds no single-quoted passage. C.R.C.P. 303.1(b) is already cited and quoted. The independent recount is in "Dates and counts" above.

### crt-co-huerfano-remote: OK
The prior-approval sentence, both courtroom listings, the livestream warning, 13-40-113(4)(c), 113.5(1)(a), (2) and Rule 343(i) match. The statute controls in residential county court evictions, and the course is safe under every reading. See question 4.

### crt-co-huerfano-self-help: MINOR (the Highlights forms are the same two links, not two more)
The coordinator, the facilitator and the statewide pointers are right. In the page's HTML, Important Links' "Records Request" and "Transcript Request" point to the same URLs as the Highlights' "Record Search Request Form" (/recorddocument-request-form) and "Transcript Request Form" (/self-help-and-forms/self-help-forms/transcript-request). The parenthetical reads as if it named two more pages.

Replace (rule):
> (and, among its Highlights, a Transcript Request Form and a Record Search Request Form)

with:
> (its Highlights link the same two pages, as the Record Search Request Form and the Transcript Request Form)

The old text occurs once in this row and in the file.

### crt-co-huerfano-mediation-not-published: OK
This is the VERIFIED Las Animas wording with only the county name changed. 13-40-110(1)(a), (d) and the order listing match.

### crt-co-huerfano-sheriff-service-not-published: OK
This is the VERIFIED Gunnison wording with the court, district and returns pointer changed. The listing does name only 18-06 and 22-09 for Huerfano. Both are read in the Las Animas unit, and neither concerns civil service. Title 30, 13-40-112 and C.R.C.P. 304 match, and the open questions are kept "for the courts".

### crt-co-huerfano-sheriff-writ-not-published: OK
This is the VERIFIED Gunnison wording with only the court names changed. 13-40-115(3), 13-40-122 (including the (a.5) exceptions kept separate), 30-1-104(1)(gg), (1.5), (2), 38-20-102(3)(a) and 38-20-116 match.

### crt-co-huerfano-sc-not-published: OK
The filing place, judge and magistrate, 18-06's transcript sentence (it matches the checked transcript), 13-6-410 and Rule 519, venue (411.5(2) "for the courts", with the cautious course), Rules 504, 507, 511(b), 515(a) and the January 10, 2028 count-back are right. Following the notice of trial is the safe reading.

## Contacts
I checked all 6 against the county, location, Judges and Staff, virtual courtroom and collections pages. These all match:
- the address, suite, phone, fax (noted as not a filing route) and Clerk of Court email (noted as not a filing address);
- the hours and the payment details;
- Courtroom A's code and bridge; Courtroom B's McKisson code and bridge; the Fowler and Williams codes;
- the coordinator;
- the no-fax/email quote;
- the district clerk and courthouse rows.

The clerk row's hours and how_to_file fields give the page's eviction return-date line as published contact data and tie it to filing at the counter. Read with the returns fix, they don't send the landlord to the clerk with questions. No edits.
