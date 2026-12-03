# Independent check, round 3 (last): Frederick water sub-billing clause (2026-12-02)

Row: `water-subbilling-disclosure-frederick` in `lease-clause-library/local/local-clauses-CO.csv`, as edited after round 2 (`check-frederick-water-clause-2026-12-02-r2.md`: m1 three passages, m2 "not counting any administrative fee").

Code read: `backend/src/lib/clauseVariables.js` (`PASSAGE`, `choosePassages`, `expandChoices`, `substituteVariables`, `pickedValues`, `formatField`, `isHiddenBlank`, `clauseBlanks`, `clauseTerms`); `backend/src/lib/clauseFields.js` (`VARIABLE` tag reader, `allocationFee`, `allocationFeeFlat`, `CO_BILLING_FEE`, `utilityAllocationMethod`).

Sources read (saved official text): F.M.C. 13-3-319 whole (`frederick-fixed.txt`); C.R.S. 38-12-801(1)-(3) (`crs2026-title-38.txt`); C.R.S. 6-1-737(1), (2)(d), (3), (4), (4.5) (`crs2026-title-06.txt`).

**Result: clean. No serious and no minor findings.**

---

## 1. Rendering and passage syntax

Rendered by running the body text through `choosePassages`' logic for each answer:

- **none:** "... Tenant does not pay for any water used in common areas, shared facilities or common landscaping. Landlord charges no administrative fee for this billing. Landlord requires no deposit for water ..." Reads correctly. Satisfies 13-3-319(b)(1)'s "existence ... of any administrative expense" by stating there is none.
- **percent:** "Landlord's administrative fee for this billing is 2% of Tenant's share of each Town bill, but never more than Landlord's actual cost ... The administrative fee will not increase during a lease term of one year or less by more than 2%." Tenant's share is never more than the amount Landlord was billed, so the fee is within 38-12-801(3)(a)(VI)(A)'s 2%; the actual-cost and no-equipment-cost words restate 13-3-319(a)(1). The percentage-versus-increase-promise question was settled in round 1 (for the courts; the promise is the cautious course) and isn't raised again.
- **flat:** "... is a flat amount of $X.XX per month, but never more than Landlord's actual cost ..." `allocation_fee_flat` resolves: the passage's inner text keeps `{{allocation_fee_flat}}`, and `substituteVariables` fills it afterward from the money field (formatted as `$10.00`). `CO_BILLING_FEE` refuses more than $10, meeting 38-12-801(3)(a)(VI)(A)'s ten-dollar alternative. If left blank it warns and prints as a line (a non-Required clause), per the app's blank rule; the field's `showIf` (allocationFee = flat) is met whenever this passage prints.
- **unanswered:** all three passages drop and the first is replaced by one `{{allocation_fee}}` (the body has no bare `{{allocation_fee}}`), which prints as a blank line between the common-area and deposit sentences. `clauseBlanks` sees it as a choice field, so it holds the PDF; that text never reaches a signed lease.

Syntax as the code expects:
- Each passage opens `{{#allocation_fee:<value>}}` with a single value (`none`, `percent`, `flat`, all real option values in `choice(...)`) and closes `{{/allocation_fee}}`.
- `PASSAGE`'s inner text excludes only `{{#allocation_fee:` and `{{/allocation_fee}}`, so `{{allocation_fee_flat}}` inside the flat passage doesn't end it early; the three passages match separately, in order.
- `pickedValues` gives the raw stored value, which matches the tag values exactly. Only one passage prints, so the "either 2% or $10, but not both" rule of 38-12-801(3)(a)(VI)(A) holds.
- `clauseFields.js`' `VARIABLE` reader and `clauseTerms` both read the `#allocation_fee` tag name, so the choice is asked under the clause, and `allocationFeeFlat` comes along as its follow-up.

## 2. The other sentences

- "Landlord bills Tenant for water that the Town of Frederick bills to Landlord through a master meter." Matches 13-3-319(a)(3), (6), (7).
- "Tenant's share of each Town bill, including its monthly service charges, usage charges and any surcharges, is calculated as follows: {{utility_allocation_method}}." (a)(7) and (b)(1)'s exact formula; 6-1-737(4.5)(a)(IV)'s disclosure in the rental agreement. `utilityAllocationMethod` has no `showIf`, so it is never hidden to an empty string.
- "Tenant does not pay for any water used in common areas, shared facilities or common landscaping." (b)(1)'s common-area disclosure; consistent with 6-1-737(4)(i) and (4.5)(a)(III).
- "Landlord requires no deposit for water apart from the security deposit under this Lease." (b)(1)'s "required deposit" disclosure; (b)(2) lets the owner take a deposit only if disclosed, and none is.
- "The total Landlord bills to all units for water will not be more than the Town bills Landlord, less the water used in common areas, shared facilities and common landscaping, not counting any administrative fee." (b)(2), second and last sentences; 6-1-737(4.5)(a)(I). The trailing phrase can only attach sensibly to the units' total (the Town bill carries no administrative fee), so placing it at the end doesn't change the meaning.
- "Water charges will be shown separately from each other and from any other utility charge." (b)(3), first sentence.
- "Landlord will not bill Tenant for late charges, interest, penalties, reconnection fees or deposits that Landlord owes the Town." (b)(2), third sentence.
- Nothing in the clause calls water charges rent (38-12-801(3)(a)(V)) or adds a late fee on them (6-1-737(4)(e)); with no late fee disclosed, (b)(2) also bars one.

Nothing else found. The sync items in the notes (applicability tied to the Town account holder, the owner-occupied triplex warning, manufactured home communities, hiding `utility-submetering-disclosure-co`, the 2027 metering rule) are unchanged and still accurate. The notes need a round 3 line at sync.
