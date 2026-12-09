# Independent check, round 1: Crowley County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-crowley.csv` (8 rows, all NEEDS_REVIEW): 7 rows for Crowley County Court (two of them statute-only sheriff rows) and 1 for its Small Claims Division. I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/crowley/CONTACTS-PROPOSED.csv`.

I checked on 2026-12-08 from disk only. I didn't draft the rows. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I read:
- every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`) and every contact whole;
- `docs/court-research.md`;
- the decision log's "Crowley: drafting (2026-12-08)" section, with its 7 questions;
- the VERIFIED rows the unit copies, from `court-rules-CO.csv`: every `crt-co-bent-*` row, `crt-co-washington-returns`, `crt-co-otero-civil-return-dates` and the four `crt-co-16jd-*` rows. I word-diffed each Crowley row against its Bent source;
- `check-washington-2026-12-08-r1.md`, `-r2.md` and `check-dolores-2026-12-08-r2.md`, for the format and for the kinds of errors found today (a dated course right under only one set of facts; a "next X-day" course right only after one weekday).

I wrote my own quote checker and calendar model before opening `crowley/calc/`. I didn't open `crowley-calendar.py`, `build-crowley-staging.py`, `crowley-rows.py`, `crowley-qcheck.py` or the drafter's negatives.

**Counts: 8 checked. OK 8, MINOR 0, SERIOUS 0. Contacts: 6 checked, 6 OK. A clean round:** 0 staging edits, 0 contact edits. Every stated date, count and tally is right. My model matches all of them.

| Row | Result |
|---|---|
| crt-co-crowley-clerk-filing | OK |
| crt-co-crowley-returns | OK |
| crt-co-crowley-remote | OK |
| crt-co-crowley-self-help | OK |
| crt-co-crowley-mediation-not-published | OK |
| crt-co-crowley-sheriff-service-not-published | OK |
| crt-co-crowley-sheriff-writ-not-published | OK |
| crt-co-crowley-sc-not-published | OK |

No findings. There are two observations below that call for no edit: the small claims count-back and the unposted Friday of November 10, 2028, and the day-of-prayer clause (question 5).

## What I did

**Quotes.** I used my own script (`python3 -I`, paths as arguments): `/tmp/claude-1000/s/247620952700/scratchpad/crowley-r1/tools/qc.py`.
- **Normalization:**
  - NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs, no-break spaces and form feeds handled; whitespace collapsed; a space before closing punctuation dropped.
  - HTML stripped by my own regex (scripts, styles and comments first).
  - C.R.S. page headers cut, and each ANNOTATION block cut up to the next section heading. `rules/lexis/` files cut at their first Annotations line.
  - Each quote split on `[...]`. Each piece tried against three versions of each source: as is, with a line-break hyphen joined, and with the hyphen kept.
- **Sources:**
  - every `crowley/*.html`, with `crowley/txt/*.txt` added only to resolve inline-tag spacing. One piece needed it: "Email:daniel.ramirez@", where the raw HTML has `Email:</span><a ...>` with no space;
  - my own `pdftotext` of `crowley/jdf4.pdf`;
  - the Otero unit's OCR of media/17743 (2021-01), 17553 (2021-02) and 17555 (2021-03), `otero/fed-evictions-info.html` and `otero/location-otero.html`;
  - `eagle/txt/e-filing-non-attorneys.txt`;
  - every `rules/lexis/` file;
  - C.R.S. 2026 titles 13, 18, 24, 30 and 38.
- **Results:**
  - 167/167 pieces found, 0 missing.
  - I attributed each piece to the files that contain it (`tools/attr.py`). Every piece comes from a source in its own row's citation. The sheriff row's enforcement sentence ends "appropriate." and is found only in 2021-03 (media/17555), as the row says.
  - Inside `rule`, 66 single-quoted passages, all in their row's own quote. My regex flagged 4 more, but each is a possessive after ")": "Rule 306(a)(2)'s" twice, "(1)'s" and "(a.5)'s".
- **Planted negatives: 52 near misses, all caught.** The list is my own, in `.../crowley-r1/tools/neg.txt`:
  - the return lines: 9:00 a.m.; "any Monday"; a non-holiday Wednesday; Monday and Thursday, or Tuesday and Wednesday, setting dates; an "FED Return Dates" line;
  - hours and closures: a 4:30 p.m. close; a 1:30 p.m. end to the lunch closing; a Christmas Eve 2026 closure; Columbus Day on the 2027 schedule (two forms); a posted November 10, 2028 closure;
  - transposed phone, fax, meeting-code and dial-in digits, and Room 330;
  - a judge named on Courtroom 1; virtual appearance without approval; Division 1 "designated for County Civil and Eviction cases";
  - a "Registrar" title without "Probate"; Tompkins tagged Crowley only; the self-help phone moved to the Judges and Staff page;
  - 4 PM payment hours; cash accepted by mail; a $35 payment-plan fee;
  - a Crowley-only sheriff enforcement line, and Bent's "The Sheriff or his designees" line;
  - "audio or video" in 2021-01;
  - e-filing in all civil cases; e-filing with a fee waiver; an eviction started in CCE;
  - court closures in 13-40-112(4)'s business days; five days in 13-40-111(1);
  - Indigenous Peoples' Day, or Columbus Day as the first Monday, in Rule 306(a)(2); Columbus Day in 24-11-101(1);
  - "next succeeding business day" in 24-11-110; a "time set by the court" in 24-11-101(2);
  - 21 days and 49 days in Rule 312(a); five days in 13-40-113(4)(a);
  - a defense (not affirmative) in 13-40-110; "three or fewer" homes;
  - $45 service and a $15 additional fee in title 30; the plaintiff's property in 13-6-411.5(2); a $25 audio recording;
  - a 21-year-old process server; fourteen days in 13-40-112(3);
  - audio or video exhibits accepted by email; email filing to "the clerk's email address".
  
  15 positive controls (the true texts of the same passages) were all found.
- **Fixed copy:** no edits, so `.../crowley-r1/fixed.csv` is a byte-identical copy of the staging file (8 rows).

**Image check (question 7).** I rendered page 2 of `otero/media-17553.pdf` (2021-02) myself. Its sentence reads "...and any other security staff or law enforcement officer as necessary and appropriate. This specifically includes enforcement of 18-9-111 and 18-9-117...". That is the same sentence as 2021-03's, word for word, with a period. The OCR's comma is a misread. So "2021-02 says the same" is exact, and pointing to `crt-co-16jd-ao-2021-02-conduct` rather than quoting the OCR is right. 2021-01 (OCR) names no sheriff, so "the sheriff appears in them only as enforcing the courthouse orders" holds for all three orders. None of the three mentions mediation (the only "mediat" hit is "immediately" in 2021-03).

**Calendar: my own model** (`.../crowley-r1/tools/cal.py`, `run.py`, `money.py`, `cont.py`), written before I opened `crowley/calc/`.
- **Holidays:**
  - C.R.S. 24-11-101(1), read in the 2026 text, with a Sunday holiday moved to Monday under (2). A Saturday holiday isn't moved.
  - Rule 306(a)(2)'s Columbus Day, counted as a holiday only when counting back. The courts are open that day.
- **Closures:**
  - posted: December 25, 2026; January 1, 2027; and the Judicial Branch's 2027 Fridays (June 18, December 24 and December 31).
  - assumed: a Friday before a Saturday holiday in an unposted year. Only Friday, November 10, 2028 falls in the range. January 1, 2028's Friday is already posted as December 31, 2027.
  - The December 2026 announcement lists no 16th JD closure on December 24 or 31, 2026, and the county page posts no early closing, so the model has no half days.
- **Filing days:** 1,017 open weekdays from December 7, 2026 through December 31, 2030, 4 of them Columbus Days.
- **Eviction window, any day:**
  - 4 open days on 5 filing days, 5 on 257 and 6 on 755.
  - With the latest open day, service is due 7 days after issue on 937, 6 on 31 and 4 on 49. All 49 four-day cases are Monday filings whose next or second Monday is a holiday or Columbus Day.
- **Monday returns, model B (Columbus Day isn't a "non-holiday Monday"), with model A in brackets:**
  - No open Monday 7 to 14 days out on 125 [105] filing days.
  - With the latest Monday: Monday filings 7 days on 138, Tuesday 6 on 154, Wednesday 5 on 154, Thursday 4 on 151, Friday 3 on 151.
  - In a holiday week: Tuesday 3 on 25 [29], Wednesday 2, Thursday 1, Friday 0 (only the issue day).
  - Monday filings: the nearer Monday leaves only the issue day on 158 of 182 [186]. On the 4 Columbus Days it leaves no countable day.
- **Money cases:**
  - Monday filings 49 days on 128, Tuesday 48 on 150, Wednesday 47 on 150, Thursday 46 on 148, Friday 45 on 149.
  - 3 days less on 29 per weekday (27 Fridays); 7 less on 23 (22 Thursdays); 10 less on 2 per weekday (April 17-21 and November 13-17, 2028: a passed-over Monday plus a holiday Monday two weeks before); 14 less on 5 per weekday.
  - The 14-less dates are the row's: August 9-13, 2027; August 7-11, 2028; October 30-November 3, 2028; August 6-10, 2029; August 12-16, 2030.
  - Every filing day has a Monday.
- **Examples, all right:**
  - count back: October 18, 2027 → October 8; June 25, 2027 → June 17; January 24, 2028 → January 14, 2028;
  - money: February 1, 2027 → January 15; October 25, 2027 → October 8;
  - August 9 through 13, 2027: latest Monday September 27, served by September 13;
  - January 5-8, 2027: the only Monday in reach is MLK Day, January 18;
  - small claims: January 10, 2028 → December 23, 2027.
- **Continuance after a closure, every weekday (question 3):**
  - I took every weekday from December 7, 2026 through 2030 as a closure or holiday, at 8:30 a.m. and at 1:30 p.m. That is 2,124 cases, each run in two worlds: November 10, 2028 closed or open.
  - For each case I computed the day the law gives:
    - a legal holiday: 24-11-101(2)'s "next succeeding day", or the next business day after a Sunday, then 24-11-110 for a Saturday or a closed day;
    - any other closure: 24-11-110's "next succeeding full business day".
  - The course gives the next weekday the court is open, with unposted closures attended. In every case its first day is never later than the statute's day, and the course reaches the statute's day: **0 misses.**
  - I ran the same 4,248 world-cases again with an unposted emergency closure on the course's first day, and on its first two days: 0 misses.
  - The examples are right in both worlds: January 18, 2027 → January 19; July 4, 2029 → July 5; December 24, 2027 → December 27; a closure on Thursday, November 9, 2028 → Friday, November 10 if open, else Monday, November 13.
  - After comparing, I opened `crowley/calc/model-a.out` and `model-b.out`. Every tally, list and dated line agrees with mine.

**Word diffs against the VERIFIED Bent rows:**
- **Self-help, mediation and writ:** only Bent → Crowley, Las Animas → Ordway, "four" → "three" orders, and the firearms pointer dropped. The writ quote's "&" → "and" follows Crowley's own Quick Links text.
- **Clerk:**
  - Bent's December 4, 2026 training closure and its emergency number are gone.
  - The judge, room, ZIP code, phone, fax, payment address and 4:00 p.m. close are Crowley's.
  - "Probate Registrar" matches the Judges and Staff page.
  - The order sentence ("the same three orders ... and nothing else") matches the listing: three items, media/17743, 17553 and 17555, no pager.
- **Remote:** only the court facts. Courtroom 1 is "Division 1" with no judge named. The code 2595 687 8654 and the dial-in 720-650-7664 match the page.
- **Sheriff service:** only the first sentence (2021-03 replaces Bent's 2024-04), the names and the pointer.
- **Small claims:** only the court facts, the return line and the addresses.
- **Returns:** only the changes the log describes. Bent's "the county court line doesn't say 'non-holiday'" sentences are gone, correctly, since both Crowley lines say it. The 24-11-101(2)/24-11-110 sentence is `crt-co-washington-returns`'s wording.
- **Leftover facts:** I grepped every `rule` and `notes` field for Bent-, Otero- and Washington-only facts (Las Animas, 725, Clark, Kuhn, 4:30, December 4, training, Division C, Room 207, Pearce, 8:15, 456-, 980-1413, firearms, 2024-04, Akron, Yuma and more). The only hits are in notes that compare or name the source copies, the shared La Junta Collection Investigator, Tompkins's three counties, and 2021-03's own enforcement sentence. **Nothing Bent-specific is left in a `rule` field.**

**Clerk and process notes.** No row sends the landlord to the clerk or court with a research question. Every contact step is for filing, paying, self-help, reconnecting after a disconnection, or asking the court in a non-eviction case for the virtual approval the page requires. That last one is the party's own step in its own case. The eviction course takes the return date the clerk puts on the summons and never a date by phone. The "Setting Dates" line is stated as published and isn't read as the trial date ("the court's papers set it").

## crt-co-crowley-returns: OK (questions 1 to 5)

1. **"File on a Tuesday when you can" (question 1).** This is right under the Monday reading.
   - A Tuesday summons has exactly one Monday 7 to 14 days out (13 days later), and its 6 days to serve is the most a filing day can guarantee.
   - A Monday summons gets 7 days only if the clerk picks the later Monday. If the clerk picks the nearer one (158 of 182 Monday filings), it leaves only the issue day.
   - Wednesday to Friday filings give 5, 4 and 3 days.

   The holiday-week figures (3, 2, 1, issue day only) and the 125/105 counts are right. The advice is stated only "if they do" (if evictions are on Mondays). Under any reading the summons controls, so it can't mislead. The "clerk sets another day" sentence when the only Monday is a holiday (January 5-8, 2027) is Bent's VERIFIED wording and harmless for the same reason.
2. **Money figures (question 2).** Right, including the "a week less ... at the end", "two weeks less ... in a row" and "three days less" rules and the combined 10-less cases.
   - Avoiding Columbus Day as an appearance is stated at the right width: "the page doesn't say whether it is a 'non-holiday Monday', so avoid it".
   - Columbus Day is still counted back as a Rule 306(a)(2) holiday, and the course never relies on it either way.
   - "If the clerk issues the summons with another date or time, use that" keeps the court's papers in control.
3. **Continuance (question 3).** Right for every weekday, morning and afternoon, with and without unposted closures (above). The step sets the original time (not "8:30 a.m.") and the next weekday the court is open (not "the next Monday"). It attends an unposted Friday and then goes on to the next open weekday if needed. This avoids the Dolores r2 and Washington r1/r2 failures: the general course holds whether or not the unposted closures happen, and every dated example rests on a posted closure or a statutory holiday.
4. **The unposted-Friday sentence (question 4).** It is the right width. It sits in the count-back paragraph only, and the continuance step says expressly "unlike the count back above, a day no posted closure covers isn't treated as closed". The mailing step treats November 10, 2028 conditionally ("if the 2028 schedule says so") and mails that day under every reading.
5. **Days of prayer (question 5).** No change for this unit. The rule's holiday list already includes "any day the governor or the President appoints or recommends as a day of fasting, prayer or thanksgiving", in the statute's words. The course's count-back skips any "legal holiday under 24-11-101", so its text covers such a day.
   - The President's National Day of Prayer is always a Thursday (the first Thursday in May). It can't be a Monday return, the seventh or fourteenth day before a Monday, or the Friday a holiday Monday's count-back moves to. Memorial Day and Labor Day aren't next to it.
   - So the Monday course and the money figures are untouched. Only the notes' any-day window statistics ignore it, and the courts are open that day, so the window counts hold.
   - Whether 24-11-101(2) literally continues a return set on such a Thursday, while the courts sit, is a statewide question for the statewide look the log proposes, not a Crowley edit.

The Columbus Day treatment as a whole is consistent. It is open for returns, filing and continuance (24-11-110's "full business day" is a day the court is open) and a holiday only when counting back (Rule 306(a)(2)). The eviction course warns against filing on it. Every count models it both ways (A and B).

## Other rows: OK

- **Clerk:**
  - hours, closures, fax with no fax-filing line, no filing email (Rhonda Pepper's own address isn't treated as one), and the collections page's 8 AM-5 PM window stated as published beside the 4:00 p.m. close;
  - the fee-waiver e-filing line against 13-40-113.5(1)(b), left for the courts;
  - a new eviction filed in person.
- **Remote (question 6):** tying Courtroom 1 to Judge Wright is right and stated as an inference: "the page names no judge there; the Judges and Staff page lists County Court Judge Tobin M. Wright in Division 1". He is the only Division 1 officer on that page and the only county judge. The phone (720-650-7664) and code (2595 687 8654) are right. The course's prior-approval and 2021-01 video conflict with 13-40-113.5 quotes both sides, and the statute controls.
- **Self-help:** both phones stated, the county page's given in the course, and (719)-384-4951 correctly placed on the Otero location page.
- **Mediation, sheriff writ:** unchanged VERIFIED text with the three orders.
- **Sheriff service:** see question 7 above. Its citation lists 2021-03 only, and it reaches 2021-02 through the VERIFIED `crt-co-16jd-ao-2021-02-conduct` pointer. That is adequate.
- **Small claims:** the Monday return line isn't read as a small claims schedule; the court's notice of trial controls; $35 JDF 4 audio and 13-6-410 are right; and the January 10, 2028 example is right.
  - *Observation, no edit:* the count-back here doesn't carry the returns row's cautious "count an unposted Friday before a Saturday holiday as closed". In range it matters for only one trial date, Monday, November 27, 2028, whose fifteenth day before (Sunday, November 12) counts back past Veterans Day to Friday, November 10. The row's own words ("any other weekday the court is closed") are right on the facts. The 2028 schedule will almost certainly be posted long before then (the 2027 one is posted a year ahead). This matches the VERIFIED Bent and Washington small claims rows, so I don't propose a change.

## Contacts: 6 OK

- **County clerk, small claims clerk and district clerk:** address, phone and hours match the location and county pages. The mailing address is the collections page's courthouse address, and no separate one is published. There is no email, and the fax is listed but not offered for filing. The district clerk's notes (Vigil A, Eiring B, Brewer D "district civil and protective proceedings", Fouracre M) match the Judges and Staff page and the virtual page.
- **Self-help:** both phones and the shared email; "Not published" for address and hours is right.
- **Courthouses:** right. "No firearms order on Crowley's listing" is right, and 18-12-105.3(1)(c), read in the 2026 text, does bar carrying a firearm in "a courthouse", including its adjacent parking areas.
- There is no `sheriff_civil` row, which is right since no official page links the sheriff.
- No contact carries a Bent fact.

## For the next round

- Nothing to apply. The unit can go to round 2 (or, if the log's rule treats a clean first round as ending the checks, to the rule 80 reads).
- Leads already in the log stand: the Crowley sheriff's practice (Chrome), the notes-only fixes to `crt-co-16jd-which-orders-govern` and the 16th JD `courts-CO.csv` line (Crowley is no longer a later unit; its listing has the same three orders and no firearms order), and the statewide day-of-prayer look.
