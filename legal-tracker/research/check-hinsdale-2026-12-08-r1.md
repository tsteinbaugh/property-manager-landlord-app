# Independent check, round 1: Hinsdale County Court and its Small Claims Division (2026-12-08)

Checked: `legal-tracker/research/staging/court-hinsdale.csv` (9 rows) and `~/court-corpus-build/CO/courts/hinsdale/CONTACTS-PROPOSED.csv` (6 contacts). I did not draft these rows. No Chrome, nothing fetched. I built my own calendar model before opening `hinsdale/calc/` or any of the drafter's scripts.

**Counts: 9 checked. OK 6, MINOR 3, SERIOUS 0. Contacts: 6 checked, 5 OK, 1 MINOR. Not a clean round:** 5 findings, all minor. They make 6 edits to `crt-co-hinsdale-closures` (3 in `rule`, plus `quote`, `citation` and `notes`), 2 to `crt-co-hinsdale-clerk-filing` (`rule`, `quote`) and 1 to `crt-co-hinsdale-sheriff-service-not-published` (`rule`), plus 1 contact edit. Every stated date, count and tally is right, and my model matches all of them. The quotes are all in the official text.

| Row | Result |
|---|---|
| crt-co-hinsdale-clerk-filing | MINOR (finding 2) |
| crt-co-hinsdale-closures | MINOR (findings 1-4) |
| crt-co-hinsdale-returns-not-published | OK |
| crt-co-hinsdale-remote | OK |
| crt-co-hinsdale-self-help | OK |
| crt-co-hinsdale-mediation-not-published | OK |
| crt-co-hinsdale-sheriff-service-not-published | MINOR (finding 5, clarity) |
| crt-co-hinsdale-sheriff-writ-not-published | OK |
| crt-co-hinsdale-sc-not-published | OK |

## Findings

1. **MINOR, closures (rule and notes), the continuance step around the National Day of Prayer and Columbus Day.** The step sends the landlord to "the next weekday that isn't a legal holiday or a posted closure". Two cases fall outside it:
   - **The National Day of Prayer.** The returns row calls this day a legal holiday under 24-11-101(1) ("which may include the first Thursday in May"). Whether it is one for holding court is for the courts. On the reading that it is, a matter whose Wednesday is closed (weather, say) stands continued to the Friday, not the Thursday (24-11-110: the next *full business day*). A reader who treats the Thursday as open attends Thursday and then goes on to the next third Friday, so misses the Friday. A reader who treats it as a holiday attends Friday and misses the Thursday on the other reading. That makes 4 cases through 2030, for example a closure on Wednesday, May 5, 2027 continued to Friday, May 7.
   - **Columbus Day.** A reader who counts Rule 306(a)(2)'s Columbus Day as a "legal holiday" (as the count-back clauses do) would skip the Monday a Friday closure continues to. The courts are open that day and 24-11-101 doesn't list it. That makes 4 cases, for example Friday, October 8, 2027 continued to Monday, October 11.

   The drafter's 6,372-case test took the first Thursday in May as a full business day in both the statute and the course (the course's weekday is `openB`, which leaves out `HOL` and `POSTED` only), so it couldn't see the first case. The edit names both days in the step. My model of the edited course, run on every weekday from December 7, 2026 to December 19, 2030, under both readings of the hours and both readings of the first Thursday in May, has 0 misses. The other three continuance examples are right (January 18, 2027 → January 19, then February 19; June 18 → June 21, then July 16; November 25 → November 26, then December 17).
2. **MINOR, closures and clerk (rule and quote), plus the clerk contact: relying on e-filing on the due day.** The new forward step lets a later paper be e-filed "by 11:59 p.m. on the day it is due". The statewide page (`eagle/txt/e-filing-non-attorneys.txt`) says an existing case is reached only after an "Opt-In", and "Once the court accepts your 'Opt In' ... It can take up to 2 business days to get access." A landlord who first tries on the due day can't file. The edit adds "having opted in to the case well before" and quotes that line, in both rows and the contact.
3. **MINOR (notes only), closures: why E-Filing for Non-Attorneys is 305.5's "E-System".** The rule text defines the E-System as the system "approved by the Colorado Supreme Court" through the "Court-authorized E-System provider" (305.5(a)(2), (5)). It doesn't name the provider. The 2017 Comment [4] in the saved Lexis copy names "Colorado Courts E-Filing", and the statewide page is "Colorado Courts E-Filing for Non-Attorneys" (CCE), so the link holds. The edit records that in the notes and says it is commentary, not rule text. Reach: 305.5(b) ("all cases filed in county court as the service becomes available") and (c)(2) (pro se parties may register "Where the system and necessary equipment are in place") cover county court civil and eviction cases and self-represented parties. The statewide page limits non-attorneys to domestic relations and eviction cases, never to start one, and not with a fee waiver. The row says all of this, so 305.5(e) is a sound basis for the e-filing route.
4. **MINOR, closures (rule, quote, citation): C.R.C.P. 377 is left out of the "two readings" question.** The question is whether a weekday outside the posted hours is a day "the court is closed". Rule 377(a), in the same chapter (`rules/lexis/crcp-377.txt`), says courts "shall be deemed always open for the purpose of filing any pleading or other proper paper, of issuing and returning process, and the conducting of court business". Rule 377(b) says the clerk's office "shall be open at such hours and on such days as may be provided by law, and by local rule not in conflict with law". This bears directly on that question (305.5's Comment [3] cites it too). It leans toward the second reading for filing, but it doesn't settle 306(a)(2) or 24-11-110. No court row cites it yet. The edit quotes it beside the readings as not settling them. The course doesn't change, because it relies on neither reading.
5. **MINOR (clarity), sheriff service (rule).** The row says to serve "starting the day the summons issues". On the stricter reading in the closures and returns rows, the issue day is the deadline for any return 7 to 14 days later, so "starting" reads looser than the course it points to. The edit says "on the day the summons issues where you can" and gives the reason.

## What I did

- **Read:** `docs/court-research.md`; the log's Hinsdale drafting section (its 7 questions), the Ouray and San Juan sections and the National Day of Prayer fix; the Ouray r1-r3 and San Juan r1-r2 reports; and the VERIFIED `crt-co-ouray-closures` and `crt-co-ouray-returns-not-published` rows, to compare what was carried over and changed.
- **Quote checker:** my own (`scratchpad/hinsdale-r1/tools/qcheck.py`, `python3 -I`, paths as arguments). It strips HTML with its own regexes, runs `pdftotext` on the PDFs, folds NFKC, quotes and dashes, and checks two variants for hyphens at line breaks (joined and kept). It reads the union of every Hinsdale HTML, PDF and `txt/` file, Eagle's e-filing page, every `rules/lexis/` file, C.R.S. titles 13, 18, 24, 30 and 38 (2026), and 36 U.S.C. 119.
  - Staging: 177/177 pieces found.
  - Single-quoted passages in each `rule`: every one is in its row's quote.
  - 42 planted near misses of my own (2nd Friday or 4:30 hours, 8:00 a.m., 317 Henson Ave., transposed courthouse phone and fax, the payments line's number as 970-944-2227, Pay-by-Phone 642-8350, 317 S. Henson, Fry with HinsdaleClerk@, McDonald with "Division C" on the Judges page, a transposed Courtroom C code, "open only on Fridays", Hinsdale in the December 24 list, June 19 or Independence Day for June 18, 2027, 305.5(e) at 5:00 p.m. or "next business day", attorneys-only 305.5(c)(2), a civil e-filing type, e-filing with a fee waiver, starting an eviction in CCE, Indigenous Peoples' Day, closed days in 13-40-112(4), an 8:30 a.m. 24-11-110 continuance, a Saturday 24-11-101(2), 91-day appearances, 5-day 304(b)(2), a 21-day 13-40-111, 10-day 13-40-112(3), approval-only e-filed answers, an answer due the day before the return, District Judge in 2008-06, Division A McDonald, virtual without approval, a transposed legal aid number, Monday-Friday hours on the Hinsdale payments line, cash by mail, age 21 in 304(c), a fee-free tape, 12:00 a.m. online payments): all 42 caught.
  - `fixed.csv`: 181/181 pieces (the 4 new pieces included), 42/42 negatives, no rule passage missing from its quote.
- **Calendar model:** my own (`scratchpad/hinsdale-r1/tools/model.py`), written before I opened `calc/`. It covers the 24-11-101(1) holidays with (2)'s Sunday rule; Rule 306(a)(2)'s Columbus Day and the first Thursday in May as count-back holidays; the posted closures (December 25, 2026, January 1, 2027 and the 2027 list, including Friday, June 18, 2027); no December 24 closure; and both readings of the days outside the posted hours. Results:
  - 49 third Fridays from December 18, 2026 to 2030, 48 open (June 18, 2027 closed). No third Friday is a holiday or NDP.
  - On the first reading, every 7-14-day return after an open third Friday counts back to the issue day (0 exceptions).
  - On the other reading, 4-6 open weekdays in the window (6: 36, 5: 10, 4: 2). The latest return leaves 7 days (6 on December 18, 2026 and December 17, 2027); the earliest leaves only the issue day (3 days on the same 2).
  - Mailing: the Monday after a third-Friday filing, except the Tuesday after January 15, 2027, February 18 and June 16, 2028, February 16, 2029, and January 18 and February 15, 2030 (6, as the notes say).
  - Examples: January 25, 2027 → January 15 (both readings); May 13, 2027 → May 5 (other reading; April 16 on the first); February 19, 2027 money → January 15 (first) or February 5 (other); July 16, 2027 → May 21 (first); forward January 20, 2027 → January 15 and June 18, 2027 → May 21.
  - Small claims on open third Fridays: 28 days (30), 35 (17) or 56 (1, July 16, 2027) on the first reading; 15 days (43) or 16 (5: the four May trials and July 19, 2030) on the other. May 21, 2027 → May 5.
  - Continuance: see finding 1.
  - All of this matches the rows, the notes and, once I opened it, `calc/hinsdale-calendar.out`.
- **Other checks:**
  - Facts read in `txt/`: the Judges and Staff page (McDonald under County Court Judge, no division; the "Division 3" there is Yoder's; Fry for Gunnison and Hinsdale with GunnisonClerk@ and 970-642-8300; the coordinator and the facilitator); the collections page ("317 N. Henson", "Hours vary -- please call first to 970-944-2777", Pay-by-Phone 970-642-8300, the clerk's window, the payment types, no cash by mail, the mailing list's "317 Henson St." with no P.O. box); 2026-03 (Division C McDonald; B↔C reassignment); 2008-06 (0.057); the Pro Bono sheet; the virtual page (Courtroom C 2598 346 5232); the order index (2 Hinsdale-titled orders).
  - I grepped every `rule` and `citation` for Ouray, Gunnison and other units' facts. Only the named phrases the log allows remain.
  - `check-court-research.py CO` passes with `fixed.csv` in place (scratch copy of the tree: 151 courts, 940 rows). `check-court-contacts.py CO` passes with the 6 fixed contacts appended (scratch copy).

## The points the brief asked about

- **The stricter-reading eviction course** (file early in posted hours, serve the same day): workable in a one-day-a-month court, and no wider than the sources. It follows from 306(a)(1)-(2), 13-40-112(3) and the posted hours alone. The fallback ("at least 7 days before the return counted on the other reading, since whether that is on time is for the courts", then an alias summons) is the right safe course.
- **"A return the court sets on a day outside the hours is kept as set":** right. The court that sets a return on a day evidently means to sit that day. Under 24-11-110 a matter is continued only when the office "is closed", and if it turns out to be closed, the continuance step (as edited) covers both readings. Attending as set is never the unsafe choice.
- **The shared Gunnison clerk:** no row or contact says Hinsdale papers can be filed in Gunnison. The clerk row's notes say so explicitly.
- **The two phone numbers and "317 N. Henson":** stated as the pages show them, with the difference noted. "Please call first" is attributed to the Collections page ("the Collections page asks you to call 970-944-2777 first"), so it is the court's own instruction, not the row's.
- **Judge McDonald's division:** right everywhere. There is no division on the Judges and Staff page or the virtual page; he is Division C in 2026-03 Attachment A, and Attachment B reassigns between B and C.
- **No Ouray or Gunnison fact left behind:** none found.
- **No row sends the landlord to ask the clerk:** the only contacts are for filing, paying (the court's own "call first"), self-help, interpreters and reconnecting.

## Answers to the drafter's questions

1. The two readings are stated at the right width, now with Rule 377 beside them (finding 4). Following the stricter one when counting back, with the other's date as a fallback "for the courts", is right. Keeping a court-set return "as set" is right under 24-11-110 (see above).
2. The continuance step meets 24-11-110 and 24-11-101(2) on both readings for every weekday except the National Day of Prayer and Columbus Day cases (finding 1, fixed). The January 18, June 18 and Thanksgiving 2027 examples are right.
3. 305.5(e) is right to rely on. CCE is the E-System (finding 3), but only once the landlord has opted in (finding 2). The forward examples and Rule 306(a)'s carry under both readings are right, and the course relies on neither.
4. The course and the return-of-service routes are right. E-filing the return needs the opt-in too, but the 7-14-day window leaves time. "An attorney who issues the summons chooses the return" is at the right width (303.1(b); 13-40-111(1)).
5. All the count-back and mailing examples are right (see the model).
6. The small claims figures (28/35/56; 15/16) and the July 16, 2027 and May 21, 2027 examples are right.
7. The shared clerk, "317 N. Henson", the two numbers, "please call first" and the street address for mail are stated right.

## Leads (not findings)

- Friday, November 10, 2028 (Veterans Day falls on Saturday, November 11) has no posted closure yet. It isn't a third Friday and no example touches it. When the 2028 list is posted, add it if listed.
- Whether a third Friday's 8:30 a.m.-1:30 p.m. is a "full business day" under 24-11-110 isn't raised by any row. The course attends the third Friday at the original time either way.
- Ouray's and the other VERIFIED rows' e-filing steps don't mention the opt-in time either. They don't rely on e-filing on the due day, so no fix is needed there. For the statewide look: say "opt in early" wherever a row leans on 305.5(e).

## Fixed copy

`/tmp/claude-1000/s/247620952700/scratchpad/hinsdale-r1/fixed.csv` (LF, written by `tools/apply.py`, which checks that the CSV round-trips byte for byte and that each old text occurs once in its field) and `fixed-contacts.csv` there (the clerk contact's `how_to_file` only). Every edit's exact old and new text is in `tools/apply.py`. Notes keep their single "Drafted 2026-12-08; no independent check yet." ending.
