# Independent check, round 3 (last): Rio Blanco County Court (Meeker and Rangely) and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-rio-blanco.csv` (9 rows, all NEEDS_REVIEW, rounds 1 and 2 applied). I also checked the 7 proposed contacts in `~/court-corpus-build/CO/courts/rio-blanco/CONTACTS-PROPOSED.csv` and the VERIFIED `crt-co-9jd-ao-05-07-recordings` in `court-rules-CO.csv` as edited in this unit (Task B).

I checked from disk only on 2026-12-05. I fetched nothing, ran no git and no backend tests, and edited nothing but this report. I didn't draft these rows or check rounds 1 or 2. I read every row whole and the drafting account ("### Rio Blanco: drafting (2026-12-05)"), and formed my own view before I opened the r1 and r2 reports.

**Counts: 9 checked. OK 8, MINOR 1, SERIOUS 0.** Row edits: 1 (`rule`). Task B: OK, no edit. Contacts: OK, no edit.

## What I did

### Quotes
My own checker (`python3 -I /tmp/claude-1000/s/688424418302/scratchpad/rb/qcheck.py`, paths as arguments):
- **Normalizing:** HTML unescaped and tags stripped by my own regex; NFKC; curly quotes and dashes folded; C.R.S. page headers cut; a line-break hyphen joined; whitespace collapsed.
- **Sources:** `rio-blanco/*.html` and `rio-blanco/txt/*.txt`; `eagle/txt/*` (the statewide e-filing page); `garfield/*.html` and `garfield/txt/*` (the location page's e-filing line); `rules/lexis/*.txt`; the 2026 C.R.S. titles 13, 24, 30 and 38.
- **Result:** 174 pieces, 0 missing. Two pieces looked missing on the first pass: the victim-survivor sentences of 13-40-110(3.5) and 13-40-122(1)(a.5). My hyphen join had turned "victim-\nsurvivor" into one word. I read both in title 13, and both are word for word.
- **Single quotes in `rule`:** 51 passages by my pattern. Every one is in its own row's quote.
- **Planted negatives:** 11, all caught. They were P.O. Box 1105; Rangely open Thursday until 5:00; a transposed Rangely Courtroom 2 code; "fifteen days" in 13-40-111(1); "next succeeding business day" in 24-11-110; $300 in (gg); "ten days" in Rule 504(a); Rangely's collections phone as 970-675-2342; Rangely "closed" in 2025-03; 2025-03 effective August 18; and a $25 audio recording.

### Dates and counts (my own script, `/tmp/claude-1000/s/688424418302/scratchpad/rb/cal.py`, written before I opened `calc/` or r1/r2)
**The model:**
- **Holidays:** the 24-11-101(1) holidays, with (2)'s Sunday-to-Monday rule.
- **Columbus Day:** counted only when counting back under Rule 306(a)(2). The 2027 holiday page closes the courts on October 4 (Cabrini Day), not on Columbus Day.
- **Closures:** the Friday before a Saturday holiday. In 2027 these are June 18, December 24 and December 31, which match the 2027 page; in later years only November 10, 2028 falls in range. Each Friday after Thanksgiving is also counted as closed.
- **Rangely:** return days are Tuesday through Thursday only. When counting back, its Mondays and Fridays also count as closed.
- **Filing days:** the days Meeker is open, December 7, 2026 through December 31, 2030.

| | Meeker | Rangely |
|---|---|---|
| Filing days | 1,013 | 1,013 |
| Open days in the 7-14 window | 4: 23, 5: 243, 6: 747 (never none) | 2: 28, 3: 412, 4: 573 (never none) |
| Days to serve, latest return | 7: 926, 6: 31, 5: 7, 4: 49 | 7: 601, 6: 208, 5: 11, 3: 176, 2: 17 |
| Days to serve, earliest return | 0: 964, 1: 33, 3: 8, 4: 4; none on 4 days (the Columbus Days October 11, 2027, October 9, 2028, October 8, 2029, October 14, 2030) | 0: 612, 1: 186, 2: 4, 4: 195, 5: 10; none on 6 days (June 30 and July 3, 2028; June 15 and June 18, 2029; December 28 and December 31, 2029) |
| Money case, days to serve | 49: 916, 48: 31, 47: 10, 46: 53, 45: 3 | Mon 45/44/43 (176/10/1); Tue 49/44 (201/8); Wed 49/48/43 (201/7/1); Thu 49/48/47 (195/10/1); Fri 48/47/46 (191/10/1) |

- **Every figure matches** the rule, the notes and `calc/meeker.out` and `rangely.out`. Days to serve can only grow with a later return, so a filing day whose earliest return leaves a service day has one for every return in its window. The two lists of no-day filing days are therefore complete.
- **Dated examples, all right:**
  - A Monday, October 18, 2027 return is served by Friday, October 8, because October 11 is Columbus Day.
  - A Friday, June 25, 2027 return is served by Thursday, June 17.
  - A Rangely return on Tuesday, July 11, 2028 is served by Monday, July 3 if only Meeker's closed days count, or by Thursday, June 29 if Rangely's do too.
  - A return on Friday, December 24, 2027 stands continued to Monday, December 27.
  - Veterans Day falls on Saturday, November 11, 2028.
  - For a small claims trial on Monday, January 10, 2028, the fifteenth day before is Sunday, December 26, 2027, so service is due by Thursday, December 23.
- **Return dates:** for a landlord without an attorney, the return date is set on the summons the clerk issues at the counter (13-40-111(1): "a place named in the summons"; Rule 303.1(b)), and the course never has the landlord choose one or ask for one.
- **Mailing:** 13-40-112(4) excludes only "Saturdays, Sundays, and legal holidays". So Rangely's closed Mondays and Fridays and the assumed Friday after Thanksgiving are business days for the mailing, and the row says so. In each mixed case (the 2027 Fridays, Columbus Day, a Friday closure, the Friday after a Thursday filing at Rangely), "mail that day or at the latest the next day" is on time under every reading.

### Legal statements (read against the text)
- **24-11-101 and 24-11-110**, both read whole. (2) continues a return that falls on a legal holiday to "the next succeeding day at the same time and place" (the next secular or business day if that is a Sunday). 24-11-110 continues an appearance on a day the office is closed, or on a Saturday, to "the next succeeding full business day at such public office at the same time and place". 24-11-101(2) also lets process be issued or served on a holiday or a Sunday, and the row keeps that.
- **13-40-111(1), 13-40-112 (whole), 13-40-117, 13-40-118, 13-40-122(1)-(2.5), 13-6-410 (whole) and Rule 411(b):** read whole and right, with the exceptions kept. These include the 30-day exceptions in (1)(a) and (b), the (a.5) statement, the nonpayment-only rent deposit and the 42-day transcription.
- **Rule 306(a)(1)-(2):** Columbus Day is still listed, along with "any other day except Saturday or Sunday when the court is closed". So counting Rangely's Mondays and Fridays as closed can only move a deadline earlier, which makes it safe under both readings.
- **25-03 and 25-04:** read whole. The returns row's summary is accurate and used only as an example. 25-03 also allowed an in-person appearance for a party "unwilling to waive" the right; the summary leaves this out, which doesn't matter for an example. The remote row puts 2025-04's sentence in the past tense, and the course doesn't rest on it. A spent order needs no district row.
- **Sheriff rows:** the statements are the VERIFIED Pitkin wording, with only the names, "54" and the returns pointer changed. I read 13-40-122 again, and the writ row's exceptions match it.
- **Transcripts and small claims:** read against the whole of 13-6-410. The statute controls the audio substitute in small claims appeals, and the written transcript is the fallback. Rule 411(b) governs the other appeals. The course goes to the county page's own address for each location. All of this is right.
- **Rule fields:** no process notes. No row sends the landlord to the clerk with questions: the contacts are used to file, pay, get self-help, order transcripts, reconnect and ask for virtual approval in writing outside an eviction.

### The returns row's Rangely passages edited in rounds 1 and 2
- **Afternoon return continued to a Tuesday or Wednesday (r1):** right for a closure under 24-11-110. Thursday afternoon is a time the Rangely office is closed, so the "next succeeding full business day ... at the same time" is a Tuesday or Wednesday.
  - **One gap remains: a legal holiday on a Wednesday.** 24-11-101(2) has no "full business day" qualifier: a return on a legal holiday stands continued to "the next succeeding day", which is the Thursday, at the same time. Whether 24-11-110 then moves an afternoon return on to the next Tuesday is for the courts. Thursday isn't a "day when the public office concerned is closed"; the office is closed only at that hour.
  - In range, the Wednesday holidays are July 4, 2029, June 19, 2030 and December 25, 2030. A clerk won't set a return on a known holiday, but a governor's or President's day of thanksgiving can be proclaimed after a return is set.
  - The safe course is to be there on both days. MINOR; fix below.
- **Morning return continued to a Thursday, "for the courts" (r2):** right and safe. If Thursday counts, the landlord is there. If it doesn't, the landlord also goes on the next Tuesday or Wednesday. For a Wednesday holiday, 24-11-101(2) itself names the Thursday, and the course already sends the landlord there.
- **Money-case appearance at Rangely on a Tuesday, a Wednesday or a Thursday morning (r1):** right. It matches Rangely's hours and the count-back clause after it, which counts Mondays and Fridays as closed.
- **Consistent with each other:** yes. The later sentence "if the court ... opens for only part of the day ... also be at the courthouse ... on the next full business day" points the same way as the Thursday passage. On a Rangely Thursday it only adds caution.

## Rows

### crt-co-rio-blanco-clerk-filing: OK
Both locations' addresses, phones, emails, hours and closures match the pages. So do the payments details: Meeker's 8-5, closed 12-1, "opt 1"; Rangely's Tuesday/Wednesday 8-5 and Thursday 8-12; 970-625-2342 as printed; "Cash not accepted by mail."; and the $25 fee for fines. The e-filing lines and 13-40-112(2) and 113.5(1)(b), (e) are right. Mailing to the Meeker address with the P.O. box is right, and so is paying by phone on the Meeker number.

### crt-co-rio-blanco-returns-not-published: MINOR (an afternoon Rangely return on a Wednesday legal holiday)
Replace (rule):
> which for an afternoon return is a Tuesday or Wednesday, since Rangely closes at noon on Thursdays;

with:
> which for an afternoon return is a Tuesday or Wednesday, since Rangely closes at noon on Thursdays (but if the day it fell on was a legal holiday on a Wednesday, 24-11-101(2) continues it to 'the next succeeding day', so also be at the Rangely courthouse at the original time that Thursday);

The old text occurs once in the field and once in the file. The new single-quoted 'the next succeeding day' is in the row's quote, in the 24-11-101(2) piece "but the same shall stand continued to the next succeeding day at the same time and place".

### crt-co-rio-blanco-remote: OK
The prior-approval sentence, Courtrooms A, B and 2 with their codes, 720-650-7664, the livestream lines and 2025-04's sentence match the pages. So do 13-40-113(4)(c), 113.5(1)(a), (2) and Rule 343(i). The statute controls in a residential county court eviction, and the course is safe.

### crt-co-rio-blanco-self-help: OK
### crt-co-rio-blanco-mediation-not-published: OK
### crt-co-rio-blanco-sheriff-service-not-published: OK
### crt-co-rio-blanco-sheriff-writ-not-published: OK
### crt-co-rio-blanco-transcripts: OK
The county page's two Highlights lines match the two addresses. So do JDF 4's terms ($3.60 and $4.35 a page, the $35 audio "For Small Claims Appeals only") and the Garfield e-filing line, which the row attributes to Garfield. 05-07, 13-6-410, 13-40-117(1), 13-40-118 and Rule 411(b) are right.

### crt-co-rio-blanco-sc-not-published: OK
13-6-410 and 13-6-411.5(1)-(2) are right, and so are Rules 504, 507, 511(b), 515(a) and 519. The count back adds Rangely's closed days. The January 10, 2028 example is right.

## Task B

### crt-co-9jd-ao-05-07-recordings: OK
The rule gives RBCtyMeeker@judicial.state.co.us for a case heard in Meeker and RBCtyRangely@judicial.state.co.us for one heard in Rangely. Both match the county page's Highlights. The new quote piece matches the saved page. The citation adds "Rio Blanco County page (Highlights)". The notes entry carries r2's punctuation ("the Pitkin address). Targeted fix (Rio Blanco unit"). The course is consistent with `crt-co-rio-blanco-transcripts`. No edit.

## Contacts
All 7 contacts match the county, location, Judges and Staff, virtual courtroom and collections pages and 10-03:
- addresses, phones and emails;
- hours and closures;
- Alysha Smith; Judge Edwards (Division J); Norrdin (A), Myer (C) and Ryan (F); Mackin (970-928-3080);
- Amy Davis (970-928-3061);
- the courtroom codes;
- the 970-625-2342 mismatch, which is in the notes only.

The hours fields tie the return date to the summons issued at filing. The Rangely clerk's line that "a Friday, when Rangely is closed, is still a business day" agrees with 13-40-112(4). No contact sends anyone to the clerk with questions. No sheriff_civil row is proposed, rightly. No edits.
