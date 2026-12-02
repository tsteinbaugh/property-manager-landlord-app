# [Court research] Kit Carson County Court / 13th JD: independent check, round 2 (SOP rule 80)

Checked 2026-12-02 by a fresh agent that drafted no rows and did not do round 1. Rows: `legal-tracker/research/staging/court-kit-carson.csv` (14). The 10 rows edited after round 1 got a full read; the other 4 a lighter one. Read only: no fetches, no commits, no tests.

Sources read: the saved court page, virtual courtrooms, location, judges and staff, and collections pages, plus the Chief Judge Orders listing pages (`~/court-corpus-build/CO/courts/kit-carson/`). Orders read whole from the text layer: AO 2019-A, 2020-G (with its form), 2021-17 (2d am.), 2021-E (amended) and policy 2016-A-2. AO 2013-F was read on the page image (pdftoppm -r 150, all 3 pages). Statutes read whole from the 2026 C.R.S. text: 13-40-111, 13-40-112, 13-40-113.5, 13-6-311, 13-6-410 and 24-11-101. Also read: CJD 23-03 (whole), *Garate* ¶ 13, the statewide E-Filing for Non-Attorneys page (weld/), and the higher-layer rows co-rule-312-a-civil-appearance-date, co-cjd-23-03-trials-in-person, crt-co-remote-participation, co-rule-343-i-remote-eviction, crt-co-cares-30-day-notice, co-cjd-13-01-self-help-limits and crt-co-form-jdf105-remote-48-hours.

General: every court name matches `courts-CO.csv` exactly. Every row id the rows point to exists in staging. `check-court-research.py` passes (CO: 151 courts, 235 rows). The listing pages show no order dated 2024 or later that touches FED cases, e-filing, virtual appearances, transcripts or case assignment; the only newer reporting order is 2021-E (amended), which is the one cited. Every quote matches the saved text (whitespace aside). Each round 1 fix was applied, and each matches its source. No serious errors.

## Findings, row by row

**crt-co-kc-fed-return-date: OK.** 13-40-111(1) and 13-40-112(3) were re-read whole. Note that 112(3) covers "Personal service or service by posting", which fits the row.

**crt-co-kc-civil-return-money: OK. Waits on Lexis (C.R.C.P. 312).** The added exceptions follow the statewide row's quote. "Where service is by mail or publication under Rule 304(e)" is a fair paraphrase of "When circumstances require that the plaintiff proceed under Rule 304(e)".

**crt-co-kc-in-person-unless-permission: minor. Waits on Lexis (C.R.C.P. 343, 369).** The IV.D and C.R.C.P. 43/343 additions match CJD 23-03. The problem is that the rule text says "Rule 369 hearings", while IV.A.1(q) says "Civil Rule of Procedure 69 hearing". Reading it as reaching the county court rule is an inference, and the notes do flag it, but the rule text states it as fact. Fix (rule): replace "trials, Rule 369 hearings, show cause and contempt hearings" with "trials, Civil Rule 69 hearings (read here as reaching their county court counterpart, C.R.C.P. 369), show cause and contempt hearings". Small optional fix: IV.E's discretion for proceedings the directive doesn't list is also "subject to the restrictions of C.R.C.P. 43, C.R.C.P. 343". Add "subject to C.R.C.P. 43 and 343" to the last sentence. Source: CJD_23-03_eff_2023-08-01.pdf, IV.A.1(q), IV.E.

**crt-co-kc-sc-in-person-trial: OK. Waits on Lexis (C.R.C.P. 343, small claims rules).** IV.A.1(b), IV.D and V all match. The added "subject to C.R.C.P. 43 and 343" follows the directive's "adheres to the restrictions of".

**crt-co-kc-sc-no-local-information: OK.** The page has no small claims text.

**crt-co-kc-clerk-hours-email: OK.** The new sentence on rejected email matches AO 2021-17 p. 1 ("clerks of court shall reject e-mailed pleadings or documents and will direct the e-mailing pro se litigant to submit the documents via CCE"). The notes now attribute the Collections page's 8-to-5 hours to in-person payments, which is correct. Address, phone and fax match the location page. Optional: the order turns off emailing for case types "for which CCE is available", and eviction is one of them, yet a new eviction "cannot be started in CCE". The sources don't say how a self-represented landlord files a new eviction other than "with the court". The rule could add "a new eviction is filed with the court, not by email or in CCE; ask the clerk how". That is cautious, and it stays within the sources.

**crt-co-kc-closures: minor. Waits on Lexis (C.R.C.P. 6/306).**
1. The rule drops an exception in 24-11-101(2). The continuance runs "to the next succeeding day at the same time and place, unless the next day is Sunday, when in such case the same shall stand continued to the next succeeding secular or business day". Fix: "...continues a return day that falls on a legal holiday to the next day at the same time and place (to the next business day if that next day is a Sunday)".
2. The same subsection says "Nothing in this section shall prevent the issuing or serving of process on any of the days mentioned in this section or on Sunday". Fix (add): "The statute doesn't bar issuing or serving process on a legal holiday."
3. The parenthetical "(as of December 2026: in 2026 it closes at noon on November 25 and December 24, and ... November 27 ...)" reads as the whole closure list. The page also lists full-day closures on November 11, November 26 and December 25. Fix: "(as of December 2026: besides the legal holidays of November 11, November 26 and December 25, it closes at noon on November 25 and December 24, and on Friday, November 27 ...)".

Source: crs2026-title-24.txt, 24-11-101(1)-(2); kit-carson-county.html.

**crt-co-kc-self-help-coordinator: OK.**

**crt-co-kc-free-legal-clinic: minor.** The quote joins two sources at "[...]". The first sentence is from the court page. Everything from "By computer link" on is only on the flyer (self-help-clinic-6726.pdf); the page has just "Click here for more information". The citation names both sources but doesn't say which part comes from which. Fix (notes): "Quote: the first sentence is from the court page; from 'By computer link' on, it is from the 2023 flyer." Optional: the flyer also says "This clinic is information only, and is no substitute for legal representation."

**crt-co-kc-ao-2020-g-fed-cares-assertion: OK.** The order and its form were re-read whole. The sworn-assertion fix and the clerk-versus-attorney fix both match the order, the form and 13-40-111(1). *Garate* ¶ 13 says: "although the Moratorium Provision expired, the Notice Provision did not." Leaving the question to the courts and taking the cautious course is right. Optional wording: "...give the 30-day notice first and sign the assertion only when it is true" (drop the second "and").

**crt-co-kc-ao-2021-17-efiling: OK.** The scope, "shall refuse", the counsel and pro se e-filing rules, returns of service, proposed orders, s/name signatures and the address duty all match pp. 1-3. 13-40-113.5(1)(b) and (e) are quoted exactly. The narrower sentence ("A self-represented party can't start an eviction in CCE") now matches the E-Filing for Non-Attorneys page.

**crt-co-kc-ao-2016-a-2-transcripts: minor.** The round 1 fixes match the policy and 13-6-311(2)(b). The remaining problem is that the rule says "in a county court appeal a recorded proceeding is transcribed in or under the supervision of the county clerk's office within 42 days after the notice of appeal (13-6-311(2)(a))". The statute covers only "the transcription of designated evidence and proceedings", and the record is prepared "Upon the deposit of the estimated record fee". The rule drops both conditions.
- Fix (rule): "in a county court appeal, the parts of a recorded proceeding the parties designate are transcribed in or under the supervision of the county clerk's office within 42 days after the notice of appeal, once the appellant has deposited the estimated record fee (13-6-311(1)(b), (2)(a))".
- Fix (cautious course): replace "request the transcript at once so the record is ready in time" with "designate the evidence to transcribe and deposit the estimated record fee with the notice of appeal, and ask for the recording under 13-6-410".

Source: crs2026-title-13.txt, 13-6-311(1)(b), (2)(a).

**crt-co-kc-ao-2021-e-transcripts-sealed: minor.** The round 1 fixes match para. 3. The rule says a party who files and serves a transcript without permission "is responsible for the copy fee for each party served". That merges two sentences of the order. The order says the party "is responsible for paying the copy fee to the reporter or transcriber". The per-party charge comes from the next sentence, which is permissive: "Including either all or part of the transcript as an exhibit to any filing could result in copy fees being assessed to the filing party for each party served with the exhibit." Fix (rule): "...is responsible for paying the copy fee to the reporter or transcriber, and attaching all or part of a transcript to a filing could result in copy fees for each party served." Source: ao-2021-e-amended-court-reporting.pdf, para. 3.

**crt-co-kc-ao-2019-a-district-civil-assignment: OK. Waits on Lexis (C.R.M.).** The para. 9 exception, the seven-county magistrate list and the 2013-F wording all match. 2013-F was checked on the page image: dated "first day of November, 2013", and para. 2 is quoted exactly. Two optional notes:
- 2013-F para. 9 says parties "have the privilege to object to the assignment of a Magistrate ... See Rule 6, C.R.M." The notes could cite that instead of only "the C.R.M."
- "Division E ... is based in Kit Carson County" is para. 3 of the 2019 order. The judges page lists the Division E judge with 970-762-7010, which the Collections page gives as Phillips County's number. The rule's "ask the clerk" already covers this.

## Summary
- Serious: none.
- Minor: in-person-unless-permission, closures, free-legal-clinic, ao-2016-a-2-transcripts, ao-2021-e-transcripts-sealed (5).
- OK: fed-return-date, civil-return-money, sc-in-person-trial, sc-no-local-information, clerk-hours-email, self-help-coordinator, ao-2020-g-fed-cares-assertion, ao-2021-17-efiling, ao-2019-a-district-civil-assignment (9).
- Waiting on Lexis: civil-return-money (C.R.C.P. 312), in-person-unless-permission (C.R.C.P. 343, 369), sc-in-person-trial (C.R.C.P. 343, small claims rules), closures (C.R.C.P. 6/306), ao-2019-a (C.R.M.).
- Not a clean round, so a round 3 is allowed once the five minor fixes are in. Rows edited after this round go in the log's §13.
