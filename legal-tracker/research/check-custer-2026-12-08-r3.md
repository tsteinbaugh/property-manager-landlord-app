# Independent check, round 3 (final): Custer County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-custer.csv` (10 rows, all NEEDS_REVIEW): 9 rows for Custer County Court (two of them statute-only sheriff rows) and 1 for its Small Claims Division. I also checked the 7 proposed contacts in `~/court-corpus-build/CO/courts/custer/CONTACTS-PROPOSED.csv`.

I checked on 2026-12-08 from disk only, after round 1's seven staging edits and one contact edit and round 2's two edits were applied. I didn't draft the rows or do rounds 1 or 2. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I read:
- every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`) and every contact whole;
- `docs/court-research.md`;
- the decision log's three Custer sections (drafting, round 1 applied, round 2 applied);
- `check-custer-2026-12-08-r1.md` and `-r2.md`, and `check-park-2026-12-05-r3.md` for the format.

I wrote my own quote checker and calendar model before opening `custer/calc/`. I didn't open `custer-calendar.py`, `build-custer-staging.py`, `custer-qcheck.py` or either earlier round's scripts.

**Counts: 10 checked. OK 9, MINOR 1, SERIOUS 0. Not a clean round:** 2 staging edits, both in `crt-co-custer-closures` (one in `rule`, one in `quote`), and 0 contact edits. Every date the rows state is right.

| Row | Result |
|---|---|
| crt-co-custer-clerk-filing | OK |
| crt-co-custer-closures | MINOR (finding 1) |
| crt-co-custer-returns-not-published | OK |
| crt-co-custer-remote | OK |
| crt-co-custer-self-help | OK |
| crt-co-custer-mediation-not-published | OK |
| crt-co-custer-courthouse-security | OK |
| crt-co-custer-sheriff-service-not-published | OK |
| crt-co-custer-sheriff-writ-not-published | OK |
| crt-co-custer-sc-not-published | OK |

The finding, in one line:
1. **MINOR, closures row (rule and quote):** round 1's general count-back sentence ("if it falls on a legal holiday, a weekend or another closure, keep counting back") doesn't say that for this count Rule 306(a)(2) also makes Columbus Day a legal holiday, though the court is open that day. The returns and small claims rows both say so. A landlord reading only the closures row would serve on the Columbus Day Monday for a Monday return a week later. That is late on every reading: 4 seven-day and 4 fourteen-day dates through 2030, the first a Monday, October 18, 2027 return.

**Did rounds 1 and 2 add an error?** No. All ten edits are in the current text, word for word as proposed, and every date, count and course they state is right. The one gap (finding 1) is an omission in round 1's new general sentence. It doesn't make any of its stated dates wrong.

## What I did

**Quotes.** I used my own script (`python3 -I`, paths as arguments): `/tmp/claude-1000/s/247620952700/scratchpad/custer-r3-check/qc.py`.
- **Normalization:**
  - NFKC; curly quotes and dashes folded; soft hyphens, zero-width characters, BOMs, no-break spaces and form feeds handled; `**` stripped; whitespace collapsed.
  - HTML stripped by regex (scripts and styles first).
  - Each quote split on `[...]`. Each piece tried as is, with a line-break hyphen joined, and with the hyphen kept.
- **Sources (197 files):**
  - every Custer `txt/*.txt` (JDF 4 left out) and every Custer HTML page;
  - pdftotext of Custer's media-17476, 5522, 15590, 16793 and 20385;
  - Chaffee's `cjo-02-02.txt`, `cjo-07-03.txt` and `cls-outreach-2026.txt`;
  - Fremont's `sh-media-16240.txt`;
  - `eagle/txt/e-filing-non-attorneys.txt`;
  - every `rules/lexis/` file, cut at its first "Annotations"/"ANNOTATION" line;
  - C.R.S. 2026 titles 13, 18, 24, 30 and 38, with page headers removed and each ANNOTATION block cut to the next section, part or article heading.
- **Results:**
  - 221/221 pieces found, 0 missing.
  - Inside `rule`, my regex finds 62 single-quoted passages (the drafter's finds 71; the regexes differ on possessives, as round 1 noted). All are in their row's own quote.
- **Annotation cut:** "An actual appearance always cures a" (title 13) and "This section is penal and must be" (title 30) are each in the raw file once and aren't found after the cut.
- **Planted negatives: 50 near misses, all caught**, each with its unaltered positive control found first. My own list (`.../custer-r3-check/neg.txt`):
  - **Court facts:**
    - Monday-Wednesday-Thursday hours; a 12:00-1:00 lunch; Fridays in the September 3, 2024 notice; a transposed fax; "you may email"; a December 31 Custer closure; PO Box 06;
    - Custer payments Monday-Friday; "Cash accepted by mail"; the 11th JD courts closing "at noon" on December 24; e-filing from 2022;
    - transposed Courtroom 1 and CPDV codes; virtual appearance "allowed ... without prior approval"; the livestream "will count".
  - **Self-help:**
    - last-Tuesday Sherlock hours; a transposed Sherlock code; Sherlocks who "can and do provide legal advice";
    - 4:00-5:30 clinic hours; ZIP 81253; a January 21 Westcliffe intake; extension 30443; "Free 30 minutes";
    - Halpin listed for Fremont; Morando as "County Court Magistrate".
  - **Statutes:**
    - a class 2 misdemeanor in 18-12-105.3;
    - "five days" in 13-40-111(1); "excluding Sundays" only in 13-40-112(4);
    - "next succeeding business day" without "full" in 24-11-110;
    - cooking utensils dropped from 38-20-102(3)(a);
    - "video recording" in 13-6-410; "the plaintiff's property" in 13-6-411.5(2);
    - "once per day" and "three hours" in 30-1-104(1)(gg);
    - "is a defense" and "ten total rental units" in 13-40-110(1).
  - **Directives and rules:**
    - "will subject" and "shall be subject to" in 18-05; a 2024 amendment date; "same business day" in 16-05;
    - "Indigenous Peoples' Day" and "when the court is open" in Rule 306(a)(2); forward and backward swapped in 306(a)(1);
    - 35 days in Rule 312(a).
  - **Other pages:**
    - Juneteenth on June 19, 2027; Veterans Day on November 18, 2027;
    - "Chaffee, Custer and Park" in 07-03;
    - "you can E-File" with a fee waiver; "can be started in CCE"; "an email address" in the payment line.
- **Fixed copy:** I applied this report's two edits to a scratch copy (`.../custer-r3-check/fixed.csv`, via `.../custer-r3-check/edits.py`).
  - Each old text occurs once in its row and field and once in the file.
  - Afterwards: 222/222 pieces (the new Columbus Day piece included), 62 passages and 50/50 negatives still pass.
  - Only the two edited fields differ from the staging file.

**Calendar: my own model** (`.../custer-r3-check/cal.py`, `check.py`), written before I opened `custer/calc/`.
- **Holidays:** C.R.S. 24-11-101(1), with a Sunday holiday moved to Monday under (2). Rule 306(a)(2)'s Columbus Day is added for counting only; the court is open that day.
- **Closures:**
  - the Branch's Friday closures for Saturday holidays (June 18, December 24 and December 31, 2027, and the same pattern later);
  - Custer's November 27 and December 24, 2026;
  - on the cautious reading, every Wednesday and Friday.
- **Range:** every open Monday, Tuesday and Thursday from December 7, 2026 through December 31, 2030.
- **Weekdays, all as the rows state:**
  - 2026: December 9 (a Wednesday); December 22, 23, 24, 28 and 31;
  - 2027: January 4, 7, 11, 14, 15, 18 and 25; June 17 and 18; November 11 and 25; December 23, 24, 30 and 31;
  - January 14, 2026 (a Wednesday, the CLS intake).
- **Dated results, all right:**
  - 7 days back from Thursday, December 31, 2026 and 14 days back from Thursday, January 7, 2027: Tuesday, December 22 (the other reading gives Wednesday, December 23).
  - 7 days back from Monday, January 25, 2027: Thursday, January 14 (the other reading gives Friday, January 15).
  - 15 days back from Monday, January 11, 2027: Tuesday, December 22, 2026.
  - A last day from December 23 to 27, 2026 goes back to December 22; one from January 1 to 3, 2027 goes back to Thursday, December 31, 2026.
  - Forward, December 24 and 25 go to Monday, December 28, and January 1 to Monday, January 4.
  - Mailing under 13-40-112(4):
    - after December 22, 2026, by December 23;
    - after December 31, 2026, by January 4, 2027;
    - after June 17, December 23 and December 30, 2027, the next day (June 18, December 24 and December 31).
- **Small claims, 15 days back (cautious reading):**
  - Monday trials: Thursday 18 days before (179, four of them on Columbus Day), or Tuesday 20 days before (8).
  - Tuesday trials: Monday 15 days before (180), or Thursday 19 days before (29).
  - Thursday trials: Tuesday 16 days before (201), or Monday 17 days before (4).
  - I coded the row's three weekday rules, with their exceptions, and compared them with the count-back for every trial in the range: 0 mismatches, and the rule never gives a closed day.
- **Where the weekly closure changes a 7- or 14-day count:** 36 dates each.
  - 4 of each are Columbus Day cases, so 32 of each without them. Round 1 gave "32 seven-day and 36 fourteen-day".
  - No row states these figures, so this is for the log only.
- **Compared with `custer/calc/custer-calendar.out` afterwards:** every dated line and the three small claims tallies agree. The comparison block's Monday "{17: 184, 18: 2, 19: 1}" is the discrepancy round 1 already logged.

**Pages against the rows and contacts.** I read these and checked them against the rows and contacts:
- **County page:**
  - the address and PO Box 60;
  - the hours "except for State Holidays" and the 12:00-12:30 lunch;
  - the September 3, 2024 notice, the "Our hours of operation" line, the Wednesday-or-Friday fax line and the phone-number line (the phone-number line is also on the location page);
  - the November 27 and December 24, 2026 closures;
  - the Highlights (no return day) and the Quick Links (no sheriff);
  - the virtual proceedings section, the general-questions contacts, Collections and "Pay Now", the transcript line and the Important Links.
- **Location page:** the same notice and fax line, and Probation on the 2nd floor.
- **Judges and Staff:**
  - Hunter (all four counties);
  - Swan (Custer and Fremont, 719-269-0100);
  - Halpin (Custer, 719-783-2274);
  - Morando (District Court Magistrate, Chaffee and Custer, 719-539-2561);
  - Pryor;
  - Garner (Fremont and Custer, 719-204-2222);
  - Hale (Chaffee, Custer and Park, extension 30434).
- **Virtual courtrooms:** Courtroom 1 (Swan, Morando, Halpin; 2663 881 9038); CPDV (Robak, Division A; 2664 037 2255); 720-650-7664; the prior-approval sentence and the livestream warning.
- **Collections:** Custer in person Monday, Tuesday, Thursday, 8-5, check, cash, money order, Visa, Master Card or Discover, and phone payment at 719-783-2274.
- **Sherlock sheet (`media-21132.txt`):** last Mondays, 12:30-2:30, July 27 to December 28, 2026; code 920 573 719; the "may give information" and "cannot and do not provide legal advice" lines.
- **Virtual Pro Se Clinic flyer (`media-16793.pdf`):** second Wednesdays, January 14 to December 9; 4:00-5:20; "By Appointment Only"; West Custer Library, 209 Main Street, 81252; (719) 783-9138; "Free attorneys ... for 20 minutes".
- **CLS memo:** Westcliffe, Wednesday, January 14, 9:00-11:00 a.m., Methodist Church Office, 206 S. 6th Street; (719)539-4251. The Custer Self-Help page links the same memo URL the Chaffee unit saved, and media/16240, 16793 and 21132.
- **The December announcement:**
  - all courts closed December 25, 2026 and January 1, 2027;
  - the 11th JD line for December 24 ("Combined Courts will be closed. Probation Offices will be open.");
  - no 11th JD line under December 31.
- **The 2027 holiday list,** with MLK Day on January 18 and the three Friday observances.
- **The order listing (8 pages):**
  - no title concerns remote appearance, civil mediation, civil service or return days;
  - 10-02 is the dependency and neglect plan;
  - 08-02 (Inclement Weather Policy) and 17-02 ("Filing of Original Documents") are listed too. I read Fremont's copy of 17-02: it concerns wills, bonds and promissory notes under C.R.C.P. 121 1-26 and 1-14, not filing by fax, so it doesn't touch the clerk row's fax course.

**Rules above, read whole (rule text only):**
- C.R.C.P. 306(a)(1)-(2), 504(a)-(c), 507, 511(b) and 515(a);
- C.R.S. 13-6-411.5(1)-(3) and 24-11-110;
- 24-11-101(1)-(2) and 13-40-112(4), through the pieces.

The rows state each at the right width:
- Whether a standing weekly closed day is a day "the court is closed" (306(a)(2)) or one "the public office concerned is closed" (24-11-110) is rightly left "for the courts".
- The course is safe under both readings: count those days as closed going back, and never rely on them going forward.
- 13-6-411.5(3) (waiver by defending on the merits) isn't stated. It doesn't need to be: the course files where a defendant lives, which is safe without it.

**Word diffs against the VERIFIED source rows** (`court-rules-CO.csv`):
- The two sheriff rows, mediation and courthouse security differ from Park's only by "Park" → "Custer", the pointers, and (mediation) the listing sentence.
- The remote row differs only by the courtrooms, officers, codes and the disconnection phone.

**Clerk and process notes.** No row sends the landlord to the clerk with questions. The calls offered are:
- 16-05's rescheduling call, after going to the window;
- a disconnection from a remote hearing;
- payment by phone;
- the coordinator, for forms and procedure only.

No process notes are in a `rule` or `quote` field.

## Answers to the drafter's questions (third reading)
1. **Friday read as closed; "for the courts".** Sound, and the right width.
   - The county page lists Friday, November 27, 2026 as a closure, which might suggest Fridays are otherwise open. But that is the Branch's day-after-Thanksgiving closure of the whole building (probation included).
   - The course is safe either way: Wednesdays and Fridays count as closed going back, are never relied on going forward, and mailing goes out the next weekday that isn't a legal holiday.
2. **December 2026 dates.** All right (see the calendar section). The announcement is quoted at the right width.
3. **Small claims counts.** Right, with their exceptions, for every trial date through 2030.
4. **Returns.** Gilpin's clerk-issued-summons course is the right width. The December 31, 2026 and January 25, 2027 examples are right, and round 2's clause order reads correctly.
5. **Fax.** Right: later papers only, on a Wednesday or Friday; keep the confirmation; the court's papers decide when it counts as filed; a new eviction in person.
6. **Self-help.** Right. See the observation below on the Sherlock sheet's last date.

## crt-co-custer-closures: MINOR (finding 1)
Rule 306(a)(2) names Columbus Day, the second Monday in October, as a legal holiday for counting, although the statute no longer does and the Custer court is open that day.
- **What the other rows say:** the returns row says so ("for this count, Rule 306(a)(2)'s Columbus Day"), and so does the small claims row.
- **What the closures row says:** its 306(a) sentence quotes only "the fourth Thursday in November ... Christmas Day, and any other day except Saturday or Sunday when the court is closed". Round 1's general count-back course then says "if it falls on a legal holiday, a weekend or another closure, keep counting back". Read with the row's 24-11-101 pieces, "legal holiday" there leaves Columbus Day out.
- **Example:** a Monday, October 18, 2027 eviction return.
  - Its seventh day before is Monday, October 11, 2027, Columbus Day. The court is open, so a landlord reading only this row would serve that day.
  - Under 306(a)(1)-(2) the last day moves back: on the other reading to Friday, October 8; on the course's reading to Thursday, October 7.
  - Serving on October 11 is late on every reading, and C.R.C.P. 355(b) bars a default for possession until service is complete under 13-40-112.
- **How often:** 4 seven-day returns (October 18, 2027; October 16, 2028; October 15, 2029; October 21, 2030) and 4 fourteen-day appearances (October 25, 2027; October 23, 2028; October 22, 2029; October 28, 2030) through 2030.
- **Why MINOR and not SERIOUS:**
  - The rows that govern each count (returns for the 7- and 14-day counts, small claims for the 15-day count) state the Columbus Day rule correctly and give the right day.
  - The closures row states no wrong date.
  - The gap is an omission in a general sentence, not a wrong instruction.

Replace (rule):
> and if it falls on a legal holiday, a weekend or another closure, keep counting back past every Wednesday and Friday as well

with:
> and if it falls on a legal holiday (for this count Rule 306(a)(2) also names Columbus Day, the second Monday in October, though the court is open that day, crt-co-custer-returns-not-published), a weekend or another closure, keep counting back past every Wednesday and Friday as well (for a Monday, October 18, 2027 eviction return, whose seventh day before is Columbus Day, serve by Thursday, October 7, not Monday, October 11)

Replace (quote):
> [...] the fourth Thursday in November, observed as Thanksgiving Day; the twenty-fifth day of December, observed as Christmas Day

with:
> [...] the second Monday in October, observed as Columbus Day; [...] the fourth Thursday in November, observed as Thanksgiving Day; the twenty-fifth day of December, observed as Christmas Day

Notes on the edit:
- Each old text occurs once in its field and once in the file.
- The new quote piece is verbatim from `rules/lexis/crcp-306.txt` (rule text), and the citation already lists C.R.C.P. 306(a).
- The new rule text adds no single-quoted passage.
- The weekdays were checked with Python: October 7, 2027 is a Thursday; October 11 and 18, 2027 are Mondays.
- The rest of the sentence ("(for a Monday, January 25, 2027 eviction return ...) (the small claims count is in crt-co-custer-sc-not-published), if it falls on any day from Wednesday, December 23 ...") reads on unchanged.

Everything else in the row is right:
- the December 24, 2026 course under 24-11-110 and 16-05 (be present Monday, December 28 at the original time, the window, the optional call to 719-783-2274);
- the forward and backward December dates;
- the 2027 Friday closures "for the courts", with mailing on the Thursday or Friday;
- the 24-11-101(1) appointment exception;
- round 1's January 25, 2027 example and round 2's notes sentence on Tuesday small claims trials.

## crt-co-custer-returns-not-published: OK
- **Round 2's edit:** the clause swap is in place and reads correctly. Both examples now follow "when that day is itself a holiday or closure".
- **Columbus Day:** the row names it for the count, and the 24-11-101(1) list is complete (Cabrini Day on the first Monday in October).
- **Rules:** 303.1(b), 304(b)(2) and (c), 13-40-111(1), 112(1)-(3), 115(1), 355(a)-(b), 312(a) and 110(3.5) are verbatim, and each keeps its exceptions.
- **Course:** the clerk-issued summons, the latest open day in the window, service from the day of issue and the mailing are all right.

## crt-co-custer-sc-not-published: OK
- **Round 1's exceptions:** in place and right for every trial date through 2030 (0 mismatches against my count-back).
- **Notes:** the tallies match my model.
- **Venue:** 13-6-411.5(1)-(2), with the plaintiff's-claim doubt "for the courts" and the cautious course.
- **Rules:** Rule 504(a)-(c), 507, 511(b) and 515(a) as in the VERIFIED statewide rows.
- **Recordings:** 13-6-410 controls over 18-03.
- **Readability:** the counting parenthesis is dense but reads correctly. No edit.

## crt-co-custer-clerk-filing: OK
- **Court facts:** all match the county, location, Judges and Staff and Collections pages.
- **Friday:** the reading is stated in the notes with its basis.
- **Fax course:** cautious; a new eviction stays at the counter.
- **E-filing:** the fee-waiver mesh with 13-40-113.5(1)(b) is "for the courts", with a safe course.
- **07-03:** read from its own text as not reaching Custer.
- **Phone-number line:** the row says the county page "adds" it. The location page has it too, but nothing the row says is wrong.

## crt-co-custer-self-help: OK
- **Round 1's edit:** "free 20-minute virtual sessions with attorneys" is right, and so is offering the clinic only if dates after December 9, 2026 are listed.
- **Facts:** the Sherlock hours, dates and code, the CLS memo facts, the Ask an Attorney flyer facts, and Garner's family-case role are all right.
- **Lori Hale:** naming only her is right.
- *Observation, no edit:* the Sherlock sheet lists dates only through December 28, 2026, while the course says "or join the Sherlock's virtual office hours" without the condition round 1 put on the clinic. The date hasn't passed, and the course leads with calling or emailing Lori Hale, so a landlord who finds no later dates loses nothing. A later refresh could add the same condition.

## crt-co-custer-remote, -mediation-not-published, -courthouse-security, -sheriff-service-not-published, -sheriff-writ-not-published: OK
No round changed these rows.
- **Word diffs:** they match the VERIFIED Park rows apart from the court facts and pointers.
- **Quotes and facts:** every piece is verbatim, and the court facts (courtrooms, codes, officers, phone, listing, 18-05's amended date and sign) match the pages.
- **Rules above:** where a page and a rule above don't mesh, both are quoted and the statute controls (13-40-113.5 in a residential county court eviction; 18-12-105.3 over the 18-05 sign).
- **Open questions:** the sheriff fee, zone and lien questions are "for the courts", with cautious courses.

## Contacts: OK (no edit)
I checked all 7 against the county, location, Judges and Staff, virtual, Collections and Self-Help pages, the Sherlock sheet, the Pro Se flyer, the CLS memo and 07-03. These all match:
- the addresses, PO Box 60, phones (including the officers' and Garner's), fax, emails and extension;
- the hours, lunch, Wednesday and Friday closures, and the December 24 and November 27, 2026 closures;
- the courtrooms and codes; Probation on the 2nd floor;
- the payment details and the Collections Investigator.

Round 1's edit to the Small Claims Division clerk row is in place and matches the small claims row. No contact states a general count-back that would need the Columbus Day qualifier.

## Rows I propose changing
- `crt-co-custer-closures` (rule): 1 edit.
- `crt-co-custer-closures` (quote): 1 edit.

## For the applier
- **This is round 3,** the last allowed. Both edits are mechanical, and each old text occurs once in the file. Claude Code's rule 80 read should cover:
  - C.R.C.P. 306(a)(2) (`rules/lexis/crcp-306.txt`, rule text): "the second Monday in October, observed as Columbus Day";
  - the weekdays of October 7, 11 and 18, 2027.
- **For the log only:** the 7- and 14-day "weekly closure changes the deadline" figures are 36 each with Columbus Day cases and 32 each without (round 1 gave 32 and 36). No row states them.
- **Scratch folder:** another agent in this session was using `scratchpad/r3/` at the same time and overwrote my first checker there (`qc.py`). My earlier files in that folder (`cal.py`, `check.py`, `edits.py`, `fixed.csv`, `neg.txt`, `neg2.txt`, `srcs.txt`) may have overwritten files of the same names that agent had made. I moved my work to `scratchpad/custer-r3-check/` and reran every check there; the results above are from that folder.
