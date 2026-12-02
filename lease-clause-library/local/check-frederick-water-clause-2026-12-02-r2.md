# Independent check, round 2: Frederick water sub-billing clause and water-leaks row (2026-12-02)

Rows: `water-subbilling-disclosure-frederick` (LEASE_CLAUSE) and `edu-water-leaks-frederick`, in `lease-clause-library/local/local-clauses-CO.csv`, as edited after round 1 (`check-frederick-water-clause-2026-12-02-r1.md`). Related rows read: `edu-water-subbilling-frederick`; `utility-submetering-disclosure-co`, `electric-submeter-billing-co` and `utility-deposit-co` in `lease-clauses.csv`; `clauseFields.js` (`allocationFee`, `allocationFeeFlat`, `CO_BILLING_FEE`, `utilityAllocationMethod`); the `{{#name:value}}` passage code in `clauseVariables.js`; SOP rule 56.

Sources read (saved official text): F.M.C. 13-1-100 (the Article II heading and every definition), 13-1-101, 13-3-319 whole, 13-3-325 whole, 13-3-326 whole; C.R.S. 6-1-737(1), (2)(d), (3), (4), (4.5), (5)(a)-(b); C.R.S. 38-12-801(3)(a)(VI).

**Summary: no serious findings. 3 minor.** Every round 1 fix was applied as written and is right against the source. The clause reads correctly, and stays lawful, with each `allocation_fee` choice. The leak row's new sentence and its CONDITIONAL/REQUIRED tag are right under 13-1-100.

---

## 1. Round 1's fixes, checked

- **S1 (pass-through cap).** "will not be more than the Town bills Landlord, less the water used in common areas, shared facilities and common landscaping" matches 13-3-319(b)(2), second sentence ("shall not exceed the total amount billed by the Town minus common areas and facilities and landscape usage"). It fits the clause's own statement that the tenant pays no common-area water, and C.R.S. 6-1-737(4.5)(a)(I), (III). Correct.
- **S2 (actual-cost cap).** "never more than Landlord's actual cost of calculating and collecting the water bill and keeping its records, and never including the cost of installing, maintaining or repairing meters or other billing equipment" restates 13-3-319(a)(1) ("calculation and collection of the sub-bill and maintenance of sub-billing records"; "installation, maintenance, or repair of infrastructure used for sub-billing"). It is no wider and no narrower. With `CO_BILLING_FEE` ($10) and the "2%" wording, the fee is the lower of the town and state limits whichever choice is picked. Correct.
- **S3 (tag and basis).** `CONDITIONAL/CONSTRAINED` and `CONSTRAINED_TERM: F.M.C. § 13-3-319(b)(1)-(2)` follow rule 56: (b) says sub-billing "shall be prohibited unless" the conditions are met, which makes this text the law requires only if the landlord uses a term; CONDITIONAL marks the facts (Town master meter, three or more units). This matches `edu-water-subbilling-frederick`. Correct.
- **M1 (whole Town bill).** "including its monthly service charges, usage charges and any surcharges" is (a)(7)'s list, word for word in substance. Correct.
- **M2 (fee increase).** C.R.S. 6-1-737(4)(b): a landlord shall not require a tenant to pay a fee "That increases by more than two percent over the course of a rental agreement of one year or less, except for the cost of utilities provided to the tenant's dwelling unit". The clause says "will not increase during a lease term of one year or less by more than 2%". That matches: the administrative fee isn't the cost of utilities, so the exception doesn't reach it, and the clause promises nothing for a lease over a year, as the statute doesn't. The words are the same as `electric-submeter-billing-co`'s. Correct.
- **M6 refinements.** "apart from the security deposit under this Lease" is consistent with `utility-deposit-co`, which holds any utility payment as part of the security deposit and lets the landlord apply it to unpaid utility charges. The security deposit's amount is stated in the lease, so (b)(1)'s "existence and amount of any ... required deposit" is met on either reading. "common areas, shared facilities or common landscaping" no longer reaches the tenant's own yard water on the unit's sub-meter ((a)(8)). Correct.
- **Sentences kept (M5).** "shown separately from each other and from any other utility charge" is (b)(3). "will not bill Tenant for late charges, interest, penalties, reconnection fees or deposits that Landlord owes the Town" is (b)(2), third sentence. Both are accurate.
- **No (b)(1) element is missing:** the exact formula (`utility_allocation_method`, with M1's framing), whether and how the tenant pays common-area water (no), the administrative fee's existence and amount, and the deposit (none apart from the security deposit).

## 2. The clause with each `allocation_fee` choice

- **percent:** "...is 2% of the utility charge, but never more than Landlord's actual cost ... The administrative fee will not increase ... by more than 2%." This is lawful and reads correctly. Round 1 already treated the tension between a percentage fee and the increase promise as a question for the courts, with the promise as the cautious course, so it isn't raised again. See m1 for a wording point.
- **flat:** "...is a flat amount of $X per month, but never more than Landlord's actual cost ..." This is lawful and reads correctly. `CO_BILLING_FEE` refuses more than $10.
- **none:** "...is none, but never more than Landlord's actual cost ..., and never including the cost of installing ... The administrative fee will not increase ...". This is true and lawful, and nothing in it is false or a promise the landlord can't keep. It reads awkwardly, as round 1 noted. m1's fix removes the awkwardness.

## 3. `edu-water-leaks-frederick`

- **New sentence:** "These rules are in the town's water utility code, which defines an owner as the owner of property that uses water from the town's water system, so they apply to properties on town water service; the flow restrictor, the shutoff and the charges added to the water bill come with that service (sections 13-1-100 and 13-3-326(b)(3))."
  - 13-1-100 is the first section of Chapter 13, Article II ("Water Utility"), and its definitions apply "Whenever in this Chapter" the words are used, "unless the context requires other uses". 13-3-325 and 13-3-326 are in the same Article. "Owner means any person or entity owning water-using property." "Water-using property" means real estate "that uses or intends to use water from the municipal water system of the Town".
  - The sentence's paraphrase drops "or intends to use" and "within or without the Town's service area". For a rented home that already has water, neither changes anything, so the sentence isn't wider than the source. 13-3-326(b)(3)'s flow restrictor is at the property owner's cost and added to "the property owner's utility bill", and the shutoff is "of water service to a property". Both presuppose Town service, as the sentence says. Correct.
- **Tag `CONDITIONAL/REQUIRED`:** whether the property is on Town water is a fact about the property, not a term the landlord chooses (rule 56). When that fact holds, the leak-repair and waste duties bind the owner ((b)(1), (b)(2)). 13-1-101(b) (the Town supplies water through its agreement with the Central Weld County Water District) makes another provider at a Frederick address possible, so CONDITIONAL is needed. Correct.
- **Title** "Repairing Water Leaks Within Seven to Ten Days of Notice" fits 13-3-325(e) (seven days, residential irrigation) and 13-3-326(b)(1)-(2) (ten days). It names no jurisdiction.
- **Notes:** they record the reversal, the reading of 13-1-100 and the open provider question, and `last_checked` is 2026-12-02. Nothing more is owed.

---

## 4. Minor findings

### m1 (minor): the fee sentence with "none", and what "2% of the utility charge" is 2% of

Two small points in one sentence.

1. With "none", the cap and increase sentences are surplus, as section 2 shows.
2. In this clause, "2% of the utility charge" can be read as 2% of the whole master-meter bill the Town sends Landlord, which is literally "the amount that the landlord was billed" (C.R.S. 38-12-801(3)(a)(VI)(A)). S2's actual-cost cap keeps it lawful anyway, but the tenant can't tell the amount from the lease. The shared choice wording can't be changed for this clause alone, because `utility-submetering-disclosure-co` uses it.

The passage syntax (`{{#name:value}}`, one value per passage; when the choice is unanswered, one blank stands for it, `clauseVariables.js` `choosePassages`) handles both points without a new variable.

Replace:
> Landlord's administrative fee for this billing is {{allocation_fee}}, but never more than Landlord's actual cost of calculating and collecting the water bill and keeping its records, and never including the cost of installing, maintaining or repairing meters or other billing equipment. The administrative fee will not increase during a lease term of one year or less by more than 2%.

with:
> {{#allocation_fee:none}}Landlord charges no administrative fee for this billing.{{/allocation_fee}}{{#allocation_fee:percent}}Landlord's administrative fee for this billing is 2% of Tenant's share of each Town bill, but never more than Landlord's actual cost of calculating and collecting the water bill and keeping its records, and never including the cost of installing, maintaining or repairing meters or other billing equipment. The administrative fee will not increase during a lease term of one year or less by more than 2%.{{/allocation_fee}}{{#allocation_fee:flat}}Landlord's administrative fee for this billing is a flat amount of {{allocation_fee_flat}} per month, but never more than Landlord's actual cost of calculating and collecting the water bill and keeping its records, and never including the cost of installing, maintaining or repairing meters or other billing equipment. The administrative fee will not increase during a lease term of one year or less by more than 2%.{{/allocation_fee}}

This narrows the percent fee and changes no other claim. If the sync would rather keep `{{allocation_fee}}`, the current text is lawful as it stands.

### m2 (minor): the pass-through cap should say it doesn't count the administrative fee

13-3-319(b)(2), last sentence: the administrative fee and the other fees "are in addition to the amount billed for water service and are therefore not included in the calculation of pass-through maximum billed amounts." The clause's "The total Landlord bills to all units for water" can be read, against the drafter, to include the fee. On that reading, any fee added to a full allocation breaks the cap the clause promises.

Replace:
> The total Landlord bills to all units for water will not be more than the Town bills Landlord, less the water used in common areas, shared facilities and common landscaping.

with:
> The total Landlord bills to all units for water, not counting any administrative fee, will not be more than the Town bills Landlord, less the water used in common areas, shared facilities and common landscaping.

(With m1 applied and "none" picked, the added words are harmless.)

### m3 (minor, notes only): a stale phrase in the clause's notes

The notes still say "No independent check yet." right before the round 1 summary.

Replace:
> No independent check yet. Round 1 (check-frederick-water-clause-2026-12-02-r1.md)

with:
> Round 1 (check-frederick-water-clause-2026-12-02-r1.md)

and add a round 2 line at sync.

---

Nothing else found. The open sync items in the clause's notes (applicability requiring the Town account holder, the owner-occupied triplex warning, manufactured home communities, hiding `utility-submetering-disclosure-co`, the 2027 metering rule) are unchanged and still accurate.
