# Independent check, round 1: Eagle County Court, Small Claims Division, 5th JD

Staging file: `legal-tracker/research/staging/court-eagle.csv` (14 rows, all NEEDS_REVIEW). I checked it on 2026-12-05 from disk only. I fetched nothing and edited nothing but this report. I didn't draft the rows. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 14 checked. OK 7, MINOR 7, SERIOUS 0** (21 edits in staging; no contact edits).

No SERIOUS findings. The seven MINOR findings:
- **crt-co-5jd-ao-2026-9-exhibits:** The course has the landlord upload exhibit photographs into the case file in every case. Only a residential eviction lets a non-attorney e-file, and not with a fee waiver (the statewide page, as `crt-co-eagle-clerk-filing` quotes it). In a money or small claims case the step can't be done as written.
- **crt-co-eagle-clerk-filing:** The notes call the location pages' boxes "collections hours" and say "the course uses the narrower hours". The boxes are headed "Collections Investigator", and the rule gives the Eagle window as 8 to 5, not the box's 8 to 4. Notes only.
- **crt-co-eagle-returns-not-published:** The notes give 2026-10's district civil split to "Judges Dunkelman and Shamis". CV-9 goes to Judge Fresquez (Division 3). Notes only.
- **crt-co-eagle-sheriff-service-fees:**
  - The refusal-of-service conflict quotes only 30-1-106(1). 106(2)-(3) let a sheriff set up billing accounts for attorneys and collection agencies and suspend billing privileges for nonpayment. The conflict still stands when fees are tendered, but the row should say what (2)-(3) allow.
  - It says the $35 notice "fits". That holds only if a notice to quit is "other writ of process" under (a.5), the point Montezuma round 1 left open both ways.
  - It doesn't measure the $20 kept on a cancellation, or on a notice that wasn't served. (b.5) covers only a return on a summons.
- **crt-co-eagle-sheriff-eviction-papers:** It states summons service as personal or abode service only. Rule 304(d)(1) also allows service at the usual workplace with a supervisor or another person the rule names. That is narrower than the rule. The course stays safe.
- **crt-co-eagle-sheriff-writ:**
  - It says the posted move-out date "about 10 days" after posting "fits" with no condition. That holds only in a 10-day case, not where the writ says 30 days.
  - It doesn't carry (gg)'s $200 cap on actual expenses for work of two hours or less. A standby charge on top of the $185 would break it. The VERIFIED Montezuma row states the cap.
- **crt-co-eagle-sheriff-guides-outdated:**
  - It doesn't measure three of the Facts guide's statements: no notice at the end of a fixed term, the "ten days before the rent is due" no-cause notice (only "apply only to the premises it names"), and notices served by "personally serving or posting".
  - The 2-4-108 hedge leaves "whether weekends drop out" to the courts. No text read drops them: 2-4-108 and C.R.C.P. 306(a)(1) count every day. Its "cautious course" also wouldn't be cautious under the weekends-out reading it leaves open.

What I did:
- **Quotes.** I wrote and ran my own script (`-I`, paths as arguments; in the scratchpad), not the drafter's. Each quote is split on `[...]`, NFKC folded, curly quotes and dashes folded, zero-width spaces dropped, and whitespace collapsed. Three variants: as is; a hyphen at a line break joined; and the hyphen kept with the line joined.
  - Sources: every file in `courts/eagle/txt/` (page text, `media-5609.ocr.txt` and the copied E-Filing for Non-Attorneys page), every OCR page text in `courts/eagle/ocr/`, and every `rules/lexis/*.txt` cut at its first "Annotations"/"ANNOTATION" line. Statutes: C.R.S. 2026 titles 2, 13, 18, 24, 30 and 38, with page headers removed and every ANNOTATION block cut to the next section heading.
  - **All 264 pieces are found, none only in an annotation.** My first run missed the fee-table run "Summons & Complaint *Civil $35.00 ..." in four rows. The cause was zero-width spaces (U+200B) in `sheriff-fees-current.txt` ("Summons & Complaint​"). With them dropped, all four are found. Each piece's source matches its citation:
    - the 2022 rescission only in its OCR text;
    - 2026-9, 2024-6, 2026-10, 2026-12, 2026-13, 2026-14 and 26-8 in their own `media-*.txt`;
    - 18-12 only in title 18, 30-1 only in title 30, 2-4-108 only in title 2, 38-12-1303 only in title 38, and 13-6, 13-32, 13-40, 13-52 and 13-71 only in title 13;
    - 304, 312, 338, 343 and 355 in their own files, and 504, 507, 511 and 515 in the small claims files;
    - the sheriff lines only in the sheriff pages and PDFs, and the court lines in their own pages.
  - **Planted negatives: 18 pieces, all caught.**
    - Annotation-only pieces: title 13's "An actual appearance always cures a", title 30's "This section is penal and must be", and the Rule 304 comment ("Rule 304(g) on the manner of proving service was amended following the adoption in 2018"). A raw-file grep finds each one once, so the cut is what catches them.
    - Near misses: the FED summons at $45.00; Courtroom 1's code as "2664 750 5979"; the staff-meeting closure from 3:00; late charges after 60 days; a $185.00 refund; 13-52-111 "sixty days"; "the plaintiff's property" in 13-6-411.5(2); Rule 511(b) "fourteen days"; Rule 304(c) "sixteen years"; five days' notice to the sheriff for a firearm exhibit; 2-4-108(1) with first and last days swapped; interpreters "two weeks" ahead; El Jebel window "Fridays only 8 a.m."; 113.5(2) rescheduled "remotely"; and 2026-10 with the case-number ranges swapped.
    - A 19th planted piece ("conference, hearing" run together) was found. The statute really reads "conference, hearing"; the row's `[...]` there spans only a page break. So that one wasn't a real negative.
  - With all 21 edits below applied to a scratch copy, all 277 pieces are found (the 264 plus the 13 new ones the edits add). Every "old" text below occurs exactly once in its row and field (machine-checked).
- **Higher law read today** (official 2026 text, annotations cut):
  - C.R.S. 2-4-108 (whole).
  - C.R.S. 13-6-410 and 13-6-411.5 (whole), 13-32-101(1)(c)(V) (both versions), 13-52-111 and 13-71-144 (whole).
  - C.R.S. 13-40-104 (whole), 107 (whole), 107.5 (whole), 108, 110, 111, 112, 113(1)-(4), 113.5, 115, 122 and 123, each whole.
  - C.R.S. 18-12-105.3 (whole) and 18-12-214(3.5).
  - C.R.S. 30-1-101, all of 30-1-104 ((a) to (gg), (1.5) and (2)), 105.5, 106 (whole, including (2) and (3)), 109 and 116.
  - C.R.S. 38-12-1303(1)-(3).
  - C.R.C.P. 304(b)-(d), 306(a), 312(a), 338(a)-(e), 355(a)-(c), 504(a)-(c), 507, 511 and 515(a), rule text only.
  - The nine 5th JD orders the rows rely on: 2026-9, 2026-10, 2026-12, 2026-13, 2026-14, 26-8, 2024-6, the March 7, 2022 rescission (OCR) and 2020-101 (listing only).
  - The sheriff's Civil, Landlord/Tenant and Sales pages, the fee sheet, the information sheet, the 2021 eviction document, and the Landlord-Tenant Facts guide's eviction section (English and Spanish).
- **Pointer ids.** Every `crt-`, `co-` and `edu-` id in `rule`, `notes`, `citation` and `lease_row` exists (machine-checked). The ones outside the staging file are all VERIFIED; the rest are rows of this staging file. ("co-tenants" matched the pattern but is a word.) The ids my edits add exist and are VERIFIED: co-rule-306-a-time-computation, crt-co-form-jdf99b-nonrenewal-periods, crt-co-notice-service-methods. I read the ids the rows lean on, and each says what the row says it does: co-rule-small-claims-venue-check-before-filing, co-rule-small-claims-tenant-left-state-after-filing, co-rule-small-claims-tenant-residence-unknown, co-cjd-23-03-trials-in-person, co-rule-511-b-small-claims-magistrate, co-rule-304-b2-fed-papers-served, co-form-jdf101-attachments, crt-co-fed-court-jurisdiction, co-form-jdf102-return-date-meeting, co-rule-343-i-remote-eviction and crt-co-notice-terminate-periods.
- **Conflicts.** Each conflict the drafter lists has the rule above controlling, and no lower layer switches off a higher one. Conditional conflicts are stated as conditional. Apart from the points above, each is sized no wider than the texts:
  - the 2022 order's Webex discretion and the virtual page's prior approval against 113.5(1)(a), limited to residential county court evictions;
  - 2026-9 against 18-12-105.3, sized to firearms and to (1)(c)'s courthouse;
  - the fee-waiver e-filing bar, left to the courts;
  - the sheriff's refusal, late charge, copies, postage and mileage;
  - the writ mileage, standby and cancellation lines;
  - the execution, levy and sale lines;
  - the outdated documents.
- **Small claims venue.** `crt-co-eagle-sc-not-published` states 13-6-411.5 as it words it: (1) read whole; (2) with "the defendant's property"; (3) left to the VERIFIED row. It leaves a landlord's own use of (2) to the courts, keeps the cautious course and points to `co-rule-small-claims-venue-check-before-filing`. It also says plainly that a tenant who has moved away isn't sued in Eagle because the rental is there. This is the Montezuma round 3 fix, and it is carried over correctly. Neither sheriff guide states small claims venue, so `crt-co-eagle-sheriff-guides-outdated` rightly doesn't measure it.
- **The clerk; plain words.** No row sends the landlord to the clerk for an answer or tells them to research the court. The sheriff steps ("ask the Civil Unit what the $60 and $125 lines and the $75 sale fee cover") are the landlord's own dealings with the officer serving their papers, and 30-1-109 entitles them to a fee bill. The self-help steps match the VERIFIED Montezuma and Morgan rows. `rule` carries no process words beyond row ids and the site-search sentences, which the VERIFIED rows also carry.
- **Housekeeping (no edit given).** Every row's `notes` ends with "Drafted 2026-12-05; no independent check yet." twice. Claude Code rewrites that sentence when it records the rounds, so I give no edit (the text isn't unique within the field).

**The drafter's questions (drafting section):**
1. **`crt-co-eagle-sheriff-service-fees`.**
   - **Refusal over an older balance.** Yes, it is a conflict as sized: refusing "to a person who tenders the fees for the paper at hand". 30-1-106(1) bars refusing service to a person entitled to it "when offered or tendered the fees allowed by law for such service". But the row should also state 106(2)-(3), which the drafter read but didn't use. A sheriff may set up billing accounts for licensed attorneys and collection agencies and "suspend the billing privileges of any entity for nonpayment of a fee". So for an account holder, the sheriff's reservation fits as far as it means requiring prepayment, not refusing service when the fees are tendered (finding below).
   - **The late charge.** Yes, it is rightly a conflict rather than "for the courts". 106(1)'s second clause bars charging, demanding or receiving "any greater sum or compensation or allowance" than the fees allowed by law. 30-1-104 allows none for late payment. 106(3)'s billing procedures name only suspending billing privileges, not a charge. The row should say (3) doesn't provide for it, so the measurement covers the whole section the drafter read.
2. **`crt-co-eagle-sheriff-writ`, mileage.** Yes, it is correctly conditional. The document says mileage is charged "for each round trip to the premises", and the execution line is "(mileage included)". So the separate mileage is the service trip or trips. (gg) allows transportation "once per location for each service or execution". One charge for posting the writ fits; a charge for each attempt or trip at the same location for the same service doesn't. The sheet doesn't say which, so conditional is right.
3. **`crt-co-eagle-sheriff-collection-fees`.**
   - **Arithmetic.** It checks: 1% of $7,500 = $75 ((x), whole-bid reading, as the VERIFIED Delta and Montezuma rows read it); $75 ÷ 7% = about $1,071.43 ((y)'s top band, "over one thousand dollars"); the 6% band tops out at $60, and 5% of $500 is $25.
   - **The $60 lines.** The (j)/(a.5) split is right. (j) ("levying execution", actual expenses with no cap) is the only paragraph naming execution work. Serving a writ or notice apart from a levy is "other writ of process ... not specified", which is (a.5)'s $35. (cc)'s $60 applies only to "serving copy of execution when making levy on shares of stock", so it doesn't change the general split. No edit.
4. **`crt-co-5jd-ao-2026-9-exhibits`.**
   - **Weapons.** Yes, it is sized right. 105.3(1) reaches only "a firearm" (knives and ammunition are the order's own handling rules). (1)(c) is "A courthouse or any other building or portion of a building used for court proceedings", with "adjacent parking areas" in (1)'s lead-in. The (2)(b)-(c) summaries match. (2)(d) names "defense counsel personnel", not a civil plaintiff or plaintiff's counsel, so "a landlord or other civil party who isn't within those exceptions" is right. 214(3.5)(b) is quoted rightly.
   - **The e-filing sentence.** Fair to 113.5(1)(b): either self-represented party "may file ... evidence or additional documentation" electronically in a residential county court eviction, and the order's "Counsel shall be responsible" doesn't say who uploads for a party without one. But the course turns this into an upload step for every case, which a non-attorney can't do by e-filing outside an eviction, or with a fee waiver (finding below).
5. **`crt-co-eagle-sheriff-guides-outdated`, the 2-4-108 hedge.** No, it is wider than the texts. Both texts that could govern count every day:
   - 2-4-108(1)-(2): first day excluded, last day included, a weekend or holiday last day extended.
   - C.R.C.P. 306(a)(1), for a period set "by an applicable statute": "every day shall be counted including holidays, Saturdays or Sundays", per the VERIFIED co-rule-306-a-time-computation.

   What the texts leave open is only whether either section governs a notice served before filing, and both give the same count except for a weekend or holiday last day. The course (every calendar day, past a last day on a weekend or legal holiday) works under both and under a plain count. The guide's weekends-out count has no support in any text read. As worded, though, the row leaves "whether weekends drop out" open, and then calls a course cautious that wouldn't be under that reading. The fix narrows the hedge to what is open (finding below).
6. **`crt-co-eagle-clerk-filing`, El Jebel hours.** Yes for the rule and course, but for a different reason than the notes give. The two figures aren't the same office:
   - The Collections & Payments pages give the clerk's window: "Monday - Friday 8 a.m. - 5 p.m." in Eagle, "Fridays only 9 a.m. - 4 p.m." at El Jebel.
   - The location pages' boxes are headed "Collections Investigator": Eagle "Monday through Friday: 8:00 AM - 4:00PM"; El Jebel "Monday through Friday: 8:00 AM - 5:00PM". The El Jebel Collections page itself puts the Collection Investigator Office at 885 Chambers Ave.

   The rule rightly gives the window hours, which for El Jebel are also the narrower ones. The notes' "the course uses the narrower hours" doesn't fit Eagle, where the rule uses 8 to 5 (finding below).

---

## FINDINGS

### crt-co-5jd-which-orders-govern: OK

These match `cjo-list-p0.txt` and the orders:
- the 9 listing items, titles and dates;
- 2026-12's "may decline", 2026-14's "compromise", and 26-8's acting chief judge;
- the 2022 rescission's Webex sentence (OCR, p-2 text).

"None is an eviction, small claims, civil filing, e-filing, filing fee, closure or courthouse security order" is accurate. 2026-9 and 2024-6 reach trials and recordings and have their own rows, which this row names. The 113.5(1)(a) conflict is limited to residential county court evictions, and the statute controls. The notes on 2026-13's dates and 26-8's "2026-7" match the texts.

### crt-co-5jd-ao-2026-9-exhibits: MINOR (upload step undoable outside an eviction or with a fee waiver)

Every quoted run matches `media-21231.txt` (pages 1 to 4). The summary leaves out only criminal handling (drugs, bio-hazards, cash) and the "except for drugs, weapons or other contraband" in the claim notice, none of which affects a landlord. 18-12-105.3(1)(c), (2), (3), (5) and 214(3.5)(b) are stated rightly (question 4).

One gap in the course. "Upload the photographs into the case file (in an eviction you may e-file them)" applies to every trial. The statewide page the unit relies on says non-attorney e-filing is "only available in domestic relations (DR) and eviction cases" and "Currently, you can't E-File if you have received a fee waiver." In a money or small claims case, a self-represented landlord has no e-filing route to upload them.

Replace:
> and upload the photographs into the case file (in an eviction you may e-file them);
with:
> and upload the photographs into the case file (in a residential eviction you may e-file them through E-Filing for Non-Attorneys, unless you have a fee waiver, which the statewide page says bars e-filing; in a money or small claims case, where that system isn't offered to non-attorneys, bring them to the trial and follow the court's directions for adding them to the file);

In `citation`, replace:
> 18-12-214(3.5)(b), 13-40-113.5(1)(b)
with:
> 18-12-214(3.5)(b), 13-40-113.5(1)(b); statewide E-Filing for Non-Attorneys page

In `quote`, replace:
> evidence or additional documentation, electronically through an e-filing system.
with:
> evidence or additional documentation, electronically through an e-filing system. [...] The system is only available in domestic relations (DR) and eviction cases. [...] Currently, you can't E-File if you have received a fee waiver.

### crt-co-5jd-ao-2024-6-recordings: OK

The quoted runs match `media-13828.txt`. The effective-date difference (April 17 heading, April 15 body) is in the notes. Reading "except for small claims proceedings" as an exception to the no-copies policy follows the sentence's grammar. Pairing it with 13-6-410 ("A tape recording ... shall satisfy any requirements of a transcript for appeal, upon the payment of a nominal fee") is right. The course (a certified transcript for a county court appeal; the recording in small claims) is safe under both.

### crt-co-eagle-clerk-filing: MINOR (notes misdescribe the collections boxes)

The following all match their pages:
- the address, phone, fax, Clerk of Court, hours and staff-meeting closure (`location-eagle.txt`);
- El Jebel's address, phone, fax, hours and "call the Eagle location Monday through Thursday" (`location-el-jebel.txt`);
- the county page's limited-hours line;
- the window hours and payment types (`collections-eagle.txt`, `collections-el-jebel.txt`);
- 2026-10's El Jebel sentence;
- the statewide e-filing lines.

113.5(1)(b), (e) are right, and the fee-waiver point is left to the courts. The course keeps the Logan round 1 fix. Question 6: the rule is right, but the notes' explanation isn't (above).

In `notes`, replace:
> The location pages' Additional Info boxes give different collections hours from the Collections pages (Eagle in person 8:00 AM - 4:00PM; El Jebel 'Monday through Friday: 8:00 AM - 5:00PM' against the Collections page's 'Fridays only 9 a.m. - 4 p.m.'); the course uses the narrower hours.
with:
> The location pages' boxes headed 'Collections Investigator' give other hours (Eagle Monday through Friday 8:00 AM - 4:00 PM; El Jebel Monday through Friday 8:00 AM - 5:00 PM at the El Jebel address, while the El Jebel Collections page puts the Collection Investigator Office at 885 Chambers Ave); they read as the collections investigator's office, not the clerk's window, so the rule gives the Collections pages' window hours ('Monday - Friday 8 a.m. - 5 p.m.' in Eagle, 'Fridays only 9 a.m. - 4 p.m.' at El Jebel), which for El Jebel are also the narrower hours.

### crt-co-eagle-remote: OK

The virtual page's prior-approval sentence, the two county courtrooms' codes and judges, the phone line and the livestream warning match `virtual-courtrooms.txt`. The 2022 order matches its OCR. 113(4)(c), 113.5(1)(a), (2) and 343(i) are stated rightly. The conflict is limited to residential county court evictions, and the statute controls. Outside those cases the page and order apply, with the CJD 23-03 baseline. The course uses the complaint's designation and JDF 105.

### crt-co-eagle-returns-not-published: MINOR (notes: 2026-10's district civil split)

The search results, the two county judges and the empty Magistrate heading (`judges-staff.txt`) match. So do 2026-10 (with the El Jebel footnote's August 1, 2026), 2026-14 and 2026-13 (including the chief judge's "final reassignment determination"). 13-40-111(1), 112(3), 312(a) (with the 312.5 exception), 338(b)-(c) and 13-71-144(1)(b)-(c) (both fee versions) are right. The jury course (pay or waive within 14 days) is the cautious reading, as in Montezuma.

One notes error. 2026-10 assigns district civil cases "CV – 9" to Judge Fresquez (Division 3), "CV – 0" to Judge Shamis and "CV – 1, 2, 3, 4, 5, 6, 7, 8" to Judge Dunkelman.

In `notes`, replace:
> (civil cases by last digit to Judges Dunkelman and Shamis; not restated)
with:
> (civil cases by last digit to Judges Dunkelman, Shamis and Olguin-Fresquez; not restated)

### crt-co-eagle-self-help: OK

These match their pages:
- the coordinator's number, email, Friday hours and Webex details (`eagle-county.txt`);
- Claudia Gallardo for the four counties (`judges-staff.txt`);
- the Resource List's HOUSING and LEGAL headings, Colorado Legal Services, and the interpreter sentences (`media-6652.txt`, lines 70 to 84);
- the Important Links.

The interpreter step matches the VERIFIED Morgan and Montezuma rows.

### crt-co-eagle-mediation-not-published: OK

The listing has no mediation order, and the county page only links Find a Mediator. 13-40-110(1)(a)(I)-(III) and (d) are stated in full and match the VERIFIED Montezuma wording. (1)(b)-(c) are rightly left to the statewide rows.

### crt-co-eagle-sheriff-service-fees: MINOR (30-1-106(2)-(3) left out; the $35 notice stated as fitting under one reading only; $20 cancellation unmeasured)

Every fee line, the payment and mailing lines, the 30-day statement, the envelope, copy, refusal and late-charge lines, and the zone table figures match `sheriff-civil.txt`, `sheriff-fees-current.txt` and `sheriff-info-sheet.txt`. (a.5), (b.5), (c.5), (h.5)(I)-(II), (2), 105.5(1), 106(1), 109 and 116(1) are quoted rightly. The mileage is rightly stated both ways with no conflict on its face. The 30-1-101 note is right: Eagle is a fourth-class county under 30-1-101(1)(d), and the limits used apply "in counties of every class". Three gaps:
- **30-1-106(2)-(3).** The notes say 30-1-106 was read, but only (1) is used. (2)-(3) let a sheriff set up billing accounts for licensed attorneys and collection agencies, and suspend "the billing privileges of any entity for nonpayment of a fee upon demand or other good cause shown". That is the statute's own answer to an unpaid balance: requiring prepayment, not refusing service when the fees are tendered. The conflict stands as sized, but the row should give (2)-(3) so it is no wider than the section (question 1).
- **The $35 notice.** "So the $35 summons, notice, ... fit" takes one reading. A notice to quit is the landlord's own paper. Whether it is "other writ of process" under (a.5) isn't settled by the text. Montezuma round 1 and the VERIFIED Montezuma row give both readings. At $35 it is within (a.5) under the first and unnamed under the second.
- **"Non-Service/Cancellation $20.00".** The row fits the $20 only to a summons not served ((b.5)). The same line is also kept on a cancellation, and on a notice not served. No paragraph names either, as in the VERIFIED Montezuma row ("for the courts").

Replace:
> So the $35 summons, notice, order and interrogatory fees, the $60 subpoena, the $20 non-service fee on a summons and prepayment fit.
with:
> So the $35 summons, order and interrogatory fees, the $60 subpoena, the $20 non-service fee on a summons and prepayment fit; the $35 notice fits (a.5) if a notice to quit is 'other writ of process', and otherwise no paragraph of 30-1-104 names it, which is for the courts; and keeping $20 on a cancellation, or on a notice not served, is named by no paragraph ((b.5) is a return on a summons), also for the courts.

Replace:
> (1) refusing service to a person who tenders the fees for the paper at hand because of an older unpaid balance (30-1-106(1));
with:
> (1) refusing service to a person who tenders the fees for the paper at hand because of an older unpaid balance (30-1-106(1)); a sheriff may set up billing accounts for licensed attorneys and licensed collection agencies and suspend an account's billing privileges for nonpayment (30-1-106(2)-(3)), so it may require such an account holder to prepay, but not refuse service when the fees are tendered;

Replace:
> (2) the 1.5% late charge, which no paragraph of 30-1-104 names (30-1-106(1)).
with:
> (2) the 1.5% late charge, which no paragraph of 30-1-104 names and 30-1-106(3)'s billing procedures don't provide for (30-1-106(1)).

In `citation`, replace:
> 30-1-106(1)
with:
> 30-1-106(1)-(3)

In `quote`, replace:
> nor shall he or she charge, demand, or receive any greater sum or compensation or allowance.
with:
> nor shall he or she charge, demand, or receive any greater sum or compensation or allowance. [...] A sheriff shall have the authority to establish billing accounts for licensed attorneys and licensed collection agencies that have a principal office located in the state. [...] Such procedures may include the ability to suspend the billing privileges of any entity for nonpayment of a fee upon demand or other good cause shown.

### crt-co-eagle-sheriff-eviction-papers: MINOR (Rule 304(d)(1)'s workplace service left out)

The Civil page lines, the information sheet (the caution box, "last possible day of service") and the 2021 document's service statements match. Its "Rule 4" and "(38-40-112)" mis-cites are rightly in the notes. These are stated rightly:
- 13-40-104(1)(d)-(e.5), including the nonresidential and employer-provided three days, the exempt five days, and (e.5)(II)'s residential ten days;
- 107.5(4)(a), 108(1)-(2), 110(3.5), 111(1), 112(1)-(3), 115(1)-(2) and 38-12-1303(1);
- 304(b)(2), (c), 355(a)-(b) and 515(a).

The notice periods carry their exceptions, and the notice course carries the victim-survivor steps (both Montezuma round 1 fixes). The returns course is right.

One point narrower than the rule. "Personally or by leaving it at the tenant's usual place of abode with a family member 18 or older (304(d)(1))" leaves out the rule's third route: "or at the person's usual workplace, with the person's supervisor, secretary, administrative assistant, bookkeeper, human resources representative or managing agent". 13-40-112(1) brings in "personal service as in any civil action", so 304(d)(1) applies whole. The course ("asking for personal service on each tenant, or abode service only with a family member 18 or older") stays safe and needn't change.

Replace:
> personally or by leaving it at the tenant's usual place of abode with a family member 18 or older (304(d)(1));
with:
> personally, by leaving it at the tenant's usual place of abode with a family member 18 or older, or at the tenant's usual workplace with the tenant's supervisor or another person the rule names (304(d)(1));

In `quote`, replace:
> who is a member of the person's family [...]
with:
> who is a member of the person's family, or at the person's usual workplace, with the person's supervisor, secretary, administrative assistant, bookkeeper, human resources representative or managing agent; [...]

### crt-co-eagle-sheriff-writ: MINOR (posting "fits" unconditionally; (gg)'s $200 cap not carried into the standby measurement or the course)

These match the sheet and the 2021 document:
- the fee lines;
- "Only Sheriff's Deputies", two copies, about 10 days, "each round trip";
- the landlord's movers, presence and two hours;
- the several-week wait, the impound line and the cancellation lines.

13-40-115(3), 122(1)(a)-(c), (a.5), (2), (2.5), (3), (4), (gg), (1.5), (2), 106(1) and 109 are stated rightly. The mileage reading is rightly conditional (question 2). Two points:
- **"A move-out date about 10 days after posting fits."** True for the 10-day wait: the writ issues at least 48 hours after judgment, so the date lands at least 12 days after. But where the writ says the tenant receives SSI, SSDI or Colorado Works, or (a.5) applies, execution must wait 30 days after judgment. Posting plus about 10 days can fall short of that. The course ("after the 10- or 30-day wait") is safe, but the measurement should be conditional.
- **(gg)'s cap.** (gg) allows "actual expenses not to exceed two hundred dollars", more only "if the work performed exceeds two hours in duration". The row says the "2 hr minimum" standby "fits only as far as the accounting shows that much actual expense". For an eviction finished within two hours, $60 + $125 is already $185. A standby minimum ($80 for one deputy) on top exceeds $200 whatever the accounting shows. The VERIFIED Montezuma row states this ("more than $200 in all for work of two hours or less doesn't fit") and puts it in its course.

Replace:
> a move-out date about 10 days after posting fits, since posting comes at least 48 hours after judgment;
with:
> a move-out date about 10 days after posting fits the 10-day wait, since posting comes at least 48 hours after judgment, but where the writ says it isn't executable for 30 days, the move-out date must also be at least 30 days after judgment;

Replace:
> and a '2 hr minimum' fits only as far as the accounting shows that much actual expense;
with:
> and a '2 hr minimum' fits only as far as the accounting shows that much actual expense; for work of two hours or less, more than $200 in actual expenses in all (the $60, the $125's non-mileage part and any standby together, besides transportation) doesn't fit;

Replace:
> pointing to 30-1-104(1)(gg) and 30-1-106(1) if charged more than the accounting shows.
with:
> pointing to 30-1-104(1)(gg) and 30-1-106(1) if charged more than the accounting shows, or more than $200 plus transportation for work of two hours or less.

### crt-co-eagle-sheriff-collection-fees: OK

Every fee line matches `sheriff-fees-current.txt` and `sheriff-sales.txt`:
- the writ "within 90 days", the indemnity bond, the $75 citing "(x)(y)";
- the $30, $30 and $40 lines, "Conducting the Sale" and "Non Sale";
- the recorder's $13.00 and $5.00.

(a.5), (f), (g), (i), (j), (k), (l), (m), (r), (s), (t), (x), (y), (z), (ee), 106(1), 109 and 13-52-111 are quoted and stated rightly. 13-52-111's "The execution shall be returned within ninety days from date of issue, unless sale is pending under levy made" also fits the 90 days. The arithmetic and the $60 split are right (question 3). The indemnity bond and the recorder's fees are rightly left unmeasured.

### crt-co-eagle-sheriff-guides-outdated: MINOR (three Facts guide statements unmeasured; the 2-4-108 hedge wider than the texts)

Every quoted statement matches `sheriff-eviction-process.txt` and `sheriff-landlord-tenant-facts.txt` (eviction section, lines 1120 to 1260). These are stated rightly:
- the measurements against 13-40-104(1)(d)-(e.5), 107.5(4), 1303(1), 111(1), 112(2)-(3);
- the no-fee answer (13-32-101(1)(c)(V), 113.5(1)(c)(II));
- 355(b), 122(1)(a)-(b), 115(3)-(4) and 123 (the attorney-fee measurement rightly limited to residential cases).

Two gaps:
- **Unmeasured statements.** The row lists the guide's end-of-term line ("No written notice is required if the lease term ends on a certain day ...") and its "No Cause" notice "at least ten days before the rent is due". It measures them only by "13-40-107's periods apply only to the premises it names". The guide also says every notice is served "by personally serving or posting in a conspicuous place", which the row doesn't list. The VERIFIED Pueblo row (crt-co-pueblo-sheriff-faq-notices), measuring the same guide text, states all three:
  - for covered premises, holding over after the term isn't a cause (38-12-1303(2)(c) limits 13-40-104(1)(c) to exempt premises);
  - for exempt premises, 13-40-107(1) has a landlord who elects not to renew serve the notice, 107(4) excuses only a tenant, and the cautious course is to serve it;
  - 107(2)'s periods are 91, 28, 21, 3 or 1 days, none of them "ten days before the rent is due";
  - 13-40-108(1) allows posting only after attempts on two separate days.
- **The 2-4-108 hedge** (question 5). As worded, "whether weekends drop out is for the courts", and the "cautious course" isn't cautious under the weekends-out reading the row leaves open. The texts read don't leave it open. Both 2-4-108 and C.R.C.P. 306(a)(1) count every day. What the texts leave open is whether either governs a notice served before filing. The course is right under both and under a plain count.

Replace:
> The Landlord-Tenant Facts guide says the ten-day rent notice 'does not include weekends or holidays';
with:
> The Landlord-Tenant Facts guide says notices are served 'by personally serving or posting in a conspicuous place'; the ten-day rent notice 'does not include weekends or holidays';

Replace:
> and 13-40-107's periods apply only to the premises it names (crt-co-notice-terminate-periods);
with:
> and holding over after the term ends is a cause only for premises 38-12-1302(1)(a), (b), (d), (e) or (f) exempts (38-12-1303(2)(c), 13-40-104(1)(c)), so for covered premises the end of a lease term isn't by itself a ground to evict; 13-40-107's notice periods (91, 28, 21, 3 or 1 days by tenancy length, none of them ten days before rent is due) apply only to the premises it names, and for those premises 13-40-107(1) has a landlord who elects not to renew a fixed term serve the notice before the term ends, while 107(4) excuses only a tenant, so whether such a landlord may rely on the lease's end date alone is for the courts and the cautious course is to serve the notice (13-40-107(1)-(2), (4); crt-co-notice-terminate-periods, crt-co-form-jdf99b-nonrenewal-periods); a notice may be posted only if no one is on the premises after attempts at personal service at least once on two separate days (13-40-108(1); crt-co-notice-service-methods);

Replace:
> neither document's count is in 13-40-104, and whether weekends drop out is for the courts, so the cautious course counts calendar days from the day after service
with:
> the county court rule likewise leaves out the first day of a period set by an applicable statute and then counts every day, 'including holidays, Saturdays or Sundays', moving only a last day that falls on one (C.R.C.P. 306(a)(1); co-rule-306-a-time-computation); 13-40-104 doesn't say how its days are counted, no text read drops weekends or holidays from the count, and whether 2-4-108 or Rule 306(a) governs a notice served before filing is for the courts, so the cautious course counts every calendar day from the day after service

In `citation`, replace:
> 13-40-104(1)(d)-(e.5), 13-40-107.5(4),
with:
> 13-40-104(1)(c)-(e.5), 13-40-107(1)-(2), (4), 13-40-107.5(4), 13-40-108(1),

In `citation`, replace:
> 38-12-1303(1); C.R.C.P. 355(b)
with:
> 38-12-1303(1), (2)(c); C.R.C.P. 306(a)(1), 355(b)

In `quote`, replace:
> the period is extended to include the next day which is not a Saturday, Sunday, or legal holiday.
with:
> the period is extended to include the next day which is not a Saturday, Sunday, or legal holiday. [...] In computing any period of time prescribed or allowed by these rules, by order of court, or by an applicable statute, the day of the act, event, or default from which the designated period of time begins to run shall not be included. Thereafter, every day shall be counted including holidays, Saturdays or Sundays. [...] The landlord must give written notice to the tenant by personally serving or posting in a conspicuous place the notice called [...] End of Term. No written notice is required if the lease term ends on a certain day and there is not automatic extension of the term given in the lease. [...] Section 13-40-104 (1)(c) for when a lessee or tenant at will, or at sufferance, of any nonresidential real property or residential premises described in section 38-12-1302 (1)(a), (1)(b), (1)(d), (1)(e), or (1)(f) holds over and continues in possession of the property or premises, or any portion of the property or premises, after the expiration of the term for which the property or premises was leased [...] A landlord of nonresidential real property or a residential premises described in section 38-12-1302 (1)(a), (1)(b), (1)(d), (1)(e), or (1)(f) or a tenant of any property or premises may terminate a periodic tenancy at the end of the tenancy period or elect to not renew a fixed term tenancy at the end of the fixed term by serving written notice that expires at the end of the period or fixed term, [...] A tenancy for one year or longer, at least ninety-one days; [...] A tenancy of one month or longer but less than six months, at least twenty-one days; [...] No written notice under subsection (1) of this section is necessary from a tenant with a fixed-term tenancy that is, by agreement, to end at a time certain. [...] or, in case no one is on the premises after attempts at personal service at least once on two separate days, by posting the copy in a conspicuous place on the premises.

### crt-co-eagle-sc-not-published: OK

These are right:
- the search result, 2024-6's small claims exception and 13-6-410;
- 13-6-411.5(1)-(2) as worded;
- Rules 504(a), 507, 511(b) ("at least seven days", as the VERIFIED row words it) and 515(a);
- the sheriff's $35 small claims line and returns.

Venue follows the statute and the VERIFIED venue rows, with the lesson 6 sentence (see "Small claims venue" above). The remote statement fits the virtual page and CJD 23-03. The course checks venue first.

---

## Contact edits (apply by hand to `court-contacts-CO.csv`)

None. I checked the 9 Eagle and 5th JD contact rows (lines 184 to 192) against the saved pages. All match:
- the Justice Center address, P.O. Box, phone, fax, hours and staff-meeting closure (`location-eagle.txt`);
- the Clerk of Court's two emails and 970-328-8584 (`location-eagle.txt`, `judges-staff.txt`);
- El Jebel's address, phone, fax, hours, the "Monday through Thursday" line and the Collections page's "Fridays only" (no El Jebel email is published);
- the window hours and payment types, and Collections 970-328-8562 and 5thCollections@;
- the coordinator's number, email, Webex details and name; the Family Court Facilitator; and the interpreter line;
- the judges and their divisions (Dunkelman 5, Olguin-Fresquez 3, Shamis 4, Balten 1, Causey 2), and Court Executive Michael Pisciotta at (970) 328-4487;
- the parking line and the Webex codes;
- the sheriff's address and P.O. Box;
- 970-328-8502 (information sheet) and 970-328-8500 ("x3" on the Civil page; "ext 2" in the 2021 document);
- info@sheriff.eagle.co.us (the site footer and the Facts guide; no civil email is published);
- the sheriff's fees, payment lines, returns, late charge and refusal line.
