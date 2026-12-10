# [Court research] Closure steps for seven counties: independent check, round 2 (2026-12-10)

Checker's report on the 19 rows as applied in `ad9ad32` (the drafter's 78 edits as revised by round 1): Montrose, Delta, Larimer, Alamosa, Boulder, La Plata and Fremont. Nothing in the live files was changed. The proposed edits are in `/tmp/claude-1000/s/073765674145/scratchpad/c72/tools/edits-c7-r2.json`.

**Result: 0 serious, 2 minor.**
- Round 1's eviction-mailing sentences are right in all six rows. Each one gives Thursday, December 24, 2026 (and in Larimer, Thursday, December 31) for a filing the day before, whatever the court's closure. None of them contradicts its row's count-back or legal-holiday sentences.
- La Plata's "though not for the eviction mailing (below)" reads plainly, and so does the "Also:" sentence it points to.
- Every step meets the statute's day on every reading, and narrowed steps miss. All 363 weekday-and-date pairs are right, and all 272 quote pieces are on their saved pages.
- The two minor findings are a missing citation in Larimer's fed-return-date row and a pointer in Boulder's eviction row that leaves out the mailing.
- Apply `edits-c7-r2.json`: 6 edits to 2 rows.

## What I read

- **The statutes, whole** (`~/local-corpus-build/CO/_state/statutes/`):
  - **C.R.S. 24-11-101(1)-(3)** (title 24, lines 27485-27540):
    - The list of legal holidays has New Year's Day, Christmas, Cabrini Day (first Monday in October) and "any day appointed or recommended by the governor ... or the president ... as a day of fasting or prayer or thanksgiving". December 24 and 31 aren't on it.
    - Under (2), a Sunday holiday moves to the Monday. A return on a holiday "shall stand continued to the next succeeding day at the same time and place, unless the next day is Sunday".
  - **24-11-110** (line 27660): a filing, appearance or return due "on any day when the public office concerned is closed, or on a Saturday" "shall stand continued to the next succeeding full business day at such public office at the same time and place".
  - **13-40-112(1)-(4)** (title 13, line 58915):
    - (2): with posting, the plaintiff mails "no later than the next business day following the day on which the plaintiff files the complaint".
    - (3): service at least seven days before the appearance.
    - (4): "'business days' means any calendar day excluding Saturdays, Sundays, and legal holidays".
- **C.R.C.P. 306(a)-(b)** (`rules/lexis/crcp-306.txt`):
  - It applies to periods set "by an applicable statute" too.
  - A last day moves "backward when measured before an event".
  - Its "legal holiday" includes Columbus Day and "any other day except Saturday or Sunday when the court is closed".
- **The announcement** (`courts/custer/txt/closures-christmas-new-year.txt`, lines 107-130). On December 24:
  - 6th, 12th and 20th JDs: in the all-day list.
  - 7th JD: "closed all day. Delta County Courts and Probation will close at noon."
  - 8th JD: "will close at noon".
  - 11th JD: "Combined Courts will be closed."

  On December 31, the 8th JD is the only one of these districts listed ("will close at noon").
- **The county pages:**
  - Montrose, Delta and Boulder say "Operating as normal."
  - Alamosa posts nothing.
  - Larimer lists December 11 (12:30 PM at the Justice Center, 12:00 PM in Loveland, "All Court Proceedings will be held as scheduled"), "Thursday, December 24, 2026 - Closed beginning at 12 PM", December 25 and January 1.
  - La Plata lists "Closed for the legal holiday:", with December 24 "(court will hold new advisements at 1:30pm)".
  - Fremont lists November 27, "December 10, 2026 @ 3:00" and December 24.
  - Boulder's Evictions page lists the Friday no-hearing dates.
- **The district orders, whole:**
  - 7th JD AO 2016-05 (`montrose/txt/media-19113.txt`).
  - 8th JD AO 2016-7 (`larimer/txt/cjo-2016-07-closures.txt`).
  - 12th JD AO 2016-06 (`alamosa/txt/media-17352.txt`, titled for closures "on an Emergency basis").
  - 11th JD Directive 16-05 (`fremont/txt/cjo-16-05.txt`, II.C "to ask that they be added to the days docket or arrange a rescheduling").
  - 20th JD AO 03-105 (`boulder/txt/ao-03-105-weather.txt`, the weather line "(720) 664-1466 after 6:00 a.m.").

  Each row's summary of its order matches.
- **The 19 rows**, read whole (rule, quote, citation, notes), and the four counties' sheriff mailing lines:
  - `crt-co-montrose-sheriff-eviction-service`
  - `crt-co-delta-sheriff-eviction-papers`
  - `crt-co-larimer-sheriff-service-request`
  - `crt-co-boulder-sheriff-civil-service`, and `crt-co-boulder-fed-filing-deadline-cap`
  - Alamosa's, Fremont's and La Plata's sheriff rows
- **Round 1's report** and the decision-log section, and `docs/court-research.md`.

## My own tools (written before opening either earlier tool set)

All in `/tmp/claude-1000/s/073765674145/scratchpad/c72/tools/`:
- **`cal.py`:** the 24-11-101(1) list, with a Sunday holiday moved to the Monday, and the Rule 306(a) count back.
- **`dates.py`:** every weekday-and-date pair.
- **`quotes.py`:** every quote piece, split at "[...]", against all saved `.txt` pages and titles 13 and 24.
- **`sim.py`:** the continuance step.
- **`mailing.py`:** the 13-40-112(4) mailing day.

**Count back** (all match the rows):
- **December 24 closed.** Each of these moves back to Wednesday, December 23:
  - 7 days before Thursday, December 31;
  - 14 days before Thursday, January 7 or Friday, January 8;
  - 15 days before Friday, January 8 or Monday, January 11.

  If December 24 counted as open, each would move back only to December 24.
- **December 24 and 31 closed (Larimer).** Each of these moves back to Wednesday, December 30:
  - 7 days before Thursday, January 7 or Friday, January 8;
  - 14 days before Thursday, January 14 or Friday, January 15;
  - 15 days before Friday, January 15.
- **Unaffected:**
  - 14 days before Monday, January 11, and 7 days before Monday, January 4, are Monday, December 28.
  - 7 days before Friday, January 8 is Thursday, December 31, open everywhere but Larimer (Boulder's Friday eviction returns).
  - 7 days before Wednesday, December 30, and 14 days before Wednesday, January 6, are December 23 (Alamosa's Wednesdays).

**The mailing** (`mailing.py`):
- **Under 13-40-112(4):**
  - a filing on Wednesday, December 23 is mailed by Thursday, December 24 (all seven courts);
  - one on Wednesday, December 30 is mailed by Thursday, December 31 (Larimer).
- **The rows give exactly those days.**
- **Negative control:** counting the closed day as a legal holiday under Rule 306(a)(2) gives Monday, December 28 and Monday, January 4. Both are late, so the "though not for the eviction mailing" and "still business days" sentences are needed.
- **Mailing earlier is always safe.** Some readers may take Rule 306(a)(2)'s "legal holiday" into 13-40-112(4), and a proclamation could make a day a holiday. Either would only move the deadline later. So "that day or at the latest on Thursday" is on time on every reading.

**Simulator** (`sim.py`):
- **Set days:** every weekday from December 1, 2026 through January 29, 2027, at nine times from 8:00 a.m. to 4:00 p.m.
- **Closures:**
  - the set day is closed by a holiday, the posted closure, or a closure found on the day (all day, from noon or from 3:00 p.m.);
  - none, one or two further found closures (each of the three kinds) on any of the next six non-holiday weekdays.
- **Readings (80):**
  - a short day is a full business day or not;
  - a day 24-11-101(2) reaches that is open but not full holds the matter or not;
  - a matter set on a holiday goes on under 24-11-101(2) or 24-11-110;
  - a holiday reached along the way takes 24-11-101(2)'s next day or not;
  - a part-day closing makes only the later times closed, or the whole day closed, or the day not closed at all. On the last of these, an afternoon matter is dropped as reset by the court.
- **The step as the rows state it:** every weekday that isn't a 24-11-101 holiday and isn't posted closed at that time.

| Pattern | Cases | Misses | Most days attended after the set day |
|---|---|---|---|
| All day December 24 (Montrose, Alamosa, Boulder, La Plata, Fremont) | 4,222,240 | 0 | 3 |
| Noon December 24 (Delta) | 4,201,048 | 0 | 4 |
| Noon December 24 and 31 (Larimer) | 4,145,360 | 0 | 4 |

**Negative controls** (the statute's days unchanged, the step narrowed):

| Narrowed step | Pattern | Misses | First miss |
|---|---|---|---|
| Attend only the first day after | all day | 1,118,368 | December 1 at 8:00 a.m., closure December 2: the statute's day is December 3 |
| Attend two days only | all day / Delta | 193,872 / 203,248 | December 1, closures December 2 and 3: the statute's day is December 4 |
| Skip December 31 | all day / Larimer | 99,096 / 9,856 | December 28, closures December 29 and 30: the statute's day is December 31 (Larimer: a morning time) |
| Skip the posted day at every time | Delta / Larimer | 9,856 / 19,712 | December 21 at 8:00 a.m., closures December 22 and 23, a short day counted full: the statute's day is December 24 |

**Stated examples:** all match the simulator and the text.
- December 24 at an all-day court goes to Monday, December 28.
- January 1 goes to Monday, January 4.
- At Delta and Larimer, an afternoon time on December 24 goes to December 28.
- Larimer's afternoon time on December 31 goes to January 4.
- A morning time carried onto either Thursday is attended that morning, then on the Monday.
- November 23, 2027 is followed by Wednesday the 24th, Friday the 26th and Monday the 29th.
- Friday, November 10, 2028.

**Dates:** 363 weekday-and-date pairs in the 19 rows' rule and notes text, all right. Each year was taken from the text after the pair. The only pairs without a year are in the quote fields: the announcement's own "Thursday, Dec. 24" and "Thursday, Dec. 31".

**Quotes:** 272 pieces in the 19 quote fields (158 new in this fix), all found word for word, whitespace and quote marks normalized. I checked the county-specific pieces on their own county's page:
- Montrose, Delta and Boulder: "Operating as normal."
- Larimer: "Closed beginning at 12 PM".
- La Plata and Fremont: their closure lists.

**Pointers:** 231 row ids in the new text, all present. The five mailing sentences point to each county's own sheriff row.

## Round 1's revisions, checked first

- **The mailing sentences** (Montrose, Delta and Boulder returns rows; Larimer civil-settings and fed-return-date; La Plata closures):
  - **Plain reading:** each reads plainly ("mail the summons and complaint first-class to the tenant at the premises that day or at the latest on Thursday, December 24, 2026, without waiting for the court to reopen").
  - **The reason:** each gives the statute's reason, quoted correctly ("'Saturdays, Sundays, and legal holidays'").
  - **The closure:** each gives that court's closure as the row states it. Montrose and Boulder say "closed that day", Delta "closes at noon that day", Larimer "close at noon those days" and La Plata "closed that day".
  - **No contradiction:** each says the day is still treated as closed when counting back, so nothing contradicts the row's count-back sentence. Delta and Larimer's "don't count on the noon closing to move a deadline of yours that ends that day" points the same way.
  - **Larimer:** the "Wednesday, December 23 or Wednesday, December 30 ... Thursday, December 24 or Thursday, December 31" pairing reads as respective.
- **La Plata:**
  - The Rule 306(a)(2) sentence now ends "though not for the eviction mailing (below)". The "Also: the eviction mailing counts days differently ..." sentence follows the older "count the listed closed days ... as legal holidays" instruction. Together they can't be read as telling the landlord to mail on December 28.
  - M2's "closed all day that day apart from the new advisements the page lists" matches the page.
- **Fremont:** "to ask to be added to that day's docket or to arrange a rescheduling" matches 16-05 II.C, in both places.
- **Dated notes:** the seven "Check round 1" notes say what changed.
- **Alamosa, Fremont, La Plata sheriff rows:** their mailing lines say "the next weekday that isn't a legal holiday, even if the court is closed or closes early that day". That gives December 24, so no sentence was needed there. Round 1 was right.

## Findings

### M1 (minor): Larimer fed-return-date, "neither is a legal holiday" without 24-11-101(1)
- **What's wrong:** the new sentence "Those Thursdays are still business days ..., since neither is a legal holiday (C.R.S. 13-40-112(4))" rests on the legal holiday list in 24-11-101(1). This row neither cites nor quotes that list. Every other row with the mailing sentence does.
- **Revision (edits 1-4):**
  - the rule's parenthesis becomes "(C.R.S. 13-40-112(4); 24-11-101(1))";
  - the quote adds the 24-11-101(1) pieces the other rows use;
  - the citation adds "24-11-101(1)";
  - a dated note.

### M2 (minor): Boulder's eviction row points to the closure facts but not to the mailing
- **What's wrong:** `crt-co-boulder-fed-return-mediation` is the Boulder eviction row, and it now names the all-day December 24 closure. It points to `crt-co-boulder-civil-returns` only for "the service count back ... and the step". The mailing sentence for a December 23 filing is in that row, but a landlord reading the eviction row wouldn't know to look for it there. The sheriff row's bare "by the next business day" is what they would find.
  - This is the case the mailing-step check's scope test describes: a row that names a closing, next to a bare mailing line.
  - The practical risk is small, since a Boulder eviction filed December 23 has no ordinary Friday return 7 to 14 days out (January 1 has no hearings).
- **Revision (edits 5-6):**
  - the pointer now reads "gives the service count back around it, the eviction mailing (for a filing on Wednesday, December 23, 2026, by Thursday, December 24, 2026, though the court is closed that day), and the step ...";
  - a dated note.

### Checked and right (no change)
- **Holiday sentences:** the legal-holiday sentences in all seven step rows match 24-11-101(1), and each says December 24 and 31 aren't on the list unless proclaimed.
- **Noon closings:** Delta's and Larimer's "for the courts" sentences on a noon closing are stated as open, with the cautious course.
- **Larimer clerk-filing:** "a last day on either moves back to the Wednesday before" is right. A last day of January 1, 2 or 3 (7 days before a Friday, January 8 e-filed return) moves back to December 31 under Rule 306 and then to December 30 under the row's own instruction, so the shorthand composes correctly.
- **District orders:** each step's use of its order matches the order:
  - Montrose and Delta under 2016-05 (mailed notice, call after the closure);
  - Larimer under 2016-7 (next business day, or the window on the first business day);
  - Alamosa under 2016-06 (emergency closure only, three dates, the window);
  - Fremont under 16-05;
  - Boulder under 03-105.

  Each keeps the statute above the order.
- **Nothing beyond the saved pages, the orders or the statutes**, and nothing readable as the opposite.

## Applying

- **Apply** `/tmp/claude-1000/s/073765674145/scratchpad/c72/tools/edits-c7-r2.json` (6 edits, 2 rows; SHA-256 `a3bf4dbe02cbe3b9...`, built by `c72/tools/make_r2.py`).
- **Tested on scratch copies** of the live files (live `court-rules-CO.csv` SHA-256 `fd07eb59f1bf6de5...`, the `ad9ad32` version):
  - `python3 -I .../bp1/tools/apply_r1.py` printed "ok 6".
  - Two rows changed: `crt-co-larimer-fed-return-date` in rule, quote, citation and notes; `crt-co-boulder-fed-return-mediation` in rule and notes.
  - The contacts copy is byte-identical.
  - The new quote pieces are found in title 24, and the new date pairs are right.
- **Check scripts,** run in a scratch mirror (copies of the scripts, links to the rest):
  - `check-court-research.py CO`: "CO: 151 courts, 1003 rule rows", OK.
  - `check-court-contacts.py CO`: OK.
- **Clean-up:** the CSV copies, row dumps and the mirror were deleted. `c72/tools/` and `c72/out/` (simulator results) are kept. Nothing of mine is running.

Round 2 has no serious finding, so no round 3 is needed. Once the two minor edits are applied and read, the fix can close.

## For Claude Code's rule 80 read

- **C.R.S. 13-40-112(2), (4) and 24-11-101(1)**, against the mailing sentences in:
  - Montrose returns, Delta returns and Boulder civil-returns;
  - Larimer civil-settings and fed-return-date (with M1's added citation);
  - La Plata closures (the "Also:" sentence and "though not for the eviction mailing").
- **Rule 306(a)(2)'s "any other day except Saturday or Sunday when the court is closed"**, against La Plata's "counts as a legal holiday under Rule 306(a)(2) when counting a deadline ... though not for the eviction mailing".
- **The announcement's December 24 and December 31 lines** (7th JD with Delta at noon, 8th JD at noon both days), against Delta returns, Larimer civil-settings and M2's "though the court is closed that day" for the 20th JD.

## Leads (outside this fix, unchanged from round 1)

- **The bare mailing lines** in the four sheriff rows and Boulder's fed-filing-deadline-cap could take the mailing-step gloss in a consistency pass.
- **Mailing earlier is always safe.** If the President closes federal offices on December 24, 2026 (as in recent years), that isn't a 24-11-101(1) day "of fasting or prayer or thanksgiving". Mailing on December 23 avoids any doubt about the post office.
- **Larimer's county page posts only December 24.** Re-read it before December 31.
