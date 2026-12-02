# [Court research] Independent check, round 1: statewide rules and forms (CO), 2026-12-01

Checker: fresh agent, SOP rule 80 round 1. Rows: `legal-tracker/research/staging/statewide-rules.csv` (65). Sources: `~/court-corpus-build/CO/` (rules/, rules/cjd/, forms/, site/); statutes from `~/local-corpus-build/CO/_state/statutes/crs2026-title-*.txt`. Page images rendered with pdftoppm and viewed for every quote taken from a redline order (2001(16) pp. 3, 6, 7, 9-13; 2008(17); 2007(02); 2021(21) pp. 3, 14; 2022(12) p. 2; 2025(26) p. 2). The decision log's statewide section was not read.

## General findings (apply to several rows)

- **G1. Clean copies exist in the newer orders.** The rule-change page says each order "first list[s] rules with edits and strikethroughs, then the second half of the document shows the rules in their updated form." 2021(21), 2022(02), 2022(12), 2024(09), 2024(21), 2025(01), 2025(03), 2025(22) and 2025(26) all carry the clean second half; every quote from those orders matches the clean text. The 2001(16), 2007(02) and 2008(17) orders have no clean copy.
- **G2. "No later order appears in the listing" is not reliable on titles alone.** Some listing entries don't name their rules: 2007-14 is titled only "Chapter 25", 2009-15 only "Chapter 25", and **Rule Change 2006-04, "Regarding service of process in district court, county court, and small claims cases" (March 23, 2006)**, is listed but wasn't saved. It is the likeliest later amendment to Rule 504 (and possibly 515). Fix: download 2006-04 and add it to rules/SOURCES.txt. Until then, rows from the 2001 order can say only "no later order found by title."
- **G3. The statute sits above the small claims rules and is broader on venue and narrower on property managers.** C.R.S. 13-6-411.5(2): "Actions to enforce restrictive covenants and actions arising under part 1 of article 12 of title 38, C.R.S., including, but not limited to, actions involving claims for the recovery of a security deposit or for damage to property arising from a landlord-tenant relationship, may be brought in the county in which the defendant's property that is the subject of the action is situated." C.R.S. 13-6-407(2)(b) limits property-manager representation to the same class of actions. Rule 503(a) (2008) reads "arising from a ... security deposit dispute", and Rule 509(b)(3) (2001) reads "arising from a landlord-tenant relationship". The rows on lesson 6 (17, 31, 40, 59, 62) and row 28 have to say this (plan item 5: the rule above controls, quote both). Whether a landlord's damage claim against a former tenant counts as "arising under part 1 of article 12 of title 38", given the statute's odd words "defendant's property", is for the courts. A claim for **unpaid rent** is outside both texts.
- **G4. Mandatory vs optional forms.**
  - Eviction (FED): C.R.S. 13-40-110(1)(a) requires the complaint "using the standard form of eviction complaint". 13-40-110(1)(f) and Rule 304(b)(2) say the court "shall accept" a different form that meets the statutes. JDF 99 A's header says "Notice: JDF forms are an optional resource." So for FED the JDF forms are the default, not mandatory.
  - Small claims is different. Rule 506(a), as amended in 2001 (page 7 image: "JDF-250" struck), requires claims and responses "in the manner and form prescribed by Forms appended to these rules". JDF 250 is the appended form (2008(17) Appendix lists "JDF 250 ... (four parts)"). So in small claims the appended form is required by rule. No row states this.
  - Fix: add a row (approved-forms topic) quoting 506(a) from 2001(16) p. 7, waiting on the compiled rule. Add the 13-40-110(1)(a)/(f) pair to row 3's notes.
- **G5. Change-order-only rows.** Every C.R.C.P. row (rows 1-18 and 27-36) is read only from Supreme Court change orders. None can be VERIFIED until the compiled current rule is read on Lexis. The CJDs, forms and Judicial Branch pages are complete documents and don't wait on Lexis.

## Row by row

**co-rule-303-1-fed-commencement:** OK. The page 2 image shows all of Rule 303.1 underlined, so it is a new rule, as the notes say. Clean copy on p. 3 matches. Waits on compiled rule (G5).

**co-rule-303-1-fed-summons-issue:** quote OK (clean copy). Plain rule drops a condition: issuance is only "at any time after the case has been docketed", and "All process shall be issued by the clerk except as otherwise provided by these rules." Fix: "...the clerk dockets the case and assigns a number. Only after that may the clerk or an attorney of record issue a summons; all process is issued by the clerk unless the rules provide otherwise; ..." lease_row `edu-eviction-service-party-co` is about serving the notice or demand and whether a lease can name a service agent, not about issuing a summons. Fix: blank it. Waits on compiled rule.

**co-rule-304-b2-fed-papers-served:** quote OK (2025(03) clean copy; 2024(21) and 2025(01) confirm the history in the notes). Notes fix: add C.R.S. 13-40-110(1)(a) (statute requires "the standard form") and (1)(f) (court "shall accept a complaint filed on a different form if the complaint meets the requirements of this section"), and JDF 99 A's header "JDF forms are an optional resource" (G4). lease_row: same weak fit as above, so blank it, or keep only if the row is meant as "service" context. Waits on compiled rule.

**co-rule-312-a-civil-appearance-date:** OK (2024(09) clean). Waits on compiled rule.

**co-rule-312-5-e-tender-full-payment:** quote OK (2024(09) clean). Plain rule: "any rent that has since come due" is not the rule's wording. Fix: "as well as any rent that remains due under the rental agreement". Mesh note missing: C.R.S. 13-40-115(4) (amended 2025, HB 25-1168) is the upper layer and is broader. It reads "all amounts lawfully due according to the notice, as well as any rent that remains due under the rental agreement or that remains due pursuant to a repayment plan established pursuant to section 13-40-104 (4)(e)", and 13-40-115(5) makes the right non-waivable. Fix: add to notes, "statute 13-40-115(4)-(5) controls; the 2024 rule text predates the 2025 amendment." lease_row `edu-cure-and-eviction-grounds-co` doesn't mention payment up to judgment (no "judgment for possession" or 13-40-115 in its text). It's a weak fit; acceptable, or blank. Waits on compiled rule.

**co-rule-316-5-a-request-documents:** quote OK. The clean copy reads "provide documents"; the first half's struck "documentation" is correctly left out. Notes: the mismatch is explained by the record. 2024(21) struck "JDF 185 SC" and added "JDF 108" in Rule 304(b)(2) (text shows "JDF 185 SC08"), and the JDF 108 web page is titled "Request for Documents (evictions) (JDF 185 SC and JDF 187 SC)". Fix: say JDF 108 is the renumbered JDF 185 SC; 316.5(a) itself still names 185 SC as of 2024(09). Waits on compiled rule.

**co-rule-316-5-b-trial-7-to-10-days:** OK (clean copy). Waits on compiled rule.

**co-rule-316-5-c-discovery-at-pretrial:** quote OK. Clean copy reads "may be made only"; the struck "shall" is correctly omitted. Plain rule leaves out conditions. Fix: "...only during the pretrial conference. If the court enters a discovery order, it sets the extent, terms and time for compliance (C.R.C.P. 30-36 fill any term it leaves out). No protective orders after the conference. Discovery issues are resolved on or before the trial day without undue delay; unless the court orders otherwise, a compliance dispute is resolved at trial and the court may sanction the non-complying party." Waits on compiled rule.

**co-rule-343-i-remote-eviction:** OK. Clean copy matches. The redline's "Subject to the requirements of section 13-40-113.5..." in (h)(3) is struck (absent from the clean copy) and correctly not used. Waits on compiled rule.

**co-rule-411-d-appeal-briefs:** quote OK. The clean copy has "has been lost"; the first half's struck sentence "A written brief shall contain a statement of the matters relied upon..." is correctly left out. Plain rule drops a condition and some facts. Fix: "...or new and material evidence, unknown and undiscoverable at the county court trial, that might affect the outcome. The district court may extend briefing time and may allow oral argument. Briefs are limited to 25 pages (caption, tables, certificates and signature block not counted; a self-represented party without word processing may file up to 25 double-spaced, single-sided typed or legible handwritten pages)." Waits on compiled rule.

**co-rule-312-5-a-fed-answer-and-appear:** OK. The page 3 image shows (a)-(d) wholly underlined (new in 2021), and the p. 14 clean copy matches. 2024(09) shows "(a)-(d) [NO CHANGE]". Waits on compiled rule.

**co-rule-312-5-b-c-fed-motions-waiver:** OK (same images). Waits on compiled rule.

**co-rule-355-a-default-venue-check:** OK. The page 2 image shows only "uUnder" changed in 2022, so the substance is older (Rule 355 is also in 2007-14). The effective date 2022-06-29 is fine for the current wording. The notes' "no rule-change order for Rule 398" is subject to G2. Waits on compiled rule.

**co-rule-355-b-fed-default-possession:** quote OK (p. 2 image: (b) wholly underlined, new in 2022). lease_row `edu-eviction-record-sealing-co` is about record suppression, not default judgment. Fix: blank it. Waits on compiled rule.

**co-rule-355-c-default-at-trial:** OK (relettered from (b) in 2022, text unchanged). Waits on compiled rule.

**co-rule-304-k-service-26-weeks:** OK (2022-02 clean). Later orders 2024(21), 2025(01) and 2025(03) all say "(c) – (k) [NO CHANGE]". Waits on compiled rule.

**co-rule-503-a-small-claims-venue: SERIOUS.**
- (1) Quote: the 2008 image confirms "l~~andlord/tenant relationship~~ security deposit dispute"; the struck words are correctly left out. But "[...]" inside the quote implies omitted rule text where there is none. Fix: quote the adopted text continuously, "...or arising from a security deposit dispute, the action may be brought...", and keep the explanation in notes.
- (2) Plain rule's last sentence overstates (G3). C.R.S. 13-6-411.5(2), the upper layer, lets "actions arising under part 1 of article 12 of title 38 ..., including ... claims ... for damage to property arising from a landlord-tenant relationship" be brought where the property is. Fix: replace the last sentence with: "A landlord's small claims case for unpaid rent goes where a defendant lives, works, has a business office or studies, not where the rental is. The statute above this rule (C.R.S. 13-6-411.5(2)) also lets actions under the security deposit statute, including damage-to-property claims arising from the tenancy, be filed in the property's county. Whether a landlord's damage claim against a former tenant falls in that class is for the courts; the cautious course is to file where the tenant now lives or works." Add both quotes to notes as a mesh note.
- (3) Notes: "No later order on Rule 503" is subject to G2.
- Waits on compiled rule.

**co-rule-520-b-small-claims-attorneys:** quote OK (2007(02) image has no markup; text matches). Plain rule leaves out exceptions. Rule 520(a) (2001 order, p. 13) allows attorneys "as authorized by Section 13-6-407, C.R.S., RULE 509(B)(2) and this rule", which covers an attorney appearing pro se or as an entity's member or employee. JDF 250 adds "If the Plaintiff(s) is/are an attorney, you also may be represented by an attorney without filing a notice of representation." Fix: add "Except where 13-6-407, Rule 509(b)(2) or this rule allow (an attorney appearing for themself, or as the entity's own officer, member or employee)" to the plain rule, and cite 520(a). Waits on compiled rule.

**co-cjd-13-01-approved-forms:** OK. Notes: add G4 (JDF 99 A header; Rule 506(a) makes the appended forms required in small claims).

**co-cjd-13-01-self-help-limits:** the quote's "[...]" between (1) and (2) marks no omitted text (only a page break). Fix: remove it. The citation is too narrow for the plain rule, which also draws on Role (a)(8), (11), (24) and the paragraph "Assistance by Self-Help Personnel is not the Practice of Law" (the not-confidential part). Fix the citation: "CJD 13-01, Role of Self-Help Personnel (a), (b); 'Assistance by Self-Help Personnel is not the Practice of Law'".

**co-cjd-11-01-efile-return-date: citation error.** The rejection rules are in Sec. **XII** ("XII. REJECTION OF E-FILED DOCUMENTS", with A. Civil Cases). Sec. VIII is "IN CAMERA REVIEW DOCUMENTS". Fix the citation to "Sec. XII and XII.A; Attachment A item (10)". Plain rule: add "courts are not required to reject a listed document" (Sec. XII, last paragraph).

**co-cjd-06-03-interpreters-parties:** OK. Optional: add Sec. VIII (no charge to a party in interest), and note that "party in interest" (I.M) includes witnesses. The topic `remote-participation` is a poor fit; use an interpreter topic if the list has one.

**co-cjd-23-03-trials-in-person:** OK. Optional: the deviation in IV.D is "subject to the technological capability and staffing" and needs notice plus consideration of the Sec. VI factors. Chief judges may adopt local policies (Sec. I), so flag that for the pilot courts.

**co-cjd-85-22-appealed-judgment-interest:** quote OK. The plain rule drops the statute's conditions (C.R.S. 5-12-106 read). Fix: "Where there is no written agreement on the rate, and a money judgment is appealed by the judgment debtor and affirmed (or modified with a money judgment entered), interest runs from the trial-court judgment at the rate the Secretary of State certifies each January 1, each year's interest at that year's rate, compounded annually (5-12-106(1), (3)). 2026: 6% (certified January 7, 2026)."

**co-cjd-98-01-costs-not-waivable:** OK. Notes: "only where the court itself delivers papers" adds "only". Sec. V says the court "may pay" if it delivers, and says the party may be responsible if the party delivers. Minor.

**co-cjd-98-01-installments:** OK.

**co-rule-509-b1-small-claims-entity-rep:** OK (2020-01 clean copy matches; mirrors C.R.S. 13-6-407(2)(a)(I)). Waits on compiled rule.

**co-rule-509-b3-small-claims-property-manager:** quote OK. The page 10 image shows (b)(3) wholly in added capitals, nothing struck, and 2020-01 says "(b)(2) – (c) [NO CHANGES]". Mesh note missing (G3): C.R.S. 13-6-407(2)(b) grants the same right only "In actions arising under part 1 of article 12 of title 38, C.R.S., including, but not limited to, actions involving claims for the recovery of a security deposit or for damage to property arising from a landlord-tenant relationship". The lease row `edu-entity-landlord-court-representation-co` already states the statute's narrower scope. Fix: plain rule, "The rule lets a property manager who received deposits or rent, or signed the lease, represent the owner in small claims actions arising from a landlord-tenant relationship. The statute above it limits this to actions under the security deposit statute (deposit and damage-to-property claims); for a rent-only claim, rely on the statute's narrower text." Waits on compiled rule.

**co-rule-509-a-small-claims-real-party:** quote OK (p. 9 image, all added capitals). The plain rule's second sentence is an application, not rule text, and leaves out C.R.S. 13-6-407(5) ("Nothing ... is intended to limit ... a party's right to assign, or to employ counsel ... subsequent to the entry of judgment by a small claims court"). Fix: "A collection agency or other assignee can't file the landlord's claim in small claims; assigning the judgment after it is entered is not barred (13-6-407(5))." Waits on compiled rule.

**co-rule-503-b-small-claims-consent-venue:** OK. The p. 3 image shows it all added. Matches C.R.S. 13-6-411.5(3) ("deemed to have waived any objection to the place of trial"). Waits on compiled rule.

**co-rule-515-a-small-claims-default-venue:** quote OK (p. 12 image: the quoted sentence is unedited). Notes: "can end a rent/damages claim filed in the property's county" should read "a rent claim, and possibly a damage claim (G3)". Waits on compiled rule.

**co-rule-504-a-small-claims-service-15-days: SERIOUS, struck words in quote.** The page 3 image shows "**(PART 2),**" struck through in red in 504(a): "A COPY OF THE NOTICE, CLAIM AND SUMMONS TO APPEAR FOR TRIAL ~~(PART 2),~~ SHALL BE SERVED...". The quote includes "(PART 2)," and the notes' "Rendered pages checked: the quoted words are not struck" is wrong.
- Fix the quote: "(A) TIME FOR SERVING THE NOTICE, CLAIM AND SUMMONS TO APPEAR FOR TRIAL. A COPY OF THE NOTICE, CLAIM AND SUMMONS TO APPEAR FOR TRIAL SHALL BE SERVED AT LEAST FIFTEEN DAYS PRIOR TO THE TRIAL DATE. [...]".
- The rest checks against the page 6 image: "(2) When Service is Complete..." is unedited, but its parent heading "(a) Service by Certified Mail." is struck, so the compiled numbering is probably 504(c)(2), which matches the citation's "(c)".
- Also G2: Rule Change 2006-04 (service of process in small claims cases) postdates this order and wasn't saved; read it before relying on any part of 504.
- Plain rule: "the sheriff" should be "the sheriff or deputy of the county where service is made".
- Waits on compiled rule and on 2006-04.

**co-rule-511-a-small-claims-no-jury:** OK (p. 10 image, (a) unedited). lease_row `jury-waiver-possession-co` is a jury-waiver lease clause for possession hearings, which is not the same subject. Fix: blank it, or keep as context only. Waits on compiled rule.

**co-rule-510-a-small-claims-no-discovery:** OK (p. 10 image confirms the struck heading and "and" are omitted). Waits on compiled rule.

**co-rule-517-a-small-claims-no-auto-stay:** quote OK (pp. 12-13 images). Plain rule's last clause should match the adopted text (p. 13: "~~County Court~~ ... APPLICABLE IN COUNTY COURT"). Fix: "enforcement proceedings and fees are as provided by law or the civil procedure rules applicable in county court." Waits on compiled rule.

**co-rule-519-small-claims-appeal:** OK (p. 13 image, unedited). Waits on compiled rule.

**co-form-fees-small-claims:** OK (fee list matches; January 2025).

**co-form-fees-county-civil-money:** figures OK. Notes have a wrong pointer: C.R.S. 13-32-101(1)(c)(V) (read) is only the tenant's no-fee rule: "A defendant or third-party defendant shall not be charged any fee ... for filing an answer in response to a forcible entry and detainer complaint". It holds no landlord fee. The landlord's FED filing fee falls under the general county money fee in (1)(c)(III.5) (the page's plaintiff table, "See also C.R.S. 13-32-101(9)"). Fix the notes accordingly. lease_row `jury-waiver-possession-co` is a weak fit for a fee row; blank it.

**co-form-fees-collection:** OK.

**co-form-small-claims-limit-and-venue-guide:** OK as a reading of the page. Notes: add that the statute (13-6-411.5(2)) is broader than the page for damage claims (G3), so the page "corroborates" Rule 503(a) but not the statute.

**co-form-small-claims-service-15-days-guide:** OK.

**co-form-mandatory-mediation-odr:** OK as a reading of the page. Notes: add that the statute ODR scheduling is ODR's duty ("shall schedule ... no later than fourteen calendar days after the landlord requests", 13-40-110(1)(c)). Add that the non-disclosure exception needs the landlord's written inquiry (13-40-110(1)(a)(II)(A)), as row 54 notes. Add that non-compliance is an affirmative defense leading to dismissal without prejudice (13-40-110(1)(d)).

**co-form-jdf100-file-in-property-county:** OK. Notes: the FED jurisdiction statute is 13-40-109 ("county courts in their respective counties").

**co-form-jdf100-landlord-fees:** quote OK. Notes: "Fills the gap in the fee list row" is unsafe. The guide's "$95-$496" doesn't reconcile with the fee list: the county plaintiff maximum is $145, plus a $98 jury demand, so $243. Fix: "guide figure, unexplained by the fee list; do not use as the fee; the fee list and 13-32-101 control."

**co-form-jdf100-posting-no-money-judgment:** OK. The second "[...]" ("completed: [...] a)") marks no omitted text; remove it. Consistent with 13-40-112(2) (mail "no later than the next business day following the day on which the plaintiff files").

**co-form-jdf100-landlord-reply-default:** OK.

**co-form-jdf102-primary-language:** quote OK. The notes are wrong: "The language duty itself is statutory". The only primary-language statute in title 13 is 13-40-106(3), which covers the demand or notice, not the summons: "The demand or notice required by section 13-40-104 or 38-12-1303 must be written in English, Spanish, or any other language that the landlord knows, or has reason to know, is the primary language of the tenant." Fix the plain rule: "The summons form's footer says it must be in the tenant's primary language, and translated versions are posted; no statute found requires this for the summons (the statutory duty, 13-40-106(3), covers the notice, and only for a language the landlord knows or has reason to know)." lease_row `edu-notice-to-vacate-additional-terms-co` covers the notice's language, not the summons; keep only with that caveat.

**co-form-jdf102-return-date-meeting:** OK.

**co-form-jdf102-suppression-remote:** OK.

**co-form-jdf102-jury-fee-nonrefundable:** OK. lease_row is a weak fit (as in row 33).

**co-form-jdf101-attachments:** OK.

**co-form-jdf101-federal-mortgage-military:** OK.

**co-form-jdf101-county-court-25000:** OK. Notes: the FED-specific $25,000 limit on county court judgments for rent, damages and counterclaims is in 13-40-109, not only 13-6-104.

**co-form-jdf101-mediation-certification:** OK. Notes: the checkbox "doesn't have more than five rental units" is not narrower than the statute; five or fewer total units already implies five or fewer single-family homes. Drop that sentence. The real gap is the checkbox "didn't say if they qualified", which leaves out the written inquiry, and that is already noted.

**co-form-jdf109-writ-stay:** the plain rule drops the statute's exceptions (13-40-122 read).
- The 30-day delay for benefit recipients doesn't apply "(I) In which a court has ordered a judgment for possession for a substantial violation pursuant to section 13-40-107.5; or (II) Of a landlord with five or fewer single-family rental homes and no more than five total rental units". The victim-survivor 30 days is (1)(a.5) and has no small-landlord carve-out.
- Fix the plain rule: "A writ can't issue until 48 hours after judgment (122(1)(a)). A writ on a residential tenancy can't be executed until 10 days after judgment (122(1)(b)), or 30 days for a tenant receiving SSI, SSDI or Colorado Works cash assistance (unless the judgment was for a substantial violation or the landlord has five or fewer single-family homes and no more than five units) or a victim-survivor who asserted the 13-40-104(4)(a) defense with documentation (122(1)(a.5))."
- Notes: the residential-evictions page's "usually given 48 hours" is not simply stale. 48 hours is the statutory wait before the writ issues (122(1)(a)), but the page omits the 10- and 30-day execution limits. Say that instead.
- lease_row `edu-eviction-hardship-stay-co` fits and already has the carve-outs.

**co-form-jdf109-writ-49-days:** OK. The statute (13-40-115(3)) says "forty-nine days after issuance"; the form says "from the date below".

**co-form-jdf98-server-qualification:** OK. Plain rule: "records sheriff fees" should be "records service fees (private process server or sheriff)".

**co-form-jdf107a-30-day-stay:** OK. lease_row: `edu-eviction-hardship-stay-co` (the 30-day writ delay) fits better than `edu-dv-repayment-plan-co`; replace it or add it.

**co-form-jdf250-venue-oath:** quote OK. The plain rule's last sentence overstates (G3). Fix: "A rent claim against a former tenant who no longer lives, works, studies or has a business office in the property's county cannot truthfully be marked Yes there; for a damage claim see the statute (13-6-411.5(2))." Notes: "Rule 506(a) has claims filed on JDF 250" is not what the 2001 text says; the page 7 image shows "JDF-250" struck. Fix: "Rule 506(a) requires claims on the forms appended to the rules; JDF 250 is the appended form (2008(17) Appendix)."

**co-form-jdf250-claim-limits:** OK. The limit is C.R.S. 13-6-411(1) (read; it also requires the certification). The higher-education exception in 411(2) doesn't matter for landlords.

**co-form-jdf250-attorney-notice-removal:** the plain rule drops the form's exception: "If the Plaintiff(s) is/are an attorney, you also may be represented by an attorney without filing a notice of representation." Fix: add it. Otherwise OK.

**co-form-jdf248-venue-conflict:** the conflict is confirmed. JDF 248 (R: Dec. 14, 2023) §1 reads "File in the county where the Defendant lives, works, or where the property is located." Rule 503(a) (2008), JDF 250 item 2 and the Opening a Case page limit the property county to restrictive-covenant and security deposit disputes. The guide also leaves out business office and student.
- Fix the row for G3: the statute (13-6-411.5(2)) is wider than the rule (deposit-statute actions, including damage-to-property claims) but still not "any" property claim, and not rent. Fix the plain rule: "...The statute and the rule both control over the guide; a rent claim filed where the rental is (with no defendant living, working, studying or having an office there) can be ended for venue (Rule 515(a) has the court check venue even on default)."
- Notes: "This is very likely how Taylor's claim reached the Colorado property county" is a guess about Taylor's case. Fix: "Possible explanation for lesson 6; confirm with Taylor in the pilot comparison." That is a question Taylor may answer, since it's his Colorado case.

**co-form-jdf248-interest-no-jury:** OK.

**co-form-jdf248-service-15-days-not-self:** OK as a reading of the guide. Mesh note: the guide's "Contact the Sheriff ... Or, Hire a professional process server" is narrower than Rule 504(b)(1), which allows "ANY OTHER PERSON OVER THE AGE OF EIGHTEEN YEARS, NOT A PARTY AND NOT A MEMBER OF THE FAMILY OF A PARTY". Add it to the notes (the rule controls; the guide isn't binding).

**co-form-jdf99a-cure-periods-and-service:** quote OK. Plain rule: "a household member over 15" should be "a family member (over 15) who also lives there", which is the form's own words and close to 13-40-108. Notes: add the form's header "JDF forms are an optional resource. They use the best understanding of the law at the time of publication." (G4).

## Counts

- 65 rows checked.
- OK: 38. Of these, 11 have note additions recommended (316.5(a), 355(a), CJD 13-01 forms, 98-01 costs, 515(a), the Opening a Case guide, ODR, JDF 100 county, JDF 100 posting, JDF 101 $25,000, JDF 101 mediation).
- Need a fix to the quote, the plain rule, the citation or the lease_row: 27 (303.1(b), 304(b)(2), 312.5(e), 316.5(c)-(d), 411(d), 355(b), 503(a), 520(b), CJD 13-01 limits, CJD 11-01, CJD 85-22, 509(b)(3), 509(a), 504(a), 511(a), 517(a), county-civil fees, JDF 100 fees, JDF 102 language, JDF 109 stay, JDF 98, JDF 107 A, JDF 250 venue, JDF 250 attorney, JDF 248 conflict, JDF 248 service, JDF 99 A).
  - Serious: 504(a) (struck words in quote), and 503(a), JDF 248 conflict, JDF 250 venue oath and 509(b)(3) (statute 13-6-411.5(2) / 13-6-407(2)(b) not reflected).
  - Citation errors: CJD 11-01 (VIII to XII); CJD 13-01 (citation too narrow).
  - Dropped conditions or exceptions: 303.1(b), 312.5(e), 316.5(c)-(d), 411(d), 520(b), 85-22, JDF 109 stay, JDF 250 attorney notice, 509(a), 517(a).
  - Wrong notes: county-civil fee pointer, JDF 100 fee range, JDF 102 primary language, JDF 101 checkbox, residential-evictions "48 hours".
  - lease_row mismatches: 303.1(b), 304(b)(2), 355(b), 511(a), county-civil fees, JDF 107 A (and weak: 312.5(e), JDF 102 jury fee, JDF 102 language).
- Missing row suggested: Rule 506(a), small claims claims must be on the appended forms (G4).

## Rows that wait on the compiled rules (Lexis, Taylor's Chrome)

All 28 C.R.C.P. rows (rows 1-18 and 27-36). Each is read only from a change order.
- The highest priority are those from orders with no clean copy (2001(16), 2007(02), 2008(17)): 503(a), 503(b), 504(a), 509(a), 509(b)(3), 510(a), 511(a), 515(a), 517(a), 519, 520(b).
- 504 also waits on Rule Change 2006-04, which is listed but wasn't saved (G2).
- Also read on Lexis: Rule 398 (venue), 305.5(d) and 506(a).
