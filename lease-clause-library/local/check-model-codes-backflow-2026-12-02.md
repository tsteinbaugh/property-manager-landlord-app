# Independent check: six landlord-education rows (model codes and backflow), 2026-12-02

Rows: `edu-valet-trash-boulder` and `edu-smoke-co-alarms-boulder` (round 2); `edu-required-disclosures-boulder`, `edu-indoor-heat-boulder`, `edu-fire-systems-sprinklers-boulder` and `edu-backflow-testing-frederick` (round 3, the last).

**Result: 0 serious, 17 minor.** No row contradicts its parent state row. No row states a base model-code section that Boulder deleted or changed: every IPMC or IFC section the rows rely on is shown as "No changes" in B.R.C. 10-2-2 or kept by 10-8-2.

## Sources read

- IPMC 2024 transcripts (`~/local-corpus-build/CO/_model-codes-2026-12-02/chrome/ipmc2024-ch4-401-404.txt`, `-ch6-601-602.txt`, `-ch7-701-705.txt`) and IFC 2024 transcripts (`ifc2024-ch3-304-308.txt`, `ifc2024-ch9-901-6.txt`, `ifc2024-appendix-o.txt`). Bracketed parts are summaries and were treated that way.
- B.R.C. 10-2-2 whole as printed in `boulder/code/s10-2-2.txt`. Sections 101.3, 102.2, 107.1, 404, 602, 704 and 705 were read closely.
- B.R.C. 10-8-2 (`p3.txt`): (a), (b)(4) (105.5), 113.1 as reenacted, (11), (12), (16), (21), (22) to (25), (48), (49), (50), (59) and (60). Also 11-1-45 (`p3.txt`) and 5-2-4 (`p2.txt`).
- B.R.C. 12-2-1 to 12-2-4, 12-2-8 and 12-2-9(a) (`p2.txt`).
- 5 CCR 1002-11 section 11.39(1) to (3), operative text only.
- Frederick Municipal Code 13-4-400 to 13-4-411, 1-71, 1-72 and 10-7 (`frederick-fixed.txt`), and Land Use Code 16-4-80(G)(1)(a) (`luc.txt`).
- Parent rows in `lease-clauses.csv`: `edu-alarm-duties-co`, `edu-heating-duty-co`, `edu-required-disclosures-co`, `edu-fire-code-standard-co` and `edu-no-fire-sprinkler-duty-co`.
- Not re-read, because they weren't among the sources given: the C.R.S. sentences in the backflow row (25-1-114, 25-8-107, 12-155-126, 38-12-505), and B.R.C. 10-2.5-5 and 10-2.5-6 and the chapter 5 and 6 sections listed in the disclosures row.

---

## edu-smoke-co-alarms-boulder (round 2): 5 minor

Checked and correct: 704.8, 704.9 and 704.10 as amended; 704.1 to 704.7 and 705.1 to 705.2 marked "No Changes"; the 704.6.1 exceptions, the 704.6.1.4 bathroom rule and 704.7 and 704.7.1 replacement; 705.3 and 705.4(2) to (6); 705.2; 107.1(a) and (b); and 5-2-4(a) and (e). The mesh sentence with `edu-alarm-duties-co` is correct: the parent says a municipality may impose stricter installation and maintenance rules.

**S1 (minor): the placement list is the R-2, R-3, R-4 and I-1 list.** IPMC 704.6.1.2 covers "Groups R-2, R-3, R-4 and I-1". R-1 has its own section, 704.6.1.1, which wasn't transcribed.
- Old: `Smoke alarms go on the ceiling or wall outside each separate sleeping area near the bedrooms,`
- New: `In R-2, R-3 and R-4 buildings, smoke alarms go on the ceiling or wall outside each separate sleeping area near the bedrooms,`

**S2 (minor; rests on a bracketed summary): the 6-foot cooking-appliance exception.** The transcript gives 704.6.1.3's exception only as a bracketed summary: "[Exception: 6 feet where necessary to comply with 704.6.1.1 or 704.6.1.2.]". The row's "(6 feet where that's needed to place a required alarm)" matches that summary, but the sentence rests on it. No wording change is proposed. Re-read the exception's text before the row is VERIFIED. The 704.6.1.2 split-level proviso is also only a summary; the row doesn't state it.

**S3 (minor; rests on bracketed summaries and drops a condition): the further interconnection and power exceptions.** The row says "the code lists further exceptions for work that doesn't open walls or ceilings (704.6.2, 704.6.3)". Two problems:
- The source is the bracketed summary "[existing areas, no removal of finishes exposing structure, unless attic, crawl space or basement access available]". The row drops the "unless ... access available" condition.
- 704.6.3 exception 2, "[not served from a commercial power source]", isn't about work at all.

The fix:
- Old: `and the code lists further exceptions for work that doesn't open walls or ceilings (704.6.2, 704.6.3).`
- New: `and the code lists further exceptions, among them alterations that don't remove wall or ceiling finishes where there's no attic, crawl space or basement access, and alarms in buildings without commercial power (704.6.2, 704.6.3).`

Re-read both exceptions verbatim before the row is VERIFIED. A related point needs no change. The row uses one trigger, "no alterations, repairs or construction", for both exceptions. That is exception 1 of 704.6.2. Exception 1 of 704.6.3 is narrower in wording ("existing buildings where construction is not taking place"), so for the power rule the row is the more cautious of the two.

**S4 (minor): 705.4(1) dropped "connected to an electrical panel" and the fire-code cross-reference.**
- Old: `- Within 15 feet of the entrance to each sleeping area, wired to power, plugged into an outlet without a switch, or, if battery-operated, mounted on the wall or ceiling as the manufacturer directs.`
- New: `- Within 15 feet of the entrance to each sleeping area, wired to power, connected to an electrical panel, plugged into an outlet without a switch, or, if battery-operated, mounted on the wall or ceiling as the manufacturer directs, and as the city's fire code section 915 requires.`

**S5 (minor): 705.5(1) dropped "supplied with battery backup".** Boulder's 705.5(1) reads "shall be checked for good operating condition once each year and supplied with battery backup." The smoke alarm text in 704.8(1) says "if supplied with". So for carbon monoxide, the city's text reads as requiring a battery backup on hard-wired alarms. The parent state row's power options also pair wiring with a battery backup, so this adds no conflict.
- Old: `The owner or agent must also check hard-wired carbon monoxide alarms yearly and replace backup batteries as needed,`
- New: `The owner or agent must also check hard-wired carbon monoxide alarms yearly, which the city's text says are to have a battery backup, and replace the battery as needed,`

Optional, for the notes only: 705.1 (kept without changes) sends carbon monoxide installation to IFC 1103.9 (IRC R311 for IRC dwellings). Neither was read, and the body doesn't rely on 705.1. Record it in the notes as unread.

## edu-valet-trash-boulder (round 2): 1 minor

Checked and correct:
- 10-8-2(b)(4) (105.5.58), (b)(11) (304.1.1 reenacted) and (b)(12) (304.1.1.1 permit).
- (b)(60): O102.4.1, O102.6, O104.4, O104.5 and O104.6.
- Base O101.1 to O104.3 against the transcript (the scope is Group R-2), and 113.1(a) and (b) ($100, $300, $1,000; the cost plus 15 percent; revocation).
- 113.1(c) and 5-2-4.

The opening description "door-to-door collection ... from the corridors" rests on ICC user notes, which aren't code text. The row presents it as a plain description, and the notes say so. That is acceptable, so no change.

**V1 (minor): chapter 9 isn't only the sprinkler chapter.** O104.4 says "in accordance with Chapter 9". IFC chapter 9 is "Fire Protection and Life Safety Systems".
- Old: `- An automatic sprinkler system must be installed in accordance with the fire code's sprinkler chapter.`
- New: `- An automatic sprinkler system must be installed in accordance with chapter 9 of the fire code (fire protection and life safety systems).`

## edu-required-disclosures-boulder (round 3): 3 minor

Checked and correct:
- 12-2-4(a)(1)(A) to (I), (b), (c), (d) and (e); 12-2-8; and 12-2-9(a)(2).
- 404.4.1, 404.4.4, Table 404.5 and 404.5.1 against the transcript, and s10-2-2's "404.1—404.7 No changes."
- The 6-14-13(a)(6) and 6-16-13(a)(5) pinpoints and the stale 5-10-6 cite were not re-read here; they were settled in earlier rounds.

**D1 (minor; dropped allowance): combined living and dining rooms, 404.5.2.** The row gives the living and dining room minimums as separate rooms. 404.5.2 lets a combined room count if its total area equals the two required areas and it works as both. Leaving that out makes the limit look stricter than the code.
- Old: `and the dining room at least 80 square feet for three to five occupants (100 for six or more), and that living and dining space doesn't count as sleeping area;`
- New: `and the dining room at least 80 square feet for three to five occupants (100 for six or more), a combined living and dining room counting if its total area equals the two and it works as both; that living and dining space doesn't count as sleeping area;`
- Also add `404.5.2` to the pinpoint list: `(B.R.C. 1981 section 10-2-2, IPMC 404.4.1, 404.4.4, 404.5, 404.5.1, 404.5.2, 404.6)`.

**D2 (minor; rests only on a bracketed summary): the efficiency unit, 404.6.** The whole of 404.6 is a bracketed summary in the transcript: "[1 occupant 120 sq ft; 2 occupants 190; 3 occupants 260, exclusive of kitchen and bath areas; ... maximum three occupants.]". The row's "may house no more than three" rests on it, and it drops the per-occupant floor areas that decide whether one, two or three may live there. Re-read 404.6 verbatim. If the summary holds, use:
- Old: `and an efficiency unit built to the code's efficiency-unit rules may house no more than three`
- New: `and an efficiency unit built to the code's efficiency-unit rules may house no more than three, with a larger minimum floor area for each added occupant`

If 404.6 can't be re-read, drop the clause and keep the pinpoint out.

**D3 (minor; a city qualifier not stated): the 101.3 grandfather.** Boulder's amended 101.3 says existing structures that met the codes in force when they were built are deemed to comply unless the code official finds a danger and orders a correction. The heat row states this; this row states the 404 floor areas with no qualifier. Whether 101.3 reaches the occupancy-per-area limits (as opposed to room sizes) isn't settled by the text.
- Add after the parenthetical that ends `404.6).`: ` An existing building that met the codes in force when it was built is deemed to comply with the property maintenance code unless the code official finds a danger and orders a correction (section 101.3); how far that reaches the occupancy limits is for the courts.`

## edu-indoor-heat-boulder (round 3): 1 minor

Checked and correct:
- 602.2 "Deleted" and 602.3 as amended: active or passive systems, 68 degrees, no portable heaters, no exceptions stated.
- 602.5 "No changes" against the transcript (3 feet above the floor; 2 feet in from each exterior wall).
- 101.3 and 102.2 as amended; 107.1(a)(2), (a)(3), (a)(6) and (b)(1)(A), (B), (D) and (E); and 107.1(c) with 5-2-4.

The sentence on the state's minimum temperature is consistent with `edu-heating-duty-co` ("Colorado sets no minimum indoor temperature").

**H1 (minor; a jail limit not stated).** 5-2-4(a)(2) bars jail where culpability is only vicarious. The smoke-alarm and valet rows state this limit; this row doesn't.
- Old: `Violations can also be prosecuted, with a fine, and jail only for intentional, knowing or reckless conduct (sections 107.1(c) and 5-2-4).`
- New: `Violations can also be prosecuted, with a fine, and jail only for intentional, knowing or reckless conduct and never where liability is only vicarious (sections 107.1(c) and 5-2-4).`

A notes-only point: the notes still say "107.1(c) on not read by me; IPMC 2024 base text (602.1, 602.5) not in the corpus". Both are now read. Update the notes.

## edu-fire-systems-sprinklers-boulder (round 3): 3 minor

Checked and correct:
- (b)(21) against 901.6 as amended: the system, the agreed protection, the 11-1-45 exception (which covers unpaid charges or breaking the chapter or the utility's rules), the owner, manager or tenant duty, the maintenance defense and the $1,000 non-suspendable minimum.
- (b)(48), 903.8 (a), (c) and (e), with exceptions 1 to 3 and the 75-foot proviso; (b)(16), 401.9 (a) to (c); 113.1 as reenacted; and 5-2-4.
- 901.6, 901.6.3 and 901.6.3.1 against the transcript.
- No conflict with `edu-fire-code-standard-co` or `edu-no-fire-sprinkler-duty-co`. The latter already says local codes are where sprinkler duties come from.

**F1 (minor; wider than the source): the standards duty is for fire protection systems.** 901.6.1 says "Fire protection systems shall be inspected, tested and maintained in accordance with the referenced standards". The row folds "life safety systems" into that sentence.
- Old: `fire protection and life safety systems must be kept working at all times and repaired or replaced when defective, and inspected, tested and maintained to the national standards the code lists`
- New: `fire protection and life safety systems must be kept working at all times and repaired or replaced when defective, and fire protection systems inspected, tested and maintained to the national standards the code lists`

**F2 (minor; a city change not stated): the NFPA editions.** 10-8-2(b)(59) amends chapter 80. Wherever the fire code references an NFPA standard, the most current edition is adopted, effective January 1 after its release. The row names NFPA 25 and 72 without saying which edition applies.
- Old: `(for example NFPA 25 for sprinkler and other water-based systems and NFPA 72 for fire alarms).`
- New: `(for example NFPA 25 for sprinkler and other water-based systems and NFPA 72 for fire alarms), in each standard's most current edition from the January 1 after it's released (section 10-8-2(b)(59)).`

**F3 (minor; reads as exhaustive): "Three of the changes".** Two more amendments also reach existing buildings:
- (b)(50) reenacts 1103.5: an existing building whose occupancy or use changes in a fire area over 2,000 square feet must meet 903.1 and 903.2, with an exception for a change to a lower relative hazard.
- (b)(49) reenacts 907.6.6: fire alarm systems must be supervised by a listed or proprietary supervising station.

The fix:
- Old: `Three of the changes reach an existing rental's fire systems:`
- New: `Among the changes, three reach an existing rental's fire systems:`

Optionally add a fourth bullet: `- Change of use. An existing building whose occupancy or use changes in a fire area of more than 2,000 square feet must meet the sprinkler requirements for new buildings, unless the new use is a lower relative hazard and no other code requires sprinklers (section 10-8-2(b)(50), the fire code's section 1103.5).`

## edu-backflow-testing-frederick (round 3): 4 minor

Checked and correct:
- 13-4-400(a) and (b), 13-4-402, 13-4-404, 13-4-405, 13-4-407, 13-4-408 and 13-4-411.
- 1-71, 1-72(a) and (b), 10-7(b) and 10-7(e).
- 11.39(1)(f) and (h); (2)(a)(iv) and (2)(c); and (3)(c)(i) with its alternative schedule and DW-007 consultation, (3)(d), (3)(d)(i) and (3)(d)(ii). The 120-day period, the alternative schedule, the two-calendar-year cap and the single-family-residential reading of (1)(h) are all correct.
- No conflict with `landlord-maintenance`.

**B1 (minor; wider than the source): the certified-tester duty.** The row says the state rules make the town ensure that "every test" is done by an ASSE or ABPA certified tester. 11.39 places that duty on tests of assemblies "used to control cross-connections": at installation ((3)(c)(i)(C)) and yearly ((3)(d)). The pinpoint also leaves out the installation test.
- Old: `State drinking water rules require the town to make sure every test is done by a tester holding a current backflow prevention assembly tester certification from ASSE or ABPA (Colorado Primary Drinking Water Regulations, 5 CCR 1002-11, sections 11.39(1)(f) and 11.39(3)(d)), so ask for the tester's certification.`
- New: `State drinking water rules require the town to make sure each assembly used to control a cross-connection is tested, when installed and every year, by a tester holding a current backflow prevention assembly tester certification from ASSE or ABPA (Colorado Primary Drinking Water Regulations, 5 CCR 1002-11, sections 11.39(1)(f), 11.39(3)(c)(i)(C) and 11.39(3)(d)), so ask for the tester's certification.`

**B2 (minor; a general claim one source contradicts): "The town code is stricter than these state rules".** In one respect the town code is looser. 13-4-407 lets the manufacturer's representative or certified town staff test, with no ASSE or ABPA requirement. The row's two examples are right.
- Old: `The town code is stricter than these state rules: it puts`
- New: `In two ways the town code goes further than these state rules: it puts`

**B3 (minor; a state compliance standard not stated).** 11.39(3)(d) also sets a yearly compliance ratio of at least 0.90. A supplier is in compliance even if up to a tenth of its assemblies go untested in a year, subject to the two-year cap. The row's "must see that each assembly ... is tested ... every year" matches the rule's first sentence, so this is optional.
- Old: `It must see that each assembly protecting its water system is tested when installed and every year after that.`
- New: `It must see that each assembly protecting its water system is tested when installed and every year after that, and must reach at least 90 percent of them each year.`

**B4 (minor; pinpoint).** The backflow device rule is Land Use Code 16-4-80(G)(1)(a)(4), as the notes say. The body cites (G)(1)(a).
- Old: `(Land Use Code sections 16-4-80(B) and (G)(1)(a))`
- New: `(Land Use Code sections 16-4-80(B) and (G)(1)(a)(4))`

---

## Summary by row

| Row | Round | Serious | Minor | Verdict |
|---|---|---|---|---|
| edu-smoke-co-alarms-boulder | 2 | 0 | 5 (S2 and S3 rest on bracketed summaries) | Not clean; minor fixes and two verbatim re-reads |
| edu-valet-trash-boulder | 2 | 0 | 1 | Not clean; one wording fix |
| edu-required-disclosures-boulder | 3 | 0 | 3 (D2 rests only on a bracketed summary) | Not clean; minor fixes; re-read 404.6 or drop the clause |
| edu-indoor-heat-boulder | 3 | 0 | 1 (plus stale notes) | Not clean; one fix |
| edu-fire-systems-sprinklers-boulder | 3 | 0 | 3 | Not clean; minor fixes |
| edu-backflow-testing-frederick | 3 | 0 | 4 (B3 optional) | Not clean; minor fixes |

No row is clean as written. No serious findings. Every IPMC 404, 602.5, 704.6 to 704.7.1, 705.2, IFC 901.6, Appendix O and 11.39 sentence was checked against its source. The only problems are dropped conditions or allowances (S3, S4, S5, D1, D3, H1), claims a little wider than the source (F1, B1, B2), unstated city changes (F2, F3), one wording fix (V1) and one pinpoint (B4). Three findings rest on bracketed summaries rather than verbatim text (S2, S3, D2).
