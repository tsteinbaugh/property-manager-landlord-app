# [Court research] Closure steps for seven counties: independent check, round 1 (2026-12-10)

Checker's report on `fix-closure-steps-seven-2026-12-10.md` and its 78 edits to 19 VERIFIED rows (`/tmp/claude-1000/s/073765674145/scratchpad/c70/tools/edits-c7.json`): Montrose, Delta, Larimer, Alamosa, Boulder, La Plata and Fremont. Nothing in the live files was changed. The revised edits are in `/tmp/claude-1000/s/073765674145/scratchpad/c71/tools/edits-c7-r1.json`.

**Result: 1 serious, 3 minor.**
- Every date, weekday and quote is right, and every pointer goes to the right row.
- No step misses the statute's day on any reading, and narrowed steps do miss.
- The serious finding is the eviction mailing for a filing on Wednesday, December 23, 2026. La Plata's row tells the landlord to count December 24 as a legal holiday "when counting a deadline". A landlord who applies that to the mailing would mail on December 28, a day late.
- Apply `edits-c7-r1.json`. It keeps all 78 edits and changes 7 rows (edits 2-5, 11-14, 19-22, 27-30, 45-48, 57-61, 68, 69 and 72).

## What I read

- **The statutes, whole**, in `~/local-corpus-build/CO/_state/statutes/`:
  - **C.R.S. 24-11-101(1)-(3)** (title 24): the legal holidays. Christmas and New Year's Day are on the list, and so is "any day appointed or recommended by the governor ... or the president ... as a day of fasting or prayer or thanksgiving". December 24 and 31 aren't on the list, and neither is Columbus Day (the first Monday in October is Cabrini Day). Under (2), a Sunday holiday moves to the Monday, and a return or adjourned day on a holiday "shall stand continued to the next succeeding day at the same time and place, unless the next day is Sunday".
  - **24-11-110:** a filing, appearance or return due "on any day when the public office concerned is closed, or on a Saturday" "shall stand continued to the next succeeding full business day at such public office at the same time and place".
  - **13-40-112(2), (4)** (title 13): after posting, the plaintiff mails "no later than the next business day following the day on which the plaintiff files the complaint". "Business days" means "any calendar day excluding Saturdays, Sundays, and legal holidays".
- **C.R.C.P. 306(a)(1)-(2)** (`rules/lexis/crcp-306.txt`): a last day that falls on a Saturday, Sunday or legal holiday moves, "backward when measured before an event". "Legal holiday" includes Columbus Day and "any other day except Saturday or Sunday when the court is closed".
- **The Judicial Branch announcement** (`courts/custer/txt/closures-christmas-new-year.txt`; the `.html` is saved in both `custer/` and `mineral/`). On December 24:
  - 6th JD: in the all-day list.
  - 7th JD: "closed all day. Delta County Courts and Probation will close at noon. Districtwide advisements will be held via Webex at 2:30 p.m."
  - 8th JD: Combined Courts and Probation Offices "will close at noon".
  - 11th JD: "Combined Courts will be closed. Probation Offices will be open."
  - 12th and 20th JDs: in the all-day list.

  On December 31, the 8th JD "will close at noon". It is the only one of these districts listed for December 31.
- **Each county page** (`txt/<county>-county.txt`, with the dates in `SOURCES.txt`):
  - Montrose, Delta and Boulder say "Operating as normal."
  - Alamosa's Closures and Delays section is empty.
  - Larimer lists the December 11 early closings ("All Court Proceedings will be held as scheduled"), "Thursday, December 24, 2026 - Closed beginning at 12 PM", December 25 and January 1. It has no December 31 entry.
  - La Plata lists "Closed for the legal holiday:", with December 24 "(court will hold new advisements at 1:30pm)".
  - Fremont says the court "will be closed:" November 27, "December 10, 2026 @ 3:00" and December 24.
  - Boulder's Evictions page lists Fridays with no eviction hearings, including December 25, 2026 and January 1, 2027.
  - The four clerk phone numbers in the new text match the pages and the contacts file: 970-252-4300, 970-874-6280, 719-589-4996 and 719-269-0100.
- **The district orders, whole:**
  - **7th JD AO 2016-05** (`montrose/txt/media-19113.txt`): a party "may contact the Clerk of Court following the court closure"; the clerk "shall reschedule ... and shall send notice to their last known address of record".
  - **8th JD AO 2016-7** (`larimer/txt/cjo-2016-07-closures.txt`): contact the division clerk "on the next business day", or appear at the window "on the first business day".
  - **12th JD AO 2016-06** (`alamosa/txt/media-17352.txt`): titled for closures "on an Emergency basis". It provides the next-business-day contact, three alternative dates, and the window "on the first day the courthouse is open ... to arrange a rescheduling".
  - **11th JD Directive 16-05** (`fremont/txt/cjo-16-05.txt`): contact "on the next business day", three dates, or the window "to ask that they be added to the days docket or arrange a rescheduling".
  - **20th JD AO 03-105** (`boulder/txt/ao-03-105-weather.txt`): "Unless ordered by the Chief Judge ... all offices will be open for business". It gives the weather line "(720) 664-1466 after 6:00 a.m.".
- **The 19 rows:** each read whole after the edits were applied to a scratch copy. I also read the seven counties' mailing lines, the Gunnison and Jackson model rows, today's earlier check reports and decision-log sections, the mailing-step fix and its scope test, and `docs/court-research.md`.

## My own calendar and simulator (written before I opened the drafter's tools)

Tools: `c71/tools/cal.py` and `c71/tools/sim.py`. Results: `c71/out/sim-allday.txt`, `sim-delta.txt` and `sim-larimer.txt`.

**Calendar** (24-11-101(1), with a Sunday holiday moved to the Monday; Rule 306(a) count back):
- **Weekdays:**
  - December 23 and 30, 2026 are Wednesdays.
  - December 24 and 31 are Thursdays.
  - December 25, 2026 and January 1, 2027 are Fridays and legal holidays.
  - December 28, 2026 and January 4, 2027 are Mondays.
  - January 18, 2027 is a legal holiday.
  - November 23, 24, 26 and 29, 2027 are a Tuesday, Wednesday, Friday and Monday; Thanksgiving 2027 is November 25.
  - November 10, 2028 is a Friday and November 11, 2028 a Saturday.
  - Nucla's fourth non-holiday Wednesdays are December 23, 2026 and January 27, 2027.
- **Count back with December 24 closed.** Each of these lands on December 24-27 and moves back to Wednesday, December 23:
  - 7 days before Thursday, December 31;
  - 14 days before Thursday, January 7 or Friday, January 8;
  - 15 days before Friday, January 8 or Monday, January 11.

  If December 24 counted as open, each would move back only to December 24.
- **Count back with December 31 also closed** (Larimer). Each of these moves back to Wednesday, December 30:
  - 7 days before Thursday, January 7 or Friday, January 8;
  - 14 days before Thursday, January 14 or Friday, January 15;
  - 15 days before Friday, January 15.
- **Unaffected:**
  - 14 days before Monday, January 11, and 7 days before Monday, January 4, land on Monday, December 28.
  - Boulder's Friday eviction returns aren't affected by December 24: 7 days before Friday, January 8 is January 1, which moves back to December 31, an open day there.
  - Alamosa's Wednesday returns aren't affected either: 7 days before Wednesday, December 30, and 14 days before Wednesday, January 6, are both December 23.

**Simulator:**
- **Patterns:**
  - December 24 all day (Montrose, Alamosa, Boulder, La Plata, Fremont);
  - December 24 from noon (Delta);
  - December 24 and 31 from noon (Larimer).
- **Set days and times:** every weekday from December 1, 2026 through January 29, 2027, at nine times from 8:00 a.m. to 4:00 p.m. The set day is closed at that time by a holiday, the posted closure, or a closure found on the day (all day, from noon or from 3:00 p.m.).
- **Further closures:** none, one or two found on the day, on any of the next six weekdays that aren't holidays.
- **Readings.** Each of these goes either way:
  - a short day is a full business day for a time before its closing;
  - a day 24-11-101(2) reaches that is open but not a full business day holds the matter;
  - a matter set on a holiday goes on under 24-11-101(2) or under 24-11-110;
  - a holiday reached along the way takes 24-11-101(2)'s next day.

  The drafter's run didn't have two more readings:
  - a part-day closing makes the whole day "closed" under 24-11-110, so a morning matter goes on too;
  - a part-day closing doesn't make the day "closed" at all, so nothing continues an afternoon matter and the court resets it; those cases are dropped.
- **The step as the rows state it:** each weekday that isn't a 24-11-101 holiday and isn't posted closed at that time, until the matter is heard.

| Pattern | Cases | Misses | Most days attended after the set day |
|---|---|---|---|
| All day December 24 | 4,220,064 | 0 | 3 |
| Noon December 24 (Delta) | 4,158,464 | 0 | 4 |
| Noon December 24 and 31 (Larimer) | 4,178,176 | 0 | 4 |

**Negative controls** (the statute's days unchanged, the step narrowed):

| Narrowed step | Pattern | Misses | First miss |
|---|---|---|---|
| Attend only the first day after | all day | 1,165,056 | December 1 at 8:00 a.m., closure December 2: the statute's day is December 3 |
| Attend two days only | all day | 207,032 | December 1, closures December 2 and 3: the statute's day is Friday, December 4 |
| Skip December 31 | all day | 96,096 | Monday, December 28 at 8:00 a.m., closures December 29 and 30: the statute's day is Thursday, December 31 |
| Skip the posted day at every time | Delta | 12,320 | Monday, December 21 at 8:00 a.m., closures December 22 and 23, a short day counted full: the statute's day is December 24 |
| Skip the posted mornings | Larimer | 24,640 | the same |
| Attend two days only | Delta / Larimer | 216,712 / 230,264 | as above |

**The stated examples, one by one:**
- At an all-day court:
  - a matter on December 24 at any time goes to December 28;
  - one on January 1 goes to January 4;
  - one carried from a December 23 closure goes to December 28;
  - one carried from a December 30 closure is attended on December 31.
- At Delta and Larimer:
  - December 24 at 1:30 p.m. goes to December 28;
  - Larimer's December 31 at 1:30 p.m. goes to January 4;
  - a morning matter carried onto either Thursday is attended that morning, then on the Monday.
- The 2027 example: a closure on Tuesday, November 23, then Wednesday, November 24, Friday, November 26 and Monday, November 29.

All match the text.

**Dates:** `c71/tools/dates.py` found 403 weekday-and-date pairs in the drafter's added text (it also counts the quote fields' "Friday, Dec. 25, 2026" forms; the drafter counted 342), and 426 in the revised file. All are right, and none is without a year.

**Quotes:** `c71/tools/quotes.py` split every new quote field at "[...]". All 146 pieces in the drafter's file, and all 158 in the revised one, are found word for word (whitespace and quote marks normalized) in:
- the saved announcement;
- titles 13 and 24;
- `crcp-306.txt`;
- the county pages.

Every single-quoted phrase in the new rule and notes text is on a saved page, the statute or the rule. The one exception is 'except holidays' in Boulder's notes, which quotes the row's own text; the page says "except on holidays".

**The drafter's tools, opened afterwards:**
- `c70/tools/sim.py` runs the range its notes describe: December 1 to January 29, nine times, six next weekdays. Its counts (1,604,064, 1,591,744 and 1,601,600) are the ones the notes give.
- Unlike the year-end round, the notes describe the run that was made.

## Findings

### S1 (serious): the mailing for an eviction filed on Wednesday, December 23, 2026
- **What's wrong.** The eviction mailing is due "no later than the next business day" after filing. "Business days" excludes only "Saturdays, Sundays, and legal holidays" (13-40-112(2), (4)), and December 24 isn't a legal holiday under 24-11-101(1). So an eviction filed on Wednesday, December 23 is mailed by Thursday, December 24, closure or not.
  - **La Plata.** The closures row already says "count the listed closed days, including December 24 ... as legal holidays". Edit 57 now adds that December 24 "counts as a legal holiday under Rule 306(a)(2) when counting a deadline". The row's statewide sentence counts "forward for a period after an event", and the mailing deadline runs forward from filing. A landlord who follows the row mails on Monday, December 28, which is late. Posting service is then defective, and a possession judgment on it is exposed.
  - **Montrose and Boulder.** The new step rows say the court is closed all day December 24 and is "treated as closed" for counting back. The same counties' mailing lines are bare ("by the next business day after filing": `crt-co-montrose-sheriff-eviction-service`, `crt-co-boulder-sheriff-civil-service`).
  - **Delta and Larimer.** These have the noon closings, with bare mailing lines too. Larimer's `crt-co-larimer-fed-return-date`, which this fix edits, now names the noon closings, and its default step has the landlord "confirm" the mailing by the next business day.
- **The models.** The Gunnison and Jackson rows, which this fix copies, carry exactly this example. Gunnison: "a filing on Wednesday, December 23, 2026 is mailed that day or on December 24". Jackson: "by Thursday, December 24, a day the court closes at noon but not a legal holiday".
- **The mailing-step check's own test** (decision log, "Mailing step ... check round 1") says a bare mailing step can mislead where a row names a closing or treats a closed day as a legal holiday under Rule 306(a)(2). This fix puts those facts into these counties' rows.
- **It matters now.** A December 23 filing is 13 days away.
- **Revision (edits 2, 11, 19, 27, 45, 57 and 58):**
  - **The four step rows** (Montrose, Delta, Larimer civil-settings, Boulder) each get one sentence: if you file an eviction on Wednesday, December 23, 2026, mail that day or at the latest on Thursday, December 24, without waiting for the court to reopen. The sentence gives the statute's reason, says the day is still treated as closed when counting back, and points to the county's sheriff row. Larimer's sentence also covers December 30 and 31.
  - **Larimer's fed-return-date row** says those Thursdays are business days for the mailing it has the landlord confirm.
  - **La Plata:** edit 57's Rule 306(a)(2) sentence now ends "though not for the eviction mailing (below)". Edit 58 opens with the mailing example.
  - **Quotes and citations:** the quote fields (edits 3, 12, 20, 28, 46, 59) add 13-40-112(2)'s mailing sentence and (4)'s definition, and the citations add "C.R.S. 13-40-112(2), (4)".
  - **Not needed:** Alamosa's and Fremont's mailing lines already say to mail even if the court is closed, and so does La Plata's sheriff row.

### M1 (minor): Fremont, "to be added to that day's docket"
- **What's wrong:** edits 68 and 69 say to go to the window "to be added to that day's docket or rescheduled". Directive 16-05 II.C lets parties go to the window "to ask that they be added to the days docket or arrange a rescheduling". The row says a little more than the order.
- **Revision:** both edits now say "to ask to be added to that day's docket or to arrange a rescheduling".

### M2 (minor): La Plata, "closed all day"
- **What's wrong:** edit 57 says "the court is closed all day that day". The La Plata page, which the row already quotes, lists December 24 with "(court will hold new advisements at 1:30pm)".
- **Revision:** "the court is closed all day that day apart from the new advisements the page lists". The Rule 306(a)(2) conclusion is unchanged. The announcement's 6th JD entry is in the all-day list, and the advisements are criminal first appearances, not a landlord's matter.

### M3 (minor, notes only): dated notes
Edits 5, 14, 22, 30, 48, 61 and 72 each end with a "Check round 1 (check-closure-steps-seven-2026-12-10-r1.md): ..." sentence saying what this round changed in that row.

### Checked and right (no change)
- **The announcement's lines, quoted and restated exactly:**
  - the 7th JD's "closed all day" and Delta's "will close at noon";
  - the 8th JD's "will close at noon" on both Thursdays;
  - the 11th JD's "will be closed";
  - the 6th, 12th and 20th JDs in the all-day list;
  - no December 31 closure for the 6th, 7th, 11th, 12th or 20th JD.
- **Larimer's December 31 closing** is on the announcement exactly as the rows state it ("Combined Courts and Probation Offices will close at noon", under "Thursday, Dec. 31, 2026 Closures"). The county page's own list has only December 24, and the row says so.
- **Delta's noon closing** is the announcement's, and the row says the county page showed "Operating as normal."
- **The legal-holiday sentences** match 24-11-101(1), and each step names the "for the courts" questions on a noon closing.
- **La Plata's Rule 306(a)(2) statement** is right for an all-day closure: the rule's own words reach "any other day ... when the court is closed". It doesn't reach 13-40-112(4) (S1).
- **The district orders:**
  - Alamosa's steps are confined to "an emergency closure", as 2016-06's title is.
  - Larimer's and Delta/Montrose's order steps match 2016-7 and 2016-05.
  - Boulder's 03-105 sentence and weather line match.
  - Each row keeps the statute above the order ("a new date counts once it is in the court's papers", or "the statute controls").
- **Pointers:** every row id in the new text exists. The small claims, fed and money rows point to the row that holds their county's step: Montrose and Delta returns, Larimer civil-settings, Alamosa civil-return-dates, Boulder civil-returns, La Plata closures, Fremont fed-returns.
- **Larimer clerk-filing's count back** ("as 7 days before it for a case started by e-filing ... moves back to the Wednesday before") is right. The row's cautious 7-business-day course always lands on that day or earlier, so the two don't conflict.
- **Plain reading.** I read each new passage as a landlord would. Apart from S1 and M2, none can be read as the opposite of what it means or goes beyond the saved pages, the orders or the statutes. The "for the courts" points are stated as open, not decided.
- **One observation, no edit:** "a time before noon is held as set" (Delta, Larimer) is a fact about an open court, not a reading of 24-11-110. If a court took the strict reading that a part-closed day is "closed" for a morning time too, the matter would go to the Monday, and the step attends the Monday whenever the matter isn't heard. My simulator's whole-day reading finds no misses.

## Answers to the drafter's questions

1. **Nucla: agree.** Whether "such public office ... same place" means the Montrose County Court or the Nucla annex, the next day a Nucla matter can actually be heard is the next Nucla open Wednesday, unless the clerk resets it. Calling the clerk under 2016-05, as the row says, gets the date. A Nucla hearing isn't affected by the year-end closures, since December 23 is Nucla's December day.
2. **Where the step lives: agree.** That's Larimer civil-settings (the return calendar), Boulder civil-returns with the pointer from the eviction row, and Fremont fed-returns with the pointer from money-returns. Boulder's eviction row points to the step, so moving it gains nothing.
3. **Generic count-back examples: keep them.** Each is true for any return the court sets on that day, and each row still says to use the date on the summons. Boulder's "Friday, January 8, 2027 Longmont return" example is the one that matches that court's calendar, and it is there.
4. **La Plata: it reads plainly** beside the older sentence, with S1's "though not for the eviction mailing (below)". Without that, the two sentences together are what makes S1 serious.
5. **Delta's Webex advisements: agree,** notes only. They are districtwide advisements, which are criminal first appearances, and the announcement doesn't put landlord matters there.

## The drafter's leads, weighed

- **The six "mail by the next business day" rows: yes, a fix is needed now for a December 23 filing.** It is S1. I put it in the step rows this fix already edits, plus Larimer fed-return-date, rather than editing the four sheriff rows and Boulder's fed-filing-deadline-cap. That keeps this fix's scope: the confusion comes from the closure facts the step rows now state.
  - The sheriff rows themselves name no closure, so by the mailing-step check's scope test they can't mislead on their own.
  - The bare line in Boulder's fed-filing-deadline-cap is the same.
  - Giving those five rows the mailing-step gloss stays a lead for a consistency pass.
- **Later years, Larimer's page re-read before December 31, the district order rows, Fremont's "@ 3:00", Las Animas, Custer contacts and Teller:** these all stand.

## Applying

- **Apply** `/tmp/claude-1000/s/073765674145/scratchpad/c71/tools/edits-c7-r1.json` (78 edits, the same 19 rows; SHA-256 `e7e0b5ac8e52f007...`). It was built by `c71/tools/make_r1.py` from the drafter's file.
- **Tested on scratch copies of the live files** (live `court-rules-CO.csv` SHA-256 `2995b805d8b5ba05...`, unchanged since the drafter):
  - `python3 -I .../bp1/tools/apply_r1.py` printed "ok 78".
  - 19 rows changed, only in `rule`, `notes`, `quote` and `citation`.
  - 7 rows differ from the drafter's version.
  - The contacts copy is byte-identical to the live file.
- **Check scripts,** run in a scratch mirror (the applied copies, with links to the repo's `scripts/`, `lease-clause-library/` and the other research files):
  - `check-court-research.py CO`: "CO: 151 courts, 1003 rule rows", OK.
  - `check-court-contacts.py CO`: OK.
- **Clean-up:** the scratch CSV copies and the mirror were deleted. `c71/tools/` and `c71/out/` are kept. Nothing of mine is running.

## For Claude Code's rule 80 read

- **C.R.S. 13-40-112(2)'s mailing sentence and (4)'s definition of "business days"** (title 13), against S1's new sentences in:
  - Montrose returns, Delta returns, Larimer civil-settings and Boulder civil-returns;
  - Larimer fed-return-date ("Those Thursdays are still business days ...");
  - La Plata closures (edits 57-58).
- **24-11-101(1)'s list,** for "December 24 isn't a legal holiday" in those sentences.
- **Rule 306(a)(2)'s "any other day except Saturday or Sunday when the court is closed",** against La Plata's edit 57 ("counts as a legal holiday under Rule 306(a)(2) when counting a deadline, as above, though not for the eviction mailing").
- **La Plata's county page,** "Thursday, December 24, 2026 - Christmas Eve (court will hold new advisements at 1:30pm)", against M2's wording.
- **Directive 16-05 II.C** ("to ask that they be added to the days docket or arrange a rescheduling") against edits 68-69.
- **The announcement's 8th JD December 31 line and 7th JD December 24 line,** against Larimer civil-settings and Delta returns.

## Leads (outside this fix)

- **The five bare mailing lines** (`crt-co-montrose-sheriff-eviction-service`, `crt-co-delta-sheriff-eviction-papers`, `crt-co-larimer-sheriff-service-request`, `crt-co-boulder-sheriff-civil-service`, `crt-co-boulder-fed-filing-deadline-cap`) could take the mailing-step gloss in a consistency pass.
- **La Plata closures' older "count the listed closed days ... as legal holidays"** could say "when counting a deadline under Rule 306(a)" in its own sentence. S1's addition covers the mailing for now.
- **Delta's "as saved on December 5, 2026"** is the UTC date: the page was saved at 00:27 UTC on December 5, which is the evening of December 4 in Colorado. It is harmless.
