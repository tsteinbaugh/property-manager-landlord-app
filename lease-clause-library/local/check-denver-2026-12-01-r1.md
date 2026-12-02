# [Local law] Denver, independent check round 1 (SOP rule 80), 2026-12-01

Checker: a fresh agent that did not write the rows. I read the rows first, then the sources, and only then the log section "Denver: remaining rows (2026-12-01)". A finding here can be wrong: it may accuse good work as easily as miss bad work, so check each one against the quoted text before you apply it.

Sources read (code export `denver-code.pdf`, current through Ord. 1634-25, printed with `tools/cols.py` in column order):
- pp. 1601-1602: 27-240, read whole.
- pp. 1584-1589: 27-195, 27-203 and art. IX (27-211 to 27-216).
- pp. 725-730: 2-281 to 2-284 and 2-293.
- pp. 658-660: 1-13, 1-14, 1-15.
- pp. 2141-2147: 49-145 to 49-155.
- pp. 2213-2216: 49-551 to 49-558.
- pp. 2598-2607: 57-17 to 57-28 and 57-41 to 57-46.
- pp. 1824-1830: 33-46 to 33-55.
- pp. 1879-1904: 37-1 to 37-18, 37-50 to 37-54 and 37-70 to 37-87 (37-73, 37-74 and 37-80 only skimmed: they cover vehicles).
- C.R.S. 38-12-801 and 31-15-401(1)(c) and (d) (`_state/read`).
- CB 26-0328, the amended bill of June 29, 2026: pp. 1-2 on the page image, pp. 1-5 as text.

Errata are given as exact old to new pairs for `bodyText`, and each old string occurs once in its row. Severity: **ERROR** means the row is wrong, or drops a penalty, deadline or exception. **FIX** means it is imprecise or incomplete. **NOTE** means no change is needed.

## Tags (rule 56): the questions in the brief

- **Education rows tagged REQUIRED (`edu-lease-copy-denver`, `edu-tenant-rights-notice-denver`, `edu-recycling-denver`, `edu-sidewalk-denver`, `edu-weeds-landscaping-denver`): NOTE, keep REQUIRED.** `generate.py` derives the landlord-facing tag (`tag()`) only for LEASE_CLAUSE rows, so an education row's rule_type is never shown and never sets alwaysDefault or defaultOn. In `lease-clauses.csv`, no LANDLORD_EDUCATION row uses LEGAL_DUTY (0 of about 16,000). The state's own rows for duties carried out outside the lease are REQUIRED: the parent `edu-lease-copy-duty-co`, `edu-radon-separate-document-co`, `edu-identity-change-notice-co` and the recycling parent `edu-no-recycling-notice-rule-co`. Retagging only Denver's rows would leave them out of step with the library. Rule 56's REQUIRED/LEGAL_DUTY split governs lease clauses. If Taylor wants it applied to education rows, that would be a library-wide decision, not a Denver fix.
- **`edu-recycling-denver`: FIX (low).** The duty applies only to buildings with eight or more units, manufactured home communities and congregate living (48-130), which are facts about the property. Rule 56 marks such a row CONDITIONAL, and the library uses `REQUIRED/CONDITIONAL` on 131 education rows. Suggested rule_type: `REQUIRED/CONDITIONAL`. Nothing in the app reads it, so this is optional.
- **`city-tenant-rights-notice-denver` LEGAL_DUTY: correct.** 27-240(b) requires the landlord or agent to "provide written notice of tenants' rights and resources on a form provided or approved by the city ... (1) At the time of executing a lease". The notice must be given, but nothing puts it in the lease, and the clause "records that a separate required document was given" (rule 56, the radon-disclosure-co pattern). The tag makes the clause defaultOn for every Denver lease. That is right: (b)(1) has no 30-day limit (unlike (a)) and no exemption.

## edu-lease-copy-denver: 3 errors (1 ERROR, 2 FIX)

The 27-240(a) reading holds: "unless and until such landlord or agent has provided a copy of an executed written lease, in the timeframes and manner set forth in C.R.S. § 38-12-801". The cautious course (copy before move-in) and the sentence that an oral agreement can't meet the rule are supported. The row adds to the parent and doesn't conflict with it. The title is fine.

1. **ERROR: a penalty is dropped.** The row stops at license sanctions. 27-195(d) (art. VIII, Licensing of residential rental property) says: "A residential rental property licensee shall comply with section 27-240 herein." 27-203(a) says: "any person who violates any provision of article VIII of Chapter 27 is also subject to a civil penalty of not more than five thousand dollars ($5,000.00) per violation, per day ... Such violations shall be considered property violations for which the city may assess a lien against the property". The sibling row `edu-tenant-rights-notice-denver` already states this. Its notes call it "an inference", but the chain is direct on the text: 27-195 sits under the "ARTICLE VIII. LICENSING OF" heading (p. 1583). The effective date of Ord. 1567-25 (11-17-25) is not checked.
   - old: `A residential rental licensee who fails to comply may also have the license suspended, revoked or otherwise sanctioned (sections 27-240(d) and 27-200).`
   - new: `A residential rental licensee must comply with section 27-240 (section 27-195(d)), so a licensee's violation can also bring a civil penalty of up to $5,000 per violation, per day, for which the city may assess a lien on the property (section 27-203), and license suspension, revocation or other sanctions (sections 27-240(d) and 27-200).`
2. **FIX: the appeal limb of 2-283(c).** The source says no further citation "for ten (10) days or, if the responsible party appeals, until after the appeal has been heard and the responsible party has not complied with an order of the administrative hearing officer (AHO) within ten (10) days of its issuance or such other time as the AHO has specified." The row's "until an appeal is decided" drops the time to comply after the hearing.
   - old: `or until an appeal is decided, before citing the same violation again (section 2-283(c))`
   - new: `or, if you appeal, until after the appeal is heard and the hearing officer's order hasn't been followed within 10 days or the time the officer sets, before citing the same violation again (section 2-283(c))`
3. **FIX: electronic copy.** 38-12-801(1) says: "A landlord may provide the tenant with an electronic copy of the agreement, unless the tenant requests a paper copy". That is a permission, not a default.
   - old: `the seventh day after the tenant signs, electronic unless the tenant asks for paper.`
   - new: `the seventh day after the tenant signs; an electronic copy is enough unless the tenant asks for a paper one.`
- **NOTE:** I agree with the drafter that the second paragraph of `edu-tenant-rights-notice-denver` repeats 27-240(a) and should be dropped there (see below).

## edu-sidewalk-denver: 4 errors (1 ERROR, 3 FIX)

Supported: 49-551(a) and (b); 49-551.1(a) to (g); 49-145(e)(5), which says cleaning and right-of-way maintenance remain "the obligation of the owner, occupant, agent or lessee"; 49-147, 49-148 and 49-152; and 1-13(b) and (c), which 26-0328 leaves at $999 and 300 days (page image, lines 16-21). The 26-0328 cap for offenses identical to state offenses doesn't reach 49-551. "The duty falls on you and your tenant alike" is also supported by 1-15(a): "An owner shall be held liable for all violations of any such Code, in connection with any land ... owned". The snow clause sentence matches the parent.

1. **ERROR: a rule found in the sections the row says it read whole is dropped.** 49-553 says: "It shall be unlawful for any person to deposit in or litter any street, alley or public place with ... any snow or ice removed from private property." This is the most common snow-clearing violation, and the row is about clearing snow. 49-554 (water discharged onto a sidewalk in freezing weather) is also relevant to ice.
   - old: `Sweeping refuse or other waste into the gutter is also unlawful (section 49-551(b)).`
   - new: `Sweeping refuse or other waste into the gutter is also unlawful (section 49-551(b)), and so is putting snow or ice cleared from private property into a street, alley or other public place (section 49-553) or letting a stream of water run onto a sidewalk, street, alley or gutter in freezing weather (section 49-554).`
2. **FIX: the frontage fee reads as $3.50 for every foot.** 49-147(a)(2) says "an additional excess frontage fee of three dollars and fifty cents ($3.50) for each additional linear foot".
   - old: `plus $3.50 a foot for an account with more than 230 feet of frontage`
   - new: `plus $3.50 for each foot of frontage beyond 230 feet`
3. **FIX: the scope of 49-558.** 49-558(b) covers "Charges of violations of the provisions of this article", which is art. XV (49-551 and following). The service charge sections (49-145 to 49-155) are in art. VI, div. 5. After the paragraph on the charge, "these sections" reads as including them.
   - old: `Violations of these sections are charged in county court (section 49-558).`
   - new: `Violations of sections 49-551 and 49-551.1 are charged in county court (section 49-558).`
4. **FIX: the lien consequence is incomplete.** 49-551.1(e) says the lien is collected "plus interest thereon" and "If the lien remains unsatisfied, the manager of finance shall sell the property involved in the manner prescribed for sales of property for delinquent property taxes."
   - old: `A bill unpaid after 30 days can become a lien on the property, collected like property taxes and ahead of every other lien except liens for general taxes and special assessments (section 49-551.1(b) to (f)).`
   - new: `A bill unpaid after 30 days can become a lien on the property, ahead of every other lien except liens for general taxes and special assessments, collected with interest like property taxes; if it stays unpaid, the property can be sold as for unpaid taxes (section 49-551.1(b) to (f)).`
- **NOTE (optional):** 49-147(c) says "The manager will adopt rules and regulations establishing a rebate program for income-restricted housing and income qualified persons". A sentence on it may help some landlords. 49-551.1(a) is limited to property "abutting a constructed right-of-way", which is implicit in the row.

## edu-weeds-landscaping-denver: 2 errors (1 ERROR, 1 FIX)

Supported: 57-41(a) and (b); 57-42 (the definitions of owner, which includes a tenant, of responsible party, and of private property, which includes the strip to the curb and the alley); 57-43(a) and (b); 57-17 and 57-18(b); 57-20(a); 57-21; 57-23(a) to (c); 57-28; 57-44 (service, 10 days, the one-year effect, entry and warrant limits, the bill, the 30-day appeal, the lien); 57-46. The library sentence matches the parent.

1. **ERROR: a penalty is dropped.** The row lists tree duties from 57-17 to 57-28 but leaves out 57-24, the one with money penalties a landlord or tenant can trigger by pruning a street tree: "It shall be unlawful to injure, damage, destroy, or remove any tree situated upon the public right-of-way ... (1) Any person who shall injure, damage (including by excessive pruning or topping), or destroy (including by failure to maintain) any tree ... shall promptly notify the city forester ... and shall ... repair said damage ... (2) If the city forester deems the tree to be beyond repair, or if the tree has been removed without a permit, the responsible party, shall compensate the City of Denver for the lost monetary value of the tree ... (3) If any person causes removal of any tree ... after being denied a permit to do so, the city forester shall cause a penalty of up to treble damages of the appraised value of said tree to be assessed against the responsible party."
   - old: `Planting or removing a tree in the right-of-way, or injecting pesticide into one, needs a permit from the city forester (section 57-20(a)).`
   - new: `Planting or removing a tree in the right-of-way, or injecting pesticide into one, needs a permit from the city forester (section 57-20(a)). Injuring, damaging or removing a right-of-way tree is unlawful, including excessive pruning or topping, or letting it die for lack of care: whoever does it must promptly tell the city forester and repair the damage as ordered, and if the tree is beyond repair or was removed without a permit, the responsible party pays the city its appraised value, or up to three times that if it was removed after a permit was denied (section 57-24).`
2. **FIX: a deadline and the offense are dropped.** 57-27(a) says "It shall be unlawful for any person to fail or refuse to obey an order of the manager of parks and recreation or the city forester ... within the time specified in the order." 57-27(d) says "Any person subject to an order of the city forester may appeal the order to the manager of parks and recreation within fifteen (15) days of the order. Any appeal ... must be in writing."
   - old: `If a forester's order isn't followed in time, the city may do the work`
   - new: `Disobeying a forester's order is unlawful, and an order can be appealed in writing to the manager of parks and recreation within 15 days (section 57-27(a) and (d)). If an order isn't followed in time, the city may do the work`
- **NOTE:** 57-44(c)'s bill also covers "storage" (the row lists hauling, disposal and contractor costs). 57-46(a) also lets the city sue for an injunction and recover its costs. Neither is needed.

## edu-short-term-rental-denver: 3 errors (all FIX)

Supported: 33-46(5) and (6); 33-47; 33-48(a)(3) and (4); 33-49(a) to (f); 33-50; 33-51; 33-52(a); 33-53(a) and (b); 33-54(a); 33-55(a). The subletting clause sentence matches the parent (`no-sublet-assign`). CONSTRAINED is reasonable.

1. **FIX: the wrong section is cited for the host's penalty.** 33-49(h) applies only to booking services: "In addition to the general penalty provided for in D.R.M.C. sec. 1-13(a), a booking service provider who violates subsection (f) or (g) of this section shall be subject to a civil penalty of one thousand dollars ($1,000.00) per violation per day." The host is prosecuted because 33-47 and 33-49 declare the acts "unlawful", which makes them criminal under 1-13(a), with the penalty in 1-13(b).
   - old: `A violation by the host can be prosecuted under the city's general penalty (sections 1-13 and 33-49(h)).`
   - new: `A violation by the host can be prosecuted under the city's general penalty (section 1-13).`
2. **FIX: an exception in the definition is dropped.** 33-46(6) says a short-term rental "does not include a facility licensed pursuant to article I of chapter 26 or article II of chapter 33".
   - old: `for pay, for less than 30 consecutive days (D.R.M.C. section 33-46(6)).`
   - new: `for pay, for less than 30 consecutive days, other than a facility licensed under chapter 26, article I or chapter 33, article II of the code (D.R.M.C. section 33-46(6)).`
3. **FIX: renewal is dropped.** 33-52(d) says "Except where the director has received a complete renewal application along with the requisite fees, it shall be unlawful for any person to operate a short-term rental after the expiration date". Under 33-52(b), a renewal must include any notice of violation the host received.
   - old: `A license lasts one year and can't be transferred to another person or place (sections 33-51 and 33-52).`
   - new: `A license lasts one year and can't be transferred to another person or place, and operating after it expires is unlawful unless the city already has a complete renewal application and fees (sections 33-51 and 33-52).`
- **NOTE:** the lodger's tax account number is an application requirement (33-48(a)(4)), not an operating duty. Listing it under "Whoever holds the license must" is acceptable.

## edu-public-nuisance-denver: 5 errors (2 ERROR, 3 FIX)

Supported: the 37-50(c) list, summarized with "includes"; 37-51; 37-53(a) to (d); 37-70(e); 37-72(f) and (p); 37-75(a), (c) and (c)(6)d; 37-77; 37-78(c); 37-79(a)(1) and (2); 37-71(c) and (l); 37-83; 31-15-401(1)(c). On 26-0328, the class lists in new 1-14 don't name ch. 37, and 37-51 has no identical state offense, so 1-13(b) stands.

1. **ERROR: an exception to the $2,000 judgment is dropped.** 37-70(b) says owners "will be granted relief from the strict application of the mandatory closure and civil judgment remedies provided in subsections 37-79(a)(1), 37-80(a)(1), and 37-82(a)". That covers an owner without privity who took all reasonable steps to keep the trespasser out, reported the crime immediately and cooperated with law enforcement. It also covers an owner with privity (a landlord with a tenant) who "shows that all reasonable steps were taken to prevent the proscribed use of the property" and neither took part nor knew or should have known. The row gives the non-involved owner relief for closure only, then says flatly that "Each defendant also owes a $2,000 civil judgment".
   - old: `Each defendant also owes a $2,000 civil judgment, which is a lien on the property (section 37-82).`
   - new: `Each defendant also owes a $2,000 civil judgment, and the city has a lien on the property for the total (section 37-82). An owner who took all reasonable steps to prevent the crimes and neither took part nor knew or should have known (for an owner with no tie to the offender, such as a trespasser: who took all reasonable steps to keep them out, reported it at once and cooperated with the police) is granted relief from the strict application of the mandatory closure and the civil judgment (section 37-70(b)).`
2. **ERROR: a process word in landlord text, and a protection stated too widely.** "(see the state row)" is team jargon ("row"). The state protection in `edu-nuisance-co` covers penalizing "a tenant for calling the police or for emergency assistance in a situation involving domestic violence, domestic abuse, unlawful sexual behavior or stalking", not every call for help.
   - old: `and for calls for police or emergency help (see the state row).`
   - new: `and for tenants who call the police or for emergency help about domestic violence, domestic abuse, unlawful sexual behavior or stalking (see Colorado's rules on municipal nuisance fines).`
3. **FIX: closure costs, release conditions and the receivership alternative are dropped.** 37-79(a)(1) says: "The court shall order the defendants to provide for the maintenance, environmental clean-up, sanitation, utilities, insurance, and security of the property during the period of closure. a. At the end of the closure period, the real property shall be released to the owner only upon; 1. Payment of all expenses incurred by the city ... 2. Payment of all civil judgments under section 37-82; and 3. Execution by all owners ... of a complete and unconditional release of the city". 37-79(c) says "The court may order, where the city so requests, in lieu of closure of real property, that the real property be placed into a special receivership ... for a period not less than one (1) year and not more than three (3) years".
   - old: `even a non-involved owner may be ordered to follow the city's abatement plan for one to three years (section 37-79(a)).`
   - new: `even a non-involved owner may be ordered to follow the city's abatement plan for one to three years (section 37-79(a)). During a closure the defendants must pay for the property's upkeep, utilities, insurance, clean-up and security, and it is released only after the city's costs and the civil judgments are paid and every owner signs a release of the city (section 37-79(a)(1)). At the city's request, the court may instead put the property in a receivership for one to three years (section 37-79(c)).`
4. **FIX: the list of notice exceptions is incomplete.** 37-72(p)(3) has five, at the coordinator's sole discretion: "a. ... immediate threat to public health, safety, or welfare; b. Notice would jeopardize a pending investigation ...; c. Notice could result in sale, transfer, encumbrance or destruction of the property; d. Other emergency circumstances exist; or e. The owner and holder of the last recorded deed of trust have been notified in writing within the last one hundred twenty (120) days". The row lists three, as if that were the whole list.
   - old: `but it may skip that notice in emergencies, to protect an investigation, or if it gave you written notice within the past 120 days.`
   - new: `but it may skip that notice if the nuisance is an immediate threat or there's another emergency, if notice would put an investigation at risk or could lead to the property being sold, transferred, encumbered or destroyed, or if it gave you and the lender written notice within the past 120 days.`
5. **FIX: a deadline is dropped, and a scope is imprecise.** 37-85 says "Actions under this article III of chapter 37 shall be filed no later than one (1) year after the public nuisance or the last in a series of acts constituting the public nuisance occurs." Also, 37-70(d) covers "This article of chapter 37", which is art. III, the civil case, not art. II.
   - old: `Fixing the problem after a notice is no defense (section 37-72(p)).`
   - new: `Fixing the problem after a notice is no defense (section 37-72(p)). The case must be filed within one year after the nuisance, or the last act in a series, occurs (section 37-85).`
   - old: `and Denver's article doesn't authorize anything state law expressly prohibits (section 37-70(d)).`
   - new: `and Denver's civil abatement article doesn't authorize anything state law expressly prohibits (section 37-70(d)).`

## city-tenant-rights-notice-denver: OK

The text says: "Before signing this Lease, Tenant received from Landlord a separate copy of the City and County of Denver's written notice of tenants' rights and resources, on the form the city provides or approves, and Tenant acknowledges receipt of it." This matches 27-240(b)(1) ("At the time of executing a lease") under the app's convention that "before signing" means at the signing. The title names no jurisdiction. The tag (LEGAL_DUTY) and basis are right, as explained above, and there is no research text in the body.

- **NOTE:** the duty is the "landlord or agent"'s. "from Landlord" is fine when an agent hands it over, since the agent acts for the landlord, and it follows the radon clause.
- **NOTE:** the product question in the notes (a clause, or a "Give the tenant" entry, or both) is Taylor's.

## edu-tenant-rights-notice-denver (existing row, the tag question): tag OK, 1 FIX

- Keep rule_type REQUIRED (see Tags).
- **FIX (the duplicate the drafter flagged):** drop the second paragraph, since `edu-lease-copy-denver` now states 27-240(a).
  - old: `For a new occupancy of more than 30 days for valuable consideration, no one may move in until you or your agent has provided a copy of an executed written lease, in the time and manner state law sets (section 27-240(a); C.R.S. 38-12-801).\n\n` (with the blank line after it)
  - new: (empty)
- **NOTE:** the notes call the $5,000 penalty through 27-195(d) "an inference". It reads directly from 27-195(d) and 27-203(a) (both quoted above), so that note can be updated.
- **NOTE:** art. IX's former disclosure section 27-215 was repealed by Ord. 617-22, and its editor's note says "Similar provisions can now be found in § 27-240." No second Denver disclosure duty is hiding there.

## edu-recycling-denver (existing row, the tag question)

REQUIRED is consistent with the library. Optionally use REQUIRED/CONDITIONAL (see Tags). I did not re-check the content: it was outside this brief.

## What held, and what I couldn't reach

- **Held:** every citation and subsection number in the six rows matches the sections I read, apart from the 33-49(h) citation above. No row conflicts with its parent state row, and every row only adds to it. No title names a jurisdiction. Apart from "(see the state row)", the bodies carry no research or process words.
- **Not reached (as the rows' notes say):** Denver Zoning Code 11.8.10; the transportation manager's snow rules; community planning's weed rules; the forester's rules; chs. 32 and 53; the signed text of 26-0328; bills after Nov. 24, 2026; the effective date of Ord. 1567-25 (27-203).
