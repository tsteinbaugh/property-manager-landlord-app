# Independent check, round 1: Douglas County Court, Small Claims Division, 23rd JD, Douglas County Sheriff

Staging file: `legal-tracker/research/staging/court-douglas.csv` (23 rows). Checked 2026-12-03, from disk only (no fetches). The CSV was not edited. The drafter's log and the rows' wording were not taken as given.

**Counts: 23 checked. OK 15, MINOR 7, SERIOUS 1.**

SERIOUS: `crt-co-douglas-sheriff-writ-timing`.

MINOR: `crt-co-douglas-fed-return-deadline`, `crt-co-douglas-civil-return-dates`, `crt-co-douglas-fed-notice-lease-ended`, `crt-co-douglas-fed-notice-habitability-deposit`, `crt-co-douglas-sheriff-writ-fee`, `crt-co-douglas-records-transcripts`, `crt-co-23jd-which-orders-govern`.

What I did for every row:
- **Quotes.** My own script split each quote on `[...]`, collapsed whitespace, folded curly quotes and dashes, dropped `**`, applied NFKC, and searched each piece in `~/court-corpus-build/CO/courts/douglas/txt/`, `~/court-corpus-build/CO/rules/` and the official C.R.S. 2026 titles. 122 of 124 pieces found verbatim. The other two: the letter-spaced writ brochure line (matched only with spaces removed; checked on the page image, below), and the 18th JD CJO 25-01 Arapahoe-only sentence, which is in `arapahoe/txt/cjo-25-01-adopting-prior.raw.txt` lines 226-229 (verbatim; the row's notes say that copy is used).
- **Page images.** `notice-eviction-cases.pdf` (2 pp.), `sheriff-evictions-brochure.pdf` (2 pp.) and `sheriff-writs-brochure.pdf` (2 pp.) rendered at 100 dpi (`pdftoppm -r 100`) and read. Every quote from the three-column notice and the two tri-fold brochures matches the panels, including the writ brochure's justified line, which reads on the page "As soon as the / Writ is issued it is enforceable." The notice's Webex section gives no time for the session (see the return-deadline finding).
- **Related ids.** Every `crt-`/`co-` id named in a rule or notes exists in `court-rules-CO.csv` or the staging file; `edu-post-writ-possessions-co` exists in `lease-clause-library/lease-clauses.csv`. I read the rule text of the pointed-to rows used below.
- **Higher law read in full** (official C.R.S. 2026 on disk): 13-5-123.1; 13-5-123.2; 13-6-311; 13-6-410; 13-32-101(1)(c)(III.5), (IV), (V), (1)(d), (9); 13-40-104(4)(a); 13-40-108; 13-40-111(1)-(6); 13-40-112; 13-40-113; 13-40-113.5; 13-40-114; 13-40-115; 13-40-118; 13-40-122 (whole); 30-1-104(1)(a.5), (h.5), (gg), (1.5), (2); 30-1-105.5; 30-1-109; 38-12-507(2)-(5); 38-12-1302; 38-12-1303 (whole); 38-20-102; 38-20-107; 38-20-116(1)-(2). 18th JD CJO 25-01 (Arapahoe copy), including its list (CJO 12-09 is on it).
- **Court and sheriff documents read in full:** both eviction and money-case notices, both return-date sheets, the FAQ, the self-help sheet and appointment flyer, JDF 4, the records request sheet, the county page (relevant sections), the Virtual Courtrooms page (relevant sections), the e-filing page (relevant sections), the 23rd JD listing (3 pages), CJOs 25-02, 25-21, 25-22, 25-34 and Third Amended 2026-01, the sheriff's Civil, Civil Fees and Civil Process Information Sheet pages, and both brochures.

---

## SERIOUS

### crt-co-douglas-sheriff-writ-timing: SERIOUS

**Source.** C.R.S. 13-40-122(1)(a.5):
> If the writ of restitution concerns a residential tenant who asserts a defense pursuant to section 13-40-104 (4)(a) and provides the required documentation, any filing submitted by the plaintiff that requests a writ must include a statement that identifies the defendant as a victim-survivor of unlawful sexual behavior, stalking, domestic violence, or domestic abuse, and a statement specifying that the writ is not executable for thirty days after entry.

C.R.S. 13-40-122(1)(a):
> If the writ of restitution concerns a residential tenant who receives supplemental security income, social security disability insurance [...] or cash assistance through the Colorado works program [...], the writ must specify that the writ is not executable for thirty days after entry of judgment [...]; except in the case: (I) In which a court has ordered a judgment for possession for a substantial violation pursuant to section 13-40-107.5; or (II) Of a landlord with five or fewer single-family rental homes and no more than five total rental units including any single-family homes.

**What the row says.** The rule text states the victim-survivor 30 days correctly, but the line a landlord acts on is: "For a landlord: ask for the writ (JDF 109, marking the 10-day or 30-day box) no sooner than 48 hours after judgment; schedule the execution with the sheriff for at least 10 days (or 30 days) after the judgment and before the writ expires 49 days after it issued."

**Problem.** The landlord line drops the statement the landlord's own writ request must contain when the tenant raised the victim-survivor defense with documentation (122(1)(a.5); crt-co-writ-timing says the same: "the writ request must say so"). JDF 109's boxes are only 10-day or 30-day (co-form-jdf109-writ-stay), so a landlord following the line would file a request missing a required statement. The line also doesn't say when the 30-day box applies. The rest of the row checks against 13-40-122(1) and 13-40-115(3), and the conflict with the writ brochure's "As soon as the Writ is issued it is enforceable" is real and sized right.

**Replace** the "For a landlord:" sentence **with**:
> For a landlord: ask for the writ (JDF 109) no sooner than 48 hours after judgment, marking the 30-day box if the tenant receives SSI, SSDI or Colorado Works cash assistance (unless the judgment was for a substantial violation or you have five or fewer single-family rental homes and no more than five rental units in all), and otherwise the 10-day box; if the tenant raised the victim-survivor defense with the required documentation, your request for the writ must state that the tenant is a victim-survivor and that the writ is not executable for thirty days after entry, with no small-landlord exception; schedule the execution with the sheriff, in daytime, for at least 10 days (or 30 days) after the judgment and before the writ expires 49 days after it issued.

---

## MINOR

### crt-co-douglas-fed-return-deadline: MINOR

**Source 1.** Notice Regarding Eviction Cases, page 2 ("More Help"):
> If you need more information, you can log on to the virtual/WebEx room listed below. This is not a hearing. A judge will not hear your case. It is an opportunity to review information and ask questions on how to file your Answer or the other options given above.

**Problem 1.** The row says the notice "offers an optional Webex session at the return time". The notice gives no time for the room (checked on the page image); only the room's name ("d18-doug-evictionreturns") suggests the return docket.

**Replace** "The notice offers an optional Webex session at the return time for tenants' questions about answering" **with**:
> The notice offers an optional Webex room for tenants' questions about answering (its name, d18-doug-evictionreturns, suggests the eviction return docket; the notice gives no time)

**Source 2.** C.R.S. 13-40-113(1)(b):
> If the defendant asserts by motion that the defendant did not timely file an answer in writing because the defendant is a victim-survivor of unlawful sexual behavior, stalking, domestic violence, or domestic abuse and did not receive or have a reasonable opportunity to review the summons and complaint or the defendant was otherwise unable to appear, the court shall relieve the defendant from final judgment [...]

**Problem 2.** The row's "and one who shows by motion that they did not answer on time because they did not receive or have a reasonable opportunity to review the summons and complaint, or were otherwise unable to appear, must be relieved" drops the motion's victim-survivor assertion, and "one" reads as tied to a tenant who earlier told the landlord, which the subsection doesn't require.

**Replace** "and one who shows by motion that they did not answer on time because they did not receive or have a reasonable opportunity to review the summons and complaint, or were otherwise unable to appear, must be relieved from the judgment" **with**:
> and a tenant who asserts by motion that they did not answer on time because they are a victim-survivor and did not receive or have a reasonable opportunity to review the summons and complaint, or were otherwise unable to appear, must be relieved from the judgment

### crt-co-douglas-civil-return-dates: MINOR

**Source.** Civil Return on Summons Dates 2027 (`civil-return-dates-2027.raw.txt`):
> Monday, September 12 Judicial Conference
> Tuesday, September 13
> Judicial Conference
> Wednesday, September 14
> Judicial Conference

September 12, 2027 is a Sunday; Monday to Wednesday that week are September 13 to 15.

**Problem.** The notes say "the landlord line avoids those days either way", but the landlord line says only to avoid "a listed holiday or conference day", which by the listed dates would allow Wednesday, September 15, a conference day if the weekday names are right.

**Replace** "(for 2026, not March 16 to 20)" **with**:
> (for 2026, not March 16 to 20; for 2027, not September 12 to 15, since the sheet's Judicial Conference dates and weekday names don't match)

Notes: **replace** "the landlord line avoids those days either way" **with** "the landlord line avoids both readings (September 12 to 15)".

### crt-co-douglas-fed-notice-lease-ended: MINOR

**Source.** C.R.S. 38-12-1303(5)(a):
> A landlord may proceed with a no-fault eviction of a tenant by filing an action under article 40 of title 13 only if the landlord provides proper service of a written notice of the no-fault eviction and the tenant fails to vacate on or before the deadline stated in the notice.

**Problem.** The landlord line ("file only on a listed cause or after a proper no-fault notice") lets a landlord file once the notice is given; the statute requires the notice's deadline to have passed with the tenant still there. The rest of the row checks against 1302(1) and 1303(1)-(3), and the conflict is real and sized right (the notice states a defense rule that leaves out lack of cause for covered tenants).

**Replace** "file only on a listed cause or after a proper no-fault notice (JDF 99 C; crt-co-form-jdf99c-who-is-exempt), and say which in the complaint." **with**:
> file only on a listed cause, or on a no-fault ground after proper service of the no-fault notice and only once its deadline has passed without the tenant leaving (38-12-1303(5)(a); JDF 99 C; crt-co-form-jdf99c-who-is-exempt), and say which in the complaint.

Citation: change "38-12-1303(1)-(3)" to "38-12-1303(1)-(3), (5)".

### crt-co-douglas-fed-notice-habitability-deposit: MINOR

**Source.** C.R.S. 38-12-507(2)(d):
> (I) If a tenant raises a breach of the warranty of habitability as an affirmative defense as described in this subsection (2), the court shall order that the landlord or tenant provide any documentation relevant to the breach of the warranty of habitability that either party requests pursuant to section 13-40-111 (6)(b) to the opposing party no less than ninety-six hours before the day of trial. [...]
> (II) If a landlord fails to provide all relevant documentation, the court shall order a continuance of the trial, and repeated failure by the landlord to provide all relevant documentation may be good cause for appropriate sanctions against the landlord.

**Problem.** The landlord line says "expect a request for documents at least 96 hours before trial". The 96 hours is the deadline for providing the documents, not for the request; a landlord reading the line could wait for a request and miss the delivery deadline, which forces a continuance against them.

**Replace** "expect a request for documents at least 96 hours before trial (38-12-507(2)(d)(I); crt-co-form-jdf108-documents-96-hours)" **with**:
> if the tenant requests documents, the court orders them provided at least 96 hours before trial, and if you don't provide them the court must continue the trial and may limit your documents at trial, so have them ready from the start (38-12-507(2)(d); crt-co-form-jdf108-documents-96-hours)

The rest of the row checks against 38-12-507(2)(a)-(h) and 13-40-118; the conflict (FAQ 7's registry payment "when you file your answer") is real and sized right.

### crt-co-douglas-sheriff-writ-fee: MINOR

**Source.** C.R.S. 30-1-104(1)(gg):
> For service and execution of any writ of restitution or order of possession of premises, besides actual transportation costs necessarily incurred in counties of every class, actual expenses not to exceed two hundred dollars; except that a sheriff may charge for actual expenses in excess of two hundred dollars if the work performed exceeds two hours in duration.

The row itself: "The pages don't say whether the $100 execution fee is part of the $135."

**Problem.** The row then says "The published amounts stay under $200 for an eviction finished in two hours [...] so on their face they fit the cap". That holds only if the $100 is inside the $135. If it is charged on top, $235 for service and execution of an eviction finished within two hours is over the cap (mileage is separate, 30-1-104(2)). The "may not mesh" is sized too small on that reading.

**Replace** "The published amounts stay under $200 for an eviction finished in two hours and add the hourly charge only after that, so on their face they fit the cap; neither page mentions the detailed accounting." **with**:
> If the $100 execution fee is part of the $135, the published amounts stay under $200 for an eviction finished in two hours and add the hourly charge only after that, so on their face they fit the cap; if it is charged on top, $235 for an eviction finished in two hours is more than the $200 the statute allows for service and execution. Neither page mentions the detailed accounting.

The landlord line is safe as written.

### crt-co-douglas-records-transcripts: MINOR

**Source.** C.R.S. 13-6-311(1)(b), (2)(a)-(b) (statewide):
> Upon filing of the notice of appeal, the posting and approval of the bond, and the deposit by the appellant of an estimated fee in advance for preparing the record, the county court shall discontinue all further proceedings [...]
> If the proceedings have been recorded electronically, the transcription of designated evidence and proceedings shall be prepared in the office of the clerk of the county court, either by him or her or under his or her supervision, within forty-two days after the filing of the notice of appeal.
> The clerk shall notify, in writing, the opposing parties of the completion of the record, and the parties have fourteen days within which to file objections.

**Problem.** The row sends a Douglas landlord to `crt-co-kc-ao-2016-a-2-transcripts` for "the county court appeal record deadlines". That row is the 13th JD's (Kit Carson and six other counties) administrative order, district layer; the deadlines in it are statewide statute, and the notes call it "the VERIFIED statewide row". State the statute directly.

**Replace** "the county court appeal record deadlines are in crt-co-kc-ao-2016-a-2-transcripts;" **with**:
> in a county court appeal, the appellant deposits the estimated record fee with the notice of appeal, the designated parts of a recorded proceeding are transcribed in or under the supervision of the county clerk's office within 42 days after the notice of appeal, and the parties have 14 days after the clerk's written notice that the record is complete to object (C.R.S. 13-6-311(1)(b), (2));

Citation: add "13-6-311". Notes: **replace** "13-6-311 and CJD 05-03 as stated in the VERIFIED statewide row" **with** "13-6-311 read in the official 2026 text; CJD 05-03 as stated in the VERIFIED rows".

### crt-co-23jd-which-orders-govern: MINOR

**Source.** The row's own notes: "Read, no row: 25-02 and the Third Amended 26-01 [...], 25-04 [...], 25-27 [...], 25-29 [...], 25-38 [...], 25-11 [...]" and "Not fetched, by title: 25-07, 25-10, 25-12, 25-30, 25-31, 25-35, 25-39/62, 25-40 to 25-45, 25-48". With 25-21, 25-22 and 25-34, ten of the 24 listed orders were read.

**Problem.** The rule says "None of them adopts, continues or rescinds an 18th JD order" of all 24 orders; 14 weren't read. Their titles (jury commissioners, grand jury livestreaming, Elbert prohibited activities, misconduct complaints, firearms, wills, clerk, jury commissioner and probation appointments, probate registrar, CRPP delegation) don't suggest it, but the claim is wider than the documents (item 6). The notes on `crt-co-23jd-cjo-25-21-reporters` ("no 23rd order bars a privately hired reporter in county court or the release of audio") have the same reach.

**Replace** "None of them adopts, continues or rescinds an 18th JD order." **with**:
> None of the ten read (26-01, 25-02, 25-04, 25-11, 25-21, 25-22, 25-27, 25-29, 25-34, 25-38) adopts, continues or rescinds an 18th JD order; the other fourteen, by their titles, are on jury commissioners, grand jury livestreaming, Elbert County prohibited activities, misconduct complaints, firearms, wills, appointments and the probate registrar, and weren't read.

In `crt-co-23jd-cjo-25-21-reporters` notes, **replace** "Unlike the 18th's CJO 12-09, no 23rd order bars" **with** "Unlike the 18th's CJO 12-09, none of the 23rd orders read bars".

The rest of the row matches the documents: 13-5-123.1(1) and 123.2(3) (effective January 14, 2025), CJO 25-01's Arapahoe-only clause (and its list includes CJO 12-09), the listing's dates (26-01 is September 21, 2026; 25-10's "01/14/0025" is a listing typo), and the site search.

---

## OK (15)

- `crt-co-douglas-clerk-filing`: hours, window, mail address, no faxes and the FAQ's e-filing limits match the county page and FAQ Q7; the e-filing page's "only available in domestic relations (DR) and eviction cases" and "cannot be started in CCE" match; 13-40-113.5(1)(b) quoted and stated right. The landlord line is the cautious course.
- `crt-co-douglas-fed-answer-fee`: 13-32-101(1)(c)(V) and 13-40-113.5(1)(c)(II) quoted right; the $80 is (III.5)(B) without the (9) equal justice fee, as the notes say; real conflict, sized right; landlord line correct.
- `crt-co-douglas-fed-notice-continuances`: 13-40-113(4)(a), (a.5) (the 13-40-104(4)(a) defense is the victim-survivor defense), 113.5(2), 114 and 38-12-507(2)(d)(II) read and stated with their conditions; "unless the landlord agrees" is a real conflict; the "more time to move out" FAQ rightly not called one.
- `crt-co-douglas-remote-participation`: county page, Virtual Courtrooms page (prior approval; 720-650-7664; Courtroom 1 no phone-in), notice item 8 and money notice item 8 match; 13-40-113.5(1)(a), (2) stated right and limited to residential county court evictions; landlord line correct.
- `crt-co-douglas-money-case-notice`: fee table, scope lines and answer steps match the notice; $90/$110/$140 = (III.5)(B), (D), (F) + $10, and $95/$115/$145 = (A), (C), (E) + $10, under 13-32-101(9); no small claims fee claimed.
- `crt-co-douglas-self-help`: matches the self-help sheet, appointment flyer and county page (interpreter line).
- `crt-co-douglas-sc-published`: matches the search, sheet, money notice, FAQ and both assignments orders (25-02 Division A small claims; Third Amended 2026-01 lists none). The venue advice stays within co-rule-small-claims-venue-check-before-filing.
- `crt-co-douglas-sheriff-service-request`: matches the Civil page (3:30 p.m., two weeks, no expedited service, Resolution 010-014, treasurer refunds), the Civil Fees page ($35, the 30-1-105.5 sentence, $5 notary for other states) and the information sheet (Douglas addresses only); 30-1-104(1)(a.5), (h.5)(II), 30-1-105.5 and 30-1-109 stated right. The 7-day service warning is right (service window is at most 7 days after issue).
- `crt-co-douglas-sheriff-brochure-service-rules`: brochure quotes match the panels; 13-40-108(1)-(2) and 112(1)-(2), (4) stated with the victim-survivor rules; the day-after mailing is rightly called stricter than the next business day; the landlord line has victim-survivor service, two-day attempts and mailing the day after filing in every case; small claims line within the statewide venue row.
- `crt-co-douglas-sheriff-writ-execution`: matches the writ brochure panels and the Civil page; 13-40-122(1)(b)-(c) stated right.
- `crt-co-douglas-sheriff-removed-property`: brochure quotes match; 13-40-122(2)-(4), 38-20-102(3)(a), 38-20-107(1)-(2) and 38-20-116(1)-(2) stated with their limits (rent and costs not attorney fees, property then on the premises, the excluded items, 30 days plus 15 days' certified notice, the 60-day action, value at least $100); no conflict called for property left at the curb; open questions left to the courts, consistent with the merged Larimer row.
- `crt-co-douglas-sheriff-pets`: brochure quote matches the panel; 13-40-122(2.5) stated in full; real conflict, sized right; landlord line correct.
- `crt-co-23jd-cjo-25-21-reporters` (rule text): matches CJO 2025-21 and Appendix A; C.A.R. 10(b) not stated beyond the order's words. (The notes wording is covered under `crt-co-23jd-which-orders-govern` above.)
- `crt-co-23jd-cjo-25-34-closures`: matches CJO 2025-34 (sections I.A-B, II.A); time computation matches co-rule-306-a-time-computation.
- `crt-co-23jd-cjo-25-22-devices`: matches CJO 2025-22 (courtrooms, hallways, official record, exceptions, violations); C.R.C.P. 107 not stated beyond the order's words.
