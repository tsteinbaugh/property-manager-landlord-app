# Independent check, round 2 (SOP rule 80): Cheyenne County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-cheyenne.csv`. It has 9 rows, all NEEDS_REVIEW, with round 1 applied in commit 225962e: 8 rows for Cheyenne County Court and 1 for its Small Claims Division. I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/cheyenne/CONTACTS-PROPOSED.csv`.

I checked on 2026-12-10 from disk only. I didn't draft the rows and didn't run round 1. I fetched nothing, ran no backend tests, made no git writes and edited nothing in the repo but this report. I left `staging/court-phillips.csv` alone.

I read:
- every row whole and every contact whole;
- `docs/court-research.md`;
- the decision log's "Cheyenne County Court: drafting" and "Cheyenne: round 1 applied" sections;
- the round 1 report;
- every saved Cheyenne page (HTML and `txt/`), and the shared copies the rows use: `baca/txt/jdf4.txt`, `prowers/txt/transcript-request-6588.txt`, `prowers/sherlocks.html`, the 2023 and 2024 self-help lists, `eagle/txt/e-filing-non-attorneys.txt`, `rules/lexis/` and C.R.S. titles 13, 24, 30 and 38;
- the VERIFIED `crt-co-15jd-*`, Baca and Sedgwick rows in `court-rules-CO.csv`, word-diffed against the Cheyenne rows.

I built my own calendar model, continuance test, quote checker and date checker (all in `ch2/tools/`) before opening anything in the drafter's `tools/` or `calc/` or round 1's `ch1/tools/`. I didn't open those afterwards either. I compared my results only against the rows' notes, the decision log and the round 1 report's stated figures.

**Counts: 9 checked. OK 9, MINOR 0, SERIOUS 0. Contacts: 6 checked, 6 OK.** No edits, so there is no fixed copy and no apply script. This is a clean round, so under rule 80 the checks stop here.

| Row | Result |
|---|---|
| crt-co-cheyenne-clerk-filing | OK |
| crt-co-cheyenne-closures | OK |
| crt-co-cheyenne-returns-not-published | OK |
| crt-co-cheyenne-remote | OK |
| crt-co-cheyenne-self-help | OK |
| crt-co-cheyenne-mediation-not-published | OK |
| crt-co-cheyenne-sheriff-service-not-published | OK |
| crt-co-cheyenne-sheriff-writ-not-published | OK |
| crt-co-cheyenne-sc-not-published | OK |

## Round 1's edits (the rule 80 read)
All four edits are in place word for word, and nothing else changed between 0298bf3 and 225962e (a field-by-field diff):
- **Closures `rule`:** "(the Judicial Branch's announcement has the 15th JD's courts close at noon on both in 2026)".
- **Closures `notes`:** "as the Judicial Branch's announcement has the district close at noon on both in 2026".
  - Both now match the source, which says the courts "will close at noon" under both the Thursday, Dec. 24 and the Thursday, Dec. 31, 2026 lists.
- **Small claims `quote`:** the repeated 24-11-101(1) piece is gone, and the quote now ends with 24-11-101(2)'s "...then the Monday following shall be considered as the holiday,".
  - The full 24-11-101(1) piece just before it still backs the whole holiday list in the `rule`, from New Year's Day to "any day appointed or recommended ... as a day of fasting or prayer or thanksgiving".
- **Small claims `notes`:** "...the noon closings and the new examples." It is correct.

## What I checked, and what held
- **SHA-256:** all 11 files in `SOURCES.txt` match. Five shared copies also match their own `SOURCES.txt`: `baca/jdf4.pdf`, `prowers/transcript-request-6588.pdf`, `prowers/sherlocks.html`, `prowers/contact-list-public-2024-09.pdf` and `prowers/self-help-centers-2023-08.pdf`.
  - `holidays.html`, `closures-christmas-new-year.html` and `transcript-request.html` are byte-identical to the Sedgwick copies.
  - `collections-d15.html` has Baca's text from the page heading on.
- **Quotes** (`tools/qc2.py`, run with `python3 -I` and sources as arguments). It parses the HTML itself, folds quotes and dashes, collapses whitespace, and drops C.R.S. page headers. It tries line-break hyphens both ways, since "victim-survivor" breaks across a line.
  - **All 180 pieces were found.** The only sources were Cheyenne files and the shared statewide or district files the notes name, so no court fact rests on another unit's court page.
  - Every single-quoted passage in every `rule` (51 by my pattern) is in its row's quote.
  - **I planted 49 near misses, and all 49 were caught** (`tools/neg.txt`):
    - wrong numbers: P.O. Box 669, ZIP 80801, "51 S. 1st Ave." and "51 N. 1st St."; transposed phone, fax and pay-by-phone numbers; the fax with the 767 prefix;
    - wrong hours: 4:30 p.m. or an 8:30 a.m. opening, a Monday-Thursday week, a lunch line on the Cheyenne collections entry, and 4:30 on that entry;
    - the in-person line without the "E";
    - Palmer's title with "Jury Commissioner" run into it, and two wrong email forms;
    - Noe in Division B, as a magistrate, or named on Courtroom A; two transposed meeting codes; a wrong dial-in number;
    - a 3 p.m. or all-day 15th JD closing; posted Thanksgiving Wednesday, Thanksgiving Friday, Columbus Day or December 23, 2027 closings; Juneteenth on Friday, June 19, 2027; a Saturday 9:00 a.m. bond hearing;
    - a $35 plan fee; the investigator in Suite 300 or at 336-8341; P.O. Box 669 in the handout;
    - Cabrini and Columbus swapped, and the second business day for the mailing;
    - five-day service, and "business days" without legal holidays;
    - 24-11-110 without "full", and 24-11-101(2) with Saturday for Sunday;
    - e-filing in all civil cases, and e-filing allowed with a fee waiver;
    - "may allow" for virtual appearance, 24 hours, two weeks, a "second Thursday" Thanksgiving, and "Decoration day".
- **Calendar (my own model, `tools/cal2.py`):**
  - It uses 24-11-101(1) with (2)'s Sunday rule; a Saturday holiday doesn't move.
  - Columbus Day and the National Day of Prayer are filing days, skipped when counting back.
  - Closed all day: the posted 2027 Fridays (June 18, December 24, December 31) and the assumed Friday, November 10, 2028.
  - Noon closings: the posted December 24 and 31, 2026, and the assumed Monday, December 24 and 31, 2029 and Tuesday, December 24 and 31, 2030. These are the only later December 24/31 dates that are weekdays not otherwise closed.
  - It covers December 7, 2026 through December 31, 2030. Every figure in the notes, the decision log and the round 1 report matches:

  **Model B:**
  - 1,017 filing days, among them 4 Columbus Days, 4 National Days of Prayer and 6 noon closings.
  - Every 7-to-14-day window holds 3 to 6 return days: 3 on 6 filing days (December 17 and 18 of 2026, 2029 and 2030), 4 on 26, 5 on 257, 6 on 728.
  - With the latest return, days left to serve: 7 on 920 filing days, 6 on 39, 5 on 4, 4 on 52, 3 on 2 (Tuesday, December 11 and 18, 2029).
    - All 52 four-day cases are Mondays. They come before a Monday legal holiday, Columbus Day, Christmas 2028 or a 2029 noon closing, so the notes' "and a few December weeks" is a subset of the first description: harmless.
  - With the earliest return: 0 days on 955 filing days, and no countable day on 11 (the 4 Columbus Days, the 4 Days of Prayer, and December 31 of 2026, 2029 and 2030).
  - Money cases: 49 days on 912 filing days, 45 to 48 on the rest (45 on 7, 46 on 56, 47 on 6, 48 on 36).

  **Model A:**
  - 4 to 6 return days.
  - With the latest return: 7 days on 933 filing days, 6 on 35, 4 on 49.
  - No countable day on 8 filing days.
- **Filing-day advice:** a return 7 days after filing leaves no countable day exactly when the filing day itself isn't countable. I listed every such day and got 14 filing days: the 11 above, plus December 24 of 2026, 2029 and 2030. Add Friday, November 10, 2028 if the court opens that day. That is the returns row's list, so the list is complete and right.
- **Examples:** every count-back example is right:
  - eviction returns: January 25, October 18, May 13 and June 25, 2027; December 31, 2026; January 7, 2027; December 31, 2029; January 7, 2030;
  - money appearances: January 7 and 14, 2027;
  - small claims trials: October 26, May 21, January 8 and January 15, 2027; January 8, 2030.

  The mailing examples are right: December 23 and 30, 2026 to December 24 and 31; December 31, 2026 to January 4, 2027; June 17, December 23 and December 30, 2027.
  - A script (`tools/dates2.py`) checked every weekday-and-date pair in every `rule`, `notes` and `quote` (125). The 4 it flagged were its own year guesses or a "Monday to Friday, December 7" range, each read and right.
  - The small claims count-back can never land on a Friday: 15 days before a weekday trial falls a weekday earlier, and trials aren't on Saturdays. So Friday, November 10, 2028 never matters there, and leaving it out of that row's list is correct.
- **Mailing (C.R.S. 13-40-112(2), (4), read in the saved 2026 text):** "next business day" excludes only Saturdays, Sundays and legal holidays. The course is safe on every reading:
  - It mails by the next weekday that isn't a 24-11-101 legal holiday.
  - It mails on a noon closing.
  - On a Columbus Day or National Day of Prayer, it mails that day.
  - Before a posted 2027 Friday, it mails the same day or that Friday.
  - The assumed closings are never used to give more time.
- **Continuance (my own test, `tools/contin2.py`):**
  - Every weekday from December 7, 2026 through December 31, 2030 was taken as a closure, at a morning and an afternoon time.
  - These were varied:
    - each unposted class (the Thanksgiving Wednesday, the Thanksgiving Friday, the later December 24/31 weekdays, and Friday, November 10, 2028) as open, closing at noon or closed, and as posted or not;
    - the National Day of Prayer as a legal holiday or not;
    - a noon closing as a full business day for a morning time or not.
  - The statute's day was computed under both 24-11-110's next full business day and, for a legal holiday, 24-11-101(2)'s next day (a Sunday going on to the next business day, and a Saturday or closed day going on under 24-11-110).
  - **Result: 11,456,640 cases, 0 misses.** The statute's day is always among the days attended, and no attended day sequence skips it.
  - At most three days are attended: after Tuesday, November 23, 2027, the landlord attends November 24, 26 and 29, as the notes say.
  - A structural reason backs this up. The course attends every weekday that isn't a fixed 24-11-101 holiday and isn't posted closed at that time. The statute's day is always a weekday on which the court is open at that time, and two fixed holidays never fall on consecutive weekdays in range. So the statute's day can never be skipped, and a further unposted closure (weather) only pushes it to a later day the course also attends.
  - The wording says this plainly for a landlord:
    - It attends at the original time.
    - It lists the unposted days to attend: the National Day of Prayer, Columbus Day, the Thanksgiving Wednesday and Friday, and a later December 24/31 or Friday before a Saturday holiday.
    - It handles a posted noon closing by time of day.
    - It repeats until the matter is heard or reset.
    - It follows any reset.
  - Every continuance example in the row is right.
- **Pages, read against every court fact:**
  - The location page gives 51 S. 1st St., P.O. Box 696, Cheyenne Wells 80810; phone 719-767-5649; fax 719-931-0022; Monday-Friday 8:00 a.m.-4:00 p.m.; and the "Please contact the court" line.
  - The collections page gives the in-person line "51 S. 1st St. E", 8 a.m.-4 p.m. with no lunch line, pay-by-phone 719-767-5649, the courthouse block with P.O. Box 696, the investigator at Suite 100 (336-8314), the $25 fee, and "Cash not accepted by mail."
  - Judges and Staff: Noe in Division A; an empty Magistrate heading; Johnson (J) and Davidson (D) at 336-7424; Crow, Court Executive and ADA Coordinator, at 336-8946; Palmer as "Clerk of Court, Probate Registrar" under both the Clerk and Jury Commissioner headings; Chandler.
  - The virtual page: Courtroom A under Division A with no judge named; code 2598 064 5778; D 2598 395 4440; J 2596 349 6269; dial-in 720-650-7664.
  - The 15th JD - Cheyenne page: room 2596 576 5704 and Saturday at 4:00 p.m. bond hearings.
  - The announcement: the 15th JD "will close at noon" under both Thursday lists.
  - The 2027 list is as stated.
  - The handout gives "51 S. 1st Street, PO Box 696" and Colleen.palmer@.
  - The Sherlocks page gives Chandler at 336-8929. The 2023 and 2024 lists give "Cheyenne Combined Court", 301 S Main, Suite 300, Lamar, 336-7424.
  - The county page's links (virtual courtrooms, collections, Find a Mediator, interpreter, transcript) are as the rows say.
- **Word diffs against the VERIFIED source rows:**
  - Baca's clerk-filing, remote, self-help, mediation, both sheriff rows and small claims; Sedgwick's closures and returns.
  - Only court facts, county names, pointers and the intended Cheyenne sentences changed.
  - Sedgwick's 13-6-501(5) magistrate sentence and its 2020-G assertion step are rightly gone.
  - No other unit's fact is in any `rule` or contact: I searched for Springfield, 741, Gibson, Camp, 361-7020, Julesburg, Landry, Hockman, 3:00, 8:30, 4:30, 13th, 2594, 80737, 81073 and 970-.
    - Every Baca, Kiowa, Prowers or Lamar mention is a correct district fact.
    - The one "lunch" is "no lunch closing listed".
  - Every `crt-`, `co-` and `edu-` pointer in rows and contacts resolves, against `court-rules-CO.csv`, the staging file and the clause library through `library.py`.
- **Exceptions kept:**
  - C.R.S. 13-40-110(1)(a), (d) and (3.5);
  - 13-40-112(1)-(3), including the victim-survivor personal-service rule;
  - 13-40-113(4)(a), (c) and 113.5(1)(a), (b), (e), (2);
  - 13-40-122(1)(a)-(c), (a.5), (2.5);
  - 13-22-311(1), (3), (4); 13-6-407(2)(b); 13-6-411.5(2);
  - 30-1-104(1)(a.5), (b.5), (gg), (1.5), (2); 30-1-105.5;
  - 38-20-102(3)(a)'s exclusions and 38-20-116;
  - Rule 303.1(b), which I read: the clerk or an attorney issues the summons;
  - Rule 306(a)(2)'s "any other day"; Rule 312(a)'s "Except as otherwise provided".
- **Points for the courts,** each stated so with a cautious course:
  - the noon closing under Rule 306(a)(2) and 24-11-110, and "full business day";
  - the National Day of Prayer, for counting, mailing and continuance;
  - the 2027 Fridays, for the mailing;
  - the fee-waiver e-filing line;
  - the $35 "nominal fee";
  - the sheriff fee readings (105.5(2) and (h.5)(II));
  - the notice to quit under (a.5);
  - the $200 writ limit;
  - the landlord's lien on a whole house;
  - the small claims venue exception.

  Nothing says more than its source.
- **Plain language:** there are no research notes in any `rule`. I searched for VERIFIED, round, drafter, tools/, model, checker, fetched, saved and .html. No row sends the landlord to the clerk with questions or asks them to research the court.
- **Contacts:** all 6 are OK. Hours (with the 2026 noon closings), addresses, the mailing address with P.O. Box 696, phones, emails, codes, how to file and notes all match the pages and rows. There is no sheriff_civil row, which is right.
- **Scripts,** on a scratch copy (`ch2/repo/`) with the staging file unchanged:
  - `check-court-research.py CO`: OK (151 courts, 994 rule rows, the other unit's staging file included).
  - `check-court-contacts.py CO`: OK as is (410 rows) and with the 6 proposed contacts appended (416 rows).

## Leads (not fixes for this unit)
1. **The 2027 eves (I agree with round 1's lead; recheck when the 2027 announcement is posted).** The cautious course assumes noon closings on the calendar dates December 24 and 31, which in 2027 are already full closures. The 2026 pattern was a noon closing on the weekday before each holiday. The 2027 analogue would be Thursday, December 23 and Thursday, December 30, 2027, and these are not assumed.
   - **The exposure is mostly small claims.** A trial date set weeks ahead, such as Friday, January 7, 2028, has its fifteenth day before on Thursday, December 23, 2027. Likewise:
     - an eviction return on Thursday, December 30, 2027 has its seventh day on December 23;
     - a money appearance on Thursday, January 6, 2028 has its fourteenth day on December 23.
   - Any such closing would likely be posted early in December, as 2026's was. The rows' "a day the court is closed or closes at noon" and "watch ... the Judicial Branch's announcements" cover it once posted.
   - If the 15th JD posts eve closings for 2027 (or Friday, December 22 or 29, 2028), apply them as a targeted fix to this unit's closures, returns and small claims rows, and to the Kiowa unit.
2. **Baca and Prowers miss the December 2026 noon closings** (round 1's lead; still open and important). Apply the Cheyenne treatment as a targeted fix, and include it in Kiowa.
3. **At merge,** the notes' closing "Drafted 2026-12-10; no independent check yet." is replaced by the usual check and spot-check line, as in the VERIFIED Baca and Sedgwick rows.
4. **The drafter's other leads stand:**
   - the Cheyenne County Sheriff (Chrome);
   - the general continuance wording for VERIFIED Ouray-shape rows;
   - the `crt-co-15jd-which-orders-govern` notes fix;
   - the stale 2023/2024 self-help line;
   - the Prowers 15th JD contact's "later unit" wording.

## Files
- This report.
- No fixed staging copy, no `fixed-contacts.csv` and no apply script, since there are no fixes.
- My tools are in `/tmp/claude-1000/s/073765674145/scratchpad/ch2/tools/`:
  - `cal2.py`: calendar and tallies, models A and B;
  - `contin2.py`: continuance test;
  - `qc2.py` and `neg.txt`: quotes and near misses, with per-piece sources in `ch2/out/where.json`;
  - `dates2.py`: weekday check;
  - `wd2.py`: word diffs;
  - `fdiff.py`: round 1 field diff.
