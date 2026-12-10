# Independent check, round 2 (SOP rule 80): Phillips County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-phillips.csv` (9 rows, all NEEDS_REVIEW, round 1 applied in commit 5019083): 8 rows for Phillips County Court and 1 for its Small Claims Division. I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/phillips/CONTACTS-PROPOSED.csv` and the proposed notes-only tidy of the older 13th JD contacts.

I checked on 2026-12-10, from disk only. I didn't draft the rows or run round 1. I fetched nothing, ran no backend tests, made no git writes and edited nothing in the repo but this report. I built my own quote checker, calendar model and continuance test (in `/tmp/claude-1000/s/073765674145/scratchpad/ph2/tools/`) before looking at any earlier tool. I never opened the drafter's `tools/` or `calc/`, or round 1's `ph1/tools/`; I compared only against the totals stated in the rows, the notes, the decision log and the round 1 report.

**Counts: 9 checked. OK 9, MINOR 0, SERIOUS 0. Contacts: 6 OK. The notes-only tidy: OK.** No edits, so there is no `fixed.csv`, no `fixed-contacts.csv` and no apply script. This is a clean round, so the checks can stop after round 2.

| Row | Result |
|---|---|
| crt-co-phillips-clerk-filing | OK |
| crt-co-phillips-closures | OK |
| crt-co-phillips-returns-not-published | OK |
| crt-co-phillips-remote | OK |
| crt-co-phillips-self-help | OK |
| crt-co-phillips-mediation-not-published | OK |
| crt-co-phillips-sheriff-service-not-published | OK |
| crt-co-phillips-sheriff-writ-not-published | OK |
| crt-co-phillips-sc-not-published | OK |

## Round 1's edits
All four are in place word for word, and nothing else changed. I word-diffed commit 5019083 against 68b5340.
- **Closures, the continuance clause.** I read the whole sentence as a landlord would. The step attends the next weekday that "isn't a legal holiday under 24-11-101 ... and isn't posted as a day the court is closed at that time". The clause then says "each of these days is such a weekday unless a closure is posted for it:", followed by the list: the National Day of Prayer, Columbus Day, the Thanksgiving Wednesday and Friday, December 24 or 31, and a Friday before a Saturday holiday.
  - The clause no longer turns unposted legal holidays from 2028 on into days to attend, which was round 1's problem.
  - It only puts back, as days to attend, the days the count back skips. When a closure is posted for one of them, the main test decides.
  - The sentence's last clause, "on a day with a posted noon closing, a time before noon is attended that morning", settles a posted noon closing. So the clause's "unless a closure is posted" can't be read as skipping a morning that the main test attends.
  - It is plain and right.
- **Remote:** "...in your case; to appear remotely, ask the court before the proceeding." It is right and no longer reads as telling everyone to ask.
- **Self-help:** "(crt-co-yuma-self-help describes the free clinics the Yuma County page links; their listed 2026 dates have passed)". I read it against `crt-co-yuma-self-help`: the Call4All flyer's last date is November 18 and the statewide list's last date December 2. It is right.
- **Clerk-filing `notes`:** "is given five times on three pages read". It is right: once on the location page, three times on the Judges and Staff page (Browning, Keleher, Killin) and once on the collections page.

## What I checked

### SHA-256
- All 15 files in `phillips/SOURCES.txt` match.
- These five files are byte-identical to Sedgwick's copies: `collections-d13.html`, `holidays.html`, `closures-christmas-new-year.html`, `transcript-request.html` and `e-filing-non-attorneys.html`.
- These shared copies match their own units' `SOURCES.txt`: `washington/jdf4.pdf`, `kit-carson/policy-2016-a-2-audio-transcripts.pdf`, `kit-carson/ao-2021-17-2nd-amended-efiling.pdf` and `kit-carson/ao-2020-g-covid-fed.pdf`.
- Media 16104, 5772 and 5777 are each linked once on Phillips's order listing.

### Quotes
I used `tools/qcheck.py`. It parses the HTML itself, collapses whitespace and splits each quote on ` [...] `. It checks against:
- the 15 Phillips files;
- my own `pdftotext` of the four shared PDFs;
- `morgan/txt/ao-2021-17-2nd-amended.txt`;
- `rules/lexis/`;
- C.R.S. titles 13, 24, 30 and 38.

Results:
- **178 of 178 pieces found.** Six matched only at a looser tier, and each is a text-extraction difference, not a misquote:
  - three straight quotes for the source's curly ones ("next day", "person's", "plaintiff's");
  - three line-break hyphens kept as hyphens: "e- filing" in 2021-17, and "victim- survivor" in 13-40-110(3.5) and 13-40-122(1)(a.5).
- Every single-quoted passage in every `rule` is in its row's quote (51 passages checked by script).
- **65 planted near misses, all caught** (`tools/negatives.txt`). One draft negative, "not more than forty dollars", turned out to be real text elsewhere in 30-1-104, so I replaced it with the full (a.5) sentence carrying forty in place of thirty-five. Among the 65:
  - a 1st Floor, ZIP 80737, 212 S. Interocean, transposed phone and fax numbers, a "PhilipsClerksOffice" email;
  - 4:00 p.m. or Monday-Thursday hours; a Monday-Thursday or 4:00 p.m. payment line; Telephone Pay 762-7001;
  - Keleher in Division 5 or listed for Sedgwick; Browning for Logan; Killin at 542-5200; Hockman at 762-7010;
  - the Collections line at 5:00 p.m. or at 542-5252; the investigator on Monday-Friday or at "#201"; the coordinator line shown at 526-3978, or listed for Logan;
  - "in person unless you have permission", "without approval", "virtual unless";
  - a 3 p.m., all-day or December 31 13th JD closure; a Saturday, June 19 observed date; a posted Columbus Day or day after Thanksgiving;
  - the press release dated 2026 or 2023; a Thursday small claims clinic; a landlord-tenant clinic; a $25 recording; JDF 4 revised 2025; 2016-A-2 without Phillips; a "Civil Case" e-filing line;
  - statute and rule near misses: five days to issue; ten days to serve; forty and twenty-five dollar fees; 14 days' small claims service; 21 days to object; a 45-day writ; 14 days to execute; $300; 60 days to the appearance; second-business-day mailing; "business days" excluding closed days; a 10-day lien notice; Columbus Day as the first Monday; a Friday-moved holiday; 24-11-110 without "full"; "may refuse"; fee-waiver e-filing allowed; "shall file" an answer electronically; a fee for serving the tenant's paper; "ten or fewer" homes; fourteen days to object to a magistrate; five days to trial; a 24th-of-December holiday.

### Every court fact against the saved pages
I read the pages with my own parser, links included.
- **Location page:**
  - 221 S. Interocean Avenue, 2nd Floor, Holyoke, CO 80734;
  - phone 970-762-7010, fax 970-458-7742, PhillipsClerksOffice@;
  - "Monday through Friday 8:00 a.m. - 3:00 p.m.".
- **Judges and Staff page:**
  - Keleher (County Court Judge, Phillips only, 970-762-7010, Division 4, no email);
  - Hockman (Magistrate, all seven counties, 970-542-5200, Division M);
  - Killin (Division E, 970-762-7010);
  - Browning (Clerk of Court and Jury Commissioner, Phillips and Sedgwick, 970-762-7010, listed twice);
  - Mayer (six counties, not Logan, 970-542-5252);
  - Gerk (970-526-3969) and Elliott (970-521-0609).
- **Collections page:**
  - Phillips in-person payments at 221 South Interocean Ave, Monday-Friday 8:00-3:00, Telephone Pay 970-762-7010;
  - the Sterling investigator (Logan, Phillips, Sedgwick and Washington) at #210, Mon-Thurs 8-5, 970-526-3966;
  - "Pay Online";
  - the mailing list gives Phillips only its street address.
- **County page:**
  - no hours line and no closures section; the banner items are statewide;
  - "appearances are in person unless you have an order from the Court stating otherwise";
  - the Collections line shows and links `tel:970-526-3966`, with 8:00-4:00 Monday-Friday;
  - the coordinator line reads "( 970)-542-5252", but only "970)-" is a link, and it goes to `tel:970-526-3978`;
  - the DR e-filing line;
  - Highlights: "Free Legal Clinics" and the "Bond Hearing Schedule" part of "Weekend Bond Hearing Schedule" both open the February 15, 2022 press release;
  - Important Links include Find a Mediator, Request an Interpreter and Transcript Request.
- **Virtual page:** the prior-approval sentence and the livestream warning, with no codes.
- **Cases of Interest:** empty.
- **Order listing:** 40 media links on 4 pages, identical to `txt/cjo-index.tsv` and to Sedgwick's. I read all 40 titles: none is on closures, weather, hours, returns, virtual appearances or mediation, and 2026-1 isn't listed.
- **Announcement:** the 13th JD line ("will close at noon") is under December 24 only. There is no 13th JD line under December 31, and all courts are closed December 25, 2026 and January 1, 2027.
- **Holidays page:** the 2027 list includes Friday, June 18, Friday, December 24 and Friday, December 31, and Monday, July 5, 2027 as observed.

### No other unit's detail
- A word diff of every `rule` and `citation` against the VERIFIED Sedgwick rows shows only the intended changes:
  - county names and pointers;
  - the Phillips address, phone, fax and email;
  - the 970-762-7010 sentence, the DR line and the Collections line;
  - Keleher (Division 4) and the Highlights sentence;
  - the "order" sentence and the course's last step on the remote row;
  - the coordinator line, the press release and the clinic pointer on the self-help row;
  - the general continuance rule and the small claims continuance pointer.
- No Julesburg, Cedar, 474-3627, 458-7755, Landry, Akron, Wray, Burlington, Fort Morgan, Cheyenne, Kiowa, Baca or Prowers detail is in any `rule` or any contact field outside the notes. The other county names that appear are the district's county lists, the Sterling investigator's line and the `crt-co-yuma-self-help` pointer.

### Calendar (my own model, `tools/cal.py`)
The model:
- 24-11-101(1), read from title 24, with (2)'s Sunday-to-Monday rule (a Saturday holiday doesn't move);
- Rule 306(a)(2) read from `crcp-306.txt`, with Columbus Day and the National Day of Prayer skipped when counting back;
- closed all day: the posted 2027 Fridays and Friday, November 10, 2028;
- noon closings: the posted December 24, 2026, plus, in model B, the assumed Thanksgiving Wednesdays and Fridays of 2027-2030 and Monday, December 24, 2029 and Tuesday, December 24, 2030.

Every figure matches the rows, notes and decision log.

**Model B:**
- 1,017 filing days (4 Columbus Days, 4 Days of Prayer, 11 noon closings).
- Windows of 3 to 6 return days. The 3-day windows fall on 14 filing days, all in the weeks before Thanksgiving.
- With the latest return, service is due 7 days after the summons issues on 908 filing days, 6 on 38, 5 on 11, 4 on 58 and 3 on 2. The 58 are 51 Mondays and 7 Fridays before Thanksgiving; the 2 are Tuesday, December 11 and 18, 2029.
- With the earliest return, 0 days on 942.
- A 7-day return leaves no countable day on 19 filing days. These are exactly the days the returns row says not to file on.
- Money cases: 49 days to serve on 900 filing days, 45 to 48 on the rest.

**Model A:** 4 to 6 return days in every window; 7, 6 and 4 days to serve on 933, 35 and 49 filing days; no countable day on 8.

**Examples, all right:**
- Count back:
  - Monday, January 25, 2027 → Friday, January 15;
  - Monday, October 18, 2027 → Friday, October 8;
  - Thursday, May 13, 2027 → Wednesday, May 5;
  - Friday, June 25, 2027 → Thursday, June 17;
  - Thursday, December 31, 2026 → Wednesday, December 23;
  - money, Thursday, January 7, 2027 → Wednesday, December 23, 2026;
  - Friday, December 3, 2027 → Tuesday, November 23;
  - Monday, December 31, 2029 → Friday, December 21, 2029.
- Small claims:
  - Tuesday, October 26, 2027 → Friday, October 8;
  - Friday, December 10, 2027 → Tuesday, November 23;
  - Friday, May 21, 2027 → Wednesday, May 5;
  - Friday, January 8, 2027 → Wednesday, December 23, 2026;
  - Tuesday, January 8, 2030 → Friday, December 21, 2029;
  - Monday, January 10, 2028 → Thursday, December 23, 2027 (but see Leads).
- **Every named weekday-and-date in every `rule` and `notes`:** 97 checked by script. The 6 flags were the script's own year guesses (or the "Monday to Friday, December 7" range), each read and right.

### Mailing
The statute's "business days" exclude only Saturdays, Sundays and legal holidays (13-40-112(4), read).
- December 23, 2026 → December 24; December 31, 2026 → Monday, January 4, 2027.
- For a filing on Thursday, June 17, December 23 or December 30, 2027, mailing "that day or at the latest the next day" is safe under either reading of the 2027 Fridays.
- The Day of Prayer and Columbus Day: mail that day.
- Mail without waiting for the court to reopen.

### Continuance (my own test, `tools/contin.py`)
For every weekday from December 7, 2026 through December 31, 2030, I took the day as one the court turns out to be closed, at a morning and an afternoon time, and varied:
- the Day of Prayer as a legal holiday or not;
- Columbus Day as a legal holiday or not;
- a noon closing as a "full business day" for a morning time or not;
- each unposted class within 14 days (the Thanksgiving Wednesday or Friday; a December 24 or 31 in 2029 or 2030; Friday, November 10, 2028) as open, closing at noon or closed, and posted or not.

The statute's day is computed under 24-11-110 alone, and, when the closed day is a legal holiday on that reading, under 24-11-101(2) and then 24-11-110.

Results:
- 30,992 cases, 0 misses. The first day attended is never later than the statute's day.
- At most 3 days are attended through the statute's day: after Tuesday, November 23, 2027, the course attends November 24, 26 and 29.
- The rule's examples are right:
  - January 18 → 19, 2027;
  - December 24 → 27, 2027;
  - the December 23-28, 2026 morning and afternoon cases;
  - May 5 → 6 → 7, 2027;
  - November 23 → 24 → 26 → 29, 2027;
  - November 9 → 10 → 13, 2028.

My case count is smaller than round 1's or the drafter's because I vary only the classes near each day. Their totals were reached by other designs, and all three runs agree there are no misses.

### Exceptions kept
I read these in the statute or rule text:
- 13-40-112(1)-(4);
- 13-40-113(4)(a), (c);
- 13-40-113.5(1)(a), (b), (e) and (2);
- 13-40-110(1)(a), (d) and (3.5);
- 13-6-501(5);
- 24-11-101(1)-(2) and 24-11-110;
- Rule 306(a)(1)-(2).

Rule 306(a)(2)'s list omits June 19 and Cabrini Day, but its "any other day ... when the court is closed" reaches both. 13-6-501(5)'s opening exception for traffic and civil infractions doesn't touch a landlord case.

The statute pieces of the other rows are word-identical to the VERIFIED Sedgwick rows, which round 1 also read. Nothing says more than its source.

### Points only the courts could settle
Each is stated so, with a cautious course:
- the noon closing under Rule 306(a)(2) and 24-11-110, and the "full business day";
- the Day of Prayer, for counting, mailing and continuance;
- the 2027 Fridays for the mailing;
- the fee-waiver e-filing line;
- the $35 "nominal fee";
- the sheriff fee questions;
- the landlord's lien on a whole house;
- the small claims venue exception.

### Plain language
No `rule` holds research notes. No row sends the landlord to the clerk with questions or asks them to research the court.

### Contacts
All 6 are OK. Address, phone, fax, email, hours, how to file and notes match the pages and rows:
- the self_help row uses 970-542-5252, with the 526-3978 link in its notes, as Sedgwick's does;
- the district clerk's 2021-17 summary matches the order;
- there is no sheriff_civil row, rightly.

### The notes-only tidy
It is complete and right. The only 13th JD contact rows that call Phillips or Sedgwick "a later unit" are the six the proposed courthouse row names:
- the Kit Carson clerk row (line 41, "the others are later units");
- the courthouse rows for Logan (166), Morgan (181), Yuma (341), Washington (375) and Sedgwick (411).

With Phillips, every 13th JD courthouse has a district contact row; Kit Carson's is its clerk row.

### Scripts
- `check-court-research.py CO`: OK (151 courts, 1003 rule rows; the count includes another unit's staging now in the folder).
- `check-court-contacts.py CO`, on a scratch copy with the 6 proposed contacts appended: OK (422 rows; Phillips County Court 3, its Small Claims Division 1).

  The scratch copy is `ph2/repo/`: symlinks to the repo's scripts and research files, with its own copy of `court-contacts-CO.csv`. I made it this way because the disk had almost no free space.

## For the rule 80 read
This round made no edits, so the text last edited after any check is still round 1's four edits:
- the closures `rule` clause "each of these days is such a weekday unless a closure is posted for it:";
- the remote `rule`'s last sentence;
- the self-help `rule`'s clinic parenthesis;
- the clerk-filing `notes` count.

I read all four against their sources and in their sentences (above). Claude Code's rule 80 read still applies to them.

## Leads (not fixes for this unit)
- **The January 10, 2028 small claims example (library-wide, a targeted fix rather than a Phillips edit).** "A trial on Monday, January 10, 2028 is served by Thursday, December 23, 2027" is right under what is posted and assumed today.
  - Thursday, December 23, 2027 is the day before the posted Friday Christmas closure: the analog of the 13th JD's December 24, 2026 noon closing. The Cheyenne round 2 lead already expects such a closing.
  - If one is posted, the rows' own rule (count a noon closing as closed) moves the deadline to Wednesday, December 22, but the example states December 23 outright.
  - The same example is in 14 VERIFIED small claims rows (Sedgwick, Washington, Yuma and the rest) as well as this one. Hedging it in Phillips alone would make the rows disagree, so I left it.
  - Suggested wording for a targeted fix across all of them: after "...and the December 24 closure", add "(by Wednesday, December 22, 2027 if the court posts that it closes or closes at noon on December 23)". Alternatively, apply the outcome of the drafter's November-December 2027 recheck.
- **Drafter's and round 1's leads, which I agree with:**
  - the Phillips County Sheriff's civil practice (Chrome);
  - the 2027 Thanksgiving-week and December 23, 24, 30 and 31 recheck;
  - the county page's coordinator link, Collections hours and Highlights links (site errors);
  - after merge, the 13th JD line in `courts-CO.csv` and the six contact notes.

## Files
- This report: `legal-tracker/research/check-phillips-2026-12-10-r2.md`.
- My tools, in `/tmp/claude-1000/s/073765674145/scratchpad/ph2/tools/`:
  - `qcheck.py` and `negatives.txt`: quotes and near misses;
  - `h2t.py`: the page reader;
  - `cal.py`: the calendar, with the A and B tallies and the examples;
  - `contin.py`: the continuance test.
- PDF text in `ph2/txt/`; the scratch check copy in `ph2/repo/`.
- No `out/fixed.csv`, `out/fixed-contacts.csv` or apply script: there are no fixes.
