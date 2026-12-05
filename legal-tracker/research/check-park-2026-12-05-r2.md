# Independent check, round 2: Park County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-park.csv` (10 rows, all NEEDS_REVIEW): 9 rows for Park County Court (two of them statute-only sheriff rows) and 1 for its Small Claims Division. I also checked the 7 proposed contacts in `~/court-corpus-build/CO/courts/park/CONTACTS-PROPOSED.csv`. I checked on 2026-12-05 from disk only, after round 1's staging edit and contact edit were applied. I didn't draft the rows or do round 1. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I read every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`), the decision log's "Park: drafting (2026-12-05)" and "Park: round 1 applied" sections, and `check-park-2026-12-05-r1.md`.

**Counts: 10 checked. OK 9, MINOR 1, SERIOUS 0** (1 staging edit, in `crt-co-park-returns`; 0 contact edits).

**Did round 1 add an error?** No. Both edits are in place and right:
- The returns row's mailing step now points to a December 23, 2026 filing (mail by December 24, though the court is closed). That matches 13-40-112(2) and (4) ("business days" excludes only "Saturdays, Sundays, and legal holidays") and the closures row.
- The clerk contact now says a Thursday or Friday filing "usually" leaves 6-7 days, "less in the weeks before a Thursday holiday or closure". That's right (see the counts below).

What I did:
- **Quotes.** I used my own script (`python3 -I`, paths as arguments: `/tmp/claude-1000/s/688424418302/scratchpad/pk2/qc.py`).
  - **Normalization:** NFKC; curly quotes and dashes folded; soft hyphens, zero-width characters, BOMs, no-break spaces and form feeds handled; whitespace collapsed. Each quote was split on `[...]`, and each piece was tried as is, with a line-break hyphen joined, and with it kept.
  - **Sources:**
    - the Park `txt/` pages (the two search pages left out);
    - the Fremont and Chaffee `cjo-*.txt` copies, `fremont/txt/sh-media-16240.txt` and `chaffee/txt/cls-outreach-2026.txt`;
    - `eagle/txt/e-filing-non-attorneys.txt` and `grand/txt/holidays.txt`;
    - every `rules/lexis/` file, cut at "Annotations";
    - C.R.S. 2026 titles 13, 18, 24, 30 and 38, with page headers (page number, "Colorado Revised Statutes 2026", title line) removed and each ANNOTATION block cut to the next section, part or article heading.
  - **Results: 212 pieces, all found.**
  - **Inside `rule`:** every passage in single quotes (58 in all) is in its row's own quote.
  - **My edit:** its old text occurs once in the field and once in the file. The new text adds no quoted passage.
- **Planted negatives: 24 near misses, all caught**, each with its unaltered positive control found first:
  - Wednesday returns; 9:00 a.m. returns; 5:00 p.m. courthouse hours; a December 31, 2026 closure;
  - 24-11-110's "next succeeding business day" without "full"; 13-40-112(4) without Saturdays; Rule 306(a)(2) "when the court is open"; 306(a)(1) with forward and backward swapped; "same business day" in 16-05;
  - Juneteenth observed June 19, 2027; a transposed Courtroom A code; a transposed clerk phone; a fax of 719-836-4569; P.O. Box 109; x 30235 for the coordinator;
  - five days in 13-40-111(1); fourteen days in Rule 504(a); 21 days in Rule 312(a);
  - 18-05 amended in 2024; a class 2 misdemeanor in 18-12-105.3(3); $25 in 30-1-104(1)(a.5); forty-two days in 13-40-115(3); CLS intake on the 2nd Friday;
  - an annotation-only piece (title 13's "An actual appearance always cures a"), found in the raw file but not after the cut.
- **Thursday returns, recomputed independently** (`.../pk2/thu.py`, my own code).
  - **Method:** every weekday the court is open from December 7, 2026 through December 31, 2030. For each one I took the latest Thursday 7-14 days out that isn't a legal holiday under 24-11-101(1) (Sunday rule applied), a 2027 Judicial Branch closure, a Park closure (November 27 and December 24, 2026) or an assumed Friday closure before a later Saturday holiday. I then counted the seventh day before it back under Rule 306(a), past weekends, holidays, closures and Columbus Day.
  - **Results:** Thursday 7 (192), 6 (7), 0 (6); Friday 6 (193), 5 (7), none (6); Monday 3 (174), 2 (7), none (6); Tuesday 2 (195), 1 (7), none (7); Wednesday 1 (195), 0 (7), none (7). That's 1,016 dates, matching the row's notes exactly. The six 0-day Thursdays and the 26 "none" dates match the notes and the log.
  - **The examples are right:**
    - December 10, 2026: return December 17, service that day.
    - December 17, 2026: return December 31, service by Wednesday, December 23.
    - December 11-16, 2026 and November 12-17, 2027: no working Thursday.
    - A Thursday, January 7, 2027 money appearance: the 14th day before is December 24, so service is due December 23.
- **Closures, recomputed.**
  - **Weekdays:** December 23 (Wednesday), 24 (Thursday), 25 (Friday), 26-27 (weekend), 28 (Monday) and 31 (Thursday), 2026; January 1 (Friday), 2-3 (weekend), 4 (Monday) and 7 (Thursday), 2027; June 18, December 24 and December 31, 2027 (Fridays); November 11 and 25, 2027 (Thursdays).
  - **Forward:** a period ending December 24 or 25 runs to Monday, December 28; one ending January 1 runs to Monday, January 4.
  - **Backward under 306(a)(1)'s "continuing to count ... backward":** last days December 24-27 go back to December 23, and January 1-3 to Thursday, December 31 (open: the county page lists only November 27 and December 24).
  - **24-11-110** (read whole) continues a return set on the closed December 24 "to the next succeeding full business day ... at the same time and place". December 25 is a legal holiday and December 26-27 a weekend, so that day is Monday, December 28. 24-11-101(2) doesn't reach December 24, which isn't a legal holiday. Being present at the original time on the 28th and going to 16-05's window "on the first day the courthouse is open following the closure" (also the 28th) is safe under both readings. 16-05's call is an addition.
  - **Mailing:** for a December 23 filing, mailing by December 24 meets 13-40-112(2), (4) under either reading of whether a closed day is a "business day". Leaving that to the courts is right, and mailing on the 23rd is offered too.
- **Read for the statements:**
  - C.R.S. 13-6-501 whole (including (5)'s traffic and civil infraction exception, which doesn't touch these cases);
  - 13-40-112 whole; 24-11-101(1)-(3) and 24-11-110 whole; 18-12-105.3 whole (the row's "exceptions that include" fits, since (2)(b) and (c) are left out);
  - C.R.C.P. 306(a)-(b);
  - Directive 19-01's text (the Fremont County Justice Center only) and the listing's 02-02, 18-05 and 19-01 entries tagged for Park;
  - the county, location, Judges and Staff and virtual pages against every court fact in the rows and contacts.
- **Word comparison with the VERIFIED peers:**
  - `crt-co-chaffee-self-help`: the "sets its own intake days" course sentence is the VERIFIED wording.
  - `crt-co-gilpin-closures`: the 24-11-110 step matches, with "rather than only phoning" carried as "you may also call".
  - Round 1's diffs of the sheriff, mediation and security rows hold.
- **Landlord-facing fields:** no process notes in `rule` or `quote`. No row sends the landlord to the clerk with questions. The calls offered are 16-05's rescheduling step (optional, after being present), reconnecting a remote hearing, payment by phone and the coordinator for forms.

## FINDINGS

### crt-co-park-clerk-filing: OK
These all match the county, location, Judges and Staff and Collections pages and 07-03:
- the address, box, phones, fax, email ("If you have general questions regarding a case or matter"), Julie Akers x30205, the hours "except for State Holidays" and the closures;
- the payment hours, types and mail rule; the Collections Investigator;
- the e-filing lines;
- 13-40-112(2), 113.5(1)(b), (e).

The fee-waiver question is "for the courts", and the course is safe either way. A new eviction is filed in person, with the mail route only for money and small claims cases, which is right.

### crt-co-park-closures: OK
Every date and weekday is recomputed above. The 24-11-101(1) appointment exception is kept, and the 2027 list matches the holidays page. The course is safe under every reading. The notes' December 31 filing, mailed by Monday, January 4, 2027, is right.

### crt-co-park-returns: MINOR (the Monday-Wednesday counts in the week just before a Thursday holiday or closure aren't stated)
The facts, the statute and rule pieces, the counts and both dated examples are right. The magistrate sentence is right too: 13-6-501(5), with "Who hears a case is set by the court's papers". So is "the window always holds a Thursday (two when the summons issues on a Thursday)".

The gap: the row gives Monday 3, Tuesday 2 and Wednesday 1 days flatly. The two "shorter" examples it adds cover only a Thursday two weeks before the holiday or closure and the Friday-Wednesday weeks with no working Thursday. They don't cover the Monday, Tuesday and Wednesday just before it, which leave 2, 1 and 0 days (21 of my dates).
- **Example:** a summons issued Wednesday, December 23, 2026 has its return on December 31, and service is due that same day.
- **Why this week matters:** it is the week the row's own mailing step names (a December 23 filing).
- **Why it isn't SERIOUS:** the counting sentence ("for a Thursday return a week after a Thursday holiday or closure ..., service is due by the Wednesday before it") and the course's parenthetical let a careful reader work it out. A landlord who files on December 23 trusting "a Wednesday leaves 1" would serve a day late. Fix:

Replace (rule):
> with service due Wednesday, December 23) or after it;

with:
> with service due Wednesday, December 23) or after it; a summons issued on the Monday, Tuesday or Wednesday just before a Thursday holiday or closure has its return on the Thursday a week after it, with service due the Wednesday before the holiday or closure, so it leaves 2, 1 or 0 days (one issued Wednesday, December 23, 2026 has a December 31 return, and service is due that same day);

(The old text occurs once in this row's `rule` and once in the file. The new text adds no single-quoted passage. I checked the arithmetic for each weekday: Monday H-3 has a window of H+4 to H+11, Tuesday H-2 of H+5 to H+12 and Wednesday H-1 of H+6 to H+13, so in each the only Thursday is H+7. The seventh day before it is the holiday or closure H, so service is due H-1. The same holds in November 2027, where Veterans Day and Thanksgiving are two weeks apart.)

### crt-co-park-remote: OK
These match the virtual and county pages:
- the prior-approval sentence;
- the codes and officers for Courtrooms A, B and CPDV (Bull is "Chaffee County Judge" and Robak "Fremont County Judge" in 16-04);
- the bridge 720-650-7664;
- the livestream warning, "directed by the court to participate remotely", technical difficulties and the recording prohibition.

13-40-113.5(1)(a), (2) and 113(4)(c) control in a residential county court eviction, and the course is safe under every reading.

### crt-co-park-self-help: OK
These match the pages and the memo:
- Danica Turner (the county page's main number and the Judges and Staff page's x 30233);
- Lori Hale's three counties as coordinator and two as facilitator, ext. 30434;
- the CLS memo (first Friday, 9-11, Fairplay, January-April 2026, (719)539-4251);
- the Ask an Attorney pieces, the Virtual Pro Se Clinic's December 3 date (passed), the transcript line and the interpreter link.

The course is the VERIFIED Chaffee wording.

### crt-co-park-mediation-not-published: OK
Only the Find a Mediator links are on the county and Self-Help pages. 13-40-110(1)(a), (d) is verbatim, and the course keeps both exemptions.

### crt-co-park-courthouse-security: OK
The 18-05 pieces and the sign (in capitals) match. 02-02 is written for the Chaffee facility and the Chaffee County Sheriff, and 19-01 for the Fremont County Justice Center, so the scope sentence is right. 18-12-105.3(1)(c), (2)(a), (d), (e), (3), (5) and 18-12-114.5(1)-(2) match. The statute controls where the sign and the statute don't mesh.

### crt-co-park-sheriff-service-not-published: OK
Every 30-1-104, 105.5, 106, 108, 109, 116, 30-10-515, 13-40-112, 115(1) and C.R.C.P. 304(c), (d)(1) piece is verbatim, with the annotations cut. The open questions are "for the courts", each with a cautious course. No sheriff practice is claimed.

### crt-co-park-sheriff-writ-not-published: OK
13-40-115(3), 122(1)-(4), (2.5), 30-1-104(1)(gg), (1.5), (2), 30-1-106(1), 109, 116(1), 38-20-102(3)(a) and 38-20-116(1)-(2) are verbatim. The notes rightly keep the 30-day exceptions to the SSI, SSDI and Colorado Works wait only.

### crt-co-park-sc-not-published: OK
These are right:
- the magistrate wording (no Magistrate on Judges and Staff; Morando on the virtual page; 511(b) conditional);
- 13-6-410 controlling over 18-03's recordings line;
- 13-6-411.5(1)-(2), with the landlord's own claim "for the courts" and the cautious venue course;
- 504(a)-(c), 507 and 515(a).

The 15-day count-back names Columbus Day and the closed Thursday, December 24, 2026, and the general method handles last days on December 25-27.

## Contacts
I checked all 7 against the county, location, Judges and Staff, virtual, Collections and Self-Help pages. Everything matches:
- the addresses, P.O. Box 190, phones, fax, emails and extensions (x30205, 30233, 30434);
- the hours and closures;
- the courtrooms and codes (2660 762 5286, 2661 223 9575, 2664 037 2255);
- the payment details and the Collections Investigator;
- the CLS number.

Round 1's "usually leaves 6-7 days" edit is right. The clerk row's December 24 note agrees with the closures row. No edits.
