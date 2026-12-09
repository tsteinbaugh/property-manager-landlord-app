# [Court research] San Juan County Court: independent check, round 3 (2026-12-08)

Staging file: `legal-tracker/research/staging/court-san-juan.csv` (9 rows, all NEEDS_REVIEW). I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/san-juan/CONTACTS-PROPOSED.csv`.

This is round 3, the last. I checked from disk only, after the edits from rounds 1 and 2 were applied. I didn't draft these rows or check them in an earlier round. I fetched nothing, didn't use Chrome, ran no backend tests, didn't use git, and edited nothing but this report and my scratch folder (`/tmp/claude-1000/s/247620952700/scratchpad/san-juan-r3/`).

What I read:
- every row and every contact, in full;
- `docs/court-research.md`;
- the decision log's San Juan sections (drafting, round 1 applied, round 2 applied) and its Dolores and Ouray sections;
- `check-san-juan-2026-12-08-r1.md` and `-r2.md`.

I wrote my quote checker and calendar model before I opened `san-juan/calc/`. I didn't open the drafter's tools or the scratch folders from earlier rounds.

**Counts: 9 checked. OK 9, MINOR 0, SERIOUS 0. Contacts: 6 checked, 6 OK. This round is clean.**
- My own model gives the same result as the rows for every stated date, count and tally.
- The rounds 1 and 2 edits are in place, and each is right.
- The fixed copy at `/tmp/claude-1000/s/247620952700/scratchpad/san-juan-r3/fixed.csv` is byte-identical to the staging file, since no edit is proposed.

| Row | Result |
|---|---|
| crt-co-san-juan-clerk-filing | OK |
| crt-co-san-juan-closures | OK (the rounds 1 and 2 edits checked) |
| crt-co-san-juan-returns-not-published | OK |
| crt-co-san-juan-remote | OK |
| crt-co-san-juan-self-help | OK |
| crt-co-san-juan-mediation-not-published | OK |
| crt-co-san-juan-sheriff-service-not-published | OK |
| crt-co-san-juan-sheriff-writ-not-published | OK |
| crt-co-san-juan-sc-not-published | OK |

## The points the brief asked about
- **Rule 306(a) carry wording.** The row says a paper due on a holiday or closure is carried "to the next weekday that isn't one, which may be a Wednesday or Friday unless those days count as closed, and carries one due on a Wednesday or Friday only if they do, which is for the courts".
  - This matches C.R.C.P. 306(a)(1)-(2) as read in `rules/lexis/crcp-306.txt` ("the next day which is not a Saturday, a Sunday, or a legal holiday", where a legal holiday includes "any other day except Saturday or Sunday when the court is closed").
  - On the reading that Wednesdays and Fridays are open days, my model carries a paper due on Thanksgiving 2027 to Friday, November 26. On the reading that they are closed, it carries it to Monday, November 29. The row's wording allows both.
  - The later-December-24 clause ("Rule 306(a) carries it forward as above") points back to the same sentence. Right.
- **The holiday-Tuesday count-back step.** I coded the row's count-back words as their own function and compared them with my Rule 306(a) model. The cases: every open day from December 7, 2026 through January 2031, counting back 7, 14 and 15 days, with Wednesdays and Fridays closed: 1,823 cases, 0 differences.
  - The step is needed only for the three Thursday small claims trials of the 17-day kind.
- **The July 20, 2028 example.** The fifteenth day before is Wednesday, July 5, and Tuesday, July 4 is Independence Day, so service is due by Monday, July 3, 2028 (17 days before). Right, and it reads clearly.
- **"goes to Monday, December 28, 2026".** Right as the course's first day for a 1:30 p.m. return. December 25 is a legal holiday and a Friday, so the Monday afternoon is the first time the court is open after it.
  - The Tuesday, December 29 fallback covers the reading that a Monday isn't a full business day, and a morning return goes straight to that Tuesday.
  - The wording doesn't claim 24-11-110's continued day as settled.
- **Later December 24ths.** Monday, December 24, 2029 and Tuesday, December 24, 2030 are handled consistently in all three places:
  - when counting back they are treated as closed: a Monday, December 31, 2029 return is served by Thursday, December 20, 2029, and a Tuesday, December 31, 2030 return by Monday, December 23, 2030;
  - a paper due on one of them is filed by that day;
  - in the continuance step the landlord goes to court on that day, and on the next open day as well. After an afternoon closure on Thursday, December 20, 2029, that means Monday, December 24, 2029, then Thursday, December 27, 2029. Right.
- **The National Day of Prayer** is left as a lead, as asked. The notes' first Thursdays are right: May 6, 2027; May 4, 2028; May 3, 2029; May 2, 2030. The 12 count-backs they list do move to the Tuesday if that day is a legal holiday. "Only July 4, 2030" is right: of the first Thursdays in 2027-2030, only that one is a legal holiday.

## What I did

### Quotes
My own checker is `tools/qc.py` (`python3 -I`, paths as arguments).

**Normalization:**
- NFKC; curly quotes and dashes folded; soft hyphen, zero-width space, BOM, no-break space and form feed handled;
- whitespace collapsed, and a space before closing punctuation dropped;
- HTML stripped by my own regex (scripts, styles and comments first) and entities unescaped;
- C.R.S. page headers cut, and `rules/lexis/` files cut at "Annotations";
- each source tried four ways: line-break hyphens joined, kept with a space, kept with no space, and as is.

**Sources** (listed in `srcs.txt`):
- every `san-juan/*.html` and `san-juan/txt/*` file;
- my own `pdftotext` (raw and `-layout`) of the six `san-juan/media-*.pdf` files;
- the La Plata unit's text and OCR of media 140, 188, 137, 141 and 5440;
- `eagle/txt/e-filing-non-attorneys.txt`;
- `search-redo/txt/doc-06-overview-2026-01.txt`;
- every `rules/lexis/*.txt` file;
- the saved 2026 C.R.S. titles 13, 18, 24, 30 and 38.

**Results:**
- **Pieces:** 224 of 224 found.
- **Single-quoted passages in `rule` fields:** 68, each in its own row's quote.
- **Planted negatives:** 48, all caught (`tools/neg.tsv`). Each one's unaltered positive control was found first. They cover:
  - **Hours:** Monday from 8:00; Thursday to 4:30; Wednesday and Friday "OPEN".
  - **Address and phones:** P O Box 909; ZIP code 81434; transposed clerk, La Plata urgent-line, coordinator and Pay-by-Phone numbers.
  - **Docket, interpreters and access:** "first Tuesdays"; interpreters "in person"; "stairs or lift".
  - **Help and fees:** help "for a small fee"; full-time county judges; a $35 processing fee; forms "obtained free"; cash accepted by mail.
  - **Closures and holidays:** a noon closing for the 6th JD on December 24, 2026; Veterans Day on November 18, 2027; Christmas 2027 observed on Monday, December 27; Juneteenth 2027 observed on Monday, June 21.
  - **24-11-110, 24-11-101 and Rule 306:** 24-11-110 without "full"; "business day" in 24-11-101(2); Juneteenth on the eighteenth; Cabrini Day on the second Monday; Indigenous Peoples Day in Rule 306(a)(2); counting back "forward"; court closures added to 13-40-112(4)'s business days.
  - **Virtual appearance:** appearing virtually "allowed" without approval; transposed Courtroom A and 1 codes.
  - **Orders and e-filing:** 2021-21 reaching civil cases; e-filing with a fee waiver; e-filing in civil cases; an eviction "can be started" in CCE; tape copies "upon request" under 2005-8; a fee-free tape under 13-6-410.
  - **Small claims:** a student dropped from 13-6-411.5(1); the plaintiff's property in 13-6-411.5(2); ten days in Rule 504(a).
  - **Sheriff and writ:** "papers" for "attempts" in the zone fee; twice per location; three hours; houses in 38-20-102(3)(a); cooking utensils dropped from 38-20-102(3)(a); "may" contact animal control; pets "left on public property".
  - **Mediation:** mediators "listed below" on media/153.

**Repo checks:**
- `check-court-research.py CO` passes (151 courts, 931 rule rows).
- `check-court-contacts.py CO` passes on a scratch copy with the 6 contacts appended; the header matches. The scratch copy has since been removed.
- Every `crt-co-`, `co-` and `edu-` pointer in a `rule` field exists in `court-rules-CO.csv`, the staging file or the lease library (read through `library.py join`).
- Each row has balanced parentheses, NEEDS_REVIEW, last checked 2026-12-08, and the drafting line once.

### Calendar: my own model
Written before I opened `san-juan/calc/`; the files are `tools/cal.py`, `ex.py`, `tally.py`, `cont.py`, `fwd.py` and `cb.py`.

**What it assumes:**
- **Open hours:** Monday noon-4; Tuesday and Thursday 8-12 and 1-4; closed Wednesday, Friday and weekends.
- **Legal holidays:** C.R.S. 24-11-101(1) as read in the saved title 24 (Juneteenth and Cabrini Day included), with (2)'s Sunday-to-Monday rule. Juneteenth falls on Monday, June 19, 2028 and Tuesday, June 19, 2029; Cabrini Day is the first Monday in October.
- **Columbus Day:** Rule 306(a)(2)'s Columbus Day counts only in a Rule 306 count. The court is open that day: it isn't on the 2027 list, and Cabrini Day is.
- **Posted closures:** December 24, 2026 (all day; the 6th JD line in the announcement gives no time) and the 2027 Fridays (June 18, December 24, December 31).
- **Assumed closures:** Monday, December 24, 2029 and Tuesday, December 24, 2030 when counting back. In the continuance test, each was run both ways: closure happening or not.
- **Range:** December 7, 2026 through December 31, 2030.

**Dated results, all equal to the rows:**
- **Eviction returns counted back (7 days):**
  - Monday, January 25, 2027 → Thursday, January 14 (Friday, January 15 only if Fridays count as open);
  - Monday, October 18, 2027 → Thursday, October 7;
  - Thursday, December 31, 2026 → Tuesday, December 22;
  - Monday, December 31, 2029 → Thursday, December 20, 2029;
  - Tuesday, December 31, 2030 → Monday, December 23, 2030.
- **Money appearance (14 days):** Thursday, January 7, 2027 → Tuesday, December 22, 2026.
- **Small claims (15 days):**
  - Monday, January 11, 2027 → Tuesday, December 22, 2026 (20 days);
  - Thursday, July 20, 2028 → Monday, July 3 (17 days);
  - Thursday, July 5, 2029 → Monday, June 18 (17 days; Juneteenth is the Tuesday);
  - Thursday, January 17, 2030 → Monday, December 31, 2029 (17 days);
  - Thursday, January 10, 2030 → Thursday, December 20, 2029 (21 days);
  - Tuesday, January 8, 2030 → Thursday, December 20, 2029 (19 days).
- **Forward:**
  - the Tuesday before Thanksgiving 2027, for a paper due on Thanksgiving or the Friday after;
  - Tuesday, December 22, 2026 for a paper due December 23, 24 or 25;
  - Thursday, January 14, 2027 for one due on Martin Luther King Jr. Day.
- **Mailing:**
  - a Tuesday, December 22, 2026 filing → Wednesday, December 23;
  - a Thursday, December 31, 2026 filing → Monday, January 4, 2027;
  - for the 2027 Thursday filings, that day or the Friday is right under either reading of those Fridays.
- **Continuance examples:**
  - December 24, 2026: afternoon → Monday, December 28, then Tuesday, December 29; morning → Tuesday, December 29;
  - Thanksgiving 2027: afternoon → Monday, November 29; morning → Tuesday, November 30;
  - a weather closure on Thursday, January 14, 2027 → Tuesday, January 19;
  - Martin Luther King Jr. Day 2027 → Tuesday, January 19;
  - an afternoon return after a closure on Thursday, December 20, 2029 → Monday, December 24, 2029, then Thursday, December 27.

**Tallies, all equal to the rows' notes:**
- **Filing days:** 599, 4 of them Columbus Days.
- **Open days in the 7-to-14-day window:** 4 on 454 filing days, 3 on 140, 2 on 5.
- **Latest open day:** service is due 7 days after the summons issues on 527 filing days, 6 on 6, 5 on 13, 3 on 51 and 2 on 2 (Tuesday, December 11 and 18, 2029). All 51 of the 3-day cases are Mondays of the kinds the notes describe.
- **Earliest open day:** 0 days on 558 filing days; on the 4 Columbus Days no countable day is left, which is why the Columbus Day filing step is there.
- **Small claims, days before trial that service is due:**

| Trial day | Days before trial (number of trials) |
|---|---|
| Monday | 18 (178), 20 (8) |
| Tuesday | 15 (178), 19 (30) |
| Thursday | 16 (201), 17 (3), 21 (1) |

  The named examples match.

**Continuance test.** Every weekday from December 7, 2026 through 2030 was taken as a day the court turns out to be closed:
- times of 9:00 a.m. and 1:30 p.m.;
- the assumed December 24s happening or not;
- a Monday read three ways: a full business day for any time, a full business day only for an afternoon time, or never one.

That is 2,124 cases for each combination of time and Monday reading.

**What the law gives:**
- for a legal holiday, 24-11-101(2): the next day, or the next business day past a Sunday; if that day is closed, 24-11-110 carries it on;
- otherwise, 24-11-110: the next full business day.

**Result:** on the afternoon-only and never readings, 0 misses. The course's first day is never later than the law's day, and the law's day is always one of the course's days.

The only cases outside this are 770 morning cases on the reading that a Monday is a full business day even for a morning time. There, the law's day would be a Monday at a morning hour, when the courthouse is closed. The row's Tuesday-or-Thursday course is the only workable one; rounds 1 and 2 reached the same conclusion. No change.

**Forward deadlines.** Every weekday due date was run under four combinations: Wednesdays and Fridays closed or open, and the assumed December 24s happening or not. That is 4,248 cases.
- The course (file on an open due day, otherwise by the last open day before it) is never later than Rule 306(a).
- The longest it moves a filing earlier is 4 days: a Monday holiday moves the filing back to the Thursday before.

I compared with `san-juan/calc/san-juan-calendar.out` afterwards: its small claims tallies, its 0 forward cases later than allowed, and its 2,124 continuance cases with 0 misses agree with mine.

### Other checks
**Word diffs against the VERIFIED source rows.** The only changes are San Juan facts and the added sentences the log names:
- **Sheriff service and writ (against Archuleta's):** the county name and pointers only.
- **Mediation (against Archuleta's):** the 20-order listing, the dropped 2016-9 pointer and the media/153 sentence.
- **Self-help (against Archuleta's):** the coordinator line, the location page's forms, interpreter and stairs sentences, and the ADA step.
- **Remote (against Archuleta's):** the San Juan virtual page and the courtroom codes.
- **Returns (against Dolores's):** the San Juan facts, the first-Thursday clause, and the Ouray wording.
- **Small claims (against Dolores's):** the San Juan facts, the recordings sentence and appeal step, and the extended Thursday and Tuesday count sentences.

**Facts read on the saved pages:**
- the county and location hours;
- the Collections page: San Juan hours, Pay-by-Phone 970-387-5790, "Cash not accepted by mail.", P O Box 900, and the payment-plan "due the day of sentencing" line;
- Judges and Staff: Tompkins, Division A; Wright, Clerk of Court and Jury Commissioner; Sandoval for all three counties; Fay (Division 1) and Justin P. Fay (Division 3); Shropshire, Ottman, Stewart and Hogue;
- the virtual page: the Courtroom A and 1 codes, 720-650-7664, the prior-approval sentence and the "email ... if you have questions" line;
- the location page: the urgent La Plata line and its "leave a message" sentence, the first-Thursday docket, forms "purchased", video interpreters, and the stairs and lift sentence;
- the announcement: the 6th JD's all-day closure on December 24, 2026, and no 6th JD line on December 31;
- the 2027 holiday list: Cabrini Day closed, Columbus Day not listed.

**Other units' facts:** none in any `rule` field beyond the allowed named phrases:
- the overview's part-time sentence;
- the announcement's county list;
- the coordinator's three counties;
- media/153's words;
- the 2016-9 sentence and pointer;
- the La Plata urgent line.

**No row sends the landlord to the clerk with questions.**
- The virtual page's "contact the court" and "email ... if you have questions" lines are quoted, not turned into steps.
- The remaining contacts are for filing, paying, reconnecting after a disconnection, the coordinator, the interpreter and ADA pages, and a motion to appear virtually.

## Noted, no change
- **Columbus Day in the continuance step.** The count-back step says Rule 306(a)(2) names Columbus Day "for this count ... though the court is open that day". The continuance step passes over "a legal holiday or a posted closure" and otherwise goes to "the next weekday the court is open".
  - After a Thursday closure in the week before Columbus Day, an afternoon matter therefore goes to the Columbus Day Monday (the court is open). That is right.
  - "For this count" keeps Columbus Day out of the continuance step, so no edit is needed.
- **The 2027 mailing sentence's "at the latest the next day, Friday".** It is the same wording as Ouray's VERIFIED row, and round 2 noted it already.
- **Shorthands that land on a holiday.** "A Tuesday filing by Wednesday" and "a Monday filing by Tuesday" sometimes name a legal holiday, for example Tuesday, July 4, 2028 or Wednesday, December 25, 2030. The date named is then earlier than the true deadline, never later.

## Contacts (6): all OK
- The clerk, small claims clerk, district clerk and both courthouse rows match the saved pages: address, P O Box 900, phone, email, hours, the December 24, 2026 closure, the courtroom codes and the judges.
- The clerk row's "leave a message" note is on the location page.
- The self_help row shows "Not published" for the address and hours.
- There is no sheriff_civil row, rightly.
- `check-court-contacts.py CO` passes with the 6 contacts appended.

## Leads (not findings)
- **The National Day of Prayer:** for the statewide look, as the log already says.
- **Not done in this unit:** the San Juan County Sheriff's civil practice (Chrome), and the notes-only "later unit" fixes in `crt-co-6jd-which-orders-govern` and the 6th JD queue line.
