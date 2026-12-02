# [Local law] Independent check, round 2: Frederick, Boulder and Weld pilot misses (2026-12-02)

Fresh reviewer. I read every cited section from the saved sources, not from the rows, the drafts or the round 1 file:
- Frederick (`frederick-fixed.txt`): 1-21 ("Owner", "Tenant and occupant"), 1-71 to 1-77, 6-14, 6-37-10 to 6-37-160 (with 6-37-80(f) and (g)), 7-120, 7-127, 7-141 to 7-149, 8-7, 8-22 to 8-30, 8-41, 8-42, 8-101, 8-102, 10-7 (whole: (a) to (e) with the (c) and (d) lists), 10-9, 10-246 to 10-248, 11-2, 11-44, 11-71 to 11-79, 11-101, 11-102, 13-3-302 to 13-3-305, 13-3-309 to 13-3-311, 13-3-320 to 13-3-323, 18-2-10, 18-2-20(f), 18-3-10, 18-3-20(i).
- Frederick LUC (`luc.txt`): Table 2-1 (boarding row), 16-2-30(F)(11), 16-4-20, 16-4-90(E) (whole, with (2)(c), (7)(a) and (8)), 16-4-130(A), 16-4-140 (whole), 16-6-180 (whole, with (C)(3) and (8)(k) and (l)), 16-11-20, 16-11-40, 16-11-90, 16-11-160, 16-11-170, 16-11-190, 16-13-30 (boarding and rooming houses).
- Boulder (`boulder/code/b.txt`): B.R.C. 5-2-4, 5-3-11(b) (its list names 5-4-13), 5-4-13 (whole).
- Weld (`weld-county/code/wc.txt`): W.C.C. 23-4-1100 (whole).
- State (`_state/statutes/`): C.R.S. 12-115-116, 12-155-118, 29-20-111, 31-15-401(1)(c) and (d), 35-7-203, 38-12-510(1).
- State parents in `lease-clauses.csv`: `parking-vehicle-rules`, `landlord-maintenance`, `snow-removal`, `heat-freeze-protection-co`, `edu-heating-duty-co`, `edu-no-single-family-zone-lease-limit-rule-co`, `edu-municipal-utility-lien-co`, `edu-no-recycling-notice-rule-co`, `edu-pest-control-notice-co`, `edu-governmental-fines-co`.

For the six edited rows I checked the text added 2026-12-02 (listed in `drafts/fbw-misses-2026-12-02.md`), each round 1 edit, and any older sentence whose meaning the addition changes.

## Round 1 edits

All eleven (M1 to M11) are applied as written, and each matches its section: 8-24(1) and (4) now split; 7-120(b) and (e) "next to or near"; the 16-11-160(A) statement of intent; the 16-11-190(B) duty to apply; 6-37-80(f)(1) for electrical permits; both parts of C.R.S. 29-20-111(3); `CONDITIONAL/CONSTRAINED` and the 16-4-130 citation row for the boarding row; 16-4-140(F)(2); the snow row's "snow duty" and plural penalty sentence, plus the title; the water row's plural penalty sentence; and 16-4-90(E)(8)'s "already standing".

## Results by row

| Row | Result |
|---|---|
| edu-junked-commercial-vehicles-frederick | Supported, except the off-road paragraph (R2-1). |
| edu-rodent-pests-frederick | Supported. No finding. |
| edu-solid-fuel-heat-frederick | Supported. One minor fix (R2-2). "The code doesn't say which applies" is a real open question (7-147 says "misdemeanor ... a fine as set forth in Section 1-72", and article VI is in neither 10-7(c) nor (d)). |
| edu-historic-landmark-upkeep-frederick | Supported. No finding. |
| edu-contractor-license-frederick | Supported. No finding. The "contractor" question is real (6-37-20(a) "undertakes for himself or herself ... for ... compensation", against (b)(2)'s limit to "the owner's residence"). |
| edu-boarding-rooming-house-frederick | Supported. No finding. The HOME Act question "for the courts" is real. |
| edu-outdoor-lighting-frederick | Supported. One minor fix (R2-3, rule_type). The applicability question is real. |
| edu-sidewalk-snow-frederick | Supported (11-71, 11-74 to 11-76; "paved" fits 11-2's "surfaced with cement, stone or other similar material"). Citation gap (R2-4). |
| edu-water-service-line-freeze-frederick | Supported. No finding. |
| edu-town-utility-lien-frederick | The 13-3-322 addition matches (a)(2)a to d, (b)(1), (c)(1) and (2). Citation gap (R2-4). |
| edu-dangerous-places-frederick | Supported. No finding. |
| edu-trash-containers-bears-boulder | The 5-4-13(c) addition matches word for word, with its defense and exception. No finding. |
| edu-homes-allowed-on-a-lot-weld | The 23-4-1100(B) to (D) addition matches. No finding. |

Parents: every parent_row exists and fits. No row contradicts its state parent. No row reaches a silence sentence in a way that needs a flag, and I agree with the no-flag calls. The two state cross-references are accurate: the snow clause's wording ("areas of the property Tenant uses for walking, parking and access ... not ... areas shared with other residents") and the towing-carrier sentence in `edu-governmental-fines-co`. Titles don't name the place. No bodyText or title has research words, row ids or rule numbers.

## Findings

### R2-1 (minor). edu-junked-commercial-vehicles-frederick: the off-road paragraph is wider than 10-248
**What's wrong:** two problems.
1. The definition leaves out only a vehicle that is "equipped with all required safety equipment **and** is licensed by the State". The row leaves out any vehicle "licensed by the state", so a licensed machine without the required safety equipment looks exempt, and the code doesn't exempt it.
2. "So your tenant needs your permission to ride one on the lot" ignores 10-248(c)(6). Farm use on land the rider owns or leases is exempt, so a tenant who leases the land doesn't need the owner's permission for farm use. (c)(7) also allows exceptions granted by the Town Manager. The row states (c)(1) as if it were the only exception.

**Source:** 10-248(a): "Recreational vehicle does not include any self-propelled wheeled or tracked vehicle that is equipped with all required safety equipment and is licensed by the State." (c): "This Section shall not apply to: (1) The operation of recreational vehicles on private property by the owner of such private property or a person having specific permission of the owner ... (6) The operation of a recreational vehicle for agricultural purposes on the private property owned or leased by the operator of the recreational vehicle or any person employed by such owner. (7) Any exception granted at the discretion of the Town Manager."

**Fix:**
Old: `Off-road vehicles. Riding a motorbike, dune buggy, go-cart, snowmobile, ATV or similar off-road vehicle that isn't licensed by the state on private property in the town is unlawful, except by the property's owner or someone with the owner's specific permission, and even then the riding may not create noise or dust pollution, erosion or fire hazards on the property or its neighbors (section 10-248). So your tenant needs your permission to ride one on the lot.`
New: `Off-road vehicles. Riding a motorbike, dune buggy, go-cart, snowmobile, ATV or similar off-road vehicle on private property in the town is unlawful unless the vehicle has all required safety equipment and is licensed by the state. The exceptions include riding by the property's owner or someone with the owner's specific permission, and even then the riding may not create noise or dust pollution, erosion or fire hazards on the property or its neighbors. Farm use on land the rider owns or leases, and exceptions the Town Manager grants, are also allowed (section 10-248). So, except for farm use, your tenant needs your permission to ride one on the lot.`

Notes to add: "10-248(a) exclusion needs both safety equipment and a state license; (c)(6) agricultural use on owned or leased land and (c)(7) Town Manager exceptions added (round 2, R2-1); (c)(2) to (5) (golf carts, emergencies, snow removal services, motorized wheelchairs) not stated."

### R2-2 (minor). edu-solid-fuel-heat-frederick: the unregistered-device ban also binds the person who burns
**What's wrong:** the row says that "the coal and high pollution rules bind whoever operates the device" and that "Registration is the owner's duty." But 7-149(d) makes it unlawful for anyone to "burn, use, operate or maintain" an unregistered device, so a tenant who burns in an unregistered fireplace breaks the rule too. The bullet above states 7-149(d) correctly, but the advice paragraph reads as if registration concerns only the owner.

**Source:** 7-149(a): "the owners of all existing solid fuel-burning devices shall register such devices"; (d): "After the registration period, it shall be unlawful to install, burn, use, operate or maintain any solid fuel-burning device which has not been registered with the Town."

**Fix:**
Old: `Your tenant will usually be the one who burns, and the coal and high pollution rules bind whoever operates the device, so give your tenant these rules in writing. Registration is the owner's duty.`
New: `Your tenant will usually be the one who burns, and the coal, high pollution and unregistered-device rules bind whoever operates the device, so give your tenant these rules in writing. Registering the device is the owner's duty.`

### R2-3 (minor). edu-outdoor-lighting-frederick: a bare CONDITIONAL rule_type
**What's wrong:** `generate.py`'s `tag()` derives no tag from a bare `CONDITIONAL`. Round 1 (M7) moved the boarding row to `CONDITIONAL/CONSTRAINED` for this reason. The lighting row is the same kind of rule: it limits which fixtures the landlord may put up, and only when one is installed or replaced. `CONDITIONAL/REQUIRED` would overstate a reach the row itself says isn't settled. (`edu-water-subbilling-frederick` and `edu-furnished-heat-frederick` are also bare `CONDITIONAL`; they are outside this check, so they are noted only.)

**Fix:** rule_type: old `CONDITIONAL`, new `CONDITIONAL/CONSTRAINED`. In the notes, old `CONDITIONAL: applies only when an outdoor fixture is installed or replaced` becomes new `CONDITIONAL/CONSTRAINED (round 2, R2-3, as the boarding row): applies only when an outdoor fixture is installed or replaced`.

### R2-4 (minor). Citation rows missing for sections the bodyText relies on
**What's wrong:** each of these sections is cited in a bodyText, but no citation row carries that clause_id. Some are listed only on LEAD rows with a blank clause_id (lines 38, 99 and 100 of `citations-local-CO.csv`).
- `edu-sidewalk-snow-frederick`: F.M.C. 11-76 (the known gap). It is on LEAD rows 38 and 99 only.
- `edu-town-utility-lien-frederick`: F.M.C. 13-3-320, 13-3-321, 13-200, 13-205, 13-300, 13-302 and 1-76 are on LEAD row 100 only. C.R.S. 38-12-503(4)(a)(II), 38-12-505(4)(c) and 38-12-510 have no citation row anywhere in the file. These sentences are older text (2026-11-25), but the bodyText rests on them.

**Fix:** add these rows (jurisdiction 0828360, LANDLORD_EDUCATION, READ, NEEDS_REVIEW, last_checked 2026-12-02 for the ones re-read today):
- `edu-sidewalk-snow-frederick`, "F.M.C. § 11-76 (snow removal; Ord. 1006, 2009; Ord. 1248, 2017)". Notes: "Read whole 2026-12-02. (a) owner, occupant or agent in charge may not let snow or ice remain on the sidewalk alongside the property more than 24 hours after the last accretion; (b) may not obstruct a street, sidewalk or public right-of-way with snow or ice removed from the lot. 'Sidewalk' per 11-2."
- `edu-town-utility-lien-frederick`, "F.M.C. §§ 13-3-320, 13-3-321, 13-3-323 (utility charges, delinquencies, remedies; water billing; liens; Ord. 1393, 2024)". Notes: "Read whole 2026-12-02. One debt (320(a)); payment order (320(b)); lien, suit, certification, shutoff after written notice to the record owner (320(c)(1) to (4)); restoration only on full payment (320(c)(4)d); bills to the record owner, due the 15th, 60-day notice, shutoff on the late-notice due date, restoration next business day (321(d)); unpaid bills a lien (321(g)); certification after 90 days naming user and owner (323, not stated)."
- `edu-town-utility-lien-frederick`, "F.M.C. §§ 13-200, 13-205, 13-300, 13-302, 1-76 (stormwater and trash fees; lien and permit withholding)". Notes: "Read 2026-11-25 (LEAD row 100); 1-76 re-read whole 2026-12-02 (prior perpetual lien from the due date; certification; permits withheld or revoked while delinquent)."
- `edu-town-utility-lien-frederick`, "C.R.S. §§ 38-12-503(4)(a)(II), 38-12-505(4)(c), 38-12-510 (habitability remedy; running water presumption; unlawful exclusion)". Notes: "Read 2026-11-25 (round 1 check of that date); 38-12-510(1) re-read 2026-12-02 (willful termination of running water is unlawful exclusion)."

I didn't re-read 13-200, 13-205, 13-300 or 13-302 this round, because they are older text. The new rows should say "read 2026-11-25" for those sections, as above.

## Not findings (checked and left as written)
- Junked vehicles, 8-41 and 8-42 penalty: 8-7 covers only Article I. 8-102 makes fine-only traffic violations in chapter 8 civil traffic infractions, but 8-41 and 8-42 set no penalty, so the 10-7(e) presumption stated in the row gives the same fine-only result either way.
- Dangerous places, barbed wire penalty: the row reads 10-7(c)'s "10-246 Barbed wire fences prohibited" as today's 10-247, as the notes record. If that reading is wrong, 10-7(e) gives the same noncriminal result (I found no state counterpart with jail). The junk row's notes don't state the same mis-numbered entry for 10-248, but the result is the same, so there is nothing to fix.
- Water service line: 13-3-305 "may not be metered" is rendered "aren't metered"; 13-3-311(b) notice to the Weld County assessor's address and to the property address, or posting, is kept. The "These duties are yours as owner" paragraph follows the sentence on the lessee's three-foot duty, so it doesn't read as shifting that duty.
- Contractor: C.R.S. 12-115-116(2), (4) and (6) and 12-155-118(2) and (6)(a)(II) match. The 6-37-80(f)(1) permit bar now stands apart from the open "contractor" question, as it should.
- Boarding house: 16-4-130(A)(2)(a) limits the architecture standards to new construction and additions meeting the site plan amendment threshold, while F.11.b applies them to boarding houses as a use standard. The row states F.11.b as written. It is a condition of a conditional use approval, so nothing changes.
- Boulder 5-4-13(c): the city's general penalty in the row's Penalties paragraph matches 5-2-4(a)(2), (a)(3) and (e). 5-3-11(b) lists 5-4-13 among the violations that make a party a nuisance. That is outside this row.
- Rodent pests: C.R.S. 35-7-203(1) also requires compliance with the commission's release requirements. "Needs the prior approval of the state parks and wildlife commission" covers this closely enough for education text.

No serious errors.
