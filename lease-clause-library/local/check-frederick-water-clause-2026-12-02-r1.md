# Independent check, round 1: Frederick water sub-billing clause and water-leaks sentence (2026-12-02)

Rows: `water-subbilling-disclosure-frederick` (new LEASE_CLAUSE) and `edu-water-leaks-frederick` (one sentence added), in `lease-clause-library/local/local-clauses-CO.csv`. Related rows read: `edu-water-subbilling-frederick`, `utility-submetering-disclosure-co`, `electric-submeter-billing-co`, `utility-deposit-co`, `edu-rubs-uncertainty-co`; `clauseFields.js` (`utility_allocation_method`, `allocation_fee`, `CO_BILLING_FEE`); SOP rules 55 and 56.

Sources read (saved official text): F.M.C. 13-3-319 whole, 13-3-324 to 13-3-326 whole, 13-3-329, 13-1-100 (the Article II definitions) and 13-1-101; C.R.S. 6-1-737(1), (2)(d), (3), (4), (4.5), (5)(a)-(b); C.R.S. 38-12-801 whole to (8).

Summary: 4 serious, 7 minor. The serious ones are the pass-through cap the clause states (too loose for the arrangement the clause itself declares), the administrative fee choices (2% or a flat amount can go over the town's actual-cost cap), the tag and basis (rule 56's own sentence on terms points to CONSTRAINED, and the sister education row was retagged that way), and the water-leaks sentence (the Article's definition of "owner" ties the leak and waste rules to town water).

---

## 1. Text against 13-3-319(b) and the state limits

### S1 (serious): the pass-through cap is the wrong one for a lease where the tenant pays no common-area water

The clause says "Tenant does not pay for any common-area, facility or landscape water" and then "The total Landlord bills to all units for water will not be more than the Town bills Landlord". 13-3-319(b)(2), second sentence: "In the event that the tenants are not responsible for common areas and facilities and/or landscape usage, then the total of all charges for service sub-billed to all units cumulatively shall not exceed the total amount billed by the Town minus common areas and facilities and landscape usage." Because the clause has already said tenants don't pay common-area water, the cap the code sets for that case is the lower one. As written, the clause promises a cap the law doesn't allow here, and a landlord who bills up to that cap breaks (b)(2). The state rule points the same way: 6-1-737(4.5)(a)(III) for a ratio, and (1)(d)(II) with (4)(a) for sub-meters.

Replace:
> The total Landlord bills to all units for water will not be more than the Town bills Landlord, and water charges will be shown separately from each other and from any other utility charge.

with:
> The total Landlord bills to all units for water will not be more than the Town bills Landlord, less the water used in common areas, shared facilities and common landscaping. Water charges will be shown separately from each other and from any other utility charge.

### S2 (serious): an `allocation_fee` choice can print a fee the town forbids

13-3-319(a)(1) caps an administrative fee at "the actual costs incurred by the owner and/or charged by a third-party billing agent, for the calculation and collection of the sub-bill and maintenance of sub-billing records", and bars "the cost of installation, maintenance, or repair of infrastructure used for sub-billing". The choices print "2% of the utility charge" or "a flat amount of {{allocation_fee_flat}} per month" (up to $10 under `CO_BILLING_FEE`). Neither is tied to actual cost. A 2% fee on a large bill, or a $10 flat fee where the real cost is $3, goes over the town's cap, and no field can check that (as the notes say). Leaving it to education means the printed lease can state an unlawful fee. The fix is to cap the fee in the clause itself, so the term stays lawful under both laws whichever choice is picked (the fee is the lower of the two):

Replace:
> Landlord's administrative fee for this billing is {{allocation_fee}}.

with:
> Landlord's administrative fee for this billing is {{allocation_fee}}, but never more than Landlord's actual cost of calculating and collecting the water bill and keeping its records, and never including the cost of installing, maintaining or repairing meters or other billing equipment.

With "none" this reads "is none, but never more than ...". That's harmless but awkward. If the sync can make it conditional, print the cap only when `allocation_fee` isn't `none`: `{{#allocation_fee:percent}}...{{/allocation_fee}}` and `{{#allocation_fee:flat}}...{{/allocation_fee}}`, or a single passage, depending on what the template syntax supports for two values.

### Minor M1: the "exact formula" should cover the whole Town bill, not just usage

13-3-319(a)(7) defines sub-billing as "monthly service charges, usage charges, and surcharges". A sub-meter reading allocates only usage. (b)(1) requires "the exact formula to be used to calculate the tenant's portion of the bill", which includes the fixed monthly charge and any surcharge. The current help text ("a submeter reading times the rate ...") invites an answer that leaves out the service charge. Replace:
> Tenant's share is calculated as follows: {{utility_allocation_method}}.

with:
> Tenant's share of each Town bill, including its monthly service charges, usage charges and any surcharges, is calculated as follows: {{utility_allocation_method}}.

### Minor M2: administrative fee increases (6-1-737(4)(b))

6-1-737(4)(b) bars a fee "that increases by more than two percent over the course of a rental agreement of one year or less, except for the cost of utilities provided to the tenant's dwelling unit". The administrative fee isn't the cost of utilities. `electric-submeter-billing-co` promises "will not increase during a lease term of one year or less by more than 2%". This clause should say the same. Whether a percentage fee that moves with the bill "increases" within (4)(b) is for the courts, and the promise is the cautious course. Add after the fee sentence:
> The administrative fee will not increase during a lease term of one year or less by more than 2%.

### Minor M3: owner-occupied triplex (38-12-801(8))

13-3-319 reaches buildings of three or more units, so an owner-occupied triplex is covered. There, 38-12-801(8)(a) switches off (3)(a)(VI), the 2%-or-$10 allowance. 6-1-737(4)(a)'s exception for fees "in accordance with section 38-12-801(3)(a)(VI)" then arguably has nothing to attach to, and `edu-water-subbilling-frederick` already says the allowance "doesn't apply" there. The 2% and flat choices aren't blocked in that case. With S2's actual-cost cap the clause is closer, but the state question stays open. Cautious course for the app at sync: a `warnWhen` (or a field help line) on `allocation_fee` at an owner-occupied duplex, triplex or accessory dwelling unit: "Where you live in one unit of a duplex or triplex, or on the same lot as an accessory dwelling unit, Colorado's 2% or $10 allowance doesn't apply; the cautious course is no fee." No clause text change.

### Minor M4: dishonored check fees, late fees and records

- (b)(2) lets the owner collect "lawful late fees, dishonored check fees, and a deposit, provided such fees and deposit are disclosed to the tenant in advance and in writing". The clause discloses none, so none can be charged on water unless another lease clause discloses it. That's correct for late fees: 6-1-737(4)(e) bars any fee for overdue non-rent amounts, so the clause is right to leave them out. A returned-payment fee is lawful under the state limits, and the lease's general returned-payment clause, if it covers every payment, is the advance written disclosure. No change; the sync could note this in `edu-water-subbilling-frederick`.
- (b)(4) records are a landlord duty, not part of the (b)(1) explanation. Under rule 55, restating a landlord duty is education, and the education row already covers it. No change.
- Sub-meters versus formula: "Tenant's share is calculated as follows" works for both. No change.

### Minor M5: the itemizing and town-charges sentences restate landlord duties

"water charges will be shown separately ..." ((b)(3)) and "Landlord will not bill Tenant for late charges, interest, penalties, reconnection fees or deposits that Landlord owes the Town" ((b)(2)) aren't part of the (b)(1) written explanation. Rule 55 treats restating a landlord duty as education unless the law requires it in the writing. They're lawful and true, and `electric-submeter-billing-co` makes similar promises, so keeping them is defensible. But they turn a town-code duty into a contract promise the tenant can sue on. Recommendation: keep the pass-through cap sentence (S1's version), because it's part of describing the method, and either keep the other two as drafted (consistent with the electric clause) or drop them and rely on the education row. This is a drafting call for the sync; neither choice is unlawful.

---

## 2. Tag and basis

### S3 (serious): CONDITIONAL/CONSTRAINED, not CONDITIONAL/LEGAL_DUTY; basis CONSTRAINED_TERM

- Rule 56: "text the law requires only if the landlord uses a term (a late fee, a nonrefundable fee) is CONSTRAINED, not REQUIRED". Sub-billing water on top of the rent is a term the landlord chooses. 13-3-319(b) says sub-billing "shall be prohibited unless" the conditions are met. That is the late-fee pattern, not a free-standing duty to inform. Rule 56 also says CONDITIONAL marks a fact about the property, "never the landlord's choice of term". The master meter, three or more units and town water are the facts. Passing water charges to tenants is the term.
- The sister row `edu-water-subbilling-frederick` was retagged on this exact reasoning ("13-3-319 prohibits sub-billing unless its conditions are met, which limits a choice the landlord makes (to sub-bill)" became CONDITIONAL/CONSTRAINED). The clause should match.
- Basis: rule 55's REQUIRED_DISCLOSURE needs "a statute requires the text, or requires it in writing with the lease as the vehicle". 13-3-319(b)(1) requires "a detailed written explanation", with no vehicle named. The 2026-10-24 sync fix on the parent (`utility-submetering-disclosure-co`) moved a permissive "does not prohibit ... if" condition from REQUIRED_DISCLOSURE to CONSTRAINED_TERM. 13-3-319(b)'s "prohibited unless" is the same kind of condition. The clause states the landlord's own method and fee within the town's and the state's limits.
- LEGAL_DUTY isn't absurd: a landlord who sub-bills must give the writing. But rule 56's specific sentence on terms controls, and REQUIRED is clearly wrong, since (b)(1) accepts any writing and (c) disclaims any view on private leases. The clause still works in the app: as CONSTRAINED it's picked by the tenant-paid-utilities answer (`ANSWER_PICKS`) and warns if missing, which reaches the same landlords.

Replacements:
- `rule_type`: `CONDITIONAL/CONSTRAINED`
- `lease_clause_basis`: `CONSTRAINED_TERM: F.M.C. § 13-3-319(b)(1)-(2)`
- In `notes`, replace "CONDITIONAL/LEGAL_DUTY, not REQUIRED: 13-3-319 accepts a separate writing, and (c) says the town makes no determination about a private lease (rule 56)." with "CONDITIONAL/CONSTRAINED, not REQUIRED or LEGAL_DUTY: 13-3-319(b) prohibits sub-billing unless its conditions are met, so the explanation is text the law requires only if the landlord uses a term (rule 56), as for edu-water-subbilling-frederick; it accepts a separate writing, and (c) says the town makes no determination about a private lease. Basis CONSTRAINED_TERM, as for the parent (2026-10-24 sync fix)."

---

## 3. Promises the landlord can't keep; the "no deposit" and "no common-area water" choices

### S4 is under section 4 below. Items for this section:

### Minor M6: applicability must require that the landlord holds the Town account

13-3-319(a)(6): "Owner: The person or entity who has established a billing account with the Town". (a)(9): "Tenant" includes "a person who owns ... a dwelling unit in a multi-family dwelling unit". Take a condominium in a master-metered building where the association holds the account and allocates to unit owners. The association is the 13-3-319 owner, and the unit owner who rents to a tenant isn't. There the first sentence ("water that the Town of Frederick bills to Landlord through a master meter") would be false. The applicability rule at sync should read: property in Frederick; Town water through a master meter serving three or more units or a manufactured home community; **the landlord (or the landlord's billing agent) holds the Town account**; the landlord bills water to the tenant on top of the rent. Where the association holds the account, the state clause and the landlord's own clause apply instead.

The notes' open question "whether 13-3-319 reaches buildings under three units" can be closed. (a)(9) defines "Tenant" only in a multi-family dwelling unit (three or more units, (a)(4)), a multiple use facility or a manufactured home community, and (a)(3)'s master meter is defined over the same three. A duplex or single home is outside the section, as `edu-water-subbilling-frederick` already says. What stays open, and is for the courts: a three-or-more-unit building with a separate Town meter per unit on the landlord's account, re-billed to tenants. (a)(7) ("allocated, using sub-meters or any other allocation method") doesn't name a master meter. The clause's text is limited to a master meter, so it's simply off in that case, which is the cautious course for the clause; the education row could mention it.

### Minor M7: manufactured home community and post-2027 permits

- In a manufactured home community, 38-12-801(4) switches off (3)(a)(VI), so `CO_BILLING_FEE`'s 2%-or-$10 premise doesn't hold, and the Mobile Home Park Act's utility rules weren't read for this row (the education row says so). Cautious course: leave manufactured home communities out of this clause's applicability until that Act is read, or warn as in M3.
- 6-1-737(4.5)(b): for premises built with permits applied for on or after July 1, 2027, water must be metered by the utility or a submeter, so a formula answer to `utility_allocation_method` would be unlawful there. The app can't check the permit date, and no such building is rented yet. Add a backlog note for 2027; no change now.

### "No deposit": sound, one refinement (minor, part of M6's group)

Stating "no deposit" meets (b)(1)'s disclosure of "the existence and amount of any ... required deposit", and avoids the unsettled question of whether a separate water deposit fits C.R.S. 38-12-102.5 and 38-12-103. But many leases in the library also carry `utility-deposit-co` ("Landlord may apply the security deposit to Tenant's unpaid utility charges"), and a tenant reading both could take the security deposit as a "required deposit" for water. Safer wording that's true on every lease:

Replace:
> Landlord requires no deposit for water.

with:
> Landlord requires no deposit for water apart from the security deposit under this Lease.

### "No common-area water": sound

The state bars it under every billing method: ratio, 6-1-737(4.5)(a)(III); sub-meter, (1)(d)(II) ("Dwelling unit" doesn't include common areas) with (4)(a) and (4)(i). The town's permission doesn't loosen that. One wording point: "landscape" alone could be read to cover the tenant's own yard water measured on the unit's sub-meter. That isn't common-area water under state law, and a sub-meter measures "all of the water used in a dwelling unit" ((a)(8)). Replace "Tenant does not pay for any common-area, facility or landscape water." with:
> Tenant does not pay for any water used in common areas, shared facilities or common landscaping.

### Pick-one with the state clause (minor, for the sync)

For a ratio at a Frederick master-metered property, this clause carries everything `utility-submetering-disclosure-co` does (method and fee, satisfying 6-1-737(4.5)(a)(IV) when the clause is in the lease or an addendum). Both on one lease would print the method and fee twice and ask nothing new. Recommend that the local clause hide the state clause where its applicability rule is met (a `supersedes`-style rule scoped to the local jurisdiction, or a shared choice group).

---

## 4. `edu-water-leaks-frederick` sentence

### S4 (serious): the Article's definition of "owner" ties the leak and waste rules to Town water

The new sentence says: "The leak and waste rules aren't limited in their words to town water customers". 13-1-100 opens: "Whenever in this Chapter the words hereinafter defined or construed in this Article are used, they shall, unless the context requires other uses, be deemed to have the following meanings." It defines:
- "Owner means any person or entity owning water-using property."
- "Water-using property means any real estate within or without the Town's service area on which a water using unit is located or intended or desired to be located, that uses or intends to use water from the municipal water system of the Town."

13-3-326(b)(2) ("No customer or owner shall commit water waste") and (b)(1) ("shut off or repaired by the property owner") use that defined term. (b)(1)'s first sentence has no stated subject, but sits in a section headed for "the Town's water resources" ((a)) and is enforced only against the owner. Read with the definition, the rules reach owners of property on Town water. The context doesn't clearly require another meaning: 13-3-325(b) applies its design standards to new development generally, but its enforcement in (e) runs through 13-3-326. So the sentence's premise is wrong, and so is the note's reason for keeping REQUIRED over CONDITIONAL/REQUIRED. Also, 13-1-101(b) says the Town supplies potable water through an agreement with the Central Weld County Water District, so a Frederick address on another provider's service is a real possibility (which the notes say wasn't checked).

Replace:
> These rules are in the town's water utility code. The leak and waste rules aren't limited in their words to town water customers, but the flow restrictor, the shutoff and the charges added to the water bill come with town water service (section 13-3-326(b)(3)).

with:
> These rules are in the town's water utility code, which defines an owner as the owner of property that uses water from the town's water system, so they apply to properties on town water service; the flow restrictor, the shutoff and the charges added to the water bill come with that service (sections 13-1-100 and 13-3-326(b)(3)).

And:
- `rule_type`: `CONDITIONAL/REQUIRED` (applies when the property gets Town water). This reverses the 2026-12-02 evening pilot decision on the water-leaks tag, so Claude Code should read 13-1-100 at sync and record the change in the row's notes and the Frederick log.
- Replace the notes' reasoning sentence "... aren't limited to town water customers, so the tag stays REQUIRED rather than CONDITIONAL/REQUIRED; the remedies in (b)(3) presuppose town service, and the row now says so." with "... use 'owner' and 'customer', and 13-1-100 defines owner as the owner of water-using property, real estate that uses or intends to use water from the Town's system; the rules therefore reach properties on Town water, so the tag is CONDITIONAL/REQUIRED (check 2026-12-02 r1)."
- `last_checked` is still 2026-11-25 though the row was edited 2026-12-02. Set it at sync.

The rest of the paragraph checks out against 13-3-326: the leak-repair duty is "the property owner"'s ((b)(1)), the waste rule binds "customer or owner" ((b)(2)), and the flow restrictor is "at the cost of the property owner" and added to "the property owner's utility bill", with a shutoff "to a property" ((b)(3)). So the cost and the shutoff fall on the property whoever wasted the water.

---

## Resulting clause text (S1, S2, M1, M2 and the two wording refinements applied; M5 left as drafted)

> Landlord bills Tenant for water that the Town of Frederick bills to Landlord through a master meter. Tenant's share of each Town bill, including its monthly service charges, usage charges and any surcharges, is calculated as follows: {{utility_allocation_method}}. Tenant does not pay for any water used in common areas, shared facilities or common landscaping. Landlord's administrative fee for this billing is {{allocation_fee}}, but never more than Landlord's actual cost of calculating and collecting the water bill and keeping its records, and never including the cost of installing, maintaining or repairing meters or other billing equipment. The administrative fee will not increase during a lease term of one year or less by more than 2%. Landlord requires no deposit for water apart from the security deposit under this Lease. The total Landlord bills to all units for water will not be more than the Town bills Landlord, less the water used in common areas, shared facilities and common landscaping. Water charges will be shown separately from each other and from any other utility charge. Landlord will not bill Tenant for late charges, interest, penalties, reconnection fees or deposits that Landlord owes the Town.

Each sentence was checked against 13-3-319(a)-(b) and C.R.S. 6-1-737(4), (4.5) and 38-12-801(3)(a)(VI), (8). It uses no new variable.
