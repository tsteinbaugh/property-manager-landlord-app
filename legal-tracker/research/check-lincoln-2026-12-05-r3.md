# Independent check, round 3 (last): Lincoln County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-lincoln.csv` (8 rows, all NEEDS_REVIEW), with rounds 1 and 2 applied. I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/lincoln/CONTACTS-PROPOSED.csv`.

I checked from disk only on 2026-12-05. I fetched nothing, ran no git and no backend tests, and edited nothing but this report. I didn't draft these rows or check them in rounds 1 or 2. I read every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`) as if new, with extra care on the returns and remote rows.

**Counts: 8 checked. OK 7, MINOR 1, SERIOUS 0.**
- Row edits: 2 (1 in `rule`, 1 in `notes`), both in `crt-co-lincoln-returns`.
- Contact edits: 0.

## What I did

### Quotes
I wrote my own checker (`python3 -I`, paths as arguments: `/tmp/claude-1000/s/688424418302/scratchpad/r3/qc.py`).
- **Normalizing:** NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs, no-break spaces and form feeds handled; whitespace collapsed; case folded. Each quote is split on `[...]`, and each piece is tried as is and with hyphens removed.
- **Sources (244 files):** every `.txt` file in `lincoln/txt/`, `elbert/txt/` and `douglas/txt/`; `eagle/txt/e-filing-non-attorneys.txt`; `grand/txt/holidays.txt`; every `rules/lexis/` file cut at "Annotations"; and C.R.S. 2026 titles 13, 24, 30 and 38 from `~/local-corpus-build/CO/_state/statutes/`, with ANNOTATION blocks cut.

**Result: 187 pieces, 2 flagged, 0 missing.** The 2 flagged pieces are the victim-survivor sentences of 13-40-110(3.5) and 13-40-122(1)(a.5). I read both in the title 13 text (lines 58585-58588 and 59626-59630). Each breaks "victim-" across a line, and the words match exactly.

**Single quotes in `rule`:** I wrote my own script (`/tmp/claude-1000/s/688424418302/scratchpad/r3/sq.py`). It masks possessives and contractions and pairs quotes at word boundaries. I also listed every apostrophe in every `rule` and paired them by eye, which settles the plural possessives ("FAQs'", "306(a)(2)'s", "(1)'s", "(a.5)'s").
- **Every single-quoted passage is in that row's own quote.**
- The `'C'` in "'C' cases" is a label, not a quotation.

**Planted negatives: 28.** 27 were caught:
- Thursday and 8:30 returns;
- "does not accept emailed documents" and "does accept faxed documents";
- the phone and fax swapped;
- the FED room and Courtroom A codes swapped;
- a D23-Elbert Webex link;
- e-filing "before" the complaint;
- "Telephone Payments Accepted";
- records answered in 5 business days;
- P.O. Box 182;
- "second business day" mailing;
- "ten days" in 13-40-112(3);
- "five ... fourteen days" in 13-40-111(1);
- "reasonable fee" in 13-6-410;
- Columbus Day "commonly called";
- 24-11-110 "at 8 a.m.";
- a Monday, October 11, 2027 Columbus Day closure;
- Graham effective 2024;
- a $25 audio recording;
- a $40 sheriff fee;
- a 49-day Rule 312(a) cap;
- Judge Rory Devlin in Courtroom A;
- "ten days" in Rule 504;
- "five days" for the clerk's certified mail;
- 5:00 p.m. hours.

The one found was the expected control, the FAQs' "Generally, process service is the only method of service for the other party."

**Pointers:** every row id named in a `rule` or `notes` field exists in `court-rules-CO.csv`, a staging file or `lease-clauses.csv`.

**No process notes in landlord-facing fields:** none of Drafted, checker, tools/, .py, VERIFIED, NEEDS_REVIEW, Claude, scratch, round N, independent check, rule 80, SOP or "lead for" appears in any `rule`.

**No row sends the landlord to the clerk with questions:**
- The clerk appears only for filing, issuing the summons and an alias summons, certified mail, JDF 4 and payments.
- The only calls in any course are to the court after a remote disconnection and to the Self Help Center.
- The remote row's "ask the court in writing ... for approval" is a written request in a non-eviction case.
- Eviction return dates come from the summons issued at the counter, never from a phone call.

### Dates (recomputed independently)
Script: `/tmp/claude-1000/s/688424418302/scratchpad/r3/cal.py`, written fresh, using Python's datetime.
- **Holidays:** 24-11-101(1) with the Sunday rule. Cabrini Day and Juneteenth close the court.
- **Columbus Day:** a non-day for Rule 306(a) counting only, and a filing day.
- **Closures:** a Friday closure before each Saturday holiday. In range these are June 18, December 24 and December 31, 2027 (all three confirmed by the 2027 closure page) and November 10, 2028 (assumed).
- **Filing days:** Monday, December 7, 2026 through December 31, 2030: **1,017, 4 of them Columbus Days.**

**Money case.** The figures match the row and notes exactly:

| Filing day | Days to serve (number of dates) |
|---|---|
| Wednesday | 49 (201), 48 (4), 42 (3), 35 (1) |
| Thursday | 48 (198), 47 (4), 41 (3), 34 (1) |
| Friday | 47 (198), 46 (4), 40 (3), 33 (1) |
| Monday | 44 (180), 43 (3), 37 (3), 30 (1) |
| Tuesday | 43 (201), 42 (4), 36 (3), 29 (1) |

**Eviction, if evictions are among the Wednesday 9:30 returns (13-40-111(1): 7 to 14 days after the summons issues).** Days left to serve, assuming the clerk sets the worst open Wednesday:

| Filing day | Days to serve (number of dates) | No open Wednesday |
|---|---|---|
| Monday | 2 (180), 1 (3) | 4 |
| Tuesday | 1 (202), 0 (3) | 4 |
| Wednesday | 0 (206: the nearer Wednesday), 6 (2) | 1 |
| Thursday | 6 (199), 5 (3) | 4 |
| Friday | 5 (199), 4 (3) | 4 |

The 17 dates with no open Wednesday 7 to 14 days out match the notes: June 21, 22, 25 and 26, 2029; June 6, 7, 10 and 11, 2030; and December 12, 13, 16-20, 23 and 24, 2030.

**Is Thursday or Friday right for every week?**
- **In most weeks:** Thursday or Friday is the best filing day, with 6 or 5 days to serve, never less than 4.
- **In two holiday weeks** (filings June 27-29, 2029 and June 12-14, 2030), a Wednesday filing can do slightly better: 6 days, because the nearer Wednesday is the holiday. Thursday and Friday still leave 5 and 4.
- **In four weeks**, no open Wednesday falls 7 to 14 days after a Thursday or Friday filing:
  - Thursday and Friday, June 21-22, 2029 (the only Wednesday in reach is July 4, 2029);
  - June 6-7, 2030 (June 19, 2030);
  - December 12-13 and December 19-20, 2030 (December 25, 2030 and January 1, 2031).

  In those weeks the clerk must set some other day. The row's "expect a Wednesday at 9:30 a.m." is then literally untrue, which is the one fix below.
- **The course stays safe either way.** It says "when you can", has the landlord take the date the clerk puts on the summons rather than choosing one, has a server ready from the issue day, and falls back to an alias summons.

**If evictions aren't heard on Wednesdays at all,** the course is still safe:
- The worst case for any filing weekday is a return 7 days out, which leaves only the issue day. The row states this and covers it with the server-ready step and the alias summons.
- A Thursday or Friday filing costs nothing for the mailing: it is due the next business day, and the 2027 Thursday filings before the Friday closures are handled both ways.
- The one no-service-day case is a summons issued on Columbus Day for a return 7 days out. The row names it and steers away from it.

**Dated examples, all right:**
- An eviction return on Monday, October 18, 2027: service is due by Friday, October 8, counted past Columbus Day and the weekend.
- A return on Friday, June 25, 2027: service is due by Thursday, June 17.
- A money appearance on Wednesday, July 18, 2029: service is due by Tuesday, July 3, 2029.
- A return set on Friday, December 24, 2027 stands continued to Monday, December 27, 2027.
- A small claims trial on Monday, January 10, 2028: service is due by Thursday, December 23, 2027.
- The listed Wednesday holidays (July 4, 2029; June 19, 2030; December 25, 2030; January 1, 2031) are right.

### Legal statements
**Read against the official text:** C.R.C.P. 306(a)(1)-(2) whole, 13-40-122(4) whole, and every statute and rule passage the quotes cite (all match). Points the brief asked about:
- **C.R.C.P. 306(a)(1):** the act's day is excluded and every day counted. A last day that is a Saturday, Sunday or legal holiday moves to the "next day", counted backward for a period measured before an event. 306(a)(2) lists Columbus Day and "any other day except Saturday or Sunday when the court is closed", which reaches Juneteenth, Cabrini Day and the 2027 Friday closures. The returns and small claims rows apply this rightly.
  - Whether Rule 306 or C.R.C.P. 6 governs the small claims count (the 500-series rules have no time rule of their own; Rule 501(a) calls them "additions to C.R.C.P."), counting back past every such day only makes the deadline earlier, so the course is safe under either.
- **Eviction return dates:** they are set at filing. Under 303.1(b) all process issues from the clerk, and the FAQs require a new eviction to be filed in person. The course takes the date, time, place and judge on the summons as issued, never a phone call.
- **24-11-110 and the 23rd JD closure course:** a closed-day matter "shall stand continued to the next succeeding full business day ... at the same time and place". CJO 25-34's 8 a.m. is quoted beside it, and the statute is said to control. The course has the landlord there from 8:00 a.m. through the original time, and again on the next full business day after a partial day, which is safe under both.
- **13-40-112(2), (4) mailing:**
  - The 2027 Fridays are stated both ways: 24-11-101(2) moves only a Sunday holiday, while the closure page calls them "the legal holidays for the 2027 calendar year". "Mail that day or at the latest the next day, Friday" is safe under both.
  - Columbus Day is not in 24-11-101(1) and the courts are open. Whether Rule 306(a)(2) reaches 13-40-112(4) is left for the courts, and mailing that day or at the latest the Monday is safe either way.
  - An alias summons is mailed at once. Right.
- **The fax point, both ways:** the location page lists a fax number, and the county page says the court "does not accept faxed documents". The course never faxes. No filing email is published, and the course doesn't email.
- **13-6-410:** "A tape recording of the trial proceedings shall satisfy any requirements of a transcript for appeal, upon the payment of a nominal fee by the appellant." The JDF 4 course (mark the $35 audio recording, cite 13-6-410, and order the written transcript too if told only that will do) is safe whatever the clerk says. Whether $35 is "nominal" is properly left for the courts.
- **"For the courts" points:** each has a course safe under every reading:
  - the fee-waiver e-filing bar;
  - the 2027 Fridays and Columbus Day;
  - the 30-1-105.5(2) zone and $35 readings;
  - zone fees per paper or per period;
  - the $200 writ limit;
  - the notice-to-quit fee;
  - 13-40-122(1)(a.5);
  - the landlord's lien for a whole house;
  - 13-6-411.5(2) for a landlord's own claim.
- **Remote:** the statute's "shall allow" choice in a residential county court eviction controls over the page's prior approval, and the page governs otherwise. The FED room sheet's link, code, "#, #" and recording bar match. The fallback (be ready in person unless the court's papers have confirmed remote by the day before) is safe.

**Observation, no edit:** round 2's note stands. The 2027 Friday closures may also be postal holidays, and "mail that day" (the Thursday) already avoids it. I have no source on disk, so I'm not scoring it.

## Rows

### crt-co-lincoln-clerk-filing: OK
Every fact checks out against the county, location, Judges and Staff, collections and records pages, the FAQs and CJO 2025-40. The fax, email, e-filing, fee-waiver and collections-email points are right, and the course is safe.

### crt-co-lincoln-returns: MINOR (in four holiday weeks no open Wednesday falls 7 to 14 days after a Thursday or Friday filing)
If evictions are among the Wednesday 9:30 a.m. returns, filings on Thursday and Friday, June 21-22, 2029, June 6-7, 2030 and December 12-13 and 19-20, 2030 have no open Wednesday in the 13-40-111(1) window (the only Wednesday in reach is a holiday). In those weeks "expect a Wednesday at 9:30 a.m." is untrue. The course is unaffected (it uses the date on the summons), but the expectation should be qualified.

Replace (rule):
> if they do, expect a Wednesday at 9:30 a.m., and since a summons issued on a Tuesday

with:
> if they do, expect a Wednesday at 9:30 a.m. in most weeks (in a holiday week no open Wednesday may fall 7 to 14 days out, as after a filing on Thursday, June 21, 2029, when the only Wednesday in reach is July 4, and the clerk sets another day), and since a summons issued on a Tuesday

Replace (notes):
> round 2 dropped Wednesday: a Wednesday filing has two Wednesdays in its window, and the nearer one, open in 206 of 209 Wednesday filings, leaves only the issue day).

with:
> round 2 dropped Wednesday: a Wednesday filing has two Wednesdays in its window, and the nearer one, open in 206 of 209 Wednesday filings, leaves only the issue day; round 3 added "in most weeks": Thursday and Friday filings leave 6 and 5 days in 199 dates each and 5 and 4 in 3 each, but on 8 of them (June 21-22, 2029, June 6-7, 2030, December 12-13 and 19-20, 2030) no open Wednesday falls 7 to 14 days out).

### crt-co-lincoln-remote: OK
The statute-over-page point, the FED room facts, Courtroom A's code, the no-recording step and the in-person fallback are right and safe.

### crt-co-lincoln-self-help: OK

### crt-co-lincoln-mediation-not-published: OK

### crt-co-lincoln-sheriff-service-not-published: OK

### crt-co-lincoln-sheriff-writ-not-published: OK
13-40-122(4) is quoted in full, as stated.

### crt-co-lincoln-sc-not-published: OK
The January 10, 2028 example, the Rule 504(c)(1) point, the venue course and the JDF 4 and 13-6-410 course are right.

## Contacts
All 6 checked against the county, location, Judges and Staff and collections pages, the FAQs, the Self-Help Center sheet and flyer, and CJO 2026-01. Everything matches:
- the addresses, P.O. Box 128 and phone 719-743-2455;
- lincolnclerk@ and the 8:00-4:00 hours, closed for state holidays;
- the no-fax line, both collections emails and the FED room code;
- Cabral (Division A), Fyles (Division 1), Chief Judge Ryan J. Stuart and Rigato (720-437-6200);
- the self-help address, hours, phone and Tuesday/Thursday Webex sessions.

No edits.
