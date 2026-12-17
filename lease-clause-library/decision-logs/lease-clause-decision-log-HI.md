# Lease clause decision log — Hawaii (HI, state #47)
- **Pass:** staged 2026-10-17 18:45 (kickoff); run 2026-10-18 in one chat (Hawaii's only Desktop chat, rule 8; no earlier output files existed in this chat, so none were deleted). SOP v1.74. Files Taylor uploaded: `KICKOFF-PROMPT.md`, `corpus-HI-20261017.zip` and its `.sha256`, `log-format-example.md`, `lease-clause-topics.md`, `lease-clause-sop.md`, `lease-clauses.csv`. The container restarted three times during the pass; every working file survived on disk and the work resumed from saved files.
- **Settings:** Opus, high effort. Research mode was **not** turned on: I can't toggle it, and none of the three rule 9 triggers needed it. Proof of absence and the cross-chapter gap search were done by 361 logged batteries over the full hash-verified corpus. The statute language that looked ambiguous or conflicting (HRS § 521-68(c) against its own bold warning; HRS § 515-3 "ancestry" against § 515-2's "national origin"; the § 515-4 exemptions against § 515-16(7)) was settled on the cautious reading in §6.3 and flagged in §7. Research mode would be the tool if Taylor wants those three questions run against case law.
- **Deliverables:** `lease-clauses-HI-delta.csv` (389 rows: 335 new, 54 changed; all 17 columns; the master's header; CRLF) and this log. Claude Code does the sync.
- **Usage budget (kickoff):** big files were read by script, never into the chat. Topic canvass: seven slices, never more than two agents at once, each saving after every topic. Independent check: at most three rounds, one agent at a time, each later round re-checking only rows edited since the previous round (§13).

## §0 Completion table
| Step | Status | Where |
|---|---|---|
| Step A: files, counts, source registry (rules 23-25) | Done | §1.1, §5 |
| Currency and dated versions (rule 16) | Done | §1.2 |
| Tag-first screen and single-state triage (rules 26-28) | Done | §2 |
| Topic canvass, every topic answered (rules 27, 36) | Done | §18 |
| Gap-discovery source 1 — statute walk | Done | §14 |
| Gap-discovery source 2 — real-lease comparison | Done | §15 |
| Gap-discovery source 3 — landlord-scenario screen | Done | §16 |
| Gap-discovery source 4 — outside-title search | Done | §17 |
| Step D screens (rules 40-53) | Done | §4, §11 |
| Optional clauses (rule 54) | Done | §6.1 |
| Classification and drafting (rules 55-64) | Done | §3, §8 |
| Independent check (rule 80) | Done | §13 |
| Integrity checks on the delta | Done | §8 |
| Handoff (rules 70-75) | Done | this log; the delta |

## §1 Sources, currency and corpus (rules 16, 19, 24)
### §1.1 Channel
- **Step A (rule 23):** the attached `lease-clauses.csv` (SHA-256 cc6f160237a27c0a29f0313d9b0190370ded1706a459fb7ec73938a4c66789cc, 17,524,131 bytes, CRLF row ends, no BOM, 17 columns) has 6,952 rows, 6,843 active (1,144 lease clauses, 5,699 education rows); all 46 per-state counts match the kickoff; 0 duplicate ids (script `stepa.py`). Rows already carrying HI: `late-fee-limit-hi`, `nsf-fee-limit-hi`, `security-deposit-return-ny-hi` (NY;HI), `landlords-access-hi-ky-ri-dc` (HI;KY;RI;DC), all inactive and UNVERIFIED (§5).
- **Corpus:** Claude Code's zip (SHA-256 20f354309406338cd755658a50adc8884ebd3d3d44aa98c83dbb4b04be7ed498, matching its `.sha256`): 25,647 manifest lines, all status 200, 25,647 files, 0 missing, 0 hash or size mismatches, 0 files outside the manifest (my own script). Completeness against the site's own listings: 14 volumes; 1,114 chapter folders, every chapter listing saved; 24,505 section pages, every one saved. Every saved page is exactly 361 bytes longer than the listing's size: the server injected a Cloudflare beacon script and a newline when the crawler fetched it. Three image-only "_files" folders were not crawled. 24,481 of 24,505 section files are dated January 2026 (the compile); the 24 later ones are outside chs. 521, 666 and 515.
- **First request with my own tools:** the shell's request to data.capitol.hawaii.gov was refused at the proxy ("CONNECT tunnel failed, response 403"); WebFetch reached HRS § 521-44 but returns only a model summary (a lead, rule 12). So the corpus is the channel, with the built-in browser for the live match and for sources outside the zip (Taylor's answer in §6.2).
- **Live match:** in the built-in browser (in-page fetch, cache no-store, SHA-256 by crypto.subtle), the chapter listings for chs. 521 and 666 and HRS §§ 521-8, 521-21, 521-35, 521-44, 521-53, 521-68, 521-71, 666-1 and 515-3 were byte-identical to the corpus files once the injected beacon was removed (11 of 11). The browser receives no beacon.
- **Index loaded:** CODE 24,081 section pages; CONST 173 (the Hawaii Constitution from the HRS site, all 18 articles); RULE 435 (court-rule PDF pages: HRCP, DCRCP, HRAP and the 2024 and 2026 District Court form orders); HANDBOOK 34 (DCCA Landlord-Tenant Handbook 2024, a lead); HHCA 45; USCON 69; VOL1DOC 137; WEBPAGE 3; total 24,977. Section numbers come from file names (each underscore group read as digits, so 14_5_5 is 14.55; three-part names such as 431:10A-102; U+2011 hyphens normalized).
- **Sources outside the zip, read in the built-in browser:** the 2026 Acts report and all 266 acts' final drafts (§1.2); the Hawai‘i Association of REALTORS® Rental Agreement (Wayback copy, §15); the Rules of the District Courts (rdch.htm, SHA-256 309bb3d2090535607349419f3124ca98b54b522a4e8bb805071ad228da1cbd33; Rule 4 saved) and the Rules of the Supreme Court (rsch.htm, SHA-256 3e3755df480b9578e52397fec21cba2f820f52a1f8db2750a6b87aacaaa5cc2e, searched in-page); the 32nd Proclamation Relating to Wildfires (excerpt saved) and the Office of Consumer Protection's February 10, 2025 FAQ (a lead). 2025 Haw. Sess. Laws Act 278 and 2017 Haw. Sess. Laws Act 179 are saved under `src/sla`.

### §1.2 Currency and dated versions (rule 16)
- **Currency statement:** data.capitol.hawaii.gov/hrscurrent prints none. The section files are dated January 2026, and history lines show 2025 acts compiled (e.g. HRS § 521-68 "am L 2025, c 278, §2"). The code is treated as current through the 2025 regular session.
- **2026 session (two passes):** the Acts report lists 266 acts (1-266, no gaps; no veto overrides; one bill became law without signature). First pass: every act's final-draft HTML scanned in full text for chs. 521, 666, 515 and related patterns; no act cites a section of chs. 521, 666, 515 or 368F, or HRS § 586-1 (`src/sla2026/README.md`). Second pass, after the canvass: every act's "Section N, Hawaii Revised Statutes, is amended/repealed" sentence was extracted by script (466 section amendments) and intersected with every section the delta cites (`src/sla2026/second-scan-20261018.md`). Five acts change text a row relies on; each was read in-page and the rows updated: 2026 Haw. Sess. Laws Act 121 (HRS §§ 206E-281, 206E-283, 206E-284: the HCDA leasehold condominium rental ban now applies "unless otherwise exempted by rule"; `edu-condo-association-tenants-hi`, `edu-single-family-zone-rentals-hi`), Act 93 (HRS § 269-16.1 relettered; `edu-no-energy-data-release-hi`), Act 78 (HRS § 132-6; quoted words unchanged; `edu-fire-code-hi`), Act 111 (HRS § 604-10.5, July 1, 2026 to June 30, 2028; quoted sentence unchanged) and Act 151 (HRS § 711-1100, a new definition; quoted definitions unchanged). Act 56 lengthened the civil rights complaint deadline in HRS § 368-11(c) from one hundred eighty days to one year; no row states that deadline. Acts 7 and 163 (HRS §§ 586-4, 586-5.5, 586-10) and Act 215 (HRS § 201H-36) are noted where rows mention those sections. The two 2026 special-session folders on the site are empty.
- **Dated versions:** HRS § 521-68 prints two versions. The current one (effective February 5, 2026) gives 10 calendar days' notice for nonpayment, a copy to a state-funded mediation center, prescribed contents and a bold warning, and a 20-day filing wait if mediation is scheduled. 2025 Haw. Sess. Laws Act 278, § 7 repeals the Act on February 4, 2028 and reenacts § 521-68 in its earlier form, but 'the amendments made to section 521-68(a)' survive, so the 10-calendar-day notice outlasts the mediation regime. Every nonpayment row states both regimes and both dates. HRS § 521-84 (wildfire mediation) likely lapsed about February 4, 2026 (the OCP FAQ's reading that the 20th Wildfires Proclamation ended the eviction restrictions), though the compilation still prints it (§10). HRS § 521-21(f)'s 8% late-charge cap applies to agreements entered or renewed on or after November 1, 2017 (2017 Haw. Sess. Laws Act 179, § 3); rows tell landlords to treat it as reaching every tenancy. The 32nd Proclamation Relating to Wildfires (August 24, 2026) freezes residential rents on Maui under HRS § 127A-30(a)(1) through October 23, 2026 unless extended; it does not invoke the termination limits of § 127A-30(a)(2). Other sunsets carried in rows: HRS § 46-19.8 (repealed June 30, 2027) and HRS § 514D-5 loans (end June 30, 2027).
- **The kickoff's lead 5 corrected:** the nonpayment notice is now 10 calendar days, not five business days (the five-business-day text is the pre-February 5, 2026 version; the REALTORS form still prints it, §15).

### §1.3 Constitution, court rules and administrative rules (rules 21, 35, 39)
- **Constitution:** loaded into the same index before the first battery (label CONST, 173 units, all 18 articles), proved by its own control (HI-K-CONSTCTRL-01, 'legislature': 73 constitutional hits). Screen in §17.
- **Court rules read for rows:** Haw. Dist. Ct. R. Civ. P. 8(b), 12(a), 13(a) (reserved), 38 and 62(a), (b), (d), (i); Haw. R. Civ. P. 38 and the limited-appearance withdrawal notice; Haw. R. App. P. pages; the Hawaii Supreme Court's orders of January 20, 2026 (the Act 278 nonpayment complaint and Ten Calendar Day Notice forms, effective January 26, 2026 to February 4, 2028) and February 4, 2026 (temporary Form 1DC08), and the 2024 order; District Court forms DC08, DC16, DC50, DC54; Rules of the District Courts, Rule 4 (read in the browser; cited "Haw. Dist. Ct. R. 4"). Court forms were read for statements of law only (rule 39). Two-column PDF pages were paraphrased, not quoted.
- **Administrative rules:** no HAR chapter was read. Rows that touch DOH (lead, asbestos, pools, catchment), the State Fire Code, PUC rules, Real Estate Commission rules and agriculture or pest-control rules say so and stop at the statute (§7).

### §1.4 Agents and usage
- **Triage of single-state clauses:** two helpers (TA 251, TB 251 clauses), run together, briefed with `HI-BRIEF` (the Hawaii law map, checked against the sections before sending) and `TRIAGE-BRIEF`, each saving one verdict line per clause.
- **Topic canvass:** seven slices (C1-C7: C1 55, C2 53, C3 65, C4 63, C5 39, C6 41, C7 40 topics), never more than two agents at once (C1 with C2; C3 after C1; C4 with C5; C6 after C5; C7 after C4), each saving one JSON line per topic, briefed with `HI-BRIEF`, `MAIN-PASS-ROWS` (so no duplicate was drafted) and `CANVASS-BRIEF` with slice notes added as findings came in (the plain-language find, the real-lease lead, the scenario-screen leads and the cross-slice pointers).
- **Independent check:** one agent at a time (§13).
- **Main pass:** Step A, the tag-first screen of the 92 shared and blank-states clauses, the 23 main-pass rows and four later ones (`pet-policy-hi`, `holdover-hi` after the check, and `edu-no-snow-removal-hi`, `edu-lease-option-disclosure-hi`), the dormant rows, the formatting batteries, the real-lease comparison, the scenario screen, the statute walk, the 2026 acts passes, the court-rule reads, the assembly and every integrity check.

### §1.5 Batteries (rule 19)
361 battery runs, each logged before any hit was read, over the index labelled "CODE 24081 ; CONST 173 ; HANDBOOK 34 ; HHCA 45 ; RULE 435 ; USCON 69 ; VOL1DOC 137 ; WEBPAGE 3 ; total 24977" (a few runs scoped to the constitution or to code and rules).
- **Controls:** every run carries a nonsense control ("zqxjvwplk", 0 hits in every run) and a 'legislature' control generated in the same call (whole index 1,811; scoped runs 80 or 1,642; never 0): 356 runs 1,811, 3 runs 80, 2 runs 1,642.
- **Positives:** every pattern was tested against a real saved passage (refused if the snippet is not in the section named) or a synthetic sentence (pattern limb only). 29 runs failed a positive or a reject; each was rerun under a new number, and rows cite a failed run only as "recorded as failed, rerun as" (checked by script, §8). Heading-only matches are listed separately in each record.
- **Engine test:** HI-T0-ENGINE found the phrase "key fobs, parking cards", read verbatim in HRS § 521-44(a), in that section and the handbook page that quotes it: the index covers section bodies, not only headings (rule 11).

## §2 Tag-first results (rules 26-28)
- **Scope:** all 1,144 active lease clauses: the 92 shared or blank-states clauses were read one by one in the main pass; the 1,052 single-state clauses were triaged (§2.3).
- **Result:** Hawaii is tagged on 50 existing rows: 49 shared clauses and `edu-cares-act-notice` (`holdover-ca` and `pet-policy-or`, tagged in the main pass, were untagged after the independent check, §6.3). Each tag note opens "HI: Tagged as written (tag-first screen, rules 26-28, HI log §2.1)", gives the Hawaii basis with the sections quoted, and ends with the section-open line.

### §2.1 Tagged HI as written (50)
`acceptable-payment-methods`, `addendum-precedence`, `appliances-included`, `application-of-payments`, `assigned-parking-space`, `assistance-animal-accommodation`, `common-area-use`, `early-termination-ks`, `edu-cares-act-notice`, `electronic-signatures`, `entire-agreement`, `fire-safety-grilling`, `governing-law`, `guest-policy`, `guest-policy-day-limit`, `hoa-compliance`, `inspection-rights`, `joint-liability`, `keys`, `landlord-maintenance-nd`, `landscaping-irrigation`, `late-fee`, `lead-based-paint`, `no-alterations`, `no-disturbance`, `no-sublet-assign`, `notices`, `parking-ks-oh-ca`, `permitted-occupants`, `pet-insurance-requirement`, `possession-delay-ca`, `prohibited-acts-renter-wy`, `rent-concession-wi`, `rent-installments-or`, `rent-payment`, `rental-application-accuracy`, `residential-use-only`, `rules-ia`, `services-utilities-provided-ks-oh`, `severability`, `storage-space-ks-oh-ca`, `surrender-end-of-term-ks-ne`, `tenant-forward-proceedings-ca`, `tenant-maintenance`, `tenants-property-insurance-ks-oh-ca`, `utilities-paid-by-landlord`, `utilities-responsibility-ky`, `utility-allowance-cap-co`, `utility-payment-evidence`, `utility-service-continuity`
- **Fee screens (kickoff):** Hawaii has a closed list of money a landlord may take at the start (first month's rent and the security deposit, HRS § 521-44(b)), a closed list of deposit uses (HRS § 521-44(a)) and a domestic-violence lock-change rule (HRS § 521-81). `keys` passes both: unreturned keys, fobs and cards are a listed deposit use, a later re-key charge is not money taken at the start, and the DV rule's tenant-expense lock change is the charge § 521-81(b) itself allows. `hoa-compliance` passes: passing through an association fine incurred later for the tenant's own violation is not money taken at the start; association fees or deposits charged at the start are not offered (§6.3).
- **`edu-cares-act-notice`:** reads correctly in Hawaii (the federal 30 days is longer than the 10-calendar-day state notice, and Hawaii's 45-day month-to-month notice is already longer); tagged.

### §2.2 Clauses read in the main pass and not tagged, with reasons
- **Class decision (rule 52): "Landlord is not liable" disclaimers and indemnities.** A rental agreement may not exempt or limit the landlord's liability for its own or its agents' acts or require the tenant to indemnify for them (HRS § 521-33). Clauses with such sentences were not tagged; `pet-policy-or`, whose indemnity excludes only the landlord's negligence or willful misconduct, was tagged in the main pass and untagged after round 2 of the independent check (`pet-policy-hi` instead, §6.3).
- **Class decision (rule 49): attorney's fees.** Only the two § 521-35 terms are allowed (25% of unpaid rent after outside referral; prevailing party otherwise); `default-by-tenant-hi` carries exactly those.
- **Overridden by a Hawaii row** (12 overrides; the "Overrides `x`" notes generate `supersedes`, §8): see §3.1.
- `possession-delay` is not tagged: its 30-day wait and "through no fault of Landlord" condition cut down the § 521-61 right, which may not be waived (HRS § 521-31(a)).
- `surrender-end-of-term` is not tagged: its "disposed of at Tenant's cost" does not track § 521-56's sale, storage or donation steps.
- `landlord-maintenance` is not tagged: its written-notice requirement could be read to cut off oral notice under § 521-64(c), and it states no Hawaii deadline.
- `utilities-responsibility` is not tagged: it would shift all water to the tenant in a multi-unit building.
- `early-termination` is not tagged (its fixed-Term figures without the periodic-tenancy carve-out, rule 37).
- `maintenance-allocation-ks` (separate-writing version) is not tagged.
- **Siblings of a clause Hawaii tags or overrides (rule 6, one curated answer per topic):** `landlords-access-mi` (24-hour notice and "obtain Tenant's permission"; Hawaii's two-day notice and closed list are in `landlords-access-hi`, HRS § 521-53); `default-by-tenant-co` and `default-by-tenant-ks-ne` (a cure "for any other obligation" and no § 521-69/§ 521-72 tracks; `default-by-tenant-hi`, HRS §§ 521-68, 521-69, 521-72); `surrender-end-of-term-mn-nd` and `surrender-end-of-term-nh` (Hawaii uses `surrender-end-of-term-ks-ne`, which points to the § 521-56 property steps); `tenant-caused-damage-nm` (`tenant-caused-damage-hi`); `electronic-notice-ma` (no § 489E-5(b) separate-agreement sentence for a paper lease; `electronic-notice-hi`); `tenant-death-contact-nh` (Hawaii's designation right is `tenant-death-designation-hi`, HRS § 521-85); `parking-vehicle-rules-id` (`parking-vehicle-rules-hi`); `late-fee-ky` and `late-fee-ne` (Hawaii tags `late-fee`, the curated base clause, capped at 8% by HRS § 521-21(f)); `rent-increase-midterm-ky` (`rent-increase-midterm-hi`); `returned-payments-ky` (no $30 dishonored-check limit, HRS § 490:3-506.5; `returned-payments-hi`); `acceptable-payment-methods-nj` (rests on New Jersey's non-electronic method rule; Hawaii tags `acceptable-payment-methods`); `tenant-maintenance-nv` (Hawaii tags `tenant-maintenance`, checked against HRS § 521-51); `rules-wi` (Hawaii tags `rules-ia`).
- **EV clauses** `ev-charging-end-of-tenancy-co`, `ev-charging-shared-area-co`: not tagged; they rest on a tenant installation right, and Hawaii's HRS § 196-7.5 protects owners only (§6.3).
- **`snow-removal`:** not tagged (no snow at ordinary Hawaii rentals; `edu-no-snow-removal-hi`).
- **Untagged after the independent check (§6.3):** `pet-policy-or` (indemnity carve-out narrower than HRS § 521-33; `pet-policy-hi` overrides `pet-policy`) and `holdover-ca` (open acceptance option against HRS § 666-5; `holdover-hi` overrides `holdover`). `pet-policy` itself is not used (no carve-out at all, and a pet-removal entry right outside HRS § 521-53(c)); `holdover` is not used (damages "in the maximum amount permitted by applicable law" and the same open acceptance option).

### §2.3 Single-state clauses (rule 26 triage)
- 1,052 single-state clauses. 550 name another state or its statute in title or body: not taggable as written.
- 502 read in full by the two helpers: NEEDS_HI_VERSION 243, RESTS_ON_OWN_STATE 185, CONFLICT 69, NEEDS_MAIN_PASS 5, TAGGABLE 0. The NEEDS_HI_VERSION and CONFLICT verdicts went to the canvass slices as leads by topic. The five NEEDS_MAIN_PASS were decided: `association-approval-fl` (not offered: association fees or deposits at the start are barred by HRS § 521-44(b)); `ev-charging-requirements-co` (not tagged; Hawaii's optional `ev-charger-installation-hi` instead); `government-fee-reimbursement-ky` (not tagged; `edu-no-government-fee-rule-hi`: recovery only through notice-governed rent increases); `rent-concession-ma` (not tagged; `rent-concession-wi` is tagged and `edu-no-rent-concession-rule-hi` tells landlords to state the full rent); `yard-maintenance-entry-or` (not tagged; yard entry follows HRS § 521-53, and `scheduled-grounds-service-hi` offers scheduled service on notice).

## §3 New rows (rule_type, basis, citation)
### §3.1 HI lease clauses (37 new)
`lease_clause_basis`: SERVES_LANDLORD 27, CONSTRAINED_TERM 6, REQUIRED_DISCLOSURE 4 (each required disclosure written "REQUIRED_DISCLOSURE: <cite>"). Overrides (`supersedes` generated from each "Overrides `x`" note, rule 22): 12.
| Row | rule_type | basis | topic_key | supersedes | key citations (HRS) |
|---|---|---|---|---|---|
| `landlords-access-hi` | RECOMMENDED | SERVES_LANDLORD | landlord-entry | `landlords-access` | § 521-53(a), § 521-53(b), § 521-53(c), § 521-70(b) |
| `default-by-tenant-hi` | RECOMMENDED | SERVES_LANDLORD | default-by-tenant | `default-by-tenant` | § 521-68(a), § 521-68(b), § 521-69(a), § 521-69(a)(1) |
| `due-at-signing-hi` | CONSTRAINED | CONSTRAINED_TERM | due-at-signing | `due-at-signing` | § 521-44(b), § 521-44(b)(1), § 521-46 |
| `security-deposit-use-hi` | CONSTRAINED | CONSTRAINED_TERM | security-deposit-use | `security-deposit-use` | § 521-44(a), § 521-44(b), § 521-44(b)(2), § 521-8 |
| `security-deposit-return-hi` | RECOMMENDED | SERVES_LANDLORD | security-deposit-return | `security-deposit-return` | § 521-44(c), § 521-44(d), § 521-44(g) |
| `existing-condition-hi` | RECOMMENDED | SERVES_LANDLORD | existing-condition | `existing-condition` | § 521-42(a), § 521-41, § 521-42 |
| `extended-absence-notice-hi` | CONDITIONAL | SERVES_LANDLORD | extended-absence-notice | `extended-absence-notice-ks` | § 521-54, § 521-70(a), § 521-70(b), § 521-70(c) |
| `parking-vehicle-rules-hi` | RECOMMENDED | SERVES_LANDLORD | parking-vehicle-rules | `parking-vehicle-rules` | § 521-44(b), § 521-44(a)(1), § 521-52(a) |
| `tenant-death-designation-hi` | CONDITIONAL | SERVES_LANDLORD | tenant-death |  | § 521-85(a), § 521-85(b), § 521-85(e), § 521-85(d) |
| `electronic-notice-hi` | CONDITIONAL | SERVES_LANDLORD | notice-delivery-methods |  | § 489E-5(b), § 489E-5(c), § 489E-3(b)(3), § 489E-8(a) |
| `smoking-policy-hi` | RECOMMENDED | SERVES_LANDLORD | smoking-policy | `smoking-policy` | § 521-39, § 328J-1, § 329-125.5(a) |
| `returned-payments-hi` | CONSTRAINED | CONSTRAINED_TERM | returned-payments | `returned-payments` | § 490:3-506.5, § 490:3-506(a), § 521-44(e), § 521-44(b) |
| `holdover-rate-hi` | CONDITIONAL | CONSTRAINED_TERM | holdover-rate |  | § 521-71(e), § 666-14, § 666-5 |
| `tenant-repair-agreement-hi` | CONDITIONAL | SERVES_LANDLORD | tenant-repair-agreement |  | § 521-42(b), § 521-42(a)(5) |
| `nonresident-owner-agent-hi` | CONDITIONAL | REQUIRED_DISCLOSURE: HRS § 521-43(f) | nonresident-owner-agent |  | § 521-43(f), § 521-67 |
| `owner-manager-disclosure-hi` | REQUIRED | REQUIRED_DISCLOSURE: HRS § 521-43(a) | owner-identity-disclosure |  | § 521-43(a), § 521-43(b), § 521-43(g) |
| `excise-tax-number-disclosure-hi` | REQUIRED | REQUIRED_DISCLOSURE: HRS § 521-43(h) | rent-tax |  | § 521-43(h) |
| `abandoned-property-hi` | RECOMMENDED | SERVES_LANDLORD | abandoned-property |  | § 521-56(a), § 521-56(b), § 521-56(c), § 521-85 |
| `tenant-caused-damage-hi` | CONDITIONAL | SERVES_LANDLORD | tenant-caused-damage |  | § 521-65, § 521-63(a), § 521-64(f), § 521-74(b)(4) |
| `casualty-termination-hi` | CONDITIONAL | SERVES_LANDLORD | casualty-termination |  | § 521-65(1), § 521-65, § 521-66, § 521-63(c) |
| `criminal-activity-hi` | CONDITIONAL | SERVES_LANDLORD | criminal-activity |  | § 521-52(a), § 521-72, § 521-72(a), § 521-72(b) |
| `rent-increase-midterm-hi` | CONDITIONAL | SERVES_LANDLORD | rent-escalation |  | § 521-21(d), § 521-21(e), § 521-21(a), § 521-74(a) |
| `pet-policy-hi` | RECOMMENDED | SERVES_LANDLORD | pet-policy | `pet-policy` | § 521-33, § 521-21(a), § 521-44(b), § 521-53(c) |
| `holdover-hi` | RECOMMENDED | SERVES_LANDLORD | holdover | `holdover` | § 666-5, § 521-71(e), § 666-14 |
| `unpaid-amounts-interest-hi` | CONDITIONAL | SERVES_LANDLORD | unpaid-damages-interest |  | § 478-2, § 478-4(c), § 478-4(a), § 521-21(f) |
| `tenant-duties-hi` | RECOMMENDED | SERVES_LANDLORD | tenant-statutory-duties |  | § 521-51(1), § 521-51(2), § 521-51(3), § 521-51(4) |
| `ev-charger-installation-hi` | CONDITIONAL | SERVES_LANDLORD | ev-charging-requirements |  | § 196-7.5(c), § 196-7.5(c)(3), § 196-7.5(d), § 521-44(a) |
| `scheduled-grounds-service-hi` | CONDITIONAL | SERVES_LANDLORD | periodic-services-entry |  | § 521-53(a), § 521-53(b), § 521-8, § 521-53 |
| `appliances-excluded-hi` | CONDITIONAL | SERVES_LANDLORD | appliances-excluded |  | § 521-42(a)(4), § 521-64(c), § 521-42(a), § 521-51(7) |
| `disability-modification-restoration-hi` | CONDITIONAL | SERVES_LANDLORD | disability-accommodation |  | § 515-3(a)(8), § 515-2, § 515-3(a)(9), § 515-4(a) |
| `onsite-renewable-power-disclosure-hi` | CONDITIONAL | REQUIRED_DISCLOSURE: HRS § 269-1 | utility-submetering-disclosure |  | § 269-1, § 514B-42, § 163D-15.5, § 206E-6 |
| `firearms-restriction-hi` | CONDITIONAL | SERVES_LANDLORD | firearms |  | § 134-9.5(c), § 134-9.5(a), § 134-9.5(b) |
| `owner-occupancy-termination-hi` | CONDITIONAL | SERVES_LANDLORD | owner-move-in-reservation |  | § 127A-30(a)(2), § 521-71(a), § 521-44(c), § 521-74(b)(2) |
| `periodic-tenancy-notice-hi` | CONSTRAINED | CONSTRAINED_TERM | termination-notice |  | § 521-71(a), § 521-71(b), § 521-31(a), § 521-71(c) |
| `automatic-renewal-hi` | CONDITIONAL | CONSTRAINED_TERM | automatic-renewal |  | § 481-9.5, § 521-22, § 481-9.5(a), § 481-9.5(b) |
| `lease-copy-receipt-hi` | CONDITIONAL | SERVES_LANDLORD | lease-copy |  | § 521-43(d), § 521-52(a)(1) |
| `employee-housing-occupancy-hi` | CONDITIONAL | SERVES_LANDLORD | tenant-employee-housing |  | § 521-7(6), § 521-7, § 666-1. |

### §3.2 HI education rows (298)
- 295 come from the canvass and the rest from the main pass (`edu-late-fee-cap-hi`, `edu-no-snow-removal-hi`, `edu-lease-option-disclosure-hi`); the canvass clauses are in §3.1, as are the main-pass clauses `pet-policy-hi`, `holdover-hi`.
- **Canvass answers (356 topics):** Confirmed absent 154, Present 142, Answered by main-pass row 59, Not applicable 1. Every topic has an HI row keyed to it (§8).

### §3.3 Shared rows changed
- 50 tagged rows changed only in `states` (";HI" appended), `notes` (HI segment appended after " | ") and `last_checked` (2026-10-18); the four dormant rows changed only in `notes` and `last_checked` (§5). Checked by script: no other field changed, and each row's old notes are an unchanged prefix (§8). No shared row's clause text changed.

## §4 Layout and placement table (rule 40)
**Batteries** (whole corpus, no tenancy limb, run before the canvass; summary lines from the battery log): HI-F-BOLD-01 (41 hits), HI-F-UNDERLINE-01 (12), HI-F-CAPITALS-01 (13), HI-F-CONSPIC-01 (222), HI-F-TYPESIZE-01 (80; number words "ten-point", "fourteen point" tested), HI-F-SEPDOC-01 (51; "separate writing", "separate instrument", "separate document", "separate sheet"), HI-F-FORM-01 (738; "substantially the following form", "as follows:", "following form"), HI-F-PLAIN-01 (138), HI-F-SIGNNEXT-01 (35; "first page", "immediately above the signature"). Every run: nonsense control 0, "legislature" control 1,811, every positive passed. Hits were then filtered to units mentioning landlords, tenants, rental agreements, leases, dwellings or rent (this reading filter missed HRS § 487A-1, which says "lessor" and "lease of space to be occupied for residential purposes"; it was found from the real-lease lead and the unfiltered PLAIN hit list was then reread in full by section name, HI log §15; Proposed SOP change) (and, for the two largest, to tenancy words within 300 characters of the match), and every filtered hit was read. Session-law markup (underscoring of new material) is not in the corpus.

| Rule | Where | Applies to residential leases? | Library handling |
|---|---|---|---|
| Bold-type warning in the nonpayment notice | HRS § 521-68(b)(7) ("A warning in bold typeface print in substantially the following form") | No: the 10-calendar-day notice, not the lease; until February 4, 2028 (2025 Haw. Sess. Laws Act 278, § 7) | Education (edu row on nonpayment notice, canvass C4); `default-by-tenant-hi` defers to "the form and manner Hawaii law requires" |
| Prescribed form for a rule-breach notice | HRS § 521-72(a) ("shall be in substantially the following form") | No: notice | `default-by-tenant-hi` (c) "in the form Hawaii law prescribes"; education (canvass C4) |
| Posting alternative for owner/manager disclosure in multi-unit buildings ("conspicuous place") | HRS § 521-43(g) | Optional alternative to the lease disclosure | `owner-manager-disclosure-hi` works for every dwelling |
| Bold warning in wildfire-mediation notice | HRS § 521-84(c)(11) | No (notice; section likely expired, HI log §1.2) | Education only (canvass) |
| First page, bold, ten-point tax statement | HRS §§ 237-30.5(b), 237D-8.5(b) | No: "Every written rental collection agreement" between an owner and the person collecting rent for the owner | Education for owners using property managers (canvass C1, rent-tax) |
| Fourteen-point bold first-page items | HRS §§ 480E-6, 480E-9(c) | Only a "distressed property lease" after a distressed property conveyance (foreclosure-rescue leaseback) | Flag in education (canvass), out of scope for ordinary leases |
| Bold/ten-point/capitals disclosures | HRS §§ 437D-5, 437D-17.5 (car rental), 437-28 (door-to-door), 481L-2, 481M-13 (lease-purchase of goods), 507-70 (self-storage), 514E-24 (time share), 516-71, 516D-11 (residential leasehold land) | No: other kinds of agreement | None |
| Plain language, divided and captioned | HRS § 487A-1(a)(2) ('a lease of space to be occupied for residential purposes for a term not exceeding five years' 'shall be written in a clear and coherent manner using words with common and everyday meanings, and appropriately divided and captioned by its various sections'); liability actual damages plus $50 (§ 487A-1(b)), good-faith defense (§ 487A-1(c)), agreement not void (§ 487A-2) | Yes: every written residential lease of five years or less entered on or after July 1, 1981 | Education row (canvass, topic plain-language); product note §10: the builder's section captions and plain wording are the compliance; found from the real-lease lead (HI log §15), not from HI-F-PLAIN-01's filtered reading, although HI-F-PLAIN-01 hit § 487A-1 (its "clear and coherent" limb) |
| "Plain language" (government) | Haw. Const. art. XVI, § 13 ('all governmental writing meant for the public' should be plainly worded; government writings only), HRS ch. 437D (car rental) | No | None |
| Separate written instrument for the death-of-tenant designation | HRS § 521-85(a) ("As part of the rental agreement or in a separate written instrument") | Optional: either vehicle | `tenant-death-designation-hi` (lease vehicle) |
| Separate optional agreement for electronic transactions in a paper standard-form contract | HRS § 489E-5(b) (found by the rule 45 read, not by HI-F-SEPDOC-01's wording) | Yes, for e-mail notice terms in a paper lease | `electronic-notice-hi` bracket |

Apart from the plain-language and captioning rule of HRS § 487A-1(a)(2), no Hawaii statute sets a type size, bold, capitals, underline, first-page or signature-placement rule for the text of an ordinary residential lease; no omission sanction forfeiting money was found for lease formatting. No two rules claim the same place in the lease, so no ordering question for Taylor.

## §5 Dormant rows resolved (rule 25)
All four were verified against the sections, found not to track Hawaii's text, and **left switched off**; each got an HI note saying why and which row answers Hawaii.
| Row | Verdict | Why | Hawaii answered by |
|---|---|---|---|
| `late-fee-limit-hi` | Left off | Its 8% matches HRS § 521-21(f), but it states a cap as lease text (caps are education rows the builder enforces), omits the November 1, 2017 applicability rule and sits under its own topic key | `edu-late-fee-cap-hi`, tagged `late-fee` |
| `nsf-fee-limit-hi` | Left off | Its $30 matches HRS § 490:3-506.5, but that cap reaches only a dishonored check, draft or order, not every "returned payment" | `returned-payments-hi` |
| `security-deposit-return-ny-hi` | Left off | 14 days matches HRS § 521-44(c), but it counts from "vacates", uses an itemized statement without the written-evidence rule, and states two states at once | `security-deposit-return-hi` |
| `landlords-access-hi-ky-ri-dc` | Left off | "48 hours", "normal business hours" and open-ended maintenance access don't track the two-day notice, reasonable hours and closed list of HRS § 521-53 | `landlords-access-hi` |

## §6 Decisions
### §6.1 Optional clauses (rule 54)
Each is offered as optional ("[Optional.]" or a use note), never as a default; the conditional required disclosures (`nonresident-owner-agent-hi`, `onsite-renewable-power-disclosure-hi`) are not options and are in §3.1. Before the independent check, `edu-optional-lease-terms-hi` was re-read item by item (15 lease-choice points) and each was matched to a clause or a reason: rent time and place (`rent-payment`), late charge (`late-fee`), sublet consent (`no-sublet-assign`), attorney's fees (`default-by-tenant-hi`), extended absence (`extended-absence-notice-hi`), use as a home (`residential-use-only`), tenant repairs (`tenant-repair-agreement-hi`), pet deposit and last month's rent (`security-deposit-use-hi`), death designation (`tenant-death-designation-hi`), medical cannabis (`smoking-policy-hi`), possession condition (`existing-condition-hi`); the "reasonable time" and seller-release points need no clause.
| Clause | Verdict | Subject |
|---|---|---|
| `extended-absence-notice-hi` | Offered (optional) | Notice of Extended Absence |
| `tenant-death-designation-hi` | Offered (optional) | Representative If Tenant Dies |
| `electronic-notice-hi` | Offered (optional) | E-mail Notices |
| `holdover-rate-hi` | Offered (optional) | Holdover Charge |
| `tenant-repair-agreement-hi` | Offered (optional) | Tenant Repair and Maintenance Agreement |
| `nonresident-owner-agent-hi` | Offered (optional) | On-Island Agent for Off-Island Owner |
| `tenant-caused-damage-hi` | Offered (optional) | Damage Caused by Tenant |
| `casualty-termination-hi` | Offered (optional) | Fire or Casualty |
| `criminal-activity-hi` | Offered (optional) | Criminal Activity |
| `rent-increase-midterm-hi` | Offered (optional) | Mid-Term Rent Increase |
| `unpaid-amounts-interest-hi` | Offered (optional) | Interest on Unpaid Amounts |
| `ev-charger-installation-hi` | Offered (optional) | Tenant EV Charger Installation |
| `scheduled-grounds-service-hi` | Offered (optional) | Scheduled Grounds Service |
| `appliances-excluded-hi` | Offered (optional) | Appliances Not Supplied by Landlord |
| `disability-modification-restoration-hi` | Offered (optional) | Disability Modifications |
| `onsite-renewable-power-disclosure-hi` | Offered (optional) | On-Site Renewable Power Sold to Tenant |
| `firearms-restriction-hi` | Offered (optional) | Firearms Restriction |
| `owner-occupancy-termination-hi` | Offered (optional) | Owner or Family Occupancy |
| `automatic-renewal-hi` | Offered (optional) | Automatic Renewal |
| `lease-copy-receipt-hi` | Offered (optional) | Receipt of Lease Copy and Rules |
| `employee-housing-occupancy-hi` | Offered (optional) | Employee Housing |
| `rent-concession-wi` (tagged) | Offered (optional) | Rent concessions |
| `utility-allowance-cap-co` (tagged) | Offered | Utility allowance cap |
| Arbitration clause | Declined | §6.3: risk under HRS § 521-31(a); case law unread |
| Jury waiver | Declined | §6.3: unread case law; summary possession is tried in district court |
| Confession of judgment | Declined | Void (HRS § 521-34) |
| Homestead or exemption waiver | Declined | No statute authorizes it; benefit-exemption waivers void (HRS § 392-29) |
| Association application fee or deposit at signing | Declined | HRS § 521-44(b) |
| Adverse-proceeding reporting clause | Declined | No Hawaii statute backs one |
| Termination ground for a materially false rental application (round 3 NOTE on `rental-application-accuracy`) | Declined for now | The tagged clause gives damages but no Hawaii termination right, since `default-by-tenant-hi` has no such ground and HRS § 666-1 forfeiture runs only under the lease's own conditions; whether a lease may add a forfeiture ground outside HRS §§ 521-68, 521-69 and 521-72 is unread case law, and a ground added after the last check round could not be checked (§7) |
| Eviction or notice-service fee | Declined | No statute authorizes one; only the § 521-35 fee terms and the § 666-14 redemption costs reach the tenant (`edu-no-eviction-penalty-rule-hi`, `edu-no-notice-fee-rule-hi`) |

### §6.2 Questions asked of Taylor (rule 76)
1. **Browser use** (Step A, recommendation "Yes"): Taylor chose "Yes (Recommended)". That approved the live match (§1.1), the 2026 acts (§1.2) and fetching sources missing from the zip where a row depends on them (the Rules of the District Courts and of the Supreme Court, the REALTORS form, the proclamation and the OCP FAQ). Each Wayback Machine action needed its own approval.
No other question was needed: the remaining calls were legal or drafting judgments (§6.3) or decisions the SOP and earlier library decisions settle (Taylor PA: caps are education rows; one curated answer per topic, rule 6).

### §6.3 Legal and drafting judgments (rule 76; made, not asked)
- **Yard entry** is treated as entry to the dwelling unit for the two-day notice and closed purpose list (HRS § 521-53); `landlords-access-hi` says so (canvass C2 ruling).
- **EV charging:** shared EV clauses are not tagged; HRS § 196-7.5 protects owners only and gives a tenant no installation right (canvass C2 ruling).
- **Association fees or deposits at the start of a tenancy** are not offered as tenant charges: the landlord 'may not require or receive from or on behalf of a tenant at the beginning of a rental agreement any money other than the money for the first month's rent and a security deposit' (HRS § 521-44(b)) (canvass C2 ruling).
- **`rent-concession-wi`** tagged HI (a neutral record of each concession, no clawback; the 8% cap of HRS § 521-21(f) is explained in `edu-no-rent-concession-rule-hi`).
- **Arbitration:** no Hawaii arbitration clause is offered. A lease term that sends code remedies to arbitration risks being read as an agreement to 'waive or agree to forego rights or remedies under this chapter' (HRS § 521-31(a)), and case notes report lease arbitration terms held unconscionable (cases unread). Education only (`edu-lease-arbitration-hi`); rule 6 (one curated answer).
- **Automatic renewal:** whether HRS § 481-9.5 reaches a residential lease is unsettled; `automatic-renewal-hi` builds in every § 481-9.5 requirement, the cautious course.
- **Longer tenant notice:** checked every HI clause and tagged clause for a tenant notice period; none requires a month-to-month tenant to give more than the 28 days of HRS § 521-71(b). The 45-day notice in `security-deposit-use-hi` is the statute's own condition for applying the deposit to the last month's rent (HRS § 521-44(b)); the 30-day notice in `early-termination-ks` is an option to end a fixed Term early.
- **Adverse-proceeding reporting clause:** not offered; no Hawaii statute backs one (`edu-no-adverse-proceeding-notice-hi`).
- **Lease-copy penalty:** whether the § 521-67 penalty reaches a missing lease copy (HRS § 521-43(d)) is unsettled; rows say "may".
- **Owner move-in end of a fixed term:** offered as optional (`owner-occupancy-termination-hi`, CONDITIONAL, SERVES_LANDLORD; at least 45 days' notice; not usable while an emergency proclamation limits terminations under HRS § 127A-30(a)(2)). Hawaii has no just-cause rule, so this is a contract right for the landlord (rule 54).
- **Periodic notice periods** (`periodic-tenancy-notice-hi`) are a CONSTRAINED_TERM clause, not education: the lease states the landlord's notice as a figure of at least 45 days and the fixed statutory tenant, conversion and 10-day periods (HRS § 521-71).
- **Lockout "with cause":** HRS § 521-63(c) penalises removal 'without cause or without court order' and doesn't define a removal with cause; rows treat every lockout as unlawful.
- **Nonpayment mediation wait:** HRS § 521-68(c) ties the 20-day filing wait to mediation being scheduled and the tenant taking part, while the bold warning in § 521-68(b)(7) and the Judiciary's form tie it only to scheduling; rows tell landlords to wait the full 20 days whenever mediation is scheduled (rule 39; §7 legal watch).
- **Entity landlords in court:** `edu-entity-landlord-representation-hi` raised to VERIFIED after the main pass read Rules of the District Courts Rule 4 and searched the Rules of the Supreme Court in the browser (§1.3); its battery was rerun (HI-M-ENTITY-01) because C4's run failed a real positive.
- **Employee housing clause** (`employee-housing-occupancy-hi`) kept as optional: it records in writing that occupancy is conditional on employment, the fact on which HRS § 521-7(6) excludes the tenancy from the code, and its opener warns against use 'solely to avoid the application of this chapter' (HRS § 521-7). The rest of a builder lease then binds as agreed contract terms, which only adds protections for the employee.
- **Lease with an option to buy:** one row (`edu-lease-option-disclosure-hi`, topic required-disclosures) on the ch. 508D seller disclosure that a 'lease with option to buy' triggers (HRS § 508D-1); no lease-option clause is offered (sales are outside the library).
- **National origin (fair housing):** HRS § 515-2 defines "national origin" but the § 515-3(a) list names "ancestry"; rows tell landlords to treat national origin as covered (ancestry overlaps it, and federal law may also apply), the cautious course.
- **Advertising ban and owner-occupant exemptions:** the § 515-4 exemptions say only that § 515-3 does not apply; rows treat the advertising, form and inquiry ban (§ 515-16(7)) and § 515-6 as still reaching exempt owners (unsettled; cautious course). The § 368F-3 source-of-income exemptions do reach its advertising ban.
- **Detached ADUs:** whether the owner-occupied two-family exemptions (§§ 515-4(a)(1), 368F-3(4)) reach a house plus a detached ADU is unsettled; rows advise treating the rental as covered.
- **Severability:** the tagged `severability` row stands: ch. 521 voids offending terms one by one and a plain-language failure does not void the lease (HRS § 487A-2). HRS § 480-12 voids a contract 'in violation of this chapter' (ch. 480); no residential case was searched (§7).
- **Knowing use of a void term:** no ch. 521 penalty; collecting a fee or charge that neither the agreement nor the law authorizes is, on the text, a prohibited practice for anyone collecting its own consumer debts in the regular course of business (HRS §§ 480D-2, 480D-3), deemed a § 480-2 violation (§ 480D-4(a)) with per-violation civil penalties (§ 480-3.1) (`edu-no-knowing-use-penalty-hi`, rule 47). Rows therefore keep fee clauses inside the statutory lists and caps.
- **Jury waiver, confession of judgment, homestead waiver:** none offered. Confession of judgment is void (HRS § 521-34); no statute authorizes an exemption waiver in a lease; a jury waiver rests on unread case law (85 H. 300 (App.)) and summary possession is tried in district court; rule 6.
- **`holdover-ca` and `pet-policy-or` untagged after the independent check:** round 1 tagged both with cautions in the notes; round 2 graded the `pet-policy-or` tag an ERROR (its indemnity carve-out reaches only Landlord's "negligence or willful misconduct", narrower than the 'acts or omissions of the landlord, the landlord's agents, servants, or employees' that HRS § 521-33 protects) and flagged again that `holdover-ca`'s open option to accept Rent and continue the Lease could be read to override HRS § 666-5 for rent taken after filing. Both were untagged and the main pass wrote Hawaii versions: `pet-policy-hi` (the statute's own carve-out; pet deposit held as part of the security deposit within HRS § 521-44(b); no pet-removal entry right) and `holdover-hi` (the acceptance option only before Landlord files; rent taken after filing does not continue the Lease, HRS § 666-5), each checked in round 3.
- **Duplicate renewable-power disclosure:** canvass C2 (draft id landlord-solar-power-hi, not in the delta) and C3 (`onsite-renewable-power-disclosure-hi`) drafted the same HRS § 269-1 disclosure; the C3 row is kept (keyed to utility-submetering-disclosure, and three rows point to it) with rule_type CONDITIONAL, and the C2 draft was dropped (round 1).

## §7 Open items, each with its search boundary
1. **Case law not searched** (no case-law corpus): whether HRS § 521-68(c)'s 20-day wait turns on the tenant's participation or only on scheduling (rows wait the full 20 days); whether ch. 480 reaches residential leases or the offering of a void term; whether a lease arbitration clause or jury waiver is enforceable (85 H. 300 (App.) note); whether an early-termination fee is unconscionable (HRS § 521-75); whether HRS § 481-9.5 reaches leases; whether the § 515-4 and § 368F-3 owner-occupant exemptions reach a detached ADU; whether HRS § 480-12 voids a whole lease; whether a periodic tenancy begun before November 1, 2017 "renews" under 2017 Haw. Sess. Laws Act 179, § 3.
2. **Administrative rules not read:** DOH (lead, asbestos, pools, catchment), State Fire Code, PUC (submetering, resale of electricity), Real Estate Commission (licensee-as-principal disclosure, which the REALTORS form's item 14 rests on), Department of Agriculture and Pest Control Board, Labor (employee housing wages). Rows say so.
3. **County ordinances (rule 3), flagged, not resolved:** short-term and transient vacation rental rules in all four counties (City and County of Honolulu, Maui, Hawaii and Kauai), ADU and ohana rules, county building, fire and sprinkler codes, rental registration and fees.
4. **Federal law not read:** Fair Housing Act (national origin, familial status, assistance animals), SCRA, lead disclosure (tagged federal row), CARES Act (tagged federal row), FCRA. Rows say "federal law may also apply".
5. **Currency watch:** the 32nd Proclamation Relating to Wildfires ends October 23, 2026 unless extended (`edu-emergency-rent-freeze-hi`, `edu-emergency-termination-limits-hi`); the § 521-68 mediation regime ends February 4, 2028; HRS § 46-19.8 and § 514D-5 loans end June 30, 2027; HRS § 604-10.5's 2026 amendment ends June 30, 2028.
6. **Lease-created termination grounds:** whether a Hawaii lease may add a forfeiture ground (such as a materially false rental application) beyond the statutory notice tracks; case law unread; a candidate addition to `default-by-tenant-hi` for a later circle-back (§6.1).
7. **Unread sources named by rows:** the Hawaii Court Records Rules (record sealing), the full text of 2026 Acts 7, 163 and 215 beyond the sections noted.

## §8 Integrity checks on the delta
Run by script (`checks.py`) on the final delta and this log; the quote check was rerun after every errata round. Quote check (rule 59): quotes ok 2366 NOT FOUND 0 found only elsewhere 35; matched only via row fallback 124; the fallback and "found only elsewhere" matches (court forms, the proclamation, the Rules of the District Courts) were read by eye and by the checker. Battery summary lines cited in notes were compared by script with the battery log, and every cited failed run is cited as "recorded as failed".
| Check | Result | Detail |
|---|---|---|
| Header and format | PASS | 17 columns, header identical to the master; no BOM; CRLF record ends (390 CRLF); SHA-256 655f8dd1543be60ca23d0a963bd4aa8f64d5dff5fb6835e32535a935e8088f0a |
| Ids | PASS | 389 rows, 389 distinct ids; 335 new (none in the master), 54 changed (all in the master) |
| Counts | PASS | changed LANDLORD_EDUCATION 1; new LANDLORD_EDUCATION 298; changed LEASE_CLAUSE 53; new LEASE_CLAUSE 37 |
| Shared rows changed only as allowed | PASS | 54 rows: tagged rows change only `states` (";HI" appended), `notes` (old notes an unchanged prefix, then " | HI: ...") and `last_checked`; the 4 dormant rows change only `notes` and `last_checked` |
| Supersedes | PASS | 12 overrides; each `supersedes` equals the ids in its "Overrides `x`" note and points to a master row |
| Statuses | PASS | new active rows: VERIFIED 335; blank status on active rows: 0 |
| Basis | PASS | new clauses: SERVES_LANDLORD 27, CONSTRAINED_TERM 6, REQUIRED_DISCLOSURE 4; every education row blank |
| Groups and rule_type | PASS | only existing group names; education-only groups used only by education rows; rule_type from the five values |
| Topic keys and coverage | PASS | no new topic key; all 356 topics have an active HI row keyed to them |
| New-row fields | PASS | states "HI", is_active TRUE, effective_from and last_checked 2026-10-18 |
| bodyText | PASS | no citation in any new row's bodyText; no bracket next to a variable; variables outside the kickoff list: {{holdover_daily_rate}} (holdover-rate-hi; already in the library) |
| Citation forms | PASS | scripted search of every HI note for off-list forms (Haw. Rev. Stat., H.R.S., "HRS 521", "§521", spelled-out code, SLH, history-line "L 2021, c 19" form, constitution without comma): none |
| Pointers | PASS | every `id` named in the delta's HI text and in the log is a row in the master or the delta (or a topic key) |

## §9 Propagation notes for shared-row edits (rule 62)
- **No shared row's text changed.** The 50 tagged rows changed only in `states`, an HI note segment and `last_checked`; the dormant rows only in notes. No propagation note is owed to any other state's log.
- **Vouches given:** none requested.

## §10 Findings for other states or the product (flagged, not fixed)
- **REALTORS form RR 301 Rev. 7/22** cites "2021 Haw. Act 57 (H.B. 1376)" for the servicemember death rule; § 521-83 came from 2021 Haw. Sess. Laws Act 19 (Act 57 was the 2021 mediation act). Also prints the pre-2026 five-business-day nonpayment notice. Not ours to fix (§15).
- **HRS § 657D-25(b)** reads "lessor's ... period of military service", apparently meaning the lessee; `edu-servicemember-termination-hi` (canvass C4) states the evident meaning and flags it.
- **DCCA Landlord-Tenant Handbook** lists domestic-violence documents that don't match HRS § 521-80(a); rows follow the statute.
- **HRS § 521-84** (wildfire mediation) is likely expired (about February 4, 2026, on the OCP FAQ's reading) though the compilation still prints it.
- **Maui rent freeze:** the 32nd Proclamation Relating to Wildfires runs through October 23, 2026 unless extended; `edu-emergency-rent-freeze-hi` and `edu-emergency-termination-limits-hi` need a currency check after that date.
- **Product (plain language):** HRS § 487A-1(a)(2) requires residential leases of five years or less to be 'appropriately divided and captioned by its various sections'; the builder's section captions and plain wording are the compliance, so Hawaii leases should never be generated without captions.
- **Citation form not in the kickoff list:** Rules of the District Courts written "Haw. Dist. Ct. R. 4" (by analogy to "Haw. Dist. Ct. R. Civ. P. 3"); court-form and Supreme Court order citations written as court publications. Claude Code may want to add the form to the kickoff list.
- **Currency (C6):** HRS § 46-19.8 (counties may not require sprinklers in detached one- and two-family homes) is repealed June 30, 2027; HRS § 514D-5 condominium sprinkler loans end June 30, 2027. Rows say so.
- **`edu-cares-act-notice` (master text)** cites 15 U.S.C. § 9058 in its bodyText, against the no-citations-in-bodyText rule; the HI tag left the shared text unchanged (rule 62). For Claude Code at sync.
- **Variable reused:** `{{holdover_daily_rate}}` (in `holdover-rate-hi`) is already in the library; no new variable.

## §11 Step D screens (rules 40-53), one line each
- **40 Formatting and placement:** see §4; only HRS § 487A-1(a)(2) (plain, divided and captioned) reaches the lease itself; the bold and form rules (HRS §§ 521-68(b)(7), 521-72(a)) govern notices; the § 521-85(a) designation and the § 489E-5(b) electronic agreement may be separate writings.
- **41 Just-cause:** none (`edu-no-just-cause-eviction-hi`): a fixed term ends on its end date; periodic tenancies end on 45 days' landlord notice or 28 days' tenant notice (month-to-month) and 10 days' (shorter periodic) (HRS § 521-71); situational limits: retaliation (HRS § 521-74), DV and servicemember protections (HRS §§ 521-80 to 521-83), fair housing and source of income (HRS § 515-3, ch. 368F), the 120-day conversion notice (HRS § 521-71(c)) and emergency-proclamation termination limits (HRS § 127A-30(a)(2), not invoked by the 32nd Proclamation). `default-by-tenant-hi` supplies the contract termination term.
- **42 Required text inside a shared clause:** none found: no statute forces a sentence into a fee, deposit or other lease clause; the § 521-43 owner/agent and GET number items are their own rows (`owner-manager-disclosure-hi`, `nonresident-owner-agent-hi`, `excise-tax-number-disclosure-hi`).
- **43 Cure promises:** `default-by-tenant-hi` states each Hawaii track (10 calendar days for rent; 10 days and termination only for § 521-51(1) failures; the § 521-72 rule-breach form) and puts the no-cure carve-out in its own sentence reaching every limb; the rent limb's written demand is required by HRS § 521-68(a), so it adds nothing by contract; the cure by payment until the writ issues (HRS § 666-14) is left to the law, with `edu-writ-stay-redemption-hi`.
- **44 Terms the statute turns into landlord duties:** HRS § 521-64(c) reaches 'material noncompliance with section 521-42(a) or with the rental agreement' and 'major appliances provided by the landlord pursuant to the rental agreement', so the tagged `appliances-included`, `services-utilities-provided-ks-oh` and `utilities-paid-by-landlord` lists trigger repair-and-deduct; their HI tag notes and `edu-tenant-repair-remedies-hi` say so.
- **45 Electronic notices:** HRS ch. 489E read: § 489E-5(b) bars an agreement to transact electronically inside a paper standard-form contract unless it is a separate optional agreement, and § 489E-3(b)(3) excludes notices of default, eviction, right to cure and utility shutoff; `electronic-notice-hi` follows both and says it controls over `notices`.
- **46 The lease as the required notice:** no Hawaii statute lets a lease paragraph serve as a required notice; the § 521-43 disclosures may be made in the lease (`owner-manager-disclosure-hi`), and `addendum-precedence` needs no exception (no optional statutory addendum controls over the lease).
- **47 Knowing use of a prohibited term:** no ch. 521 penalty; collecting an unauthorized fee or charge can be a per-violation ch. 480D practice (`edu-no-knowing-use-penalty-hi`, §6.3); rows keep every fee inside the § 521-44 list and statutory caps.
- **48 Separate-document requirements:** HRS § 489E-5(b) (electronic agreement in a paper lease, handled in `electronic-notice-hi`); no lease clause supplies a notice the statute requires separately (§ 521-68 and § 521-72 notices stay notices).
- **49 Collection-cost bans:** HRS § 521-35 limits fee terms (25% of unpaid rent after outside referral; prevailing party otherwise), HRS § 607-14 caps contract fees at 25% of the judgment and taxes them against the losing party (so fee recovery runs both ways), and HRS § 443B-9 bars collection agencies from collecting fees from the debtor (`edu-collection-fee-hi`); `default-by-tenant-hi` uses only the two permitted fee terms.
- **50 "The lease controls" wording:** every lease-choice point is in `edu-optional-lease-terms-hi` (15 items) and each was chosen on purpose (§6.1); the deposit uplift is the pet deposit up to one month's rent (HRS § 521-44(b)).
- **51 Plain-language statutes:** HRS ch. 487A reaches residential leases of five years or less (`edu-plain-language-hi`, `edu-plain-language-statement-hi`); no statement of waivers is required; product note §10.
- **52 Exculpation:** HRS § 521-33 voids exculpation and indemnity terms (`edu-exculpatory-clauses-hi`); "Landlord is not liable" clauses were not tagged (§2.2); `pet-policy-or` was untagged after round 2 because its carve-out is narrower than § 521-33, and `pet-policy-hi` uses the statute's words.
- **53 Figures contradicting a shared clause:** late fee (8% cap, `edu-late-fee-cap-hi`), deposit (one month plus pet deposit, `security-deposit-use-hi`), entry notice (two days, `landlords-access-hi`), nonpayment notice (10 calendar days, `default-by-tenant-hi`), holdover (up to twice the rent from the end of the tenancy, `holdover-rate-hi`, which excludes a termination for nonpayment, so it cannot work as a second late charge or tax the § 666-14 cure, and never runs with Rent for the same day), returned check ($30, `returned-payments-hi`), deposit return (14 days, `security-deposit-return-hi`).

## §12 Other Step C screens
- **30 Read beyond the section:** HRS chs. 521, 666, 515 and 368F read whole in the main pass; neighbouring sections read for every absence by the canvass.
- **31 Enacted twice:** the late charge and the deposit are enacted once; the attorney's-fee rule sits in HRS § 521-35 and the general contract cap in HRS § 607-14 (rows state both, and how a fee may run against the landlord); the dishonored-check charge sits in HRS § 490:3-506.5, outside ch. 521; the nuisance remedies sit in HRS §§ 521-3(d) and 712-1270 to 712-1275 (rows state both).
- **32 Coverage by place or size:** ch. 521 exclusions (HRS § 521-7) and the owner-occupant exemptions of HRS §§ 515-4 and 368F-3 (four or fewer units, owner-occupied two-family) are derived from the text; no population brackets. The Maui rent freeze reaches the island of Maui only.
- **36 Topics top-down:** ch. 521's table of contents was walked against the topic reference (§14); every topic answered (§18).
- **37 Tenancy type:** rows state the month-to-month (45 days landlord, 28 days tenant), less-than-month-to-month (10 days) and fixed-term differences wherever they matter (HRS §§ 521-21(d)-(e), 521-71).
- **38 No imported structure:** Hawaii's three cure tracks (§§ 521-68, 521-69, 521-72), its deposit penalty and its holdover measure were drafted from Hawaii's own text.
- **39 Eviction procedure screened:** for landlord duties, prohibitions and immunities (post-writ property, lockouts, the § 666-14 redemption, the 2026 form orders); rows state them as education.
- **Kickoff leads (13):** 1 currency, §1.2; 2 lease content limits, §2.2 and `edu-prohibited-lease-terms-hi`; 3 rent, `edu-public-assistance-due-date-hi` (HRS § 521-21(b)), the tagged `rent-payment` and `late-fee`, `edu-late-fee-cap-hi`; 4 deposits, `security-deposit-use-hi`, `security-deposit-return-hi`, `edu-security-deposit-cap-hi`, `edu-security-deposit-penalty-hi`; 5 ending a tenancy, corrected to 10 calendar days (§1.2), `default-by-tenant-hi`, `periodic-tenancy-notice-hi`, `holdover-rate-hi`; 6 entry, `landlords-access-hi`; 7 disclosures, `owner-manager-disclosure-hi`, `nonresident-owner-agent-hi`, `excise-tax-number-disclosure-hi`, `existing-condition-hi`, `edu-required-disclosures-hi`; 8 landlord duties, `tenant-repair-agreement-hi` and the C3 slice; 9 handbook, a lead only (never quoted in single quotes; one discrepancy flagged, §10); 10 fair housing, `edu-fair-housing-hi`, `edu-source-of-income-hi`; 11 eviction procedure, §1.3 and the C4 slice; 12 whole-code search, §17; 13 local rules, §7 item 3.

## §13 Independent check (rule 80)
Brief: `check/CHECK-BRIEF.md`. It told each checker to check against the statute, not the notes; that earlier findings may be wrong; to print and read whole sections; to give exact old/new errata; and to save after every row. One agent at a time; each later round got only the rows edited since the round before, with the previous version to diff against.
| Round | Rows checked | ERROR | FIX | NOTE | Errata applied | Result |
|---|---|---|---|---|---|---|
| 1 | 390 (every row in the delta) | 4 rows (5 lines) | 79 rows (99 lines) | 25 rows (31 lines) | 99 of 104 ERROR/FIX lines by script (4 had already been made by the main pass; 1, switching off `onsite-renewable-power-disclosure-hi`, replaced by dropping its duplicate landlord-solar-power-hi (a draft id), §6.3); 27 of 31 NOTE lines accepted (not applied: 2 on the dropped row, 1 superseded by the saved Act 93 excerpt, 1 on master bodyText, §10) | 109 rows edited; round 2 ordered |
| 2 | 109 (edited after round 1) | 1 row (1 line) | 29 rows (34 lines) | 20 rows (30 lines) | 32 of 35 ERROR/FIX lines by script; 3 on `pet-policy-or` and `holdover-ca` made moot when the main pass untagged both and wrote `pet-policy-hi` and `holdover-hi` (§6.3); 16 NOTE lines accepted; the 14 method NOTEs (absence batteries run only with a tenancy filter) answered by 15 logged unfiltered reruns HI-M-UNF-01 to -21 added to 18 rows | 53 rows edited or new; round 3 ordered |
| 3 | 53 (edited or new after round 2, incl. `pet-policy-hi` and `holdover-hi`) | 1 row (1 line) | 7 rows (9 lines incl. the ERROR row's notes) | 16 rows (20 lines) | all 10 ERROR/FIX lines and 19 of 20 NOTE lines (the remaining NOTE, a possible misstatement ground for `rental-application-accuracy`, is declined in §6.1) | last round allowed: the 23 rows changed by these errata are listed below for Claude Code to re-read at sync |

### Edited after the last check
| Row | Last checked | Changed after | What changed |
|---|---|---|---|
| `edu-late-fee-cap-hi` | round 3 (prior version) | round 3 errata (NOTE) | `notes`: the round 3 checker's replacement text applied (HI-M-LATEGRACE-01 runs with a tenancy context filter) |
| `pet-policy-hi` | round 3 (prior version) | round 3 errata (NOTE) | `notes`: the round 3 checker's replacement text applied (Quote should be copied exactly from the printed text, which has a straight apostrophe: …s agents, servants, or employees' (HRS § 521-33).) |
| `holdover-hi` | round 3 (prior version) | round 3 errata (NOTE) | `notes`: the round 3 checker's replacement text applied (Printed text has a straight apostrophe: …s legal rights at the inception of the proceedings' (HRS § 666-5).) |
| `edu-no-algorithmic-rent-rule-hi` | round 3 (prior version) | round 3 errata (ERROR, FIX) | `bodyText, notes`: the round 3 checker's replacement text applied (The new sentence makes the August 9, 2023 baseline the general rule and limits the restriction to a governor's proclamation, but § 127A-30 a) |
| `edu-pet-fees-hi` | round 3 (prior version) | round 3 errata (FIX) | `notes`: the round 3 checker's replacement text applied (The repointed sentence is not true of the row it names: `pet-policy-hi` bodyText has {{pet_rent_amount}} but no {{pet_deposit}} ('any pet de) |
| `edu-no-alt-housing-duty-hi` | round 3 (prior version) | round 3 errata (FIX) | `bodyText`: the round 3 checker's replacement text applied (Recovery runs only against … (HRS § 111-3(f))) |
| `edu-no-condemned-rent-bar-hi` | round 3 (prior version) | round 3 errata (NOTE) | `bodyText, notes`: the round 3 checker's replacement text applied (The 55 added hits with a tenancy/housing word are wider than the two groups the note lists (pair check of HI-C3-CONDEMN-01 against HI-M-UNF-) |
| `edu-no-health-district-rules-hi` | round 3 (prior version) | round 3 errata (FIX) | `notes`: the round 3 checker's replacement text applied (batteries.jsonl shows HI-M-UNF-03 does not use the HI-C3-HEALTHRULE-01 pattern: it drops the … and 'h) |
| `edu-no-tenant-service-agent-hi` | round 3 (prior version) | round 3 errata (NOTE) | `notes`: the round 3 checker's replacement text applied (Of the 87 added hits, five contain a tenancy/housing word: the two court-rule pages, the ch. 231 heading page, and §§ 431:10C-119 and 431:19) |
| `edu-nuisance-hi` | round 3 (prior version) | round 3 errata (FIX) | `notes`: the round 3 checker's replacement text applied (The body now states a dated repeal (…s scheduled repeal on July 1, 2027'), but the code is treated as current only through the) |
| `edu-no-seasonal-tenancy-rule-hi` | round 3 (prior version) | round 3 errata (NOTE) | `notes`: the round 3 checker's replacement text applied (Pair check of HI-C4-SEASONAL-01 against HI-M-UNF-05: 30 added hits carry a tenancy/housing word, more than the groups listed (e.g. § 393-3 ') |
| `edu-no-lease-type-size-hi` | round 3 (prior version) | round 3 errata (NOTE) | `notes`: the round 3 checker's replacement text applied (Pair check: 11 added hits carry a tenancy/housing word) |
| `edu-optional-lease-terms-hi` | round 3 (prior version) | round 3 errata (NOTE) | `notes`: the round 3 checker's replacement text applied (The body's new condition rests on a garbled sentence in § 521-45(a)) |
| `edu-no-well-testing-rule-hi` | round 3 (prior version) | round 3 errata (NOTE) | `notes`: the round 3 checker's replacement text applied (Pair check of HI-S3-CATCHMENT-01 against HI-M-UNF-09: the added hits with a tenancy/housing word also include §§ 88-21 (…) and 342J-52) |
| `edu-no-property-tax-rent-statement-hi` | round 3 (prior version) | round 3 errata (NOTE) | `notes`: the round 3 checker's replacement text applied (HI-M-UNF-10 failed only because its positive snippets were truncated, and HI-M-UNF-19 fixed that by dropping the real positive rather than r) |
| `edu-required-disclosures-hi` | round 3 (prior version) | round 3 errata (NOTE) | `bodyText`: the round 3 checker's replacement text applied (The rent receipt rests on the same footing as the lease copy: … (HRS § 521-4) |
| `edu-no-tenant-rights-statement-hi` | round 3 (prior version) | round 3 errata (NOTE) | `bodyText`: the round 3 checker's replacement text applied (Act 278 § 7 keeps all of …, which include … an) |
| `edu-no-sex-offender-notice-hi` | round 3 (prior version) | round 3 errata (NOTE) | `notes`: the round 3 checker's replacement text applied (Pair check of HI-C6-SEXOFF-01 against HI-M-UNF-12: 8 added hits carry a tenancy/housing word, five unlisted (e.g. 'Is required to register a) |
| `edu-no-sfr-occupancy-disclosure-hi` | round 3 (prior version) | round 3 errata (NOTE) | `notes`: the round 3 checker's replacement text applied (Pair check of HI-C6-FONT-01 against HI-M-UNF-14: 13 added hits carry a tenancy/housing word, including four health, insurance and loan notic) |
| `edu-stigmatized-property-hi` | round 3 (prior version) | round 3 errata (FIX) | `bodyText, notes`: the round 3 checker's replacement text applied (Unfiltered rerun HI-X3-STIGMA-01 (99 hits) |
| `edu-no-utility-disclosure-attachment-hi` | round 3 (prior version) | round 3 errata (NOTE) | `notes`: the round 3 checker's replacement text applied (Pair check: 16 added hits carry a tenancy/housing word) |
| `edu-fire-sprinklers-hi` | round 3 (prior version) | round 3 errata (FIX) | `notes`: the round 3 checker's replacement text applied (The instruction was rightly removed, but the replacement claims more than the overlay shows: the scan's patterns are section/chapter citatio) |
| `edu-prohibited-lease-terms-hi` | round 3 (prior version) | round 3 errata (FIX) | `notes`: the round 3 checker's replacement text applied (Repairing the malformed parenthesis dropped the only citation for the servicemember half of body item (13) ('fees or penalties for a domesti) |

## §14 Gap-discovery source 1 — statute walk (rule 29)
HRS ch. 521 was read whole in the main pass (as were chs. 666 and 515 and ch. 368F), and each core chapter's section index was diffed by script (`scripts/walk.py`, rerun on the final delta) against every section number cited in the delta's HI rows and HI tag segments; one level down, every subsection of a cited section was compared with the subsections cited.

| Chapter | Sections | Repealed, renumbered or empty | Live | Uncited live sections |
|---|---|---|---|---|
| HRS ch. 521 | 61 | 3 (§ 521-4, § 521-69.5, § 521-76) | 58 | § 521-1, § 521-2, § 521-10 |
| HRS ch. 666 | 18 | 3 (§ 666-10, § 666-15, § 666-41) | 15 | § 666-9, § 666-12 |
| HRS ch. 515 | 17 | 2 (§ 515-10, § 515-14) | 15 | § 515-1, § 515-7, § 515-18, § 515-19 |
| HRS ch. 368F | 4 | 0 (none) | 4 | none |

Reasons for each uncited live section:
- **HRS § 521-1** (short title) and **§ 521-2** (purposes; liberal construction): construction only, no landlord duty or lease term.
- **HRS § 521-10** (every duty and condition precedent 'imposes an obligation of good faith in its performance or enforcement'): a general standard behind every row; no separate lease term or landlord step.
- **HRS § 666-9** (summons return day 'fixed by the court in conformity with the rules of court') and **§ 666-12** (officer executes the writ): court procedure, no landlord duty (rule 39).
- **HRS § 515-1** (construction), **§ 515-7** (blockbusting), **§ 515-18** (conciliation agreements), **§ 515-19** (public contractors): brokers, the commission and contracting agencies; nothing for a landlord's lease beyond the § 515-3 rules the fair-housing rows state (§§ 515-5 and 515-20 are cited by `edu-protected-class-inquiry-hi`).
- One level down: § 368F-4 cites subsections (a), (b), (d), (e); uncited (c), (f)
- Reasons for the partial citations: HRS § 368F-4(c) (court may order injunctive or other equitable relief) and (f) (fines go to the general fund) add no landlord duty beyond the (a)-(b) and (d)-(e) rules `edu-source-of-income-hi` states.

## §15 Gap-discovery source 2 — real-lease comparison (rule 33)
- **Searches:** WebSearch for Hawaii REALTORS® and property-manager leases (results were mostly generic form sites and spam mirrors of "Hawaii Association Of Realtors Rental Agreement", not used); the Hawaii Public Housing Authority lease (HPHA housing is excluded from ch. 521 by HRS § 521-7(11), (13)); the Hawaii Housing Finance and Development Corporation (HHFDC) site.
- **Lease used:** Hawai‘i Association of REALTORS® Standard Form "Rental Agreement", RR 301 Rev. 7/22 (NC), For Release 5/23, 6 pages, posted by HHFDC at dbedt.hawaii.gov/hhfdc/files/2023/08/Hawaii-REALTORSR-Rental-Agreement-May-1-2023.pdf with a "Standard Form Rental Agreement End User Agreement"; each page says it is "Licensed exclusively for leases arranged through the Hawaii Housing Finance and Development Corporation's Hawaii Fire Relief Housing program". The live file now returns "This File No Longer Exists" (PDF SHA-256 f6ecdc93…); the copy read is the Wayback Machine capture of 2025-08-13 (web.archive.org/web/20250813200820id_/…; PDF 1,067,379 bytes, SHA-256 812a953b63f3b27d667af3b0fdb9be7b2c066bc2c1c6f21f606cd443b4653071), text by pdf.js in the built-in browser (Taylor approved browser use; each archive action approved separately). It is the professional Realtors form, not a relabelled template (association copyright notice, form number, licence terms). Weaker on two counts: it is an archived copy, and the saved text (src/lease/HAR-RR301-2022.txt, 35,399 characters, SHA-256 f582ff40…) is 6 characters shorter than the browser's extraction (35,405, SHA-256 e8f3842e…), most likely non-breaking spaces transcribed as spaces; a per-line comparison was not run because each archive action needs a separate approval. Copyrighted: no text is reproduced in rows; practices are described only.
- **What it confirms (Hawaii wording the library already carries):** on-island agent for off-island owners (§ 521-43(f); `nonresident-owner-agent-hi`); 28/45-day month-to-month notices with early move-out and proration (§ 521-71(a)-(b)); 8% late-charge cap (`edu-late-fee-cap-hi`); one-month deposit cap, pet deposit capped at one month and not for assistance animals (`security-deposit-use-hi`, `edu-security-deposit-cap-hi`); keys, fobs and cards (`keys`, `security-deposit-use-hi`); two-day entry notice and closed list (`landlords-access-hi`); signed condition form at move-in (`existing-condition-hi`); 14-day deposit return (`security-deposit-return-hi`); holdover at twice the rent for the first 60 days, then month-to-month (`holdover-hi`, `holdover-rate-hi`); abandoned-property sale, donation and 30-day trust (`abandoned-property-hi`); 120-day conversion notice (§ 521-71(c), canvass C4); servicemember exits (§ 521-83, canvass C4); short-term rental ban and subletting consent (`no-sublet-assign`); guest limit (`guest-policy-day-limit`).
- **Where the form is stale or wider than Hawaii law (scenarios, not changes to shared rows):** nonpayment notice "NOT LESS THAN FIVE (5) BUSINESS DAYS" (the pre-February 5, 2026 § 521-68(a); now ten calendar days with the mediation pilot) — a stale citation that confirms the 2026 change (rule 16 probe); attorney's fees on rent "regardless of whether or not a lawsuit is filed" and for a "collection agency" (wider than § 521-35(a)); termination for any breach after ten days (Hawaii limits termination for § 521-51 failures to § 521-51(1), § 521-69(a)); "LANDLORD is not responsible for any loss or damage" and no liability for service interruption, with no tenant termination for interruptions (§§ 521-33, 521-63, 521-31); rent charged until repairs and cleaning are done after move-out; 12% interest on rent and other sums on top of the late charge (Hawaii's legal rate is 10%, HRS § 478-2; canvass C1 `unpaid-amounts-interest-hi` at not more than 10% for non-rent amounts); pet violation fines with a daily fine; deposit statement "explaining any deductions" without the written-evidence rule (§ 521-44(c)); entry list omits extended-absence entry (§ 521-70(b)); abandonment "after 20 days" stated generally (Hawaii's 20-day rule is for deposit purposes, § 521-44(d)); "2021 Haw. Act 57 (H.B. 1376)" given for the servicemember death rule (§ 521-83 came from 2021 Haw. Sess. Laws Act 19; Act 57 was the 2021 mediation act) — flagged in §10, not ours to fix.
- **Leads followed up with batteries or section reads:** plain-language law, ch. 487A (the form's "NO WARRANTY ... THAT THIS AGREEMENT COMPLIES WITH CHAPTER 487A"): read whole; § 487A-1(a)(2) reaches residential leases of five years or less — layout table §4, canvass row; misrepresentation of a service animal (battery HI-S2-SVCANIMAL-01: 2 hits ; heading-only 0 ; controls nonsense=0 legislature=1811 ; positives 2/2 passed; HRS § 347-2.6, a civil penalty against the person misrepresenting; no landlord remedy in the lease is created); photovoltaic and solar (battery HI-S2-SOLAR-01: 14 hits ; heading-only 2 ; controls nonsense=0 legislature=1811 ; positives 1/1 passed; HRS § 196-7 protects only an owner installing on a dwelling "that the person owns", § 514B-140 condominium owners; no tenant right and no lease rule); real estate licensee status disclosure (the form's item 14 rests on the Real Estate Commission's rules, HAR, not read; flagged §7); automatic conversion of a fixed term to month-to-month on 30 days' notice (no Hawaii statute; canvass C4 renewal topics); rental history consent (federal FCRA not read).
- **Rows added or changed from the comparison:** none to shared rows (rule 62). New Hawaii-row support: the plain-language education row (canvass), and confirmation of the main-pass Hawaii versions listed above.

## §16 Gap-discovery source 3 — landlord-scenario screen (rule 34)
- **Scenarios:** 146 generated (`work/scenarios.txt`), from advertising and screening through lease signing, move-in disclosures, rent, deposits, maintenance, entry, use, default, termination, sale and foreclosure (Advertising 5, Screening 13, Lease signing 19, Move-in 18, Rent 14, Deposit 8, Maintenance 14, Entry 5, Use 16, Default 15, Termination 14, Sale 5), with Hawaii-specific ones: an off-island owner (on-island agent), ohana units and ADUs, condominium associations, general excise tax pass-through, Maui wildfire rent freeze, hurricanes and lava, tsunami and flood zones, military housing allowances and PCS orders, cesspools and rainwater catchment, lanai grilling, voucher incentives.
- **Result:** each scenario maps by script to one or more active HI rows (scenarios without a row: none). Rows added from the screen: `edu-no-well-testing-rule-hi` was confirmed with the main pass's catchment and cesspool battery (HI-S3-CATCHMENT-01: HRS § 340E-4.8 voluntary testing, HRS §§ 342D-72 and 342D-73 owner upgrade duty by 2050; no lease or disclosure rule) and `edu-lease-option-disclosure-hi` (lease with an option to buy).

## §17 Gap-discovery source 4 — outside-title search (rule 35)
- **Corpus:** the whole index (§1.1); the constitution was loaded before any battery; every run's 'legislature' control returned hits.
- **Constitution:** HI-K-TENANCY-01 (landlord, tenant, lease, rent, housing, dwelling: 15 constitutional hits) and HI-K-RIGHTS-01 (privacy, speech, arms, searches, discrimination, contract impairment: 11) were read hit by hit. No provision reaches private residential leases. Art. I, §§ 4 (speech), 6 (privacy), 7 (searches) and 17 (arms) bind the State; art. I, § 5 (equal protection, ancestry) binds the State and is cited only as background in `edu-fair-housing-hi`; art. I, § 13 (civil jury) is the basis of the jury-waiver row (`edu-no-jury-waiver-statute-hi`); art. XII (Hawaiian Home Lands) governs homestead leases outside ch. 521; art. XVI, § 13's plain-language duty binds government writings only (§4).
- **Found outside chs. 521, 666 and 515 and used in rows:** consumer and contract law (HRS chs. 480, 480D, 443B, 481 (§ 481-9.5 auto-renewal), 487A (plain language), 487J and 487R (Social Security numbers and records destruction), 487N (breach notice), 489E (electronic transactions), 490 (§ 490:3-506.5 dishonored checks), 478 (interest), 607 (§ 607-14 fees), 656 and 502 (statute of frauds and recording), 658A (arbitration), 651 and 392 (exemptions)); housing, emergency and land use (HRS chs. 127A (emergency rent and termination limits), 201H and 356D (housing programs, voucher incentives), 206E (HCDA), 205 and 46 (zoning and county powers), 514B, 421J, 514D, 514E (condominiums, planned communities, time shares), 508C and 508D (seller disclosures), 667 (foreclosure), 523A (unclaimed property)); civil rights and family (HRS chs. 368F (source of income), 586 and 604 (protective orders and harassment injunctions), 801G (address confidentiality), 657D (servicemembers), 846E (sex offender registry)); health and safety (HRS chs. 132 and 107 (fire and building codes), 328J (smoking), 329 (medical cannabis), 340E and 342D (water and cesspools), 342P (asbestos and lead), 321 and 322 (health)); taxes (HRS chs. 237 and 237D, including §§ 237-30.5 and 237D-8.5 for owner-manager rental collection agreements); criminal (HRS chs. 708, 711, 712 (trespass, noise, nuisance, drug premises), 134 (firearms)); utilities (HRS chs. 269 and 196); animals (HRS § 347-2.6); employment (HRS chs. 378, 387). The full list of 88 chapters relied on is computed from the notes by script.
- **Court rules:** §1.3.

## §18 Topic canvass (rules 27, 36)
- **Method:** seven slices (C1-C7), two agents at a time at most, each saving one JSON line per topic; briefed as §1.4; slice notes passed findings forward (plain language, the real-lease lead, catchment and cesspools, association rent demands, voucher incentives, the ch. 480D collection rule).
- **Answers (356 topics):** Confirmed absent 154, Present 142, Answered by main-pass row 59, Not applicable 1. 309 rows drafted by the canvass (14 lease clauses, 295 education rows), all in the delta. The one "Not applicable" topic (snow removal) still got an HI row from the main pass, so every topic has an HI row keyed to it (§8).
- **Main-pass decisions on the slices' questions:** §6.3.

## §19 Conformance-table entry
HI (2026-10-18), from this log's §§ 4, 6.1, 11, 12 and 14-18. It ran on SOP 1.74 under the usage budget and read every row section-open, so 79 is ✓. It offers an owner move-in end to a fixed term (`owner-occupancy-termination-hi`), a mid-term rent increase on notice (`rent-increase-midterm-hi`), a holdover charge within the twice-rent cap (`holdover-rate-hi`), an e-mail notice agreement that respects HRS § 489E-5(b) (`electronic-notice-hi`) and an employee-housing clause (`employee-housing-occupancy-hi`); it found the plain-language duty of HRS § 487A-1(a)(2), which reaches residential leases.

## Proposed SOP changes
- Rule 40: a reading filter on the formatting batteries must include "lessor", "lessee", "lease of space" and "residential purposes", not only landlord and tenant words; Hawaii's HRS § 487A-1(a)(2) says "lessor" and "lease of space to be occupied for residential purposes" and was hidden by a landlord/tenant filter until the real-lease lead surfaced it (§4).
- Rule 16: after the canvass, extract every "Section N ... is amended" sentence from the current session's acts by script and intersect it with every section the delta cites, not only with the chapters of the core act; Hawaii's chapter-pattern pass missed 2026 Acts 121 and 93, which changed text two rows relied on (§1.2).
- Rule 19: check by script that a battery whose positive failed is never cited as support, including in a note that says other runs "agree"; one Hawaii note cited a failed run that way and was fixed before the check.
- Rule 61: check by script that notes don't cite the state's working briefs ("HI-BRIEF §3"), which are not delivered; three canvass notes did, and were repointed to the log or the statute.
- Rule 33: a Wayback Machine copy needs a separate approval for every browser action; plan the per-line comparison of an archived lease into as few actions as possible, or record why it wasn't run (§15).
- Rule 21: Hawaii needed a citation form outside the kickoff list for the Rules of the District Courts ("Haw. Dist. Ct. R. 4"); kickoffs should list one for each court rule set the corpus or the browser covers.
- Rule 19: the battery log should store each positive snippet in full, not cut to 60 characters, so an unfiltered rerun can reuse it; six of Hawaii's unfiltered reruns failed their positives for that reason and were rerun.
- Rule 27: the assembler should flag rows from different canvass slices that cite the same statute and have near-identical bodyText; two Hawaii slices drafted the same HRS § 269-1 disclosure and only the independent check caught it.

## Proposed topic questions
- `plain-language`: Does a plain-language or consumer-contract statute reach residential leases and require the lease to be divided and captioned by sections? (Hawaii, HRS § 487A-1(a)(2).)
- `nonpayment-notice`: Does the nonpayment notice depend on a time-limited mediation program, and which parts of the notice survive the program's end? (Hawaii, HRS § 521-68; 2025 Haw. Sess. Laws Act 278, § 7.)
- `required-disclosures`: Does adding an option to buy turn the lease into a sale that triggers the seller disclosure statute? (Hawaii, HRS § 508D-1.)
- `entity-landlord-court-representation`: Does a court rule, rather than a statute, bar a non-attorney from appearing for an entity landlord? (Hawaii, Haw. Dist. Ct. R. 4.)
- `hoa`: May an association collect rent directly from the tenant when the owner is delinquent, and is the tenant's payment a defense to the owner's nonpayment case? (Hawaii, HRS §§ 514B-145, 421J-10.6.)

## Sync review (Claude Code, 2026-10-18)
- **Merge:** `merge-delta.py` against base 41f38cd: 335 new rows and 54 existing rows changed only in their HI tag and note segment (the four dormant rows only in notes; all stay off); 7,287 rows, byte-exact CRLF round trip. The delta's SHA-256 matched this log.
- **Edited after the last check (§13):** the six rows whose body changed after round 3 (`edu-no-algorithmic-rent-rule-hi`, `edu-no-alt-housing-duty-hi`, `edu-no-condemned-rent-bar-hi`, `edu-required-disclosures-hi`, `edu-no-tenant-rights-statement-hi`, `edu-stigmatized-property-hi`) read against HRS §§ 521-43, 521-64 and 521-21(f) and the sections they cite: no errors. The others changed only notes.
- **Statute spot-check:** HRS §§ 521-21(f), 521-33, 521-35, 521-42, 521-43, 521-44, 521-53, 521-68 and 521-71 against `security-deposit-return-hi`, `default-by-tenant-hi`, `landlords-access-hi` and `periodic-tenancy-notice-hi`: the clauses match.
- **One clause change (every-reading rule, SOP Part 5):** Hawaii was tagged on the shared `early-termination-ks`, whose fee is "one month's Rent ({{monthly_rent}}) or 30% of the remaining Rent due under the Term, whichever is greater". This log's own tag note found the 30% figure can exceed what a tenant who wrongfully quits owes (HRS § 521-70(d)), which HRS § 521-31(a) bars enlarging, and unconscionability (HRS § 521-75) is unread case law. New override `early-termination-hi`: a flat one month's Rent that ends liability for later Rent, Hawaii's wrongful-quitting rule in place of the shared "vacates or abandons ... without notifying" ground, and the statutory no-fee exits kept, as in `early-termination-ct`, `-ri`, `-vt`, `-de` and `-ak`. HI was untagged from `early-termination-ks`, whose HI note now points to the override.
- **Same-topic pairs:** none in the state filter.
- **Open items (§7):** no row is NEEDS_REVIEW; the case-law questions are stated in their rows with the cautious course, and the dated items (Maui proclamation through October 23, 2026; § 521-68 mediation regime to February 4, 2028; the June 30, 2027 and 2028 sunsets) are in the legal watch. Item 6 (a lease-created forfeiture ground such as a false application) stays a circle-back candidate.
- **Citations file:** `lease-clause-citations-HI.csv`, 385 rows (227 CITED, 156 CONFIRMED_ABSENT, 2 GENERIC: shared rows whose HI note cites no section). Eight citations to decimal sections not in the corpus listing (HRS §§ 46-15.21, 46-15.35, 235-110.51, 269-16.95, 663-1.53, 663-1.54, 663-1.56, 663-1.57) were left out of the file; the rows keep them.
- **Legal watch:** `legal-watch-hi.yml`, held until after August 19, 2028 (first run September 19, 2028, day 19 at 14:00 UTC); 972 sections keyed by bare number (`521-44`), queried as `"521-44" AND "Hawaii Revised Statutes"`; manual items for the dated law and for the rules, forms and handbook.
- **SOP 1.75:** all eight proposals adopted. Five topic questions added (356 topics). No new `{{variables}}`. §10's `edu-cares-act-notice` bodyText citation is noted in the backlog for the end-of-run consistency pass.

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

Taylor's decision 2026-11-20: compare the library's topic list with the uniform model laws (the 1972 Uniform Residential Landlord and Tenant Act, the Revised URLTA of 2015, and UCC § 3-311) and answer any topic they raise that the library lacked. Two did: checks marked 'paid in full' (`paid-in-full-payments`) and a general duty of good faith (`good-faith-obligation`). This jurisdiction's rows are `edu-paid-in-full-checks-hi` (NEEDS_REVIEW; Not yet read (official text unreachable from Claude Code; backlog)) and `edu-good-faith-obligation-hi` (NEEDS_REVIEW; Not yet read (official text unreachable from Claude Code; backlog)). Each was researched from official text by an independent agent; every quotation was machine-checked against the saved page and the quotes are in each row's notes. A row marked NEEDS_REVIEW waits on a read of the official text in Taylor's browser (backlog). 

### Browser read, 2026-11-21 (Claude Code)

The official text the shell could not reach overnight was read in Taylor's Chrome through Claude in Chrome, every quotation machine-checked against the saved text (`~/overnight-2026-11-20/browser/HI/`). Redrafted from it: `edu-paid-in-full-checks-hi`, now VERIFIED (HRS § 490:3-311; HRS § 490:1-308(b)); `edu-good-faith-obligation-hi`, now VERIFIED (HRS § 521-10).

## Topic-coverage pass (Claude Code, 2026-11-21)

Taylor's decision 2026-11-21: a per-jurisdiction count found that topics added by later-researched jurisdictions had been back-filled only in the 37 early states, so this jurisdiction had no row for 8 topic keys. Each was answered from official text in Taylor's Chrome through Claude in Chrome (the official site blocks the shell); every quotation was machine-checked against the saved page (`~/topic-coverage-2026-11-21/pages/HI/`), and the search record and quotes are in each row's notes. A new guard, `check-topic-coverage.py`, now fails any jurisdiction short of the full topic list.

- `communal-land-lease-approval`: Present. Row `edu-communal-land-lease-approval-hi` (VERIFIED; Hawaiian Homes Commission Act, 1920, §§ 207(a)-(b), 208(5)).
- `lease-registration`: Present. Row `edu-lease-registration-hi` (VERIFIED; HRS § 502-83).
- `special-district-representation`: Present. Row `edu-special-district-charges-hi` (VERIFIED; HRS § 46-80.1(a)-(c)).
- `student-housing`: Present. Row `edu-student-housing-hi` (VERIFIED; HRS § 521-7(2)).
- `farmland-hunting-rights`: Present. Row `edu-farmland-hunting-rights-hi` (VERIFIED; HRS § 183D-26).
- `limitation-of-actions`: Present. Row `edu-limitation-of-actions-hi` (VERIFIED; HRS §§ 657-1(1), 657-7).
- `trespass-notice`: Present. Row `edu-trespass-notice-hi` (VERIFIED; HRS §§ 708-800, 708-813, 708-815).
- `usufructuary-lessor`: Confirmed absent. Row `edu-no-usufructuary-lessor-hi` (VERIFIED; Absence: HRS ch. 521).

### Declined option, 2026-11-21 (Taylor's decision)

- `edu-no-subordination-clause` tagged here and in every jurisdiction: the library offers no clause subordinating the lease to a mortgage (rule 54 row); the tenant's foreclosure protection is the federal PTFA (`edu-ptfa-foreclosure-tenants`).

## Lead-paint applicability (Claude Code, 2026-11-21)

Uniform federal label correction (rule 62): the shared `lead-based-paint` is now CONDITIONAL/REQUIRED (it was REQUIRED), since the federal disclosure applies only to housing built before 1978; no text changed. The app now adds it automatically, locked, when the property was built before 1978 or its year built isn't entered, and leaves it off for 1978 or later (Taylor's decision 2026-11-21).

## Required-label correction (Claude Code, 2026-11-21)

Taylor's decision 2026-11-21: a clause is REQUIRED only when a statute requires it in the lease (SOP rule 56). Rows labeled REQUIRED whose research found no such statute (basis SERVES_LANDLORD or CONSTRAINED_TERM) are now RECOMMENDED; required text that applies only to some properties is CONDITIONAL/REQUIRED. No clause text changed. This jurisdiction's rows:

- `assistance-animal-accommodation` (REQUIRED to RECOMMENDED)
- `services-utilities-provided-ks-oh` (REQUIRED to RECOMMENDED)

## Required and Legal duty labels (Claude Code, 2026-11-22)

Taylor's decision 2026-11-22 (SOP 2.19, rule 56): a clause is REQUIRED only when the law requires the text in the lease itself; LEGAL_DUTY when the law requires the landlord to give the tenant the information but not in the lease (the clause is one way to do it); text required only if the landlord uses a term is CONSTRAINED. Each row below was read against its notes' statutory text; the reason is in the row. No clause text changed.

- `existing-condition-hi`: RECOMMENDED to LEGAL_DUTY
- `nonresident-owner-agent-hi`: CONDITIONAL to CONDITIONAL/REQUIRED
- `owner-manager-disclosure-hi`: REQUIRED to LEGAL_DUTY
- `excise-tax-number-disclosure-hi`: REQUIRED to LEGAL_DUTY
- `lease-copy-receipt-hi`: CONDITIONAL to LEGAL_DUTY

## Tags for situational clauses (Claude Code, 2026-11-22)

Taylor's decision 2026-11-22: every clause shows a tag. A clause that applies only in some situations now carries the label it has when it applies (SOP rule 56): Recommended where the research found no statute requiring it and it serves the landlord, Optional where it is a term the landlord chooses within the law's limits, Required or Legal duty where its notes' statute was read and requires it. No clause text changed.

- `rules-ia`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `rent-concession-wi`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `arbitration-agreement`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `extended-absence-notice-hi`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `tenant-death-designation-hi`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `electronic-notice-hi`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `holdover-rate-hi`: CONDITIONAL to CONDITIONAL/CONSTRAINED
- `tenant-repair-agreement-hi`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `tenant-caused-damage-hi`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `casualty-termination-hi`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `criminal-activity-hi`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `rent-increase-midterm-hi`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `unpaid-amounts-interest-hi`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `ev-charger-installation-hi`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `scheduled-grounds-service-hi`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `appliances-excluded-hi`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `disability-modification-restoration-hi`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `onsite-renewable-power-disclosure-hi`: CONDITIONAL to CONDITIONAL/CONSTRAINED
- `firearms-restriction-hi`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `owner-occupancy-termination-hi`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `automatic-renewal-hi`: CONDITIONAL to CONDITIONAL/CONSTRAINED
- `employee-housing-occupancy-hi`: CONDITIONAL to CONDITIONAL/RECOMMENDED

## Pet rent wording (Claude Code, 2026-11-22)

Taylor's decision 2026-11-22: the 2026-11-22 applicability read found that `pet-policy-hi` stated pet rent unconditionally, so a lease with an approved pet but no pet rent would state a pet rent of nothing. The pet rent is now 'if applicable', as most states' pet clauses already say. Uniform edit; no claim or condition changed (SOP rule 78). Pet clauses stay Recommended: a landlord includes one only by choosing it.

## Notes to the landlord moved out of clause text (Claude Code, 2026-11-24)

The bracketed note that opened each clause below was removed from its text, so it no longer prints in the lease; no lease term changed. A note saying when the clause fits is now its "Use when" line in `lease-clause-library/clause-guidance.csv`; a bare "[Optional.]" was dropped (the tag says it). Clauses: `rent-concession-wi`.

## Bracketed prompts cleared (Claude Code, 2026-11-27)

Taylor approved. Every bracket in this state's own clause text was handled as in Colorado's pilot: formatting moved to `docs/pdf-formatting.md`, a note to the landlord moved to the clause's "Use when" line, its education or a field's help, and a blank or choice became a `{{variable}}` asked under the clause. No lease term changed. Bracketed prompts cleared 2026-11-27 (23 clauses). Use when lines: e-mail notices in an electronically signed lease, the off-island owner's agent, scheduled grounds service, on-site renewable power, owner or family occupancy and automatic renewal (fixed term only), and employee housing. Existing fields now fill the amounts due at signing, the days of absence, the death representative, both e-mail addresses (stored), the returned-payment fee, the casualty repair and notice days, the mid-term increase notice (escalation_notice_days), approved pets, the interest demand days and rate, the yard tasks, excluded appliances, the owner-occupancy family member and notice, the month-to-month notice, the renewal term and notice, the landlord e-mail, and the employee's position, move-out days and charge; Hawaii help replaces other states' rules on several. The owner and manager disclosure prints the stored manager (or, with no managing agent, the owner) and the owner. New questions: whether the move-in inventory is attached or done on a date before move-in, the on-island agent, the general excise tax number, the yard service schedule, whether the rental is exempt from Hawaii's fair housing law (the "Landlord will not refuse" sentence prints only when it is not, as the bracket allowed), the on-site power rate and whether buying it is required, and the firearm rule (the two bracketed options word for word). Formatting: the paper-lease separate-agreement instruction for e-mail notices (HRS § 489E-5(b)) and the conspicuous printing of automatic renewal (HRS § 481-9.5). Education: the decline-without-effect rule for e-mail notices appended to edu-notice-delivery-hi. Limits read on data.capitol.hawaii.gov (the Legislature's data site; www.capitol.hawaii.gov returned 403 to the shell): returned-payment fee at most $30 (HRS § 490:3-506.5) and landlord month-to-month notice at least 45 days (HRS § 521-71(a)). In help only: the holdover cap of twice the monthly rent prorated daily (HRS § 521-71(e), a daily figure tied to the rent), and the drafting floors and caps (45 days for the mid-term increase and owner occupancy, 10 percent interest). Nothing held.

Clauses: `due-at-signing-hi`, `existing-condition-hi`, `extended-absence-notice-hi`, `tenant-death-designation-hi`, `electronic-notice-hi`, `returned-payments-hi`, `holdover-rate-hi`, `nonresident-owner-agent-hi`, `owner-manager-disclosure-hi`, `excise-tax-number-disclosure-hi`, `casualty-termination-hi`, `rent-increase-midterm-hi`, `pet-policy-hi`, `unpaid-amounts-interest-hi`, `scheduled-grounds-service-hi`, `appliances-excluded-hi`, `disability-modification-restoration-hi`, `onsite-renewable-power-disclosure-hi`, `firearms-restriction-hi`, `owner-occupancy-termination-hi`, `periodic-tenancy-notice-hi`, `automatic-renewal-hi`, `employee-housing-occupancy-hi`.

## Bracketed prompts cleared in shared clauses (Claude Code, 2026-11-27)

Taylor approved. Every bracket in the clauses this state shares with others was handled as in Colorado's pilot: formatting moved to `docs/pdf-formatting.md`, a note to the landlord moved to the clause's "Use when" line, its education or a field's help, and a blank or choice became a `{{variable}}` asked under the clause. No lease term changed. Shared clauses (one text tagged in several states): every bracket cleared so the text reads correctly in each tagged state. Blanks became existing variables wherever one meant the same thing (stored rent, payment, utility, parking, contact and guarantor data first), "Optional. Use only if" notes became Use when lines, and a choice became a pick-one whose wording is the bracket's own. Help that is one state's rule went to that state's help only (field_help with a state). Limits: Montana and Mississippi month-to-month (30) and week-to-week (7) floors on the periodic-tenancy notice, written from the statute quotes in the research notes and marked unread (mca.legmt.gov and Lexis not read this session). Every other number the brackets named (14, 30, 7) is a drafting choice, so it is help. Nothing held.

Clauses: `acceptable-payment-methods`, `utilities-paid-by-landlord`, `assigned-parking-space`, `lead-based-paint`, `utility-allowance-cap-co`, `storage-space-ks-oh-ca`, `rules-ia`, `rent-concession-wi`, `rent-installments-or`, `arbitration-agreement`, `tenant-repair-agreement-hi`, `ev-charger-installation-hi`, `lease-copy-receipt-hi`.


## 2026-11-27: fair housing exemption worked out from facts (Claude Code; Taylor's decision 2026-11-27)

Taylor's decision: ask the facts a legal conclusion turns on, never the conclusion. `disability-modification-restoration-hi` asked "Is this rental exempt from the state's fair housing law?". Read HRS § 515-4 on data.capitol.hawaii.gov the same day: § 515-3 does not apply "(1) To the rental of a housing accommodation in a building which contains housing accommodations for not more than two families living independently of each other if the owner or lessor resides in one of the housing accommodations; or (2) To the rental of a room or up to four rooms in a housing accommodation by an owner or lessor if the owner or lessor resides in the housing accommodation." The app now reads the property type, unit count and "owner lives in the building": when they don't show subsection (a)'s exemption (or aren't answered), the accommodation promise prints without a question. Only when they show it is the landlord asked whether to include the promise anyway, with including it as the cautious choice, since federal fair housing law may still require modifications and accommodations.

## Smoking policy picked on the property (Claude Code, 2026-11-28)

Taylor, 2026-11-28: the property page asks the smoking policy once (smoke-free, designated areas, or allowed), and each lease gets the matching version. Added `smoking-designated-areas-hi` (Recommended): its smoke-free version word for word except where smoking is allowed, plus 'Smoking in a listed area is still not permitted where the law prohibits it.' The smoke-free version is now the default of the same pick-one group (a choice_group added to it; text unchanged). Research basis: this jurisdiction's smoking-policy and cannabis education rows; none ties a landlord's power to limit smoking to a total ban. This jurisdiction's own smoking law is named in the help line under 'Where is smoking allowed?' (from its education row).

## No Pets clause and pets at signing (Claude Code, 2026-11-29)

Taylor, 2026-11-29: the property page asks "Are pets allowed at this property?" once, like Smoking. No picks the new `no-pets` (Recommended): "Tenant will not keep any animal at the property, and will not let an occupant or guest bring or keep one there, even for a short time, unless Landlord first agrees in writing. This Section does not apply to a service animal or other assistance animal." Before it, nothing in the library restricted pets at a property that allows none. Research basis: this jurisdiction's pet-policy education rows; none bars a no-pets term in a private rental. It is hidden for federally assisted housing for the elderly or handicapped (12 U.S.C. § 1701r-1(a), read 2026-11-29). Yes picks the Pets clause (`pet-policy-hi`), whose wording now follows each tenant's "Does this tenant have pets?" answer: with a pet, the approved pets and the pet deposit, fee and rent sentences print as before; with none, those sentences are left out and the clause says no pet is approved at the start of the Lease and a later pet needs Landlord's written approval, with any pet rent, fee or deposit stated in that writing. No other text changed.

## Scheduled rent changes from the Rent card (Claude Code, 2026-11-29)

Taylor's decision 2026-11-29: variable rent, a table of rent changes on the lease's Rent card (base rent only, amounts and dates fixed at signing), Colorado first and then each place once its law is read.

Tagged the shared `rent-escalation-la` (Scheduled Rent Changes). 'The landlord and tenant may agree to any consideration, not otherwise prohibited by law, as rent.' (HRS § 521-21(a), read on data.capitol.hawaii.gov 2026-11-29). The 45- and 15-day notices (§ 521-21(d)-(e)) are written for month-to-month and shorter tenancies, not a step inside a fixed term. Emergency rule: HRS § 127A-30(b) lets 'rent increases ... contained in a written instrument that was signed by the tenant before the declaration' take place; a lease signed during a declared emergency (such as Maui's continuing wildfire proclamations, which hold Maui rents at August 9, 2023 levels except under an instrument signed before then) can't rely on that, so edu-emergency-rent-freeze-hi carries the warning (the app holds no proclamation data). Retaliation (§ 521-74) is not table-testable. The table's Yes hides rent-increase-midterm-hi (raise on notice).

`edu-rent-increase-notice-hi` gained a closing pointer to the Rent card's table.

The shared Scheduled Rent Changes clause (`rent-escalation-la`): uniform edit 2026-11-29 (Claude Code): the exception now reads 'passes on changes in taxes, insurance or utility costs' (was 'increases'), because Illinois' prescribed lessee property-tax form (lessee-property-tax-liability-il, 35 ILCS 200/15-175) adjusts Monthly Rent up or down with the taxes; a pass-through that lowers the rent is covered too. Nothing else changed; checked against each tagged state.

## Follow-up fixes from the variable-rent research (Claude Code, 2026-11-29)

Maui wildfire proclamation updated in `edu-emergency-rent-freeze-hi`, `edu-disaster-displaced-guests-hi` and `edu-emergency-termination-limits-hi`: the Thirty-Fourth (November 6, 2026, through December 15, 2026) replaces the Thirty-Second; read from governor.hawaii.gov (PDF read by OCR). The rent limit, the hotel-stay order and the statewide suspension of HRS § 127A-30 are unchanged.

## Shared clause added: `deposit-carryover-renewal` (Claude Code, 2026-12-04)

"Deposit Carried Over From the Earlier Lease", Recommended, tagged in all 56 places: on a lease made with "Renew this lease", the deposits held under the earlier lease carry over to it. A contract term with no statutory text; checked against this place's deposit-at-renewal row in `docs/renewal-research.md` (official text read 2026-12-04). The row's notes list the places whose return clock may start at the old lease's end.


## Re-renting after abandonment clause added (Claude Code, 2026-12-05)

`reletting-after-abandonment-hi`, "Re-Renting After Abandonment", Recommended (rule 54 option), Default & Termination. Taylor's decision 2026-12-05 ("All 53 places now"): Colorado's education advises a re-letting clause and the library had one only in CA, MS and MI. If the tenant abandons the property during the term, the landlord may retake possession as the law allows and makes reasonable efforts to re-rent; the tenant stays liable as the rent comes due, as this place's law allows, with no acceleration, and the last sentence keeps any early-termination right the law gives. Read from official text 2026-12-05 (`~/abandonment-research/`), two independent check rounds (round 2: no serious issue; its minor fixes applied and read at merge, rule 80). The row's notes give each sentence's basis. Hidden on a month-to-month lease (pickerRules.js).

## 2026-12-08: shared clauses, a long sentence split (Claude Code)

- `tenant-maintenance`, `addendum-precedence`, `fire-safety-grilling`: one sentence over 50 words split in two for Connecticut's plain-language law (Conn. Gen. Stat. § 42-152); the same words and conditions, so nothing changes for this state (uniform shared edit, SOP rule 78).

---

## 2026-12-08: paragraphs and lists (Claude Code; Taylor: "Do all of it")

- Long text laid out for reading: 233 education rows and 27 lease clauses tagged here now break into paragraphs, and a numbered list inside one sentence prints one item per line. Only line breaks (and a "- " list marker in education) were added: each row's words are identical to before once spacing is ignored, checked row by row (uniform shared edit, SOP rule 78). Clauses the law formats or prints separately (`clauseFormatting.js`) were left as they were.

---

## 2026-12-11: e-mail notice agreement (notifications part 4)

For the lease page's "Will you and the tenants send notices to each other by e-mail?" (`docs/notifications.md`, "E-mail notice agreement"; per-place delivery rules in `backend/src/lib/noticeDeliveryRules.js`), drafted by Claude Code from the statute reads in `~/notice-delivery-research/` (reads-1.md, reads-2.md, drafting-notes.md) and merged with `merge-delta.py`:
- New row `electronic-notice-addendum-hi` (E-mail Notices Addendum), VERIFIED 2026-12-11; controlling sections and quotes in its notes.

## 2026-12-17: first and last month (Claude Code; Taylor's design)

- Last month's rent may not be collected at the start of a tenancy here (this place's VERIFIED rows), so the app doesn't ask and no clause is tagged.
- New shared clause `partial-first-month`, "Rent for a Partial First Month", CONDITIONAL/RECOMMENDED: states how the days before the first full month are charged (prorated, full or free). A contract term with no statutory text.
