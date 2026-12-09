# [Court research] San Juan County Court: independent check, round 1 (2026-12-08)

**Counts: 9 rows checked. OK 7, MINOR 2 (4 minor findings), SERIOUS 0. Contacts: 6 checked, 6 OK. Not a clean round:** 4 edits, 3 in `crt-co-san-juan-closures` (`rule`) and 1 in `crt-co-san-juan-returns-not-published` (`notes` only). 0 contact edits. Every stated date, count and tally is right; my own model matches all of them.

1. **MINOR, closures (rule), the forward step's parenthetical:** "(Rule 306(a) then carries it to the next day the court is open)" covers a paper due on a Wednesday or Friday too. That states as settled the reading the row has just left to the courts. The course itself (file by the last open day before) is safe.
2. **MINOR, closures (rule), the count-back step for a Wednesday or Friday:** "finish by the Tuesday or Thursday before" has no step for when that day is also a holiday. In the 3 Thursday small claims trials of the 17-day kind (July 20, 2028; July 5, 2029; January 17, 2030) it would send the landlord to a legal holiday. The small claims row itself is right.
3. **MINOR (clarity), closures (rule), the December 24, 2026 continuance example:** it says the return "stands continued to Monday, December 28, 2026". That holds only if a Monday is a full business day, which the row has just called a question for the courts. The course (Monday, then Tuesday) is right.
4. **MINOR, returns (notes only):** the tally "3 on 51 (Mondays two weeks before a Monday holiday or Columbus Day, and the Monday before one)" leaves out Mondays, December 10 and 17, 2029. Those two are counted because of the assumed December 24, 2029 closure. (Ouray's VERIFIED notes have the same wording; a notes-only fix there is optional.)

Fixed copy: `/tmp/claude-1000/s/247620952700/scratchpad/san-juan-r1/fixed.csv` (made by `tools/edits.py`; each old text occurs once in the file; 9 rows, LF, byte round trip otherwise unchanged; 224/224 pieces still pass after the edits). The contacts need no change.

## What I did

**Quotes.** My own script, `/tmp/claude-1000/s/247620952700/scratchpad/san-juan-r1/tools/qc.py` (`python3 -I`, paths as arguments).
- **How text was normalized:** HTML stripped by my own regex; entities unescaped; NFKC; curly quotes and dashes folded; whitespace collapsed; three ways of handling a hyphen at a line break: joined, kept with a space, kept with no space.
- **Sources:** the 183 files in `srcs-abs.txt`:
  - every `san-juan/*.html`;
  - `san-juan/txt/*` (the media text and OCR);
  - `eagle/txt/e-filing-non-attorneys.txt`;
  - `search-redo/txt/doc-06-overview-2026-01.txt`;
  - every `rules/lexis/` file;
  - C.R.S. 2026 titles 13, 18, 24, 30 and 38.
- **Results:**
  - **224/224 pieces found.** The two hits on my first pass were my own hyphen-join artifact ("victim-\nsurvivor" in 13-40-110(3.5) and 122(1)(a.5)), fixed in the normalizer; both passages read in the statute.
  - **56 single-quoted passages in `rule` fields, all in their row's own quote.**
- **Planted negatives: 22 near misses, all caught.** Each was planted in the quote of the row that holds the passage:
  - Monday from 8:00;
  - 1575 Greene Street;
  - a transposed La Plata urgent line;
  - "by stairs or lift";
  - Wednesday and Friday OPEN;
  - "first Tuesdays";
  - transposed Courtroom A code and phone bridge;
  - 2021-21 reaching civil cases;
  - full-time county judges;
  - cash accepted by mail;
  - a transposed coordinator phone;
  - interpreters "for a fee";
  - Indigenous Peoples Day in Rule 306(a)(2);
  - "next succeeding business day" in 24-11-110;
  - Veterans Day on November 18, 2027;
  - "Copies of tapes" in 2005-8;
  - a $35 processing fee;
  - the 6th JD closure line without La Plata;
  - forms "obtained free";
  - approval "from the clerk";
  - 13-40-112(4) business days without legal holidays.

**Calendar: my own model.** Written before I opened `san-juan/calc/` or any of the drafter's scripts: `tools/cal.py` plus inline checks.
- **Legal holidays:** C.R.S. 24-11-101(1), with Cabrini Day as the first Monday in October, and (2)'s Sunday-to-Monday rule. Rule 306(a)(2)'s Columbus Day is added only when counting back; the court is open that day, and Columbus Day isn't on the 2027 list.
- **Closures:**
  - every Wednesday and Friday;
  - posted: December 24, 2026 (all day, from the announcement's 6th JD line, which notes no time), and the 2027 list's Thursday, November 11, Thursday, November 25, and Fridays June 18, December 24 and December 31;
  - assumed, when counting back: Monday, December 24, 2029 and Tuesday, December 24, 2030;
  - December 24, 2028 is a Sunday.
- **Mondays:** open from noon. A Monday is an open, countable day for filing and for Rule 306.
- **Range:** December 7, 2026 through December 31, 2030.

**Dated results, all right:**
- **Eviction returns, counted back:**
  - Monday, January 25, 2027 → Thursday, January 14 (MLK Day, then the weekend and the Friday);
  - Monday, October 18, 2027 → Thursday, October 7 (Columbus Day, October 11);
  - Thursday, December 31, 2026 → Tuesday, December 22;
  - Monday, December 31, 2029 → Thursday, December 20, 2029;
  - Tuesday, December 31, 2030 → Monday, December 23, 2030.
- **Money appearance:** Thursday, January 7, 2027, 14 days back → Tuesday, December 22, 2026.
- **Small claims examples:** Monday, January 11, 2027 → Tuesday, December 22, 2026 (20 days); Thursday, January 10, 2030 → Thursday, December 20, 2029 (21 days); Tuesday, January 8, 2030 → Thursday, December 20, 2029 (19 days).
- **Forward examples:**
  - the Tuesday before Thanksgiving (November 23, 2027) for a paper due on Thanksgiving or the Friday after;
  - December 22, 2026 for one due December 23, 24 or 25;
  - January 14, 2027 for one due on MLK Day, January 18, 2027.
- **Mailing:**
  - Tuesday, December 22, 2026 → Wednesday, December 23;
  - Thursday, December 31, 2026 → Monday, January 4, 2027;
  - the 2027 Thursdays June 17, December 23 and December 30 → that day or the Friday, right on both readings of the Saturday-holiday Fridays.
- **Continuance examples:**
  - December 24, 2026 at 1:30 p.m. → Monday, December 28, then Tuesday, December 29; in the morning → Tuesday, December 29;
  - Thanksgiving 2027 → Monday, November 29 (afternoon) or Tuesday, November 30 (morning);
  - a closure on Thursday, January 14, 2027 → Tuesday, January 19 (past MLK Day);
  - MLK Day, Monday, January 18, 2027 → Tuesday, January 19;
  - a closure on Thursday, December 20, 2029, afternoon → Monday, December 24, 2029 attended, then Thursday, December 27.

**Returns-row tallies, all equal to the notes:**
- 599 filing days, 4 of them Columbus Days.
- Open days in the 7-to-14-day window: 4 on 454 filing days, 3 on 140 and 2 on 5.
- With the latest open day, service is due 7 days after issue on 527 filing days, 6 on 6, 5 on 13, 3 on 51 and 2 on 2 (Tuesday, December 11 and 18, 2029).
- With the earliest open day: 0 days on 558, and -4 on the 4 Columbus Days (hence the row's Columbus Day filing step).

**Small claims, 15 days back, all equal to the row and notes:**
- Monday trials: 18 days on 178, 20 on 8.
- Tuesday trials: 15 on 178, 19 on 30 (January 8, 2030 among them).
- Thursday trials: 16 on 201, 17 on 3 (July 20, 2028; July 5, 2029; January 17, 2030), 21 on 1 (January 10, 2030).
- The row's three weekday rules give the right day for every trial.

**Continuance test:**
- **Cases:** every weekday from December 7, 2026 through 2030 taken as a day a return turns out to be closed, at 9:00 a.m. and 1:30 p.m. Each was run with the assumed December 24 closures happening or not, and with a Monday read as a full business day for an afternoon time or as never one: 8,496 cases (the drafter's 2,124 are 1,062 weekdays × 2 times, with the readings inside each).
- **The law's day:** 24-11-110, or 24-11-101(2) for a legal holiday, then 24-11-110 past a closed day.
- **The course's days:** the next Monday afternoon, Tuesday or Thursday that isn't a holiday or posted closure. A Monday is followed by the next Tuesday or Thursday; an unposted December 24 is attended, then the next open day.
- **Result:** the law's day is always among the course's days, and the course's first day is never later than it. **0 misses.** The gloss "after a Monday, the Tuesday; after a Tuesday, the Thursday; after a Thursday, the Monday (afternoon) or the Tuesday (morning), in each case passing over a day that is a legal holiday or a posted closure" carries the qualifier Ouray's round 3 needed.

**Forward deadlines:** every weekday taken as a paper's due day. Rule 306(a)'s day was computed with Wednesdays and Fridays closed and with them open, and the earlier one used, never relying on an assumed December 24. The course's day (the last open day before a Wednesday, a Friday or a holiday or posted closure; else the due day, an assumed December 24 included) is never later and is always an open day: **0 of 1,062 late.**

**Compared with `san-juan/calc/san-juan-calendar.out` afterwards:** every dated line and every tally agrees.

**Word diffs against the VERIFIED source rows** (`rule`):
- **Mediation (against Archuleta's):** the county name, the 20-order listing, and the sheet's provider sentence for the Mediation & Parenting Classes page. media/153 read: it gives the ODR Find a Mediator page only and names no mediator.
- **Sheriff service and writ (against Archuleta's):** the county name and the pointers only.
- **Self-help (against Archuleta's):** the San Juan coordinator sentence (verbatim), the forms, interpreter and stairs sentences (verbatim from the location page), and the ADA step.
- **Remote (against Archuleta's):** the page facts, Courtroom A and the 2594 182 3315 code, Courtroom 1 and Fay, the "email ... if you have questions" line (quoted, not a step), and the phone with the La Plata urgent line.
- **Clerk (against Archuleta's):** the court facts, the hours, the payments, the 2021-21 sentence, the filing place, the P O Box and the closed-day step. The shredding step is dropped.
- All match the San Juan pages: the county page, the location page, Judges and Staff (Tompkins, Division A; Wright, Clerk of Court and Jury Commissioner; Magistrate heading empty), the virtual page and Collections D06.

**Leftover facts:** no Archuleta, La Plata, Dolores, Ouray or other unit's fact in any `rule` field beyond the allowed named phrases:
- the overview's part-time sentence;
- the announcement's county list;
- the coordinator's three counties;
- the mediators sheet's words;
- the clerk row's 2016-9 sentence and pointer;
- the location page's La Plata urgent line.

**Clerk and process:**
- No row sends the landlord to the clerk with questions. Phones are for filing, paying, the coordinator's procedural help and reconnecting.
- The returns row keeps the clerk-issued summons; the date on the summons controls.
- No research notes are in a `rule` or `quote` field.

## The points the brief asked about
- **The Monday half day:**
  - Filing: between noon and 4:00 p.m., stated in the clerk, closures, small claims rows and the contacts.
  - Counting back: a Monday is a countable open day, which is right; Rule 306(a)(2) asks whether "the court is closed" that day, and it isn't.
  - Continuances: covered on both readings (test above). Finding 3 is wording only.
  - Noted, no change: if a court read a Monday as a "full business day" under 24-11-110, a morning matter could be said to stand continued to Monday at 9:00 a.m., an hour the courthouse is closed. Nothing can be heard then. The row's Tuesday-or-Thursday course for a morning time is the workable one, and the row follows any notice from the court.
- **Wednesday and Friday under Rule 306(a) and 24-11-110:**
  - The rows leave this to the courts. Going back, they count those days as closed; going forward, they never use them to extend a deadline (the course files earlier). For mailing under 13-40-112(4), they rightly count them as business days.
  - The continuance step assumes the courthouse can't be attended on a Wednesday or Friday, which is the only workable course; no change.
  - Finding 1 aligns the parenthetical with that doubt.
- **"Regular docket is generally held on first Thursdays":**
  - I agree with not reading it as the eviction return day. It names no case type, and a return 7 to 14 days after issue can't always be a first Thursday.
  - The clerk-issued summons course is right, and no row sends the landlord to ask the clerk.
  - The small claims row also declines to read it as the trial day; right.
- **The La Plata urgent number:**
  - The location page offers it "If your matter is urgent and you require immediate assistance", otherwise a message at the San Juan number.
  - A disconnection from a hearing is urgent, so giving it beside the San Juan number in the remote step is within the page's words.
  - The clerk row and the contacts say it isn't a filing route; right.
- **The ADA step:**
  - The location page's Accessibility paragraph says the lift reaches "ground level county offices" and "the judicial facilities on the second story are accessible only by stairs".
  - "Ask for an accommodation through the court's ADA page well before the hearing" is a course, not a stated procedure, and the notes say so. The width is right.
  - In an eviction, the remote row's statutory choice is a further route; no change needed.
- **The 2021-21 width** (domestic relations only): matches the order's OCR text. 2016-9 is not on San Juan's 20-item listing (checked); "isn't listed for San Juan County" is the right statement.
- **The National Day of Prayer:** left as a lead, as asked. The notes' dates are right (May 6, 2027; May 4, 2028; May 3, 2029; May 2, 2030, first Thursdays). Of the first Thursdays in 2027-2030, only July 4, 2030 is a holiday.
- **No Dolores, Archuleta or Ouray fact left behind** (above).

## crt-co-san-juan-closures: MINOR (findings 1-3)

**Finding 1.** Old (occurs once):
> (Rule 306(a) then carries it to the next day the court is open)

New:
> (Rule 306(a) then carries a paper due on a holiday or closure to the next day the court is open, and one due on a Wednesday or Friday as well if those days count as closed, which is for the courts)

**Finding 2.** Old (occurs once):
> if its last day falls on a Wednesday or Friday, finish by the Tuesday or Thursday before,

New:
> if its last day falls on a Wednesday or Friday, finish by the Tuesday or Thursday before (or, if that day is a holiday or closure too, by the last day before it that the court is open: for a Thursday, July 20, 2028 small claims trial, whose fifteenth day before is Wednesday, July 5, past Independence Day, Tuesday, July 4, by Monday, July 3, 2028),

**Finding 3.** Old (occurs once):
> stands continued to Monday, December 28, 2026, since December 25 is a legal holiday,

New:
> goes to Monday, December 28, 2026 (the first weekday after it that the court is open in the afternoon; December 25 is a legal holiday and a Friday),

**Everything else in the row is right:**
- the hours are verbatim from both pages;
- "Operating as normal" beside the announcement's closure;
- the December 24 sentence and the 2027 list;
- the Columbus Day count;
- the assumed later December 24s, counted when counting back only;
- the mailing step and the 2027 mailing sentence;
- the continuance step.

## crt-co-san-juan-returns-not-published: MINOR (finding 4, notes only)
Old (occurs once):
> (Mondays two weeks before a Monday holiday or Columbus Day, and the Monday before one)

New:
> (Mondays two weeks before a Monday holiday, Columbus Day or the assumed December 24, 2029 closure, and the Monday before one)

The rule text is right: the window course, the Columbus Day filing step, the 7-day "issue day only" warning and the continuance pointer.

## OK rows
- **`-clerk-filing`:**
  - facts verbatim;
  - payments from Collections D06, whose "mailing address shown below" is the San Juan County Courthouse card with P O Box 900;
  - the payment-plan fee kept to fines;
  - the e-filing sentences as Archuleta's.
- **`-remote`:** see above.
- **`-self-help`:** see above.
- **`-mediation-not-published`:** see above.
- **`-sheriff-service-not-published`** and **`-sheriff-writ-not-published`:** Archuleta's VERIFIED text, with the name and pointers only.
- **`-sc-not-published`:**
  - counts and examples right;
  - the Tuesday rule includes "or a closure" (Ouray's round 1 lesson);
  - venue, recordings and the appeal step as the VERIFIED source rows.

## Contacts (6): all OK
- The clerk, small claims clerk, district clerk and courthouse rows match the county, location, Judges and Staff, virtual and Collections pages: addresses, P O Box, phone, email, hours, the December 24, 2026 closure and the courtroom codes.
- The self_help row shows "Not published" for the address and hours.
- No sheriff_civil row, rightly.
