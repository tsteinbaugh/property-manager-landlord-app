# Independent check, round 3 of 3 (SOP rule 80): Kiowa County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-kiowa.csv` (9 rows, all NEEDS_REVIEW; rounds 1 and 2 applied in a38494d and c5f1a6c): 8 rows for Kiowa County Court and 1 for its Small Claims Division. I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/kiowa/CONTACTS-PROPOSED.csv`.

I checked on 2026-12-10 from disk only and didn't draft the rows. I fetched nothing, ran no backend tests, made no git writes, and edited nothing in the repo but this report. I read:
- every row whole (rule, quote, citation, notes) and every contact whole;
- `docs/court-research.md`;
- the decision log's Kiowa sections (drafting, round 1 applied, round 2 applied);
- the round 1 and round 2 reports, and `git log -p` of the staging file;
- every saved Kiowa page (HTML and `txt/`) and the shared copies the rows use: `baca/txt/jdf4.txt`, `prowers/txt/transcript-request-6588.txt`, `prowers/txt/sherlocks.txt`, `prowers/txt/contact-list-public-2024-09.txt`, `eagle/txt/e-filing-non-attorneys.txt`, `rules/lexis/`, and C.R.S. titles 13, 24, 30 and 38;
- the VERIFIED Cheyenne rows (word-diffed against every Kiowa `rule`), and the VERIFIED Jackson and Dolores rows for consistency.

I wrote my own calendar model, continuance test, date checker and quote checker (in `ki3/tools/`) before opening anything in the drafter's `calc/` or `tools/` or the earlier checkers' `ki1/` and `ki2/`, and I didn't open those afterwards. I compared results only against the rows' notes, the decision log and the earlier reports.

**Counts: 9 checked. OK 8, SERIOUS 0, MINOR 2 (one in the returns `notes`; one in the `hours` of 5 contacts).** There is 1 staging edit (notes only) and there are 5 contact edits. No landlord-facing `rule` text changes.

| Row | Result |
|---|---|
| crt-co-kiowa-clerk-filing | OK |
| crt-co-kiowa-closures | OK |
| crt-co-kiowa-returns-not-published | MINOR (finding 1, notes only) |
| crt-co-kiowa-remote | OK |
| crt-co-kiowa-self-help | OK |
| crt-co-kiowa-mediation-not-published | OK |
| crt-co-kiowa-sheriff-service-not-published | OK |
| crt-co-kiowa-sheriff-writ-not-published | OK |
| crt-co-kiowa-sc-not-published | OK |
| Contacts (6) | MINOR (finding 2, the `hours` of 5 rows); otherwise OK |

**Recommendation:** the unit can be VERIFIED and merged once the two minor edits are applied (or without them; neither changes a step a landlord follows in a `rule`). This is the last round. The rule 80 read and the spot-check below come first.

## Findings

### 1. MINOR, returns-not-published `notes`: "or one week before Columbus Day" describes no filing day

Round 2 raised this as a lead; I confirmed it.
- The notes explain the 52 filing days where the latest return leaves 3 days to serve as "all Mondays one or two weeks before a Monday legal holiday or a 2029 noon closing, or one week before Columbus Day".
- The Monday one week before Columbus Day is always Cabrini Day, a legal holiday, so it isn't a filing day.
- My own model gives the causes of all 52:
  - 24 are two weeks before a Monday legal holiday;
  - 20 are one week before one;
  - 4 are one week before Cabrini Day, which makes them two weeks before Columbus Day too;
  - 1 is one and two weeks before a holiday;
  - 3 involve the 2029 noon closings.
- None needs the Columbus clause. The count is right.

**Fix:**
- Old: `a 2029 noon closing, or one week before Columbus Day: the latest return`
- New: `a 2029 noon closing: the latest return`

The decision log's drafting-section phrase for the same count was already superseded by round 1. It can be left or tidied at sync.

### 2. MINOR, the `hours` of 5 contacts: the Friday parenthesis names only one of the three times a landlord must attend on a Friday

**The problem.** Round 2 put this text into the Kiowa clerk, courthouse and small claims clerk rows and the two 15th JD Kiowa rows: "no Friday hours are posted (treated as closed for filing and counting back, but attended when a closure continues a matter, crt-co-kiowa-closures)".
- The rows send the landlord to court on a Friday in three cases:
  - a matter continued after a closure (the closures continuance step);
  - a matter the court itself sets on a Friday ("it stands as set");
  - the Friday after a return or hearing set on the National Day of Prayer that isn't heard that day (the returns and small claims parenthesis).
- The contact names only the first. A landlord who reads only the contact might read "treated as closed ... but attended when a closure continues a matter" as the full list.
- A court-set Friday date is printed on the landlord's own papers, so the risk is small. The day-of-prayer case is not a "closure" in the rows' sense (the court is open that day), so the contact's wording doesn't cover it.

**Fix (all 5 rows; the text is found once in each):**
- Old: `no Friday hours are posted (treated as closed for filing and counting back, but attended when a closure continues a matter, crt-co-kiowa-closures)`
- New: `no Friday hours are posted (treated as closed for filing and counting back, but attended when the court sets a matter on one or a closure or holiday may carry a matter to one, crt-co-kiowa-closures)`

The fixed copies are `ki3/out/fixed.csv` and `ki3/out/fixed-contacts.csv`, made by `ki3/tools/apply3.py`. The script:
- refuses any edit whose old text isn't found exactly once in its field;
- checks that both inputs round-trip byte for byte before writing (staging LF, contacts as they are);
- expects exactly 5 contact edits.

A field-by-field diff confirms that only the returns row's `notes` and the 5 `hours` cells changed.

## The Friday read: every sentence that says what to do on a Friday

I read each one as a landlord would, under both readings: a Friday is a business day, or it isn't.

| Where | What it says | Both readings |
|---|---|---|
| closures, the Friday sentence | Fridays are closed for counting back and for choosing a day to file or appear; attend a Friday when a closure continues a matter | Safe. The direction is unambiguous since round 2. |
| closures, "for a landlord", filing | File Monday to Thursday within the posted hours, and by noon on December 24 and 31, 2026 | Only removes options |
| closures, a paper due on a Friday | File by the Thursday (January 15 to 14, 2027; December 25, 2026 and January 1, 2027 to noon on December 24 and 31) | Earlier than Rule 306(a) on either reading |
| closures, returns and small claims, count back | Count back past every Friday, as well as weekends, legal holidays, the day of prayer, Columbus Day and the posted and assumed noon closings | Only moves deadlines earlier |
| closures, a court-set Friday | "it stands as set: be at the courthouse at the set time" (December 3, 2027 and January 8, 2027 count back to Wednesday, November 24, 2027 and December 30, 2026) | Attended on either reading |
| closures, mailing | Mail by the next weekday that isn't a legal holiday; a Thursday filing is mailed by the Friday | Right. 13-40-112(4)'s business days exclude only Saturdays, Sundays and legal holidays (read in title 13). |
| closures, continuance | "a Friday is such a weekday unless it is a legal holiday or a posted closure: attend it"; "every Friday," heads the list of days attended | Safe (test below). Round 2's wording reads the right way round. |
| returns and small claims, day of prayer | If a return or hearing set on it isn't heard that day, attend "the next day, the Friday", then the continuance step | Safe. The day of prayer is a Thursday, and the Friday after it (May 7, 2027; May 5, 2028; May 4, 2029; May 3, 2030) is never a legal holiday or a posted closure. |
| returns, money appearance | Choose a Monday to Thursday the court is open all day, not the day of prayer | Only removes options |
| small claims, filing | File at the clerk's office Monday to Thursday, or by mail | Only removes options |
| clerk-filing | File Monday to Thursday, 8:00 to noon or 12:30 to 4:30, by noon on December 24 and 31, 2026 | Only removes options |
| remote | JDF 105 at least 48 hours ahead | Safe. For a Monday court date, 48 hours ahead falls on the weekend, so a counter filing has to be in by the Thursday. The row's "well before the court date" and its fallback ("be ready to appear in person" if nothing has confirmed remote attendance by the day before) keep it safe on either reading. It matches the VERIFIED Jackson and Dolores rows. No change. |
| contacts, hours | See finding 2 | Minor |

**What about "file the return before the return day"?** For a Monday return, this rules out a Friday counter filing if the court is closed. The closures row's general "file on a Monday to Thursday" covers it, and e-filing is open for later eviction papers. The VERIFIED Jackson and Dolores rows use the same words. No change.

**The noon closings:** they count as closed when counting back. They are never relied on to extend the landlord's own deadline ("file it by noon that day"). In the continuance step a morning time is attended that morning, and an afternoon time goes on to the next day. This is right on every reading of "full business day".

**Columbus Day** is a filing and return day. It is skipped when counting back (Rule 306(a)(2) names it) and attended in the continuance step. When it is the next weekday after filing, the mailing is done that day. This is right under 24-11-101 and Rule 306(a)(2).

## My own models

**Calendar (`tools/cal3.py`, built first).** It uses:
- the 24-11-101(1) holidays, with Cabrini Day as the first Monday in October, and (2)'s Sunday rule (a Saturday holiday doesn't move);
- the day of prayer as the first Thursday in May, and Columbus Day as the second Monday in October;
- the posted closings: noon on December 24 and 31, 2026; all day on December 25, 2026, January 1, 2027, and June 18, December 24 and December 31, 2027;
- in model B only, assumed noon closings on December 24 and 31 on a later Monday to Thursday (Monday, December 24 and 31, 2029; Tuesday, December 24 and 31, 2030);
- every Friday not countable when counting back.

**Model B, all matching the notes and the log:**
- 811 filing days.
- Return days per window: 2 to 5. There are 2 on 4 filing days (December 17 and 18 of 2029 and 2030) and 3 on 14.
- Latest return, days left to serve: 7 on 722 filing days, 6 on 33, 5 on 2 (December 11 and 18, 2030), 3 on 52 (all Mondays) and 2 on 2 (Tuesday, December 11 and 18, 2029).
- Earliest return: 0 days on 753 filing days. On 11 there is no countable day: the 4 Columbus Days, the 4 Days of Prayer, and December 31 of 2026, 2029 and 2030.
- 14 filing days aren't countable themselves: those 11 plus December 24 of 2026, 2029 and 2030. So the filing-day step's list is complete.
- Money cases: 49 days to serve on 714 filing days, 44 to 48 on the rest.

**Model A** (the posted 2026 noon closings counted as open, a return allowed on the day of prayer):
- 3 to 5 return days per window;
- latest return 7/6/3 days on 735/27/49 filing days;
- no countable day on 8.

This matches.

**Continuance test (`tools/contin3.py`).**
- Every weekday from December 7, 2026 through December 31, 2030 is taken as a day the court turns out to be closed (a Friday included, for a court-set Friday matter), at a morning and an afternoon time.
- I varied:
  - a Friday a business day or not;
  - a posted noon closing a full business day for a morning time or not;
  - the day of prayer a legal holiday or not;
  - Columbus Day a legal holiday or not;
  - each unposted day within 16 days (the Thanksgiving Wednesday, the Friday after Thanksgiving, the later December 24 and 31, and the Fridays before an unposted Saturday holiday such as November 10, 2028): open, noon unposted, noon posted, closed unposted or closed posted;
  - a further unposted closure on none or one of the next four Monday-to-Thursday days.
- The statute's day is the first later day that is a full business day at that time. This uses 24-11-110, and 24-11-101(2)'s next succeeding day, which goes on under 24-11-110 when that day isn't a business day.
- **Results, 432,320 cases:**
  - The course as written (Fridays attended unless a legal holiday or a posted closure): **0 misses**. The first day attended is never later than the statute's day. Without a further closure, at most 3 days are attended (May 6, 7 and 10, 2027, after a closure on Wednesday, May 5).
  - The same course with Fridays skipped: 51,296 misses, all under the reading that a Friday is a business day. This confirms the round 1 and 2 fixes are needed and now work.

**Dates (`tools/dates3.py`):** 142 weekday-and-date pairs in every `rule`, `notes` and contact field, and 0 wrong. The 7 the script flagged were its own year guesses (January 14 and 15, May 5, June 18 and October 7, 2027; December 31, 2026), each read in context and right.

I also worked every example by hand:
- Count back: January 25, October 18 and May 13, 2027; December 31, 2026; January 7, 2027 (eviction and money); January 14, 2027 (money); July 11, 2028; December 31, 2029; January 7, 2030; the court-set Friday returns December 3, 2027 and January 8, 2027.
- Due dates: January 15, 2027; December 25, 2026 and January 1, 2027; Thanksgiving 2027.
- Mailing: December 23, 30 and 31, 2026; June 17, December 23 and December 30, 2027.
- Continuance: January 18, 2027; the afternoons of December 24 and December 31, 2026, and Christmas Day 2026; December 23 and December 30, 2026, morning and afternoon; December 24, 2027; May 5, November 23 and June 17, 2027.
- Small claims: October 26, 2027; January 11 and February 2, 2027; January 8 and 15, 2030.

## Quotes, hashes, sources

- **SHA-256:** all 12 files in `SOURCES.txt` match.
  - `virtual-courtrooms.html` and `livestream-virtual.html` are byte-identical.
  - `collections-d15.html`, `holidays.html`, `closures-christmas-new-year.html` and `transcript-request.html` are byte-identical to the Cheyenne copies.
- **Quotes** (`tools/qc3.py`, `python3 -I`, sources as arguments; it strips HTML, folds quotes and dashes, collapses whitespace and drops CRS page headers):
  - 182 of 182 pieces were found. 180 matched exactly; the other 2 are the known line-break hyphens in "victim-survivor" (13-40-110(3.5), 13-40-122(1)(a.5)).
  - All 60 single-quoted passages in the `rule` fields are in their row's quote.
  - The sources were the Kiowa files plus only the named shared files.
- **Planted near misses: 66 of 66 caught** (`tools/neg3.txt`). They include:
  - Kiowa facts: Monday-Friday hours, a 1:00 lunch end, an 8:30 opening, a 5:00 close, a Friday line, a Monday-Friday Kiowa window, a 12-1 lunch, "1305 N. Goff Street" with the PO Box, a transposed street number, PO Box or ZIP, transposed phone, fax and pay-by-phone numbers;
  - people and divisions: the clerk's titles without Jury Commissioner, a misspelled email, "Dawn S. James", Division B;
  - the virtual page: a spaced or transposed Division A code, the code under Courtroom A, a wrong dial-in, "virtual unless" or "otherwise granted" in the Highlights sentence, "approval from the judge", a wrong bond time or room number;
  - closures: a 3 p.m. or all-day 15th JD closure, a posted day after Thanksgiving, Columbus Day or December 23, 2027, a Monday July 4, 2027;
  - other pages: a $35 plan fee, a Suite 101 or 8341 investigator, the coordinator at 8928 on the current page or 8929 on the 2024 list, e-filing with a fee waiver, starting an eviction in CCE, "will be provided", a $25 audio line;
  - statutes: business days without legal holidays, "next succeeding business day" for "full business day", "same hour", Cabrini and Columbus Days swapped, "when the court is open", a 5-day window and service, 21 days' money service, 10 days' small claims service, a 10-day magistrate objection, a fee-free tape, $40, $25 and $300 limits, a 45-day writ, a 14-day execution wait, 10 days to object to mediation, ten total units, $15 extra papers, a ten-day lien notice, a sixty-day abandonment period.
- **Court facts read against the pages:** all of these match:
  - the hours (Monday to Thursday only, on the location page and the collections page);
  - the addresses (1305 Goff Street with PO Box 353; the window line "1305 N. Goff St.");
  - the phone and fax numbers, and the Additional Info and Highlights sentences;
  - Judges and Staff (James, Division A; the empty Magistrate heading; Lawrence's titles and email; Chandler at 8929);
  - the virtual page (the code 25929054379 under the room-less first listing, none under Courtroom A; D 25983954440; J 2596 349 6269);
  - the bond page (Saturday at 4:00 p.m.; room 2596 576 5704);
  - the announcement (the 15th JD closes at noon on both December 24 and December 31, 2026);
  - the 2027 list;
  - the 2024 list's 719-336-8928.
- **Word diff against the VERIFIED Cheyenne rows:**
  - mediation, sheriff service and sheriff writ: only the county name and pointers changed;
  - self-help: only Kiowa's facts changed;
  - the others: the Kiowa facts and the intended Monday-to-Thursday and Friday sentences.
  - No Cheyenne court fact survives in any `rule`.
- **Exceptions kept; nothing beyond the sources.** These are all kept:
  - 13-40-110(1)(a), (d); 13-40-112(1)-(4); 13-40-113(4)(a), (c); 13-40-113.5(1)(a), (b), (e), (2); 13-40-122(1)(a)-(b), (a.5);
  - 13-22-311(1), (3), (4); 13-6-407(2)(b); 13-6-411.5(2);
  - Rule 312(a)'s "Except as otherwise provided"; Rule 306(a)(2)'s "any other day";
  - the 30-1-104 and 30-1-105.5 open questions.

  Points only the courts could settle are stated so, each with a cautious course:
  - Fridays, the noon closings, the day of prayer and Columbus Day;
  - the 2027 Fridays for mailing;
  - the fee-waiver e-filing line;
  - 13-6-411.5(2) for a landlord's claim;
  - the sheriff fee questions, and the lien and (gg) limits.

  No research or team notes are in any `rule`. No row sends the landlord to the clerk with questions.

## Scripts

These ran on a scratch copy (`ki3/repo/`, since deleted; the clause library symlinked read-only) with `out/fixed.csv` in place as `staging/court-kiowa.csv`:
- `check-court-research.py CO`: OK (151 courts, 1,003 rule rows).
- `check-court-contacts.py CO`: OK as is (422 rows), and with the 6 fixed contacts appended (428 rows).

## Spot-check: five high-stakes rules to read against the official text

1. **The Monday-to-Thursday hours.** Location page: "Monday - Thursday 8:00 a.m. to 12:00 p.m., 12:30 p.m. to 4:30 p.m.", with no Friday line and no "closed". Collections page Kiowa window: "Monday - Thursday: 8 a.m. - 4:30 p.m.". This is the basis of every Friday sentence.
2. **The noon closings.** The Christmas and New Year's announcement lists "15th Judicial District (Baca, Cheyenne, Kiowa, and Prowers counties) Courts and Probation Offices will close at noon" under both Thursday, December 24 and Thursday, December 31, 2026.
3. **Continuance.** C.R.S. 24-11-110 ("stand continued to the next succeeding full business day ... at the same time and place") and 24-11-101(2) ("the next succeeding day at the same time and place, unless the next day is Sunday"), against the closures continuance step and its Friday parenthesis.
4. **Mailing.** C.R.S. 13-40-112(2) (mail "no later than the next business day following the day on which the plaintiff files") and (4) ("business days" exclude only Saturdays, Sundays and legal holidays), against "an eviction filed on a Thursday is mailed by the Friday".
5. **Counting back.** C.R.C.P. 306(a)(1)-(2): counting backward for a period before an event, Columbus Day named, and "any other day except Saturday or Sunday when the court is closed". Read against the count back past every Friday and the January 25, 2027 example (serve by Thursday, January 14).

## For the rule 80 read (text last edited)

- **Round 1's edits** (the round 2 report listed them as still unread by Claude Code):
  - the closures `rule`'s Friday sentence;
  - "next weekday";
  - the May 5, November 23 and June 17, 2027 continuance examples;
  - the closures `notes`' Round 1 passage;
  - the returns `notes`' 3-on-52 parenthesis.
- **Round 2's edits:**
  - the closures `rule`'s continuance parenthesis ("in this step a Friday is such a weekday unless it is a legal holiday or a posted closure: attend it, ...") and "every Friday," at the head of the attended-days list;
  - the returns and small claims `rule`s' day-of-prayer parenthesis ("also at the same time on the next day, the Friday, ... and after that as the continuance step in crt-co-kiowa-closures says");
  - the `notes` Friday sentence in clerk-filing, closures, returns and small claims, and the closures Round 2 passage;
  - the `hours` of the 5 contacts.
- **This round's edits, if applied:**
  - the returns `notes`' 3-on-52 parenthesis (finding 1);
  - the `hours` of the 5 contacts (finding 2).

## Leads (none blocks the merge)

1. **The 2027 eves.** In 2027, December 24 and 31 are posted Friday closures. If the 15th JD posts noon closings on Thursday, December 23 and 30, 2027 (as it closed on the eves in 2026), a count back that lands on those days would move to the Wednesday.
   - The rows' general rule covers any closing once it is posted, and they say to watch the announcements.
   - Recheck in November and December 2027, as in the earlier leads. It is the same cross-unit item as the Phillips lead.
2. **The decision log at sync:**
   - note this round;
   - the drafting section's "3 on 52" phrase and the "a Friday is never such a day" bullet stay superseded.
3. **The drafter's leads stand:**
   - the Kiowa sheriff's civil practice (Chrome);
   - the virtual page's layout quirk;
   - the 15th JD notes tidy-up after merge;
   - Baca and Prowers still miss the December 24 and 31, 2026 noon closings (targeted fix).
4. **Other courts with the same Friday gap.** Any other unit whose pages leave out a weekday without saying "closed" needs the Kiowa treatment (Fridays attended in the continuance step and in the day-of-prayer parenthesis). Jackson and Dolores say "closed", so they aren't affected.
