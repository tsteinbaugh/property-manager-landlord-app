# Independent check, round 1 (SOP rule 80): Cheyenne County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-cheyenne.csv` (9 rows, all NEEDS_REVIEW): 8 rows for Cheyenne County Court and 1 for its Small Claims Division. I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/cheyenne/CONTACTS-PROPOSED.csv`.

I checked on 2026-12-10 from disk only. I didn't draft the rows. I fetched nothing, ran no backend tests, made no git writes and edited nothing in the repo but this report. I read:
- every row whole and every contact whole;
- `docs/court-research.md`;
- the decision log's "Cheyenne County Court: drafting (2026-12-10)" section and its questions for the checkers;
- every saved Cheyenne page (`txt/` and HTML), and the shared copies the rows use: `baca/txt/jdf4.txt`, `prowers/txt/transcript-request-6588.txt`, `prowers/sherlocks.html`, the 2023 and 2024 self-help lists, `eagle/txt/e-filing-non-attorneys.txt`, `rules/lexis/` and C.R.S. titles 13, 24, 30 and 38;
- the VERIFIED source rows in `court-rules-CO.csv`, word-diffed against the Cheyenne rows (Baca's clerk, remote, self-help, mediation, both sheriff and small claims rows; Sedgwick's closures and returns rows), and the Sedgwick round 1-3 reports.

I wrote my own calendar model, continuance test and quote checker (all in `ch1/tools/`) before opening anything in the drafter's `calc/` or `tools/`, and didn't open those afterwards. I compared results only against the rows' notes and the decision log.

**Counts: 9 checked. OK 7, MINOR 2 (closures, sc-not-published), SERIOUS 0.** 4 staging edits (2 per row) and 0 contact edits.

| Row | Result |
|---|---|
| crt-co-cheyenne-clerk-filing | OK |
| crt-co-cheyenne-closures | MINOR (finding 1) |
| crt-co-cheyenne-returns-not-published | OK |
| crt-co-cheyenne-remote | OK |
| crt-co-cheyenne-self-help | OK |
| crt-co-cheyenne-mediation-not-published | OK |
| crt-co-cheyenne-sheriff-service-not-published | OK |
| crt-co-cheyenne-sheriff-writ-not-published | OK |
| crt-co-cheyenne-sc-not-published | MINOR (finding 2) |

## Findings

1. **MINOR, closures (`rule` and `notes`): the 2026 noon closings are described as having happened.** The `rule` says "(the 15th JD closed at noon on both in 2026)", and the `notes` say "as the district closed at noon on both in 2026". The source, read on December 10, 2026, says the courts "will close at noon" on December 24 and 31. The row then says more than the source: the closings are announced, not past.
   - Fix, `rule`:
     - old: `though none is posted (the 15th JD closed at noon on both in 2026)`
     - new: `though none is posted (the Judicial Branch's announcement has the 15th JD's courts close at noon on both in 2026)`
   - Fix, `notes`:
     - old: `it does assume noon closings on December 24 and 31 in later years, as the district closed at noon on both in 2026.`
     - new: `it does assume noon closings on December 24 and 31 in later years, as the Judicial Branch's announcement has the district close at noon on both in 2026.`

2. **MINOR, sc-not-published (`quote` and `notes`): the quote repeats a piece, and the notes misdescribe the repeat.** The last quote piece ("the first Monday in September, commonly called Labor day; ... are hereby declared to be legal holidays") is a substring of the full 24-11-101(1) piece two pieces earlier, which already runs from New Year's Day to "legal holidays". The VERIFIED Baca and Sedgwick small claims rows have only the full piece. The notes say this second piece "now backs the holiday list's later items", but the first piece already backs them.
   - Fix, `quote`: drop the repeated piece. That changes `considered as the holiday, [...] the first Monday in September, ... are hereby declared to be legal holidays` (end of the field) to `considered as the holiday,`.
   - Fix, `notes`:
     - old: `the new examples; the second 24-11-101(1) piece (from crt-co-baca-returns-not-published) now backs the holiday list's later items.`
     - new: `the new examples.`
   - After the fix, every quote piece in the file is still found (180 of 180).

## What I checked, and what held

- **SHA-256:** all 11 files in `SOURCES.txt` match. `holidays.html`, `closures-christmas-new-year.html` and `transcript-request.html` are byte-identical to the Sedgwick copies. `collections-d15.html`, `holidays.html` and `transcript-request.html` have Baca's text except for the closures banner, and both units' transcript pages link the same `2024-09/JDF4.pdf`.
- **Quotes** (`tools/qc.py`, run with `python3 -I`, sources as arguments; HTML parsed, quotes and dashes folded, whitespace collapsed, CRS page headers and line-break hyphens handled):
  - 181 of 181 pieces found (180 of 180 in my fixed copy).
  - Each court-fact piece is found only in a Cheyenne file or in the shared file the notes name. No piece depends on a Baca, Prowers or Sedgwick court page.
  - Every single-quoted passage in every `rule` is in its row's quote.
  - 57 planted near misses, all caught (`tools/neg.txt`), among them:
    - a transposed P.O. Box, ZIP, phone, fax or pay-by-phone number; "51 S. 15th St."; "51 S. 1st St." without the "E" on the in-person line; "PO Box 669" in the handout;
    - 4:30 or 5:00 p.m. hours, a Monday-Thursday week, or a lunch closing on the Cheyenne line;
    - Palmer as "Clerk of Court" alone; a coky.palmer email;
    - a transposed Division A code; the bond hearing room number as the Courtroom A code; a judge named on Courtroom A; Courtroom B; Division B; Magistrate Noe; a 9:00 a.m. bond hearing;
    - the coordinator at 8928 or at the county number; Suite 100 in the 2024 list;
    - a 3 p.m. or all-day 15th JD closure; a posted Wednesday or Friday Thanksgiving closing or a Columbus Day closure in 2027; a $35 payment-plan fee; the investigator in Suite 300;
    - statute near misses: a 5-day window, 5 days' service, 35-day appearance limit, $45 service fee, $300 writ fee, 45-day writ life, 10-day lien notice, "business days" without legal holidays, 24-11-110 without "full", Columbus and Cabrini swapped, "Indigenous Peoples day";
    - "may allow" or "will be allowed" for virtual appearance; 24 hours; two weeks; fee-waiver e-filing allowed; DR-only e-filing; "ten or fewer" homes; seven days to object to mediation; a $25 or "reasonable" audio fee; "will be provided"; 14 or 10 days' small claims notices.
- **Calendar (my own model, `tools/cal.py`, built first).** It covers:
  - 24-11-101(1) with (2)'s Sunday rule (a Saturday holiday doesn't move), plus the National Day of Prayer and Columbus Day when counting back;
  - the 2027 posted Fridays and Friday, November 10, 2028 as closed;
  - the posted noon closings on December 24 and 31, 2026, and the assumed ones on Monday, December 24 and 31, 2029 and Tuesday, December 24 and 31, 2030 (2027's are posted full closures and 2028's fall on Sundays).

  **Model B** (`tools/tally.py B`):
  - 1,017 filing days: 4 Columbus Days, 4 Days of Prayer, 6 noon closings.
  - Each 7-to-14-day window holds 3 to 6 return days: 3 on 6 filing days (December 17 and 18 of 2026, 2029 and 2030), 4 on 26, 5 on 257, 6 on 728.
  - Latest return, days left to serve: 7 days on 920 filing days, 6 on 39, 5 on 4, 4 on 52, 3 on 2 (Tuesday, December 11 and 18, 2029). All 52 four-day cases are Mondays one or two weeks before a Monday legal holiday, Columbus Day or a 2029 noon closing.
  - Earliest return: 0 days on 955 filing days. On 11 there is no countable day: the 4 Columbus Days, the 4 Days of Prayer, and December 31 of 2026, 2029 and 2030.
  - Money cases: 49 days on 912 filing days, 45 to 48 on the rest.

  **Model A:** 4 to 6 return days; latest return 7 days on 933 filing days, 6 on 35, 4 on 49; no countable day on 8.

  All of these match the notes and the decision log.
  - **Filing-day advice:** a filing day leaves no countable day for a return 7 days later exactly when the filing day itself isn't countable. Those days are Columbus Day, the Day of Prayer, the noon closings (posted and assumed) and November 10, 2028. That is the row's list, so it is complete and right.
- **Examples:** every count-back example is right:
  - closures and returns: January 25, October 18, May 13 and June 25, 2027; December 31, 2026; January 7 (eviction and money) and January 14, 2027; December 31, 2029; January 7, 2030;
  - small claims: October 26, May 21, January 8 and January 15, 2027; January 8, 2030.

  The mailing examples (December 23 and 30, 2026; December 31, 2026 to January 4, 2027; June 17, December 23 and December 30, 2027) and every continuance example are right too. Every named weekday-and-date in every `rule` and `notes` is right (116 checked by script; the 4 the script flagged were its own year guesses, each read and right).
- **The assumed closings never give the landlord more time.** They are used only to:
  - count back, which moves deadlines earlier;
  - choose filing and appearance days ("open all day");
  - tell the landlord to file by noon ("never rely on such an assumed closure to extend a paper of yours").

  They aren't used for the mailing (mail on them), and in the continuance step they are attended days.
- **No Thanksgiving-week assumption:** I agree for the 15th JD.
  - No 15th JD page posts one, and the Baca pages fetched December 5 carry no closures section at all.
  - The count back already covers any closure the Judicial Branch posts later: "or a day the court is closed or closes at noon", plus the step to watch the announcements.
  - The continuance step attends both days.

  The drafter's lead (recheck in November and December 2027) stays.
- **Continuance (my own test, `tools/contin.py`).** I took every weekday from December 7, 2026 through December 31, 2030 as a closure, at a morning and an afternoon time. I varied:
  - each unposted class (the Thanksgiving Wednesday and Friday; December 24 and 31, 2029 and 2030; November 10, 2028) as open, closing at noon or closed, and posted or not;
  - the Day of Prayer as a legal holiday or not;
  - a noon closing as a full business day for a morning time or not;
  - for a legal holiday, both 24-11-101(2)'s next day (with Sunday, Saturday and closed-day follow-ons) and 24-11-110's next full business day;
  - a further unposted full-day closure on none or any one of the next four weekdays.

  The results:
  - 9,177,984 cases, 0 misses. The statute's day is always a day the course attends, and the first day attended is never later than it.
  - At most 3 days are attended without a second closure: after Tuesday, November 23, 2027, November 24, 26 and 29, as the notes say.
  - The step's wording says this plainly. It names the Day of Prayer as a day to attend (so a reader doesn't skip it as a 24-11-101 holiday), handles a posted noon closing by time of day, and repeats until the matter is heard or reset.
- **Pages, read against every court fact:**
  - The location page gives 51 S. 1st St., P.O. Box 696, Cheyenne Wells 80810; phone 719-767-5649; fax 719-931-0022; Monday-Friday 8:00 a.m.-4:00 p.m.
  - The collections page gives the in-person line as "51 S. 1st St. E", 8 a.m.-4 p.m. with no lunch line (Baca, Kiowa and Prowers have lunch lines); pay-by-phone 767-5649; the courthouse block with P.O. Box 696; the investigator at Suite 100, 336-8314 (fax 336-8349); and the $25 plan fee.
  - Judges and Staff gives Noe in Division A (phone 767-5649), an empty Magistrate heading, Johnson (J) and Davidson (D) at 336-7424, Crow at 336-8946, Palmer (Clerk of Court, Probate Registrar; also under Jury Commissioner) and Chandler at 336-8929.
  - The virtual page gives Courtroom A under Division A with no judge named, code 2598 064 5778; D (Davidson) 2598 395 4440; J (Johnson) 2596 349 6269; dial-in 720-650-7664.
  - The 15th JD - Cheyenne page gives room 2596 576 5704 and Saturday 4:00 p.m. bonds. Cases of Interest and the order view are empty.
  - The announcement has the 15th JD at noon on both December 24 and 31, 2026. The 2027 list matches.
  - The handout gives "51 S. 1st Street, PO Box 696" and Colleen.palmer@. The Sherlocks page gives Chandler for Cheyenne at 336-8929. The 2023 and 2024 lists give "Cheyenne Combined Court", 301 S Main, Suite 300, Lamar, 336-7424.
  - Everything is as the rows and contacts state.
- **The address and phone discrepancies are stated at the right width:**
  - "51 S. 1st St. E" is quoted only as the in-person payment line, beside the two address blocks.
  - The 2024 list's 336-7424 is identified as the district judges' number and not relied on.
  - Mailing to the street address with P.O. Box 696 is the right course (Q4): it is the address on the location page, the collections block and the handout.
- **Remote (Q5):** tying the code to Division A and Courtroom A, not to Judge Noe, matches the page, which names no judge there.
- **Small claims (Q6):** the new examples are right, and the continuance pointer is right: 24-11-110 reaches "any appearance" and 24-11-101(2) any "hearing before any court".
- **Word diffs against the VERIFIED source rows:** only county names, pointers, court facts and the intended Cheyenne sentences changed.
  - The Baca-only sentence "no separate mailing address is published" is gone.
  - Sedgwick's 13-6-501(5) magistrate sentence and the 2020-G assertion step are rightly dropped.
  - No other unit's fact survives in any `rule` or contact: no Springfield, 741 Main, Gibson, Camp, 361-7020, 8:30, 4:30, lunch, Julesburg, Landry, Hockman, 3:00 or 13th JD detail. Every Baca, Kiowa, Prowers or Lamar mention is a correct district fact.
  - Every `crt-`/`co-` pointer resolves (the only non-matches were the words "co-tenant(s)").
- **Exceptions kept:**
  - C.R.S. 13-40-110(1)(a), (d); 13-40-112(1)-(4); 13-40-113(4)(a), (c); 13-40-113.5(1)(a), (b), (e), (2); 13-40-122(1)(a.5); 13-22-311(1), (3), (4); 13-6-407(2)(b); 13-6-411.5(2);
  - the open questions in 30-1-104 and 30-1-105.5;
  - Rule 306(a)(2)'s "any other day"; Rule 312(a)'s "Except as otherwise provided".

  Nothing else says more than its source (but see finding 1).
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
- **Contacts:** all 6 OK. Hours, addresses, phones, emails, codes, how to file and notes match the pages and rows. The district clerk's "mailed, delivered or emailed" matches the handout. There is no sheriff_civil row, rightly.
- **Scripts** on a scratch copy (`ch1/repo/`) with `out/fixed.csv` in place:
  - `check-court-research.py CO`: OK (151 courts, 985 rule rows).
  - `check-court-contacts.py CO`: OK as is (410 rows) and with the 6 proposed contacts appended (416 rows).

## For the rule 80 read (text edited after this check)
This round's four edits (findings 1 and 2), which no checker has read yet:
- the closures `rule` parenthesis and `notes` clause;
- the sc-not-published `quote` (the repeated piece dropped) and `notes`.

## Leads (not fixes for this unit)
- **The VERIFIED Baca and Prowers rows miss the December 2026 noon closings (targeted fix; important).** Their pages were fetched December 5, before the announcement went up (the Baca copies have no closures banner). As a result:
  - `crt-co-baca-clerk-filing`, `crt-co-prowers-clerk-filing` and their contacts give full-day hours on December 24 and 31, 2026;
  - `crt-co-baca-returns-not-published` (and Prowers's returns and small claims rows) count those days as countable. For example, a Thursday, December 31, 2026 return there would show service due by December 24, not December 23. A Friday, January 8 or 15, 2027 small claims trial would show December 24 or 31, not December 23 or 30.
  - Baca's "four to six days" window count changes too: 3 in mid-December 2026 if noon closings count as closed.

  Apply the Cheyenne treatment (posted noon closings for 2026 and the assumed later ones) to those rows, and include it in the Kiowa unit.
- **Possible 2027 and 2028 noon closings on other days.** In 2027 the 15th JD might close at noon on Thursday, December 23 or 30 (the days before the Friday closures), and in 2028 on Friday, December 22 or 29. None is assumed. Recheck when the 2027 announcement is posted (the drafter's recheck lead covers this).
- **Drafter's leads I agree with:** the sheriff (Chrome); the general continuance wording for the Ouray-shape rows; the `crt-co-15jd-which-orders-govern` notes fix; the stale self-help list.

## Files
- Fixed staging copy: `/tmp/claude-1000/s/073765674145/scratchpad/ch1/out/fixed.csv`. It has 4 edits; `last_checked` and `verification_status` are unchanged, and every other byte is unchanged (LF).
- No contact fixes, so there is no `fixed-contacts.csv`.
- Apply script: `/tmp/claude-1000/s/073765674145/scratchpad/ch1/tools/apply-fixes.py` with `tools/edits.json`.
  - Usage: `python3 -I apply-fixes.py edits.json IN.csv OUT.csv`.
  - It refuses, writing nothing, if:
    - an edit's old text isn't found exactly once in the file, or isn't inside the named row and field;
    - a new text holds a double quote or newline;
    - the shape changes or any other field changes.
  - A second run on `fixed.csv` refuses, as it should.
- My tools, in `ch1/tools/`: `cal.py` (calendar), `tally.py` (window, latest, earliest and money tallies, models A and B), `contin.py` (continuance test), `qc.py` and `neg.txt` (quotes, with per-piece source in `out/where.json`), `wd.py` (word diffs), `dates.py` (weekday check).
