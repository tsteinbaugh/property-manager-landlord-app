# Independent check, round 1: Prowers County Court, its Small Claims Division and the 15th JD

Staging file: `legal-tracker/research/staging/court-prowers.csv` (10 rows, all NEEDS_REVIEW): 2 district rows for the 15th Judicial District, 7 rows for Prowers County Court (two of them statute-only sheriff rows) and 1 for its Small Claims Division. I checked it on 2026-12-05 from disk only. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I didn't draft the rows. I read every row whole (`rule`, `quote`, `citation`, `notes`) and the 7 Prowers contacts (the last 7 lines of `court-contacts-CO.csv`).

**Counts: 10 checked. OK 5, MINOR 5, SERIOUS 0** (18 staging edits; 1 contact edit).

The rows are in good shape. Every quote piece is found in its source. The two sheriff rows are, word for word, the VERIFIED Las Animas rows with only the court facts changed (machine word diff), and they need nothing. The findings are small:
- **Returns row:** the Tuesday course holds on a full 2026-2028 recomputation, but the row's holiday list leaves out Thanksgiving. Its weekday counts also miss the week before July 4, 2028, when a Monday issue leaves zero days and Wednesday to Friday leave one day fewer. And the course says nothing about the court closing on the return day.
- **Small claims row:** like Rio Grande's in round 1, it takes its holidays from the returns row's (incomplete) list, though its trial day isn't published. It also states "not by fax or email" as a fact, while the pages only don't publish those routes.
- **Transcript row:** it leaves out CJD 05-03's ADA case-by-case exception. Its small claims course also has no fallback if the court holds, under VI.D.2(b), that the recording can't serve.
- **Mediation row:** it says "only if" where 13-22-311(3) says "if", and it leaves out (1)'s availability condition and its compelling-reasons example.
- **Which-orders row:** "no ... order is posted" is a little wider than the empty listing supports.

What I did:
- **Quotes.** My own scripts (`python3 -I`, paths as arguments, in `/tmp/claude-1000/s/955936699601/scratchpad/chk-prowers-r1/`), not the drafter's.
  - Normalization: NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs and no-break spaces handled; whitespace collapsed. Each quote split on `[...]`. Each piece tried three ways: as is, with a lowercase hyphen at a line break joined, and with the hyphen kept ("victim-survivor").
  - Sources:
    - the Prowers `txt/` pages, with the search pages excluded;
    - the Eagle copy of `e-filing-non-attorneys.txt`;
    - every `rules/lexis/crcp-*` and `small-claims-*` file, cut at the "Annotations" line;
    - my own `pdftotext -layout` of `rules/cjd/CJD_05-03_amended_eff_2026-11-01.pdf`;
    - C.R.S. 2026 titles 13, 24, 30 and 38 from `~/local-corpus-build/CO/_state/statutes/`, with page headers removed and every ANNOTATION block cut to the next section or article heading.
  - **All 165 pieces are found, 0 missing,** each in the source its citation names: page pieces in their pages, CJD pieces only in the CJD text, statutes in their titles, small claims rules in `small-claims-5xx`.
  - **Planted negatives: 42 near misses; 41 caught at once.** The one that wasn't, "not more than forty dollars", is real text elsewhere in 30-1-104. Planted again with (a.5)'s own lead-in, it was caught. The near misses:
    - court facts: Wednesday returns; 8:30 a.m. returns; a 4:00 p.m. close; a transposed fax; a transposed court phone; 8928 on the Judges and Staff page; 8929 on the 2024 list; a transposed Courtroom A code; the 415-655-0001 number; virtual appearance allowed "without" prior approval; a transposed Clerk of Court phone; Judge Davidson in Division J; a transposed Court Executive phone; a "Sheriff" item in the Quick Links;
    - the transcript handout: audio "will be provided"; a transcript started before the deposit;
    - CJD 05-03: parties "may" listen; audio copies "may be used" as the official record;
    - Rule 411: a 35-day transcription period;
    - Rule 306 and the holiday statute: "Indigenous Peoples Day" in Rule 306(a)(2); the third Monday in October as Columbus Day; Columbus Day in 24-11-101; "next succeeding business day" in 24-11-110;
    - payments: a $35 payment plan fee; American Express at the window; the Collections Investigator in Suite 300;
    - statutes: five days in 13-40-111; "a defense" in 13-40-110; ten days in 13-22-311(1); "failure to pay the court"; $15 in 105.5(2); $300 in (gg); forty-five days in 13-40-115(3); cooking utensils dropped from 38-20-102(3)(a); ten days in 38-20-116; the plaintiff's property in 13-6-411.5(2); "the court may refer" in the abuse bar;
    - small claims rules: ten days in Rule 504(a); an unsigned response in Rule 507; fourteen days in Rule 511(b).
  - **Controls:** 4 positive controls are found (the return line, Rule 306's Columbus Day, the Courtroom A code, the 8929 number). Title 13's annotation-only "An actual appearance always cures a" is in the raw file and absent once annotations are cut.
  - **Inside `rule`:** every passage in single quotes is in the row's own quote (machine-checked).
  - **With my edits applied to a scratch copy:** every old text occurs once in its row and the edits apply in order. All pieces in the edited file are found (the added pieces are 24-11-101's, the CJD's ADA sentence and 13-22-311(1)'s compelling-reasons sentence, each machine-checked). The contact old text occurs once in the whole file.
- **Pointers.** Every `crt-`, `co-` and `edu-` id in `rule`, `notes` and `citation` exists in `court-rules-CO.csv`, in staging or in `lease-clauses.csv` (machine-checked; "co-tenant" excluded).
- **Order listing.** `cjo-list-p0.txt` has the section menu and no order rows or media links. The row's "lists no orders" rests on that page and the Chrome confirmation (log), not on a search. No row states the empty listing as proof that no order exists, except that the which-orders course's "is posted" is a little wide (finding).
- **The Tuesday returns calendar** (`cal.py`): every weekday issue date from 2026-12-01 to 2028-12-31. Holidays are 24-11-101(1)-(2) (with the Sunday-to-Monday shift) plus Rule 306(a)(2)'s second Monday in October. I ran it once on the statutes alone, and once also closing the Friday before a Saturday holiday, the pattern on the Judicial Branch's 2027 closure list (June 18, December 24, December 31). Both runs give the same Tuesday results. Results:
  - The only Tuesday legal holiday in the span is July 4, 2028; the next are June 19 and December 25, 2029 and January 1, 2030, as the notes say.
  - Ordinary weeks: Tuesday issue 7 days to serve, Wednesday 6, Thursday 5, Friday 4, Monday 1, as the row says. The seventh day before a Tuesday is a Tuesday, so the Monday-holiday squeeze (Chaffee) never arises on this docket, Columbus Day and the 2027 Monday closures included. Nor do the Friday closures move a seven-day deadline.
  - The July 4, 2028 week, as the row says: issues from June 21 to June 26, 2028 have no working Tuesday; a June 20 issue gets 0 days (June 27 return); a June 27 issue gets 6 days (July 11 return, due Monday, July 3). March 1, 2027 is a Monday, and March 9 a Tuesday.
  - **Not in the row:** issues on Wednesday June 28, Thursday June 29 and Friday June 30, 2028 get 5, 4 and 3 days, not 6, 5 and 4. And a Monday, July 3, 2028 issue has only July 11 in its window (July 10-17); its seventh day before is the July 4 holiday, so service is due July 3, the same day, not "the next day" (finding).
  - The course ("file on a Tuesday", "avoid a Monday", in the two weeks before a Tuesday holiday "on the Tuesday a week before the holiday or later") is safe in every case: June 27 and later leave 3 to 6 days, and the only zero-day case is a Monday.
  - The money case: 14 days before a Tuesday is a Tuesday, so its count works the same way. The small claims 15 days count back to a Monday from a Tuesday trial, so Monday holidays matter there, Columbus Day included. And the trial day isn't published, so the count can land on any weekday, Thanksgiving included (finding).
- **Read whole or in the part a row states:**
  - C.R.S. 13-6-410; 13-6-411.5; 13-22-311 (whole); 13-40-110(1); 13-40-111(1); 13-40-112 (whole); 13-40-115; 13-40-122; 24-11-101(1)-(2); 24-11-110; 30-1-104(1)(a.5), (b.5), (h.5), (gg), (1.5), (2); 30-1-105.5;
  - C.R.C.P. 306(a); 411(a)-(e); 504; 507; 511(b); 515(a); 519;
  - CJD 05-03 VI.D (whole, with D.3(a));
  - every saved Prowers page, the transcript handout and the 2023 and 2024 contact lists;
  - the VERIFIED `co-rule-306-a-time-computation`, every `crt-co-3jd-*` and `crt-co-las-animas-*` row, `crt-co-14jd-cjo-19-02-audio` and `crt-co-14jd-which-orders-govern`, and word diffs of every Prowers row against its Las Animas counterpart;
  - `docs/court-research.md` and the decision-log sections named in the prompt.

**The drafter's questions:**
1. The Tuesday counts and the July 4, 2028 example are right, and the course is safe under Rule 306(a). Two statements are incomplete: the week before a Tuesday holiday (Monday 0 days; Wednesday to Friday one fewer), and the holiday list without Thanksgiving. Fixes below.
2. The handout is measured right against 13-6-410 and VI.D.2, with the statute controlling. It leaves out VI.D.3(a)'s case-by-case ADA consideration. The small claims course needs a fallback under the reading where VI.D.2(b) keeps the recording from serving. The district layer is the right place: the handout is the district's VI.D procedure and reaches all four counties.
3. "Lists no orders" is right for the page. The landlord sentence's "is posted for Prowers County" is wider; the fix ties it to the listing.
4. 8928/8929 is handled right: both current pages give 8929, the 2023 and 2024 lists give 8928, the course uses 8929 and the email, and it isn't called a conflict with a rule.
5. The 13-22-311 sentence is close, but (3) says "if", not "only if". (1)'s "subject to the availability" and its compelling-reasons example are left out (the Adams round 1 lesson). Fixes below.

## FINDINGS

### crt-co-15jd-which-orders-govern: MINOR (the landlord sentence says no order "is posted", wider than an empty listing)

The four counties, the Combined Court address, the judges and divisions, the Court Executive and ADA Coordinator, the empty order page, the handout link and Rule 306(a)(1)-(2) all match their sources. The body says "lists no orders" and "appears on the pages read", which is the right width. But the course's "no 15th JD local rule or chief judge order is posted for Prowers County" states a fact about the whole site, from one empty view. The fix ties it to the listing. The notes can also record the Chrome confirmation, a source fact.

Replace:
> For a landlord: no 15th JD local rule or chief judge order is posted for Prowers County that adds to the statewide eviction, civil and small claims rules;
with:
> For a landlord: the Prowers order page lists no 15th JD local rule or chief judge order adding to the statewide eviction, civil and small claims rules (an empty listing doesn't show that no order exists);

Replace (notes):
> so 'lists no orders' rests on the saved page, not on a search.
with:
> so 'lists no orders' rests on the saved page, not on a search; Claude Code also read the page in Chrome on 2026-12-05, and no orders are listed there either.

### crt-co-15jd-transcript-requests: MINOR (CJD 05-03's ADA exception is left out; the small claims course has no fallback)

These all match their sources:
- the handout's four steps and the Prowers address and email;
- CJD 05-03 VI.D, D.1(b), D.2, D.2(b)-(c) and D.3;
- C.R.C.P. 411(a), (b) and (d)(1), and 519;
- C.R.S. 13-6-410.

The statute-over-directive reading (the recording goes up with the record; so far as the handout or the directive would bar it, 13-6-410 controls) matches the VERIFIED 14th JD row. The conflict is quoted on both sides.

**Gap 1.** Right after D.3 ("shall not permit parties to listen"), CJD 05-03 says: "Requests for copies of digital recordings made pursuant to the Americans with Disabilities Act will be considered on a case-by-case basis." The handout's flat "will not be provided" has no such exception, and the row says "The handout fits the directive" without it. The directive is the higher rule.

**Gap 2.** VI.D.2(b) says copies of audio "shall not be used as the official record for purposes of appeal" and that "Only certified transcripts ... shall be used as the official records". If a court reads that to reach small claims, a landlord who relied only on the recording could have no transcription within 411(b)'s 42 days. The safe course asks for the recording to serve and also requests a transcript unless the court accepts the recording.

Replace:
> and districts 'shall not permit parties to listen to recorded proceedings' (CJD 05-03 VI.D, D.1(b), D.2, D.2(b)-(c), D.3). The handout fits the directive.
with:
> and districts 'shall not permit parties to listen to recorded proceedings'; requests for copies of digital recordings made under the Americans with Disabilities Act 'will be considered on a case-by-case basis' (CJD 05-03 VI.D, D.1(b), D.2, D.2(b)-(c), D.3, D.3(a)). The handout fits the directive, except that it doesn't mention that case-by-case consideration; for a copy asked for as a disability accommodation, the directive controls.

Replace:
> pay the nominal fee and ask that the recording serve as the transcript under 13-6-410.
with:
> pay the nominal fee and ask that the recording serve as the transcript under 13-6-410, and unless the court's papers in your case accept the recording, also file the transcript request form (JDF 4) at once, designating what must be transcribed, so the record can be ready within the 42 days 411(b) allows.

Replace (quote):
> Judicial districts shall not permit parties to listen to recorded proceedings as the recording is not the official record of the proceeding.
with:
> Judicial districts shall not permit parties to listen to recorded proceedings as the recording is not the official record of the proceeding. [...] Requests for copies of digital recordings made pursuant to the Americans with Disabilities Act will be considered on a case-by-case basis.

### crt-co-prowers-clerk-filing: OK

These all match their sources:
- the address, phone, hours, fax and its "NEW FAX NUMBER" line, and the Clerk of Court's three titles, email and phone;
- the payment block: the payment types follow "Visit the Clerk's Office window located at the address below" on the D15 page, so they are tied to the window, unlike Rio Grande's; the Suite 100 Collections Investigator; the $25 fee tied to sentencing;
- the three e-filing lines, and 13-40-112(2) and 113.5(1)(b), (e).

A new eviction goes to the counter, money and small claims complaints may be mailed, and the fee-waiver sentence is limited to later papers (a new eviction still at the counter). This matches the settled mail-filing fix. Fax and email are only "not published as accepted". No course sends the landlord to the clerk with questions.

### crt-co-prowers-returns: MINOR (the holiday list leaves out Thanksgiving; the week before a Tuesday holiday changes the counts; no course for a closure on the return day)

The return line, Judge Porter and Courtroom A all match their sources, as do 13-40-110(3.5), 111(1), 112(1)-(3), 113(4)(a) and 115(1); 24-11-101(1)-(2) and 24-11-110; and C.R.C.P. 303.1(b), 304(b)(2), (c), 306(a), 312(a) and 355(a)-(b). The course matches the VERIFIED Las Animas and Chaffee rows: the latest working Tuesday, a process server or another adult from the day of issue, service in hand after victim-survivor notice, the disclosure, the alias summons with mailing, and the money case's 14 days counted back. Dropping 13-6-501(5) is right: no magistrate is listed.

**Gap 1.** The row lists the 24-11-101(1) holidays "among them", leaving out the fourth Thursday in November. The small claims row borrows this list for a count that can land on any weekday. The fix lists them all; the pieces are already in the quote.

**Gap 2.** "Issued on a Wednesday, Thursday or Friday, 6, 5 or 4 days" and "issued on a Monday ... service is due by the next day" are untrue in the week before July 4, 2028. In that week the counts are 5, 4 and 3, and a Monday, July 3, 2028 issue has service due the same day (calendar above). The course already avoids both cases, so the fix is a statement only.

**Gap 3.** The row states 24-11-110 only as a reason to pick a working Tuesday. Nothing tells the landlord what to do if the court closes on the return day after the summons issues. No 15th JD closure order is listed, so the statute's continuance is the course.

Replace:
> (among them the third Monday in January and in February, the last Monday in May, the first Monday in September and in October, and January 1, June 19, July 4, November 11 and December 25, which can fall on a Tuesday), a Monday observed for a holiday that falls on a Sunday,
with:
> (January 1, the third Mondays in January and February, the last Monday in May, June 19, July 4, the first Mondays in September and October, November 11, the fourth Thursday in November and December 25; of these, January 1, June 19, July 4, November 11 and December 25 can fall on a Tuesday), a Monday observed for a holiday that falls on a Sunday (24-11-101(2)),

Replace:
> so service is due by Monday, July 3.
with:
> so service is due by Monday, July 3. In that week a summons issued Wednesday, June 28, Thursday, June 29 or Friday, June 30, 2028 also uses July 11, leaving 5, 4 or 3 days, and one issued Monday, July 3, 2028 can use only Tuesday, July 11, so service is due that same day.

Replace:
> ask for a default only after the close of business on the return day;
with:
> ask for a default only after the close of business on the return day; if the court is closed on the return day, the return stands continued to the next full business day at the same time and place (24-11-110), so be at the courthouse then unless the court's papers set another date;

### crt-co-prowers-remote: OK

These all match their sources: the virtual page's prior-approval sentence, the Courtroom A code, the 720-650-7664 instruction, the livestream warning, the county page's link, and 13-40-113(4)(c), 113.5(1)(a), (2) and C.R.C.P. 343(i). The conflict is quoted on both sides, with the statute controlling. Apart from the court facts, the text is the VERIFIED Las Animas row's. The phone number is given only for reconnecting.

### crt-co-prowers-self-help: OK

Richard Chandler's titles, email and 719-336-8929 are on both current pages (Judges and Staff; Sherlocks). Both the September 2024 and August 2023 lists give 719-336-8928, as the row and notes say. The course uses 8929 and the email, the number both current pages agree on, and doesn't call the difference a conflict with a rule. The Important Links quote supports the statewide links. The statewide pointers exist.

### crt-co-prowers-mediation-not-published: MINOR (13-22-311 stated a little off its words)

The empty listing, the Find a Mediator link and the 13-40-110(1)(a), (d) text (the VERIFIED Las Animas wording) all match. Three gaps in the 13-22-311 sentence:
- "a pending hearing is continued to a date certain only if the mediator and the parties agree" adds an "only" that (3) doesn't have. (3) says that when they agree and inform the court, the hearing "shall be continued"; it doesn't bar a continuance for other reasons.
- (1)'s "subject to the availability of mediation services or dispute resolution programs" is left out.
- (1)'s compelling-reasons example is left out ("the costs of mediation would be higher than the requested relief and previous attempts to resolve the issues were not successful"), which the Adams round 1 fix added to that row.

The course stays safe. The fix also adds the five-day objection to the course.

Replace:
> a court of record may refer any case to mediation services or dispute resolution programs, but not where
with:
> a court of record may refer any case to mediation services or dispute resolution programs, where available, but not where

Replace:
> showing compelling reasons why mediation shouldn't be ordered;
with:
> showing compelling reasons why mediation shouldn't be ordered (which may include, among others, that mediation would cost more than the relief requested and earlier attempts to resolve the issues failed);

Replace:
> a pending hearing is continued to a date certain only if the mediator and the parties agree and tell the court they are mediating in good faith;
with:
> if the mediator and the parties agree and tell the court they are mediating in good faith, a pending hearing is continued to a date certain;

Replace:
> refer it to mediation, take part as they direct
with:
> refer it to mediation, take part as they direct (or, with compelling reasons, file a motion objecting within five days of the referral order)

Replace (quote):
> compelling reasons why mediation should not be ordered. [...] Parties referred
with:
> compelling reasons why mediation should not be ordered. Compelling reasons may include, but are not limited to, that the costs of mediation would be higher than the requested relief and previous attempts to resolve the issues were not successful. Parties referred

### crt-co-prowers-sheriff-service-not-published: OK

The word diff against the VERIFIED `crt-co-las-animas-sheriff-service-not-published` changes only the court names, the pointers and the first sentence. Las Animas's 18-06 consultation sentence is replaced by the empty Prowers order page and the Quick Links, which list no sheriff. The round 3 zone-fee wording (whether the $35 is also due for the first paper is for the courts) is kept. Every title 30, 13-40-112 and 115, and C.R.C.P. 304 piece is found. No course sends the landlord to the clerk: it points to the fee table posted in the sheriff's office (30-1-108) and the certified fee bill (30-1-109).

### crt-co-prowers-sheriff-writ-not-published: OK

The word diff against the VERIFIED `crt-co-las-animas-sheriff-writ-not-published` changes only the court names, a pointer, and the added Quick Links piece and citation. All 27 pieces are found in titles 13, 30 and 38. These are kept as VERIFIED:
- the (gg) readings both ways;
- 122(4) quoted whole;
- the whole-house lien caution;
- the 38-20-102(3)(a) exempt list and the 38-20-116(1)-(2) steps;
- (a.5)'s 30-day exceptions attached to the SSI, SSDI and Colorado Works rule only.

### crt-co-prowers-sc-not-published: MINOR (holidays borrowed from an incomplete list; "not by fax or email" stated as fact)

These all match their sources:
- venue under 13-6-411.5(1)-(2) with lesson 6's cautious course;
- 13-6-407(2)(b) and 410;
- Rules 504(a), 507, 511(b) ("at least seven days", as the VERIFIED statewide row), 515(a) and 519;
- (b.5);
- the 38-12 part 1 range.

**Gap 1.** The course counts the 15 days back with "the legal holidays are those crt-co-prowers-returns lists". That list leaves out Thanksgiving (finding above), and the trial day isn't published, so the fifteenth day before can be any weekday. Rio Grande's round 1 put the full list in its small claims row; this row needs the same. If trials sit on the Tuesday docket, the fifteenth day before is a Monday, so Monday holidays matter. For example, a Tuesday, October 26, 2027 trial has its fifteenth day before on Monday, October 11, 2027 (Columbus Day under Rule 306(a)(2)), so service is due Friday, October 8. The fix lists the holidays in the row, adds the 24-11-101 pieces (the returns row's own, machine-checked) and cites them. The closed days are already covered by "a weekday the court is closed" and the quoted 306(a)(2).

**Gap 2.** "Small claims are filed ... not by fax or email" states a court practice. The pages only don't publish fax or email as routes; the clerk-filing row words it that way. Las Animas's quote had "does NOT accept fax filings"; Prowers has nothing like it.

**Gap 3.** The appeal course has the same fallback gap as the transcript row.

Replace:
> Small claims are filed with the clerk at the Prowers County Combined Court, at the counter or by mail, not by fax or email (crt-co-prowers-clerk-filing)
with:
> Small claims may be filed with the clerk at the Prowers County Combined Court, at the counter or by mail; no page says pleadings may be filed by fax or email (crt-co-prowers-clerk-filing)

Replace:
> the legal holidays are those crt-co-prowers-returns lists, Rule 306(a)(2)'s second Monday in October included;
with:
> the legal holidays are those C.R.S. 24-11-101(1) lists (January 1, the third Mondays in January and February, the last Monday in May, June 19, July 4, the first Mondays in September and October, November 11, the fourth Thursday in November, December 25, and any day the governor or the President appoints or recommends as a day of fasting or prayer or thanksgiving), the Monday after one of them that falls on a Sunday (24-11-101(2)), and Rule 306(a)(2)'s second Monday in October; for example, for a trial on Tuesday, October 26, 2027, the fifteenth day before is Monday, October 11, 2027, the second Monday in October, so serve by Friday, October 8;

Replace:
> whatever the transcript handout says about audio copies (crt-co-15jd-transcript-requests);
with:
> whatever the transcript handout says about audio copies, and unless the court's papers accept the recording, also request a transcript at once as crt-co-15jd-transcript-requests describes;

Replace (quote):
> and any other day except Saturday or Sunday when the court is closed.
with:
> and any other day except Saturday or Sunday when the court is closed. [...] The first day of January, commonly called New Year's day; the third Monday in January, which shall be observed as the birthday of Dr. Martin Luther King, Jr.; the third Monday in February, commonly called Washington-Lincoln day; the last Monday in May, commonly called Memorial day; the nineteenth day of June, commonly called Juneteenth; the fourth day of July, commonly called Independence day; [...] the first Monday in September, commonly called Labor day; the first Monday in October, commonly called Frances Xavier Cabrini day; the eleventh day of November, commonly called Veterans' day; the fourth Thursday in November, commonly called Thanksgiving day; the twenty-fifth day of December, commonly called Christmas day; and any day appointed or recommended by the governor of this state or the president of the United States as a day of fasting or prayer or thanksgiving, are hereby declared to be legal holidays [...] In case any of said holidays or any other legal holiday so designated falls upon a Sunday, then the Monday following shall be considered as the holiday,

Replace (citation):
> 13-6-411.5, 30-1-104(1)(b.5);
with:
> 13-6-411.5, 24-11-101(1)-(2), 30-1-104(1)(b.5);

---

## Contact edits

One. I checked the last 7 lines field by field against the saved pages (machine grep):
- the phones: 719-336-7424, 719-336-8947, 719-336-8946, 719-336-8929, 719-336-8314, 720-650-7664;
- the emails;
- the codes: Courtroom A 2599 570 6021, D 2598 395 4440, J 2596 349 6269;
- the hours, and the window's lunch closing.

No line offers mail for a new eviction. None sends the landlord to the clerk with questions. Fax and email are "not published as a filing route", and the self-help lines note 8928/8929 as the row does. The small claims clerk line states "not by fax or email" as a fact, as the small claims row did:

Replace:
> to the courthouse (not by fax or email); the pages read publish no small claims page
with:
> to the courthouse (no page says pleadings may be filed by fax or email); the pages read publish no small claims page

---

## Spot-check

Five high-stakes rules, read against the official text:
1. **C.R.S. 24-11-101(1)-(2), 24-11-110 and C.R.C.P. 306(a)(1)-(2).** Checked:
   - the fixed dates and Monday holidays, Thanksgiving, the appointed days, the Sunday-to-Monday shift, and "Nothing in this section shall prevent the issuing or serving of process";
   - 24-11-110's continuance to the next full business day at the same time and place;
   - 306(a)(1)'s backward count before an event, and 306(a)(2)'s list with Columbus Day and "any other day except Saturday or Sunday when the court is closed".

   With the calendar recomputation, the returns row matches once its list is completed; the small claims row matches with the fix.
2. **C.R.S. 13-40-111(1) and 13-40-112(1)-(4).** Checked:
   - the summons issued upon filing, with a return "not less than seven days but not more than fourteen days after the day of issuing";
   - no default for possession before the close of business on the return day;
   - personal service only after victim-survivor notice, and posting only after diligent effort;
   - the plaintiff's first-class mailing by the next business day after filing;
   - service at least seven days before the appearance.

   The returns, clerk-filing and sheriff-service rows match.
3. **CJD 05-03 VI.D (amended effective November 1, 2026).** Checked:
   - each district posts its procedure "(if available)";
   - transcripts aren't started until payment is arranged;
   - districts "may sell" audio;
   - copies aren't the official record for appeal;
   - in districts that don't sell, parties request a transcript;
   - parties may not listen;
   - D.3(a)'s case-by-case ADA requests.

   The transcript row matches with the fix.
4. **C.R.S. 13-6-410 with C.R.C.P. 411(a)-(b) and 519.** Checked:
   - the notice of appeal and bond within 14 days, and the estimated record fee;
   - docketing within 35 days;
   - the designated transcription, prepared in or under the clerk's office within 42 days for recorded proceedings;
   - the small claims record, and the tape recording satisfying the transcript on a nominal fee;
   - 519's cross-reference.

   The transcript and small claims rows match, with the fallback added.
5. **C.R.S. 13-22-311(1)-(4).** Checked:
   - discretionary referral "subject to the availability";
   - the abuse bar "at any time and regardless of prior participation";
   - the five-day objection motion and its compelling-reasons example;
   - the choice of mediators or the Office of Dispute Resolution;
   - (3)'s continuance when the mediator and parties agree and inform the court;
   - (4)'s no denial for failure to pay the mediator.

   The mediation row matches with the fix.
