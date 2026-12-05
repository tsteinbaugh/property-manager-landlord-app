# Saguache court research, independent check, round 1 (2026-12-05)

Rows: `staging/court-saguache.csv` (8 rows, NEEDS_REVIEW) and `~/court-corpus-build/CO/courts/saguache/CONTACTS-PROPOSED.csv` (5 contacts). Read-only from disk; nothing fetched.

How checked:
- Quotes: my own script (`python3 -I`, scratchpad, paths as arguments; NFKC, quotes and dashes folded, whitespace collapsed, HTML stripped by regex) against `courts/saguache/txt/`, `courts/alamosa/txt/`, `courts/eagle/txt/e-filing-non-attorneys.txt`, `rules/lexis/` and CRS 2026 titles 13, 24, 30 and 38. Result: 161/161 pieces found, none matched only with spaces removed. Every single-quoted passage in each `rule` field is in that row's own quote. Planted negatives: 18 near misses. 17 were caught: 10:00 a.m. or Thursday returns, December 23-24 closures, a transposed 2591 code, a June 19 observed date, "first Monday ... Columbus day", Sundays dropped from 13-40-112(4), five days in 13-40-111, "defendant files", a fee-free tape in 13-6-410, cash by mail, P.O. Box 179, a transposed coordinator phone, "Indigenous Peoples Day", ten days in 13-40-112(3), $25 audio, and fax filings accepted. The one I missed was "8:00 a.m. - 5:00 p.m." hours. That text is really on the Alamosa county page, so it slipped through only because I searched all the files together. Saguache's own pages say 8-4 (county page line 132, location page line 117), and that is what the row quotes.
- Order listing: Saguache's `cjo-list-p0..p6` matches Alamosa's item for item, with the same text and media/PDF links (63 links). The only differences are the county name, the topic id and one menu item (ADA Assistance).
- Calendar: my own model (`chk/cal.py`), written without reading `saguache-calendar.py`. Legal holidays are those in 24-11-101(1), with (2)'s Sunday-to-Monday rule. Columbus Day counts as a holiday only when counting back; it is a filing day because the court is open. Closures: December 24, 2026; June 18, December 24 and December 31, 2027; November 10, 2028 (assumed); and, in model B, each Friday after Thanksgiving. Filing days run from December 7, 2026 through December 31, 2030.
  - Model A: 1,016 filing days with no open Friday on 25. Model B: 1,012 filing days, 4 of them Columbus Days. Open Fridays in model B: one on 785 filing days, two on 187, none on 40. The 40 dates are exactly the ones the rule lists.
  - Latest open Friday (B): Friday filings 7 days (187), 6 (2), 5 (4), 0 (7); Monday 4/3/2 (170/4/4); Tuesday 3/2/1 (191/4/4); Wednesday 2/1/0 (191/4/4); Thursday 1/0 (192/4).
  - The 7 Fridays that leave only the issue day are the ones listed. Earliest open Friday: 194 Friday filings leave only the issue day. No open Friday on any filing day leaves zero service days.
  - Money cases match the notes exactly: 49/48/47/42/35 days for Friday filings, down to 43/42/41/36/29 for Thursday filings.
  - Examples check out: Jan 8, 2027 return, serve by Dec 31, 2026; Jun 25, 2027, by Jun 17; Dec 3, 2027, by Nov 24 (Nov 26 if that Friday is open); Jan 8, 2027 money appearance, by Dec 23, 2026; small claims trial Jan 10, 2028, by Dec 23, 2027.
- Statutes read whole in the official text: 13-6-410, 24-11-101 and 24-11-110. C.R.C.P. 411(a) and (b) read in `rules/lexis/crcp-411.txt`. The 2027 holiday schedule (`holidays.txt`) does not list November 26, 2027.
- The 7 non-returns rows were diffed against their VERIFIED Rio Grande models. The only changes are court facts, the P.O. box, payment hours and phone, pointers, and the new 13-6-410/JDF 4 text in the small claims row. Each changed fact was checked against the Saguache files.
- Nothing contradicts or repeats a VERIFIED `crt-co-12jd-*`, Alamosa or Rio Grande row.

Answers to the drafter's questions:
1. The counts are right in both models. Treating the Friday after Thanksgiving as closed is safe whether or not the court closes that day:
   - Counting back from an assumed closure gives an earlier deadline.
   - Avoiding a filing day costs only time.
   - Mailing by that day is on time either way.
   - If the clerk sets a return on that Friday, the course already says to use the date on the summons.

   There is one gap. A filing on the Wednesday before Thanksgiving was not covered by the mailing wording. Fix 2 below covers it.
2. The continuance is right. 24-11-101(2) carries a Friday-holiday return to "the next succeeding day", a Saturday, and 24-11-110 moves anything due "on a Saturday" to the next full business day. Either way it lands on the Monday. Using 2016-06's window route on the day the landlord is already at the courthouse, and never the phone, fits the order without putting it above the statute.
3. Ranking Friday first isn't safe. The clerk sets the date, so a Friday filing gives 7 days or only the issue day, while a Monday filing always gives 4 outside the holiday weeks. Lead with Monday, and say "in most weeks" (fix 1).
4. Mailing to the P.O. box is right: the location, county and collections pages all give P.O. Box 197 with the street address. The three sets of hours are handled right: the course uses the orders' 8-12 and 1-4, and the payment page's 8-5 is noted as an hour past the courthouse hours.
5. Folding the transcript course into the small claims row is fine, and the 13-6-410 meshing is stated at the right width. But 13-6-410 puts the nominal fee on the appellant, and C.R.C.P. 411(a) has the appellant deposit the record fee. The course as drafted tells the landlord to order, and if refused to pay for, a written transcript even when the tenant appeals. Fix below.

### crt-co-saguache-returns: MINOR (Friday-first filing advice; mailing after a legal holiday; a Columbus Day example that can't arise on a Friday docket)

Replace (rule):
> and a Friday summons could instead be set for the next Friday, leaving only the day it issues, so file on a Friday, or else a Monday, when you can;

with:
> and a Friday summons could instead be set for the next Friday, leaving only the day it issues, so in most weeks file on a Monday, which leaves 4 days whichever date is set, or on a Friday only if a server is ready to serve that day;

Replace (rule):
> since mailing that day is on time under every reading;

with:
> since mailing that day is on time under every reading; when the weekday after you file is a legal holiday, mail by the first weekday after it that isn't one, even if the court is closed that day (a filing on the Wednesday before Thanksgiving is mailed that day or at the latest the Friday after Thanksgiving, whether or not the court is open then);

Replace (rule):
> if the date set leaves no such day (a return 7 days after a summons issued on Columbus Day, for example), serve at once anyway and follow the alias summons step below if the return doesn't show timely service (to avoid this, file a new eviction on a day other than Columbus Day, the second Monday in October, when the courts are open);

with:
> if the date set leaves no such day (no Friday 7 to 14 days out does, but a return set on another weekday could), serve at once anyway and follow the alias summons step below if the return doesn't show timely service;

Why the third fix: a Columbus Day filing has the following Friday, 11 days out, and service is due the Friday before it, 4 days after filing (my calendar and the drafter's notes agree). The Bent-derived example of a return 7 days after a Monday issue can't happen on a Friday docket, and the advice to avoid filing on Columbus Day conflicts with filing on a Monday.

### crt-co-saguache-clerk-filing: OK

### crt-co-saguache-remote: OK

### crt-co-saguache-self-help: OK

### crt-co-saguache-mediation-not-published: OK

### crt-co-saguache-sheriff-service-not-published: OK

### crt-co-saguache-sheriff-writ-not-published: OK

### crt-co-saguache-sc-not-published: MINOR (the transcript step reaches an appeal by the tenant; Thanksgiving Friday)

Replace (rule):
> if either side appeals, complete JDF 4 at once,

with:
> if you appeal, complete JDF 4 at once (13-6-410's nominal fee is the appellant's, and the appellant deposits the record fee, C.R.C.P. 411(a), so if the tenant appeals, the tenant orders the record),

Replace (rule):
> December 24 and December 31, 2027, so a trial on Monday

with:
> December 24 and December 31, 2027 (count the Friday after Thanksgiving as closed too, as crt-co-saguache-returns does, though no 12th JD page lists it), so a trial on Monday

Replace (citation):
> 515(a), 519

with:
> 515(a), 519, 411(a)

Replace (quote):
> Friday, December 31, 2027 - New Year's Day (observed)

with:
> Friday, December 31, 2027 - New Year's Day (observed) [...] Upon filing of the notice of appeal, the posting and approval of the bond, and the deposit by the appellant of an estimated fee in advance for preparing the record, the county court shall discontinue all further proceedings and recall any execution issued.

(The added sentence is quoted word for word from `rules/lexis/crcp-411.txt`, (a). Check that the old text appears only once in this row's quote; it is the quote's last piece.)

## Contacts

All 5 proposed contacts check against the files: addresses, P.O. Box 197, 719-655-2522, saguacheclerk@, the hours (8-4 on the pages; 8-12 and 1-4 under the orders), the coordinator (Lisa or Caitlin Mizell, 719-589-7621, 12selfhelp@), the collections numbers, and the judges, courtrooms and meeting codes. No edits.
