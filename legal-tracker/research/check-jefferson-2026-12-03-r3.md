# Independent check, round 3 (last): Jefferson County Court, Small Claims Division, 1st JD, Jefferson County Sheriff

Staging file: `legal-tracker/research/staging/court-jefferson.csv` (21 rows). Checked 2026-12-03, from disk only (no fetches). The CSV was not edited. Rounds 1 and 2 and the drafter's notes were not taken as given; every row was read fresh.

**Counts: 21 checked. OK 20, MINOR 1, SERIOUS 0.**

MINOR: `crt-co-jefferson-sheriff-service-request`.

What I did:
- **Quotes.** Split every quote on `[...]`, normalized (NFKC, whitespace, curly quotes and dashes, HTML tags stripped) and searched each piece in `~/court-corpus-build/CO/courts/jefferson/txt/` and `ocr/`, `~/court-corpus-build/CO/rules/lexis/`, `forms/list-fees.html` and C.R.S. 2026 titles 13 and 30. **All 80 pieces found verbatim**, each in the document the row cites.
- **Scans.** Rendered at 100 dpi (`pdftoppm -r 100 -png`) and read as images: CJO 2022-03 p. 5 (county civil requirements), CJO 2017-10 p. 2 (transcripts, the CJD 05-03 V(E) exception, payment, CJD control clause, Chief Judge exceptions), CJO 2016-13 pp. 2-3 (rescheduling, Jefferson bond and Gilpin mail rules, delayed opening). The OCR text and the rows' quotes and paraphrases match the images. CJO 2022-03 p. 1 and CJO 2016-13 p. 1 read in OCR (effective dates, pro se paper filing, small claims excluded).
- **Ids.** Every `crt-`/`co-` id named in a rule, note or citation exists in `court-rules-CO.csv` or the staging file (script check, 0 missing). The pointed-to statewide rows were read (summons service and timing, notice service methods, posting possession only, trial setting, remote participation, writ timing and 49-day expiry, writ property and pets, closely held entity, small claims procedure and representation, CJD 11-01, 13-01, 06-03, Rules 304, 312, 312.5, 355, 398, 511, 519, JDF 98, 106 A, 107 B, 108, 251, 256, fee rows); each Jefferson row uses them consistently.
- **Higher law read in full** (official C.R.S. 2026): 13-1-127 (all); 13-6-410; 13-32-101(1)(c)(III.5) (both versions); 13-40-107; 13-40-108; 13-40-110(1)(a); 13-40-111; 13-40-112; 13-40-113; 13-40-113.5; 13-40-114; 13-40-115; 13-40-122(1)-(3); 30-1-104 (all of (1), (1.5), (2)); 30-1-105.5; 30-1-106; 30-1-107; 30-1-108; 30-1-109; 30-1-116; 38-12-203(1) (lead-in). C.R.C.P. 312(a), 316.5(b), 355, 369(d), (f), (g) (Lexis text on disk).
- **Court and sheriff documents read in full:** the three eviction instruction sheets, the three money-case sheets, Notice to Set Hearing (Div H), Hearing Setting Schedule (Division H line), standing order on interrogatories, corporate officer motion, JDF 250 (Response Only), JDF 4, Courtroom Basics, the location, Clerk of Court, county, Local Forms, Evictions and Civil Information and Free Legal Clinics pages, the sheriff's Civil Process, Eviction Process and intake pages, and CJO 2019-07 and 2020-05 (not cited; nothing in them bears on a row).

**Rows changed in rounds 1 and 2:** all accurate against their sources with nothing dropped. Notice service (13-40-108(1)-(2), including "Except as provided in subsection (2)" and the courier proof-of-delivery condition) and summons service (13-40-112(1)-(3), 13-40-115(1)-(2); mailing in every case by the next business day is the cautious course under (2)'s structure) are sized right and their landlord lines are safe. The div-h-settings fix now carries the 48-hour limit of 113.5(1)(a), and its notes agree with the rule. The courtroom-basics simplification no longer states an evidence rule not read. The transcripts row keeps the order's "unless done so pursuant to CJD 05-03, Section V(E)" exception (image-checked). The sc-response-form fee arithmetic checks ($85/$105/$135 + $10; $235 + $30; (9) excludes small claims). The writ-execution row says "should be specified", as the page does.

---

## MINOR

### crt-co-jefferson-sheriff-service-request: MINOR

**Source.** `sheriff-civil-process.txt`, How to Submit Documents:
> By Mail
> Mail documents with check or money order to:
> Jefferson County Sheriff's Office
> Civil Unit

and, under the fee schedule:
> Payment accepted: Cash, check, money order, or credit/debit card.

**Problem.** The row gives the four payment methods without the page's limit for mailed papers, and its landlord line ("send the papers with the information sheet, payment and a stamped return envelope") reads as mailing. A landlord who mails cash or card details may have the request returned, costing days against the 7-day service deadline.

**Replace** "Payment is by cash, check payable to 'Jefferson County Sheriff', money order or card." **with**:
> Payment is by cash, check payable to 'Jefferson County Sheriff', money order or card; papers sent by mail go with a check or money order.

**Replace** "For a landlord: send the papers with the information sheet, payment and a stamped return envelope" **with**:
> For a landlord: send the papers with the information sheet, payment (a check or money order if mailed) and a stamped return envelope

---

## OK (no change)

- `crt-co-jefferson-fed-return-date` (round 1 fix): matches all three sheets; 13-40-111(1), 113(1)(a), (4)(a), (a.5) (the 38-12-203(1)(f) carve-out is the mobile home park termination), 113.5(1)(a); C.R.C.P. 355(b).
- `crt-co-jefferson-fed-instructions-served` (round 1 fix): attorney sheet's duty, tenant sheet media/8453, and the "every document served" line match; the page and packet don't say a pro se landlord must serve them; the cautious course is sound.
- `crt-co-jefferson-fed-mediation` (round 1 fix): "You are expected to mediate" is in both sections; the court-ordered point is stated as unknown; 316.5(b) verbatim; 13-40-110 kept separate.
- `crt-co-jefferson-fed-default-motion`: pro se and attorney sheets, Blank Return Docket, 13-40-111(1) and Rule 355(b) (close of business, service complete under 13-40-112) match; landlord line safe.
- `crt-co-jefferson-money-case-procedure` (round 1 fix): the Division H procedure and both sheets match; Rule 312(a) (on or before the appearance date, 63 days, 14 days' service) stated right; serving both sheets is the cautious course.
- `crt-co-jefferson-div-h-settings` (rounds 1 and 2 fixes): notice form, Division H procedure and setting schedule match; 113.5(1)(a) with its 48-hour limit.
- `crt-co-jefferson-interrogatories-standing-order`: the order (signed) and 369(d), (f), (g) match; the service-versus-receipt difference is stated; "later of" is the cautious course.
- `crt-co-jefferson-corporate-officer-motion`: matches the form and 13-1-127(1)(a), (1)(i), (2)(a)-(b), (2.3), the 13-6-407 carve-out; (3) written resolution supports the landlord line.
- `crt-co-jefferson-pro-se-filing` (round 1 fix): location and Clerk of Court pages, 113.5(1)(b), (c)(II), (e) and the CJD 11-01 row match.
- `crt-co-jefferson-self-help`: hours conflict reported, not resolved; clinic window, Suite 2040, contacts match.
- `crt-co-jefferson-courtroom-basics` (rounds 1 and 2 fixes): brochure text and 13-40-113(4)(b) match.
- `crt-co-jefferson-interpreter`: pro se sheet, Clerk of Court page, JDF 101/103 question and CJD 06-03 row match.
- `crt-co-jefferson-sc-response-form` (rounds 1 and 2 fixes): JDF 250 text, the fee list and 13-32-101(1)(c)(III.5)(A), (C), (E), (1)(d), (9) match.
- `crt-co-jefferson-sheriff-notice-service` (round 1 fix): see above; the gap ("posting on the door as a first choice doesn't meet the statute") is sized right.
- `crt-co-jefferson-sheriff-summons-service` (round 1 fix): see above.
- `crt-co-jefferson-sheriff-writ-fee` (round 1 fix): fee schedule, Step 3 and 30-1-104(1)(gg), (2), 30-1-109, 13-40-122(1)(c) match; $35 + $130 is within the $200 cap; the open points are left to the courts.
- `crt-co-jefferson-sheriff-writ-execution` (round 2 fix): Step 3 and 13-40-115(3), 13-40-122(1)-(3), (2.5) match; "and all other occupants" left to the court.
- `crt-co-1jd-transcripts-no-audio` (round 2 fix): image-checked; JDF 4 (R: April 24, 2024) and 13-6-410 match; the gap is sized right and the CJD 05-03 control clause is kept.
- `crt-co-1jd-cjo-2016-13-closures`: image-checked; Jefferson bond and Gilpin mail exceptions kept.
- `crt-co-1jd-cjo-2022-03-efiling`: image-checked; the gap with 113.5(1)(b), (e) is limited to residential evictions in county court.
