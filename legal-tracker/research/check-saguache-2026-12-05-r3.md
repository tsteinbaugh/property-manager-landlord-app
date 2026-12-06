# Independent check, round 3 (last): Saguache County Court (Friday 10:30 a.m. civil returns) and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-saguache.csv` (8 rows, NEEDS_REVIEW; rounds 1 and 2 applied). I also checked the 5 proposed contacts in `~/court-corpus-build/CO/courts/saguache/CONTACTS-PROPOSED.csv`.

I checked from disk only on 2026-12-05. I fetched nothing, ran no git and no backend tests, and edited nothing but this report. I didn't draft these rows or check rounds 1 or 2. I read every row whole and the drafting account, and formed my own view (quotes, calendar, statutes) before I opened the r1 and r2 reports.

**Counts: 8 checked. OK 7, MINOR 1, SERIOUS 0.** Row edits: 2 (`rule` and `quote` of the small claims row). Contacts: OK, no edit.

## What I did

### Quotes
My own checker (`python3 -I /tmp/claude-1000/s/688424418302/scratchpad/sg/qcheck.py`, paths as arguments):
- **Normalizing:** HTML unescaped and tags stripped by regex; NFKC; curly quotes, dashes, no-break and soft hyphens folded; C.R.S. page headers cut; line-break hyphens joined; whitespace collapsed.
- **Sources:** `saguache/txt/*`, `alamosa/txt/*` (12th JD orders), `rio-grande/txt/*`, `eagle/txt/e-filing-non-attorneys.txt`, `rules/lexis/*.txt`, and the 2026 C.R.S. titles 13, 24, 30 and 38.
- **Result:** 164 pieces, 0 missing.
- **Single quotes in `rule`:** every passage is in its own row's quote. My pattern flagged 4 only because of possessives ("Rule 306(a)(2)'s", "(1)'s", "(a.5)'s"); each real passage, such as 'other writ of process', is in the quote.
- **Planted negatives:** 11, all caught. They were P.O. Box 179; Thursday returns; a transposed 2591 code; "fifteen days" in 13-40-111(1); "next succeeding business day" in 24-11-110; $25 audio; 21 days in 411(b); "three hundred dollars" in (gg); 589-7612; Saguache payments until 4:30; and "ten days" in Rule 504(a).
- **Saguache's own pages, read in full:** the county, location, Judges and Staff, virtual courtrooms, self-help, court business resources, collections, holidays, JDF 4 and transcript policy pages. Every court fact in the rows and contacts matches: the address, P.O. Box 197, the phone, the emails, the hours, the closures, the judges, the empty Magistrate heading, the rooms and codes, the coordinator's two names, the 8-5 payment hours, and the payment types line placed under the Collections Investigator Office.

### Dates and counts
My own script (`/tmp/claude-1000/s/688424418302/scratchpad/sg/cal.py A|B`), written before I opened `calc/` or r1/r2.

**The model:**
- **Holidays:** 24-11-101(1), with (2)'s Sunday-to-Monday rule.
- **Columbus Day:** counted only when counting back.
- **Closures:** December 24, 2026, and the Friday before each Saturday holiday (June 18, December 24 and December 31, 2027, which match the 2027 page; then November 10, 2028). Model B also closes each Friday after Thanksgiving.
- **Filing days:** open days from December 7, 2026 through December 31, 2030.

**Results:**
- **Filing days:** model B has 1,012, 4 of them Columbus Days. Model A has 1,016.
- **Open Fridays 7 to 14 days out:** one on 785 filing days, two on 187, none on 40 (model A: 25). The 40 dates are exactly the rule's ranges.
- **Days left to serve with the latest Friday:**
  - Friday filings: 7 (187), 6 (2), 5 (4), 0 (7).
  - Monday: 4/3/2 (170/4/4).
  - Tuesday: 3/2/1 (191/4/4).
  - Wednesday: 2/1/0 (191/4/4).
  - Thursday: 1/0 (192/4).
- **Friday filings that leave only the issue day:** 194 with the earliest Friday. With only the next Friday open, 7 filings, which are exactly the rule's dates (December 11, 2026; June 4, November 12 and December 10, 2027; October 27, 2028; November 9, 2029; November 15, 2030).
- **Every open Friday leaves a service day.**
- **Money cases:** every figure matches, by filing day:
  - Friday: 49/48/47/42/35.
  - Monday: 46/45/44/39/32 (172/3/4/7/1).
  - Tuesday through Thursday: as the notes give.
- **Dated examples, all right:**
  - A January 8, 2027 return is served by December 31, 2026; June 25, 2027 by June 17; December 3, 2027 by November 24.
  - A January 8, 2027 money appearance is served by December 23, 2026.
  - A January 10, 2028 small claims trial is served by December 23, 2027.
  - Continuances: December 24, 2027 to December 27; December 31, 2027 to January 3, 2028.
  - Veterans Day falls on Saturday, November 11, 2028.

**Return dates set by the clerk:** 13-40-111(1) has the summons name "a place" and a day 7 to 14 days after issue. C.R.C.P. 303.1(b) has the clerk issue all process for a party without an attorney, and it bars serving a summons without the case number. So the course is right: file at the counter, and use the date and time on the summons as issued. Round 1's Monday "in most weeks" is right: a Monday filing always has exactly one Friday in the window, with 4 service days on 170 of 178 Mondays.

### Legal statements (read whole against the official text)
- **13-40-111(1) and 13-40-112 (whole):** (4)'s "business days" excludes only Saturdays, Sundays and legal holidays.
  - **Round 1's mailing sentence is right.** When the weekday after a filing is a legal holiday, the next business day is the first weekday after it that isn't one, open or not. So a filing on the Wednesday before Thanksgiving is mailed by that Friday, which 24-11-101(1) doesn't list.
  - **Closed-day cases:** "mail that day or at the latest the next day" is safe under every reading.
  - **One harmless line:** "the Friday after Thanksgiving if the courts close then" can never be the weekday after a filing, because no one files on Thanksgiving.
- **24-11-101 and 24-11-110 (whole):** a Friday-holiday return goes to "the next succeeding day" (a Saturday), and then to the next full business day. The process-on-holidays proviso is kept.
- **13-6-501:** (5)'s traffic and civil-infraction exception is dropped, which is irrelevant here.
- **13-40-113.5(1)(a), (b), (e) and (2):** right.
- **Sheriff rows, mediation row:** word for word the VERIFIED Rio Grande rows, except for pointers. Diffs and quotes check. I read 13-40-122(1)(a)-(c) again, and the exceptions are kept.
- **13-6-410 (whole) and C.R.C.P. 411 (whole):** the small claims row's 13-6-410, JDF 4 and policy sentences are right. Round 2's designation and objection step is right too. But the sentence before it says "if the tenant appeals, the tenant pays for the record", and that overstates the rule:
  - 411(a) has the appellant deposit "an estimated fee in advance for preparing the record".
  - 411(c) leaves "any additional fees" unassigned.
  - Nothing says who pays to prepare a part the appellee designates.
  - JDF 4's signer certifies they "will pay the full cost of the transcript".

  A landlord told the tenant pays may not expect a charge for the parts it designates. The step also has no deadline for objecting. MINOR; fix below.
- **Clerk questions and process notes:** no row sends the landlord to the clerk with questions. The window visit after a closure is the 2016-06 route to reschedule. The `rule` fields carry no process notes beyond the VERIFIED models' wording.

## Rows

### crt-co-saguache-clerk-filing: OK

### crt-co-saguache-returns: OK
Rounds 1 and 2's edits are right, and every count, range and example recomputes.

### crt-co-saguache-remote: OK

### crt-co-saguache-self-help: OK

### crt-co-saguache-mediation-not-published: OK

### crt-co-saguache-sheriff-service-not-published: OK

### crt-co-saguache-sheriff-writ-not-published: OK

### crt-co-saguache-sc-not-published: MINOR (a tenant's appeal: who pays for the parts the landlord designates; the 14-day objection deadline)

Replace (rule):
> so if the tenant appeals, the tenant pays for the record; the record includes the parts of the evidence and proceedings the parties designate, and after the clerk's written notice that the record is complete, the opposing party has 14 days to file objections, C.R.C.P. 411(b), so if the tenant appeals, designate any part you need that the tenant left out and check the record when that notice comes)

with:
> so if the tenant appeals, the tenant deposits the estimated record fee; the record includes the parts of the evidence and proceedings the parties designate, and after the clerk's written notice that the record is complete, the opposing party has 14 days to file objections, C.R.C.P. 411(b), so if the tenant appeals, designate at once any part you need that the tenant left out (the rule doesn't say who pays to prepare a part you designate, and the person signing JDF 4 certifies they will pay the full cost of the transcript, so be ready to pay for it), and when that notice comes, check the record and file any objection within 14 days)

Replace (quote):
> and such parties shall have 14 days within which to file objections.

with:
> and such parties shall have 14 days within which to file objections. [...] By signing below I certify that I, or my firm/agency, will pay the full cost of the transcript.

Each old text occurs once in its field (the quote's old text is its last piece), and the rule's old text once in the file. The added quote piece is word for word from `saguache/txt/jdf4-2025-09.txt`. The new rule text has no single-quoted passage. The citation already names JDF 4 and 411(a)-(b).

## Contacts
OK, no edits. All 5 match the pages:
- 501 4th Street and P.O. Box 197; 719-655-2522 and saguacheclerk@.
- The hours: 8-4 on the pages, and 8-12 and 1-4 under the orders. The December 24 and 25, 2026 closure.
- Brandie Taylor; Lisa and Caitlin Mizell (719-589-7621, 12selfhelp@); the collections numbers.
- The judges, rooms and meeting codes (2591 360 1018; 927 191 190, 922 772 189, 927 426 348, 927 174 122).

The how-to-file fields keep a new eviction at the counter, with the date the clerk sets, and send no one to the clerk with questions. No sheriff_civil row is proposed, which is right.
