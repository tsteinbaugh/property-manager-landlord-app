# Court research: Legal Tracker groundwork, Colorado first

*Approved by Taylor 2026-11-26. Nothing started yet.*

## Context
The Legal Tracker (v2, last in the build order because of legal-accuracy risk; `docs/product-spec.md`) needs to know, for each place a landlord rents, how a case actually runs: notices, filing, service, hearing, judgment, possession, appeal, money claims, and where a former tenant can be sued (lesson 6). That isn't only state law. Taylor's Colorado case went to his county courthouse, which has its own rules and practices. So this research covers every layer a case passes through, the same way the lease library covers every rule a lease must meet.

This is research only. No app or schema work; the Legal Tracker build stays last, Colorado-only first, as decided. The research is a token-heavy track for LLT research (formerly research days) that doesn't wait on Taylor's downloads the way local law does.

## Layers (each checked; an upper layer is never overridden by a lower one)
1. **Federal:** e.g. the CARES Act 30-day notice, the Servicemembers Civil Relief Act affidavit, and federally assisted housing rules.
2. **State statutes:** eviction (Colorado's forcible entry and detainer article), small claims, venue, service, judgments and collection, record sealing.
3. **Statewide court rules and forms:** the Colorado county court and small claims rules, Chief Justice directives, and the Judicial Branch's eviction packet (the JDF forms).
4. **The court itself:** each judicial district's local rules and chief judge orders, and each county court's own practices: filing (in person or e-filing), fees, hearing days, mediation, interpreters, what the clerk requires. Denver County Court sits outside the state court system and has its own rules (to confirm in the state step).
5. **Where a court's practice doesn't easily mesh with a rule above,** the row says so, quotes both, and states that the rule above controls. As with local law, a lower layer never switches off a duty from a higher one.

## Topics
Start from the Legal Tracker spec's action types and the eviction-rule field list (`docs/product-spec.md`), plus:
- Notices before filing: kinds, periods, contents, delivery, and which ones a court checks.
- Filing: which court, forms, fees, filing method, what must be attached (lease, notice, ledger).
- Service: who may serve, how, deadlines, proof.
- The tenant's answer and the hearing: deadlines, continuances, mediation, jury, an LLC landlord appearing without a lawyer.
- Judgment, the writ of restitution, the sheriff, the tenant's property afterwards.
- Appeal and stays.
- Money claims: rent, damages, deposit disputes; small claims limits and who may file there; **venue and jurisdiction over a former tenant who has moved, including out of state** (lesson 6; the backlog's venue item).
- Collecting a judgment: garnishment, liens, how long a judgment lasts.
- Record sealing and anything else the court does with the case afterwards.

The lease library already has Colorado eviction rows (`eviction-process`, `for-cause-eviction`, `cure-and-eviction-grounds`, `eviction-record-sealing`, `entity-landlord-court-representation`, `post-eviction-property` and others). Court research reuses them and points to them, never rewrites them, and reports any it finds wrong as a targeted fix.

## Sources
Official text only, as in the SOP: statutes from the state's official code; court rules, directives, forms and local rules from the Judicial Branch's own site; a court's practices from that court's own pages and published orders. Secondary sources (legal aid guides, practice blogs) are leads only. Court websites are expected to be reachable without Taylor's downloads; where one blocks the shell, read it in Taylor's Chrome one page at a time (CLAUDE.md), never working around a block.

## Files
`legal-tracker/research/`, separate from the lease library so its files and guards are untouched:
- `courts-CO.csv`: the queue. Court, type (district, county, Denver County, small claims division), counties served, judicial district, source URLs, status (`NOT_STARTED`, `CHECKING`, `RESEARCHED`, `COULD_NOT_CHECK`), checked date, next step.
- `court-rules-CO.csv`: one row per rule per layer: topic, layer, court (blank for statewide), the rule in plain words, quoted text, citation, source URL, effective date, last checked, verification status, and the lease-library row it relates to.
- `decision-log-CO.md` (a section per court) and `needs-taylor.md` (this track's own list).
- `staging/court-<court>.csv`: an agent's draft rows for one court or layer, NEEDS_REVIEW, kept apart while the independent check runs. A staging file merges into `court-rules-<ST>.csv` once every row in it is VERIFIED, and is then removed (git keeps it); the pilot's seven merged 2026-12-02.
- `phase4-order-<ST>.csv`: the Phase 4 queue in busiest-first order (Colorado: FY2024 eviction filings by county, 2026-12-02).
- A check script (`scripts/legal-tracker/check-court-research.py`): valid statuses and layers, every row cited and quoted, every pointer to a lease-library row exists.

## Unpublished court practice (Taylor, 2026-12-02)
No questions go to court clerks, and none to Taylor about a court's practice: the research has to scale to every court in the country. Where a court's published rules, orders and pages don't settle a point:
- if it only affects how the court runs its own docket (who hears the case, how it handles consent to a magistrate), it is dropped, or noted in `notes` as not published;
- if the landlord needs it to act in their own case (a scheduling order's requirements, a local fee or form), the row says what is published and that the court's order or clerk in that case controls. The Legal Tracker tells the landlord to follow the court's papers in their case, and it never asks the landlord to research the court.

## Phase 1: set up (small)
The files above, the topic list with search terms, and the Colorado court queue from the Judicial Branch's own court list.

## Phase 2: Colorado state step
Read federal, statute and statewide-rule layers in full and draft their rows. List every kind of court that hears landlord cases and what each can hear. Settle which statewide forms are required and which optional.

## Phase 3: pilot
**Taylor's own court, Weld County Court** (Weld County is in the 19th Judicial District; confirm in the state step), **Denver County Court** (the outlier), and **one rural county court**. For each: read every local rule, order and court page; draft rows; independent check by a fresh agent (at most 3 rounds, SOP rule 80); spot-check about five high-stakes rules.

Then compare the pilot against **Taylor's real case** (his Colorado experience, so asking is allowed): walk the steps he went through and check that the research gets each one right, including the small-claims venue ruling. Report misses, usage and time per court, and a projection. **Stop for Taylor's go-ahead.**

## Phase 4: rest of Colorado
Every county court and judicial district, busiest first (court case counts if the Judicial Branch publishes them, else renter-occupied homes by county). One court per resumable unit.

**Count-backs and the National Day of Prayer** (decision-log-CO.md, "National Day of Prayer: targeted fix applied (2026-12-08)"; added 2026-12-14). A count back treats as a legal holiday every day C.R.S. 24-11-101(1) or C.R.C.P. 306(a)(2) names, every closed weekday (posted or assumed), and the first Thursday in May (36 U.S.C. 119; whether it is a legal holiday for court time counts is for the courts). The course never relies on these days to extend the landlord's own deadline, doesn't choose them for a date the landlord fills in, and attends if something is set on one. A unit whose court sits on Thursdays or closes on a weekday names the day in its own course and points to `co-rule-306-a-time-computation`. If the Legal Tracker computes deadlines in code, it adds this day to count-back holidays and leaves it out of forward extensions.

## Phase 5: other states
After Colorado, report lessons and pace to Taylor. Then other states in the library's research order (the same state's corpus, decision log and citations are already there), each starting with its state step. Order to revisit with Taylor at that point.

## LLT research routine (shared with local law)
- Runs every day alongside local law, in the same session, started and restarted by the LLT Research app (until 2026-12-03: Tuesday evening to Wednesday 10 PM). Across both tracks, 2 agents at most while Taylor is here, up to 4 while he's away; the app stops it for the week at 95% weekly usage (`docs/local-law.md`, the routine). Each agent saves to files as it goes; commit after each unit; one agent per official site.
- Every question or report starts with **[Court research]** or **[Local law]**; each track has its own `needs-taylor.md`, shown as its own panel in the LLT Research app.
- Commits name only this track's folders. No writes to `docs/backlog.md`, `CLAUDE.md` or `docs/history.md` during the day; notes move there at wrap-up. Backend tests are never run (Taylor may be using the test database).
- **The state rows (the clause library) are split by row since 2026-12-08:** `lease-clause-library/clauses/`, where a Colorado parent row is in `CO.csv` (rows tagged only CO) or `shared.csv` (rows tagged in two or more places, CO among them). Briefs for check rounds say so; a script reads the library through `scripts/clause-library/library.py` (`library.open_text()`), and `python3 scripts/clause-library/library.py join OUT.csv` writes it as one file. The old `lease-clause-library/lease-clauses.csv` is gone, and the state library is never edited from this routine.
- Usage: record weekly usage at the start and end of each session, and each track's agent token counts, to measure cost per court.
- Overnight rules are the local-law plan's (`docs/local-law.md`, "Evening and overnight").

## Not in this plan (decide later, with Taylor)
The Legal Tracker's data model and screens; how a property finds its court (county, and Denver's special case); deadline calculation; watching court rules and forms for changes (LegiScan doesn't cover courts).

## Verification
The check script passes; every pilot row is quoted from official text and independently checked; the pilot matches Taylor's case step by step, or each difference is explained.
