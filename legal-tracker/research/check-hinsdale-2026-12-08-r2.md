# Independent check, round 2: Hinsdale County Court and its Small Claims Division (2026-12-09)

Checked: `legal-tracker/research/staging/court-hinsdale.csv` (9 rows, round 1 applied) and `~/court-corpus-build/CO/courts/hinsdale/CONTACTS-PROPOSED.csv` (6 contacts). I did not draft or check these rows before. No Chrome, nothing fetched. I built my own calendar model and quote checker before opening `hinsdale/calc/` (I never opened round 1's scratch).

**Counts: 9 checked. OK 7, MINOR 2, SERIOUS 0. Contacts: 6 checked, 4 OK, 2 MINOR. Not a clean round.** There are 5 findings, all minor. They make 4 edits to `crt-co-hinsdale-closures` `rule` plus a notes line, 1 edit to `crt-co-hinsdale-clerk-filing` `rule` plus a notes line, and 2 contact edits. Every stated date, count and tally in the rows and notes matches my model. All 181 quote pieces are in the official text. Round 1's five edits are in place, and their courses are right. Findings 1 to 3 tighten wording that round 1 added or kept.

| Row | Result |
|---|---|
| crt-co-hinsdale-clerk-filing | MINOR (finding 3) |
| crt-co-hinsdale-closures | MINOR (findings 1-4) |
| crt-co-hinsdale-returns-not-published | OK |
| crt-co-hinsdale-remote | OK |
| crt-co-hinsdale-self-help | OK |
| crt-co-hinsdale-mediation-not-published | OK |
| crt-co-hinsdale-sheriff-service-not-published | OK |
| crt-co-hinsdale-sheriff-writ-not-published | OK |
| crt-co-hinsdale-sc-not-published | OK |
| Contacts: county court clerk | MINOR (finding 3) |
| Contacts: small claims clerk | MINOR (finding 5) |
| Contacts: self_help, courthouse, district clerk, district courthouse | OK |

## Findings

1. **MINOR (clarity), closures (rule), the continuance step's fallback weekday.** The step says to attend "on the next weekday that isn't a legal holiday or a posted closure (if the court turns out to be closed that day too, the next weekday after it; ...". Read literally, "the next weekday after it" can fall on a legal holiday or a posted closure. My model finds 43 such weekdays from December 2026 through 2030 on the other reading. Example: closures on Thursday, January 14 and Friday, January 15, 2027 make the literal next weekday Martin Luther King Jr. Day, January 18. Under 24-11-110 the matter goes to Tuesday, January 19, and the literal course skips from the Monday holiday to February 19. The drafter's test and round 1's both took the fallback to mean the same kind of weekday, so neither could see this. It needs two closures in a row, so it is rare, but the sentence is categorical. This is the same kind of fix as Ouray round 3's.
   - Old (rule): `(if the court turns out to be closed that day too, the next weekday after it;`
   - New: `(if the court turns out to be closed that day too, the next such weekday after it;`
   - With "such", my model has 0 misses (see "Continuance" below).
2. **MINOR, closures (rule), Rule 306(a)'s forward carry on the other reading leaves out weekends.** The row says Rule 306(a) carries a paper due outside the posted hours "on the other reading not at all (or, if that day is a legal holiday or a closure, to the next weekday that isn't one)". A due day outside the posted hours can be a Saturday or Sunday. Rule 306(a)(1) carries those too ("unless it is a Saturday, a Sunday, or a legal holiday"). The course doesn't rely on the carry, so this only states the rule wrong. San Juan's round 2 fixed the same kind of error.
   - Old: `and on the other reading not at all (or, if that day is a legal holiday or a closure, to the next weekday that isn't one)`
   - New: `and on the other reading not at all (or, if that day is a Saturday, Sunday, legal holiday or closure, to the next weekday that isn't one)`
3. **MINOR, closures and clerk (rule), and the county court clerk contact (`how_to_file`): "having opted in to the case well before".** Round 1 added this because the statewide page (`eagle/txt/e-filing-non-attorneys.txt`) says "Once the court accepts your 'Opt In' ... It can take up to 2 business days to get access."
   - Access waits on the court's acceptance. In Hinsdale the clerk's office "is open only on limited days", and no page says when an opt-in is accepted there. So "well before" gives the landlord no measure, and a few days ahead may not be enough.
   - An eviction can't be started in CCE, so the earliest a landlord can opt in is right after filing at the counter. Doing it then costs nothing and is the only safe timing.
   - The same old text appears once in each of the two rows' `rule` fields and once in the contact:
     - Old: `having opted in to the case well before`
     - New: `having opted in to the case as soon as it was filed`
   - Each row's quoted page line stays as it is. The reason goes in the notes (see "Fixed copy").
4. **MINOR (clarity), closures (rule): Rule 377 splits the two readings from their question.** The brief asked whether the row is still followable. Mostly yes, but round 1 put a 60-word parenthetical on Rule 377 between "is for the courts" and the colon that opens "on one reading ...; on the other ...". That separates the two readings from the question they answer. The edit moves Rule 377 after the readings as its own sentence. The wording and quotes don't change.
   - Old: `is for the courts (C.R.C.P. 377 adds that courts 'shall be deemed always open for the purpose of filing any pleading or other proper paper, of issuing and returning process, and the conducting of court business' and that the clerk's office 'shall be open at such hours and on such days as may be provided by law, and by local rule not in conflict with law', which doesn't settle it either): on one reading every day but a third Friday the courthouse is open is such a day; on the other, only legal holidays and posted or announced closures are.`
   - New: `is for the courts: on one reading every day but a third Friday the courthouse is open is such a day; on the other, only legal holidays and posted or announced closures are. C.R.C.P. 377 doesn't settle it either: it says courts 'shall be deemed always open for the purpose of filing any pleading or other proper paper, of issuing and returning process, and the conducting of court business' and that the clerk's office 'shall be open at such hours and on such days as may be provided by law, and by local rule not in conflict with law'.`
   - Rule 377 says what the row says and no more. 377(a) is the "always open" sentence and 377(b) is the clerk's-office sentence (the row leaves out "with the clerk or deputy in attendance", which changes nothing). It names no hours and doesn't define a closed day for 306(a)(2) or 24-11-110, so "doesn't settle it" is right. The row doesn't claim the posted hours are a "local rule".
5. **MINOR, small claims clerk contact (`notes`): "(28 or 35 days before a third-Friday trial)" is stated as if it always holds.** For a Friday, July 16, 2027 trial the count goes back 56 days, to May 21, 2027, because June 18 is closed. The row states this exception; the contact leaves it out, so someone reading only the contact would aim for a closed Friday.
   - Old: `(28 or 35 days before a third-Friday trial)`
   - New: `(28 or 35 days before a third-Friday trial; 56 days before a Friday, July 16, 2027 trial, by Friday, May 21, 2027, since Friday, June 18, 2027 is closed)`

## What I did

- **Read:** `docs/court-research.md`; the log's Hinsdale sections (drafting, round 1 applied), the Ouray and San Juan sections and the National Day of Prayer fix; round 1's report; the Ouray r2/r3 and San Juan r2 reports for the kinds of error found today; and the VERIFIED Ouray rows, diffed sentence by sentence against these rows so I could check every carried and changed part.
- **Sources read directly:**
  - C.R.C.P. 305.5 ((a)(2), (a)(5), (b), (c)(2), (e), Comments [3] and [4]), 306(a) and 377 in `rules/lexis/`.
  - C.R.S. 24-11-101 and 24-11-110 in `crs2026-title-24.txt`.
  - The statewide e-filing page's opt-in lines.
  - The Holidays page's 2027 list and the December 2026 announcement in `hinsdale/txt/`.
- **Quote checker:** my own (`tools/qcheck.py`, `python3 -I`, paths as arguments). It strips HTML with its own regexes, runs `pdftotext -layout` on the PDFs, folds NFKC, quotes and dashes, and tries three variants at line-break hyphens (joined, kept with the hyphen, kept with a space). It searches the union of:
  - every Hinsdale HTML, PDF and `txt/` file (not `calc/`);
  - Eagle's e-filing page;
  - every `rules/lexis/` file;
  - C.R.S. titles 13, 18, 24, 30 and 38 (2026);
  - 36 U.S.C. 119.

  Results:
  - Staging: 181/181 pieces found, and every single-quoted passage of 12 or more characters in a `rule` (55) is in its row's quote.
  - 51 planted near misses, all caught: 4:30 or 2nd-Friday hours, 317 Henson Ave./S. Henson, transposed phone and fax, the payments line's number as 970-944-2227, Pay-by-Phone 642-8350, Fry with HinsdaleClerk@, a transposed Courtroom C code, 3 business days, 2 days or 2 weeks for the opt-in, a 5:00 p.m. or next-business-day 305.5(e), 377(a) "conducting of trials" or "open on business days", 377(b) "in conflict with law" or "by the chief judge", Indigenous Peoples Day or a National Day of Prayer in 306(a)(2), an 8:30 a.m. or "business day" 24-11-110, a Saturday 24-11-101(2), closed days in 13-40-112(4), June 18 as Independence Day or June 19 observed, November 11 as Thanksgiving, Hinsdale in the December 24 list, a 7th JD December 31 line, attorneys-only 305.5(c)(2), five-day 13-40-111 and 112(3), 91-day appearances, 10-day 504(a), five-day clerk mailing, McDonald as Division C on the Judges page or Division A, transposed legal aid numbers, a fee-free tape, the plaintiff's property in 13-6-411.5(2), age 21 in 304(c), virtual without approval, the clerk "open daily", court "every Friday", ten-home mediation exception, Mon-Fri 8-4 collections, starting an eviction in CCE, e-filing with a fee waiver, and the investigator at Gunnison.
  - `fixed.csv`: the same results (181/181, 51/51).
- **Calendar model:** my own (`tools/model.py`, `tools/checks.py`, `tools/literal.py`), written before I opened `calc/`. It covers:
  - the 24-11-101(1) holidays, with (2)'s Sunday-to-Monday rule;
  - Rule 306(a)(2)'s Columbus Day (a counting holiday only; the courts are open);
  - the first Thursday in May, both as a legal holiday for holding court and as an ordinary day;
  - the posted closures (December 25, 2026, January 1, 2027 and the 2027 list, including Friday, June 18, 2027);
  - no December 24 closure for Hinsdale;
  - the stricter reading (A: only open third Fridays are open) and the other reading (B: every weekday that isn't a holiday or closure).
- **Results (all match the rows and notes, and `calc/hinsdale-calendar.out` once I opened it):**
  - **Third Fridays:** 49 from December 18, 2026 through 2030; 48 open (June 18, 2027 closed). None is a holiday, a National Day of Prayer or a Columbus Day.
  - **Eviction window:**
    - Reading A: every return 7 to 14 days after an open third Friday counts back to the issue day, with 0 exceptions.
    - Reading B: the window holds 4, 5 or 6 open weekdays (2, 10 and 36 issue days). The latest return leaves 7 days (6 on December 18, 2026 and December 17, 2027). The earliest leaves only the issue day (3 days on those two).
  - **Count-backs:**
    - January 25, 2027 return → January 15 (A and B).
    - May 13, 2027 return → April 16 (A) and May 5 (B).
    - Money appearance on February 19, 2027 → January 15 (A) and February 5 (B).
    - Money appearance on July 16, 2027 → May 21 (A) and July 2 (B).
  - **Forward:**
    - A paper due January 20, 2027 is filed at the counter by January 15. Rule 306(a) carries it to February 19 on A and doesn't carry it on B.
    - A paper due June 18, 2027 is filed by May 21. It carries to July 16 on A and June 21 on B.
    - The course relies on neither carry. The e-filing route by 11:59 p.m. on the due day is right under 305.5(e) once the landlord has access.
  - **Mailing:** the summons and complaint go out on the Monday after a third-Friday filing, except these six, which go out on the Tuesday: January 15, 2027; February 18 and June 16, 2028; February 16, 2029; January 18 and February 15, 2030. The Monday after a third Friday is never Columbus Day, Cabrini Day, Memorial Day or a National Day of Prayer.
  - **Small claims (15 days before trial, trials on open third Fridays):**
    - Reading A: 28 days (30 trials), 35 days (17) or 56 days (1: July 16, 2027 → May 21, 2027).
    - Reading B: 15 days (43 trials) or 16 days (5: the four May trials and July 19, 2030). For the May 21, 2027 trial that is May 5.
  - **Continuance:** I tested every weekday from December 7, 2026 to December 20, 2030 as the closed day. Each was run on both readings of the hours, with the first Thursday in May both as a legal holiday and as an ordinary day, and in three scenarios: no further closure, the course's weekday also closed, and the next open third Friday also closed. That is 12,660 cases.
    - Against 24-11-110, and 24-11-101(2) for holidays, the edited step ("the next such weekday") has 0 misses. No statutory day is earlier than the course's first day.
    - The literal reading of the current text misses 43 weekdays on reading B (finding 1).
    - The examples check out: January 18 → January 19, then February 19; June 18 → June 21, then July 16; November 25 → November 26, then December 17, 2027. Wednesday, May 5, 2027 → Thursday May 6 and Friday May 7, then May 21. Friday, October 8, 2027 → Monday, October 11, then October 15.
    - **Morning and afternoon:** I ran set times of 9:00 a.m. and 2:00 p.m. Both the statute ("the same time") and the course ("the original time") keep the set time, so the days are the same for both. Whether a third Friday's 8:30 a.m.-1:30 p.m. is a "full business day" for a 2:00 p.m. matter is a lead (below); the course attends at the original time either way.
- **Other checks:**
  - **Other units' facts:** I grepped every `rule` and `citation` for Ouray, Gunnison and other units' facts (Thomasson, P.O. Box 643, Monday to Thursday, Divisions F and G, 642-8350, 8:00 a.m., 4:30, San Juan, Silverton, Zeerip, every Friday, 2007-02 and others). Only the named phrases the log allows remain.
  - **Diff against the VERIFIED Ouray rows:** what changed is the Hinsdale facts and the third-Friday course, and the carried text is right for Hinsdale.
  - **Asking the clerk:** no row sends the landlord to ask the clerk questions. The contacts are for filing, paying (the court's own "please call first"), self-help, interpreters and reconnecting.
  - **Guards:** `check-court-research.py CO` passes with `fixed.csv` in a scratch copy of the tree (151 courts, 940 rule rows). `check-court-contacts.py CO` passes with the 6 fixed contacts appended there. Both `fixed.csv` and `fixed-contacts.csv` round-trip byte for byte through the CSV writer, and each old text occurs exactly once in its field.

## The points the brief asked about

- **The continuance step naming the first Thursday in May and Columbus Day:** right on both readings and both views of the Day of Prayer, given finding 1's "such".
  - Columbus Day is rightly an open Monday for this step and a holiday only in Rule 306 counts.
  - The Thursday sub-clause (attend that Thursday and the next weekday) covers a Wednesday closure on either view. The Friday after a first Thursday in May (May 2-8) is never a third Friday, a holiday or a posted closure.
- **"Having opted in to the case well before" and "can take up to 2 business days":** the quote is right and in the text. The timing word is changed in finding 3.
- **C.R.C.P. 377 beside the two readings:** it says what the row says, no wider. It is moved for readability in finding 4.
- **The E-System notes:** 305.5(a)(2) and (a)(5) define the E-System by the Supreme Court-authorized provider. Comment [4] (commentary, as the notes say) names "Colorado Courts E-Filing". 305.5(b) and (c)(2) reach county court cases and pro se parties. The notes agree with the rules.
- **"On the day the summons issues where you can" (sheriff service):** right, and consistent with the returns row's course and the closures row's reading A.
- **The closures row, read as a whole:** still followable once finding 4 restores the question-then-readings order. Every new parenthetical's antecedent is clear, except the one finding 1 fixes.
- **Doubts:** each doubt is put to the courts with a safe course: the two readings, the Day of Prayer, 24-11-101(2) against 24-11-110, the fee-waiver line, and the sheriff fee readings. No doubt is guessed.

## Leads (not findings)

- `crt-co-hinsdale-returns-not-published`'s Day of Prayer clause says "on the next day the court is open at that time". For an afternoon set time on reading A, no posted hours cover 2:00 p.m. The pointer "as the continuance step in crt-co-hinsdale-closures applies it" settles the days, so I left it. If the row is ever touched, "on the days the continuance step in crt-co-hinsdale-closures gives" would read more cleanly.
- Whether a third Friday's 8:30 a.m.-1:30 p.m. is a "full business day" under 24-11-110 (round 1's lead) stands. The course is safe either way.
- The returns row's "e-file it where you may" for the return of service relies on the clerk row's opt-in step through its pointer. After finding 3 that step says to opt in when filing, so no edit is needed.
- `crt-co-hinsdale-returns-not-published` names 36 U.S.C. 119 in its rule text but not in its `citation`, as the VERIFIED Ouray row does. The rule 80 read at merge can quote it in the notes, as Ouray's do.
- The county court clerk contact's `source_url`/`source_file` doesn't list the statewide e-filing page its `how_to_file` now quotes. Ouray's VERIFIED clerk contact is the same. That is a statewide tidy-up, not a Hinsdale fix.
- Friday, November 10, 2028 (Veterans Day falls on a Saturday): no posted closure yet, and it isn't a third Friday. This is round 1's lead.

## Fixed copy

- **Files:**
  - `/tmp/claude-1000/s/247620952700/scratchpad/hinsdale-r2/fixed.csv` (LF, SHA-256 b7f8dd82...).
  - `/tmp/claude-1000/s/247620952700/scratchpad/hinsdale-r2/fixed-contacts.csv` (SHA-256 3d6221e6...).
  - Both are written by `tools/apply.py`, which has every edit's exact old and new text.
- **Notes lines:** two short lines are added before each row's "Drafted 2026-12-08; no independent check yet." ending, which still occurs once in each:
  - closures: the reasons for findings 1-4, including the 43-case count;
  - clerk: the opt-in timing.
- `last_checked` and `verification_status` are left for Claude Code.
