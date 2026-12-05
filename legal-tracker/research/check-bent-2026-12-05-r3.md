# Independent check, round 3 (last): Bent County Court, its Small Claims Division, and 16th JD AO 2024-04

Staging file: `legal-tracker/research/staging/court-bent.csv` (9 rows, all NEEDS_REVIEW, rounds 1 and 2 applied), plus the 6 proposed contacts in `~/court-corpus-build/CO/courts/bent/CONTACTS-PROPOSED.csv`.

I checked from disk only on 2026-12-05. I fetched nothing, ran no git and no backend tests, and edited nothing but this report. I didn't draft these rows or check rounds 1 or 2. I read every row whole and formed my own view before I opened the r1 and r2 reports and the drafting account.

**Counts: 9 checked. OK 9, MINOR 0, SERIOUS 0.** Contact edits: 1 (MINOR).

## What I did

### Quotes
My own checker (`python3 -I`, paths as arguments: `/tmp/claude-1000/s/688424418302/scratchpad/chk/qc.py`):
- **Normalizing:** NFKC; curly quotes and dashes folded; C.R.S. page footers cut; a hyphen at a line break joined; whitespace collapsed; case folded.
- **Sources:** `bent/txt/*.txt`, `otero/txt/*.txt` (the 2021 orders, the Housing Cases page, the Otero location page), `rules/lexis/*.txt`, C.R.S. 2026 titles 13, 18, 24, 30 and 38 (`~/local-corpus-build/CO/_state/statutes/`), `grand/txt/holidays.txt` and `delta/txt/e-filing-non-attorneys.txt`.
- **Result:** I split every `quote` on `[...]`: 215 pieces, 0 missing. On the first pass, 9 pieces looked missing. 7 were from the holiday and e-filing pages, which I hadn't loaded yet. The other 2 were the victim-survivor sentences of 13-40-110(3.5) and 122(1)(a.5), where "victim-" breaks across a line. All 9 match.
- **Single quotes in `rule`:** every single-quoted passage is in its own row's quote.
- **Planted negatives:** a "shall not enforce" order sentence and "any Thursday at 8:30 a.m." Both were caught.

### Dates and counts (my own script, `/tmp/claude-1000/s/688424418302/scratchpad/chk/cal.py`)
I counted the 24-11-101(1) holidays (a Sunday holiday moves to Monday), Columbus Day for Rule 306(a)(2), and court closures on the Friday before a Saturday holiday plus December 4, 2026. Filing days run from December 7, 2026 through December 31, 2030.
- **Wednesday holidays in range:** July 4, 2029; June 19, 2030; December 25, 2030; January 1, 2031. All four are Wednesdays and all four are named in the row.
- **Eviction filing days with no open Wednesday 7 to 14 days out:** 17. They are June 21, 22, 25 and 26, 2029; June 6, 7, 10 and 11, 2030; and December 12 through 24, 2030 (Wednesday, December 18, 2030 has no open Wednesday at either day 7 or day 14).
  - The row's only example, Thursday, June 21, 2029, is right. July 4 is the only Wednesday in reach.
  - The weekday advice holds: a Tuesday filing leaves service due the next day, a Monday filing by the Wednesday, a Wednesday filing set a week out leaves only the issue day, and a Thursday or Friday filing leaves 6 or 5 days.
- **Money case:** I found the latest open Wednesday 63 days or less out and the service day 14 days before it, counted back under 306(a).
  - The base days to serve, 49/48/47/44/43 (Wednesday through Tuesday filings), match on every filing day.
  - So do the adjustments: a week less 15 times, two weeks less 5 times, a day less 19 times, and 0 mismatches against the row's rule. The July 18, 2029 appearance is served by Tuesday, July 3, 2029.
- **Other examples:** I confirmed each of these.
  - October 11, 2027 is the second Monday in October, so a return on October 18 is served by October 8.
  - For a June 25, 2027 return, service is due by June 17.
  - A December 24, 2027 return stands continued to December 27, and a July 4, 2029 return to July 5.
  - November 11, 2028 is a Saturday.
  - For the small claims trial on January 10, 2028, the 15th day before is Sunday, December 26, 2027, so service is due by Thursday, December 23.
  - Columbus Day falls on October 12, 2026, October 11, 2027, October 9, 2028, October 8, 2029 and October 14, 2030.

### Legal statements (read against the text)
- **13-40-111(1), 112(1)-(4) and 115(1), (3):** read whole. Service at least 7 days before the return, mailing by the next business day after filing, and "business days" leaving out only Saturdays, Sundays and legal holidays are all stated right.
- **24-11-101(1)-(2) and 24-11-110:** read whole. (2) continues a holiday return to the "next succeeding day" and 24-11-110 a closed-day return to the "next succeeding full business day". For a Wednesday holiday both give the Thursday, so the row's combined "next full business day" is right for every example it gives.
- **C.R.C.P. 303.1(b), 303(b), 304(b)(2), (c), 306(a), 312(a) and 355(a)-(b):** rule text only. The return-date-on-the-summons and clerk-issues-process statements are right. Rule 306(a)(2) still lists Columbus Day, as the row says.
- **13-40-113.5 (whole), 13-40-110(1)(a)-(d), 13-40-122(1)-(2.5):** right, with their exceptions kept. That includes the 30-day stays and their two exceptions, and the (a.5) statement for a victim-survivor.
- **30-1-104(1)(a.5), (b.5), (h.5), (gg), (1.5), (2), 30-1-105.5 and 30-1-106(1):** right. The points left "for the courts" each come with a safe course.
- **18-12-105.3 (whole), 18-12-114.5 (whole) and 18-12-214 (whole):** the order's exceptions follow (2)(a)-(e) word for word.
  - (4)(b) is limited to the (1)(b) places, and the row says so.
  - The first-floor point is left "for the courts" with the statute controlling, and the course (carry nowhere in the building; in the parking lot only as the statute allows) is safe under every reading.
  - The 114.5 summary is the standard wording already VERIFIED in the 7th, 22nd and 5th JD rows. It leaves out the locked recreational vehicle choice in (1)(a)(III) and (b)(III), which only makes the course stricter.
  - 214(3.5)(b) is right.
- **13-6-410 and JDF 4:** JDF 4's $35 audio recording "For Small Claims Appeals only" fits the statute. The course (mark the audio recording and cite 13-6-410; order a written transcript as well if told one is needed) is safe.
- **13-6-411.5(1)-(2):** the venue course is cautious and matches the VERIFIED statewide rows.
- **Pages:** I read the hours, the closures, the "Civil Return Dates" lines, the "Other Information" paragraph, the collections page (8-5, payment methods, Pay-by-Phone, "Cash not accepted by mail."), Judges and Staff (Vigil A, Eiring B, Clark C, Brewer D, Fouracre M, Kuhn, Tompkins at (719)-384-4951, the same number as Otero's location page) and the virtual page (Courtroom C 2592 208 5765 at 720-650-7664, D 2592 377 2400, M 2596 673 1346). Everything matches.

### The two passages edited in rounds 1 and 2
- **`crt-co-bent-returns` mailing ("do the same whenever the court is closed on the weekday after you file for any other reason ... since mailing that day is on time under every reading"):** right.
  - A closure that isn't a legal holiday, such as the December 4, 2026 training day, is still a "business day" under 13-40-112(4). The mailing deadline is then that very day, and mailing then is on time under either reading.
  - For a Friday closed for a Saturday holiday, mailing that Friday is on time whether or not the Friday counts as a legal holiday.
  - The Columbus Day course (mail on the Friday or at the latest the Monday) is safe under both readings of whether 306(a)(2) reaches 112(4).
  - Not a fix: on these federal-observed Fridays and Columbus Day, mailing on the day you file is the most practical choice, and the passage already puts "mail that day" first.
- **`crt-co-bent-clerk-filing` "(and the case number, once the case has one)":** right. 303.1(b) assigns the number at docketing, and the collections page asks for "name and case number".

### crt-co-16jd-ao-2024-04-firearms: OK
### crt-co-bent-clerk-filing: OK
### crt-co-bent-returns: OK
### crt-co-bent-remote: OK
The parenthetical "Webex rooms for the district judges and for Magistrates ..." isn't worded that way on the saved page, which shows "Join Virtual Courtroom" links and meeting codes. It is the same label as the VERIFIED Otero row uses, and it's descriptive only. No fix.
### crt-co-bent-self-help: OK
### crt-co-bent-mediation-not-published: OK
### crt-co-bent-sheriff-service-not-published: OK
### crt-co-bent-sheriff-writ-not-published: OK
### crt-co-bent-sc-not-published: OK

No row sends the landlord to the clerk with questions. No row's `rule` carries process notes beyond the house style's "pages read" statements of what isn't published.

## Contacts

### Bent County Court, courthouse (Bent Combined Court): MINOR (the notes give only the order's reach)
The notes say firearms are barred "on the court floors (second and third)". A landlord reading only the contact could take the first floor and the parking area as open, while 18-12-105.3(1)(c) bars carrying in "A courthouse" and its adjacent parking areas.

Replace (notes):
> Firearms and other deadly weapons barred on the court floors (second and third) and the second-floor court entrances: 16th JD Administrative Order 2024-04 (crt-co-16jd-ao-2024-04-firearms)
with:
> Firearms and other deadly weapons barred on the court floors (second and third) and the second-floor court entrances: 16th JD Administrative Order 2024-04; state law also bars carrying a firearm in a courthouse and its adjacent parking areas, with narrow exceptions (C.R.S. 18-12-105.3; crt-co-16jd-ao-2024-04-firearms)

The other 5 contacts are OK. Their names, divisions, phones, fax, hours, addresses and emails all match the saved pages. The "December 4, 2026 closure" emergency line in the clerk notes is now past but is labeled with its date.
