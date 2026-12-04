# Independent check, round 3 (last): Douglas County Court, Small Claims Division, 23rd JD, Douglas County Sheriff

Staging file: `legal-tracker/research/staging/court-douglas.csv` (23 rows). Checked 2026-12-03, from disk only (no fetches). The CSV was not edited.

**Counts: 23 checked. SERIOUS 0, MINOR 2 rows, OK 21.**

MINOR: `crt-co-douglas-fed-notice-habitability-deposit`, `crt-co-douglas-fed-answer-fee`.

What I did:
- **Quotes.** My own script split every quote on `[...]`, folded whitespace, curly quotes, dashes and `**`, applied NFKC, and searched each piece in `douglas/txt/`, `arapahoe/txt/` and the official C.R.S. 2026 titles. Every piece matched verbatim except the writ brochure's letter-spaced line ("As soon as the Writ is issued it is enforceable."), which matches with spaces removed and on the page (round 2 read the image). I rendered page 2 of `civil-summons-money.pdf` and read the PDF's link: the Division F address is `23Doug-DivF@judicial.state.co.us` (the plain text's "23DougDivF" drops the line-break hyphen), so the remote-participation row is right.
- **Related ids.** Every `crt-`/`co-` id in a rule or notes exists in `court-rules-CO.csv` or the staging file; `edu-post-writ-possessions-co` (removed-property notes) is a lease-library row and exists in `lease-clauses.csv`. Read the rule text of co-form-jdf109-writ-stay, crt-co-writ-timing, crt-co-remote-participation, co-form-fees-county-civil-money, crt-co-small-claims-venue, co-rule-small-claims-venue-check-before-filing, co-rule-312-a-civil-appearance-date, co-rule-306-a-time-computation, crt-co-cure-until-judgment, crt-co-form-jdf108-documents-96-hours, co-form-jdf102-jury-fee-nonrefundable.
- **Statutes read in full** (official 2026 text): 13-40-108; 13-40-111; 13-40-112; 13-40-113; 13-40-113.5; 13-40-114; 13-40-115; 13-40-117; 13-40-118; 13-40-120; 13-40-121; 13-40-122; article 40 searched for every "deposit"/"registry"; 13-32-101(1)(c) (both versions), (9), (10); 13-6-311; 13-6-410; 13-5-123.1; 13-5-123.2; 30-1-104(1)(a.5), (h.5), (gg), (1.5), (2); 30-1-105.5; 30-1-109; 38-12-507(2); 38-12-1302; 38-12-1303; 38-20-102(3); 38-20-107; 38-20-116(1)-(2).
- **Court and sheriff documents read:** eviction notice and money-case notice (both pages), both return-date sheets, self-help sheet and appointment flyer, JDF 4, records sheet, county page transcript section, Virtual Courtrooms page, the order listing, CJOs 25-02, 25-22 (transcript line), 25-34 and the Third Amended 26-01, the sheriff's Civil, Civil Fees and Mileage Fees pages, both brochures.

---

## Round 2's fixes (all applied; checked)

- **sheriff-writ-timing:** the landlord line now puts the documented victim-survivor case in the 30-day box with no small-landlord exception, and the benefits case with both exceptions; matches 13-40-122(1)(a), (a.5), (b) and JDF 109 Sec. 3. The 49-day expiry is cited as 13-40-115(3) in the rule and the round notes. OK.
- **fed-notice-habitability-deposit:** the verbless clause is repaired and 38-12-507(2)(h)(I)-(II) is stated with the frivolous/delay exception; (2)(d)(I)-(III) right; 13-40-118 limited to county court nonpayment appeals. One remaining gap, below.
- **money-case-notice:** both versions of 13-32-101(1)(c)(III.5) read: the notice's $90/$110/$140 and $95/$115/$145 are the current $80/$100/$130 and $85/$105/$135 plus the $10 (9) fee; the 2027 version is $5 lower in each band ($75/$95/$125; $80/$100/$130) and 13-1-505(1)(a) and 13-32-101(10) add the $10 surcharge. "received" wording right. OK.
- **sheriff-service-request:** 30-1-104(1)(a.5), (h.5)(II), 30-1-105.5(1)-(2) and 30-1-109 stated right; mileage table ($6 to $14) and the $5 notary match the pages. OK.
- **sheriff-writ-fee:** (gg) and (2) stated right (mileage outside "actual expenses"; accounting before charging; transportation once per location); both readings of the $135 and the $235 arithmetic right. OK.
- **fed-notice-lease-ended:** citation now has (5); 38-12-1303(2)(c) correctly covers only 1302(1)(a), (b), (d), (e), (f). OK.
- **fed-return-deadline:** matches the notice; 13-40-111(1), 112(1), 113(1)(a)-(b), (4)(a), 115(1) stated with their conditions. OK.
- **records-transcripts:** citation and notes updated; "no posted 23rd JD order is on it by title" sized to what was read; 13-6-311(1)(b), (2) and 13-6-410 right. OK.
- **which-orders-govern:** 24 orders counted (10 read, 14 by title, 25-48 now covered); 13-5-123.1(1) and 13-5-123.2(3) match. OK.

---

## MINOR

### crt-co-douglas-fed-notice-habitability-deposit: MINOR

**Source.** C.R.S. 13-40-120:
> Appellate review of the judgment of the district courts of this state, in proceedings under this article, is allowed as provided by law and the Colorado appellate rules. In cases of appeal from judgments founded upon causes of action embraced in section 13-40-104 (1)(d), the deposit of rent money during pendency of appeal shall be made, or judgment of affirmance shall be entered, in the manner provided in section 13-40-118.

**Problem.** The row says "The only rent deposit article 40 requires at filing is the deposit of the rent found due when a tenant appeals a county court judgment in a nonpayment case (13-40-118)." Article 40 also requires it, in the same manner, on an appeal from a district court judgment in a nonpayment case (13-40-120), and Douglas hears district court evictions (2027 return-date sheet). The point of the sentence (no deposit is required with the answer) stands; "only" is too narrow. (I searched all of article 40 for "deposit" and "registry": 118, 120 and 121 are the only deposit sections; 13-40-115(4) lets a tenant pay the court but doesn't require it.)

**Replace** "The only rent deposit article 40 requires at filing is the deposit of the rent found due when a tenant appeals a county court judgment in a nonpayment case (13-40-118)." **with**:
> The only rent deposits article 40 requires are on a tenant's appeal in a nonpayment case: the rent found due, deposited when the tenant appeals a county court judgment (13-40-118), and in the same manner on an appeal from a district court judgment (13-40-120).

Citation: change "C.R.S. 38-12-507(2), 13-40-118" to "C.R.S. 38-12-507(2), 13-40-118, 13-40-120"; notes: "13-40-118 read" to "13-40-118 and 13-40-120 read".

### crt-co-douglas-fed-answer-fee: MINOR

**Source.** `crt-co-remote-participation` (rule text, last sentence):
> A defendant pays no e-filing or other fee for filings.

`co-form-fees-county-civil-money`:
> a tenant answering an eviction pays no fee, including for counterclaims

**Problem.** The row cites `crt-co-remote-participation` as the Judicial Branch fee list: "the Judicial Branch fee list shows no fee for an eviction answer (co-form-fees-county-civil-money, crt-co-remote-participation)". That row is the 13-40-113.5 row, not the fee list; it belongs with the 113.5(1)(c)(II) statement.

**Replace** "documents a defendant files (13-40-113.5(1)(c)(II)); and the Judicial Branch fee list shows no fee for an eviction answer (co-form-fees-county-civil-money, crt-co-remote-participation)." **with**:
> documents a defendant files (13-40-113.5(1)(c)(II); crt-co-remote-participation); and the Judicial Branch fee list shows no fee for an eviction answer (co-form-fees-county-civil-money).

---

## OK (21)

- `crt-co-douglas-clerk-filing`: hours, window, mail address, no faxes, FAQ Q7 and the e-filing page match; 13-40-113.5(1)(b) right; cautious landlord line.
- `crt-co-douglas-civil-return-dates`: both sheets match; 2027 Judicial Conference weekday mismatch real (September 12, 2027 is a Sunday); 13-40-111(1), 112(3), 312(a) right.
- `crt-co-douglas-fed-return-deadline`: see round 2 fixes.
- `crt-co-douglas-fed-notice-lease-ended`: see round 2 fixes; real conflict, sized right.
- `crt-co-douglas-fed-notice-continuances`: 13-40-113(4)(a), (a.5), 113.5(2) (with "to the extent practicable"), 114 and 38-12-507(2)(d)(II) right.
- `crt-co-douglas-remote-participation`: county page, Virtual Courtrooms page, notice items 7-8, money notice item 8 (`23Doug-DivF@`, from the PDF link) match; 113.5(1)(a), (2) right and limited to residential county court evictions.
- `crt-co-douglas-money-case-notice`: see round 2 fixes; notice text (C cases only, 4:30 p.m., mail must arrive, jury in the answer, $98) matches.
- `crt-co-douglas-self-help`: matches the sheet and flyer.
- `crt-co-douglas-records-transcripts`: see round 2 fixes; JDF 4 prices and audio note, records sheet (3 business days) and CJO 25-22's transcript line ("may be ordered through the office of the clerk of the court") match.
- `crt-co-douglas-sc-published`: search, sheet, money notice, FAQ, CJO 25-02 (Division A small claims) and Third Amended 26-01 (no small claims line; county civil Division F) match.
- `crt-co-douglas-sheriff-service-request`: see round 2 fixes.
- `crt-co-douglas-sheriff-brochure-service-rules`: brochure text and 13-40-108(1)-(2), 112(1)-(2), (4) right; day-after mailing correctly called stricter.
- `crt-co-douglas-sheriff-writ-timing`: see round 2 fixes.
- `crt-co-douglas-sheriff-writ-execution`: writ brochure and Civil page match; 13-40-122(1)(b)-(c) right.
- `crt-co-douglas-sheriff-writ-fee`: see round 2 fixes.
- `crt-co-douglas-sheriff-removed-property`: brochure text; 13-40-122(2)-(4), 38-20-102(3)(a), 38-20-107(1)-(2), 38-20-116(1)-(2) with their limits; open points left to the courts.
- `crt-co-douglas-sheriff-pets`: brochure text and 13-40-122(2.5) right; real conflict.
- `crt-co-23jd-which-orders-govern`: see round 2 fixes.
- `crt-co-23jd-cjo-25-21-reporters`: matches the order; notes fixed in round 2.
- `crt-co-23jd-cjo-25-34-closures`: matches sections I.A-C and II.A; time counting matches co-rule-306-a-time-computation.
- `crt-co-23jd-cjo-25-22-devices`: matches the order.
