# Independent check, round 3 (final): Park County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-park.csv` (10 rows, all NEEDS_REVIEW): 9 rows for Park County Court (two of them statute-only sheriff rows) and 1 for its Small Claims Division. I also checked the 7 proposed contacts in `~/court-corpus-build/CO/courts/park/CONTACTS-PROPOSED.csv`. I checked on 2026-12-05 from disk only, after both rounds' edits were applied. I didn't draft the rows or do rounds 1 or 2. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I read every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`), `check-park-2026-12-05-r1.md`, `-r2.md` and the decision log's three Park sections.

**Counts: 10 checked. OK 8, MINOR 2, SERIOUS 0** (2 staging edits: 1 in `crt-co-park-returns`, 1 in `crt-co-park-closures`; 0 contact edits).

**Did rounds 1 and 2 add an error?** No. Both edits are in the current text, and both are right.
- **Round 1:** the returns row's mailing step for a December 23, 2026 filing (mail by Thursday, December 24, though the court is closed) and the clerk contact's "usually leaves 6-7 days … less in the weeks before a Thursday holiday or closure".
- **Round 2:** Monday, Tuesday and Wednesday just before a Thursday holiday or closure leave 2, 1 and 0 days, and a summons issued Wednesday, December 23, 2026 has its return on December 31 and must be served that day.

Round 2's fix leaves out the Friday of the same week, which leaves 5 days and not the 6 the row gives for a Friday (see the returns finding).

What I did:
- **Quotes.** I used my own script (`python3 -I`, paths as arguments: `/tmp/claude-1000/s/688424418302/scratchpad/pk3/qc.py`).
  - **Normalization:** NFKC; curly quotes and dashes folded; soft hyphens, zero-width characters, BOMs, no-break spaces and form feeds handled; `**` stripped; whitespace collapsed. Each quote was split on `[...]`, and each piece was tried as is, with a line-break hyphen joined, and with it kept.
  - **Sources:**
    - the Park `txt/` pages (the two search pages left out);
    - the Fremont and Chaffee `cjo-*.txt` copies, `fremont/txt/sh-media-16240.txt` and `chaffee/txt/cls-outreach-2026.txt`;
    - `eagle/txt/e-filing-non-attorneys.txt` and `grand/txt/holidays.txt`;
    - every `rules/lexis/` file, cut at "Annotations";
    - C.R.S. 2026 titles 13, 18, 24, 30 and 38, with page headers removed and each ANNOTATION block cut to the next section, part or article heading.
  - **Results: all 212 pieces found, 0 missing.** The two "victim-survivor" pieces (13-40-110(3.5) and 13-40-122(1)(a.5)) match only with the line-break hyphen kept.
  - **Inside `rule`:** every single-quoted passage is in its row's own quote (machine-checked).
  - **With my two edits applied to a scratch copy:**
    - each old text occurs once in its field and once in the file;
    - all 212 pieces are still found;
    - neither new text adds a single-quoted passage.
- **Planted negatives: 14 near misses, all caught**, each with its unaltered positive control found first:
  - Wednesday returns; 9:00 a.m. returns; a December 31, 2026 closure; 5:00 p.m. courthouse hours; fax 719-836-4569; P.O. Box 109;
  - Juneteenth observed on Friday, June 19, 2027; Veterans Day on Friday, November 12, 2027;
  - 24-11-110 without "full"; 13-40-112(4) without Saturdays; 306(a)(1) with forward and backward swapped; 306(a)(2) "when the court is open";
  - five days in 13-40-112(3); "same business day" in 16-05;
  - an annotation-only piece ("An actual appearance always cures a"). It is in the raw title 13 file but absent after the cut, as it should be.
- **Thursday returns, recomputed with my own code** (`.../pk3/cnt.py`).
  - **Method:** every weekday the court is open from December 7, 2026 through December 31, 2030.
    - **Holidays:** the 24-11-101(1) holidays with (2)'s Sunday rule, plus Columbus Day (306(a)(2)).
    - **Closures:** Friday closures for Saturday holidays, and Park's November 27 and December 24, 2026.
    - **The return:** for each day, the latest working Thursday 7-14 days out.
    - **The service deadline:** the seventh day before the return, counted back under 306(a).
  - **Results:** Thursday 7 (192), 6 (7), 0 (6); Friday 6 (193), 5 (7), none (6); Monday 3 (174), 2 (7), none (6); Tuesday 2 (195), 1 (7), none (7); Wednesday 1 (195), 0 (7), none (7). That's 1,016 in all, matching the notes exactly.
    - My first pass gave Monday 170, because it wrongly dropped Columbus Day as a filing day. The court is open that day; only Cabrini Day, the first Monday in October, is a closure. Corrected, it gives 174.
    - The six 0-day Thursdays are those the notes name.
  - **Dated examples, all right:**
    - Thursday, December 10, 2026: return December 17, service due December 10.
    - Thursday, December 17, 2026: return December 31, service due Wednesday, December 23.
    - December 11-16, 2026 and November 12-17, 2027: no working Thursday.
    - Wednesday, December 23, 2026: return December 31, service due that day.
    - Money appearance on Thursday, January 7, 2027: the 14th day before is December 24, so service is due December 23.
  - **Friday, December 18, 2026** (a "5" date): return December 31, and the seventh day before is the December 24 closure, so service is due December 23. That leaves 5 days, not 6.
- **December 24, 2026 handling, against the text.**
  - **306(a)(1)** (read, rule text only): the backward "next day" moves last days of December 24-27 back to Wednesday, December 23, and January 1-3, 2027 back to Thursday, December 31. December 24 is a "day except Saturday or Sunday when the court is closed", so it is a legal holiday under (2). Right.
  - **24-11-110** (read whole): a return set on December 24 stands continued "to the next succeeding full business day … at the same time and place". December 25 is a legal holiday and December 26-27 a weekend, so that day is Monday, December 28. 24-11-101(2)'s continuance reaches only a 24-11-101 holiday, and December 24 isn't one. Being at the courthouse at the original time on the 28th and going to 16-05's window "on the first day the courthouse is open following the closure" is safe under both readings.
  - **13-40-112(2), (4)** (read whole): mailing by December 24 after a December 23 filing meets the statute whether or not a closed day counts as a business day. Leaving that to the courts is right.
  - **Forward periods:** one ending December 24 or 25 runs to Monday, December 28, and one ending January 1 runs to Monday, January 4. Right.
- **Also read:**
  - 24-11-101(1)-(3) whole (the first Monday in October is Cabrini day; (2) moves only Sunday holidays);
  - 13-40-110(1)(a)-(f), 13-40-113.5 whole and 13-40-122(1)(a)-(c);
  - C.R.C.P. 504, 507, 511 and 515, rule text only;
  - the county, location, Judges and Staff and virtual pages against every court fact in the rows and contacts;
  - the 2027 holiday list.
- **Landlord-facing fields:** no process notes in `rule` or `quote`. No row sends the landlord to the clerk with questions. The calls offered are:
  - 16-05's rescheduling step (optional, after being present);
  - a disconnection from a remote hearing;
  - payment by phone;
  - the coordinator, for forms and procedure only.

## FINDINGS

### crt-co-park-clerk-filing: OK
These match the county, location, Judges and Staff and Collections pages:
- the address, box, phones, fax 719-838-4569, email and its "general questions" framing;
- Julie Akers x30205, the hours "except for State Holidays" and the closures;
- the payment hours, types and mail rule; the Collections Investigator.

The e-filing lines and the 13-40-112(2) and 113.5(1)(b), (e) pieces are verbatim. The course files a new eviction in person, which is right.

*Observation, no edit:* the notes call the statewide e-filing page "the copy saved in the Douglas unit (eagle/txt/e-filing-non-attorneys.txt)". The path is Eagle's, and that is the copy I matched. This is a backend wording slip only.

### crt-co-park-closures: MINOR (the next-business-day mailing course stops at December 2026, though the row lists three 2027 Friday closures that raise the same question)
Every 2026 date, count-back and continuance is right (see above).

The gap: the row lists the Judicial Branch's Friday closures on June 18, December 24 and December 31, 2027. Each is the day after a Thursday on which a landlord may file. None of the three is a legal holiday:
- 24-11-101(1) names June 19, December 25 and January 1;
- (2) moves only a holiday that falls on a Sunday.

So under 13-40-112(4) each Friday is a "business day", and mailing after a Thursday filing is due that Friday. The row explains this only for December 23-24, 2026. A landlord who carries over 306(a)(2)'s "closed day is a legal holiday" reading, which the row also states, could wait until Monday. Under the plain reading of 13-40-112(4), that mailing is late. Late mailing can leave posting service incomplete, and C.R.C.P. 355(b) bars a default for possession until service is complete under 13-40-112.

It isn't SERIOUS because the 2026 sentence states the principle and a careful reader could extend it. Mailing earlier is safe under every reading. Fix:

Replace (rule):
> so whether a day the court is closed counts as one there is for the courts;

with:
> so whether a day the court is closed counts as one there is for the courts; the 2027 Friday closures aren't legal holidays either (a holiday that falls on a Saturday doesn't move under C.R.S. 24-11-101), so if you file an eviction on Thursday, June 17, December 23 or December 30, 2027, mail the same way that day or at the latest the next day, Friday, June 18, December 24 or December 31, 2027;

(The old text occurs once in this row's `rule` and once in the file. Weekdays checked with Python: June 17, December 23 and December 30, 2027 are Thursdays, and June 18, December 24 and December 31, 2027 are Fridays. No new single-quoted passage. The citation already lists 13-40-112(2), (4) and 24-11-101(1)-(2).)

*Lead, not a Park edit:* the VERIFIED `crt-co-archuleta-closures` lists the same three 2027 Friday closures and has the same gap. It could take the same sentence as a targeted fix.

### crt-co-park-returns: MINOR (the Friday just before a Thursday holiday or closure leaves 5 days, not the row's general 6)
The facts are right: the Thursday 10:00 a.m. and Monday Rule 120 returns, the judges and courtrooms, and 13-6-501(5) with "Who hears a case is set by the court's papers". Every statute and rule piece is verbatim. The counts and every dated example match my recount. So is "the 7-to-14-day window always holds a Thursday (two when the summons issues on a Thursday)": 8 consecutive days, and days 7 and 14 when it issues on a Thursday.

The gap: the row says flatly that a Friday filing "leaves 6 days". Round 2's sentence for the week just before a Thursday holiday or closure (H) covers Monday, Tuesday and Wednesday only. A summons issued Friday H-6 has a window from H+1 to H+8, so its only Thursday is H+7. The seventh day before that is H, so service is due H-1, which leaves 5 days. There are 7 such dates in my count, matching the notes' "Friday … 5 (7)".
- **Example:** Friday, December 18, 2026. The return is December 31, and service is due Wednesday, December 23.
- **Why it matters:** a landlord who counts 6 days would serve on Thursday, December 24, a day late. 24-11-101(2) still allows serving process that day, but service then doesn't meet the earlier deadline.

It isn't SERIOUS for round 2's reason: the counting sentence lets a careful reader work it out. Fix:

Replace (rule):
> a summons issued on the Monday, Tuesday or Wednesday just before a Thursday holiday or closure has its return on the Thursday a week after it, with service due the Wednesday before the holiday or closure, so it leaves 2, 1 or 0 days (one issued Wednesday

with:
> a summons issued on the Friday, Monday, Tuesday or Wednesday just before a Thursday holiday or closure has its return on the Thursday a week after it, with service due the Wednesday before the holiday or closure, so it leaves 5, 2, 1 or 0 days (one issued Friday, December 18, 2026 must be served by Wednesday, December 23; one issued Wednesday

(The old text occurs once in the field and once in the file. The sentence's remainder, "December 23, 2026 has a December 31 return, and service is due that same day)", reads on unchanged. No new single-quoted passage. The clerk contact's "usually leaves 6-7 days … less in the weeks before" already covers this, so no contact edit.)

### crt-co-park-remote: OK
These match the virtual and county pages:
- the prior-approval sentence and the livestream warning;
- Courtroom A (Green, 2660 762 5286);
- Courtroom B (Hunter, Bull and Morando, 2661 223 9575);
- CPDV (Robak, Division A, 2664 037 2255);
- the 720-650-7664 bridge, "directed by the court to participate remotely" and the recording prohibition.

13-40-113.5(1)(a), (2) were read whole and the paraphrase is faithful, including the 48-hour discretion. The statute controls in a residential county court eviction, and the course is safe under every reading.

### crt-co-park-self-help: OK
These match the county and Judges and Staff pages:
- Danica Turner (719-836-2940; x 30233; her email);
- Lori Hale (three counties as coordinator, two as facilitator; ext. 30434).

The CLS memo pieces, the Ask an Attorney flyer and the Virtual Pro Se Clinic (its December 3 date has passed) are verbatim. The course keeps legal questions away from the coordinator.

### crt-co-park-mediation-not-published: OK
13-40-110(1)(a)(I)-(III), (b)-(d) were read. The three affidavit grounds and both exemptions (the 501(c)(3) nonprofit, and five or fewer single-family homes and no more than five units) are kept. So are the affirmative defense and dismissal without prejudice. The pages only link Find a Mediator.

### crt-co-park-courthouse-security: OK
The 18-05 pieces and the sign are verbatim. The scope sentence for 02-02 (Chaffee facility) and 19-01 (Fremont Justice Center) is right. The 18-12-105.3 and 18-12-114.5 statements keep their exceptions, and the statute controls over the sign.

### crt-co-park-sheriff-service-not-published: OK
Every piece is verbatim with the annotations cut, and the open readings are "for the courts" with cautious courses. No sheriff practice is claimed.

### crt-co-park-sheriff-writ-not-published: OK
13-40-122(1)(a)-(c) were read. The 48 hours, the 10 and 30 days, both exceptions and the (a.5) statement match. The rest is verbatim and unchanged from the VERIFIED pattern.

### crt-co-park-sc-not-published: OK
These match the rule text:
- 504(a)-(c) (15 days; the clerk's certified mail within three days);
- 507;
- 511(b) (objection "seven days prior to the first scheduled trial date");
- 515(a) (the venue check before a default).

13-6-410 controls over 18-03. The landlord's own use of the 13-6-411.5(2) exception is left "for the courts", with the cautious venue course. The 15-day count-back's Columbus Day and "any other weekday the court is closed" (which also covers Cabrini Day and December 24, 2026) are right under 306(a)(2).

## Contacts
I checked all 7 against the county, location, Judges and Staff, virtual, Collections and Self-Help pages. These all match:
- the addresses, P.O. Box 190, phones, fax and emails;
- the extensions (x30205, 30233, 30434);
- the hours and closures;
- the courtroom codes;
- the payment details and the Collections Investigator;
- the CLS number.

Round 1's "usually leaves 6-7 days … less in the weeks before a Thursday holiday or closure" is right and also covers the Friday case above. No edits.

## Rows I propose changing
- `crt-co-park-returns` (rule): 1 edit.
- `crt-co-park-closures` (rule): 1 edit.

## For Claude Code's rule 80 reads
- **C.R.S. 13-40-112(2), (3), (4):** the next-business-day mailing and the 7-day service.
- **C.R.S. 24-11-101(1)-(2):** the holiday list, and that only a holiday falling on a Sunday moves. June 19, December 25 and January 1 in 2027 fall on Saturdays, so the Friday closures are not legal holidays.
- **C.R.S. 24-11-110:** the continuance of a return set on a closure day.
- **C.R.C.P. 306(a)(1)-(2), rule text only:** the backward count past a closed weekday.
- **C.R.C.P. 355(b):** no default for possession until service is complete under 13-40-112.
- **The Judicial Branch 2027 holidays page:** `grand/txt/holidays.txt`, the Fridays June 18, December 24 and December 31, 2027.
- **The Park County page:** the "Civil Return Dates" and the closures of November 27 and December 24, 2026.
- **Recompute with Python:** the Friday, December 18, 2026 example (return December 31, service due December 23) and the 2027 weekdays.
