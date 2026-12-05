# Independent check, round 1: Lincoln County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-lincoln.csv` (8 rows, all NEEDS_REVIEW): seven Lincoln County Court rows and one Small Claims Division row. I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/lincoln/CONTACTS-PROPOSED.csv`.

I checked from disk only on 2026-12-05. I fetched nothing, ran no git and no backend tests, and edited nothing but this report. I didn't draft the rows. I read every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`) and the drafter's "Lincoln: drafting (2026-12-05)" section.

**Counts: 8 checked. OK 6, MINOR 2, SERIOUS 0.**
- Row edits: 3 (2 in `rule`, 1 in `notes`).
- Contact edits: 0.

## What I did

### Quotes
My own checker (`python3 -I`, paths as arguments: `/tmp/claude-1000/s/688424418302/scratchpad/lnchk/qc.py`).
- **Normalizing:** NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs, no-break spaces and form feeds handled; whitespace collapsed. Each quote split on `[...]`; each piece tried as is, with a line-break hyphen dropped and with it kept.
- **Sources:** every `lincoln/txt/`, `elbert/txt/` and `douglas/txt/` file; `eagle/txt/e-filing-non-attorneys.txt` and `grand/txt/holidays.txt`; every `rules/lexis/` file cut at "Annotations"; the 2026 C.R.S. titles 13, 18, 24, 30 and 38, each ANNOTATION block cut to the next section heading.

**Result: 187 pieces, 0 missing** (two victim-survivor pieces needed the hyphen-kept variant, as in Elbert).

**Single quotes in `rule`:** 65 single-quoted passages (a possessive-tolerant match; the drafter counted 66). Every one is in that row's own quote.

**Planted negatives: 23.** 21 caught: Thursday and 10:30 returns; "does not accept emailed documents"; "accepts faxed documents"; a transposed fax and phone; transposed FED room and Courtroom A codes; P.O. Box 182; e-filing "before" the complaint; "Telephone Payments Accepted"; each collections email swapped to the other page's label; recording "permitted"; 24-11-110 "at 8 a.m."; "ten days" in 13-40-112(3); a $35 plan fee; a 5:00 p.m. close; a "reasonable fee" in 13-6-410; "five nor more than fourteen days"; a D23-Elbert webex link. The two found were expected: "Generally, process service is the only method..." (a true control) and "County Court Judge Rory Devlin Division A" (Elbert's virtual page is in the union; no Lincoln row says it).

**No process notes in landlord-facing fields:** none of Drafted, checker, tools/, .py, VERIFIED, NEEDS_REVIEW, Claude, builder or scratch in any `rule`.

### Pages and orders read
The county page (Highlights, General Contact Information, the no-fax line, Self Help Resources), the location page (fax number, "C" case returns, 23Collections@), the Judges and Staff page (Cabral, Division A; an empty Magistrate heading; Graham; Fyles; Rigato; the coordinator), the virtual page, the FED room sheet (media/12224), the Lincoln FAQs (media/20443) whole, the records sheet (media/14567), the collections page, CJO 2025-40 whole, the Third Amended CJO 2026-01 (Lincoln County: Judge Miles Cabral), the 25-item listing (`cjo-index.tsv`) and the 2027 holiday closure page.

### Dates and counts (recomputed independently)
`/tmp/claude-1000/s/688424418302/scratchpad/lnchk/cal.py`, Python's calendar. Holidays: 24-11-101(1) with the Sunday rule (Cabrini Day closed); Columbus Day for Rule 306(a) counting only (a filing day); the 2027 Friday closures (June 18, December 24, December 31) and an assumed Friday closure before each later Saturday holiday. Filing days Monday, December 7, 2026 through December 31, 2030: **1,017, 4 of them Columbus Days.**

**Money case** (latest open Wednesday 63 days or less out whose fourteenth day before, counted back under 306(a), is on or after the filing day):

| Filing day | Days to serve (number of dates) | Total |
|---|---|---|
| Wednesday | 49 (201), 48 (4), 42 (3), 35 (1) | 209 |
| Thursday | 48 (198), 47 (4), 41 (3), 34 (1) | 206 |
| Friday | 47 (198), 46 (4), 40 (3), 33 (1) | 206 |
| Monday | 44 (180, the 4 Columbus Days among them), 43 (3), 37 (3), 30 (1) | 187 |
| Tuesday | 43 (201), 42 (4), 36 (3), 29 (1) | 209 |

Matches the notes exactly: 15 week-less (May 2-8, 2029; April 17-23, 2030; October 23-29, 2030), 5 two-week-less (October 30-November 5, 2030), 19 day-less (May 16-22, 2029; May 1-7, 2030; November 6-19, 2030 less Veterans Day, Monday, November 11). The Wednesday holidays in reach are July 4, 2029, June 19, 2030, December 25, 2030 and January 1, 2031, and the Tuesday before each is open. The rule's 49/48/47/44/43 sentence is right.

**Dated examples, all right:** Monday, October 18, 2027 eviction return, served by Friday, October 8 (Columbus Day October 11); Friday, June 25, 2027, by Thursday, June 17; the Columbus Day 7-day case (the only open issue day with no day to serve); Wednesday, July 18, 2029 money appearance, by Tuesday, July 3, 2029; a December 24, 2027 return continued to Monday, December 27, 2027; small claims trial Monday, January 10, 2028, by Thursday, December 23, 2027.

**Eviction, if the Wednesday returns include evictions (not in the row; computed for the question):** the latest open Wednesday 7 to 14 days out leaves service due 7 / 6 / 5 / 2 / 1 days after a Wednesday / Thursday / Friday / Monday / Tuesday filing in most weeks (Wednesday 203, 2 at 6, 3 at 0; Thursday 199, 3 at 5; Friday 199, 3 at 4; Monday 180, 3 at 1; Tuesday 202, 3 at 0). On 17 filing days (June 21-26, 2029; June 6-11, 2030; December 12-24, 2030) no open Wednesday falls 7 to 14 days out at all. So the row's "if they do, the return is a Wednesday at 9:30 a.m. 7 to 14 days after the summons issues" isn't always possible, and a Monday or Tuesday filing would leave one or two days. The course (the clerk's date on the summons, a server ready from the issue day) stays safe; the fix below states this.

### Legal statements
**Read whole against the text:** C.R.S. 13-40-112, 24-11-101, 24-11-110, 13-6-410, 13-6-501(5); C.R.C.P. 303.1, 306(a), 312(a), 504, 519.
- **24-11-110 and the 25-34 course:** the returns row's closure step matches the merged `crt-co-23jd-cjo-25-34-closures` row (from 8 a.m. through the original time on the first business day after, again on the next full business day if that day is only partly open; statute controls).
- **13-40-112(2), (4) mailing:** the 2027 Fridays are stated both ways (24-11-101(2) moves only a Sunday holiday; the closure page calls them "the legal holidays for the 2027 calendar year"), and mailing that day or at the latest the Friday is safe under both. Columbus Day: not in 24-11-101(1) (Cabrini Day is), in 306(a)(2); "mail that day or at the latest the Monday" is safe under both.
- **306(a)(1):** counted backward, the "next day" moves back; the row's Rule 306(a)(2) list (Columbus Day; any other weekday the court is closed) is right.
- **Eviction return dates:** 303.1(b) has the clerk issue all process for a party without an attorney; the course takes the date, time, place and judge on the summons as issued, files at the counter (which the FAQs require for a new FED anyway), and never has the landlord phone anyone. Right for any date the clerk sets.
- **Appearing at the return:** no Lincoln page says whether a return is a hearing, and there is no Lincoln no-appearance sheet; appearing, and defaulting only after close of business on the return day (13-40-111(1)), is safe under every reading.
- **Fax:** the location page lists Fax (719) 825-4093; the county page says the court "does not accept faxed documents". The course never faxes, which is safe both ways. No filing email is published either way; the course doesn't email. Right.
- **13-6-410 (whole):** a record of every proceeding; appeal under county court rules; "A tape recording of the trial proceedings shall satisfy any requirements of a transcript for appeal, upon the payment of a nominal fee by the appellant." The course (JDF 4 at once, the $35 audio, cite 13-6-410, order the written transcript too if told only that will do, not by fax) is safe; "nominal fee" is properly left for the courts.
- **Collections emails:** the county page gives 23DEL-Collections@, the location page 23Collections@; both stated, neither relied on. Right.
- **"Generally, process service is the only method":** the FAQs' sentence leads into family-law alternatives; the rows state it and keep 13-40-112(2) posting and mailing and C.R.C.P. 504(c)(1) certified mail, the statute and rule controlling. Right width.
- **No district row:** the listing is Elbert's plus 19-05 Bond Schedule (criminal); the VERIFIED `crt-co-23jd-*` rows cover what a landlord meets. Right.

## Answers to the drafter's questions
1. Yes to appearing at the return, and yes to the clerk's date on the summons. The money counts and dated examples are right. The eviction parenthetical needs the fix below.
2. Mostly. The room is used for eviction returns and answers, never the livestream, and the no-recording step matches the sheet. But because the sheet is posted publicly under "Public Livestreaming", "no connection information from the court has reached you" could be read as met by the sheet alone. The fix below ties the fallback to the papers in the case.
3. Yes to the fax point, the email point and both collections emails.
4. Yes.
5. Yes.

### crt-co-lincoln-clerk-filing: OK
Every fact checked against the county, location, collections, Judges and Staff and records pages, the FAQs and CJO 2025-40. Fax, email, e-filing and fee-waiver points are right and the course is safe.

### crt-co-lincoln-returns: MINOR (eviction Wednesday parenthetical overstates; Monday and Tuesday filings)
If evictions are among the Wednesday returns, a return 7 to 14 days out isn't always a Wednesday (17 filing days have no open Wednesday in the window), and a Monday or Tuesday filing leaves service due one or two days later.

Replace (rule):
> if they do, the return is a Wednesday at 9:30 a.m. 7 to 14 days after the summons issues), rather than choosing one yourself;
with:
> if they do, expect a Wednesday at 9:30 a.m., and since a summons issued on a Tuesday would then have service due by the next day, and one issued on a Monday by the Wednesday, file on a Wednesday, Thursday or Friday when you can), rather than choosing one yourself;

Replace (notes):
> so no days-to-serve count by filing weekday is given for evictions (the worst case, a return 7 days out, leaves only the day the summons issues).
with:
> so no days-to-serve count by filing weekday is given for evictions (the worst case, a return 7 days out, leaves only the day the summons issues). If evictions are among the Wednesday returns, the latest open Wednesday 7 to 14 days out has service due 7/6/5/2/1 days after a Wednesday/Thursday/Friday/Monday/Tuesday filing in most weeks (December 7, 2026 through 2030), less in holiday weeks, and 17 filing days (June 21-26, 2029, June 6-11, 2030 and December 12-24, 2030) have no open Wednesday 7 to 14 days out; so the rule doesn't promise a Wednesday 7 to 14 days out and says only to prefer a Wednesday, Thursday or Friday filing (independent check, round 1).

### crt-co-lincoln-remote: MINOR (fallback to in person tied to the case's papers)
The FED room sheet is posted for everyone under "Public Livestreaming". As written, a landlord could take the sheet itself as "connection information from the court" and skip being ready in person.

Replace (rule):
> if no connection information from the court has reached you by the day before, be ready to appear in person;
with:
> if nothing from the court in your case (the summons, a notice or an order) has confirmed by the day before that you may appear remotely, be ready to appear in person, since the FED room sheet is posted for everyone under 'Public Livestreaming';

('Public Livestreaming' is in the row's quote.)

### crt-co-lincoln-self-help: OK
### crt-co-lincoln-mediation-not-published: OK
### crt-co-lincoln-sheriff-service-not-published: OK
### crt-co-lincoln-sheriff-writ-not-published: OK
### crt-co-lincoln-sc-not-published: OK
The JDF 4 lines, 13-6-410, 504(c)(1), 519 and the January 10, 2028 example are right; the no-fax appeal step is right.

## Contacts
All 6 checked against the county, location, Judges and Staff and collections pages, the FAQs and the self-help sheet and flyer: addresses, P.O. Box 128, phone 719-743-2455, lincolnclerk@, hours, the no-fax line, Fyles, Cabral, Rigato and the self-help center are right, and they match the Elbert rows' pattern. No edits.
