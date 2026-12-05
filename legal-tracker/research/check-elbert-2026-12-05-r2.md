# Independent check, round 2: Elbert County Court, its Small Claims Division, and the 23rd JD weapons row

Staging file: `legal-tracker/research/staging/court-elbert.csv` (9 rows, all NEEDS_REVIEW, with round 1's 8 edits applied). I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/elbert/CONTACTS-PROPOSED.csv` and, for Task B, round 1's block for the VERIFIED `crt-co-23jd-cjo-25-34-closures` row.

I checked from disk only on 2026-12-05. I fetched nothing, ran no git and no backend tests, and edited nothing but this report. I didn't draft or check these rows before. I read every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`), round 1's report, and the decision log's "Elbert: drafting" and "Elbert: round 1" sections.

**Counts: 9 checked. OK 7, MINOR 2, SERIOUS 0.**
- Row edits: 2 (1 in `rule` for the weapons row, 1 in `rule` for the returns row).
- Contact edits: 1 (notes of the Elbert County Court courthouse row).
- Task B: round 1's block is right in substance; a corrected block below adds the partial-day reading and 24-11-110's opening to the quote.

## What I did

### Quotes
My own checker (`python3 -I`, paths as arguments: `/tmp/claude-1000/s/688424418302/scratchpad/r2/qc.py`).
- **Normalizing:** NFKC; curly quotes, dashes, soft hyphens, zero-width spaces, BOMs, no-break spaces and form feeds folded; whitespace collapsed; each piece tried as is, with a line-break hyphen dropped and with it kept.
- **Sources:** every `elbert/txt/` and `douglas/txt/` file (not the `.raw` copies), `eagle/txt/e-filing-non-attorneys.txt`, `grand/txt/holidays.txt`, every `rules/lexis/` file cut at "Annotations", and the 2026 C.R.S. titles 13, 18, 24, 30 and 38 (`~/local-corpus-build/CO/_state/statutes/`), each ANNOTATION block cut to the next section heading.

**Result: 211 pieces, 0 missing** (209 at drafting plus round 1's added pieces).

**Single quotes in `rule`:** 68 single-quoted passages across the 9 rows (opening quote after a space or parenthesis, so possessives like "Rule 306(a)(2)'s" don't count). Every one is in that row's own quote.

**Planted negatives: 20.** Nineteen were caught: 24-11-110 without "full"; 9 a.m. after a closure; amplification audible in "hallways"; a personal-case list without mental health; grounds enforcement Monday-Saturday; a meeting "scheduled" under 105.3(1)(b)(II); a handgun in an "attended" vehicle; unlawful storage as a petty offense; a class 2 misdemeanor under 105.3(3); a "reasonable fee" in 13-6-410; "court closures" in 13-40-112(4)'s business days; Columbus Day as the first Monday and Cabrini Day as the second; Wednesday returns; meeting code 2664 490 0861; a $25 audio recording; 5-day records answers; a noon-to-1:00 closure; and "Monday, October 11, 2027 - Columbus Day" on the holiday list. The twentieth, 25-12's exception naming "Douglas County", was found, correctly, in Douglas's own CJO 25-11; no Elbert row says it.

**No process notes in landlord-facing fields:** no `rule` has Drafted, checker, round, tools/, .py, .md, .csv, VERIFIED, NEEDS_REVIEW, staging, SOP or Claude. Notes carry the process record, as in every VERIFIED row.

**No row sends the landlord to the clerk with questions.** The only "ask the court" or "call the court" passages are a request to bring an evidence item past security, a written request for virtual approval outside residential evictions, and calling at once after a remote disconnection. Each is a request for the court to act, not a question routed through the clerk.

### Orders, pages and statutes read whole
- CJO 25-31 and 25-12 (text layers), CJO 25-34 (`cmp`: the Elbert and Douglas PDFs are byte-identical), the Third Amended CJO 2026-01, the Judges and Staff, location and county pages, the clinic flyer and JDF 4's audio line and note.
- C.R.S. 18-12-105.3, 18-12-114.5, 18-12-214 (all of it, (3.5) included), 24-11-101, 24-11-110, 13-6-410 and 13-40-110(1).
- C.R.C.P. 306 (rule text).

### Dates and counts (recomputed independently)
My own script (`/tmp/claude-1000/s/688424418302/scratchpad/r2/cal.py`).
- **Holidays used:** the 24-11-101(1) holidays with the Sunday rule; Columbus Day (the second Monday in October) for Rule 306(a) counts only; a Friday closure before each Saturday holiday. That gives June 18, December 24 and December 31, 2027 (which match the Judicial Branch's 2027 list) and November 10, 2028.
- **Filing days:** every weekday the court is open, Monday, December 7, 2026 through December 31, 2030: **1,017, 4 of them Columbus Days.**

**Money case** (latest open Tuesday 63 days or less out, its fourteenth day before counted back under Rule 306(a), on or after the filing day):

| Filing day | Days to serve (number of dates) | Total |
|---|---|---|
| Tuesday | 49 (201), 48 (4), 42 (3), 35 (1) | 209 |
| Wednesday | 48 (201), 47 (4), 41 (3), 34 (1) | 209 |
| Thursday | 47 (198), 46 (4), 40 (3), 33 (1) | 206 |
| Friday | 46 (198), 45 (4), 39 (3), 32 (1) | 206 |
| Monday | 43 (180), 42 (3), 36 (3), 29 (1) | 187 |

- 15 week-less dates: May 2-8, 2028; April 17-23, 2029; October 23-29, 2029.
- 5 two-week-less dates: October 30-November 5, 2029.
- 19 day-less dates: May 16-22, 2028; May 1-7, 2029; November 6-19, 2029, less November 12, 2029.
- Tuesday holidays in range: July 4, 2028; June 19 and December 25, 2029; January 1, 2030.

All of this matches the row's rule and notes exactly.

**Dated examples, all right:**
- A return on Friday, June 25, 2027: service by Thursday, June 17.
- A return on Monday, October 18, 2027: service by Friday, October 8 (Columbus Day passed over under 306(a)(2)).
- A summons issued on Columbus Day 2027 with a 7-day return: no day to serve, covered by the course.
- A Tuesday, July 18, 2028 money appearance: service by Monday, July 3, 2028.
- A return set on December 24, 2027: continued to Monday, December 27, 2027 (24-11-101(2) moves only a Sunday holiday, so the 27th is open).
- A small claims trial on Monday, January 10, 2028: service by Thursday, December 23, 2027.

### Legal points
- **C.R.C.P. 306(a)(1)** counts backward for a period measured before an event. **306(a)(2)** names Columbus Day, not Cabrini Day or Juneteenth, but adds "any other day except Saturday or Sunday when the court is closed", which reaches both, since the courts close on them. The row's "treat Columbus Day as a holiday too" for the backward count is the earlier, safe deadline.
- **24-11-110:** "next succeeding full business day at such public office at the same time and place". It applies to a closed public office or a Saturday. 24-11-101(2) continues a holiday return "to the next succeeding day at the same time and place" (or past a Sunday). Taken together, the row's "next full business day, at the same time and place" is right.
- **Mailing under 13-40-112(2), (4):** "business days" exclude only Saturdays, Sundays and legal holidays.
  - **The 2027 Fridays:** stated both ways (the Branch lists them as legal holidays; 24-11-101(2) moves only a Sunday holiday). Mailing on the filing day or the Friday is safe under both readings.
  - **Columbus Day:** stated both ways. It isn't a 24-11-101(1) holiday and the courts are open; whether 306(a)(2) reaches 13-40-112(4) is for the courts. Mailing by the Monday is safe under both.
- **Eviction return dates:** set at filing by the summons the clerk issues at the counter (C.R.C.P. 303.1(b); 13-40-111(1)), never by a phone call. The course works whether or not evictions are on the Tuesday 2:00 p.m. docket.
- **Weapons:** the statute sentences keep every exception that matters to a landlord:
  - 105.3(2)(e), parking-area carry with a permit;
  - 105.3(5), secure storage in a vehicle;
  - 114.5(1)(a)-(d), the container and vehicle rules (the locked recreational vehicle option is left out, which only narrows the course);
  - 114.5(4), the disability soft-sided option;
  - 214(3.5)(b), a permit doesn't override 105.3.

  The other 105.3(2) and 114.5(3) exceptions are summarized as such, and the notes list 105.3(2)'s. 25-31's items 1-3, 6 and 7 are stated right after round 1, and so are 25-12's exception, its sound condition, its inside-but-not-courtrooms scope and its weekday grounds hours. One sentence states 105.3(1)(b) wider than its text (fix below).
- **13-6-410 (whole):** the small claims course is safe under every reading. It files JDF 4 at once, asks for the $35 recording, cites 13-6-410, and orders the written transcript too if told only that will do. "Nominal fee" is left alone.
- **"For the courts":** each use comes with a course safe under every reading: fee-waiver e-filing, the mailing Fridays and Columbus Day, the sheriff's 105.5(2) and zone-fee readings, the writ's $200 limit, the landlord's lien on a whole house, and small claims venue under 411.5(2).

## Rows

### crt-co-23jd-cjo-25-31-weapons: MINOR (105.3(1)(b) stated wider than its text)
Round 1's fixes read right against 25-12 and 25-31. One remaining point: 18-12-105.3(1)(b)(II) reaches a building only while "A meeting of a local government's governing body is being conducted", and (I) names "chambers or galleries". The row's "has its chambers or meets" turns (II) into a standing rule. The course is the same either way.

Replace (rule):
> has its chambers or meets, or one of its elected members or its chief executive officer has an official office, in any 23rd JD courthouse isn't published; where one does,
with:
> has its chambers or galleries, or one of its elected members or its chief executive officer has an official office, in any 23rd JD courthouse isn't published, nor whether such a body ever meets in one; where one does, or while such a meeting is being held there,

The pieces for (1)(b)(I) and (III) and (4)(b) are already in the quote. The new wording adds no single-quoted passage.

### crt-co-elbert-clerk-filing: OK
The hours, addresses, no-email line, the three filing routes, payments, records (3 business days), e-filing, CJO 2025-62 (Lynda Eichler, over the listing's title) and the course all check against the pages. The December 7, 2026 noon-1:30 closure will go stale after that day; it is right now.

### crt-co-elbert-returns: MINOR (the closure course misses a part-day first business day)
The counts, dated examples, eviction service, money-case, mailing, victim-survivor and alias steps are all right (above).

**The closure step.** CJO 25-34 II.A has parties appear at 8 a.m. on "the first business day following the closure". 24-11-110 continues the matter to the "next succeeding full business day". After a weather closure, the next day may be a delayed opening. That is a business day under one reading of the order but not a full business day under the statute. The course ("from 8:00 a.m. on the next full business day") would then skip the order's day. Being there on both days is safe under every reading.

Replace (rule):
> so be at the courthouse from 8:00 a.m. on the next full business day through the original time (for a return set on Friday, December 24, 2027, Monday, December 27, 2027), and follow any notice from the court resetting it;
with:
> so be at the courthouse from 8:00 a.m. (or its opening, if later) through the original time on the first business day after the closure (for a return set on Friday, December 24, 2027, Monday, December 27, 2027), and if the courthouse opens that day for only part of the day, be there again from 8:00 a.m. through the original time on the next full business day; follow any notice from the court resetting it;

### crt-co-elbert-remote: OK
The prior-approval sentence, the livestream warning, Judge Devlin's code (2664 490 0816) and phone (720-650-7664), and the 13-40-113.5(1)(a), (2) and 113(4)(c) statements match. In residential county court evictions the statute controls, and the course is safe either way.

### crt-co-elbert-self-help: OK
After round 1, the clinic is offered only once later dates are listed. The center's address, hours, email, phone and virtual sessions, the flyer's details (651 Beverly St., (303) 646-3416, first Wednesday 2-4 p.m., dates through December 2, 2026), the local resources and the interpreter coordinator all match.

### crt-co-elbert-mediation-not-published: OK
The listing has no mediation item. The links are as stated, and "encourages the parties" is quoted. 13-40-110(1)(a)(I)-(III) and (d) are stated with every exception, read whole.

### crt-co-elbert-sheriff-service-not-published: OK
The FAQs' lines are stated at the right width against 13-40-112(2) and C.R.C.P. 304(c). The title 30 fee statements and the "for the courts" readings, each with its cautious course, are the VERIFIED Pitkin wording, and the pieces check.

### crt-co-elbert-sheriff-writ-not-published: OK
This is the VERIFIED Pitkin text but for the court names. The 13-40-122(1)(a.5) exceptions attach to the SSI, SSDI and Colorado Works 30 days only. The lien, abandonment and pet steps are stated with their conditions.

### crt-co-elbert-sc-not-published: OK
- **Venue:** 13-6-411.5(1)-(2) stated both ways, with the cautious course.
- **Rules:** service under 504(a)-(c), 507, 511(b), 515(a) and 519 are right, and the January 10, 2028 count-back is right.
- **The FAQs' service line:** the rule controls, as stated.
- **Transcripts:** the 13-6-410 course is right.

## Task B

Round 1's block applies cleanly: each old text occurs once in its field of `crt-co-23jd-cjo-25-34-closures`. Its new quote pieces are in CJO 25-34 and the 2026 C.R.S. 24-11-110, and both single-quoted passages in the resulting rule are in the resulting quote. The result states the order and the statute both ways, says the statute controls, and adds no row id beyond the cross-reference already there and no process words.

Two corrections:
1. **The part-day first business day** (as in `crt-co-elbert-returns` above). The order's "first business day following the closure" may be a delayed-opening day that isn't a "full business day" under 24-11-110, so the course should cover both days.
2. **24-11-110's opening.** The rule's "on a day it is closed" rests on the statute's opening ("If, on any day when the public office concerned is closed, or on a Saturday, ..."), which round 1's quote leaves out. It's added as a piece. The piece was checked against `crs2026-title-24.txt`; the section's text runs across a page break after "defaulted,", hence the separate pieces.

Apply this block in place of round 1's.

### crt-co-23jd-cjo-25-34-closures: MINOR (24-11-110's "same time and place" missing from the course; the part-day first business day)

Replace (rule):
> isn't lost but continues to the next full business day (co-rule-306-a-time-computation). For a landlord: if the courthouse closes on your hearing day, come to the courthouse at 8 a.m. on the next business day unless the division tells you otherwise;
with:
> isn't lost but continues to the next full business day at the same time and place (C.R.S. 24-11-110; co-rule-306-a-time-computation). The order's 8 a.m. appearance and the statute's same time don't easily mesh, and the statute controls. For a landlord: if the courthouse closes on your hearing day and the court's papers don't reset it, be at the courthouse from 8 a.m. (or its opening, if later) through the hearing's original time on the first business day after the closure, which meets both the order and the statute, and if the courthouse opens that day for only part of the day, be there again from 8 a.m. through the original time on the next full business day; follow any instruction from the judicial officer or the division's staff resetting it;

Replace (quote):
> unless instructed otherwise by the judicial officer in charge of the case or by the assigned division's staff.
with:
> unless instructed otherwise by the judicial officer in charge of the case or by the assigned division's staff. [...] If, on any day when the public office concerned is closed, or on a Saturday, any document is required to be filed with any public office [...] or any appearance or return is required to be made at any such public office, [...] then any such filing, appearance, return, act, or duty so required or scheduled shall neither be abated nor defaulted, [...] but the same shall stand continued to the next succeeding full business day at such public office at the same time and place.

Replace (notes):
> (24-11-110's opening read 2026-12-03).
with:
> (24-11-110's opening read 2026-12-03). Targeted fix (check-elbert-2026-12-05-r1.md and -r2.md, Task B): 24-11-110's continuance 'at the same time and place' stated beside the order's 8 a.m., with a course meeting both (from 8 a.m. through the original time on the first business day after the closure, and again on the next full business day if that day is only partly open); C.R.S. 24-11-110 read whole 2026-12-05 in the official 2026 text.

The resulting rule's single-quoted passages ('Announcements, Closures, Delays or Cancellations' and the order's II.A sentence) are both in the resulting quote. "a filing due on the closure day is due the next day the court is open", left unchanged, is never later than 24-11-110's next full business day, so it is safe.

## Contacts

**1 edit.** The other 5 rows match the pages:
- **Addresses and phone:** 751 Ute Ave. / P.O. Box 232, Kiowa; 303-621-2131.
- **Hours:** 8:00-4:00, except state holidays; the December 7, 2026 clerk's office closure.
- **Email:** elbertclerk@, given as a contact, not a filing address.
- **Self Help Center:** its hours and Tuesday/Thursday Webex sessions.
- **People and returns:** Judge Devlin (Division A), Judge Slade (Division 1, 303-621-2131), Chief Judge Stuart, Court Executive Rigato (720-437-6200); district Rule 120 returns Wednesdays at 8:15 a.m.
- **The clerk row's return-date wording:** set at filing on the summons, never by phone.

The courthouse row's notes drop 25-12's solicitation exception, the same point round 1 fixed in the weapons row.

### Contact "Elbert County Court", courthouse: MINOR (notes drop 25-12's exception)

Replace (notes):
> CJO 2025-12 bars picketing, signs, literature, soliciting and similar activities inside and on the marked grounds;
with:
> CJO 2025-12 bars picketing, signs, literature, soliciting (except toward the Judicial Branch or Elbert County) and similar activities inside (other than courtrooms) and on the marked grounds on weekdays 6:30 a.m.-6:30 p.m.;

As round 1 noted, the clerk row's one-off December 7, 2026 closure in `hours` will go stale after that day; it can be dropped at the next refresh.
