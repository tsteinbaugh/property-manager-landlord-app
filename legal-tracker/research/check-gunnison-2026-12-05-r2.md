# Independent check, round 2: Gunnison County Court and its Small Claims Division (plus a targeted fix to crt-co-park-closures)

Staging file: `legal-tracker/research/staging/court-gunnison.csv` (8 rows, all NEEDS_REVIEW): 7 rows for Gunnison County Court (two of them statute-only sheriff rows) and 1 for its Small Claims Division. I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/gunnison/CONTACTS-PROPOSED.csv`. Task B is the 2026-12-05 rewording of the 2027 Friday closures sentence in the VERIFIED `crt-co-park-closures`.

I checked on 2026-12-05 from disk only, after round 1's edits were applied. I didn't draft the rows or do round 1. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I read:
- every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`);
- the decision log's "Gunnison: drafting (2026-12-05)" and "Gunnison: round 1 applied" sections;
- `check-gunnison-2026-12-05-r1.md`.

**Counts.**
- **Task A:** 8 checked; OK 8, MINOR 0, SERIOUS 0 (0 staging edits; 0 contact edits).
- **Task B:** 1 checked; OK 1, SERIOUS 0.

**Did round 1 add an error?** No. All four round 1 edits are in place and right:
- **The returns row's 2027 mailing parenthetical.** It now gives both readings and the course "mail that day or at the latest the next day ... without waiting for the court to reopen". Its single-quoted passage is in the row's quote.
- **The returns notes' tally.** It now counts the four Columbus Day Mondays as open filing days (Monday 1 day: 180; total 1,017), which matches my recount.
- **The self-help row's Pro Bono sentence and the self_help contact.** Uncompahgre Volunteer Legal Aid is now listed "with no county named", which matches media-11998: only the Northwest Colorado Legal Services Project carries "(Gunnison and Hinsdale Counties".

## What I did
- **Quotes.** I used my own script (`python3 -I`, paths as arguments: `/tmp/claude-1000/s/688424418302/scratchpad/gr2/qc.py`, with source list `corpus.txt`).
  - **Normalization:** NFKC; curly quotes and dashes folded; soft hyphens, zero-width characters, BOMs, no-break spaces and form feeds handled; whitespace collapsed. Each quote is split on `[...]`, and each piece is tried three ways: as is, with a line-break hyphen joined, and with the hyphen kept and the break removed.
  - **Sources:**
    - every `gunnison/txt/`, `park/txt/` and `archuleta/txt/` file;
    - `grand/txt/holidays.txt` and `eagle/txt/e-filing-non-attorneys.txt`;
    - every C.R.C.P., small claims and magistrate file in `rules/lexis/`, each cut at "Annotations";
    - the 2026 C.R.S. titles 13, 18, 24, 30 and 38, with page headers (the page number, "Colorado Revised Statutes 2026" and the title line) removed and each ANNOTATION block cut to the next section, part or article heading;
    - the federal `usc-*.htm` copies;
    - the Fremont `txt/` copies, for Task B's 16-05 pieces only.
  - **Task A: 146 pieces, 0 missing.** The two victim-survivor pieces (13-40-110(3.5) and 13-40-122(1)(a.5)) match only with the line-break hyphen kept ("victim-survivor"), so they are right as quoted.
  - **Task B: 36 pieces, 0 missing** (Park and Archuleta closures rows together).
  - **Single quotes in `rule`:** possessives and contractions are ignored, and every other single-quoted passage (54 in Task A, plus both Task B rows) is in its row's own quote. The check caught a planted change in `crt-co-gunnison-returns` ('the court closures for the 2027 calendar year').
- **Planted negatives: 38 near misses, all caught**, with 33 unaltered positive controls all found:
  - Wednesday returns; 4:30 p.m. returns; 5:00 p.m. clerk hours; a "full-time" County Judge;
  - a transposed fax, collection investigator phone, Courtroom B code, phone bridge, coordinator phone and Northwest Colorado Legal Services phone;
  - Uncompahgre Volunteer Legal Aid tagged with Gunnison and Hinsdale; "200 W." Virginia Avenue; cash "accepted" by mail; forms "free of charge";
  - Attachment B with B to D;
  - holiday-page changes: June 18, 2027 labeled Independence Day; December 31, 2027 labeled Christmas; a December 24, 2026 "observed" line; "court closures" for "legal holidays";
  - 13-40-112(4) changes: Saturdays dropped; closed days added;
  - 24-11-110 without "full" and at "a different time and place"; 24-11-101(2) moving a holiday to "the Friday before";
  - Rule 306(a)(1) with forward and backward swapped; Columbus Day relabeled Cabrini Day in 306(a)(2);
  - day counts changed: five days in 13-40-111(1); ten days in 13-40-112(3); "second business day" in 13-40-112(2); ten days in Rule 504(a); fourteen days in Rule 511(b);
  - wording changed: 2023-04's answer due "before" the return; 2008-06 assigning cases to the Chief Judge; "may" for "shall only" in 13-40-112(1); $45 in 30-1-104(1)(a.5); cooking utensils dropped from 38-20-102(3)(a);
  - two annotation-only pieces (title 13's "An actual appearance always cures a" and title 30's "This section is penal and must be"). Each appears once in the raw file and isn't found after the cut.
- **Tuesday 4:00 p.m. returns, recomputed** (my own code, `.../gr2/tue.py`).
  - **Method:** I took every weekday the court is open from December 7, 2026 through December 31, 2030. That leaves out:
    - the 24-11-101(1) legal holidays, with the Sunday rule;
    - the 2027 Friday closures (June 18, December 24 and 31);
    - an assumed Friday closure before each later Saturday holiday (only November 10, 2028 is in range).

    Columbus Day is an open filing day but counts as a holiday under Rule 306(a)(2). For each filing day, the return is the latest Tuesday 7-14 days out that isn't a holiday or closure. Service is due on the seventh day before the return, counted back past weekends, holidays, closures and Columbus Day.
  - **Results:** Tuesday 7 (203), 6 (2), 0 (3), none (1); Wednesday 6 (202), 5 (3), none (4); Thursday 5 (199), 4 (3), none (4); Friday 4 (199), 3 (3), none (4); Monday 1 (180), 0 (3), none (4). **Total 1,017.** This matches the notes exactly, including 1,013 and Monday 176 once the four Columbus Days (October 11, 2027; October 9, 2028; October 8, 2029; October 14, 2030) are left out.
  - **Special dates:**
    - **6-day Tuesdays:** June 27, 2028 and June 12, 2029.
    - **0-day dates:** Tuesdays June 20, 2028, June 5, 2029 and December 11, 2029; Mondays July 3, 2028, June 18, 2029 and December 31, 2029.
    - **"None" dates (17):** June 21-26, 2028; June 6-11, 2029; December 12-24, 2029 (weekdays).
    - **Tuesday holidays in range:** July 4, 2028; June 19, 2029; December 25, 2029; January 1, 2030.
    - **No 7- or 14-day count back** from a working Tuesday lands on a weekend or a Monday; every hit is one of those Tuesday holidays. So the Monday holidays, Columbus Day and the Friday closures change no count, as the row says.
- **Every dated example, recomputed:**
  - A Monday, December 7, 2026 filing has its return December 15; service is due Tuesday, December 8.
  - A Tuesday, June 20, 2028 filing has its return June 27; service is due June 20.
  - From June 21 through June 26, 2028, no filing day has a working Tuesday.
  - A Tuesday, June 27, 2028 filing has its return July 11; service is due Monday, July 3.
  - A Wednesday, June 28, 2028 filing must be served by July 3. A Monday, July 3, 2028 filing has its return July 11, with service due that day.
  - The "Wednesday, Thursday, Friday or Monday just before a Tuesday holiday leaves 5, 4, 3 or 0 days" sentence is right for all three holiday weeks. It is the case round 2 of Park found missing there, and here it is stated.
  - A December 11, 2029 filing has its return December 18, with service due the same day. From December 12 through December 24, 2029 (December 18 included), no filing day has a working Tuesday.
  - A December 26, 2029 filing has its return January 8, 2030; service is due Monday, December 31, 2029.
  - For a Tuesday, July 18, 2028 money appearance, the fourteenth day before is July 4, so service is due July 3.
  - The 2027 Thursday/Friday mailing pairs (June 17/18, December 23/24, December 30/31) are right.
- **Statute and rule text read for the statements:**
  - **C.R.S. 24-11-101(1)-(3).** Fixed-date holidays; only a Sunday holiday moves, to the Monday. A return on a holiday "stand[s] continued to the next succeeding day at the same time and place". Process may be served on a holiday or Sunday.
  - **C.R.S. 24-11-110 (read whole).** It continues a filing, appearance or return on a closed day or a Saturday "to the next succeeding full business day ... at the same time and place". The course's "be at the courthouse at its original time on the next full business day" matches it.
  - **C.R.S. 13-40-112 (read whole).** Subsection (4)'s "business days" exclude only Saturdays, Sundays and legal holidays.
  - **C.R.C.P. 306(a)(1)-(2).** The rule counts backward for a period before an event. 306(a)(2)'s list uses "includes", names Columbus Day, omits Juneteenth, and adds "any other day except Saturday or Sunday when the court is closed". The row's "a legal holiday under 24-11-101 or Rule 306(a)(2) or a day the court is closed" covers both sources, so June 19, 2029 counts either way.
- **The 2027 Friday closures, both ways.**
  - **The practice:** the holidays page lists them under "The following are the legal holidays for the 2027 calendar year".
  - **The statute:** June 19, December 25, 2027 and January 1, 2028 are Saturdays, and 24-11-101(2) moves only a Sunday holiday.
  - **How the row handles it:** it quotes both, leaves the mailing question for the courts, and gives a course that is safe under both readings. Mailing on the Thursday filing day, or by the Friday, meets the statute's own definition, and it is earlier than the Monday the practice reading would allow. The small claims row's 15-day count back treats those Fridays as days "the court is closed" under 306(a)(2), which is right on the rule's own words.
- **2026-03.** Attachment B pairs Division B with Division C, and C with B (`gunnison/txt/media-20981.txt`), as the row says. Attachment A names Ashley Burgemeister for Division B, while the Judges and Staff and virtual pages name Jon R. Schumacher. The row names the judge from the pages, uses the order only for the division-to-division reassignment, and says the court's papers control. That is right. Attachment A names James McDonald for Division C.
- **Page facts.** I checked these against the saved county, location, Judges and Staff, virtual and Collections D07 pages, the Pro Bono sheet and 2008-04:
  - 200 E. Virginia Avenue, second floor; 970-642-8300; fax 970-642-8350; GunnisonClerk@;
  - Clerk's Office hours 8:00-4:30 and "Operating as normal.";
  - "a part-time County Judge"; Fry (Gunnison and Hinsdale); Schumacher (Division B); the empty Magistrate heading;
  - Gastineau (07SRLC@, 970-252-4312, all six counties) and Silverberg;
  - Courtroom B's code 2590 278 4124 and the 720-650-7664 bridge;
  - the Collections lines: in person 8-5, the payment types, pay by phone, investigator 970-642-8359, no cash by mail, and the street address as the only Gunnison mailing address (the P.O. boxes and Bin A are other counties');
  - 2008-04 reaches attorneys in district court CV cases only and keeps paper filing for parties without attorneys.
- **Word comparison with the VERIFIED source rows** (my own diff):
  - **Park sheriff service and writ rows:** only the court names, "11th"/"7th", "directives"/"orders", the pointers and the quote's link line changed.
  - **Delta mediation:** only the county and the links line changed.
  - **Delta remote:** only the courtroom, judge, code, phone and the "every judge under the Gunnison heading" note changed.
  - **Delta self-help:** only the people, the Pro Bono entries and the forms sentence changed.
  - **Park small claims:** only the court facts, 2008-06, the recordings sentence, the filing place and the closure example changed.
  - **Park returns:** the Thursday material is replaced by the recomputed Tuesday material, plus the 2023-04, 2008-06 and 2026-03 sentences and the 24-11-110 step.

  Nothing else changed. No Park, Fremont, Chaffee or Delta court fact survives in a `rule` field.
- **Landlord-facing fields.**
  - **Process notes:** none in a `rule` or `quote` field, beyond the established "page read" wording of the VERIFIED Park sheriff rows.
  - **The clerk:** no row sends the landlord to the clerk with questions. The phone numbers are for paying, reconnecting a remote hearing and the coordinator's help with forms. The remote-appearance approval line is for cases outside residential evictions.

## FINDINGS

### crt-co-gunnison-clerk-filing: OK (address, floor, phones, fax, email, hours, forms line, Collections details, e-filing lines and 13-40-112(2), 113.5(1)(b), (e) all match; fee-waiver question "for the courts" with a safe course; the course uses the clerk's 8:00-4:30 hours, the cautious choice)

### crt-co-gunnison-returns: OK (counts, every dated example, the holiday weeks, 306(a) count-back, 24-11-110 step and the 2027 mailing both ways all right; the course is safe under every reading)

### crt-co-gunnison-remote: OK (VERIFIED Delta text; Courtroom B, code and bridge match; statute controls in residential county court evictions)

### crt-co-gunnison-self-help: OK (round 1's Pro Bono fix applied and right; people and links match)

### crt-co-gunnison-mediation-not-published: OK (no mediation order on the listing; 13-40-110(1)(a), (d) verbatim with both exemptions kept)

### crt-co-gunnison-sheriff-service-not-published: OK (VERIFIED Park text with names changed; every statute and rule piece verbatim, annotations cut; open questions "for the courts" with cautious courses)

### crt-co-gunnison-sheriff-writ-not-published: OK (VERIFIED Park text with names changed; the 30-day exceptions attach only to the SSI, SSDI and Colorado Works wait)

### crt-co-gunnison-sc-not-published: OK (court facts, 2008-06 reading, recordings sentence, venue with the landlord's own claim "for the courts", 504/507/511(b)/515(a), and the 15-day count back past the 2027 Friday closures and Columbus Day all right)

## Task B

### crt-co-park-closures: OK (the reworded 2027 sentence states the practice and the statute both ways, matching crt-co-archuleta-closures; quote and course right)
- **Wording.** The sentence matches the checked Archuleta wording word for word. The one difference is "the 2027 Friday closures" for "the Judicial Branch's 2027 Friday closures", and the row's earlier sentence ("The Judicial Branch's 2027 closure list ...") makes the antecedent clear.
- **Statement.** Its statement is right: June 19, December 25, 2027 and January 1, 2028 are Saturdays, and 24-11-101(2) moves only a Sunday holiday.
- **Quote.** The single-quoted 'the legal holidays for the 2027 calendar year' is in the row's quote ("The following are the legal holidays for the 2027 calendar year."). All 36 quote pieces of the two closures rows were found, and the 16-05 pieces are in the Fremont copy.
- **Course.** "That day or at the latest the next day, Friday, June 18, December 24 or December 31, 2027" is safe under both readings, and the rest of the row is unchanged. The notes' "Independent check of this fix pending." can now point to this report.

## Leads (not findings)
- **Federal observed holidays (not checked from disk).** The three 2027 Fridays are probably federal observed holidays too, when post offices are closed. A landlord mailing "at the latest" on the Friday may get a Monday postmark and no counter receipt. The courses already say "that day" first. If a later unit has an official USPS or 5 U.S.C. 6103 source on disk, a short "mailing on the filing day is surer" clause could be added to the Gunnison returns, Park closures and Archuleta closures rows.
- **The 2029 and 2030 examples.** They assume no Judicial Branch closure beyond 24-11-101 (no 2029 or 2030 list is published yet). For example, if Monday, December 31, 2029 were closed, service for a December 26, 2029 filing would move back to Friday, December 28. The row's general count-back sentence ("the last earlier day that isn't one") already covers this.

## Contacts
All 6 match the pages, the Pro Bono sheet and 2008-04 (through `crt-co-7jd-efiling-paper-fax` for 2008-05, 2010-04 and 97-2). The clerk row's "filing on a Tuesday or Wednesday usually leaves 6-7 days to serve; a Monday filing leaves 1, and less time or none in the weeks before a Tuesday holiday" is right, and round 1's self_help edit is applied. No edits.
