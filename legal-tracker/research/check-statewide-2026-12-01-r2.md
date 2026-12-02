# [Court research] Independent check, round 2: statewide rules and forms (CO), 2026-12-01

Checker: fresh agent, SOP rule 80 round 2. Rows: `legal-tracker/research/staging/statewide-rules.csv` (66). Each row was read before the decision log's list of round 1 fixes.

Sources:
- Change orders and CJDs in `~/court-corpus-build/CO/rules/` and `rules/cjd/`, forms and pages in `forms/`.
- 2026 C.R.S. from `~/local-corpus-build/CO/_state/statutes/`. Read whole: 13-6-403(1), 13-6-407, 13-6-411, 13-6-411.5, 13-40-109, 13-40-110(1), 13-40-115, 13-40-122(1), 5-12-102(4), 5-12-106. Also the table of contents for part 1 of article 12 of title 38.
- Every quote was matched mechanically against the extracted text, and against the clean second half wherever an order has one.
- Page images were rendered at 150 dpi and viewed for every quote taken from a redline order: 2001(16) pp. 3, 6, 7, 9, 10, 12, 13; 2007(02) p. 1; 2008(17) p. 1.
- The adopted-rules listing (`rule-changes-adopted-p*.html`) was read for county court and small claims orders after each row's order. None was found beyond those already noted. Rule Change 2024(04) covers CRCCP Forms 4 and 5 only, and no row cites those.

## General finding

**R2-G1. "Part 1 of article 12 of title 38" is not only the security deposit statute (moderate).** In the 2026 C.R.S., part 1 ("Security Deposits - Wrongful Withholding") runs from 38-12-101 to 38-12-106. It includes **38-12-105** ("Late fees charged to tenants ... maximum late fee amounts") and **38-12-106** ("Security deposits - limitation on pet security deposit and rent"). Several rows gloss 13-6-411.5(2) and 13-6-407(2)(b) as "(the security deposit statute)" or "actions under the security deposit statute". That gloss is narrower than the statute's words.
- It doesn't change the rent conclusion. A claim for unpaid rent does not arise *under* part 1.
- It does leave a second open question: whether a landlord's claim for late fees or pet rent "arises under" part 1. That is for the courts; the cautious course is the same (file where a defendant lives, works, studies or has a business office).
- Fix, in every row named below: replace "(the security deposit statute)" with "(C.R.S. 38-12-101 to -106: security deposits, late fees and pet deposits and pet rent)". After the damage-claim "is for the courts" sentence, add: "Whether a claim for late fees or pet rent arises under part 1 is also for the courts; the cautious course is the same."
- Lease-library targeted fix, to report and not edit here: `edu-entity-landlord-court-representation-co` says part 1 "covers security deposit and property damage disputes". Proposed fix: "...part 1 of article 12 of title 38 (security deposits, late fees and pet deposits and rent), including security deposit and property damage disputes, ...".

## Row by row

**co-rule-303-1-fed-commencement:** OK. Quote matches the clean half of 2025(26). Adopted December 11, 2025, effective March 16, 2026. Waits on Lexis.

**co-rule-303-1-fed-summons-issue:** OK. The rule keeps "only after docketed" and "all process by the clerk", each in its own sentence. The blank lease_row is right. Waits on Lexis.

**co-rule-304-b2-fed-papers-served:** OK. The quote is in the clean half of 2025(03) (January 16, 2025). The 13-40-110(1)(a) and (1)(f) quotes match the statute. Keeping lease_row `edu-eviction-service-party-co` is justified: it states the 7 days before the appearance date. Waits on Lexis.

**co-rule-312-a-civil-appearance-date:** OK (2024(09) clean half; May 2, 2024). Waits on Lexis.

**co-rule-312-5-e-tender-full-payment:** OK. The quote matches the clean half. The 13-40-115(4) and (5) quotes match the statute, and the IP(4) source note (HB 25-1168, effective August 6, 2025) is right. lease_row `edu-cure-until-judgment-co` fits. Waits on Lexis.

**co-rule-316-5-a-request-documents:** OK. Waits on Lexis.

**co-rule-316-5-b-trial-7-to-10-days:** OK. Optional: the plain rule's "missing it can bring sanctions including attorney fees; the court may encourage mediation" comes from sentences that are in the clean half but not in the quote. Fix: extend the quote with "Failure to appear at a pretrial conference may result in appropriate sanctions, including an award of attorney fees and expenses incurred by the appearing party. The court may encourage the parties to engage in mediation." Waits on Lexis.

**co-rule-316-5-c-discovery-at-pretrial:** OK. The quote is the clean half and the conditions are kept. Waits on Lexis.

**co-rule-343-i-remote-eviction:** OK. 2025(22) was adopted November 6, 2025, effective December 1, 2025. Waits on Lexis.

**co-rule-411-d-appeal-briefs:** OK. The quote is continuous in the clean half, and the conditions and exclusions are kept. Waits on Lexis.

**co-rule-312-5-a-fed-answer-and-appear:** OK. Waits on Lexis.

**co-rule-312-5-b-c-fed-motions-waiver:** OK. Waits on Lexis.

**co-rule-355-a-default-venue-check:** OK. Waits on Lexis (and on Rule 398).

**co-rule-355-b-fed-default-possession:** OK. The blank lease_row is right. Waits on Lexis.

**co-rule-355-c-default-at-trial:** OK. Waits on Lexis.

**co-rule-304-k-service-26-weeks:** OK (2022(02); the quote appears in both halves). Waits on Lexis.

**co-rule-503-a-small-claims-venue:** quote OK. The 2008(17) image shows "landlord/tenant relationship" struck and "security deposit dispute" underlined, and the quote is now continuous. The 13-6-411.5(1)-(2) quotes are verbatim, and the rent and damage-claim statements are correct, with "is for the courts" kept. Fix (R2-G1): change "(the security deposit statute)" and add the late-fee/pet-rent sentence. Waits on Lexis.

**co-rule-520-b-small-claims-attorneys:** OK.
- 520(a) checked on the 2001 p. 13 image: struck "(C)" is left out, and "RULE 509 (B)(2)" is added text.
- 520(b) and (e) checked on the 2007(02) image: no markup; adopted January 11, 2007.
- The 13-6-407(2)-(4) paraphrase matches the statute.
- Waits on Lexis.

**co-cjd-13-01-approved-forms:** OK.

**co-cjd-13-01-self-help-limits:** OK. The mechanical mismatch is only the page footer between (b)(1) and (2). The quoted (b)(1), (2), (3), (5) and the not-confidential sentence match the text, and the citation now covers (a)(8), (11), (24).

**co-cjd-11-01-efile-return-date:** OK. Sec. XII.A and the "Courts are not required to reject" sentence are confirmed, and Attachment A lists "Documents filed fewer than seven (7) business days before the set return date, C.R.C.P. 305.5(d)".

**co-cjd-06-03-interpreters-parties:** OK.

**co-cjd-23-03-trials-in-person:** OK.

**co-cjd-85-22-appealed-judgment-interest:** OK. 5-12-106 was read whole.
- (1)(a)-(b), (2)(a), (3) and the 13-21-101 exception are stated correctly.
- (2)(b) does read "Notwithstanding any other provision of this subsection (2), the rate of interest shall be no lower than the percentage authorized in section 5-12-102 (4)(b)", and 5-12-102(4)(b) is "eight percent per annum compounded annually". The floor statement and "the statute controls" are correct.
- The table row "January 1, 2026 / 6% / January 7, 2026" matches; the directive is dated January 8, 2026.
- CJD 85-22 and 5-12-106 are consistent apart from the floor, which the row states.

**co-cjd-98-01-costs-not-waivable:** OK ("Amended April 2025"; the "only" is removed).

**co-cjd-98-01-installments:** OK.

**co-rule-509-b1-small-claims-entity-rep:** OK. 2020(01) clean half, March 5, 2020; identical to 13-6-407(2)(a)(I). Waits on Lexis.

**co-rule-509-b3-small-claims-property-manager:** quote OK (p. 10 image: all added capitals, nothing struck). The 13-6-407(2)(b) quote is verbatim.
- Fix (R2-G1): change "(the security deposit statute)".
- Minor wording: the statute grants the right in that class but does not itself say "only". Suggested: "The statute above the rule gives the same right in actions arising under part 1 of article 12 of title 38 (...) (13-6-407(2)(b)); outside that class the statute's general rule applies, under which an individual owner represents himself or herself and an entity appears through its own officer, member or employee (13-6-407(2)(a)(I)); the statute controls."
- Waits on Lexis.

**co-rule-509-a-small-claims-real-party:** OK. The p. 9 image shows (a) is all added. The 13-6-407(1) and (5) quotes are verbatim. Waits on Lexis.

**co-rule-503-b-small-claims-consent-venue:** OK. The p. 3 image matches, and 13-6-411.5(3) is verbatim. Waits on Lexis.

**co-rule-515-a-small-claims-default-venue:** OK. The quoted sentence on the p. 12 image is unedited. Waits on Lexis.

**co-rule-504-a-small-claims-service-15-days:** OK. On the p. 3 image, "(PART 2)," is struck and is now out of the quote; (b)(1) is unedited. On the p. 6 image, C.(1) has "JDF-250" and "and in the file" struck, both left out, and "(a) Service by Certified Mail." is struck; (2) is unedited. The plain rule matches. Waits on Lexis and on Rule Change 2006-04 (still not saved).

**co-rule-511-a-small-claims-no-jury:** OK (p. 10 image). The blank lease_row is right. Waits on Lexis.

**co-rule-510-a-small-claims-no-discovery:** minor quote issue. On the p. 10 image, (a) reads "Depositions, ~~and~~ discovery, DISCLOSURE STATEMENTS, AND PRE-TRIAL CONFERENCES ...". The "[...]" after "Depositions," stands for the struck "and", so it marks an omission where the adopted text has none (the same issue round 1 raised on 503(a)). Fix: quote (a) continuously, "Depositions, discovery, DISCLOSURE STATEMENTS, AND PRE-TRIAL CONFERENCES shall not be permitted in small claims court proceedings.", and keep only the "[...]" before (b)'s text, which skips the struck heading "SUBPOENAS.". Waits on Lexis.

**co-rule-517-a-small-claims-no-auto-stay:** OK. On the pp. 12-13 images, "County Court" is struck and "APPLICABLE IN COUNTY COURT" is added; the quote follows the adopted text. Waits on Lexis.

**co-rule-519-small-claims-appeal:** OK (p. 13 image, unedited). Waits on Lexis.

**co-rule-506-a-small-claims-forms-required (new):** OK.
- On the p. 7 image, the quote leaves out the struck "JDF-250", "with a caption that conforms with C.R.C.P. 10," and "JDF-257", and keeps the added "S" and "APPENDED TO THESE RULES". No inserted word is missing.
- The plain rule is no wider than the text, and 506(b) names no other form.
- The 2008(17) appendix lists JDF 250 (four parts), and the 2001 order's own contents list "Small Claims Forms JDF 249 through JDF 260". Optional: add that line to notes.
- Waits on Lexis.

**co-form-fees-small-claims:** OK (fee figures match the page).

**co-form-fees-county-civil-money:** OK. Figures match: (III.5)(A), (C) and (E), "See also C.R.S. 13-32-101(9)", and the "Evictions (any amount) $0 ... 13-32-101(1)(c)(V)" defendant line.

**co-form-fees-collection:** OK.

**co-form-small-claims-limit-and-venue-guide:** OK (the page's own typo "involves is" is quoted verbatim). Optional (R2-G1): add the late-fee/pet-rent sentence to the notes' "is for the courts" line.

**co-form-small-claims-service-15-days-guide:** OK.

**co-form-mandatory-mediation-odr:** OK as a reading of the page; the notes carry 13-40-110(1)(c), (1)(a)(II)(A) and (1)(d), all verbatim against the statute. Minor: the plain rule still says "The landlord schedules through the Office of Dispute Resolution within 14 days of the request". Fix: "The landlord schedules through the Office of Dispute Resolution, which must schedule the mediation no later than 14 calendar days after the landlord's request (13-40-110(1)(c))." Also "if the tenant has disclosed in writing" should become "unless the tenant did not disclose (or declined to disclose) in writing in response to the landlord's written inquiry (13-40-110(1)(a)(II)(A))".

**co-form-jdf100-file-in-property-county:** OK (13-40-109 quote verbatim).

**co-form-jdf100-landlord-fees:** OK.

**co-form-jdf100-posting-no-money-judgment:** OK. The remaining "[...]" skips item d) (still submit JDF 98), which is real omitted text. The mechanical mismatch is from two-column extraction.

**co-form-jdf100-landlord-reply-default:** OK.

**co-form-jdf102-primary-language:** OK. The 13-40-106(3) quote is consistent with round 1's read. The lease_row `edu-translation-duty-co` states the notice-language duty, and the row says it covers the notice, not the summons.

**co-form-jdf102-return-date-meeting:** OK.

**co-form-jdf102-suppression-remote:** OK.

**co-form-jdf102-jury-fee-nonrefundable:** OK (the lease_row is marked related only).

**co-form-jdf101-attachments:** OK. "Attach the Demand for Compliance (JDF 99 A) for each missed payment" is confirmed.

**co-form-jdf101-federal-mortgage-military:** OK.

**co-form-jdf101-county-court-25000:** OK (13-40-109 limit verbatim).

**co-form-jdf101-mediation-certification:** OK (matches 13-40-110(1)(a)(II)(A) and (III)).

**co-form-jdf109-writ-stay:** OK. Every exception matches 13-40-122(1)(a), (a.5) and (b), each in its own sentence. Optional: 122(1)(a) opens "Except as provided in subsection (1)(a.5)". Add to notes: "(a.5) itself sets only the 30-day execution delay and daytime execution; it states no other issue time."

**co-form-jdf109-writ-49-days:** OK.

**co-form-jdf98-server-qualification:** OK.

**co-form-jdf107a-30-day-stay:** OK (both lease rows fit).

**co-form-jdf250-venue-oath:** OK. The notes on 506(a) and JDF 250 are now right.

**co-form-jdf250-claim-limits:** minor notes fix. "The limits are statutory (13-6-403, 13-6-411 or similar; statutes layer)" should read "The limits are statutory: $7,500 in 13-6-403(1)(a); no more than two claims per month and eighteen per year in a county's small claims court, with the plaintiff's certification, in 13-6-411(1)."

**co-form-jdf250-attorney-notice-removal:** OK.

**co-form-jdf248-venue-conflict:** OK apart from R2-G1. Fix: "actions under the security deposit statute" becomes "actions arising under part 1 of article 12 of title 38 (security deposits, late fees and pet deposits and rent)", plus the late-fee/pet-rent sentence. The guess about Taylor's case is gone and is now a question in `needs-taylor.md`.

**co-form-jdf248-interest-no-jury:** OK.

**co-form-jdf248-service-15-days-not-self:** OK (the Rule 504(b)(1) quote matches the p. 3 image).

**co-form-jdf99a-cure-periods-and-service:** OK ("Exempt agreements are for Landlords with five or fewer single-family homes, and the 10day notice is waived in the lease" is confirmed).

## lease_row ids
All 15 ids exist in `lease-clause-library/lease-clauses.csv`, and each fits as stated. The only content issue is the part 1 description in `edu-entity-landlord-court-representation-co` (R2-G1, targeted fix to report).

## Counts
- 66 rows checked.
- Needing a fix: 6.
  - Moderate, R2-G1: co-rule-503-a-small-claims-venue, co-rule-509-b3-small-claims-property-manager, co-form-jdf248-venue-conflict.
  - Minor: co-rule-510-a-small-claims-no-discovery (quote "[...]" for a struck word), co-form-mandatory-mediation-odr (plain rule), co-form-jdf250-claim-limits (statute pointer).
- Optional only: co-rule-316-5-b, co-rule-506-a, co-form-small-claims-limit-and-venue-guide, co-form-jdf109-writ-stay.
- No struck words in any quote, no missing inserted words, and no wrong citation or effective date.
- Not a clean round. Round 3 is needed only for the six rows above.

## Rows that wait on the compiled rules (Lexis, Taylor's Chrome)
All 29 C.R.C.P. rows (every `co-rule-*` id). Highest priority are the rows from orders with no clean copy (2001(16), 2007(02), 2008(17)): 503(a), 503(b), 504, 506(a), 509(a), 509(b)(3), 510(a), 511(a), 515(a), 517(a), 519 and 520. Rule 504 also waits on Rule Change 2006-04, still not saved. Rule 398 and 305.5(d) are still to be read. The CJD, form and Judicial Branch page rows don't wait on Lexis.
