# Independent check, round 1: Custer County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-custer.csv` (10 rows, all NEEDS_REVIEW):
- 9 rows for Custer County Court (two of them statute-only sheriff rows);
- 1 row for its Small Claims Division.

There are no district rows: the `crt-co-11jd-*` rows are VERIFIED from the Fremont unit. I also checked the 7 proposed contacts in `~/court-corpus-build/CO/courts/custer/CONTACTS-PROPOSED.csv`.

I checked on 2026-12-08 from disk only. I fetched nothing, ran no backend tests, didn't use git, and edited nothing but this report. I didn't draft the rows. I read:
- every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`);
- the drafter's "Custer: drafting (2026-12-08)" section in `decision-log-CO.md`;
- the Park and Costilla round 1 reports.

I built my own calendar model before opening `custer/calc/`, and I didn't read `custer-calendar.py`.

**Counts: 10 checked. OK 6, SERIOUS 2 (3 rows), MINOR 1 (1 row). Not a clean round.** That makes 7 staging edits in 4 rows, plus 1 contact edit.

| Row | Result |
|---|---|
| crt-co-custer-clerk-filing | OK |
| crt-co-custer-closures | SERIOUS (finding 2) |
| crt-co-custer-returns-not-published | SERIOUS (finding 2) |
| crt-co-custer-remote | OK |
| crt-co-custer-self-help | MINOR (finding 3) |
| crt-co-custer-mediation-not-published | OK |
| crt-co-custer-courthouse-security | OK |
| crt-co-custer-sheriff-service-not-published | OK |
| crt-co-custer-sheriff-writ-not-published | OK |
| crt-co-custer-sc-not-published | SERIOUS (finding 1) |

The findings, in one line each:
1. **SERIOUS, small claims row:** the row states the Monday- and Thursday-trial service days without their holiday exceptions. For a Monday, January 11, 2027 trial, "the Thursday 18 days before" is Thursday, December 24, 2026. The court is closed that day, so service then would be late under every reading. It also contradicts the closures row (Tuesday, December 22).
2. **SERIOUS, returns and closures rows:** "this matters only for a return set on another day" is wrong. The weekly closure also moves the deadline for a Monday, Tuesday or Thursday return whose seventh (or fourteenth) day before is a holiday or closure. That happens on 32 seven-day and 36 fourteen-day dates from December 7, 2026 through 2030; for example, a Monday, January 25, 2027 return has a Thursday, January 14 deadline, not Friday, January 15. The closures row's course also doesn't cover a count-back that lands on a holiday.
3. **MINOR, self-help row:** the Virtual Pro Se Clinic flyer says "Free attorneys", not volunteer ones. The course also sends landlords to a clinic whose last listed date is December 9, 2026.

## What I did

**Quotes.** I used my own script (`python3 -I`, paths as arguments): `/tmp/claude-1000/s/247620952700/scratchpad/cu/qc.py`.
- **Normalization:**
  - NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs, no-break spaces and form feeds handled; whitespace collapsed.
  - HTML stripped by regex (scripts and styles first).
  - Each quote split on `[...]`, and each piece tried three ways: as is, with a line-break hyphen joined, and with that hyphen kept.
- **Sources (197 files):**
  - every `custer/txt/*.txt` (JDF 4 left out) and every Custer HTML file;
  - pdftotext copies of Custer's media-17476, 5522, 15590, 16793 and 20385;
  - the Chaffee 02-02, 07-03 and CLS memo PDFs, and Fremont's `sh-media-16240.pdf`;
  - `eagle/txt/e-filing-non-attorneys.txt`;
  - every `rules/lexis/` file, cut at its first "Annotations"/"ANNOTATION" line;
  - C.R.S. 2026 titles 13, 18, 24, 30 and 38 (`~/local-corpus-build/CO/_state/statutes/`), with page headers removed and every ANNOTATION block cut to the next section heading.
- **Result: 221/221 pieces found, 0 missing.**
- **Pieces matched to the source each row cites:**
  - 02-02 → `chaffee-cjo-02-02`;
  - 16-05 → `media-5522`;
  - the Westcliffe intake → the CLS memo;
  - "Free 15 minutes", "Landlord/Tenant Issues" and the coordinators' emails → `fremont-16240`;
  - 07-03's paper-filing sentence → `chaffee-cjo-07-03`;
  - "December 28th, 2026" → `media-21132`;
  - the 11th JD closure line → the announcement.
- **Inside `rule`:** my regex found 62 single-quoted passages (the drafter counted 71; the regexes differ on possessives). All 62 are in their row's own quote.
- **Planted negatives: 42, all caught.** My own list (`.../cu/neg.txt`), not the drafter's:
  - Monday-Tuesday-Friday hours; a Friday closure in the 2024 notice; "email the forms"; a transposed fax; a 12:00-1:00 lunch; a November 26 closure; the 11th JD "will close at noon";
  - a transposed Courtroom 1 code; last-Tuesday Sherlock hours; a transposed Sherlock code; 4:00-5:30 clinic hours; ZIP 81253; a January 21 Westcliffe intake; extension 30443;
  - "may charge" in 113.5(1)(e); "not more than ten days" in 13-40-111(1); Saturdays-only in 13-40-112(4); "Indigenous Peoples' Day" in Rule 306; "next succeeding business day" in 24-11-110;
  - a class 2 misdemeanor; $45 service; a 30-day writ; ten days in Rule 504(a); five days in 504(b); Courtroom 2; Morando for Fremont; Custer payments Monday-Friday; Apple Pay with the Custer phone;
  - Juneteenth on June 19, 2027; "for the same date" and "the second day" in 16-05; a "December 16" clinic date; "Sherlocks may give legal advice"; "Free 30 minutes"; e-filing from 2022; 10-02 as a mediation plan; "shall be subject to" screening in 18-05; seven days in 13-40-122(1)(b); cooking utensils dropped from 38-20-102(3)(a); the 11th JD on the December 31 list;
  - two annotation-only pieces (title 13's "An actual appearance always cures a", title 30's "This section is penal and must be"), each present once in the raw title and not found after the cut.
- **Fixed copy:** I applied this report's staging edits to a scratch copy (`.../cu/fixed.csv`, via `.../cu/edits.py`). Every old text occurs exactly once in its row and field and once in the file, and all 221 pieces are still found.

**Calendar, my own model** (`.../cu/cal.py`), written before I opened `custer/calc/`:
- **Holidays:** 24-11-101(1)-(2), with a Sunday holiday moving to Monday; Columbus Day added for Rule 306(a)(2) counting only.
- **Closures:** Custer's November 27 and December 24, 2026; the 2027 Friday closures; and, on the cautious reading, every Wednesday and Friday.
- **Range:** every open Monday, Tuesday and Thursday from December 7, 2026 through December 31, 2030.
- **Small claims (15 days back):**
  - Monday trials: Thursday 18 days before (175), or Tuesday 20 days before (8). The drafter's 179 counts the four Columbus Day Mondays, when the court is open, so the two agree.
  - Tuesday trials: Monday 15 days before (180), or Thursday 19 days before (29).
  - Thursday trials: Tuesday 16 days before (201), or Monday 17 days before (4).
  - **This matches `custer-calendar.out`.**
- **The eight 20-day Mondays:**
  - December 14, 2026 and January 11, 2027;
  - November 29 and December 13, 2027;
  - December 11, 2028; December 10, 2029;
  - July 22 and December 16, 2030.
- **The four 17-day Thursdays:** July 20, 2028; July 5, 2029; January 10 and 17, 2030.
- **7- and 14-day count-backs, cautious reading against the other:** the weekly closure changes the deadline for 32 Monday, Tuesday or Thursday returns (7 days) and 36 appearances (14 days). Examples:
  - Monday, January 25, 2027: Thursday, January 14, not Friday, January 15 (the 7th day before is MLK Day);
  - Monday, February 22, 2027 (Presidents' Day);
  - Thursday, November 18, 2027 (Veterans Day);
  - Monday, February 1, 2027 (14 days).
- **Dated checks, all right:**
  - the weekdays of December 22, 23, 24, 28 and 31, 2026; January 4 and 7, 2027; June 17, December 23 and December 30, 2027;
  - 7 days back from December 31 and 14 days back from January 7: both Tuesday, December 22;
  - a last day from December 23 to 27 goes back to December 22; from January 1 to 3, back to December 31;
  - forward, December 24 and 25 go to December 28, and January 1 to January 4;
  - mailing after a December 22 filing is due December 23, and after a December 31 filing, January 4.
- **Log only, no row edit:** the "without weekly closure" comparison in `custer-calendar.out` (Monday 18:2, 19:1) differs from mine (18:1, 19:2: December 14, 2026 and January 11, 2027 are 19 days, January 10, 2028 is 18). No row states those figures. The row's own sentence ("the Friday 17 days before", "the Wednesday 15 days before") holds in general.

**Pages against the rows and contacts.** I read these and checked them against the rows and contacts:
- **County and location pages:**
  - the address, PO Box 60, the phone, fax and email;
  - the hours, "except for State Holidays", the 12:00-12:30 lunch;
  - the September 3, 2024 notice, the Wednesday-or-Friday fax line and the phone-number line (on both pages);
  - the November 27 and December 24, 2026 closures, the Highlights (no return day), the Quick Links (no sheriff), "Pay Now", and Probation on the second floor.
- **Judges and Staff:** Hunter, Swan (Custer and Fremont), Halpin, Morando (Chaffee and Custer), Pryor, Garner (Fremont and Custer), and Hale (Chaffee, Custer and Park, extension 30434).
- **Virtual courtrooms:** Courtroom 1 for all three officers (2663 881 9038), CPDV for Robak (2664 037 2255), 720-650-7664, the prior-approval sentence and the livestream warning.
- **Collections:** Custer payments Monday, Tuesday and Thursday, 8-5, no Apple Pay; 719-783-2274; "Cash not accepted by mail."; the Collections Investigator.
- **Self-Help:** the link titles, and that the "Free Legal Clinics" link is media/16793.
- **The Sherlock sheet:** the last Monday of the month, 12:30-2:30, July 27 to December 28, 2026, code 920 573 719.
- **The Pro Se flyer:** second Wednesdays, January 14 to December 9, 4:00-5:20, West Custer Library, 209 Main Street, 81252, (719) 783-9138, "By Appointment Only", "Free attorneys ... for 20 minutes".
- **The CLS memo:** one Westcliffe date, January 14, Methodist Church Office, 206 S. 6th Street; (719)539-4251.
- **The Ask an Attorney flyer:** "Volunteer Attorneys", phone or zoom, the three coordinators' emails, "OR contact the Sherlock at your courthouse".
- **The December announcement:**
  - for December 24, the 11th JD's "Combined Courts will be closed. Probation Offices will be open.";
  - the December 31 list has no 11th JD entry;
  - all courts are closed December 25 and January 1.
- **The 2027 holiday list.**
- **The order listing (8 pages):**
  - 07-03, 02-02, 16-05, 18-05, 19-01 and 20-11 are tagged for all four counties;
  - no title is about remote appearances, civil mediation, civil service of process or return days;
  - 10-02 is a dependency and neglect plan.

**Word diffs against the VERIFIED source rows.** Beyond the court facts, pointers and the new Custer sentences named in the notes, nothing changed:
- Park's sheriff service, sheriff writ, mediation and courthouse security rows: only "Park" → "Custer" and the pointers (mediation also changes the listing sentence).
- Park's remote row: only the courtrooms, officers, codes and phone.
- Park's small claims row: the court facts, the filing place and the closure sentence.
- Gilpin's returns row: the court facts, the course's reason and the closures clause.

**Rules above:**
- **Fax filing:** no county court rule on disk provides for it. C.R.C.P. 305(b)(2)(D) makes a fax number in the pleadings only consent to service by fax. So "no statewide rule on filing by fax in county court was read" is accurate, and the course doesn't rely on fax for a new case.
- **Mailing and closures:** 13-40-112(2), (4), 24-11-101, 24-11-110 and Rule 306(a) read as quoted.

**Clerk and process notes.** No row sends the landlord to the clerk with questions. The contacts given are for filing, paying, reconnecting, 16-05's rescheduling call (as an addition to being present) and the coordinator. No process notes are in a `rule` or `quote` field.

## Answers to the drafter's questions
1. **Friday as closed; "for the courts".**
   - **Friday:** sound. Both pages give the hours as Monday, Tuesday and Thursday only, the fax line pairs Friday with Wednesday, and the Collections page takes Custer payments on Monday, Tuesday and Thursday only.
   - **"For the courts":** the right width. Rule 306(a)(2)'s "any other day ... when the court is closed" and 24-11-110's "the public office concerned is closed" could each be read to reach a standing weekly closure, and no source settles it.
   - **The course** (closed going back, never relied on going forward) is safe under both readings. Its count-back statements need finding 2's fix to follow that reading every time.
2. **December 2026 dates.** All right:
   - the count-back to December 22; forward to December 28 and January 4;
   - the December 22 filing mailed by December 23; the December 31 filing by January 4.
   
   The announcement is quoted at the right width: the 11th JD line, the "closed all day, unless otherwise noted" lead-in, and the December 31 list showing no 11th JD entry.
3. **Small claims counts.** Right, and it's right to give them as the safer reading. The row text drops the Monday and Thursday exceptions, though (finding 1).
4. **Returns.** Gilpin's clerk-issued-summons course is the right width for a court with no published return day that sits three days a week. The December 31, 2026 example is right. The "matters only for a return set on another day" sentence is wrong (finding 2).
5. **Fax.** Right: later papers only, on a Wednesday or Friday, with the confirmation kept and the court's papers followed on when it counts as filed; a new eviction in person. Nothing published or read says when a faxed paper counts as filed.
6. **Self-help.** The Sherlock hours, Webex code and dates, the CLS Westcliffe date and the Ask an Attorney facts are right, and naming only Lori Hale for Custer is right:
   - Garner is the family-case facilitator;
   - Danica Turner and Cheryl Easter appear only as sign-up emails on the shared flyer.
   
   Two small fixes are in finding 3.

## crt-co-custer-sc-not-published: SERIOUS (finding 1)
The counts are right, but the course states the Monday- and Thursday-trial days with no exception, while the Tuesday one has its exception.

- **The imminent case:** for a Monday, January 11, 2027 trial, the fifteenth day before is Sunday, December 27. Counting back gives:
  - on the reading that the weekly closure doesn't count, Wednesday, December 23;
  - on the cautious reading, Tuesday, December 22, past December 26, 25 and 24 and the Wednesday.
  
  The row's "the Thursday 18 days before" gives Thursday, December 24, a day the court is closed. Service then is late under every reading. It also contradicts `crt-co-custer-closures`, which says a last day from December 23 to 27 goes back to December 22.
- **Other affected dates:** in all, 8 Monday trials and 4 Thursday trials through 2030 need the earlier day (listed under "What I did").

Replace (rule):
> so for a trial on a Monday, whose fifteenth day before is a Sunday, serve by the Thursday 18 days before, for a trial on a Thursday, whose fifteenth day before is a Wednesday, by the Tuesday 16 days before, and for a trial on a Tuesday, by the Monday 15 days before, or by the Thursday 19 days before when that Monday is a holiday or Columbus Day)

with:
> so for a trial on a Monday, whose fifteenth day before is a Sunday, serve by the Thursday 18 days before, or by the Tuesday 20 days before when that Thursday is a holiday or closure (for a trial on Monday, January 11, 2027, by Tuesday, December 22, 2026, since Thursday, December 24 is closed); for a trial on a Thursday, whose fifteenth day before is a Wednesday, by the Tuesday 16 days before, or by the Monday 17 days before when that Tuesday is a holiday; and for a trial on a Tuesday, by the Monday 15 days before, or by the Thursday 19 days before when that Monday is a holiday or Columbus Day)

Replace (notes):
> a Monday trial, the Thursday 18 days before (179 trials) or 20 days before (8, when that Thursday is a holiday or closure); a Tuesday trial, the Monday 15 days before (180) or the Thursday 19 days before (29, when that Monday is a holiday or Columbus Day); a Thursday trial, the Tuesday 16 days before (201) or 17 days before (4).

with:
> a Monday trial, the Thursday 18 days before (179 trials, four of them on Columbus Day, when the court is open) or the Tuesday 20 days before (8, when that Thursday is a holiday or closure); a Tuesday trial, the Monday 15 days before (180) or the Thursday 19 days before (29, when that Monday is a holiday or Columbus Day); a Thursday trial, the Tuesday 16 days before (201) or the Monday 17 days before (4, when that Tuesday is a holiday).

(Each old text occurs once in its field and once in the file. Neither new text adds a single-quoted passage.)

Everything else in the row is right: the venue pieces, Rule 511(b) "at least seven days" as in the VERIFIED statewide row, 18-03 against 13-6-410 with the statute controlling, the magistrate wording, and the Westcliffe filing days and PO Box 60.

## crt-co-custer-returns-not-published and crt-co-custer-closures: SERIOUS (finding 2)
**What's wrong.** The returns row says that because a Monday, Tuesday or Thursday return's seventh day before falls on the same weekday, the weekly closure "matters only for a return set on another day". The closures row's notes say the same for eviction and money counts. That's wrong whenever the seventh (or fourteenth) day before is itself a holiday or closure: the count then passes a Friday (from a Monday) or a Wednesday (from a Thursday), and the cautious reading moves it back a day further.
- Monday, January 25, 2027 return: the seventh day before is MLK Day, January 18. Service is due by Thursday, January 14 on the course's reading; the other reading gives Friday, January 15.
- In all, 32 seven-day and 36 fourteen-day dates through 2030 (my model).

**The risk.** The rows' operative words ("treat every Wednesday and Friday as closed too") give the right day if followed. But the "matters only" sentence tells a landlord with a Monday return that the closure is irrelevant, so they'd serve on the Friday the course treats as closed. The closures row's course, for its part, covers a count-back landing on a Wednesday or Friday and the December ranges, but not one landing on a holiday.

Replace (crt-co-custer-returns-not-published, rule):
> for a return on a Monday, Tuesday or Thursday the seventh day before falls on the same weekday, so this matters only for a return set on another day, and for a Thursday, December 31, 2026 return

with:
> for a return on a Monday, Tuesday or Thursday the seventh day before falls on the same weekday, so this matters when that day is itself a holiday or closure, and for a return set on another day: for a Monday, January 25, 2027 return the seventh day before is Martin Luther King Jr. Day, January 18, so service is due by Thursday, January 14, not Friday, January 15, and for a Thursday, December 31, 2026 return

Replace (crt-co-custer-closures, rule):
> if its last day falls on a Wednesday or Friday, finish by the Tuesday or Thursday before, or by the open day before that when that Tuesday or Thursday is a holiday or closure (the small claims count is in crt-co-custer-sc-not-published),

with:
> if its last day falls on a Wednesday or Friday, finish by the Tuesday or Thursday before, or by the open day before that when that Tuesday or Thursday is a holiday or closure, and if it falls on a legal holiday, a weekend or another closure, keep counting back past every Wednesday and Friday as well (for a Monday, January 25, 2027 eviction return, whose seventh day before is Martin Luther King Jr. Day, serve by Thursday, January 14, not Friday, January 15) (the small claims count is in crt-co-custer-sc-not-published),

Replace (crt-co-custer-closures, notes):
> so the weekly closure changes an eviction or money count only for a return or appearance set on another weekday;

with:
> so the weekly closure changes an eviction or money count when that day is a holiday or closure (the count then passes a Friday or a Wednesday) or for a return or appearance set on another weekday;

(Each old text occurs once in its field and once in the file. No new single-quoted passage. The log's judgment call says the same thing as the notes. That's for the applier's log entry, not a row.)

**Everything else in these rows is right:**
- the December 24 course under 24-11-110 (be present on Monday, December 28 at the original time, plus 16-05's call to 719-783-2274);
- the mailing course under 13-40-112(4) (the next weekday that isn't a legal holiday, without waiting for the clerk's office);
- the 2027 Friday closures "for the courts", with same-day-or-next-day mailing;
- the 24-11-101(1) appointment exception kept;
- Gilpin's clerk-issued-summons course;
- the Highlights comparison with Chaffee and Park.

## crt-co-custer-self-help: MINOR (finding 3)
Two fixes.

**"Volunteer attorneys."** The Virtual Pro Se Clinic flyer says "Free attorneys will meet with you virtually for 20 minutes". "Volunteer" is the Ask an Attorney flyer's word, not this one's.

Replace (rule):
> 20-minute virtual sessions with volunteer attorneys,

with:
> free 20-minute virtual sessions with attorneys,

**The clinic's last date.** The course sends the landlord to the clinic, but its last listed date is December 9, 2026, and no 2027 schedule is linked.

Replace (rule):
> or book a Virtual Pro Se Clinic appointment through the West Custer Library;

with:
> or, if the West Custer Library lists clinic dates after December 9, 2026 (the flyer's last), book a Virtual Pro Se Clinic appointment there;

(Each old text occurs once in the row and once in the file. The new text adds no single-quoted passage.)

## crt-co-custer-clerk-filing: OK
These all match the county, location, Judges and Staff and Collections pages:
- the address, PO Box 60, phone, fax, email, Jamie Pryor;
- the hours and lunch closing, and the 2024 notice and fax line (on both pages);
- the phone-number line;
- the closures;
- the "general questions" line;
- the payment details and the Collections Investigator.

**Rules above:** the e-filing, 07-03 and 13-40-113.5 pieces are verbatim. The fee-waiver question is "for the courts", with a safe course. 07-03's Custer tag is correctly read as not reaching Custer (its text names Chaffee and Park).

**Judgment calls:** the Friday reading is stated in the notes at the right width. The fax course is cautious, and a new eviction stays at the counter.

## crt-co-custer-remote: OK
The pieces from the virtual page and the county page are verbatim, and the shared Courtroom 1 code is stated with "which judicial officer hears a case is set by the court's papers".

Below "Where these don't mesh", the row is Park's VERIFIED text, with the statute controlling in residential county court evictions. "Fremont's" Judge Robak is the VERIFIED Park wording. The disconnection call is for reconnecting.

## crt-co-custer-mediation-not-published: OK
- Custer's listing is Park's plus 10-02 (dependency and neglect), with no civil mediation order.
- The Self-Help page and Important Links have only Find a Mediator.
- The 13-40-110(1)(a), (d) text is the VERIFIED wording.

## crt-co-custer-courthouse-security: OK
- 18-05's pieces are verbatim, including the sign in capitals and the amended date.
- 02-02's scope is read from its own text (the Chaffee facility and sheriff), not its listing tag.
- 18-12-105.3 and 114.5 are verbatim, and the statute controls where the sign doesn't fit.
- Lead, not a finding: 20-11 ("Prohibited Conduct Inside Court Facilities", 2020, tagged for all four counties) was read by title only in the Fremont unit (`crt-co-11jd-which-orders-govern`, "security ... matters"). The VERIFIED Park row is the same. A district-level read may be worth it, alongside the 18-02 lead.

## crt-co-custer-sheriff-service-not-published and crt-co-custer-sheriff-writ-not-published: OK
These are the VERIFIED Park rows, with only the county names and pointers changed (word diff). The Quick Links piece shows no sheriff link, and the open questions are "for the courts" with cautious courses.

## Contacts
I checked all 7 against the county, location, Judges and Staff, virtual, Collections and Self-Help pages, the Sherlock sheet, the flyers, the memo and 07-03. These all match:
- the addresses, box, phones, fax, email and extension;
- the hours, lunch and closures;
- the courtrooms and codes, the officers' counties and phones;
- the payment details.

The contacts' "closed ... Fridays (county and location pages)" rests on the hours those pages give, as the clerk row explains. That's acceptable.

One edit, matching finding 1:

Replace (notes, "Custer County Court, Small Claims Division" clerk row):
> the 15-day service count reaches the Thursday 18 days before a Monday trial and the Tuesday 16 days before a Thursday trial (crt-co-custer-sc-not-published)

with:
> the 15-day service count reaches the Thursday 18 days before a Monday trial (the Tuesday 20 days before when that Thursday is a holiday or closure, as for a January 11, 2027 trial) and the Tuesday 16 days before a Thursday trial (the Monday 17 days before when that Tuesday is a holiday) (crt-co-custer-sc-not-published)

(The old text occurs once in the file.)
