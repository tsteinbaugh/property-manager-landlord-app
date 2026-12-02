# Lexis review A: 17 staged statewide rows against the compiled Colorado rules (2026-12-02)

[Court research] Fresh review. I read each rule in full, History included, from `~/court-corpus-build/CO/rules/lexis/`. Every page reads "This document reflects all rule changes adopted and effective as of October 12, 2026" and was read 2026-12-02. CJD 11-01 isn't on Lexis, so it was read from `~/court-corpus-build/CO/rules/cjd/CJD_11-01_eff_2026-01-01.pdf`. Statutes came from `~/local-corpus-build/CO/_state/statutes/crs2026-title-13.txt`. No CSV was edited.

Quotes were checked by machine as well as by eye. Each quote segment was compared with the rule text, with curly quotes, dashes and whitespace normalized. Every segment of all 17 quotes is in the current text except where noted below.

**Counts:** 11 match, 5 need a minor fix, 1 needs a serious fix.

**Applies to all 17 rows:** `source_url` and `citation` point to rule-change orders. Once the fixes are in, add to each row's notes: "Compiled text read on Lexis (current through October 12, 2026), 2026-12-02; matches." That clears the "waits on the compiled rule (Lexis)" line that most of the rows carry. Where a row says nothing is still unread, it can go to VERIFIED.

---

## 1. co-rule-303-1-fed-commencement: matches

- The quote for (a) and (c) is word for word. History: "Entire rule amended and adopted December 11, 2025, effective March 16, 2026." That matches `effective_date` 2026-03-16 and Rule Change 2025(26). The editor's note says Justice Hart did not take part, which is not material.
- The `rule` sentence is supported and no wider than the rule.
- **Notes change.** Old: "the rule is read from the Supreme Court rule-change order, not a compiled code (the compiled C.R.C.P. is published on Lexis)." New: "Read from Rule Change 2025(26) and checked against the compiled rule on Lexis (current through October 12, 2026), 2026-12-02: matches."
- **Related.** C.R.C.P. 303(a)(2) lets a non-eviction county court case start by service, with the complaint filed within 14 days. 303.1(a) gives evictions only the filing route. The row is right not to mention service.
- **Still unread:** nothing in the rules. C.R.S. 13-40-110 belongs to the statutes layer.

## 2. co-rule-303-1-fed-summons-issue: matches

- The 303.1(b) quote is word for word.
- Each of the six statements in `rule` follows a sentence of (b).
- The notes sentence "the old practice of serving before filing does not survive this rule for FED cases" is supported. Under (a) an Article 40 action "is commenced by filing". Under (b) a summons may issue only "after the case has been docketed" and "shall not be served ... unless it includes the case number". Keep it.
- **Notes change.** Delete "Waits on the compiled rule (Lexis) before VERIFIED." and add the general Lexis line.
- **Still unread:** nothing.

## 3. co-rule-304-b2-fed-papers-served: matches (notes need a refresh)

- The 304(b)(2) quote is word for word. History ends "(b)(2) amended and effective January 16, 2025 (Rule Change 2025(3))". No later change, so `effective_date` 2025-01-16 is current.
- **Notes change.** Old: "Rule 304(c)-(k) (manner of service, posting) unchanged and not in these orders; full rule text is on Lexis." New: "Rule 304(c)-(k) read on Lexis 2026-12-02. They cover who may serve, personal service, substituted service under (e), mail or publication under (f), proof, waiver, refusal and the 26-week limit, with no change since (k) was adopted on January 6, 2022. Posting in an eviction is not in Rule 304; it is statutory (C.R.S. 13-40-112)."
- **Related.** 304(b)(1) is the non-eviction packet: "the complaint and a blank copy of the answer form shall be served with the summons". The money-claim rows should cite it. 304(c) allows service "within the United States or its Territories by any person whose age is eighteen years or older, not a party to the action", which matters for a tenant who has moved out of state (see the new rows below).
- **Still unread:** nothing.

## 4. co-rule-312-a-civil-appearance-date: minor fix

- The quote is word for word. History: "(a) and (b) amended and effective May 2, 2024 (Rule Change 2024(09)". That is current.
- **Problem.** The `rule` sentence compresses the last sentence of (a) and changes it. The rule says that when the plaintiff proceeds under Rule 304(e), "the above limitation shall not apply and the appearance date shall not be less than 14 days after the completion of service by publication or mail." The row drops "the above limitation shall not apply", meaning the 63-day cap and the 14-days-before rule don't apply. It also turns "not less than 14 days after" into a fixed date.
- **Problem.** The rule's own cross-reference looks stale. In the current Rule 304, (e) is substituted service and (f) is service by mail or publication. The row should not resolve this silently.
- **Change to `rule`.**
  - Old: "In a county court civil case other than an eviction, the defendant answers (with any counterclaim) by the appearance date in the summons; except as Rules 312 and 312.5 provide, that date is no more than 63 days after the summons issues, and the summons must be served at least 14 days before it (14 days after service is complete when service is by publication or mail under Rule 304(e))."
  - New: "In a county court civil case other than an eviction, the defendant files an answer (with any counterclaim or cross-claim) on or before the appearance date fixed in the summons. Except as Rules 312 and 312.5 provide otherwise, the appearance date can be no more than 63 days after the summons issues, and the summons must be served at least 14 days before it. When the plaintiff has to proceed under Rule 304(e), those limits don't apply, and the appearance date must be at least 14 days after service by publication or mail is complete."
- **Add to notes:** "Rule 312(a) still says 'Rule 304(e)'. In the current Rule 304, (e) is substituted service and (f) is service by mail or publication, so which one 312(a) reaches is for the courts. The cautious course is to set the appearance date at least 14 days after service is complete under either."
- **Related.**
  - 312(b): motions raising defenses made on or before the appearance date are ruled on before an answer is required, and the answer is otherwise due within 14 days of the order.
  - 398(d)(1): a venue motion is due on the appearance date.
  - Both belong with the money-claim rows (see the new rows below).
- **Still unread:** nothing in the rules.

## 5. co-rule-312-5-e-tender-full-payment: matches

- The quote is word for word. History: "(e) added and effective May 2, 2024". The rule has not been amended since, so the row's mesh note stands: the rule text predates HB 25-1168's change to C.R.S. 13-40-115(4), and the statute controls.
- **Notes change.** Old: "Rule 312.5(a)-(d) (FED answer timing) not reprinted in this order; read in full on Lexis." New: "Rule 312.5(a)-(d) read on Lexis 2026-12-02 (rows co-rule-312-5-a and -b-c); the compiled 312.5(e) still lacks the repayment-plan wording that HB 25-1168 added to 13-40-115(4)."
- **Still unread:** nothing.

## 6. co-rule-316-5-a-request-documents: minor fix (the Lexis question is settled)

- The quote is word for word.
- **Settled.** The compiled rule, current through October 12, 2026, still names "Form JDF 185 SC (Request for Documents in Eviction Cases)". No conforming amendment followed Rule Change 2024(21). History: "(a)(2), (b), (c), and (e) amended and effective May 2, 2024", and nothing later.
- **Change to `rule`.**
  - Old: "(named JDF 185 SC in this order; JDF 108 in the later Rule 304 order)"
  - New: "(the rule still names Form JDF 185 SC; Rule 304(b)(2) names the same Request for Documents in Eviction Cases as Form JDF 108, the form's current number)"
- **Notes change.** Old: "Check the current compiled rule on Lexis for a conforming amendment." New: "Compiled rule on Lexis (through October 12, 2026), read 2026-12-02: still names JDF 185 SC; no conforming amendment."
- **Still unread:** nothing.

## 7. co-rule-316-5-b-trial-7-to-10-days: minor fix

- The quote is word for word, but it stops at "Conferences by telephone or videoconference are encouraged." The `rule` sentence also states three things the quote doesn't contain: the sanctions for missing the conference, the attorney fees, and mediation. The sanctions wording is also narrower in the rule: the fees and expenses awarded are those "incurred by the appearing party".
- **Change to `quote`:** after "...are encouraged." append "Following a pretrial conference, the court may issue an order which may include limitations on the issues to be raised and the witnesses and exhibits to be allowed at trial, entry of judgment, or dismissal, if appropriate. Failure to appear at a pretrial conference may result in appropriate sanctions, including an award of attorney fees and expenses incurred by the appearing party. The court may encourage the parties to engage in mediation."
- **Change to `rule`.**
  - Old: "missing it can bring sanctions including attorney fees; the court may encourage mediation."
  - New: "after it, the court may order limits on the issues, witnesses and exhibits for trial, or enter judgment or dismiss if appropriate; missing it can bring sanctions, including an award of the attorney fees and expenses the party who appeared incurred; the court may encourage mediation."
- **Still unread:** nothing in the rules. The "Except as provided by statute" pointer goes to the statutes layer.

## 8. co-rule-316-5-c-discovery-at-pretrial: matches

- The quote for (c) and (d) is word for word against the compiled text, so the "clean half" reading of the order was right. History: (c) amended May 2, 2024, with no later change.
- **Notes change.** Delete "Waits on the compiled rule (Lexis) before VERIFIED."
- **Still unread:** nothing.

## 9. co-rule-343-i-remote-eviction: matches

- The 343(i) quote is word for word. History: "(h) amended and (i) added and adopted November 6, 2025, effective December 1, 2025 (Rule Change 2025(22))". `effective_date` is right.
- The `rule` phrase "the county court rule on absentee testimony, which covers other civil cases" is supported by 343(h)'s current heading: "Absentee Testimony in Civil Proceedings that are not Residential Eviction Proceedings."
- **Optional:** add "C.R.C.P. 343(h) (heading)" to the citation.
- **Still unread:** nothing in the rules. C.R.S. 13-40-113.5 belongs to the statutes layer.

## 10. co-rule-411-d-appeal-briefs: minor fix

- The (d)(1)-(2) quote is word for word. It leaves out the (d)(1) heading, "Time for Filing, Oral Argument, and Limitation on De Novo Review.", which is acceptable. History: "(d) amended and adopted November 6, 2025, effective December 1, 2025 (Rule Change 2025(22))".
- **Gap.** The row covers (d)(1)-(2) but leaves out (d)(3)-(4), which came in the same amendment:
  - (3): briefs "must conform to the formatting and other requirements of C.R.C.P. 10(a) and (d)", and the caption must identify "the county court and the case number of the case from which the appeal is being taken".
  - (4): briefs "must conform to the content requirements of Colorado Appellate Rules 28(a) and (b)".
- **Change to `rule`.** Append "Briefs must follow C.R.C.P. 10(a) and (d) for format and C.A.R. 28(a) and (b) for content, and the caption page must name the county court and the county court case number."
- **Change to `quote`.** Append "(3) Form of Briefs. Briefs must conform to the formatting and other requirements of C.R.C.P. 10(a) and (d). In addition, every brief must include in the caption, in the part of the caption page identifying the name and mailing address of the district court in which the appeal is filed, the identity of the county court and the case number of the case from which the appeal is being taken. (4) Content of Briefs. Briefs must conform to the content requirements of Colorado Appellate Rules 28(a) and (b)."
- **Change to `citation`.**
  - Old: "C.R.C.P. 411(d)(1)-(2) (Rule Change 2025(22))"
  - New: "C.R.C.P. 411(d)(1)-(4) (Rule Change 2025(22))"
- **Settled.** The notes say "Rule 411(a) ... read it on Lexis". It has now been read. A party appeals by filing a notice of appeal in the county court within 14 days after entry of judgment, on Form 4 of the Appendix to Chapter 25. If notice of the judgment is mailed, the 14 days run from the mailing. An appeal bond is due within the same 14 days, together with a deposit of the estimated record fee. The county court then stops all further proceedings and recalls any execution. The appellant must docket the case in district court and pay the docket fee within 35 days after filing the notice. 411(a) has not been amended since October 10, 2013. This is a new row (see below), not part of this one.
- **Related.**
  - C.R.S. 13-40-117: eviction appeals go to district court "as in other cases tried before the county court, with the additional requirements provided in this article". Proceedings are stayed. The appellee may ask for an additional undertaking.
  - The Lexis annotations to 411 (Bell v. Simpson; O'Donnell) on indigent appellants and the bond are secondary leads only.
- **Still unread:** C.R.C.P. 10 and C.A.R. 28. They aren't in the Lexis folder; read them if the row is to restate them rather than only point to them.

## 11. co-rule-312-5-a-fed-answer-and-appear: matches

- The quote is word for word. History: "Added and adopted effective October 13, 2021; (e) added ... May 2, 2024". That confirms (a) is unchanged since 2021, as the notes say.
- **Notes change.** Delete "Waits on the compiled rule (Lexis) before VERIFIED."
- **Still unread:** nothing. C.R.S. 13-40-111 belongs to the statutes layer.

## 12. co-rule-312-5-b-c-fed-motions-waiver: matches

- The quote is word for word, and (b) and (c) are unchanged since 2021.
- **Optional wording.** The rule says "A party waives all defenses and objections". For "Defenses not raised by motion or answer are waived", read "A party's defenses and objections not raised by motion or in the answer are waived". This keeps "objections" and keeps "A party", which reaches the landlord answering a counterclaim. It doesn't change the claim.
- The notes' reading that "All other motions" covers the landlord's motions too is a fair reading of the text.
- **Still unread:** nothing.

## 13. co-rule-355-a-default-venue-check: matches (the Lexis question is settled; notes rewrite)

- The quote is word for word against Rule Change 2022(12), which reads "proper under Rule 398(c)." Lexis prints "proper Under Rule 398 (c)." That is the compiler's typography, not a change. History: (a) unchanged since January 1, 2012, and (b)/(c) from June 29, 2022.
- **Settled.** Rule 398 has now been read. Its Lexis page carries no History line, and there is no 2024-2026 order. 398(c) is summarized under "What Rule 398 says" below.
- **Notes change.** Old: from "Rule 398 (county court venue: where defendant resides etc.) has no rule-change order found ..." to "... read in Chrome (needs-taylor)." New: "Rule 398 read on Lexis 2026-12-02 (no History line; current through October 12, 2026). 398(c) is the venue for contract and other actions, including a landlord's money claim: rows co-rule-398-c1-county-civil-venue and co-rule-398-c3-consumer-contract-venue. The needs-taylor Lexis item is done for Rule 398." Keep "Statutory county court venue (13-6-...) is the statutes layer", and add a note on C.R.S. 13-6-103: county court jurisdiction "is subject to restrictions of venue as established by this article or, if there are none, by rule of the Colorado supreme court."
- **Still unread:** nothing in the rules.

## 14. co-rule-355-b-fed-default-possession: matches

- The quote is word for word, and (b) is unchanged since June 29, 2022.
- **Notes change.** Delete "Waits on the compiled rule (Lexis) before VERIFIED."
- **Still unread:** nothing in the rules.

## 15. co-rule-355-c-default-at-trial: matches

- The quote is word for word.
- **Related.** Rule 360, which the row points to, is not in the Lexis folder. The row only points to it, so that is fine. Read it if the tracker is going to explain how to set aside a default.
- **Notes change.** Delete the Lexis wait.
- **Still unread:** C.R.C.P. 360 (pointer only).

## 16. co-rule-304-k-service-26-weeks: minor fix

- The words of the quote match, but the dashes don't. The compiled text has em dashes ("the court—on motion or on its own after notice to the plaintiff—shall"); the row has "--".
- **Change to `quote`.**
  - Old: "the court--on motion or on its own after notice to the plaintiff--shall"
  - New: "the court—on motion or on its own after notice to the plaintiff—shall"
- **Change to `rule`.** The row drops the qualifier on how the court acts.
  - Old: "the court must dismiss the case without prejudice against that defendant or order service within a set time; good cause requires an extension."
  - New: "the court, on motion or on its own after notice to the plaintiff, must dismiss the case without prejudice against that defendant or order service within a set time; if the plaintiff shows good cause for the failure, the court must extend the time for an appropriate period."
- **Add to notes:** "(k) excepts 'service in a foreign country under rule 304(d)', but in the current Rule 304, service in a foreign country is in 304(c); (d) is personal service. The exception is stated as the rule words it."
- **Still unread:** nothing.

## 17. co-cjd-11-01-efile-return-date: serious fix

- The CJD quote is word for word (Sec. XII, XII.A and the closing paragraph of XII). The problem is the `rule` sentence's account of C.R.C.P. 305.5(d), which it attributes to the rule. 305.5(d) reads: "Cases may be commenced under C.R.C.P. 303 through an E-Filing. Cases commenced under C.R.C.P. 303 through an E-Filing must be E-Filed to the court no later than seven (7) days before the set return date, if any. Service of a summons shall be made in accordance with C.R.C.P. 304." 305.5 has not been amended since 2017.
- Three problems:
  1. **The count.** The rule says seven days, and C.R.C.P. 306(a)(1) counts "every day ... including holidays, Saturdays or Sundays". Only the CJD's Attachment A item (10) says "seven (7) business days". The row presents business days as the rule.
  2. **The scope.** The rule covers a case "commenced under C.R.C.P. 303 through an E-Filing", meaning the commencing filing. The row says "An e-filed county court civil document", which is wider than the rule.
  3. **Out of date for evictions.** Since March 16, 2026, an eviction is commenced under Rule 303.1, not 303, and 305.5(d) was not conformed. Rule 303.1(b) has its own seven-day rule, but only for an attorney-issued summons.
- **Change to `rule`.**
  - Old: "An e-filed county court civil document may be rejected if filed fewer than 7 business days before the set return date (C.R.C.P. 305.5(d)). Clerks may reject an e-filed civil document only for a reason listed in Attachment A, and must state the specific reason. Courts are not required to reject a document that a listed reason covers."
  - New: "A county court case started under Rule 303 by e-filing must be e-filed no later than 7 days before the set return date, if any (C.R.C.P. 305.5(d)); Rule 306(a) counts every day, weekends and holidays included. The Chief Justice's list of reasons a clerk may reject an e-filed civil document gives a stricter count, 'fewer than seven (7) business days before the set return date', citing that rule, so the cautious course is to e-file at least 7 business days before the return date. Clerks may reject an e-filed civil document only for a reason on that list, and must state the specific reason. Courts are not required to reject a document that a listed reason covers."
- **Add to `quote`** (first, before the CJD text): "Cases commenced under C.R.C.P. 303 through an E-Filing must be E-Filed to the court no later than seven (7) days before the set return date, if any. [...]"
- **Change to `citation`.**
  - Old: "Chief Justice Directive 11-01 (amended, effective Jan. 1, 2026), Sec. XII and XII.A; Attachment A item (10)"
  - New: "C.R.C.P. 305.5(d); C.R.C.P. 306(a)(1); Chief Justice Directive 11-01 (amended, effective Jan. 1, 2026), Sec. XII and XII.A; Attachment A item (10)"
- **Notes change.**
  - Old: "Rule 305.5 (county court e-filing) is on Lexis only; its exact reach (which documents, FED or all county civil) needs the compiled text."
  - New: "Rule 305.5(d) read on Lexis 2026-12-02 (unchanged since 2017). It reaches cases commenced under Rule 303 by e-filing. Since March 16, 2026, evictions are commenced under Rule 303.1, which 305.5(d) doesn't name, and the rule text doesn't settle whether the 7-day filing limit or Attachment A (10) still reaches an eviction filing. The cautious course is to treat it as reaching it: file the eviction complaint at least 7 business days before the return date, and file an attorney-issued summons at least 7 days before it (303.1(b))."
- **Still unread:** nothing in the rules. Whether clerks apply Attachment A (10) to Rule 303.1 eviction filings is a practice question, not a text question; the cautious course above covers it.

---

## New rows the rules call for

1. **co-rule-398-c1-county-civil-venue** (topic `venue-moved-tenant`). Rule 398(c)(1)-(2), the default venue for a county court money claim. Quote (c)(1) whole, and from (c)(2): "an action upon contract may also be tried in the county where the same was to be performed."
2. **co-rule-398-c3-consumer-contract-venue** (topic `venue-moved-tenant`). Rule 398(c)(3)(A)-(D):
   - the definition of a consumer contract;
   - the three allowed counties, plus the nonresident clause;
   - the complaint (or an affidavit) must state facts showing the county is proper, or the case may be dismissed without prejudice or, if the record shows the right county, transferred;
   - a lease clause waiving this is void;
   - debt collectors must follow 15 U.S.C. 1692i.
3. **co-rule-398-d-venue-objection-timing** (topic `venue-moved-tenant`).
   - 398(d)(1): an objection to venue under (a)-(c) is waived unless made on the appearance or answer date, except for (c)(3) cases.
   - 398(d)(2)(C): an improper-venue objection under (c)(3) may be made until 10 days before trial.
   - 398(g): with several defendants, the place of trial changes only with all of them.
   - The Lexis annotation (Halliburton v. County Court, 672 P.2d 1006 (Colo. 1983): improper venue not timely raised doesn't defeat jurisdiction) is a lead for the notes, not a source.
4. **co-rule-398-a-real-property-venue** (topic `filing-court-venue-fed`). Rule 398(a): "All actions affecting real property shall be tried in the county in which the subject of the action, or a substantial part thereof, is situated." This is the rule basis behind the existing form row co-form-jdf100-file-in-property-county.
5. **co-rule-304-c-who-serves** (topic `summons-and-service`).
   - 304(c): process may be served within the United States or its Territories by any adult who is not a party.
   - Cross-reference the statutes layer: C.R.S. 13-6-307(1) (county court process "runs to any county within the state and, when authorized by the Colorado rules of civil procedure, may be served outside the state"), 13-1-125(1) (personal service outside the state on a person subject to Colorado jurisdiction) and 13-1-124(1)(a), (c) (the long-arm statute reaches claims arising from "the ownership, use, or possession of any real property situated in this state").
6. **co-rule-304-b1-civil-papers-served** (topic `summons-and-service`). 304(b)(1): in a non-eviction case, the complaint and a blank answer form are served with the summons, except where service is by publication.
7. **co-rule-303-civil-commencement** (topic `filing-complaint`).
   - 303(a): a non-eviction county court case may start by filing, or by service with the complaint filed within 14 days after service and at least 7 days before the return date. Otherwise the service is void, and costs may be taxed against the plaintiff.
   - 303(c): jurisdiction doesn't attach by service if the complaint is filed more than 14 days later.
8. **co-rule-312-b-civil-motions** (topic `money-claim-court`). 312(b): in a non-eviction case, a motion raising defenses on or before the appearance date is ruled on before an answer is required, and the answer is due within 14 days of the order.
9. **co-rule-411-a-notice-of-appeal-bond** (topic `appeal-and-stay`). 411(a) as summarized in item 10 above.
10. **co-rule-306-a-time-computation** (topic: the deadline calculator).
    - 306(a)(1): exclude the day of the event, count every day, and roll a weekend or holiday last day forward, or backward when the count runs before an event.
    - 306(a)(2): the list of legal holidays, including "any other day except Saturday or Sunday when the court is closed". That settles the Denver closure item in needs-taylor.md: a day the Denver court is closed counts as a legal holiday under the rule.
    - 306(b): the court may enlarge time for cause shown.

## What Rule 398 says about a landlord's money claim against a tenant who has moved

Rule 398 covers county court cases, not small claims (small claims uses Rule 503). The rule text says:

- **398(a), property cases.** An action "affecting real property" is tried in the county where the property is. An eviction for possession is that kind of case. A claim only for unpaid rent and damages is ordinarily a contract (and possibly tort) claim under 398(c). Whether a money-only claim for damage to the home "affects real property" is not stated, and is for the courts.
- **398(c)(1), the default.** The case is tried:
  - in the county where any defendant lives when the case is started; or
  - in the county where the landlord lives, if the tenant is served in that county.
  - **If the defendant is a nonresident of Colorado**, the case "may be tried in any county in which the defendant may be found in this state, or in the county designated in the complaint." So for a tenant who has moved out of state, the rule lets the landlord name the county, for example the county where the rental is.
  - If a defendant "is about to depart from the state", the case may be tried in the county where the landlord lives, or wherever the defendant is found and served.
- **398(c)(2), contracts.** "An action upon contract may also be tried in the county where the same was to be performed", which for a lease is ordinarily where the rental is. (c)(2) is itself "except as provided in subsection (3)".
- **398(c)(3), consumer contracts.** This may control, and it is narrower. A consumer contract is "any sale, lease or loan" where:
  - the tenant is a person, not an organization;
  - the purpose is "primarily for a personal, family, or household purpose"; and
  - "the total amount initially payable under the lease" is no more than $25,000.

  Whether a residential lease of real property is a "lease" under this definition (its second test speaks of goods, services and debt) is for the courts. The cautious course is to assume it can be. Where (c)(3) applies, the case must be tried in one of these counties:
  1. where any defendant signed the lease;
  2. where any defendant lived when the lease was signed; or
  3. where any defendant lives when the case is started.

  The same nonresident clause applies: a tenant now living outside Colorado may be sued in any Colorado county where they are found, or "in the county designated in the complaint". In practice, the county of the rental is usually also where the lease was signed and where the tenant lived at signing, so it qualifies under (1) or (2) as well. The complaint, or an affidavit, must state the facts that make the county proper. Without them the court may dismiss without prejudice, or transfer the case if the record shows the right county. A lease clause waiving these rights is void. A debt collector must also follow 15 U.S.C. 1692i.
- **398(d), timing.** Outside (c)(3) cases, a venue objection not made on the appearance or answer date is waived. A (c)(3) objection may be made until 10 days before trial.
- **Rule 355(a), default.** On a default, the court must still be satisfied that venue is proper under 398(c) before entering judgment.

**In short:** in county court, Rule 398(c) allows a landlord's rent and damages claim against a former tenant now living in another state to be filed in the Colorado county the complaint names, which is typically where the rental is. If the lease counts as a consumer contract, the county where the lease was signed or where the tenant lived at signing also qualifies.

Small claims has no such clause. Rule 503(a) allows only the county where a defendant "resides, or is regularly employed, or has an office for the transaction of business, or is a student", plus the county of the property for "a security deposit dispute". That matches what the magistrate told Taylor (lesson 6).

**Limits on that reading:** venue is not the whole question.
- The county court must also have personal jurisdiction over the former tenant. The long-arm statute, C.R.S. 13-1-124(1)(a) and (c), reaches claims arising from possession of Colorado real property; whether exercising it is constitutional in a given case is for the courts.
- The tenant must be served outside the state as the rules allow: C.R.S. 13-6-307(1), 13-1-125(1) and C.R.C.P. 304(c).
- The claim must be within the county court's $25,000 limit (C.R.S. 13-6-104(1)).
