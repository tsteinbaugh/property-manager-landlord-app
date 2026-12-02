# [Local law] Independent check, round 3 (last round): Frederick, Boulder and Weld pilot misses (2026-12-02)

I'm a fresh reviewer. I read every section from the saved sources, not from the rows or the earlier checks:
- **Frederick (`frederick-fixed.txt`):** 1-21 (whole: "Owner", "Person", "Tenant and occupant"), 1-71 to 1-77, 6-14, 6-37-10 to 6-37-30, 6-37-80(f) and (g), 6-37-130, 6-37-150, 6-37-160, 7-120, 7-127, 7-141 to 7-149, 8-22 to 8-30, 8-41, 8-42, 10-7 (whole, including the (c) and (d) lists and (e)), 10-9, 10-247, 10-248, 11-2 ("sidewalk"), 11-44, 11-71 to 11-76, 13-3-302 to 13-3-305, 13-3-309 to 13-3-311, 13-3-320 to 13-3-323, 13-200, 13-205, 13-300, 13-302, 18-1-30 to 18-1-60(f), 18-2-10, 18-2-20(f), 18-3-10, 18-3-20(i), 18-14-10, 18-14-20.
- **Frederick LUC (`luc.txt`):** Table 2-1 (boarding row), 16-2-30(F)(11), 16-4-20, 16-4-90(E) (whole), 16-4-140 (whole), 16-6-180 (whole, including (C)(8)(k) and (l)), 16-11-20, 16-11-40, 16-11-90, 16-11-160, 16-11-170, 16-11-190, 16-13-30 ("Boarding and rooming houses", "Dwelling unit", "Family").
- **Boulder (`b.txt`):** B.R.C. 5-2-4 and 5-4-13 (whole).
- **Weld (`wc.txt`):** W.C.C. 23-4-1100 (whole).
- **State (`_state/statutes/`):** C.R.S. 12-115-116, 12-155-118, 29-20-111, 31-15-401(1)(c) and (d), 35-7-203, 38-12-503(4), 38-12-505(1)(b) and (4), 38-12-506, 38-12-510.
- **Parents (`lease-clauses.csv`):** `parking-vehicle-rules`, `landlord-maintenance`, `snow-removal`, `heat-freeze-protection-co`, `edu-heating-duty-co`, `edu-no-single-family-zone-lease-limit-rule-co`, `edu-municipal-utility-lien-co`, `edu-no-recycling-notice-rule-co`, `edu-pest-control-notice-co`, `edu-governmental-fines-co`, `edu-rubs-uncertainty-co`.
- **Tags:** `scripts/clause-library/generate.py` `tag()`.

## Results by row

| Row | Result |
|---|---|
| edu-junked-commercial-vehicles-frederick | Supported. The R2-1 off-road text matches 10-248(a) and (c). One optional wording point (R3-4). |
| edu-rodent-pests-frederick | Supported. 7-120(b) to (e), 7-127 and C.R.S. 35-7-203(1)(d) are kept. No finding. |
| edu-solid-fuel-heat-frederick | Supported. One minor fix (R3-2). The "which fine applies" question is real: 7-147 calls a violation a "misdemeanor" fined under 1-72, and article VI isn't in 10-7(c) or (d). |
| edu-historic-landmark-upkeep-frederick | Supported (16-11-160(A) to (D), 16-11-90(A), 16-11-170, 16-11-190, 16-6-180(C)(2), (3) and (8)(k) and (l)). No finding. |
| edu-contractor-license-frederick | Supported. The "contractor" question is real. The state exemptions match 12-115-116(2) and (4) and 12-155-118(2) and (6). No finding. |
| edu-boarding-rooming-house-frederick | Supported, except one bullet that is a little wider than F.11(d) (R3-3). The HOME Act question "for the courts" is real. |
| edu-outdoor-lighting-frederick | Supported. (F)(2), (F)(3), (F)(5), (F)(6), (C)(1) and (C)(5) match. The applicability question is real. No finding. |
| edu-sidewalk-snow-frederick | Supported (11-71, 11-74, 11-75, 11-76; "paved" fits 11-2). The R2-4 citation row for 11-76 is now there. No finding. |
| edu-water-service-line-freeze-frederick | Supported (13-3-302(a) to (e), 13-3-305, 13-3-309, 13-3-311(a) to (d); C.R.S. 38-12-505(1)(b)(III) and (IV), 38-12-506 with all its conditions). No finding. |
| edu-town-utility-lien-frederick | The 13-3-322 addition matches (a)(2)a to d, (b)(1) and (c)(1) and (2). Its closing advice leaves out the state law's repair exception (R3-1). The R2-4 citation rows are now there. |
| edu-dangerous-places-frederick | Supported (11-44, 1-21, 10-247, LUC 16-4-20, 16-4-90(E)(2)(c), (7)(a) and (8)). No finding. |
| edu-trash-containers-bears-boulder | The 5-4-13(c) addition matches, with its defense and exception, and 5-2-4 applies to it. No finding. |
| edu-homes-allowed-on-a-lot-weld | The 23-4-1100(B) to (D) addition matches. No finding. |
| edu-water-subbilling-frederick (tag only) | `CONDITIONAL/CONSTRAINED` gives OPTIONAL. That fits: 13-3-319 limits a choice the landlord makes (sub-billing), and only for master-metered buildings of three or more units or manufactured home communities. This is the rule 56 late-fee pattern. |
| edu-furnished-heat-frederick (tag only) | `CONDITIONAL/REQUIRED` gives REQUIRED. That fits: 18-14-20(f) (IPMC 602.3) says the owner or operator "shall supply heat" at 68°F from September to April whenever the unit is rented on terms to furnish heat. That is an affirmative duty, not a limit on a term. It matches how the water service line and solid fuel rows are tagged. See R3-5 for housekeeping. |

**Parents:** every parent_row exists and fits, and no row contradicts its state parent.

**Flags:** none needed. Furnished heat touches `edu-heating-duty-co`'s "Colorado sets no minimum indoor temperature", but the row says that sentence is about state law. Whether to flag it was outside this tag-only check.

**Text checks:**
- No title names the place.
- No bodyText or title has research words, row ids or rule numbers. "The library's ... clause" names the app's Clause Library, as other rows already do.
- Every section the in-scope bodyTexts rely on has a citation row with that clause_id.

## Findings

### R3-1 (minor). edu-town-utility-lien-frederick: "only when no tenant lives in the home" leaves out the state's repair exception
**What's wrong:** The 13-3-322 addition offers a voluntary shutoff "to repair a service line", then says to turn the water off only when no tenant lives in the home. But 13-3-302(b) makes the owner keep the service line in good repair, and that duty applies even with a tenant in the home. The state presumption the next paragraph relies on excepts temporary disruptions for necessary repair work. So the advice, as written, steers the landlord away from a repair the town requires and the state allows. It also drops the state exception, though the rule is to keep a statute's exceptions.

**Source:** C.R.S. 38-12-505(4)(c): "Inadequate running water or inadequate running hot water, except for temporary disruptions in water service due to necessary maintenance, repair, or construction that is being performed or temporary disruptions in water service that a landlord could not reasonably prevent or control". F.M.C. 13-3-322(a)(1): "Such temporary disconnection of water service may also be required to effect repairs to a service line."

**Fix:**
Old: `Have the water turned off only when no tenant lives in the home; while a tenant does, the state rules in the next paragraph apply.`
New: `Turn the water off for a vacancy only when no tenant lives in the home. While a tenant does, the state rules in the next paragraph apply. They make an exception for a temporary disruption in water service while necessary maintenance, repair or construction is being performed (C.R.S. 38-12-505(4)(c)), so a shutoff to repair the service line should last only as long as the work.`

The citation row already covers 38-12-505(4)(c). Note to add: "38-12-505(4)(c) repair exception added to the voluntary-shutoff advice (round 3, R3-1)."

### R3-2 (minor). edu-solid-fuel-heat-frederick: the exemption bullet doesn't say what it exempts from
**What's wrong:** The bullet starts "Exemption: the building inspector may grant an exemption". It doesn't say that the exemption only allows burning on high pollution days. A reader could take it as an exemption from the coal ban or from registration, which 7-143 doesn't give.

**Source:** 7-143(a): "A person may operate a solid fuel-fired heating device during a high pollution day if an exemption has previously been obtained from the Building Inspector." 7-142(a): "unless that person has an exemption granted pursuant to Section 7-143 below".

**Fix:**
Old: `- Exemption: the building inspector may grant an exemption, on a sworn statement,`
New: `- Exemption: the building inspector may grant an exemption allowing a device to be operated on high pollution days, on a sworn statement,`

### R3-3 (minor). edu-boarding-rooming-house-frederick: "each sleeping room entered from inside" is wider than F.11(d)
**What's wrong:** F.11(d) governs the *primary* entrance to sleeping rooms. The bullet reads as if every entry to a sleeping room must be from inside, which would bar a secondary exterior door the code doesn't bar.

**Source:** LUC 16-2-30(F)(11)(c): "Buildings including boarding or rooming units shall have one (1) common, primary exterior entrance." (d): "The primary entrance to sleeping rooms shall be provided from the interior of buildings."

**Fix:**
Old: `- One common, primary exterior entrance, with each sleeping room entered from inside the building.`
New: `- One common, primary exterior entrance, with the primary entrance to each sleeping room inside the building.`

### R3-4 (minor, optional). edu-junked-commercial-vehicles-frederick: the "So, except for farm use" sentence leaves out the Town Manager exception
**What's wrong:** The sentence before lists the Town Manager's exceptions, but the summary names only farm use. A tenant holding a Town Manager exception wouldn't need the owner's permission.

**Source:** 10-248(c): "This Section shall not apply to: (1) The operation of recreational vehicles on private property by the owner of such private property or a person having specific permission of the owner ... (6) ... for agricultural purposes on the private property owned or leased by the operator ... (7) Any exception granted at the discretion of the Town Manager."

**Fix:**
Old: `So, except for farm use, your tenant needs your permission to ride one on the lot.`
New: `So, except for farm use or under a Town Manager exception, your tenant needs your permission to ride one on the lot.`

### R3-5 (minor, housekeeping; outside the tag-only scope). edu-water-subbilling-frederick and edu-furnished-heat-frederick have no citation rows with their clause_id
**What's wrong:**
1. Both rows rely only on LEAD rows with a blank clause_id. For sub-billing, those are lines 35 and 96 of `citations-local-CO.csv` (F.M.C. 13-3-319). For furnished heat, they are lines 34 and 97 (F.M.C. 18-14-10, 18-14-20).
2. Neither row has a citation row for the state sections or the other sections it relies on:
   - sub-billing: C.R.S. 6-1-737 and 38-12-801;
   - furnished heat: F.M.C. 18-1-60 and 1-72.
3. `edu-furnished-heat-frederick` still shows last_checked 2026-11-25, although round 2 changed its rule_type on 2026-12-02 after reading 18-14-20(f).

**Source:** `citations-local-CO.csv` (a clause_id search for both rows finds nothing).

**Fix:** add citation rows with these clause_ids at the sync (jurisdiction 0828360, LANDLORD_EDUCATION, READ, NEEDS_REVIEW):
- `edu-water-subbilling-frederick`:
  - "F.M.C. § 13-3-319 (sub-billing of water; Ord. 1393, 2024)"
  - "C.R.S. §§ 6-1-737(1), (4), (4.5), 38-12-801(3)(a)(VI), (8)"
- `edu-furnished-heat-frederick`:
  - "F.M.C. §§ 18-14-10, 18-14-20(f) (2024 IPMC adopted; 602.3 heat supply)"
  - "F.M.C. §§ 18-1-60(b), (e), 1-72(a) (notice and order; appeal; noncriminal penalty)"

Set the furnished-heat row's last_checked to 2026-12-02 only if 18-14-20(f) is recorded as re-read that day. The section's text matches the row as written, as I read it today.

## Not findings (checked and left as written)
- **Junked vehicles:** 8-29's cost assessment against "the person or persons owning said vehicle and otherwise having occupancy ... or custody" is stated as written. 10-7(c)'s "8-29 Junk vehicles prohibited" entry supports the noncriminal statement. 8-41 and 8-42 aren't designated, so the 10-7(e) presumption is used correctly.
- **Barbed wire penalty:** 10-7(c) lists the rule under its old number, 10-246. If the short-title reading is wrong, 10-7(e) gives the same noncriminal result.
- **Contractor:** 6-37-30(d) also covers commercial buildings and architect-designed buildings. The row states only the dwelling-unit part, which is narrower, not wider.
- **Historic:** the 16-11-160(D) lien priority is stated as the code says it. The notes record the statutory-power doubt. That is a team question, not one for the landlord text.
- **Utility lien, older text:**
  - 38-12-503(4)(a)(II) also turns on the landlord having notice of the condition. The row's "at the tenant's request ... within 24 hours" is close enough for education text.
  - 38-12-510(2)'s damages match.
- **Outdoor lighting:** (H)(1)'s one foot-candle at the property line also reaches a single detached home through (C)(5). The row leaves it out, which is narrower, and the notes say so.
- **Weld:** "such as damage by fire, wind or other natural causes" leaves out "earthquake". It is introduced by "such as", so it isn't wider.

No serious errors.
