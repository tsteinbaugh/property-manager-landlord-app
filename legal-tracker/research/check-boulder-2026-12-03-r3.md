# Independent check, round 3 (last): Boulder County Court (Boulder and Longmont), Small Claims Division, 20th JD, Boulder County Sheriff

Staging file: `legal-tracker/research/staging/court-boulder.csv` (20 rows). I checked it on 2026-12-03 from disk only, with no fetches, and did not edit the CSV.

**Counts: 20 checked. OK 19, MINOR 1, SERIOUS 0.**

What I did:
- **Quotes.** I split every quote on `[...]`, applied NFKC, folded curly quotes and dashes, collapsed whitespace and dropped C.R.S. page footers. I then searched each piece in `courts/boulder/txt/` and `ocr/`, `courts/douglas/txt/`, `rules/lexis/` and C.R.S. 2026 titles 13, 24 and 30. Every piece was found.
- **Page images at 100 dpi.** I compared AO 20-108 (amended January 16, 2026) handout pp. 6-7 with the answer-trial and writ rows: "within the next week", "48 hours to move out", "automatically issue, upon landlord's request", and the Writ, Stay of Execution and Set the Case for Trial definitions all match.
- **Higher law read in full** (official C.R.S. 2026 and the Lexis rule texts effective October 12, 2026):
  - C.R.S. 13-40-104(4)(a), 110(1), 110.5 (all), 111, 112, 113, 113.5, 115, 118, 120, 122(1)-(2.5);
  - C.R.S. 13-6-403, 407, 410, 411, 411.5, 415; 13-32-101(1)(c)(IV) (both versions); 13-1-505(1);
  - C.R.S. 30-1-104(1)(a.5), (h.5), (gg), (1.5), (2); 30-1-105.5; 30-1-106 to 109; 24-11-110;
  - C.R.C.P. 304(c), 306(a), 312(a), 316.5(b), 355(a), 411, 504, 507, 512, 515.
- **Related ids.** Every `crt-`, `co-` and `edu-` id in the rules and notes exists in `court-rules-CO.csv`, the staging file or `lease-clauses.csv`.

---

## MINOR

### crt-co-boulder-fed-handout-answer-trial: MINOR ("a trial isn't set within 5 days" is wider than 113(4)(a))

C.R.S. 13-40-113(4)(a):
> The court shall set a date for trial no sooner than seven days, but not more than ten days, after the answer is filed, unless the defendant requests a waiver of the requirement in the defendant's answer or after filing an answer; [...] The requirement set forth in this subsection (4)(a) does not apply to a forcible entry and detainer petition that alleges a substantial violation, as defined in section 13-40-107.5 (3), or terminates a tenancy pursuant to section 38-12-203 (1)(f), unless the alleged substantial violation or termination of tenancy is a result of unlawful sexual behavior, stalking, domestic violence, or domestic abuse, provided that the court has been made aware that the tenant is a victim-survivor.

C.R.C.P. 316.5(b) also opens "Except as provided by statute" and keeps the tenant's waiver.

The row states the waiver and the carve-outs correctly, then concludes flatly that "a trial isn't set within 5 days of an answer". That isn't true where the tenant waives the 7-day minimum, or in a substantial-violation or 38-12-203(1)(f) case that isn't tied to a victim-survivor. The landlord line has the same gap: it allows only a later date. A landlord in a substantial-violation case could be caught unprepared.

Replace:
"The statutes and rule control: a trial isn't set within 5 days of an answer, and the statute doesn't make the trial setting depend on the judge's view of the defense."

with:
"The statutes and rule control: a trial isn't set within 5 days of an answer unless the tenant waives the 7-day minimum or the case is a substantial-violation or 38-12-203(1)(f) case the 7-to-10-day rule doesn't reach, and the statute doesn't make the trial setting depend on the judge's view of the defense."

Replace:
"if the tenant answers, expect a trial 7 to 10 days after the answer (or later on the statute's grounds), and use that time"

with:
"if the tenant answers, expect a trial 7 to 10 days after the answer (later on the statute's grounds; possibly sooner if the tenant waives the rule or the case alleges a substantial violation or a 38-12-203(1)(f) termination), and use that time"

---

## OK rows

| id | Checked |
|---|---|
| crt-co-boulder-clerk-filing | The county page (hours, P.O. box, filing methods, fee warning), the Longmont page (hours only), the CCE note, AO 10-101 and 113.5(1)(b) all match. Round 1's fixes hold |
| crt-co-boulder-fed-filing-deadline-cap | AO 20-108 paras. 1-3 match. 111(1)'s 7-14 days, 112(1)'s personal-only service for a victim-survivor (on written or actual notice), 112(2)'s next-business-day mailing and 112(3)'s 7 days are right. So is the Wednesday arithmetic: 9 days before the return leaves two days to serve |
| crt-co-boulder-fed-return-mediation | The Evictions page's no-hearing dates match. So do paras. 4 and 7 and the mediation sheet. 110(1)(a)'s mandatory mediation and its exceptions are covered by the cited rows. 111(1) and (5) and 113(1)(a) are right |
| crt-co-boulder-fed-handout-writ-48-hours | The handout matches the image. 122(1)(a) is issuance at 48 hours; (b) is execution at 10 days, or 30 for benefits as the writ specifies, with both exceptions, daytime only; (a.5) is the 30-day statement and execution with no exceptions. 115(3) gives 49 days from issuance. The landlord line is safe |
| crt-co-boulder-fed-remote | Para. 5, 21-116 secs. C and E and the Virtual Courtrooms page match. 113.5(1)(a), including the court's discretion within 48 hours, and (2) are right. The conflict is limited to residential evictions in county court |
| crt-co-boulder-fed-suppressed-records-access | Round 2's fix applied. 110.5(1), (2), (3)(a)-(b), (5)(a)-(c) and (6) are stated correctly. The citation includes (5)-(6) |
| crt-co-boulder-civil-returns | The county page and AO 05-102 match. C.R.C.P. 312(a)'s 14 days and 355(a)'s venue check, 13-32-101(9) and 13-1-505(1)(a)(I) are right. 21-116 sec. C(10) lists "First Appearance Court and civil returns" |
| crt-co-boulder-civil-adr | Every figure matches AO 05-102: 63 days, $50, $1,000, 7 days, 35 days, the review date, 48 hours and 21 days |
| crt-co-boulder-self-help | The county page, the Boulder location page (walk-in 8-4), the brochure and the clinics sheet match |
| crt-co-boulder-sheriff-civil-service | The Civil Section and Balance Dues pages match. 30-1-104(1)(a.5) and (h.5)(I)-(II), 105.5, 109 and 13-40-112 are right. The landlord line is safe |
| crt-co-boulder-sheriff-writ | The Evictions page matches. (gg) is stated with its $200 cap, the two-hour exception, the accounting and once-per-location transportation. (2)'s definition of actual expenses (excluding mileage) and its fee set by ordinance or resolution, and 122(1)(a.5)-(c), (2) and (2.5) are right. The "for the courts" point is sized right |
| crt-co-boulder-sc-brochure | The fees match (1)(c)(IV)(A)-(F) and the 2027 version. 13-6-403(1)(a) excludes interest and costs. 411(1) and 411.5(1)-(2) are right. The venue landlord line stays within the VERIFIED `co-rule-small-claims-venue-check-before-filing` |
| crt-co-boulder-sc-service-mediation | C.R.C.P. 504(a)-(c), 304(c), 507 ("on or before the trial date"), 512(a)-(b) and 515(a)-(b) are stated correctly, and 13-6-415 agrees. The 7-day conflict is sized right |
| crt-co-boulder-sc-dated-materials | The JDF 82 R12-13 list and fees ($45, $45, $25, $20) match the raw text. It is called a difference, not a conflict |
| crt-co-20jd-which-orders-govern | The "replaces ... 10/03/25" line, the county page's 21-116 and 20-108 lines, and 20-109's "through June 1, 2021" match |
| crt-co-20jd-ao-03-106-efiling | Paras. 1, 2, 6, 7 and 13 match. The conflict with 113.5(1)(b) and (e) is real and limited to residential evictions in county court |
| crt-co-20jd-ao-20-113-audio | 20-113's text (FTR, $35, "listening purposes only", the CJD 05-01 release) matches. 13-6-410 is a real conflict limited to small claims appeals. 118 (deposit on filing or not perfected; on the appellee's motion, affirm with costs) and 120 are right |
| crt-co-20jd-ao-11-102-exhibits | The paraphrase matches the order: labels, civil e-filing within seven business days, pro se scanning and mailing, audio and video on a CD, DVD or flash drive, oversized items, and small claims pickup at 21 days and destruction at 35 |
| crt-co-20jd-ao-03-105-weather | Round 2's fix applied. 306(a)(1)'s forward and backward count matches, and 306(a)(2) counts "any other day ... when the court is closed" as a legal holiday. 24-11-110 and paras. 2 and 5 match |
