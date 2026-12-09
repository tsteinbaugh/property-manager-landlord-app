# Independent check, round 1: Washington County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-washington.csv` (9 rows, all NEEDS_REVIEW): 8 rows for Washington County Court (two of them statute-only sheriff rows) and 1 for its Small Claims Division. I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/washington/CONTACTS-PROPOSED.csv`.

I checked on 2026-12-08 from disk only. I didn't draft the rows. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I read:
- every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`) and every contact whole;
- `docs/court-research.md`;
- the decision log's "Washington: drafting (2026-12-08)" section, with its 7 questions;
- `check-dolores-2026-12-08-r1.md` and `-r2.md`, for the format and r2's every-weekday lesson;
- the VERIFIED source rows in `court-rules-CO.csv` (Yuma's clerk, returns, self-help, mediation, sheriff and small claims rows; Morgan's remote and security-zone rows; `crt-co-pitkin-returns`), word-diffed against the Washington rows.

I wrote my own quote checker and calendar model before opening `washington/calc/`. I didn't open `washington-calendar.py`, `build-washington-staging.py`, `washington-rows.py`, `washington-qcheck.py` or the drafter's negatives.

**Counts: 9 checked. OK 7, MINOR 1 (small claims), SERIOUS 1 (returns, which also carries two minor findings). Not a clean round:** 6 staging edits (5 in `crt-co-washington-returns`: 1 for finding 1, 3 for finding 2 and 1 for finding 3; 1 in `crt-co-washington-sc-not-published` for finding 2), 0 contact edits. Every stated count and tally is right. Every date is right, except that the 2027 examples assume noon closings that are posted only for 2026.

| Row | Result |
|---|---|
| crt-co-washington-clerk-filing | OK |
| crt-co-washington-returns | SERIOUS (finding 1); MINOR (findings 2, 3) |
| crt-co-washington-remote | OK |
| crt-co-washington-self-help | OK |
| crt-co-washington-mediation-not-published | OK |
| crt-co-washington-security-zones | OK |
| crt-co-washington-sheriff-service-not-published | OK |
| crt-co-washington-sheriff-writ-not-published | OK |
| crt-co-washington-sc-not-published | MINOR (finding 2) |

The findings, one line each:
1. **SERIOUS, returns (rule), continuance examples:** the 2027 Thanksgiving-week examples treat Wednesday, November 24 and Friday, November 26, 2027 as noon closings, which are posted only for 2026. If either day turns out to be a full day, 24-11-101(2) or 24-11-110 continues a 1:30 p.m. matter to that day. The example sends the landlord to Monday, November 29, so the landlord would miss the continued return or hearing. The fix makes the examples conditional and covers an unposted day.
2. **MINOR, returns and small claims (rule):** four places state the assumed later-year noon closings as fact ("also closes at noon", "every year", "closes at noon", "can't be held on those Wednesdays"). The counting itself is cautious and right. Only the wording is wider than the source. Edits reword each one as "counted as" or make it conditional.
3. **MINOR, returns (rule):** "lists, for 2026 and 2027, Wednesday, November 25, ..." can be read as the page listing the noon closings for 2027 too. The page's only 2027 date is New Year's Day. The edit drops the phrase.

## What I did

**Quotes.** I used my own script (`python3 -I`, paths as arguments): `/tmp/claude-1000/s/247620952700/scratchpad/washington-r1/tools/qc.py`.
- **Normalization:**
  - NFKC; curly quotes and dashes folded; soft hyphens and no-break spaces handled; whitespace collapsed.
  - HTML stripped by my own regex.
  - Each quote split on `[...]`. Each piece tried against three versions of the sources: as is, with a line-break hyphen joined, and with the hyphen kept. The kept-hyphen version is needed for "e-\nfiling" in 2021-17 and "victim-\nsurvivor" in 13-40-110(3.5) and 122(1)(a.5).
  - C.R.S. page headers ("-NNN- / Colorado Revised Statutes 2026 / Title NN") cut. One lies inside 24-11-110's sentence and one inside 13-40-113.5(1)(a)'s.
- **Sources:**
  - every `washington/*.html`, with `washington/txt/*.txt` added only to resolve inline-tag spacing ("portal</a>." and the like; 10 pieces matched my tag-stripped HTML only without spaces, and I confirmed one by hand in the raw HTML);
  - my own `pdftotext` of `washington/jdf4.pdf` and `media-21153.pdf`, and of `kit-carson/` 2016-A-2, 2021-17 (second amended) and 2020-G;
  - every `rules/lexis/` file;
  - C.R.S. 2026 titles 13, 18, 24, 30 and 38.
- **Results:**
  - 161/161 pieces found, 0 missing.
  - Inside `rule`, 67 single-quoted passages, all in their row's own quote. My regex skips possessives after ")".
- **Planted negatives: 27 near misses, all caught.** The list is my own, in `.../washington-r1/tools/neg.txt`:
  - civil returns at 1:00 p.m.; "Civil and FED" returns; an "FED return dates" line;
  - Hwy 36; 5:00 p.m. hours; a "Day after Thanksgiving" whole-day closure; a 1:00 p.m. December 24 closing; a 3 p.m. 13th JD closing; a "Christmas Eve" 2027 label;
  - appearances "virtual, unless" in person is permitted; virtual "without prior approval";
  - "accosted by tenants"; "may enforce";
  - Collection Investigator Monday to Friday; cash by mail;
  - "can E-File" with a fee waiver; "can be started in CCE"; a civil e-filing class;
  - "court closures" in 13-40-112(4); five days in 13-40-111(1); Columbus Day as "Frances Xavier Cabrini Day" in Rule 306(a)(2);
  - "next succeeding business day" in 24-11-110; a "time set by the court" in 24-11-101(2); 49 days in Rule 312(a);
  - "Appointments are required"; a transposed judge's phone; a $45 small claims audio fee.
- **Fixed copy:** I applied this report's 6 edits to a scratch copy (`.../washington-r1/fixed.csv`). Each old text occurs once in the file. After the edits, 161/161 pieces still pass, 67/67 passages are still in their quotes and 27/27 negatives are still caught. The copy still has 9 rows.

**Page image (Attachment 3).** I rendered page 5 of `media-21153.pdf` myself (`pdftoppm`, 110 dpi). The row's description matches the image:
- one red strip along the east side of the main building, between it and the paved lot to the east, with painted parking-space lines in its lower (southern) part;
- road "DD" markers along the east edge and a "34" shield at the lower left;
- the only building label, "Washington County Sheriff Department", on the main building, and a "Washington County Justice Center" label at the lower left, cut off at the bottom edge;
- no legend and no street address;
- the caption "Attachment 3 / Washington County Justice Center".

The order's text (excluding the public from the red areas, posting, signage, enforcement, trespass, the chief judge's power to change the maps, the "without impairing" sentence and the August 7, 2026 date) matches the PDF. No Washington page in the corpus uses "Justice Center". The reach sentence is no wider than the order's words, and the course (public parking and entrances; no signed zone) is safe whichever building the courts are in (question 5).

**Calendar: my own model** (`.../washington-r1/tools/cal.py`, `run.py`, `money.py`, `cont.py`, `mon.py`), written before I opened `washington/calc/`.
- **Holidays:**
  - C.R.S. 24-11-101(1) (read in the 2026 text), with a Sunday holiday moved to Monday under (2);
  - Rule 306(a)(2)'s Columbus Day, counted as a holiday only when counting back (the court is open that day).
- **Closures:**
  - the Judicial Branch's 2027 Fridays (June 18, December 24 and December 31);
  - a Friday before a later Saturday holiday (only November 10, 2028 falls in the range);
  - noon closings on the Wednesday before and the Friday after Thanksgiving and on December 24 in every year: closed in model B, open in model A.
- **Filing days:** every weekday the court is open at least until noon, from December 7, 2026 through December 31, 2030.
- **Eviction window, every result matching the row and notes:**
  - 1,017 filing days.
  - Model B: 3 open days on 14 filing days (each 8 to 13 days before Thanksgiving), 4 on 27, 5 on 232 and 6 on 744. Model A: 4 on 5, 5 on 257 and 6 on 755.
  - Latest return, model B: 7 days to serve on 916 filing days, 6 on 30, 5 on 11, 4 on 58 and 3 on 2 (Tuesday, December 11 and Tuesday, December 18, 2029). Model A: 937 and 49 for the 7-day and 4-day counts.
  - Earliest return: only the issue day on 950. No countable service day on the 4 Columbus Days and, in model B, on the 11 half days.
  - The row's "4 for a Monday filing when the Monday one or two weeks later is a holiday, or a day the court closes at noon, and for a Friday filing in the two weeks before Thanksgiving" fits every 4-day case. I tested every Monday filing: the rule predicts a 4 exactly where my model gives one, with 0 mismatches.
- **Count-back examples, all right:**
  - October 18, 2027 → October 8;
  - June 25, 2027 → June 17;
  - December 3 and December 1, 2027 → November 23;
  - December 31, 2026 → December 23;
  - December 31, 2029 → December 21, 2029;
  - December 24, 2027 → continued to Monday, December 27.
- **Money cases, model B, matching the row and notes:**
  - Wednesday filings 49 days on 193, Thursday 48 on 190, Friday 47 on 190, Monday 44 on 172, Tuesday 43 on 193.
  - A week less when the latest Wednesday is November 24, 2027, November 22, 2028, July 4, 2029, November 21, 2029, June 19, 2030 or December 25, 2030.
  - Two weeks less for filings from October 30 to November 5, 2030.
  - A day less when the fourteenth day before falls on November 24, 2027 (December 8, 2027 → November 23), July 4, 2029 or January 1, 2031. Two days less for January 8, 2031 → December 23, 2030.
  - The list of Wednesdays not open at 1:30 p.m. is the same as the row's.
- **Small claims, 15 days back, all right:**
  - October 26, 2027 → October 8;
  - December 10, 2027 → November 23;
  - January 8, 2027 → December 23, 2026;
  - January 10, 2028 → December 23, 2027.
- **Continuance after a closure, every weekday (question 3):**
  - I took every weekday from December 7, 2026 through 2030 as a closure, at a morning and at an afternoon time: 2,124 cases.
  - For each case I computed every day a reading could continue the matter to:
    - 24-11-110 with a half day as a full business day, and without;
    - for a legal holiday, 24-11-101(2)'s "next succeeding day", then 24-11-110 for a Saturday or a day closed at that time.
  - In every case, the course's first day (the next weekday open at the original time) is the earliest of those days, and the course's days include the latest: **0 mismatches.** This holds when the noon closings actually happen. It is the general rule's own condition, "a day the court closes at noon".
  - After comparing, I opened `washington/calc/model-a.out` and `model-b.out`. Every tally and dated line agrees with mine.

**Word diffs against the VERIFIED source rows:**
- **Sheriff service and writ rows (against Yuma's):** only Yuma → Washington, the pointers, and the dropped Yuma sheriff phone sentence. No Washington page in the corpus mentions a sheriff, and none links one outside the Judicial Branch.
- **Mediation and self-help (against Yuma's):** only the court facts, and the clinic sentences dropped. Stephanie Mayer is listed for Kit Carson, Morgan, Phillips, Sedgwick, Washington and Yuma (not Logan), so "Washington and five other counties" is right.
- **Remote and security zones (against Morgan's):** only the page facts, the county page's in-person line and courtroom step, and the Attachment 3 description.
- **Clerk, returns and small claims (against Yuma's):** only the changes the log describes. Yuma's round 1-3 fixes are present.

**The order listing.** 45 items. Only media/393 (2019-B) and media/394 to 396 (2022-2 copies) are missing from the saved Logan, Morgan, Yuma and Kit Carson listings. I grepped each id against those listings. None of the 45 titles is on returns, closures, weather, virtual appearances or mediation.

**Clerk and process notes (question 6).** No row sends the landlord to the clerk with research questions. The page's "For FED information, please contact the court." is not turned into a step. The numbers given are for filing, paying, the coordinator (forms and procedure), reconnecting, and the county page's own instruction for a permitted virtual appearance: confirm which courtroom with the clerk's office, and only if the court's papers don't name it. That is the court's own direction to a party about a step in that party's own case. It is not a research question, so keeping it is right. No research notes are in a `rule` or `quote` field.

## crt-co-washington-returns: SERIOUS (finding 1), MINOR (findings 2, 3)

### Finding 1 (SERIOUS): the 2027 continuance examples
**What's wrong.** The general rule is right. It says to go "on the next weekday the court is open at that time", and if that day is one the court closes at noon, to go that day only for a morning time and then the next full day. My 2,124-case test confirms it for every weekday and time.

The examples that follow apply it to 2027 as if Wednesday, November 24 and Friday, November 26, 2027 are known noon closings. The county page lists noon closings only for 2026 (November 25, November 27 and December 24). The row itself says later years are "assumed" (in the notes) and are counted as closed "whether or not a closing is posted yet". That assumption is the cautious course when counting back. It is the wrong direction when going forward to a continued return:
- **A 1:30 p.m. return on Thanksgiving Day, November 25, 2027.** 24-11-101(2) continues it to "the next succeeding day at the same time and place", Friday, November 26. If the court is open that afternoon (no 2027 noon closing), the matter is called Friday at 1:30 p.m. The example sends the landlord to Monday, November 29 only. A plaintiff who misses the return risks dismissal. In a money case the setting can be lost.
- **An afternoon return after a weather closure on Tuesday, November 23, 2027.** 24-11-110 continues it to the "next succeeding full business day". If Wednesday, November 24 is a full day, that is Wednesday at the original time, and the example again says Monday only.
- **Morning returns.** The two morning examples ("Friday, November 26 and, if not heard or reset, ... Monday" and "Wednesday, November 24 and then Monday") are safe either way. The second loses the "if not heard or reset" condition, which the edit restores.

This is the Dolores r2 lesson in another form: a dated course that is right only under one set of facts.

Replace (rule):
> (a 9:00 a.m. return set on Thanksgiving Day, Thursday, November 25, 2027 is attended on Friday, November 26 and, if not heard or reset, on Monday, November 29, 2027, and a 1:30 p.m. one on Monday, November 29; after a weather closure on Tuesday, November 23, 2027, a morning return goes to Wednesday, November 24 and then Monday, November 29, and an afternoon one to Monday, November 29)

with:
> (if the court closes at noon on Wednesday, November 24 and Friday, November 26, 2027, as the county page lists for those days in 2026, a 9:00 a.m. return set on Thanksgiving Day, Thursday, November 25, 2027 is attended on Friday, November 26 and, if not heard or reset, on Monday, November 29, 2027, and a 1:30 p.m. one on Monday, November 29; after a weather closure on Tuesday, November 23, 2027, a morning return goes to Wednesday, November 24 and, if not heard or reset, Monday, November 29, and an afternoon one to Monday, November 29; if no noon closing is posted for that Wednesday or Friday, it may be a full business day, so be at the courthouse that day at the original time, morning or afternoon, and, if the matter isn't heard or reset, also on Monday, November 29)

(The old text occurs once in the file. No quoted passage changes.)

### Finding 2 (MINOR): assumed later-year noon closings stated as fact
The counting is cautious and every date is right. These phrases state, as facts about 2027, 2030 and every year, closings the page posts only for 2026. The row's own framing is "count ... as such days in every year, whether or not a closing is posted yet", so these should say "counted as" (question 4: the bar on a 1:30 p.m. return on the Wednesday before Thanksgiving is stated too widely; the step's "never the Wednesday before Thanksgiving" is the right cautious course and stays).

Replace (rule):
> (Wednesday, November 24 also closes at noon, and Thanksgiving Day is Thursday, November 25)

with:
> (Wednesday, November 24 is counted as closing at noon too, and Thanksgiving Day is Thursday, November 25)

Replace (rule):
> (the Wednesday before Thanksgiving every year; Independence Day

with:
> (the Wednesday before Thanksgiving, counted so every year; Independence Day

Replace (rule):
> and Tuesday, December 24, 2030 closes at noon, so service is due by Monday, December 23, 2030); and a 1:30 p.m. return can't be held on those Wednesdays, nor on Wednesday, January 1, 2031 (New Year's Day).

with:
> and Tuesday, December 24, 2030 is counted as closing at noon, so service is due by Monday, December 23, 2030); and a 1:30 p.m. return can't be held on those holidays, nor on Wednesday, January 1, 2031 (New Year's Day), nor on a Wednesday the court closes at noon (as the county page lists the Wednesday before Thanksgiving for 2026), so the course never sets one on the Wednesday before Thanksgiving.

(The small claims row's edit for the same point is below.)

### Finding 3 (MINOR): "for 2026 and 2027"
The page lists "Wednesday, November 25, from 12:00 p.m. - 4:00 p.m.", the 2026 Thanksgiving, Christmas and noon closings, and "Friday, January 1, 2027 - New Year's Day". Its only 2027 date is New Year's Day. "Lists, for 2026 and 2027, Wednesday, November 25, ..." can be read as the noon closings being listed for 2027 too, against the row's own caveat.

Replace (rule):
> and lists, for 2026 and 2027, Wednesday, November 25,

with:
> and lists Wednesday, November 25,

### Everything else in the row is right
- **The money-only reading (question 1).** "For County Court Civil return dates, please set on any Wednesday at 1:30 p.m." is followed at once by "For FED information, please contact the court." The page sets FED apart, so applying the Wednesday line to evictions would be wider than the source.
  - The eviction course takes the return date and time the clerk puts on the summons at filing. That works whatever day the clerk uses, including a Wednesday at 1:30 p.m.
  - Saying nothing about a likely Wednesday is right: a guess would invite a landlord to plan around it.
  - "Contact the court" isn't turned into a step.
- **The pieces.** The officer facts, the statute and rule pieces, the window and service tallies, the Columbus Day and 2027 Friday handling, the mailing course and the victim-survivor and alias steps are all right.
- **The noon-closing assumption (question 2).** Assuming the three noon closings in every later year is right for counting back, filing-day advice and mailing ("mail that day or at the latest" the next day is right under every reading). It is wrong only where it is stated as fact or used going forward (findings 1 and 2).

## crt-co-washington-sc-not-published: MINOR (finding 2)
Replace (rule):
> (the fifteenth day before is Thanksgiving Day, and the Wednesday before it closes at noon)

with:
> (the fifteenth day before is Thanksgiving Day, and the Wednesday before it is counted as closing at noon)

**Everything else is right:**
- the four 15-day examples;
- the venue course, and that the Wednesday line doesn't say whether small claims trials are on it;
- the magistrate objection and the remote sentence;
- the JDF 4 course: 2016-A-2 names Washington and says "deliver it to the Clerk of Court"; JDF 4 has "$35 ... For Small Claims Appeals only", "will contact you to arrange payment" and the full-cost certification;
- the 13-6-410 "nominal fee" question left for the courts.

## crt-co-washington-clerk-filing: OK
- **The court's own facts all match the pages:**
  - the address, box, phone, email, unlabeled 970-514-9757 and "Jury Fax";
  - Lisa Lenan;
  - the hours and closures;
  - the payment page (Washington in person 8-4, telephone 970-345-2756, mail with "Cash not accepted by mail.");
  - the Collection Investigator in Sterling, with both pages' hours stated;
  - the pro se line.
- **The pro se line (question 7).** Reading it as a difference with the statewide page, not a conflict, is right. Both are Judicial Branch practice pages, not a rule above. The course follows the narrower statewide page, so the line can't mislead a landlord into trying to start a case in CCE.
- **The fee-waiver question** is left for the courts, with a safe course.

## crt-co-washington-remote: OK
- The virtual page's prior-approval sentence, the livestream warning and the county page's in-person and courtroom lines are verbatim.
- 13-40-113.5(1)(a) (including the 48-hour discretion), (2) and 113(4)(c) are stated at their width, and the statute controls in residential county court evictions.
- The courtroom step is kept rightly (question 6).

## crt-co-washington-self-help, crt-co-washington-mediation-not-published: OK
The self-help coordinator paragraph is verbatim. No clinic is linked. The Important Links include Request an Interpreter and Find a Mediator. No order on the listing is on mediation.

## crt-co-washington-security-zones: OK
See "Page image" above (question 5).

## crt-co-washington-sheriff-service-not-published, crt-co-washington-sheriff-writ-not-published: OK
These are the VERIFIED Yuma rows with only the county and the pointers changed, and the Yuma sheriff phone sentence dropped. Their open questions are left for the courts, with cautious courses.

## Contacts
I checked all 6 against the county, location, Judges and Staff, virtual and Collections pages. Each of these matches the page the contact cites:
- the addresses, box, phones, emails and the jury line and fax;
- the hours and the 2026 noon closings, stated for 2026 only;
- the officers;
- the payment details;
- the coordinator's counties;
- the "Not published" street and hours for self-help;
- the absence of a sheriff_civil row;
- the district clerk's 2021-17 summary.

The clerk contact's "Money-case returns are set on a Wednesday at 1:30 p.m. (county page)" and "Eviction return dates are set on the summons by the clerk at filing" match the row's reading. No edits.

## Leads (not findings)
- After finding 1 is applied, the decision log's Washington judgment call ("examples: Thanksgiving, 2027 at 9:00 a.m. and 1:30 p.m.; a weather closure on Tuesday, November 23, 2027") should say the examples assume 2027 noon closings, and that an unposted day is attended.
- The same pattern may sit in the VERIFIED Yuma row, which has the 13th JD's other posted 2026 noon closings. I didn't check it (no re-audit). A targeted look at any dated continuance example there would settle it.
- The drafter's leads stand: the Washington County Sheriff in Chrome; the "later unit" wording in `courts-CO.csv` and the Logan, Morgan and Yuma district contacts; a recheck of the noon closings in late 2027.
