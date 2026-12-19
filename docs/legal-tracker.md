# Legal Tracker: design and the three-case test

*Started 2026-12-17 (Taylor). Design agreed so far; nothing built. Colorado first. Research: `docs/court-research.md`, `legal-tracker/research/`.*

## Agreed with Taylor, 2026-12-17
- **Issue, then case.** It's an *issue* from the first violation notice and becomes a *case* only when it's filed and has a court case number. Same record and page throughout. ("Issue" is the working word.)
- **It starts in Notices.** The fix-or-leave notices are new choices under the lease page's "New notice" (same preview, delivery proof and log). Sending one opens the issue on its own page; the notice links to it. If the tenant pays or fixes it, the issue closes and the record stays (a repeat of the same violation depends on it).
- **A money claim** against a tenant who already left starts from the Settlement card.
- **Violation and proof are two steps.** Violation: what, when, who, which clause, written once. Proof keeps growing until the hearing; a notice with no proof attached warns. The incident log is designed as part of this, not as its own project.
- **No rent need be owed.** The violation is asked first; money only where it's the reason.
- **Steps:** violation → proof → notice → waiting period → mediation if required → filing → service → hearing → judgment → sheriff → collecting.
- **Ending a tenancy without a violation** (selling, moving in) stays its own notice and opens an issue only if the tenant doesn't leave.
- Everything warns, nothing blocks. Official forms are linked with what to enter; filling them in is later.

## Proposed: the first screen, the issue page (2026-12-17, for Taylor)
*Not agreed yet. Example: Arapahoe, unpaid rent, demand served Monday, January 4, 2027.*

**How you get there.** Lease page → Notices → New notice. Four new choices: Unpaid rent; Breaking a lease term; Disturbance, nuisance or damage; Serious violation (3 days). One "Breaking a lease term" (Taylor, 2026-12-17): the landlord picks the term, and the app finds an earlier notice about it (or asks whether one was given outside the app); with one, this notice is the repeat that ends the tenancy and can't be fixed. Questions come first and set the dates, so the issue page shows one date (Taylor): whether the home is covered by the federal CARES Act (saved on the property; Not sure counts as covered), employer housing from the lease, what happened. Unpaid rent asks the coverage question too. *(Corrected 2026-12-17, at Taylor's question: C.R.S. 38-12-1502(1) keeps the federal 30 days for covered properties only. The act is titled "Concerning protections for tenants who use housing subsidies", and the court's JDF 99 A gives 30 days only for a CARES Act property. A home that isn't covered keeps the 10 days.)* Then the notice preview and delivery as today; sending it opens the issue page. Clickable mockup: https://claude.ai/artifact/LXhY6Lh6jssEFcWEPLRV3q

**Top card**
- Title: "Unpaid rent, 123 Main St". Tag: Issue (becomes Case, with its case number, once filed).
- One status line: "Notice served January 4. The tenant has until January 14 to pay or move out."
- Next date, in large print: "Earliest safe day to file: Thursday, February 4", with one line saying why.
- Buttons: "Tenant paid or fixed it" (closes the issue; the record stays), "Tenant moved out", "Add proof". "Record the filing" appears once the safe day arrives (it only warns before then).

**Sections** (side menu, like every detail page)
1. **Steps:** the whole path, each with its date or "set by the court": violation, proof, notice, waiting, mediation (only where it applies), filing, service, hearing, judgment, carrying out the eviction, collecting. Done steps show their date; the next step is highlighted; later ones show their earliest date once it can be worked out.
2. **Violation:** what, when, who, written once; the lease clause's exact signed wording (magistrates want the clause, not a summary).
3. **Proof:** photos, videos, messages, police reports, witnesses, each with its date. For unpaid rent, the Rent Tracker ledger is added automatically. A non-rent notice with no proof shows a warning.
4. **Notice:** the notice as sent, how and when it was delivered, to whom, with a link to it in the Notices log.
5. **Money** (unpaid rent only): rent owed, late fees separately, payments since the notice. A payment taken after the notice brings up the library's row on accepting rent after a notice.
6. **Your court:** the court card: when you can file, address, phone, how to file, serving the court papers, carrying out the eviction, and anything where the court differs from state law.
7. **History:** everything that happened, dated.

**Reminders.** The safe filing day goes on "Needs attention" ("You can file the Main St case from February 4"), and so does each later date.

**Decided (Taylor, 2026-12-17):** a new "Legal" page in the sidebar lists every issue; the lease page links to its own. "Preview the notice" goes to a preview with Print; printing opens the issue page. The notice stays editable and reprintable until the first delivery or try is logged, then it's locked (Taylor). Delivery is a log, not a choice made beforehand: each try with its date and time (handed to the tenant, left with someone over 15 who lives there, no one home); posting on the door is offered only after no one was home on two separate days (C.R.S. 13-40-108; crt-co-notice-service-methods), with a photo. Every date counts from the day it was delivered. Because the notice must state its deadline (crt-co-demand-contents), the app asks the planned delivery day and counts from it plus one, so a second-day try still fits; later delivery warns that the printed date is too early and offers a reprint. A tenant who told the landlord they are a victim-survivor gets three in-person tries, then posting plus certified mail or courier (same row). The lease-term list is every clause on the tenant's signed lease, by section, plus the property's rules and "Something else". The real screens use the app's own layout (top card, side menu, headed cards); the mockup only shows the flow.

**The notice is the court's form (Taylor, 2026-12-17).** Colorado's Judicial Branch publishes the notices, and the research already holds them and rows built from them (`court-corpus-build/CO/forms/`; `co-form-jdf99a-*`, `crt-co-form-jdf99b-*`):
- **JDF 99 A, Demand for Compliance** (R: Sept. 4, 2025): unpaid rent, a lease violation, disturbing conduct; more than one can be checked on one notice. Time to comply: 10 days, 5 (exempt agreement), 3 (employer housing) or 30 (CARES Act property).
- **JDF 99 B, Notice to Terminate Tenancy** (R: May 1, 2025): a repeat violation (10 days, 30 at a CARES Act property, with the date the earlier 99 A was served), a substantial violation (3 days; the form says one try in person is enough before posting), or a lease not renewed.
- **JDF 99 C, Notice of No-Fault Eviction.**
- Each has a Service section filled in after delivery (date served, method, failed tries, signature), which is the delivery log; the completed notice is attached to the complaint (JDF 101). Each must be in the tenant's primary language; the court publishes 99 A and 99 B in English and 11 other languages. The forms are an optional resource (a notice with what C.R.S. 13-40-106 requires is enough), but the app uses them.
- **Each violation is its own issue (Taylor, 2026-12-17).** A 99 A can list several reasons (unpaid rent, one or more lease terms, disturbing conduct), but the app tracks each as its own issue with its own status (paying the rent closes only that one); one printed notice can serve several issues. Each reason is recorded separately, so a later 99 B repeat notice for any one of them (say pets, after a 99 A for pets and disturbance) finds that earlier line and fills in the date it was served; nothing blocks. A repeat or serious-violation 99 B goes on its own form, and any other reasons go on a separate 99 A. A repeat notice opens a new issue linked to the earlier one.
- **A repeat (99 B) with other problems (Taylor, 2026-12-17).** The app says the 99 B starts the eviction by itself; the complaint (JDF 101) names one notice (Section 10, "check one") and asks for rent owed and damages (Sections 13, 16). A 99 A for the other problems is offered as a backup, a second case if the first fails, with two cautions: the tenant can cure it by paying or fixing, and taking rent after a termination notice can be argued to waive it (`edu-waiver-by-acceptance-co`), so while a Notice to Terminate is pending on a lease, the app adds a reservation of rights to every receipt automatically (Taylor, 2026-12-17): "Accepted with reservation of rights. This payment of $[amount], received [date], is applied to [what]. Accepting it does not withdraw or waive the Notice to Terminate Tenancy served [date], does not create a new tenancy, and does not give up the Landlord's right to go ahead with an eviction." A copy is kept with the issue. The landlord picks "99 B only" or "both".
- **Printing is the court's own PDF.** JDF 99 A (26 fields) and 99 B (20 fields) are fillable PDFs; the app fills them with pdf-lib (already a dependency), so the printout is the court's form exactly. The on-screen preview is a summary. Field names (R: Sept. 4, 2025 / May 1, 2025): 99 A `0.0` tenant, `0.1` other occupants, `Group3.0` time to comply, `1A.0`-`1A.2` rent (check, amount, dates), `1B.0`-`1B.2` lease term (check, term, explanation), `1C.0`-`1C.1` conduct, `4.1`-`4.3` street, city, county, `4.7`/`4.8` rent and period, `0.2`/`0.3`/`Group4.0` move-out date, time, AM/PM, `6.1`/`6.2`/`Group5.0` signature, dated, signer, `7.1`-`7.3`/`Group6.0` service; 99 B `1.1`/`1.2`/`Group1.0` move-out date, time, AM/PM, `Group2.0` reason, `2B.0` substantial kind, `2C.2`/`2C.1` earlier 99 A date and CARES 30 days, `3.0` explanation, `4.1`-`4.3` premises, `5.1`/`5.2`/`Group5.0` signature, `7.1`-`7.3`/`Group6.0` service. A new form version can rename them, so the watch checks the field list too. The mockup's Print link didn't open in the canvas; not needed (Taylor). Section 6 (service) and the signature lines are left for after delivery; the completed form is printed again for the court file.
- So the app fills in the court's own form, watched for new versions like the shipped "Give the tenant" documents; the questions come from the form's sections.

**Questions for Taylor**
2. "Tenant paid or fixed it": when Rent Tracker shows the rent paid in full, ask "Close this issue?" rather than closing it automatically. Recommended.

## Built: phase 1 (2026-12-17)

Code: `backend/src/lib/legalNotices.js`, `backend/src/routes/legalNotices.routes.js` (tests in `legalNotices.routes.test.js`), `frontend/src/components/LegalNoticeForm.jsx`, `frontend/src/pages/LegalIssuePage.jsx`, `frontend/src/pages/LegalPage.jsx`. Tables `LegalIssue`, `LegalNotice`, `LegalNoticeIssue`, `NoticeAttempt` (with `tenantId` and `photoKeys`). The court's forms ship in `backend/assets/court-forms/CO/` (JDF 99 A R: Sept. 4, 2025; JDF 99 B R: May 1, 2025; SHA-256 in `FORMS`).

- Lease page → Notices → New notice → "Lease violation notice", or the Legal page's New notice (pick the lease first: every active or month-to-month lease is listed, the ones that can't take a notice greyed out with why: not signed yet, not built for that state yet, property archived). The name is general on purpose: other places' notices will differ; in Colorado it's the court's Demand for Compliance or Notice to Terminate (JDF 99 A / 99 B). Check the reasons (unpaid rent, shown from Rent Tracker, rent only, never typed; any clause on the signed lease or property rule, or something else; nuisance, disturbing neighbors or damaging the home; serious violation), then a live preview of each notice with its move-out date and why. An earlier delivered 99 A for the same term (same property, a shared tenant) offers the 99 B or another chance; a 99 B with other reasons asks "Notice to Terminate only" or "Both".
- What sets the time is answered on its own page, never in the notice form (Taylor, 2026-12-17): the CARES Act on the property page ("Legal and financial", `caresActCovered`; a voucher, project-based subsidy or LIHTC unit counts as covered), the county on the property page, employer housing from the lease's "Is the tenant your employee?" with the housing part of pay or because of the job, and each tenant's primary language on the tenant's page and in the portal (`Tenant.primaryLanguage`, a general list in `lib/languages.js` with Other; each place's forms say which languages they come in, `FORM_LANGUAGES`). The form only shows them, with links. Asked there: victim-survivor, who signs, the planned delivery day.
- Time: 10 days; 5 only for a rent-only demand under an exempt residential agreement (C.R.S. 13-40-104(5)(d), read 2026-12-17: the lease's `exempt-residential-agreement-notice-co` clause, a single-family home on the property page, and the owner page's "Does this owner own five or fewer single-family rental homes?", counting homes not in Steinoak; the clause is hidden in the picker when either is No, and a notice gives 10 days with a warning until both are Yes); 3 for employer housing; 30 unless the property is answered No for the CARES Act. Counted from the planned delivery day (the day isn't counted); 11:59 PM.
- Attempts (Taylor, 2026-12-17, "reprint before attempt 2"): if no one's home, the landlord picks the next attempt's day and prints a new copy whose move-out date counts from that day; the notice stays editable until it's delivered (handed to a tenant, which one recorded; left with someone over 15 who lives there, their name required; or posted, with photos of the notice on the door). Once enough days had no one home (two, one for a serious violation, three for a victim-survivor), the copy printed for that day can be posted at once. A delivery later than the printed date still warns and offers a new notice. The form's "Date served" part is filled in only from the logged delivery (the "as delivered" print for the court file), never from the planned day. Risk Taylor accepted: a court could see the copies as different notices; each copy is complete and dated for its own delivery day.
- Mailing a copy after posting is required only for a victim-survivor tenant (C.R.S. 13-40-108(2); the JDF 99 A's instructions put it in the victim-survivor sentence); for everyone else the attempt form suggests it as a backup. Posting can't be logged until the attempts the law requires (two on separate days, three for a victim-survivor, one for a serious violation; Taylor, 2026-12-17): the option is greyed out and the backend refuses it.
- "Date Served" is printed with the day the copy is for (Taylor, 2026-12-17); how it was served and the failed attempt dates are filled in from the log on the as-delivered copy.
- Once delivered, "Send notification to tenants" (`sendCopy`, through `sendNotice`, kind `LEASE_VIOLATION_COPY`; Taylor, 2026-12-17): the as-delivered PDF e-mailed to each tenant with an e-mail on file, a text to each phone that takes texts (`sendTenantText` in `lib/phone.js`: kept in the outbox and, in development, pushed to Taylor's phone through ntfy), in their portal (bell, To do, Notices), and in the lease's Notices log with the paper delivery recorded; the e-mail says the paper is the notice. The card lists who was e-mailed, texted, reached in the portal, or not reached. Once per notice. Logging a delivery on a later day than the copy was printed for warns, before saving, that its move-out date is too early.
- The issue page (`/legal/:id`): top card with the status line and the earliest safe day to file (the day after the printed move-out date, on a day the county court is open, from `court-cards-CO.json`); Steps, Violation (the clause's signed wording), Notice and delivery (print the court's PDF, edit until delivered, the next attempt's day, the delivery log with photos, start a new notice with a later date, cancel), Money (rent only), Your court, History. Closing one issue leaves the others open.
- Receipts carry the reservation of rights while a delivered 99 B has an open issue. "Needs attention": deliver the notice once its day comes, the next attempt, and "time ran out: you can file from".
- A tenant whose language isn't English gets a warning: the court publishes both forms in 11 other languages (bilingual copies, English with the translation), to fill in by hand until the app fills them; for a language the court doesn't publish, have it translated. The app doesn't fill the translated forms yet: their fields differ from the English ones (every 99 A translation and the Arabic and Spanish 99 B), see the backlog.
- **"Give with this notice" (Taylor, 2026-12-18).** A city's own paper that must go to the tenant with the notice is listed on the notice, never merged into the court's form (the same separation as the lease and "Give the tenant"). `backend/src/lib/noticeDocuments.js` (tests `noticeDocuments.test.js` and in `legalNotices.routes.test.js`), `frontend/src/components/NoticeDocuments.jsx`. Two so far, from the local research: Boulder's Notice of Legal and Rental Assistance for Tenants Facing Eviction with every notice (B.R.C. 12-2-9(a)(2); row `edu-right-to-counsel-notice-boulder`), and Denver's Tenant Rights and Resources (D.R.M.C. 27-240(b); `edu-tenant-rights-notice-denver`), required with a rent demand and offered with any other Denver notice, its Spanish copy marked for a Spanish-speaking tenant. A city's paper applies by the address's city and the property's "Is the property inside the city or town limits of the city in its address?" (`insideCityLimits`, Colorado, in the address card, not counted); unanswered lists it and warns. The app's copies are in `frontend/public/notice-documents/` (originals and SHA-256 in `~/local-corpus-build/CO/notice-attachments-2026-12-18/`), watched with the "Give the tenant" copies on the 28th. A delivery asks whether each one went with it (`NoticeAttempt.documentsGiven`; a Yes or No needed for a required one); a required one not given warns and offers a new notice.

## The test
Three cases walked through the Colorado rows, each step needing a fact the app could act on. Dates are examples.

### 1. Arapahoe, unpaid rent
| Step | What the rows give | Enough? |
|---|---|---|
| Notice | 10-day demand; contents, languages, delivery (person, resident over 15, or posting after tries on two days) | Yes |
| Waiting | Served Mon Jan 4, 2027: day 10 is Jan 14, file from Jan 15; at a CARES Act property 30 days, file from Feb 4 *(corrected 2026-12-17: the 30 days was first applied to every unpaid-rent case)* | Yes, but only in prose |
| Mediation | Who, who is exempt, 14 days to schedule, $100 advance | Yes |
| Filing | Court, forms, attachments, who may appear | Yes, but the fee is only "$95 to $496" |
| Service | Return 7-14 days after the summons issues, on a Mon, Tue, Thu or Fri at 9:30; serve 7 days before (return Thu Feb 18, serve by Feb 11) | Yes |
| Hearing | The return isn't a hearing here; trial 7-10 days after an answer | Yes |
| Judgment | Pay-until-judgment; no money judgment if only posted | Yes |
| Sheriff | 48 hours, then 10 or 30 days, 49-day writ | Yes. *(Corrected 2026-12-17: the contact file has the sheriff's civil unit: phone, hours, what to bring, $100 plus mileage, $35 plus mileage more for posting. The first version of this table missed it.)* |

### 2. Kiowa, police calls, then drugs, no rent owed
| Step | What the rows give | Enough? |
|---|---|---|
| Violation | Disturbance/nuisance (10 days), lease violation (10), repeat (10), substantial violation (3) | Mostly; see gaps 2-4 |
| Proof | The landlord's own evidence, not a legal requirement; the app gathers it. The law touches it only in places (see below) | Yes |
| Notice and waiting | Substantial violation served Mon Jan 4 ends Jan 7; the courthouse posts no Friday hours, so file Mon Jan 11 | Yes |
| Filing | Clerk, address, phone, hours | Yes |
| Service, hearing | Return day, sheriff and fees not published; the clerk sets the return for a landlord without a lawyer | Yes: "the clerk sets it" is a usable answer |
| Hearing | The 7-10 day trial window doesn't apply to a substantial violation | Yes; the app must show "set by the court" |
| Sheriff | The 30-day wait doesn't apply; sheriff's practice not published | Yes. *(Phone 719-438-5411 added 2026-12-17; its FAQ says it doesn't handle evictions beyond serving notices, so call early.)* |

### 3. Weld, Taylor's small claims case, tenants in Florida
| Step | What the rows give | Enough? |
|---|---|---|
| Which court | Small claims needs a tenant living, working, studying or with an office in the county on the filing date; a rent claim has no such county | Yes: the app would have warned |
| Other route | County court, up to $25,000: for a nonresident, any Colorado county named in the complaint (Rule 398(c)); an LLC officer may appear up to $15,000 | Yes |
| Service in Florida | Any non-party adult may serve; same effect as in Colorado | Yes |
| Time limits | Rent 6 years; damage 2-3; refiling after a venue dismissal | Yes |
| Collecting in Florida | Nothing | **No** |

## Findings
**The steps hold up.** Statewide rows (166) carried nearly every step in all three cases.

**Gaps in the content**
1. *(Dropped, Taylor, 2026-12-17: proof is the landlord's evidence, not a research gap.)* The few legal points: what a violation's definition makes the landlord show, a subpoena for a witness such as a police officer, and a court's deadline for exhibits.
2. **The substantial violation row** leaves out § 13-40-107.5(3)(c) (a crime carrying 180 days or more that is also a declared public nuisance) and the list of felonies; (3)(c) is only in its notes. The lease library has it (`edu-expedited-criminal-eviction-co`). **Fixed 2026-12-17.**
3. **The nuisance row** says "adjacent property" where § 13-40-104(1)(j) says "immediately adjacent".  **Fixed 2026-12-17.**
4. **Which notice comes first changes the second one.** The 10-day repeat notice (§ 13-40-104(1)(e.5)) follows an earlier *lease violation* notice under (1)(e) for the same term; a nuisance notice under (1)(j) isn't named. No row says so, and the app has to know it when the landlord picks the first notice. **Added 2026-12-17.**
5. **The habitability defense** (§ 38-12-507, with the 96-hour documents rule) is stated only in court rows (Arapahoe, El Paso and others). It's state law and needs a statewide row. **Added 2026-12-17.**
6. **Taking rent after a notice, retaliation, lockouts and bankruptcy** are in the lease library but not linked from the court research. The tracker must read both.
7. **The exact eviction filing fee** by amount claimed: the rows had it only for money cases, with a note that it's the same for an eviction. **Added 2026-12-17.**
8. **Sheriff pages:** 35 counties (not Arapahoe, as first written here). **Done 2026-12-17:** the other 34 sheriffs found and read; every county now has a sheriff's phone, and the fees, hours and instructions each one publishes.
9. **A tenant who leaves partway** (after the notice or after filing), and **naming every adult**: only in a few sheriffs' pages. **Added 2026-12-17.**
10. **Collecting in another state** (registering the judgment there): only Denver's filing page touches it. **Added 2026-12-17.**

**Gaps in the form**
- Every number is inside a paragraph. The app needs the period, what starts it, whether it counts forward or back, what a weekend does, and the exceptions, each as its own value. **Done for Colorado 2026-12-17:** `backend/src/lib/courtTimelineRules.js` (the values, each with its citation and research row) and `courtTimeline.js` (the counting); no screen uses them yet. They take the safe side: a wait runs past a doubtful holiday or a court's own closure, and the landlord's own deadline is never stretched by one. Screens lead with the `safe` notice date.
- **Local rows are 846 of 1,012 and about 514,000 of 532,000 words.** The test used only a handful of facts from each court. About 190 of them mainly record that something isn't published.
- Little used: transcripts, weapons and device orders, self-help contacts, which-orders-govern rows.

## Proposed: what to collect for every other state
**Once per state, as values with a quote and citation**

*Start from the lease clause library, which already has verified rows for all 56 places on much of this (nonpayment notice, cure and eviction grounds, criminal activity, for-cause eviction, notice delivery, accepting rent, retaliation, self-help, victim protections, hardship stays, property after eviction, entity representation, attorney fees, time limits, sealing, the CARES Act; `eviction-process` varies in depth). Pull the values out of those rows and their statutes; research only what they lack, mostly from filing on: forms, fees, summons and service dates, answers, trial and writ timing, appeals, and money claims (small claims limits, where a moved tenant can be sued, collecting). How much each state lacks hasn't been checked state by state.*

- For each violation: notice period, whether it can be fixed, what the notice must say, who is exempt, and what it allows next.
- How days are counted; delivery methods and the tries needed.
- Each later step: earliest and latest date, what it counts from, exceptions.
- Forms, fees by amount, who may appear, mediation, remote hearings.
- The tenant's defenses; what a violation's definition makes the landlord show; subpoenas.
- Money claims: courts, limits, where a moved tenant can be sued, time limits, collecting, another state's judgment.

**For each court, one short card** (agreed with Taylor, 2026-12-17; fields in `legal-tracker/research/court-cards-README.md`)
- Days and hours you can file, with lunch closings and closures; address, phone; how to file without a lawyer.
- Whether you go to court on the summons date. Not the court's days and times: the app asks for the date on the landlord's own summons and works from that. The days are listed only where the landlord chooses the eviction date (El Paso, Boulder, Arapahoe and a few more).
- Papers this court adds; how to attend remotely; self-help number.
- **Serving the court papers:** the sheriff or a process server is a good choice, since a neutral person's proof of service is harder to dispute; any adult who isn't part of the case can do it (C.R.C.P. 304(c)). Phone and fee where published.
- **Carrying out the eviction:** who does it there by name (the county sheriff; Broomfield's police; a constable or marshal in other states), fee, what to bring.
- Anything where the court's practice differs from state law, with the state rule.

Colorado's 64 cards are done (2026-12-17): `court-cards-CO.json`, checked by `scripts/legal-tracker/check-court-cards.py`. The calculator handles a court open only certain weeks (`openWeeks`: Hinsdale, the third Friday; Mineral, the second and fourth) for the filing day.

Not collected unless one of those facts needs it: transcripts, weapons and device orders, record rules, lists of which orders govern, and rows saying a thing isn't published (a blank on the card says it). Agreed with Taylor, 2026-12-17; Colorado's full rows stay as the source behind its cards.
