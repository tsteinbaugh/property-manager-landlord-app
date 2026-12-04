# Independent check, round 3 (last): Fremont County Court, Small Claims Division, 11th JD, Fremont County Sheriff

Staging file: `legal-tracker/research/staging/court-fremont.csv` (15 rows). I checked it on 2026-12-03 from disk only, with no fetches, and did not edit the CSV. I read every row fresh, not only round 2's fix.

**Counts: 15 checked. OK 10, MINOR 5, SERIOUS 0.**

What I did:
- **Quotes.** I split each quote on `[...]`, applied NFKC, folded curly quotes and dashes, and collapsed whitespace. I then searched for each piece in `courts/fremont/txt/`, the Douglas copy of the E-Filing for Non-Attorneys page, `rules/` and the C.R.S. 2026 titles. All 96 pieces were found verbatim, each in the source its row names.
- **Related ids.** Every `crt-` and `co-` id in the rules and notes exists in `court-rules-CO.csv` or a staging file.
- **Sources read:**
  - Fremont pages: the county page, location page, Judges and Staff, Virtual Courtrooms, Self-Help page and its three flyers, and the eight directive-listing pages.
  - Directives: 26-01, 18-03, 17-01, 17-02, 17-06, 16-04, 16-05, 08-03 and 06-02.
  - Sheriff: the Civil Process page, the fee and mileage schedule and the information form.
  - The statewide e-filing page.
- **Higher law read in full:**
  - C.R.S. 13-40-108, 111, 112, 113, 113.5, 115, 117, 118, 120 and 122(1); 13-6-410; 13-6-501.
  - C.R.S. 30-1-104(1)(a)-(h.5), (gg), (1.5) and (2); 105.5; 106; 107; 108; 109; 116.
  - C.R.C.P. 306(a), 312(a), 411, 507, 511 and 515.
  - C.R.M. 3(f) and 8 (a county court magistrate needs a 13-6-501 waiver for civil trials; consistent with the FED-returns row).

---

## FINDINGS

### crt-co-fremont-money-returns: MINOR (312(a)'s exceptions dropped, including the Rule 304(e) one)

C.R.C.P. 312(a):
> Except as otherwise provided in this Rule and Rule 312.5, the appearance date shall not be more than 63 days from the date of the issuance of the summons and the summons must have been served at least 14 days before the appearance date. When circumstances require that the plaintiff proceed under Rule 304(e), the above limitation shall not apply and the appearance date shall not be less than 14 days after the completion of service by publication or mail.

The row states the 63-day and 14-day limits with no exceptions, and its landlord line gives "14 to 63 days out" as the rule. A money case against a former tenant who has moved is exactly the case where service by publication or mail may be needed. The VERIFIED `co-rule-312-a-civil-appearance-date`, which the row points to, keeps both exceptions.

Replace:
> the appearance date can be no more than 63 days after the summons issues, and the summons must be served at least 14 days before it (C.R.C.P. 312(a); co-rule-312-a-civil-appearance-date);
with:
> except as Rules 312 and 312.5 provide otherwise, the appearance date can be no more than 63 days after the summons issues, and the summons must be served at least 14 days before it; when the plaintiff must proceed under Rule 304(e), those limits don't apply and the appearance date must be at least 14 days after service by publication or mail is complete (C.R.C.P. 312(a); co-rule-312-a-civil-appearance-date);

Replace:
> pick a Monday appearance date 14 to 63 days out when you prepare the summons, serve it at least 14 days before, use the time on the summons,
with:
> pick a Monday appearance date 14 to 63 days out when you prepare the summons (or, if you must serve under Rule 304(e), at least 14 days after service by publication or mail is complete), serve it at least 14 days before, use the time on the summons,

### crt-co-fremont-sheriff-eviction-posting: MINOR (summons trigger in the landlord line is narrower than 112(1))

C.R.S. 13-40-112(1):
> If a defendant provides the plaintiff with written or actual notice that the defendant is a victim-survivor of unlawful sexual behavior, stalking, domestic violence, or domestic abuse, the plaintiff shall only perfect service through personal service to the defendant who provided the written or actual notice.

The rule body and the notice step in this same landlord line use the statute's words, "written or actual notice". The summons step says "has told you", which a landlord could read as excluding a tenant who gave written notice, or who gave the landlord actual notice without saying it. Answering YES to posting in that case would break 112(1).

Replace:
> and answer NO for a tenant who has told you they are a victim-survivor;
with:
> and answer NO for a tenant who has given you written or actual notice of being a victim-survivor;

### crt-co-fremont-sheriff-writ-fee: MINOR ("Consistent with the statute" is wider than what was read)

C.R.S. 30-1-104(1)(gg):
> A sheriff may charge a fee under this paragraph (gg) after the sheriff has provided a detailed accounting of his or her actual expenses to the person requesting such service.

Fee schedule:
> Writ of Restitution- Service and Execution $155.00 + Mileage

Civil Process Information Form:
> Pursuant to Colorado Law (CRS 30-1-116), The Sheriff's Office requires that all fees be paid in advance.

The flat $155 is collected in advance, and nothing the sheriff publishes mentions the accounting (gg) requires before the fee is charged. The amount is within the $200 cap. But "Consistent with the statute" says more than the pages show. The VERIFIED Jefferson row states the same gap ("The flat fees within the $200 cap don't mention that accounting"). The row's landlord line already tells the landlord to ask for the accounting, so only the label changes.

Replace:
> Consistent with the statute, not called a conflict: for service
with:
> Within the statute's cap, not called a conflict, though the schedule doesn't mention the detailed accounting the statute requires before the fee is charged: for service

### crt-co-11jd-cjd-17-01-cost-bonds: MINOR (the landlord's appeal steps stop at the bond; 411(a)'s record fee and 35-day docketing are dropped)

C.R.C.P. 411(a):
> Upon filing of the notice of appeal, the posting and approval of the bond, and the deposit by the appellant of an estimated fee in advance for preparing the record, the county court shall discontinue all further proceedings and recall any execution issued. The appellant shall also, within 35 days after the filing of the notice of appeal, docket the case in the district court and pay the docket fee.

The landlord line reads as the full list of steps for a landlord who appeals. A landlord who follows it would skip the record fee deposit and the 35-day docketing.

Replace:
> file the notice of appeal and the Rule 411(a) appeal bond within 14 days unless the court tells you no bond is needed;
with:
> file the notice of appeal and the Rule 411(a) appeal bond within 14 days unless the court tells you no bond is needed, deposit the estimated fee for preparing the record, and docket the case in the district court and pay the docket fee within 35 days after the notice of appeal;

### crt-co-11jd-which-orders-govern: MINOR (26-01 covers only district court magistrates)

Directive 26-01:
> Order Assigning District Judges to Perform District Court Magistrate Reviews [...] Pursuant to C.R.M. 7(b), the chief judge "shall designate one or more district judges to review orders or judgments of district court magistrates."

The directive's table lists only Fremont Divisions 4 and 5 (district court magistrates). It doesn't list the County Court Magistrate (Division C), who may hear FED and small claims cases. "Each magistrate's decisions" reads as if it reached that magistrate too.

Replace:
> 26-01 (which district judge reviews each magistrate's decisions;
with:
> 26-01 (which district judge reviews each district court magistrate's decisions, not the County Court Magistrate's;

## OK

- `crt-co-11jd-cjd-18-03-recordings`: the 18-03 text is right, and "Chief Justice Directive 05-03" is the right reading (17-06 voids the district's own 05-03, not 06-02). The 06-02 signing condition and its electronic recording are right. The 13-6-410 conflict is sized to small claims appeals. 411(b)'s 42 days, 117(1), 118 ("not perfected"; "shall affirm" on the appellee's motion) and 120 are right.
- `crt-co-11jd-cjd-16-05-closures`: the posting and rescheduling steps match the directive. The closures match the page as saved, with "'@ 3:00'". 306(a)(1)-(2) are right (a closed weekday is a legal holiday; forward and backward counting).
- `crt-co-11jd-cjd-08-03-district-efiling`: the 08-03 scope, exemptions and pro se paper filing match. 17-02's scope and its promissory-note step match. 113.5(1)'s "residential action filed in county court" makes "not a conflict" right.
- `crt-co-fremont-clerk-filing`: the hours, lunch closure, phone, fax and email limit match the county and location pages. The e-filing statements (DR and eviction only, register, opt in, "cannot be started in CCE", fee waiver) match. The 113.5(1)(b) mesh is left for the courts.
- `crt-co-fremont-fed-returns`: the Thursday 9:00 a.m. return, the judges and divisions, 13-6-501(5) (consistent with C.R.M. 3(f)(2) and 8(b)(2)), 111(1), 113(1)(a)-(b), (4)(a) and (a.5) are right, with their exceptions. The 7-to-14-day window always holds a Thursday.
- `crt-co-fremont-remote`: the page's prior-approval line, the meeting codes and the phone number match. The conflict with 113.5(1)(a) and (2) is sized to residential county court evictions. 113(4)(c) is tied to "after an answer".
- `crt-co-fremont-self-help`: the coordinator's details, the Ask an Attorney flyer (15 minutes, phone or Zoom, the sign-up emails or the courthouse coordinator), the Legal Resource Day flyer, the 2026 clinics flyer and the sheriff's no-legal-advice line all match.
- `crt-co-fremont-sheriff-civil-service`: the office details, Friday closure, 3:00 p.m. line, billing accounts, fees, Zone 1 figures and inmate mileage match the page and schedule. The (h.5)(I)-(II) conflict is sized to one operational period. 105.5, (a.5) and (b.5) are right. The 112 summary ties the mailing to posting.
- `crt-co-fremont-sheriff-refund-under-5`: the quote, 106(1)-(2), 109 and 116(1) are right, with 116(1)'s exception kept. The conflict is sized right.
- `crt-co-fremont-sc-not-published`: the search result, return dates and $35 fee match. 507, 511(b) (through the VERIFIED row), 515(a) and 13-6-410 are right.
