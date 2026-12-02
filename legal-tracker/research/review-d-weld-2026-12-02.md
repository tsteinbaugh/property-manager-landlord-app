# Review D: Weld County court rows (2026-12-02)

Scope: every NEEDS_REVIEW row in `staging/court-weld.csv` (34) and `staging/court-weld-sheriff.csv` (1), 35 rows in all. Read only; no CSV edited, nothing fetched.

Method: a script ran over each quote, split at "[...]", and searched for each piece word for word in the saved sources (whitespace, curly quotes and bullets normalized). The sources were the Weld court page, the FED CMO, the money memo, the small claims handout, the AO PDFs (pdftotext, or the saved OCR for the two scans), the Lexis rules, the CRS 2026 titles, the CJDs in `rules/cjd/` and the sheriff page. Six quotes didn't match on the first pass. All six turned out to be extraction artifacts and are confirmed: footnote markers ("9058(c)(1)2", "PPJ2"), page footers inside a sentence (handout pp. 2-3, 3-4 and 5-6; AO 2020-04 pp. 1-2), and bullet glyphs. The two scanned orders (legal services, fax filing) were checked against the page images. After that, each rule was read against its full source and against the higher statute or rule it relies on.

## Summary

| id | verdict | one line |
|---|---|---|
| crt-co-weld-fed-return-dates | READY | Matches the court page. |
| crt-co-weld-civil-return-nonappearance | FIX (Minor) | Note says "the clerk sets the summons return"; C.R.C.P. 303(b) lets an attorney or the clerk issue the summons. |
| crt-co-weld-sc-trial-days | READY | Matches the page and handout p. 4. |
| crt-co-weld-fed-cmo-serve-with-summons | READY | Matches the CMO p. 1; the 304(b)(2) list in the note is confirmed on Lexis. |
| crt-co-weld-fed-cmo-remote-or-person | READY | Matches; the 13-40-113.5(1)(a) mesh in the note is confirmed. |
| crt-co-weld-fed-cmo-settlement-terms | READY | Matches; 13-40-110.5(3) is confirmed. |
| crt-co-weld-fed-cmo-trial-prep | FIX (Minor, notes) | Rule is fine. The note's list of exceptions to the trial period leaves out 13-40-113(4)(a.5), and its "Waits on" doesn't hold the rule. |
| crt-co-weld-fed-cmo-cares-statement | READY | Matches the CMO p. 2 and fn. 2. |
| crt-co-weld-fed-cmo-interpreter-at-filing | READY | Matches. |
| crt-co-weld-money-magistrate-consent | FIX (Serious) | The rule says "a party" consents by submitting the PPJ, but only the plaintiff submits it, and it leaves out 13-6-501(5)'s all-parties waiver, which controls. The clerk's answer doesn't hold the row once fixed. |
| crt-co-weld-money-info-sheet | READY | Matches the memo and Attachment A. |
| crt-co-weld-money-ppj-return | READY | Matches the memo pp. 2-3. |
| crt-co-weld-money-alias-pluries | FIX (Minor, notes) | The note's quote of 304(k) is cut mid-sentence without a mark. |
| crt-co-weld-money-continuance | FIX (Minor) | The rule turns the memo's "Rule and case law" into a flat statement and says good cause "must be stated on the PPJ", though a continuance can also be asked for by motion. The note should say no county court continuance rule is in the saved rules. |
| crt-co-weld-money-attorney-fees | FIX (Minor) | "will generally consider" drops the memo's "favorably". |
| crt-co-weld-money-interpreters | READY | Matches; CJD 06-03 is consistent. |
| crt-co-weld-money-interest-zero-default | FIX (Minor) | 5-12-106(1) begins "Except as provided in section 13-21-101"; the rule leaves the exception out. Both statutes are otherwise confirmed. |
| crt-co-weld-money-bankruptcy | FIX (Minor) | The memo's "please state clearly" becomes "must say". |
| crt-co-weld-money-original-contracts | FIX (Minor) | Stale: 4-3-309 is saved now, so the "not in the saved corpus ... stays NEEDS_REVIEW" note is out of date. The rule should carry AO 13-06 para. 4 (which controls for negotiable instruments) and the narrower reach of 121 § 1-14(1)(f). |
| crt-co-weld-money-tagged-orders | FIX (Serious) | The mesh relies on CJD 11-01's "not required to reject", but C.R.C.P. 305.5(q)(3) and 121 § 1-26(15)(c) say a non-editable proposed order "shall be rejected". A directive doesn't override the rule. Whether a tagged order is a "proposed order" is for the courts. |
| crt-co-weld-sc-trial-day-mediation | READY | Matches the handout pp. 2-3; no small claims mediation rule is on Lexis. |
| crt-co-weld-sc-exhibits-11am | READY | Matches pp. 3-4; consistent with Rule 510. |
| crt-co-weld-sc-interpreter | FIX (Minor) | The handout says "may need to be continued ... depending on interpreter availability"; the rule says "will be continued" for both cases. |
| crt-co-weld-sc-collect-yourself | READY | Matches pp. 5-6. |
| crt-co-weld-court-information-center | READY | Matches the handout pp. 1 and 7 and the page's contact block. |
| crt-co-weld-money-return-statewide-guide | READY | Matches; the self-help page quotes and fees are confirmed. |
| crt-co-weld-ao-13-06-county-civil-efile | FIX (Minor) | The court field says District Court, but the order is captioned "COUNTY COURT, WELD COUNTY". Rule and quotes are fine. |
| crt-co-weld-ao-13-05-district-civil-efile | READY | Matches; 121 § 1-26(3)(b) is consistent with para. 6. |
| crt-co-weld-ao-2020-04-no-appeal-cost-bond | FIX (Minor) | The "$250" comes only from the order's 2020 quote of C.A.R. 7; current C.A.R. 7 isn't saved. |
| crt-co-weld-ao-2023-05-appearance-method | READY | Matches; 13-40-113.5(1)(a) and CJD 23-03 IV.A, IV.B and IV.E are confirmed. |
| crt-co-weld-ao-14-06-small-balances-waived | READY | Matches. |
| crt-co-weld-ao-01-legal-services-fee-waiver | READY | Matches the image; the CJD 98-01 (amended April 2025; saved copy 2026-03) quotes are confirmed. |
| crt-co-weld-ao-11-01-court-registry | FIX (Minor) | "will stay at least 90 days" is really the requester's attestation, and the good-cause denial is para. 5, not cited. |
| crt-co-weld-ao-01-no-fax-filing | READY | Matches the image. |
| crt-co-weld-sheriff-eviction-dob | READY | Matches the sheriff page; 30-1-104(1)(gg) is confirmed. |

Counts: 21 READY, 14 FIX (2 Serious, 12 Minor), 0 BLOCKED.

## Details

### crt-co-weld-fed-return-dates — READY
The page text matches exactly (it continues with ": Document FED CMO 8-12-25.pdf"). The Division C description comes from the page's heading.

### crt-co-weld-civil-return-nonappearance — FIX (Minor, notes)
The rule and quote match the page (the memo p. 2 has the same text without "excluding holidays and court closures"). The note claims more than the sources: C.R.C.P. 303(b) (Lexis) has the clerk issue the summons "Unless summons has prior thereto been issued and signed by an attorney", so it isn't always the clerk.
- Old: `the clerk sets the summons return.`
- New: `for a self-represented plaintiff the clerk issues the summons (C.R.C.P. 303(b): "Unless summons has prior thereto been issued and signed by an attorney, the clerk shall then sign and issue a summons"), so ask the clerk which time applies.`

### crt-co-weld-sc-trial-days — READY

### crt-co-weld-fed-cmo-serve-with-summons — READY
C.R.C.P. 304(b)(2) on Lexis lists JDF 102, JDF 101 or JDF 141, the blank answer and a blank JDF 108, as the note says.

### crt-co-weld-fed-cmo-remote-or-person — READY
CMO pp. 1 and 3 match, footnote 1 included. The quote of 13-40-113.5(1)(a) in the note is confirmed in CRS 2026.

### crt-co-weld-fed-cmo-settlement-terms — READY
13-40-110.5(3)(a) is confirmed: the record stays suppressed if the parties agree.

### crt-co-weld-fed-cmo-trial-prep — FIX (Minor, notes)
The quote and rule match CMO p. 2. Confirmed: 13-40-113(4)(a) and (b), and Rule 316.5(a)(1), (b) and (c) on Lexis, including "JDF 185 SC" in 316.5(a)(1) and the forms index, and JDF 108 in 304(b)(2). Two note points:
1. 13-40-113(4)(a.5) is a further exception: where the tenant raises a 13-40-104(4)(a) defense and asks for an extension, the court "shall find good cause exists to extend the trial date beyond ten days".
   - Old: `with the exceptions in 13-40-113(4)(a) (`
   - New: `with the exceptions in 13-40-113(4)(a) and (a.5) (a tenant raising a 13-40-104(4)(a) defense who asks for an extension gets one for good cause; `
2. The "Waits on: the Weld trial scheduling order" item doesn't hold the row. The rule only repeats what the CMO says and names no content for the "disclosures and exchanges".
   - Old: `Waits on: the Weld trial scheduling order, which isn't published (ask the clerk what its "disclosures and exchanges" are).`
   - New: `The Weld trial scheduling order isn't published (ask the clerk what its "disclosures and exchanges" are); the rule doesn't depend on it.`

### crt-co-weld-fed-cmo-cares-statement — READY
The quote matches once footnote markers 2 and 3 are dropped. Footnote 2 is the Arvada Village Gardens cite, as the rule says.

### crt-co-weld-fed-cmo-interpreter-at-filing — READY

### crt-co-weld-money-magistrate-consent — FIX (Serious)
The quote matches (footnote marker "2" after PPJ dropped). Problems:
- The memo is addressed to counsel, and the PPJ is the printout the plaintiff returns, so the memo's "By submitting your PPJ" is the plaintiff's consent, not "a party's".
- The rule text states the court practice without the higher law. C.R.S. 13-6-501(5) (confirmed in CRS 2026): "before a county court magistrate may hear any matter, all parties shall have waived, on the record, their right to proceed before a county judge. If any party fails to waive such right, or objects to the magistrate, that party's case must be rereferred to a county judge."
- C.R.M. 3(f)(2) and 8(b)(2) on Lexis are confirmed as the note says.

The note's "Waits on" (how Weld gets a non-appearing defendant's waiver) doesn't block. Once the rule states the statute, it no longer depends on the clerk's answer; that answer stays a needs-taylor item.
- Old rule: `All Weld County Court civil money cases are heard first in Division C (Centennial Building, 915 10th Street, Greeley, 2nd floor) before a magistrate. By submitting the court's proposed-judgment printout (PPJ), a party acknowledges the right to have the case heard by a county court judge and consents to the magistrate.`
- New rule: `All Weld County Court civil money cases are heard first in Division C (Centennial Building, 915 10th Street, Greeley, 2nd floor) before a magistrate. The memo says that by submitting the court's proposed-judgment printout (PPJ), which the plaintiff returns, the plaintiff acknowledges the right to have the case heard by a county court judge and consents to the magistrate. By statute, before a county court magistrate may hear any matter, all parties must have waived on the record their right to proceed before a county judge, and a party who doesn't waive or who objects has their case sent back to a county judge (C.R.S. 13-6-501(5)); the waiver is in writing or given orally in open court, states specifically that the right is waived, is filed, and can't be withdrawn (C.R.M. 3(f)(2)). The statute controls. The memo doesn't say how a defendant's waiver is obtained; ask the clerk.`
- Notes: Old `Waits on: the clerk's answer to how Weld obtains a non-appearing defendant's waiver before a magistrate enters a default judgment (needs-taylor.md).` New: `Open with the clerk (needs-taylor.md): how Weld obtains a non-appearing defendant's waiver before a magistrate enters a default judgment. The rule states the statute and doesn't depend on the answer.`

### crt-co-weld-money-info-sheet — READY

### crt-co-weld-money-ppj-return — READY
Each clause of the rule is in memo pp. 2-3: the deficiency order, "address service and appearance", and the default judgment marked on the PPJ with a minute order.

### crt-co-weld-money-alias-pluries — FIX (Minor, notes)
The rule and quote match memo p. 3. The note's quote of 304(k) stops at "shall extend the time for service" with no mark. The Lexis text goes on: "for an appropriate period. This subdivision (k) does not apply to service in a foreign country under rule 304(d)."
- Old: `the court shall extend the time for service" (co-rule-304-k-service-26-weeks)`
- New: `the court shall extend the time for service for an appropriate period" (co-rule-304-k-service-26-weeks)`

### crt-co-weld-money-continuance — FIX (Minor)
The quote matches. The memo also lets parties who are negotiating "file an unopposed motion for continued summons return", so "must be stated on the PPJ" is narrower than the memo. The good-cause standard is the memo's own reading of "The Rule and case law". No continuance rule is in the saved Chapter 25 rules (searched 301-411 on Lexis). C.R.C.P. 121 § 1-11 isn't saved (only § 1-14 and § 1-26 are). The rule doesn't depend on it.
- Old: `A continued summons return in a Weld County Court money case is granted only for good cause, which must be stated on the PPJ; needing time to get documents or affidavits generally won't do.`
- New: `The memo says a continued summons return in a Weld County Court money case is granted only for good cause ("The Rule and case law"), and a continuance asked for on the PPJ must state its reason; needing time to get documents or affidavits generally won't do.`
- Notes: Old `Applies the rule's good-cause standard (rule not named in the memo; not read).` New `Applies a good-cause standard the memo attributes to "The Rule and case law" without naming the rule; no county court continuance rule is in the saved Chapter 25 rules, and C.R.C.P. 121 § 1-11 isn't saved. The rule text doesn't depend on it.`

### crt-co-weld-money-attorney-fees — FIX (Minor)
- Old: `the court will generally consider an attorney fee request`
- New: `the court will generally look favorably on an attorney fee request`

### crt-co-weld-money-interpreters — READY
CJD 06-03 II.A ("assign and pay for language interpretation for all parties in interest") is confirmed.

### crt-co-weld-money-interest-zero-default — FIX (Minor)
The 5-12-102(4) and 5-12-106 quotes in the note are confirmed in CRS 2026, including (2)(b)'s floor. 5-12-106(1) opens with an exception the rule drops (13-21-101, interest on personal injury tort damages; not a landlord claim, but a condition all the same).
- Old: `Where there is no written agreement on the rate and the judgment debtor appeals,`
- New: `Except for personal injury tort damages (C.R.S. 13-21-101), where there is no written agreement on the rate and the judgment debtor appeals,`

### crt-co-weld-money-bankruptcy — FIX (Minor)
- Old: `If a defendant files bankruptcy, the plaintiff must say which it wants:`
- New: `A plaintiff who wants the case handled in light of a defendant's bankruptcy should say clearly which it wants:`

### crt-co-weld-money-original-contracts — FIX (Minor)
The quote matches memo p. 6. The 305.5(h)(1) and 121 § 1-14(1)(f) quotes in the note are confirmed on Lexis, and 13-25-113 in CRS 2026.
1. Stale note. Title 4 is saved and 4-3-309 reads: "(b) ... The court may not enter judgment in favor of the person seeking enforcement unless it finds that the person required to pay the instrument is adequately protected against loss that might occur by reason of a claim by another person to enforce the instrument. Adequate protection may be provided by any reasonable means." It covers a lost, destroyed or stolen negotiable instrument. The memo's indemnity affidavit borrows this adequate-protection standard. A lease isn't an instrument, so the rule text doesn't depend on it.
   - Old: `4-3-309 (UCC, enforcing a lost negotiable instrument; a lease isn't one) is not in the saved corpus (title 4 wasn't saved); the row stays NEEDS_REVIEW until it is read.`
   - New: `4-3-309 read 2026-12-02 (crs2026-title-04): "(b) ... The court may not enter judgment in favor of the person seeking enforcement unless it finds that the person required to pay the instrument is adequately protected against loss that might occur by reason of a claim by another person to enforce the instrument. Adequate protection may be provided by any reasonable means." It governs a lost, destroyed or stolen negotiable instrument; the memo's indemnity affidavit borrows its adequate-protection standard. A lease isn't an instrument; the rule doesn't depend on it.`
   - Also drop `Waits on: ` before "C.R.S. 13-25-113 read 2026-12-02", since it's read.
2. Rule text. The memo speaks of "Original contracts/notes". AO 13-06 para. 4 (the higher order) lets originals of negotiable instruments be paper-filed "prior to or on the return date". So for a promissory note the rule's "no longer accepts them on the return date" conflicts with the order. The note says the order controls, but the rule doesn't. Also, § 1-14(1)(f) reaches only a paper-based promissory note.
   - Old: `Originals must be mailed in advance with a cover letter (a separate one per summons return date); the court no longer accepts them on the return date.`
   - New: `Originals must be mailed in advance with a cover letter (a separate one per summons return date); the memo says the court no longer accepts them on the return date. For promissory notes, checks and other negotiable instruments, 19th JD AO 13-06 para. 4 lets originals be paper-filed "prior to or on the return date on the summons", and controls; a lease isn't a negotiable instrument.`
   - Old: `(C.R.C.P. 305.5(h)(1); for district court, C.R.C.P. 121 § 1-14(1)(f))`
   - New: `(C.R.C.P. 305.5(h)(1), with an e-filed motion for default; for district court, C.R.C.P. 121 § 1-14(1)(f), a paper-based promissory note only)`

### crt-co-weld-money-tagged-orders — FIX (Serious)
The quote matches memo pp. 1-2. The note's mesh rests on CJD 11-01 ("Courts are not required to reject documents that are identified in Attachments A and B", confirmed in CJD_11-01_eff_2026-01-01). But the rules the CJD cites are mandatory. C.R.C.P. 305.5(q)(3) on Lexis: "Proposed orders shall be E-Filed in an editable format. Proposed orders that are E-Filed in a non-editable format shall be rejected by the Court Clerk's office and must be resubmitted." 121 § 1-26(15)(c) says the same. A directive's discretion can't excuse a rule's "shall", so the note's "sits within the directive's discretion" misstates the mesh. Whether a stipulation with order language built in is a "proposed order" under the rule is for the courts.
- Old rule: `In money cases the court allows "tagged orders" (order language in a stipulation), so a separate editable proposed order isn't needed.`
- New rule: `In money cases the court's practice is to allow "tagged orders" (order language in a stipulation) without a separate editable proposed order. C.R.C.P. 305.5(q)(3) says "Proposed orders shall be E-Filed in an editable format. Proposed orders that are E-Filed in a non-editable format shall be rejected by the Court Clerk's office" (likewise C.R.C.P. 121 § 1-26(15)(c)); whether a stipulation with order language is a "proposed order" under the rule is for the courts. The cautious course is to e-file a separate editable proposed order with any stipulation.`
- Notes: Old `So the court's practice of not rejecting a tagged order sits within the directive's discretion; the rules and directive control.` New `The directive's discretion doesn't reach the rules' own "shall be rejected" (C.R.C.P. 305.5(q)(3), read on Lexis 2026-12-02; 121 § 1-26(15)(c)); the rules control, and whether a tagged order is a "proposed order" is for the courts.`

### crt-co-weld-sc-trial-day-mediation — READY
The handout matches across the page 2-3 break. No mediation provision is in Rules 501-521 on Lexis. The AO 2003-07 point in the note is fine.

### crt-co-weld-sc-exhibits-11am — READY
The handout matches across the page 3-4 break. Every point in the rule is in the "Exhibits" and "Witnesses" sections. Rule 510(a) and (b) on Lexis are consistent.

### crt-co-weld-sc-interpreter — FIX (Minor)
- Old: `otherwise, or if no interpreter is available, the case will be continued to a new date.`
- New: `if the court doesn't know to provide one, the case will be continued, and it may need to be continued anyway depending on interpreter availability.`

### crt-co-weld-sc-collect-yourself — READY

### crt-co-weld-court-information-center — READY

### crt-co-weld-money-return-statewide-guide — READY
The self-help page quotes ("Return Date ...", "Make sure that you appear ...") and the answer fees ($90, $110, $140) are confirmed.

### crt-co-weld-ao-13-06-county-civil-efile — FIX (Minor)
The rule and all three quotes match the order. The order is captioned "COUNTY COURT, WELD COUNTY, STATE OF COLORADO" (signed by the 19th JD Chief Judge). The court field says District Court.
- Old court: `19th Judicial District, District Court`
- New court: `Weld County Court (19th Judicial District Chief Judge order)`

The layer can stay `district` if that layer means the judicial district.

### crt-co-weld-ao-13-05-district-civil-efile — READY
C.R.C.P. 121 § 1-26(3)(b) on Lexis ("pro se parties ... may register to use the E-System") is consistent with para. 6.

### crt-co-weld-ao-2020-04-no-appeal-cost-bond — FIX (Minor)
The quote matches across the page break. The $250 figure comes only from the order's 2020 quote; current C.A.R. 7 isn't in the saved corpus.
- Old: `(C.A.R. 7 otherwise sets $250 unless the trial court fixes a different amount)`
- New: `(the order quotes C.A.R. 7 as setting $250 unless the trial court fixes a different amount)`
- Notes, add: `Current C.A.R. 7 isn't saved; the $250 figure is the order's 2020 quotation.`

### crt-co-weld-ao-2023-05-appearance-method — READY
Paras. 1-4 match. 13-40-113.5(1)(a) and its 48-hour sentence are confirmed. So are CJD 23-03 IV.A.1 (court trials, show cause and contempt), IV.B.1 (status conferences, garnishment) and IV.E (the judicial officer's discretion, considering the Section VI factors, subject to C.R.C.P. 343). Effective August 1, 2023.

### crt-co-weld-ao-14-06-small-balances-waived — READY

### crt-co-weld-ao-01-legal-services-fee-waiver — READY
The page image matches: "MAY 03 '01" stamp, "3 day of May, 2001", paras. 1-5 and Exhibit A. Confirmed in CJD 98-01 (header "Amended Effective April 2025"; saved copy has the January 2026 income table): III (process server fees), V (sheriff), 2.a-c (JDF 203; "Upon filing of form JDF 203, the waivable costs are waived") and 4 (appeals). 13-16-103 is "Costs of poor person".

### crt-co-weld-ao-11-01-court-registry — FIX (Minor)
- Old: `only if the deposit is $15,000 or more and will stay at least 90 days, and even then may deny the request for good cause.`
- New: `only if the deposit is $15,000 or more and the requesting party attests the funds will stay on deposit at least 90 days, and even then may deny the request for good cause.`
- Citation: Old `paras. 3-4`, New `paras. 3-5`.

### crt-co-weld-ao-01-no-fax-filing — READY
The page image matches ("FILED IN WELD COUNTY COMBINED COURTS 2001 JUN -5"). The clerk's "No email or fax pleadings accepted" is on the saved Weld page.

### crt-co-weld-sheriff-eviction-dob — READY
The sentence appears twice on the saved Civil Unit page. 30-1-104(1)(gg) in CRS 2026 matches the note: transportation costs, $200, the two-hour exception, the detailed accounting, and once per location.
