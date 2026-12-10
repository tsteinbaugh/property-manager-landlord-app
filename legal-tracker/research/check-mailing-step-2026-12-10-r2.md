# [Court research] Check round 2: the 13-40-112(2) mailing step fix (2026-12-10)

Independent check (SOP rule 80, round 2 of at most 3) of the mailing-step fix now in the live `court-rules-CO.csv` (commit 46960ca: 120
edits, `rule` and `notes` only, in 58 VERIFIED rows). No repo file other than this report was edited, and there is no edits file: this
round asks for no changes. Tools and listings are in `/tmp/claude-1000/s/073765674145/scratchpad/ml2/` (`tools/rows.py`, `tools/cal.py`,
`tools/ctx.py`; `out/gloss.txt`, `out/other.txt`, `out/drops.txt`, `out/sets.json`).

**Result: 0 serious, 0 minor. This is a clean round, so the check stops here. The fix is done as applied (58 rows, 120 edits).**

## Read for this check (read myself)
- C.R.S. 13-40-112(2), (4) (`~/local-corpus-build/CO/_state/statutes/crs2026-title-13.txt`). The plaintiff "shall mail, no later than
  the next business day following the day on which the plaintiff files the complaint", and "'business days' means any calendar day
  excluding Saturdays, Sundays, and legal holidays".
- C.R.S. 24-11-101(1)-(2) and 24-11-110 (`crs2026-title-24.txt`). The list has Cabrini Day (the first Monday in October) and June 19,
  but no Columbus Day. "Any day appointed or recommended by the governor ... or the president ... as a day of fasting or prayer or
  thanksgiving" is also a legal holiday. Only a holiday that falls on a Sunday moves, to the Monday. 24-11-103 (the Saturday half
  holiday) is repealed, and nothing else in article 11 declares a legal holiday.
- C.R.C.P. 306(a)(1)-(2) (`~/court-corpus-build/CO/rules/lexis/crcp-306.txt`). It reaches periods set "by an applicable statute". Its
  list names Columbus Day ("the second Monday in October"), leaves out Juneteenth and Cabrini Day, and adds "any other day except
  Saturday or Sunday when the court is closed".
- The Judicial Branch's 2027 schedule (saved at `~/court-corpus-build/CO/courts/rio-blanco/holidays.html`). The phrase "The following
  are the legal holidays for the 2027 calendar year" is quoted correctly. The Fridays are right: June 18 (Juneteenth observed),
  December 24 (Christmas observed) and December 31 (New Year's Day observed). Cabrini Day is October 4, and Columbus Day isn't listed.
- The 36 U.S.C. 119 wording on the National Day of Prayer is as the VERIFIED statewide row `co-rule-306-a-time-computation` quotes it.
- `git show HEAD`: same 1,003 rows in the same order; only `rule` and `notes` differ, in exactly 58 rows. In every changed field the
  balance of opening and closing parentheses is the same as before the fix.

## 1. The 58 changed rows, each read in its own sentence and row
I read every one of the 62 rule edits in its step, with up to 1,500 characters before it. I also read every other passage in the same
row that mentions closures, holidays, Columbus Day, the Day of Prayer or business days (`out/gloss.txt`, `out/other.txt`).

- **The 37 steps with the explanation** (36 rows plus Pueblo's FAQ step) read the same way in every row: "the next weekday that isn't
  a legal holiday, even if the court is closed or closes early that day (as on the Fridays ...), counting such a closed day, Columbus
  Day ... and the National Day of Prayer ... as business days, since whether any of them is a legal holiday for the mailing is for the
  courts".
  - Round 1's rewording settles the Rule 306(a)(2) conflict: closed days are now among the days whose status is "for the courts".
  - Each row's own facts sit right before the step and are unchanged: Jackson's and San Miguel's closed Fridays, Ouray's and San
    Juan's closed days, Custer's and Dolores's closed Wednesdays and Fridays, and Mineral's counter open only on Fridays.
  - More facts kept as they were: Hinsdale's third Fridays; Gilpin's December 10 and 11, 2026 closures; Park's and Chaffee's December
    24 closings; the 12th JD's December 24 closing; Conejos's fire closure; Bent's training closure; Teller's weather closure.
  - The noon closings are kept too: Prowers, Baca, Cheyenne and Kiowa. So are the offices that close on a weekday: Fremont's sheriff
    is closed Fridays, Alamosa's is open Monday to Thursday, and Rio Blanco has its sentence on Rangely's closed Monday and Friday.
  - Teller quotes Rule 306's "any other day ... when the court is closed" a few sentences earlier, and the explanation now reads with
    it rather than against it.
  - Several rows count Columbus Day and the Day of Prayer as holidays when counting back from a return. That is the cautious direction
    for that count, and the mailing step takes the cautious direction the other way, with the same "for the courts" reason. The two
    agree.
- **Gilpin's and Park's returns steps.** Each row keeps its dated pointer, then says "otherwise by the next weekday ...". This reads
  plainly. Gilpin's pointer ("if you file on December 9 or 10, 2026, by the next weekday even though the court is closed December 11")
  is older text that this fix didn't touch, and those dates are now past.
- **The text copied from Baca** (four returns rows with the "any other closure" clause, 12 with the Day of Prayer clause) matches
  `crt-co-baca-returns-not-published` word for word. Gunnison and Prowers carry the same clauses as Baca's segment. The only
  differences are that Prowers puts its December 2026 examples before the 2027 clause, and Gunnison doesn't have Baca's 2026 examples.
  I read both in full: they join cleanly to the text before and after.
- **The seven closures rows** (copied from Cheyenne, word for word) follow each row's "since January 1 is a legal holiday)" example.
  Hinsdale's follows its "since January 18 is Martin Luther King Jr. Day)" example. They agree with each row's own count-back text,
  for example Hinsdale's Thursday, May 13, 2027 return.
- **Pueblo FAQ:** "mail the papers in every case (whether service will be by posting isn't known by then) by ..." reads plainly. It
  matches the row's statewide sentence ("The FAQ's same-day mailing is earlier than the statute's next business day ... and meets
  it").
- **On time under every reading:**
  - The course is the next weekday that isn't on 24-11-101(1)'s list, with a Sunday holiday moved to the Monday.
  - It is never later than the deadline under any wider reading. Wider readings treat more days as legal holidays: Columbus Day
    (Rule 306), the Day of Prayer (appointed days), the Saturday-holiday Fridays (the Branch calls them "legal holidays"), and any
    closure or noon closing (Rule 306's catch-all).
  - Juneteenth and Cabrini Day are holidays under every reading. They are on 24-11-101(1)'s list, and Rule 306's catch-all covers
    them because the courts are closed.
  - The only narrower reading I could build would refuse to apply 24-11-101(2)'s Sunday-to-Monday move to 13-40-112(4) (July 5,
    2027). The statute says that Monday "shall be considered as the holiday" without limiting it, and the rows never suggest that
    reading. No finding.
- **The notes sentences** (seven wordings) each describe what their row's edit does. The 37 sentences for the explanation say
  "counting a day the court is closed, Columbus Day and the National Day of Prayer as business days as the cautious course", which
  matches the reworded explanation.
- **Dates, checked with my own code** (`tools/cal.py`):
  - The weekday printed with every date in the 58 rows is right: 852 weekday-and-date pairs. Seventeen pairs first showed as
    mismatches because the script guessed the wrong year (it took the next year mentioned, when the year was given earlier); I
    checked each by hand.
  - Holidays: June 19 and December 25, 2027 and January 1, 2028 fall on a Saturday, and so does November 11, 2028 (November 10 is a
    Friday). July 4, 2027 is a Sunday, so the holiday moves to Monday, July 5.
  - Columbus Day 2026-2032 falls on October 12, 11, 9, 8, 14, 13 and 11; the Day of Prayer on May 7, 6, 4, 3, 2, 1 and 6 (each a
    Thursday); Cabrini Day 2027 on October 4.
  - Other dates in the edited steps: December 23, 2026 is a Wednesday, December 24, 2026 a Thursday and January 4, 2027 a Monday.
    January 15, 2027 is a Friday (the third Friday of January) and January 18, 2027 a Monday (the third Monday). Monday, December
    23, 2030 and Tuesday, December 24, 2030 are right, and so are Friday, December 21, 2029 and Monday, December 24, 2029.

## 2. Round 1's scope test, applied again to all 79 bare rows
The test is whether the row itself gives the landlord a reason to treat a weekday as not a business day. That can be:
- (a) a named whole-day or noon closing that isn't a listed holiday;
- (b) a closed day or Columbus Day treated as a legal holiday under Rule 306(a)(2), or "a legal holiday or a day the court is closed"
  paired in the filing step;
- (c) the landlord's own office closed on a weekday.

- **The 36 kept rows meet it.** I found each reason in the row's own text, as listed in round 1. Gunnison's is the weakest ("not on a
  legal holiday or a day the court is closed" in the same step), but it is still (b).
- **The 43 dropped rows don't** (`out/drops.txt`). I searched each one for Columbus Day, the Day of Prayer, "court is closed", Rule
  306(a), closed Fridays, noon closings and "legal holiday":
  - Nine rows name Rule 306(a) only as the rule for counting back from a return (Broomfield's two rows, Clear Creek's sheriff row,
    Garfield, Mesa's two rows, Montrose, Pueblo's civil-service row). None of them lists Columbus Day or closed days. Mesa's and
    Pueblo's ("counting backward from the return under C.R.C.P. 306(a))") stop there, unlike Fremont's and La Plata's, which list
    Columbus Day and closed weekdays and are kept.
  - Eagle's "Fridays" is the El Jebel payments window, a second location.
  - What's left is hours and short closings: lunch hours, staff meetings (Eagle, Summit, Clear Creek, Lake), El Paso's 3:30 p.m.
    close, Jefferson's weekly Friday hours to noon (the office is open that day), Elbert's past 90-minute closing, and Crowley's
    listed holidays only.
  - The 22nd JD row says only that Montezuma takes Dolores's filings when Dolores is closed. Dolores's own rows carry the full rule.
  - None can mislead more than the statute's own words, and none should come back.
- One consistency check: Jefferson's weekly Friday noon close is dropped, while Prowers', Baca's, Cheyenne's and Kiowa's noon closings
  are kept. That is right. Theirs are the Christmas Eve and New Year's Eve 2026 closings, plus "any other day the court posts that it
  closes at noon", which a landlord may tie to a holiday. Jefferson's is the office's regular hours.

## 3. Nothing beyond the sources
Every statement in the edits rests on a source read above:
- C.R.S. 13-40-112(2), (4) and 24-11-101(1)-(2);
- C.R.C.P. 306(a)(2), for Columbus Day and the "court is closed" catch-all;
- the Branch's 2027 schedule, for the three Fridays and "the courts are open" on Columbus Day;
- 36 U.S.C. 119 as quoted in `co-rule-306-a-time-computation`, for the first Thursday in May;
- each county's own pages, as the rows already cite them.

The November 11, 2028 example is a date fact plus a conditional ("a later Friday closed for a holiday that falls on a Saturday").
Crowley words it as "if the 2028 schedule says so".

## Checked, no finding
- **"Do the same whenever the court is closed on the weekday after you file for any other reason"** (Huerfano, Pitkin, Elbert, Lincoln,
  Gunnison and Prowers; Baca's text). Read literally, a closure for a listed holiday (Thanksgiving, January 1) is "any other reason",
  so a landlord could mail by the holiday itself rather than the next day the statute allows.
  - That is stricter but always on time, and the row says so ("on time under every reading").
  - The step opens with "the statute's 'business days' exclude only 'Saturdays, Sundays, and legal holidays'".
  - The examples in parentheses are all closures that aren't holidays.
  - Prowers states the January 1 case outright (mail by January 4).
  - It can't make a landlord late, so it isn't a finding. For a later consistency pass, Saguache, Conejos and Costilla already add
    "when the weekday after you file is a legal holiday, mail by the first weekday after it that isn't one".
- **Questions 2 to 9 of the drafter's report** were settled in round 1. Nothing in the applied text reopens them.

## Leads (not changed)
1. **Post office closings (outside the sources).** Columbus Day and the three 2027 Fridays are federal holidays (the Fridays as
   observed days), so post office counters are presumably closed then. The explanation counts those days as business days. A landlord
   who waits until that day may find no counter open, and mail dropped in a box may be postmarked the next day.
   - Nothing in the corpus covers the postal schedule (no 5 U.S.C. 6103, no USPS page), so this round adds nothing.
   - A later pass could say "mail it the day you file if you can", which needs no source. The returns rows already say "mail that day
     or at the latest ...".
2. As round 1 said, a one-line explanation on the statewide `crt-co-summons-service` (and
   `co-form-jdf100-posting-no-money-judgment`) would reach the 43 dropped rows that point there.

## Rule 80: the last-edited text
Round 2 changes nothing, so the last-edited text is still round 1's:
- the reworded explanation ("counting such a closed day, Columbus Day, the second Monday in October, and the National Day of Prayer,
  the first Thursday in May, as business days, since whether any of them is a legal holiday for the mailing is for the courts") in the
  37 steps;
- the 37 notes sentences ("counting a day the court is closed, Columbus Day and the National Day of Prayer as business days as the
  cautious course").

The decision log records Teller's step as read in its sentence. I have read all 37 in their sentences (above). Claude Code's rule 80
read can be one more of them against 13-40-112(4): Pueblo's `crt-co-pueblo-sheriff-faq-procedure` (the only one with a new "in every
case" too).

## Spot-check (five items against official text)
1. `crt-co-teller-clerk-filing`: the explanation against C.R.S. 13-40-112(4)'s "any calendar day excluding Saturdays, Sundays, and
   legal holidays", and against the row's own quote of C.R.C.P. 306(a)(2)'s "any other day except Saturday or Sunday when the court is
   closed".
2. `crt-co-prowers-returns`: "a holiday that falls on a Saturday isn't moved to the Friday under C.R.S. 24-11-101(2), which moves only a
   Sunday holiday", against 24-11-101(2).
3. `crt-co-huerfano-returns`: the quote "the legal holidays for the 2027 calendar year" and the Fridays June 18, December 24 and
   December 31, 2027, against the Branch's saved 2027 schedule.
4. `crt-co-gunnison-returns`: "Columbus Day, the second Monday in October, isn't a legal holiday under C.R.S. 24-11-101(1)", against
   24-11-101(1) (Cabrini Day, the first Monday) and Rule 306(a)(2) (Columbus Day, the second Monday).
5. `crt-co-bent-returns`: the Day of Prayer clause, against 24-11-101(1)'s "any day appointed or recommended by ... the president ... as
   a day of fasting or prayer or thanksgiving" and 36 U.S.C. 119 as `co-rule-306-a-time-computation` quotes it.

## Tests
- `check-court-research.py CO` (151 courts, 1,003 rule rows) and `check-court-contacts.py CO` both pass on the live files. Both are
  read-only and write nothing. `git status` shows no change under `legal-tracker/`.
- No edits file and no scratch CSV copies. The one copy used for the diff (the previous version of the CSV) is deleted.

## Recommendation
Close the fix after round 2: a clean round (0 serious, 0 minor), so round 3 isn't needed. Next: Claude Code's rule 80 read (Pueblo's
step) and the five spot-check items. Then note in the decision log that round 2 was clean and the 43 drops are confirmed.
