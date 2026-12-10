# [Court research] Closure steps: independent check, round 1 (2026-12-10)

Checker's report on the drafter's targeted fix (`fix-closure-steps-2026-12-10.md`; 31 edits to 13 VERIFIED Colorado rows in `/tmp/claude-1000/s/073765674145/scratchpad/cs0/tools/edits-cs.json`). Nothing in the live files is changed. The revised edits are in `/tmp/claude-1000/s/073765674145/scratchpad/cs1/tools/edits-cs-r1.json`: 44 edits to the same 13 rows, every `old` matching the live text once.

**Result: 0 serious, 4 minor.** The new steps are right. On every reading I tried, each changed row attends the day the statute sets, and every date the edits state is right. The four minor findings are wording (Denver, Morgan), quote and citation fields that don't carry what the new steps quote or rest on, and a Park returns clause that stops one day short of the general step it now points to. Recommendation: apply the revised edits; a round 2 is needed only for the rule 80 reads below, which are short, so I'd close with those reads rather than another round.

## What was read
- **Statutes, read whole** in `~/local-corpus-build/CO/_state/statutes/crs2026-title-24.txt`:
  - **C.R.S. 24-11-110:** a filing, appearance or return due "on any day when the public office concerned is closed, or on a Saturday" "shall neither be abated nor defaulted, but the same shall stand continued to the next succeeding full business day at such public office at the same time and place". It reaches a public office "of the state" or "of any political subdivision".
  - **24-11-101(1):** the list (Cabrini day, the first Monday in October, is on it; Columbus Day isn't) and "any day appointed or recommended by the governor ... or the president ... as a day of fasting or prayer or thanksgiving", treated "for the holding of courts" as a Sunday.
  - **24-11-101(2):** a Sunday holiday is kept on the Monday; a return or adjourned day on such a day "shall stand continued to the next succeeding day at the same time and place, unless the next day is Sunday", then to "the next succeeding secular or business day". **(3)** is about executive agencies only.
  - The new text states all of this correctly. A Saturday the (2) continuance lands on goes on under 24-11-110, as the text says.
- **The 13 rows**, rule and notes in full, before and after the edits, as a landlord reads them; the quote and citation fields of the nine rows whose rule gained a step or paraphrase.
- **The models:** `crt-co-phillips-closures` (rule and notes, whole); the two earlier check reports (`check-continuance-step-2026-12-10-r1.md`, `-r2.md`) and the decision-log section "Targeted fix: the continuance step after a closure (2026-12-10)".
- **The saved court pages** (my own HTML-to-text reader):
  - **Logan:** county and location pages. Courthouse 8:00 a.m. to noon and 1:00 to 4:00 p.m.; closures from noon on November 25, November 27 and December 24.
  - **Kit Carson:** county page (Veterans Day, Thanksgiving, Christmas; noon closings November 25 and December 24; November 27 by phone only; civil returns "the second Tuesday of the month at 1:30 P.M."); location page (the stale county-fair closure, July 25 and 26, no year).
  - **Morgan:** county page ("The Clerk's Office is closed daily from noon until 1:00 pm"; "Friday, December 11, Clerk's Office from 12:00 p.m. - 4:00 p.m."; December 24 from noon; December 25; January 1, 2027); location page ("Monday, Wednesday, Thursday and Friday: 8:00 a.m. - 4:00 p.m. Tuesday: 8:30 a.m. - 4:00 p.m.").
  - **Montezuma:** county page (8:00 a.m. to 4:30 p.m.; closed December 24-25, 2026 and January 1, 2027) and location page.
  - **Chaffee:** county and location pages ("will be closed: November 27, 2026 December 24, 2026"; clerk's office 7:30 a.m. to 4:30 p.m., lunch 12:00 to 12:30; County Civil Monday at 10:00 a.m.).
  - **Park:** county and location pages (Monday to Friday 8:00 a.m. to 4:30 p.m.; closed November 27 and December 24, 2026; County Court Thursday at 10:00 a.m.).
  - **Gunnison:** county and location pages (clerk's office Monday to Friday 8:00 a.m. to 4:30 p.m.; County Civil Tuesday at 4:00 p.m.).
  - **Custer:** county and location pages (courthouse hours Monday, Tuesday and Thursday; "Clerk's Office will be closed Wednesdays"; faxing "on Wednesday or Friday"; closed November 27 and December 24, 2026).
  - **Rio Blanco:** the Rangely location page ("Tuesday - Wednesday 8:00 a.m. - 12:00 p.m. and 1:00 p.m. - 5:00 p.m. Thursday 8:00 a.m. - 12:00 p.m."; nothing for Monday or Friday).
  - **The Judicial Branch:** the December 2026 announcement (13th JD closes at noon December 24; 7th, 11th and 22nd JDs closed all day December 24; no December 31, 2026 closure for any of these; Denver's only entries are its Probate Court and Juvenile Probation, not Denver County Court) and the 2027 list (closures on Friday, June 18, December 24 and December 31, 2027; Cabrini Day, October 4, 2027; Independence Day observed Monday, July 5, 2027).
  - **Denver:** `contact.html` (the 2026 "Holiday Schedule & Court Closures" list, with "Frances Cabrini Day (Judges Only) October 5th, 2026"; civil clerk's office "Monday – Friday: 8:00AM – 4:00PM"); `court.html`, `civil.html`, `data.html`, `public.html` (no closure or continuance procedure); the local rules: only Rule 22 (continuances in municipal ordinance infraction cases) and Rule 7.5 ("continuing jurisdiction" on probation) match. The drafter's account is right.

## How the step was tested
I wrote my own calendar (`cs1/tools/mycal.py`) and simulator (`cs1/tools/mysim.py`) before opening the drafter's code, and didn't reuse it.
- **Days and times:** every weekday from December 10, 2026 through December 31, 2030 is taken as a day the court turns out to be closed (a legal holiday under the reading, or a closure), at 8:00 a.m., 9:30 or 10:00 a.m., 1:30 p.m. and 4:00 p.m. at every court (wider than the dockets, so Gunnison's 4:00 p.m. and Morgan's and Denver's 8:00 a.m. are covered everywhere).
- **Readings, each either way:** the National Day of Prayer a legal holiday; Columbus Day a legal holiday; a noon closing a full business day for a morning time (never for a time at noon or later); a day that 24-11-101(2) reaches that is open at the time but not a full business day holds the matter or passes it on; a legal holiday met on the way under 24-11-110 is skipped (reading A) or takes 24-11-101(2)'s next day (reading B).
- **Court readings:** Custer's Wednesdays and Fridays open or closed; Morgan's Tuesday before 8:30 a.m. a full business day or not, and the December 11, 2026 Clerk's Office afternoon a court closure or not.
- **Posted closures** (the step skips these at that time): the 13th JD's December 24, 2026 noon closing; the 7th, 11th and 22nd JDs' all-day December 24, 2026; the 2027 Friday closures for the state courts. Denver: none (its 2026 list is past apart from Christmas, and the Judicial Branch's lists aren't Denver's).
- **Unposted days,** each within 24 days of the closed day tried five ways (open; noon closing posted; noon closing found on the day; closure posted; closure found on the day): the Wednesday before and the Friday after Thanksgiving; December 24 and 31 on a weekday, 2026's included; a Friday before a Saturday holiday not already posted (Friday, November 10, 2028). For Denver also the week of César Chávez Day (every weekday of the week holding March 31, as a possible observed day), Indigenous Peoples' Day, and the Judicial Branch's 2027 Fridays as unposted.
- **Further closures:** none, or one found on the day on any of the next six weekdays; for closed days in May, November and December, also two.
- **The statute's day:** for a legal holiday, 24-11-101(2)'s next day (a Sunday to the next business day, a Saturday or closed day on under 24-11-110, a further holiday again under (2)); otherwise 24-11-110's next full business day. The step passes only if that day is one it attends.
- **The step as each row states it:** every weekday from the next one on that isn't a 24-11-101 legal holiday (Cabrini Day included; the Day of Prayer and Columbus Day not) and isn't posted as closed at that time, until the matter is heard.

**Results (`cs1/out/sim-*.txt`):**

| Court | Cases | Misses | Most days attended: no further closure / one / two |
|---|---|---|---|
| Logan | 9,785,472 | 0 | 3 / 4 / 5 (Thanksgiving week 2027) |
| Kit Carson | 9,785,472 | 0 | 3 / 4 / 5 |
| Montezuma | 9,785,472 | 0 | 3 / 4 / 5 |
| Morgan | 39,141,888 | 0 | 4 / 6 / 7 (8:00 a.m., Tuesday attended) |
| Denver | 173,453,952 | 0 | 6 / 7 / 5 (see below) |
| Park | 9,785,472 | 0 | 3 / 4 / 5 |
| Chaffee | 9,785,472 | 0 | 3 / 4 / 5 |
| Gunnison (its own step, unchanged) | 9,785,472 | 0 | 3 / 4 / 5 |
| Custer | 19,570,944 | 0 | 4 / 8 / 9 (Wednesdays and Fridays attended) |

Denver's 6 and 7 come only from my wider model of César Chávez week: every weekday of the week of March 31, 2027 closed unposted and found closed on the day, so the landlord attends each one. Under the drafter's unposted-day set the count is 3 / 4, as the notes say. A run of unposted closures is the notes' "if the court closes again", so I don't change the note.

The notes' counts ("at most 3 days, or 4 if the court closes again"; Morgan 4 and 6; Custer 4 and 8) match mine for one further closure. Two further closures add a day; the notes don't claim otherwise.

**Negative controls** (the same simulator with the step narrowed):
- Custer skipping Wednesdays and Fridays: 3,867,264 misses (the first: a matter carried from Thursday, December 10, 2026 to Friday, December 11 when Fridays are open).
- Morgan skipping a Tuesday before 8:30 a.m. and the December 11, 2026 Clerk's Office afternoon: 1,516,416 misses (the first: a matter at 8:00 a.m. on Thursday, December 10, 2026, with further closures on December 11 and 14, whose statute's day is Tuesday, December 15 when a Tuesday at 8:00 a.m. counts).
- Kit Carson skipping the Day of Prayer and Columbus Day: 7,040 misses (the first: a closure on Monday, May 3, 2027 and further closures on May 4 and 5, whose statute's day is Thursday, May 6 when the Day of Prayer isn't a legal holiday).

So the simulator finds misses when the step skips a day the statute may pick, and the steps as drafted skip none.

**Why no miss is possible on these rows:** the steps skip only weekends, 24-11-101 legal holidays and days posted closed at that time, and the statute's day is never one of those on any reading. Every miss in a narrowed step comes from skipping a day that is doubtful (a Custer Friday, a Morgan Tuesday at 8:00 a.m., the Day of Prayer). The rows name each doubtful day as attended.

**Dates:** my own check (`cs1/tools/mydates.py`) of every weekday-and-date pair in the 31 new texts: 90 pairs, all right. Three were flagged by my year heuristic only ("Monday, December 28" after "December 28, 2026" in the Logan, Morgan and Kit Carson examples); in context they are 2026, a Monday. The other stated facts also match my calendar: Cabrini Day is Monday, October 4, 2027 and Columbus Day Monday, October 11, 2027; Thanksgiving 2027 is Thursday, November 25; Veterans Day 2028 is a Saturday; Martin Luther King Jr. Day 2027 is Monday, January 18.

## The rows, as a landlord reads them
- **Logan, Kit Carson (rule and notes):** the step follows the row's own count back and cautious course without contradicting it; "in this step" reads right; the December 24, 2026 noon closing is on both county pages and in the announcement; the Kit Carson notes' 1:30 p.m. returns are on its page. Right.
- **Morgan:** right on the substance (question 1). The clause "though the location page's Tuesday hours start then" makes the reader find what "then" is (8:30 a.m., earlier in the clause) (M2).
- **Montezuma:** right. The examples are all-day closures, as its page posts. Its rule now states and quotes 24-11-101(2), but the citation names only 24-11-101(1) and the quote lacks (2) (M3).
- **Denver:** right on the substance (question 3), with two wording points (M1).
- **Chaffee returns:** the law part now states both statutes in their words, and the course's step is right; Chaffee's page posts the December 24, 2026 closure the step names. The citation and quote don't carry 16-05 or the closure line the step rests on (M3).
- **Park closures, Custer closures:** the general step replaces the dated one and keeps its dates as an example; 16-05's window and call are kept. Right. The examples now sit in a parenthesis right after another one, with a third inside; no reading turns them around, so I leave them.
- **Park returns, Gunnison returns:** the paraphrase now states the statutes and points to the step. Right. Park's day-of-prayer clause: see M4.
- **Rio Blanco (three rows):** each "Rangely is closed" now says what the pages say. The changed clauses read right in their sentences ("if Rangely's Monday and Friday count as closed"). I searched the 13 rows and the other Rio Blanco and Custer rows for a remaining "Rangely ... closed": none is left in the Rio Blanco rows.

## Findings
### M1 (minor): Denver's step, two wording points
- **"is one":** "(a holiday that falls on a Sunday is observed on the Monday, and Cabrini Day, the first Monday in October, is one, though ...)" can be read as "Cabrini Day is a holiday that falls on a Sunday". Now "...; Cabrini Day, the first Monday in October, is a legal holiday, though ...".
- **The list of days attended unless posted** names only "a Friday before a Saturday Independence Day" and none of the Wednesday before Thanksgiving, December 24 and 31, or the Judicial Branch's 2027 Fridays. The rule already attends them (they aren't legal holidays and Denver hasn't posted them), and the notes say they were tested as unposted, but a landlord who has seen the Judicial Branch close "the state courts" on Friday, December 24, 2027 may take the list as complete and skip it. Now: "... the day after Thanksgiving, and a Friday before a holiday that falls on a Saturday, as Friday, July 3, 2026 before Independence Day), and so are the Wednesday before Thanksgiving, December 24 or December 31 on a weekday, and the Fridays the Judicial Branch's 2027 list closes the state courts for a Saturday holiday (June 18, December 24 and December 31, 2027)." No day attended changes.
- **Edit 9 reworded; edit 10's notes extended.**

### M2 (minor): Morgan, "start then"
"so is a Tuesday for a time before 8:30 a.m., though the location page's Tuesday hours start then" now reads "though the location page gives Tuesday hours from 8:30 a.m.". **Edit 3 reworded; edit 4's notes extended.**

### M3 (minor): quote and citation fields don't carry what the new steps quote or rest on
- **What's wrong:** each new step quotes 24-11-101(2) ("the next succeeding day at the same time and place"), but the quote fields of Logan, Morgan, Kit Carson, Montezuma, Denver, Park closures and Custer closures don't hold that sentence (Chaffee's does). Kit Carson's quote holds only its page's closures, and its citation names only the page, though its rule has stated 24-11-101, 24-11-110 and Rule 306(a) all along. Montezuma's citation names 24-11-101(1) only. Chaffee's step now rests on 11th JD Directive 16-05 and the county page's closure line, which its citation and quote don't name.
- **Edits (new, 32-42):** 24-11-101(2)'s continuance sentence appended to the seven quotes (with 24-11-110's sentence for Kit Carson, in the form Logan's quote uses); Kit Carson's citation adds "C.R.S. 24-11-101(1)-(2), 24-11-110; C.R.C.P. 306(a)"; Montezuma's "24-11-101(1)" becomes "(1)-(2)"; Chaffee's citation adds "Courthouse Closures and Delays" and "11th JD Directive 16-05 (August 16, 2016; media/5522)", and its quote adds 16-05's call, conferring and window sentences (word for word as `crt-co-park-closures` quotes them, the same district directive) and the page's closure line. A sentence in each row's notes edit records it.

### M4 (minor): Park returns' day-of-prayer clause stops at the next open day
- **What's wrong:** the clause says, for a matter set on the first Thursday in May, "be there at the set time, and if it isn't heard that day, also at the same time on the next day the court is open at that time". It doesn't say what to do if the matter isn't heard that next day either (say a Friday closing early, found on the day). The row now points to `crt-co-park-closures` for "which days to attend", but in a different clause, about a return on a closed day. `crt-co-rio-blanco-returns-not-published` chains its version: "and after that as the continuance step below says".
- **Edit (new, 43):** "... on the next day the court is open at that time, and after that as crt-co-park-closures says; co-rule-306-a-time-computation)". A sentence in edit 14's notes records it. No day attended changes on the readings tested (the drafter's round 1 found 0 misses for the clause, and so did I for the general step it now chains to).

## Answers to the drafter's questions
1. **Morgan:** yes, both are right. The December 11 posting is under "Clerk's Office" only, and the Tuesday 8:30 a.m. start is an hours line, not a closure. Neither is a day "posted as a day the court is closed", so the general rule already attends them, and saying so stops a reader from skipping them. Skipping both misses on some readings (my negative control: 1,516,416 misses). Wording: M2.
2. **Lunch hours:** no row needs to say so. They are daily hours, not closures, and the step skips only legal holidays and days posted closed. No posted docket time falls in a lunch hour (Logan and Kit Carson 1:30 p.m., Chaffee 10:00 a.m., Custer's courts in its open hours), and 24-11-110 speaks of a "day" the office is closed. A line on it would lengthen five rows for a case the pages don't raise.
3. **Denver:**
   - **Its own list as the posted list:** yes. Denver County Court isn't a state court; the Judicial Branch's December 2026 announcement lists Denver's Probate Court and Juvenile Probation but not Denver County Court, and its 2027 list is for the state courts.
   - **2026 non-holiday closures attended in later years unless posted:** yes. Only 2026's list is posted; attending is safe either way. M1 makes the list name every kind tested.
   - **Cabrini Day skipped:** yes. It is a 24-11-101(1) legal holiday "for the holding of courts", so a matter can't be heard that day whatever "Judges Only" means for the clerk's office; one set on it, or carried onto it, goes to the next day under (2).
4. **Chaffee:** the returns row is the right home for now. Gunnison's step also sits in its returns row's course; a new `crt-co-chaffee-closures` row would be a new row needing its own check rounds. Worth drafting only if the Chaffee unit is reopened for another reason.
5. **Park returns:** agree to keep the clause; with M4's few words it chains to the general step as Rio Blanco's does.

## Rule 80: the passages to read
- **Denver, edit 9:** the Cabrini sentence and the list's new tail, in their sentence.
- **Morgan, edit 3:** the Tuesday clause.
- **Quotes (edits 32-38, 40):** the appended 24-11-101(2) sentence and Kit Carson's 24-11-110 sentence against the official 2026 text; Chaffee's 16-05 sentences against media/5522 (or `crt-co-park-closures`' quote) and its closure line against `chaffee/chaffee-county.html`.
- **Citations (edits 39, 41, 42 and Kit Carson's):** that each names what the rule cites.
- **Park returns, edit 43:** the clause in its sentence.

## Leads (outside this fix, no edit)
- **Custer, "the clerk's office is closed on both every week":** the new step carries this over from the old one. The pages close the clerk's office on Wednesdays and post courthouse hours for Monday, Tuesday and Thursday, offering faxing "on Wednesday or Friday"; they don't say Fridays are closed. Round 2 of the continuance-step fix accepted the clause, and the step attends both days anyway, so no landlord misses a day; I agree with the drafter's lead to fix every Custer row together.
- **Kit Carson's stale fair closure:** the location page's "closed all day Thursday, July 25" and "close at noon on Friday, July 26" carry no year; the weekdays match 2030 again. If the notice is still up then, a landlord may read it as posted. The row's notes already call it stale.
- **The drafter's other leads** (Routt, Grand, Moffat, Teller; district order rows; 3rd JD 3:00 p.m. closings; December 24, 2026 closures not named in 10 counties' rows, Gunnison's among them: its step names "a legal holiday, or a closure for weather or a utility outage" but not the 7th JD's posted December 24, 2026 closure) stand.

## Tests of the revised edits
- `apply_r1.py` on scratch copies of the live files: "ok 44". 13 rows changed: `rule` and `notes` in all 13, `quote` in 8, `citation` in 3; contacts byte-identical.
- `check-court-research.py CO` against the result (scratch mirror): "CO: 151 courts, 1003 rule rows", OK.
- `check-court-contacts.py CO` against the result: OK.
- Scratch CSV copies deleted afterwards; `cs1/tools/` and `cs1/out/` kept.

## Files
- This report: `legal-tracker/research/check-closure-steps-2026-12-10-r1.md`.
- Revised edits: `/tmp/claude-1000/s/073765674145/scratchpad/cs1/tools/edits-cs-r1.json` (built by `cs1/tools/make_r1.py` from the drafter's file).
- My calendar, simulator and date check: `cs1/tools/mycal.py`, `mysim.py`, `mydates.py`; results in `cs1/out/`.
