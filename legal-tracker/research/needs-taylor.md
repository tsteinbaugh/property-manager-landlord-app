# Needs Taylor (court research)

Each item: what is stuck, the recommendation, what depends on it.

## [Court research] Federal and statute layers (2026-12-01)
- **Nothing is blocked.** Every source was reachable (govinfo.gov for federal; the saved 2026 C.R.S. for Colorado).
- **For the Phase 3 comparison with your case (not urgent; you can answer because it's Colorado):** in your small claims case, did the former tenants appear, or did the magistrate raise venue on her own? Was the claim only rent and damages, or did it also cover the deposit? Which county court heard it? Why it matters: C.R.S. 13-6-411.5 sets small claims venue at the county where a defendant lives, works, studies or has a business office when the claim is filed. Only deposit-type claims can go where the property is, and a tenant who defends on the merits waives the objection. The statutes support the magistrate's ruling. They also leave a county court case with out-of-state personal service as a possible Colorado route (13-1-124, 13-1-125), but its venue rule (C.R.C.P. 398) is the court-rules agent's to read. Details are in decision-log-CO.md, "Federal and statute layers".

## [Court research] Compiled Colorado court rules are on Lexis only (2026-12-01)
- **Stuck:** coloradojudicial.gov publishes rule-change orders, not the compiled C.R.C.P. Its own page links to the free LexisNexis Colorado site (`lexisnexis.com/hottopics/colorado/`), a known shell block. Rules with no recent order: C.R.C.P. 398 (county court venue; no order on the site at all, 1997-2026), 304(c)-(j) (manner of service, posting), 305.5 (county court e-filing, incl. the 7-business-day rule in CJD 11-01), 306, 338 (jury), 379/383 (writ, FED-specific rules if any), 403 (garnishment), 411(a) (notice of appeal, bond), and the current text of small claims Rules 501-521 (rows quote the 2001 and 2008 orders).
- **Recommendation:** in a later session, read those rules in Taylor's Chrome through Claude in Chrome, one page at a time (the Lexis hottopics entry plus CAPTCHA, as for the AR/MS/VI codes), and save them to `~/court-corpus-build/CO/rules/lexis/`. About 20 rule pages. Taylor only needs to have Chrome open and clear the CAPTCHA.
- **Depends on it:** taking the 65 staged statewide rows from NEEDS_REVIEW to VERIFIED. That matters most for venue (Rule 398 for a county court money claim, and Rule 503 for small claims, which settles the moved-tenant question: lesson 6), FED service, the writ and appeal.

## [Court research] Worth telling Taylor: the small claims guide overstates where a landlord can file (2026-12-01)
- **Found:** the Judicial Branch's JDF 248 Guide to Small Claims says to file "where the Defendant lives, works, or where the property is located". Rule 503(a) has said since 2008 that only a security deposit dispute (or a restrictive covenant case) can be filed in the property's county. That matches the magistrate's ruling in Taylor's case. JDF 250 and the "Opening a Case" page state the rule correctly.
- **Recommendation:** the Legal Tracker follows the rule, not the guide (rows drafted that way). Whether to send a correction note to the Judicial Branch forms office is Taylor's call; nothing has been sent.
- **Depends on it:** nothing blocks. Useful for the pilot comparison against Taylor's real case.

## [Court research] Statewide rows, round 1 fixes (2026-12-01)
- **Fetch next session (not fetched tonight; another agent was on coloradojudicial.gov):** Rule Change 2006-04, "Regarding service of process in district court, county court, and small claims cases" (March 23, 2006), `https://www.coloradojudicial.gov/sites/default/files/2023-07/Rule_Change_2006-04.pdf`, and its correction, `https://www.coloradojudicial.gov/sites/default/files/2023-07/Rule_Change_2006-04_Correction.pdf`. Save to `~/court-corpus-build/CO/rules/` and add to `rules/SOURCES.txt`. While there, open the orders whose titles don't name their rules (2007-14 and 2009-15, "Chapter 25") to see which rules they touch. **Depends on it:** small claims Rule 504 (service) and possibly 515; the 2001-order rows can say only "no later order found by title" until then.
- **Correction to the item above ("the small claims guide overstates where a landlord can file"):** the statute above Rule 503(a), C.R.S. 13-6-411.5(2), is broader than the rule. It lets actions under the security deposit statute, "including ... claims for the recovery of a security deposit or for damage to property arising from a landlord-tenant relationship", be brought where "the defendant's property that is the subject of the action is situated". So it isn't only deposit claims. A rent claim still goes where a defendant lives, works, studies or has a business office. Whether a landlord's own damage claim can use the property county (given the words "defendant's property") is for the courts. The rows now say this. The rows don't say anything about your case.
- **For the Phase 3 comparison (adds to the questions above):** when you chose the county for your small claims filing, did you use the JDF 248 Guide to Small Claims, the JDF 250 form, or the clerk's advice? And did the claim include damage to the rental, or rent only? Why it matters: it tells us whether the guide's wording played a part, and whether the open damage-claim question above touched your case.

## [Court research] Weld County Court and 19th JD (2026-12-02)
- **Done 2026-12-02 (Claude Code fetched it, one request): ~~Not fetched~~** the Weld County Sheriff's Civil Unit page, which is on `weldsheriff.com` (`https://www.weldsheriff.com/Divisions/Patrol/Civil-Unit`), not weld.gov. weld.gov's own sheriff page says only that the Civil Unit "Serves civil papers issued by the courts". **Recommendation:** allow `weldsheriff.com` (the sheriff's official site, linked from weld.gov) for one or two pages in a later pass, same pacing. **Depends on it:** Weld rows on sheriff service and writ fees and how a writ is executed in Weld (none drafted).
- **Add to the Lexis list:** C.R.C.P. 121 §1-14(1)(f) (the money memo departs from it for electronic contracts, which matters for an e-signed lease), 312(d), 343(h), 407, 411(a), and the Colorado Rules for Magistrates (consent to a magistrate in county court civil cases).
- **For the Phase 3 comparison (adds to the questions above):** was your small claims case in Weld County Court? If so, did you meet with a mediator on the trial day (the handout says it's required), and did the magistrate raise venue before or after that? The Weld handout says a moved defendant's case "may need to be transferred to that new county", which doesn't cover a move out of Colorado.

## [Court research] Denver County Court and Denver District Court (2026-12-02)
- **Not read (internal data call):** denvercountycourt.org's Forms page loads its table through the site's `ajax.php` script, an internal data endpoint, so it wasn't read; the page itself says "Forms under internal review and will return soon." **Recommendation:** read it in your Chrome one page at a time once the forms are back, or ask the clerk. **Depends on it:** whether Denver County Court has any Denver-only civil or eviction forms (none found; the statewide JDF forms apply).
- **Not fetched (two-request limit on denvergov.org):** the Denver Sheriff's Civil Processes page, `https://www.denvergov.org/Government/Agencies-Departments-Offices/Agencies-Departments-Offices-Directory/Sheriff-Department/Facilities-Community-Services/Civil-Processes` ("the execution of court ordered evictions"). **Recommendation:** allow one more denvergov.org request in a later pass. **Depends on it:** how a Denver writ is scheduled and executed (the fee rows come from the Denver code).
- **Not fetched (no new coloradojudicial.gov requests tonight):** on the Denver District Court page, Joint CJO 26-01 (Prohibited Conduct in Court Facilities), Joint CJO 26-02 (Electronic Devices in Court Facilities), CJO 19-03 (Access to Sealed Records), the Civil E-Filing Mandate and the "Denver-specific forms" page. **Recommendation:** fetch them next session; the two joint orders may also cover Denver County Court's civil courtrooms at the City and County Building. **Depends on it:** any district-layer rule that reaches a county court landlord case in Denver (none found by title).
- **Add to the Lexis list:** C.R.C.P. 411(a) again (Denver's page gives 35 days to docket the appeal in district court; not checked) and C.R.C.P. 6/306 on computing time when the clerk's office is closed (Denver closes on days that aren't Colorado legal holidays).
- **For the Phase 3 comparison (only if you've filed in Denver; skip otherwise):** did the Denver County Court clerk require anything beyond the statewide JDF forms, and was your small claims case sent to mediation before trial?

## [Court research] Kit Carson County Court and 13th JD (2026-12-02)
- **Blocked (not worked around):** the Kit Carson County site. `www.kitcarsoncounty.org` redirects to `kitcarsoncounty.colorado.gov`, which answered one plain request with 403 (CloudFront "The request could not be satisfied"). So the sheriff's civil process page (service fees, how a writ is executed) wasn't found or read. **Recommendation:** open `https://kitcarsoncounty.colorado.gov/` in your Chrome and read the sheriff's civil page through Claude in Chrome, one page at a time. **Depends on it:** Kit Carson sheriff rows (none drafted; the statewide 30-1-104 fee caps apply).
- **Worth knowing:** 13th JD AO 2020-G (May 2020) is still listed and not rescinded: the clerk won't issue an eviction summons without the landlord's written assertion that the CARES Act and no other governmental order bars the case. Whether it's still applied is a question for the Kit Carson clerk (719-346-5524 ext. 3); the row says to file the assertion either way.
- **Add to the Lexis list:** the Colorado Rules for Magistrates (a magistrate now sits in Kit Carson), C.R.C.P. 369, and CJD 05-03 (not Lexis: on coloradojudicial.gov; fetch next session).

## [Court research] Taylor's answers, 2026-12-02 morning
- **Phase 3 comparison facts (Taylor, in chat):** Weld County Court small claims (already recorded). The former tenants did not appear. The claim was rent plus damages to the rental (not the deposit). There was no mediator on the trial day. So the magistrate raised venue without the tenants there to object or waive it, and the open question in the rows (whether a landlord's own damage claim can use the property's county under 13-6-411.5(2)) did touch this case.
- **Dropped (Taylor, 2026-12-02):** the idea of sending the Judicial Branch a correction about JDF 248. Nothing is needed for the app; the rows follow the rule, not the guide.

## [Court research] Kit Carson sheriff pages, read 2026-12-02 morning
- **Done:** read in Taylor's Chrome (the county site refuses plain requests). The Sheriff's Policy and Forms page links a Civil Process Fees sheet (effective March 1, 2024) and a Civil Process Information Sheet. Two rows drafted, `crt-co-kc-sheriff-service-fees` and `crt-co-kc-sheriff-writ-fee` (evictions $100 plus mileage, within the C.R.S. 30-1-104(1)(gg) cap). They get an independent check. Nothing on the site says how an eviction is scheduled.

## [Court research] Held coloradojudicial.gov fetches, done 2026-12-02 morning
- **Done (9 requests, all 200):**
  - Rule Change 2006-04 and its correction (C.R.C.P. 4, 304, 504)
  - Rule Change 2009-15 (adopts Rule 305.5)
  - CJD 05-03 (court reporting plan, amended effective November 1, 2026)
  - From the Denver District Court page: Joint CJO 26-01 and 26-02, CJO 19-03, the Civil E-Filing Mandate and the Denver forms page
- **Rule Change 2007-14** (already saved) touches Rules 303, 305, 306, 312, 316, 331, 338, 355, 359 and 369.
- **The 2024-2026 Chapter 25 orders** were already saved last night, and the statewide rows already cite them, 2025(26) included. No 2024-2026 order amends the small claims rules.
- **Only Rule Change 2024(04)** (Chapter 25 Forms 4 and 5) has no PDF link on the list page.
- **Denver:**
  - Joint CJOs 26-01 (prohibited conduct) and 26-02 (electronic devices in court facilities) cover Denver County Court too. Under 26-02, devices are muted in courtrooms, and photos, recording, calls and streaming are barred except by staff.
  - CJO 19-03, the e-filing mandate and the forms page are district court only.
  - A Denver row on 26-02 can be drafted with the Lexis pass.
- **Not fetched:** Rule Change 2025(25) (C.R.C.P. 3.1 and 4, effective March 16, 2026), the district court counterpart.

## [Court research] Clerk questions from Lexis review C (2026-12-02; not urgent)
- **Not urgent:** only the clerks can answer these, and nothing in the app is blocked. Ask them when you next call, or leave them for the pilot comparison. Each row says what it does without the answer.
  - **Weld County Court (Division C) and Denver County Court:** how does the court get a defendant's waiver of a county judge before a magistrate enters a default judgment against a defendant who never appears? The statute and rules require every party's waiver for a magistrate default, and county court never treats silence as consent. Rows: crt-co-weld-money-magistrate-consent, crt-co-den-lr-8-magistrates.
  - **Weld County Court:** what does the eviction trial scheduling order require ("disclosures and exchanges"), and can we have a copy? It isn't published. Row: crt-co-weld-fed-cmo-trial-prep.
  - **Weld County Court:** does a magistrate hear Weld small claims? If so, either party may object in writing 7 days before the first trial date and have a judge instead (C.R.C.P. 511(b)). Rows: the crt-co-weld-sc-* rows.
  - **Kit Carson (13th JD):** does Magistrate Hockman also hear Kit Carson County Court or small claims cases? The rules for a magistrate in county court and small claims differ from district court. Row: crt-co-kc-ao-2019-a-district-civil-assignment.

## Taylor's answer, 2026-12-02 midday (pilot comparison questions)
- How the claim ended: Taylor thinks without prejudice ("the more common one"), not sure; the order itself would say. Still to confirm from the order. Question 2 (what told him Weld was the county) re-asked in plainer words.
- Confirmed: dismissed without prejudice (Taylor, 2026-12-02).
- Why Weld: it's where the property is, and where he had sued earlier tenants successfully. At filing he believed the tenants were still in Colorado: they had said they were moving to Florida but not when, and he was never told they had moved. He learned otherwise when serving them; at his request for more time to serve them in Florida, the clerk said there might be issues because they were in Florida, without details (no legal advice). No guide, form or clerk pointed him to Weld.

## [Court research] Clerk questions from Arapahoe County Court (2026-12-02 night; not urgent)
- **Not urgent:** nothing is blocked; the rows say what they do without the answers. Details are in decision-log-CO.md, "Arapahoe County Court and 18th JD".
  - **Arapahoe County Court:** is an emailed money-case answer filed on the day it's sent, or only once the fee is paid?
  - **Arapahoe small claims:** who are the mediators, and how does the exception to the $60 mediator fee for people who can't pay work?
  - **Arapahoe small claims:** does Best Business Practice 14-02 still govern exhibits? CJO 25-01 doesn't list it, and it isn't posted.
  - **Arapahoe small claims:** will the court release a recording for a small claims appeal under 13-6-410? The court's pages say it gives no audio copies.
- **To find:** the Arapahoe County Sheriff's civil process page. No court page links it; no sheriff rows until it's read.

## [Court research] Withdrawn 2026-12-02 night (Taylor: no clerk or agency questions; no review of every row)
- Every question above for a court clerk, a city or county clerk, or an agency is withdrawn. Each row already states the published rule and the cautious course; points that only affect how an office runs its own work are dropped. See `docs/court-research.md`, "Unpublished court practice", and `docs/local-law.md`, "How local rows show".
- Place review sheets aren't built. Local rows close the way state rows do (check rounds, rule 80 reads, spot-check).

## [Court research] coloradojudicial.gov answered 403 (2026-12-04, about 05:25 UTC, logged while Taylor was away)
- **What happened:** while drafting Fremont, a plain request for coloradojudicial.gov/media/16238 (the self-help page's "Free Legal Clinics" PDF) got a 403. One request already queued in the same loop (media/19190) went out 6 seconds later; nothing has gone to the site since. No retry, no workaround.
- **What's stuck:** new Phase 4 drafting units (rank 12, Garfield, onward) all need coloradojudicial.gov pages. They're paused until you say the site may be tried again. Check rounds and merges work from saved files and continue.
- **Recommendation:** in the morning, try one ordinary page of the site in your Chrome. If it loads, tell me to resume with one plain request. If the 403 repeats on other pages, we treat the site as blocking the shell and read it through Chrome, one page at a time, as for mass.gov.
- **Closed 2026-12-04 (Taylor chose "try one request"):** one plain request in the morning came back from the site itself (a 404 for a guessed page, 59 KB, not a block). The Garfield unit then sent 39 requests to coloradojudicial.gov, at least 5 seconds apart (20:04-20:14 UTC), and all answered 200. Drafting units resume at the usual pace.

## [Court research] La Plata County's site (lpcgov.org) answered 403 on the sheriff's civil PDFs (2026-12-04, 20:58 UTC)
- **What happened:** drafting the La Plata unit (rank 13), the county's home page, the Sheriff's Office page and its Civil Process page loaded normally (200). The three PDFs that page links (Civil Fees updated 04.29.2026; Civil Process Request Form, April 2024; Information on Evictions and Writs of Restitution) each answered 403. The fetch loop sent the second and third PDF requests before stopping (6 and 12 seconds after the first 403), which it shouldn't have; nothing more has gone to lpcgov.org since. No retry, no workaround. coloradojudicial.gov isn't affected and answered normally.
- **What's stuck:** the La Plata sheriff's fees, eviction instructions and request form. The staging rows say only what the saved Civil Process page says (address, phone, papers served Monday to Friday, fees paid before any attempt) and point to the statewide rows; the sheriff's fee and writ rows that earlier units have are missing for La Plata.
- **Recommendation:** open one of the PDFs in your Chrome (from www.lpcgov.org/divisions/administration/civil_process.php, the "Civil Fees" link). If it loads, I read the three PDFs there through Claude in Chrome, one page at a time, and add the sheriff rows before La Plata's round 1; if Chrome is also refused, the rows stay as drafted and the sheriff's fees are "not published in a form we could read".
