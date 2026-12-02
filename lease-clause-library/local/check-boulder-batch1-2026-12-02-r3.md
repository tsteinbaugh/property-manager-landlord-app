# Boulder batch 1, independent check round 3 (2026-12-02)

SOP rule 80, round 3 of 3 (the last). Checker wrote none of the rows and did no earlier round. Scope: the batch 1 rows edited after round 2, as listed in `lease-clause-decision-log-local-CO.md`, "Fixes: Boulder batch 1 round 2, batch 2 round 1, spot-check, deposit-interest relation (2026-12-02)", Part 1 and "Rows edited, for the next round". Changed fields found by diffing each row across commit 8f16e2f (bodyText changed only in the five rows below; the other seven changed in notes only).

Sources read whole in `~/local-corpus-build/CO/boulder/code/`: 6-4-2, 6-4-3 (p2.txt); 6-5-4 (p2.txt); 8-2-5, 8-2-6 (p3.txt); 10-3-17 (p3.txt); 10-8-2(b)(16) 401.9, (21) 901.6, (22)-(25), (45), (46), (48) 903.8, (49) 907.6.6, (50) 1103.5, and the (b) item list (p3.txt); 11-1-45 (p3.txt). State (`_state/statutes/crs2026-title-25.txt`): C.R.S. 25-14-204(1), 25-14-205(1)(a). Parent rows in `lease-clauses.csv`: `smoking-policy`, `edu-smoke-drift-waiver-co`, `edu-fire-code-standard-co`, `snow-removal`, `landlord-maintenance`, `edu-pest-control-notice-co`, `edu-no-landlord-registration-rule-co`. Citations rows checked for each row.

**Result: no serious error; 2 minor (bodyText). Not a clean round; this is the last round, so the fixes are read against the code at sync (rule 80).**

## Per row

### edu-smoking-common-areas-entrances-boulder (bodyText, round 2 M1): minor (M1 below)
Round 2's fix matches 6-4-3(a)(1) ("This exception does not extend to a city-owned dwelling") and (a)(6) ("not to include any such home, residence, or vehicle being used for child care or day care"); the dwelling exception has no child-care limit, and 6-4-2's "dwelling" definition supports reading a rented home as one. The private-ban sentence is now only in the 6-4-3(c) paragraph, as it should be. The problem is the new doubt sentence: it says whether smoking is barred in a rented home used for child care "is for the courts", but state law settles it. C.R.S. 25-14-204(1) bars smoking "in any indoor area" except as 25-14-205 provides, and 25-14-205(1)(a) exempts private homes and residences "except that this part 2 shall apply if any such home, residence, or vehicle is being used for child care or day care". The row's last paragraph points to Colorado's rules only "on smoking in shared areas", so the reader isn't told. The cautious course the row gives is the same as the state rule, which is why this is minor.

### edu-fire-systems-sprinklers-boulder (bodyText, round 2 M2; citation, M6): OK
"Three of the changes reach an existing rental's fire systems" fits the three bullets: (21) 901.6, (48) 903.8 and (16) 401.9. The other fire-system items reach new buildings, new systems or a change of occupancy ((22)-(25), (46) "every new automatic sprinkler system", (50) 1103.5 change of occupancy) or are installation and monitoring standards ((45), (49)); not a finding. The 11-1-45 sentence matches 11-1-45(a) (unpaid charges or failure to comply with the chapter or the utility's regulations, and only after an opportunity for a hearing). Citation row for 11-1-45 exists (citations line 144) with a correct note.

### edu-rats-pests-boulder (bodyText, round 2 M3): OK
The two sentences now stand apart and each matches: 6-5-4(f) (notice of the duty to correct before any (e) step) and 6-5-4(e)(4) (summary abatement "without prior notice" in a public health emergency). The word "instead" resolves the code's own tension between (e)(4) and (f) in the direction that tells the landlord to expect no notice in an emergency, which is the cautious reading; not a finding. Notes match ("each in its own sentence").

### edu-sidewalks-snow-boulder (bodyText, round 2 M4): minor (M2 below)
The split matches 8-2-5(a) (a standing duty to fence or fill holes below the grade of the adjacent right-of-way) and (b), (c) (notice, 30 days, the city does the work and charges the owner). One wording slip: 8-2-5(b) says "The manager may extend the time limit if weather would impede the work". The row's "(longer if weather would prevent it)" makes the extension automatic and narrows "impede" to "prevent". The same slip is in the unedited 8-2-6 sentence of this row (8-2-6(c) has the identical "may extend ... if weather would impede the work"); fixing both keeps the row consistent.

### edu-rental-license-boulder (bodyText, spot-check sentence): OK
"Violating a court order issued on conviction is punishable by up to $4,000 per violation, up to 90 days in jail, or both (section 10-3-17(a))" matches 10-3-17(a) ("Violation of any order of the court issued under this section ... a fine of not more than $4,000 per violation, or incarceration for not more than ninety days in jail, or both"). Covered by the existing chapter 10-3 citation row (§§ 10-3-10 to 10-3-17).

### The seven notes-only rows: OK
`edu-rental-license-fees-tax-boulder`, `edu-trash-hauling-contract-boulder`, `edu-recycling-compost-tenants-boulder`, `edu-water-sewer-owner-liable-boulder`, `edu-floodplain-sign-warning-boulder`, `edu-weeds-brush-trees-boulder`, `edu-pesticide-notice-boulder`: each records rounds 1 and 2; no "no independent check yet" left. The water row's "MESH ISSUE" label is replaced as round 2 proposed. The water row's citation now lists 11-1-45 (citations line 141). bodyText unchanged since round 2.

All twelve rows: relation ADDS, parent rows as before, jurisdiction 0807850, `last_checked` 2026-12-02, NEEDS_REVIEW. No title names a jurisdiction or says "(Optional)"; no research or team notes in any bodyText.

## Findings and exact fixes

**M1 (minor), edu-smoking-common-areas-entrances-boulder, bodyText.** The open question is settled by state law (C.R.S. 25-14-204(1), 25-14-205(1)(a)).
- Old: `The dwelling exception has no such limit, so whether smoking is barred in a rented home used for child care is for the courts. The cautious course is to treat it as barred.`
- New: `The dwelling exception has no such limit, so whether the city's rule bars smoking in a rented home used for child care is for the courts. Colorado's Clean Indoor Air Act does bar smoking inside a private home or residence while it is being used for child care or day care (C.R.S. 25-14-204(1), 25-14-205(1)(a)).`
- Citations: add a row for this clause: `C.R.S. §§ 25-14-204(1), 25-14-205(1)(a) (Colorado Clean Indoor Air Act)`, READ, NEEDS_REVIEW, last_checked 2026-12-02, note "Read 2026-12-02 (state corpus, crs2026-title-25.txt). Smoking barred in any indoor area; the private home and residence exception doesn't apply while the home is used for child care or day care."
- Notes: record the change ("round 3 M1: the child-care doubt narrowed to the city rule; state law bars it").

**M2 (minor), edu-sidewalks-snow-boulder, bodyText.** The weather extension is the city's discretion, and the ground is "impede" (8-2-5(b); 8-2-6(c)).
- Old: `If the city finds one, it may give the owner 30 days after its notice to do the work (longer if weather would prevent it), then do it and charge the owner (section 8-2-5).`
- New: `If the city finds one, it may give the owner 30 days after its notice to do the work (the city may allow longer if weather would impede it), then do it and charge the owner (section 8-2-5).`
- Old: `start within 30 days and finish within 60 days after the notice, longer if weather would prevent the work.`
- New: `start within 30 days and finish within 60 days after the notice (the city may allow longer if weather would impede the work).`

## Not findings
- Fire systems: "three of the changes" (see the row above).
- Rats: "instead" across 6-5-4(e)(4) and (f) (see the row above).
- Smoking parent: `edu-smoke-drift-waiver-co` says "Private homes and private residences are outside the Act" without the child-care exception. That is the state row's wording, outside this check; a targeted state-row fix may be worth proposing separately (add "except while used for child care or day care", C.R.S. 25-14-205(1)(a)).
