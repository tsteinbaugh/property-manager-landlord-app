# Independent check, round 1: San Miguel County Court and its Small Claims Division (2026-12-09)

Checked: `legal-tracker/research/staging/court-san-miguel.csv` (9 rows, LF; SHA-256 4d6e91b59dab515f...) and `~/court-corpus-build/CO/courts/san-miguel/CONTACTS-PROPOSED.csv` (6 contacts; 957b4e5048579696...). I didn't draft these rows and hadn't seen them before. I didn't use Chrome and fetched nothing. I built my own quote checker and calendar model in `/tmp/claude-1000/s/247620952700/scratchpad/san-miguel-r1/` before opening `san-miguel/calc/` or the drafter's calendar tool.

**Counts:** 9 rows checked: 5 OK, 4 MINOR, 0 SERIOUS. 6 contacts checked: 4 OK, 2 MINOR. 7 findings, all minor. This round isn't clean. Every stated date, count and tally matches my model, and no stated date changes.

| Row | Result |
|---|---|
| crt-co-san-miguel-clerk-filing | MINOR (finding 4) |
| crt-co-san-miguel-closures | MINOR (findings 1, 2) |
| crt-co-san-miguel-returns-not-published | MINOR (finding 3) |
| crt-co-san-miguel-remote | OK |
| crt-co-san-miguel-self-help | MINOR (finding 5) |
| crt-co-san-miguel-mediation-not-published | OK |
| crt-co-san-miguel-sheriff-service-not-published | OK |
| crt-co-san-miguel-sheriff-writ-not-published | OK |
| crt-co-san-miguel-sc-not-published | OK |
| Contacts: San Miguel County Court clerk | MINOR (finding 6) |
| Contacts: 7th JD district court clerk (San Miguel) | MINOR (finding 7) |
| Contacts: self_help, courthouse, small claims clerk, district courthouse | OK |

## Findings

1. **MINOR (closest to serious), closures (`rule`): neither Friday appearance step tells the landlord to be at the courthouse at the time.**
   - **Problem:** both Friday steps send the landlord to "do as the location page asks". What the page asks is only "please contact the San Miguel Combined Courts at 970.369.3310 during normal business hours". The court-set Friday step adds "follow what the court tells you". The continuance step adds only "at the original time".
   - **Why it matters:** on the reading that a Friday is an ordinary business day, 24-11-110 continues a return from a closed Thursday to that Friday "at the same time and place". A landlord who only phones, and gets no answer or no instruction, isn't told to appear. The Day of Prayer round 1 called a missing "be there at the set time" serious. Here the continuance step does say "at the original time", and the call is the court's own instruction, so I rate it minor.
   - **Fix:** keep the contact instruction, and add "be at the courthouse" unless the court says otherwise.
   - Old: `do as the location page asks for 'a scheduled court appearance on a Friday' (contact the San Miguel Combined Courts at 970.369.3310 during its business hours), and follow what the court tells you, and if the matter isn't heard or reset that Friday,`
   - New: `do as the location page asks for 'a scheduled court appearance on a Friday' (contact the San Miguel Combined Courts at 970.369.3310 during its business hours), follow what the court tells you, and otherwise be at the courthouse at the set time; if the matter isn't heard or reset that Friday,`
   - Old: `do as the location page asks for a Friday appearance, at the original time, and if the matter isn't heard or reset that day,`
   - New: `do as the location page asks for a Friday appearance (contact the San Miguel Combined Courts at 970.369.3310) and, unless the court tells you otherwise, be at the courthouse at the original time; if the matter isn't heard or reset that day,`
   - **Passed on as the court's own instruction:** the "please contact" line is still used only for a scheduled Friday appearance. No row sends the landlord to ask the clerk anything else.

2. **MINOR, closures (`rule`): the unposted December 24 clause doesn't reach a December 24 the Friday step leads to.**
   - **The case:** an unexpected closure on Thursday, December 20, 2029. The course goes to Friday, December 21, then "the Monday", which is Monday, December 24, 2029. That day's closure isn't posted.
   - **Problem:** the December 24 clause applies only if "that next weekday" (the first day the step gives) is a December 24. Here December 24 is the second day, so the clause doesn't apply. If the court is closed that Monday, the text attends nothing further. The statutory day on the stricter reading is Wednesday, December 26, 2029. Re-applying the step's opening clause gets there, but the text doesn't say so.
   - **Test:** my literal model of the drafted step misses that day in 6 of 25,488 cases, all of them December 20, 2029. With the edit, 0 misses.
   - **The drafter's intent:** the drafter's own test (notes: "three after 5 ... or Thursday, December 20, 2029") already attends December 26. Ouray's example (Monday, December 24, 2029 after a Thursday, December 20 closure) was replaced here by the 2030 one, because the Friday now comes first.
   - Old: `if that next weekday is a December 24 in a year whose closures aren't posted (as Tuesday, December 24, 2030, after a closure on Monday, December 23, 2030), be at the courthouse that day at the original time, and if the court is closed or the matter isn't heard or reset, also on the next weekday the court is open (Thursday, December 26, 2030);`
   - New: `if a day this step sends you to is a December 24 in a year whose closures aren't posted (as Tuesday, December 24, 2030, after a closure on Monday, December 23, 2030, or Monday, December 24, 2029, the Monday after the Friday that follows a closure on Thursday, December 20, 2029), be at the courthouse that day at the original time, and if the court is closed or the matter isn't heard or reset, also on the next weekday the court is open (Thursday, December 26, 2030; Wednesday, December 26, 2029);`
   - **Notes line** (findings 1-2), inserted before `Drafted 2026-12-09; no independent check yet.`: see `fixed.csv`.

3. **MINOR, returns-not-published (`rule`, `notes`): the Columbus Day filing step should name the first Thursday in May too.**
   - **Problem:** the course counts the first Thursday in May as a holiday when counting back. So an eviction filed on that Thursday, with the return 7 days later, has its service deadline counted back to the Wednesday before the filing. That's the Columbus Day problem exactly: my window count gives "-1 days" on all 4 such filing days.
   - **What the notes say:** "the National Day of Prayer insertion covers it". It doesn't. The insertion governs counting and returns set on that day; it says nothing about filing on it.
   - **Same wording in Ouray:** the VERIFIED Ouray row has the same wording (lead below).
   - Old: `file a new eviction on a day other than Columbus Day, the second Monday in October, when the courts are open, since a return set 7 days later would leave no day that counts for service;`
   - New: `file a new eviction on a day other than Columbus Day, the second Monday in October, when the courts are open, or the first Thursday in May (counted as a holiday when counting back, above), since a return set 7 days later would leave no day that counts for service;`
   - Old (notes): `(hence the Columbus Day step; a first Thursday in May is a filing day the court is open, and the National Day of Prayer insertion covers it)`
   - New (notes): `(hence the filing step for Columbus Day and the first Thursday in May; a first Thursday in May is a filing day the court is open, but counted back as a holiday a 7-day return from it puts the service deadline on the Wednesday before the filing)`
   - **Notes line** inserted before the drafting tail.

4. **MINOR, clerk-filing (`rule`, `notes`): the hours conflict is settled in one clause.**
   - **Problem:** the row quotes both pages, then concludes "so nothing can be filed at the counter on a Friday". That states the location page as controlling. The closures row says it more carefully ("while the location page says so").
   - **The choice itself is right:** preferring the dated location page is the cautious course, and it loses nothing. Monday to Thursday leaves ample counter days, and no step needs a Friday counter.
   - Old: `'the San Miguel Courthouse is closed to the public on Fridays.', so nothing can be filed at the counter on a Friday (crt-co-san-miguel-closures).`
   - New: `'the San Miguel Courthouse is closed to the public on Fridays.'; the pages don't say which controls, so the course doesn't rely on filing at the counter on a Friday (crt-co-san-miguel-closures).`
   - **Notes line** inserted before the drafting tail.

5. **MINOR, self-help (`rule`, `notes`): the access step implies the lift reaches the second floor, and the brochures are widened.**
   - **The lift:** "needs the lift or another accommodation to reach the second floor" reads as though the lift reaches the second floor. The page says only "The courthouse has installed a wheelchair lift at the rear door". The row's own notes say no page says where it goes.
   - **The brochures:** "the clerk's office brochures for filing steps" is wider than the page, which says "Informative brochures are provided for the public on subject matters related to court functions".
   - Old: `use the Judicial Branch's forms (online) and the clerk's office brochures for filing steps;`
   - New: `use the Judicial Branch's forms (online) for filing steps, and the clerk's office brochures on court functions;`
   - Old: `if you, a tenant or a witness needs the lift or another accommodation to reach the second floor, ask through`
   - New: `if you, a tenant or a witness needs an accommodation to reach the second-floor clerk's office or courtrooms (the county page says only that a wheelchair lift is installed at the rear door), ask through`
   - **Notes line** inserted before the drafting tail.

6. **MINOR, contact San Miguel County Court clerk (`source_url`, `source_file`).**
   - **Problem:** `how_to_file` relies on the statewide E-Filing for Non-Attorneys page ("not with a fee waiver, per the statewide page"), but the page isn't listed as a source. This is Hinsdale round 3's finding 3. The merged Hinsdale clerk contact lists it.
   - **Fix:** append ` ; https://www.coloradojudicial.gov/e-filing-non-attorneys` to `source_url`, and ` ; courts/douglas/e-filing-non-attorneys.html` to `source_file`. That file contains "can't E-File if you have received a fee waiver".

7. **MINOR, contact 7th JD district court clerk (`notes`).**
   - **Problem:** the contact says "the Montrose, Delta, Gunnison and Ouray locations' rows were added in those units". The Hinsdale unit added the district's Hinsdale clerk and courthouse too; they're merged in `court-contacts-CO.csv`.
   - Old: `the Montrose, Delta, Gunnison and Ouray locations' rows were added in those units.`
   - New: `the Montrose, Delta, Gunnison, Ouray and Hinsdale locations' rows were added in those units.`

## The points the brief named

- **Monday-Thursday vs Monday-Friday:**
  - **The pages:** the county page says "Courthouse Hours: Monday-Friday: 8:30 a.m. - 5:00 p.m." and "Operating as normal.". The location page's Location Hours are also Monday to Friday, but its Additional Info says "Beginning February 1, 2022, the Clerk's office is open to the public Monday through Thursday ..." and "the San Miguel Courthouse is closed to the public on Fridays." All of this is in the saved files.
  - **Preferring the dated, specific location page:** right. The risk runs one way only: planning Monday to Thursday never makes a filing late.
  - **Stating the conflict:** the closures row and the contacts state it without saying which controls. The clerk-filing row did say (finding 4).
  - **Orders:** no order on the listing is titled for the arrangement. The 2020-05 title is a lead below.
- **The Friday appearance course and the "please contact" line:**
  - **Quoted and passed on correctly:** the line is quoted as the court's own instruction, and given only for a scheduled Friday appearance. The remote row's reconnect number and the collections number are labeled for their own purposes.
  - **No other asks:** no row sends the landlord to ask the clerk anything else. The 2016-05 "contact the Clerk of Court" line isn't turned into a step.
  - **What was missing:** the appearance itself (finding 1).
- **Not relying on C.R.C.P. 305.5(e):** safe on every reading.
  - Each forward step files at the counter by the last day before the due date that the clerk's office is open to the public. Under any reading, that day is on or before the due date: a Friday read as ordinary, read as closed, or a holiday.
  - E-filing and mail stay optional routes. The mailed-complaint step says "early enough to arrive before any deadline".
  - Forward examples, all matching:
    - A paper due December 24 or 25, 2026 → December 23.
    - Due Thanksgiving or Friday, November 26, 2027 → November 24.
    - Due Friday, June 18, 2027 → June 17.
- **The Tuesday interpreter line:**
  - Every row quotes it as the interpreter sentence it is. The county page says "A Spanish interpreter is also retained by the Courts to assist in official Court proceedings on regular County Court days (Tuesdays)". No row reads it as the return day.
  - The returns course keeps the clerk-issued summons.
  - My count: an open Tuesday falls in the 7-to-14-day window on all but 15 filing days, matching the notes.
- **The Collections page:**
  - **Quoted as on the page:** "305 West Colorado", "Monday - Friday: 8:30 a.m. - 5 p.m." and "Pay-by Phone: 970-369-3000" are quoted exactly. They're stated as differences from the courthouse pages, with nothing called a conflict.
  - **Use:** the course uses Monday to Thursday for in-person payment, and gives 970-369-3000 only for paying by phone, as labeled. Right.
  - **Investigator phones:** the investigator's 970-252-4355 / 970-399-2022 match (Ouray's are different, 970-399-2051, and weren't carried over).
- **Wheelchair lift / second floor:** the second-floor sentence and the lift sentence are quoted exactly. The step overreached slightly (finding 5).
- **Names, no wider than the orders:**
  - **Judges and staff:** Morgan is County Court Judge, Division G, on the Judges and Staff page, the virtual page (Courtroom G, 2593 279 8685) and 2026-03's Attachment A. The Magistrate heading is empty. Bryan Yug is "Clerk of Court, Probate Registrar". Jury Commissioner Tiffany Hall, Court Executive Leslie German, coordinator Trudy Gastineau (970-252-4312) and facilitator Traci Silverberg all match.
  - **Orders:** 2026-03 is "Dated and Effective this 15th day of July, 2026", with a Division G recusal going to Division F, as stated. 2008-06 is "AMENDED AND EFFECTIVE July 15, 2026", and its county court sentence is quoted word for word. "Small claims included" (small claims row) is an inference the VERIFIED Ouray row also carries; I left it.
  - **Courtrooms 3, 4 and 5:** the virtual page shows no codes for them (a diff against Ouray's copy confirms it). They aren't relied on.
- **Other units' facts:** I grepped every `rule` and `citation` for Ouray, Hinsdale, Gunnison and other units' facts. The only hits are the allowed ones: the Delta investigator office, the announcement's county list and Delta's noon close, the legal aid program's "San Miguel and Ouray Counties", and 2026-03's "Division F". No `crt-co-ouray-` pointer remains.
- **Doubts:** each goes to the courts with a safe course, kept from the VERIFIED Ouray rows: the two readings of a Friday, the Day of Prayer, 24-11-101(2) against 24-11-110, the 2027 Friday closures for the mailing, the fee-waiver line against 13-40-113.5(1)(b), and the sheriff fee and lien questions.

## Dates, counts and tallies (my model; every one matches the row)

- **Count-backs:**
  - Eviction returns: January 25, 2027 → January 14; October 18, 2027 → October 7; December 31, 2026 → December 23, 2026; December 31, 2029 → December 20, 2029; December 31, 2030 → December 23, 2030.
  - Money appearance: January 7, 2027 → December 23, 2026.
- **Mailing:**
  - A filing on December 23, 2026 is mailed by December 24; one on December 31, 2026 by January 4, 2027.
  - The 2027 Friday mailing sentence follows from 13-40-112(4) and 24-11-101(2).
- **Window counts:** 808 filing days (Monday to Thursday, open, with the assumed December 24, 2029 and 2030 closures out), 4 Columbus Days and 4 first Thursdays in May among them.
  - Open days in the 7-to-14-day window: 3 on 11, 4 on 185, 5 on 612.
  - No open Tuesday: 15.
  - Latest return: 7 days on 726, 6 on 27, 5 on 2, 3 on 51 (all Mondays), 2 on 2 (Tuesday, December 11 and 18, 2029).
  - Earliest return: 0 days on 760; -4 on the 4 Columbus Days; -1 on the 4 first Thursdays in May (finding 3).
  - Without the assumed closures I get 810 days and 730/28 (Ouray's published figures differ only by the first Thursday in May).
- **Small claims, 15 days counted back with every Friday closed:**
  - Monday trials: 18 days (174), or 19 (12).
  - Tuesday trials: 15 days (178), or 19 (30).
  - Wednesday trials: 15 days (206), 16 (2: July 19, 2028; January 16, 2030), or 20 (1: January 9, 2030).
  - Thursday trials: 15 days (204), or 16 (1: July 19, 2029).
  - Examples: January 11, 2027 → December 23, 2026; January 8, 2030 → December 20, 2029; October 26, 2027 → October 7, 2027; January 9, 2030 → December 20, 2029.
- **Continuance step:**
  - **Test:** every weekday from December 7, 2026 through 2030 taken as the closed day, at 9:00 a.m. and 1:30 p.m. Each case ran with a Friday read as closed or as ordinary, the first Thursday in May as a legal holiday or not (and, if one, as a closed office or not), and the assumed December 24 closures happening or not. That makes 25,488 cases.
  - **Statute model:** 24-11-101(2) for a legal holiday (a Sunday goes to the next business day; a Saturday or closed office then goes on under 24-11-110), and 24-11-110 otherwise.
  - **Result:** 0 misses with finding 2's edit. As drafted, the text literally misses 6 cases, all December 20, 2029. One day is attended after 843 closed weekdays, two after 214, and three after 5, as the notes say.
  - **Examples:**
    - December 24, 2026 → December 28.
    - Thanksgiving 2027 → Friday, November 26, then Monday, November 29.
    - January 18, 2027 → January 19.
    - Wednesday, May 5, 2027 → May 6, May 7, May 10.
    - December 23, 2030 → December 24, then December 26.
    - Also: Thursday, January 14, 2027 → Friday, January 15, then Tuesday, January 19; Thursday, December 30, 2027 → Monday, January 3, 2028 (the Friday is a posted closure).
  - **Columbus Day:** rightly an open day for 24-11-110. Cabrini Day, which 24-11-101(1) names, is the closed October Monday.
- **The drafter's output:** after my model was built I opened `san-miguel/calc/san-miguel-calendar.out`. It agrees with every figure above.

## What I did

- **Read:** `docs/court-research.md`; the log's Ouray sections, the National Day of Prayer fix, the Hinsdale sections (drafting, rounds 1-3, merge) and San Miguel's drafting section; `check-hinsdale-2026-12-08-r3.md`; and the San Juan and Ouray round summaries in the log. I also read all 9 rows and 6 contacts in full, and diffed each row's `rule` and `citation` word by word against its VERIFIED Ouray parent.
- **Sources:** all 32 SHA-256 values in `SOURCES.txt` match. The 9 files said to be byte-identical to Ouray's copies are, and `txt/cjo-index.tsv` is identical to Ouray's.
- **Quote checker** (`qcheck.py`, `python3 -I`, paths as arguments):
  - **How it reads:** its own regex HTML stripping. It folds NFKC, quotes, dashes and whitespace, and tries line-break hyphens both joined and kept.
  - **Searched:** every San Miguel HTML and `txt/` file, Eagle's e-filing text, every `rules/lexis/` file, and C.R.S. titles 13, 18, 24, 30 and 38 (2026).
  - **Result:** 177/177 pieces found, in the staging file and in `fixed.csv` alike. One flag, from the regex that checks single-quoted `rule` passages against the row's own quote, came from an apostrophe; I checked that passage by hand, and it is fine.
  - **Planted near misses (`negatives.txt`), 44, all caught.** They include: Monday-Friday public hours; a 2021 start; Monday closures; a transposed 970.369.3301; Monday-Thursday county hours; P.O. Box 991; a transposed fax; Pay-by Phone 970-369-3310; Monday-Thursday payment hours; Ouray's investigator number; a full-time judge; Thursday court days; forms "obtained free"; an elevator; a first-floor clerk; a transposed Courtroom G code; Morgan in Division F; Division G to A; Yug as Jury Commissioner; a transposed or Telluride legal aid office; a transposed coordinator phone; a noon 7th JD closure; June 18 as Independence Day; "a different time" in 24-11-110; Indigenous Peoples Day or the third Monday in Rule 306(a)(2); closed days in 13-40-112(4); five days in 13-40-111; a paper-only 2023-04; a June date on 2026-03; virtual appearance without approval; ten rental homes; "a defense"; $45, 45 days, $300; the plaintiff's property in 13-6-411.5(2); ten days in Rule 504(a); a fee-free tape; e-filing with a fee waiver; Thanksgiving on November 26, 2027; 12:00 a.m. online payments; and a sheriff Quick Link.
- **Calendar model:** `cal.py` (holidays, closures, count-back), `tally.py`, `sc.py` and `cont.py`. `cont2.py` is the edited step.
- **Guards** (in a scratch copy of the tree, with `fixed.csv` as the staging file and the fixed contacts appended): `check-court-research.py CO` OK (151 courts, 949 rule rows); `check-court-contacts.py CO` OK.
- **Round trip:** both fixed files round-trip byte for byte (LF). Each old text occurred once in its field, and the drafting tail still appears once in each row.

## Passages edited (for Claude Code's rule 80 reads)

- **`crt-co-san-miguel-closures` `rule`:** the court-set Friday step and the continuance Friday step (finding 1); read them against C.R.S. 24-11-110 and the location page's Additional Info. Also the unposted December 24 clause (finding 2); read it against 24-11-110 and 24-11-101(2). Plus `notes`.
- **`crt-co-san-miguel-returns-not-published` `rule` and `notes`:** the filing step adds the first Thursday in May (finding 3). Read it against C.R.C.P. 306(a)(1), C.R.S. 13-40-111(1) and `co-rule-306-a-time-computation`.
- **`crt-co-san-miguel-clerk-filing` `rule` and `notes`:** the Friday counter sentence (finding 4).
- **`crt-co-san-miguel-self-help` `rule` and `notes`:** the forms and brochures step, and the access step (finding 5). Read them against the county page's General Information.
- **Contacts:**
  - San Miguel County Court clerk, `source_url` and `source_file` (finding 6).
  - 7th JD district court clerk, `notes` (finding 7).

## Leads (not findings)

- **The VERIFIED Ouray returns row has finding 3's gap.** Its Columbus Day filing step doesn't name the first Thursday in May, though Ouray counts that day as a holiday going back. Other merged rows using the same step may too. This is a targeted fix, for the statewide look.
- **7th JD order 2020-05, "Court Closures to the Public" (March 24, 2020), is on the listing.** It wasn't fetched in this or earlier 7th JD units, which read 2022-02 (COVID measures ended February 28, 2022). The row's "no order on the San Miguel County listing addresses it" rests on titles. That order predates the February 1, 2022 arrangement, so this is unlikely to matter.
- **A return date a landlord fills in on an unposted December 24.** The returns row's "choose the latest Monday to Thursday ... that the court is open" doesn't say to avoid such a day, though the count-back treats it as closed. Ouray's and Hinsdale's VERIFIED rows read the same.
- **Earlier leads stand:** the San Miguel County Sheriff (Chrome); "later unit" in `crt-co-7jd-which-orders-govern`; rechecking the location page's Friday arrangement and the 970-369-3000 Pay-by Phone number.

## Fixed copy

- `/tmp/claude-1000/s/247620952700/scratchpad/san-miguel-r1/fixed.csv` (LF, SHA-256 993daf6704dda57e...).
- `/tmp/claude-1000/s/247620952700/scratchpad/san-miguel-r1/fixed-contacts.csv` (SHA-256 8be196a865acb800...).
- Both are written by `apply.py`, which holds every edit's exact old and new text. `last_checked` and `verification_status` are left for Claude Code.
