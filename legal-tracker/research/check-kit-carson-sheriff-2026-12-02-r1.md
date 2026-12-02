# Independent check, round 1: Kit Carson County Sheriff rows (2026-12-02)

Rows checked: `crt-co-kc-sheriff-service-fees`, `crt-co-kc-sheriff-writ-fee` (last two rows of `legal-tracker/research/staging/court-kit-carson.csv`).

Sources read: `~/court-corpus-build/CO/courts/kit-carson/sheriff/civil-process-fees-eff-2024-03-01.png` and `civil-process-info-sheet.png` (page images); `~/local-corpus-build/CO/_state/statutes/crs2026-title-30.txt`, 30-1-104 in full (lines 577-711), 30-1-105.5, 30-1-106, 30-1-107 and 30-1-108; the Weld and Denver sheriff rows for comparison.

## Quotes

Every quoted passage in both rows matches the images word for word: the opening line, both mileage bullets, "Summons/Complaint $35.00 + Mileage + $2.00 Notary", the "Additional Services At The Same Residence" line with its parenthetical and "(30-1-105.5 C.R.S.)", "Non-Est Return (unable to serve): $20.00 + Mileage (30-104 b.5 & d.5 C.R.S.)", the ATTN and US Mail lines, "Evictions $100.00 + Mileage", and information sheet item 2. Only the formatting differs (the "1st"/"4th" superscripts, the bold "IS NOT"). No finding.

The ZIP table in the notes (Burlington 80807 $6/$43, Bethune 80805 $8/$45, Stratton 80836 $12/$49, Vona 80861 $16/$53, Seibert 80834 $20/$57, Flagler 80815 $24/$61) matches the image. So do the subpoena ($60), garnishment ($20) and protection order ($15, "unless waived by court") figures.

## Check of (d.5)

30-1-104(1)(d.5): "For making a return on a subpoena in other than a criminal action not served, in counties of every class, actual expenses, but not more than twenty dollars". The sheet cites "b.5 & d.5" for its Non-Est Return, so its $20 return fee covers both an unserved civil summons ((b.5), $20 per party) and an unserved civil subpoena ((d.5), $20). That's at both caps, and the citation is correct. See finding 1.

## Findings

### 1. crt-co-kc-sheriff-service-fees: (d.5) not read; notes say so (minor)
- **What's wrong:** The notes say "(d.5) wasn't read". It has now been read, and it supports the sheet. The rule's comparison names only (b.5).
- **Source:** quoted above.
- **Fix:** In notes, replace "(d.5) wasn't read" with the (d.5) text and "the sheet's $20 non-est return is at both the (b.5) and (d.5) caps". The rule can stay with summons only, since the row is about eviction and small claims service. Optionally add (d.5) to the citation.

### 2. crt-co-kc-sheriff-service-fees: "per party" dropped from (a.5) and (b.5) (minor)
- **What's wrong:** The rule says "up to $35 to serve a civil summons and up to $20 for a return not served". The statute caps each fee per party.
- **Source:** (a.5) "...on each party served, in counties of every class, actual expenses, but not more than thirty-five dollars"; (b.5) "...not served, for each party, ... not more than twenty dollars".
- **Fix:** "actual expenses up to $35 for each party served with a civil summons and up to $20 for each party when the return shows it wasn't served". This matches the Denver row's "per party".

### 3. crt-co-kc-sheriff-service-fees: the $10 added-paper rule loses its condition, and the $2 notary on it goes unremarked (serious)
- **What's wrong:** (a) The rule states "$10 for each added paper (30-1-105.5(2))" without the statute's condition. The statute applies when the sheriff serves two or more papers on the same person, or serves papers on different persons at the same time and place in the same action. Read alone, the sentence says every added paper is $10. (b) 30-1-105.5 is not an "up to" cap. It says the sheriff "shall charge" the single ZIP mileage fee for the first process "and an additional ten dollars for each subsequent process served". The sheet charges $10 + $2 notary, which is more than that figure. The row raises the notary question only against the $35 cap.
- **Source:** 30-1-105.5(2): "If a county has adopted a zone- or zip code-based mileage fee structure ... when any sheriff serves two or more papers on the same person, or serves papers on different persons at the same time and place in the same action, the sheriff shall charge the single zone- or zip code-based mileage fee for the first process and an additional ten dollars for each subsequent process served."
- **Fix:** "$10 for each added paper when two or more papers are served on the same person, or on different people at the same time and place in the same case, with the ZIP mileage charged once for the first (30-1-105.5(2))". Then widen the courts sentence to "Whether the $2 notary charge and the per-page charge may be added to the $35 summons fee or the $10 added-paper fee is for the courts."

### 4. crt-co-kc-sheriff-service-fees: 30-1-106(1) not cited for the notary and per-page charges (minor)
- **What's wrong:** The rule frames the open question as whether the notary and per-page charges "fit inside the $35 cap". 30-1-106(1) bars a sheriff from charging more than the fees the law allows, and requires service once the lawful fees are offered. That's the rule a landlord would rely on if a court found the extras unauthorized. Stating it doesn't decide the question.
- **Source:** 30-1-106(1): "No sheriff shall refuse to serve any writ, summons, or notice requested by any person entitled to such service, when offered or tendered the fees allowed by law for such service; nor shall he or she charge, demand, or receive any greater sum or compensation or allowance." 30-1-104(2): "actual expenses" means "personnel and processing costs incurred in typing, processing, filing, and serving said process papers but does not include mileage".
- **Fix:** Add: "The law bars a sheriff from charging more than the fees it allows (C.R.S. 30-1-106(1))." Add 30-1-106(1) to the citation.

### 5. crt-co-kc-sheriff-service-fees: the mileage rule from (h.5)(II) isn't stated, and the sheet's "1st – 4th attempt" reads narrower than the statute (minor)
- **What's wrong:** The rule gives the sheet's practice: one ZIP fee covering "every attempt up to the fourth". It cites (h.5) only for "mileage separate". It doesn't say that the statute's single ZIP fee covers all papers served in the ZIP however many attempts are made, or that the ZIP fees are set by the county commissioners' resolution and posted. Where the sheet suggests a limit at four attempts, the statute has none. The row's general "and controls" covers this, but the specific rule isn't stated. The notes quote (h.5)(II) correctly.
- **Source:** (h.5)(II): "The applicable single mileage fee for a zone or zip code shall be charged for all papers served in the zone or zip code regardless of the number of attempts or actual mileage traveled ... The single mileage fees for each zone or zip code shall be set by resolution of the board of county commissioners for the county and posted pursuant to section 30-1-108."
- **Fix:** After the state caps, add: "Under state law a ZIP-code mileage fee is one charge for all papers served in that ZIP code, whatever the number of attempts, set by the county commissioners' resolution and posted (30-1-104(1)(h.5)(II), 30-1-108)." Add 30-1-108 to the citation. In notes, record that the commissioners' resolution wasn't seen.

### 6. crt-co-kc-sheriff-service-fees: "Anyone 18 or older who isn't a party can serve instead" drops the small claims family-member exclusion (serious)
- **What's wrong:** The row covers small claims notices. For those, C.R.C.P. 504(b)(1) (as quoted in the Weld row's notes) also excludes "a member of the family of a party", and JDF 248 says the plaintiff may not serve. The sentence is wider than the rule.
- **Source:** Weld row notes: C.R.C.P. 504(b)(1), service by the sheriff "or by any other person over the age of eighteen years, not a party and not a member of the family of a party to the action". co-form-jdf248-service-15-days-not-self: "the plaintiff may not serve".
- **Fix:** "Anyone 18 or older who isn't a party can serve instead, and for a small claims notice, not a member of a party's family either."

### 7. crt-co-kc-sheriff-service-fees: "(statewide rows)" in the rule is a team pointer (minor)
- **What's wrong:** A pointer to other rows is a process note and belongs in `notes`, which already names the rows. The Weld and Denver rules carry no such pointer.
- **Fix:** Drop "(statewide rows)" from the rule.

### 8. crt-co-kc-sheriff-writ-fee: "Neither the sheet nor the Sheriff's pages say" is wider than what was read (minor)
- **What's wrong:** The notes say the Sheriff Administration and Patrol Deputy pages weren't opened, so "the Sheriff's pages" claims more than was read.
- **Fix:** "The fee sheet doesn't say how an eviction is scheduled or carried out in Kit Carson County; ask the Sheriff's Office (719-346-8934)."

### 9. crt-co-kc-sheriff-writ-fee: the per-page charge applies to eviction papers too (minor, optional)
- **What's wrong:** The sheet's $0.25 per page charge applies to "any civil papers received electronically", writs included. The writ row doesn't mention it. This drops no condition, and $100 plus copying stays well within the (gg) $200 limit.
- **Fix:** Optional: "Writs sent by fax or email carry $0.25 a page; mailed ones don't."

## Paragraph comparisons
- Summons $35 → (a.5): correct. Return $20 → (b.5), with (d.5) for subpoenas: correct. Mileage → (h.5)(II): correct. Added paper $10 → 30-1-105.5(2): correct (the county uses a ZIP structure). "Actual expenses" excludes mileage → (2): correct.
- Writ $100 → (gg): correct. The row keeps (gg)'s transportation costs, the over-two-hours exception, the detailed accounting and the once-per-location limit, and it says the statute controls. Subpoena ($60, (c.5)) and garnishment ($20, (g)) on the sheet are at their caps, as the notes say.

## Other checks, no finding
- The sheet's practice versus the statute: both rows say the statute controls.
- Supported by the sheet: the physical address and no-P.O.-box requirement, and the information sheet's requests (description, workplace, work hours, vehicle, last date for service).
- The "is for the courts" wording follows the house form.

Two serious findings (3 and 6), seven minor.
