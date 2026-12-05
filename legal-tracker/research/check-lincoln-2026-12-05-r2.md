# Independent check, round 2: Lincoln County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-lincoln.csv` (8 rows, all NEEDS_REVIEW), with round 1's edits applied. I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/lincoln/CONTACTS-PROPOSED.csv`.

I checked from disk only on 2026-12-05. I fetched nothing, ran no git and no backend tests, and edited nothing but this report. I didn't draft these rows and didn't check them in round 1. I read every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`), as if new. I also read the drafting and round 1 sections of the decision log.

**Counts: 8 checked. OK 7, MINOR 1, SERIOUS 0.**
- Row edits: 2 (1 in `rule`, 1 in `notes`), both in `crt-co-lincoln-returns`.
- Contact edits: 0.

## What I did

### Quotes
I wrote my own checker (`python3 -I`, paths as arguments: `/tmp/claude-1000/s/688424418302/scratchpad/r2/qc.py`).
- **Normalizing:** NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs, no-break spaces and form feeds handled; whitespace collapsed; case folded. Each quote is split on `[...]`, and each piece is tried as is and then with hyphens removed.
- **Sources:** every `.txt` file in `lincoln/txt/`, `elbert/txt/` and `douglas/txt/`; `eagle/txt/e-filing-non-attorneys.txt`; `grand/txt/holidays.txt`; every `rules/lexis/` file cut at "Annotations"; and C.R.S. 2026 titles 13, 24, 30 and 38 from `~/local-corpus-build/CO/_state/statutes/`, with each ANNOTATION block cut up to the next section heading.

**Result: 187 pieces, 0 missing.**

**Single quotes in `rule`:** I masked possessives (`/tmp/claude-1000/s/688424418302/scratchpad/r2/sq.py`) and found 67 single-quoted passages: clerk-filing 14, returns 13, remote 11, self-help 1, mediation 0, sheriff-service 10, sheriff-writ 10, small claims 8. Every one is in that row's own quote.

**Planted negatives: 26.** 25 were caught: Thursday and 10:30 returns; "does not accept emailed documents"; "accepts faxed documents"; a transposed phone and fax; transposed FED room and Courtroom A codes; a D23-Elbert Webex link; e-filing "before" the complaint; "Telephone Payments Accepted"; recording "permitted"; 24-11-110 "at 8 a.m."; "ten days" in 13-40-112(3); "reasonable fee" in 13-6-410; "five ... fourteen days"; Graham effective 2024; 5-day records answers; P.O. Box 182; Columbus Day "commonly called" in 24-11-101 (as the second or the first Monday); a "Monday, October 11, 2027 - Columbus Day" closure; a 49-day Rule 312(a) cap; "second business day" mailing; Judge Rory Devlin for Lincoln; a Wednesday December 24, 2027 closure. The one found was an expected control: "Friday, June 18, 2027 - Juneteenth" is a prefix of the true "(observed)" line.

**No process notes in landlord-facing fields:** none of Drafted, checker, tools/, .py, VERIFIED, NEEDS_REVIEW, Claude, builder, scratch, round 1, independent check, rule 80 or SOP appears in any `rule`.

**No row sends the landlord to the clerk with questions:** I scanned every `rule` for call, phone, contact the court or clerk, ask the clerk or court, check with and confirm with. The clerk appears only for filing, issuing the summons and alias summons, certified mail, JDF 4 and payments. The only calls the course tells the landlord to make are to the court after a remote disconnection and to the Self Help Center. The remote row's "ask the court in writing ... for approval" is a written request in a non-eviction case, not a question to the clerk. Eviction return dates come from the summons issued at the counter, never from a phone call.

### Dates and counts (recomputed independently)
Script: `/tmp/claude-1000/s/688424418302/scratchpad/r2/cal.py`, written fresh, using Python's datetime.
- **Holidays:** the 24-11-101(1) list with the Sunday rule (Cabrini Day closes the court).
- **Rule 306(a) counting:** Columbus Day is a holiday for counting only; it is a filing day.
- **Closures:** the court closes on the Friday before each Saturday holiday. The 2027 holiday page confirms June 18, December 24 and December 31; in range, only November 10, 2028 is assumed.
- **Filing days:** Monday, December 7, 2026 through December 31, 2030: **1,017, 4 of them Columbus Days.**

**Money case** (the latest open Wednesday 63 days or less out whose fourteenth day before, counted back under 306(a), is on or after the issue day). Days to serve after a filing on each weekday:

| Filing day | Days to serve (number of dates) | Total |
|---|---|---|
| Wednesday | 49 (201), 48 (4), 42 (3), 35 (1) | 209 |
| Thursday | 48 (198), 47 (4), 41 (3), 34 (1) | 206 |
| Friday | 47 (198), 46 (4), 40 (3), 33 (1) | 206 |
| Monday | 44 (180), 43 (3), 37 (3), 30 (1) | 187 |
| Tuesday | 43 (201), 42 (4), 36 (3), 29 (1) | 209 |

This matches the notes and the rule's 49/48/47/44/43 exactly. The Wednesday holidays in reach are July 4, 2029, June 19, 2030, December 25, 2030 and January 1, 2031.

**Eviction, if the Wednesday returns include evictions (13-40-111(1): 7 to 14 days after issue):**
- **No open Wednesday 7 to 14 days out on 17 filing days:** June 21, 22, 25 and 26, 2029; June 6, 7, 10 and 11, 2030; and December 12, 13 and 16-20, 23 and 24, 2030 (December 25 and January 1 are both holidays). This matches the notes.
- **The latest open Wednesday:** service is due 7, 6, 5, 2 or 1 days after a Wednesday, Thursday, Friday, Monday or Tuesday filing in most weeks. This matches the notes.
- **The earliest open Wednesday** (new in this round): after a Wednesday filing, the next Wednesday is 7 days out. In 206 of 209 Wednesday filings it is open, and it leaves 0 days, only the issue day itself. Thursday, Friday, Monday and Tuesday filings have only one Wednesday in the window, so their earliest and latest are the same. This is the basis of the one fix below.
- **The rule's course still works whatever date is set:** it uses the date the clerk puts on the summons, has a server ready from the issue day, and has a fallback to an alias summons. The 7-day worst case leaves no service day only for a summons issued on Columbus Day, as the rule says (Monday, October 11, 2027 + 7 counts back past Columbus Day and the weekend to Friday, October 8).

**Dated examples, all right:**
- An eviction return on Monday, October 18, 2027: the seventh day before is October 11, Columbus Day, so service is due by Friday, October 8.
- A return on Friday, June 25, 2027: the seventh day before is June 18, a closure, so service is due by Thursday, June 17.
- A money appearance on Wednesday, July 18, 2029: service is due by Tuesday, July 3, 2029.
- A return set on Friday, December 24, 2027 stands continued to Monday, December 27, 2027.
- A small claims trial on Monday, January 10, 2028: the fifteenth day before is Sunday, December 26, 2027, so service is due by Thursday, December 23, 2027.

### Legal statements
**Read against the official text:** C.R.S. 13-40-111(1), 13-40-112 (whole), 13-40-115, 13-6-410, 24-11-101(1)-(2), 24-11-110; C.R.C.P. 306(a)(1)-(2).
- **C.R.C.P. 306(a)(1):** the act's day is excluded, every day is counted, and the last day moves when it isn't a working day, counting backward for a period measured before an event. The returns and small claims rows apply this correctly. Rule 306(a)(2)'s list includes Columbus Day and "any other day except Saturday or Sunday when the court is closed", which covers Juneteenth, Cabrini Day and the 2027 Friday closures.
- **24-11-110 and the 23rd JD closure course:** a filing, appearance or return on a closed day "shall stand continued to the next succeeding full business day ... at the same time and place". CJO 25-34's 8 a.m. is quoted beside it, and the statute is said to control. The course has the landlord there from 8:00 a.m. through the original time, and again on the next full business day if the day is only partly open. That is safe under both and matches the merged `crt-co-23jd-cjo-25-34-closures` row.
- **13-40-112(2), (4) mailing:**
  - The 2027 Fridays are stated both ways: 24-11-101(2) moves only a Sunday holiday, and the closure page calls them "the legal holidays for the 2027 calendar year". "Mail that day or at the latest the next day, Friday" is safe under both readings.
  - Columbus Day is not in 24-11-101(1), and the courts are open that day. Whether Rule 306(a)(2) reaches 13-40-112(4) is left for the courts, and "mail that day or at the latest the Monday" is safe either way.
  - An alias summons is mailed at once. Right.
- **Eviction return dates:** 13-40-111(1) and 303.1(b) make the summons the clerk's, and the course takes the date, time, place and judge on the summons as issued at the counter. Right. The FAQs require a new FED case to be started in person before any e-filing, which fits.
- **Appearing at the return:** no Lincoln page says whether a return is a hearing, and Lincoln has no no-appearance sheet. Appearing, and asking for a default only after close of business on the return day, is safe under every reading.
- **Fax, both ways:** the location page lists Fax (719) 825-4093, and the county page says the court "does not accept faxed documents". The course never faxes, which is right under either. The FAQs' item 10 lists faxing as a way to serve copies on other parties (certificate of service), not a way to file, so it doesn't conflict. No filing email is published, and the course doesn't email.
- **13-6-410 transcript course:** the statute says "A tape recording of the trial proceedings shall satisfy any requirements of a transcript for appeal, upon the payment of a nominal fee by the appellant." The course is safe whatever the clerk says: file JDF 4 at once (not by fax), mark the $35 audio recording, cite 13-6-410, and order the written transcript as well if told only a written one will do. Whether $35 is "nominal" is properly left for the courts.
- **"For the courts" points, each with a course safe under every reading:**
  - the fee-waiver e-filing bar against 13-40-113.5(1)(b): file at the counter or by mail;
  - the 2027 Fridays and Columbus Day for the mailing: mail early;
  - the zone fee and $35 readings under 30-1-105.5(2): both stated;
  - the $200 writ limit: both readings stated;
  - the landlord's lien for a whole house: assume it doesn't reach;
  - 13-40-122(1)(a.5): stated as is;
  - 13-6-411.5(2) for a landlord's own claim: file where a defendant lives, works, studies or has a business office.
- **Pointers I checked:**
  - 13-40-115(1) for alias and pluries summonses, and 115(3) for the 49 days;
  - 13-40-122(1)(c) for the sheriff;
  - Third Amended CJO 2026-01 (September 21, 2026): Lincoln County Court, Judge Miles Cabral; Lincoln district Division 1, Judge Shelby Fyles;
  - the Judges and Staff page: the Magistrate heading is empty, and Rigato's number is 720-437-6200;
  - the FED room sheet: D23-Lincoln-EvictionReturns, 2663 052 7411, "press #, #", the recording bar;
  - the Self-Help Center sheet "Updated 4/2026".

**An observation, no edit (shared with the VERIFIED Elbert row; for the drafter to weigh across the 23rd JD):** Friday, June 18, December 24 and December 31, 2027 are probably also federal observed holidays, when mail dropped that day may not be collected or postmarked until Monday. I have no source on disk for that, so I'm not scoring it. The course's first choice, "mail that day" (the Thursday of filing), already avoids it. If a cross-row fix is wanted, it would add a short reason to prefer the Thursday.

## Rows

### crt-co-lincoln-clerk-filing: OK
Every fact checks out against the county, location, Judges and Staff, collections and records pages, the FAQs (read whole) and CJO 2025-40. The fax, email, e-filing and fee-waiver points and both collections emails are right, and the course is safe.

### crt-co-lincoln-returns: MINOR (a Wednesday filing isn't safer if evictions are among the Wednesday returns)
Round 1's parenthetical says to file on a Wednesday, Thursday or Friday. If evictions are among the Wednesday 9:30 a.m. returns, a summons issued on a Wednesday has two Wednesdays in its 7-to-14-day window. If the clerk sets the nearer one (7 days out, open in 206 of 209 Wednesday filings), service is due the same day the summons issues. That is the worst case the row itself warns of, so Wednesday shouldn't be listed as a better filing day. Thursday and Friday have only one Wednesday in the window and leave 6 and 5 days in most weeks.

Replace (rule):
> and one issued on a Monday by the Wednesday, file on a Wednesday, Thursday or Friday when you can)

with:
> and one issued on a Monday by the Wednesday, while one issued on a Wednesday could be set for the next Wednesday, leaving only the day it issues, file on a Thursday or Friday when you can)

Replace (notes):
> so the rule doesn't promise a Wednesday 7 to 14 days out and says only to prefer a Wednesday, Thursday or Friday filing (independent check, round 1).

with:
> so the rule doesn't promise a Wednesday 7 to 14 days out and says only to prefer a Thursday or Friday filing (independent check, round 1; round 2 dropped Wednesday: a Wednesday filing has two Wednesdays in its window, and the nearer one, open in 206 of 209 Wednesday filings, leaves only the issue day).

### crt-co-lincoln-remote: OK
Round 1's fallback now rests on the papers in the case. The FED room sheet's code, link, phone steps and recording bar all match. The statute controls over the prior-approval sentence in a residential county court eviction, the page applies otherwise, and the course is safe.

### crt-co-lincoln-self-help: OK

### crt-co-lincoln-mediation-not-published: OK

### crt-co-lincoln-sheriff-service-not-published: OK
The FAQs' "Generally, process service is the only method" is given at the right width: its own next sentence is about family-law alternatives, and 13-40-112(2) controls.

### crt-co-lincoln-sheriff-writ-not-published: OK

### crt-co-lincoln-sc-not-published: OK
The January 10, 2028 example, the C.R.C.P. 504(c)(1) point, the venue course and the JDF 4 and 13-6-410 course are right.

## Contacts
All 6 checked against the county, location, Judges and Staff and collections pages, the FAQs, the Self-Help Center sheet and flyer, and CJO 2026-01. The addresses, P.O. Box 128, phone 719-743-2455, lincolnclerk@, hours, the no-fax line, the two collections emails, the FED room code, Cabral (Division A), Fyles (Division 1), Chief Judge Stuart, Rigato (720-437-6200) and the self-help hours and phone are right. No edits.
