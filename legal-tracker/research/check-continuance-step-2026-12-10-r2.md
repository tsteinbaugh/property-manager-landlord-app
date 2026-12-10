# [Court research] Continuance step after a closure: independent check, round 2 (2026-12-10)

Checker's report on the round 1 changes to the continuance-step fix, as committed in 0f8a9da (`court-rules-CO.csv`, 31 rows). Nothing in the live files is changed. The proposed edits are in `/tmp/claude-1000/s/073765674145/scratchpad/ct2/tools/edits-ct-r2.json` (same format as round 1's, 8 edits to 4 rows, every `old` matching the live text once).

**Result: 0 serious, 4 minor.** The steps round 1 changed are right. On every reading tried they reach the day the statute sets, and every date they state is right. The four minor findings are wording and notes: two places where the rest of a row still says as fact what the new step treats as a question for the courts, one stale note, and two notes that don't record a rule change. Recommendation: apply the edits and close the fix; a round 3 isn't needed.

## What was read

- **Statutes, read whole** in `~/local-corpus-build/CO/_state/statutes/crs2026-title-24.txt`:
  - C.R.S. 24-11-110: a filing, appearance or return due "on any day when the public office concerned is closed, or on a Saturday" "shall neither be abated nor defaulted, but the same shall stand continued to the next succeeding full business day at such public office at the same time and place".
  - 24-11-101(1): its list of holidays (Cabrini day, the first Monday in October, not Columbus Day) and "any day appointed or recommended by the governor ... or the president ... as a day of fasting or prayer or thanksgiving", treated "for the holding of courts" as a Sunday.
  - 24-11-101(2): a Sunday holiday is kept on the Monday. A return or adjourned day on such a day "shall stand continued to the next succeeding day at the same time and place, unless the next day is Sunday", and then to "the next succeeding secular or business day".
  - The rows state these correctly.
- **In full, as a landlord reads them:** the rule and notes of the six rows round 1 changed (`crt-co-rio-blanco-returns-not-published`, `crt-co-sedgwick-closures`, `crt-co-mineral-closures`, `crt-co-mineral-sc-not-published`, `crt-co-custer-closures`, `crt-co-custer-returns-not-published`), plus the two San Miguel rows that defer to `crt-co-san-miguel-closures` and that row's continuance step.
- **The saved court pages:**
  - Rio Blanco: the Meeker and Rangely location pages. Rangely: Tuesday and Wednesday all day, Thursday 8:00 a.m. to noon, nothing posted for Monday or Friday.
  - Sedgwick: location page, Monday to Friday 8:00 a.m. to 3:00 p.m.
  - Mineral: county page, Monday to Friday 9:00 a.m. to 4:00 p.m.; location page, Friday only.
  - Custer: county page, Monday, Tuesday and Thursday; "Clerk's Office will be closed Wednesdays"; closed November 27 and December 24, 2026.
  - San Miguel: location page, "closed to the public on Fridays".
  - The Judicial Branch's December 2026 announcement. The 9th JD isn't listed, so Rio Blanco is open December 24 and 31, 2026. The 11th and 12th JDs close December 24. The 13th JD closes at noon December 24. None of these four districts closes December 31.
- **Wording skim:** the other 23 changed rows, clause by clause against the parent commit.

## How the step was tested

I wrote my own calendar (`ct2/tools/cal2.py`) and simulator (`sim2.py`, `run2.py`) before looking at round 1's code. I didn't reuse round 1's code.

- **Which days:** every weekday from December 10, 2026 through December 31, 2030 is taken as a closed day, at 9:30 a.m. and 1:30 p.m.
- **Readings, each either way:**
  - the National Day of Prayer is a legal holiday, or not;
  - Columbus Day is a legal holiday, or not;
  - a noon closing is a full business day, or not;
  - Rangely's Thursday morning is a full business day, or not;
  - a weekday with no posted hours is open or closed (Rangely Monday and Friday, Custer Wednesday and Friday, San Miguel Friday);
  - a day that 24-11-101(2) reaches and that is open at the time but not a full business day either holds the matter or passes it on under 24-11-110.
- **Mineral:** all three readings of its open days (Monday to Friday, Fridays only, the 2nd and 4th Fridays).
- **Unposted days:** each one within 24 days of the closed day is tried five ways: open, noon closing posted, noon closing found on the day, closure posted, closure found on the day. These are the Thanksgiving Wednesdays and Fridays from 2027; weekday December 24s and 31s, December 31, 2026 included; and Friday, November 10, 2028.
- **Further closures:** one, posted or found on the day, on any of the next six weekdays. For closed days in May, November and December, also two found on the day among those six weekdays.
- **Where the statute leaves the matter, two ways:**
  - **A:** 24-11-110's next full business day, or for a holiday 24-11-101(2)'s next day, repeated as needed.
  - **B:** as A, but a holiday reached along the way also takes 24-11-101(2)'s next day.
  - Round 1's reading C (after a Sunday, the next weekday that isn't a holiday) gives the same day as A in this model.
- **How each step was modeled:** as its row words it.
  - Rio Blanco, San Miguel and Custer: each weekday that isn't a 24-11-101 holiday or posted as closed at that time, until the matter is heard. At Rangely, also the Thursday afternoon after a Wednesday holiday.
  - Sedgwick: both literally (the noon-closing branch stops after one more day unless that day turns out to be closed) and generously.
  - Mineral: steps A, B and C each stop where its text says.

**Results:** no misses at any court on reading A or reading B.

| Court | Cases | Misses | Most days attended (no further closure) |
|---|---|---|---|
| Meeker | 6,492,864 | 0 | 3 (Thanksgiving week 2027) |
| Rangely | 25,971,456 | 0 | 12 (Christmas 2030 to January 7, 2031) |
| Sedgwick, literal | 6,492,864 | 0 | 3 |
| Sedgwick, generous | 6,492,864 | 0 | 3 |
| Mineral | 19,478,592 | 0 | 5 (November 23 to December 10, 2027) |
| Custer | 12,985,728 | 0 | 4 |
| San Miguel | 12,985,728 | 0 | 3 |

- These agree with round 1's figures (Meeker 3, Rangely 12, Mineral 5, Sedgwick 3).
- **Custer:** the run used the general each-weekday step. The rows' own steps are narrower: the closures row's dated step covers December 24, 2026, and the returns row's step covers a matter set on the first Thursday in May. Both are that same each-weekday step from a set day, so they pass too.
- **Sedgwick:** the literal reading's noon-closing branch never decides the outcome. The only posted noon closing that isn't on the row's unposted-day list is December 24, 2026, and the next weekday after it is Monday, December 28, a regular day. A posted noon closing on a Thanksgiving Wednesday is still "the Wednesday before Thanksgiving", so the unposted-day branch, which goes on day after day, applies to it.

**Dates:** I checked every weekday-and-date pair in the 31 rows with my own calendar, with the year taken from the text or its context. All are right. The tool flagged some text that isn't a date: weekday-by-weekday counts ("Monday 45"), ranges ("Monday to Thursday, December 7, 2026") and lists ("every Friday, December 24, 2026, ..."). I read each one, and none is wrong. The examples round 1 added are right:
- Rio Blanco: Rangely Thursday, May 6, Friday, May 7, Monday, May 10 and Tuesday, May 11, 2027.
- Sedgwick: Friday, December 28, 2029, then Monday, December 31, 2029, then Wednesday, January 2, 2030 (January 1 is a Tuesday holiday).
- Mineral: June 18, 2027 is the 3rd Friday and June 25 the 4th; December 10, 2027 is the 2nd Friday.
- Custer: Monday, December 28 to Thursday, December 31, 2026.

## The rows round 1 changed, read as a landlord reads them

- **Rio Blanco returns:** the step is plain.
  - It skips only legal holidays and posted closures, and expressly attends the first Thursday in May, Columbus Day, the unposted days, a Rangely Thursday morning, and a Rangely Monday or Friday.
  - The day-of-prayer parenthesis now names the Friday, at Rangely too.
  - Nothing in the step can be read the other way, as Kiowa's parenthesis once was.
  - Elsewhere the row still says as fact that Rangely is closed on Mondays and Fridays (M1).
- **Sedgwick closures:** "the next weekday that isn't a legal holiday or posted as closed at that time, a posted noon closing counting as closed for a time at noon or later" is plain and correct. December 31 is now named, and the January 2, 2030 example is right.
- **Mineral closures:** "each Friday after it too while the court is closed on the Friday you go to or it is one of those days", and the same "each ... while" in step C, are clear.
  - "One of these" in step A can only mean a day that was closed or is on the list just given.
  - Both worked examples follow the text step by step.
- **Mineral small claims:** sends the landlord to the closures row's step. Right.
- **Custer closures:** the dated step attends Wednesday and Friday ("a Wednesday or Friday included: the clerk's office is closed on both every week, but whether the court is closed on them is for the courts"). That matches the row's count-back sentence. Right.
- **Custer returns:** the day-of-prayer step is right. The opening sentence and the note don't match it (M2, M3).
- **San Miguel returns and small claims:** "and after that as the continuance step in crt-co-san-miguel-closures says" is right and plain. Their notes don't record the change (M4).

## Findings

### M1 (minor): Rio Blanco still says as fact that Rangely is closed on Mondays and Fridays

- **What's wrong:** the new step says "whether Rangely is closed on them is for the courts, as the count back above says". The row says otherwise in three places:
  - the window count: "3 or fewer for a Monday filing, since Rangely is closed Mondays";
  - the count back itself: "(when Rangely is closed and Meeker is open)";
  - the mailing step: "the Rangely Associate Court, which is closed Fridays".
- **Why it matters:** a landlord sent to the Rangely courthouse on a Friday reads, a few clauses earlier, that it is closed Fridays. The Rangely pages say only that they post no hours for those days.
- **Edits 1-3:** each becomes "the Rangely pages post no Monday hours", "(when the Rangely pages post no hours and Meeker is open)" and "whose pages post no Friday hours".
- **Edit 4:** the note records the change.
- **Why minor:** no step changes, since every course already counts those days as closed when counting back and attends them in the step. (Round 1 listed this as a lead.)

### M2 (minor): Custer returns says the courthouse is open Monday, Tuesday and Thursday only

- **What's wrong:** the row opens "The courthouse is open Monday, Tuesday and Thursday only (crt-co-custer-closures)". Its day-of-prayer step now sends the landlord to the Friday "though the pages post no Friday hours" and to Wednesdays.
- **What the pages and the closures row say:** they give courthouse hours for Monday, Tuesday and Thursday and close the clerk's office Wednesdays (with Wednesday and Friday filings by fax). The closures row treats the court's status on those days as a question for the courts.
- **Edit 5:** "The county page gives courthouse hours for Monday, Tuesday and Thursday only, and the clerk's office is closed Wednesdays and Fridays (crt-co-custer-closures)."

### M3 (minor, note only): Custer returns note still skips Wednesdays

- **What's wrong:** round 1 (M1) changed the rule to "a Wednesday included". The note still says the step sends the landlord to "each next weekday that isn't a legal holiday, a Wednesday or a posted closure". Round 1's own edit 75 kept those words, so the slip came in with that edit.
- **Edit 6:** the note now reads "that isn't a legal holiday or a posted closure, a Wednesday included".

### M4 (minor, note only): the San Miguel returns and small claims notes don't record round 1's change

- **What's wrong:** round 1's M5 changed both rows' rules. The old wording was "and then on the Monday, as crt-co-san-miguel-closures describes" in the returns row and "on the Friday and then the Monday" in the small claims row. Both now read "after that as the continuance step in crt-co-san-miguel-closures says". Neither row's notes mention the change. In both rows only the `rule` field changed in 0f8a9da.
- **Edits 7-8:** a dated "Targeted fix" sentence in each note.

### Observations, no edit

- **Every changed row's note says the test tried a further closure "on any of the next four weekdays".** Round 1 tried six, and so did this round. The notes understate the test, which is harmless.
- **Rangely Thursday afternoon.** Under the reading that a Rangely Thursday is a "full business day", an afternoon matter carried by 24-11-110 past a closed Wednesday would stand on a Thursday afternoon, when the court is closed. The step skips that afternoon, as the convention every row uses ("closed at that time"), which round 1 kept, directs. The row attends that afternoon only after a Wednesday legal holiday (24-11-101(2)'s "next succeeding day"). I accept the convention, as round 1 did. Nothing turns on it while Rangely posts no Thursday afternoon hours.
- **The other 23 rows:** I found no wording slip in the new continuance text. The examples match each court's skipped days:
  - Jackson skips Fridays.
  - Dolores and San Juan skip Wednesdays and Fridays.
  - Ouray skips posted Fridays.
  - Yuma, Rangely and Dolores attend short days only for a time inside their hours.
  - Hinsdale's "next third Friday" step.
  - Gilpin's December 14-16, 2026 step.
  - Park's December 28-30, 2026 step.

## Testing the edits

- **Applier:** `python3 -I bp1/tools/apply_r1.py` on scratch copies of the live `court-rules-CO.csv` and `court-contacts-CO.csv` with `ct2/tools/edits-ct-r2.json`: "ok 8".
- **What changed:** the four rows named above; 1003 rows before and after. The contacts file is byte-identical.
- **Check scripts:** both were run in a scratch mirror of the repo that holds the edited copies.
  - `check-court-research.py CO`: "CO: 151 courts, 1003 rule rows", OK.
  - `check-court-contacts.py CO`: OK.
- **Scratch copies:** deleted afterwards. `ct2/tools/` and `ct2/out/` are kept.

## Rule 80 reads

The edits change no legal step. For the record, the passages they rest on:
- the Rangely location page's hours ("Tuesday - Wednesday 8:00 a.m. - 12:00 p.m. and 1:00 p.m. - 5:00 p.m. Thursday 8:00 a.m. - 12:00 p.m.");
- the Custer county page ("Courthouse Hours: Monday, Tuesday & Thursday", "Custer County Clerk's Office will be closed Wednesdays", "If you need to file pleadings on Wednesday or Friday you may fax");
- C.R.S. 24-11-110 and 24-11-101(2) as quoted above, for the steps round 1 changed.

## Leads (outside this fix; round 1's leads still stand)

- **Custer and Park have no general continuance step.** Their closures rows give a dated step for December 24, 2026 only, and the Custer returns row has only the day-of-prayer step.
- **"Rangely is closed" in other Rio Blanco rows.** Other Rio Blanco rows (small claims, filing) may also say as fact that Rangely is closed on Mondays and Fridays. I didn't read them.
