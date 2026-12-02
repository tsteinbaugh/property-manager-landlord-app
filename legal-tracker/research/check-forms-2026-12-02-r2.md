# [Court research] Independent check, round 2: `staging/forms.csv` (2026-12-02)

The checker didn't write the rows and didn't do round 1. Each row was read before the decision log's fix list. Sources read:
- Form PDFs in `~/court-corpus-build/CO/forms/` (pdftotext raw, layout and default; bbox for the JDF 99 B/C footers and the JDF 205 fee grid).
- C.R.S. 2026 13-40-104 (whole, with (5)), -106, -107, -107.5, -108, -113.5; 38-12-1302, -1303.
- Rule Change 2001(16): pp. 1, 7, 8, 13 and 14 rendered at 150 dpi, so the strikes are visible.
- A scan of the later rule changes in `~/court-corpus-build/CO/rules/` for small claims rules 503-520.

What checked out across all 22 rows:
- Every quote segment matches the form text. The few apparent misses were line-break hyphens and checkbox glyphs.
- Every revision date matches the form's footer.
- Every source URL matches `SOURCES.txt`.
- Every `lease_row` id exists in `lease-clauses.csv`.
- No row treats a form instruction as binding where the statute or rule differs.

Result: no serious errors. 3 of the 12 edited rows need minor fixes (jdf99c-grounds-and-proof, jdf251-removal, jdf252-interrogatories), and so does 1 unedited row (jdf256-attorney-notice). The round isn't clean, so a round 3 is allowed.

---

## Edited rows

**crt-co-form-jdf99b-nonrenewal-periods: OK.** The new gap (3) matches 38-12-1302(1)(b): "owner or master tenant lives in and maintains the residential premises"; "the residential premises or the owner's adjacent property". The period table matches 13-40-107(2)(a)-(e).

**crt-co-form-jdf99b-substantial-repeat: OK.**
- 13-40-104(1)(e.5)(II) checks out: 10 days, 5 for an exempt residential agreement and 3 for employer-provided housing. So does 104(5)(d).
- 104(4)(a) names (1)(e.5).

**crt-co-form-jdf99b-99c-service: OK.**
- 13-40-108(1) names notices under "13-40-104, 38-12-202, 38-12-204, or 38-12-1303" and not 13-40-107.
- 108(2) was amended by HB 25-1168, effective August 6, 2025.
- JDF 99 A (R: September 4, 2025) has the three-attempt and certified-mail text.

**crt-co-form-jdf99b-99c-required-statements: OK.**
- The rule now credits the written-notice step to the form. 13-40-106(2) says only "has a right to mediation".
- 106(3) is quoted correctly.
- The footer placement is confirmed: "English Version" sits at y≈746 of 792 on page 1 of both forms.
- 106(1)-(4) are scoped to notices under "13-40-104 or 38-12-1303", as the row says.

**crt-co-form-jdf99c-grounds-and-proof: minor fix (notes).** The reworded late-payment clause matches the form and 1303(3)(f)(II). The notes' list of conditions the form leaves out misses two:
- (a) 1303(3)(f)(I): the late payments must number "more than two times during the period of the rental agreement". The form says only "late with more than two rent payments".
- (b) 1303(3)(c)(I)(C): "No substantially equivalent unit is vacant and available to house the landlord or the landlord's family member in the same building". This isn't limited to units the landlord owns. The form's "owned by the Landlord" (and the rule's "the landlord owns") is narrower.

Fix: in the notes, after "(3)(f)(III) excludes a payment made within the 13-40-104(1)(d) cure period", add: "; (3)(f)(I) counts late payments only "during the period of the rental agreement"; and (3)(c)(I)(C) asks whether a "substantially equivalent unit is vacant and available ... in the same building", not only one the landlord owns". Optionally, in the rule, change "(no similar vacant unit the landlord owns in the building)" to "(no substantially equivalent unit vacant and available in the same building)".

**crt-co-form-jdf99c-who-is-exempt: OK.** The master tenant and the premises-or-adjacent-property test now match 1302(1)(b).

**crt-co-form-jdf103-filing-and-service: OK.** The rule's 48-hour wording now matches 13-40-113.5(1)(a): within 48 hours, "the court has discretion". The form's Sec. 6 says "at least 48 hours before an event". The section numbers (5, 6, 9, 10, 11) are confirmed.

**crt-co-form-jdf108-documents-96-hours: OK.** `edu-tenant-records-co` (CO, active) covers keeping habitability records, a court ordering them when habitability is raised as a defense, and sanctions for repeated failure. It fits.

**crt-co-form-jdf205-motion-to-waive: OK.** The fee list is a three-column grid:
- Row 1: Filing, Reasonable Copy, Jury.
- Row 2: eFiling and eService, Form and Instruction.

Read across the rows (raw and layout modes), the old quote was contiguous. Read down the columns (default mode), eFiling comes between Copy and Jury. Either way, the added "[...]" doesn't misquote, so no change is needed.

**crt-co-form-jdf1337-mediation-certificate: OK.** The caption says "Petitioner/Plaintiff" and "Respondent/Defendant". Sec. 1 says "Mediator. Petitioner. Respondent/Co-Petitioner."

**crt-co-form-jdf251-removal: minor fix (rule).**
- The notes are right. The p. 14 image shows all of old 520(b), "pursuant to form JDF-251", struck. Rule 508(c)(2) on the p. 8 image names no form. No later rule change in the corpus touches 508.
- The rule, though, ties the deadline and the fee to JDF 251 ("filing it with the answer and counterclaim at least seven days before ... with the other court's filing fee"). Rule 508(c)(2) ties them to the counterclaim. The defendant must "file the counterclaim together with the answer ... at least seven days before the FIRST SCHEDULED TRIAL date and request in the answer that the action be REMOVED". "Upon filing the answer and counterclaim, the defendant shall tender the ... filing fee for a complaint IN THE COURT TO WHICH THE CASE HAS BEEN REMOVED". JDF 251 itself says the defendant "have/has requested" removal, so it records a request already made.

Fix, rule, first sentence: "If the tenant (defendant) in a landlord's small claims case has a counterclaim over the small claims limit, the tenant may have the case removed to county or district court under C.R.C.P. 508(c)(2). The tenant files the counterclaim with the answer at least seven days before the first scheduled trial date, asks in the answer for removal and pays the other court's complaint filing fee. JDF 251 is the notice of that request."

**crt-co-form-jdf252-interrogatories: minor fix (notes).** The p. 13 image confirms that "JDF-252(a), JDF-252(b), and JDF-252(c)" are struck from 518(a), which keeps "pursuant to forms appended to these rules" for a debtor "if present in court" at judgment. 518(b)(2) names no form. The rule's facts all check against 252A/252B: the alternatives on 252A; the creditor's oath and balance on 252B; the notary or clerk; service by mail, certified mail or Rule 304; contempt with "a fine or jail".

What the notes miss: JDF 252A's motion and order both cite "Rule 518(a)" for a later motion on a judgment that "remains unsatisfied". But 518(a), as the notes say, covers a debtor present in court at judgment. A post-judgment order to answer fits 518(b)(2).

Fix: in the notes, after "which 252B cites with 517", add: "JDF 252A's motion and order cite "Rule 518(a)" for a later motion on an unsatisfied judgment, though 518(a) covers a debtor present at judgment and the post-judgment order is 518(b)(2); the rule controls."

## Rows not edited (light look)

**crt-co-form-jdf99c-move-out-date: OK.** 1303(3)(a)-(d) and (f) use "at the end of the term" and (3)(e) doesn't; (3)(c)(II) gives 45 days.

**crt-co-form-jdf103-defenses-checklist: OK.**

**crt-co-form-jdf103-mediation-defense: OK.**

**crt-co-form-jdf105-remote-48-hours: OK.** R: January 2, 2023 is confirmed.

**crt-co-form-jdf106a-terms: OK.** R: January 11, 2024 is confirmed.

**crt-co-form-jdf106a-suppression-choice: OK.**

**crt-co-form-jdf107b-judgment-order: OK.** R: February 9, 2024 is confirmed.

**crt-co-form-jdf107b-interrogatories: OK.**

**crt-co-form-jdf206-order-installments: OK.** R: August 20, 2024 is confirmed.

**crt-co-form-jdf256-attorney-notice: minor fix (notes).** The notes say "the 2001 text had 'upon payment of the appropriate docket fee'". The p. 14 image shows Rule Change 2001(16) struck that phrase from 520(b), along with "and only upon the ground that the defendant desires...". So the phrase was in the text before 2001, not in the 2001 text.

Fix: replace "(the 2001 text had "upon payment of the appropriate docket fee")" with "(the text before Rule Change 2001(16) had "upon payment of the appropriate docket fee", which that order struck)".

The quote and the "1/18" footer are confirmed. The "required" reading rests on 520(b)'s own "pursuant to forms appended to these rules", which stays unstruck in 2001.
