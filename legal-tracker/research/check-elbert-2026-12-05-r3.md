# Independent check, round 3 (last): Elbert County Court, its Small Claims Division, and the 23rd JD weapons row

Staging file: `legal-tracker/research/staging/court-elbert.csv` (9 rows, all NEEDS_REVIEW, with the edits from rounds 1 and 2 applied). I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/elbert/CONTACTS-PROPOSED.csv` and, for Task B, round 2's block for the VERIFIED `crt-co-23jd-cjo-25-34-closures` row.

I checked from disk only on 2026-12-05. I fetched nothing, ran no git and no backend tests, and edited nothing but this report. I didn't draft or check these rows before. I read every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`) as if it were new, then read rounds 1 and 2 and the decision log's "Elbert: drafting", "round 1" and "round 2" sections.

**Counts: 9 checked. OK 9, MINOR 0, SERIOUS 0.**
- Row edits: 0.
- Contact edits: 0.
- Task B: round 2's block is right in substance and applies cleanly. The corrected block below changes one clause, which said the first-business-day course meets the statute even on a part-day, and adds -r3 to the notes.

## What I did

### Quotes
I wrote my own checker (`python3 -I`, paths as arguments: `/tmp/claude-1000/s/688424418302/scratchpad/r3/qc.py`).
- **Normalizing:** NFKC; curly quotes, dashes, soft hyphens, zero-width spaces, BOMs, no-break spaces and form feeds folded; whitespace collapsed. A line-break hyphen is tried three ways: dropped, kept as "-" and kept with its space.
- **Sources:** `elbert/txt/` and `douglas/txt/`, `eagle/txt/e-filing-non-attorneys.txt`, `grand/txt/holidays.txt`, every `rules/lexis/` file cut at "Annotations", and the 2026 C.R.S. titles 13, 18, 24, 30 and 38. Statute ANNOTATION blocks and page headers were cut.

**Result: 211 pieces, 0 missing.** On my first pass two pieces showed as missing: "victim-survivor" in 13-40-110(3.5) and 13-40-122(1)(a.5). Both break across a line in the source, and both were found once I kept the hyphen.

**Single quotes in `rule`:** 68 single-quoted passages across the 9 rows (6, 16, 11, 5, 1, 1, 10, 10, 8). Every one is in that row's own quote.

**Planted negatives: 20 (my own set). Nineteen were caught:**
- 25-12 grounds enforcement Monday-Saturday;
- amplification audible in "hallways";
- the personal-case list without mental health;
- "chambers or offices" in 105.3(1)(b)(I);
- a class 2 misdemeanor under 105.3(3);
- unlawful storage as a petty offense;
- an "attended" vehicle;
- Wednesday civil returns;
- Columbus Day as the "first" Monday in 306(a)(2);
- "next succeeding business day" in 24-11-110;
- "court closures" in 13-40-112(4);
- 21 days in 13-40-111(1);
- December 23 as the 2027 Christmas closure;
- meeting code 2664 490 0861;
- a noon-to-1:00 closure;
- P.O. Box 323;
- 615 Beverly St.;
- "a reasonable fee" in 13-6-410;
- fourteen days in 13-40-122(1)(a.5).

The twentieth, 25-12's exception naming "Douglas County", is found, correctly, in Douglas's own CJO 25-11 (`douglas/txt/`), as round 2 also saw. No Elbert row says it.

**No process notes in landlord-facing fields:** no `rule` has Drafted, checker, round, tools/, .py, .md, .csv, VERIFIED, NEEDS_REVIEW, staging, SOP or Claude. Each row's notes still end "Drafted 2026-12-05; no independent check yet." That is the builder's marker, which the merge replaces. The weapons row's notes name round 1's fixes but not round 2's 105.3(1)(b) wording, so the merge note should add it.

**No row sends the landlord to the clerk with questions.** The only contacts given are for filing, paying, records, self-help, interpreters, reconnecting to a remote hearing, written approval for a virtual appearance outside residential evictions, and asking before bringing an evidence item past security. Each is a request for the court to act.

### Orders, pages and statutes read whole
- **Orders:** CJO 25-31 and 25-12 (text layers), CJO 25-34 (`cmp`: the Elbert and Douglas PDFs are byte-identical) and CJO 2025-62.
- **Elbert pages and files:** the order listing (`cjo-index.tsv`), the County Civil Case sheet, the Elbert FAQs, the records sheet, the clinic flyer, the Self-Help Center sheet, and the county, location, Judges and Staff and collections pages.
- **Holidays:** the Judicial Branch's 2027 holiday list.
- **C.R.S.:** 18-12-105.3 (whole), 18-12-114.5 (whole), 18-12-214(3.5) and (4); 24-11-101 and 24-11-110 (whole); 13-40-110(1), (3.5); 13-40-111 (whole); 13-40-112 (whole); 13-40-113(4); 13-40-113.5 (whole); 13-6-410; 13-6-411.5; 13-6-501(5); title 38, article 12, part 1's section list.
- **C.R.C.P.** (rule text): 304(b)-(d), 306, 312, 504, 511 and 515.

### Dates and counts (recomputed independently)
My own script: `/tmp/claude-1000/s/688424418302/scratchpad/r3/cal.py`.
- **Holidays used:** the 24-11-101(1) holidays with the Sunday rule, plus a Friday closure before each Saturday holiday. Only four Fridays in the range need one: June 18, December 24 and December 31, 2027 (all on the Branch's 2027 list) and November 10, 2028.
- **Columbus Day:** an open filing day, but a holiday for the Rule 306(a) backward count.
- **Filing days:** Monday, December 7, 2026 through December 31, 2030: **1,017, 4 of them Columbus Days.**

**Money case** (latest open Tuesday 63 days or less out, its fourteenth day before counted back, on or after the filing day):

| Filing day | Days to serve (number of dates) | Total |
|---|---|---|
| Tuesday | 49 (201), 48 (4), 42 (3), 35 (1) | 209 |
| Wednesday | 48 (201), 47 (4), 41 (3), 34 (1) | 209 |
| Thursday | 47 (198), 46 (4), 40 (3), 33 (1) | 206 |
| Friday | 46 (198), 45 (4), 39 (3), 32 (1) | 206 |
| Monday | 43 (180), 42 (3), 36 (3), 29 (1) | 187 |

- 15 week-less dates: May 2-8, 2028; April 17-23, 2029; October 23-29, 2029.
- 5 two-week-less dates: October 30-November 5, 2029.
- 19 day-less dates: May 16-22, 2028; May 1-7, 2029; November 6-19, 2029, less the closed Monday, November 12, 2029.
- Tuesday closures in range: July 4, 2028; June 19 and December 25, 2029; January 1, 2030.

All of this matches the row's rule and notes exactly.

**Dated examples, all right:**
- A return on Friday, June 25, 2027: service by Thursday, June 17.
- A return on Monday, October 18, 2027: service by Friday, October 8.
- A summons issued on Columbus Day 2027 with a 7-day return: no day to serve, covered by the course.
- A Tuesday, July 18, 2028 money appearance: service by Monday, July 3, 2028.
- A return set on Friday, December 24, 2027: continued to Monday, December 27, 2027 (24-11-101(2) moves only a Sunday holiday, so December 27 is open).
- A small claims trial on Monday, January 10, 2028: the fifteenth day before is Sunday, December 26, so service is by Thursday, December 23, 2027.

### Legal points
- **C.R.C.P. 306(a)(1):** "backward when measured before an event"; the rows count back that way. 306(a)(2) names Columbus Day, not Cabrini Day or Juneteenth, but its "any other day except Saturday or Sunday when the court is closed" reaches both. Treating Columbus Day as a holiday for the backward count gives the earlier deadline, which is safe.
- **24-11-110** reaches a closed public office or a Saturday and continues the matter to the "next succeeding full business day ... at the same time and place". 24-11-101(2) continues a holiday return "to the next succeeding day at the same time and place". The returns row's "next full business day, at the same time and place" reads the two together correctly.
- **CJO 25-34** is written for unforeseen closures (weather, utilities). The returns row applies its II.A to a holiday too. The course, at the courthouse from 8 a.m. through the original time, is safe whether or not the order reaches holidays.
- **Mailing under 13-40-112(2), (4):** "business days" exclude only Saturdays, Sundays and legal holidays.
  - **The 2027 Fridays:** stated both ways (the Branch's list against 24-11-101(2)). Mailing on the filing day or that Friday is safe.
  - **Columbus Day:** stated both ways. It isn't in 24-11-101(1) and the courts are open; whether 306(a)(2) reaches 13-40-112(4) is for the courts. Mailing by the Monday is safe.
  - **A lead, no fix here:** the mailing sentence names only the 2027 Fridays. Friday, November 10, 2028 (Veterans Day falls on a Saturday) isn't covered, and the same VERIFIED wording runs through the other counties' returns rows. The general course already says to mail by the next business day "without waiting for the court to reopen", so it stays safe.
- **Eviction return dates:** set at filing by the summons the clerk issues at the counter (13-40-111(1); C.R.C.P. 303.1(b)), never by a phone call. Both readings of the Tuesday 2:00 p.m. docket are stated.
- **Weapons:** read whole against the statutes. Every exception that matters to a landlord is kept: 105.3(2)(e), (4)(b), (5); 114.5(1)(a)-(d), (4) and the (3) exceptions named as such; 214(3.5)(b).
  - The locked recreational vehicle option is left out, which only narrows the course.
  - Round 2's 105.3(1)(b) wording now matches (I)-(III): "chambers or galleries"; a meeting only "while ... being held".
  - 25-31's items 1-7 and 25-12 are stated right: its solicitation exception, its sound condition, "other than courtrooms" and the weekday 6:30-6:30 grounds hours.
  - 25-12's first bullet ends "or engaging in similar conduct that interferes ...". The row states the bar flatly, and its course (don't do these things) is safe under either reading.
- **13-6-410 (whole):** the small claims transcript course (JDF 4 at once, the $35 recording, cite 13-6-410, order the written transcript too if told only that will do) is safe under every reading.
- **13-6-411.5:** the venue sentences match (1)-(2). Part 1 of article 12 of title 38 is 38-12-101 to -106, as stated. The "isn't sued ... just because the rental is there" sentence is the wording of 21 VERIFIED rows.
- **"For the courts":** each use comes with a course safe under every reading: fee-waiver e-filing, the mailing Fridays, Columbus Day, the sheriff fee readings, the writ, the lien and small claims venue.

## Rows

### crt-co-23jd-cjo-25-31-weapons: OK
Read against 25-31 and 25-12 (text layers) and 18-12-105.3, 114.5 and 214, all whole. Round 2's (1)(b) fix is applied and reads right. The notes should add round 2's fix at merge (process only).

### crt-co-elbert-clerk-filing: OK
These all match the pages, the FAQs, the County Civil Case sheet, the collections page and CJO 2025-62:
- the hours, addresses, phone and emails;
- the no-email line and the three filing routes;
- payments (no cash by mail, no phone payments) and the $25 plan fee for fines and fees;
- records (3 business days) and e-filing;
- Lynda Eichler.

The 13-40-113.5(1)(b), (e) sentences match the statute. The December 7, 2026 closure will go stale after that day.

### crt-co-elbert-returns: OK
The counts, examples, mailing, victim-survivor (13-40-112(1), 110(3.5)), alias summons and no-appearance steps are all right (above). The two closure steps (after a closure; on a part-day) fit 25-34 II.A and 24-11-110 and are safe under every reading.

### crt-co-elbert-remote: OK
The virtual page's sentences, the meeting code and phone, and 13-40-113.5(1)(a), (2) and 113(4)(c) all match. The statute controls in residential county court evictions, as stated.

### crt-co-elbert-self-help: OK
The center's address, hours, phone and email, the 15-minute Webex sessions, the flyer (651 Beverly St., (303) 646-3416, first Wednesday 2-4 p.m., 2026 dates through December 2) and the interpreter coordinator all match.

### crt-co-elbert-mediation-not-published: OK
No order on the listing is titled as addressing mediation. 13-40-110(1)(a)(I)-(III) and (d) are stated with every ground and exception.

### crt-co-elbert-sheriff-service-not-published: OK
The text is the VERIFIED Pitkin row's but for the court names and the FAQs' sentences. Those sentences are stated at the right width against C.R.C.P. 304(c) and 13-40-112(2). None of the 24 listing titles addresses service.

### crt-co-elbert-sheriff-writ-not-published: OK
The VERIFIED Pitkin text but for the court names (diffed sentence by sentence).

### crt-co-elbert-sc-not-published: OK
- **Rules:** 504(a)-(c), 507, 511(b), 515(a) and 519 are stated right.
- **Venue:** 13-6-411.5 stated both ways, with the cautious course.
- **The January 10, 2028 count-back** is right.
- **Transcripts:** the 13-6-410 course is right.
- **The FAQs' "Generally, process service is the only method":** the rule controls, as stated.

## Task B

Round 2's block applies cleanly: each old text occurs exactly once in its field. I applied it to a scratch copy and checked the result.
- **Quote:** all 6 pieces of the resulting quote are in CJO 25-34 (Douglas copy) and the 2026 C.R.S. 24-11-110.
- **Single quotes:** both single-quoted passages in the resulting rule are in the resulting quote.
- **Process words and ids:** the rule has none beyond the cross-reference already there.
- **Both ways:** the order and the statute are stated both ways, with the statute controlling, and the two-day course is safe under every reading.
- **The filing sentence:** "a filing due on the closure day is due the next day the court is open" is never later than either reading, so it is safe.

One correction. The resulting sentence says being there on the first business day after the closure "meets both the order and the statute". That is true only when that day is a full business day. When it is a part-day, the clause that follows (be there again on the next full business day) is what meets the statute. The block below changes that clause and adds -r3 to the notes. Everything else is round 2's.

Apply this block in place of round 2's.

### crt-co-23jd-cjo-25-34-closures: MINOR (24-11-110's "same time and place" missing from the course; the part-day first business day)

Replace (rule):
> isn't lost but continues to the next full business day (co-rule-306-a-time-computation). For a landlord: if the courthouse closes on your hearing day, come to the courthouse at 8 a.m. on the next business day unless the division tells you otherwise;
with:
> isn't lost but continues to the next full business day at the same time and place (C.R.S. 24-11-110; co-rule-306-a-time-computation). The order's 8 a.m. appearance and the statute's same time don't easily mesh, and the statute controls. For a landlord: if the courthouse closes on your hearing day and the court's papers don't reset it, be at the courthouse from 8 a.m. (or its opening, if later) through the hearing's original time on the first business day after the closure, which meets the order and, when that day is a full business day, the statute, and if the courthouse opens that day for only part of the day, be there again from 8 a.m. through the original time on the next full business day; follow any instruction from the judicial officer or the division's staff resetting it;

Replace (quote):
> unless instructed otherwise by the judicial officer in charge of the case or by the assigned division's staff.
with:
> unless instructed otherwise by the judicial officer in charge of the case or by the assigned division's staff. [...] If, on any day when the public office concerned is closed, or on a Saturday, any document is required to be filed with any public office [...] or any appearance or return is required to be made at any such public office, [...] then any such filing, appearance, return, act, or duty so required or scheduled shall neither be abated nor defaulted, [...] but the same shall stand continued to the next succeeding full business day at such public office at the same time and place.

Replace (notes):
> (24-11-110's opening read 2026-12-03).
with:
> (24-11-110's opening read 2026-12-03). Targeted fix (check-elbert-2026-12-05-r1.md, -r2.md and -r3.md, Task B): 24-11-110's continuance 'at the same time and place' stated beside the order's 8 a.m., with a course meeting both (from 8 a.m. through the original time on the first business day after the closure, and again on the next full business day if that day is only partly open); C.R.S. 24-11-110 read whole 2026-12-05 in the official 2026 text.

The resulting rule's single-quoted passages ('Announcements, Closures, Delays or Cancellations' and the order's II.A sentence) are both in the resulting quote. The row's `last_checked` (2026-12-03) should move to the merge date when the block is applied.

## Contacts

**All 6 rows OK; no edits.** Each matches the pages:
- **Addresses and phone:** 751 Ute Ave. / P.O. Box 232, Kiowa; 303-621-2131.
- **Hours:** 8:00-4:00 except state holidays; the December 7, 2026 noon-1:30 clerk's office closure.
- **Email:** elbertclerk@ (given as a contact, not a filing address) and Elbertjury@ (Judges and Staff page).
- **Self Help Center:** 4000 Justice Way; 8:30-12:30 and 1:30-4:00; 15-minute Webex on Tuesday and Thursday; county and case number in the subject line.
- **Elizabeth clinic:** 651 Beverly St.; 303-646-3416; 2026 dates only.
- **People and returns:** Judge Devlin (Division A), Judge Slade (Division 1), Chief Judge Stuart, Court Executive Rigato (720-437-6200); district Rule 120 returns Wednesdays at 8:15 a.m.
- **The clerk row's return-date wording:** set at filing on the summons, never by phone.
- **The courthouse row's notes:** after round 2, these state 25-12's exceptions (soliciting toward the Judicial Branch or Elbert County, "other than courtrooms", weekday 6:30-6:30 grounds hours) correctly.

As rounds 1 and 2 noted, the clerk row's one-off December 7, 2026 closure in `hours` goes stale after that day and can be dropped at the next refresh.
