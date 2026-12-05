# Independent check, round 1: Chaffee County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-chaffee.csv` (7 rows, all NEEDS_REVIEW): 6 Chaffee County Court rows and 1 Small Claims Division row. There are no sheriff or district rows. I checked it on 2026-12-05 from disk only. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I didn't draft the rows. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 7 checked. OK 5, MINOR 1, SERIOUS 1** (17 edits in staging; no contact edits).

The SERIOUS finding:
- **crt-co-chaffee-returns:** the service deadline for a Monday return. The course gives a "Friday before" rule for a holiday seven days before the return, and the row lists the Monday holidays only from 24-11-101. But C.R.C.P. 306(a)(2)'s own list of legal holidays still names Columbus Day, "the second Monday in October". That day isn't a state holiday, and the court may be open. The settled VERIFIED rows `crt-co-kc-closures` and `crt-co-den-closures-vs-legal-holidays` already state this. Example: a summons issues Tuesday, October 6, 2026, and the latest Monday return is October 19. The seventh day before is Columbus Day, October 12. Under Rule 306(a) counted backward, service was due by Friday, October 9. A landlord following the row would serve on October 12, and that service is late under one reading. So the course isn't safe under every reading.

The same row has three MINOR points, fixed with it:
- The holiday list leaves out fixed-date holidays that fall on a Monday (January 1, June 19, July 4, November 11, December 25) and days the governor appoints.
- The clerk issues the summons (C.R.C.P. 303.1(b)), so a mailed complaint's window isn't known in advance.
- Posting is never allowed on a tenant who has given victim-survivor notice (13-40-112(1)); the rule drops that exception.

The MINOR finding:
- **crt-co-chaffee-courthouse-security:** the row gives 18-05's carve-back for officers who are litigants, but not the exception it carves back from.

What I did:
- **Quotes.** I wrote and ran my own script (`python3 -I`, paths as arguments, in `/tmp/claude-1000/s/955936699601/scratchpad/chk-chaffee-r1/`), not the drafter's builder.
  - Normalization:
    - each quote is split on `[...]`;
    - NFKC folding; curly quotes and dashes folded;
    - soft hyphens, zero-width spaces, BOMs and no-break spaces handled;
    - whitespace collapsed.
  - Each piece is tried three ways: with a lowercase hyphen at a line break joined, with the line joined and the hyphen kept, and as is.
  - Sources:
    - Chaffee HTML, read straight from the saved pages with my own tag stripper, and the `txt/` copies.
    - Chaffee PDFs (02-02, 07-03, 18-05, 19-01, 20-03, 22-02, the CLS memo), through my own `pdftotext` runs, plain and `-layout`.
    - The reused Fremont media: 16-04, the Ask an Attorney flyer (16240), the Legal Resource Day flyer (20385) and 18-03, from both my runs and `fremont/txt/`.
    - The Eagle unit's `e-filing-non-attorneys.txt`.
    - Every `rules/lexis/*.txt`, cut at its first "Annotations"/"ANNOTATION" line.
    - C.R.S. 2026 titles 2, 13, 18, 24 and 38, with page headers removed and every ANNOTATION block cut to the next section heading.
  - **All 127 pieces are found, none only in an annotation.** Each is in the source its citation names:
    - the county, location, Judges and Staff, virtual, Self-Help, Collections D11 and search pages;
    - listing pages p1, p2 and p6;
    - each directive's own PDF, and 16-04 only in the Fremont copy;
    - each flyer and the memo;
    - 13-x only in title 13, 18-12-105.3 only in title 18, and 24-11 only in title 24;
    - each C.R.C.P. piece in its own rule file (304, 306, 312, 343, 355, 504, 507, 511, 515). The 306(a)(2) Christmas tail is also in Rule 6, as expected.
  - **Planted negatives: 40 tests (38 near misses and 2 annotation-only pieces), all caught; 2 positive controls found.**
    - Annotation-only pieces, each confirmed in the raw title file and absent once annotations are cut: title 24's "Jury verdict may be received on a legal" (under 24-11-101) and title 13's "Constitutionality. The forcible entry and".
    - Near misses:
      - fax 719-530-7071; window to 5:00 p.m.; lunch to 1:00; a November 26 closure; in-person payments 7:30-4:30; Laughlin at x30434; a Tuesday return; Courtroom 1 code 2660 427 2860;
      - 22-02 superseding the "8th amended"; 07-03 letting a party without an attorney e-file; 07-03 dated January 5, 2009; "in person" F.E.D. in 20-03; 18-05 amended in 2024; Park's judge as "Custer County Judge";
      - "Columbus day" in 24-11-101; Juneteenth in July; "a different time and place" in 24-11-101(2); Rule 306 counting "forward" before an event;
      - ten days in 13-40-112(3); five days in 113(4)(a); "may allow" in 113.5(1)(a); seventy-two hours in 113.5(1)(a);
      - clerk's office visitors "shall be searched" in 02-02; "shall be subject" in 18-05; a class 2 misdemeanor in 105.3(3); concealed carry "in any location" in (2)(e);
      - the last Friday in the CLS memo; CLS at (719) 539-4215; 30-minute and 15-minute Ask an Attorney sessions in the wrong flyers;
      - fourteen days in Rule 504(a); five days in 504(c)(1); "the plaintiff's property" and "a residence for the transaction of business" in 13-6-411.5; "is a defense" in 13-40-110(1)(d); ten units in (III)(B);
      - 21 days in Rule 312(a); age twenty-one in Rule 304(c).
  - The edits below were applied to a scratch copy and re-run: 130 pieces, 0 missing. The new pieces are found only in crcp-303.1, crcp-306, title 13, title 24 and 18-05 respectively.
- **Pointers.** Every id named in `rule`, `quote` or `notes` exists in `court-rules-CO.csv` or the staging file. That includes the three I add (`crt-co-kc-closures`, `crt-co-den-closures-vs-legal-holidays`, `co-rule-303-1-fed-summons-issue`). No staging id is already merged, and `lease_row` is blank on all seven.
- **Read whole:**
  - Directives 02-02, 07-03, 18-05, 20-03 (Ninth Amended) and 22-02 (with its February 11, 2022 amendment);
  - listing pages p1, p2, p5 and p6;
  - C.R.S. 13-6-411.5, 13-6-501, 13-40-110(1), 111(1), 112, 113.5, 18-12-105.3, 24-11-101 and 24-11-110;
  - C.R.C.P. 303.1, 306, 504;
  - title 38 part 1 headings (102.5 to 106);
  - the Judges and Staff, virtual, county and self-help pages, both flyers and the CLS memo.

---

## FINDINGS

### crt-co-chaffee-clerk-filing: OK

These match the county, location, Judges and Staff and Collections D11 pages:
- the address, P.O. Box 279, 719-539-2561, Elizabeth Laughlin x30424;
- the March 1, 2026 hours sentence and the lunch closure;
- the November 27 and December 24 closures;
- both faxes, the general-questions email line;
- the payment hours, methods and "(Cash not accepted by mail.)" line;
- the Collections Investigator lines.

The county page's e-filing sentence and the statewide page's three lines match the Eagle copy. 13-40-113.5(1)(b) and (e) are quoted and stated rightly, and the fee-waiver point is "for the courts" as in the VERIFIED Fremont and Lake rows.

**Question 3 (20-03 superseded by 22-02): sound.**
- 22-02 (January 7, 2022) says "This C.J.D. supersedes C.J.D. 21-01 and C.J.D. 20-03 (9th amended)" and "will remain in effect until modified or rescinded".
- The February 11, 2022 amendment only "rescinds the requirement that all persons entering the courthouses ... wear a mask" and leaves each judicial officer to require masks in a courtroom. It doesn't touch the supersession sentence or revive 20-03.
- 20-03's own text is dated June 18, effective June 19, 2021; the listing's 07/18/2021 is the posting date. The row cites June 18, which is right.

07-03 reaches only domestic relations and Rule 120 cases in the Chaffee and Park combined courts ("Mandatory E-Filing for Chaffee County and Park County District Court"), as the row says.

The course is doable. It keeps to the clerk's narrower hours, doesn't use email or fax, and sends the landlord to no one with questions. Mailing a new eviction is in the VERIFIED Lake course too. The summons-window point that mailing raises is fixed in the returns row, below.

### crt-co-chaffee-returns: SERIOUS (the Columbus Day count under Rule 306(a)(2); also the missing fixed-date holidays, who issues the summons, and the victim-survivor exception to posting)

These match:
- the county page's two return lines and both search pages;
- the Judges and Staff entries (Bull; Morando, listed twice);
- the virtual page's Courtroom 1 (2660 472 2860) and CPDV (2664 037 2255) lines;
- the 16-04 listing line and its assignment sentence (Fremont copy).

These are stated rightly:
- 13-6-501(5);
- 13-40-111(1); 112(2)-(3); 113(4)(a);
- C.R.C.P. 304(b)(2), (c), 312(a), 355(a)-(b);
- 24-11-101(2) and 24-11-110.

The "7-to-14-day window always holds a Monday (two when issued on a Monday)" arithmetic is right (eight consecutive days).

**Question 2.** The continuance course is right. A return on a holiday or closure day stands continued to the next day or next full business day (24-11-101(2), 24-11-110), possibly outside the window. So filing on another day to get a working Monday into the window is the safe course. The backward count under C.R.C.P. 306(a)(1) for "at least seven days before" (13-40-112(3)) is right: 306(a)(1) reaches periods set "by an applicable statute", and "backward when measured before an event". Saying that service on the holiday itself doesn't meet the earlier deadline is the cautious course. Four problems, though:

1. **(SERIOUS) Columbus Day.**
   - C.R.C.P. 306(a)(2) defines "Legal holiday" for this count by its own list. That list still includes "the second Monday in October, observed as Columbus Day". It leaves out Juneteenth and Cabrini Day, which are caught anyway as days the court is closed.
   - Rule 6 has been updated to Cabrini Day; Rule 306 hasn't.
   - The row's Monday-holiday list comes only from 24-11-101, and the course's "(by the Friday before when the seventh day before is a holiday)" reads against that list. So under the rule's own text, a landlord could serve on Columbus Day for the next Monday's return and be late.
   - The VERIFIED `crt-co-kc-closures` ("Rule 306's list also names Columbus Day (the second Monday in October)") and `crt-co-den-closures-vs-legal-holidays` already settle this; this row misapplies it.
2. **(MINOR) The 24-11-101 list is narrower than the statute.** Fixed-date holidays that fall on a Monday are left out: January 1 (2029), June 19 (2028), July 4, November 11 and December 25 (2028). So are days the governor or President appoints. Any of these can be the only Monday in the window. The course's "isn't a legal holiday" still covers them, but the rule's list reads as complete.
3. **(MINOR) Who issues the summons.**
   - 13-40-111(1) and C.R.C.P. 303.1(b) have the clerk (or the landlord's attorney) issue it, and only after the case is docketed.
   - The course has the landlord "put on the summons" a Monday 7 to 14 days "after the summons issues". With a mailed complaint, which the clerk row allows, that day isn't known in advance. The VERIFIED Moffat and Fremont rows use the date on the summons as issued.
4. **(MINOR) The victim-survivor exception to posting.** The row's quote has 13-40-112(2)'s "Except as provided in subsection (1)", but the rule says only that "posting is allowed only after diligent effort at personal service". 112(1) bars posting on a tenant who has given written or actual notice of being a victim-survivor: such a tenant "shall only" be served personally. The course doesn't say this.

Replace:
> and a Monday observed for a holiday that falls on a Sunday (C.R.S. 24-11-101(1)-(2));
with:
> a Monday observed for a holiday that falls on a Sunday, a holiday on a fixed date (January 1, June 19, July 4, November 11 or December 25) that falls on a Monday, and any day the governor or the President appoints as a day of fasting, prayer or thanksgiving (C.R.S. 24-11-101(1)-(2));

Replace:
> (C.R.C.P. 306(a); co-rule-306-a-time-computation), so for a Monday return a week after a Monday holiday, service is due by the Friday before the holiday;
with:
> (C.R.C.P. 306(a); co-rule-306-a-time-computation); Rule 306(a)(2)'s own list of legal holidays still names Columbus Day, the second Monday in October, which isn't a legal holiday under 24-11-101 (Frances Xavier Cabrini day, the first Monday, is), so for this count the second Monday in October is treated as a holiday too (as crt-co-kc-closures and crt-co-den-closures-vs-legal-holidays state); so for a Monday return a week after a Monday holiday (the second Monday in October included), service is due by the Friday before the holiday;

Replace:
> (by the Friday before when the seventh day before is a holiday)
with:
> (by the Friday before when the seventh day before is a legal holiday under 24-11-101 or Rule 306(a)(2), the second Monday in October included, or a day the court is closed)

Replace:
> in an eviction the summons sets the place, day and time of the return,
with:
> in an eviction the clerk (or the landlord's attorney) issues the summons only after the case is docketed (C.R.C.P. 303.1(b); co-rule-303-1-fed-summons-issue), and the summons sets the place, day and time of the return,

Replace:
> posting is allowed only after diligent effort at personal service,
with:
> posting is allowed only after diligent effort at personal service, and never on a tenant who has given the landlord written or actual notice of being a victim-survivor of unlawful sexual behavior, stalking, domestic violence or domestic abuse, who may be served only personally (13-40-112(1)),

Replace:
> in an eviction, put on the summons the latest Monday
with:
> in an eviction, file at the clerk's window if you can (the window runs from the day the clerk issues the summons, which isn't known in advance for a mailed complaint), use the return date on the summons as issued, and where you fill it in, put on the summons the latest Monday

Replace:
> mail the summons and complaint first-class yourself by the next business day after filing;
with:
> mail the summons and complaint first-class yourself by the next business day after filing; if a tenant has given you written or actual notice of being a victim-survivor, have that tenant served only personally, never by posting;

Replace:
> the twenty-fifth day of December, observed as Christmas Day, and any other day except Saturday or Sunday when the court is closed.
with:
> the second Monday in October, observed as Columbus Day; [...] the twenty-fifth day of December, observed as Christmas Day, and any other day except Saturday or Sunday when the court is closed.

Replace:
> the third Monday in January, which shall be observed as the birthday of Dr. Martin Luther King, Jr.;
with:
> The first day of January, commonly called New Year's day; the third Monday in January, which shall be observed as the birthday of Dr. Martin Luther King, Jr.;

Replace:
> the last Monday in May, commonly called Memorial day; [...]
with:
> the last Monday in May, commonly called Memorial day; the nineteenth day of June, commonly called Juneteenth; the fourth day of July, commonly called Independence day; [...]

Replace:
> commonly called Frances Xavier Cabrini day; [...] In case any of said holidays
with:
> commonly called Frances Xavier Cabrini day; the eleventh day of November, commonly called Veterans' day; the fourth Thursday in November, commonly called Thanksgiving day; the twenty-fifth day of December, commonly called Christmas day; and any day appointed or recommended by the governor of this state or the president of the United States as a day of fasting or prayer or thanksgiving, are hereby declared to be legal holidays [...] In case any of said holidays

Replace:
> [...] Except as provided in subsection (1) of this section, if personal service
with:
> [...] A summons and amended summons may be issued by the clerk or an attorney of record against any defendant at any time after the case has been docketed, and when issued by an attorney, it must be filed with the court no later than 7 days in advance of the return date. All process shall be issued by the clerk except as otherwise provided by these rules. [...] If a defendant provides the plaintiff with written or actual notice that the defendant is a victim-survivor of unlawful sexual behavior, stalking, domestic violence, or domestic abuse, the plaintiff shall only perfect service through personal service to the defendant who provided the written or actual notice. [...] Except as provided in subsection (1) of this section, if personal service

Replace:
> 13-40-112(2)-(3),
with:
> 13-40-112(1)-(3),

Replace:
> C.R.C.P. 304(b)(2), (c), 306(a)
with:
> C.R.C.P. 303.1(b), 304(b)(2), (c), 306(a)

Replace:
> C.R.C.P. 304, 306, 312 and 355 from rules/lexis/
with:
> C.R.C.P. 303.1, 304, 306, 312 and 355 from rules/lexis/

Each old text occurs once in the row (machine-checked). The quote additions are verbatim:
- Rule 306(a)(2)'s Columbus Day line and Rule 303.1(b), from `rules/lexis/` (rule text);
- 24-11-101(1)'s fixed-date holidays and the governor's days, from the 2026 title 24, annotations cut;
- 13-40-112(1), from the 2026 title 13, annotations cut.

### crt-co-chaffee-remote: OK

These match the virtual page:
- the prior-approval sentence and the livestream warning;
- Courtroom 1 (2660 472 2860), CPDV (2664 037 2255) and 720-650-7664.

These match the county page:
- the "directed by the court to participate remotely" line;
- the technical-difficulties line;
- the livestream note;
- the recording prohibition.

The 20-03 lines (paragraphs 6 and 13) match the PDF, and 22-02's supersession is applied rightly.

These are stated rightly:
- 13-40-113.5(1)(a), with the 48-hour discretion; 113.5(2); 113(4)(c), only after an answer;
- Rule 343(i).

The conflict is stated with the statute controlling, and the outside-eviction branch points to `co-cjd-23-03-trials-in-person`. The course is safe under every reading: no connection information by the day before means be ready in person, as in the VERIFIED Fremont, Lake and Moffat rows. Calling the clerk on a disconnection is the reconnect contact the drafting allows.

### crt-co-chaffee-self-help: OK

These match the sources:
- Lori Hale's entries (ext. 30434, Chaffee, Custer and Park; facilitator for Chaffee and Park) and the "educating ... within legal limitations" sentence;
- the county page's "Park County Family Court Facilitator" line;
- the Self-Help page's link list;
- the Ask an Attorney flyer ("Landlord/Tenant Issues", "Free 15 minutes", phone or zoom, the sign-up emails, the 11th JD Access to Justice Committee);
- the CLS memo (December 15, 2025; January-April 2026; Salida every Friday except the first, 9-11; "*Dates are subject to change*"; (719)539-4251);
- the October 16, 2026 Legal Resource Day flyer (streamed to Chaffee; "Evictions: Landlord Overview"; 20-minute in-person sessions; pre-register with Lori Hale).

**Question 4:** the handling is right. The row states the ended schedule with its dates and points to the office number, with "which sets its own intake days". It doesn't present the January-April schedule as current. The course asks the coordinator only for forms and procedure, and points the landlord to the Ask an Attorney sign-up. Nothing sends the landlord to the clerk with questions.

### crt-co-chaffee-mediation-not-published: OK

The Important Links and Self-Help lines match. Listing page p5 confirms 10-02's title ("District Plan for Handling Dependency and Neglect Cases"), and nothing on mediation in civil cases is on the listing.

13-40-110(1)(a)(I)-(III) and (d) are stated rightly:
- the three affidavit grounds;
- the "complainant is" 501(c)(3) and five-or-fewer exemptions;
- the affirmative defense and dismissal without prejudice.

"Mandatory mediation doesn't wait for the tenant to ask" follows the settled Morgan point. The course (written inquiry first; ODR mediation before filing where the tenant receives the benefits; a truthful affidavit) is safe.

### crt-co-chaffee-courthouse-security: MINOR (18-05's law-enforcement exception)

These match: the listing lines (p6 for 02-02, p2 for 18-05), 02-02's items 1, 4 and 6 and its effective-date sentence, and 18-05's quoted orders and sign.

**Question 1: the 02-02 / 18-05 reading is sized right.**
- Both are the chief judge's directives. 18-05 is later (amended effective April 29, 2025) and reaches "any courthouse in the 11th Judicial District". 02-02 lasts only "until modified by the Chief Judge of the District". So taking 18-05 as governing is the cautious reading.
- Leaving full displacement "for the courts" is right, since 18-05 doesn't name 02-02.
- The course (expect screening even at the clerk's window) is safe under either reading.
- 19-01 is rightly confined to the Fremont County Justice Center.

**The 18-12-105.3 point is stated at the right width.** I read the section whole:
- (1)(c) and the "adjacent parking areas";
- the (2)(e) exception, for a concealed handgun in the adjacent parking area only;
- (3), a class 1 misdemeanor;
- (5), secure storage in a vehicle.

The sign's "return them to your motor vehicle" fits only a permit holder's concealed handgun or a firearm that stays stored. The statute controls over a walk back across the lot. The course ("leave any firearm ... secured in your vehicle, or at home, before you arrive") is safe.

One problem. The row reports 18-05's carve-back ("officers at a proceeding in which they ... are litigants aren't in the actual performance of their duties") without the exception it carves back from. Officers "engaged in the actual performance of their duties are excepted", subject to the presiding judicial officer's prior authorization for a courtroom, which 18-05 also applies to attorneys. Read alone, the carve-back is narrower than the directive.

Replace:
> that law enforcement officers at a proceeding in which they, close friends or family members are litigants aren't in the actual performance of their duties,
with:
> that law enforcement officers engaged in the actual performance of their duties are excepted (whether one may bring a weapon into a courtroom is for the presiding judicial officer, with prior authorization, as for attorneys), but officers at a proceeding in which they, close friends or family members are litigants aren't in the actual performance of their duties,

Replace:
> [...] Law enforcement officers who are present in a courthouse
with:
> [...] All law enforcement officers engaged in the actual performance of their duties are excepted from these Orders. However, whether such persons are allowed into any courtroom in possession of any firearm or other weapon shall be in the sole discretion of the judicial officer presiding in that courtroom. Prior authorization from the presiding judicial officer is required. This provision applies not only to law enforcement officers, but also to attorneys. Law enforcement officers who are present in a courthouse

The added quote is contiguous text in 18-05 page 2 (verbatim in the PDF text and in `txt/cjo-18-05.txt`). The citation already names 18-05.

### crt-co-chaffee-sc-not-published: OK

These match: the search page, the returns line, the Judges and Staff entries and the virtual page's prior-approval sentence.

These are stated rightly:
- 13-6-410 (the statute controls over 18-03 for small claims appeals, as in the VERIFIED district row);
- 13-6-411.5(1)-(2), with the "for the courts" reading of (2) and lesson 6, as in the VERIFIED Moffat and Lake rows;
- C.R.C.P. 504(a)-(c): 15 days; the clerk's certified mail within three days; personal service under 304(c), (d), (e);
- 507; 511(b), with the "at least seven days" wording the notes explain;
- 515(a).

The part 1 range (38-12-101 to -106) matches the title 38 headings (102.5 deposits, 103-104 return, 105 late fees, 106 pet deposits and rent).

The course is safe:
- Re-serving if the certified mail isn't delivered is safe. Under 504(c)(2), a refusal is already service, so the extra service is only belt-and-braces.
- There's no sheriff fee or timing (none read), and the venue course has no nonresident or plaintiff's-county option.

---

## Contact edits

None. The seven Chaffee rows (lines 222-228 of `court-contacts-CO.csv`) are identical to `chaffee/CONTACTS-PROPOSED.csv` (compared field by field). They match the saved pages:
- the clerk and small claims clerk rows: address, P.O. Box 279, 719-539-2561, the email and both faxes noted as general-questions contacts, the hours and closures, the D11 payment lines, Laughlin x30424, the Monday 10:00 a.m. returns;
- the self-help rows: Lori Hale, ext. 30434, Chaffee, Custer and Park; the Ask an Attorney sign-up; CLS (719) 539-4251 with the memo's dates;
- the county courthouse row: Courtroom 1, 2660 472 2860, CPDV 2664 037 2255, 720-650-7664, the prior-approval line with 113.5(1)(a), 18-05;
- the district clerk and courthouse rows: Vise, Division 2, Courtroom 2, 2661 995 9163; Hunter 719-836-2940, 2661 223 9575; Morando, Division 1, 2662 551 7926; 07-03 and 08-03.

Lead, not an edit: the hours fields read the pages' "daily except for State Holidays" as "Monday-Friday". That is the natural reading for a court office, but it isn't the pages' wording; Summit's round 1 quoted the page's words in a similar case. It's harmless, so it isn't listed as an edit.

---

## Spot-check

Five high-stakes rules, read against the official text:
1. **C.R.S. 13-40-111(1) and 13-40-112(1)-(4).**
   - The return is 7 to 14 days after the summons issues.
   - There's no default for possession before the close of business on the return day.
   - Personal service only for a victim-survivor who gave written or actual notice.
   - Posting only after diligent effort, and first-class mailing by the next business day after filing.
   - Service at least seven days before the appearance.
   - "Business days" exclude legal holidays.

   The returns row matches with the fixes above.
2. **C.R.C.P. 306(a)(1)-(2), C.R.C.P. 303.1(b), and C.R.S. 24-11-101(1)-(2) and 24-11-110.**
   - Backward counting before an event.
   - Rule 306's list, including Columbus Day (the second Monday in October) and court closure days.
   - The statute's list, with Cabrini Day, Juneteenth and the Sunday-to-Monday rule.
   - Continuance to the next day, or the next full business day, at the same time and place.
   - Process may be served on a holiday.
   - The clerk issues process for a party without an attorney, only after docketing.

   The returns row matches only with the SERIOUS fix.
3. **C.R.S. 13-40-113.5(1)(a), (b), (e) and (2), with 13-40-113(4)(c).**
   - The choice to appear in person or remotely, with the 48-hour discretion.
   - E-filing for a self-represented party, and free service of a tenant's paper filing.
   - The disconnection steps and no default.

   The remote and clerk-filing rows match.
4. **C.R.S. 18-12-105.3(1)(c), (2), (3), (5), with Directives 02-02 and 18-05.**
   - A courthouse and its adjacent parking areas.
   - The exceptions, with (2)(e) limited to a concealed handgun in the parking area.
   - Class 1 misdemeanor; secure storage in a vehicle.

   The security row matches, with the 18-05 fix above.
5. **C.R.S. 13-6-411.5(1)-(3) and C.R.C.P. 504(a)-(c), with C.R.S. 13-40-110(1)(a), (d).**
   - Small claims venue where a defendant resides, works, studies or has a business office; the part 1 property-county option.
   - The waiver by defending on the merits.
   - 15 days' service; the clerk's certified mail within three days; refusal counts as service.
   - The mediation affidavit grounds and the affirmative defense.

   The small claims and mediation rows match.
