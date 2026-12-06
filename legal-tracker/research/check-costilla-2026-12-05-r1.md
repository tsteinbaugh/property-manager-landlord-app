# Costilla court research, independent check, round 1 (2026-12-05)

Rows: `staging/court-costilla.csv` (8 rows, NEEDS_REVIEW) and `~/court-corpus-build/CO/courts/costilla/CONTACTS-PROPOSED.csv` (5 contacts). I worked read-only from disk and fetched nothing. I wrote my own calendar model before opening `costilla/calc/` and didn't read `costilla-calendar.py`.

How checked:
- **Quotes.** My own script (`python3 -I`, scratchpad `cos/qc.py`, paths as arguments) folds NFKC, quotes and dashes, joins line-break hyphens (with the hyphen dropped and with it kept), collapses whitespace and strips HTML by regex. I ran it against:
  - `courts/costilla/txt/` and the Costilla HTML;
  - `courts/alamosa/txt/`;
  - `courts/eagle/txt/e-filing-non-attorneys.txt`;
  - `rules/lexis/`;
  - CJD 23-03 (through pdftotext);
  - CRS 2026 titles 13, 24, 30 and 38.

  Result: 165/165 pieces found, none only with spaces removed. A second script pairs each single-quoted passage in the `rule` fields with its own row's quote: 67 found, all present. The 6 unmatched apostrophes are possessives after a closing parenthesis ("306(a)(2)'s", "13-6-410's"), not quotes.
- **Planted negatives.** I planted 18 near misses. All 18 were caught:
  - Tuesday returns;
  - 10:00 a.m. returns;
  - "Costilla County Court Civil Return Dates";
  - P.O. Box 310;
  - 340 Main Street;
  - the phone 719-672-3618;
  - the meeting code 920 424 875;
  - "WebEx room for Civil Proceedings";
  - "not less than five days" in 13-40-111(1);
  - Sundays only in 13-40-112(4);
  - Columbus day on the first Monday in 24-11-101;
  - "Indigenous Peoples Day" in Rule 306(a)(2);
  - "next succeeding business day ... unless the next day is Saturday";
  - twenty-four hours in 13-40-113.5;
  - a December 23 and 24, 2026 closure;
  - 5:00 p.m. location hours;
  - "Shelly Quintana";
  - a December 31, 2028 holiday line.

  Two true positives (the return sentence and "Shelly Gallegos") were found, so the script isn't simply failing.
- **Pages against the rows and contacts.** I read the county, location, Judges and Staff, virtual, self-help and collections pages, and the saved HTML for alt text and links:
  - 304 Main Street, P.O. Box 301, San Luis 81152: on the location page, the county page and the collections page's location list;
  - 719-672-3681 and costillaclerk@;
  - hours of 8:00 a.m.-4:00 p.m.: the location page; the county page's "except for State Holidays."; Costilla in-person payments on the collections page;
  - the closure of December 24 and 25, 2026;
  - Clerk of Court Shelly Gallegos;
  - the judges:
    - Jason Kelly (all six counties);
    - Tamara Sullivan ("County Court Judge, Domestic Relations Acting District Court Judge", Costilla);
    - the Magistrate heading names no one;
  - meeting codes 920 424 857, 2598 463 5011, 2598 753 7910, 927191190 and 927 174 122 (Courtroom C);
  - Hopkins, Gonzales, Newmyer-Olsen (Division D) and Montaño (costillajury@, 719-589-7602);
  - Lisa Mizell on the self-help page and Caitlin Mizell on the Judges and Staff page (719-589-7621, 12selfhelp@, 8955 Independence Way);
  - the Collections Office on the county page (8:00 AM-4:00 PM, 719-589-7626).

  The only images are the courthouse photos and banners. `virtual-courtrooms.html` and `webex-links-costilla.html` are byte-identical. No Costilla page or `.links` file mentions a sheriff.
- **Order listing.** `cjo-list-p0..p6` differ from Conejos's only in the menu and the "other counties" lines. They link the same 62 media items, page for page. No `crt-co-12jd-*` row is needed.
- **Saguache diff.** I diffed every rule word by word against its VERIFIED Saguache row:
  - mediation, self-help and the two sheriff rows change only the county name and row pointers;
  - in clerk-filing, remote and small claims, every change is a Costilla fact, the Sullivan room label, or the added later-December-24 assumption;
  - in returns, the changes are the Monday framing.

  Every row id cited exists and is VERIFIED. Nothing contradicts or duplicates a VERIFIED `crt-co-12jd-*`, Alamosa, Rio Grande, Saguache or Conejos row.
- **Calendar** (my own `cos/cal.py A|B`).
  - Model inputs:
    - 24-11-101(1), with (2)'s Sunday-to-Monday rule;
    - Columbus Day is open (a filing day and a return Monday) but counts as a non-day when counting back;
    - closures: December 24, 2026, the 2027 Fridays (June 18, December 24 and December 31) and November 10, 2028;
    - model B adds each Friday after Thanksgiving from 2027 and each later weekday December 24.
  - Model B results (all match the drafter's):
    - 1,010 filing days, 4 of them Columbus Days;
    - open Mondays 7 to 14 days out: one on 766 days, two on 135, none on 109;
    - the no-Monday days fall in 26 ranges, and each range is the row's list exactly;
    - days to serve to the latest open Monday: Mon 7 (135), 4 (25), 0 (25); Tue 6 (151), 3 (30); Wed 5 (152), 2 (30); Thu 4 (148), 1 (30); Fri 3 (145), 0 (30);
    - earliest Monday for a Monday filing: 0 (156), 4 (25), -3 (4, the Columbus Days, returns October 18, 2027, October 16, 2028, October 15, 2029 and October 21, 2030);
    - no filing day's latest Monday leaves a negative count;
    - money: Mon 49 (129), 46 (30), 42 (24), 39 (2), 35 (1), and the Tue-Fri rows match the notes exactly; every filing day has a lawful Monday.
  - Model A: 1,016 filing days, 105 with no open Monday, in 25 ranges (no December 11-14, 2029).
  - The Friday before every Monday holiday, closure and Columbus Day is open through March 2031.
  - Examples, all correct:
    - serve by January 15, 2027, October 8, 2027 and December 21, 2029;
    - filings on January 4, 11 and 15, 2027;
    - money: February 1, 2027 is served by January 15, 2027; January 7, 2030 by December 21, 2029;
    - continuances from January 18 to January 19, 2027, and from December 24 to December 26, 2029;
    - mailing: a January 15, 2027 filing is mailed by January 19; a December 21, 2029 filing by December 24;
    - small claims: the January 10, 2028 trial is served by December 23, 2027.
- **Read whole.** In the official text:
  - C.R.S. 13-40-111, 13-40-112, 24-11-101 and 24-11-110;
  - C.R.C.P. 303, 303.1, 304(b), 306, 312(a) and 355(a)-(b) (`rules/lexis/`);
  - the 2027 Holiday Closures page.

## Answers to the drafter's questions

1. **The counts are right** (see Calendar). The Columbus Day reading is exact:
   - Rule 306(a)(1) governs periods set "by an applicable statute", so it reaches 13-40-112(3)'s seven days.
   - (2) defines "Legal holiday" "As used in this Rule" and names "the second Monday in October, observed as Columbus Day". So for the count back it is a holiday, literally.
   - 24-11-101(1) now names the first Monday in October (Cabrini day) instead. The 2027 closure list omits October 11, so the courts are open, and 24-11-101(2)'s continuance reaches only "any day referred to in this section". So a return set on Columbus Day stands on that day.
   - Under any other reading, Rule 306 counting Columbus Day only moves the service deadline earlier. The course is safe either way.
   - The mailing passage leaves whether Rule 306's list reaches 13-40-112(4) to the courts, and mailing by the Monday is on time under both readings.
2. **The course is right.**
   - In most weeks, Tuesday leaves the most days (6) with a single Monday return.
   - A Monday filing can be set either 7 or 14 days out, so a server must be ready that day.
   - A Columbus Day filing can be set for the next Monday with service due 3 days before the summons issues, so "don't file on Columbus Day" is needed.
   - The continuances are right:
     - a Monday legal holiday goes under 24-11-101(2) to "the next succeeding day", the Tuesday, which is also 24-11-110's next full business day; no Tuesday after a Monday holiday is closed in the range;
     - December 24 isn't a 24-11-101 day, so a Monday, December 24, 2029 closure goes only under 24-11-110, past Christmas, to Wednesday, December 26.
3. **The reading is sound.** It doesn't affect evictions, because the clerk sets the date on the summons at filing, and the row follows that date. "Return dates" are a county court feature (C.R.C.P. 303(a), 303.1(b), 312(a)). The money-case instruction to use a Monday 11:00 a.m. appearance date is the same as the VERIFIED Saguache and Conejos courses, and the clerk signs and issues the summons (C.R.C.P. 303(b)).
4. **Stated at the right width.** The row quotes both labels for 920 424 857. The course is "join with the connection information the court gives you", and names Sullivan's room only in a parenthetical. The county page's own hyperlink for that room points to a different WebEx address than the virtual page's, which is one more reason to rely on the court's papers. That fact is not needed in the row.
5. **Yes.** 304 Main Street, P.O. Box 301, San Luis 81152, the 8:00 a.m.-4:00 p.m. payment hours (the collections page's Costilla entry) and Clerk Shelly Gallegos all match the pages. The later-December-24 addition in small claims matches the returns row, and the January 10, 2028 example holds: Sunday the 26th, Saturday the 25th (Christmas), then the Friday the 24th closure, so service is due Thursday, December 23, 2027.

### crt-co-costilla-clerk-filing: OK (every Costilla fact matches the location, county, Judges and Staff and collections pages; diff from the VERIFIED Saguache row is court facts only)

### crt-co-costilla-returns: OK (counts, 26 ranges, near-holiday and Columbus Day cases, examples, continuances and mailing course all check; Rule 306(a)(2) and 24-11-101 read whole)

### crt-co-costilla-remote: OK (virtual and county page words exact; 13-40-113.5(1)(a) controls via C.R.C.P. 343(i); the Sullivan room parenthetical is at the right width)

### crt-co-costilla-self-help: OK

### crt-co-costilla-mediation-not-published: OK

### crt-co-costilla-sheriff-service-not-published: OK (no Costilla page, HTML or `.links` file names a sheriff; text is the VERIFIED Saguache row's with only the county name and pointer changed)

### crt-co-costilla-sheriff-writ-not-published: OK

### crt-co-costilla-sc-not-published: OK (13-6-410 transcript course, C.R.C.P. 411(a)-(b) both-sides steps and JDF 4's payment certification match the VERIFIED Saguache and Conejos text; the holiday list, the later-December-24 assumption and the January 10, 2028 example check)

## Contacts

No edits. All five rows match the pages:
- the addresses, phone, email and hours (including the orders' noon-1:00 p.m. closure and the December 24 and 25, 2026 closure);
- the Clerk of Court;
- the judges and their meeting codes;
- the Jury Commissioner;
- the self-help coordinator (both first names);
- both collections numbers.

No contact sends the landlord to the clerk with questions.
