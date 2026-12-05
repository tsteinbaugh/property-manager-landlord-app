# Independent check, round 2: Bent County Court, its Small Claims Division and 16th JD order 2024-04

Staging file: `legal-tracker/research/staging/court-bent.csv` (9 rows, all NEEDS_REVIEW), with round 1's fix to `crt-co-bent-returns` applied, and the 6 proposed contacts in `~/court-corpus-build/CO/courts/bent/CONTACTS-PROPOSED.csv`.

Checked from disk only, 2026-12-05. Nothing fetched, no git, no backend tests, nothing edited but this report. I didn't draft these rows or check round 1, and read round 1 only after forming my own view.

**Counts: 9 checked. OK 8, MINOR 1, SERIOUS 0.** Row edits: 1 (`rule`). Contact edits: 0.

## What I did

### Quotes
My own checker (`python3 -I`, paths as arguments, in the scratchpad): curly quotes and dashes folded, statute page headers removed, whitespace collapsed; each quote split on `[...]`; sources were the union of `bent/txt/`, `otero/txt/`, `eagle/txt/e-filing-non-attorneys.txt`, `prowers/txt/holidays.txt`, `rules/lexis/*.txt` and the 2026 C.R.S. titles 13, 18, 24, 30 and 38.
- **Every piece was found** except two that differ only by a line-break hyphen: "victim-/survivor" in 13-40-110(3.5) (returns) and 13-40-122(1)(a.5) (writ). I read both in title 13 (lines 58584-58587 and 59627-59630), and the words match.
- **Planted negatives** ("any Thursday at 8:30 a.m.", "The Sheriff or her designees shall enforce"): both not found, as expected.
- **Single-quoted passages in `rule`:** every one is in that row's quote. The only flags were cases where my pattern ran from a possessive apostrophe ("Rule 306(a)(2)'s", "(2)'s", "(a.5)'s") to the next quote mark. None of them is a real quote.
- **Process notes in landlord-facing fields:** none. Row ids in `rule` are cross-references, as in the VERIFIED rows.

### Dates and counts (recomputed with my own script)
I wrote my own script using Python's datetime. It counts these as closed days: holidays under 24-11-101(1) with the Sunday rule; the Judicial Branch's 2027 Friday closures (June 18, December 24, December 31); and an assumed closure on Friday, November 10, 2028. The only Saturday holidays from 2026 to 2031 are July 4, 2026, June 19, 2027, December 25, 2027, January 1, 2028 and November 11, 2028, so November 10, 2028 is the only assumed Friday closure in range. Columbus Day is added for Rule 306(a) counting only; I checked the second Mondays of October for 2026-2030.

Filing days from Monday, December 7, 2026 through December 31, 2030: **1,017, 4 of them Columbus Days.**
- **Eviction, latest open Wednesday 7 to 14 days out**, days left to serve after the filing day:
  - Wednesday filing: 7 (203), 6 (2), 0 (3)
  - Thursday: 6 (199), 5 (3)
  - Friday: 5 (199), 4 (3)
  - Monday: 2 (180), 1 (3)
  - Tuesday: 1 (202), 0 (3)
- **Eviction, nearest open Wednesday for a Wednesday filing:** open on 206 of 209, leaving only the issue day.
- **Filing days with no open Wednesday 7 to 14 days out: 17.** They are June 21, 22, 25 and 26, 2029; June 6, 7, 10 and 11, 2030; and December 12, 13, 16-20, 23 and 24, 2030. Eight are Thursdays or Fridays. The only Wednesdays in reach are July 4, 2029, June 19, 2030, December 25, 2030 and January 1, 2031.
- **Money case**, days left to serve by filing weekday:

  | Filing day | Days to serve (number of dates) |
  |---|---|
  | Wednesday | 49 (201), 48 (4), 42 (3), 35 (1) |
  | Thursday | 48 (198), 47 (4), 41 (3), 34 (1) |
  | Friday | 47 (198), 46 (4), 40 (3), 33 (1) |
  | Monday | 44 (180), 43 (3), 37 (3), 30 (1) |
  | Tuesday | 43 (201), 42 (4), 36 (3), 29 (1) |

All of these match the notes and the rule: 49/48/47/44/43, a week less, two weeks less (December 25, 2030 and January 1, 2031) and a day less. The three Tuesday filings with 0 days are July 3, 2029, June 18, 2030 and December 31, 2030. On each, the Wednesday after is a holiday, so service is due on the issue day. The rule's "in most weeks" hedge and its "ready starting that day" step cover them.

Dated examples, all right:
- Eviction return Monday, October 18, 2027: the seventh day before is Columbus Day, October 11, so service is due by Friday, October 8.
- Eviction return Friday, June 25, 2027: the seventh day before is June 18, a closure, so service is due by Thursday, June 17.
- A return 7 days after a summons issued on Columbus Day leaves no day to serve.
- Filing on Thursday, June 21, 2029: the only Wednesday in reach is July 4.
- Money appearance Wednesday, July 18, 2029: service is due by Tuesday, July 3, 2029.
- Continuances: Wednesday, July 4, 2029 to Thursday, July 5, 2029; Friday, December 24, 2027 to Monday, December 27, 2027. The second is under 24-11-110, since December 24 isn't a legal holiday under 24-11-101 (the statute moves only a Sunday holiday).
- Mailing examples: a Thursday filing before a Friday closure (June 17, December 23 and December 30, 2027; November 9, 2028, the day before the assumed closure for Veterans Day on Saturday, November 11; Thursday, December 3, 2026, before the training closure). Mailing on the Friday is on time under every reading, because 13-40-112(4) excludes only Saturdays, Sundays and legal holidays.
- Columbus Day mailing: a Friday filing mailed that day or at the latest the Monday is safe whether or not 306(a)(2) reaches 13-40-112(4).
- Small claims trial Monday, January 10, 2028: the fifteenth day before is Sunday, December 26; Saturday, December 25 and Friday, December 24 (a closure) are passed over, so service is due by Thursday, December 23, 2027.

### Legal statements (read against the text)
- **24-11-101(1)-(2), read whole:** the list matches the row; Columbus Day is absent and Cabrini Day (the first Monday in October) is present. The Sunday rule and the "next succeeding day ... unless the next day is Sunday" continuance match. Process may be served on a holiday.
- **24-11-110, read whole:** a closed day or a Saturday continues to the next succeeding full business day, at the same time and place. The row relies on it and on no 16th JD order. The four orders on Bent's listing are decorum, firearms, conduct and devices, and none of them resets returns.
- **C.R.C.P. 306(a):** backward counting moves to the last earlier day; (a)(2) lists Columbus Day and "any other day except Saturday or Sunday when the court is closed". **303.1(b):** the clerk issues all process for a party without an attorney, so the course uses the date set on the summons at filing. Right.
- **13-40-111(1), 112(1)-(4), 113(4)(a), 115(1), 110(1), (3.5)** match the row.
- **Firearms**, order 2024-04 (5 pages) read against 18-12-105.3, 18-12-114.5 and 18-12-214(3.5), each read whole:
  - The order's items 1-5 are stated correctly, with every exception kept: the five that follow (2)(a)-(e), the first floor and county-use areas, and storage in a vehicle. The district's order listing tags the order for Bent County only.
  - The statute paragraph keeps (1)(b)-(c), (2), the class 1 misdemeanor in (3), (4)(b) (which reaches only the places in (1)(b)), and (5).
  - The 114.5 paragraph omits a locked recreational vehicle and the farm, hunting, hunter-education, vehicle-dweller and on-duty armed forces exceptions, under "a few other exceptions". That is stricter, so it's safe.
  - Whether the county-use first floor is within (1)(c) is left for the courts. The course is safe under every reading: carry nowhere in the building; with a permit, a concealed handgun only in the parking area; otherwise store the firearm locked as 114.5 requires.
  - The signer (MacDonnell) and today's Chief Judge (Vigil, Judges and Staff page) are both stated correctly.
- **13-6-410, read whole:** a record of all small claims proceedings; appeal under county court rules, which apply on appeal; "A tape recording ... shall satisfy any requirements of a transcript for appeal, upon the payment of a nominal fee". The row is right, and the course (JDF 4 with the $35 audio recording, and a written transcript too if told only that will do) is safe under every reading. **13-6-411.5(1)-(2)** and the part 1 range (38-12-101 to -106) are right.
- **13-40-110(1)(a)-(d)** for the mediation row: right, including the two exemptions and the dismissal without prejudice.
- The sheriff service and writ rows, and the shared statute pieces, are the VERIFIED Lincoln rows' text. I re-read title 30 through my quote check, and 13-40-122(1)(a.5); no change.
- **No row sends the landlord to the clerk with questions.** Contacts are for filing, paying, self-help, interpreters and reconnecting to a remote hearing.

### crt-co-16jd-ao-2024-04-firearms: OK
### crt-co-bent-clerk-filing: MINOR (the fee step asks for a case number a new case doesn't have yet)
In the course, a landlord mailing a new complaint with its fee has no case number yet. The collections page's "name and case number" line is written for payments in open cases.

Replace (rule):
> by mail by check or money order with your name and case number (the phone
with:
> by mail by check or money order with your name (and the case number, once the case has one) (the phone

### crt-co-bent-returns: OK
Round 1's fix is in place. My recomputation matches every count and date. The phrase "and the clerk sets another day" sits inside the "if they do" hypothetical and is word for word in the VERIFIED Lincoln row, so I made no change.

### crt-co-bent-remote: OK
### crt-co-bent-self-help: OK
### crt-co-bent-mediation-not-published: OK
### crt-co-bent-sheriff-service-not-published: OK
### crt-co-bent-sheriff-writ-not-published: OK
### crt-co-bent-sc-not-published: OK

## Contacts
All 6 match the location, county, Judges and Staff and collections pages: the address, phone 719-456-1353, fax 719-456-0040, hours with the noon closure, Kuhn, Clark (C), Vigil (A), Eiring (B), Brewer (D), Fouracre (M), self-help at 719-383-7152 and (719)-384-4951, and 16thSelfHelp@. No edits.
