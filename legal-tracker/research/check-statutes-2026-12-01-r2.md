# [Court research] Independent check, round 2: statutes-federal.csv (67 rows)

Checked 2026-12-01 against the 2026 C.R.S. text (`~/local-corpus-build/CO/_state/statutes/crs2026-title-NN.txt`), the saved U.S. Code 2024 edition pages (`~/court-corpus-build/CO/federal/`), and the Garate opinion PDF (`~/court-corpus-build/CO/opinions/2023CO24-23SA34-arvada-village-gardens-v-garate.pdf`; its SHA-256 matches `SOURCES.txt`). I read each row before I read the decision log's list of changes. For the 27 changed rows and the new `crt-co-no-fault-notice`, I read every cited section whole, including its source note and the U.S. Code amendment notes. The other 39 rows got a lighter pass.

I checked every quote in all 67 rows by script, fragment by fragment between the `[...]` marks, after normalizing whitespace, dashes and page headers. All 67 are verbatim. Three fragments (in `crt-co-notice-service-methods`, `crt-co-complaint-remote-and-type` and `crt-co-fed-appeal-stay-rent-deposit`) differ from the source only by a word hyphenated across a line break ("victim-/survivor", "13-40-/104"). Every lease_row id exists in `lease-clause-library/lease-clauses.csv`, is active, VERIFIED and tagged CO. No web fetches were made.

Result: **not clean, but no serious errors.** Of the 28 focus rows, 20 are OK and 8 have minor findings. Of the 39 unchanged rows, 37 are OK and 2 have minor findings. All 10 findings are minor: each is a dropped condition or exception, a slightly wide phrasing, or a date convention. None changes a deadline, a notice period or who may sue.

## Garate (2023 CO 24): what the court held

The row's pin cites are right. ¶ 2: the tenant's Section 8 voucher made the property "covered". ¶ 3: the ten-day demand was served December 6, 2022, and the case was filed 23 days later, on December 29. ¶ 10: "If subsection 9058(c) (the "Notice Provision") is still in effect, it controls over Colorado's ten-day-notice requirement" (conflict preemption). ¶ 13: "although the Moratorium Provision expired, the Notice Provision did not". ¶ 17: "A landlord of a property covered by the CARES Act must give thirty days' notice before filing for FED in Colorado. Because Landlord did not do so, the action is dismissed." The opinion is en banc, was decided May 15, 2023, and is an original proceeding (C.A.R. 21) from Jefferson County Court. The opinion does not discuss grounds other than nonpayment, so leaving that question to the courts is right. One wording point is below (finding 1).

## Focus rows (27 changed and 1 new)

- crt-co-cares-30-day-notice: minor, finding 1
- crt-co-victim-survivor-defense: OK. Optional note: 13-40-104(4)(a)(III) and (IV) tie the self-attestation affidavit and the third-party letter to detentions "described in subsection (1)(d), (1)(d.5), (1)(e), or (1)(e.5)", not (1)(j). For a nuisance case, then, the text names only a police report or a protection order. (4)(a)(IV)(B) also lets a landlord who gets conflicting documentation require a third-party letter. Either could go in the notes.
- crt-co-fdcpa-collector-venue: minor, finding 2
- crt-co-substantial-violation-notice: minor, finding 3
- crt-co-answer-defenses: OK ((1)(a), (1)(b), (2), (2.5), (3) all match)
- crt-co-judgment-interest: minor, finding 4
- crt-co-small-claims-representation: minor, finding 5
- crt-co-notice-terminate-periods: OK (both pointers resolve)
- crt-co-record-suppression: minor, finding 6
- crt-co-scra-military-service-defined: OK (2023-12-22 matches "2023—Par. (2)(A). Pub. L. 118–31 inserted "Space Force""). Optional: the quote covers only (2), while the rule also states (4) (dependent).
- crt-co-fdcpa-landlord-own-debt: minor, finding 7
- crt-co-county-court-venue-by-rule: OK (13-6-303: "Where the county court sits regularly at locations other than the county seat, proper venue within the county shall be fixed by court rule." The only other venue text in article 6 is 13-6-103 and 13-6-411.5.)
- crt-co-fed-court-jurisdiction: OK (both readings of the 13-40-109 sentence are fair; 13-6-104(2)'s limit is quoted verbatim; 13-40-104(1)(f) to (i) are the mortgage or trust deed sale, judicial sale, heir or devisee, and vendee cases)
- crt-co-summons-timing: OK (edu-eviction-service-party-co covers "Personal service or posting must happen at least seven days before the appearance date"; it is related, as the notes say)
- crt-co-small-claims-venue: OK
- crt-co-small-claims-filing-cap: OK (13-6-411(2) matches)
- crt-co-cares-covered-property: OK ((a)(4)(A) and (B) match)
- crt-co-scra-eviction-court-order: OK ("2010—Subsec. (c). Pub. L. 111–275 amended subsec. (c) generally")
- crt-co-scra-storage-lien: OK on the date (same 2010 note for 3958(c)). Optional: the rule's crime sentence comes from (c), which is cited but not quoted. Add to the quote: "(c) Misdemeanor A person who knowingly takes an action contrary to this section, or attempts to do so, shall be fined as provided in title 18, or imprisoned for not more than one year, or both." Optionally note (b): the court may, and on a materially affected servicemember's request must, stay the proceeding or adjust the obligation.
- crt-co-scra-default-affidavit: OK (2008-01-28; the quote includes the 2008 words in (a))
- crt-co-scra-military-defendant, crt-co-scra-false-affidavit, crt-co-scra-reopen-default: OK. The rejection of round 1 item 20 is right: the 3931 amendment note reads only "2008—Subsec. (a). Pub. L. 110–181 inserted ", including any child custody proceeding," after "proceeding"", and these rows cite (b)(2), (b)(3), (c), (d) and (g).
- crt-co-for-cause-required: OK (the 38-12-1302(1) exemptions and the (3) grounds, including (3)(f), match)
- crt-co-cares-adopted-state: OK (source note "L. 2025: Entire part added, (HB 25-1240) ... effective May 29"; (2)(a) quoted correctly)
- crt-co-long-arm-real-property: OK
- crt-co-service-outside-state: OK
- crt-co-no-fault-notice: minor, finding 8 (it is otherwise accurate: the six grounds, the "end of the term" wording on every ground but (e), 90 days on the existing terms, 45 days under (3)(c)(II), (5)(a) and (b), the (3)(f)(II) and (III) definition of a late payment, and 38-12-1305 and -1306 all match)

## Unchanged rows (lighter pass)

All OK except the two below: crt-co-scra-eviction-stay, crt-co-demand-nonpayment-period, crt-co-demand-breach-period, crt-co-demand-nuisance-damage, crt-co-demand-contents, crt-co-notice-service-methods, crt-co-complaint-standard-form, crt-co-mediation-affidavit, crt-co-complaint-remote-and-type, crt-co-pii-redaction-2027, crt-co-summons-service, crt-co-posting-possession-only, crt-co-delay-bond, crt-co-remote-participation, crt-co-cure-until-judgment, crt-co-writ-expires-49-days, crt-co-writ-timing, crt-co-writ-property-immunity, crt-co-writ-pets, crt-co-fed-attorney-fees, crt-co-fed-civil-rules-apply, crt-co-county-court-civil-limit, crt-co-small-claims-limit, crt-co-closely-held-entity-rep, crt-co-small-claims-service, crt-co-small-claims-counterclaims, crt-co-small-claims-procedure, crt-co-small-claims-execution, crt-co-judgment-execution-period, crt-co-judgment-lien, crt-co-limitations-rent, crt-co-limitations-damages, crt-co-limitations-absence-tolling, crt-co-wage-garnishment-limit, crt-co-continuing-garnishment, crt-co-bank-exemption, crt-co-collection-agency-own-debt.

- crt-co-trial-setting: minor, finding 9
- crt-co-fed-appeal-stay-rent-deposit: minor, finding 10

## Findings (all minor)

**1. crt-co-cares-30-day-notice: "a case filed sooner is dismissed" is a little wider than ¶ 17.**
- The court dismissed this action ("Because Landlord did not do so, the action is dismissed"). It did not say whether dismissal is jurisdictional or with or without prejudice. That point was argued (¶ 4, "lack of jurisdiction") but not decided.
- Fix: in the rule, replace "; a case filed sooner is dismissed (2023 CO 24)" with "; the court dismissed a case filed 23 days after a ten-day demand (2023 CO 24)."

**2. crt-co-fdcpa-collector-venue: "on a debt not secured by real property" doesn't match 1692i(a)(1)-(2).**
- The split in the statute is by the kind of action, not by the kind of debt. (1) is "an action to enforce an interest in real property securing the consumer's obligation"; (2) is "an action not described in paragraph (1)". A suit on a secured debt that doesn't enforce the lien falls under (2).
- Fix: replace "that sues a consumer on a debt not secured by real property" with "that sues a consumer in an action other than one to enforce an interest in real property securing the debt".

**3. crt-co-substantial-violation-notice: the carve-back for the person responsible is widened.**
- Source, 13-40-107.5(5)(c)(II): "This subsection (5)(c) does not prevent a landlord from seeking possession against a tenant or lessee of the premises who is responsible for the unlawful sexual behavior, stalking, domestic violence, or domestic abuse".
- Fix: in the rule, change "the landlord may still seek possession against the person responsible" to "the landlord may still seek possession against a tenant of the premises who is responsible for the abuse". In the notes, change "(5)(c)(II) keeps possession available against the person responsible for the abuse" to "... against a tenant or lessee responsible for the abuse".

**4. crt-co-judgment-interest: the before-judgment sentence blurs (1)(a) and (b), and drops the 13-21-101 exception for 5-12-102(1).**
- Source, 5-12-102(1): "Except as provided in section 13-21-101, C.R.S., when there is no agreement as to the rate thereof, creditors shall receive interest as follows: (a) When money or property has been wrongfully withheld, interest shall be an amount which fully recognizes the gain or benefit realized by the person withholding ... or, at the election of the claimant, (b) ... eight percent per annum compounded annually for all moneys or the value of all property after they are wrongfully withheld or after they become due". The rate runs to payment or judgment, whichever comes first.
- Fix: replace the second sentence with: "Before judgment, with no agreed rate (personal injury cases under 13-21-101 excepted): for money wrongfully withheld, the gain the withholder realized or, at the creditor's election, eight percent compounded annually; for money that simply became due, eight percent compounded annually; in each case to payment or judgment, whichever comes first (5-12-102(1), (2))." Add (2) to the citation.

**5. crt-co-small-claims-representation: the attorney bar is stated more broadly than (2)(a)(II).**
- Source, 13-6-407(2)(a)(II): "no attorney, except pro se or as an authorized full-time employee or active general partner of a partnership, an authorized active member or full-time employee of a union, a full-time officer or full-time employee of a for-profit corporation, or a full-time employee or active member of an association, which partnership, union, corporation, or association is a party, shall appear ... except as permitted by supreme court rule."
- (2)(a)(I) lets "any other kind of organization or entity" (an LLC, for example) and a nonprofit corporation appear through members, officers or employees. (II)'s list of capacities in which an attorney may appear doesn't name those entities. So "No attorney may appear except pro se or in one of those capacities" is wider than the text for an LLC whose member is an attorney. (4) also counts a court-appointed attorney under (3).
- Fix: replace that sentence with: "No attorney may appear except pro se, in one of the capacities (2)(a)(II) lists for a partnership, union, for-profit corporation or association that is a party, as appointed for a servicemember under (3), or as supreme court rule permits; (II) does not list other entities such as an LLC, so whether an attorney who is an LLC's member or employee may appear for it is for the courts. If an attorney appears, the other side may have counsel." This matters for an LLC landlord with an attorney member.

**6. crt-co-record-suppression: the victim-survivor sentence leaves out the motion.**
- Source, 13-40-110.5(3)(b): "A defendant who is a victim-survivor ... may file a motion or petition to suppress ... Upon receiving a motion or petition to suppress, the court shall suppress ... if a tenant provides one or more of the documents ... and asserts that public access ... poses a risk".
- Fix: change "A victim-survivor tenant who provides documentation" to "A victim-survivor tenant who files a motion or petition, provides documentation".

**7. crt-co-fdcpa-landlord-own-debt: the effective date predates the quoted text (the same convention as round 1 item 10).**
- The quote includes "Notwithstanding the exclusion provided by clause (F)" and clause (F) itself. The amendment note reads: "1986—Par. (6). Pub. L. 99–361 in provision preceding cl. (A) substituted "clause (F)" for "clause (G)", struck out cl. (F) which excluded any attorney-at-law ... and redesignated cl. (G) as (F)." The page has no separate effective-date note for the 1986 amendment.
- Fix: set effective_date to 1986-07-09, and add to the notes: "effective_date is the date of the current text of (6): Pub. L. 99-361 (July 9, 1986) redesignated (G) as (F) and struck the attorney exclusion; the section dates from Pub. L. 95-109, effective March 20, 1978." crt-co-fdcpa-collector-venue (1692i, never amended) correctly stays at 1978-03-20.

**8. crt-co-no-fault-notice: one exception is dropped, one condition is loosened, and the notice-form rows aren't cross-referenced.**
- (a) Source, 38-12-1303(3)(c)(I)(A): "Except as described in subsection (3)(c)(III) ... moves into the residential premises within three months"; (III): "If the landlord or the landlord's family member is a person with a disability, the landlord may extend for a reasonable time the period of time described in subsection (3)(c)(I)(A) ... to accommodate the family member with the disability." Fix: in the notes, after "move-in requires moving in within three months", add "(which may be extended for a reasonable time to make disability accommodations, (3)(c)(III))".
- (b) Source, (3)(b)(I)(E): "If, within ten days after receiving the notice, the tenant notifies the landlord that the tenant wants to return ... the landlord shall offer the tenant the first right of refusal to sign a new rental agreement with reasonable terms. If the tenant accepts ..., the tenant has thirty days to occupy". Fix: change "for work under 180 days a return offer" to "for work expected to last under 180 days, a written notice of the expected completion date and, if the tenant asks to return within ten days, a first right of refusal on a new agreement with reasonable terms (thirty days to move back in unless extended in writing)".
- (c) 13-40-106 and 13-40-108 apply by name to a notice "required by section ... 38-12-1303". Fix: add to the notes: "The notice must also meet 13-40-106 (contents, mediation statement, language, signature; crt-co-demand-contents) and be served under 13-40-108 (crt-co-notice-service-methods)."

**9. crt-co-trial-setting: (4)(a.5) is left out.**
- Source, 13-40-113(4)(a.5): "If a defendant ... asserts a defense described in section 13-40-104 (4)(a) and requests an extension of a scheduled trial date, the court shall find good cause exists to extend the trial date beyond ten days after the answer is filed and shall make all reasonable efforts to schedule the trial date to accommodate any safety concerns".
- Fix: add to the rule: "A victim-survivor tenant who raises the 13-40-104(4)(a) defense and asks for a later trial date gets one: the court must find good cause to go past ten days and try to accommodate safety concerns." Change the citation to 13-40-113(4)(a), (a.5), (b).

**10. crt-co-fed-appeal-stay-rent-deposit: the notes' quote of 13-40-117(3) stops before its second required finding.**
- Source, 13-40-117(3): "The court shall order such undertaking only after a hearing and upon a finding that the appellee has shown a substantial likelihood of suffering such economic harm during the pendency of the appeal and that the appellee will not be adequately protected under the appeals bond and the other requirements for appeal pursuant to sections 13-40-118, 13-40-120, and 13-40-123."
- Fix: extend the notes' quote to end at "...13-40-118, 13-40-120, and 13-40-123", or add: "and only if the landlord also shows it will not be adequately protected by the appeal bond and the rent deposits." In the rule, change "ordered only after a hearing and specific findings" to "ordered only after a hearing and findings of a substantial likelihood of serious economic harm and that the appeal bond and rent deposits won't adequately protect the landlord".

## Library rows (not edited, nothing new proposed)

The decision log's proposed fix to `edu-cares-act-notice-co` describes Garate accurately ("a case filed 23 days after a ten-day demand was dismissed" matches ¶¶ 3 and 17).
