# [Local law] Denver, independent check round 2 (SOP rule 80), 2026-12-01

Checker: a fresh agent. I wrote none of the rows and did not do round 1. I read each row whole, then each cited section whole, and only then round 1's report and the decision log's "Denver: round 1 fixes (2026-12-01)". A finding here can be wrong, by accusing good work as well as by missing bad work, so check each one against the quoted text before applying it.

Sources read (code export `denver-code.pdf`, current through Ord. 1634-25, printed with `tools/cols.py` in column order):
- pp. 1601-1602: 27-240, whole.
- pp. 1583-1589: 27-193 to 27-203 (p. 1586 is blank in the export).
- pp. 725-730: art. XII of ch. 2 (heading on p. 725), 2-283 to 2-294.
- pp. 659-660: 1-13 to 1-16.
- pp. 2141-2147: 49-143 to 49-161.
- pp. 2213-2216: 49-551 to 49-558.
- pp. 2599-2607: 57-16 to 57-28 and 57-41 to 57-46.
- pp. 1825-1830: 33-46 to 33-55.
- pp. 1881-1903: 37-50 to 37-54 and 37-70 to 37-87, including 37-73, 37-74, 37-77 and 37-80.
- pp. 2121-2126: 48-130 to 48-138.
- `_state/read`: C.R.S. 38-12-801 and 31-15-401(1)(c).
- `city/8.txt`: the city's tenant rights notice (November 2025), for the "most current version" sentence.

Severity: **ERROR** means the row is wrong, or drops a penalty, deadline or exception. **FIX** means it is imprecise. **NOTE** means no change is needed. Errata are exact old-to-new pairs in `bodyText`. Each old string occurs once in its row.

## Result: not clean. 0 ERROR, 3 FIX (weeds 2, short-term rental 1, nuisance 1; four pairs), plus NOTEs.

## The four reworded sentences round 1 asked about

- **49-554 (sidewalk): OK.** The code says "It shall be unlawful to cause the discharge of any continuous or intermittent stream of water upon any sidewalk, street, alley or any gutter during freezing weather." The row says "causing a stream of water, steady or intermittent, to run onto a sidewalk, street, alley or gutter in freezing weather".
- **49-558's scope (sidewalk): OK.** 49-558(b) says "Charges of violations of the provisions of this article shall be preferred ... in the county court". Art. XV runs from 49-551 to 49-558. "Sections 49-551 to 49-554" covers 49-551, 49-551.1, 49-553 and 49-554, which are the sections the row states, and leaves out the service charge (art. VI, div. 5). "The code sets no fine of its own for them" holds. 49-551.1(d) points to "the penalties provided in the Revised Municipal Code", and 1-13(b) applies "If no definite fine or penalty is provided".
- **57-24 (weeds): 2 FIX, below.** The treble-damages limb and the repair-within-the-order's-time limb are right. The replacement qualifier is attached to the wrong noun, and "damages" drops two verbs from paragraph (1).
- **37-70(b) (nuisance): OK.** (b)(2): "Where the owner may have privity with the offending party, but such owner shows that all reasonable steps were taken to prevent the proscribed use of the property, and that such owner neither: a. Participated ... nor b. Knew, or reasonably should have known, that the property would be used in the commission of a public nuisance act, or that the person who used the property illegally had engaged in prior similar conduct or that such person had a prior record or reputation ... for related crime." The stem grants "relief from the strict application of the mandatory closure and civil judgment remedies". The row's sentence carries every condition. Its wording ("An owner who shows ...") isn't limited to privity, which is right, since "may have privity" doesn't confine (b)(2) to owners with privity. (b)(1): "Where no privity exists between the owner and the offending party, including, but not limited to, offending trespassers, the owner will be entitled to immediate release of such property, where the owner proves by a preponderance of evidence that he or she has: a. Taken all reasonable steps to preclude access to the property by the offending trespasser or user; b. Immediately reported ... to a local law enforcement agency; and c. Fully cooperated with all law enforcement agencies". The row has all three conditions, joined by "and". Leaving out the preponderance standard is acceptable. "No tie to the owner" is a fair plain-words rendering of "no privity".

## edu-lease-copy-denver: OK

- 27-240(a) is stated whole: no new occupancy "for a period in excess of thirty (30) days for valuable consideration unless and until such landlord or agent has provided a copy of an executed written lease, in the timeframes and manner set forth in C.R.S. § 38-12-801".
- 38-12-801(1) holds. The copy must be signed by both "no later than the seventh day after the tenant has signed", and "A landlord may provide the tenant with an electronic copy ... unless the tenant requests a paper copy".
- 2-283(b) and (c) and 2-293(b) hold. That includes the appeal limb, the 10-day wait and "Unless otherwise provided in the Code or established by the manager". "The department" for "the manager" is acceptable.
- 27-195(d) is in art. VIII (heading p. 1583), and 27-203(a) ("any person who violates any provision of article VIII ... civil penalty of not more than five thousand dollars ($5,000.00) per violation, per day ... property violations for which the city may assess a lien") holds. So do 27-240(d) and 27-200. The row only adds to `edu-lease-copy-duty-co` and doesn't conflict with it.
- NOTE: the effective date of Ord. 1567-25 (27-203) is still unchecked, as the notes say.

## edu-sidewalk-denver: OK

- 49-551(a) and (b), 49-553, 49-554, 49-551.1(a) to (g), 49-145(b) and (e)(7), 49-147(a)(1) and (2), 49-148, 49-152(a) and (c), 49-558(b) and 1-13(b) and (c) all hold as stated.
- The (e) limb is right: "the manager of finance shall sell the property". The lien's priority, "except liens for general taxes and special assessments", is right in both places it appears.
- NOTE: 49-551.1(a)'s duty is for property "abutting a constructed right-of-way". Round 1 called this implicit, and I agree.
- NOTE: "billed to the owner of every lot". The charge is imposed per lot, but the $150 and the 230-foot threshold apply "for each account" (49-147(a)(1)-(2)), and an account can group lots (49-145(e)(1)). This is accurate enough for one landlord's lot, so no change.

## edu-weeds-landscaping-denver: 2 FIX

The row holds against 57-17, 57-18(b), 57-20(a), 57-21, 57-23(a) and (b), 57-27(a), (b), (d) and (e), 57-28 (lien "superior and prior to other liens ... except liens for general and specific taxes"), 57-41(a) and (b), 57-42, 57-43, 57-44(a) to (e) and 57-46(b).

1. **FIX: the 57-24(2) qualifier is attached to the appraisal, not the compensation.** 57-24(2): "the responsible party, shall compensate the City of Denver for the lost monetary value of the tree to the satisfaction of the city forester. Tree values shall be determined through arboricultural industry standard tree and landscape appraisal methods. Compensation may include tree replacement." The row reads as though the appraisal may include replacing the tree. In the code, it is the compensation that may take the form of a replacement tree.
   - old: `the responsible party must pay the city the tree's lost value, set by appraisal (which may include replacing the tree), and`
   - new: `the responsible party must compensate the city for the tree's lost value, set by appraisal, and the compensation may include replacing the tree; and`
2. **FIX: 57-24(1) covers injuring and destroying, not only damaging.** 57-24(1): "Any person who shall injure, damage (including by excessive pruning or topping), or destroy (including by failure to maintain) any tree ... shall promptly notify the city forester of such occurrence and shall, within such reasonable time as specified by the city forester in an order, repair said damage". The sentence before it in the row lists all the verbs, but the duty to notify is given only to "whoever damages one". So a person who lets a tree die (destroying it) wouldn't seem to have to tell the forester.
   - old: `Whoever damages one must promptly tell the city forester`
   - new: `Whoever injures, damages or destroys one must promptly tell the city forester`
- NOTE: the 57-24 paragraph speaks only of the right-of-way, while the code also covers "other public place". The row is narrower, not wider, and that is fine for a landlord.

## edu-short-term-rental-denver: 1 FIX

The row holds against 33-46(5) and (6), 33-47, 33-48(a)(3) and (4), 33-49(a) to (f) and (h), 33-50, 33-51, 33-52(a) and (d), 33-53(a), 33-54(a) and 33-55(a). That includes the round 1 changes: the exclusion, the renewal rule, and the host's penalty under 1-13 alone.

1. **FIX: denial for good cause is mandatory.** 33-53 begins: "In addition to the grounds set forth in chapter 32 of this Code, a license shall be denied under this article III if: ... (b) There is good cause to deny the application." 33-54(a) says a license "may be suspended or revoked for any of the grounds for denial set forth in section 33-53". The row says the city "may" deny, which is right for suspension and revocation but not for denial. The row's first paragraph already gets this right for primary residence ("a license is denied, or can be suspended or revoked").
   - old: `The city may also deny, suspend or revoke one for good cause,`
   - new: `A license is also denied, and can be suspended or revoked, for good cause,`

## edu-public-nuisance-denver: 1 FIX

The row holds against 37-50(c) (summarized with "includes"; the marijuana exception, the $1,000 threshold and the 180-day rule are right), 37-51, 37-53(a) to (d), 37-70(b), (d) and (e), 37-71(c) and (l), 37-72(f) and (p)(1), (3) and (5) (five exceptions, read to "e. ... one hundred twenty (120) days"), 37-75(a), (c) and (c)(6)c and d, 37-78(c), 37-79(a)(1) and (2) and (c), 37-82(a), (b) and (d), 37-83, 37-85 and C.R.S. 31-15-401(1)(c). The state-law paragraph only adds to `edu-nuisance-co`, and its domestic-violence sentence matches that row.

1. **FIX: a motion for return delays closure but doesn't defeat it.** The row says closure takes effect 10 days after posting and service "unless within that time someone with an interest in it files, serves and has heard a motion for its return". That tracks 37-75(c)'s opening words, but a landlord will read it as saying the motion stops the closure. Under 37-75(c)(2), a timely motion only holds the closure "in abeyance until the hearing is concluded". 37-77(b)(5) says: "Except as otherwise provided in section 37-75(c)(4), the court shall not vacate or modify the temporary restraining order unless it finds that there is no probable cause to believe that a public nuisance occurred." 37-75(c)(4)a lets the court "reasonably modify or delay the execution" for good cause, which means the moving party shows that "1. The defendant did not participate in the illegal activity; and 2. The immediate execution of the temporary restraining order will cause extreme hardship to persons holding a legal or equitable interest or right of possession in the real property". Also, under 37-77(b), the motion must be filed, set, personally served on the city attorney's office and heard, or it is waived.
   - old: `unless within that time someone with an interest in it files, serves and has heard a motion for its return (sections 37-75(a) and (c), 37-77).`
   - new: `unless within that time someone with an interest in it files, serves and has heard a motion for its return (sections 37-75(a) and (c), 37-77). Such a motion only delays the closure until the hearing ends: the court keeps the order unless it finds no probable cause that a public nuisance occurred, though for good cause (the defendant didn't take part, and immediate closure would cause extreme hardship to those with an interest in the property) it may modify or delay it (sections 37-75(c)(2) and (4), 37-77(b)).`
- NOTE: "publish the conviction, naming everyone with an interest in the property". 37-53(d) says the notices "may contain" those names. Since the sentence opens with "the city may", this is acceptable.

## edu-tenant-rights-notice-denver: OK

- 27-240(b)(1) to (3) and (d), 2-293(b), 27-195(d), 27-203(a) and 27-200 hold. The second paragraph (27-240(a)) was removed in round 1, and nothing in the row now depends on it.
- The "most current version" sentence matches the city's form (`city/8.txt` lines 11-12: "the landlord must provide the most current version of this tenant rights and resources notice, which can be found at denvergov.org/EvictionHelp").
- "Posted under C.R.S. 13-40-104" follows the code ("posted pursuant to"). The HOST rules' "served" wording, logged as a conflict on citation line 3, isn't in the row.
- NOTE: `last_checked` is still 2026-11-25 although round 1 edited the row on 2026-12-01.
- NOTE: this row and `edu-recycling-denver` have no `citations-local-CO.csv` line under their own `clause_id`. Their sources are on unattached LEAD lines (lines 14 and 26). The five new Denver rows each have their own line.

## edu-recycling-denver: OK (content checked this round)

- 48-130(a) to (c), 48-133(a) to (d), 48-134, 48-135, 48-137(b), (c), (f), (g) and (h) hold. That covers the property types and the residential care exclusion, the responsible party, including the agent, and the September 1, 2026 date. It also covers the notice to every new tenant and the records, the materials floor, the hauler or documented self-hauling, the exemption process ("may adopt rules"), no variances, the 30-day rule for later starts, the bilingual or picture-only signs and the diversion plan.
- REQUIRED/CONDITIONAL is right (round 1).
- NOTE: the notes still say "48-133 and 48-137 in part; department rules, exemptions and penalties not checked". Both sections have now been read whole. The rules themselves still haven't been read.
- NOTE: the row names manufactured home communities as covered property types (48-130(a)), which is accurate. Under the project's scope rule, park lot rentals are out of scope, so Taylor may want the row to say so where it applies to lot rentals.

## city-tenant-rights-notice-denver: OK (light look)

27-240(b)(1) ("At the time of executing a lease") fits "Before signing this Lease ... received" under the app's convention. LEGAL_DUTY is right, since nothing requires the text in the lease. The title names no jurisdiction, and the body carries no research words.

## What held, and what I couldn't reach

- **Held:** every citation and subsection number in the eight rows matches the sections read. No title names a jurisdiction. No body carries research or process words. Each row only adds to its parent and none conflicts with it.
- **Round 1:** I found no round 1 finding that was itself wrong. Its applied wordings for 49-553 and 49-554, 49-558, 37-70(b), 37-72(p)(3), 37-79 and 37-85 hold.
- **Not reached, as the notes say:** Denver Zoning Code 11.8.10; the transportation manager's snow rules; community planning's weed rules; the forester's rules; the climate office's recycling rules; chs. 32 and 53; the effective date of Ord. 1567-25; and bills after Nov. 24, 2026.
