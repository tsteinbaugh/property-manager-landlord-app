# [Court research] Independent check, round 1: statutes-federal.csv (66 rows)

Checked 2026-12-01 against the official 2026 C.R.S. text (`~/local-corpus-build/CO/_state/statutes/crs2026-title-NN.txt`) and the saved U.S. Code 2024 edition pages (`~/court-corpus-build/CO/federal/`). Each cited section was read whole, including its source note and editor's notes. Every quote was compared to the text by script (each `[...]` fragment, after normalizing whitespace and dashes). All 66 quotes are verbatim and come from the cited section and subsections. No web fetches were needed. The decision log's "Federal and statute layers" section was not read.

Result: 42 OK, 24 with findings: 3 serious, 9 moderate, 12 minor (items 13-21; item 20 covers four rows). In the OK list, three rows carry optional notes only.

## OK rows

- crt-co-scra-eviction-stay: OK
- crt-co-demand-nonpayment-period: OK
- crt-co-demand-breach-period: OK
- crt-co-demand-nuisance-damage: OK
- crt-co-demand-contents: OK
- crt-co-notice-service-methods: OK
- crt-co-complaint-standard-form: OK
- crt-co-mediation-affidavit: OK
- crt-co-complaint-remote-and-type: OK
- crt-co-pii-redaction-2027: OK (effective 2027-01-01 confirmed: "L. 2026: Entire section added, (HB 26-1196) ... effective January 1, 2027")
- crt-co-summons-service: OK
- crt-co-posting-possession-only: OK
- crt-co-trial-setting: OK
- crt-co-delay-bond: OK
- crt-co-remote-participation: OK
- crt-co-cure-until-judgment: OK
- crt-co-writ-expires-49-days: OK
- crt-co-writ-timing: OK
- crt-co-writ-property-immunity: OK (the note is right that "public right-of-way" text appears nowhere in 13-40-122; title 13 has no such text outside highway and railroad provisions)
- crt-co-writ-pets: OK
- crt-co-fed-attorney-fees: OK
- crt-co-fed-appeal-stay-rent-deposit: OK
- crt-co-fed-civil-rules-apply: OK
- crt-co-county-court-civil-limit: OK
- crt-co-small-claims-limit: OK
- crt-co-small-claims-service: OK
- crt-co-small-claims-counterclaims: OK
- crt-co-small-claims-procedure: OK
- crt-co-closely-held-entity-rep: OK
- crt-co-long-arm-real-property: OK. A side note on lease_row: edu-no-nonresident-owner-agent-rule-co cites the same sections (13-1-124(1)(c), 13-1-125), but it applies them to an out-of-state landlord, not to a former tenant. The pointer is acceptable as "related". Optionally add a note saying so.
- crt-co-service-outside-state: OK (same lease_row side note as above)
- crt-co-small-claims-execution: OK
- crt-co-cares-adopted-state: OK (effective date confirmed from the source note: "L. 2025: Entire part added, (HB 25-1240) ... effective May 29". The note can drop "not re-read from the session law".)
- crt-co-judgment-execution-period: OK
- crt-co-judgment-lien: OK
- crt-co-limitations-rent: OK
- crt-co-limitations-damages: OK
- crt-co-limitations-absence-tolling: OK
- crt-co-wage-garnishment-limit: OK
- crt-co-continuing-garnishment: OK
- crt-co-bank-exemption: OK
- crt-co-collection-agency-own-debt: OK

## Rows with findings

### Serious

**1. crt-co-cares-30-day-notice: a question Colorado's Supreme Court has decided is called open.**
- Problem: the notes say "Whether (c) still applies, and whether only to nonpayment, is for the courts." The official C.R.S. 2026 annotation to 13-40-104(1)(d) reports a Colorado Supreme Court holding on the first question.
- Source (C.R.S. 2026, title 13, annotations to 13-40-104, IV. Paragraph (d)): "Landlords must give thirty days' notice before filing for eviction to tenants living in properties covered by the Coronavirus Aid, Relief, and Economic Security Act (CARES Act). The notice provision of 15 U.S.C. § 9058(c) remains in effect and prevails over Colorado's ten-day-notice requirement. Arvada Vill. Gardens, LP v. Garate, 2023 CO 24, 529 P.3d 105."
- Fix: read the opinion (the annotation is only a lead). If it says what the annotation says, rewrite the notes: "In Colorado, the Colorado Supreme Court held that 9058(c) remains in effect and that, for a covered property, its 30-day notice prevails over Colorado's ten-day demand (Arvada Vill. Gardens, LP v. Garate, 2023 CO 24). Whether it reaches grounds other than nonpayment is for the courts." The same point applies to library row edu-cares-act-notice-co ("Colorado court decisions are not covered here"); report it as a targeted fix.

**2. crt-co-victim-survivor-defense: the condition that waives the defense is dropped.**
- Problem: the rule says failing to offer a repayment plan "is an affirmative defense". It leaves out that the tenant waives that defense by not answering the plan within seven days.
- Source, 13-40-104(4)(e)(I)(A): "Within seven days after receipt of the repayment plan offered by the landlord, the tenant shall accept the landlord's repayment plan or propose an alternative repayment plan that conforms with the requirements of this subsection (4)(e). ... A tenant's failure to accept the landlord's repayment plan or failure to propose an alternative repayment plan within seven days after receipt of the landlord's repayment plan is a waiver of the affirmative defense."
- Fix: after "failing to offer it is an affirmative defense", add: "The tenant must accept the plan or propose a conforming alternative within seven days after receiving it; failing to do either waives the defense. Once the parties tell the court a plan is agreed, the court may not enter judgment for possession or money while the plan is in place, unless the tenant defaults under (4)(e)(I)(B)." Add (4)(c) to the notes too: a lease may not waive these protections.

**3. crt-co-fdcpa-collector-venue: the note treats 1692i as giving venue it does not give.**
- Problem: the note says a collector "could use the place the lease was signed (often Colorado), which the landlord's own small claims venue rule (13-6-411.5) does not allow." But 1692i only limits where a collector may sue; it doesn't authorize any filing. The collector still has to meet Colorado's own venue and jurisdiction rules. And as an assignee it can't sue in small claims at all.
- Source, 15 U.S.C. 1692i(b): "Nothing in this subchapter shall be construed to authorize the bringing of legal actions by debt collectors." C.R.S. 13-6-407(1): "no assignee or other person not a real party to the transaction which is the subject of the action may commence an action therein".
- Fix: replace the lesson-6 sentence with: "1692i only narrows where a collector may sue; it does not authorize a filing. A collector suing a former Colorado tenant must also satisfy Colorado's own venue rules (for county court, C.R.C.P. 398), and an assignee cannot use small claims (13-6-407(1)). Where the consumer signed the lease is a permitted place under 1692i, not a guaranteed one. What 'judicial district or similar legal entity' means for a Colorado county is for the courts."

### Moderate

**4. crt-co-substantial-violation-notice: the definition is narrowed, and the defenses and burden are left out.**
- Problem: the rule says "endangering people or property" and leaves "the rest" to the notes. The statute requires that property be endangered "willfully and substantially". It also puts the burden on the landlord and gives two defenses. These conditions belong in the row (check point b).
- Source, 13-40-107.5(3)(a): "endangers the person or willfully and substantially endangers the property of the landlord, any co-tenant, or any person living on or near the premises"; (5)(a): "the landlord has the burden of proving the occurrence of a substantial violation by a preponderance of the evidence"; (5)(b)(II): "The tenant did not know of, and could not reasonably have known of or prevented, the commission of a substantial violation by a guest or invitee but immediately notified a law enforcement officer"; (5)(c)(I): no basis for possession where a documented victim-survivor's abuse caused the violation.
- Fix: in the rule, change "endangering people or property" to "endangering a person, or willfully and substantially endangering property". Then add: "The landlord must prove the violation by a preponderance of the evidence. It is a defense that the tenant did not know of, and could not reasonably have known of or prevented, a guest's or invitee's violation and immediately notified law enforcement. There is no basis for possession if the violation was caused by documented abuse of a victim-survivor tenant (the landlord may still seek possession against the person responsible)." Cite 13-40-107.5(3), (4), (5).

**5. crt-co-answer-defenses: the cited (1) includes (1)(b), and the rule leaves it out; a condition in (2) is dropped.**
- Source, 13-40-113(1)(b): "If the defendant asserts by motion that the defendant did not timely file an answer in writing because the defendant is a victim-survivor ... and did not receive or have a reasonable opportunity to review the summons and complaint or the defendant was otherwise unable to appear, the court shall relieve the defendant from final judgment and vacate any judgment or writ of restitution that may have been issued and provide the defendant with a reasonable amount of time, no less than seven days, to submit an answer". (2): "The court for good cause may permit the filing of additional and amended pleadings if it will not result in a delay prejudicial to the defendant."
- Fix: add: "If a victim-survivor tenant shows by motion that they could not timely answer (no reasonable chance to review the summons and complaint, or otherwise unable to appear), the court must vacate any judgment or writ and give at least seven days to answer." Change "for good cause" to "for good cause, if it will not cause a delay prejudicial to the tenant,".

**6. crt-co-judgment-interest: the opening exception is dropped.**
- Problem: (4) begins "Except as provided in section 5-12-106". The note sets 5-12-106 aside as "not a typical landlord claim". But a tenant appealing an eviction money judgment (13-40-117) is exactly that case, and it changes the rate.
- Source, 5-12-106(1)(a), (2): if a money judgment "is appealed by a judgment debtor and the judgment is affirmed", interest runs from entry of judgment at a rate "certified on each January 1 by the secretary of state to be two percentage points above the discount rate ... (b) ... no lower than the percentage authorized in section 5-12-102 (4)(b)" (both "where there is no written agreement as to the rate of interest").
- Fix: add to the rule: "If the debtor appeals and the judgment is affirmed (or modified with a money judgment entered), interest with no written agreed rate runs from the original judgment at the rate the secretary of state certifies each January 1 (two points above the discount rate, never below eight percent), compounded annually (5-12-106)." Cite 5-12-102(1), (4); 5-12-106(1), (2). In the notes, strike "not read; neither is a typical landlord claim" for 5-12-106.

**7. crt-co-small-claims-representation: the exception to the no-assignee rule is dropped (and the rule is in (1), which is cited).**
- Source, 13-6-407(1): "no assignee or other person not a real party to the transaction ... may commence an action therein, except as a court-appointed personal representative, conservator, or guardian of the real party in interest." (2)(a)(I) also: "in the case of a nonprofit corporation, a duly elected nonattorney officer or an employee."
- Fix: change "(no assignees)" to "(no assignees, except a court-appointed personal representative, conservator or guardian of the real party in interest)". Optionally add the nonprofit-corporation clause.

**8. crt-co-notice-terminate-periods: the note points to a row that doesn't exist.**
- Problem: the notes say "see crt-co-no-fault-notice". No row with that id is in statutes-federal.csv, statewide-rules.csv or court-rules-CO.csv (checked by grep).
- Fix: point to crt-co-for-cause-required, or draft the crt-co-no-fault-notice row (38-12-1303(3) notice contents and periods, including the 45-day period for a military landlord in (3)(c)(II)).

**9. crt-co-record-suppression: the limits on outside attorneys' access, and the conditions of the victim-survivor motion, are dropped.**
- Source, 13-40-110.5(5)(c), (d): access only "for the purpose of: (I) Providing legal advice to, or evaluating whether to enter an appearance on behalf of, the party who gave permission ... or (II) Evaluating whether the matter is suitable for mediation or in preparation for a mediation" and "The person is not accessing the record for commercial purposes". (3)(b): the court suppresses on the motion "if a tenant provides one or more of the documents described in section 13-40-104 (4)(a) and asserts that public access to the records poses a risk to the defendant's safety or the safety of a family member".
- Fix: change the attorney sentence to: "Another attorney (or someone acting for one) with a party's written or verbal permission may access it on written affirmation, only to advise that party, to decide whether to appear for them, or to evaluate or prepare for mediation, and not for commercial purposes; so may the attorney general's investigators." Change the victim-survivor sentence to: "A victim-survivor tenant who provides 13-40-104(4)(a) documentation and asserts a safety risk to themselves or a household member is entitled to have the record (including any possession judgment) suppressed or kept suppressed."

**10. crt-co-scra-military-service-defined: the effective date predates the quoted text.**
- Problem: effective_date is 2003-12-19, but the quoted definition includes "Space Force", which came with a later amendment. The source credit lists: "amended Pub. L. 108–454, title VII, §701, Dec. 10, 2004 ...; Pub. L. 118–31, div. A, title XVII, §1742(c)(1), Dec. 22, 2023".
- Fix: set effective_date to 2023-12-22 (the date of the current text), or keep 2003-12-19 and note the 2004 and 2023 amendments. Apply the same convention to the other SCRA rows whose sections were amended after 2003: 3931 (Pub. L. 110–181, Jan. 28, 2008), and 3951 and 3958 (Pub. L. 111–275, Oct. 13, 2010).

**11. crt-co-fdcpa-landlord-own-debt: the exclusion is misstated, and the conclusion rests on the wrong clause.**
- Problem: the rule says the definition "excludes ... a person collecting a debt that was not in default when obtained". That exclusion, (F), only covers collecting debts "owed or due ... another". Its clause (ii), "concerns a debt which was originated by such person", is left out. The "therefore" conclusion about landlords doesn't follow from the listed exclusions. It follows from the definition reaching only a business whose principal purpose is collecting debts, or one that regularly collects debts "owed or due ... another".
- Source, 1692a(6)(F): "any person collecting or attempting to collect any debt owed or due or asserted to be owed or due another to the extent such activity ... (ii) concerns a debt which was originated by such person; (iii) concerns a debt which was not in default at the time it was obtained by such person".
- Fix: replace the second and fourth sentences with: "It excludes a creditor's officers and employees collecting in the creditor's name, and a person collecting debts owed to another to the extent the debt was originated by that person or was not in default when that person obtained it. A landlord collecting its own rent or damages in its own name collects debts owed to itself, not to another, and (unless collection is its business's principal purpose) is outside the definition; a collection agency it hires generally is not."

**12. crt-co-county-court-venue-by-rule: the note's parenthetical is wrong, and the article 6 claim is slightly overstated.**
- Problem: "County court civil venue (rent and damages claims over $7,500 or not in small claims)" suggests that county court civil cases are only those over $7,500. Any claim up to $25,000 may be filed in county court's civil docket (13-6-104(1)), and small claims is optional ("concurrent", 13-6-403(1)(a)). The note also says "Article 6 sets venue only for small claims". But 13-6-303 also leaves venue within a county to court rule.
- Source, 13-6-303: "Where the county court sits regularly at locations other than the county seat, proper venue within the county shall be fixed by court rule."
- Fix: replace the parenthetical with "(any county court civil case filed outside the small claims division)", and add: "13-6-303 leaves venue within a county that sits at more than one location to court rule."

### Minor

**13. crt-co-fed-court-jurisdiction: a contestable reading is stated as settled, and a cross-reference is missing.**
- Problem: the note says certification for a monthly rental value over $25,000 "applies only to actions under 13-40-104(1)(f) to (1)(i)". The sentence can also be read with "and in actions in which the verified answer alleges a monthly rental value ... in excess of twenty-five thousand dollars" as a separate category. Either way, 13-6-104(2) says separately that county court has no FED jurisdiction "if the monthly rental value of the property exceeds twenty-five thousand dollars".
- Fix: rewrite the note as: "Certification to district court on a verified answer applies to actions under 13-40-104(1)(f) to (1)(i), and on one reading to any answer alleging monthly rental value over $25,000. Separately, 13-6-104(2) denies county court jurisdiction where monthly rental value exceeds $25,000. Neither matters for an ordinary residential case." The lease_row pointer is right: edu-mandatory-mediation-co is the CO eviction-process topic row.

**14. crt-co-summons-timing: the lease_row doesn't cover the same subject.**
- Problem: edu-eviction-record-sealing-co is about record suppression. The summons only carries a statement about it.
- Fix: set lease_row to edu-mandatory-mediation-co (the eviction-process topic row), or leave it blank.

**15. crt-co-small-claims-venue: the lease_row doesn't cover venue.**
- Problem: edu-entity-landlord-court-representation-co covers representation, the $7,500 cap and the bar on evictions. It says nothing about where a small claims case is filed. No CO library row cites 13-6-411.5 (searched the CSV). The rule, quote and notes are otherwise correct and appropriately hedged.
- Fix: leave lease_row blank, and add to the notes: "No library row covers small claims venue (possible education gap for lesson 6)."

**16. crt-co-small-claims-filing-cap: the exception in (2) is left out.**
- Source, 13-6-411(2): "The limitation imposed by subsection (1) of this section shall not apply to a state-supported institution of higher education which files claims to recover loans ... except that no such ... institution ... shall file more than a total of thirty such claims per month in all small claims courts in Colorado."
- Fix: add to the notes: "(2) exempts state-supported colleges collecting loans (capped at 30 a month statewide); no landlord exception."

**17. crt-co-cares-covered-property: one element of the definition is dropped (optional tidy-up).**
- Problem: (a)(4)(A) requires the loan to be "secured by a first or subordinate lien on residential real property ... designed principally for the occupancy of from 1 to 4 families". The rule says "for one to four family property" but not that the loan is secured by it.
- Fix: "a loan (other than temporary financing like a construction loan) secured by a first or subordinate lien on the 1-to-4 family property and made, insured, ...".

**18. crt-co-scra-eviction-court-order: effective date.** Same as item 10: the source credit shows the section "amended Pub. L. 111–275, title III, §303(b)(2), Oct. 13, 2010". Fix as in item 10.

**19. crt-co-scra-storage-lien: effective date.** Same as item 10: "amended Pub. L. 111–275, title III, §303(b)(7), Oct. 13, 2010". Fix as in item 10.

**20. crt-co-scra-default-affidavit, crt-co-scra-military-defendant, crt-co-scra-false-affidavit, crt-co-scra-reopen-default: effective date (one finding for the four 3931 rows).** The source credit shows "amended Pub. L. 110–181, div. A, title V, §584(a), Jan. 28, 2008". Fix as in item 10. These rows are otherwise OK.

**21. crt-co-for-cause-required: the notes' list of no-fault grounds is incomplete.**
- Problem: the list leaves out 38-12-1303(3)(f), "History of nonpayment of rent".
- Source, 38-12-1303(3)(f)(I): "If a tenant submits a rent payment late more than two times during the period of the rental agreement, the landlord may initiate a no-fault eviction of the tenant at the end of the term of the rental agreement so long as the landlord: (A) Allows the tenant at least ninety days ...".
- Fix: add "history of late rent (more than two late payments during the agreement)" to the notes' list of no-fault grounds. The rule itself is OK.

## Checked and found no problem

- **Delayed effective dates:** no cited section has a version effective after 2026-12-01 except 13-40-110.2 (dated correctly). 13-40-104(6) was repealed July 1, 2026 and isn't cited. The January 1, 2027 versions in title 38 (38-12-102.5, -201.5, -203, -204, -216) aren't cited. 38-12-203(1)(a) changes, but 13-40-113(4)(a) refers to (1)(f), which doesn't change.
- **Small claims venue (13-6-411.5):** the rule matches all three subsections. The notes' reading is hedged correctly ("is for the courts"): (2) is tied to "the defendant's property", and venue is fixed "at the time of filing".
- **Long-arm and out-of-state service (13-1-124, 13-1-125):** the rules are accurate; the notes keep jurisdiction and venue apart and leave due process to the courts.
- **Notice periods (13-40-104, 13-40-107):** they match the statute, including the exempt-residential definition in (5)(d).
- **Summons, answer and trial timing (13-40-111, -112, -113):** they match the statute: 7-14 days, service at least 7 days before the appearance, mailing by the next business day after filing, trial in 7-10 days with its stated exceptions.
- **Writ timing (13-40-122(1)):** the rule keeps the 48 hours, sunrise to sunset, 10 days, the 30-day SSI/SSDI/Colorado Works rule with both exceptions, and (a.5).
- **Judgment duration and revival (13-52-102):** 20 years (6 for county court judgments entered on or after July 1, 1981); the lien lasts 6 years, renewed by revival and re-recording.
- **Small claims limit ($7,500) and representation:** they match the statute, apart from item 7.
