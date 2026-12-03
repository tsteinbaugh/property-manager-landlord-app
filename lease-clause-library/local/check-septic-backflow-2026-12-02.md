# Independent check, 2026-12-02: septic (round 3, the last) and backflow (round 2)

Checker: Claude Code, a fresh agent that drafted neither row. Read only. The only file written is this report. No web fetches.

Rows: `edu-septic-permit-maintenance-boulder-county` (08013) and `edu-backflow-testing-frederick` (0828360), in `local-clauses-CO.csv` as of HEAD f2e5c5f.

**Sources read** (under `~/local-corpus-build/CO/`):
- Regulation 43 (`_state/ccr-2026-12-02/5CCR1002-43_eff2025-06-15.txt`): 43.4.O whole, 43.4.P whole, 43.4.Q.1 to Q.3, and 43.14.A to D.6 (operative text only).
- Regulation 11 (`5CCR1002-11_eff2026-09-30.txt`): 11.39(1) to 11.39(3) whole.
- C.R.S. 25-10-112 whole and 25-10-113(1) to (3). C.R.S. 25-1-114(1)(h) and (4). C.R.S. 38-12-505(1)(b)(IV).
- Boulder County OWTS Regulations (`boulder-county/pdf/owts-regulations-2026.txt`): 2.7, 6.1(C)(3) to (7), 6.2, 8.1, 8.2 whole, 8.3, 9.1 to 9.4, 10.1.
- Frederick Municipal Code (`frederick/code/frederick-fixed.txt`): 13-4-400 to 13-4-411 whole.
- Parent and related state rows: `edu-habitability-operational-duties-co`, `edu-maintenance-duty-shift-co`, `landlord-maintenance`.

Severity: **SERIOUS** means the error changes a duty, deadline, penalty or territory, or drops an exception. **MINOR** covers everything else.

---

## 1. edu-septic-permit-maintenance-boulder-county: clean of serious errors; 4 minor

The new sentences check against the source:
- **43.4.O.2.a**, read with C.R.S. 25-10-112(4): the source says "construct or maintain". The row's "keep" is a fair rendering of "maintain". The sentence "Failed systems are not adequate facilities" comes from 43.4.O.2.a, and the row cites that section.
- **43.4.O.4**, read with C.R.S. 25-10-112(3): the multiple-connection rule is stated correctly. The source also names commercial, business, institutional and industrial units. The row narrows this to dwelling units, which is harmless for a residential landlord.
- **43.4.Q.1.g**: the willful-failure sentence is right, and it fits OWTS 8.2(H) ("upon request").
- **43.14.D.5(b) and (c)**, with OWTS 9.3(B): the service contract and the 30-day copy are right. D.5 sits within 43.14.D, so it reaches only maintenance-permit systems, as the row says.
- **43.14.A**: quoted fairly. "A public body" stands in for "a public, quasi-public, or political subdivision".

The "Sanitary sewage and extra units" bullet is accurate. No state row is contradicted.

**1a. MINOR (dropped qualifier; carried from the earlier round 3, 2a, still not applied).** OWTS 9.2(C)(2) reads "BCPH or Division requirements", and Regulation 43, 43.14.D.4.b(2), reads "Local public health agency or Division requirements". The state's Division can also require more frequent inspection.
- Old: `unless the manufacturer, the design or the health department calls for more often (section 9; Regulation 43, section 43.14.D.4).`
- New: `unless the manufacturer, the design, the county health department or the state's Water Quality Control Division calls for more often (section 9; Regulation 43, section 43.14.D.4).`

**1b. MINOR (could mislead on who stays liable).** The last paragraph's 43.14.A sentence is accurate. Read alone, though, it suggests that assigning maintenance to a tenant by contract moves the county duties as well. The county regulations, which adopt 43.14.A at 8.1, still name the Property Owner for several things: keeping the operating permit valid and providing records (6.1(C)(4)), the penalty for using a system without a permit (6.2(A) and (B)), the maintenance record (8.2(H)), the maintenance-permit duties (9.3(B)) and their penalty (9.4). The row doesn't contradict this, but it is a condition worth keeping beside the assignment rule. Add after the 43.14.A sentence:
- New: `Even so, the county's regulations still put the operating permit, the maintenance records, the maintenance permit and their penalties on the property owner (sections 6.1(C)(4), 6.2, 8.2(H) and 9.4), so a contract with your tenant doesn't move those.`

**1c. MINOR (alternative dropped).** Under 43.4.P.1 the order requires the owner or occupant to "bring the system into compliance or eliminate the health hazard within thirty days". The same section lets the owner petition the district court for review "not later than ten days after the order is issued". The row drops the hazard alternative and the 10-day review window.
- Old: `the county may order that a system that isn't working in compliance, is a hazard to public health or hasn't been repaired in time be brought into compliance within 30 days or no longer be used (Regulation 43, section 43.4.P).`
- New: `the county may order that a system that isn't working in compliance, is a hazard to public health or hasn't been repaired in time be brought into compliance, or the hazard eliminated, within 30 days, or no longer be used. The order can be reviewed in the county's district court on a petition filed within 10 days after it is issued (Regulation 43, section 43.4.P).`

**1d. MINOR (pinpoint).** The willful-failure act is 43.4.Q.1.g, and the notes say so.
- Old: `(Regulation 43, section 43.4.Q.1)`
- New: `(Regulation 43, section 43.4.Q.1.g)`

Every other sentence was checked in earlier rounds and still matches the sections re-read above (6.1(C), 6.2, 8.2, 9.1 to 9.4, 10.1). This is the last round (rule 80), so any of 1a to 1c that is applied should be read against its section at sync and listed in the log's §13.

## 2. edu-backflow-testing-frederick: clean of serious errors; 4 minor

The tester sentence in the first paragraph is right. 11.39(1)(f) requires ASSE or ABPA certification and treats an expired certification as invalid, and (2)(a)(vi), (3)(c)(i)(C) and (3)(d) make the supplier ensure tests are done by a certified tester. 13-4-407's tester list doesn't conflict with this. The rest of the row still matches 13-4-400 to 13-4-411, 25-1-114(1)(h) and (4), and 38-12-505(1)(b)(IV). The findings below are all in the new state-rules paragraph.

**2a. MINOR (wider than the source).** 11.39 tells the supplier to ensure assemblies are tested and maintained, and to hold legal authority to require customers to do this (11.39(2)(a)(iv), (3)(d)). It doesn't require the town to enforce "these duties", meaning the town code's own duties such as advance notice and records.
- Old: `The state's drinking water rules put the town, as the water supplier, in charge of backflow control and require it to enforce these duties.`
- New: `The state's drinking water rules put the town, as the water supplier, in charge of backflow control: it must have the authority to require customers to install, test and maintain assemblies, and must see that they do (section 11.39(2)(a)(iv)).`

**2b. MINOR (alternative schedule misdescribed).** Under 11.39(3)(d)(i), the alternative schedule must be justified in the supplier's written program. Department approval is needed only for situations that Policy DW-007 doesn't cover ((d)(i)(A)(I)). The schedule also isn't necessarily longer.
- Old: `After a failed test it has 120 days, or a longer schedule the state approves, to see that`
- New: `After a failed test it has 120 days, or another schedule justified in its written program (approved by the state where the state's backflow policy doesn't cover the situation), to see that`

**2c. MINOR (dropped alternatives).** Under 11.39(3)(d)(ii), the supplier must ensure that no assembly is present for more than two consecutive calendar years "without being tested, service being suspended to the customer, or the cross-connection being removed".
- Old: `No assembly may go more than two calendar years in a row untested (sections 11.39(3)(c) and (d)).`
- New: `No assembly may go more than two calendar years in a row without a test unless service is suspended or the cross-connection removed (sections 11.39(3)(c) and (d)).`

**2d. MINOR (an inference the definition doesn't state).** 11.39(1)(h) defines single-family-residential only by living units and service lines: one unit on its own line, several units each on their own line, or two units on a common line. It doesn't mention businesses. A business-only connection falls outside the definition by inference, so the wording should say why.
- Old: `A connection serving three or more units through one service line, or a business, is not single-family-residential (sections 11.39(1)(h) and 11.39(2)(c)).`
- New: `A connection serving three or more living units through one service line is not single-family-residential, and since the definition covers only living units, neither is one serving only a business (sections 11.39(1)(h) and 11.39(2)(c)).`

**Optional, not an error.** "The town code is stricter than these state rules: it calls for the yearly test" can read as if the state rule has no yearly test, but 11.39(3)(d) has one, subject to a 0.90 compliance ratio and the two-year backstop. If wanted, change it to: `The town code is stricter than these state rules: it puts the yearly test on every device, and calls for shutoff when...`. The comparison is otherwise right: 13-4-400(b) says "shall discontinue", with no 120-day window.

---

## Summary

| Row | Round | Result |
|---|---|---|
| edu-septic-permit-maintenance-boulder-county | 3 (last) | No serious errors. 4 minor: the Division in the inspection-frequency sentence; county owner duties survive a 43.14.A assignment; the 43.4.P hazard alternative and 10-day court review; the Q.1.g pinpoint |
| edu-backflow-testing-frederick | 2 | No serious errors. 4 minor: "enforce these duties" is too wide; the alternative-schedule approval; the two-year rule's alternatives; "or a business" is an inference. One optional wording note |
