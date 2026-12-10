# Independent check, round 3 (last, SOP rule 80): Sedgwick County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-sedgwick.csv` (9 rows, all NEEDS_REVIEW, rounds 1 and 2 applied in 48478c0 and 608496f): 8 rows for Sedgwick County Court and 1 for its Small Claims Division. I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/sedgwick/CONTACTS-PROPOSED.csv`.

I checked on 2026-12-10 from disk only. I didn't draft the rows or check rounds 1 and 2. I fetched nothing, ran no backend tests, made no git writes and edited nothing in the repo but this report. I read:
- every row whole and every contact whole;
- `docs/court-research.md`;
- the decision log's Sedgwick drafting, round 1 and round 2 sections, and both round reports;
- the saved Sedgwick pages; `washington/jdf4.pdf`; the pilot's 2016-A-2, 2020-G and 2021-17 PDFs; `morgan/txt/ao-2021-17-2nd-amended.txt`; `rules/lexis/`; and C.R.S. titles 13, 18, 24, 30 and 38;
- the VERIFIED source rows in `court-rules-CO.csv`, word-diffed against the Sedgwick rows: Washington's clerk, mediation, both sheriff and small claims rows; Morgan's remote row; and Yuma's self-help row.

I wrote my own calendar model, continuance test and quote checker (all in `sg3/tools/`) before opening any earlier tool or output, and didn't open those afterwards. I compared results only against the rows' notes and the round reports.

**Counts: 9 checked. OK 8, MINOR 1 (closures), SERIOUS 0.** 1 staging edit (closures, `rule`) and 0 contact edits.

| Row | Result |
|---|---|
| crt-co-sedgwick-clerk-filing | OK |
| crt-co-sedgwick-closures | MINOR (finding 1) |
| crt-co-sedgwick-returns-not-published | OK |
| crt-co-sedgwick-remote | OK |
| crt-co-sedgwick-self-help | OK |
| crt-co-sedgwick-mediation-not-published | OK |
| crt-co-sedgwick-sheriff-service-not-published | OK |
| crt-co-sedgwick-sheriff-writ-not-published | OK |
| crt-co-sedgwick-sc-not-published | OK |

## Finding

1. **MINOR, closures (`rule`): the continuance step doesn't say plainly that its follow-on repeats when one unposted day leads to another.** The only case through 2030 is a closure on the Tuesday of Thanksgiving week.
   - **The case.** The step sends the landlord to the Wednesday before Thanksgiving (an unposted day), then "the next weekday the court is open all day". The step treats a day with no posted closure as open, so that is the Friday after Thanksgiving, which is also unposted. The text gives no follow-on from Friday when Friday was reached as a follow-on. The listed example "(Monday, November 29, 2027)" names that Friday's next day, but only for Friday as the first weekday.
   - **Example (morning return):** the court is closed on Tuesday, November 23, 2027, and closes at noon without notice on Wednesday, November 24 and Friday, November 26, 2027. If a noon closing isn't a "full business day" under 24-11-110, the statutes' day is Monday, November 29. A reader who doesn't repeat the follow-on attends only Wednesday and Friday.
   - **The other reading misses the other way.** A reader who skips Friday because the count back treats it as a noon closing goes Wednesday, then Monday. If Wednesday closed at noon and Friday was open all day, the statutes' day is Friday, and that reader misses it.
   - **Test results.** `tools/contin3.py` covers every weekday from December 10, 2026 to December 31, 2030 taken as a closure, morning and afternoon. It varies:
     - each unposted day (the Thanksgiving-week days, December 24, 2029 and 2030, Friday, November 10, 2028) as open, closing at noon or closed, and posted or not;
     - the National Day of Prayer as a legal holiday or not;
     - a noon closing as a full business day or not;
     - for a legal holiday, both 24-11-101(2)'s next day and 24-11-110's next full business day.

     That is 17,792 cases per reading:
     - repeating the follow-on ("chain"): 0 misses;
     - not repeating it: 4 day-and-time pairs missed, the Tuesday mornings of Thanksgiving week 2027 to 2030;
     - skipping unposted days as not open all day: the same 4 pairs missed.

     Every other case, including all the posted-noon, day-of-prayer and November 10, 2028 cases, passes under every reading. With the fix, the text states the chain reading, so 0 misses.
   - **Rating.** Minor, not serious. The step's natural reading, and round 2's test, already chain. The fix removes the other readings.
   - **Fix (closures, `rule`):**
     - old: `(Monday, November 29, 2027; after a closure on Wednesday, May 5, 2027, Thursday, May 6, then Friday, May 7, 2027;`
     - new: `(Monday, November 29, 2027; and the same again on each such day you are sent to: after a closure on Tuesday, November 23, 2027, Wednesday, November 24, then Friday, November 26, then Monday, November 29, 2027; after a closure on Wednesday, May 5, 2027, Thursday, May 6, then Friday, May 7, 2027;`
     - Weekdays checked: November 23, 2027 is a Tuesday, November 24 a Wednesday, November 26 a Friday and November 29 a Monday. Thanksgiving is Thursday, November 25, 2027. No quote change is needed.

## What I checked, and what held

- **Round 2's edits** are in place word for word. The staging file is byte-identical to round 2's `sg2/out/fixed.csv`, and `git show 608496f --word-diff` shows only round 2's three edits. They are correct:
  - The day-of-prayer and November 10, 2028 follow-ons: under my test, 0 misses on the chain reading.
  - The closures notes' figures (2,124 cases; the follow-on on 20 days, in 39 cases): my own count gives the same.
  - The returns notes' 58 four-day cases: 51 Mondays and 7 Fridays. Every Monday is one or two weeks before a Monday legal holiday or Monday, December 24, 2029.
- **SHA-256:** all 14 files in `SOURCES.txt` match.
- **Quotes** (`tools/qc3.py`, run with `python3 -I`, sources as arguments; HTML parsed, quotes and dashes folded, whitespace collapsed, CRS page headers and line-break hyphens handled):
  - 173 of 173 pieces found, in the staging file and in my fixed copy.
  - Every single-quoted passage in every `rule` is in its row's quote.
  - 46 planted near misses, all caught (`tools/neg3.txt`), among them:
    - 4:00 p.m. or 8:30 a.m. hours; a transposed phone, fax or ZIP; "Cedar Avenue"; a misspelled email;
    - a 3 p.m. or all-day 13th JD closure; Christmas Eve, Columbus Day, November 26 or the day after Thanksgiving in the 2027 list;
    - 24-11-110 without "full"; 24-11-101(2) as "next succeeding business day"; Columbus and Cabrini swapped; a Saturday holiday moved to Friday;
    - "business days" without legal holidays; second-business-day or certified mailing;
    - a 21-day return window; 14 days' service; a 49-day appearance limit; 21 days' money service; 5-day trial setting; forward counting back;
    - written waiver for a magistrate; Division 7; Hockman in Division 5; "allowed" virtually;
    - a "reasonable" or no fee for the tape; payment after the transcript starts; "may refuse" in 2021-17; "may e-file" for pro se parties;
    - a 21-year server; a 14-day writ.
- **Calendar (my own model, `tools/cal3.py`, built first).** It follows 24-11-101(1) and (2)'s Sunday rule, counting the National Day of Prayer and Columbus Day when counting back. It includes the 2027 posted Fridays and Friday, November 10, 2028, the posted December 24, 2026 noon closing, and the assumed noon closings (Thanksgiving week and December 24, 2027 to 2030; 2027's is a full closure and 2028's a Sunday).
  - 1,017 filing days, with 4 Columbus Days, 4 days of prayer and 11 noon closings.
  - The 7-to-14-day windows hold 3 to 6 days open all day: 3 on 14 filing days (November 9 to 20, before Thanksgiving), 4 on 27, 5 on 256, 6 on 720.
  - Latest return, days left to serve: 7 days on 908 filing days, 6 on 38, 5 on 11, 4 on 58, 3 on 2 (December 11 and 18, 2029).
  - Earliest return: 0 days on 942 filing days, and no countable day on 19.
  - Leaving Columbus Day out as a return day gives the same eviction counts.
  - Model A: 4 to 6 open days in every window; latest return 7 days on 933, 6 on 35, 4 on 49; no countable day on 8.
  - Money cases: 49 days on 900 filing days, 45 to 48 on the rest.
  - All match the notes.
- **Examples:** all 14 count-back examples are right (closures, returns and small claims rows), and so are both mailing examples and every continuance example. Every named weekday-and-date in every `rule` and `notes` is right (89 checked).
- **Pages:**
  - Courthouse: address, phone, fax, email and the location page's 8:00 a.m.-3:00 p.m. hours. The collections page gives the Sedgwick hours and telephone line, 762-7010 as Phillips' payment line, and the Sterling investigator (526-3966, Monday-Thursday 8-5).
  - County page: Collections shown as (970) 542-5252 and linked to `tel:970-526-3966`; the coordinator at 970-526-3978. Judges and Staff gives the coordinator 542-5252.
  - Judges and Staff: Browning for Phillips and Sedgwick, at 762-7010, which is also Killin's number; Landry in Division 5; Hockman in Division M for seven counties; Mayer for six counties; Gerk 526-3969.
  - Virtual page: the prior-approval sentence and the livestream warning. Cases of Interest is empty.
  - The December 2026 announcement has the 13th JD closing at noon on December 24 and no 13th JD line on December 31.
  - The 2027 list matches. The order listing has 40 items, none on mediation, closures, weather, hours, returns or virtual appearances; 2021-17's second amendment (October 19, 2023) is listed.
  - Everything is as the rows and contacts say.
- **Word diffs against the VERIFIED source rows:** only county names, pointers, court facts and the intended Sedgwick sentences changed. No other unit's fact survives in any `rule` or contact: no Akron, P.O. Box 455, Lenan, Hansen, Wednesday 1:30 return, 4:00 hours or clinic.
- **Exceptions kept:**
  - C.R.S. 13-40-110(1)(a), (d); 13-40-112(1)-(4); 13-40-113(4)(a), (c); 13-40-113.5(1)(a), (b), (e), (2); 13-40-122(1)(a.5); 13-6-411.5(2); 13-6-407(2)(b); 13-6-501(5); 30-1-104 and 30-1-105.5's open questions;
  - Rule 306(a)(2)'s "any other day"; Rule 312(a)'s "Except as otherwise provided".
  - Nothing says more than its source.
- **Points for the courts,** each stated so with a cautious course:
  - the noon closing under Rule 306(a)(2) and 24-11-110 (and whether it is a "full business day");
  - the National Day of Prayer, for counting, mailing and continuance;
  - the 2027 Fridays for the mailing;
  - the fee-waiver e-filing line;
  - the $35 "nominal fee";
  - the sheriff fee questions;
  - the small claims venue exception.
- **Plain language:** no research notes in any `rule`.
- **Contacts:** all 6 OK (hours, addresses, phones, email, how to file and the notes match the pages and rows; no sheriff_civil row, rightly).
- **Scripts** on a scratch copy (`sg3/repo/`) with `out/fixed.csv` in place:
  - `check-court-research.py CO`: OK (151 courts, 976 rule rows).
  - `check-court-contacts.py CO`: OK as is (404 rows) and with the 6 proposed contacts appended (410 rows).

## For the rule 80 read (text edited after the last check)

- **Round 2's edits, which this round checked:**
  - Closures `rule`: the clause from "the first Thursday in May (the National Day of Prayer; whether a matter that comes on it stands continued ..." through "... Friday, November 10, then Monday, November 13, 2028);".
  - Closures `notes`: "the follow-on (the next full day) applies on 20 of those days ... (round 2: 0 misses in 169,440 cases with its fix)."
  - Returns `notes`: "4 on 58 (51 Mondays one or two weeks before a Monday legal holiday or Monday, December 24, 2029, and 7 Fridays before Thanksgiving)".
- **This round's fix,** which no checker has read: the closures `rule` insertion "and the same again on each such day you are sent to: after a closure on Tuesday, November 23, 2027, Wednesday, November 24, then Friday, November 26, then Monday, November 29, 2027;". Read it against 24-11-110 and 24-11-101(2) at sync.

## Leads (not fixes for this unit)

- **Other VERIFIED Ouray-shape continuance steps** carry an unposted-day follow-on (Washington's included). Check them for the same unstated repeat wherever two unposted days can follow each other, such as the Wednesday before and the Friday after Thanksgiving. Add this to the targeted backlog item with rounds 1 and 2's leads.
- **A simpler general wording for future units:** "on any day you're sent to, if the matter isn't heard or reset, come back at the same time on the next weekday the court is open all day". It would also cover a noon closing on a day nobody could predict, such as a weather half day or a closure posted later in 2027. The current step covers that only through its opening clause.
- **Recheck the 2027 Christmas-week announcement when it is posted.** In 2026 other districts closed on December 31; a 13th JD closing on Thursday, December 23 or 30, 2027 would add a posted noon closing to the count back.
- **The decision log's drafting "Judgment calls"** ("posted closings only", "never later") are already marked superseded. Keep them so at merge.

## Files

- Fixed staging copy: `/tmp/claude-1000/s/073765674145/scratchpad/sg3/out/fixed.csv`. It has 1 edit; `last_checked` and `verification_status` are unchanged, and every other byte is unchanged (LF).
- No contact fixes, so there is no `fixed-contacts.csv`.
- Apply script: `/tmp/claude-1000/s/073765674145/scratchpad/sg3/tools/apply-fixes.py` with `tools/edits.json`.
  - Usage: `python3 -I apply-fixes.py edits.json IN.csv OUT.csv`.
  - It refuses, writing nothing, if:
    - an edit's old text isn't found exactly once in the file, or isn't inside the named row and field;
    - a new text holds a double quote or newline;
    - the row or column count changes, or any other field changes.
  - A second run on `fixed.csv` refuses, as it should.
- My tools, in `sg3/tools/`: `cal3.py` (calendar), `tally.py` and `modela.py` (window, latest, earliest and money tallies), `contin3.py` (continuance test, three readings), `qc3.py` and `neg3.txt` (quotes), `wd3.py` (word diffs against VERIFIED rows).
