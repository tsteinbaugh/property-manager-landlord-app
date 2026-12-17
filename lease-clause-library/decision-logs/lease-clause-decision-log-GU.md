# Lease clause decision log — Guam (GU, #53, a territory)
- **Pass:** run 2026-10-21 to 2026-10-22 (America/Denver) in one chat, Guam's only Desktop chat (rule 8), on SOP v1.80. The session resumed after context summaries; every working file survived, and helpers resumed from their saved files. No earlier Guam output existed: no row in the attached library named Guam or carried a `-gu` id (kickoff: "None").
- **Guam is a territory.** Every row says "Guam", never "the state". Where the SOP says "state", this log reads "Guam".
- **Inputs (SHA-256):** `lease-clauses.csv` 961b64b0c5ff53050c68ca727479201fffe6b4929e186c152068b9ec9865476c; `lease-clause-sop.md` e7c589c75d4cf71f2771a92440912d97b1d69e6e8e83729b47aa99ea2e26e20d; `lease-clause-topics.md` 3c4aedbfcf9f944db5a22a9927a6417b8163a1e93262484995ff7ac5c30476b2; `KICKOFF-PROMPT.md` d3f0eb4fcc4465347b6f273cf0c82923038402c6ec5f881b66146f6c0c8aa0a0; `log-format-example.md` 72f46c69065ab94a35b8ce26b77e819ad63ef8356c2b415e1d6a58a0a7234120; `corpus-GU-20261021-text.tar.xz` ae307020bb77fe268ea87c6ab42b0b35772f42cc79045b5862bef664a6ca48a9 and `corpus-GU-20261021-pdf.tar.xz` a8788c36676cd4a6046bb3312ee3a25bb37e940c61de74f33acff03d7791a3e5 (both match the kickoff).
- **Outputs:** `lease-clauses-GU-delta.csv` (462 rows: 393 new, 69 shared rows changed) and this log.

## §0 Completion table
| Step | Status | Where |
|---|---|---|
| Step A: files, counts, channel, corpus proof (rules 23-24) | Done | §1.1 |
| Currency and dated versions (rule 16) | Done | §1.2 |
| Organic Act, court rules, administrative rules (rules 21, 35, 39) | Done | §1.3 |
| Dormant or existing Guam rows (rule 25) | Done (none existed) | §5 |
| Tag-first screen of shared clauses (rules 26, 28) | Done | §2.1-§2.2 |
| Single-state triage (rule 26) | Done | §2.3 |
| Gap-discovery source 1 — statute walk | Done | §14 |
| Gap-discovery source 2 — real-lease comparison | Done | §15 |
| Gap-discovery source 3 — landlord-scenario screen | Done | §16 |
| Gap-discovery source 4 — outside-title search | Done | §17 |
| Topic canvass, every topic answered (rules 27, 36) | Done | §18 |
| Step D screens (rules 40-53) | Done | §4, §11 |
| Optional clauses (rule 54) | Done | §6.1 |
| Three-bucket test, rule_type, one subject per row (rules 55-58) | Done | §3, §8 |
| Integrity checks on the delta and the log (rules 22, 63, 64, 71) | Done | §8 |
| Independent check (rule 80; at most 3 rounds) | Done | §13 |
| Delivery (rules 70-75) | Done | this log and the delta |

## §1 Sources, currency and corpus (rules 16, 19, 24)
### §1.1 Channel
- **Step A (rule 23):** the attached `lease-clauses.csv` has SHA-256 961b64b0…476c, 25,712,227 bytes, CRLF row ends, no BOM and 17 columns in the library's order. It has 9,217 rows, 9,107 of them active: 1,351 lease clauses (119 shared by two or more states, 1,231 single-state, 1 with blank states: `security-deposit-return`) and 7,756 education rows. Every count matches the kickoff; no row named Guam.
- **Own-tools request (kickoff):** the workspace shell cannot reach col.guamcourts.gov (the proxy refuses the tunnel, HTTP 403, rechecked 2026-10-22T07:08Z). The fetch tool reached it: it returned the Rental Act chapter (21 GCA Ch. 48) with the footer "COL 2026-04-23" and § 48102(f) 'days are working days, and do not include weekends and federal and local Guam government holidays;', matching the corpus text. Because scripts can't reach the site, the corpus served as the working copy of the official text, verified as below.
- **Corpus (Claude Code, 2026-10-21; rule 24):** both archives unpacked into one folder. Every shipped file was hashed against the manifests by the main pass's own script (the corpus's `verify_gu.py` was not run, since code shipped inside downloaded data isn't executed here; the check it performs was reproduced): 51 PDFs and 1,299 text files, 0 mismatches. The README's "1,311 requests HTTP 200" agrees.
- **Completeness against the index pages in the corpus (rule 19):** Compiler of Laws GCA index 846 links, 846 in the manifest, 846 shipped (the kickoff's "847 files" counts the index page itself); GAR index 253/253/253; court rules page 18/18/18; Table of Code Sections Affected 11/11/11; Superior Court rules page 19/19/19; Small Claims page 1/1/1; Legislature public-laws page 149 links, 147 shipped: the two missing are the Protocol Guide and an FY2025 FOIA report, neither a law.
- **Browser re-fetch (Taylor approved "Yes", 2026-10-21 21:55 MDT; §6.2):** in the built-in browser on Taylor's linked computer, the main pass fetched 19 whole PDFs from col.guamcourts.gov in-page and hashed them with SHA-256 (2026-10-22T03:55-03:56Z): 21 GCA Chs. 48, 21, 45, 5, 9, 20; 18 GCA Chs. 51, 50, 88, 91, 41; 5 GCA Ch. 32; 7 GCA Ch. 4; 1 GCA Chs. 7, 10; 11 GCA Chs. 8, 70; 9 GCA Ch. 70; the TOCSA through P.L. 38-133. **19 of 19 were byte-identical** to the manifest (size and hash), so every section read from those chapters' text is the official text.
- **Fetched outside the archive:** the Organic Act bill of rights, 48 U.S.C. § 1421b, from govinfo (USCODE-2024; 5,146 characters, SHA-256 4aefeab2…ec4b, saved); GHURA's public-housing Admissions and Continued Occupancy Policy (Nov. 2023, §15) and Section 8 Landlord FAQ page (built-in browser). Next corpus: add 48 U.S.C. ch. 8A (the Organic Act) and GHURA's landlord pages.
- **Not in the corpus or fetched:** case law (Supreme Court of Guam, Ninth Circuit), federal statutes and regulations other than § 1421b, GHURA's own rules, DPW building-code texts (IBC/IRC/IFC 2009 as adopted), governor's executive orders after the index date, village or mayoral rules. Rows that turn on any of these say so.

### §1.2 Currency and dated versions (rule 16)
- **Corpus recency:** the Compiler's Table of Code Sections Affected (TOCSA) runs through P.L. 38-133; the 38th Legislature's public laws 38-1 to 38-145 are in the corpus.
- **Chapter dates (footers):** 21 GCA Ch. 48 COL 2026-04-23 (Article 6 added by P.L. 38-092:2, signed Feb. 10, 2026, effective Oct. 1, 2026, is compiled); 1 GCA Ch. 10 COL 2026-04-23 (holidays, 1 GCA § 1000, last amended by P.L. 38-030:2, compiled); 21 GCA Chs. 61 and 104 COL 2026-04-23; 21 GCA Ch. 66 and 9 GCA Ch. 70 COL 2026-06-10; 11 GCA Ch. 8 COL 2026-05-05; 1 GCA Ch. 7 COL 2026-05-29; 11 GCA Ch. 70 and 10 GCA Ch. 51A COL 2025-12-23; 7 GCA Ch. 4 COL 2025-08-27. Older chapters print older stamps and have no 38th-Legislature amendment in the TOCSA: 18 GCA Ch. 51 (COL 2017), 21 GCA Ch. 21 (2014), 21 GCA Ch. 45 (2007), 18 GCA Ch. 88, 10 GCA Ch. 33 and 20 GCA Ch. 6 (2006), 5 GCA Ch. 32 (2021), 21 GCA Ch. 67 (2022).
- **TOCSA entries on chapters the rows rely on:** 21 GCA §§ 48601-48606 added (P.L. 38-092); 1 GCA § 1000(a) amended (P.L. 38-030); 10 GCA §§ 51A1101-51A1108 added (P.L. 38-039, garbage subscription); 11 GCA § 70133 added and renumbered § 70134 (P.L. 38-055, temporary rental licence); 21 GCA §§ 61140-61145 added (P.L. 38-007, accessory dwelling units); 21 GCA §§ 66801-66805 added (P.L. 38-127, International Property Maintenance Code for Hotel-zoned property, effective June 3, 2027); 9 GCA § 70.460 added (P.L. 38-128); 21 GCA § 104116.1 added and renumbered § 104122 (P.L. 38-067). Each is compiled in the chapter text the rows quote.
- **After the TOCSA:** P.L. 38-134 to 38-145 were each opened and screened by title and text; none amends a chapter a row relies on. The FY2027 budget act (P.L. 38-136) was searched for rent, tenant, landlord, lease and housing terms: no landlord-tenant change.
- **Executive orders:** 5 GCA § 32201(c)(21)(B) lets the Governor freeze residential rents after a qualifying disaster. No 2026 rent-freeze order was found (web search; the Governor's order index seen ends September 2025); rows describe the power, not an order in force.
- **Dated versions:** Article 6 (source of income) took effect 1 October 2026, before this pass; rows state it as in force. No pending effective date affects a row.

### §1.3 Organic Act, court rules and administrative rules (rules 21, 35, 39)
- **Organic Act:** Guam has no constitution of its own; the Organic Act of Guam (48 U.S.C. § 1421 et seq.) stands in for one. Its bill of rights, 48 U.S.C. § 1421b, was read whole from the saved govinfo text, and the chapter was searched for tenancy words (GU-M-OA01: 8 hits, none on private residential leases; controls passed). Its guarantees (speech and religion, § 1421b(a); contracts, (j); 'No person shall be imprisoned for debt.' (k); non-discrimination and equal protection, (n); the extended amendments, (u)) bind the government of Guam. None reaches a private landlord's lease terms on its face; whether (n) reaches private conduct turns on case law not searched. Rows cite it as "FEDERAL (Organic Act)".
- **Court rules:** the Judiciary's sets in the corpus (Guam Rules of Civil Procedure, the Superior Court's Local Rules, Small Claims Rules, Protection Order rules and forms) have no eviction-specific rule or form (GU-M-CT02 after CT01's positive failed). The general rules apply: service (Guam R. Civ. P. 4, 5), time (Rule 6(a)), the automatic 10-day stay of execution (Rule 62(a)), writs of possession (Rule 70), clerk's judgments including confession (Rule 77); Small Claims hears rent and landlord-tenant disputes and may order eviction (7 GCA § 4207; MR 5.1.4 limit $10,000). Court rules are flagged as rules in notes (rule 21).
- **Administrative rules (GAR):** searched by title and battery. Relevant: GWA's Landlord Tenant Rule and termination notices (28 GAR §§ 2104, 2110(e), 2110(g)) and its resale ban (28 GAR § 2103(m)); GPA deposits (28 GAR §§ 1140, 1146); medical-cannabis registry and adult-use public-place rules (26 GAR § 11111; 3 GAR § 9101); hunting permission (9 GAR § 11114); pesticide notices (22 GAR § 15305); septic maintenance (22 GAR § 12118). No GAR rule regulates residential lease text, deposits or notices.

### §1.4 Agents and usage
- **Usage budget (kickoff):** big files were read by script, never into the chat. At most two agents ran at a time: two triage helpers (TA, TB) and seven canvass helpers (C1-C7), each saving after every clause or topic and resuming from its own files. The independent check ran one agent at a time (§13).
- **Research mode** was not used: no rule 9 trigger arose that the corpus batteries couldn't answer (proof of absence came from whole-corpus batteries with controls, §1.5).
- **Session resumes:** after each context summary the pass resumed from its saved files; no work was redone except where a file showed a step unfinished.

### §1.5 Batteries (rule 19)
- **Engine:** local regular-expression search over the corpus text (`gulib.battery`), whitespace collapsed and quotes straightened, case-insensitive, with a nonsense control (always 0) and a must-hit control ("Guam", always > 0) in every run, named positives (a real section phrase, or a synthetic positive in Guam's drafting style, labelled), a heading-only screen, and one JSON record per run. A battery whose positive failed is never cited as proof; it is disclosed and rerun under a new number.
- **Count:** 694 batteries: main pass 45 (formatting F01-F29, map, currency, court rules, Organic Act, fee, attorney's-fee and judgment batteries, index-gap recheck), triage TA 7 and TB 17, canvass C1 57, C2 58, C3 48, C4 52, C5 60, C6 59, C7 48, independent check 243. Nonsense control 0 and must-hit > 0 in all of them.
- **Failed positives:** 84 runs recorded a failed positive; each was rerun with a working positive, and every row citing such a run says "recorded as failed, rerun as …" (integrity check, §8). Seventeen of the first nineteen formatting runs (GU-M-F01-F19) ran without positives before that rule was enforced and are not cited as proof; F20-F29 reran them with positives (§4).
- **Index gap found by C7 and closed (2026-10-22):** the loader filed 111 files under "other", and the `law` scope left out 59 law files among them (Title 6 Evidence, Title 13 UCC, 10 GCA Chs. 65A and 83A-83C, 20 GCA Part 4, 2 GAR Divisions 1 and 4, 8 GAR, the court-adopted professional-conduct, judicial-discipline, bar-admission, family and expedited-process rules, and 15 GCA's forms and subject index, the index later dropped from the scope as an index page); the other 52 were index, table-of-contents and appendix files. The main pass widened the scope, split the missed GCA files into sections, and reran all 430 logged batteries that had used the old scope against just those 59 files: 138 had new hits. Every hit was reviewed by file. All but four were outside residential tenancy (commercial-code goods and paper, procurement, retirement plans, evidence-code witnesses and privileges, ethics rules). A tenancy-word battery over the 59 files (GU-M-IG02, positive 6 GCA § 5107 passed, 24 hits) confirmed the four: 6 GCA § 5107(10) (a later rent receipt presumes earlier rent paid), § 5107(24) (mailed letter presumed received), § 6101 (an interest in real property other than a lease of one year or less is created, assigned or surrendered only in writing) and § 6103(4) (statute of frauds repeated), plus § 5106(4) (a tenant may not deny the landlord's title at the start of the relation), noted in §10. One row was wrong because of the gap and was corrected (`edu-rent-receipts-gu`, which had said Guam has no receipt presumption); `edu-statute-of-frauds-lease-gu` and `edu-notice-delivery-gu` gained the evidence-code points. Rows citing pre-fix batteries keep their original hit counts; the recheck is the record that those absences still hold.

## §2 Tag-first results (rules 26-28)
- **Scope:** all 1,351 active lease clauses. The 120 shared and blank-states clauses, and the federal education row `edu-cares-act-notice` (kickoff), were read one by one in the main pass against the Guam text (`shared_screen`: 121 verdicts). The 1,231 single-state clauses went through the rule 26 triage (§2.3).
- **Result:** 69 shared rows changed: 64 tagged from the main-pass screen (including `edu-cares-act-notice`) and 5 single-state clauses accepted from triage; 9 shared clauses overridden by Guam clauses (12 Guam clauses carry `supersedes` in all, §3.1); 48 not tagged with a reason.

### §2.1 Tagged Guam as written (69)
`acceptable-payment-methods`, `addendum-precedence`, `appliances-included`, `application-of-payments`, `assigned-parking-space`, `assistance-animal-accommodation`, `association-approval-la`, `cannabis-restrictions-ak`, `common-area-use`, `criminal-activity-ky`, `detector-care-la`, `edu-cares-act-notice`, `electronic-notice-ma`, `electronic-signatures`, `entire-agreement`, `ev-charger-installation-hi`, `existing-condition-pr`, `fire-safety-grilling`, `furnishings-included-la`, `guest-policy`, `guest-policy-day-limit`, `hoa-compliance`, `holdover-ca`, `improvements-ownership-la`, `informal-dispute-resolution-or`, `inspection-rights`, `joint-liability`, `landlord-maintenance`, `landlord-maintenance-nd`, `landlords-access-mi`, `landscaping-irrigation`, `lead-based-paint`, `lease-copy-receipt-hi`, `no-alterations`, `no-disturbance`, `no-liens-ar`, `no-sublet-assign`, `notices`, `owner-occupancy-termination-ar`, `parking-ks-oh-ca`, `parking-vehicle-rules-ny`, `permitted-occupants`, `pest-cooperation-pr`, `pet-insurance-requirement`, `pet-policy-or`, `possession-delay-ca`, `prohibited-acts-renter-wy`, `prompt-payment-discount-la`, `rent-concession-wi`, `rent-escalation-la`, `rent-installments-or`, `rent-payment`, `rental-application-accuracy`, `residential-use-only`, `services-utilities-provided-ks-oh`, `severability`, `smoking-policy`, `storage-space-ks-oh-ca`, `surrender-end-of-term`, `tax-insurance-escalation-la`, `tenant-death-contact-nh`, `tenant-forward-proceedings-ca`, `tenant-maintenance`, `tenants-property-insurance-ks-oh-ca`, `utilities-paid-by-landlord`, `utilities-responsibility`, `utility-allowance-cap-co`, `utility-payment-evidence`, `utility-service-continuity`
Each tag's reason is in its " | GU: …" notes segment, quoting the Guam text it rests on. Fee screens (kickoff): `hoa-compliance` is tagged (the Horizontal Property Act binds 'tenants of such owners' to the regime's documents, 21 GCA § 45128(a); passing on an association fine is actual loss, not a sum fixed in advance); `keys` is overridden by `keys-gu` (§2.2). `edu-cares-act-notice` is tagged: nothing in Guam law makes the federal 30-day notice read wrongly, and Guam's own notices run alongside it.

### §2.2 Clauses read in the main pass and not tagged, with reasons
**Class decisions (rule 52 and the Step D screens; rows cite them as "log §2.2 class decision N"):**
1. **Exculpation.** 'All contract which have for their object, directly or indirectly, to exempt anyone from responsibility for his own fraud, or willful injury to the person or property of another, or violation of law, whether willful or negligent, are against the policy of the law.' (18 GCA § 88102), and the Act's rights, including the landlord's code and repair duties (21 GCA § 48202), can't be waived (21 GCA § 48105). Shared clauses with an unqualified "Landlord is not liable" disclaimer are not tagged; Guam uses the no-disclaimer variants (`tenants-property-insurance-ks-oh-ca`, `parking-ks-oh-ca`, `storage-space-ks-oh-ca`, `services-utilities-provided-ks-oh`).
2. **Liquidated damages.** A sum fixed in advance for a breach 'is to that extent void' (18 GCA § 88103) unless 'from the nature of the case, it would be impracticable or extremely difficult to fix the actual damage' (18 GCA § 88104). Fixed late, early-termination, holdover, lease-break and re-letting fees are not tagged as written; Guam clauses that offer one recite the § 88104 basis, and their education rows say a court decides on the facts and case law this pass didn't search. A charge for a service actually performed at its actual cost is not liquidated damages.
3. **Move-in money.** 'Landlords may not collect more than the first month's rent and security deposit (including pet deposit if appropriate) at the time of lease commencement.' (21 GCA § 48201(a)). Clauses collecting anything else at commencement (last month's rent, second deposits, key or remote deposits, non-refundable or administrative fees, pet fees other than the pet deposit) are not tagged. Pet rent is rent (21 GCA § 48102(n)). Application fees taken before commencement are outside the sentence's words; `edu-application-fees-gu` says so.
4. **Deposit cap and pet deposit.** Deposit ≤ one month's rent; a separate 'reasonable "pet deposit,"' up to $500.00 per pet (21 GCA § 48201(a)).
5. **Working days.** 'days are working days, and do not include weekends and federal and local Guam government holidays' (21 GCA § 48102(f)) for every Chapter 48 period; periods outside Chapter 48 are calendar days computed under 1 GCA § 709. Every row that counts days says which kind (kickoff).
6. **Notice methods and e-notice.** Notice to a tenant is 'personally tendered to the tenant or mailed by registered or certified mail to the place of the tenant's known residence' (21 GCA § 48103(b)(2)); unlawful-detainer notices follow 21 GCA § 21105; where another law specifies a method, an electronic record 'must be sent, communicated, or transmitted by the method specified in the other law' (18 GCA § 91108(b)). E-mail can be a courtesy copy, never the required notice; `notices` and `electronic-notice-ma` are tagged because they work that way.
7. **Nonpayment and breach notices: two regimes coexist.** The Act's nonpayment notice (pay within five working days; the landlord 'may terminate the rental agreement thirty (30) days after receipt of notice', 21 GCA § 48401(b)) and noncompliance notice (§ 48401(a)) sit beside the eviction chapter's five-day pay-or-quit and three-day perform-or-quit notices (21 GCA § 21103(b)-(c)). § 48101 makes the Act prevail only over 18 GCA §§ 51101-51112. No Guam case reconciling them was searched. The rows' course: one written notice that satisfies both, served by a method valid under both (personal delivery), with the Act's working-day periods. Shared default clauses with a shorter cure or notice are not tagged.
8. **Attorney's fees are mutual by statute.** 'Any provision for costs or attorneys' fees in any agreement, contract, or lease shall, in the interest of fairness, be construed as being mutual …' (5 GCA § 32203; GU-M-AF02 after AF01's positive failed). The brief's first version said fees run only where the Act grants them; TA's lead corrected it before any row relied on it. Fee clauses are written as mutual on their face (`attorney-fees-gu`, `collection-costs-gu`).
9. **No repair self-help.** A tenant may not repair 'without the express written consent of landlord' or deduct 'unless approved in writing', and 'Tenant may not withhold rent for repairs not done.' (21 GCA § 48303(a)-(b)); the exceptions are essential services (§ 48304) and typhoon weatherheads (§ 48307). 18 GCA § 51102's repair-and-deduct yields (§ 48101).
10. **Snow and cold weather:** Guam has none; those topics are Not applicable.
11. **Articles 5 and 6 can't be waived** (P.L. 35-093:3; P.L. 38-092:3); clauses touching early termination, locks, guests, screening or payment sources keep them by name.

**Overridden and not-tagged shared clauses (57):**
- `default-by-tenant` — overridden by `default-by-tenant-gu` (its notes say why).
- `due-at-signing` — overridden by `due-at-signing-gu` (its notes say why).
- `extended-absence-notice-ks` — overridden by `extended-absence-notice-gu` (its notes say why).
- `governing-law` — overridden by `governing-law-gu` (its notes say why).
- `keys` — overridden by `keys-gu` (its notes say why).
- `rules-ia` — overridden by `rules-gu` (its notes say why).
- `security-deposit-return` — overridden by `security-deposit-return-gu` (its notes say why).
- `security-deposit-use` — overridden by `security-deposit-use-gu` (its notes say why).
- `tenant-caused-damage-nm` — overridden by `tenant-caused-damage-gu` (its notes say why).
- `acceptable-payment-methods-nj` — rests on a statutory non-EFT rule Guam doesn't have; Guam uses `acceptable-payment-methods`.
- `appliances-excluded-la` — its liability carve-out stops at "intentional or gross fault", while Guam also forbids exempting anyone from 'violation of law, whether willful or negligent' (18 GCA § 88102) (log §2.2 class decision 1).
- `carpet-cleaning-ar` — a deposit may be used to clean the unit 'so as to place the condition of the dwelling unit in as fit a condition as that which the tenant entered into possession of the dwelling unit, less normal wear and tear' (21 GCA § 48102(p)(2)); a professional-cleaning requirement regardless of condition goes beyond that.
- `casualty-termination-mt` — its fault list omits invitees ('caused by the tenant, their family, guests, or invitees' (21 GCA § 48305(c))) and its figures are Montana's. Guam's clause is `casualty-termination-gu`.
- `default-by-tenant-co` — Guam uses `default-by-tenant-gu`.
- `default-by-tenant-ks-ne` — Guam uses `default-by-tenant-gu`.
- `early-termination` — its fee is a sum fixed in advance (18 GCA §§ 88103-88104) (log §2.2 class decision 2), and its 10-day cure for the landlord's termination differs from Guam's notice periods (21 GCA § 48401).
- `early-termination-ks` — its fee is a sum fixed in advance for ending early; such a term 'is to that extent void' unless actual damage 'would be impracticable or extremely difficult to fix' (18 GCA § 88104; see 18 GCA § 88103) (log §2.2 class decision 2). See Guam's `early-termination` rows.
- `end-of-term-notice-ga` — rests on Georgia's retaliation safe harbour. See Guam's `termination-notice` rows.
- `ev-charging-end-of-tenancy-co` — rests on the Colorado statute; Guam has none.
- `ev-charging-shared-area-co` — rests on a Colorado EV-charging statute; Guam has none (canvass row on `ev-charging-shared-area`).
- `existing-condition` — Guam uses `existing-condition-pr` (triage), which records the move-in baseline the deposit rules use (21 GCA § 48102(p)(2)) without this clause's acknowledgment that the property is "in good order and repair".
- `firearm-rules-la` — its parking-lot storage sentence rests on a Louisiana statute; Guam's concealed-carry law lets a 'property owner, lessee, or business owner' post a prohibition (10 GCA § 60109.1). See Guam's `firearms` row.
- `government-fee-reimbursement-ky` — Guam has no city or county governments; the territorial business licence for renting real property (11 GCA § 70134) is a different fee. See Guam's `government-fee-reimbursement` row.
- `holdover` — Guam sets no per-day holdover amount, so "the maximum amount permitted by applicable law for each day" has no referent; Guam's measures are a court's discretionary treble damages ('for three (3) times the amount so found' (21 GCA § 21115)) and, for a willful bad-faith holdover, rent owed, costs and fees (21 GCA § 48404). Guam uses `holdover-ca`.
- `landlords-access` — Guam uses `landlords-access-mi`, which keeps the tenant's consent role ('The tenant shall not unreasonably withhold the tenant's consent' (21 GCA § 48206(a))) and lists inspection and lenders as Guam does; this clause's 'normal business hours' and narrower purposes duplicate it.
- `late-fee` — a fixed late fee is a sum fixed in advance for a breach (18 GCA §§ 88103-88104) (log §2.2 class decision 2). Guam's clause is `late-fee-gu`.
- `late-fee-ky` — fixed late fee (log §2.2 class decision 2).
- `late-fee-ne` — fixed late fee (log §2.2 class decision 2); Guam uses `late-fee-gu`.
- `maintenance-allocation-ks` — rests on Kansas's separate-writing rule, which Guam doesn't have (21 GCA § 48202(b)). See `tenant-repair-agreement-gu`.
- `nonrefundable-fees-wv` — a nonrefundable fee collected at the start breaks 21 GCA § 48201(a)'s limit on money collected at lease commencement (log §2.2 class decision 3).
- `parking` — unqualified disclaimer (log §2.2 class decision 1); Guam uses `parking-ks-oh-ca`.
- `parking-mn` — disclaims ordinary negligence (log §2.2 class decision 1).
- `parking-vehicle-rules` — it lets the landlord charge for parking tags, decals or access cards without saying when, and at lease commencement 'Landlords may not collect more than the first month's rent and security deposit' (21 GCA § 48201(a)) (log §2.2 class decision 3). Guam uses `parking-vehicle-rules-ny` (tags free at the start; replacements at actual cost).
- `parking-vehicle-rules-id` — same charge-timing issue as `parking-vehicle-rules` (21 GCA § 48201(a)); Guam uses `parking-vehicle-rules-ny`.
- `periodic-tenancy-notice-mt` — Guam's periodic notice runs to 'the expiration' of the period ('at least as long before the expiration thereof as the term of the hiring itself, not exceeding one month' (18 GCA § 51106)), not to any date. See Guam's `termination-notice` rows.
- `pest-cooperation-la` — entry "after reasonable notice" may be shorter than Guam's 24 hours (21 GCA § 48206(b)). See Guam's `bed-bug-cooperation` row.
- `pet-policy` — its right to "enter the property and remove a pet" isn't a Guam entry right ('The landlord shall have no other right of entry, except by court order' (21 GCA § 48206(c))), and its indemnity isn't limited to exclude the landlord's own negligence (18 GCA § 88102) (log §2.2 class decision 1). Guam uses `pet-policy-or`.
- `possession-delay` — it makes the tenant wait 30 days to terminate, but if the landlord fails to deliver possession 'the tenant may terminate the rental agreement upon at least five (5) days written notice to the landlord' (21 GCA § 48302(a)), a right that can't be waived (21 GCA § 48105(a)). Guam uses `possession-delay-ca`.
- `rent-increase-midterm-ky` — its 30 days' notice isn't keyed to the end of a rental period, which Guam requires for a month-to-month change of terms ('at least thirty (30) days before the expiration of the month' (21 GCA § 9110)), and it doesn't mention Guam's disaster rent rules (5 GCA § 32201(c)(21)). See Guam's `rent-escalation` rows.
- `rental-application-accuracy-la` — its expungement sentence rests on Louisiana law; Guam's expungement statute (9 GCA § 70.440) bars revealing an expunged official record and says nothing about applicants. Guam uses `rental-application-accuracy`.
- `returned-payments` — Guam's civil bad-check law (20 GCA §§ 6104-6105: treble damages of $50 to $750 and fees of $25 to $250 after a 30-day written demand) sets no maximum service charge for a failed payment, so "the maximum amount permitted by applicable law" has no referent, and a fixed fee is a sum fixed in advance (18 GCA §§ 88103-88104) (log §2.2 class decision 2). Guam's clause is `returned-payments-gu`.
- `returned-payments-ky` — a fixed returned-payment fee is a sum fixed in advance (18 GCA §§ 88103-88104) (log §2.2 class decision 2). Guam uses `returned-payments-gu`.
- `rules-wi` — Guam uses `rules-gu`, which states 21 GCA § 48205's four criteria and thirty (30) working days' notice.
- `scheduled-services-entry-la` — its bracketed notice could be shorter than Guam's 'at least twenty-four (24) hours' notice' (21 GCA § 48206(b)) and its methods (text, e-mail, door posting) aren't Guam's notice methods (21 GCA § 48103(b)(2)).
- `services-utilities-provided` — Guam uses `services-utilities-provided-ks-oh`; this variant's interruption disclaimer adds nothing Guam needs (log §2.2 class decision 1).
- `showing-notice-la` — shorter-than-24-hours notice for showings conflicts with 21 GCA § 48206(b), whose rights can't be waived (21 GCA § 48105(a)).
- `snow-removal` — Guam has no snow (log §2.2 class decision 10).
- `storage-space` — unqualified disclaimer (log §2.2 class decision 1); Guam uses `storage-space-ks-oh-ca`.
- `storage-space-mn` — disclaims ordinary negligence (log §2.2 class decision 1).
- `surrender-end-of-term-ks-ne` — Guam uses `surrender-end-of-term`; this variant points to a Handling of Property Left Behind Section.
- `surrender-end-of-term-mn-nd` — Guam uses `surrender-end-of-term`.
- `surrender-end-of-term-nh` — Guam uses `surrender-end-of-term`.
- `tenant-maintenance-nv` — restates Nevada's statute; Guam uses `tenant-maintenance` and its own duties in 21 GCA § 48204.
- `tenant-repair-agreement-hi` — rests on Hawaii's statute; Guam's own good-faith rule is broader (21 GCA § 48202(b)). See `tenant-repair-agreement-gu`.
- `tenants-property-insurance` — unqualified "Landlord is not liable" disclaimer (log §2.2 class decision 1); Guam uses `tenants-property-insurance-ks-oh-ca`.
- `tenants-property-insurance-mn` — disclaims ordinary negligence (18 GCA § 88102; log §2.2 class decision 1).
- `utilities-responsibility-ky` — duplicates `utilities-responsibility`, which Guam uses.

### §2.3 Single-state clauses (rule 26 triage)
- **Screened:** 1,231 single-state clauses. A script set aside the 656 whose title or body names another state or its statute; two helpers (TA, TB; `TRIAGE-BRIEF`) read the remaining 575 in full, 288 and 287, against the common brief's law map and class decisions, saving a verdict per clause.
- **Verdicts:** TA 3 TAGGABLE / 285 NOT / 0 UNSURE; TB 18 / 269 / 0. Most NOT verdicts rest on the other state's own statute (a figure, notice, form or opt-in right), contradict Guam (deposit return later than 14 working days, abandoned-property schemes, entry on less than 24 hours, non-refundable fees), state a fixed sum (class decision 2), or answer a subject Guam already answers.
- **Main-pass decisions on the 21 TAGGABLE proposals:** accepted 5 (`parking-vehicle-rules-ny`, `ev-charger-installation-hi`, `lease-copy-receipt-hi`, `pest-cooperation-pr`, `existing-condition-pr`), each with a Guam note. The other 16 were answered by one curated clause per topic (rule 6): `due-at-signing-ca` → `due-at-signing-gu` (states the § 48201(a) limit itself); `tenant-notice-of-adverse-proceeding-nd` → tagged `tenant-forward-proceedings-ca` (18 GCA § 51109's duty); `pet-policy-mo`, `pet-policy-hi` → `pet-policy-or`; `cannabis-cultivation-nm` → `cannabis-restrictions-ak` (11 GCA § 8112(f); 10 GCA § 122530(e)); `tenant-death-contact-mt` → `tenant-death-contact-nh`; `smoking-policy-wi` → `smoking-policy`; `criminal-activity-or` → `criminal-activity-ky`; `utilities-responsibility-wv` → `utilities-responsibility` with `garbage-subscription-gu`; `rent-increase-midterm-wv` → `rent-increase-midterm-gu` (21 GCA § 9110); `rent-concession-ma` → `rent-concession-wi`; `landscaping-irrigation-ri` → `landscaping-irrigation`; `carpet-cleaning-la` → `carpet-cleaning-gu`; `prohibited-acts-renter-pr` → `prohibited-acts-renter-wy`; `tenant-repair-agreement-pr` → `tenant-repair-agreement-gu` (21 GCA § 48202(b)); `assigned-parking-space-pr` → `assigned-parking-space`.
- **Leads the triage passed on:** see §6.4.

## §3 New rows (rule_type, basis, citation)
### §3.1 Guam lease clauses (42 new)
| Row | rule_type | basis | topic_key | supersedes | source | key citations |
|---|---|---|---|---|---|---|
| `abandoned-property-gu` | CONDITIONAL | SERVES_LANDLORD | abandoned-property |  | main | 21 GCA § 48403; 21 GCA § 48102 |
| `casualty-termination-gu` (optional) | CONDITIONAL | SERVES_LANDLORD | casualty-termination |  | main | 21 GCA § 48305; 21 GCA § 48102; 18 GCA § 50109; 21 GCA § 48105 |
| `default-by-tenant-gu` | RECOMMENDED | SERVES_LANDLORD | default-by-tenant | `default-by-tenant` | main | 21 GCA § 48401; 21 GCA § 48102; 21 GCA § 48103; 21 GCA § 21103 |
| `due-at-signing-gu` | CONSTRAINED | CONSTRAINED_TERM: 21 GCA § 48201(a) | due-at-signing | `due-at-signing` | main | 21 GCA § 48201 |
| `early-termination-gu` (optional) | CONDITIONAL | SERVES_LANDLORD | early-termination |  | main | 18 GCA § 88104; 18 GCA § 88103; 21 GCA § 48302 |
| `extended-absence-notice-gu` (optional) | CONDITIONAL | SERVES_LANDLORD | extended-absence-notice | `extended-absence-notice-ks` | main | 21 GCA § 48403; 21 GCA § 48102; 21 GCA § 48103 |
| `garbage-subscription-gu` (optional) | CONDITIONAL | SERVES_LANDLORD | utilities-responsibility |  | main | 10 GCA § 51A1103; 10 GCA § 51A1104; 18 GCA § 88103; 10 GCA § 33104 |
| `governing-law-gu` | RECOMMENDED | SERVES_LANDLORD | governing-law | `governing-law` | main | 21 GCA § 48101 |
| `keys-gu` | RECOMMENDED | SERVES_LANDLORD | keys | `keys` | main | 21 GCA § 48503; 18 GCA § 88103; 21 GCA § 48201 |
| `late-fee-gu` | CONSTRAINED | CONSTRAINED_TERM | late-fee | `late-fee` | main | 18 GCA § 88103; 18 GCA § 88104 |
| `returned-payments-gu` | RECOMMENDED | SERVES_LANDLORD | returned-payments | `returned-payments` | main | 20 GCA § 6104; 20 GCA § 6105; 9 GCA § 46.30; 18 GCA § 88103 |
| `rules-gu` | CONDITIONAL | SERVES_LANDLORD | rules-regulations | `rules-ia` | main | 21 GCA § 48205; 21 GCA § 48102; 21 GCA § 48103 |
| `security-deposit-return-gu` | RECOMMENDED | SERVES_LANDLORD | security-deposit-return | `security-deposit-return` | main | 21 GCA § 48201; 21 GCA § 48102 |
| `security-deposit-use-gu` | CONSTRAINED | CONSTRAINED_TERM | security-deposit-use | `security-deposit-use` | main | 21 GCA § 48102; 21 GCA § 48201 |
| `tenant-caused-damage-gu` (optional) | CONDITIONAL | SERVES_LANDLORD | tenant-caused-damage | `tenant-caused-damage-nm` | main | 21 GCA § 48502; 21 GCA § 48204; 21 GCA § 48402; 18 GCA § 50105 |
| `tenant-repair-agreement-gu` (optional) | CONDITIONAL | SERVES_LANDLORD | tenant-repair-agreement |  | main | 21 GCA § 48202; 21 GCA § 48102; 21 GCA § 48303 |
| `term-change-notice-gu` (optional) | CONDITIONAL | SERVES_LANDLORD | term-change-notice |  | main | 21 GCA § 9110; 1 GCA § 709; 5 GCA § 32201 |
| `accessory-dwelling-unit-term-gu` | CONDITIONAL/REQUIRED | REQUIRED_DISCLOSURE: 21 GCA § 61141(b)(9) (written agreement signed by the owner, initial term at least six months) | accessory-dwelling-unit |  | C7 | 21 GCA § 61141; P.L. 38-007:1 |
| `appliances-excluded-gu` (optional) | CONDITIONAL | SERVES_LANDLORD | appliances-excluded | `appliances-excluded-la` | C2 | 18 GCA § 88102; 21 GCA § 48105; 21 GCA § 48202; 21 GCA § 48102 |
| `attorney-fees-gu` (optional) | CONDITIONAL | SERVES_LANDLORD | attorney-fees |  | C3 | 5 GCA § 32203; 21 GCA § 48604; P.L. 38-092:3; 14 GCA § 2106 |
| `card-payment-charge-gu` (optional) | CONDITIONAL | CONSTRAINED_TERM: 11 GCA § 71111; 21 GCA § 48201(a) | acceptable-payment-methods |  | C1 | 11 GCA § 71111; 21 GCA § 48201; 21 GCA § 48102; 21 GCA § 48602 |
| `carpet-cleaning-gu` (optional) | CONDITIONAL | SERVES_LANDLORD | carpet-cleaning |  | C2 | 21 GCA § 48102; 21 GCA § 48201; 18 GCA § 88103 |
| `collection-costs-gu` (optional) | CONDITIONAL | SERVES_LANDLORD | collection-fee |  | C1 | 18 GCA § 88103; 5 GCA § 32203; 21 GCA § 48201 |
| `condemnation-gu` (optional) | CONDITIONAL | SERVES_LANDLORD | eminent-domain |  | C3 | 21 GCA § 15107; 18 GCA § 50111; 21 GCA § 48201; 21 GCA § 48105 |
| `condominium-apartment-particulars-gu` | CONDITIONAL/REQUIRED | REQUIRED_DISCLOSURE: 21 GCA § 45112 | association-obligations-disclosure |  | C6 | 21 GCA § 45112; 21 GCA § 45128; 21 GCA § 45102; 21 GCA § 61132 |
| `deposit-last-month-rent-gu` (optional) | CONDITIONAL | CONSTRAINED_TERM: 21 GCA § 48201(c) | deposit-last-month-rent |  | C1 | 21 GCA § 48201; 21 GCA § 48102 |
| `designated-repairer-gu` (optional) | CONDITIONAL | SERVES_LANDLORD | designated-repairer |  | C2 | 21 GCA § 48303; 21 GCA § 48304; 21 GCA § 48307; 21 GCA § 48105 |
| `fees-and-charges-gu` | RECOMMENDED | SERVES_LANDLORD | required-fees |  | C1 | 5 GCA § 32201; 5 GCA § 32103; 21 GCA § 48201; 18 GCA § 88104 |
| `firearm-rules-gu` (optional) | CONDITIONAL | SERVES_LANDLORD | firearms |  | C5 | 10 GCA § 60109.1; 21 GCA § 48401 |
| `guaranty-gu` (optional) | CONDITIONAL | SERVES_LANDLORD | guarantor-renewal |  | C4 | 18 GCA § 31202; 18 GCA § 31601; 18 GCA § 31404; 18 GCA § 31502 |
| `interest-on-unpaid-amounts-gu` (optional) | CONDITIONAL | CONSTRAINED_TERM: 18 GCA § 47106 | unpaid-damages-interest |  | C1 | 18 GCA § 47106; 18 GCA § 47104; 18 GCA § 88103; 21 GCA § 48304 |
| `landlord-notice-address-gu` (optional) | CONDITIONAL | SERVES_LANDLORD | notices |  | C5 | 21 GCA § 48103; 21 GCA § 48105 |
| `landlord-self-cure-gu` (optional) | CONDITIONAL | SERVES_LANDLORD | landlord-self-cure |  | C4 | 21 GCA § 48402; 21 GCA § 48102; 21 GCA § 48204; 21 GCA § 48103 |
| `move-in-condition-report-gu` (optional) | RECOMMENDED | SERVES_LANDLORD | condition-inspection |  | C1 | 21 GCA § 48102; 21 GCA § 48202; 21 GCA § 48105 |
| `non-waiver-gu` (optional) | RECOMMENDED | SERVES_LANDLORD | waiver-by-acceptance |  | C4 | 21 GCA § 48104; 21 GCA § 48105; 18 GCA § 51105 |
| `periodic-services-entry-gu` (optional) | CONDITIONAL | SERVES_LANDLORD | periodic-services-entry |  | C3 | 21 GCA § 48206; 21 GCA § 48105 |
| `rent-increase-midterm-gu` (optional) | CONDITIONAL | SERVES_LANDLORD | rent-escalation |  | C1 | 21 GCA § 9110; 21 GCA § 48103; 5 GCA § 32201 |
| `sale-termination-gu` (optional) | CONDITIONAL | SERVES_LANDLORD | sale-or-management-change |  | C5 | 21 GCA § 48104; 21 GCA § 48103; 21 GCA § 5101; 1 GCA § 709 |
| `shoreline-right-of-way-gu` (optional) | CONDITIONAL | SERVES_LANDLORD | shoreline-access-disclosure |  | C6 | 21 GCA § 65105; 21 GCA § 65109 |
| `utility-shutoff-notice-copy-gu` (optional) | CONDITIONAL | SERVES_LANDLORD | utility-disconnection-notice-authorization |  | C3 | 28 GAR § 2104; 28 GAR § 2110; 10 GCA § 39104 |
| `utility-transfer-gu` (optional) | CONDITIONAL | SERVES_LANDLORD | utility-transfer |  | C3 | 28 GAR § 2104; 28 GAR § 3110; 21 GCA § 48306; 21 GCA § 48105 |
| `water-power-availability-gu` (optional) | CONDITIONAL | REQUIRED_DISCLOSURE: 21 GCA § 60314(a) (for recording a lease of one year or more) | utility-disclosure-attachment |  | C7 | 21 GCA § 60314 |
"(optional)" marks a clause opening "[Optional.]" (rule 54; never a default). Every clause carries a matching education row on its topic.

### §3.2 Guam education rows (351 new)
- One or more rows per topic: main pass 18 (on its 29 topics), C1 48, C2 48, C3 48, C4 48, C5 48, C6 48, C7 45.
- By the opening of their notes: Present 120, Present (partly) 66, Confirmed absent 161, Not applicable 4 (`edu-cold-weather-vacate-notice-na-gu`, `edu-heating-na-gu`, `edu-snow-removal-na-gu`, `edu-steam-radiator-covers-na-gu`).
- Ids of Present rows carry no `no-` prefix (rule 27). Every absence row names the corpus searched in its body and its batteries in its notes.

### §3.3 Shared rows changed (69)
Each changed only in `states` (";GU" appended), `notes` (a " | GU: …" segment appended) and `last_checked` (2026-10-21), checked by script against the master (§8). The list is §2.1.

## §4 Layout and placement table (rule 40)
Batteries run over the whole GCA, GAR, court rules and public laws, first without a tenancy limb (F01-F19, no positives, not cited as proof) and then with one (a tenancy word anywhere in the section: "landlord", "tenant", "lessor", "lessee", "rental", "lease(s/d)", "dwelling", "apartment") and a positive (F20-F29). After the index-gap fix (§1.5) every formatting battery was rerun over the 59 added files; the new hits were the commercial code's definition of "conspicuous" and its warranty-exclusion rule for goods (13 GCA §§ 1201, 2316), procurement forms and the evidence code, none about residential leases.

| Battery | Query (short) | Hits | Result |
|---|---|---|---|
| GU-M-F20 | "underlin…" + tenancy limb | 0 | No underlining rule. |
| GU-M-F21 | bold face/type/print, "in bold" + limb | 1 | 12 GCA § 6105 (transit authority web page); none on leases. |
| GU-M-F22 | "conspicuous…" + limb | 33 | Posting and labelling rules (airport, safe-deposit sales, elevators, permits); service by 'affixing a copy in a conspicuous place on the property' for unlawful-detainer notices (21 GCA § 21105) and court papers (Guam R. Civ. P. 5); firearm-prohibition signs (10 GCA § 60109.1); rental-purchase agreements for goods (22 GCA §§ 57101-57110); consumer-credit goods leases (14 GCA §§ 1301, 2404). None sets how a residential lease is printed. |
| GU-M-F23 | "separate document/writing/sheet/form" + limb | 6 | GWA termination-notice information sheet (28 GAR § 2110); DTPA typhoon-insurance separate writing (5 GCA § 32201); protection-order forms. No separate-document rule for a lease. |
| GU-M-F24 | point size + limb | 2 | 5 GCA § 32201 (repair-estimate 10-point type) and 3 GAR § 9101 (cannabis advertising fonts); none on leases. |
| GU-M-F25 | "substantially the following form" + limb | 9 | Government lease and bond forms, writ of execution (7 GCA § 23103), transfer-on-death deed (P.L. 38-13); no statutory residential lease form or notice form. |
| GU-M-F26 | capitals, upper case + limb | 1 | A compiler's note (10 GCA § 2905.2). |
| GU-M-F28 | plain language, readable + limb | 0 | No plain-language rule for leases (F27's synthetic positive failed; F28 reran it). |
| GU-M-F29 | plain language, readable, no limb | 24 | Agency and statute drafting rules (e.g. 1 GCA § 1922, 10 GCA § 84124); none reaches private leases. |
| GU-C5-001, GU-C5-002, GU-M-IG02 | initials, witness, seal and signature formalities | — | No initials, witness or seal requirement for a residential lease (`edu-no-lease-initials-requirement-gu`); writing and signature rules only (18 GCA § 86106; 6 GCA §§ 6101, 6103; `edu-statute-of-frauds-lease-gu`). |

**Placement:** no Guam rule requires a clause in a particular place, a separate signature, or a separate document, except that GWA's Landlord Tenant Rule turns on the tenant applying for service in the tenant's own name (28 GAR § 2110(g); `edu-utilities-responsibility-gu`, `utility-transfer-gu`) and the Safe Housing Act's notices go to the landlord in writing (21 GCA § 48501(a)). Conclusion: Guam has no residential formatting, type-size, separate-document or plain-language rule.

## §5 Dormant rows resolved (rule 25)
- None: no row in the attached library named Guam, carried `GU` in `states`, or had a `-gu` id (kickoff "None"; checked by script, §1.1).

## §6 Decisions
### §6.1 Optional clauses (rule 54)
Every offered clause opens "[Optional.]" (or "[Optional. Use only for …]") and is never a default. Lease-invoked wording was searched across the corpus ("if the rental agreement", "unless otherwise agreed in writing", "agree in writing", "by the lease", "lease so provides"), the Act's own options were listed from the statute walk (§14), and helpers screened their topics for more (§18).

**Offered (29):**
- **Main pass (7):** `casualty-termination-gu` (contract right; the Act gives only the tenant's § 48305 options, and 18 GCA § 50109 ends a hiring when the thing is destroyed; keeps the tenant's rights and the invitee wording of § 48305(c)); `early-termination-gu` (fixed Term only; charge recites 18 GCA § 88104; Article 5 victims keep § 48501); `extended-absence-notice-gu` (overrides `extended-absence-notice-ks`; § 48403(a) applies only 'If the rental agreement requires the tenant to give notice … of an anticipated extended absence in excess of seven (7) days', so the lease must invoke it; working days); `garbage-subscription-gu` (10 GCA § 51A1104(a): an owner of four or fewer units need not subscribe 'if the lessee is obligated, by the lease contract, to subscribe'; § 33104 containers for five or more units); `tenant-caused-damage-gu` (actual damages, §§ 48402, 48204, 18 GCA § 50105; no fixed sum); `tenant-repair-agreement-gu` (§ 48202(b) good-faith agreement; no separate-writing rule); `term-change-notice-gu` (21 GCA § 9110: the parties may agree in writing when the month-to-month tenancy is created that a change of terms may be given not less than seven days before the end of the month).
- **C1 (7):** `card-payment-charge-gu` (actual processor fee, 11 GCA § 71111; not at commencement; not on assistance payments); `collection-costs-gu` (mutual, 5 GCA § 32203); `rent-increase-midterm-gu` (keyed to 21 GCA § 9110; once a year; tenant may leave; disaster freeze respected; the main pass kept it); `fees-and-charges-gu` (a closed list of charges, 5 GCA § 32201(b)(10)-(11)); `interest-on-unpaid-amounts-gu` (18 GCA § 47106 legal rate unless a written contract states a higher lawful one; bracketed rate); `move-in-condition-report-gu`; `deposit-last-month-rent-gu` (§ 48201(c): only if the landlord agrees in writing).
- **C2 (3):** `carpet-cleaning-gu` (only beyond normal wear and tear, actual cost, §§ 48102(p)(2), 48201(b)); `appliances-excluded-gu` (overrides `appliances-excluded-la`, whose carve-out stops short of 18 GCA § 88102); `designated-repairer-gu` (the landlord's written consent under § 48303(a)).
- **C3 (5):** `utility-shutoff-notice-copy-gu` (28 GAR §§ 2104(a)(4), 2110(e)(2)); `utility-transfer-gu`; `periodic-services-entry-gu` (agreed services with 24 hours' notice, § 48206(a)-(b)); `attorney-fees-gu` (mutual on its face; carves out Article 6 actions, § 48604(d)); `condemnation-gu` (21 GCA § 15107; 18 GCA § 50111).
- **C4 (3):** `guaranty-gu` (18 GCA Ch. 31; advance consent to renewals stated, doubt disclosed); `landlord-self-cure-gu` (§ 48402 after five working days' notice, entry on 24 hours' notice); `non-waiver-gu` (acceptance of rent not a waiver unless written; keeps § 48105 and 18 GCA § 51105).
- **C5 (3):** `landlord-notice-address-gu` (new variable `{{landlord_notice_address}}`, §10; § 48103(b)(1)); `sale-termination-gu` (contract; § 48104(a)); `firearm-rules-gu` (the posted prohibition a 'property owner, lessee' may adopt, 10 GCA § 60109.1(l)).
- **C6 (1) and conditional disclosures:** `shoreline-right-of-way-gu` (21 GCA §§ 65105(a), 65109(c)); `condominium-apartment-particulars-gu` (not optional: 'Deeds or leases of apartments shall include the following particulars', 21 GCA § 45112, CONDITIONAL/REQUIRED; whether it reaches an ordinary rental of a condominium unit is unsettled and the row says so).
- **C7 (2):** `water-power-availability-gu` (21 GCA § 60314 statement for a recorded lease of one year or more; non-waivable warranty and rescission right stated); `accessory-dwelling-unit-term-gu` (21 GCA § 61141(b)(9): a written agreement signed by owner and tenant for at least six months; no bed-and-breakfast or short-term use; CONDITIONAL/REQUIRED). The main pass kept both.

**Declined, each with an education row saying it is lawful or not and why:** a daily holdover charge (class decision 2; the Act's § 48404 and 18 GCA § 51105 already set the measures; `edu-holdover-rate-gu`); a fee in lieu of deposit (§ 48201(a); `edu-no-fee-in-lieu-of-deposit-rule-gu`); territorial licence-fee reimbursement (`edu-government-fee-reimbursement-gu`); landlord-paid substitute housing (tenant-serving, § 48304(a)(2)); landlord termination after an environmental event; a lease-appointed agent for service of eviction papers (Guam R. Civ. P. 4(e)(2)(C)); an exemption waiver (7 GCA § 23111; `edu-homestead-waiver-gu`); a contractual lien on the tenant's goods (18 GCA § 41404 is statutory and limited); rent acceleration; an opt-in lockout; a notice-service fee (`edu-no-notice-service-fee-gu`); a notice-to-quit or cure waiver and any shorter § 48401(a) cure (`edu-notice-to-quit-waiver-gu`; § 48105); a possession bond or confession of judgment (7 GCA §§ 32101-32103 give a money judgment only; `edu-no-possession-bond-gu`, `edu-confession-of-judgment-gu`); repair-cost cancellation; a bankruptcy ipso facto clause; pre-dispute arbitration (7 GCA Ch. 42A; `edu-informal-dispute-resolution-gu`); a pre-dispute jury waiver (`edu-jury-waiver-gu`); an animal-care entry authorization (§ 48206(c)); a unit-wide firearm ban beyond § 60109.1; a smoke-drift waiver (18 GCA § 88102); a waterbed deposit (§ 48201(a)); an association-rules acknowledgment beyond `hoa-compliance`; a voucher (HAP) clause; a rent-reduction acceptance clause; a narrow exculpation clause; an employee-occupancy clause (21 GCA § 21103(a)'s employee limb sits against § 48105; `edu-tenant-employee-housing-gu`).

**Rule 54 examples:** holdover charge declined; casualty termination offered; statutory waivers declined (none is supported, and § 48105 bars waiving Act rights); crime clause: the shared `criminal-activity-ky` is tagged with an Article 5 note; eviction-fee clause: only mutual fee and collection-cost clauses (5 GCA § 32203), no notice-service fee; tenant-caused damage offered.

### §6.2 Questions asked of Taylor (rule 76)
1. **Browser use** (Step A; recommendation "Yes"): use the built-in browser on Taylor's linked computer to re-fetch sections from col.guamcourts.gov (about five sections; in the event 19 whole chapter PDFs were hashed in-page) and pull 48 U.S.C. § 1421b. **Taylor: "Yes".** Result in §1.1.
No other question arose; every other legal and drafting call was made in the pass and is listed in §6.3.

### §6.3 Legal and drafting judgments (rule 76; made, not asked)
- **Two notice regimes (class decision 7):** rows never present either the Act's notices or the eviction chapter's as "the" rule; `default-by-tenant-gu`, `edu-nonpayment-notice-gu` and `edu-cure-and-eviction-grounds-gu` give one notice that satisfies both, with five working days to pay or cure, termination for nonpayment no sooner than 30 working days after receipt, and personal delivery as the method valid under both § 48103(b)(2) and § 21105.
- **Working days:** the Act's "days" are working days (§ 48102(f)); the main pass applied this to every Chapter 48 period in every row, including § 48201(b)'s 14 days, § 48205's 30 days, § 48403's seven and fifteen days and Article 5's 30 and 90 days, and said "calendar days (1 GCA § 709)" for periods elsewhere (21 GCA Ch. 21, §§ 5101, 9110; 18 GCA Chs. 51, 41).
- **Late fee:** a fixed late fee is offered (`late-fee-gu`, CONSTRAINED) with the § 88104 recital, the landlord's figure in `{{late_fee_amount}}`, and an education row (`edu-late-fee-gu`) saying a court may still find it void; the cautious course is a modest amount near the landlord's actual cost. Guam has no late-fee cap or grace period (`edu-no-late-fee-cap-gu`).
- **Returned payments:** Guam sets no service-charge maximum; the civil bad-check law (20 GCA §§ 6104-6105) gives treble damages ($50-$750) after a 30-day written demand. `returned-payments-gu` charges only the actual bank or processor cost and keeps the statutory remedy.
- **Deposit use:** `security-deposit-use` was first proposed for tagging and then overridden: § 48102(p) lists the deposit's purposes, so `security-deposit-use-gu` states them, and C2's education row was repointed by erratum.
- **Keys:** `keys` was overridden by `keys-gu` so that no re-key charge is a fixed sum and the Article 5 lock change at the landlord's cost (§ 48503) is never charged.
- **Holdover:** `holdover` (shared) is not tagged ("the maximum amount permitted by applicable law" has no Guam referent); Guam uses `holdover-ca`, with § 48404 and 18 GCA § 51105 in its note.
- **Just cause:** Guam has no general just-cause rule for written leases; 18 GCA § 51111 protects oral leases of a primary residence (first-year nonpayment-or-damage limit, 90 days' notice, 5% cap) and Article 5 bars eviction for the qualifying incidents. `for-cause-eviction-gu` says so.
- **Mid-term rent increase:** C1's option was kept in its narrow form (21 GCA § 9110 notice to the end of a month; once a year; the tenant may leave; no increase during a disaster freeze, 5 GCA § 32201(c)(21)).
- **Index gap (§1.5):** the main pass treated the four Title 6 hits as real Guam law and edited three rows; the recheck covers every earlier absence claim.
- **C7 flags:** `edu-lease-copy-gu` now states 21 GCA § 104116 (a licensed broker or salesperson must give a copy at signing; owners managing their own property are outside the licensing rule, § 104102(d)(1)); `edu-no-possession-bond-gu` now names the general confession procedure; Article 6's second-offence penalty is stated as "a penalty of $2,500" (§ 48604(b) sets no range).
- **NEEDS_REVIEW policy (SOP Part 5):** every row is VERIFIED; doubts that only case law could settle are stated in the row with the cautious course (DTPA reach to leases; 11 GCA § 71111 cash discounts; § 45112's reach; guaranty advance consent; the Act's reach to short-term rentals).

### §6.4 Helpers' flags and the main pass's answers
- **TA:** three TAGGABLE → one accepted by override (`due-at-signing-gu`), two answered by tagged clauses (§2.3). Brief errors (cannabis in 11 GCA Ch. 8; 5 GCA § 32203 fees; pet rent is rent) corrected in the brief and messaged to the running helpers before rows relied on them. Option leads → offered or declined in §6.1.
- **TB:** 18 TAGGABLE → five accepted, the rest by one curated clause per topic (§2.3). The 20 GCA §§ 6104-6105 lead corrected `returned-payments-gu` (a heading-only hit in GU-M-T03 had been missed). 10 GCA § 37101 printed under the § 37106 heading → integrity layout exception (§8, §10).
- **C1:** options kept; DTPA reach, § 71111 and unlicensed-landlord recovery stated as unsettled in the rows; GWA Landlord Tenant Rule and the Hotel-zone property maintenance code passed to C2 and C3 (rows `edu-utilities-responsibility-gu`, `edu-code-editions-gu`).
- **C2:** `security-deposit-use` → override (above); Housing Code repealed (P.L. 30-199:6) and building-code texts not in the corpus → stated in rows and §7.
- **C3:** § 21105 "the preceding section" (literally § 21104) → rows cite § 21105 as covering the § 21103 notices (its California source does) and §10 flags the text; Guam R. Civ. P. 62(a) 10-day stay → added to `edu-eviction-process-gu`.
- **C4:** 11 GCA § 70131 (an unlicensed business may not maintain a court action) → added to `edu-eviction-process-gu`; § 45112 → `condominium-apartment-particulars-gu`; 19 GCA § 6106(a) → `edu-lease-term-limits-gu`.
- **C5:** pet-owner liability, towing duties and cannabis public-place rules are in their topic rows; no main-pass change.
- **C6:** lease-option sale under the UCCC (14 GCA § 2105(6)) → stated in `edu-required-disclosures-gu` and flagged in §10; § 33104 containers → `garbage-subscription-gu`.
- **C7:** index gap → §1.5; § 104116 and the possession-bond wording → §6.3; 21 GCA § 1204(g) (leases to aliens over five years void; residential exception in § 1204(a)) is in `edu-foreign-ownership-gu`; 19 GCA § 6106(a) already in `edu-lease-term-limits-gu`; § 48605's "this Section" → §10.

## §7 Open items, each with its search boundary
1. **Case law was not searched** (no case-law corpus; no Supreme Court of Guam or Ninth Circuit decision was read). Rows that turn on it state the cautious course: how the two eviction-notice regimes fit together; whether a recited late, early-termination or holdover sum survives 18 GCA § 88104; whether the DTPA reaches residential leases of ten years or less (5 GCA § 32103(n)); advance guarantor consent; the Organic Act's reach to private conduct; part-performance and estoppel exceptions to the statute of frauds; the constitutionality of the apartment-keeper's lien (18 GCA § 41404).
2. **Not in the corpus:** building, fire and residential codes as adopted (IBC/IRC/IFC 2009 by reference, 21 GCA Ch. 67; 10 GCA § 73111) — smoke and carbon-monoxide alarm duties for ordinary dwellings may sit there; GHURA's own rules and HAP contract terms (federal program); executive orders after the index date; village or mayoral rules. Each relevant row names the gap.
3. **Federal law** (Fair Housing Act, lead disclosure, SCRA, CARES Act, HUD program rules, E-SIGN) is marked "FEDERAL:" and was not read beyond the citations named.
4. **Unsettled reaches stated in rows:** § 45112's lease particulars for ordinary condominium rentals; 11 GCA § 71111's card-surcharge and cash-discount reach; whether Chapter 48 covers short-term rentals of a dwelling; whether an unlicensed landlord may sue for rent (11 GCA §§ 70131, 70134).
5. **Search boundary for every absence:** the whole Guam Code Annotated, the Guam Administrative Rules and Regulations, the Judiciary's court rules and forms, and the 38th Legislature's public laws as downloaded 2026-10-21 (all four proved complete, §1.1), with the scope widened on 2026-10-22 to the 59 law files first left out (§1.5).

## §8 Integrity checks on the delta
Run by `scripts/integrity.py` on the delivered delta and this log (rule 71; the pointer check covers every row id the log names, including its no-row lines). Last run 2026-10-22T12:21Z on the delivered files.
| Check | Result | Detail |
|---|---|---|
| header matches master (17 columns) | PASS | 17 columns |
| CRLF row ends, no BOM | PASS | 463 CRLF |
| no duplicate ids in delta | PASS | [] |
| new ids not in master | PASS | 393 new, 69 changed |
| changed shared rows differ only in states (+;GU), appended notes, last_checked | PASS | [] |
| every new row is GU-only and id ends -gu | PASS | [] |
| every supersedes points to a master row | PASS | [] |
| supersedes matches an "Overrides" note | PASS | [] |
| every row active TRUE | PASS |  |
| verification_status set (rule 64) | PASS | [] |
| groups are app groups | PASS | [] |
| content_type valid | PASS | [] |
| lease_clause_basis set on clauses, blank on education (rule 55) | PASS | [] |
| rule_type valid | PASS | [] |
| topic_key set on every new row | PASS |  |
| new topic keys (rule 58) | INFO |  |
| every topic in the reference has a GU row keyed to it (rule 27) | PASS | [] |
| notes start with "GU:" on new rows (rule 61) | PASS | [] |
| tag segments start " | GU:" on changed rows | PASS |  |
| no working-file or brief pointers in notes/body (rule 61) | PASS | [] |
| rows never call Guam a state (kickoff) | PASS | [] |
| no bracket around a {{variable}} (rule 60) | PASS | [] |
| new {{variables}} (rule 60; list in §10) | INFO | landlord_notice_address |
| every `id` pointer in GU notes/body names a row (rule 63) | PASS | [] |
| "Guam uses `x`" pointers name a row GU is tagged on or a new GU row | PASS | [] |
| every single-quoted statute passage found in its cited section (2250 quotes; rule 59) | PASS | [] |
| every cited GCA/GAR section exists (rule 22) | PASS | [] |
| citation form follows the kickoff (NN GCA § N) | PASS | [] |
| every cited battery exists, has a positive, and any failed positive is disclosed (rule 19) | PASS | [] |
| every row id named in the log exists, 262 ids (rule 71 §8) | PASS | [] |
| §0 has the four gap-discovery rows, each Done with a § (rule 71) | PASS |  |
| log sections in rule 71 order (§0-§19, then proposals) | PASS | ['§0', '§1', '§2', '§3', '§4', '§5', '§6', '§7', '§8', '§9', '§10', '§11', '§12', '§13', '§14', '§15', '§16', '§17', '§18', '§19', 'Proposed SOP changes', 'Proposed topic questions'] |
| log has no unfilled placeholder | PASS |  |

## §9 Propagation notes for shared-row edits (rule 62)
- **No shared row's text changed.** The 69 tagged rows changed only in `states` (";GU" appended), `notes` (a " | GU: …" segment appended) and `last_checked` (2026-10-21), checked field by field against the master (§8).
- **Overrides** (`supersedes` set; the shared rows are untouched): `governing-law`, `keys`, `due-at-signing`, `default-by-tenant`, `extended-absence-notice-ks`, `rules-ia`, `tenant-caused-damage-nm`, `security-deposit-return`, `security-deposit-use` (main-pass screen), plus `late-fee`, `returned-payments` (untagged in the screen and replaced by Guam clauses) and `appliances-excluded-la` (C2). Each Guam clause's notes say "Overrides `x`".
- No note was written into another state's segment.

## §10 Findings for other states or the product (flagged, not fixed)
- **New builder variable:** `{{landlord_notice_address}}` (used by `landlord-notice-address-gu`): the address at which the tenant gives notices to the landlord (Guam receives a notice to the landlord at the landlord's place of business or where the rental agreement was executed, 21 GCA § 48103(b)(1), unless the lease designates one). No other new variable; every other clause reuses the kickoff's list.
- **Builder checks for Guam:** security deposit ≤ one month's rent; pet deposit ≤ $500.00 per pet and separate; nothing beyond the first month's rent, the deposit and any pet deposit collected at lease commencement (21 GCA § 48201(a)); Chapter 48 periods counted in working days (§ 48102(f)) — a "days" field in a Guam notice under the Act should never be read as calendar days; deposit return within 14 working days (§ 48201(b)).
- **Corpus loader lesson (product):** a file-type classifier that sends unrecognised file names to "other" can silently drop law files from an absence search. For Guam, 59 law files (6 GCA, 13 GCA, parts of 2 and 8 GAR, court-adopted rules) were out of the absence scope until C7 found it (§1.5). See "Proposed SOP changes".
- **Stale cross-references inside Guam statutes (rule 77; rows state the text as printed):** 21 GCA § 5101 serves notice 'in the manner prescribed by § 21108' (the service section is § 21105); § 48304(a) refers to '§ 48204' (tenant duties) where the landlord's duties are § 48202; § 48601(b), (d) point to '§ 48602(g)'; § 48605 deposits fines collected 'under this Section' (the fines are in § 48604); § 21105 opens 'The notices required by the preceding section' (literally § 21104; its source, CCP § 1162, covers the § 21103 notices); 9 GAR § 11114 cites '9 GCA § 70.41' (now 9 GCA § 34.90); 9 GCA § 70.440 cites '§ 271 of the Code of Civil Procedure'; 9 GCA § 70.240(c)(2) '§ 70.47' (the advertising ban is now § 70.230(f)); 9 GCA § 70.50(a) and 10 GCA § 34406(e)-(f) '§ 70.10.1'; 21 GCA § 61133 'as defined in § 61131' (should be § 61132(c)); 18 GCA § 80302's annotation cites § 80102; 11 GCA § 70134(i) 'Guam Tenant and Rental Act of 2018'; 20 GCA § 6105 '§ 3443 of the Civil Code'; 10 GCA § 60109.1(f)(3)(E) 'Subsection (e)(5)'; 21 GCA § 66408 refers to the Uniform Building Code; 10 GCA § 60128 refers to '18 GCA §§ 90109 and 90114', and after the Compiler's 2025 renumbering § 90109 is the moped assumption-of-risk section (found by the independent check).
- **Compiler errors seen (not fixed):** 18 GCA § 51111 'Notwithstanding and other provision'; 18 GCA § 50103 'binds the latter' (source "letter"); 5 GCA § 32201(c) has two paragraphs numbered (21) and '(D) … penal ties'; 11 GCA § 70134(c)(1) 'of other Acts of God', (b)(1) 'structure of part of a structure'; 9 GCA § 69.32 'shall may be brought'; 9 GCA § 70.230(f) repeated text; 9 GCA § 70.240(d) 'independently or each other'; 21 GCA § 45102(b) 'buy lease'; 21 GCA § 61607(b) 'ten working (10) days'; 21 GCA § 66301 'confirms to'; 21 GCA § 66408 'one-half (2)'; 21 GCA § 60314(e); 10 GCA § 26103 'the reunder'; 28 GAR § 5201(b) 'swellings'; 28 GAR § 5106(a) 'GWSA'; 22 GAR § 7103 'waster'; 22 GAR § 1313(c)(3); 28 GAR § 2110 printed twice with different lettering and an apparent missing "not" in (e); MR 5.1.25 'pending it final decision'; 10 GCA § 37101's text is printed under the § 37106 heading; 'Purusant' (C7). Encoding artefacts in 9 GCA §§ 69.15(3), 69.30(c) and 19 GCA § 2117.
- **GHURA guidance outdated:** GHURA's Section 8 Landlord FAQ (Q7) still says refusing Section 8 is not discrimination; since 1 October 2026 'Income or rental payments derived from any government or private assistance, grant, or loan program' is a protected source of income (21 GCA § 48601(e)(2)). GHURA's public-housing policy returns deposits within 30 days and gives 48 hours' entry notice (federal program rules; Guam's Act sets 14 working days and 24 hours for private rentals).
- **Other states (leads, not findings):** Guam's evidence code carries California's old Code of Civil Procedure presumptions (a later rent receipt presumes earlier rent paid; a mailed letter presumed received; a tenant may not deny the landlord's title, 6 GCA §§ 5106-5107). States whose codes descend from the same source (CA, and any with Field-code evidence provisions) may have the same rules; their `rent-receipts` rows could be checked. The shared `utility-allowance-cap-co` lists "water and sewer"; in Guam 'The retail resale of water received by the consumer is not permitted unless approved in writing by GWA.' (28 GAR § 2103(m)); the row's Guam note reads its actual-charge recovery as not a resale but advises GWA's written approval or a tenant account where water is capped.
- **Unsettled reach worth a product note:** a lease with a purchase option whose rent applies to the price is a "sale of an interest in land" under Guam's consumer-credit code (14 GCA § 2105(6)); the library has no Guam lease-option clause, and any future one needs that review.

## §11 Step D screens (rules 40-53), one line each
- **40 Formatting and placement:** see §4. No Guam type-size, bold, capitals, underlining, placement, separate-document or plain-language rule reaches residential lease text.
- **41 Just-cause:** Guam is not a just-cause jurisdiction for written leases; the end of a fixed term ends the tenancy and periodic tenancies end on statutory notice (18 GCA §§ 51104-51106; 21 GCA § 5101). Exceptions are oral leases of a primary residence (18 GCA § 51111) and Article 5 victims (§ 48502). `for-cause-eviction-gu` carries them; shared clauses saying the term's end ends possession are lawful for written leases.
- **42 Required text inside a shared clause:** no Guam statute forces a sentence into a shared fee or deposit clause. Lease particulars are required only for condominium apartments (21 GCA § 45112), recorded leases of a year or more (§ 60314) and ADU rentals (§ 61141(b)(9)), each a Guam clause.
- **43 Cure promises:** `default-by-tenant-gu` follows § 48401(a): five working days to remedy a breach that can be remedied; it doesn't promise a cure for breaches the statute doesn't (a breach that can't afterward be performed needs no cure notice under § 21103(c)). Shared clauses with "any other breach" cure promises were screened; none tagged gives away a no-cure right Guam has.
- **44 Terms the statute turns into landlord duties:** "as agreed" wording in § 48104(c) (time and place of rent), § 48202(b) (good-faith tenant-maintenance agreement) and § 48206(a) (agreed services) was read; `tenant-repair-agreement-gu` and `periodic-services-entry-gu` state who does what so no agreed term becomes an open landlord duty. Utilities in `utilities-responsibility` are allocated expressly.
- **45 Electronic notices:** Guam's UETA (18 GCA Ch. 91) was read whole: it applies only between parties who agreed to deal electronically (§ 91105(b)) and keeps any method another law specifies (§ 91108(b)); e-mail can't replace the Act's or Chapter 21's methods. `notices` and `electronic-notice-ma` (courtesy copies) and `electronic-signatures` are tagged on that basis (class decision 6).
- **46 The lease as the required notice:** no Guam statute lets a lease paragraph serve as a notice the law requires after the fact (nonpayment, noncompliance, termination, deposit retention). The lease is the vehicle only where the statute asks it to be: the absence-notice requirement (§ 48403(a)), the seven-day change-of-terms agreement made when a month-to-month tenancy is created (21 GCA § 9110), rules in force at signing (§ 48205), the garbage subscription duty (10 GCA § 51A1104(a)); each is a Guam clause.
- **47 Penalties for knowingly using a prohibited term:** none in Chapter 48; a prohibited term is unenforceable (§ 48105(b)). Related penalties are Article 6's civil penalty (§ 48604) and discriminatory forms (9 GCA § 70.230) (`edu-no-knowing-use-penalty-gu`).
- **48 Separate documents:** none required for a residential lease (§4). The Act's notices are separate writings given after the event, never lease text.
- **49 Collection costs:** no Guam ban on collection costs or fees; any fee or cost clause is mutual by statute (5 GCA § 32203; class decision 8), and the DTPA's lists of unfair charges (5 GCA § 32201(b)(10)-(11)) are reflected in `fees-and-charges-gu`. `collection-costs-gu` and `attorney-fees-gu` are mutual on their face.
- **50 "The lease controls" wording:** every place the law lets the lease choose was listed (§§ 48201(c), 48202(b), 48206(a), 48304(a)(2), 48401(a) "unless otherwise agreed in writing", 48403(a); 21 GCA § 9110; 18 GCA §§ 51104, 51107; 10 GCA § 51A1104(a); 10 GCA § 122530(e); 11 GCA § 8112(f); 10 GCA § 60109.1(l)) and answered by an option, a tagged clause, or an education row. § 48401(a)'s "unless otherwise agreed" is read narrowly: a longer cure is lawful, a shorter one is not offered (§ 48105).
- **51 Plain-language and consumer-contract statutes:** no plain-language statute reaches leases (GU-M-F28, F29). The DTPA defines "sale and purchase" to exclude 'leases of real property of ten (10) years or less' while counting leased real property as goods (5 GCA § 32103(g), (n)); its reach to residential leases is unsettled and rows treat its listed practices as a cautious floor.
- **52 Exculpation and liability waivers:** void to the extent of 18 GCA § 88102 (class decision 1); unqualified disclaimers untagged; no-disclaimer variants tagged; `appliances-excluded-gu` overrides a variant whose carve-out stopped short.
- **53 A figure that contradicts a shared clause:** deposit return 14 working days (`security-deposit-return` overridden); entry on 24 hours' notice (`landlords-access-mi` tagged; `showing-notice-la`, `scheduled-services-entry-la`, `pest-cooperation-la` untagged); possession-delay five working days (`possession-delay` untagged, `possession-delay-ca` tagged); fixed late, returned-payment and early-termination sums (untagged; Guam clauses written).

## §12 Other Step C screens
- **30 Read beyond the section:** read whole in the main pass: 21 GCA Ch. 48 (Articles 1-6), 18 GCA Chs. 50, 51, 88, 91, 21 GCA Chs. 5, 9, 20, 21, 45 (the parts on leases and apartment owners), 18 GCA § 41404 and its article, 5 GCA Ch. 32 Articles 1-2, 11 GCA Ch. 70 (licensing), 1 GCA §§ 709, 1000; neighbouring sections and definitions were read before every absence row (helpers, §18).
- **31 Enacted twice:** repairs (18 GCA § 51102 repair-and-deduct vs § 48303 — the Act prevails, § 48101); habitability (§ 51101 vs § 48202); deposits (Act only); nonpayment and breach notices (Act vs 21 GCA § 21103; both apply, class decision 7); the statute of frauds (18 GCA § 86106 and 6 GCA § 6103(4); both quoted in `edu-statute-of-frauds-lease-gu`); periodic notice (18 GCA § 51106 and 21 GCA § 5101 for tenancies at will).
- **32 Place or size:** Guam has no municipal or county codes; village mayors' rules were not searched. Size thresholds stated in rows: garbage subscription (four units or fewer, 10 GCA § 51A1104(a); five or more containers, § 33104); housing-discrimination exemptions (owner of not more than three single-family houses; owner-occupied up to four families, 9 GCA § 70.240); Article 6 exemptions (publicly subsidized housing projects, Chamorro Land Trust leases, § 48603(a)); the property-maintenance code for Hotel-zoned property only, from June 3, 2027 (21 GCA § 66801); ADU rentals (§ 61141).
- **36 Topics from the statute, not only surprises:** the statute walk (§14) was mapped to topics; every Act section is cited by a row. No new `topic_key` was needed (integrity check, §8).
- **37 Tenancy type:** fixed term vs periodic (18 GCA §§ 51104-51106; 21 GCA § 9110), tenancy at will (§ 5101; `edu-tenancy-at-will-gu`), oral vs written (§ 51111; `edu-statute-of-frauds-lease-gu`), Article 5 victims, Article 6 source-of-income holders, public housing and Chamorro Land Trust leases, ADUs and condominium apartments; each row with a period or right that differs says which tenancy it covers.
- **38 Don't import another state's structure:** California rows were leads only; no California case law or structure was used; Guam's two notice regimes were kept as Guam has them rather than merged into one state's model.
- **39 Eviction duties:** 21 GCA Ch. 21 was read whole for landlord duties and prohibitions: notice content and service (§§ 21103, 21105), the forfeiture election and treble damages (§ 21115), relief from forfeiture (§ 21119), small claims (7 GCA § 4207), the 10-day stay of execution (Guam R. Civ. P. 62(a)), writs of possession (Rule 70), the business-licence bar on unlicensed plaintiffs (11 GCA § 70131(b)), unlawful ouster (§ 48306), Article 5's bar (§ 48502); federal pre-filing: CARES Act 30-day notice for covered properties (`edu-cares-act-notice` tagged), SCRA (FEDERAL). No eviction court form exists in the Judiciary's sets.

## §13 Independent check (rule 80)
The check used one agent at a time, for at most three rounds (kickoff limit), with the brief in `work/CHECK-BRIEF.md`. Each checker was told to check against the statute and rule text in the corpus, not the rows' notes, because earlier findings (the main pass's, a helper's or an earlier round's) may be wrong; to read the whole section and its neighbours; to run its own battery, with a positive, for every absence claim; to quote the section text behind every ERROR or FIX and give replacement wording whose `old` text occurs exactly once; and to save after every row so a stopped run could resume. Because 462 rows would not fit one agent's context, round 1 ran as eight batches in sequence, one agent at a time, each briefed with the patterns the earlier batches had found.

### Round 1 (all 462 delivered rows: 42 Guam clauses, 351 education rows, 69 shared rows with their Guam segments)
- **Findings:** ERROR 36 (34 rows), FIX 471, NOTE 14; 121 rows OK. Batteries GU-KR1-001 to GU-KR1-238; every failed positive was rerun under a new number.
- **ERRORs (all applied after the main pass re-read the cited text):**
  - *Conditions missing from tenant remedies:* casualty relief without "substantially impaired", lawful continued occupancy and the tenant-caused exclusion (`edu-no-subsidy-proration-rule-gu`, `edu-no-condemned-rent-bar-gu`, `edu-landlord-breach-remedy-gu`, `edu-no-flood-disclosure-gu`); essential services without the willful-or-negligent failure and written notice; the weatherhead remedy without its wind, electrician, invoice and three-month conditions (`edu-utility-service-continuity-gu`); `edu-fees-as-rent-gu`'s bill-as-rent route without § 48402's conditions.
  - *Article 5:* the termination right without 'fear of imminent danger for self or children' (§ 48501(a)) (`edu-dv-deposit-timing-gu`, `edu-no-infirmity-termination-gu`, `edu-statutory-early-termination-gu`); the no-trespass order described as the victim's (it is the landlord's, § 48502(d)) (`edu-unauthorized-occupants-gu`); `tenant-caused-damage-gu` lacked a carve-out for the § 48502(b) damage cap (clause fixed); `joint-liability`'s Guam note said nothing limits co-tenant liability (Article 5 does, § 48501(c)-(d), § 48502(b)).
  - *Law found that rows had called absent:* the furnished-apartment keeper's liability (18 GCA § 41401) (`edu-furnishings-included-gu`); joint-and-several presumptions (18 GCA § 87124) (`edu-joint-liability-gu`); the apartment-keeper's lien sale (18 GCA § 41404) (`edu-storage-space-gu`); the ADU six-month written lease (21 GCA § 61141(b)(9)) (`edu-lease-term-limits-gu`); ADU and short-term-rental insurance rules (21 GCA §§ 61142(b), 61134(b)(4)) (`edu-no-landlord-insurance-mandate-gu`); housing-discrimination retaliation (9 GCA § 70.230(k)) (`edu-confirmed-absences-habitability-gu`); the five garbage-subscription exemption grounds (10 GCA § 51A1104) (`edu-no-recycling-notice-gu`); the lifeguard exceptions for small pools (26 GAR § 4637(d)) (`edu-pool-safety-gu`).
  - *Misstated law:* animal abandonment called a crime (a "violation", 9 GCA §§ 70.50(b), 1.18(f)) (two rows); the guide-dog right without 19 GCA § 2115(b)'s proviso (two rows); deceit without willful intent to induce (18 GCA § 90102) (five disclosure rows); a "general duty" to disclose hazards (`edu-no-chemical-warning-rule-gu`); price gouging limited to qualifying disasters (that limit belongs to the rent freeze) (`edu-no-tpa-notice-gu`); `water-power-availability-gu`'s notes read § 60314 as a recording rule only (it also makes a lease voidable and implies a warranty); a tenant can authorize hunting on land in the tenant's lawful possession (9 GCA § 34.90) (`edu-farmland-hunting-rights-gu`); 18 GCA § 88102 read as barring all negligence waivers; an ATM-licensing section cited as real-estate licensing (`edu-no-senior-housing-work-card-gu`).
- **Many-row patterns fixed:** absence statements without the search bound (about 230 edits giving "No provision in the Guam Code Annotated, the Guam Administrative Rules and Regulations, the court rules or the 38th Legislature's public laws searched for this library …", or "No Guam provision searched for this library …" for side remarks); pointers naming a topic key instead of a row; "it's rent, so it can't be collected at the start" (the first month's share can be, § 48201(a)); § 48603(b) written as an "only if" credit-check rule and § 48603(a)'s exemptions omitted; renewal by accepting rent stated without 18 GCA § 51105's one-month and one-year limits; deposit estimates without the 14-working-day condition; the tenant's defect-report duty without "reason to believe" (§ 48202(a)(3)); the tenant-fault exception applied to every remedy; GWA's 28 GAR § 2110(g) without "Where it is feasible"; the short-term-rental owner fine overstated (18 GCA § 51112); the hotel occupancy tax given as a flat 11% (4% for a registered bed and breakfast); bodies stating as settled what the notes call open; bracketed periods in shared clauses that don't say which kind of day (Guam notes now say to write "calendar days" or "working days", 11 shared rows); P.L. 38-127's June 3, 2027 effective date.
- **Main-pass follow-ups from round 1 NOTEs:** `tenant-caused-damage-gu` (treble damages for waste are discretionary, 21 GCA § 23102); `application-of-payments` (Guam's note now states 18 GCA § 82107's default order); `no-disturbance` (Guam's note now states § 48502(a)); `edu-permitted-occupants-gu` (IPMC date); `edu-joint-liability-gu` (§ 48502(b) cap); notes citations added for §§ 41401, 87124 and 11 GCA § 127116. Five replacement texts were reworded by the main pass for grammar or accuracy before applying (`edu-no-rent-demand-bar-gu`, `edu-no-senior-housing-work-card-gu`, `edu-landlord-lien-gu`, `edu-no-repair-cost-termination-gu`, `edu-farmland-hunting-rights-gu`); one duplicate main-pass edit was dropped in favour of the checker's (`edu-code-editions-gu`).
- **Applied:** 516 edits on 337 rows (`errata/04-check-R1.jsonl`, `errata/05-main-after-R1.jsonl`); integrity clean afterwards.

### Round 2 (337 rows edited since round 1, each with its edits and current text)
- **Format:** to fit the agents' context, each row came as its list of edits (old and new text) plus the current text of every edited field; four batches, one agent at a time. Checkers verified each edit against the section, its splice into the sentence, and every quote's placement.
- **Findings:** ERROR 3, FIX 44, NOTE 3; 291 rows OK. Batteries GU-KR2-001 to GU-KR2-003.
- **ERRORs (applied):** `edu-forfeiture-redemption-gu`'s new opening said no Guam lease ends on default, but assigning, subletting or waste against the lease 'thereby terminates the lease' (21 GCA § 21103(d)); `edu-no-knowing-use-penalty-gu`'s added three-house exemption never covers a discriminatory advertisement (9 GCA § 70.240(c)(2)); `edu-utility-disclosure-attachment-gu`'s reordered sentence made rescission unconditional (21 GCA § 60314(e) needs both a missing statement and unavailable water or power).
- **FIX patterns:** paraphrases that dropped a condition (the § 48307 and § 48304 exceptions, § 48502(d), the 30 working days' start point, 18 GCA § 50108's "reason to believe", 10 GCA § 51A1104's other exemptions, 22 GAR § 1311(e)'s cooking-grill exception, § 48201(e)(1)'s discretionary treble); search-bound splices that left a verbless tail (", and none requiring …"; the main pass then scanned every row and fixed one more, `edu-hoa-compliance-gu`); quotes whose citation came before them or after trailing words; one consistency fix on § 48401(a)'s "unless otherwise agreed in writing" (a longer cure is lawful; a shorter one isn't offered).
- **Main-pass follow-ups:** `edu-foreclosure-tenant-rights-gu` (search bound), `edu-tax-escalation-gu` (5 GCA § 32201(b)(11)'s "as a condition of performance"), `edu-tenant-security-cameras-gu`, `edu-utility-third-party-notice-gu` (28 GAR § 2110(b)(4) conditions), `pet-policy-or` (Guam note: the pet deposit is on top of the one-month cap) and `rental-application-accuracy` (§ 48601(e)).
- **Applied:** 54 edits on 49 rows (`errata/06-check-R2.jsonl`, `errata/07-main-after-R2.jsonl`); integrity clean afterwards.
### Round 3 (last round: 49 rows edited since round 2)
- **Findings:** ERROR 1, FIX 6, NOTE 2; 40 rows OK. Batteries GU-KR3-001 (positive recorded as failed, rerun as GU-KR3-002; 7 hits, no association fine cap).
- **ERROR:** `edu-tenant-security-cameras-gu`'s restructured sentence detached the consent condition from the outside-device eavesdropping limb (9 GCA § 28.70(a)(4)).
- **NOTEs (no change):** "such as" in double quotes is acceptable where the statute is cited in the same sentence; `edu-no-knowing-use-penalty-gu`'s "never covers a discriminatory advertisement" is the cautious reading of 9 GCA § 70.240(c). One borderline point was left as is: `edu-early-termination-gu` says the landlord must cure "within 14 working days" (the § 48301(a) notice wording supports it, though § 48301(a)(1) lets the landlord remedy before the termination date).

### Edited after the last check
Round 3's ERROR and FIXes were applied by the main pass after re-reading each section; no fourth check ran (kickoff limit). Claude Code reads these rows against the statute at sync.

| Row | Last checked | Changed after | What changed |
|---|---|---|---|
| `application-of-payments` | round 3 (2026-10-22) | 2026-10-22 | Guam note: 18 GCA § 82107(3)'s full default order, ratably within each class. |
| `edu-lease-term-limits-gu` | round 3 (2026-10-22) | 2026-10-22 | Month-to-month continuation limited to the ADU's tenant (21 GCA § 61141(b)(9)). |
| `edu-no-conversion-notice-gu` | round 3 (2026-10-22) | 2026-10-22 | Absence narrowed: 21 GCA § 61133 certificate for short-term rental of a dwelling unit; § 61141(b)(6) bars ADU short-term use. |
| `edu-statutory-forms-gu` | round 3 (2026-10-22) | 2026-10-22 | Protection-order forms described correctly (POR Form 1 petition, with Form 2 and a coversheet). |
| `edu-storage-space-gu` | round 3 (2026-10-22) | 2026-10-22 | Lien self-help caution reworded as advice (18 GCA § 41404 has no court-order step). |
| `edu-tenant-security-cameras-gu` | round 3 (2026-10-22) | 2026-10-22 | Restored 'without the consent of the person or persons entitled to privacy therein' to the outside-device limb (9 GCA § 28.70(a)(4)) (round-3 ERROR). |
| `edu-utility-third-party-notice-gu` | round 3 (2026-10-22) | 2026-10-22 | Added 28 GAR § 2110(b)(4)(A) deferred-payment-plan condition. |

## §14 Gap-discovery source 1 — statute walk (rule 29)
- **Read whole, section-open, in the main pass:** 21 GCA Ch. 48 (the Guam Landlord and Tenant Rental Act of 2018, Articles 1-6, including Article 5, the Guam Safe Housing Act, and Article 6, source of income, in force 1 October 2026); 18 GCA Ch. 51 (hiring of real property); 18 GCA Ch. 50 (hiring generally); 21 GCA Ch. 21 (forcible entry and unlawful detainer); 21 GCA Ch. 5 (tenancies at will), Ch. 9 (rights of tenants for years; § 9110 change of terms), Ch. 20 (fixtures); 18 GCA Ch. 88 (unlawful contracts, liquidated damages); 18 GCA Ch. 91 (electronic transactions).
- **Diff** (`statute_walk.py` over every delivered Guam row and the Guam segments of tagged shared rows, rerun on the final delta): 133 sections in those chapters; 21 GCA Ch. 48 35/35 cited, 18 GCA Ch. 51 12/12 cited. Uncited, with reasons:
  - 18 GCA §§ 50101-50102 (definition of hiring; products of the thing hired): definitional; Chapter 48 and the rows' own terms govern.
  - 21 GCA §§ 21107, 21110, 21114, 21118 (parties, arrest, amendment of a forcible-entry complaint, appeals): court procedure with no lease consequence; `edu-eviction-process-gu` points to the chapter.
  - 21 GCA § 5104 (summary proceedings): procedure; the notices it follows are cited.
  - 21 GCA §§ 9102-9103 (a tenant for years or at will may occupy the buildings and take the annual products of the soil; has no other rights than the agreement gives): background property rules a lease of a dwelling doesn't turn on; the Act's rights govern. 21 GCA § 9109 (reversioners' remedies) and §§ 9201-9206 (boundaries, lateral support, trees): neighbour law, not lease terms.
  - 21 GCA §§ 20102-20105 (alluvion, islands): not landlord-tenant.
  - 18 GCA §§ 88105-88108 (restraint of trade and marriage): no lease consequence found.
  - 18 GCA §§ 91101-91102, 91104, 91106, 91109-91120 (UETA definitions, attribution, errors, notarization, retention, evidence, automated transactions, timing, transferable records, government records): the rows rely on §§ 91105, 91107-91108; the rest don't change a lease term (time of sending and receipt, § 91115, matters only where e-notice is allowed, and it isn't for the Act's notices).
- **Act options found by the walk:** §§ 48201(c), 48202(b), 48206(a), 48304(a)(2), 48401(a), 48403(a); 21 GCA § 9110 — each answered in §6.1.

## §15 Gap-discovery source 2 — real-lease comparison (rule 33)
- **Search for a professional Guam private lease:** web searches for a Guam Association of REALTORS residential lease and for property-manager leases found none freely published (an MLS participant agreement and generic multi-state form sites only); an extended search for lease forms under the "Landlord and Tenant Rental Act" returned code copies only. Per rule 33 nothing was bought and Taylor was not asked for one.
- **Lease used:** GHURA's Admissions and Continued Occupancy Policy for public housing (Nov. 2023), https://ghura.org/sites/default/files/acop_nov.2023_-_final_0.pdf (linked from GHURA's landlord FAQ page), fetched in the built-in browser 2026-10-21, 540 pages, SHA-256 fb2e396c9a25bb2c936ee4c222fb37a363d12b542ef30107acf5d68fcfc5055d; Chapter 8 "Leasing and Inspections" (PDF pp. 261-290) and Chapter 13 "Lease Terminations" read, and all 48 "GHURA Policy" choice blocks extracted. Its base text is a national model ACOP for federal public housing (24 CFR Part 966) with GHURA's choices inserted, so it is a weak lead for private leases and is not reproduced.
- **Comparison (each GHURA term against the library's Guam rows):** lease orientation and receipt of the lease, rules and charge schedule (`lease-copy-receipt-hi`, `edu-lease-copy-gu`); rules and charges changed on 30 days' notice (`rules-gu`: 30 working days and § 48205's criteria); deposit refunded within 30 days with interest (Guam private rule 14 working days, `security-deposit-return-gu`; federal-program difference flagged, §10); rejected-payment bank fees at actual cost (`returned-payments-gu`, same approach); damage billed from a posted schedule (`tenant-caused-damage-gu`, actual cost only; class decision 2); move-in and move-out inspections (`move-in-condition-report-gu`); 48 hours' entry notice (Guam floor 24 hours, `landlords-access-mi`); tenant's 30-day notice to vacate (`edu-termination-notice-gu`); criminal-activity, repeated late payment and unauthorised sublet grounds (`criminal-activity-ky`, `default-by-tenant-gu`, `no-sublet-assign`); extended absence notice (`extended-absence-notice-gu`); VAWA (Article 5 rows, FEDERAL VAWA noted). **No gap:** every GHURA term maps to a Guam row or is a federal-program rule.
- **Handbook lead:** a U.S. Navy Region Legal Service Office (Western Pacific) handout on the Guam Safe Housing Act (rev. 23 Apr. 2025) says the victim's notice may be "hand-delivered or emailed"; the statute says the tenant 'notifies the landlord in writing' (§ 48501(a)) and notice to the landlord is received at the place of business (§ 48103(b)(1)). `edu-dv-lease-termination-gu` keeps the statute's words; the handout is not a source.

## §16 Gap-discovery source 3 — landlord-scenario screen (rule 34)
- **Scenarios:** 153 generated by the main pass (`scenarios.tsv`), from advertising and screening through signing, move-in, rent, repairs, entry, the tenancy, sale, ending the tenancy and eviction (advertise 5, screen 12, sign 21, move-in 7, rent 14, repairs 18, entry 7, tenancy 27, sale 9, end 15, evict 18), with Guam specifics (typhoon weatherheads, GPA and GWA accounts, GHURA vouchers, Chamorro Land Trust, H-2B worker housing, military tenants, hotel-zoned property, ADUs).
- **Run:** each scenario's terms were searched in every delivered Guam row and tag segment (`scenario_screen.py`, rerun on the final delta). 151 scenarios hit at least one row on point. The two with no hit are pattern artefacts: "Tenant's check bounces" is answered by `returned-payments-gu` (it says "returned unpaid or otherwise fails") and "Landlord raises rent for month-to-month tenant" by `term-change-notice-gu` and `edu-term-change-notice-gu` (they quote § 9110's own words).
- **Gaps found by the screen and closed earlier in the pass:** garbage subscription (`garbage-subscription-gu`), utility transfer and shut-off notices (C3 rows), firearms posting (`firearm-rules-gu`), temporary rental licences (11 GCA § 70134 in `edu-landlord-registration-gu`).

## §17 Gap-discovery source 4 — outside-title search (rule 35)
- **Corpus and engine:** batteries over the whole GCA (section records), GAR, court rules and public laws (§1.5), widened on 2026-10-22 to the 59 law files first left out.
- **Organic Act:** §1.3.
- **Main-pass tenancy-word map (GU-M-MAP01, 339 GCA sections with a tenancy word):** every section read or assigned to a canvass slice. Outside-title law that reached rows: 5 GCA Ch. 32 (DTPA, price gouging, mutual fees, rent freeze), 5 GCA §§ 32701-32707 (SSN confidentiality), 7 GCA § 4207 (Small Claims), 7 GCA Chs. 32 (confession), 40-40B (protection orders), 9 GCA §§ 70.210-70.270 (housing discrimination), 9 GCA Ch. 48 (breach notification), 10 GCA Chs. 33, 37, 51A (garbage, rodents), 10 GCA § 60109.1 (firearms), 10 GCA § 122530 and 11 GCA Ch. 8 (cannabis), 10 GCA §§ 34404-34406 (service animals), 11 GCA Chs. 70, 71, 76 (licences, receipts, card charges), 14 GCA (UCCC goods leases), 16 GCA §§ 3606, 12104 (towing), 18 GCA Ch. 31 (guaranty), § 41404 (lien), § 47106 (interest), §§ 82215, 86106 (receipts, statute of frauds), 19 GCA § 6106 (spousal joinder), 20 GCA §§ 6104-6105 (bad checks), 21 GCA Chs. 15, 37, 45, 60, 61, 65, 66, 67, 104, 22 GCA Ch. 57, 28 GAR (GWA and GPA), 6 GCA §§ 5106-5107, 6101, 6103 (evidence; after the index-gap fix).
- **Not found (confirmed absent with batteries and controls):** residential smoke and carbon-monoxide alarm duties outside short-term rentals and care homes (GU-TA-007); bed-bug rules (GU-TA-006); tenant EV-charging rights (GU-TA-002, GU-TB-017); a general retaliation statute beyond § 48504 and 9 GCA § 70.230(k) (GU-C1-025); rent control other than the post-disaster freeze; a landlord registry; mandatory lease forms; familial status in 9 GCA § 70.230.

## §18 Topic canvass (rules 27, 36)
- **Method:** seven slices (C1-C6 with 48 topics each, C7 with 45) plus 29 topics the main pass answered itself: all 362 `topic_key`s in `lease-clause-topics.md`. At most two helpers ran at a time, each saving one JSON line per topic and its rows after every topic (`CANVASS-BRIEF`), and each reading the earlier slices' reports for leads. Each helper ran the quote checker on its rows and fixed every failure before reporting.
- **Verdicts by topic (canvass slices):** C1 Present 15 / partly 5 / absent 28; C2 23 / 8 / 15 / Not applicable 2; C3 19 / 10 / 19; C4 15 / 10 / 23; C5 12 / 13 / 23; C6 3 / 9 / 35 / NA 1; C7 14 / 12 / 18 / NA 1. Total 333 canvass topics: Present 101, Present (partly) 67, Confirmed absent 161, Not applicable 4 (cold-weather vacate notice, heating, snow removal, steam radiator covers).
- **Rule 27:** every topic has at least one Guam row keyed to it, including topics answered by a row keyed elsewhere (integrity check, §8).
- **Helper reports** (counts, options, declines, flags, stale references, leads) were saved and are summarised in §6.1, §6.4 and §10.

## §19 Conformance-table entry
GU (2026-10-22), drawn from this log's §§ 4, 6.1, 11, 12 and 14-18. Proposed column (Claude Code sets it at sync):

| Rule | GU | Where |
|---|---|---|
| 37 tenancy type | ✓ | §12 |
| 39 eviction duties | ✓ | §12 |
| 40 formatting | ✓ | §4 |
| 41 just-cause | ✓ | §11 |
| 41b `for-cause-eviction` row | ✓ (`for-cause-eviction-gu`) | §11 |
| 42 required text in shared clause | ✓ | §11 |
| 43 cure promises | ✓ | §11 |
| 44 terms turned into duties | ✓ | §11 |
| 45 electronic notices | ✓ | §11 |
| 46 lease as the notice | ✓ | §11 |
| 47 knowing-use penalties | ✓ (none in Ch. 48) | §11 |
| 48 separate documents | ✓ | §11 |
| 49 collection costs | ✓ | §11 |
| 50 "lease controls" | ✓ | §11 |
| 51 plain language | ✓ | §11 |
| 52 exculpation | ✓ | §2.2, §11 |
| 53 figure vs shared clause | ✓ | §11 |
| 54 optional clauses (general screen) | ✓ | §6.1 |
| 54t tenant-caused damage | ✓ (`tenant-caused-damage-gu`) | §6.1 |
| 35c constitution screen | ✓ (Organic Act, 48 U.S.C. § 1421b) | §1.3 |
| 27 seven topics with no row | ✓ (all 362 topics have GU rows) | §18 |
| 55 three-bucket test | ✓ | §3, §8 |
| 57 one subject per row | ✓ | §8 |
| 79 summaries re-read | ✓ (every row read section-open) | §6.3, §13 |
| 54 e.g. holdover charge | n (`edu-holdover-rate-gu`) | §6.1 |
| 54 e.g. casualty termination | ✓ (`casualty-termination-gu`) | §6.1 |
| 54 e.g. statutory waivers | n (§ 48105; `edu-homestead-waiver-gu`, `edu-notice-to-quit-waiver-gu`, `edu-jury-waiver-gu`) | §6.1 |
| 54 e.g. crime-free clause | ✓ (`criminal-activity-ky` tagged) | §2.1 |
| 54 e.g. eviction-fee clause | n (no notice-service fee; mutual fee clauses only, 5 GCA § 32203) | §6.1 |

Note for the table: GU ran on SOP 1.80 under the usage budget and read every row section-open, so 79 is ✓. Its "n" marks: a holdover charge (a fixed sum fails 18 GCA § 88104 where rental value is easy to fix, and § 48404 already gives rent owed, costs and fees for a willful holdover), statutory waivers (Act rights can't be waived, § 48105; Articles 5 and 6 by their enacting laws) and an eviction-fee clause (no statutory basis; any fee clause is mutual, 5 GCA § 32203).

## Proposed SOP changes
- **Rule 19 (proof of absence):** prove the search scope as well as the download: list every corpus file the battery engine excludes and why, and rerun absence batteries if a law file was excluded. Reason: Guam's loader filed 59 law files (Title 6 Evidence among them) as "other", and one row wrongly said Guam had no rent-receipt presumption until C7's report found the gap.
- **Rule 19 (positives):** run no battery without a positive, even a formatting screen run "to look": Guam's first nineteen formatting batteries ran without positives and had to be rerun.
- **Rule 24 (corpus):** when the kickoff says to run a script shipped inside the corpus, the main pass may reproduce its check instead (hashing every file against the manifests) rather than execute code from downloaded data. Reason: safer, and the check is the same.
- **Rule 33 (real lease):** for a territory or state whose only free professional lease is a housing authority's public-housing policy, record it as a weak lead and compare it term by term anyway. Reason: Guam's GHURA ACOP still surfaced a deposit-timing and entry-notice conflict worth flagging.
- **Rule 77 (stale cross-references):** when a section's own text points to the wrong section ("in the manner prescribed by § 21108"), quote it as printed and say in the row which section the rule actually uses. Reason: Guam had several (§ 5101, § 21105, § 48304(a)), and rows that silently corrected them would misquote the statute.

## Proposed topic questions
- `rent-receipts`: Does the state's evidence code presume earlier rent paid when a receipt for later rent is produced? (Guam: 6 GCA § 5107(10).)
- `statute-of-frauds-lease-term`: Must an assignment or surrender of a lease longer than one year be in writing? (Guam: 6 GCA § 6101.)
- `lease-copy`: Must a licensed real estate broker or property manager give the tenant a copy of the lease at signing? (Guam: 21 GCA § 104116.)
- `notice-delivery-methods`: Does the landlord-tenant act define "days" as working or business days for every period in the act? (Guam: 21 GCA § 48102(f).)

## Sync review (Claude Code, 2026-10-22)
- **Merge:** `merge-delta.py --base ae8678f`: 393 new rows and 69 shared rows tagged GU, 9,610 rows in all. 462 active Guam rows (110 lease clauses, 352 education rows), every one VERIFIED; no NEEDS_REVIEW row to close.
- **Edited after the last check (§13), read against the corpus text:** `application-of-payments` (18 GCA § 82107(1)-(3), ratably within a class, matches); `edu-lease-term-limits-gu` (21 GCA § 61141(b)(9): six-month written agreement, then month to month for the same ADU tenant, matches); `edu-no-conversion-notice-gu` (§ 61133 certificate, § 61141(b)(6) ban on bed-and-breakfast and short-term use, matches); `edu-statutory-forms-gu` (POR Forms 1-5 as the Protection Order rules list them, matches); `edu-storage-space-gu` (18 GCA § 41404: 60 days, public auction after published notice, no court-order step, matches); `edu-tenant-security-cameras-gu` (9 GCA § 28.70(a)(2), (4), (5), (6), matches, including the restored consent phrase); `edu-utility-third-party-notice-gu` (28 GAR § 2110's elderly-or-handicapped conditions (A)-(C), matches). No errors.
- **Core rules spot-checked:** deposit cap, pet deposit, up-front limit and 14-day return (21 GCA § 48201(a)-(c)) against `due-at-signing-gu` and `security-deposit-return-gu`; entry on 24 hours' notice (§ 48206) against `landlords-access-mi`; default and nonpayment notices (§ 48401(a)-(b)), five days' notice to pay or quit (§ 21103(b)) and service (§ 21105, § 48103(b)(2)) against `default-by-tenant-gu`; the oral-lease rule (18 GCA § 51111) against `for-cause-eviction-gu`. No errors. Every-reading rule: `default-by-tenant-gu` counts in working days (the longer reading) and requires any notice used for eviction to meet the unlawful-detainer chapter as well, so it works under either notice regime.
- **Guard fixes:** four lease clauses had the citation inside `lease_clause_basis` ("CONSTRAINED_TERM: 21 GCA § …"); trimmed to the kind, citations kept in notes (`due-at-signing-gu`, `card-payment-charge-gu`, `interest-on-unpaid-amounts-gu`, `deposit-last-month-rent-gu`). `abandoned-property-gu` retitled "Handling of Property Left Behind" so `tenant-death-contact-nh`'s pointer resolves. `pest-cooperation-pr` (PR, GU) now says "as this Lease's entry section allows" instead of naming Puerto Rico's entry title, which Guam doesn't use (uniform shared edit; meaning unchanged in both).
- **Same-topic pairs:** six, each an optional companion rather than a conflict (`garbage-subscription-gu`, `card-payment-charge-gu`, `improvements-ownership-la`, `landlord-notice-address-gu`, `rent-increase-midterm-gu` beside `rent-escalation-la`, `prompt-payment-discount-la` beside `late-fee-gu`).
- **Citations file:** `lease-clause-citations-GU.csv`, 462 rows (246 CITED, 204 CONFIRMED_ABSENT, 12 GENERIC shared clauses tagged with no Guam-specific law).
- **SOP 1.81:** all five proposals adopted (rules 19, 24, 33, 77); GU conformance column added from §19. Four topic questions added. `{{landlord_notice_address}}` already existed (FL, MI); Guam added to M.14.
- **Legal watch:** none; LegiScan doesn't cover Guam (backlog item 34).

## Federal row: HUD assistance-animal enforcement change (Claude Code, 2026-11-12)

Taylor's decision 2026-11-12: the assistance-animal clause stays as written (an animal a tenant needs for a disability, trained or not, is an accommodation, not a pet), and a new federal education row, `edu-assistance-animals-federal-enforcement`, is tagged here and in every jurisdiction but CO. It explains HUD's September 17, 2025 withdrawal of its assistance-animal guidance (91 Fed. Reg. 17291) and FHEO's May 22, 2026 memorandum limiting Fair Housing Act charges to trained animals, and what neither changes: the Act, 24 C.F.R. § 100.204, private suits, Section 504 and ADA complaints, and state law. No clause text changed.

## Federal rows: foreclosure tenants, screening-report notice, voucher leases (Claude Code, 2026-11-12)

Taylor's decision 2026-11-12 (Ohio gaps product item P1): three federal education rows are tagged here and in every jurisdiction, each read from the official federal text: `edu-ptfa-foreclosure-tenants` (Protecting Tenants at Foreclosure Act, 12 U.S.C. § 5220 note), `edu-fcra-adverse-action-notice` (Fair Credit Reporting Act adverse-action notice, 15 U.S.C. § 1681m) and `edu-voucher-tenancy-addendum` (Housing Choice Voucher lease and termination rules, 24 C.F.R. §§ 982.308, 982.310). This state's existing rows on these laws stay; no clause text changed.

## Federal row: disposing of screening reports (Claude Code, 2026-11-20)

Taylor's decision 2026-11-20 (Washington gaps log §7, backlog item 9): one federal education row, `edu-fcra-disposal-rule`, is tagged here and in every jurisdiction, read from the official text (16 C.F.R. part 682 on eCFR; 15 U.S.C. § 1681w on govinfo.gov). It says that anyone who keeps a screening, credit or background report, or a record taken from one, for a business purpose must dispose of it with reasonable measures against unauthorized access (16 C.F.R. § 682.3), with the rule's examples, and that the rule sets no retention period (§ 682.4). This state's existing rows stay; no clause text changed.

## Shared edit: lead-based paint agent's statement (Claude Code, 2026-11-20)

From the West Virginia gaps sync (WV gaps log §6 item 21 and §7; backlog items from the Nevada and Puerto Rico syncs): the shared `lead-based-paint` clause gained a bracketed agent's statement and a sentence requiring each person who makes a statement to sign and date it, the two elements the federal rule requires in every lease of pre-1978 housing (40 C.F.R. § 745.113(b)(5)-(6); HUD's twin rule, 24 C.F.R. § 35.92(b)(5)-(6); both read on eCFR 2026-11-20). Uniform federal edit under rule 62: the same in every jurisdiction, no state term changed; it applies only where an agent acts for the landlord.

## Federal rows: the federal pass (Claude Code, 2026-11-20)

Taylor's decision 2026-11-20 (backlog item 13; scope: private rentals and voucher tenancies, not federally assisted or tax-credit properties): nine federal education rows are tagged here and in every jurisdiction, each read from the official text (eCFR, govinfo.gov, the Federal Register; 109 quotations matched): `edu-scra-eviction-protections` (50 U.S.C. §§ 3951, 3931, 3958; the 2026 rent limit of $10,542.60), `edu-bankruptcy-eviction-federal` (11 U.S.C. § 362(a), (b)(22)-(23), (k), (l), (m)), `edu-fair-housing-coverage-federal` (42 U.S.C. §§ 3602(k), 3603(b), 3604(c), 3607(b)(1), 1982), `edu-fair-housing-harassment-federal` (24 C.F.R. §§ 100.600, 100.7; 42 U.S.C. § 3617), `edu-accessible-design-federal` (42 U.S.C. § 3604(f)(3)(C), (f)(4), (f)(7)), `edu-debt-collectors-federal` (15 U.S.C. § 1692a(5)-(6)), `edu-asbestos-demolition-renovation-federal` (40 C.F.R. §§ 61.141, 61.145), `edu-antenna-rights-federal` (47 C.F.R. § 1.4000) and `edu-voucher-repairs-and-rent` (24 C.F.R. §§ 982.404, 982.451, 982.453, 982.507, 982.510). A tenth, `edu-credit-reporting-furnisher-duties` (15 U.S.C. §§ 1681s-2, 1681i(a)(1); 12 C.F.R. §§ 1022.40-1022.43), was added the same day at Taylor's request. This state's existing rows on the same subjects stay, since they carry state detail; no clause changed.

## Model-law comparison: two new topics (Claude Code, 2026-11-21)

Taylor's decision 2026-11-20: compare the library's topic list with the uniform model laws (the 1972 Uniform Residential Landlord and Tenant Act, the Revised URLTA of 2015, and UCC § 3-311) and answer any topic they raise that the library lacked. Two did: checks marked 'paid in full' (`paid-in-full-payments`) and a general duty of good faith (`good-faith-obligation`). This jurisdiction's rows are `edu-paid-in-full-checks-gu` (VERIFIED; 13 GCA § 1207; 18 GCA §§ 82401-82404) and `edu-no-good-faith-obligation-gu` (VERIFIED; Absence: the Guam Landlord and Tenant Rental Act and the Civil Code's lease chapter; 21 GCA § 48102(i)). Each was researched from official text by an independent agent; every quotation was machine-checked against the saved page and the quotes are in each row's notes. 

## Topic-coverage pass (Claude Code, 2026-11-21)

Taylor's decision 2026-11-21: a per-jurisdiction count found that topics added by later-researched jurisdictions had been back-filled only in the 37 early states, so this jurisdiction had no row for 2 topic keys. Each was answered from official text by an independent research agent; every quotation was machine-checked against the saved page (`~/topic-coverage-2026-11-21/pages/GU/`), and the search record and quotes are in each row's notes. A new guard, `check-topic-coverage.py`, now fails any jurisdiction short of the full topic list.

- `communal-land-lease-approval`: Present. Row `edu-communal-land-lease-approval-gu` (VERIFIED; 21 GCA §§ 75107, 75108(b), (e); 21 GCA §§ 75A107(g), 75A108(e); 21 GCA ch. 75, 2021 Note).
- `lease-registration`: Present. Row `edu-lease-registration-gu` (VERIFIED; 21 GCA §§ 37101-37103, 37105; 21 GCA § 60314(a); 21 GCA §§ 29135(a), 29155).

### Declined option, 2026-11-21 (Taylor's decision)

- `edu-no-subordination-clause` tagged here and in every jurisdiction: the library offers no clause subordinating the lease to a mortgage (rule 54 row); the tenant's foreclosure protection is the federal PTFA (`edu-ptfa-foreclosure-tenants`).

## Post-sync law screen (Claude Code, 2026-11-21)

Prompted by the probes for the territory legal watch (backlog item 34). Since the sync the Compiler's code files are updated through P.L. 38-143 (this log's §1 has 38-133), and the 38th Legislature has enacted through P.L. 38-161. Each public law the corpus lacked (P.L. 38-146 to 38-161) and P.L. 38-138 was downloaded from guamlegislature.gov (saved in `~/territory-watch-build/probe/GU/pl/`) and screened by title and by the Code sections it amends against the sections the GU rows cite:

- **P.L. 38-138** adds 21 GCA § 61531(o): Public Works sets the minimum parking for buildings used only as homeless shelters. The rows rely on § 61531(a) (one off-street space per dwelling unit), which is unchanged.
- **P.L. 38-146** rewrites § 61541(b), (c) and (f) (commercial, industrial and Tumon resort-zone signs) and adds § 61548. The rows (`edu-tenant-display-rights-gu`, `edu-no-political-access-rule-gu`, and `common-area-use`'s GU tag) rely on the residential-zone rules in § 61541(a), which were not amended.
- **P.L. 38-151** adds § 61527 (residential buildings on commercial lots built by the stated dates are lawful conforming uses, with parking and setback nonconformances legalized) and a commercial-mixed zone. No row says such buildings are nonconforming; the one-space-per-unit rule stays the general rule for new building permits.
- **P.L. 38-160** adds §§ 75A122(d) and 75A124(d): financing-driven extensions of Chamorro Land Trust commercial leases. The rows citing § 75A122 concern its other provisions; unchanged.
- **P.L. 38-136** (the FY2027 budget act, already screened at sync) added 10 GCA § 12206(m) and amended §§ 12206.3 and 12206.6; no GU row cites § 12206.
- The other laws (38-147 to 38-150, 38-152 to 38-159, 38-161) concern mental-health petitions, teacher pay, beach warnings, psychologists, a veterans' cemetery fund, government land for sports, juror pay, drones, veterans' benefits and two sets of agency rules: none touches a cited chapter.

Result: no row changes. The nine GU-only rows citing §§ 61531, 61541 and 75A122 carry a dated note.

## Lead-paint applicability (Claude Code, 2026-11-21)

Uniform federal label correction (rule 62): the shared `lead-based-paint` is now CONDITIONAL/REQUIRED (it was REQUIRED), since the federal disclosure applies only to housing built before 1978; no text changed. The app now adds it automatically, locked, when the property was built before 1978 or its year built isn't entered, and leaves it off for 1978 or later (Taylor's decision 2026-11-21).

## Required-label correction (Claude Code, 2026-11-21)

Taylor's decision 2026-11-21: a clause is REQUIRED only when a statute requires it in the lease (SOP rule 56). Rows labeled REQUIRED whose research found no such statute (basis SERVES_LANDLORD or CONSTRAINED_TERM) are now RECOMMENDED; required text that applies only to some properties is CONDITIONAL/REQUIRED. No clause text changed. This jurisdiction's rows:

- `assistance-animal-accommodation` (REQUIRED to RECOMMENDED)
- `services-utilities-provided-ks-oh` (REQUIRED to RECOMMENDED)

## Required and Legal duty labels (Claude Code, 2026-11-22)

Taylor's decision 2026-11-22 (SOP 2.19, rule 56): a clause is REQUIRED only when the law requires the text in the lease itself; LEGAL_DUTY when the law requires the landlord to give the tenant the information but not in the lease (the clause is one way to do it); text required only if the landlord uses a term is CONSTRAINED. Each row below was read against its notes' statutory text; the reason is in the row. No clause text changed.

- `lease-copy-receipt-hi`: CONDITIONAL to LEGAL_DUTY
- `accessory-dwelling-unit-term-gu`: CONDITIONAL/REQUIRED to CONDITIONAL/RECOMMENDED

## Tags for situational clauses (Claude Code, 2026-11-22)

Taylor's decision 2026-11-22: every clause shows a tag. A clause that applies only in some situations now carries the label it has when it applies (SOP rule 56): Recommended where the research found no statute requiring it and it serves the landlord, Optional where it is a term the landlord chooses within the law's limits, Required or Legal duty where its notes' statute was read and requires it. No clause text changed.

- `rent-concession-wi`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `criminal-activity-ky`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `electronic-notice-ma`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `cannabis-restrictions-ak`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `arbitration-agreement`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `ev-charger-installation-hi`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `rent-escalation-la`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `tax-insurance-escalation-la`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `furnishings-included-la`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `prompt-payment-discount-la`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `improvements-ownership-la`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `association-approval-la`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `detector-care-la`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `no-liens-ar`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `owner-occupancy-termination-ar`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `pest-cooperation-pr`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `extended-absence-notice-gu`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `rules-gu`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `tenant-caused-damage-gu`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `casualty-termination-gu`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `abandoned-property-gu`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `early-termination-gu`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `tenant-repair-agreement-gu`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `term-change-notice-gu`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `garbage-subscription-gu`: CONDITIONAL to CONDITIONAL/CONSTRAINED
- `card-payment-charge-gu`: CONDITIONAL to CONDITIONAL/CONSTRAINED
- `collection-costs-gu`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `rent-increase-midterm-gu`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `interest-on-unpaid-amounts-gu`: CONDITIONAL to CONDITIONAL/CONSTRAINED
- `deposit-last-month-rent-gu`: CONDITIONAL to CONDITIONAL/CONSTRAINED
- `carpet-cleaning-gu`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `appliances-excluded-gu`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `designated-repairer-gu`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `utility-shutoff-notice-copy-gu`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `utility-transfer-gu`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `periodic-services-entry-gu`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `attorney-fees-gu`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `condemnation-gu`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `guaranty-gu`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `landlord-self-cure-gu`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `landlord-notice-address-gu`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `sale-termination-gu`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `firearm-rules-gu`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `shoreline-right-of-way-gu`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `water-power-availability-gu`: CONDITIONAL to CONDITIONAL/CONSTRAINED

## Pet rent wording (Claude Code, 2026-11-22)

Taylor's decision 2026-11-22: the 2026-11-22 applicability read found that `pet-policy-or` stated pet rent unconditionally, so a lease with an approved pet but no pet rent would state a pet rent of nothing. The pet rent is now 'if applicable', as most states' pet clauses already say. Uniform edit; no claim or condition changed (SOP rule 78). Pet clauses stay Recommended: a landlord includes one only by choosing it.

## Notes to the landlord moved out of clause text (Claude Code, 2026-11-24)

The bracketed note that opened each clause below was removed from its text, so it no longer prints in the lease; no lease term changed. A note saying when the clause fits is now its "Use when" line in `lease-clause-library/clause-guidance.csv`; a bare "[Optional.]" was dropped (the tag says it). Clauses: `rent-concession-wi`, `cannabis-restrictions-ak`, `furnishings-included-la`.

## Bracketed prompts cleared (Claude Code, 2026-11-27)

Taylor approved. Every bracket in this state's own clause text was handled as in Colorado's pilot: formatting moved to `docs/pdf-formatting.md`, a note to the landlord moved to the clause's "Use when" line, its education or a field's help, and a blank or choice became a `{{variable}}` asked under the clause. No lease term changed. Bracketed prompts cleared 2026-11-27 (25 clauses). "Optional. Use only..." notes became Use when lines (fixed term, month-to-month from the start, garbage exemption for four or fewer units, carpets professionally cleaned, items not maintained, a guarantor, the shoreline, a condominium apartment, a lease of a year or more, an accessory dwelling unit). Existing fields now fill the rules, the casualty notice window, early termination notice and charge, the tenant repair tasks and what the tenant gets in return, the no-charge payment methods, the collection cap, the fee list, the interest rate, excluded appliances, the repair contact, utility transfer (date, services, reimbursement days), scheduled services, the guarantor, the sale notice and the condominium unit number, project name, recording reference and common interest; Guam help replaces other states' rules shown on several of them. New questions under the clause: the tenant's address for notices about belongings left behind, days to list further move-in defects, notice to use the deposit as last month's rent, a posted common-area firearm ban, the condominium use restrictions and encumbrances, the shoreline trail, which unit an ADU lease rents, and water and power availability. The water-and-power statement now prints in one of the three forms 21 GCA § 60314(a) gives for each service (read on col.guamcourts.gov, 21gc060.pdf, COL 7/27/2023), a service that is not available printing its statement, with its heading, after the available ones; its end-of-lease placement (21 GCA § 60314(i)) moved to formatting. No limits: the 30-day sale notice is a drafting floor, and the Title 14 ceiling on a written interest rate was not computed by the research, so it is in the help. No education changes: every legal note was already in the linked row. Nothing held.

Clauses: `rules-gu`, `casualty-termination-gu`, `abandoned-property-gu`, `early-termination-gu`, `tenant-repair-agreement-gu`, `term-change-notice-gu`, `garbage-subscription-gu`, `card-payment-charge-gu`, `collection-costs-gu`, `fees-and-charges-gu`, `interest-on-unpaid-amounts-gu`, `move-in-condition-report-gu`, `deposit-last-month-rent-gu`, `carpet-cleaning-gu`, `appliances-excluded-gu`, `designated-repairer-gu`, `utility-transfer-gu`, `periodic-services-entry-gu`, `guaranty-gu`, `sale-termination-gu`, `firearm-rules-gu`, `condominium-apartment-particulars-gu`, `shoreline-right-of-way-gu`, `water-power-availability-gu`, `accessory-dwelling-unit-term-gu`.

## Bracketed prompts cleared in shared clauses (Claude Code, 2026-11-27)

Taylor approved. Every bracket in the clauses this state shares with others was handled as in Colorado's pilot: formatting moved to `docs/pdf-formatting.md`, a note to the landlord moved to the clause's "Use when" line, its education or a field's help, and a blank or choice became a `{{variable}}` asked under the clause. No lease term changed. Shared clauses (one text tagged in several states): every bracket cleared so the text reads correctly in each tagged state. Blanks became existing variables wherever one meant the same thing (stored rent, payment, utility, parking, contact and guarantor data first), "Optional. Use only if" notes became Use when lines, and a choice became a pick-one whose wording is the bracket's own. Help that is one state's rule went to that state's help only (field_help with a state). Limits: Montana and Mississippi month-to-month (30) and week-to-week (7) floors on the periodic-tenancy notice, written from the statute quotes in the research notes and marked unread (mca.legmt.gov and Lexis not read this session). Every other number the brackets named (14, 30, 7) is a drafting choice, so it is help. Nothing held.

Clauses: `acceptable-payment-methods`, `utilities-paid-by-landlord`, `assigned-parking-space`, `lead-based-paint`, `utility-allowance-cap-co`, `storage-space-ks-oh-ca`, `rent-concession-wi`, `rent-installments-or`, `pet-policy-or`, `electronic-notice-ma`, `tenant-death-contact-nh`, `cannabis-restrictions-ak`, `arbitration-agreement`, `ev-charger-installation-hi`, `lease-copy-receipt-hi`, `rent-escalation-la`, `tax-insurance-escalation-la`, `furnishings-included-la`, `prompt-payment-discount-la`, `improvements-ownership-la`, `association-approval-la`, `no-liens-ar`, `owner-occupancy-termination-ar`, `existing-condition-pr`.

## Smoking policy picked on the property (Claude Code, 2026-11-28)

Taylor, 2026-11-28: the property page asks the smoking policy once (smoke-free, designated areas, or allowed), and each lease gets the matching version. Added `smoking-designated-areas` (Recommended): its smoke-free version word for word except where smoking is allowed, plus 'Smoking in a listed area is still not permitted where the law prohibits it.' The smoke-free version is now the default of the same pick-one group (a choice_group added to it; text unchanged). Research basis: this jurisdiction's smoking-policy and cannabis education rows; none ties a landlord's power to limit smoking to a total ban.

## No Pets clause and pets at signing (Claude Code, 2026-11-29)

Taylor, 2026-11-29: the property page asks "Are pets allowed at this property?" once, like Smoking. No picks the new `no-pets` (Recommended): "Tenant will not keep any animal at the property, and will not let an occupant or guest bring or keep one there, even for a short time, unless Landlord first agrees in writing. This Section does not apply to a service animal or other assistance animal." Before it, nothing in the library restricted pets at a property that allows none. Research basis: this jurisdiction's pet-policy education rows; none bars a no-pets term in a private rental. It is hidden for federally assisted housing for the elderly or handicapped (12 U.S.C. § 1701r-1(a), read 2026-11-29). Yes picks the Pets clause (`pet-policy-or`), whose wording now follows each tenant's "Does this tenant have pets?" answer: with a pet, the approved pets and the pet deposit, fee and rent sentences print as before; with none, those sentences are left out and the clause says no pet is approved at the start of the Lease and a later pet needs Landlord's written approval, with any pet rent, fee or deposit stated in that writing. No other text changed.

## Scheduled rent changes from the Rent card (Claude Code, 2026-11-29)

Taylor's decision 2026-11-29: variable rent, a table of rent changes on the lease's Rent card (base rent only, amounts and dates fixed at signing), Colorado first and then each place once its law is read.

The shared Scheduled Rent Changes clause (`rent-escalation-la`): uniform edit 2026-11-29 (Claude Code): the last sentence's exception now reads 'except as any Section of this Lease that passes on increases in taxes, insurance or utility costs, if used, provides' (was 'any tax and insurance escalation Section'), so a utility or operating-cost pass-through clause the lease also uses (Michigan's rent-cost-adjustment-mi, Georgia's rent-escalation-ga) is not contradicted by 'will not change during the Term in any other way'. Checked against each tagged state: it only names the lawful pass-through clauses a lease may already carry, and changes nothing where none is used.

The shared Scheduled Rent Changes clause (`rent-escalation-la`): uniform edit 2026-11-29 (Claude Code): the exception now reads 'passes on changes in taxes, insurance or utility costs' (was 'increases'), because Illinois' prescribed lessee property-tax form (lessee-property-tax-liability-il, 35 ILCS 200/15-175) adjusts Monthly Rent up or down with the taxes; a pass-through that lowers the rent is covered too. Nothing else changed; checked against each tagged state.

Turned on the Rent card's table of rent changes, which fills `rent-escalation-la`. 21 GCA ch. 48 (§ 48104(a)), 21 GCA § 9110, 18 GCA §§ 51105, 51111 and 5 GCA § 32201 read on col.guamcourts.gov (through P.L. 38-143); the 5% cap in § 51111 doesn't apply to written leases; a Governor's post-disaster rent freeze (§ 32201(c)(21)(B), up to 120 days) is event-driven. A Yes hides rent-increase-midterm-gu.

`edu-rent-escalation-gu` gained a closing pointer to the Rent card's table.

## Shared clause added: `deposit-carryover-renewal` (Claude Code, 2026-12-04)

"Deposit Carried Over From the Earlier Lease", Recommended, tagged in all 56 places: on a lease made with "Renew this lease", the deposits held under the earlier lease carry over to it. A contract term with no statutory text; checked against this place's deposit-at-renewal row in `docs/renewal-research.md` (official text read 2026-12-04). The row's notes list the places whose return clock may start at the old lease's end.


## Re-renting after abandonment clause added (Claude Code, 2026-12-05)

`reletting-after-abandonment-gu`, "Re-Renting After Abandonment", Recommended (rule 54 option), Default & Termination. Taylor's decision 2026-12-05 ("All 53 places now"): Colorado's education advises a re-letting clause and the library had one only in CA, MS and MI. If the tenant abandons the property during the term, the landlord may retake possession as the law allows and makes reasonable efforts to re-rent; the tenant stays liable as the rent comes due, as this place's law allows, with no acceleration, and the last sentence keeps any early-termination right the law gives. Read from official text 2026-12-05 (`~/abandonment-research/`), two independent check rounds (round 2: no serious issue; its minor fixes applied and read at merge, rule 80). The row's notes give each sentence's basis. Hidden on a month-to-month lease (pickerRules.js).

## Shared clause `automatic-renewal-ks`: GU added (Claude Code, 2026-12-07)

Taylor (2026-12-07): offer an automatic renewal clause wherever it's lawful, instead of declining it. Tag-only: GU joined the shared row with its own notes segment; the clause text did not change. Drafted from this place's verified rows and checked against their quoted statutes.
- **Why:** No Guam law regulates automatic-renewal terms in residential leases, 'So a lease may renew itself if it says so clearly' (`edu-automatic-renewal-gu`); the DTPA excludes 'leases of real property of ten (10) years or less' from 'Sale and purchase' (5 GCA § 32103(n)). There is no general just-cause rule for written leases (`for-cause-eviction-gu`; the oral-lease rule 'shall not apply to written leases or rental agreements signed by both parties', 18 GCA § 51111). A month-to-month change of terms needs 'notice in writing at least thirty (30) days before the expiration of the month' (21 GCA § 9110), so the shared rent sentence should never use fewer than 30 days: a limit of 30 for renewal_notice_days. The victim and source-of-income protections stay untouched.
- **Limit:** `renewal_notice_days` at least 30 (clauseFields.js), with its reason.
- **Cited:** 5 GCA § 32103(n); 18 GCA § 51111; 21 GCA § 9110

---

## 2026-12-08: shared clauses, a long sentence split (Claude Code)

- `tenant-maintenance`, `addendum-precedence`, `fire-safety-grilling`: one sentence over 50 words split in two for Connecticut's plain-language law (Conn. Gen. Stat. § 42-152); the same words and conditions, so nothing changes for this state (uniform shared edit, SOP rule 78).

---

## 2026-12-08: paragraphs and lists (Claude Code; Taylor: "Do all of it")

- Long text laid out for reading: 240 education rows and 34 lease clauses tagged here now break into paragraphs, and a numbered list inside one sentence prints one item per line. Only line breaks (and a "- " list marker in education) were added: each row's words are identical to before once spacing is ignored, checked row by row (uniform shared edit, SOP rule 78). Clauses the law formats or prints separately (`clauseFormatting.js`) were left as they were.

---

## 2026-12-17: first and last month (Claude Code; Taylor's design)

- Last month's rent may not be collected at the start of a tenancy here (this place's VERIFIED rows), so the app doesn't ask and no clause is tagged.
- New shared clause `partial-first-month`, "Rent for a Partial First Month", CONDITIONAL/RECOMMENDED: states how the days before the first full month are charged (prorated, full or free). A contract term with no statutory text.
