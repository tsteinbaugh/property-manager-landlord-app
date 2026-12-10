# Independent check, round 2 (SOP rule 80): Kiowa County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-kiowa.csv` (9 rows, all NEEDS_REVIEW, round 1 applied in a38494d): 8 rows for Kiowa County Court and 1 for its Small Claims Division. I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/kiowa/CONTACTS-PROPOSED.csv`.

I checked on 2026-12-10 from disk only and didn't draft the rows. I fetched nothing, ran no backend tests, made no git writes and edited nothing in the repo but this report. I read:
- every row whole (rule, quote, citation, notes) and every contact whole;
- `docs/court-research.md`;
- the decision log's "Kiowa County Court: drafting (2026-12-10)" and "Kiowa: round 1 applied (2026-12-10)" sections;
- the round 1 report and `git log -p` of the staging file (round 1's diff);
- every saved Kiowa page and the shared copies the rows use: `baca/txt/jdf4.txt`, `prowers/txt/transcript-request-6588.txt`, `prowers/sherlocks.html`, the 2024 self-help list, `eagle/txt/e-filing-non-attorneys.txt`, `rules/lexis/`, and C.R.S. titles 13, 24, 30 and 38 (24-11-101, 24-11-110 and 13-40-112 read in full);
- the VERIFIED Cheyenne rows (word-diffed against every Kiowa `rule`) and `crt-co-jackson-closures`.

I wrote my own quote checker, calendar model and continuance test (in `ki2/tools/`) before opening anything in the drafter's `calc/` or `tools/` or round 1's `ki1/tools/`, and I didn't open those afterwards. I compared results only against the rows' notes, the decision log and the round 1 report.

**Counts: 9 checked. OK 5, SERIOUS 2 (closures; returns-not-published and sc-not-published), MINOR 1 (notes in 4 rows, and the hours in 5 contacts).** There are 9 staging edits, in 4 rows: 2 to the closures `rule`, 1 each to the returns and small claims `rule`s, and 5 to `notes`. There are 5 contact edits.

| Row | Result |
|---|---|
| crt-co-kiowa-clerk-filing | MINOR (finding 3, notes only) |
| crt-co-kiowa-closures | SERIOUS (finding 1); MINOR (finding 3, notes) |
| crt-co-kiowa-returns-not-published | SERIOUS (finding 2); MINOR (finding 3, notes) |
| crt-co-kiowa-remote | OK |
| crt-co-kiowa-self-help | OK |
| crt-co-kiowa-mediation-not-published | OK |
| crt-co-kiowa-sheriff-service-not-published | OK |
| crt-co-kiowa-sheriff-writ-not-published | OK |
| crt-co-kiowa-sc-not-published | SERIOUS (finding 2); MINOR (finding 3, notes) |
| Contacts (6) | MINOR (finding 3, the `hours` of 5 rows); otherwise OK |

## Findings

### 1. SERIOUS, closures `rule`: round 1's Friday parenthesis reads backwards in its sentence

**The problem.** The continuance step says to attend "on the next weekday that isn't a legal holiday ... and isn't posted as a day the court is closed at that time (a posted noon closing counts as closed for a time at noon or later; in this step a Friday counts too, though the pages post no Friday hours, ...)".
- Coming straight after "counts as closed", the words "a Friday counts too" read naturally as "a Friday counts as closed too". That is the opposite of round 1's fix.
- The list that follows ("each of these days is such a day unless a closure is posted for it: the first Thursday in May, ...") doesn't name Friday.
- Only two examples (May 7 and November 26, 2027) show a Friday being attended. A landlord applying the rule to their own date could skip the Friday.
- That is exactly round 1's miss. I ran my test with the Friday skipped (the drafted course): 1,258,560 misses in 8,496,000 cases, every one under the reading that a Friday is a business day.

**Fix** (`ki2/out/fixed.csv`, by `ki2/tools/apply2.py`):

(a) Old: `in this step a Friday counts too, though the pages post no Friday hours, since whether the court is closed on a weekday with no posted hours is for the courts)`

New: `in this step a Friday is such a weekday unless it is a legal holiday or a posted closure: attend it, though the pages post no Friday hours, since whether the court is closed on a weekday with no posted hours is for the courts)`

(b) Old: `each of these days is such a day unless a closure is posted for it: the first Thursday in May,`

New: `each of these days is such a day unless a closure is posted for it: every Friday, the first Thursday in May,`

The other round 1 edits in this row are in place word for word and right:
- the Friday sentence ("treats every Friday as closed when counting back and when choosing a day to file or appear, ... and as a day to attend when a closure continues a matter");
- "next weekday";
- the May 5, November 23 and June 17, 2027 examples.

### 2. SERIOUS, returns-not-published and sc-not-published `rule`: the National Day of Prayer parenthesis still skips the Friday

**The problem.** Both rows list the legal holidays and say of the first Thursday in May: "if a return or hearing is set on it, be there at the set time, and if it isn't heard that day, also at the same time on the next day the court is open at that time".
- In Cheyenne, whose court sits on Fridays, that day was the Friday. In Kiowa the posted hours are Monday to Thursday, and the rows tell the landlord to treat Fridays as closed. So "the next day the court is open" reads as the Monday.
- If the day of prayer is a legal holiday, 24-11-101(2) continues the matter to "the next succeeding day", the Friday. On the reading the rows leave to the courts (a Friday is a business day), the matter stands on that Friday and the landlord wouldn't be there.
- This is round 1's failure in two more rows. Round 1 said the other steps were safe on the Friday-open reading, but this inherited parenthesis wasn't among the steps it named.
- The pointer to the closures continuance step comes later in the returns row. The specific instruction comes first and would be followed.

**Fix** (the same in both rows; the text appears once in each):
- Old: `and if it isn't heard that day, also at the same time on the next day the court is open at that time; co-rule-306-a-time-computation`
- New: `and if it isn't heard that day, also at the same time on the next day, the Friday, though the pages post no Friday hours, and after that as the continuance step in crt-co-kiowa-closures says; co-rule-306-a-time-computation`

The day of prayer is always a Thursday, and the Friday after it (May 7, 2027; May 5, 2028; May 4, 2029; May 3, 2030) is never a legal holiday or a posted closure, so "the Friday" is always right.

### 3. MINOR, `notes` of 4 rows and `hours` of 5 contacts: "treated as closed" without round 1's limit

**Notes.** The clerk-filing, closures, returns and small claims notes each still say: "so the rows treat a Friday as a day the court is closed, the cautious course, as the VERIFIED crt-co-jackson-closures row does ...". That is superseded by round 1. The rows now treat a Friday as closed only for counting back and for choosing days.
- Old: `so the rows treat a Friday as a day the court is closed, the cautious course, as the VERIFIED crt-co-jackson-closures row does for a courthouse posted 'CLOSED' on Fridays.`
- New: `so the rows treat a Friday as a day the court is closed when counting back and when choosing a day to file or appear, the cautious course, as the VERIFIED crt-co-jackson-closures row does for a courthouse posted 'CLOSED' on Fridays, and attend a Friday when a closure continues a matter (whether a weekday with no posted hours is a day the court is closed is for the courts).`

The closures notes also gain a "Round 2 check" passage after the round 1 passage. It records findings 1 and 2 and this test's result.

**Contacts.** The `hours` of the Kiowa clerk, courthouse, small claims clerk, district clerk and district courthouse rows say "no Friday hours are posted (treated as closed, crt-co-kiowa-closures)". Contact hours are landlord-facing, and "treated as closed" with no limit is what finding 1 is about.
- Old: `no Friday hours are posted (treated as closed, crt-co-kiowa-closures)`
- New: `no Friday hours are posted (treated as closed for filing and counting back, but attended when a closure continues a matter, crt-co-kiowa-closures)`
- The fixed contacts are in `ki2/out/fixed-contacts.csv`.

## What I checked, and what held

- **SHA-256:** all 12 files in `SOURCES.txt` match.
  - `virtual-courtrooms.html` and `livestream-virtual.html` are byte-identical.
  - `collections-d15.html`, `holidays.html`, `closures-christmas-new-year.html` and `transcript-request.html` are byte-identical to the Cheyenne copies, as the notes say.
- **Quotes** (`tools/qc2.py`, my own checker, run with `python3 -I`, sources as arguments; it strips HTML, folds quotes and dashes, and collapses whitespace):
  - 182 of 182 pieces were found, before and after my fixes. 180 matched exactly. The other 2 are line-break hyphens in the CRS text ("victim-\nsurvivor" in 13-40-110(3.5) and 13-40-122(1)(a.5)), each read in the file.
  - Every single-quoted passage in every `rule` is in its row's quote.
  - The sources were the Kiowa files plus only the named shared files.
  - **Planted near misses: 55 of 55 caught** (`tools/neg2.txt`). They include:
    - Kiowa facts: Monday-Friday hours, a 1:00 lunch end, an 8:30 opening, a 5:00 close, Friday hours, a 5 p.m. window, a 12-1 lunch on the Kiowa window line, "1305 N. Goff Street" with the PO Box, a transposed street number, PO Box or ZIP, transposed phone, fax and pay-by-phone numbers;
    - people and divisions: the clerk without Jury Commissioner, a misspelled email, "Dawn S. James", Division B;
    - the virtual page: a spaced or transposed Division A code, the code under Courtroom A, a wrong dial-in, "virtual unless" or "otherwise granted" in the Highlights sentence, a "without approval from the judge" sentence, a wrong bond time or room number;
    - closures: a 3 p.m. or all-day 15th JD closure, a posted Thanksgiving Wednesday, Columbus Day or day-after closure for 2027;
    - other pages: a $35 plan fee, a Suite 101 or 8341 investigator, the coordinator at 8929 on the 2024 list or 8928 on the current page, e-filing allowed with a fee waiver, a $25 audio line, "will be provided";
    - statutes: business days without legal holidays, "same hour", a 5-day window, 14 days' service, $40, $25 and $300 limits, a 45-day writ, a 14-day execution wait, 10 days to object to mediation, ten total units, Cabrini Day on the second Monday, "when the court is open", a fee-free tape.
- **Word diff against the VERIFIED Cheyenne rows:**
  - Only county names, pointers, Kiowa court facts and the intended Monday-to-Thursday, Friday, example and remote sentences changed.
  - No Cheyenne fact survives in any `rule`, citation or contact: no Noe, Palmer, 51 S. 1st, 696, 767-5649, 931-0022, 4:00 p.m. or 2598 064 5778. Other units' names appear only in the 15th JD county lists and the quoted announcement.
  - The mediation, sheriff service and sheriff writ rows differ from Cheyenne's only in the county and pointers, so every statute exception there is kept as VERIFIED.
- **Calendar (my own model, `tools/cal2.py`, built first).** It uses:
  - the 24-11-101(1) holidays (Cabrini Day as the first Monday in October), with (2)'s Sunday rule (a Saturday holiday doesn't move);
  - every Friday closed when counting back;
  - Columbus Day and the National Day of Prayer as filing days, skipped when counting back;
  - the posted 2026 noon closings, plus, in model B, assumed noon closings on December 24 and 31 on a later Monday to Thursday.

  **Model B, all matching the notes and the log:**
  - 811 filing days.
  - Return days per window: 2 to 5. There are 2 on 4 filing days (December 17 and 18 of 2029 and 2030) and 3 on 14, all in December.
  - Latest return, days left to serve: 7 on 722 filing days, 6 on 33, 5 on 2, 3 on 52 (all Mondays) and 2 on 2 (Tuesday, December 11 and 18, 2029).
  - Earliest return: 0 days on 753. On 11 filing days there is no countable day; the list is the same as the notes'.
  - 14 filing days aren't countable themselves, so the filing-day list is complete.
  - Money cases: 49 days on 714 filing days, 44 to 48 on the rest.

  **Model A** also matches: 3 to 5 return days; latest return 7/6/3 days on 735/27/49 filing days; no countable day on 8.
- **Under both Friday readings:**
  - Treating a Friday as closed when counting back only moves deadlines earlier. "File Monday to Thursday" and "don't ask for a Friday return" only remove choices.
  - "A paper due on a Friday, file by the Thursday" is earlier than Rule 306(a) on either reading.
  - The mailing step runs on a Friday on either reading. 13-40-112(4)'s business days exclude only Saturdays, Sundays and legal holidays (read in title 13).
  - A court-set Friday matter stands as set.
  - The only Friday-sensitive steps are the continuance step (finding 1) and the day-of-prayer parenthesis (finding 2).
- **Continuance test (my own, `tools/contin2.py`).**
  - Every weekday from December 7, 2026 through December 31, 2030 is taken as a day the court turns out to be closed (a Friday included, for a court-set Friday matter), at a morning and an afternoon time.
  - I varied:
    - a Friday a business day or not;
    - a posted noon closing a full business day for a morning time or not;
    - the day of prayer a legal holiday or not;
    - Columbus Day a legal holiday or not;
    - the Thanksgiving Wednesday and the later December 24 and 31: each open, noon unposted, noon posted, closed unposted or closed posted;
    - under the Friday-open reading, the Friday after Thanksgiving and the Fridays before unposted Saturday holidays (for example November 10, 2028): open, closed unposted or closed posted;
    - a further unposted closure on none or one of the next four weekdays.
  - The statute's day is the first later day that is a full business day at that time (24-11-110; 24-11-101(2)'s next succeeding day goes on under 24-11-110 when that day isn't one).
  - **Results, 8,496,000 cases:**
    - Course as fixed (Fridays attended unless a legal holiday or a posted closure): 0 misses, and the first day attended is never later than the statute's day. Without a further closure, at most 3 days are attended (for example May 6, 7 and 10, 2027; November 24, 26 and 29, 2027; and December 21, 24 and 26, 2029 for a morning time after Thursday, December 20, 2029).
    - Course with Fridays skipped: 1,258,560 misses, all under the Friday-open reading.
- **Every weekday-and-date** in every `rule` and `notes` is right: 132 checked by script. The 5 it flagged were its own year guesses (January 14 and 15, 2027; May 5, 2027; December 31, 2026), each read and right. The contacts' dates are right too.
  - Count-back examples I checked by hand: January 25, October 18 and May 13, 2027; December 31, 2026; January 7 and 14, 2027; July 11, 2028; December 31, 2029; January 7, 2030; December 3, 2027 and January 8, 2027 (court-set Friday returns).
  - Due dates: January 15, 2027; December 25, 2026 and January 1, 2027; Thanksgiving 2027.
  - Mailing: December 23, 30 and 31, 2026; June 17, December 23 and 30, 2027.
  - Continuance: January 18, 2027; December 23-24 and 30-31, 2026; December 24, 2027; May 5, November 23 and June 17, 2027.
  - Small claims: October 26, 2027; January 11 and February 2, 2027; January 8 and 15, 2030. Dropping Cheyenne's Friday-trial examples is right.
- **Mailing:** "mail by the next weekday that isn't a legal holiday after you file", with the day of prayer, Columbus Day and the 2027 Fridays handled as the courts' questions with a mail-that-day course. That is right under 13-40-112(2), (4) and 24-11-101.
- **Small claims count back:** fifteen days back, past Fridays, legal holidays, Rule 306(a)(2)'s Columbus Day and the noon closings (posted and assumed). It is right under both Friday readings.
- **Pages, read against every court fact:**
  - The location page gives the hours, the address with PO Box 353, the phone, the fax and the Additional Info line.
  - The collections page gives the "1305 N. Goff St." window line, the 12-12:30 lunch, the payment types, "(Cash not accepted by mail.)", the $25 plan fee tied to sentencing, and the investigator.
  - Judges and Staff gives James (Division A), the empty Magistrate heading, Lawrence's titles and email, and Chandler at 8929.
  - The virtual page has the code under the room-less first listing and no code under Courtroom A.
  - The 15th JD - Kiowa page gives the Saturday 4:00 p.m. bond hearings.
  - The announcement gives the noon closings. The 2027 list matches the closures row.
- **Exceptions kept; nothing beyond the sources.** Points only the courts could settle are stated so, each with a cautious course:
  - Fridays and noon closings;
  - the day of prayer and Columbus Day;
  - the 2027 Fridays for mailing;
  - the fee-waiver e-filing line;
  - 13-6-411.5(2) for a landlord's claim;
  - the sheriff fee questions;
  - the lien and the (gg) limit.

  No research notes are in any `rule`. No row sends the landlord to the clerk with questions.
- **Remote:** the code is stated at the right width. "Unless permission is granted" is handled like the approval sentence, and 13-40-113.5(1)(a) controls in a residential county court eviction.
- **Contacts:** apart from finding 3, all 6 are OK. Addresses, phones, hours, codes, filing routes and notes match the pages and rows. There is no sheriff_civil row, rightly.
- **Scripts,** on a scratch copy (`ki2/repo/`, since deleted; the clause library symlinked read-only) with `out/fixed.csv` in place:
  - `check-court-research.py CO`: OK (151 courts, 1,003 rule rows).
  - `check-court-contacts.py CO`: OK as is, and with the 6 fixed contacts appended (428 rows).
  - `apply2.py` refuses any edit whose old text isn't found exactly once in its row's field. It checks that both inputs round-trip byte for byte before writing. Only the named fields changed (diffed).

## For the rule 80 read (text last edited)
- **Round 1's edits, still unread by Claude Code at this point:**
  - the closures `rule`: the Friday sentence, "next weekday" and the three continuance examples;
  - the closures `notes`: the Round 1 passage;
  - the returns `notes`: the 3-on-52 parenthesis.
- **My fixes:**
  - the closures `rule`: the continuance step's Friday parenthesis (replacing round 1's) and "every Friday," at the head of the attended-days list;
  - the returns and small claims `rule`s: the National Day of Prayer parenthesis;
  - the `notes` Friday sentence in clerk-filing, closures, returns and small claims, and the closures Round 2 passage;
  - the `hours` of the 5 Kiowa contacts.

## Leads
1. **Targeted check of VERIFIED rows (Jackson and Dolores):** look for any VERIFIED row of a Monday-to-Thursday court that carries Cheyenne's day-of-prayer parenthesis ("the next day the court is open at that time"). The repo's `court-rules-CO.csv` has the phrase in 39 rows.
   - Where the court sits on Fridays it is right.
   - Where the court is closed on Fridays and the page says so in words (Jackson, Dolores), it is right too: there the Friday is closed, so 24-11-110 carries the matter to the Monday.
   - Among the Monday-to-Thursday courts the phrase is in `crt-co-dolores-returns-not-published` only. Round 1 reports that Dolores's page says the court is closed on Fridays, so the Monday is right there.
   - It matters only for a court whose page leaves Friday out without saying "closed", as Kiowa's does. This is a check, not a known error.
2. **Notes only:** the returns notes' "or one week before Columbus Day" in the 3-on-52 description covers no filing day. The Monday a week before Columbus Day is always Cabrini Day, a legal holiday. Those Mondays are already counted as "one or two weeks before a Monday legal holiday". It can be dropped at sync. The count is right.
3. **Decision log, at sync:** note findings 1-3. The drafting section's "a Friday is never such a day" bullet stays superseded.
4. **The drafter's leads stand:**
   - the Kiowa sheriff's civil practice (Chrome);
   - the 2027 eves (perhaps Thursday, December 23 and 30, 2027);
   - the virtual page's layout quirk;
   - the 15th JD notes tidy-up after merge;
   - Baca and Prowers still miss the December 24 and 31, 2026 noon closings (targeted fix).
