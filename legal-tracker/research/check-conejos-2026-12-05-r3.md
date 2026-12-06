# Conejos court research, independent check, round 3 (last) (2026-12-05)

Rows: `staging/court-conejos.csv` (8 rows, NEEDS_REVIEW, rounds 1 and 2 applied) and `~/court-corpus-build/CO/courts/conejos/CONTACTS-PROPOSED.csv` (5 contacts). I worked read-only from disk: I fetched nothing, ran no git and no backend tests, and edited nothing but this report. I didn't draft these rows or check rounds 1 or 2. I read every row whole and formed my own view (quotes, calendar, statutes, saved HTML) before I opened the r1 and r2 reports.

**Counts: 8 checked. OK 7, MINOR 1, SERIOUS 0.** Row edits: 1 (clerk row `rule`). Contacts: 1 edit, the same text in 3 rows.

## What I did

### Quotes
- My own checker (`python3 -I /tmp/claude-1000/s/688424418302/scratchpad/c3/q.py`, paths as arguments) splits each quote on `[...]`, folds curly quotes, dashes, no-break spaces and soft hyphens, joins line-break hyphens and collapses whitespace. It searched every `.txt` under `~/court-corpus-build/CO/` (Conejos, Alamosa orders and slides, the Eagle copy of the e-filing page, `rules/lexis/` with the 2026 C.R.S. titles) and `~/local-corpus-build/CO/_state/statutes/`, plus pdftotext of CJD 23-03.
- Result: every piece in all 8 rows found, none only case-folded.
- Single-quoted passages in `rule`: 75 found by my pattern, every one in its own row's quote; the passages my pattern split on possessives ('Currently, you can't E-File ...', 'Ms. Mizell's office ...', 'regardless of ... operational period', 13-40-122(4) in full, 38-20-102(3)(a)'s two passages, 'the defendant's property ... is situated') I checked by hand; all are in their quotes.
- Planted negatives, all caught: a quote piece "Due to a flood, the Conejos County courthouse will be closed"; a planted single-quoted rule passage absent from the quote; and three corpus negatives ("Return Dates are set on Fridays at 9:00 a.m.", "Permanent Physical Address: 603 Main Street", "the court shall never allow remote appearances") not found.

### Round 2's Concilio Superior edit, against the saved HTML
- `location-conejos.html`: the Conejos Combined Court page's image block is `2025-07/SPMDTU%20Antonito.jpg`, alt "Concilio Superior - SPMDTU", in the first column; the second column's address block gives "Mailing Address: P.O. Box 128, Conejos, CO 81129" and "Temporary Physical Address: 603 Main Street / Antonito, CO 81120". So the photograph is shown beside the court's address block, which carries both addresses.
- `conejos-county.html` and `collections-d12.html`: the same image (same data-image-id 18034, same alt) on the Conejos Combined Court card (node 955), with the same two addresses.
- `alamosa/txt/media-18258.txt` (12th JD Order 2025-01, on Conejos's listing): "Courthouse" includes buildings "being used for court business", e.g. "a Parish Hall being used for a trial or the S.P.M.D.T.U. in Conejos". The clerk row cites this in notes only, exactly.
- The clerk row's first sentence ("the location page's photograph of the Conejos Combined Court, shown with its temporary physical address, is labeled as the Concilio Superior (SPMDTU) in its image description, as is the court's photograph on the county and collections pages") is no wider than the HTML. Two later phrasings go a step further than the pages: the course's "the location page pictures the court's temporary location as the Concilio Superior" and the contacts' "photograph of the court at 603 Main Street". No page says where the photograph was taken or that it shows 603 Main Street; the page only shows it beside the address block. Fixes below bring both back to what the page shows. The fallback ("if you find the clerk's counter isn't at 603 Main Street, follow the county page's closure notice to where in-person customer assistance is given") is intact. Every appearance step still sends the landlord to the address on the summons or notice (returns, remote, small claims).

### Round 1's edits
All present and right:
- clerk row: the closure notice as the fallback;
- returns: "which leaves 6 days when the return is set on that Tuesday"; "(when the Tuesday after it is closed too, the dates with no open Tuesday below control)"; rescheduling "at the court's temporary location ... without waiting for the closed courthouse to reopen" (Order 2025-01's "Courthouse" reading supports treating the temporary location as the courthouse open to the public);
- remote: "be ready to appear in person at the place on the summons or the court's notice".

### Calendar (my own script, `/tmp/claude-1000/s/688424418302/scratchpad/c3/cal.py A|B`, written before I opened `calc/`)
Holidays from 24-11-101(1) with (2)'s Sunday-to-Monday rule; Columbus Day a filing day but counted when counting back (Rule 306(a)(2)); closures December 24, 2026, the 2027 Branch Fridays (June 18, December 24, December 31) and Friday, November 10, 2028; model B adds each Friday after Thanksgiving and each weekday December 24 (Monday, December 24, 2029; Tuesday, December 24, 2030). Filing days December 7, 2026 through December 31, 2030; returns on open Tuesdays 7 to 14 days after issue (13-40-111(1)); service counted back 7 days to a day not a weekend, holiday (Columbus Day included) or closure.
- Model B: 1,010 filing days, 4 Columbus Days; open Tuesdays 1 on 790, 2 on 200, 0 on 20. The 20: June 21-26, 2028; June 6-11, 2029; December 12-21, 2029; December 11-16, 2030 (the row's "December 12 through 24, 2029" takes in the closed December 24; harmless).
- Days to serve, latest open Tuesday: Tue 7 (200), 6 (3), 0 (4); Wed 6 (200), 5 (4); Thu 5 (196), 4 (4); Fri 4 (193), 3 (4); Mon 1 (178), 0 (4). Earliest: Tue 0 (204), 6 (3). No filing day with a negative service day.
- Model A: 1,016 filing days, 17 with none (adds Monday, December 24, 2029; drops the December 2030 dates). Both match the notes and `calc/`.
- Near-holiday cases: Wed/Thu/Fri/Mon before a closed Tuesday 5/4/3/0 (the four dates each); Tuesday a week before 6 (June 27, 2028; June 12, 2029; December 17, 2030); Tuesday two weeks before 0 (June 20, 2028; June 5, 2029; December 11, 2029; December 10, 2030). The double closure (December 25, 2029 / January 1, 2030) gives the December 12-21, 2029 run with no open Tuesday, as the rule says.
- Money (latest open Tuesday 14-63 days out whose 14th day before, counted back, is on or after issue): Tue 49 (198), 48 (4), 45 (1), 42 (4), 35 (1); Wed 48/47/44/41/34; Thu 47/46/43/40/33; Fri 46/45/42/39/32; Mon 43 (178), 42 (3), 36 (4), 29 (1). Every filing day has one. Matches.
- Examples: eviction service by July 3, 2028, December 31, 2029 and December 23, 2030; money by Friday, December 21, 2029; small claims January 10, 2028 trial served by December 23, 2027 (15 days); continuances July 4 to July 5, 2028 (24-11-101(2)'s "next succeeding day", also 24-11-110's next full business day) and December 24 to December 26, 2030 (24-11-110). Columbus Day never moves a Tuesday count through 2030.
- Mailing (13-40-112(4): only Saturdays, Sundays and legal holidays excluded): Wednesday before Thanksgiving to the Friday; Friday before Columbus Day to the Monday; the 2027 Thursdays (June 17, December 23, December 30, all Thursdays) to the Friday; December 23, 2026 and December 23, 2030 to December 24. All hold.

### Statutes and rules
Read against the rows: C.R.S. 13-40-112 (1)-(4) whole, 13-40-111(1), 13-40-113(4)(c), 13-40-113.5(1)(a), (b), (e), (2), 24-11-101(1)-(2), 24-11-110, 13-6-410, 13-6-411.5, 13-6-407(2)(b), 13-6-501(5); C.R.C.P. 303.1(b), 306(a), 312(a), 343(i), 355, 411 (whole: the appellant deposits the estimated record fee; 14 days for objections after the clerk's written notice), 504(a), 507, 511(b), 515(a); CJD 23-03 Sec. V; JDF 4 (R: April 24, 2024; $35 audio "For Small Claims Appeals only"; the full-cost certification). Return dates are set by the clerk on the summons at filing (303.1(b): "All process shall be issued by the clerk"), and the course takes the date the clerk puts on it. Exceptions are kept; "for the courts" points each carry a safe course; no row sends the landlord to the clerk with questions; no process notes in `rule` or `quote`.

Observation, no edit: the returns row's "posting is allowed only after diligent effort at personal service, and never on a tenant who has given ... notice ..., who may be served only personally (13-40-112(1))" puts the diligent-effort clause, which is 13-40-112(2), under a (1) cite. The same sentence and cite are in 19 VERIFIED rows, and (2) is cited later in the same row, so I leave it for a library-wide pass if wanted.

### crt-co-conejos-clerk-filing: MINOR (the course says the page pictures the temporary location as the Concilio; the page only shows the photograph beside the address)

Replace (rule):
> and the location page pictures the court's temporary location as the Concilio Superior, so

with:
> and the location page's photograph of the court, shown beside its temporary physical address, is labeled as the Concilio Superior, so

### crt-co-conejos-returns: OK (counts, near-holiday and double-closure cases, examples, continuances, mailing course and round 1 wording all check)

### crt-co-conejos-remote: OK (virtual page, county page and CJD 23-03 Sec. V exact; 13-40-113.5(1)(a) controls through C.R.C.P. 343(i); round 1's in-person fallback right)

### crt-co-conejos-self-help: OK

### crt-co-conejos-mediation-not-published: OK

### crt-co-conejos-sheriff-service-not-published: OK

### crt-co-conejos-sheriff-writ-not-published: OK

### crt-co-conejos-sc-not-published: OK (13-6-410, 13-6-411.5, 13-6-407(2)(b), C.R.C.P. 411(a)-(b) and JDF 4 match; the January 10, 2028 example checks)

## Contacts

Contacts `Conejos County Court`, `clerk`; `Conejos County Court`, `courthouse`; and `12th Judicial District, District Court`, `courthouse` (the same text once in each row's notes):

Replace (notes):
> the location page's photograph of the court at 603 Main Street is labeled Concilio Superior - SPMDTU in its image description

with:
> the location page's photograph of the court, shown beside its 603 Main Street temporary address, is labeled Concilio Superior - SPMDTU in its image description

The rest of the contacts match the pages (addresses marked temporary, phones, emails, hours, meeting codes, Jury Commissioner). No contact sends the landlord to the clerk with questions.
