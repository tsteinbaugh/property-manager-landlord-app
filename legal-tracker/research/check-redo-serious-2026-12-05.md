# Check: the 9 rows the site-search redo changed, Clear Creek, and the 17th JD's 2020 mediation order (2026-12-05)

One independent check round on the VERIFIED rows `check-search-redo-2026-12-05.md` changed with new findings, plus the two Clear Creek rows and the Adams and 17th JD rows. Read: `decision-log-CO.md` ("Site search evidence void", "Targeted fix: site searches redone"), `docs/court-research.md`, the saved files in `~/court-corpus-build/CO/search-redo/` (html, and `txt/` for the PDFs and the Word file), the unit folders, the official 2026 C.R.S. text (annotations cut) and the rules in `rules/lexis/`.

**Method:**
- Every `quote` piece (split at `[...]`) in the 11 rows was machine-checked against the saved sources, after collapsing whitespace only. All pieces were found, with three source quirks that aren't wording changes:
  - Lake's "Judge Scott" sentence: the page has `<strong>` tags inside the sentence.
  - Eagle's sheriff fee table: the PDF has zero-width spaces between the cells.
  - Rule 515's "plaintiff's claim": the four small claims rows print a straight apostrophe where the rule has ’. The fix is below.
- Every quote piece proposed here was also machine-checked: 33 pieces, all found exactly.
- 28 planted near misses were tested; all 28 were refused. They include:
  - a word dropped ("any fee" for "any fee, charge, or cost");
  - "tenant" for "defendant";
  - "at least" for "not less than";
  - "the plaintiff" for "plaintiff";
  - "9058(c)" for "9058 (c)";
  - "INCLUDING" for "EXCLUDING";
  - "Court civil" for "Court Civil";
  - "per party per hour" for "per party/per hour";
  - "30 days" for "35 days";
  - "seven (7) days" for "five (5) days";
  - "May 29 2020" without the comma;
  - "January 25, 2020" for 2021;
  - "to mediation services" for "for mediation services";
  - "showing" for "demonstrating";
  - "in court because" without "in the action filed";
  - "four mountain" without "central";
  - "counties" for "Counties";
  - "and" for "&";
  - "APPEAR" without "IN PERSON";
  - "72 hours" for "48 hours";
  - the order's own typos corrected ("nonappearing", "Plaintiff shall file ... medication", "after the defendant’s");
  - "one days" without the apostrophe;
  - "witnesses at trial" without "or the production of evidence";
  - a dropped "thereby".

  Three planned near misses turned out to be real text in another saved file (the Broomfield CMO has "shall file a brief status report" and "against the non-appearing party"). They were replaced and aren't counted. One more matched only after the curly apostrophe was normalized; the exact match refused it, but it isn't counted either.
- Every pointer id in `rule`, `notes` and `lease_row` of the 11 rows exists in `court-rules-CO.csv`, and so does every id the proposed fixes add, except the new row proposed under crt-co-adams-sc-no-local-info.

## FINDINGS

### crt-co-broomfield-fed-returns: SERIOUS (unflagged conflict with the answer-fee statutes; one quote read wider than its text)

The new 2021 CMO and FED advisement findings are quoted accurately. The conflict between the in-person and WebEx requirements and 13-40-113.5(1)(a) is quoted on both sides, and the statute is held to control. Three problems remain.

1. **SERIOUS: the answer fee.** The row says the advisement lets "a tenant ... mail an answer with the fee". The advisement does say "Send your Answer and filing fee via US Mail". But a tenant pays no fee to answer an eviction complaint:
   - C.R.S. 13-32-101(1)(c)(V): "A defendant or third-party defendant shall not be charged any fee, charge, or cost for filing an answer in response to a forcible entry and detainer complaint".
   - 13-40-113.5(1)(c)(II): "The court shall not assess, charge, or collect an e-filing fee, service fee, or any other fee associated with the filing of motions, answers, or documents that are filed by a defendant."

   The row repeats the advisement's fee as a fact and doesn't state the conflict. A landlord could treat a fee-less answer as defective. Other VERIFIED rows already state the no-fee rule (for example the Jefferson clerk rows, citing 13-32-101(1)(c)(V) and 113.5(1)(c)(II)).
2. **MINOR: the CMO's paragraph 1.** The row reads it as applying "when the plaintiff has a lawyer". The paragraph says "For all County Court Civil FED and/or County Court Money Demand case(s)" the plaintiff serves the advisement with the summons, and "Neither attorney/defendant is required to appear". Paragraph 2 then covers self-represented plaintiffs. The text doesn't say "when the plaintiff has a lawyer"; the row should state the two paragraphs as written.
3. **MINOR: "when neither party has a lawyer".** The advisement's "IF BOTH PARTIES TO THE CASE ARE NOT REPRESENTED BY AN ATTORNEY" can also be read as "if not both are represented". The row should quote it rather than choose a reading. Either way, the course (attend the return) is safe.
4. **The course:** appearing in person meets both the advisement and the statute. Remote attendance is chosen on JDF 105 at least 48 hours ahead, which crt-co-broomfield-virtual-prior-approval already says. The fix makes both explicit.

In `rule`, replace:
> The order, written while COVID-19 limited the number of people in the building, says that when the plaintiff has a lawyer 'Neither attorney/defendant is required to appear at the Return Date', but a self-represented plaintiff 'will be given the advisement along with the summons to serve on the defendant(s)' and then 'Both parties are required to appear at the Return Date';
with:
> The order, written while COVID-19 limited the number of people in the building, says that in all county court FED and money demand cases the plaintiff serves 'the appropriate Advisement form along with the Summons' and 'Neither attorney/defendant is required to appear at the Return Date', and that self-represented plaintiffs 'will be given the advisement along with the summons to serve on the defendant(s)' and 'Both parties are required to appear at the Return Date';

In `rule`, replace:
> The FED advisement says that when neither party has a lawyer 'BOTH PARTIES ARE REQUIRED TO APPEAR IN PERSON at the date and time listed on the Summons', and that a tenant may mail an answer with the fee at least five business days before the return or file it in person at 17 Descombes Drive.
with:
> The FED advisement says 'IF BOTH PARTIES TO THE CASE ARE NOT REPRESENTED BY AN ATTORNEY, BOTH PARTIES ARE REQUIRED TO APPEAR IN PERSON at the date and time listed on the Summons' (it doesn't say whether that means neither party or only one has a lawyer), and that a tenant may send the answer 'and filing fee' by mail at least five business days before the return or file it in person at 17 Descombes Drive. A tenant pays no fee to answer an eviction complaint: 'A defendant or third-party defendant shall not be charged any fee, charge, or cost for filing an answer in response to a forcible entry and detainer complaint' (C.R.S. 13-32-101(1)(c)(V)), and in a residential eviction in county court the court may not charge any fee for answers or other documents a defendant files (13-40-113.5(1)(c)(II)); the statutes control over the advisement's fee.

In `rule`, replace:
> in person or through the Broomfield evictions room if you chose remote attendance;
with:
> in person (which meets both the advisement and the statute) or through the Broomfield evictions room if you chose remote attendance on JDF 105 at least 48 hours ahead (crt-co-form-jdf105-remote-48-hours);

In `rule`, replace:
> follow the court's notices in your case for anything else.
with:
> don't treat the tenant's answer as defective for lack of a fee; follow the court's notices in your case for anything else.

In `quote`, replace:
> hearing, trial, or other court proceeding.
with:
> hearing, trial, or other court proceeding. [...] For all County Court Civil FED and/or County Court Money Demand case(s), the Plaintiff will begin immediately serving the Defendant(s) with the appropriate Advisement form along with the Summons. [...] A defendant or third-party defendant shall not be charged any fee, charge, or cost for filing an answer in response to a forcible entry and detainer complaint [...] The court shall not assess, charge, or collect an e-filing fee, service fee, or any other fee associated with the filing of motions, answers, or documents that are filed by a defendant.

In `citation`, replace:
> C.R.S. 13-40-113.5(1)(a); C.R.S. 13-6-501(5)
with:
> C.R.S. 13-32-101(1)(c)(V); C.R.S. 13-40-113.5(1)(a), (1)(c)(II); C.R.S. 13-6-501(5)

**Lead, not this row:**
- The Broomfield page's money-case advisement (media/7296: "NEITHER PARTY IS REQUIRED TO APPEAR IN PERSON"; "a Mandatory Mediation Order will be mailed to you").
- The 2021 CMO's paragraph 9 (mandatory mediation in Broomfield money demand cases after an answer).

Both bear on a Broomfield county civil money case, and no Broomfield row covers money cases.

### crt-co-jefferson-sc-response-form: MINOR (attorney sentence wider than the brochure and not measured against Rule 520(b); subpoena step narrower than Rule 345(c))

The brochure quotes are verbatim. The venue comparison is right: the brochure's property-county line is narrower than 13-6-411.5(2), and the statute controls. The $7,500 limit, filing cap and 15-day service match the statewide rows. The row has no research-process text, and its pointers exist. Two problems:

1. **The attorney sentence.** The row says "a party's attorney files an entry of appearance at least seven days before the first scheduled trial date". The sentence is in the brochure's "OPTIONS FOR DEFENDANTS" panel: "If you choose to hire an attorney, your attorney must file an entry of appearance ... The Plaintiff will then also be provided an opportunity to hire an attorney."
   - C.R.C.P. 520(b) opens small claims to attorneys only "On the written notice of the defendant ... filed not less than seven days before the first scheduled trial date". After that notice, "plaintiff may also be represented by an attorney".
   - "A party's attorney" reads as if a landlord could bring a lawyer by filing an appearance. The rule controls (crt-co-form-jdf256-attorney-notice).
2. **The subpoena step.** Small claims subpoenas are served under C.R.C.P. 345 (Rule 510(b)). Rule 345(c) also requires tendering a day's attendance fee and mileage. The 48 hours applies "Unless otherwise ordered by the court for good cause shown". The brochure's sentence leaves both out.

In `rule`, replace:
> and a party's attorney files an entry of appearance at least seven days before the first scheduled trial date.
with:
> and, in its section for defendants, that a defendant's attorney 'must file an entry of appearance with the Court at least seven days before the date set for the first scheduled trial date' and the plaintiff 'will then also be provided an opportunity to hire an attorney'. Under C.R.C.P. 520(b) it is the defendant's written notice on the appended form (JDF 256), filed not less than seven days before the first scheduled trial date, that lets a lawyer appear, after which the plaintiff may also have one; otherwise no attorney appears except as 13-6-407 and Rule 509(b)(2) allow (crt-co-form-jdf256-attorney-notice); the rule controls.

In `rule`, replace:
> a subpoena 'must be personally served on the witness at least 48 hours before the trial date';
with:
> a subpoena 'must be personally served on the witness at least 48 hours before the trial date' (small claims subpoenas are served under C.R.C.P. 345 (Rule 510(b)), which also has the server tender the fees for one day's attendance and mileage, and lets the court order another time for good cause; C.R.C.P. 345(c));

In `quote`, replace:
> Revised 12/13/2018. This brochure is published by the 1st Judicial District as a public service.
with:
> Revised 12/13/2018. This brochure is published by the 1st Judicial District as a public service. [...] OPTIONS FOR DEFENDANTS [...] If you choose to hire an attorney, your attorney must file an entry of appearance with the Court at least seven days before the date set for the first scheduled trial date. The Plaintiff will then also be provided an opportunity to hire an attorney. [...] On the written notice of the defendant, that the defendant will be represented by an attorney, pursuant to forms appended to these rules filed not less than seven days before the first scheduled trial date, the defendant may be represented by an attorney. [...] Thereupon, plaintiff may also be represented by an attorney. [...] Subpoenas for the attendance of witnesses or the production of evidence at trial shall be issued and served pursuant to C.R.C.P. 345. [...] Service of a subpoena upon a person named therein shall be made by delivering a copy thereof to such person and by tendering the fees for one day’s attendance and mileage allowed by law. [...] Unless otherwise ordered by the court for good cause shown, such subpoena shall be served no later than 48 hours before the time for appearance set out in said subpoena.

In `citation`, replace:
> C.R.S. 13-32-101(1)(c)(III.5), (1)(d), (9);
with:
> C.R.S. 13-32-101(1)(c)(III.5), (1)(d), (9); C.R.C.P. 345(c), 510(b), 520(b);

### crt-co-teller-returns: MINOR (the course for the 2023 affidavit leaves out the 30-day state notice and a covered property with no covered mortgage)

**Accurate:** the 2023 order's quotes, the 2023 order and affidavit, and its relation to the 2026 order. The 2026 Division T order restates only the 2023 order's appearance, exhibit and Webex paragraphs (with a new Webex code), and says nothing about replacing it. So "doesn't say whether it replaces" is exact. Filing the affidavit is safe under either reading, as long as it is true.

The row's own course has two gaps:
1. **The 30-day state notice.** C.R.S. 38-12-1502(1) has every landlord who starts an eviction for nonpayment of rent comply with 9058(c)'s notice. The VERIFIED crt-co-cares-adopted-state and crt-co-elpaso-cares-affidavit take the cautious course of filing no sooner than 30 days after the demand. A Teller landlord following this row could sign Option A and file after a 10-day demand.
2. **Coverage with no covered mortgage.** "Option A only where no ground of coverage applies" leaves no path for a property covered by a housing program but with no covered mortgage. Option A's words are then true but the row bars it, and Option B's mortgage statement is false.

In `rule`, replace:
> For a landlord in Teller County Court: file the Division T C.A.R.E.S. Act Affidavit with the complaint, choosing Option A only where no ground of coverage applies, with the mediation affidavit (crt-co-mediation-affidavit);
with:
> For a landlord in Teller County Court: in any eviction for unpaid rent, file no sooner than 30 days after serving the demand, whichever option fits (C.R.S. 38-12-1502(1) has every landlord who starts an eviction for nonpayment of rent comply with the notice requirements of 15 U.S.C. 9058(c), and whether that reaches a property the federal law doesn't cover is for the courts; crt-co-cares-adopted-state, crt-co-cares-30-day-notice); file the Division T C.A.R.E.S. Act Affidavit with the complaint, choosing Option A only where no ground of coverage applies; where the property is covered on another ground (a covered housing program or the rural housing voucher program) but has no covered mortgage, neither option's words fit as printed, so give the 30 days' notice and state the ground of coverage and the notice given truthfully on the affidavit; file it with the mediation affidavit (crt-co-mediation-affidavit);

In `quote`, replace:
> I have complied with the requirements of the Act in that I provided the tenant/defendant in this case a thirty (30) day Demand for Compliance or Possession.
with:
> I have complied with the requirements of the Act in that I provided the tenant/defendant in this case a thirty (30) day Demand for Compliance or Possession. [...] A landlord who initiates an eviction proceeding for nonpayment of rent against a tenant shall comply with the notice requirements set forth in 15 U.S.C. sec. 9058 (c), as enacted into law on March 27, 2020, notwithstanding any changes in federal law that may occur or may have occurred subsequent to this date.

In `citation`, replace:
> C.R.S. 13-40-111(1), 13-40-112(3), 13-40-113(4)(a);
with:
> C.R.S. 13-40-111(1), 13-40-112(3), 13-40-113(4)(a), 38-12-1502(1);

### crt-co-eagle-sc-not-published: MINOR (the new source isn't cited; "may refer" rests only on another county's row; the course doesn't cover mediation; apostrophe)

The overview sentence is verbatim, and so is the heading ("2024" stands on its own line above "FIFTH JUDICIAL DISTRICT—COURT OVERVIEW"). "(2024, on the Judicial Branch site)" is right. Still to fix:
- The 2024 overview isn't in `citation`.
- The "court may refer" statement rests only on a Routt row. It should name 13-22-311, with its exceptions in (1) and (4).
- The course says nothing about mediation.

The overview's "One County Court judge in each of the four counties is responsible for ... small claims" (2024) sits beside the row's later 5th JD order 2026-10 (case-number division). The 2026 order is later and the row follows it, so this is no conflict for the row.

In `rule`, replace:
> and the court may refer a case to mediation (crt-co-routt-sc-returns-mediation).
with:
> and a county court, as a court of record, may refer a case to mediation, subject to the exceptions in C.R.S. 13-22-311(1) and (4) (crt-co-routt-sc-returns-mediation).

In `rule`, replace:
> plan to appear in person; bring your evidence
with:
> plan to appear in person; if the court sends the case to a volunteer mediator, take part as it directs; bring your evidence

In `quote`, replace:
> support the plaintiff's claim.
with:
> support the plaintiff’s claim.

In `quote`, replace:
> FIFTH JUDICIAL DISTRICT—COURT OVERVIEW
with:
> FIFTH JUDICIAL DISTRICT—COURT OVERVIEW [...] Any court of record may, in its discretion, refer any case for mediation services or dispute resolution programs, subject to the availability of mediation services or dispute resolution programs; except that the court shall not refer the case to mediation services or dispute resolution [...] programs where one of the parties claims that the party has been the victim of physical or psychological abuse by the other party, at any time and regardless of prior participation, and states that the party is thereby unwilling to enter into mediation services or dispute resolution programs. [...] In no event shall a party be denied the right to proceed in court in the action filed because of failure to pay the mediator.

In `citation`, replace:
> C.R.S. 13-6-410, 13-6-411.5;
with:
> 5th Judicial District, 2024 Court Overview (coloradojudicial.gov/sites/default/files/2025-03/05_Overview.pdf); C.R.S. 13-6-410, 13-6-411.5, 13-22-311(1), (4);

### crt-co-summit-sc-not-published: MINOR (same as Eagle)

Verbatim, and the pointers exist. The same four fixes as Eagle apply:
- cite the overview;
- name 13-22-311 for "may refer";
- add mediation to the course;
- fix the apostrophe.

In `rule`, replace:
> and the court may refer a case to mediation (crt-co-routt-sc-returns-mediation).
with:
> and a county court, as a court of record, may refer a case to mediation, subject to the exceptions in C.R.S. 13-22-311(1) and (4) (crt-co-routt-sc-returns-mediation).

In `rule`, replace:
> plan to appear in person; bring your evidence
with:
> plan to appear in person; if the court sends the case to a volunteer mediator, take part as it directs; bring your evidence

In `quote`, replace:
> support the plaintiff's claim.
with:
> support the plaintiff’s claim.

In `quote`, replace:
> FIFTH JUDICIAL DISTRICT—COURT OVERVIEW
with:
> FIFTH JUDICIAL DISTRICT—COURT OVERVIEW [...] Any court of record may, in its discretion, refer any case for mediation services or dispute resolution programs, subject to the availability of mediation services or dispute resolution programs; except that the court shall not refer the case to mediation services or dispute resolution [...] programs where one of the parties claims that the party has been the victim of physical or psychological abuse by the other party, at any time and regardless of prior participation, and states that the party is thereby unwilling to enter into mediation services or dispute resolution programs. [...] In no event shall a party be denied the right to proceed in court in the action filed because of failure to pay the mediator.

In `citation`, replace:
> C.R.S. 13-6-410, 13-6-411.5, 30-1-104(1)(b.5);
with:
> 5th Judicial District, 2024 Court Overview (coloradojudicial.gov/sites/default/files/2025-03/05_Overview.pdf); C.R.S. 13-6-410, 13-6-411.5, 13-22-311(1), (4), 30-1-104(1)(b.5);

### crt-co-lake-sc-not-published: MINOR (same as Eagle)

Verbatim. The "Judge Scott" sentence matches the page; the `<strong>` tags inside it don't change the words. The same four fixes as Eagle apply.

In `rule`, replace:
> and the court may refer a case to mediation (crt-co-routt-sc-returns-mediation).
with:
> and a county court, as a court of record, may refer a case to mediation, subject to the exceptions in C.R.S. 13-22-311(1) and (4) (crt-co-routt-sc-returns-mediation).

In `rule`, replace:
> plan to appear in person; bring your evidence
with:
> plan to appear in person; if the court sends the case to a volunteer mediator, take part as it directs; bring your evidence

In `quote`, replace:
> support the plaintiff's claim.
with:
> support the plaintiff’s claim.

In `quote`, replace:
> FIFTH JUDICIAL DISTRICT—COURT OVERVIEW
with:
> FIFTH JUDICIAL DISTRICT—COURT OVERVIEW [...] Any court of record may, in its discretion, refer any case for mediation services or dispute resolution programs, subject to the availability of mediation services or dispute resolution programs; except that the court shall not refer the case to mediation services or dispute resolution [...] programs where one of the parties claims that the party has been the victim of physical or psychological abuse by the other party, at any time and regardless of prior participation, and states that the party is thereby unwilling to enter into mediation services or dispute resolution programs. [...] In no event shall a party be denied the right to proceed in court in the action filed because of failure to pay the mediator.

In `citation`, replace:
> C.R.S. 13-6-410, 13-6-411.5;
with:
> 5th Judicial District, 2024 Court Overview (coloradojudicial.gov/sites/default/files/2025-03/05_Overview.pdf); C.R.S. 13-6-410, 13-6-411.5, 13-22-311(1), (4);

### crt-co-eagle-mediation-not-published: MINOR (the new source isn't cited)

The new sentence is verbatim, no wider than its text, and points to the small claims row. "No 5th JD order or Eagle County page sets up or requires mediation" stays true: the overview is neither an order nor the county page. The course already covers a referral ("if the court's papers in your case refer it to mediation"). Only `citation` lacks the overview.

In `citation`, replace:
> C.R.S. 13-40-110(1)(a), (d)
with:
> 5th Judicial District, 2024 Court Overview (coloradojudicial.gov/sites/default/files/2025-03/05_Overview.pdf); C.R.S. 13-40-110(1)(a), (d)

### crt-co-lake-mediation-not-published: MINOR (the new source isn't cited)

The same finding as Eagle's mediation row.

In `citation`, replace:
> C.R.S. 13-40-110(1)(a), (d)
with:
> 5th Judicial District, 2024 Court Overview (coloradojudicial.gov/sites/default/files/2025-03/05_Overview.pdf); C.R.S. 13-40-110(1)(a), (d)

### crt-co-summit-mediation-not-published: MINOR (the new source isn't cited)

The same finding as Eagle's mediation row.

In `citation`, replace:
> C.R.S. 13-40-110(1)(a), (d)
with:
> 5th Judicial District, 2024 Court Overview (coloradojudicial.gov/sites/default/files/2025-03/05_Overview.pdf); C.R.S. 13-40-110(1)(a), (d)

### crt-co-clear-creek-sc-not-published: MINOR (needs the 5th JD volunteer mediator sentence; apostrophe)

Yes, it needs the sentence. The overview says the district "is comprised of the four central mountain counties of Clear Creek, Summit, Lake, and Eagle" and that "Volunteer mediators provide support to the small claims docket in each of the Counties". So it reaches Clear Creek exactly as it reaches the other three. The row's "publish no small claims page, handout, schedule or division notice" stays true. Its notes rightly don't rely on the void searches.

In `rule`, replace:
> publish no small claims page, handout, schedule or division notice.
with:
> publish no small claims page, handout, schedule or division notice. The 5th Judicial District's court overview (2024, on the Judicial Branch site), which names Clear Creek among the district's four counties, says 'Volunteer mediators provide support to the small claims docket in each of the Counties'; it doesn't say how a case is sent to a mediator or whether taking part is required, and a county court, as a court of record, may refer a case to mediation, subject to the exceptions in C.R.S. 13-22-311(1) and (4) (crt-co-routt-sc-returns-mediation).

In `rule`, replace:
> plan to appear in person; bring your evidence
with:
> plan to appear in person; if the court sends the case to a volunteer mediator, take part as it directs; bring your evidence

In `quote`, replace:
> support the plaintiff's claim.
with:
> support the plaintiff’s claim.

In `quote`, replace:
> but not more than twenty dollars;
with:
> but not more than twenty dollars; [...] The Fifth Judicial District is comprised of the four central mountain counties of Clear Creek, Summit, Lake, and Eagle. [...] Volunteer mediators provide support to the small claims docket in each of the Counties greatly streamlining the process and enhancing the outcomes. [...] Any court of record may, in its discretion, refer any case for mediation services or dispute resolution programs, subject to the availability of mediation services or dispute resolution programs; except that the court shall not refer the case to mediation services or dispute resolution [...] programs where one of the parties claims that the party has been the victim of physical or psychological abuse by the other party, at any time and regardless of prior participation, and states that the party is thereby unwilling to enter into mediation services or dispute resolution programs. [...] In no event shall a party be denied the right to proceed in court in the action filed because of failure to pay the mediator.

In `citation`, replace:
> C.R.S. 13-6-407(2)(b), 13-6-410, 13-6-411.5, 30-1-104(1)(b.5);
with:
> 5th Judicial District, 2024 Court Overview (coloradojudicial.gov/sites/default/files/2025-03/05_Overview.pdf); C.R.S. 13-6-407(2)(b), 13-6-410, 13-6-411.5, 13-22-311(1), (4), 30-1-104(1)(b.5);

In `notes`, replace:
> Compare crt-co-summit-sc-not-published and crt-co-lake-sc-not-published.
with:
> Compare crt-co-summit-sc-not-published and crt-co-lake-sc-not-published. The 5th JD 2024 overview is search-redo/doc-05-overview-2025-03.pdf (text in search-redo/txt/), read 2026-12-05 (check-redo-serious-2026-12-05.md).

### crt-co-clear-creek-mediation-not-published: MINOR (needs the 5th JD volunteer mediator sentence)

Yes, it needs the sentence, for the same reason as the small claims row. The row's course already covers a referral.

In `rule`, replace:
> and the county page only links the statewide Find a Mediator page.
with:
> and the county page only links the statewide Find a Mediator page. The district's court overview (2024) says 'Volunteer mediators provide support to the small claims docket in each of the Counties', without saying how a case reaches them or whether taking part is required (crt-co-clear-creek-sc-not-published).

In `quote`, replace:
> and a new complaint must be filed.
with:
> and a new complaint must be filed. [...] The Fifth Judicial District is comprised of the four central mountain counties of Clear Creek, Summit, Lake, and Eagle. [...] Volunteer mediators provide support to the small claims docket in each of the Counties greatly streamlining the process and enhancing the outcomes.

In `citation`, replace:
> C.R.S. 13-40-110(1)(a), (d)
with:
> 5th Judicial District, 2024 Court Overview (coloradojudicial.gov/sites/default/files/2025-03/05_Overview.pdf); C.R.S. 13-40-110(1)(a), (d)

### crt-co-adams-sc-no-local-info: MINOR (its "no ... mediation program ... is published" is now wider than the evidence)

**The order.** `search-redo/txt/doc-broomfield-media-7297-mandatory-mediation-money.txt` is the "ADMINISTRATIVE ORDER OF THE CHIEF JUDGE", "Issued May 29, 2020", signed by Emily E. Anderson, Chief Judge, Seventeenth Judicial District. Its title is "ORDER MANDATING MEDIATION FOR ALL ADAMS COUNTY COURT CIVIL MONETARY CASES EXCLUDING FORCIBLE ENTRY & DETAINER CASES, OR CASES OTHERWISE EXEMPTED BY THE COURT."
- **Where it is linked:** only from Broomfield's "County Court - Civil" page, as "Mandatory Mediation Order: Civil Monetary Cases, issued on January 25, 2021". The saved 17th JD order listings (Adams and Broomfield) show no orders at all.
- **What it requires:** after the defendant answers, the plaintiff contacts the defendant to schedule mediation. The parties pick a private mediator or use ODR ($60 per party per hour, two-hour minimum, payment assistance on JDF 211). They schedule within 35 days of the answer and finish within 75. The plaintiff files a status report within 5 days of scheduling. On success, the plaintiff files JDF 75 and JDF 106 within 5 days; on failure, a Notice of Completion and a request for a hearing within 5 days. A party who fails to appear may face a default.
- **Measured against C.R.S. 13-22-311:**
  - (1): the court "shall not refer" where a party claims abuse and is unwilling, and may exempt a case on a motion filed within five days of a referral order.
  - (4): "In no event shall a party be denied the right to proceed in court in the action filed because of failure to pay the mediator".
  - The order's "Parties split cost" and its default warnings must yield to these. Whether a district-wide chief judge's order is a referral under 13-22-311 is for the courts.

**Which rows should state it:**
- The order excludes FED cases. So no Adams eviction row (crt-co-adams-fed-no-local-notice, crt-co-adams-fed-returns-webex, crt-co-adams-virtual-prior-approval) needs it, and neither does any crt-co-17jd-* row (transcripts, clinic).
- No VERIFIED row covers an Adams county civil money case (rent or damages above small claims, or by choice). That is where the order belongs, so a new row is proposed below.
- The one VERIFIED row it bears on now is the small claims row. It says flatly that no Adams "mediation program" is published, while an order mandating mediation in Adams County Court civil monetary cases is published. The order doesn't say whether it reaches small claims.

In `rule`, replace:
> No Adams small claims handout, trial schedule, mediation program or other local practice is published.
with:
> No Adams small claims handout, trial schedule or other local practice is published on the Adams pages. The 17th Judicial District chief judge's order of May 29, 2020, linked only from the Broomfield 'County Court - Civil' page (as 'Mandatory Mediation Order: Civil Monetary Cases, issued on January 25, 2021'), 'mandates mediation with a mediator following the filing of an answer by the defendant in an Adams County Court Civil monetary case, excluding Forcible Entry & Detainer cases, or cases otherwise exempted by the Court'; it doesn't say whether it reaches small claims, and whether it is still followed isn't published (crt-co-adams-money-mediation-2020).

In `rule`, replace:
> Whether Adams orders mediation or sets small claims trials on particular days isn't published; follow the court's notice of trial and orders in the case.
with:
> Whether Adams sends small claims cases to mediation under that order or sets small claims trials on particular days isn't published; follow the court's notice of trial and orders in the case, and if they order mediation, take part as they direct (crt-co-adams-money-mediation-2020).

In `quote`, replace:
> Protection Orders & Small Claims Information to come.
with:
> Protection Orders & Small Claims Information to come. [...] ORDER MANDATING MEDIATION FOR ALL ADAMS COUNTY COURT CIVIL MONETARY CASES EXCLUDING FORCIBLE ENTRY & DETAINER CASES, OR CASES OTHERWISE EXEMPTED BY THE COURT. [...] hereby mandates mediation with a mediator following the filing of an answer by the defendant in an Adams County Court Civil monetary case, excluding Forcible Entry & Detainer cases, or cases otherwise exempted by the Court. [...] SO ORDERED this 29th day of May, 2020. [...] Mandatory Mediation Order: Civil Monetary Cases, issued on January 25, 2021:

In `citation`, replace:
> Adams County Court page (coloradojudicial.gov), Protection Orders & Small Claims section
with:
> Adams County Court page (coloradojudicial.gov), Protection Orders & Small Claims section; 17th Judicial District, Administrative Order of the Chief Judge Mandating Mediation for All Adams County Court Civil Monetary Cases (May 29, 2020; media/7297, linked from the Broomfield 'County Court - Civil' page)

**Proposed new row (staging, NEEDS_REVIEW, for an independent check before merge):**
- id: `crt-co-adams-money-mediation-2020`
- topic: `money-claim-court`
- layer: `district`
- court: `Adams County Court`
- rule:
> The 17th Judicial District chief judge's order of May 29, 2020, linked only from the Broomfield 'County Court - Civil' page (labeled 'Mandatory Mediation Order: Civil Monetary Cases, issued on January 25, 2021'), 'mandates mediation with a mediator following the filing of an answer by the defendant in an Adams County Court Civil monetary case, excluding Forcible Entry & Detainer cases, or cases otherwise exempted by the Court'. After the answer, the plaintiff contacts the defendant to schedule mediation; the parties choose a private mediator they agree on, or else the Office of Dispute Resolution ($60 per party per hour, two-hour minimum; payment assistance on JDF 211); the session is scheduled within 35 days of the answer and mediation completed no more than 75 days after it; the parties split the cost; the plaintiff files a brief status report within five days of scheduling; after a successful mediation the plaintiff files a signed Stipulation (JDF 75) and Order Re: Stipulation (JDF 106) within five days, and after an unsuccessful one a Notice of Completion of Mediation and a request for a hearing within five days, and the court sets trial; a party who doesn't cooperate or appear may face a default judgment. It doesn't say whether it reaches small claims, and the saved 17th JD order listings show no orders, so whether it is still followed isn't published. Measured against the statute: a court of record may refer a case to mediation, but 'shall not refer' one where a party says they have been the victim of physical or psychological abuse by the other party and are unwilling to mediate, and may exempt a case on a motion filed within five days of a referral order showing compelling reasons (for example, mediation costing more than the relief sought); and 'In no event shall a party be denied the right to proceed in court in the action filed because of failure to pay the mediator' (C.R.S. 13-22-311(1), (4)). The statute controls over the order's cost split and default warnings; whether a district-wide order is a referral under 13-22-311 is for the courts. Evictions are excluded; an eviction's own pre-filing mediation is statewide (crt-co-mediation-affidavit). For a landlord suing a former tenant for rent or damages in Adams County Court (not small claims): after the tenant answers, contact the tenant about scheduling mediation; if the court's papers in your case order mediation, take part as they direct, choosing a mediator together or using ODR, and file what the order asks within its deadlines; if mediation fails, ask for a hearing; and follow the court's orders in your case, which control.
- quote:
> ORDER MANDATING MEDIATION FOR ALL ADAMS COUNTY COURT CIVIL MONETARY CASES EXCLUDING FORCIBLE ENTRY & DETAINER CASES, OR CASES OTHERWISE EXEMPTED BY THE COURT. [...] hereby mandates mediation with a mediator following the filing of an answer by the defendant in an Adams County Court Civil monetary case, excluding Forcible Entry & Detainer cases, or cases otherwise exempted by the Court. [...] Plaintiff shall contact defendant to discuss scheduling of mediation after an answer is filed. [...] If the parties cannot agree on a private mediator, The Office of Dispute Resolution (ODR) (www.coloradoODR.org) shall be used. ODR refers parties to mediation services that cost $60 per party/per hour, with a minimum of two (2) hours. [...] If a party is unable to pay, they may request payment assistance through ODR by filing a JDF211 form [...] A mediation session shall be scheduled by the parties with the agreed upon mediator within 35 days of the filing of the answer and mediation shall be completed no more than 75 days after defendant’s answer was filed. Parties split cost of mediation. [...] Within five (5) days of scheduling of mediation, Plaintiff shall filed a brief status report stating the date, time and place of the medication so the court can set an appropriate non-appearance status review. [...] If mediation is successful, the plaintiff must file a fully signed Stipulation (JDF 75) and an Order Re: Stipulation (JDF 106) with the court for approval within five (5) days of the mediation session. [...] If mediation is not successful, the plaintiff shall file Notice of Completion of Mediation and request a court hearing within five (5) days of the completion of mediation after which the court will set the matter for trial. [...] Failure of either side to appear for a scheduled mediation may well result in the Court entering default judgment again the non-appearing party. [...] SO ORDERED this 29th day of May, 2020. [...] Emily E. Anderson Chief Judge Seventeenth Judicial District [...] Mandatory Mediation Order: Civil Monetary Cases, issued on January 25, 2021: [...] Any court of record may, in its discretion, refer any case for mediation services or dispute resolution programs, subject to the availability of mediation services or dispute resolution programs; except that the court shall not refer the case to mediation services or dispute resolution [...] programs where one of the parties claims that the party has been the victim of physical or psychological abuse by the other party, at any time and regardless of prior participation, and states that the party is thereby unwilling to enter into mediation services or dispute resolution programs. In addition, the court may exempt from referral any case in which a party files with the court, within five days of a referral order, a motion objecting to mediation and demonstrating compelling reasons why mediation should not be ordered. [...] In no event shall a party be denied the right to proceed in court in the action filed because of failure to pay the mediator.
- citation: `17th Judicial District, Administrative Order of the Chief Judge Mandating Mediation for All Adams County Court Civil Monetary Cases (May 29, 2020; media/7297); Broomfield County 'County Court - Civil' page; C.R.S. 13-22-311(1), (4)`
- source_url: `https://www.coloradojudicial.gov/media/7297`
- notes (draft):
> Saved search-redo/doc-broomfield-media-7297-mandatory-mediation-money (text in search-redo/txt/). The order's own spellings ('plainiff', 'medition', 'shall filed', 'medication', 'again the non-appearing') are kept in the quote. The 'Civil Monetary Cases' and January 25, 2021 label on the Broomfield page doesn't match the file. The Spanish link (media/7298) wasn't fetched. The 2021 Broomfield CMO's paragraph 9 applies a similar order to Broomfield money demand cases (lead for a Broomfield money-case row). C.R.S. 13-22-311 read 2026-12-05 in the official 2026 text, annotations cut.

## Spot-check

Five rules read against the official text:
1. **C.R.S. 13-32-101(1)(c)(V)** (crs2026-title-13.txt): "A defendant or third-party defendant shall not be charged any fee, charge, or cost for filing an answer in response to a forcible entry and detainer complaint, regardless of whether the filing of the answer includes a counterclaim or cross claim, and regardless of whether a money judgment is being sought for any amount." This matches the Broomfield fix. The Broomfield FED advisement's "Answer and filing fee" conflicts with it.
2. **C.R.S. 13-40-113.5(1)(a) and (1)(c)(II).** (1)(a): "The court shall allow either party and any witness to choose to appear in person or remotely ..."; a change asked for within forty-eight hours is at the court's discretion. (1)(c)(II): no fee for "motions, answers, or documents that are filed by a defendant." This matches crt-co-broomfield-fed-returns (as fixed) and crt-co-broomfield-virtual-prior-approval.
3. **C.R.C.P. 520(b)** (rules/lexis/small-claims-520.txt): attorneys are allowed only "On the written notice of the defendant ... filed not less than seven days before the first scheduled trial date"; "Thereupon, plaintiff may also be represented by an attorney." This matches crt-co-form-jdf256-attorney-notice and the Jefferson fix. C.R.C.P. 345(c), read with it: tender of a day's fees and mileage; "no later than 48 hours before the time for appearance", unless the court orders otherwise for good cause.
4. **C.R.S. 13-22-311(1), (4)**: the court may refer; "shall not refer" where a party claims abuse and is unwilling; a five-day motion with compelling reasons; "In no event shall a party be denied the right to proceed ... because of failure to pay the mediator." This matches crt-co-routt-sc-returns-mediation and the fixes and new row above.
5. **C.R.S. 38-12-1502(1)** (crs2026-title-38.txt): "A landlord who initiates an eviction proceeding for nonpayment of rent against a tenant shall comply with the notice requirements set forth in 15 U.S.C. sec. 9058 (c), as enacted into law on March 27, 2020, ...". This matches crt-co-cares-adopted-state and the Teller fix.
