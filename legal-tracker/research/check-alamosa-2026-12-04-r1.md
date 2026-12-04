# Independent check, round 1: Alamosa County Court, Small Claims Division, 12th JD

Staging file: `legal-tracker/research/staging/court-alamosa.csv` (16 rows, all NEEDS_REVIEW). I checked it on 2026-12-04 from disk only. I fetched nothing and edited nothing but this report. I didn't draft the rows. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 16 checked. OK 7, MINOR 8, SERIOUS 1** (24 edits).

SERIOUS: `crt-co-alamosa-mediation-not-published` (states that pre-filing mediation is required for a benefits tenant "who asks"; the statute's test is the tenant receiving the benefits, unless the tenant didn't disclose them in answer to the landlord's written inquiry, and a missed mediation gets the case dismissed).

MINOR: `crt-co-12jd-which-orders-govern` (63 listed items, not 62; superseded COVID orders did touch eviction hearings; 2020-07's statute is repealed), `crt-co-12jd-ao-2016-06-closures` (backward-counted deadlines), `crt-co-12jd-devices` (the law enforcement exception dropped; a judicial officer's power narrowed), `crt-co-12jd-ao-2020-01-civility` ("a district court case" says more than the order), `crt-co-12jd-transcripts-recordings` (the appellant's record fee deposit), `crt-co-12jd-exhibits` (who may petition to dispose of exhibits), `crt-co-alamosa-sheriff-not-published` (mailing and victim-survivor steps; the fee course tied to 30-1-106(1)), `crt-co-alamosa-sc-not-published` ("at least" seven days, as the VERIFIED 511(b) row).

What I did:
- **Quotes.** My own script (not the drafter's): each quote split on `[...]`, NFKC, curly quotes and dashes folded, whitespace collapsed. Sources: `courts/alamosa/txt/` (including the `.ocr.txt` files), the Douglas e-filing page text, every `rules/lexis/` file cut at its first "Annotations"/"ANNOTATION" line, and C.R.S. 2026 titles 13, 18 and 30 with every ANNOTATION block (to the next section heading) and the page headers removed. **All 165 pieces found in page, order, rule or statute text; none only in an annotation.** Negative test, all missed as they should be: "at least ten days before the day for appearance", "Return Dates are set on Thursdays", "a fee of $25.00 per document", "Expedited (14 days)", "Monday through Friday 7:00 am to 5:30 pm", and the Rule 306 comment "Under the Rule of Seven, a day is a day" (flagged by the script as present only in the annotation part). I applied this report's edits to a scratch copy: every "old" text occurs exactly once in its row and field, and all 170 pieces of the fixed rows are found the same way.
- **Page images.** I viewed `alamosa/ocr/media-17297/p-1.png` (2003-06) and `alamosa/ocr/media-17341/p-1.png` (2011-04). 2003-06 reads "Commencing immediately the Courts of the 12th Judicial District will not accept filings by fax." and "Dated this 27th day of August 2003."; the quote's cut at "12" is right (OCR "12™"). 2011-04 reads "Amended September 9, 2011", the public hours "8:00 a.m. to 12 o'clock noon and 1:00 p.m. to 4:00 p.m." and the 5:00 p.m. line exactly as quoted. The drafter's OCR question is settled: the quotes match the images.
- **Orders read in full** (text layer): 2024-02, 2021-01, 2020-09 (FED lines), 2020-07, 2020-03 (FED lines), 2020-01, 2017-02, 2017-01, 2016-06, 2015-02, 2013-03, 2012-03, 2011-02, 2010-01, 2005-06; the Transcript Ordering Policy, the jury brochure, the clinic slides (mediation, ODR, writ and answer slides), the county, location, self-help, judges and staff, virtual courtrooms and Sheriff pages, and all 7 listing pages.
- **Higher law read** (official 2026 C.R.S. on disk, annotations cut; rule text only for the C.R.C.P.): 13-6-410; 13-40-110(1)(a)-(d); 111(1); 112 (all); 113(1), (4)(a)-(c); 113.5 (all); 13-71-144(1); 13-71-145; 30-1-106 and 107; 24-33.5-704.3 (repeal note); C.R.C.P. 304(g)(1), 411 (rule text), 507, 511(b). Statewide rows compared: `co-rule-411-a-notice-of-appeal-bond`, `co-rule-519-small-claims-appeal`, `co-cjd-23-03-trials-in-person`, `co-form-jdf102-jury-fee-nonrefundable`, `crt-co-mediation-affidavit`, `co-form-mandatory-mediation-odr`, `crt-co-summons-service`, `co-rule-306-a-time-computation`, `co-cjd-06-03-interpreters-parties`, `co-cjd-13-01-self-help-limits`; VERIFIED county rows `crt-co-otero-self-help`, `crt-co-otero-civil-return-dates`, `crt-co-otero-sc-not-published`, `crt-co-montrose-returns-not-published`.
- **Pointer ids.** Every `crt-`, `co-` and `edu-` id in `rule`, `notes`, `citation` and `lease_row` exists; every one outside the staging file is VERIFIED (machine-checked).
- **Conflicts.** Sized no wider than the texts, the statute controlling in each: the virtual page's prior approval and the brochure's in-person jury line, both against 13-40-113.5(1)(a) and limited to residential actions in county court (113.5(1)'s opening words); the fee-waiver e-filing bar against 113.5(1)(b), left to the courts with a course (be ready to file on paper) that works either way. The differences (orders' hours vs. pages' hours; 2010-01 vs. 2024-02; small claims as "e-filed" cases; the coordinator's two first names; the slides' "JDF 103") are rightly not called conflicts, and each row's course meets both readings. No lower layer switches off a higher one.
- **Plain words; the clerk.** `rule` carries no process words beyond row ids and the site-search sentences the VERIFIED rows also carry. No row sends the landlord to the clerk for an answer or tells them to research the court: the closures row's "call the clerk ... or go to the window" is 2016-06's own rescheduling step; the remote row's "get the court's approval" is the page's own rule outside 113.5; the sheriff page's "can be researched" is quoted as the page's words.
- **Notes.** All current for a first check ("no independent check yet").

**Drafter's questions, settled:**
1. **Jury brochure.** Rightly a conflict: 113.5(1)(a) says "at any ... trial", and the brochure's "Parties cannot appear virtually for a jury trial" can't remove that choice in a residential county court eviction; elsewhere it fits `co-cjd-23-03-trials-in-person`. The Word comment is part of the published file but not the brochure's text; it belongs in `notes` only, as it is (a lead, not a rule).
2. **Hours.** Sized rightly as a difference, not a conflict. Reliance on 2021-01 is justified by its text: its counter hours repeat 2011-04 (a non-COVID order still listed, read on the image), so nothing turns on whether 2021-01 is still in force; the course (8 to noon, 1 to 4) meets the orders and the pages' 8 to 5 alike.
3. **Mediation slides.** Quoting them is fine: they are labeled court-hosted education, the row relies on them for no rule, and the course stays within "follow the court's papers". But the row's statewide summary of when mediation is required is wrong (SERIOUS, below).
4. **Sheriff fee course.** "Paying its fee when you deliver the papers" states no amount and no sheriff practice; it is a safe course, and C.R.S. 30-1-106(1) (no refusal "when offered or tendered the fees allowed by law") supports offering the fee with the papers. Fix below ties it to that section and adds the steps the course left out.
5. **2020-07.** No row. The order runs "for the duration of SB20-211"; the official 2026 text shows SB 20-211's operative section, C.R.S. 24-33.5-704.3, repealed (its subsection (6) repealed it effective September 1, 2022). Its term has ended. Notes fix below.
6. **OCR.** Settled above: 2003-06 and 2011-04 quotes match the page images.

---

## FINDINGS

### crt-co-12jd-which-orders-govern: MINOR (63 items; the COVID orders on eviction hearings; 2020-07's statute)

The seven listing pages hold 63 items (10 + 10 + 10 + 10 + 10 + 10 + 3, each with its own date line and all six county tags; no title repeats), not 62. And "None is on eviction or small claims procedure" isn't quite so: 2020-03 set FED return dates "on or after" June 1, 2020, and 2020-09 listed "FED related hearings" among in-person matters; 2021-01 "amends or supersedes CJAO 2020-03, CJAO 2020-06, CJAO 2020-09". None in force is on eviction procedure.

Replace:
> holds 62 items (2003-2025)
with:
> holds 63 items (2003-2025)

Replace:
> None is on eviction or small claims procedure.
with:
> None in force is on eviction or small claims procedure (the COVID orders 2020-03 and 2020-09, which dealt with eviction return dates and hearings, were superseded by 2021-01).

In `notes`, replace:
> (62 items;
with:
> (63 items;

In `notes`, replace:
> SB 20-211's text and duration weren't read, so no row states it)
with:
> SB 20-211's operative section, C.R.S. 24-33.5-704.3, is shown in the official 2026 text as repealed (its own subsection (6) repealed it effective September 1, 2022), so the order's term has ended and no row states it)

(The decision log's "62 items" and "33 listed orders read by title only" should become 63 and 34 at sync.)

### crt-co-12jd-filing-efiling-hours: OK

2017-01 read in full (effective dates, paper file, counsel's duties, self-represented paper filing at no charge, the $50.00 fee after notice); 305.5(o) matches; 2003-06 and 2011-04 match their images; 2021-01's counter line matches; the pages' 8 to 5 match. 113.5(1)(b) is quoted in full.

### crt-co-12jd-ao-2016-06-closures: MINOR (a deadline counted back from an event)

The order matches (effective September 1, 2016, as `effective_date` has it). The row's course "count a closed day as a legal holiday for deadlines" is right under 306(a)(2), but for a period counted back from an event, a closure on its last day moves the deadline earlier (306(a)(1): "backward when measured before an event"), and an emergency closure isn't known in advance. The landlord needs to know not to leave such a step to its last day (compare the VERIFIED `crt-co-otero-closures`).

Replace:
> count a closed day as a legal holiday for deadlines;
with:
> count a closed day as a legal holiday for deadlines, remembering that for a period counted back from an event (such as service at least 7 days before a return) a closure on the last day moves the deadline earlier, so don't leave such a step to its last day;

### crt-co-12jd-devices: MINOR (the law enforcement exception; a judicial officer's power)

Two narrowings of 2024-02, the same two the Otero round 3 found in the 16th JD order:
- Section 4's ban opens "Except for authorized law enforcement officers", which the rule drops and the quote starts after.
- The order doesn't limit judicial officers' orders "inside their courtrooms or in matters pending before them", and "An individual judicial officer may also further restrict or expand the use and possession of electronic devices in Court Facilities". The rule narrows this to "their courtroom".

The 2010-01 difference is sized rightly (2024-02 doesn't say it replaces 2010-01), and the course meets both.

Replace:
> GoPro cameras, body-worn cameras and hidden recording devices are banned;
with:
> GoPro cameras, body-worn cameras and hidden recording devices are banned, except for authorized law enforcement officers;

Replace:
> and each judge may restrict or expand device use in their courtroom.
with:
> and a judicial officer may issue orders on devices in their courtroom or in a case before them, and may further restrict or expand device use in the court facilities.

In `quote`, replace:
> [...] the following electronic devices are strictly prohibited in the Court Facilities
with:
> [...] Except for authorized law enforcement officers, the following electronic devices are strictly prohibited in the Court Facilities

In `quote`, replace:
> governing the use of electronic devices inside their courtrooms [...] 8th day
with:
> governing the use of electronic devices inside their courtrooms or in matters pending before them. An individual judicial officer may also further restrict or expand the use and possession of electronic devices in Court Facilities [...] 8th day

### crt-co-12jd-ao-2020-01-civility: MINOR ("a district court case")

The order matches, read in full. Its paragraph 4 reaches "cases governed by the Rules of Civil Procedure"; it doesn't say district court only. The rules it names (C.R.C.P. 16, 37, 121) are district court rules, as the notes say, but the rule's "(a district court case)" states as the order's scope what is only the drafter's reading. Say what the order names instead.

Replace:
> if you have an attorney in a case under the Rules of Civil Procedure (a district court case), expect
with:
> if you have an attorney in a case under the Rules of Civil Procedure (the order names C.R.C.P. 16, 37 and 121, district court rules), expect

### crt-co-12jd-courthouse-conduct: OK

2013-03 (paragraphs 1, 2, 5, 6 and recital A) and 2012-03 match. The notes' building point is right: the course meets 2012-03 either way.

### crt-co-12jd-transcripts-recordings: MINOR (the appellant's record fee deposit)

2005-06, 2003-09, 2011-02 and the policy match; 13-6-410 and 411(b) are quoted rightly. The course for a non-small-claims appeal leaves out what Rule 411 itself requires of the appellant: the county court stops proceedings upon the notice, the bond "and the deposit by the appellant of an estimated fee in advance for preparing the record" (411(a)), and the clerk prepares the record "Upon the deposit of the estimated record fee" (411(b)). The Montrose round 1 made the same addition. The course also reads as if every landlord in an appeal orders a transcript; it is the appealing party's step.

Replace:
> in any other appeal, file JDF 4 at once
with:
> in any other appeal you bring, deposit the estimated record fee with the county court clerk when you file the notice of appeal (C.R.C.P. 411(a)-(b)), file JDF 4 at once

In `quote`, replace:
> under the supervision of the clerk, within 42 days after the filing of the notice of appeal.
with:
> under the supervision of the clerk, within 42 days after the filing of the notice of appeal. [...] Upon filing of the notice of appeal, the posting and approval of the bond, and the deposit by the appellant of an estimated fee in advance for preparing the record, the county court shall discontinue all further proceedings and recall any execution issued. [...] Upon the deposit of the estimated record fee, the clerk of the court shall prepare and issue as soon as may be possible a record of the proceedings in the county court

In `citation`, replace:
> C.R.S. 13-6-410; C.R.C.P. 411(b)
with:
> C.R.S. 13-6-410; C.R.C.P. 411(a)-(b)

### crt-co-12jd-exhibits: MINOR (who may petition)

2017-02 and 2015-02 match, read in full; the e-filed reading is left open rightly, and the course works under either. One sizing: paragraph 6 lets "The district attorney, defense counsel, or attorney for submitting party" petition, not any party.

Replace:
> in civil cases a party may petition to dispose of them 30 days after the appeal period following a final judgment;
with:
> in civil cases the submitting party's attorney may petition the court to allow their return to owners or destruction 30 days after the appeal period following a final judgment;

### crt-co-12jd-jury-brochure: OK

The brochure matches, read in full (the "are be held" is in the original). 13-71-144(1)(b)-(c) with both fee versions and the waiver line, 13-71-145 and 113.5(1)(a) are quoted rightly. The conflict is limited to a residential action in county court; outside it the brochure fits `co-cjd-23-03-trials-in-person`. See question 1.

### crt-co-alamosa-clerk-filing: OK

The location, county and Judges and Staff pages match; the statewide e-filing page's three lines and the opt-in course match the Douglas copy; the primer's fee-waiver line is in its OCR. Matches the VERIFIED Montrose and Otero clerk rows.

### crt-co-alamosa-civil-return-dates: OK

The return line, the two county judges and the site search match. 13-40-111(1) (with the no-default line), 112(3), 113(4)(a) with its exceptions (by pointer) and 312(a) with its 304(e) exception are stated in full. The window point holds (days 7 to 14 are 8 days). Matches the VERIFIED Otero row.

### crt-co-alamosa-remote: OK

The prior-approval and livestream lines, the four codes and the phone number match the Virtual Courtrooms page. 113(4)(c), 113.5(1)(a) and (2) are stated in full; the conflict is sized to residential county court evictions. Matches the VERIFIED Otero and Montrose remote rows.

### crt-co-alamosa-self-help: OK

Both pages, both Mizell names, the clinic line, the links and the panel match. The slides' panel was facilitated by a Colorado Legal Services attorney, as the rule says. The statewide pointers are VERIFIED.

### crt-co-alamosa-mediation-not-published: SERIOUS (when pre-filing mediation is required)

The slides are quoted verbatim and kept as education. But the rule's statewide summary says pre-filing mediation is required for "a tenant receiving SSI, SSDI or TANF benefits who asks". C.R.S. 13-40-110(1)(a) doesn't make it turn on the tenant asking: mediation is required when the tenant receives SSI, SSDI or Colorado Works cash assistance, unless the tenant "Did not disclose or declined to disclose in writing in response to a written inquiry from the complainant" ((1)(a)(II)(A)), or the landlord is exempt ((1)(a)(III)). And "If the affirmative defense is raised and the complainant cannot demonstrate that the requirements were met, the court shall dismiss the case without prejudice" ((1)(d)). A landlord reading "who asks" could skip a required mediation with a tenant who never asked and lose the case. The pointed-to VERIFIED rows (`crt-co-mediation-affidavit`, `co-form-mandatory-mediation-odr`) state it rightly; the row's own words must too. The listing count also changes to 63 (above).

Replace:
> none of the 62 chief judge orders
with:
> none of the 63 chief judge orders

Replace:
> (a tenant receiving SSI, SSDI or TANF benefits who asks, with the exemptions the statute gives;
with:
> (when the tenant receives SSI, SSDI or Colorado Works cash assistance, unless the tenant didn't disclose or declined to disclose that in writing in response to the landlord's written inquiry, or the landlord is a 501(c)(3) nonprofit that offers mediation before filing or has five or fewer single-family rental homes and no more than five total rental units; if the tenant raises a failure to mediate and the landlord can't show the requirements were met, the court dismisses the case without prejudice (C.R.S. 13-40-110(1)(a), (d));

In `quote`, replace:
> Landlord - Tenant: Eviction Clinic Materials Eviction Clinic PowerPoint
with:
> Landlord - Tenant: Eviction Clinic Materials Eviction Clinic PowerPoint [...] The complainant and residential tenant did not participate in mandatory mediation because the residential tenant: (A) Did not disclose or declined to disclose in writing in response to a written inquiry from the complainant [...] If the affirmative defense is raised and the complainant cannot demonstrate that the requirements were met, the court shall dismiss the case without prejudice

In `citation`, replace:
> 12th JD Chief Judge Orders and Directives listing
with:
> 12th JD Chief Judge Orders and Directives listing; C.R.S. 13-40-110(1)(a), (d)

In `notes`, replace:
> (C.R.S. 13-22-311) wasn't read; not stated.
with:
> (C.R.S. 13-22-311) wasn't read; not stated. C.R.S. 13-40-110(1)(a)-(d) read 2026-12-04 in the official 2026 text by the round 1 checker: mandatory mediation turns on the tenant receiving the benefits (and not withholding that in answer to the landlord's written inquiry), not on the tenant asking; the slides' 'they should let the landlord know in writing' and 'five or fewer properties' are education, not the statute's test.

### crt-co-alamosa-sheriff-not-published: MINOR (the mailing and victim-survivor steps; the fee course)

The Sheriff page matches, read in full (address, phone, Monday through Thursday hours, the "unincorporated" and court-questions lines). The landlord course leaves out two service steps the VERIFIED `crt-co-summons-service` states and 13-40-112(1)-(2) require: the landlord's first-class mailing by the next business day after filing, needed if service ends up by posting, and personal service only for a tenant who has given notice of being a victim-survivor (the Otero round 1 made the same addition). And "paying its fee when you deliver the papers" is safe but should rest on 30-1-106(1), not on anything the page says (question 4).

Replace:
> paying its fee when you deliver the papers;
with:
> offering its fee when you deliver the papers, since a sheriff may not refuse to serve when offered the fees allowed by law (C.R.S. 30-1-106(1)); mail a copy of the summons and complaint first-class to the tenant at the premises by the next business day after filing, since that mailing is needed if service ends up being by posting and can't be made later; if a tenant has told you they are a victim-survivor, tell the server that only personal service may be made (crt-co-summons-service);

In `quote`, replace:
> Personal service or service by posting shall be made at least seven days before the day for appearance specified in such summons
with:
> Personal service or service by posting shall be made at least seven days before the day for appearance specified in such summons [...] No sheriff shall refuse to serve any writ, summons, or notice requested by any person entitled to such service, when offered or tendered the fees allowed by law for such service

In `citation`, replace:
> C.R.S. 13-40-112(3)
with:
> C.R.S. 13-40-112(3), 30-1-106(1)

In `notes`, replace:
> Sheriff fees are set by C.R.S. 30-1-104, not read for this row, so no fee is stated.
with:
> Sheriff fees are set by C.R.S. 30-1-104, not read for this row, so no fee is stated. C.R.S. 30-1-106(1) read 2026-12-04 in the official 2026 text by the round 1 checker (no refusal to serve when offered or tendered the lawful fees); it supports offering the fee with the papers, not any amount.

### crt-co-alamosa-sc-not-published: MINOR ("at least")

507, 515(a), 13-6-410 and the two orders' small claims lines match. 511(b) says to "file the objection seven days prior to the first scheduled trial date"; the VERIFIED `co-rule-511-b-small-claims-magistrate` and the Otero round 2 read it as "at least seven days before", which an objection filed earlier also meets.

Replace:
> a party may object in writing seven days before the first scheduled trial date
with:
> a party may object in writing at least seven days before the first scheduled trial date

---

## For round 2

- Check that the SERIOUS mediation fix reads 13-40-110(1)(a)(I)-(III) and (d) in full and matches `crt-co-mediation-affidavit` and `co-form-mandatory-mediation-odr`.
- Check the closures and sheriff course lines against C.R.C.P. 306(a)(1)-(2) and 13-40-112(1)-(3).
- Record round 1 in the notes of every row it changed.
