# [Local law] Independent check, round 1: Frederick, Boulder and Weld pilot misses (2026-12-02)

Fresh reviewer. Every cited section was read from the saved sources, not from the rows or the drafts:
- Frederick: `frederick-fixed.txt` 1-71 to 1-77, 6-14, 6-37-10 to 6-37-160, 7-120, 7-127, 7-141 to 7-149, 8-22 to 8-30, 8-41, 8-42, 10-7 (whole, with the (c) list and (e)), 10-246 to 10-248, 11-71 to 11-79, 13-3-305, 13-3-309 to 13-3-311, 13-3-322, 18-2-20(f), 18-3-20(i).
- Frederick LUC (`luc.txt`): 16-2-30 Table 2-1 (boarding row) and (F)(11), 16-4-20, 16-4-90(E), 16-4-140, 16-6-180 (whole, with (8)(k) and (l)), 16-11-20, 16-11-40, 16-11-90 to 16-11-110, 16-11-150, 16-11-160, 16-11-170, 16-11-190, 16-13-30 (boarding and rooming houses).
- Boulder (`b.txt`): B.R.C. 5-2-4, 5-4-13.
- Weld (`weld-county/code/wc.txt`): W.C.C. 23-4-1100.
- State (`_state/statutes/`): C.R.S. 12-115-116, 12-155-118, 29-20-111, 31-15-401(1)(c) and (d), 35-7-203.
- State parent rows in `lease-clauses.csv`: `parking-vehicle-rules`, `landlord-maintenance`, `edu-heating-duty-co`, `edu-no-single-family-zone-lease-limit-rule-co`, `edu-pest-control-notice-co`, and the towing-carrier sentences in `edu-nuisance-co` and `edu-governmental-fines-co`.

For the six edited rows, only the text added 2026-12-02 (listed in `drafts/fbw-misses-2026-12-02.md`) was checked, plus any existing sentence the addition now changes the meaning of.

## Results by row

| Row | Result |
|---|---|
| edu-junked-commercial-vehicles-frederick | Supported. One minor fix (M1). |
| edu-rodent-pests-frederick | Supported. One minor fix (M2). |
| edu-solid-fuel-heat-frederick | Supported. "The code doesn't say which applies" is a real open question: 7-147 calls it a misdemeanor but points to 1-72, and article VI is in neither 10-7(c) nor (d). No finding. |
| edu-historic-landmark-upkeep-frederick | Supported. Two minor fixes (M3, M4). The 16-11-160(D) lien priority is stated as the code says it. |
| edu-contractor-license-frederick | Supported. The "isn't settled by the text" question is real (6-37-20(a) "for himself or herself ... for ... compensation", against the 6-37-20(b)(2) limit to the owner's residence). One minor fix (M5). |
| edu-boarding-rooming-house-frederick | Supported. Two minor fixes (M6, M7). |
| edu-outdoor-lighting-frederick | Supported. The applicability question is real (16-4-140(B)'s opening words and (F)(3)'s "replacement" against 16-4-20(A)). One minor fix (M8). |
| edu-sidewalk-snow-frederick (addition) | Matches 11-71, 11-74 and 11-75. One minor fix (M9). |
| edu-water-service-line-freeze-frederick (addition) | Matches 13-3-305, 13-3-309 and 13-3-311. One minor fix (M10). |
| edu-town-utility-lien-frederick (addition) | Matches 13-3-322(a) to (c). No finding. |
| edu-dangerous-places-frederick (addition) | Matches 10-247 and 16-4-90(E). One minor fix (M11). The LUC applicability question is real, and is handled the same way as the landscaping row. |
| edu-trash-containers-bears-boulder (addition) | Matches 5-4-13(c) word for word, defenses and exception included. No finding. |
| edu-homes-allowed-on-a-lot-weld (addition) | Matches 23-4-1100(B) to (D). No finding. |

Parent rows: every parent_row exists and fits its row. None of the rows contradicts its state row or reaches a silence sentence. No flag is needed, and I agree with the drafts' no-flag calls (the boarding-house rule doesn't make "No Colorado statute stops you letting a house in a single-family zone" untrue). Titles don't name the place. No bodyText has research words, row ids or rule numbers of ours. Citations point to the right sections. The one gap is noted under M7.

## Findings

### M1 (minor). edu-junked-commercial-vehicles-frederick: the "nonresidential area" condition is attached to both defenses
**What's wrong:** the bullet joins 8-24(4) and 8-24(1), so "In a nonresidential area" also reads as a condition on the repair or storage business defense. 8-24(1) has no such limit. Defense (4) also has a qualifier the bullet leaves out.
**Source:** 8-24(1): "The vehicle is located upon the premises of a lawfully zoned vehicle repair or vehicle storage business." 8-24(4): "In nonresidential areas, said vehicle is screened by a concealing fence not less than six (6) feet in height and otherwise complying with Town ordinances applicable to such fence, rendering the vehicle not visible to persons on adjacent private or public property to the extent that such concealment can be reasonably obtained ..."
**Fix:**
Old: `- In a nonresidential area, a vehicle screened by a fence at least six feet high so that it can't be seen from neighboring property, or a vehicle at a lawfully zoned vehicle repair or storage business.`
New: `- In a nonresidential area, a vehicle screened by a fence at least six feet high that meets the town's fence rules, so that, as far as can reasonably be done, it can't be seen from neighboring property.`
`- A vehicle at a lawfully zoned vehicle repair or storage business.`

### M2 (minor). edu-rodent-pests-frederick: the reach is narrowed to "within 100 feet"
**What's wrong:** 7-120(b) reaches a lot "in close proximity or adjacent to any developed property", and (e) says close proximity "shall include" a lot within 100 feet of a platted or improved parcel. That is an inclusive definition, and "adjacent" is a separate limb. The row makes 100 feet the whole test. In practice the difference is small, but the row shouldn't read narrower than the code.
**Source:** 7-120(b): "... in close proximity or adjacent to any developed property in the Town ..."; (e): "the term in close proximity to any developed property shall include any lot or tract within one hundred (100) feet of a platted or improved land parcel."
**Fix:**
Old: `An owner, lessee, agent or occupant in possession or control of a lot within 100 feet of a platted or improved parcel must not fail`
New: `An owner, lessee, agent or occupant in possession or control of a lot next to or near developed property (which includes any lot within 100 feet of a platted or improved parcel) must not fail`

### M3 (minor). edu-historic-landmark-upkeep-frederick: the interior work sentence rests on the statement of intent
**What's wrong:** the operative sentence of 16-11-160(A) speaks only of "the exterior". Interior portions appear only in the Board's statement of intent, so "That includes interior work ..." states the intent as if it were the duty.
**Source:** 16-11-160(A): "The Board of Trustees intends to preserve from deliberate or inadvertent neglect the exterior portions ... and all interior portions thereof whose maintenance is necessary to prevent deterioration of any exterior portion. No owner, lessee, or occupant ... shall fail to prevent significant deterioration of the exterior ..."
**Fix:**
Old: `That includes interior work needed to keep the exterior from deteriorating (section 16-11-160(A)).`
New: `The town's stated aim also covers interior parts whose upkeep is needed to keep the exterior from deteriorating (section 16-11-160(A)).`

### M4 (minor). edu-historic-landmark-upkeep-frederick: the moratorium bullet leaves out the owner's duty to apply
**What's wrong:** 16-11-190(B)(1) and (2) also require the owner to apply for an alteration certificate within the time the notice of violation sets. That duty falls on the landlord.
**Source:** 16-11-190(B)(1): "The property owner shall also submit an application for an alteration certificate for review and consideration per section 16-11-110 within the timeframe specified on the notice of violation"; (B)(2) says the same for moved buildings.
**Fix:**
Old: `Altering without a certificate can bring a moratorium of up to one year on building permits for the property, and moving or demolishing without one up to five years (section 16-11-190(B)).`
New: `Altering without a certificate can bring a moratorium of up to one year on building permits for the property, and moving or demolishing without one up to five years. After altering without one, or after moving a building without one, the owner must also apply for a certificate within the time the notice of violation sets (section 16-11-190(B)).`

### M5 (minor). edu-contractor-license-frederick: the electrical permit rule is wider than "contractors must hold state licenses"
**What's wrong:** 6-37-80(f)(1) bars an electrical installation permit to any person without state master electrician and electrical contractor licenses, not only to contractors. A landlord can't pull an electrical permit in Frederick without those licenses, whatever the answer to the row's open "contractor" question. The plumbing paragraph (g) is about registering to contract, as the row says.
**Source:** 6-37-80(f)(1): "No person shall be granted a permit to engage in the electrical installation of wiring, appliances, or electrical apparatus ... inside of or in connection with any building or buildings, unless such person has received a master electrician license and electrical contractor's license from the state." (g)(1) and (2): registration to contract for plumbing needs state master and contractor licenses.
**Fix:**
Old: `- Electrical and plumbing contractors must hold state master and contractor licenses (section 6-37-80(f) and (g)).`
New: `- No permit for electrical installation work is issued to anyone who doesn't hold state master electrician and electrical contractor licenses, and plumbing contractors must hold state master and contractor licenses to register with the town (section 6-37-80(f) and (g)).`

### M6 (minor). edu-boarding-rooming-house-frederick: the HOME Act question is framed too narrowly
**What's wrong:** C.R.S. 29-20-111(3) has two parts. It bars limits based on familial relationship, and it lets local governments set residential occupancy limits "based only on" health and safety standards or affordable-housing guidelines. The row asks only about the family-member exclusion. The cap of eight is itself a limit on how many roomers may live in a building, so the question for the courts is whether the cap as a whole is allowed. The row's cautious course stays the same.
**Source:** C.R.S. 29-20-111(3): "A local government shall not limit the number of people who may live together in a single dwelling based on familial relationship. Local governments retain the authority to implement residential occupancy limits based only on: (a) Demonstrated health and safety standards ... or (b) ... affordable housing program guidelines."
**Fix:**
Old: `State law bars a local government from limiting how many people may live together in a dwelling based on familial relationship (C.R.S. 29-20-111(3)). Whether the definition's leaving out of the occupant's immediate family runs into that rule is for the courts; the cautious course is to stay within the town's limits.`
New: `State law bars a local government from limiting how many people may live together in a dwelling based on familial relationship, and allows residential occupancy limits based only on demonstrated health and safety standards or affordable-housing program guidelines (C.R.S. 29-20-111(3)). Whether the cap of eight, which counts roomers and boarders but not the occupant's immediate family, is a limit that law allows is for the courts; the cautious course is to stay within the town's limits.`

### M7 (minor). edu-boarding-rooming-house-frederick: rule_type, and a section cited without a citation row
**What's wrong:** (a) A bare `CONDITIONAL` derives no tag in `generate.py`'s `tag()`. The rule limits a landlord's choice to rent rooms, as Weld's `edu-home-business-permit-weld` and Boulder County's `edu-accessory-dwelling-boulder-county` do, and both are `CONDITIONAL/CONSTRAINED`. (Other Frederick education rows also use bare CONDITIONAL, so this is a consistency call, not an error.) (b) The bodyText cites 16-4-130, which the notes say wasn't read, and no citation row lists it. The pointer is only a reference that F.11(b) itself makes.
**Fix:** (a) rule_type: old `CONDITIONAL`, new `CONDITIONAL/CONSTRAINED`. (b) Either read 16-4-130 and add a citation row, or keep the pointer and add to notes: "16-4-130 cited only as F.11(b)'s cross-reference; not read."

### M8 (minor). edu-outdoor-lighting-frederick: 16-4-140(F)(2) has no lumen exception
**What's wrong:** (F)(2) requires every light source to be concealed or shielded with a full cut-off style fixture, with no exception. (F)(3) then excuses low-lumen, warm sources "from being full cutoff". The row states only (F)(3). The two subsections don't easily fit together, and the cautious course should say so. (C)(5) applies all of (F) to a single detached home.
**Source:** (F)(2): "Any light sources or lamps shall be concealed or shielded with a full cut-off style fixture to minimize the potential for glare and unnecessary diffusion on adjacent property." (F)(3): "All new and replacement light fixtures shall be full cutoff, except that light sources not exceeding five hundred (500) lumens ... and three thousand (3000) Kelvin ... are not required to be full cutoff."
**Fix:**
Old: `The cautious course: when you replace an outdoor fixture, use a full cutoff fixture unless the light is within the limits above, keep the color temperature at or below 3000 Kelvin, and don't aim any light toward the property lines or the street.`
New: `Another of the standards says every light source must be concealed or shielded with a full cutoff style fixture, with no lumen exception (section 16-4-140(F)(2)). The cautious course: when you replace an outdoor fixture, use a full cutoff fixture, keep the color temperature at or below 3000 Kelvin, and don't aim any light toward the property lines or the street.`

### M9 (minor). edu-sidewalk-snow-frederick: the existing penalty sentence now reads as covering only the snow rule
**What's wrong:** the addition brings in 11-71, 11-74 and 11-75. The penalty paragraph still says "this violation" and has no 10-7(e) proviso, unlike every other Frederick row. 11-71 and 11-74 are also undesignated, so the same presumption applies to them. The next paragraph, "The duty falls on the owner and the occupant alike", now follows the repair paragraph, which ends "The notice goes to you, not your tenant". Its "duty" should name the snow duty.
**Fix:**
Old: `The duty falls on the owner and the occupant alike, so a lease`
New: `The snow duty falls on the owner and the occupant alike, so a lease`
Old: `The code doesn't designate this violation as criminal, so it is presumed noncriminal (section 10-7(e)): a fine of up to $1,000, and each day is a separate violation (sections 10-7 and 1-72).`
New: `The code doesn't designate these sections as criminal or noncriminal, so they are presumed noncriminal, provided that no counterpart state statute allows jail on conviction: a fine of up to $1,000, and each day is a separate violation (sections 1-71, 1-72(a), 10-7(b) and (e)).`
Optional, as the draft proposed: the title "Clearing and Repairing the Public Sidewalk".

### M10 (minor). edu-water-service-line-freeze-frederick: the penalty sentence says "this section"
**What's wrong:** the row now states four sections (13-3-302, 305, 309, 311), but the last paragraph still says "a violation of this section".
**Fix:**
Old: `The code doesn't designate a violation of this section as criminal or noncriminal, so it is presumed noncriminal,`
New: `The code doesn't designate these sections as criminal or noncriminal, so they are presumed noncriminal,`

### M11 (minor). edu-dangerous-places-frederick: the nonconforming-fence rule covers only fences that already existed
**What's wrong:** 16-4-90(E)(8) protects only fences "in existence on the effective date of the ordinance". "A fence that no longer meets those standards" could be read as covering a fence built later that doesn't conform.
**Source:** (E)(8): "Nonconforming fences and walls in existence on the effective date of the ordinance codified in this Article may continue to exist until such time as they are removed, or damaged such that the cost of repairs is greater than fifty (50) percent of their value ..."
**Fix:**
Old: `A fence that no longer meets those standards may stay until it is removed,`
New: `A fence that was already standing when those standards took effect and doesn't meet them may stay until it is removed,`
Optional, as the draft proposed: the title "Dangerous Holes and Excavations, and Barbed Wire Fences".

## Not findings (checked and left as written)
- Junked vehicles: applying 10-7(c)'s "8-29 Junk vehicles prohibited" to 8-24 is a reading, but if it is wrong, 10-7(e) gives the same noncriminal result. 10-7(c)'s list does trail the current numbering by one (10-245 bottles, 10-246 barbed wire, 10-247 motorbike, against 10-246, 10-247 and 10-248 today). The 8-29 cost sentence is stated as written. The towing-carrier and C.R.S. 31-15-401(1)(c) sentences match the state rows and the statute.
- Rodent pests: C.R.S. 35-7-203(1)(d) supports "into another county". The state pest-control row does say extermination is a habitability matter.
- Solid fuel: C.R.S. 25-7-106.3 wasn't re-read. The row states no state rule, only that the town rule applies, so nothing in the bodyText depends on it.
- Contractor: the C.R.S. 12-115-116(2) and (4) and 12-155-118(2) and (6)(a)(II) sentences match the statutes. "The other work the state law exempts" covers (6)(a)(I), disposals and dishwashers.
- Utility lien addition: every condition in 13-3-322(a)(2)a to d, (b)(1) and (c)(1) and (2) is kept, including "after 10 days' written notice and failure to cure".
- 16-6-180 penalty paragraph (historic, boarding): it matches (C)(2), (C)(3)(a) (30 days, extendable to 90), (C)(3)(b) (permits withheld whether or not the current owner caused it) and (8)(k) and (l) ($150, $500 and $1,000; lien).

No serious errors.
