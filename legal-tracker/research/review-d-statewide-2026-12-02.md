# Review D: staging/statewide-rules.csv (NEEDS_REVIEW rows), 2026-12-02

Scope: the 30 NEEDS_REVIEW rows in `staging/statewide-rules.csv` (44 rows in the file). Read only; no CSV edited, nothing fetched.

Sources read: CJDs (they are in `court-corpus-build/CO/rules/cjd/`, not `CO/statewide/`, which is empty); forms and Judicial Branch pages in `court-corpus-build/CO/forms/`; CJD list pages in `CO/site/`; the Lexis compilation in `CO/rules/lexis/` (Rules 304, 312.5, 343, 503, 504, 506, 508, 511, 515, 520, Chapter 26 appendix); C.R.S. 2026 titles 5, 13 and 38.

Quote check: every quote matched its saved source word for word (whitespace, curly quotes and page breaks aside). There were two near-misses, both page breaks: CJD 13-01 (b)(1)-(2), and the CJD 85-22 table, which the text extraction splits into columns. The layout read confirms "January 1, 2026 6% January 7, 2026".

Counts: **READY 8, FIX 22 (all Minor), BLOCKED 0.** No row misstates the law or relies on a stale rule. The most useful finding: **13-32-101(1) and 13-71-144(1) have versions effective July 1, 2027 that change the filing and jury fees, and 13-32-101(10) adds a court security surcharge from that date.** None of the three fee rows says so.

## Summary table

| id | verdict | one line |
|---|---|---|
| co-cjd-13-01-approved-forms | FIX (Minor) | Notes shorten the CJD list-page title. |
| co-cjd-13-01-self-help-limits | FIX (Minor) | Citation misses (a)(1) and (13), the basis for "explain court procedures". |
| co-cjd-06-03-interpreters-parties | READY | Quote, II.A, I.M and VIII all match. |
| co-cjd-23-03-trials-in-person | FIX (Minor) | IV.D deviation conditions dropped; 13-40-113.5 is county court only and gives a party's choice. |
| co-cjd-85-22-appealed-judgment-interest | FIX (Minor) | Notes say earlier rates were "2% to 7%"; the table has 8% in 2007 and 2024. |
| co-cjd-98-01-costs-not-waivable | READY | Secs. I, III, IV, V match. |
| co-cjd-98-01-installments | READY | Sec. VI matches. |
| co-form-fees-small-claims | FIX (Minor) | Add the July 1, 2027 statutory fee version (and the (10) surcharge question). |
| co-form-fees-county-civil-money | FIX (Minor) | Add the July 1, 2027 fee and jury-fee versions; the pilot-step note is settled by JDF 100. |
| co-form-fees-collection | FIX (Minor) | The garnishment fee is per garnishee; the quote lacks the $20 satisfaction line the rule states. |
| co-form-small-claims-limit-and-venue-guide | FIX (Minor) | "only" isn't on the page; the mediation note overstates it. |
| co-form-small-claims-service-15-days-guide | READY | Matches page and Rule 504(a). |
| co-form-mandatory-mediation-odr | FIX (Minor) | Add the statute's tenant-waiver rule (13-40-110(1)(b)); JDF 1337 is now saved. |
| co-form-jdf100-landlord-fees | FIX (Minor) | The $496 is explained: district fee $265 plus district jury fee $231. |
| co-form-jdf102-primary-language | FIX (Minor) | Only a Spanish version is posted; "former" JDF 186 SC is unsupported. |
| co-form-jdf102-return-date-meeting | FIX (Minor) | Rule 312.5(a) (appearance at the summons date) should be in the rule text, with which one controls. |
| co-form-jdf102-suppression-remote | FIX (Minor) | The summons text leaves out 13-40-110.5(3)(b), the victim-survivor suppression motion. |
| co-form-jdf101-attachments | READY | Secs. 9-11 match. |
| co-form-jdf101-federal-mortgage-military | READY | Secs. 8 and 14 match. |
| co-form-jdf101-county-court-25000 | READY | Sec. 13 matches; 13-40-109 and 13-6-104(2) read. |
| co-form-jdf101-mediation-certification | READY | Sec. 17 matches 13-40-110(1)(a) word for word. |
| co-form-jdf109-writ-stay | FIX (Minor) | The 48-hour rule opens "Except as provided in (1)(a.5)", which the row drops. |
| co-form-jdf109-writ-49-days | FIX (Minor) | The pet procedure also puts duties on the landlord. |
| co-form-jdf107a-30-day-stay | FIX (Minor) | 13-40-122(1)(a.5) makes the victim-survivor statement mandatory in a writ request. |
| co-form-jdf250-venue-oath | FIX (Minor) | "cannot truthfully" is too flat where a rent claim is tied to the deposit; cite the Lexis appendix. |
| co-form-jdf250-claim-limits | FIX (Minor) | Notes put "exclusive of interest and costs" on 403(1)(b)(III)-(IV), which don't say it. |
| co-form-jdf250-attorney-notice-removal | FIX (Minor) | Stale notes: JDF 251/256 are saved and Rule 508 is in Lexis; "first scheduled trial date". |
| co-form-jdf248-venue-conflict | FIX (Minor) | "can be ended for venue" goes beyond Rule 515(a). |
| co-form-jdf248-interest-no-jury | FIX (Minor) | Add the statute's contract-rate and appeal exceptions and Rule 511(a). |
| co-form-jdf99a-cure-periods-and-service | FIX (Minor) | The form's service steps are narrower than 13-40-108; the exempt definition needs "single family home leased". |

## Details

### co-cjd-13-01-approved-forms: FIX (Minor)
The quote matches CJD 13-01 Definitions (e) and the Notice. The CJD has not been amended since 2013, and the list page still links the 2023-08/13-01.pdf file. Rule 304(b)(2) (Lexis) does say the court "shall accept" other forms meeting 13-40-110 and -111. 13-40-110(1)(a) and (f) are as the notes quote them. The "optional resource" line is on JDF 99 A, B and C. Rule 506(a) (Lexis) has the forms appended to the rules, and the Chapter 26 appendix lists Form JDF 250.
- Notes, old: `The CJD list page titles 13-01 "Approved Forms for Self-Represented Litigants"`
- New: `The CJD list page titles 13-01 "Approved Forms for Self-Represented Litigants in Non-Criminal Matters"`

### co-cjd-13-01-self-help-limits: FIX (Minor)
The quote matches. The "[...]" marks are fair: they skip (b)(4) and (b)(6)-(9), and then the "not the practice of law" sentences. "Explain court procedures" rests on (a)(1) and (a)(13), which the citation doesn't list.
- Citation, old: `Chief Justice Directive 13-01, Role of Self-Help Personnel (a)(8), (11), (24) and (b); "Assistance by Self-Help Personnel is not the Practice of Law"`
- New: `Chief Justice Directive 13-01, Role of Self-Help Personnel (a)(1), (8), (11), (13), (24) and (b); "Assistance by Self-Help Personnel is not the Practice of Law"`

### co-cjd-06-03-interpreters-parties: READY
The quote matches Sec. II.A and item 3. I.M and the Sec. VIII no-cost sentence match the notes. The translated versions listed on cjd-p1.html are AR, BU, CH, CHK, FR, KO, NP, RU, SO and VI, as the notes say.

### co-cjd-23-03-trials-in-person: FIX (Minor)
The quote matches IV.A.1(a)-(b). Garnishment is IV.B.1.g (the directive skips "f"). Lexis Rule 343(i), added effective December 1, 2025, reads: "Remote appearances in residential eviction proceedings are governed by C.R.S. § 13-40-113.5." 13-40-113.5(1) applies "For a residential action filed in county court". Under (1)(a), "The court shall allow either party and any witness to choose to appear in person or remotely ... at any return, conference, hearing, trial", and under 48 hours' notice a change of mind is at the court's discretion. IV.D has two conditions the rule drops: "Subject to the technological capability and staffing for each courtroom", and a deviation requires that "the court has considered the factors for good cause listed in Section VI".
- Rule, old: `judges may deviate with notice. For residential evictions, Rule 343(i) points to section 13-40-113.5, C.R.S., which governs remote appearances and controls over this baseline.`
- New: `subject to each courtroom's technology and staffing, a judge may deviate from a presumptive type after notice to the parties and after considering the Sec. VI good-cause factors (Sec. IV.D). For a residential eviction filed in county court, Rule 343(i) points to section 13-40-113.5, C.R.S., under which the court shall let either party and any witness choose to appear in person or remotely at any return, conference, hearing or trial; the statute controls over this baseline. A residential eviction filed in district court is outside 13-40-113.5, and the CJD baseline (subject to C.R.C.P. 43) applies there.`
- Notes: the item "check for such policies at each pilot court" is a pilot task, not a dependency of this row.

### co-cjd-85-22-appealed-judgment-interest: FIX (Minor)
The table row matches (layout read). 5-12-106(1)(a)-(b), (2)(a)-(b) and (3), and 5-12-102(4)(b), all read, support the rule text, including the 13-21-101 exception and the 8% floor. The rule text is right. The notes misdescribe the table.
- Notes, old: `(6% for 2026; also 2% to 7% in earlier years)`
- New: `(6% for 2026; earlier years from 2% to 8%, 8% only in 2007 and 2024)`

### co-cjd-98-01-costs-not-waivable: READY
Secs. I, III and IV match, and so do Sec. V's "may pay", "may be responsible" and "shall be responsible". One optional note: the income table inside the March 2026 file is headed "amended January 13, 2026".

### co-cjd-98-01-installments: READY
Sec. VI matches word for word.

### co-form-fees-small-claims: FIX (Minor)
The quote matches the page. 13-32-101(1)(c)(IV)(A)-(F), read, gives $31/$55, $26/$41 and $31/$46. But the 2026 C.R.S. has a second version of subsection (1), "effective July 1, 2027". In it, small claims fees are plaintiff $26/$50, defendant $21/$36, and with a counterclaim $26/$41. Separately, 13-32-101(10) adds a $10 court security surcharge on "civil actions filed in county court" from July 1, 2027. Unlike (9), it has no small-claims exception; whether it reaches small claims is for the fee list to show.
- Rule, append: ` C.R.S. 13-32-101(1) has a version effective July 1, 2027 with lower small claims fees (plaintiff $26 / $50; defendant $21 / $36, or $26 / $41 with a counterclaim), and 13-32-101(10) adds a court security surcharge from that date; recheck the fee list then.`

### co-form-fees-county-civil-money: FIX (Minor)
The quote matches. The current figures are the statute's base fee plus the $10 equal justice fee in (9): $85/$105/$135 + $10 = $95/$115/$145. 13-32-101(1)(c)(V), read, is as the notes quote it. From July 1, 2027 the base fees are $80/$100/$130 ((III.5)(A), (C), (E), 2027 version), plus the (9) fee, plus the $10 (10) surcharge. The county jury fee becomes $93 (13-71-144(1)(b), 2027 version; $98 now).
- Rule, append: ` From July 1, 2027, 13-32-101(1) (2027 version) sets the base plaintiff fees at $80 / $100 / $130, 13-32-101(10) adds a $10 court security surcharge, and the county court jury fee becomes $93 (13-71-144(1)(b)); recheck the fee list then.`
- Notes: "confirm the landlord's FED filing fee with the court (pilot step)" is effectively settled. JDF 100's landlord floor of $95 equals the (III.5)(A) plaintiff fee plus (9), so the FED plaintiff pays the ordinary county-civil fee. The rule text doesn't depend on a clerk's answer. Replace with: `JDF 100's landlord floor ($95) matches the (III.5)(A) plaintiff fee plus the (9) equal justice fee, so the landlord's FED fee is the ordinary county civil fee.`

### co-form-fees-collection: FIX (Minor)
The quote matches. Under 13-32-104(1)(j), read, the garnishment fee is "forty-five dollars for each garnishee named in the writ". There is no 2027 version of 104.
- Rule, old: `writ of garnishment $45,`
- New: `writ of garnishment $45 for each garnishee named in the writ (13-32-104(1)(j)),`
- Quote, old: `Issuing and docketing an execution $45 13-32-104(1)(b) [...] Preparing and issuing Transcript of Judgment $25`
- New: `Issuing and docketing an execution $45 13-32-104(1)(b) [...] Certificate of satisfaction of judgment $20 13-32-104(1)(d) [...] Preparing and issuing Transcript of Judgment $25`

### co-form-small-claims-limit-and-venue-guide: FIX (Minor)
The quote matches the page, and the notes quote 13-6-411.5(2) correctly. The page says a property-county filing "may" be made; it doesn't say "only". On mediation, the page says the clerk "might also tell you that you must go through mediation prior to trial".
- Rule, old: `only a restrictive-covenant case or a security deposit dispute may be filed where the property is.`
- New: `a case to enforce a restrictive covenant or arising from a security deposit dispute may be filed in the county where the property is (the page names no other property-county case).`
- Notes, old: `The page also says the clerk may order mediation before a small claims trial.`
- New: `The page also says the clerk might tell the parties they must go through mediation before trial, and schedules it.`

### co-form-small-claims-service-15-days-guide: READY
The quote matches Step 3, and Lexis Rule 504(a) ("at least fifteen days prior to the trial date") matches. Rule 504(c), service by the clerk's certified mail, is another route, covered by its own row.

### co-form-mandatory-mediation-odr: FIX (Minor)
The quotes match the page. 13-40-110(1)(a)-(d), read, is as the notes say. 13-40-110(1)(b) adds an exception that neither the page nor the rule mentions: a tenant may waive mediation, but not in the lease.
- Rule, append: ` The tenant may voluntarily waive mediation, but a waiver may not be in the lease or any other agreement between landlord and tenant (13-40-110(1)(b)); the mediator must be a trained neutral third party.`
- Notes: the linked "Mediation Certificate" is now saved (`forms/JDF1337.pdf`, R: Aug. 25, 2026). It is the general Certificate of Mediation/ADR Compliance, not an eviction-specific form. Add: `Saved: JDF 1337 (R: Aug. 25, 2026), a general Certificate of Mediation/ADR Compliance.`

### co-form-jdf100-landlord-fees: FIX (Minor)
The quote matches JDF 100 p. 2. The range is explainable from the fee list. The low end is $95, the county plaintiff fee. The high end is $496, the district civil plaintiff fee ($265, which is 13-32-101(1)(d)'s $235 plus (9)'s $30) plus the district jury demand fee ($231, 13-71-144(1)(a)). A claim over $25,000 goes to district court. The guide doesn't spell this out.
- Notes, old: `Guide figure, unexplained by the fee list: the county court plaintiff maximum is $145, plus a $98 jury demand, so $243 (row co-form-fees-county-civil-money).`
- New: `Guide figure: $95 is the county court minimum plaintiff fee; $496 matches a district court filing ($265 on the fee list: 13-32-101(1)(d) plus (9)) plus the district jury demand fee ($231, 13-71-144(1)(a)), which the guide does not explain. Both figures change July 1, 2027 (2027 versions of 13-32-101(1) and 13-71-144(1)).`

### co-form-jdf102-primary-language: FIX (Minor)
The footer matches. No statute or rule in the saved corpus requires the summons itself to be in the tenant's primary language. "Primary language" appears only at 13-40-106(3) in titles 13 and 38, and in none of the Lexis rules or the Chapter 25 appendix. The JDF 102 page offers JDF102.pdf and JDF102.spanish.pdf only. Nothing saved shows that JDF 186 SC is "former".
- Rule, old: `The eviction summons form (JDF 102, which is CRCCP Form 1A combined with the former JDF 186 SC) says in its footer that it must be in the tenant's primary language, and translated versions are posted.`
- New: `The eviction summons form (JDF 102, titled "Eviction Summons (Form 1A & JDF 186 SC)") says in its footer that it must be in the tenant's primary language, and a Spanish version is posted.`

### co-form-jdf102-return-date-meeting: FIX (Minor)
The quote matches Sec. 2(a). Lexis Rule 312.5(a): "The defendant shall file an answer including any counterclaim or cross-claim on or before, and shall appear in court at, the date and time as fixed in the summons, or such other date as fixed by the court." The form's "may just be the deadline" differs from the rule's duty to appear. Per check 3, the rule text should quote both and say which controls.
- Rule, append: ` Rule 312.5(a) has the tenant file the answer on or before, and appear in court at, the date and time in the summons "or such other date as fixed by the court"; the rule controls, and whether a county's no-meeting return date sets another date is that court's practice (pilot).`

### co-form-jdf102-suppression-remote: FIX (Minor)
The quote matches Sec. 4, and the text is 13-40-111(4)(a)-(c), read. 13-40-110.5(3), read, adds (3)(b): a defendant who is a victim-survivor may move to suppress, or keep suppressed, the records, including a judgment for possession. The court "shall" grant this on the 13-40-104(4)(a) documents plus an assertion of a safety risk, without the landlord's agreement. Neither the summons nor the row mentions it.
- Rule, append: ` Under 13-40-110.5(3)(b), which the summons text leaves out, a tenant who is a victim-survivor may also have the records suppressed, or kept suppressed, after a judgment for possession, on the documents in 13-40-104(4)(a) and a stated safety risk; the statute controls.`

### co-form-jdf101-attachments: READY
The quotes match Secs. 9-11. The late-payment line ("Attach the Demand for Compliance (JDF 99 A) for each missed payment") is in Sec. 11(d)(6). The cited grounds match.

### co-form-jdf101-federal-mortgage-military: READY
Both questions match (Secs. 8 and 14).

### co-form-jdf101-county-court-25000: READY
Sec. 13 matches. The notes' quote of 13-40-109 matches the statute, and so does 13-6-104(2)'s identical limit.

### co-form-jdf101-mediation-certification: READY
Sec. 17's statutory text matches 13-40-110(1)(a)(I)-(III) word for word, and the notes' reading of the five-unit checkbox holds.

### co-form-jdf109-writ-stay: FIX (Minor)
The quote matches Sec. 3. 13-40-122(1)(a), read, opens "Except as provided in subsection (1)(a.5) of this section, a court shall not issue a writ ... until forty-eight hours after". The row drops that. How (a.5) changes the 48 hours, the statute doesn't say. The rest of the rule text matches (1)(a), (a.5) and (b), including the two exceptions, and that (a.5) has no small-landlord exception.
- Rule, old: `A writ of restitution can't issue until 48 hours after judgment (13-40-122(1)(a)).`
- New: `Except as provided in 13-40-122(1)(a.5), a writ of restitution can't issue until 48 hours after judgment (122(1)(a)); how (a.5) affects that wait the statute doesn't say, and that is for the courts.`

### co-form-jdf109-writ-49-days: FIX (Minor)
The quotes match Secs. 4-5. Under 13-40-115(3), read, the writ is in effect "forty-nine days after issuance". 13-40-122(2.5)(a), read, puts duties on the officer and on the landlord. The landlord gives animal control access, provides the tenant's contact details, and posts notice of where the animals were taken. That matters to the app.
- Rule, old: `the sheriff must follow the pet-animal procedures of section 13-40-122(2.5).`
- New: `the sheriff must follow the pet-animal procedures of section 13-40-122(2.5), which also require the landlord to give animal control access, provide the tenant's contact information if available, and post notice of where the animals were taken (122(2.5)(a)(III)).`

### co-form-jdf107a-30-day-stay: FIX (Minor)
The quote matches Sec. 4. 13-40-122(1)(a.5), read, says that where the tenant asserted the 104(4)(a) defense with the documentation, "any filing submitted by the plaintiff that requests a writ must include" the victim-survivor statement and the 30-day statement. So the checkbox is mandatory, not optional.
- Rule, append: ` For a tenant who asserted that defense with the documentation, the statement is required in any filing that requests a writ (13-40-122(1)(a.5)).`

### co-form-jdf250-venue-oath: FIX (Minor)
Item 2 matches. Lexis Rule 503(a) and 13-6-411.5, read, match the notes. A rent claim alone can't use the property-county ground. But if a landlord sues for the balance after applying the deposit, whether the claim "aris[es] from a security deposit dispute" is open. The flat "cannot truthfully" overstates it.
- Rule, old: `A rent claim against a former tenant who no longer lives, works, studies or has a business office in the property's county cannot truthfully be marked Yes there.`
- New: `A claim for rent alone against a former tenant who no longer lives, works, studies or has a business office in the property's county cannot truthfully be marked Yes there; whether a claim for the balance left after the deposit was applied "arises from a security deposit dispute" is for the courts.`
- Notes, old: `JDF 250 is the appended form (Rule Change 2008(17) Appendix).`
- New: `JDF 250 is the appended form (Lexis, Chapter 26 appendix, current through Oct. 12, 2026: "Form JDF 250. NOTICE, CLAIM AND SUMMONS TO APPEAR FOR TRIAL").`

### co-form-jdf250-claim-limits: FIX (Minor)
The quote matches. 13-6-411(1), read, is as stated. In 13-6-403(1)(b), "exclusive of interest and costs" appears in (I) and (II) only, not in (III) replevin or (IV) specific performance.
- Notes, old: `and (1)(b)(II)-(IV) (covenant, replevin, specific performance) (exclusive of interest and costs)`
- New: `and (1)(b)(II) (covenant, exclusive of interest and costs), (III) (replevin) and (IV) (specific performance)`

### co-form-jdf250-attorney-notice-removal: FIX (Minor), stale notes
The quote matches. JDF 251 (R3/18) and JDF 256 (1/18) are now saved (`forms/JDF251.pdf`, `forms/JDF256.pdf`, 2026-12-02), and Rule 508 is in the Lexis compilation. Lexis 520(b) and JDF 256 count the 7 days from the "first scheduled trial date". JDF 256 also says a late notice is struck and neither party may have an attorney, and that the defendant pays the answer fee when filing it. 508(c)(1): a counterclaim over the limit left in small claims is capped at $7,500, and the excess is barred. The rule text doesn't depend on these, but should say "first scheduled".
- Rule, old: `file JDF 256 Notice of Representation at least 7 days before trial`
- New: `file JDF 256 Notice of Representation at least 7 days before the first scheduled trial date`
- Notes, old: `Rule 520(b) and 508(c) (rows co-rule-520-b-small-claims-attorneys; 508 is in the 2001 order, not drafted). JDF 251 and 256 not saved tonight.`
- New: `Rules 520(b) and 508(c)(2) (Lexis, current through Oct. 12, 2026): both the notice of representation and the removal request at least seven days before the first scheduled trial date; under 508(c)(1) a counterclaim over the limit kept in small claims is capped at $7,500 and the excess is barred (row co-rule-520-b-small-claims-attorneys). JDF 251 (R3/18) and JDF 256 (1/18) are saved: JDF 256 says a late notice is struck and neither party may then have an attorney, and the defendant pays the answer fee when filing it.`

### co-form-jdf248-venue-conflict: FIX (Minor)
The quote matches JDF 248 Sec. 1. Lexis 515(a) reads: "before any judgment is entered pursuant to this rule, the court shall be satisfied that venue of the action is proper pursuant to C.R.C.P. 503". It addresses default judgment only and says nothing about dismissal or transfer. Part 1 of article 12 of title 38 is 38-12-101 to -106, including 102.5, 104, 105 and 106, as the notes say.
- Rule, old: `can be ended for venue (Rule 515(a) has the court check venue even on a default).`
- New: `may fail on venue: before a default judgment the court must be satisfied venue is proper under Rule 503 (Rule 515(a)); what the court then does with a case filed in the wrong county the rules don't say, and that is for the courts.`

### co-form-jdf248-interest-no-jury: FIX (Minor)
The quotes match. 5-12-102(4), read, gives 8% compounded annually only where no written contract or instrument sets a rate ((4)(a)-(b)), and it is "Except as provided in section 5-12-106" for appealed judgments. Lexis Rule 511(a): "There is no right to a trial by jury in small claims court proceedings."
- Rule, append: ` The statute controls: post-judgment interest is 8% compounded annually unless a written contract or instrument sets a rate (5-12-102(4)), and an appealed judgment follows 5-12-106 (row co-cjd-85-22-appealed-judgment-interest). Rule 511(a): "There is no right to a trial by jury in small claims court proceedings."`

### co-form-jdf99a-cure-periods-and-service: FIX (Minor)
The quotes match (the brackets are on the form). The form's service steps are narrower than 13-40-108, read, which controls:
- the notice may be left with "a person or a member of the tenant's family who is older than fifteen years of age, residing on or in charge of the premises";
- posting is "in a conspicuous place" when "no one is on the premises after attempts at personal service at least once on two separate days";
- the victim-survivor steps start when the tenant gives "written or actual notice", with certified mail "or ... any commercial mail courier if the notice includes a receipt or other documentation demonstrating proof of delivery".

13-40-104(5)(d) defines an exempt agreement as one "leasing a single family home by a landlord who owns five or fewer single family rental homes" that gives the notice in the agreement.
- Rule, old: `5 days (exempt agreement: landlord with five or fewer single-family homes and the 10-day notice waived in the lease)`
- New: `5 days (exempt agreement: a lease of a single-family home by a landlord who owns five or fewer single-family rental homes, with notice in the lease that the 10-day period doesn't apply)`
- Rule, append: ` The statute (13-40-108, controls) is broader than the form: the notice may also be left with a person over fifteen residing on or in charge of the premises, posting is in a conspicuous place, and the victim-survivor steps apply once the tenant gives written or actual notice of that status (certified mail or a commercial courier with proof of delivery).`

## Step 4 and 5 items (unread or pending things the notes rely on)
- co-form-jdf250-attorney-notice-removal: "JDF 251 and 256 not saved tonight" and "508 ... not drafted" are stale. Both forms are saved and 508 is in Lexis; read above.
- co-form-fees-county-civil-money: "confirm the landlord's FED filing fee with the court (pilot step)". The rule text doesn't depend on it, and JDF 100's $95 floor plus the statute settle the statewide figure.
- co-form-mandatory-mediation-odr: the linked Mediation Certificate (JDF 1337) is now saved; read above.
- co-cjd-23-03-trials-in-person: local virtual-proceeding policies at pilot courts are a pilot task. The statewide row doesn't depend on them.
- Brief path note: the CJDs are at `court-corpus-build/CO/rules/cjd/`, not `CO/statewide/`.
