# Independent check, round 2: Saguache County Court (Friday 10:30 a.m. civil returns) and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-saguache.csv` (8 rows, NEEDS_REVIEW; round 1's edits applied). I also checked the 5 proposed contacts in `~/court-corpus-build/CO/courts/saguache/CONTACTS-PROPOSED.csv`.

I checked from disk only on 2026-12-05. I fetched nothing, ran no git and no backend tests, and edited nothing but this report. I didn't draft these rows and didn't check round 1. I read every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`) and formed my view before reading `check-saguache-2026-12-05-r1.md`.

**Counts: 8 checked. OK 7, MINOR 1, SERIOUS 0.** Row edits: 3 (`rule`, `quote`, `citation` of the small claims row). Contacts: 0 edits.

## What I did

**Quotes.** I wrote my own checker (`python3 -I /tmp/claude-1000/s/688424418302/scratchpad/sag2/qc.py`, paths as arguments). It applies NFKC, folds curly quotes, dashes, soft hyphens and no-break spaces, strips HTML and collapses whitespace. It checks each `[...]` piece against:
- `saguache/txt/*` and the stripped `saguache/*.html`;
- `alamosa/txt/*` (12th JD orders, clinic slides) and `rio-grande/txt/*`;
- `eagle/txt/e-filing-non-attorneys.txt`;
- `rules/lexis/*`, cut at "Annotations";
- the 2026 C.R.S. titles 13, 24, 30 and 38.

Result: 162 pieces across the 8 rows, none missing. Three matched only with whitespace removed: "victim- survivor" line breaks in 13-40-110(3.5) and 13-40-122(1)(a.5), and the 2017-01 OCR. Every single-quoted passage in each `rule` is in that row's own quote. I checked the passages that contain apostrophes (13-6-411.5(2), 30-1-104(1)(h.5)(II), 13-40-122(4) in full, 38-20-102(3)(a)) by hand.

**Planted negatives (22).** 20 were caught: Thursday or 9:30 returns, P.O. Box 179, 719-655-2552, a 2027 closure, code 2591 360 1019, five days in 13-40-111(1), legal holidays dropped from 13-40-112(4), Columbus Day and Cabrini Day swapped, "business day" in 24-11-101(2), $25 audio, ten days in Rule 504(a), forty-five days in 13-40-115(3), June 11 Juneteenth, "appellee" in 13-6-410, Saguache payments until 4:00, email filing, 35 days in Rule 312(a), and five days in 13-40-112(3).

Two were missed, and neither is a fault in the rows:
- "8:00 a.m. - 5:00 p.m. except for State Holidays" is real text in another county's file in my combined set.
- "not more than thirty dollars" is real text elsewhere in title 30.

Saguache's own pages say 8:00 a.m. - 4:00 p.m. (county page line 132, location page line 117), and that is what the rows quote. The 8-5 hours appear only for Saguache payments on the Collections page (line 165), and the row presents them that way.

**Word diffs against the VERIFIED Rio Grande rows** (`wd.py`):
- The two sheriff rows and the mediation row differ only by the county name and pointers.
- The remote row differs only by the room, the judge, the code, the phone and the address.
- The self-help row differs only by the county and by dropping Rio Grande's Legal Clinics sentence. Saguache's menu has no Legal Clinics page (`saguache-county.txt` lines 110-118).
- The clerk row differs only by the Saguache facts: P.O. Box 197, Brandie Taylor, and the 5:00 p.m. payment hours.
- The small claims row differs only by the Saguache facts, the 13-6-410 and JDF 4 sentences, the closures, and round 1's appeal step.

The cited 12th JD orders (2003-06, 2005-06, 2011-04, 2016-06, 2017-01, 2017-02, 2021-01) each appear on Saguache's listing with "Saguache County".

**Calendar (my own `cal.py`, written before reading round 1 or the drafter's outputs).** The model:
- holidays: 24-11-101(1), with (2)'s Sunday-to-Monday rule;
- Columbus Day counted only when counting back;
- closures: Thursday, December 24, 2026; the Friday before each Saturday holiday (June 18, December 24 and December 31, 2027; November 10, 2028); in model B, each Friday after Thanksgiving;
- filing days: open days from December 7, 2026 through December 31, 2030.

Every figure matches the rule, the notes and `calc/model-b.out`:
- Filing days: 1,012 in model B (4 of them Columbus Days) and 1,016 in model A.
- Open Fridays 7 to 14 days out: none on 40 filing days (model A: 25), one on 785, two on 187. The 40 dates are exactly the rule's ranges: December 14-23, 2026; June 7-10, 2027; December 13-23, 2027; October 30-November 2, 2028; and the four Thanksgiving ranges.
- Days left to serve, latest open Friday:
  - Friday filings: 7 (187), 6 (2), 5 (4), 0 (7);
  - Monday: 4 (170), 3 (4), 2 (4);
  - Tuesday: 3 (191), 2 (4), 1 (4);
  - Wednesday: 2 (191), 1 (4), 0 (4);
  - Thursday: 1 (192), 0 (4).
- The 7 Friday filings that leave only the issue day are the dates the rule lists. With the earliest open Friday, 194 Friday filings leave only the issue day. No filing day has an open Friday whose service deadline falls before the issue day.
- Money cases, by filing day:
  - Friday 49/48/47/42/35 (187/3/4/7/1);
  - Monday 46/45/44/39/32 (172/3/4/7/1);
  - Tuesday 45/44/43/38/31 (194/3/4/7/1);
  - Wednesday 44/43/42/37/30 (194/3/4/7/1);
  - Thursday 43/42/41/36/29 (191/2/4/7/1).
  These sum to 1,012, and the rule's "a week less / two weeks less / a day less / two days less" explanation matches each bucket.
- Dated examples, all right:
  - January 8, 2027 return: serve by December 31, 2026.
  - June 25, 2027 return: serve by June 17.
  - December 3, 2027 return: serve by November 24.
  - January 8, 2027 money appearance: serve by December 23, 2026.
  - January 10, 2028 small claims trial: serve by December 23, 2027.
  - A December 31, 2026 issue for January 8, 2027 leaves the issue day only.
  - Continuances: December 24, 2027 to December 27; December 31, 2027 to January 3, 2028.

**Read whole in the official 2026 text:**
- C.R.S. 13-40-112 and 13-6-410;
- 24-11-101 and 24-11-110;
- C.R.C.P. 411 and 519;
- 13-6-501(4.7)-(5), for the magistrate sentence;
- the 2027 holiday closure schedule (`holidays.txt`), which lists no Friday after Thanksgiving.

## Findings on the points asked

- **Returns and the clerk's date:** 13-40-111(1) sets 7 to 14 days after issue. 303.1(b) has the clerk issue process after docketing. The course has the landlord file at the counter and use the date on the summons as issued, and never sends the landlord to the clerk with questions. Round 1's Monday "in most weeks" lead is right: a Monday filing has exactly one Friday in the window and 4 service days on 170 of its 178 filing days that have one.
- **13-40-112(2), (4):** "business days" excludes only "Saturdays, Sundays, and legal holidays". Every closure case says "mail that day or at the latest the next day", which is safe under every reading.
  - Round 1's legal-holiday sentence is right. A Wednesday filing before Thanksgiving has Friday as its next business day whether or not the court opens, since that Friday isn't on 24-11-101(1)'s list. A Thursday, December 31, 2026 filing mails by Monday, January 4, 2027.
  - The list's "the Friday after Thanksgiving if the courts close then" can never be the weekday after a filing, because the day before it is Thanksgiving. It is harmless.
- **24-11-101(2) and 24-11-110 read whole:** the Friday-holiday return goes to "the next succeeding day", a Saturday, and then to "the next succeeding full business day". Either way it lands on the Monday. The row's partial-day step covers "full business day". 24-11-101(2)'s proviso that process may be served on a holiday is kept, with the right caution that such service doesn't meet the earlier counted-back deadline.
- **Sheriff rows:** word for word the VERIFIED Rio Grande text. No sheriff page is linked, so nothing local is claimed.
- **13-6-410 and Rule 411 read whole:** round 1's change is right. 13-6-410 puts the nominal fee on the appellant, and Rule 411(a) has the appellant deposit the record fee. But "so if the tenant appeals, the tenant orders the record" leaves the landlord-appellee with nothing to do, while 411(b) has the record include the parts "the parties may designate" and gives the opposing parties 14 days after the clerk's written notice to object. The fix below adds that. MINOR, because nothing in the row is false, only incomplete for the appellee.
- **Thanksgiving Friday in the small claims count-back:** right and cautious. Counting it as closed can only move a service deadline earlier.
- **Hours:** 4:00 p.m. on Saguache's own pages, the orders' 8-12 and 1-4 used, and the Collections page's Saguache 8-5 flagged as payments only. Right; none of Alamosa's 5:00 courthouse hours is carried over.
- **13-6-501(5):** the row drops the statute's traffic- and civil-infraction exception. That exception is irrelevant to a landlord's case, and the same sentence stands in 11 VERIFIED rows. No change.
- **Process notes:** none in `rule`, `court` or `citation` beyond the VERIFIED models' wording.

## Rows

### crt-co-saguache-clerk-filing: OK
### crt-co-saguache-returns: OK
Round 1's three edits are right, and every count and example re-computes.
### crt-co-saguache-remote: OK
### crt-co-saguache-self-help: OK
### crt-co-saguache-mediation-not-published: OK
### crt-co-saguache-sheriff-service-not-published: OK
### crt-co-saguache-sheriff-writ-not-published: OK
### crt-co-saguache-sc-not-published: MINOR (a tenant's appeal: the landlord may designate parts of the record and object to it, C.R.C.P. 411(b))

Replace (rule):
> so if the tenant appeals, the tenant orders the record),

with:
> so if the tenant appeals, the tenant pays for the record; the record includes the parts of the evidence and proceedings the parties designate, and after the clerk's written notice that the record is complete, the opposing party has 14 days to file objections, C.R.C.P. 411(b), so if the tenant appeals, designate any part you need that the tenant left out and check the record when that notice comes),

Replace (quote):
> the county court shall discontinue all further proceedings and recall any execution issued.

with:
> the county court shall discontinue all further proceedings and recall any execution issued. [...] The record shall also include a transcription of such part of the actual evidence and other proceedings as the parties may designate or, in lieu of transcription, to which they may stipulate. [...] The clerk shall notify, in writing, the opposing parties of the completion of the record, and such parties shall have 14 days within which to file objections.

Replace (citation):
> 519, 411(a)

with:
> 519, 411(a)-(b)

Each old text occurs once in its field. The two added quote pieces are word for word from `rules/lexis/crcp-411.txt`, (b). The new rule text has no single-quoted passage.

## Contacts
I checked all 5 against the county, location, Judges and Staff, virtual courtroom, self-help and collections pages, and against orders 2003-06, 2011-04, 2017-01 and 2021-01. All of these match:
- 501 4th Street and P.O. Box 197;
- 719-655-2522 and saguacheclerk@;
- 8:00 a.m.-4:00 p.m. and the orders' 8-12 and 1-4;
- the December 24 and 25, 2026 closure;
- Brandie Taylor; Lisa and Caitlin Mizell (719-589-7621);
- the collections numbers (719-589-4996 ext. 2; 719-589-7626);
- the judges, courtrooms and meeting codes.

The how-to-file fields keep a new eviction at the counter with the date the clerk sets, and send no one to the clerk with questions. No sheriff_civil row is proposed, rightly. The district court courthouse row omits the December 24-25 closure, as the VERIFIED Rio Grande district row does. No edits.
