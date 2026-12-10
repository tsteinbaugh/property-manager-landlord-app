# Independent check, round 2: San Miguel County Court and its Small Claims Division (2026-12-09)

Checked: `legal-tracker/research/staging/court-san-miguel.csv` (9 rows, round 1 applied; LF; SHA-256 7b6a8d7f717eb625b58ed4d09a8f6d2929495cfd025597d972089682514405bc) and `~/court-corpus-build/CO/courts/san-miguel/CONTACTS-PROPOSED.csv` (6 contacts; SHA-256 8be196a865acb800baf4a2ad8214148e7a482cf1456453dea23178ad008b1cfb, the same bytes as round 1's fixed contacts). I didn't draft these rows or check them before. I used no Chrome and fetched nothing. I built my own quote checker and calendar model in `/tmp/claude-1000/s/073765674145/scratchpad/r2/tools/` before opening `san-miguel/calc/`; I never opened round 1's scratch or the drafter's tools.

**Counts:** 9 rows checked: 7 OK, 2 MINOR, 0 SERIOUS. 6 contacts checked: 5 OK, 1 MINOR. 3 findings, all minor. **This round isn't clean.** All 7 of round 1's edits are in place and right. Every stated date, count and tally matches my model, and no stated date changes.

| Row | Result |
|---|---|
| crt-co-san-miguel-clerk-filing | OK |
| crt-co-san-miguel-closures | OK |
| crt-co-san-miguel-returns-not-published | MINOR (findings 1, 2) |
| crt-co-san-miguel-remote | OK |
| crt-co-san-miguel-self-help | OK |
| crt-co-san-miguel-mediation-not-published | OK |
| crt-co-san-miguel-sheriff-service-not-published | OK |
| crt-co-san-miguel-sheriff-writ-not-published | OK |
| crt-co-san-miguel-sc-not-published | MINOR (finding 1) |
| Contacts: Small Claims Division clerk | MINOR (finding 3) |
| Contacts: county court clerk, self_help, courthouse, district clerk, district courthouse | OK |

## Findings

1. **MINOR, returns-not-published (`rule`) and sc-not-published (`rule`): a return, hearing or trial set on the first Thursday in May, and not heard, is sent to "the next day the court is open at that time".**
   - **Problem:** that is the statewide wording (`co-rule-306-a-time-computation`). In Ouray it means Monday, because the building is closed on Fridays. In San Miguel the courthouse is closed to the public on Fridays, but the court may hold "a scheduled court appearance on a Friday", so a landlord can't tell whether the Friday counts.
   - **Why the Friday matters:** on the reading that the day is a legal holiday, 24-11-101(2) continues the matter to "the next succeeding day at the same time and place". That is the Friday, since it isn't a Sunday. Only if a Friday is a closed office does 24-11-110 carry it on to the Monday, and that is for the courts. A landlord who skips the Friday may miss the day the matter stands on.
   - **The drafter's own course:** the closures row's continuance step already does this for a return continued to that Thursday: "be there at the original time, and if the matter isn't heard that day, go on the same way to the Friday and then the Monday". So the National Day of Prayer handling is followed, except here. It's rare: it needs a return set on that Thursday that isn't heard, and no closure is posted for the day. So I rate it minor. (The day-of-prayer round 1 rated a missing "be there at the set time" serious; that part is in place here.)
   - Old (returns `rule`): `but if a return or hearing is set on it, be there at the set time, and if it isn't heard that day, also at the same time on the next day the court is open at that time; co-rule-306-a-time-computation)`
   - New: `but if a return or hearing is set on it, be there at the set time, and if it isn't heard that day, also at the same time on the Friday, as the location page asks for a Friday appearance, and then on the Monday, as crt-co-san-miguel-closures describes; co-rule-306-a-time-computation)`
   - Old (sc `rule`): `(if it sets the trial on a Friday, do as crt-co-san-miguel-closures describes for a Friday appearance).`
   - New: `(if it sets the trial on a Friday, do as crt-co-san-miguel-closures describes for a Friday appearance; if on the first Thursday in May, be there at the set time, and if it isn't heard that day, also at the same time on the Friday and then the Monday, as crt-co-san-miguel-closures describes).`
   - **The Monday:** the Monday after a first Thursday in May is never a legal holiday or a posted closure (2027-2030 checked), so no "or the Tuesday" is needed.
   - **Notes lines** (insert before `Drafted 2026-12-09; no independent check yet.`):
     - returns: `Round 2 check (check-san-miguel-2026-12-09-r2.md): a return or hearing set on the first Thursday in May and not heard is attended on the Friday and then the Monday, as the closures row's continuance step already does for a return continued to that Thursday (on the reading that the day is a legal holiday, 24-11-101(2) continues the matter to 'the next succeeding day at the same time and place', and whether a Friday is a closed office for 24-11-110 is for the courts); the filing step also names an unposted December 24 (a 7-day return from Monday, December 24, 2029 or Tuesday, December 24, 2030 counts back past the assumed closure to Thursday, December 20, 2029 or Monday, December 23, 2030, before the filing). ` (this one line covers findings 1 and 2)
     - sc: `Round 2 check (check-san-miguel-2026-12-09-r2.md): a trial set on the first Thursday in May and not heard is attended on the Friday and then the Monday, as in the returns and closures rows. `

2. **MINOR, returns-not-published (`rule`): the filing step should name an unposted December 24 too.** This is the same kind of gap as round 1's finding 3.
   - **Problem:** the course counts December 24 as closed when counting back in 2029 and 2030 (no closures posted yet). Suppose a landlord files a new eviction on Monday, December 24, 2029 or Tuesday, December 24, 2030, with the court open that day. If the clerk sets a return 7 days later, the course puts the service deadline before the filing:
     - return Monday, December 31, 2029: count back past Monday, December 24 to Thursday, December 20, 2029 (4 days before the filing);
     - return Tuesday, December 31, 2030: count back to Monday, December 23, 2030 (1 day before the filing).
   - **What the rows say now:** the clerk-filing row's "never on ... another day the court is closed, such as Thursday, December 24, 2026" doesn't reach an unposted December 24. The drafter's tally already leaves both days out of the 808 filing days; the rows just don't tell the landlord.
   - Old (returns `rule`): `file a new eviction on a day other than Columbus Day, the second Monday in October, when the courts are open, or the first Thursday in May (counted as a holiday when counting back, above), since a return set 7 days later would leave no day that counts for service;`
   - New: `file a new eviction on a day other than Columbus Day, the second Monday in October, when the courts are open, the first Thursday in May (counted as a holiday when counting back, above), or a December 24 in a year whose closures aren't posted (counted as closed when counting back, crt-co-san-miguel-closures), since a return set 7 days later would leave no day that counts for service;`
   - **Notes:** covered by finding 1's returns line.

3. **MINOR, Small Claims Division clerk contact (`notes`): "(a Monday trial: serve by the Thursday 18 days before)" is stated as if it always holds.**
   - **Problem:** it doesn't always hold. For a Monday, January 11, 2027 trial the Thursday 18 days before is the December 24, 2026 closure, so service is due by Wednesday, December 23, 2026 (19 days). The row gives this exception; the contact leaves it out.
   - **How often:** 12 of the 186 Monday trials in my model are 19 days.
   - **Precedent:** Hinsdale round 2's finding 5 fixed the same kind of contact line. The merged Ouray contact reads the same (lead below).
   - Old: `a 15-day service count back passes over every Friday (a Monday trial: serve by the Thursday 18 days before)`
   - New: `a 15-day service count back passes over every Friday (a Monday trial: serve by the Thursday 18 days before, or earlier if that Thursday is a holiday or closure: for a Monday, January 11, 2027 trial, by Wednesday, December 23, 2026)`

## Round 1's edits (each in place and right)

1. **Closures, the two Friday appearance steps:**
   - The court-set Friday step now reads "follow what the court tells you, and otherwise be at the courthouse at the set time".
   - The continuance step reads "(contact the San Miguel Combined Courts at 970.369.3310) and, unless the court tells you otherwise, be at the courthouse at the original time".
   - Both are right on either reading of a Friday.
2. **Closures, the December 24 clause:** it now reads "if a day this step sends you to is a December 24 ...", with the 2029 case and Wednesday, December 26, 2029. My model attends 24-11-110's or 24-11-101(2)'s day in every case (see below).
3. **Returns, the filing step and notes:** the filing step names the first Thursday in May, and the notes line explains it. Right: on all 4 such filing days my model gives -1 days for a 7-day return.
4. **Clerk-filing:** "the pages don't say which controls, so the course doesn't rely on filing at the counter on a Friday". Right.
5. **Self-help:**
   - "for filing steps, and the clerk's office brochures on court functions" matches the page's "Informative brochures are provided for the public on subject matters related to court functions at the clerk's office."
   - The access step ("the county page says only that a wheelchair lift is installed at the rear door") no longer implies the lift reaches the second floor.
6. **County court clerk contact:** lists the statewide e-filing page. `courts/douglas/e-filing-non-attorneys.html` contains "can't E-File if you have received a fee waiver".
7. **District court clerk contact:** names Hinsdale.

Round 1's notes lines are in the clerk-filing, closures, returns and self-help notes.

## The National Day of Prayer handling (decision log, 2026-12-08)

The rows follow the 2026-12-08 decision (`co-rule-306-a-time-computation`), except for finding 1.
- **Counted back as a legal holiday:**
  - closures, the count-back clause;
  - returns, the legal-holiday list and the filing step;
  - sc, the 15-day count;
  - the tallies (for example a Thursday, May 13, 2027 return → Wednesday, May 5).
- **Not chosen for a date the landlord fills in:** returns.
- **Never relied on going forward:** the forward step never extends a deadline on the strength of a holiday.
- **Attended when something is set on it:** the closures row's continuance step attends it, then the Friday and the Monday. A return set on it directly is finding 1.
- **36 U.S.C. 119:** cited in the returns row and named, not quoted, as its notes say.

## Dates, counts and tallies (my model; every one matches the rows and notes)

- **My model** (`cal.py`):
  - **Legal holidays:** 24-11-101(1), with (2)'s Sunday-to-Monday rule (read in `crs2026-title-24.txt`).
  - **Posted closures:** December 24 and 25, 2026; January 1, 2027; the 2027 list (`san-miguel/txt/holidays.txt`).
  - **For counting back:** every Friday, Rule 306(a)(2)'s Columbus Day, the first Thursday in May and the assumed December 24, 2029 and 2030 are also treated as closed.
- **Count-backs:**
  - Eviction returns:
    - January 25, 2027 → January 14;
    - October 18, 2027 → October 7;
    - December 31, 2026 → December 23, 2026;
    - December 31, 2029 → December 20, 2029;
    - December 31, 2030 → December 23, 2030.
  - Money appearance: January 7, 2027 → December 23, 2026.
  - Small claims:
    - January 11, 2027 → December 23, 2026;
    - January 8, 2030 → December 20, 2029;
    - October 26, 2027 → October 7, 2027;
    - January 9, 2030 → December 20, 2029.
- **Window tallies** (filing days Monday to Thursday, December 7, 2026 through 2030, open, assumed closures out):
  - 808 filing days; 4 Columbus Days and 4 first Thursdays in May among them.
  - Open days in the 7-to-14-day window: 3 on 11, 4 on 185, 5 on 612. No open Tuesday on 15.
  - Latest open day: 7 days on 726, 6 on 27, 5 on 2 (Wednesday, December 11 and 18, 2030), 3 on 51 (all Mondays), 2 on 2 (Tuesday, December 11 and 18, 2029).
  - Earliest open day: 0 on 760; -4 on the 4 Columbus Days; -1 on the 4 first Thursdays in May.
  - The latest-day figures count the first Thursday in May as an open day. With it left out, as the course's "don't choose it" asks, they are 722/31; the notes don't claim otherwise.
- **Small claims, 15 days counted back:**
  - Monday trials: 18 (174) or 19 (12).
  - Tuesday trials: 15 (178) or 19 (30).
  - Wednesday trials: 15 (206), 16 (2: July 19, 2028; January 16, 2030) or 20 (1: January 9, 2030).
  - Thursday trials: 15 (204) or 16 (1: July 19, 2029).
- **Continuance step** (`cont.py`):
  - **The test:** every weekday from December 7, 2026 through 2030 (1,062) taken as the closed day. Each ran with a Friday read as a closed office or ordinary, the first Thursday in May as a legal holiday or not, and the assumed December 24 closures happening or not: 8,496 cases. Time of day doesn't change the result.
  - **The statute:** 24-11-101(2) for a legal holiday (the next day, or the next business day after a Sunday), then 24-11-110 for a Saturday or closed office, so the matter goes to the first business day after the closed day.
  - **Result:** 0 misses. The course's first day is never later than the statute's day, and the statute's day is always among the days the course attends.
  - **Days attended:** 1 day after 843 closed weekdays, 2 after 214, 3 after 5 (the four Wednesdays before a first Thursday in May, and Thursday, December 20, 2029). This matches the notes.
  - **The drafted step before round 1's edit:** read literally, it misses only December 20, 2029, as round 1 found.
  - **Examples:**
    - December 24, 2026 → December 28;
    - Thanksgiving 2027 → November 26, then November 29;
    - January 18, 2027 → January 19;
    - May 5, 2027 → May 6, 7, 10;
    - December 23, 2030 → December 24, then December 26;
    - January 14, 2027 → January 15, then January 19;
    - December 30, 2027 → January 3, 2028.
- **Forward and mailing:**
  - Papers due December 24 or 25, 2026 → December 23. Thanksgiving or Friday, November 26, 2027 → November 24. Friday, June 18, 2027 → June 17.
  - A filing on December 23, 2026 is mailed by December 24; one on December 31, 2026 by January 4, 2027.
- **The drafter's output:** after my model was built I opened `san-miguel/calc/san-miguel-calendar.out`. It agrees with every figure above. Its continuance count is 16,992 because it also splits by time of day.

## The other points checked

- **Hours:** the rows and contacts state the county page's Monday-to-Friday hours and "Operating as normal." beside the location page's dated Monday-to-Thursday public hours, without saying which controls.
  - The course files at the counter Monday to Thursday only, and never relies on a Friday going forward. That's right: planning on Monday to Thursday never makes a filing late.
  - The "please contact the San Miguel Combined Courts at 970.369.3310" line is passed on only for a scheduled Friday appearance. No row sends the landlord to ask the clerk anything else.
- **Rule 306(a)(2) and 24-11-110:** both readings of a Friday are stated at the right width. Rule 306(a)(2) is quoted with its Columbus Day and "any other day except Saturday or Sunday when the court is closed". 24-11-110 is quoted with "next succeeding full business day ... at the same time and place". Both were read in the saved text.
- **Facts against the saved pages:**
  - **Clerk's office:**
    - **Address:** 305 W. Colorado Ave., P.O. Box 919, Telluride 81435.
    - **Phones and email:** 970-369-3310; fax 970-728-6216; SanMiguelClerk@.
    - **Staff:** Bryan Yug as "Clerk of Court, Probate Registrar"; Jury Commissioner Tiffany Hall; Court Executive Leslie German.
    - **Building:** the second floor, and "a wheelchair lift at the rear door".
    - **Trial court personnel:** "a part-time County Court Judge"; the Tuesday interpreter sentence; the forms and brochures sentences.
    - **Parking:** the paragraph ("paid parking on Colorado Avenue (Main Street)"; "read the street signage").
    - **Online payments:** 5:00 a.m. to 2:00 a.m.
  - **Judges, rooms and help:**
    - **County judge:** Morgan, Division G, on the Judges and Staff page, the virtual page (Courtroom G, 2593 279 8685) and 2026-03's Attachment A. The Magistrate heading on the Judges and Staff page is empty.
    - **Virtual page:** Courtrooms 3, 4 and 5 show no codes, and Magistrate Newman (MD1) is listed under the "San Miguel County Courthouse" headings, as the remote row says.
    - **Coordinator and facilitator:** Gastineau (07SRLC@, 970-252-4312) and Silverberg.
    - **Legal aid:** the Pro Bono sheet's 970.385.7378 and 970.249.7202.
  - **Collections and orders:**
    - **Collections page:** "305 West Colorado", Monday to Friday 8:30 to 5, "Pay-by Phone: 970-369-3000"; the investigator at 970-252-4355 or 970-399-2022; "(Cash not accepted by mail.)".
    - **2026-03:** "Dated and Effective this 15th day of July, 2026"; Attachment B reassigns Division G to F.
    - **2008-06:** "AMENDED AND EFFECTIVE July 15, 2026".
    - **2023-04:** its FED return sentences.
    - **Fax and e-filing orders:** AO 97-2 (1997-02, amended May 4, 2011), 2008-05 and 2010-04 are on the listing.
  - **Sheriff:** no saved San Miguel page mentions the sheriff (I searched every HTML and txt file).
- **Contacts' source fields:** every fact in each contact is in a file its `source_file` lists, or in a file the row it points to cites.
  - The courthouse and district contacts state the December 24, 2026 closure in `hours` without listing `closures-christmas-new-year.html`. The VERIFIED Ouray contacts do the same, so I left it (lead).
  - The self_help contact lists `media-11998.pdf` in `source_file` but not its URL, also as in Ouray.
- **One subject per row; no research notes in landlord-facing fields:** both hold. Process notes are only in `notes`.
- **Other units' facts:** a word diff of every `rule` against its VERIFIED Ouray parent shows only San Miguel's facts, the Friday wording, the pointers and round 1's edits. No `crt-co-ouray-` pointer remains.

## What I did

- **Read:**
  - `docs/court-research.md`; round 1's report; `check-hinsdale-2026-12-08-r2.md` (format, and its finding 5).
  - The decision log's San Miguel sections (drafting; round 1 applied) and the National Day of Prayer fix; `co-rule-306-a-time-computation`.
  - All 9 rows and 6 contacts in full; the merged Ouray and Hinsdale contacts for comparison.
- **Sources:**
  - All 32 SHA-256 values in `SOURCES.txt` match.
  - The 9 files said to be byte-identical to Ouray's are.
  - `txt/cjo-index.tsv` (176 lines) is byte-identical to Ouray's, Hinsdale's and Gunnison's.
  - Statutes from `~/local-corpus-build/CO/_state/statutes/crs2026-title-{13,18,24,30,38}.txt`; rules from `~/court-corpus-build/CO/rules/lexis/`; 36 U.S.C. 119 from `~/court-corpus-build/US/uscode-36-119/`.
- **Quote checker** (`qcheck.py` and `run_q.py`, `python3 -I`, paths as arguments):
  - **How it reads:** its own regex HTML stripping, `pdftotext -layout` for the PDFs. It folds NFKC, curly quotes and dashes and whitespace, and tries line-break hyphens joined and kept.
  - **What it searched:** every San Miguel HTML, PDF and `txt/` file, both saved copies of the statewide e-filing page, every `rules/lexis/` file, C.R.S. titles 13, 18, 24, 30 and 38, and 36 U.S.C. 119.
  - **Result:** 177/177 quote pieces found, and 71/71 single-quoted passages in `rule` fields. Of the passages in `notes` and `citation`, the only ones not in the corpus are the row's own wording or other units' known quotes: 2016-05's "contact the Clerk of Court" is in `montrose/txt/media-19113.txt`, and Ouray's sheriff line is in `ouray/txt/ouray-county.txt`. All 22 quoted passages in the contacts were found, and the fixed copy's new passages too.
  - **Planted near misses (`neg.py`):** 23, all caught. They include Monday-Friday public hours, a 2021 start, Monday closures, P.O. Box 991, Pay-by Phone 970-369-3310, Ouray's investigator number, Monday-Thursday county hours, a full-time judge, Thursday court days, an elevator, a first-floor clerk, a transposed Courtroom G code and fax, "a different time" in 24-11-110, Indigenous Peoples Day in Rule 306(a)(2), five days in 13-40-111, e-filing with a fee waiver, "twice per location" and "three hours" in (gg), December 24 as Christmas in 24-11-101, the second trial date in Rule 511(b), and a fee-free tape in 13-6-410.
- **Calendar model:** `cal.py`, `tally.py` and `cont.py`, written before I opened `calc/`.
- **Guards:** I ran them in a scratch copy of the tree, with `fixed.csv` as the staging file and the fixed contacts appended. `check-court-research.py CO`: OK (151 courts, 949 rule rows). `check-court-contacts.py CO`: OK (393 rows).
- **Round trip:** both files round-trip byte for byte through the csv module (LF). Each old text above occurs once in its field, and the drafting tail occurs once in each notes field.

## Passages edited (for Claude Code's rule 80 reads)

- **`crt-co-san-miguel-returns-not-published` `rule`:**
  - The National Day of Prayer parenthetical (finding 1): read it against C.R.S. 24-11-101(1)-(2), 24-11-110 and the location page's Additional Info.
  - The filing step (finding 2): read it against C.R.S. 13-40-111(1), C.R.C.P. 306(a) and the closures row's assumed December 24 clause.
  - Plus `notes`.
- **`crt-co-san-miguel-sc-not-published` `rule`:** the trial-day pointer (finding 1); the same reads. Plus `notes`.
- **Contacts:** the Small Claims Division clerk's `notes` (finding 3).

## Leads (not findings)

- **The merged Ouray Small Claims Division contact** reads "(a Monday trial: serve by the Thursday 18 days before)", the same as finding 3. A targeted fix.
- **Mailing after a Wednesday filing before the first Thursday in May** (statewide, every closures row). The mailing step says to mail "by the next weekday that isn't a legal holiday". The returns rows say the legal holidays "may include" that Thursday. The statewide row says "never rely on it to extend a deadline of your own (file or mail by that day)", but no unit row points to that for the mailing. A landlord who files on a Wednesday and reads the Thursday as a holiday might mail on Friday. This belongs in the statewide look, not this unit.
- **Courthouse and district contacts:** their `hours` give the December 24, 2026 closure without the announcement in `source_file`, here as in the VERIFIED Ouray contacts.
- **The county page's Important Links list a "2026 On-Call Judge List" (media/16221).** It isn't saved here, as in earlier 7th JD units. By its title it is about criminal on-call duty.
- **Round 1's leads stand:**
  - the Ouray returns row's filing step (no first Thursday in May);
  - 7th JD order 2020-05;
  - an unposted December 24 as a return date the landlord fills in;
  - the San Miguel County Sheriff (Chrome);
  - recheck the Friday arrangement and 970-369-3000.

## Fixed copy

- `/tmp/claude-1000/s/073765674145/scratchpad/r2/fixed.csv` (LF, SHA-256 082f7924fb4c20f1e2e9e165dcac9c617eea920d37123d5cf922b32c76c91cf1).
- `/tmp/claude-1000/s/073765674145/scratchpad/r2/fixed-contacts.csv` (LF, SHA-256 c2ab8464e93aa08059e47f93a7d9ccbbab3a67446c227fbcb3282a6a7fff2b69).
- Both are written by `/tmp/claude-1000/s/073765674145/scratchpad/r2/tools/apply.py`, which holds every edit's exact old and new text and asserts each occurs once. `last_checked` and `verification_status` are left for Claude Code.
