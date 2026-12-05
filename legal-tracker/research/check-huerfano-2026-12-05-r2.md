# Independent check, round 2: Huerfano County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-huerfano.csv` (8 rows, all NEEDS_REVIEW): 7 rows for Huerfano County Court (two of them statute-only sheriff rows) and 1 for its Small Claims Division. I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/huerfano/CONTACTS-PROPOSED.csv`.

I checked on 2026-12-05 from disk only, after round 1's edits were applied. I didn't draft the rows or do round 1. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I read every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`), the decision log's "Huerfano: drafting (2026-12-05)" and "Huerfano: round 1 applied" sections, and `check-huerfano-2026-12-05-r1.md`.

**Counts: 8 checked; OK 7, MINOR 1, SERIOUS 0.** Row edits: 3 (2 in `rule`, 1 in `notes`), all in `crt-co-huerfano-returns`. Contact edits: 1.

**Did round 1 add an error?** No. All five round 1 edits are in place and right: the returns row's "set on the summons when the clerk issues it (C.R.C.P. 303.1(b))", its course with no phone route, the Columbus Day worst case, the notes' 1,017 tally and week-less dates, and the self-help row's Highlights parenthetical (the page's links file shows Highlights and Important Links pointing to the same `/recorddocument-request-form` and `/self-help-and-forms/self-help-forms/transcript-request`). Round 1's course is safe; my returns fixes complete it (the alias step, a way to avoid the Columbus Day case) and bring one stale notes sentence and the clerk contact in line with it.

## What I did

- **Quotes.** My own script (`python3 -I`, paths as arguments: `/tmp/claude-1000/s/688424418302/scratchpad/hr2/qc.py`).
  - **Normalizing:** NFKC; curly quotes and dashes folded; soft hyphens, zero-width characters, BOMs, no-break spaces and form feeds handled; whitespace collapsed. Each quote is split on `[...]`, and each piece is tried as is, with a line-break hyphen joined and with the hyphen kept.
  - **Sources:** every `huerfano/txt/` file; `eagle/txt/e-filing-non-attorneys.txt`; `grand/txt/holidays.txt`; `las-animas/txt/cjo-18-06.transcript.txt`; every `rules/lexis/` file cut at "Annotations"; the 2026 C.R.S. titles 13, 24, 30 and 38, page headers removed and each ANNOTATION block cut to the next section heading.
  - **Result: 145 pieces, 0 missing.**
- **Single quotes in `rule`** (`.../hr2/sq.py`, possessives skipped): 43 passages, every one in its row's own quote. A planted change in the returns row ('the court closures for the 2027 calendar year') was caught.
- **Planted negatives: 23, all caught.** They were:
  - Tuesday and 10:30 a.m. money returns; "Option 1" for evictions; a transposed Courtroom A code and magistrate code;
  - "court closures" for "legal holidays" on the 2027 list; June 18, 2027 labeled Independence Day; Thanksgiving on November 18, 2027;
  - Rule 306(a)(2)'s Columbus Day relabeled "Indigenous Peoples Day"; 24-11-101(1)'s Cabrini day relabeled Columbus day;
  - five days in 13-40-111(1); Saturdays dropped from 13-40-112(4); 21 days in Rule 312(a); "alias summons" in Rule 303.1(b); process issued "by the attorney"; Rule 306(a)(1)'s backward and forward swapped;
  - 24-11-101(2) moving a holiday to "the Friday before"; 24-11-110 "at a different time and place"; "second business day" in 13-40-112(2);
  - transcripts through the Court Executive in 18-06; "does accept fax or emailed filings";
  - two annotation-only pieces (title 13's "An actual appearance always cures a", title 30's "This section is penal and must be"), each present once in its raw file and not found after the cut.
- **Money case, recomputed** (`.../hr2/money.py`, Python's calendar).
  - **Method:** every weekday the court is open from December 7, 2026 through December 31, 2030, using 24-11-101(1) holidays with the Sunday rule, the 2027 Friday closures and an assumed Friday, November 10, 2028 closure. Columbus Day counts as an open filing day and as a Rule 306(a)(2) holiday. For each day I took the latest open Thursday 63 days or less out whose fourteenth day before, counted back under Rule 306(a), is on or after the issue day.
  - **Result: 1,017 dates.** Thursday 49 (195), 48 (5), 42 (6); Friday 48 (195), 47 (5), 41 (6); Monday 45 (176), 44 (5), 38 (6); Tuesday 44 (198), 43 (5), 37 (6); Wednesday 43 (198), 42 (5), 36 (6). This matches the notes exactly.
  - **Week-less and day-less dates:** the week-less dates fall in September 2027-2030, on October 1-2, 2030, and on May 2, 3, 6, 7 and 8, 2030. The day-less dates are October 4-16 of each year and May 16-22, 2030. The four Columbus Days are among Monday's day-less dates. The rule's 49/48/45/44/43 and its "a week less" and "a day less" sentences are right.
- **Dated examples, all right:**
  - A Thursday, December 9, 2027 appearance is served by Wednesday, November 24.
  - A Friday, June 25, 2027 return is served by Thursday, June 17.
  - A Monday, October 18, 2027 return is served by Friday, October 8 (October 11 is Columbus Day under 306(a)(2), and October 4 is Cabrini Day).
  - A return set on Friday, December 24, 2027 is continued to Monday, December 27 (24-11-110). Christmas falls on a Saturday and 24-11-101(2) moves only a Sunday holiday.
  - A small claims trial on Monday, January 10, 2028 is served by Thursday, December 23, 2027.
- **Statements against the text:**
  - **Statutes:** 13-40-111(1); 112(1)-(4); 113(4)(a) with its exceptions; 113.5(1)-(2); 110(1), (3.5); 115(1), (3); 122; 13-6-410, 411.5(1)-(2), 501(5); 24-11-101(1)-(2), with Cabrini day as the first Monday in October; 24-11-110; title 30 and 38-20 as quoted.
  - **Rules:** C.R.C.P. 303.1(b), 304, 306(a)(1)-(2) (Columbus Day; "any other day except Saturday or Sunday when the court is closed"), 312(a), 355, and small claims Rules 504, 507, 511(b), 515(a) and 519.
  - **Diffs against VERIFIED rows:** I diffed every row word by word against its VERIFIED source (Gunnison sheriff and small claims rows; Las Animas remote, self-help, mediation and clerk-filing rows; Gunnison returns). Only court facts, pointers and the Huerfano-specific sentences change, and each changed fact is on the saved Huerfano pages (county, location, Judges and Staff, virtual and D03 collections).
  - **The 2027 Friday mailing sentence** gives both readings, quotes the list against 13-40-112(4) and 24-11-101(2), leaves the question "for the courts", and has the landlord mail that day or at the latest the Friday.
  - **No row sends the landlord to the clerk with questions.** The phone line appears only as the page's quoted text.
  - **No landlord-facing field carries a process note.**

## Round 1's changes and the alias summons

- **Return date set at filing.** This is right. 13-40-111(1) has the clerk or the plaintiff's attorney issue the summons "upon filing", with a return 7 to 14 days after issuing. C.R.C.P. 303.1(b) lets the clerk or an attorney of record issue a summons or amended summons once the case is docketed, and says "All process shall be issued by the clerk except as otherwise provided by these rules." For a landlord without an attorney, the date therefore comes with issuance at the counter, and the course works for any date in the window.
- **The Columbus Day case.** This is right, and it is the only such case. A return 7 days after issuance has its seventh day before on the issue day itself. The issue day is always a day the court is open, and Columbus Day is the only Rule 306(a)(2) legal holiday on which the courts are open, so only a summons issued on Columbus Day leaves no day to serve. Filing on any other day avoids it. I add that to the course below.
- **The alias summons.** No county court rule in `rules/lexis/` uses the word "alias" (only Rule 402, for writs of attachment).
  - What governs is 13-40-112(2), which has the alias summons mailed, and 13-40-115(1), under which the court "may issue alias and pluries summonses" after posting-only service.
  - Rule 303.1(b) governs who issues one: the clerk, for a landlord without an attorney.
  - The returns row's alias step doesn't say who issues it. In this court the landlord doesn't choose return dates, so the landlord needs the clerk to issue it at the counter.
  - 13-40-112(2) ties the mailing deadline to the day the complaint is filed and says nothing about when to mail an alias summons issued later. Mailing it by the next business day after it issues is the course that works under either reading.
  - The fix below adds both points. This is MINOR: the step as written isn't wrong, only incomplete for this court.

## Rows

### crt-co-huerfano-clerk-filing: OK (address, suite, hours, fax with the no-fax/email line, Clerk of Court, both telephone payment numbers, the D03 window and mail terms, the $25 fee tied to sentencing, the e-filing lines and 13-40-113.5(1)(b), (e) all match; the counter course gets the return date as part of filing)

### crt-co-huerfano-returns: MINOR (the alias step doesn't say the clerk issues the alias summons, or when to mail it; the Columbus Day case can be avoided by filing on another day; one notes sentence still describes the dropped phone-route course)
Everything else is right: the counts, every dated example, the count-back, Cabrini Day and Columbus Day, 24-11-110, the partial-day course and the 2027 mailing sentence both ways.

Replace (rule):
> if the date set leaves no such day (a return 7 days after a summons issued on Columbus Day, for example), serve at once anyway and follow the alias summons step below if the return doesn't show timely service;

with:
> if the date set leaves no such day (a return 7 days after a summons issued on Columbus Day, for example), serve at once anyway and follow the alias summons step below if the return doesn't show timely service (to avoid this, file a new eviction on a day other than Columbus Day, the second Monday in October, when the courts are open);

Replace (rule):
> if service was late or failed, have the tenant served on an alias summons with a later return date, at least 7 days before it, and mail the alias summons and the complaint first-class to the tenant at the premises;

with:
> if service was late or failed, have the clerk issue an alias summons at the counter with a later return date the Clerk's Office sets (all process is issued by the clerk, C.R.C.P. 303.1(b)), have the tenant served on it at least 7 days before that date, counted back as above, and mail the alias summons and the complaint first-class to the tenant at the premises by the next business day after it issues (13-40-112(2) ties the mailing to the filing day and doesn't say when an alias summons issued later must be mailed, so mail it at once);

Replace (notes):
> the course has the landlord get the date from the Clerk's Office as the page directs and use the summons as issued

with:
> the course has the summons issued at the clerk's counter with the return date the Clerk's Office sets, as the page directs, and the landlord use the summons as issued (C.R.C.P. 303.1(b); round 1 dropped the phone route)

Each old text occurs once in its field and once in the file. The new rule text adds no single-quoted passage, and 13-40-112(2) and C.R.C.P. 303.1(b) are already cited and quoted.

### crt-co-huerfano-remote: OK (VERIFIED Las Animas text; Courtroom A's code 928 365 885 with 720-650-7664 and Courtroom B's 2664 472 2762## match the page; the statute controls in residential county court evictions, and the course is safe under every reading)

### crt-co-huerfano-self-help: OK (round 1's Highlights fix is applied and right; the coordinator's and facilitator's details match the Judges and Staff page)

### crt-co-huerfano-mediation-not-published: OK (VERIFIED Las Animas text with the county name changed; 13-40-110(1)(a), (d) verbatim with both exemptions kept)

### crt-co-huerfano-sheriff-service-not-published: OK (VERIFIED Gunnison text with the names, district and order list changed; the listing names only 18-06 and 22-09; every statute and rule piece verbatim; the open questions are "for the courts" with cautious courses)

### crt-co-huerfano-sheriff-writ-not-published: OK (VERIFIED Gunnison text with the names changed; the 30-day exceptions attach only to the SSI, SSDI and Colorado Works wait; 38-20-102(3)(a) and 116 are right)

### crt-co-huerfano-sc-not-published: OK (court facts, 18-06's transcript sentence, 13-6-410 and Rule 519, venue with the landlord's own claim "for the courts", Rules 504, 507, 511(b) and 515(a), and the January 10, 2028 count-back past Christmas and the December 24 closure all right)

## Leads (not findings)
- **The alias step in the VERIFIED rows.** `crt-co-huerfano-sheriff-service-not-published` carries the VERIFIED Gunnison alias wording ("(13-40-112(2), 115(1))"). It is right as far as it goes, and it points to the returns row for counting. If the returns fix is applied, a later uniform pass could add the same mailing timing ("by the next business day after it issues") to the shared alias wording. That is not needed for this unit.
- **The decision log's drafting entry.** It still gives 1,013. The round 1 entry already supersedes it.

## Contacts
All 6 match the county, location, Judges and Staff, virtual courtroom and D03 collections pages: the address, suite, phone, fax (not a filing route), Clerk of Court email (not a filing address), hours, payment details, courtroom codes and bridges, and the coordinator. One edit brings the clerk row in line with the returns row as round 1 left it. As written, the hours field offers the option-2 phone line as the way to get an eviction return date, which is the phone route round 1 took out of the course.

Replace (hours, Huerfano County Court clerk row):
> eviction return dates from the Clerk's Office (719-793-7100, option 2)

with:
> eviction return dates set by the Clerk's Office on the summons when it issues at filing (crt-co-huerfano-returns)

The old text occurs once in that field and once in the file. The row's how_to_file ("getting the return date there as the county page directs") already ties the date to filing at the counter.
