# Independent check, round 3 (final): Huerfano County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-huerfano.csv` (8 rows, all NEEDS_REVIEW): 7 rows for Huerfano County Court (two of them statute-only sheriff rows) and 1 for its Small Claims Division. I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/huerfano/CONTACTS-PROPOSED.csv`. I checked on 2026-12-05 from disk only, after both rounds' edits were applied. I didn't draft the rows or do rounds 1 or 2. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I read every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`), `check-huerfano-2026-12-05-r1.md`, `-r2.md` and the decision log's three Huerfano sections.

**Counts: 8 checked. OK 7, MINOR 1, SERIOUS 0** (1 staging edit, in `crt-co-huerfano-returns` `rule`; 0 contact edits).

**Did rounds 1 and 2 add an error?** No. Every round 1 and round 2 edit is in the current text and right:
- **Return date set at filing:** "for a landlord without an attorney the return date is set on the summons when the clerk issues it (C.R.C.P. 303.1(b))". 13-40-111(1) has "the clerk of the court or the attorney for the plaintiff" issue the summons "Upon filing the complaint", with the return 7 to 14 days after it issues. 303.1(b) (read whole, rule text only) says "All process shall be issued by the clerk except as otherwise provided by these rules" and that a represented plaintiff's summons "must be signed and issued by the attorney". So the clerk issues it for a landlord without an attorney. The course (have it issued at the counter, use the summons as issued) asks the clerk nothing.
- **The alias summons step:** the clerk issues it at the counter (303.1(b)); service at least 7 days before the new date, counted back; mailing "by the next business day after it issues". 13-40-112(2) (read whole) ties the mailing deadline to "the day on which the plaintiff files the complaint" and names "a copy of the alias summons" without its own deadline, so "doesn't say when an alias summons issued later must be mailed, so mail it at once" states the gap and gives the safe course. 13-40-115(1) allows "alias and pluries summonses until personal service upon the defendant is had" after posting-only service. The sheriff-service row cites it with 13-40-112(2), and the returns row doesn't need it.
- **The Columbus Day filing course:** I checked by brute force. Every open issue day and every open return 7-14 days out, December 7, 2026 through December 31, 2030. A summons with no day left to serve happens only on the four Columbus Days with a return 7 days out: October 11, 2027; October 9, 2028; October 8, 2029; October 14, 2030. "File a new eviction on a day other than Columbus Day" avoids every such case.
  - I read "the second Monday in October, when the courts are open" for a flipped meaning. Read either way (as describing Columbus Day, or as "on a day … when the courts are open"), it is true and safe.
- **The self-help links:** the Highlights parenthetical matches the page (the same two pages).
- **The clerk contact's hours:** "eviction return dates set by the Clerk's Office on the summons when it issues at filing (crt-co-huerfano-returns)". It is applied, and it no longer offers the phone line as a route.

I read each changed sentence for a meaning flipped by placement ("may"/"may not", "unless", "only", "except"). None is flipped.

## What I did

- **Quotes.** My own script (`python3 -I`, paths as arguments: `/tmp/claude-1000/s/688424418302/scratchpad/hu3/qc.py`).
  - **Normalization:** NFKC; curly quotes and dashes folded; soft hyphens, zero-width characters, BOMs, no-break spaces and form feeds handled; `**` stripped; whitespace collapsed. Each quote was split on `[...]`, and each piece was tried as is, with a line-break hyphen joined, and with it kept.
  - **Sources:**
    - the Huerfano `txt/` pages (the two search pages left out);
    - `eagle/txt/e-filing-non-attorneys.txt`, `grand/txt/holidays.txt` and `las-animas/txt/cjo-18-06.transcript.txt`;
    - every `rules/lexis/crcp-*` and `small-claims-*` file, cut at "Annotations";
    - C.R.S. 2026 titles 13, 24, 30 and 38, with page headers removed and each ANNOTATION block cut to the next section, part or article heading.
  - **Results: all 145 pieces found, 0 missing.** The two "victim-survivor" pieces (13-40-110(3.5) in the returns row and 13-40-122(1)(a.5) in the writ row) match only with the line-break hyphen kept. They are right as quoted.
  - **Inside `rule`:** every single-quoted passage is in its row's own quote: 43 passages, possessives skipped, machine-checked.
  - **With my edit applied to a scratch copy:**
    - the old text occurs once in the field and once in the file;
    - all 145 pieces are still found, and the 43 passages still pass;
    - the new text adds no single-quoted passage.
- **Planted negatives: 24 near misses, all caught**, each with its unaltered positive control found first:
  - "second business day" in 13-40-112(2); process issued "by the attorney" in 303.1(b); 13-40-115(1) "until service" without "personal";
  - Cabrini day as the second Monday in October; Columbus Day as the first; 24-11-110 without "full"; 24-11-101(2) moving a Saturday holiday to "the Friday before";
  - Juneteenth observed on Monday, June 21, 2027; Veterans Day on Friday, November 12, 2027;
  - 9:00 a.m. returns; "Option 3"; fax 719-738-5771; telephone payment 719-793-7198; coordinator 719-497-8255; Courtroom A code 928 356 885;
  - 60 days and 7 days in Rule 312(a); Saturdays dropped from 13-40-112(4); 306(a)(1) with forward and backward swapped; five days in 13-40-111(1); ten days in Rule 504(a);
  - "does accept fax or emailed filings";
  - an annotation-only piece ("An actual appearance always cures a"). It is present once in the raw title 13 file and not found after the cut.
- **Thursday 10:00 a.m. money case, recomputed** (`.../hu3/cnt.py`).
  - **Method:** every weekday the court is open from December 7, 2026 through December 31, 2030.
    - **Holidays:** 24-11-101(1) with (2)'s Sunday rule.
    - **Closures:** a Friday closure before each Saturday holiday. The code finds exactly June 18, December 24 and December 31, 2027 (the Judicial Branch list) and November 10, 2028 (assumed).
    - **Rule 306(a)(2) count-back:** Columbus Day is a holiday for the count-back but an open filing day.
    - **The appearance:** the latest open Thursday 63 days or less out whose fourteenth day before, counted back, is on or after the issue day.
  - **Results: 1,017 dates.** Thursday 49 (195), 48 (5), 42 (6); Friday 48 (195), 47 (5), 41 (6); Monday 45 (176), 44 (5), 38 (6); Tuesday 44 (198), 43 (5), 37 (6); Wednesday 43 (198), 42 (5), 36 (6). This matches the notes exactly.
    - **Week-less dates:** September 2027-2030, October 1-2, 2030 and May 2-8, 2030.
    - **Day-less dates:** October 4-16 of each year (the four Columbus Days among them) and May 16-22, 2030.
    - **Thursday holidays in the range:** November 11 and 25, 2027; November 23, 2028; November 22, 2029; July 4 and November 28, 2030. These are as the notes say. The rule's 49/48/45/44/43 and its "a week less" and "a day less" sentences are right.
- **Dated examples, all right:**
  - Thursday, December 9, 2027 appearance: the fourteenth day before is Thanksgiving, November 25, so service is due Wednesday, November 24.
  - Friday, June 25, 2027 eviction return: the seventh day before is the June 18 closure, so service is due Thursday, June 17.
  - Monday, October 18, 2027 eviction return: the seventh day before is Columbus Day, October 11, so service is due Friday, October 8. October 4 is Cabrini Day.
  - A return set on Friday, December 24, 2027 stands continued under 24-11-110 to Monday, December 27, 2027. Christmas falls on Saturday, December 25 and doesn't move under 24-11-101(2), and December 26 is a Sunday.
  - A small claims trial on Monday, January 10, 2028: the fifteenth day before is Sunday, December 26, then Christmas on Saturday and the December 24 closure, so service is due Thursday, December 23, 2027. January 10 is not MLK Day; that is January 17, 2028.
- **The count-back (C.R.C.P. 306(a)(1)),** read whole, rule text only: the "next day" is counted "backward when measured before an event". (2) names Columbus Day and "any other day except Saturday or Sunday when the court is closed", which covers Cabrini Day and the Judicial Branch closures. The row states this right.
- **24-11-110** (read whole): "neither be abated nor defaulted" and "continued to the next succeeding full business day … at the same time and place". The row's continuance, partial-day course and "follow any notice from the court resetting it" are right. 24-11-101(2)'s continuance ("next succeeding day … unless the next day is Sunday") reaches only a 24-11-101 holiday. The combined "next full business day" course is safe under both.
- **The 2027 Friday mailing sentence:**
  - It states both readings. The Judicial Branch list calls the three Fridays "the legal holidays for the 2027 calendar year". 13-40-112(4) excludes only "Saturdays, Sundays, and legal holidays", and 24-11-101(2) moves only a Sunday holiday.
  - It leaves the question "for the courts".
  - It gives a safe course: mail on the Thursday or at the latest the Friday, "without waiting for the court to reopen". I checked the weekdays: June 17, December 23 and December 30, 2027 are Thursdays, and June 18, December 24 and December 31 are Fridays.
- **Cabrini Day and Columbus Day:**
  - 24-11-101(1) names "the first Monday in October, commonly called Frances Xavier Cabrini day", and the 2027 list closes the courts on Monday, October 4, 2027.
  - 306(a)(2) still names "the second Monday in October, observed as Columbus Day", which isn't on the 2027 closure list.
  - The rows keep the two apart. My one finding is a gap this split leaves for the mailing step (below).
- **Also read:**
  - 13-40-110(1)(a)-(f), 111(1), 112 whole, 115(1), (3), 122;
  - 24-11-101(1)-(3);
  - C.R.C.P. 303.1, 306, 312(a), 355; small claims Rules 504, 507, 511(b), 515(a), 519;
  - the county, location, Judges and Staff, virtual and D03 collections pages against every court fact in the rows and contacts: the address, suite, hours, fax and the no-fax/email line, both telephone payment numbers, the Trinidad investigator office, Courtroom A 928 365 885 by 720-650-7664, Courtroom B for McKisson 925 869 451, Fowler 2592 581 2252## and Williams 2664 472 2762##, and the coordinator 719-497-8252.
- **Rows adapted from VERIFIED rows** (remote, self-help, mediation, both sheriff rows, small claims): I read them against their statutes. They keep every exception: the (a.5) 30 days apart from the SSI/SSDI/Colorado Works exceptions; 411.5(2) "for the courts" with the cautious course; (h.5)(II), 105.5(2), a notice to quit under (a.5), and (gg)'s $200, each "for the courts" with a course safe under both readings; the fee-waiver e-filing line against 113.5(1)(b) "for the courts".
- **Landlord-facing fields:**
  - No process notes in `rule` or `quote`.
  - No row sends the landlord to the clerk with questions. The contacts offered are for filing at the counter (the summons issued there), paying, the coordinator (forms and procedure only), and calling the court after a remote disconnection.
  - The page's "Contact the Clerk's Office at 719-793-7100 Option 2" appears only as quoted page text.

## FINDINGS

### crt-co-huerfano-clerk-filing: OK
The address, suite, hours, fax with the no-fax/email line, and the Clerk of Court match the pages. So do the D03 window hours, payment types and mail terms, both telephone payment numbers, the Trinidad investigator office, and the $25 fee tied to sentencing. The e-filing lines and 13-40-113.5(1)(b), (e) are verbatim. The counter course for a new eviction is right.

*Observation, no edit:* the notes call the statewide e-filing page "the copy saved in the Douglas unit (eagle/txt/e-filing-non-attorneys.txt)". The path is Eagle's, and that is the copy I matched. This is the same backend wording slip the Park round 3 noted.

### crt-co-huerfano-returns: MINOR (the next-business-day mailing course doesn't say that Columbus Day is a business day for the mailing, though the row tells the landlord to treat it as a holiday for the count-back)
The facts are right: the Thursday 10:00 a.m. money returns, the eviction line, the judge and magistrate, and 13-6-501(5) with "Who hears a case is set by the court's papers in the case". So are every statute and rule piece, the counts, the count-back, Cabrini Day, Columbus Day's count-back role, 24-11-110, the partial-day course, the 2027 Friday sentence both ways, the alias step and every dated example (above).

**The gap.** The row says "Rule 306(a)(2)'s own list still names Columbus Day … so for this count treat it as a holiday too". The "for this count" limits that to the service count-back. Its mailing step then says only "by the next business day after filing". Two points follow from the text:
- **The plain reading:** 13-40-112(4)'s business days exclude only "Saturdays, Sundays, and legal holidays". Columbus Day isn't a legal holiday under 24-11-101(1), and the courts are open that day. So a landlord who files on the Friday before Columbus Day must mail by that Monday.
- **The risk:** a landlord who carries the row's "treat it as a holiday" over to the mailing would wait until Tuesday. That is late under the plain reading. Late mailing can leave posting service incomplete, and C.R.C.P. 355(b) bars a default for possession until service is complete under 13-40-112.
- **The other reading:** whether Rule 306(a)(2)'s list, which applies "As used in this Rule", reaches 13-40-112(4)'s own definition is for the courts.

It isn't SERIOUS: "for this count" limits the instruction, and a careful reader gets it right. Mailing the same day is safe under every reading. This is the same kind of gap as Park round 3's 2027 Fridays. Fix:

Replace (rule):
> without waiting for the court to reopen);

with:
> without waiting for the court to reopen; Columbus Day, the second Monday in October, isn't a legal holiday under C.R.S. 24-11-101(1) and the courts are open that day, and whether Rule 306(a)(2)'s list reaches 13-40-112(4) is for the courts, so if you file on the Friday before it, mail that day or at the latest the Monday);

Checks on the fix:
- The old text occurs once in this row's `rule` and once in the file.
- The new text adds no single-quoted passage (the 43 passages still pass on a scratch copy).
- I checked the weekdays: October 8, 2027 and October 6, 2028 are Fridays, and October 11, 2027 and October 9, 2028 are Columbus Days.
- The citation already lists 13-40-112(1)-(4), 24-11-101(1)-(2) and C.R.C.P. 306(a). The quote already carries 13-40-112(4), 24-11-101(1) and 306(a)(2)'s Columbus Day piece.

*Lead, not a Huerfano edit:* no VERIFIED row addresses Columbus Day for the next-business-day mailing. `crt-co-pueblo-sheriff-faq-procedure` names Columbus Day for the count-back beside the mailing step in the same sentence, and could take a targeted version of this clause.

### crt-co-huerfano-remote: OK
This is the VERIFIED Las Animas text. The prior-approval sentence, the livestream warning, Courtroom A (Judge Mann, 928 365 885 by 720-650-7664) and Courtroom B (Magistrate Williams, 2664 472 2762##) match the page. 13-40-113(4)(c), 113.5(1)(a), (2) and Rule 343(i) are verbatim. The statute controls in residential county court evictions, and the course is safe under every reading.

### crt-co-huerfano-self-help: OK
The coordinator and facilitator match the Judges and Staff page. The Highlights parenthetical is right.

### crt-co-huerfano-mediation-not-published: OK
This is the VERIFIED Las Animas text with the county changed. 13-40-110(1)(a), (d) is verbatim, with both exemptions and the dismissal without prejudice kept.

### crt-co-huerfano-sheriff-service-not-published: OK
This is the VERIFIED Gunnison text with the names and the order sentence changed. The listing names only 18-06 and 22-09. Title 30, 13-40-112, 115(1) and C.R.C.P. 304 are verbatim, and the open questions are "for the courts" with safe courses.

### crt-co-huerfano-sheriff-writ-not-published: OK
This is the VERIFIED Gunnison text with the names changed. The (a.5) 30 days are kept apart from the SSI/SSDI/Colorado Works exceptions. 13-40-115(3), 122, 30-1-104(1)(gg), (1.5), (2), 38-20-102(3)(a) and 38-20-116 are verbatim.

### crt-co-huerfano-sc-not-published: OK
The court facts and 18-06's transcript sentence match. So do 13-6-410 and Rule 519, and venue with the landlord's own claim "for the courts" and the cautious course. Rules 504(a)-(c), 507, 511(b) and 515(a) are right, and so is the January 10, 2028 count-back. Following the notice of trial is the safe reading of "all other CIVIL RETURN Dates".

## Contacts
All 6 rows match the county, location, Judges and Staff, virtual and D03 collections pages: the address, suite, phone, fax (not a filing route), the Clerk of Court's email (not a filing address), hours, payment details, courtroom codes and bridges, and the coordinator. Round 2's hours edit is applied. The clerk row's how_to_file ("getting the return date there as the county page directs") ties the date to filing at the counter and asks the clerk nothing. No edits.

## Rows proposed for change
- `crt-co-huerfano-returns` (`rule`: 1 edit).

## For Claude Code's rule 80 reads
- C.R.S. 13-40-112(2) and (4): the next-business-day mailing and the definition of "business days".
- C.R.S. 24-11-101(1)-(2): Cabrini day, the first Monday in October, is a legal holiday; Columbus Day is not; only a Sunday holiday moves.
- C.R.C.P. 306(a)(1)-(2), rule text only: the backward count, Columbus Day and "As used in this Rule".
