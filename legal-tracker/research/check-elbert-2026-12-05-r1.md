# Independent check, round 1: Elbert County Court, its Small Claims Division, and the 23rd JD weapons row

Staging file: `legal-tracker/research/staging/court-elbert.csv` (9 rows, all NEEDS_REVIEW): one 23rd JD district row (`crt-co-23jd-cjo-25-31-weapons`), seven Elbert County Court rows and one Small Claims Division row. I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/elbert/CONTACTS-PROPOSED.csv` and, for Task B, the VERIFIED `crt-co-23jd-cjo-25-34-closures` row.

I checked from disk only on 2026-12-05. I fetched nothing, ran no git and no backend tests, and edited nothing but this report. I didn't draft the rows. I read every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`) and the drafter's "Elbert: drafting (2026-12-05)" section.

**Counts: 9 checked. OK 7, MINOR 2, SERIOUS 0.**
- Row edits: 8 (4 in `rule`, 2 in `quote`, 1 in `notes` for the weapons row; 1 in `rule` for the self-help row).
- Contact edits: 0.
- Task B: one targeted fix to `crt-co-23jd-cjo-25-34-closures` (rule, quote, notes).

## What I did

### Quotes
I wrote my own checker (`python3 -I`, paths as arguments: `/tmp/claude-1000/s/688424418302/scratchpad/elchk/qc.py`).
- **Normalizing:** NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs, no-break spaces and form feeds handled; whitespace collapsed. Each quote was split on `[...]`. Each piece was tried three ways: as is, with a line-break hyphen dropped, and with a line-break hyphen kept (the third catches "victim-\nsurvivor").
- **Sources:** every `elbert/txt/` and `douglas/txt/` file; `eagle/txt/e-filing-non-attorneys.txt` and `grand/txt/holidays.txt`; every `rules/lexis/` file, cut at "Annotations" (the small claims rules are `small-claims-5xx.txt`); and the 2026 C.R.S. titles 13, 18, 24, 30 and 38, each ANNOTATION block cut to the next section heading.

**Result: 209 pieces, 0 missing.** Every piece matched with spaces intact.

**Single quotes in `rule`:** I found 61 single-quoted passages across the 9 rows. Every one is in that row's own quote.

**Planted negatives: 20.** Nineteen were caught: Wednesday returns; "listed in the complaint"; a noon-to-1:00 closure; P.O. Box 323; 9 a.m. after a closure; a class 2 misdemeanor; a $25 audio recording; a "reasonable fee" in 13-6-410; meeting code 2664 490 0861; Columbus Day as the first Monday in October; 35 days in Rule 312(a); 5-day records answers; 6:30-8:30 grounds enforcement; a first-Thursday clinic; a handgun in an "attended" vehicle; the Lincoln County Sheriff enforcing 25-12; posting-only service for a victim-survivor; Eichler effective July 1, 2024; and the annotation-only "An actual appearance always cures a".

The twentieth wasn't a real miss. "This order shall be enforced by the Douglas County Sheriff" was found, correctly, because Douglas's own CJO 25-11 says it and is in the union. No Elbert row says it.

**No process notes in landlord-facing fields:** I scanned every `rule` for words like Drafted, checker, tools/, .py, VERIFIED, NEEDS_REVIEW and Claude. None.

### Orders and pages read
- CJO 25-31 and 25-12 (read whole, text layers).
- CJO 2025-62 (Lynda Eichler, effective July 1, 2025; it rescinds any prior Elbert clerk appointment).
- CJO 25-34 (`cmp`: the Elbert copy is byte-identical to Douglas's).
- The Third Amended CJO 2026-01 (Elbert: Judge Slade, Division 1; Judge Devlin, county court).
- The listing index (24 items; none is titled for mediation, service or the sheriff).
- The location, county, Judges and Staff and virtual pages.
- The County Civil Case sheet, the FAQs, the clinic flyer, the Self-Help sheet (Updated 4/2026) and JDF 4 (the $35 audio line and its 13-6-410 note).

### Dates and counts (recomputed independently)
I wrote `/tmp/claude-1000/s/688424418302/scratchpad/elchk/cal.py` with Python's calendar.
- **Holidays used:** the 24-11-101(1) holidays with the Sunday rule (Cabrini Day included); Columbus Day for Rule 306(a) counts only; the Judicial Branch's 2027 Friday closures (June 18, December 24 and December 31); and an assumed Friday closure before each later Saturday holiday (only November 10, 2028 is in range).
- **Filing days:** every weekday the court is open from Monday, December 7, 2026 through December 31, 2030. That is 1,017 days, 4 of them Columbus Days.

**Money case.** For each filing day I took the latest Tuesday 63 days or less out that isn't a holiday or a closure. I then counted its fourteenth day before back under Rule 306(a), requiring the result to be on or after the filing day.

| Filing day | Days to serve (number of dates) | Total |
|---|---|---|
| Tuesday | 49 (201), 48 (4), 42 (3), 35 (1) | 209 |
| Wednesday | 48 (201), 47 (4), 41 (3), 34 (1) | 209 |
| Thursday | 47 (198), 46 (4), 40 (3), 33 (1) | 206 |
| Friday | 46 (198), 45 (4), 39 (3), 32 (1) | 206 |
| Monday | 43 (180), 42 (3), 36 (3), 29 (1) | 187 |

This matches the notes exactly:
- 15 week-less dates: May 2-8, 2028; April 17-23, 2029; October 23-29, 2029.
- 5 two-week-less dates: October 30-November 5, 2029.
- 19 day-less dates: May 16-22, 2028; May 1-7, 2029; November 6-19, 2029, less Monday, November 12, 2029 (Veterans Day observed).

The rule's sentence (49/48/47/46/43, a week less, two weeks less, a day less) states this correctly, and the Tuesday holidays it names are right.

**Dated examples, all right:**
- A Friday, June 25, 2027 eviction return: service by Thursday, June 17 (June 18 is a closure).
- A Monday, October 18, 2027 eviction return: service by Friday, October 8 (October 11 is Columbus Day under 306(a)(2)).
- A summons issued on Columbus Day 2027 with a 7-day return: the deadline falls before the issue day. This is the only open-court issue day where a 7-day return leaves no day to serve, and the row's worst-case sentence and alias step cover it.
- A Tuesday, July 18, 2028 money appearance: service by Monday, July 3, 2028.
- A return set on Friday, December 24, 2027: continued to Monday, December 27, 2027 under 24-11-110.
- A small claims trial on Monday, January 10, 2028: service by Thursday, December 23, 2027 (Sunday the 26th, Saturday the 25th and the closed Friday the 24th are passed over).

### Legal statements
**Read whole against the text:**
- C.R.S. 18-12-105.3, 18-12-114.5, 18-12-214(3.5), 24-11-101, 24-11-110 and 13-6-410.
- C.R.C.P. 306(a), 504 and 519.

**Read against the quoted pieces:** 13-40-110 to 113.5, 115 and 122; title 30; 38-20; C.R.C.P. 303.1, 304, 312, 355, 507, 511 and 515.

**Findings:**
- **24-11-110:** continues an appearance or return at a closed public office "to the next succeeding full business day at such public office at the same time and place".
- **24-11-101(1):** lists Cabrini Day (the first Monday in October), not Columbus Day; (2) moves only a Sunday holiday. Rule 306(a)(2) lists Columbus Day and "any other day except Saturday or Sunday when the court is closed", but not Juneteenth. Juneteenth is covered there as a closure day, and in the row as a 24-11-101 holiday.
- **Mailing under 13-40-112(2), (4):** the returns row states the 2027 Fridays both ways (a Saturday holiday isn't moved to the Friday by 24-11-101(2), so whether they are legal holidays for the mailing is for the courts). It states Columbus Day both ways too: not a legal holiday under 24-11-101(1), and whether 306(a)(2) reaches 13-40-112(4) is for the courts. Each course (mail the filing day or, at the latest, the Friday or the Monday) is safe under both readings.
- **Eviction return dates:** the course has the landlord file at the counter and use the return date, time, place and judge the clerk puts on the summons (C.R.C.P. 303.1(b); 13-40-111(1)). That works for any date the clerk sets, Tuesday or not, and needs no phone call. The FAQs separately require a new eviction to be filed in person ("only available after the initial complaint is filed in person"), which the course matches.
- **13-6-410 (whole):** a record is made of every small claims proceeding, either party may appeal under county court rules, county court appeal law applies (including the right to counsel), and "A tape recording of the trial proceedings shall satisfy any requirements of a transcript for appeal, upon the payment of a nominal fee by the appellant." The small claims course matches this: file JDF 4 at once, mark the $35 audio recording, cite 13-6-410, and order the written transcript too if told only that will do. That is safe under every reading, and "nominal fee" is properly left for the courts. Rule 519 sends appeals to 13-6-410 and Rule 411.
- **Weapons:** 18-12-105.3(1)(c), (2), (3), (5), 114.5(1)-(4) and 214(3.5)(b) are stated correctly, exceptions kept (the other 105.3(2) and 114.5(3) exceptions are summarized as "the other persons the statute lists" and "a few other exceptions"). Two summary sentences of the orders drop an exception or a condition (fixes below). The row's "county offices" sentence describes 105.3(1)(b) more widely than its text.

### Answers to the drafter's questions
1. **The no-appearance course and the return dates:** yes, the County Civil Case course is right. The landlord need not appear unless the papers say so, and appearing is safe when unsure. Default only after the close of business on the return day. "The return date the clerk puts on the summons" is the right course when the Tuesday returns may or may not include evictions. The counts and every dated example check out (above).
2. **The closure course:** yes, "from 8:00 a.m. through the original time" meets both the order and 24-11-110. `crt-co-23jd-cjo-25-34-closures` should get the same targeted fix (Task B).
3. **The district row:** yes, a district row is right. 25-31 is district-wide and no 23rd JD row covers it, and the `crt-co-23jd-` id is right. 25-12 can stay in it, since its Elbert content is clearly marked ("For the Elbert County Courthouse") and the clerk row points to it. But its summary must keep 25-12's solicitation exception and the sound-amplification condition (fix below).
4. **The FAQs' "Generally, process service is the only method":** stated at the right width. In the FAQs it is about family-law alternatives (publication, certified mail). The rows say it doesn't take away 13-40-112(2) posting and mailing in evictions or the clerk's certified mail under C.R.C.P. 504(c)(1), and that the statute or rule controls.
5. **The clerk:** yes, rely on CJO 2025-62's own text and the Judges and Staff page over the listing title. The order says it "rescinds and replaces any prior" Elbert clerk appointment. "Marked 'Revised 10/26'" is neutral and right.
6. **Transcripts:** yes, folding them into the small claims row is right. Nothing Elbert-specific is published beyond the JDF 4 link, and 13-6-410 is the only landlord-relevant transcript point.

## Rows

### crt-co-23jd-cjo-25-31-weapons: MINOR (an order exception dropped; an order condition narrowed; 105.3(1)(b) stated too widely)

**1. 25-12's solicitation exception and sound-amplification condition.** 25-12 bars soliciting and commercial activity "except to the extent that solicitation or commercial activity is directed to the Judicial Branch or Elbert County". It bars only sound amplification "in a manner that is audible inside courtrooms or offices or that otherwise violates county ordinances". The row drops the exception and shortens the condition to "audible sound amplification". The course is unchanged.

Replace (rule):
> soliciting or selling, leaving personal property such as tents or tables, obstructing passage and audible sound amplification inside the courthouse other than courtrooms at all times
with:
> soliciting or selling (except solicitation or commercial activity directed to the Judicial Branch or Elbert County), leaving personal property such as tents or tables, obstructing passage, and using sound amplification audible inside courtrooms or offices or otherwise against county ordinances, inside the courthouse other than courtrooms at all times

Replace (quote):
> Soliciting; selling goods or services, requesting donations, or engaging in any commercial activity [...] Encumbering any location with personal property (tents, chairs, tables, podiums, etc.).
with:
> Soliciting; selling goods or services, requesting donations, or engaging in any commercial activity except to the extent that solicitation or commercial activity is directed to the Judicial Branch or Elbert County. Encumbering any location with personal property (tents, chairs, tables, podiums, etc.). [...] Obstructing the clear passage of law enforcement, emergency vehicles and personnel, courthouse personnel, or other persons. [...] Using sound amplification equipment in a manner that is audible inside courtrooms or offices or that otherwise violates county ordinances.

**2. 25-31 item 6.** The order lets each sheriff adopt policies permitting certified officers of other agencies to bring "appropriate weapons" in "so long as those law enforcement offers have no personal cases pending in court". It defines personal cases to include cases of "immediate family members". The row's "no personal case pending" narrows that definition.

Replace (rule):
> and each sheriff may let other certified officers bring weapons in if they have no personal case pending
with:
> and each sheriff may adopt policies letting certified officers of other agencies bring appropriate weapons in if they have no personal case pending (one in which they or an immediate family member is a named party)

Replace (quote):
> No permit authorizing the carrying of a concealed weapon shall be construed as sufficient authority to abrogate this CJO.
with:
> No permit authorizing the carrying of a concealed weapon shall be construed as sufficient authority to abrogate this CJO. [...] so long as those law enforcement offers have no personal cases pending in court. Personal cases are defined as cases where they or their immediate family members are a named party in any criminal, civil, domestic relations, juvenile, probate, or mental health proceeding.

("offers" is the order's own typo.)

**3. 18-12-105.3(1)(b).** It reaches the property of a building where a local government's governing body has its chambers or galleries or is meeting, or where an elected member of that body or the local government's chief executive officer has an official office, "Unless permitted by a local government" ((4)(b)). It does not reach any building with "county offices". Compare the VERIFIED `crt-co-22jd-ao-2018-03-weapons` wording.

Replace (rule):
> whether county offices share any 23rd JD courthouse isn't published, and where one does, 18-12-105.3(1)(b) may reach that building too; the course below is the same either way.
with:
> whether a local government's governing body (a board of county commissioners, for example) has its chambers or meets, or one of its elected members or its chief executive officer has an official office, in any 23rd JD courthouse isn't published; where one does, 18-12-105.3(1)(b) reaches that building and its property too, unless the local government permits carrying there (18-12-105.3(4)(b)); the course below is the same either way.

Replace (notes):
> 25-31's item 6 (other officers, no personal cases) and items 4-5 are summarized.
with:
> 25-31's item 6 (other officers, no personal cases, defined to include immediate family members' cases) and items 4-5 are summarized. Round 1 (check-elbert-2026-12-05-r1.md): 25-12's solicitation exception and sound-amplification condition and 25-31's personal-case definition added; the 105.3(1)(b) sentence narrowed to its text.

The quote pieces above were checked against `cjo-25-12-elbert-prohibited.txt` and `cjo-25-31-firearms.txt`. Everything else in the row is right: the 25-31 quotes, effective dates, the statute sentences (identical to the VERIFIED 22nd JD row after its 114.5 fix), "goes further (every deadly weapon, inside the building)", and the course (safer than the order on the grounds' hours).

### crt-co-elbert-clerk-filing: OK
Hours, addresses, no-email line, FAQs' three filing routes, payments, records (3 business days), e-filing, CJO 2025-62 and the course all check out against the pages. The fee-waiver e-filing tension is stated "for the courts" with a safe course (counter or mail). The December 7, 2026 noon-1:30 closure will go stale after that day; it is harmless.

### crt-co-elbert-returns: OK
All counts and dated examples match (above).
- **Eviction service:** the 7-to-14-day window, the 7-day service counted back under 306(a), and the victim-survivor, posting, mailing and alias steps are correct against 13-40-110(3.5), 111(1), 112(1)-(4), 303.1(b), 304 and 355(b).
- **Money cases:** 312(a)'s 63 and 14 days and 355(a) are correct.
- **Statute vs. practice:** both ways where they differ (the Tuesday docket, the no-appearance sheet, the 8 a.m. order vs. 24-11-110, the 2027 Fridays and Columbus Day for the mailing), each with a course safe under every reading.
- **Courts and the clerk:** no route through the clerk for questions; the alias summons is issued at the counter as Rule 303.1(b) requires.

### crt-co-elbert-remote: OK
The page's prior-approval sentence, the livestream warning, Judge Devlin's code and phone, and the 13-40-113.5(1)(a), (2) and 113(4)(c) statements match. The statute controls in residential county court evictions, and the course is safe either way.

### crt-co-elbert-self-help: MINOR (the course sends the landlord to a clinic whose last published date has passed)
The flyer lists 2026 dates only, ending Wednesday, December 2, 2026, which is before this check. The rule says so, but the course points to the clinic with no qualifier.

Replace (rule):
> take legal questions to an attorney (or, for general information, to the free Virtual Pro Se Clinic above, by appointment);
with:
> take legal questions to an attorney (or, for general information, to the free Virtual Pro Se Clinic above, by appointment through the Elizabeth Library, once it lists dates after December 2, 2026);

Everything else checks against the county page, the Self-Help sheet (Updated 4/2026), the virtual appointment flyer and the clinic flyer.

### crt-co-elbert-mediation-not-published: OK
The listing's 24 titles have nothing on mediation. The county page links are as stated. The sheet's "encourages the parties" line is quoted. The 13-40-110(1)(a), (d) statements, with their exceptions, match the VERIFIED Pitkin text.

### crt-co-elbert-sheriff-service-not-published: OK
The FAQs' lines are quoted and stated at the right width against 13-40-112(2) and 304(c). The title 30 fee statements (both (h.5) options and the 105.5(2) question "for the courts", with the cautious course) match the VERIFIED Pitkin wording.

### crt-co-elbert-sheriff-writ-not-published: OK
Unchanged from the VERIFIED Pitkin text but for the court names. The 13-40-122(1)(a.5) exceptions are correctly kept to the SSI, SSDI and Colorado Works 30 days.

### crt-co-elbert-sc-not-published: OK
- **Rules and statutes:** venue (13-6-411.5(1)-(2), both ways, cautious course); service under 504(a)-(c) (read whole); 507, 511(b), 515(a) and 519; and the January 10, 2028 count-back are all correct.
- **The FAQs' service line:** the rule controls, as stated.
- **Transcripts:** the 13-6-410 course is right (see Legal statements).

## Task B

`crt-co-23jd-cjo-25-34-closures` needs a targeted fix, stated both ways with a safe course.

CJO 25-34 II.A (read whole; the Elbert and Douglas copies are byte-identical) has parties "appear at 8 a.m. on the first business day following the closure unless instructed otherwise". C.R.S. 24-11-110 (read whole) continues an appearance or return at a closed public office "to the next succeeding full business day at such public office at the same time and place".

A landlord who follows the row's course (come at 8 a.m.) and leaves before a matter the court calls at its original time could miss it. The statute controls. Being there from 8 a.m. through the original time meets both, as `crt-co-elbert-returns` already says. The row's citation already lists C.R.S. 24-11-110.

### crt-co-23jd-cjo-25-34-closures: MINOR (24-11-110's "same time and place" missing from the course)

Replace (rule):
> isn't lost but continues to the next full business day (co-rule-306-a-time-computation). For a landlord: if the courthouse closes on your hearing day, come to the courthouse at 8 a.m. on the next business day unless the division tells you otherwise;
with:
> isn't lost but continues to the next full business day at the same time and place (C.R.S. 24-11-110; co-rule-306-a-time-computation). The order's 8 a.m. appearance and the statute's same time don't easily mesh, and the statute controls. For a landlord: if the courthouse closes on your hearing day and the court's papers don't reset it, be at the courthouse from 8 a.m. on the next full business day through the hearing's original time, which meets both the order and the statute, and follow any instruction from the judicial officer or the division's staff resetting it;

Replace (quote):
> unless instructed otherwise by the judicial officer in charge of the case or by the assigned division's staff.
with:
> unless instructed otherwise by the judicial officer in charge of the case or by the assigned division's staff. [...] any appearance or return is required to be made at any such public office, [...] then any such filing, appearance, return, act, or duty so required or scheduled shall neither be abated nor defaulted, [...] but the same shall stand continued to the next succeeding full business day at such public office at the same time and place.

Replace (notes):
> (24-11-110's opening read 2026-12-03).
with:
> (24-11-110's opening read 2026-12-03). Targeted fix (check-elbert-2026-12-05-r1.md, Task B): 24-11-110's continuance 'at the same time and place' stated beside the order's 8 a.m., with a course meeting both (from 8 a.m. through the original time); C.R.S. 24-11-110 read whole 2026-12-05 in the official 2026 text.

The new quote pieces were checked against `crs2026-title-24.txt` (24-11-110 spans a page break between "defaulted," and "but", hence the separate pieces).

## Contacts

No edits. All 6 rows match the pages:
- **Addresses and phone:** 751 Ute Ave. / P.O. Box 232, Kiowa; 303-621-2131.
- **Hours:** 8:00-4:00, except state holidays.
- **Emails:** elbertclerk@, given as a contact, not a filing address. The self-help email's case differs between pages; this is harmless.
- **Self Help Center:** hours and Webex sessions as published.
- **People and returns:** Judge Slade (Division 1, 303-621-2131), Chief Judge Stuart, Court Executive Rigato (720-437-6200); Rule 120 returns Wednesdays at 8:15 a.m.; the clerk row's return-date note.

The clerk row's one-off December 7, 2026 closure in `hours` will go stale after that day. It can be dropped at the next refresh; it isn't wrong now.
