# Conejos court research, independent check, round 1 (2026-12-05)

Rows: `staging/court-conejos.csv` (8 rows, NEEDS_REVIEW) and `~/court-corpus-build/CO/courts/conejos/CONTACTS-PROPOSED.csv` (5 contacts). I worked read-only from disk, fetched nothing, and didn't read `conejos-calendar.py` before writing my own model.

How checked:
- **Quotes.** I checked them with my own script (`python3 -I`, scratchpad, paths as arguments). It folds NFKC, quotes and dashes, joins line-break hyphens (both with the hyphen dropped and with it kept, for "victim-survivor" and "self-represented" split across lines), collapses whitespace and strips HTML by regex. I ran it against:
  - `courts/conejos/txt/` and the Conejos HTML;
  - `courts/alamosa/txt/` (the 12th JD orders and the clinic slides);
  - `courts/eagle/txt/e-filing-non-attorneys.txt`;
  - `rules/lexis/` (C.R.C.P. county and small claims rules);
  - CJD 23-03 (`rules/cjd/`, through pdftotext);
  - CRS 2026 titles 13, 24, 30 and 38.

  Result: 172/172 pieces found, none only with spaces removed. All 75 single-quoted passages my pattern finds in the `rule` fields are in their own row's quote.
- **Planted negatives.** I planted 19 near misses. All 19 were caught:
  - P.O. Box 182;
  - 630 Main Street;
  - "Effective July 9, 2024";
  - hearings at 603 Main Street, Conejos;
  - 10:30 a.m. returns;
  - a transposed Kelly meeting code;
  - a transposed phone-in number;
  - "not less than five" in 13-40-111(1);
  - "in advance of the hearing" in CJD 23-03 Sec. V;
  - "will notify all parties" with jurors dropped;
  - "Concilio Central";
  - 4:00 p.m. payment hours;
  - Sundays only in 13-40-112(4);
  - "next business day" in 24-11-101(2);
  - December 23 and 24, 2026 closures;
  - twenty-four hours in 13-40-113.5(1)(a);
  - "Felix Gallego";
  - a transposed clerk phone;
  - "district court" in 13-6-501(5).
- **Pages against the rows.** I read the county, location, Judges and Staff, virtual and collections pages whole. Every Conejos fact in the rows and contacts matches them:
  - P.O. Box 128, Conejos 81129, and the temporary physical address, 603 Main Street, Antonito 81120;
  - phone 719-376-5465 and conejosclerk@;
  - Clerk of Court Felix Gallegos;
  - Jason T. Kelly ("County Court Judge, Magistrate") and Jason Kelly (all six counties), with the Magistrate heading empty;
  - meeting codes 2598 918 0302, 2598 463 5011 and 2598 753 7910, and the district judges' codes in the contacts;
  - Jury Commissioner Montaño;
  - payments at 603 Main Street 8-5, pay-by-phone 719-376-5465;
  - closed December 24 and 25, 2026;
  - "under construction" on the advisements and FAQ pages.
- **The fire notice.** The county page's notice:
  - says the courthouse "will be closed until further notice";
  - says in-person customer assistance is at the S.P.M.D.T.U. Concilio Superior "Effective July 9, 2025", under a heading "Updated on 9/13/24";
  - says in-person hearings "must appear at 603 Main Street, Antonito";
  - says that for a trial "the Court will notify all parties and jurors of where the proceedings will be held";
  - says to "consult the address on the summons or notice of hearing".

  The rows quote all of it exactly. No page gives the Concilio's address.

  Every appearance step sends the landlord to the address on the summons or notice: the returns row (the return, later hearings, the continued day), small claims (the notice of trial) and the eviction remote course. Two places don't yet do that: remote's "be ready to appear in person" and returns' emergency-reschedule step. Both are fixed below.
- **Order listing.** `cjo-list-p0..p6` differ from Saguache's only in four header lines a page (the county name), and link the same 62 media items, page for page. So no `crt-co-12jd-*` row is needed. I found nothing that contradicts or duplicates a VERIFIED `crt-co-12jd-*`, Alamosa, Rio Grande or Saguache row.
- **Saguache diff.** I diffed every rule word by word against its VERIFIED Saguache row:
  - mediation, self-help and the two sheriff rows change only the county name and row ids;
  - in clerk-filing, returns, remote and small claims, every change is a Conejos fact, the fire notice, the Tuesday framing or the CJD 23-03 sentence.
- **Calendar.** I wrote my own model (`chk/cal.py`):
  - Holidays are those in 24-11-101(1), with (2)'s Sunday rule.
  - Columbus Day is a filing day, but counts as a holiday when counting back under Rule 306(a)(2).
  - Closed days are December 24, 2026, the 2027 Branch Fridays and an assumed Friday before each later Saturday holiday (only November 10, 2028).
  - Model B also closes each Friday after Thanksgiving from 2027 and each later weekday December 24.
  - Filing days run December 7, 2026 through December 31, 2030.

  Results (both models match the drafter):
  - Model A: 1,016 filing days, 17 with no open Tuesday 7 to 14 days out.
  - Model B: 1,010 filing days and 4 Columbus Days.
    - No open Tuesday on 20 days: June 21-26, 2028; June 6-11, 2029; December 12-21, 2029; December 11-16, 2030. These are the row's ranges.
    - Days to serve to the latest open Tuesday: Tue 7 (200), 6 (3), 0 (4); Wed 6 (200), 5 (4); Thu 5 (196), 4 (4); Fri 4 (193), 3 (4); Mon 1 (178), 0 (4).
    - No filing day leaves a negative service day.
    - Money: Tue 49 (198), 48 (4), 45 (1), 42 (4), 35 (1); Mon 43 (178), 42 (3), 36 (4), 29 (1); the Wednesday, Thursday and Friday counts match too.

  The examples all hold:
  - serve by July 3, 2028; December 31, 2029; December 23, 2030;
  - the money example, served by December 21, 2029;
  - continuances to July 5, 2028 and December 26, 2030;
  - the small claims January 10, 2028 trial, served by December 23, 2027.
- **Read whole.** I read these in the official text: C.R.S. 13-40-111, 13-40-112, 13-40-113.5, 24-11-101 and 24-11-110; C.R.C.P. 306 and 411 (`rules/lexis/`); C.R.C.P. 343(i); CJD 23-03 Secs. III-V; JDF 4.

## Answers to the drafter's questions

1. **The counts are right.** I recomputed them independently (see Calendar).
   - Counting each later weekday December 24 as closed is the right cautious course. It is the only kind of assumed closure that can fall on a Tuesday or on the Monday before one, and the 12th JD closed December 24, 2026.
   - The Friday after Thanksgiving never moves a Tuesday count. It matters only for mailing, which the row handles.
2. **Reading 603 Main Street as where the clerk serves the public is sound.** It is the "Temporary Physical Address" on the location page, where the collections page takes in-person payments and where the notice sends in-person hearings.
   - The fallback, "go there instead", gives the landlord no way to find the Concilio. Fix 1 below points them to the notice instead.
   - The "Updated on 9/13/24" / "Effective July 9, 2025" mismatch is stated in notes only, at the right width.
   - Outside lead, not for row text: the S.P.M.D.T.U. Concilio Superior hall may itself be at 603 Main Street, Antonito, which would make the two readings one place. No saved page says so.
3. **The Wednesday course is right.** One wording fix: "whichever date is set" holds only for a Tuesday return. On the Tuesday-holiday continuance, 24-11-101(2) reads "the next succeeding day at the same time and place", which is the Wednesday. 24-11-110's next full business day is also the Wednesday, so the two routes agree. The row is exact.
4. **Yes, the statute controls.** CJD 23-03 makes its baselines "subject to the restrictions of ... C.R.C.P. 343", and C.R.C.P. 343(i) says "Remote appearances in residential eviction proceedings are governed by C.R.S. § 13-40-113.5." 13-40-113.5(1) applies "For a residential action filed in county court". So the row's statement is exact, and JDF 105 puts the landlord's choice before the court in writing. In other cases the Sec. V motion, filed in advance and outlining good cause, is the right course.
5. **The additions are right.** The trial-place sentence is quoted exactly, and the December 24 addition matches the returns row. The January 10, 2028 example still holds: the 15th day before is Sunday, December 26, then Christmas Day on Saturday the 25th, then the Friday, December 24, 2027 closure, so service is due Thursday, December 23, 2027.

### crt-co-conejos-clerk-filing: MINOR (the fallback for the Concilio gives no way to find it)

Replace (rule):
> so go there instead if you find the clerk's counter has moved)

with:
> so if you find the clerk's counter isn't at 603 Main Street, follow the county page's closure notice to where in-person customer assistance is given)

### crt-co-conejos-returns: MINOR (three wording fixes; the counts, examples and law are right)

Replace (rule):
> which leaves 6 days whichever date is set,

with:
> which leaves 6 days when the return is set on that Tuesday,

Replace (rule):
> near a Tuesday holiday or closure fewer days are left:

with:
> near a Tuesday holiday or closure fewer days are left (when the Tuesday after it is closed too, the dates with no open Tuesday below control):

The general sentences don't hold for December 18 and 19, 2029: with Christmas Day and New Year's Day both on Tuesdays, those days have no open Tuesday at all. The row's own list gets them right.

Replace (rule):
> so while you are there that day, also go to the clerk's window to reschedule

with:
> so while you are there that day, also go to the clerk's window at the court's temporary location (crt-co-conejos-clerk-filing) to reschedule, without waiting for the closed courthouse to reopen

2016-06's "first day the courthouse is open" could otherwise be read as the closed Conejos courthouse.

### crt-co-conejos-remote: MINOR (the in-person fallback should name the place)

Replace (rule):
> if no connection information from the court has reached you by the day before, be ready to appear in person;

with:
> if no connection information from the court has reached you by the day before, be ready to appear in person at the place on the summons or the court's notice;

### crt-co-conejos-self-help: OK

### crt-co-conejos-mediation-not-published: OK

### crt-co-conejos-sheriff-service-not-published: OK (no Conejos page or `.links` file names the sheriff or a county site; the statute text is unchanged from the VERIFIED Saguache row)

### crt-co-conejos-sheriff-writ-not-published: OK

### crt-co-conejos-sc-not-published: OK (the 13-6-410 transcript course and C.R.C.P. 411(a)-(b) both-sides steps, with JDF 4's "will pay the full cost of the transcript" certification, match the rule text; the trial-place sentence and the January 10, 2028 example check)

## Contacts

No edits. All five rows match the pages:
- the addresses (marked temporary), phone, email and hours;
- the district judges' meeting codes (927 191 190, 922 772 189, 927 426 348, 927 174 122);
- Jury Commissioner Montaño, conejosjury@, 719-589-7602.

No contact sends the landlord to the clerk with questions.
