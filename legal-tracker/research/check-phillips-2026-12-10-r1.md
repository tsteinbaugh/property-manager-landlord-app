# Independent check, round 1 (SOP rule 80): Phillips County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-phillips.csv` (9 rows, all NEEDS_REVIEW): 8 rows for Phillips County Court and 1 for its Small Claims Division. I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/phillips/CONTACTS-PROPOSED.csv` and the proposed notes-only tidy of the older 13th JD contacts.

I checked on 2026-12-10 from disk only. I didn't draft the rows. I fetched nothing, ran no backend tests, made no git writes and edited nothing in the repo but this report. I read:
- every row whole and every contact whole;
- `docs/court-research.md`;
- the decision log's "Phillips County Court: drafting (2026-12-10)" section and its 6 questions for the checkers;
- every saved Phillips page (HTML, parsed by my own tool, and `txt/`), and the shared copies the rows use: `washington/jdf4.pdf`, `kit-carson/policy-2016-a-2-audio-transcripts.pdf`, `kit-carson/ao-2021-17-2nd-amended-efiling.pdf` and `ao-2020-g-covid-fed.pdf`, `morgan/txt/ao-2021-17-2nd-amended.txt`, `rules/lexis/` and C.R.S. titles 13, 24, 30 and 38;
- the VERIFIED Sedgwick rows and the 13th JD rows they point to in `court-rules-CO.csv` (word-diffed against the Phillips rows), `crt-co-yuma-self-help` and `crt-co-kc-self-help-coordinator`;
- the Sedgwick round 1-3 reports and the Cheyenne drafting section, draft closures row and round 1 report (the general continuance rule).

I wrote my own quote checker, calendar model and continuance test (all in `ph1/tools/`) before opening anything in the drafter's `calc/` or `tools/`. Afterwards I opened only `calc/model-b.out`, to compare totals.

**Counts: 9 checked. OK 5, MINOR 4 (clerk-filing, closures, remote, self-help), SERIOUS 0.** 4 staging edits (1 each), 0 contact edits.

| Row | Result |
|---|---|
| crt-co-phillips-clerk-filing | MINOR (finding 4, `notes` only) |
| crt-co-phillips-closures | MINOR (finding 1) |
| crt-co-phillips-returns-not-published | OK |
| crt-co-phillips-remote | MINOR (finding 2) |
| crt-co-phillips-self-help | MINOR (finding 3) |
| crt-co-phillips-mediation-not-published | OK |
| crt-co-phillips-sheriff-service-not-published | OK |
| crt-co-phillips-sheriff-writ-not-published | OK |
| crt-co-phillips-sc-not-published | OK |

## Findings

1. **MINOR, closures (`rule`): one clause of the general continuance rule, read on its own, contradicts the rule.** The step says to attend each weekday "that isn't a legal holiday under 24-11-101 ... and isn't posted as a day the court is closed", then: "in this step, unlike the count back above, a day no closure is posted for is such a weekday: the first Thursday in May, ...". Nothing is posted for any year after 2027, so read literally that clause makes every unposted legal holiday from 2028 on (Martin Luther King Jr. Day 2028, Monday, November 12, 2029, and so on) a day to attend. That is harmless, since an extra trip never misses the statute's day, but it isn't plain. The list after the colon is what the clause means.
   - Fix, `rule`:
     - old: `in this step, unlike the count back above, a day no closure is posted for is such a weekday: the first Thursday in May`
     - new: `in this step, unlike the count back above, each of these days is such a weekday unless a closure is posted for it: the first Thursday in May`
   - The rest of the step is unchanged, including "and on a day with a posted noon closing, a time before noon is attended that morning", which still governs a posted noon closing on a listed day.
   - The Cheyenne draft's closures row has the same clause (see Leads). I didn't touch it.

2. **MINOR, remote (`rule`): the course's last step reads as an instruction to ask for a remote appearance.** "In any other case, appear in person unless the court has ordered or approved a remote appearance in your case, and ask for one before the proceeding." "Ask for one" can be read as telling every landlord to ask. The meaning is: ask only if you want to appear remotely. The handling of the county page's "in person unless you have an order from the Court stating otherwise" sentence is otherwise right (question 4): outside a residential county court eviction it is treated like the virtual page's prior-approval sentence, and in a residential eviction C.R.S. 13-40-113.5(1)(a) controls.
   - Fix, `rule`:
     - old: `In any other case, appear in person unless the court has ordered or approved a remote appearance in your case, and ask for one before the proceeding.`
     - new: `In any other case, appear in person unless the court has ordered or approved a remote appearance in your case; to appear remotely, ask the court before the proceeding.`

3. **MINOR, self-help (`rule`): the clinic pointer reads as current, and it isn't.** "(the statewide 2026 clinics are described in crt-co-yuma-self-help)". That row says the statewide 2026 list's last date was December 2, and the Call4All flyer's last date November 18, 2026. Both have passed. Pointing to that row is right when no Phillips page links a clinic schedule (question 5), but the words shouldn't suggest a 2026 clinic is still ahead.
   - Fix, `rule`:
     - old: `take legal questions to an attorney or a free clinic (the statewide 2026 clinics are described in crt-co-yuma-self-help);`
     - new: `take legal questions to an attorney or a free clinic (crt-co-yuma-self-help describes the free clinics the Yuma County page links; their listed 2026 dates have passed);`
   - The 2022 press release is described without relying on it, and the coordinator line is stated at the right width: shown 542-5252, with only "970)-" linked, and that link dials 970-526-3978 (`href="tel:970-526-3978"`, checked in the saved HTML). The email comes first, 542-5252 second and 526-3978 as a fallback.

4. **MINOR, clerk-filing (`notes`): a miscount.** "970-762-7010 is on five pages read: the location page (courthouse), the Judges and Staff page (Browning, Judge Keleher, District Judge Killin) and the collections page". That is three pages. The number appears five times: once on the location page, three times on Judges and Staff (Browning is listed twice, under Clerk of Court and Jury Commissioner, so four times in the HTML) and once on the collections page.
   - Fix, `notes`:
     - old: `970-762-7010 is on five pages read:`
     - new: `970-762-7010 is given five times on three pages read:`

## What I checked, and what held

- **SHA-256:** all 15 files in `SOURCES.txt` match. `collections-d13.html`, `holidays.html`, `closures-christmas-new-year.html`, `transcript-request.html` and `e-filing-non-attorneys.html` are byte-identical to the Sedgwick copies. The shared copies match their own units' `SOURCES.txt`: `washington/jdf4.pdf`, `kit-carson/policy-2016-a-2-audio-transcripts.pdf`, `ao-2021-17-2nd-amended-efiling.pdf` and `ao-2020-g-covid-fed.pdf`. Phillips's transcript page links the same `2024-09/JDF4.pdf`, and Phillips's order listing links media 16104, 5772 and 5777.
- **Order listing:** 40 media links across the 4 pages, the same ids as `txt/cjo-index.tsv`. None of the 40 titles is on closures, weather, hours, virtual appearances, returns or mediation. 2026-1 isn't on the listing.
- **Quotes** (`tools/qcheck.py`, run with `python3 -I`, sources as arguments). It parses the HTML itself, collapses whitespace, and has a second tier for curly quotes and one for line-break hyphens.
  - 178 of 178 pieces found, in the original and in my fixed copy.
  - Three pieces match only with straight quotes for the source's curly ones: "next day", "person's" and "plaintiff's". Three match only with the PDF line-break hyphen joined: "e- filing" in 2021-17 and "victim- survivor" in 13-40-110 and 122. All six are the same as in the VERIFIED Sedgwick rows. These are text-extraction differences, not misquotes.
  - Court-page facts can only match a Phillips file: no other unit's page was in the corpus I searched.
  - Every single-quoted passage in every `rule` is in its row's quote.
  - 61 planted near misses, all caught (`tools/negatives.txt`), among them:
    - a 1st Floor, N. Interocean, ZIP 80737, transposed phone, fax and telephone-pay numbers, "PhillipClerksOffice";
    - 4:00 p.m. or Monday-Thursday hours; a Monday-Thursday in-person payment line; the investigator at 8-4;
    - Keleher in Division 5, for Sedgwick, or at 542-5200; Browning for Logan; Killin at 542-5200;
    - the Collections line at 5:00 p.m. or at 542-5252; the coordinator shown at 526-3978, listed at 526-3978, or for all seven counties;
    - "permission from the Court", "virtual unless", "without approval";
    - a 3 p.m. or all-day 13th JD closure; a 13th JD December 31 line; a June 19 observed date; a posted Columbus Day or day after Thanksgiving;
    - the press release dated 2026; a Thursday small claims clinic; a landlord-tenant clinic;
    - a $25 recording; JDF 4 revised 2025; 2016-A-2 without Phillips;
    - statute and rule near misses: five days' issue window, ten days' service, $40 and $25 service fees, 14 days' small claims service, 21 days for objections, a 45-day writ, 14 days to execute, $300 writ fee, a 60-day appearance limit, second-business-day mailing, "business days" excluding closed days, a 10-day lien notice, Columbus as the first Monday, a Friday-moved holiday, 24-11-110 without "full", "may refuse", fee-waiver e-filing allowed, civil e-filing, "shall file" an answer electronically, a fee for serving the tenant's paper, "ten or fewer" homes, and fourteen days to object to a magistrate.
- **Word diffs against the VERIFIED Sedgwick rows:** only county names, pointers, court facts and the intended Phillips sentences changed. These are the domestic relations e-filing line, the Collections line, the 970-762-7010 sentence, the Highlights and press release sentences, Judge Keleher (Division 4), the county page's "order" sentence, the general continuance rule, and the small claims continuance pointer.
  - No Sedgwick or other unit's fact survives in any `rule` or contact: no Julesburg, 315 Cedar, 474-3627, 458-7755, Landry or Sedgwick email, and no Akron, Wray, Burlington, Fort Morgan or Sterling fact beyond the district's own Collection Investigator line.
  - The only other county names in `rule` fields are the 13th JD's seven-county lists and the Collection Investigator's four counties.
  - Sedgwick's Collections-number mismatch is rightly dropped: the Phillips page shows and links `tel:970-526-3966`.
- **Pages, read against every court fact:**
  - location page: 221 S. Interocean Avenue, 2nd Floor, Holyoke 80734; phone 970-762-7010; fax 970-458-7742; PhillipsClerksOffice@; "Monday through Friday 8:00 a.m. - 3:00 p.m.";
  - Judges and Staff: Keleher, County Court Judge, Phillips only, 970-762-7010, Division 4, no email; Hockman, Magistrate, all seven counties, Division M; Killin, Division E, 970-762-7010; Browning, Clerk of Court and Jury Commissioner for Phillips and Sedgwick, 970-762-7010; Mayer, coordinator for six counties, 970-542-5252; Gerk, 970-526-3969; Elliott, 970-521-0609;
  - collections page: Phillips in-person payments at 221 South Interocean Ave, Monday-Friday 8:00-3:00, Telephone Pay 970-762-7010; the Sterling investigator for Logan, Phillips, Sedgwick and Washington, Mon-Thurs 8-5, 970-526-3966; no Phillips mailing address besides the street;
  - county page: no hours line, no closures section, the "in person unless you have an order" sentence, the Collections and coordinator lines as above, the DR e-filing line, Highlights linking `/media/press-release/free-legal-clinics-offered-regularly-online` for "Free Legal Clinics" and for the "Bond Hearing Schedule" part of "Weekend Bond Hearing Schedule"; Cases of Interest empty;
  - virtual page: the prior-approval sentence and the livestream warning, with no codes;
  - press release: Tuesday, February 15, 2022, with the small claims clinic at noon on the third Friday and the list on www.courts.state.co.us.

  Everything is as the rows and contacts state, apart from finding 4.
- **970-762-7010 (question 3):** stated at the right width, page by page, without saying where Browning or Killin work. The DR e-filing line is read right: it is for domestic relations cases only and reaches no landlord case.
- **Calendar (my own model, `tools/cal.py`, built first).** It covers:
  - 24-11-101(1) with (2)'s Sunday rule (a Saturday holiday doesn't move);
  - the 2027 posted list (with Friday, June 18, December 24 and December 31, 2027) and Friday, November 10, 2028 as closed;
  - Columbus Day and the National Day of Prayer, skipped when counting back;
  - the posted December 24, 2026 noon closing and the assumed ones: the Thanksgiving Wednesdays and Fridays of 2027 to 2030, and Monday, December 24, 2029 and Tuesday, December 24, 2030 (December 24, 2027 is a full closure and 2028's is a Sunday).

  **Model B:**
  - 1,017 filing days: 4 Columbus Days, 4 Days of Prayer, 11 noon closings.
  - Each 7-to-14-day window holds 3 to 6 return days: 3 on 14 filing days, all in the weeks before Thanksgiving.
  - Latest return, days left to serve: 7 days on 908 filing days, 6 on 38, 5 on 11, 4 on 58, 3 on 2 (Tuesday, December 11 and 18, 2029). The 58 are 51 Mondays (each one or two weeks before a Monday legal holiday or Monday, December 24, 2029) and 7 Fridays before Thanksgiving.
  - Earliest return: 0 days on 942 filing days. No countable day for a 7-day return on 19: the 4 Columbus Days, 4 Days of Prayer and 11 noon closings.
  - Money cases: 49 days on 900 filing days, 45 to 48 on the rest.

  **Model A:** 4 to 6 return days in every window; latest return 7 days on 933 filing days, 6 on 35, 4 on 49; no countable day on 8.

  All of these match the rows, the notes and the decision log (and, compared afterwards, `calc/model-b.out`).
- **Examples:** every count-back example is right.
  - Eviction: January 25, 2027 → January 15; October 18, 2027 → October 8; May 13, 2027 → May 5; June 25, 2027 → June 17; December 31, 2026 → December 23; December 3, 2027 → November 23; December 31, 2029 → December 21, 2029.
  - Money: January 7, 2027 → December 23, 2026.
  - Small claims, 15 days: October 26, 2027 → October 8; December 10, 2027 → November 23; May 21, 2027 → May 5; January 8, 2027 → December 23, 2026; January 8, 2030 → December 21, 2029; January 10, 2028 → December 23, 2027.

  Every named weekday and date in every `rule` and `notes` is right (97 checked by script; the flags were the script's own year guesses, each read and right).
- **Mailing:** right.
  - December 23, 2026 → December 24 (a noon closing, not a legal holiday); December 31, 2026 → January 4, 2027.
  - The 2027 Fridays: "that day or at the latest the next day", with their status for the courts.
  - The Day of Prayer and Columbus Day: "mail that day".
  - Mail even when the court is closed or closes at noon.
- **Assumed closings never give the landlord more time.** They are used only to:
  - count back, which moves deadlines earlier;
  - choose filing and appearance days;
  - tell the landlord to file a paper due that day by noon.

  They aren't used for the mailing, and in the continuance step they are attended days.
- **Question 2:** carrying Sedgwick's assumed Thanksgiving-week and December 24 noon closings to Phillips is the right cautious course. It is the same district, the page is as bare, and the other 13th JD pages posted those closings for 2026. Leaving out a later December 31 is right too: the 13th JD isn't on the December 31, 2026 list. The count back already covers anything posted later ("or a day the court is closed or closes at noon"), and the continuance step attends a later December 31. The drafter's 2027 recheck lead stays.
- **The filing-day advice** (returns row) names exactly the days on which a 7-day return leaves no countable day: Columbus Day, the Day of Prayer, the noon closings, plus Friday, November 10, 2028 if open.
- **Continuance (question 1; my own test, `tools/contin.py`).** I took every weekday from December 7, 2026 through December 31, 2030 (1,062 days) as a day the court turns out to be closed, at a morning and an afternoon time. I varied:
  - each unposted class (the Thanksgiving Wednesday and Friday; a later December 24; a later December 31; Friday, November 10, 2028) as open, closing at noon or closed, and posted or not;
  - the Day of Prayer as a legal holiday or not;
  - Columbus Day as a legal holiday or not;
  - a noon closing as a full business day for a morning time or not.

  For each case I computed the statute's day two ways: under 24-11-110 alone (the next full business day), and, where the closed day is a legal holiday, under 24-11-101(2) (the next day; Sunday to the next business day; a Saturday or closed day on under 24-11-110).

  The course's days are every weekday from the next one on that isn't a 24-11-101 holiday (the statutory list, with neither the Day of Prayer nor Columbus Day counted) and isn't posted as closed at that time.

  Results:
  - 22,028,544 statute's-day cases (a legal-holiday closure gives two statute's days, one per reading), 0 misses; the first day attended is never later than the statute's day. At most 3 days are attended up to and including the statute's day: after Tuesday, November 23, 2027, the course attends November 24, 26 and 29, as the notes say.
  - In a second run, I added a further unposted full-day closure on any one of the next four weekdays, with each class open or closed: 1,087,488 cases, 0 misses, first day never later.
  - Under every reading, the statute's day is a day the course attends, and the first day attended is never later than it.
  - The wording says so plainly apart from finding 1. It names the Day of Prayer and Columbus Day as days to attend, so a reader doesn't skip them as holidays. It handles a posted noon closing by time of day, and it repeats "on each one after it, until the matter is heard or reset".
  - The examples are right: January 18 → 19, 2027; December 24, 2027 → December 27; the afternoon of December 24, 2026 and December 25, 2026 → December 28; a morning of December 23, 2026 → December 24, then December 28; May 5 → May 6, then May 7, 2027; November 23 → 24, 26, 29, 2027; November 9 → 10, then 13, 2028.
- **Small claims (question 6):** the examples are Sedgwick's and right under Phillips's calendar. The continuance pointer is right: 24-11-110 reaches "any appearance", and 24-11-101(2) reaches any "hearing before any court".
- **In-person sentence against 13-40-113.5:** right. (1)(a) applies "For a residential action filed in county court", so the pages' approval and order rules can't add a condition there. 113(4)(c) and 113.5(2) are stated with their limits ("to the extent practicable"; no default for a disconnection). Outside those cases the pages' rules and CJD 23-03 govern.
- **Exceptions kept:**
  - 13-40-110(1)(a) and (d), with the nonprofit and five-or-fewer exemptions;
  - 13-40-112(1), (2) and (4);
  - 13-40-113(4)(a)'s exceptions;
  - 13-40-113.5(1)(a), (b), (e) and (2);
  - 13-40-122(1)(a.5) and its separate 30 days;
  - 13-6-411.5(2) and 13-6-407(2)(b);
  - 30-1-104(2), 30-1-105.5(2)'s open question, and (h.5)(II)'s two readings;
  - 38-20-102(3)(a)'s exclusions;
  - Rule 306(a)(2)'s "any other day", and Rule 312(a)'s "Except as otherwise provided".

  Nothing says more than its source, apart from findings 3 and 4.
- **Points for the courts,** each stated so with a cautious course:
  - the noon closing under Rule 306(a)(2) and 24-11-110, and the "full business day";
  - the Day of Prayer, for counting, mailing and continuance;
  - the 2027 Fridays for the mailing;
  - the fee-waiver e-filing line;
  - the $35 "nominal fee";
  - the sheriff fee questions;
  - the landlord's lien on a whole house;
  - the small claims venue exception.
- **Plain language:** no research notes in any `rule`. No row sends the landlord to the clerk with questions or asks them to research the court.
- **Contacts:** all 6 OK. Addresses, phones, fax, emails, hours, how to file and notes match the pages and rows:
  - the self_help phone is the shown and Judges and Staff number, 542-5252, with the 526-3978 link in the notes, and its help description is attributed to `crt-co-kc-self-help-coordinator`;
  - the district clerk's 2021-17 summary matches the order;
  - there is no sheriff_civil row, rightly.
- **The proposed notes-only tidy:** right and complete. With Phillips, every 13th JD county has its district clerk or courthouse row. The rows whose notes still call a 13th JD courthouse or clerk "a later unit" are exactly the six named: the Kit Carson clerk row ("the others are later units") and the Logan, Morgan, Yuma, Washington and Sedgwick courthouse rows. No other 13th JD contact says so. The Sedgwick clerk row's Browning note is accurate and stays.
- **Scripts** on a scratch copy (`ph1/repo/`) with `out/fixed.csv` in place:
  - `check-court-research.py CO`: OK (151 courts, 994 rule rows).
  - `check-court-contacts.py CO`: OK as is (416 rows) and with the 6 proposed contacts appended (422 rows).

## For the rule 80 read (text edited after this check)
This round's four edits, which no checker has read yet:
- the closures `rule` clause "each of these days is such a weekday unless a closure is posted for it";
- the remote `rule`'s last sentence;
- the self-help `rule`'s clinic parenthesis;
- the clerk-filing `notes` count.

## Leads (not fixes for this unit)
- **The Cheyenne draft's closures row has the same clause as finding 1** ("in this step, unlike the count back above, a day no closure is posted for is such a weekday:"). It is under its own check, and I didn't touch it. Apply the same wording at its next round or at the rule 80 read, and use it in the general continuance wording when it replaces the Ouray-shape steps (the drafter's lead).
- **Drafter's leads I agree with:**
  - the Phillips County Sheriff's civil practice (Chrome);
  - rechecking the Phillips page and the Judicial Branch's announcements in November and December 2027, including a possible 13th JD closing on Thursday, December 23 or 30, 2027;
  - the county page's coordinator link, Collections hours and Highlights links (site errors; recheck at the next visit);
  - after merge, the 13th JD line in `courts-CO.csv` and the six contact notes above.

## Files
- Fixed staging copy: `/tmp/claude-1000/s/073765674145/scratchpad/ph1/out/fixed.csv`. It has 4 edits; `last_checked` and `verification_status` are unchanged, and every other byte is unchanged (LF).
- No contact fixes, so there is no `fixed-contacts.csv`.
- Apply script: `/tmp/claude-1000/s/073765674145/scratchpad/ph1/tools/apply-fixes.py` with `tools/edits.json`.
  - Usage: `python3 -I apply-fixes.py edits.json IN.csv OUT.csv`.
  - It refuses, writing nothing, if:
    - an edit's old text isn't found exactly once in the file, or isn't inside the named row and field;
    - a new text holds a double quote or newline;
    - the shape changes or any other field changes.
  - A second run on `fixed.csv` refuses at the first edit, as it should.
- My tools, in `ph1/tools/`:
  - `cal.py`: the calendar, with the A and B tallies;
  - `examples.py`: the count-back examples;
  - `contin.py`: the continuance test (`extra` for the second-closure run);
  - `qcheck.py` and `negatives.txt`: quotes and near misses.
