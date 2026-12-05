# Independent check, round 1: Gunnison County Court and its Small Claims Division (plus a targeted fix to crt-co-archuleta-closures)

Staging file: `legal-tracker/research/staging/court-gunnison.csv` (8 rows, all NEEDS_REVIEW): 7 for Gunnison County Court (two statute-only sheriff rows) and 1 for its Small Claims Division. No district rows (the `crt-co-7jd-*` rows are VERIFIED from Montrose and Delta). I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/gunnison/CONTACTS-PROPOSED.csv` and, as Task B, the 2026-12-05 2027 Friday-closures mailing sentence added to the VERIFIED `crt-co-archuleta-closures`. Checked 2026-12-05 from disk only: nothing fetched, no git, no backend tests, nothing edited but this report. I didn't draft the rows. I read every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`), the drafter's "Gunnison: drafting (2026-12-05)" section and the "Park: round 3, rule 80 reads, merge" section's "Targeted fix, same day" paragraph.

**Counts. Task A: 8 checked; OK 6, MINOR 2, SERIOUS 0** (3 row edits; 1 contact edit). **Task B: 1 checked; MINOR 1, SERIOUS 0** (dates, weekdays and the mailing course are right; 1 wording edit so the row states the Judicial Branch page and the statute both ways).

## What I did
- **Quotes** (my own script, `python3 -I`, paths as arguments: `/tmp/claude-1000/s/688424418302/scratchpad/gchk/qc.py`). NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs, no-break spaces and form feeds handled; whitespace collapsed; each quote split on `[...]`; each piece tried as is, with a line-break hyphen joined, and with it kept. Sources: every `gunnison/txt/` file, `eagle/txt/e-filing-non-attorneys.txt`, `grand/txt/holidays.txt`, every `rules/lexis/` file cut at "Annotations", and the 2026 C.R.S. titles 13, 24, 30 and 38 with page headers removed and each ANNOTATION block cut to the next section heading.
  - **Task A: 146 pieces, 0 missing.** The two "victim-survivor" pieces (13-40-110(3.5) in the returns row, 13-40-122(1)(a.5) in the writ row) match only with the line-break hyphen kept, and are right as quoted.
  - **Task B: 15 pieces, 0 missing** (Archuleta county page, holidays page, Rule 306, titles 13 and 24).
  - **Single quotes in `rule`:** every passage the `rule` field puts in single quotes is in the row's own quote (both tasks; none flagged).
  - **Planted negatives: 29, all caught:** Tuesday at 4:30 p.m.; Wednesday returns; 5:00 p.m. clerk hours; a "full-time" County Judge; fax 970-642-8305; collection investigator 970-642-8395; Courtroom B code 2590 278 4142; bridge 720-650-7646; coordinator 970-252-4321; UVLA 970.249.7220; NWCLSP 800.521.6986; 2008-06 assigning county cases to the Chief Judge; Attachment B with B to D; June 18, 2027 labeled Independence Day; December 31, 2027 labeled Christmas; Saturdays dropped from 13-40-112(4); five days in 13-40-111(1); 24-11-110 at "a different time"; 2023-04's answer "before" (not on or before) the return; 2008-04 dated 2009; $45 in (a.5); $300 in (gg); cooking utensils dropped from 38-20-102(3)(a); ten days in Rule 504(a); Columbus Day relabeled Cabrini Day; "forms free of charge"; 200 "W." Virginia Avenue; and two annotation-only pieces (title 13's "An actual appearance always cures a", title 30's "This section is penal and must be"), each present once in the raw file and not found after the cut.
- **Tuesday returns, recomputed independently** (`.../gchk/tue.py`). Every weekday from Monday, December 7, 2026 through December 31, 2030 that isn't a 24-11-101 legal holiday (Sunday rule applied) or a Judicial Branch closure (the 2027 Fridays June 18, December 24 and 31, and the assumed Friday, November 10, 2028 before Saturday, November 11). For each, the latest Tuesday in days 7-14 that isn't a holiday or closure, then the seventh day before counted back under Rule 306(a) past weekends, holidays, closures and Columbus Day (306(a)(2)).
  - **Results:** Tuesday 7 (203), 6 (2), 0 (3), none (1); Wednesday 6 (202), 5 (3), none (4); Thursday 5 (199), 4 (3), none (4); Friday 4 (199), 3 (3), none (4); Monday 1 (180), 0 (3), none (4). **Total 1,017.**
  - **Against the drafter's tally:** every figure matches but Monday's 1-day count (drafter 176, total 1,013). The difference is the four Columbus Days (October 11, 2027; October 9, 2028; October 8, 2029; October 14, 2030). Excluding them as filing days reproduces 176 and 1,013 exactly. The Judicial Branch's closure list doesn't close the courts on Columbus Day, so they are open filing days, and a Monday filing then also leaves 1 day. This is a notes-only fix (below); no landlord-facing count changes.
  - **The 17 "none" dates** are June 21-26, 2028; June 6-11, 2029; and December 12-24, 2029 (weekdays), as the notes say. **The 0-day dates** are Tuesdays June 20, 2028, June 5 and December 11, 2029, and Mondays July 3, 2028, June 18 and December 31, 2029. **The 6-day Tuesdays** are June 27, 2028 and June 12, 2029.
- **Every dated example in the row, recomputed:**
  - Monday, December 7, 2026 filing: return Tuesday, December 15; service by Tuesday, December 8.
  - Tuesday, June 20, 2028: return June 27 (July 4 a holiday); service the same day.
  - June 21-26, 2028: no working Tuesday.
  - Tuesday, June 27, 2028: return July 11; the seventh day before is July 4, so service is due Monday, July 3 (6 days).
  - Wednesday, June 28, Thursday, June 29, Friday, June 30 and Monday, July 3, 2028: return July 11, service July 3 (5, 4, 3 and 0 days).
  - Tuesday, December 11, 2029: return December 18 (December 25 a holiday); service the same day.
  - December 12-24, 2029, Tuesday, December 18 included: no working Tuesday (the windows hold only December 25 and/or January 1, 2030).
  - Wednesday, December 26, 2029: return Tuesday, January 8, 2030; the seventh day before is January 1, so service is due Monday, December 31, 2029.
  - Money case: a Tuesday, July 18, 2028 appearance; the fourteenth day before is July 4, so service is due Monday, July 3.
  - The 2027 mailing dates: Thursdays June 17, December 23 and 30, 2027; Fridays June 18, December 24 and 31, 2027.
  - "No 7- or 14-day count back from a Tuesday lands on a weekend or a Monday": right, so the Monday holidays, Columbus Day and the Friday closures change no count.
- **Statute and rule text read for the counting and mailing:** 24-11-101(1)-(2) (fixed-date holidays; only a Sunday holiday moves, to the Monday; process may be served on a holiday or Sunday); 24-11-110 (filing, appearance or return on a closed day or a Saturday "shall stand continued to the next succeeding full business day ... at the same time and place"); 13-40-112(2), (4) (mail by the next business day; "business days" exclude only Saturdays, Sundays and legal holidays); C.R.C.P. 306(a)(1)-(2) (count backward for a period before an event; 306(a)(2)'s list includes Columbus Day and "any other day except Saturday or Sunday when the court is closed").
- **2026-03 and the pages.** Attachment B pairs Division B with Division C (and C with B), as the row says. The virtual page's Courtroom C link is `D07-LAKE-DIVC` (Judge James R. McDonald, the Hinsdale County room); Attachment A names James McDonald for Division C too. Attachment A names Ashley Burgemeister for Division B, while the Judges and Staff and virtual pages name Jon R. Schumacher (Division B, `D07-GUNN-DIVB`). The row relies on the order only for the division-to-division reassignment, names the judge from the pages, and says the court's papers in the case control. That is right.
- **Listing and orders.** `gunnison/txt/cjo-index.tsv` matches `montrose/txt/cjo-index.tsv` line for line (176 items, ignoring the page column). Every refetched order named in the log is byte-identical to the Montrose copy (12017, 12177, 19113, 12187, 16263, 13523, 14028, 13020, 14035, 14288, 15408, 20982, 11998) or the Delta copy (13638, 13967, 20981). A keyword scan of the listing finds no Gunnison order on civil filing, service, mediation, small claims or closures beyond those the VERIFIED district rows cover. 2020-04 (Gunnison closure, March 2020) and 2020-18 and 2021-03 (CDC moratorium) are spent.
- **Page facts.** These all match the saved county, location, Judges and Staff, virtual, Collections D07 pages and the Pro Bono sheet:
  - 200 E. Virginia Avenue; the second floor; the phone, fax, email and jury email;
  - the hours, "Operating as normal." and the returns lines;
  - "a part-time County Judge"; Fry (Gunnison and Hinsdale); Schumacher (Division B); the empty Magistrate heading;
  - Gastineau (07SRLC@, 970-252-4312, all six counties) and Silverberg;
  - Courtroom B's code and the 720-650-7664 bridge;
  - the prior-approval sentence;
  - the Collections lines: 8-5, the payment types, pay-by-phone 970-642-8300, investigator 970-642-8359, no cash by mail, and the mailing list giving the street address with no P.O. box;
  - the Important Links; no sheriff link.
- **Word diffs** against the VERIFIED source rows:
  - Park sheriff service and writ: only the court names, "7th"/"orders" and the pointers changed (the quote's Quick Links line is Gunnison's own).
  - Delta mediation: the county name and the links line changed.
  - Delta remote: the courtroom, judge, code, phone and the "every judge under the Gunnison heading" note changed.
  - Park small claims: the court facts, 2008-06, the recordings sentence (from the VERIFIED `crt-co-7jd-transcripts-recordings`, 2018-04's "Copies of digital audio recordings shall only be provided for County Court Small Claims Cases for appeal purposes") and the closure example changed.
  
  Nothing else changed.
- **Row ids:** every `crt-`, `co-` and `edu-` id named in a `rule` field exists in `court-rules-CO.csv`, `lease-clauses.csv` or the staging file.
- **Clerk and process notes.** No row sends the landlord to the clerk with questions. The phone numbers are for filing, paying, reconnecting a remote hearing, coordinator help with forms, and the remote-appearance approval the page requires outside residential evictions. No process notes are in a `rule` or `quote` field beyond the established "page read" wording of the VERIFIED Park sheriff rows.

## Answers to the drafter's questions
1. **Returns counts.** Yes:
   - 7/6/5/4/1 days by filing weekday.
   - The 0-day dates and the "no working Tuesday" weeks before July 4, 2028, June 19, 2029 and the December 2029 pair.
   - December 26, 2029 as the first workable day after December 11 (5 days).

   All of these are right. The only slip is the notes' tally: 1,013 leaves out the four Columbus Days, which are open filing days (Monday 1 day: 180; total 1,017). "File on a Tuesday or Wednesday when you can" is the right course and safe under every reading; the court's papers control.

   The 2027 Friday mailing sentence belongs in this row (Gunnison lists no closures, and there's no closures row). But it states as settled that a closed day "doesn't put the mailing off unless it is a legal holiday". The VERIFIED Park and Archuleta rows leave that for the courts, and the Judicial Branch page the row quotes lists those Fridays among "the legal holidays for the 2027 calendar year". So it should quote both ways and give the same-day-or-Friday course (MINOR fix below).
2. **Division B and 2026-03.** Right as drafted. The pages are the source for the judge (they are what the court publishes now). The order is cited only for its division-to-division table, which doesn't depend on the name. The row already says who hears a case is set by the court's papers.
3. **Mailing a money or small claims complaint to 200 E. Virginia Avenue.** Right. The Collections page sends mailed payments "to the courthouse at the mailing address shown below" and lists only the street address for Gunnison (unlike Ouray's P.O. Box 643 and Nucla's Bin A). No other mailing address is published. The VERIFIED Archuleta handling is the same, a new eviction stays at the counter, and "early enough to arrive before any deadline" covers mail time.
4. **Small claims.**
   - **The 2027 Fridays in the 15-day count:** right. They are days "the court is closed" under 306(a)(2), and "the last earlier day that isn't one" also carries a count back past the adjacent weekend (for example, a last day of Friday, December 24, 2027 goes back to Thursday, December 23).
   - **2008-06 assigning small claims to the county judge:** a fair reading. Small claims is a division of the county court, and "County Court cases in every county" isn't limited by case type. The row keeps Rule 511(b)'s magistrate objection.
5. **No district row.** Right. The listing is item for item Montrose's, and every order the district rows rely on is byte-identical. A notes-only pointer in `crt-co-7jd-which-orders-govern` (the drafter's lead) is enough.

## Rows

### crt-co-gunnison-clerk-filing: OK
These all match the pages, 2008-04's text (attorneys in district court CV cases only; paper for parties without attorneys) and the VERIFIED `crt-co-7jd-efiling-paper-fax`:
- the address, floor, phone, fax and email;
- Fry; the hours; "Operating as normal.";
- the forms sentence;
- the Collections details (8-5, payment types, phone pay, "Cash not accepted by mail.", the street address as the only mailing address, investigator 970-642-8359);
- the online payments line;
- the statewide e-filing lines;
- 13-40-112(2) and 113.5(1)(b), (e).

The fee-waiver question is "for the courts" with a safe course. The course uses the clerk's 8:00-4:30 hours rather than the Collections page's 8-5, which is the cautious choice.

### crt-co-gunnison-returns: MINOR (the 2027 mailing sentence settles a question the VERIFIED rows leave to the courts; the notes' tally leaves out Columbus Days)
The facts, the counts, every dated example, the counting sentences, the 24-11-110 course, the money-case course and the statute and rule pieces are right (see above). Two fixes.

1. The mailing parenthetical says flatly that a closed day "doesn't put the mailing off unless it is a legal holiday". But the Judicial Branch page the row quotes calls the three Fridays "the legal holidays for the 2027 calendar year", and the VERIFIED `crt-co-park-closures` and `crt-co-archuleta-closures` leave whether a closed day counts to the courts. The course (mail by the Friday) is already safe under both readings, so this is MINOR. The fix also offers mailing on the filing day itself, as the VERIFIED rows do.

Replace (rule):
> (a day the court is closed doesn't put the mailing off unless it is a legal holiday: the statute's 'business days' exclude only 'Saturdays, Sundays, and legal holidays' (13-40-112(4)), and a holiday that falls on a Saturday isn't moved to the Friday (24-11-101(2) moves only a Sunday holiday), so if you file on Thursday, June 17, December 23 or December 30, 2027, mail by Friday, June 18, December 24 or December 31, 2027, though the Judicial Branch's 2027 holiday closure schedule closes the courts those Fridays)

with:
> (the statute's 'business days' exclude only 'Saturdays, Sundays, and legal holidays' (13-40-112(4)); the Judicial Branch's 2027 holiday closure schedule lists Friday, June 18, December 24 and December 31, 2027 among 'the legal holidays for the 2027 calendar year' and closes the courts those days, but a holiday that falls on a Saturday isn't moved to the Friday under C.R.S. 24-11-101(2), which moves only a Sunday holiday, so whether those Fridays are legal holidays for the mailing is for the courts; if you file on Thursday, June 17, December 23 or December 30, 2027, mail that day or at the latest the next day, Friday, June 18, December 24 or December 31, 2027, without waiting for the court to reopen)

(The old text occurs once in this row's `rule` and once in the file. The new single-quoted passage 'the legal holidays for the 2027 calendar year' is in the row's quote; 24-11-101(2) is already cited.)

2. Notes: the tally says "every weekday the court is open", but it leaves out the four Columbus Days, which the closure list doesn't close.

Replace (notes):
> from Monday, December 7, 2026 through December 31, 2030, 1,013 dates;

with:
> from Monday, December 7, 2026 through December 31, 2030, 1,013 dates, leaving out as filing days the four Columbus Days (second Mondays in October, open days the court counts as legal holidays under Rule 306(a)(2); filed on, each leaves 1 day, so Monday 1 day is 180 and the total 1,017 with them);

### crt-co-gunnison-remote: OK
These match the virtual page: the prior-approval sentence, the livestream warning, Courtroom B's judge and code, the bridge, and the page's every-judge-under-Gunnison listing (only `D07-GUNN-DIVB` names a Gunnison room). Below "Where this doesn't mesh", the row is the VERIFIED Delta text, with the statute controlling in residential county court evictions. The Courtroom A piece in the quote (Zeerip, a Delta room) only supports the "every judge" note; the rule doesn't rely on it. The disconnection call is for reconnecting.

### crt-co-gunnison-self-help: MINOR (the Pro Bono sheet sentence reads as if UVLA were listed for Gunnison and Hinsdale)
The sheet lists "Northwest Colorado Legal Services Project (Gunnison and Hinsdale Counties" and, separately, "Uncompahgre Volunteer Legal Aid" with no county named. The row's "which lists for Gunnison and Hinsdale Counties the Northwest Colorado Legal Services Project (800.521.6968), and Uncompahgre Volunteer Legal Aid (970.249.7202), among others" attaches the counties to both.

Replace (rule):
> which lists for Gunnison and Hinsdale Counties the Northwest Colorado Legal Services Project (800.521.6968), and Uncompahgre Volunteer Legal Aid (970.249.7202), among others.

with:
> which lists the Northwest Colorado Legal Services Project for Gunnison and Hinsdale Counties (800.521.6968) and Uncompahgre Volunteer Legal Aid (970.249.7202, with no county named), among others.

(The old text occurs once in this row's `rule` and once in the file. No single-quoted passage added.) The rest matches: Gastineau, Silverberg, the links, the forms sentence, and the statewide pointers.

### crt-co-gunnison-mediation-not-published: OK
These match: the listing (no civil mediation order; 96-04 only for court-set conferences), the county page's links (the Office of Dispute Resolution, Find a Mediator) and 13-40-110(1)(a), (d), verbatim with the exceptions kept. The row is the VERIFIED Delta wording with the county changed.

### crt-co-gunnison-sheriff-service-not-published: OK
This is the VERIFIED Park row with the court names, "7th JD orders" and the returns pointer changed (word diff). Every piece of 30-1-104, 105.5, 106, 108, 109, 116, 30-10-515, 13-40-112 and C.R.C.P. 304 is verbatim with the annotations cut. No page saved links the sheriff, and no listing title is about civil process. The open questions are "for the courts", each with a cautious course. 2020-04's sheriff phone number stays in notes only; that's right, since it was for emergency protection orders during a 2020 closure.

### crt-co-gunnison-sheriff-writ-not-published: OK
This is the VERIFIED Park row with the court names and the service pointer changed (word diff). 13-40-115(3), 122(1)-(4), (a.5), (2.5), 30-1-104(1)(gg), (1.5), (2), 38-20-102(3)(a) and 38-20-116(1)-(2) are verbatim. The notes rightly attach the 30-day exceptions only to the SSI, SSDI and Colorado Works 30 days.

### crt-co-gunnison-sc-not-published: OK
These are right:
- the court facts (Schumacher, the empty Magistrate heading, 2008-06);
- the recordings sentence (2018-04 through the VERIFIED transcripts row, fitting 13-6-410);
- the venue pieces of 13-6-411.5(1)-(2), with the landlord's own claim "for the courts" and the cautious course;
- 504(a)-(c), 507, 511(b) ("at least seven days before", as the VERIFIED statewide row says) and 515(a);
- the count-back sentence with the 2027 Friday closures (answer 4).

## Task B

### crt-co-archuleta-closures: MINOR (dates, weekdays and course right; state the Judicial Branch page and the statute both ways)
**Right:**
- Thursdays June 17, December 23 and 30, 2027 and Fridays June 18, December 24 and 31, 2027.
- 24-11-101(1)-(2): June 19, December 25, 2027 and January 1, 2028 fall on Saturdays, and only a Sunday holiday moves, so none of the three Fridays is a 24-11-101 legal holiday.
- 13-40-112(2), (4): the next business day after each Thursday is that Friday on the statute's own definition.
- "That day or at the latest the next day" is safe under every reading.
- The quote's pieces are all verbatim (15 of 15), and the earlier sentences (count-back days, the December 23, 2026 mailing and the 24-11-110 step) are unchanged and still right.

**The gap:** the added sentence says "the Judicial Branch's 2027 Friday closures aren't legal holidays either". But the page the row itself quotes introduces them as "the legal holidays for the 2027 calendar year". So the row states the statute's reading only and doesn't give the practice it quotes. The sentence before it leaves the same kind of question (December 24, 2026) "for the courts". The course doesn't change, so this is MINOR.

Replace (rule):
> the Judicial Branch's 2027 Friday closures aren't legal holidays either (a holiday that falls on a Saturday doesn't move under C.R.S. 24-11-101), so

with:
> the Judicial Branch's 2027 Friday closures are listed among 'the legal holidays for the 2027 calendar year', but a holiday that falls on a Saturday doesn't move under C.R.S. 24-11-101 (only a Sunday holiday moves, to the Monday), so whether those Fridays are legal holidays there is for the courts too; so

(The old text occurs once in this row's `rule` and once in the file; `crt-co-park-closures` words it "the 2027 Friday closures aren't legal holidays either", so the applier should edit by row. The new single-quoted passage is in the row's quote. If applied, the notes' "independent check of this addition pending." can become this check's result.)

**Lead (not a row in this unit):** the VERIFIED `crt-co-park-closures` has the same flat sentence ("the 2027 Friday closures aren't legal holidays either (a holiday that falls on a Saturday doesn't move under C.R.S. 24-11-101), so"). The same targeted fix would fit it.

## Contacts
I checked all 6 against the county, location, Judges and Staff, virtual and Collections pages, the Pro Bono sheet and 2008-04, 2008-05 and 97-2 (through `crt-co-7jd-efiling-paper-fax`). These match:
- the address, floor, phone, fax and emails;
- the hours; the Collections details;
- Fry; Schumacher; Courtroom B's code and the bridge;
- Gastineau; Silverberg;
- the district's Rule 120 Monday 8:00 a.m. line;
- the mailing route (street address only).

The clerk row's "(filing on a Tuesday or Wednesday usually leaves 6-7 days to serve; a Monday filing leaves 1, and less time or none in the weeks before a Tuesday holiday, crt-co-gunnison-returns)" is right. One edit, matching the self-help row:

Replace (notes, Gunnison County Court self_help row):
> listing, for Gunnison and Hinsdale Counties, the Northwest Colorado Legal Services Project (800.521.6968), and Uncompahgre Volunteer Legal Aid (970.249.7202)

with:
> listing the Northwest Colorado Legal Services Project for Gunnison and Hinsdale Counties (800.521.6968) and Uncompahgre Volunteer Legal Aid (970.249.7202, with no county named)
