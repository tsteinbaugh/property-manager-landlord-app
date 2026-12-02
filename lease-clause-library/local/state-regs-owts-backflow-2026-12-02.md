# State regulations for two Colorado local rows: Regulation 43 (OWTS) and Regulation 11 (backflow), 2026-12-02

Read by Claude Code, 2026-12-02. No repo CSV was edited; this file is the only change. Not committed.

## Sources

Both files came from the Secretary of State's Code of Colorado Regulations site. I went Welcome.do, then NumericalDeptList.do, then the Water Quality Control Commission list, then each rule's info page, then the PDF link on that page (`GenerateRulePdf.do`, which the page's own button opens). I made one request at a time, several seconds apart. There was no CAPTCHA, sign-in, terms box or block. The default curl user agent was used. Each rule page says: "The PDF document constitutes the official version of the rule and shall govern in all cases."

Folder: `/home/tsteinbaugh/local-corpus-build/CO/_state/ccr-2026-12-02/`. It holds the PDFs, their `pdftotext -layout` text, the saved rule-info pages and `SOURCES.txt`.

| Regulation | Current version | PDF | SHA-256 |
|---|---|---|---|
| 5 CCR 1002-43, Regulation No. 43, On-site Wastewater Treatment System Regulation | effective 06/15/2025 (adopted 03/10/2025, CR 04/10/2025) | `5CCR1002-43_eff2025-06-15.pdf` (ruleVersionId 11979) | `8a60413673f78e55dc8d100f25684a8ba9ca28ebec279116500dfe2edf0eb511` |
| 5 CCR 1002-11, Regulation No. 11, Colorado Primary Drinking Water Regulations | effective 09/30/2026 (adopted 08/10/2026, CR 09/10/2026, eDocket 2026-00166) | `5CCR1002-11_eff2026-09-30.pdf` (ruleVersionId 12698) | `47a4b0566d1ec48d149ace7998b0cd70d56f9ba5c1d8882b3ace6fe869af49d5` |

I also read C.R.S. 25-10-112 whole from the state corpus (`~/local-corpus-build/CO/_state/statutes/crs2026-title-25.txt`), because Regulation 43, section 43.4.O restates it.

---

## 1. `edu-septic-permit-maintenance-boulder-county`

**What the row waits on.** Its notes say: "Regulation 43 (5 CCR 1002-43), incorporated by 2.7 and cited for 8.1 (43.14.A, C), is not in the corpus and not read; it may add owner duties."

**What Boulder brings in.** Boulder County OWTS Regulations 2.7(A) makes "Regulation 43, 5 CCR 1002-43, Effective date, June 15, 2025" part of the county regulations, "except where these Regulations are more stringent". That is the current version. Boulder 8.1 is only "See 5 C.C.R. 1002-43:43.14.A. and C." Boulder 9.1(A), 9.3(A) to (C) point to 43.14.D, 43.14.D.4.a, 43.14.D.5 and 43.14.D.6.

### Sections read

These sections were read: 43.4.A, B.1, B.6 to B.9, D, E, L, M, O, P and Q; 43.6.A.2; 43.14 whole; and definitions 56 (Failure) and 86 (Malfunction).

**Who is responsible**
- 43.14.A: "Responsibility: The owner must be responsible for maintenance of an OWTS unless the responsibility has been contractually assigned to a tenant or a third party or a public, quasi-public, or political subdivision." **Not in the row.** This is the core owner duty that Boulder 8.1 points to.
- 43.14.C: the local board of health may adopt regulations for "1. Scheduling of maintenance and cleaning; 2. Practices adequate to ensure performance of an OWTS; and/or 3. Submission of proof of maintenance and cleaning to the local public health agency by the owner of the system." Boulder 8.2 is that schedule. Regulation 43 sets no pumping interval of its own, so the county's schedule is the stricter rule and only adds.

**Advanced treatment (Boulder section 9)**
- 43.14.D.4.b sets the inspection schedule as "the most frequent of: (1) Manufacturer recommendations ... (2) Local public health agency or Division requirements; (3) For higher level treatment systems and disinfection systems, two inspections at six-month intervals for the first year of operation, followed by annual inspections for the life of the system." Boulder 9.2(C)(3) names only higher-level treatment systems. The state text adds disinfection systems, and 2.7 brings it in.
- 43.14.D.5, owner responsibilities: "a. Ensure OWTS is operating, maintained and performing according to the required standards for the designated treatment level; b. Maintain an active service contract with a maintenance provider at all times; and c. Each time his/her current contract with a maintenance provider is renewed or replaced, send a copy to the local public health agency within 30 days of signing." Boulder 9.3(B) incorporates this. **Not in the row.**
- 43.14.B: "For higher level treatment systems or other components under a service contract, a clearly visible, permanently attached label or plate giving instructions for obtaining service must be placed at a conspicuous location." It is written in the passive and names no one, so I'd put it in notes only.

**Permits and repair**
- 43.4.B.1: "Prior to installing, altering, or repairing a system, the applicant must obtain a permit from the local public health agency." This matches row section 4.1.
- 43.4.B.7.a: "The owner or occupant of a property on which an OWTS is not in compliance must obtain a repair permit ... within two business days after receiving notice ..." 43.4.B.7.b covers a reasonable repair period and an emergency use permit. Both match row section 4.4.
- 43.4.B.8: a change of use or expanded use needs a permit where the system "is not sized to accommodate the expected additional hydraulic or organic load". This matches the row (sections 4.4(C), 7).
- 43.6.A.2.d and e: two persons per bedroom up to three bedrooms, then "six persons ... plus one additional person for each bedroom more than three bedrooms", "for design purposes". This matches the row's 12.1(D), (E) line and its "design assumptions" note.
- 43.6.A.2.j(2): "A new or expanded OWTS must be sized for the number of bedrooms proposed within the accessory dwelling unit."

**Access**
- 43.4.D.1: "The owner or occupant of every property having an OWTS must permit the local public health agency access to the property to make inspections, conduct required tests, take samples, and monitor compliance." The agency enters "at reasonable times and upon reasonable notice". This matches row section 4.7.

**General prohibitions (43.4.O, restating C.R.S. 25-10-112)**
- 43.4.O.2.a: "No person shall; a. Construct or maintain any dwelling or other occupied structure which is not equipped with adequate facilities for the sanitary disposal of sewage. 'Adequate facilities' do not include OWTS that are deemed to be failed ..." C.R.S. 25-10-112(4) says the same, without the "failed" sentence. **Not in the row.** It bears directly on a landlord.
- 43.4.O.4: "A person must not connect more than one dwelling, commercial, business, institutional or industrial unit to the same OWTS unless such multiple connection was specified in the application submitted and in the permit issued for the system." C.R.S. 25-10-112(3) is the same. **Not in the row.** It matters for an ADU or a second unit.
- 43.4.O.5: the system may receive only biodegradable wastes compatible with its treatment, "This does not include industrial, animal, or process waste." This is optional tenant-use education.

**Cease and desist and penalties**
- 43.4.P.1: the agency may order a halt to use of a system "not ... functioning in compliance ... or ... a hazard to public health, or has not otherwise received timely repairs". The order comes "only after a hearing ... not less than 48 hours after written notice thereof is given to the owner or occupant". It "shall require that the owner or occupant bring the system into compliance or eliminate the health hazard within thirty days, or thereafter cease and desist from the use of the system". Review is in district court on a petition filed within ten days. **Not in the row.**
- 43.4.Q.1 lists the civil infractions. Among them: "(a) Constructs, alters, installs, or permits the use of any OWTS without first applying for and receiving a permit"; "(g) Willfully fails to submit proof of proper maintenance and cleaning of a system as required by regulations adopted by the local board of health." 43.4.Q.2 allows up to $50 a day, and 43.4.Q.3 allows a 30-day appeal. These match the row's use of C.R.S. 25-10-113. Item (g) is new.

**Transfers**
- 43.4.L.1: a local board "may choose to require" an inspection before sale or transfer of title. Boulder section 10 is that program.
- 43.4.L.7: the acceptance document is valid "until the date of real estate closing or for a maximum period of twelve months, whichever comes first".
- 43.4.L.9: a conditional acceptance is possible if "the purchaser ... agrees to obtain a permit and complete all necessary repairs".
- 43.4.L.11: failing to obtain one exposes the owner to a 25-10-113 penalty.
- The row's one-line "Selling" bullet is consistent with all of this. No change is needed (sales are marginal to a landlord row).

**Continued-use permits**
- 43.4.M lets a local board issue an operating permit (M.3.a), revoke it for non-compliance (M.5) and assess penalties for non-renewal (M.6). This is consistent with the row's operating-permit bullet.

### Contradictions

None. Every statement in the row that Regulation 43 also covers agrees with it: permit before repair, two business days, access, persons per bedroom, the higher-level treatment schedule and the $50 a day penalty. The county's 8.2 schedule and its operating-permit rule are stricter than or additional to Regulation 43, which leaves them to the local board (43.14.C, 43.4.M). They stand, and the state rule only adds.

### Proposed changes

**B1, last paragraph (bodyText).**
Old:
> State law still sets your duty to keep the home habitable. If you want your tenant to take on any of this work, the state's limits on shifting repair duties to a tenant apply (see Colorado's entries on your repair duties and on shifting them to a tenant).

New:
> The state's septic regulation makes the owner responsible for maintaining the system unless that responsibility has been assigned by contract to a tenant, another person or company, or a public body (Regulation 43, section 43.14.A). State law still sets your duty to keep the home habitable. If you want your tenant to take on any of this work, the state's limits on shifting repair duties to a tenant apply (see Colorado's entries on your repair duties and on shifting them to a tenant).

Regulation 43 allows contractual assignment, and C.R.S. 38-12-506 limits it. They coexist: the regulation only adds, and the existing sentence already points to the limits.

**B2, Repairs bullet (bodyText).** Append after "...the county may allow emergency use while the repair is under way (section 4.4)." Old:
> the county may allow emergency use while the repair is under way (section 4.4).

New:
> the county may allow emergency use while the repair is under way (section 4.4). After a hearing held on at least 48 hours' written notice to the owner or occupant, the county may order that a system that isn't working in compliance, is a hazard to public health or hasn't been repaired in time be brought into compliance within 30 days or no longer be used (Regulation 43, section 43.4.P).

**B3, new bullet after the "More people or a bigger use" bullet (bodyText).** Insert:
> - **Sanitary sewage and extra units:** no one may keep a dwelling without adequate facilities for the sanitary disposal of sewage, and a failed septic system doesn't count as adequate (C.R.S. 25-10-112(4); Regulation 43, section 43.4.O.2). No one may connect more than one dwelling unit to the same septic system unless the permit application and the permit allowed it, and a new or expanded system for an accessory dwelling unit must be sized for its bedrooms (C.R.S. 25-10-112(3); Regulation 43, sections 43.4.O.4 and 43.6.A.2.j), so check the permit before you rent out a second unit on the same system.

**B4, Advanced treatment bullet (bodyText).**
Old:
> A higher-level treatment system must be inspected twice in its first year, six months apart, and then every year, unless the manufacturer, the design or the health department calls for more often (section 9).

New:
> A higher-level treatment system or a disinfection system must be inspected twice in its first year, six months apart, and then every year, unless the manufacturer, the design or the health department calls for more often (section 9; Regulation 43, section 43.14.D.4). The owner of a system that needs a maintenance permit must keep an active service contract with a maintenance provider at all times, and send the county a copy within 30 days each time the contract is renewed or replaced (section 9.3; Regulation 43, section 43.14.D.5).

**B5, Records bullet (bodyText).** Optional, but recommended.
Old:
> and give it to the county on request (sections 6.1(C)(4) and 8.2(H)).

New:
> and give it to the county on request (sections 6.1(C)(4) and 8.2(H)). Willfully failing to submit proof of maintenance and cleaning that the county requires is a violation (Regulation 43, section 43.4.Q.1).

**B6, notes.**
Old:
> Regulation 43 (5 CCR 1002-43), incorporated by 2.7 and cited for 8.1 (43.14.A, C), is not in the corpus and not read; it may add owner duties.

New:
> Regulation 43 (5 CCR 1002-43), incorporated by 2.7 (which names the June 15, 2025 version, the current one) and cited for 8.1 (43.14.A, C) and 9.1, 9.3 (43.14.D), read 2026-12-02 from the official CCR PDF (effective 06/15/2025; ~/local-corpus-build/CO/_state/ccr-2026-12-02/, SHA-256 in SOURCES.txt): 43.4.A, B.1, B.6-9, D, E, L, M, O, P, Q; 43.6.A.2; 43.14 whole; definitions 56, 86. Nothing contradicts the row. Regulation 43 sets no pumping interval; 8.2's schedule is the county's under 43.14.C. Added: 43.14.A (owner responsible unless contractually assigned; coexists with C.R.S. 38-12-506 limits), 43.14.D.4.b(3) (disinfection systems on the higher-level schedule), 43.14.D.5 (service contract, copy within 30 days), 43.4.O.2.a and O.4 with C.R.S. 25-10-112(3), (4) (read whole 2026-12-02, crs2026-title-25.txt), 43.6.A.2.j (ADU sizing), 43.4.P (cease and desist), 43.4.Q.1(g). Not added: 43.14.B service label (passive, no one named), 43.4.O.5 waste types, 43.4.L.7-11 transfer details (section 10 line kept).

**B7, citations-local-CO.csv (new line).**
```
edu-septic-permit-maintenance-boulder-county,LANDLORD_EDUCATION,08013,"5 CCR 1002-43 (Regulation 43) §§ 43.4.B, D, L, M, O, P, Q; 43.6.A.2; 43.14 (effective June 15, 2025)",READ,NEEDS_REVIEW,2025-06-15,2026-12-02,,"Read 2026-12-02 (official CCR PDF, ~/local-corpus-build/CO/_state/ccr-2026-12-02/). Owner responsible for maintenance unless contractually assigned (43.14.A); local board schedules maintenance (43.14.C); service contract and copy within 30 days (43.14.D.5); higher-level and disinfection schedule (43.14.D.4.b); no dwelling without adequate sewage facilities, one unit per system unless permitted (43.4.O); cease and desist after 48-hour notice hearing (43.4.P); penalties (43.4.Q)."
```
Also add `C.R.S. 25-10-112(3), (4)` to the existing `C.R.S. 25-10-113` citation line, or give it a line of its own.

Rows edited after this read go to the row's next independent-check round. Round 3 is already pending per its notes.

---

## 2. `edu-backflow-testing-frederick`

**What the row waits on.** Its notes say: "Colorado Primary Drinking Water Regulations (5 CCR 1002-11, cross-connection rules) not in the corpus; not read; the row says 'as the town or the state directs' (13-4-402) without stating them."

**Where the rule is.** The rule is section 11.39, Backflow Prevention and Cross-Connection Control Rule, read whole: 11.39(1) to (7). Also read were the definitions in 11.3(19) "Cross connection", (21) "Customer" and (82) "Supplier", and the recordkeeping in 11.36(4)(k). The older Statement of Basis text about "11.37" is history; the current rule is 11.39.

### Sections read

**Whom it binds**
- 11.39(1)(a): "All public water systems must comply with the requirements specified in this rule."
- 11.3(82): "'SUPPLIER OF WATER' or 'SUPPLIER' means any person who owns or operates a public water system."
- Every duty in 11.39 is on the supplier (the town), not the customer or owner. The rule reaches customers only through the supplier's own program and code. 11.39(2)(a)(iv) requires the supplier's written program to include its "legal authority to install, maintain, test, and inspect backflow prevention assemblies and/or backflow prevention methods and/or require customers to install, maintain, test, and inspect" them. Frederick's 13-4-400 to 13-4-411 is that authority. So "as the town or the state directs" (13-4-402) gets no direct customer duty from the state rule.

**Definitions**
- 11.3(19): "'CROSS CONNECTION' means any connection that could allow any water, fluid, or gas such that the water quality could present an unacceptable health and/or safety risk to the public, to flow from any pipe, plumbing fixture, or a customer's water system into a public water system's distribution system ... through backflow."
- The state definition is narrower than Frederick's 13-4-400(a), which also reaches cross-connections with "the user's drinking water system". The town code is stricter and stands; the state rule only adds.

**Who may test**
- 11.39(1)(f): "'CERTIFIED CROSS-CONNECTION CONTROL TECHNICIAN' means a person who possesses a valid Backflow Prevention Assembly Tester certification from one of the following approved organizations: American Society of Sanitary Engineering (ASSE) or the American Backflow Prevention Association (ABPA). If a certification has expired, the certification is invalid."
- The row lets "the device manufacturer's representative" test (from 13-4-407). The state rule requires the town to make sure assemblies are tested by such a technician (11.39(3)(c)(i)(C), (3)(d)). In practice the tester must hold that certification, which is worth saying (C1).

**Testing frequency**
- 11.39(3)(c)(i)(C): "The supplier must ensure that all installed backflow prevention assemblies used to control cross-connections are tested by a Certified Cross-Connection Control Technician upon installation."
- 11.39(3)(d): "The supplier must ensure that backflow prevention assemblies used to control cross-connections are tested annually by a Certified Cross-Connection Control Technician and maintained." Methods (non-testable devices, air gaps) are to be "inspected annually by the supplier or a Certified Cross-Connection Control Technician and maintained". The supplier must reach a yearly compliance ratio of at least 0.90.
- 11.39(3)(d)(ii): "The supplier must ensure that no backflow prevention assembly is present for more than two consecutive calendar years without being tested, service being suspended to the customer, or the cross-connection being removed." Frederick's yearly test (13-4-407, 408) is stricter; this is the state backstop.

**Failed tests and uncontrolled cross-connections**
- 11.39(3)(d)(i): "No later than 120 days after the supplier is notified of a failed test ... the supplier must ensure that the backflow prevention assembly that produced the failed test is repaired or replaced and tested, service is suspended to the customer, or the cross-connection is removed."
- 11.39(3)(c)(i): when a cross-connection is uncontrolled and no backflow event has occurred, within 120 days the supplier must "install and maintain or require the customer to install and maintain a backflow prevention assembly or backflow prevention method ..., suspend service to the customer, or remove the cross-connection".
- 11.39(3)(b): "The supplier is prohibited from installing or permitting any uncontrolled cross-connection to the distribution system."
- 11.39(3)(e): "The supplier must control or remove any uncontrolled cross-connection ... no later than 10 days after being ordered in writing by the Department." This matches the row's C.R.S. 25-1-114(1)(h) ten-day sentence.
- Frederick's 13-4-400(b) requires shutoff when the town finds an unprotected cross-connection or an untested or ill-kept assembly. That is stricter than the state's 120 days and stands.

**Surveys (who gets inspected)**
- 11.39(1)(h): "'SINGLE-FAMILY-RESIDENTIAL' means: (i) A single living unit that is supplied by its own separate service line; or (ii) Multiple living units where each individual living unit is supplied by a separate service line; or (iii) Two separate single living units supplied by a common service line."
- 11.39(2)(c): "The supplier must survey all non-single-family-residential connections to the public water system to determine if the connection is a cross-connection unless the supplier controls that connection with the most protective backflow prevention assembly or backflow prevention method."
- 11.39(2)(c)(ii): for a single-family-residential connection the supplier acts if it "becomes aware" of a cross-connection.
- So a building of three or more units on one service line, or a commercial connection, is surveyed. 11.39(2)(a)(ii) requires the supplier's "legal authority to perform a survey of a customer's property".

**Records**
- 11.36(4)(k)(i): "The supplier must maintain all backflow prevention assembly and backflow prevention method testing, inspection, and maintenance records" for at least three years (community systems).
- This is the town's record, not the user's. The user's record duty stays with 13-4-402 and 13-4-407.

**Violations**
- 11.39(6) and (7) are supplier violations, with Tier 2 or Tier 3 public notice to customers (11.33). There is no penalty on the customer or owner in the regulation.

### Contradictions

None. The row's yearly test, certified tester, repair duty, records and shutoff are all town-code duties. The state rule requires the town to have them and enforce them. The one gap is the tester's certification: the row's "device manufacturer's representative" should be read with the state requirement that whoever tests holds a current ASSE or ABPA tester certification.

### Proposed changes

**C1, first paragraph (bodyText).**
Old:
> They must be done by the device manufacturer's representative, by certified town staff, or by a certified tester the public works director approves.

New:
> They must be done by the device manufacturer's representative, by certified town staff, or by a certified tester the public works director approves. State drinking water rules require the town to make sure every test is done by a tester holding a current backflow prevention assembly tester certification from ASSE or ABPA (Colorado Primary Drinking Water Regulations, 5 CCR 1002-11, sections 11.39(1)(f) and 11.39(3)(d)), so ask for the tester's certification.

**C2, new paragraph after the "Cross-connections" paragraph (bodyText).** Insert:
> The state's drinking water rules put the town, as the water supplier, in charge of backflow control and require it to enforce these duties. It must see that each assembly protecting its water system is tested when installed and every year after that. After a failed test it has 120 days to see that the assembly is repaired or replaced and retested, or else to suspend water service or have the cross-connection removed. No assembly may go more than two calendar years in a row untested (sections 11.39(3)(c) and (d)). The town must also survey for cross-connections every connection other than a single-family-residential one, unless the connection is already protected by the most protective assembly or method. A connection serving three or more units through one service line, or a business, is not single-family-residential (sections 11.39(1)(h) and 11.39(2)(c)). The town code is stricter than these state rules: it calls for the yearly test, and for shutoff when the town finds an unprotected cross-connection or an assembly that hasn't been installed, tested or maintained.

**C3, notes.**
Old:
> Colorado Primary Drinking Water Regulations (5 CCR 1002-11, cross-connection rules) not in the corpus; not read; the row says 'as the town or the state directs' (13-4-402) without stating them.

New:
> Colorado Primary Drinking Water Regulations (5 CCR 1002-11) read 2026-12-02 from the official CCR PDF (current version effective 09/30/2026; ~/local-corpus-build/CO/_state/ccr-2026-12-02/, SHA-256 in SOURCES.txt): 11.39 whole (Backflow Prevention and Cross-Connection Control Rule), 11.3(19), (21), (82), 11.36(4)(k). 11.39 binds only suppliers (11.39(1)(a), 11.3(82)); customers are reached through the supplier's legal authority (11.39(2)(a)(iv)), here F.M.C. 13-4-400 to 411, so 13-4-402's 'as the state directs' adds no direct customer duty. Added: certified tester = ASSE or ABPA tester certification (11.39(1)(f), (3)(d)); test on installation and yearly, 120 days after a failed test, two-calendar-year backstop (11.39(3)(c)(i)(C), (3)(d)(i), (ii)); survey of non-single-family-residential connections, definition of single-family-residential (11.39(1)(h), (2)(c)). 11.39(3)(e) (10 days after a written Department order) matches C.R.S. 25-1-114(1)(h). State cross-connection definition (11.3(19), flow into the public system) is narrower than 13-4-400(a); the town code is stricter and stands. Nothing contradicts the row. Supplier records (11.36(4)(k), 3 years) and supplier violations and public notice (11.39(6), (7), 11.33) not stated in the row.

**C4, citations-local-CO.csv (new line).**
```
edu-backflow-testing-frederick,LANDLORD_EDUCATION,0828360,"5 CCR 1002-11 (Colorado Primary Drinking Water Regulations) §§ 11.3(19), 11.39(1)(f), (h), 11.39(2), 11.39(3) (effective Sept. 30, 2026)",READ,NEEDS_REVIEW,2026-09-30,2026-12-02,,"Read 2026-12-02 (official CCR PDF, ~/local-corpus-build/CO/_state/ccr-2026-12-02/); 11.39 whole. Supplier-only duties; certified technician = ASSE or ABPA tester certification (1)(f); test on installation and yearly (3)(c)(i)(C), (3)(d); 120 days after failed test (3)(d)(i); two-year backstop (3)(d)(ii); survey of non-single-family-residential connections (2)(c); 10 days after Department order (3)(e)."
```

Rows edited after this read go to the row's next independent-check round. The row has had round 1, and round 2 has not been run.

---

## Notes for the sync

- Both rows are `is_active` FALSE and NEEDS_REVIEW. This read removes the "Regulation 43 not read" and "5 CCR 1002-11 not read" waits. Nothing else in either row's notes depends on these regulations.
- Watch: Regulation 11 changes often (versions effective 01/2023, 10/2023, 01/2024, 10/2025 and 09/2026 are listed). Regulation 43's last change took effect 06/15/2025. Boulder 2.7 names that date, so a new Regulation 43 version would not reach the county text until the county re-adopts it.
