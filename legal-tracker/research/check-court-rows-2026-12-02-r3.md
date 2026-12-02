# Independent check, round 3 (last round): court rows edited or added 2026-12-02

Rows checked (15): `statewide-rules.csv`: co-rule-398-c-county-civil-venue, co-rule-398-d-venue-objection-timing, co-rule-411-a-notice-of-appeal-bond, co-rule-306-a-time-computation, co-rule-small-claims-venue-check-before-filing, co-rule-511-b-small-claims-magistrate, co-form-jdf248-service-15-days-not-self, co-rule-504-a-small-claims-service-15-days. `court-kit-carson.csv`: crt-co-kc-sheriff-service-fees, crt-co-kc-sheriff-writ-fee. `court-denver.csv`: crt-co-den-lr-8-magistrates, crt-co-den-lr-7-set-aside-same-judge, crt-co-den-lr-6-advisement-60-days, crt-co-den-jo-26-02-electronic-devices. `court-weld.csv`: crt-co-weld-clerk-no-email-fax.

Sources read: `~/court-corpus-build/CO/rules/lexis/` (crcp-304, -306, -355, -359, -360, -398, -411; small-claims-503, -504, -511, -515; magistrates-3, -5, -8, -9; denver-county-local-3 to -8, -15, preface); `~/court-corpus-build/CO/rules/Rule_Change_2006-04.pdf`, `Rule_Change_2008-17.pdf`; `~/local-corpus-build/CO/_state/statutes/` titles 13 (13-1-124, 13-1-125, 13-6-104, 13-6-201, 13-6-307, 13-6-311, 13-6-405, 13-6-411.5, 13-6-501, 13-40-104(1)(d), 13-40-109, 13-40-117, 13-40-118), 24 (24-11-110), 30 (30-1-104 in full, 30-1-105.5, 30-1-106) and 38 (part 1 of article 12); the Kit Carson fee sheet and information sheet images; Denver JO 26-2 (OCR, with page 3 rendered from the PDF to confirm "1st day of February 2026"); `courts/denver-district.html`; `courts/weld-county.html`; `courts/weld/money-memo-2025-08.pdf`; `forms/JDF248.pdf`.

## Method

Each quote was split at `||` and `[...]` and every piece was matched by script, after normalizing whitespace and quote marks, against the saved source texts. The two image-only Kit Carson sheets were read by eye. Every piece matched except where the findings below say so. The `(3)(A)` piece of the 398 quote matched once the line break between "(3)" and "(A)" in the Lexis file was allowed for, so it isn't a finding. Each `rule` was then read against the section it cites.

Pre-2006 Rule 504 and pre-2008 Rule 503: neither the 2001 "by whom served" text (the sheriff, or an adult who is neither a party nor a member of a party's family) nor the pre-2008 "arising from a landlord/tenant relationship" wording appears in any `rule` or `quote` column of any staging file. Those words survive only in `notes`, marked as history. No finding.

## Findings

### 1. co-rule-small-claims-venue-check-before-filing: "the statute controls" over Rule 503 isn't supported by anything read, and Rule 515(a) checks venue under the rule (minor)
- **What's wrong:** The row says that where 13-6-411.5(2) and Rule 503(a) differ, "the statute controls". None of the sources read says which one governs when a statute and a Supreme Court procedural rule differ, and 13-6-413 has the Supreme Court make the small claims rules. Rule 515(a), quoted in this row, has the court check venue "pursuant to C.R.C.P. 503" before a default. So on a default, the narrower wording in the rule is the one the judge applies. The cautious course in the row already avoids the practical risk, which is why this is minor. The same sentence is in the verified row co-rule-503-a-small-claims-venue; this check doesn't cover that row, so the matching fix there would be a targeted fix.
- **Source:** 503(a): "In an action to enforce restrictive covenants or arising from a security deposit dispute, the action may be brought in the county in which the subject real property is located." 515(a): "before any judgment is entered pursuant to this rule, the court shall be satisfied that venue of the action is proper pursuant to C.R.C.P. 503".
- **Fix:** Old: "The rule words it as an action 'arising from a security deposit dispute', brought where the subject real property is (503(a)); the statute controls." New: "The rule words it more narrowly, as an action 'arising from a security deposit dispute', brought where the subject real property is (503(a)), and before a default judgment the court checks venue under the rule (515(a)); which controls where the two differ is for the courts."

### 2. co-rule-small-claims-venue-check-before-filing: the open question on late fees and pet rent is only in notes (minor)
- **What's wrong:** Part 1 of article 12 of title 38 also covers late fees (38-12-105) and pet deposits and pet rent (38-12-106). The notes say that whether a claim for late fees or pet rent arises under part 1 "is also for the courts", but the rule column states only the unpaid-rent sentence and the damage question. A landlord whose claim includes late fees or pet rent should see that the question is open and that the cautious course is the same.
- **Source:** Title 38 part 1 headings: "38-12-105. Late fees charged to tenants and mobile home owners ..."; "38-12-106. Security deposits - limitation on pet security deposit and rent ...". 13-6-411.5(2): "actions arising under part 1 of article 12 of title 38".
- **Fix:** Old: "Whether a landlord's claim for damage beyond the deposit can use the exception, given the statute's words 'the defendant's property', is for the courts;" New: "Whether a landlord's claim for damage beyond the deposit, or for late fees or pet rent (both covered in part 1, C.R.S. 38-12-105 and 38-12-106), can use the exception, given the statute's words 'the defendant's property', is for the courts;"

### 3. co-rule-small-claims-venue-check-before-filing, co-rule-511-b-small-claims-magistrate, crt-co-kc-sheriff-writ-fee: row ids in `rule` (minor)
- **What's wrong:** Row ids are team pointers and belong in `notes`. Round 1 (Kit Carson finding 7) took "(statewide rows)" out of a rule for the same reason.
- **Fix:**
  - Venue row. Old: "and the $25,000 limit (co-rule-398-c-county-civil-venue)." New: "and the $25,000 limit."
  - 511 row. Old: "(13-6-501(5); crt-co-den-lr-8-magistrates)" New: "(13-6-501(5))". Old: "(C.R.M. 9(a), (c); co-rule-519-small-claims-appeal)" New: "(C.R.M. 9(a), (c))".
  - Writ row. Old: "(30-1-104(1)(a.5); crt-co-kc-sheriff-service-fees)" New: "(30-1-104(1)(a.5))".
  - In each row, move the ids to `notes`.

### 4. co-rule-411-a-notice-of-appeal-bond: the rent-deposit example drops "upon motion of the appellee" (minor)
- **What's wrong:** The row says the tenant "keeps depositing the rent as it comes due during the appeal, or the judgment is affirmed". The statute affirms only "upon such fact being made to appear and upon motion of the appellee".
- **Source:** 13-40-118: "In case the appellant, at any time during the pendency of such appeal and before final judgment therein, neglects or fails to make any deposit of rent, falling due at the time specified in the judgment appealed from, the court in which such appeal is pending, upon such fact being made to appear and upon motion of the appellee, shall affirm the judgment appealed from with costs".
- **Fix:** Old: "and keeps depositing the rent as it comes due during the appeal, or the judgment is affirmed)." New: "and keeps depositing the rent as it comes due during the appeal; if a deposit is missed, the court affirms the judgment on the landlord's motion)."

### 5. co-rule-411-a-notice-of-appeal-bond: the 359 quote drops text without an ellipsis (minor)
- **What's wrong:** The quote runs "(a) ... to district court. (b) A motion for new trial ...". The source has the headings "No Motion for New Trial Necessary." and "Time for Motion.", and the quote leaves out the second one in mid-passage without marking it.
- **Source:** crcp-359.txt: "(a) No Motion for New Trial Necessary. Motion for new trial shall not be a condition of appeal from the county to district court. (b) Time for Motion. A motion for new trial (which must be in writing) ...".
- **Fix:** Old: "from the county to district court. (b) A motion for new trial" New: "from the county to district court. (b) Time for Motion. A motion for new trial"

### 6. crt-co-den-lr-8-magistrates: the C.R.M. 5(b)-(c) quote drops a sentence without an ellipsis (minor)
- **What's wrong:** The quote runs straight from 5(b)'s first sentence into "(c)". The source has a second sentence in (b) that the quote leaves out.
- **Source:** magistrates-5.txt (b): "... in any civil or criminal matter, without consent. Any order of a magistrate finding a person in contempt shall upon request be reviewed in accordance with the procedures for review set forth in Rule 7 or Rule 9 herein."
- **Fix:** Old: "in any civil or criminal matter, without consent. (c) A magistrate" New: "in any civil or criminal matter, without consent. [...] (c) A magistrate"

### 7. crt-co-den-lr-8-magistrates: "at least 7 days" is given as the rule's words (minor)
- **What's wrong:** Rule 511(b) says "seven days prior to". The 511 row states those words and gives "at least" as the cautious course. This row makes "at least" part of the rule itself.
- **Source:** 511(b): "A party objecting to a magistrate pursuant to Section 13-6-405 (4), C.R.S., shall file the objection seven days prior to the first scheduled trial date."
- **Fix:** Old: "but a party may object in writing at least 7 days before the first scheduled trial date," New: "but a party may object in writing seven days before the first scheduled trial date (the cautious course is at least seven days before),"

### 8. crt-co-den-lr-7-set-aside-same-judge and crt-co-den-lr-6-advisement-60-days: "(or a magistrate, under Rule 8)" is stated as fact (minor)
- **What's wrong:** Rules 7.1 and 6.1 speak of a "Judge". Rule 8.1 lets a magistrate perform acts the rules give a judge, but it doesn't say that limits on a judge (7.1) or deadlines set for a judge (6.1) also bind a magistrate. The LR 7 notes call this "a reading", but the rule column states it as settled.
- **Source:** 8.1: "Any act required, permitted or authorized in these rules to be performed by a 'Judge,' ... may be performed by a magistrate of the Denver County Court." 7.1: "a Judge shall not have the power to vacate or modify a judgment, decree or order of another Judge who is still in office."
- **Fix:**
  - LR 7. Old: "a judge (or a magistrate, under Rule 8) can't vacate or modify a judgment, decree or order of another judge who is still in office." New: "a judge can't vacate or modify a judgment, decree or order of another judge who is still in office; whether this also reaches a magistrate's order, or a magistrate acting under Rule 8, is for the courts."
  - LR 6. Old: "a case, motion or other matter a judge (or a magistrate, under Rule 8) takes under advisement" New: "a case, motion or other matter a judge takes under advisement (Rule 8 lets a magistrate act for a judge; whether the 60 days binds a magistrate is for the courts)".

### 9. crt-co-kc-sheriff-service-fees: the (a.5)/(b.5) quote drops (b) without an ellipsis, and the "Evictions" line is labeled as if it came from the information sheet (minor)
- **What's wrong:** (a) In the statute, paragraph (b) (criminal returns, $5) sits between (a.5) and (b.5), and the quote leaves it out without marking it. (b) "Same sheet: Evictions $100.00 + Mileage" comes right after the Civil Process Information Sheet piece, so it reads as if it were on that sheet. The line is on the Civil Process Fees sheet.
- **Source:** 30-1-104(1): "... not more than thirty-five dollars; (b) For making a return on a summons in a criminal action not served, ... not more than five dollars; (b.5) For making a return ...". The fee sheet image lists "Evictions $100.00 + Mileage" under Protection Order. The information sheet has no fees.
- **Fix:** Old: "but not more than thirty-five dollars; (b.5) For making" New: "but not more than thirty-five dollars; [...] (b.5) For making". Old: "|| Same sheet: Evictions $100.00 + Mileage" New: "|| Civil Process Fees sheet: Evictions $100.00 + Mileage"

### 10. crt-co-kc-sheriff-service-fees: (h.5)(II) loses "during a sheriff's operational period", and 30-1-104(2) is cited but not stated (minor)
- **What's wrong:** (a) The rule says the single ZIP fee covers all papers "regardless of the number of attempts". The statute limits that to attempts and miles "during a sheriff's operational period". (b) The open question on the $2 notary and per-page charges turns on what "actual expenses" means. 30-1-104(2) defines the term and the citation lists it, but the rule doesn't state the definition. Stating it doesn't settle the question: neither charge is named in 30-1-104, so the question stays one for the courts.
- **Source:** (h.5)(II): "... regardless of the number of attempts or actual mileage traveled by a sheriff within the zone or zip code during a sheriff's operational period. The single mileage fees for each zone or zip code shall be set by resolution of the board of county commissioners for the county and posted pursuant to section 30-1-108." (2): "'actual expenses' means those personnel and processing costs incurred in typing, processing, filing, and serving said process papers but does not include mileage."
- **Fix:** Old: "one mileage fee is charged for all papers served in that ZIP code regardless of the number of attempts, set by resolution of the county commissioners (30-1-104(1)(h.5)(II))." New: "one mileage fee is charged for all papers served in that ZIP code regardless of the number of attempts during a sheriff's operational period, set by resolution of the county commissioners (30-1-104(1)(h.5)(II))." Then, before "The sheet's service and return fees are at the limits;", add: "'Actual expenses' means the personnel and processing costs of typing, processing, filing and serving the papers, not mileage (30-1-104(2))."

### 11. co-rule-398-c-county-civil-venue: "A lease term waiving these rules is void" is wider than (c)(3)(C) (minor)
- **What's wrong:** The rule voids only a waiver of the consumer-contract venue rights in (c)(3). "These rules" could be read as all of Rule 398.
- **Source:** 398(c)(3)(C): "Any provision or authorization in any consumer contract purporting to waive any rights under subsection (3) of section (c) of this Rule is void."
- **Fix:** Old: "A lease term waiving these rules is void." New: "If the lease is a consumer contract, a lease term waiving these consumer-contract venue rules is void."

### 12. crt-co-den-jo-26-02-electronic-devices: the City and County Building carve-out is left out (minor)
- **What's wrong:** The row says the order covers the City and County Building. The order excludes the parts of that building run only by the executive or legislative branch.
- **Source:** JO 26-2, p. 2: "This Order does not apply to the portions of the City and County Building that are occupied and controlled exclusively by either the executive or the legislative branch of Denver City and County Government, namely: the Offices of the Mayor of Denver; City Council chamber; City Council committee meeting rooms; and the Parr Widener Community Room so long as the use of electronic devices in those areas does not interfere with or disrupt the business of the Courts."
- **Fix:** Old: "court offices and the hallways next to them." New: "court offices and the hallways next to them (but not the parts of the City and County Building used only by the Mayor's office or City Council)."

### 13. crt-co-weld-clerk-no-email-fax: the citation names only the court page (minor)
- **What's wrong:** The rule also rests on the money memo ("The Court no longer accepts e-mail filings.") and on the statewide E-Filing for Non-Attorneys page ("The system is only available in domestic relations (DR) and eviction cases."). Neither is cited, and the rule's last sentence repeats "the office accepts no pleadings by email or fax".
- **Source:** money-memo-2025-08.pdf, defendant information sheet: "The Court no longer accepts e-mail filings." The court page: "No email or fax pleadings accepted."
- **Fix:** Citation. Old: `Weld County court page (coloradojudicial.gov), "Courthouse Hours"` New: `Weld County court page (coloradojudicial.gov), "Courthouse Hours"; Weld County Court Division C money memo (August 2025), defendant information sheet; Colorado Judicial Branch, E-Filing for Non-Attorneys`. Rule. Old: "e-filing for parties without a lawyer is available only in domestic relations and eviction cases, and the office accepts no pleadings by email or fax." New: "e-filing for parties without a lawyer is available only in domestic relations and eviction cases."

### 14. co-form-jdf248-service-15-days-not-self: the citation leaves out Step 1 (minor)
- **What's wrong:** "Do not attach exhibits to JDF 250" comes from Step 1, but the citation gives only Step 2.
- **Source:** JDF 248 p. 1, Step 1(a): "JDF 250 –Notice, Claims, and Summons. Note: Don't attach any exhibits to this form."
- **Fix:** Old: "Sec. 2, Step 2;" New: "Sec. 2, Steps 1-2;"

## Checked with no finding

- co-rule-398-d-venue-objection-timing: matches 398(d)(1)-(2), (g), (c)(3)(C) and 355(a), with the consumer-contract exception kept. The Halliburton annotation (improper venue doesn't impair jurisdiction without a timely motion) is consistent with it.
- co-rule-306-a-time-computation: matches 306(a)(1)-(2) and 24-11-110.
- co-rule-504-a-small-claims-service-15-days: states current 504(a)-(c) (the 2006 text of (b) and (c)(3)) and 304(c), (g), (j).
- co-rule-511-b-small-claims-magistrate (apart from finding 3): matches 511(b); 13-6-405(1), (3), (4); 13-6-201(2) (Denver is Class A, Weld Class B); C.R.M. 3(f)(3), 5(f), 8(b)(1)(C) and 9(a), (c); and 13-6-501(5). The effective_date of 2026-01-02 matches C.R.M. 5's History.
- crt-co-kc-sheriff-writ-fee (apart from finding 3): (gg) is stated with all its qualifiers.
- JO 26-2: entered February 1, 2026 (handwritten "1st" on p. 3); replaces JO 19-2 of about August 9, 2019. The Second Judicial District page supports "County Court (traffic and civil matters)" at the City and County Building.
- Higher-rule mesh: every row where a local practice or form differs from a higher rule quotes both and says the higher rule controls (JDF 248 against 504(b)/304(c); the Kit Carson sheet against 30-1-104, -105.5 and -106; the Denver local rules against the statute and rules, under their preface).
- "For the courts" statements: each one is a real open question (the defendant's-property exception; a money claim alone "affecting real property"; a residential lease as a "consumer contract"; magistrate contempt without a waiver in county court; the Kit Carson notary and per-page charges). Findings 1 and 8 add two more, and the question in finding 1 replaces an unsupported statement.
- `rule` columns: no research or process words apart from the row ids in finding 3.

No serious errors.
