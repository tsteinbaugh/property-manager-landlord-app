# Lease clause decision log — Northern Mariana Islands (MP, jurisdiction #56)
- **Pass:** run 2026-10-23 in one chat, the Commonwealth's only Desktop chat (rule 8). The session resumed three times after context summaries; every working file survived. No earlier MP output existed: no row in the master named MP or carried an `-mp` id.
- **Jurisdiction:** the Commonwealth of the Northern Mariana Islands (CNMI), a U.S. commonwealth in political union under the Covenant. Rows say "the Commonwealth" or "Northern Mariana Islands law", never "state law". Islands: Saipan, Tinian and Aguiguan, Rota (three senatorial districts with their own local laws).
- **Inputs (SHA-256):**
  - `lease-clauses.csv` 42ee655c6f4850f80b3b26369f749adb39d4028ec5bf873b9ea4e4ab486af36b (29,671,179 bytes)
  - `lease-clause-sop.md` 166458ad5e283bd858ccf238482807758d6024c4fa870d8decb2b01ca197b2c4 (SOP v1.83)
  - `lease-clause-topics.md` 51e2a564ba65803714a15da4cda3c6e7fc43eca4aed6142a31cd2e7c83de27cd (364 topics)
  - `KICKOFF-PROMPT.md` 4fe9b34850e2a9bad0966dcf5b9d4086369f1c89644169e4be9d3cc0ce549423
  - `log-format-example.md` 72f46c69065ab94a35b8ce26b77e819ad63ef8356c2b415e1d6a58a0a7234120
  - `corpus-MP-20261023.tar.xz` 45014d70…9653 (matches its `.sha256` file)
- **Outputs:** `lease-clauses-MP-delta.csv` (472 rows: 384 new MP rows (18 lease clauses, 366 education rows) and 88 shared rows tagged MP) and this log.

## §0 Completion table
| Step | Status | Where |
|---|---|---|
| Step A — confirm files, counts, corpus (rules 23, 24) | Done | §1.1 |
| Currency (rule 16) | Done | §1.2 |
| Constitution, Covenant, court rules, regulations (rules 21, 35, 39) | Done | §1.3 |
| Batteries with controls (rule 19) | Done | §1.5 |
| Tag-first screen of all 1,441 active lease clauses and `edu-cares-act-notice` (rules 26-28) | Done | §2 |
| New rows (rules 55-64) | Done | §3 |
| Formatting and placement (rule 40) | Done | §4 |
| Dormant rows (rule 25) | Done — none | §5 |
| Optional clauses (rule 54) and questions to Taylor (rule 76) | Done | §6 |
| Gap-discovery source 1 — statute walk | Done | §14 |
| Gap-discovery source 2 — real-lease comparison | Done | §15 |
| Gap-discovery source 3 — landlord-scenario screen | Done | §16 |
| Gap-discovery source 4 — outside-title search | Done | §17 |
| Topic canvass, all 364 topics (rules 27, 36) | Done | §18 |
| Step D screens (rules 40-53) | Done | §11 |
| Other Step C screens (rules 29-39) | Done | §12 |
| Integrity checks and pointer check (rule 71) | Done | §8 |
| Independent check (rule 80) | Done | §13 |
| Delta CSV and log delivered (rules 70-75) | Done | this log |

## §1 Sources, currency and corpus (rules 16, 19, 24)
### §1.1 Channel
- **Step A (rule 23):** the attached `lease-clauses.csv` has SHA-256 42ee655c…af36b, 29,671,179 bytes, CRLF row ends (10,373 CRLF; 10,600 LF counting line breaks inside quoted fields), no BOM and 17 columns (`id, group, title, states, is_active, supersedes, bodyText, rule_type, content_type, verification_status, notes, effective_from, last_checked, choice_group, is_default, topic_key, lease_clause_basis`).
  - It has 10,372 rows, 10,262 active: 1,441 lease clauses and 8,821 education rows. Every per-state count matches the kickoff (script). No row names MP; no id ends `-mp`.
  - Working copies of every input were made first (rule 23 VI 1); the originals were not edited.
- **Own request to the official site first (kickoff corpus branch):** WebFetch reached https://cnmilaw.gov/ (home page, 2026-10-23) but returns model summaries only (rule 12: a lead, never text); the shell's `curl` is refused by the egress proxy (CONNECT 403). So the reading channel is the attached corpus, checked as follows.
- **Corpus hash and contents (rule 24):** the tar's SHA-256 matches its `.sha256` file. I reproduced `verify_mp.py`'s check in my own script rather than running the shipped script: 9,985 files match the manifest; 7,462 PDFs are listed but not shipped (text only); 0 problems; the 5 unlisted files are the manifests, README, `code-tree.jsonl` and `verify_mp.py`.
- **Completeness against the site's indexes:**
  - **Code:** walked the raw code-tree JSON from the 10 title roots on the site's `/commonwealth-code` page (ids 1, 1515, 2543, 3350, 5460, 5919, 6656, 6855, 7305, 7620): 8,493 nodes, 1,305 children files, none missing; equal to `code-tree.jsonl` (0 diff). 7,196 PDF nodes, 7,189 unique URLs (7 nodes share a PDF); all 7,189 in the manifest with HTTP 200 and a text file. 38 texts are under 200 bytes (reserved/repealed or scans); 2 PDFs are malformed with no text (1 CMC § 2656, DLNR permit simplification; 1 CMC § 6423 [Reserved]) — neither relevant. 26 files are chapter- or article-level PDFs kept whole as units.
  - **Public laws:** the 20th-24th Legislature index pages link 92+44+34+34+41 = 245 PL PDFs, all in the manifest (250 PL entries counting 2026 re-uploads); the 24th Legislature page reads "41 public laws · 2025–Present".
  - **NMIAC:** 291 chapter pages, 284 chapter PDFs. Five "admincode-amended" PDFs linked from chapter pages are not in the corpus (20-40.9 Captive Insurance, 40-40 Ports personnel, 85-20.1 Animal Quarantine, 85-60.1 Farm Equipment, 90-20 MVA Procurement); none reaches residential leasing.
  - **Court rules:** the Commission's page lists 38 current and 5 archived rule sets; the corpus has all 43. No small-claims rules on that page (small claims is Com. R. Civ. P. 83, 2014, kept in force by the note to NMI R. Civ. P. 83; the dollar limit is $5,000 under order 2015-ADM-0003-RUL; the corpus file still also prints the replaced $3,000 text).
- **Browser (Taylor approved, §6.2 Q1):** in the built-in browser on Taylor's computer, in-page fetch plus `crypto.subtle` SHA-256 (2026-10-23T16:06:58Z): nine Code PDFs byte-identical to the manifest — 2 CMC §§ 40103, 40203, 40204, 40205; 4 CMC §§ 5105, 5142, 5171; 7 CMC § 3401; and 1 CMC § 2001 (unshipped, 250,503 bytes). A whole-PDF byte match proves the section text (rule 24, AK 1). The Judiciary's forms page lists 12 forms, none for landlord-tenant or small claims.
- **Sources fetched outside the corpus (for the next corpus):**
  - Governor's executive orders (governor.cnmi.gov, PDFs hashed in the browser, text from pdf.js 4.4.168): EO 2026-005 (price freeze, Apr. 11, 2026; PDF 85ca9f95…), EO 2026-020 (Sept. 23, 2026: freeze rescinded for Saipan and Tinian, continued for Rota under EO 2026-012; PDF cd40085f…), EO 2026-004 (significant emergency, Typhoon Sinlaku; PDF 5865f136…; read whole, no housing provision). EO 2026-006 (renewal; scanned, page 1 read on screen, page 2 not rendered) and EO 2026-007 (CUC contracts; scanned, not read). EO 2026-012 (Typhoon Bavi emergency) is not posted on the site.
  - Federal law, three batches (Taylor approved each; §6.2 Q2, Q3), from govinfo's U.S. Code link service (2024 edition) and eCFR section pages (current to 10/21/2026): 42 U.S.C. §§ 3602, 3603, 3604, 3607, 3617; 42 U.S.C. § 4852d, § 4851b(27); 40 C.F.R. §§ 745.101, 745.113(b); 15 U.S.C. § 2602(16); 15 U.S.C. § 9058; 50 U.S.C. §§ 3911, 3931(b), 3951, 3955; 34 U.S.C. § 12491(a)-(e); 15 U.S.C. §§ 7001(a)-(c), 7003, 7006; 47 C.F.R. § 1.4000(a)(1); 15 U.S.C. §§ 1, 3; 15 U.S.C. §§ 1681a(b)-(c), (n), 1681m(a), 1681s-2(a)(1)(A)-(D), 1681w(a); 16 C.F.R. § 682.3; 11 U.S.C. § 362(a)(1)-(3), (b)(22)-(23), § 365(d)(1); 12 U.S.C. § 5220 note (Protecting Tenants at Foreclosure Act); 21 U.S.C. § 812(b)(1); 21 C.F.R. § 1308.11(d) intro, (d)(23); 24 C.F.R. §§ 5.100 ("Drug", "Drug-related criminal activity"), 8.23, 100.203, 100.204, 982.308, 982.310, 982.404(a)-(b).
  - International Fire Code excerpts adopted by NMIAC § 72-10-855 (codes.iccsafe.org free view): 2024 edition §§ 907.2.11, 915.1-915.2.2, 915.6, 1101.1-1101.2, 1103.8-1103.9; 2027 edition ("Version: Sep 2026") §§ 907.2.11.2, 915.1-915.2, 915.2.4-915.3, 1103.8-1103.9.
  - **Proof method for these texts:** the folder-access request to save browser downloads was refused by the auto-mode classifier, so each text was transcribed from the browser's output and proved by equality of the SHA-256 of the whitespace-collapsed saved file with the SHA-256 the browser computed of the same slice of the page (every file matched; manifests in `corpus/federal/MANIFEST.md` and `corpus/outside/README.md`). This is weaker than a byte copy (proposed SOP change).

### §1.2 Currency and dated versions (rule 16)
- **Live site (2026-10-23, browser):** the 24th Legislature's public-law list ends at PL 24-41 (no newer law); the latest PL cited in the Code's update table is PL 24-36 (Aug. 6, 2026). The Code's amended-section PDFs are dated through 2026-10-01. The site prints no single currency statement; currency rests on each section's Source line and the PL texts.
- **Currency screen (script, `scripts/currency.py`, over every delivered row and MP segment):** 538 Code sections cited. For each, the public laws of the 20th-24th Legislatures (2016-2026) that name it near an amending verb were listed and compared with the section's full Source line. Every amending PL is already in the Source line (compiled), except mentions that don't amend: PL 20-05 (names 2 CMC § 7131 in a homestead amendment), PL 22-28 (names 4 CMC § 1202 in a tax-credit section), PL 20-33, 20-56, 21-05 (name 4 CMC § 1301 in earmark, findings and a new § 1310), and PL 21-05's "4 CMC § 5301 2 (e)" (a mis-split cite to the Cannabis Act's § 53012(e), not the usury chapter).
- **Recent acts relied on:** PL 24-08 (Aug. 5, 2025; 6 CMC § 1314 voyeurism, reenacted), PL 24-22 (Jan. 8, 2026; Cottage Food Act, 3 CMC §§ 27101-27105), PL 24-27 (Mar. 18, 2026; 4 CMC § 4205), PL 24-05 (July 22, 2025; 4 CMC §§ 1402, 1933), PL 24-36 (Aug. 6, 2026; 6 CMC § 10101(y)(7)). Each is compiled in its section's Source line. The Holdover Tenancy Act (PL 10-67), the deposit act (PL 14-65) and the price-freeze act (PL 10-17; PL 19-03) have no later amendment.
- **Public-law text cleaning:** the PL texts print bill line numbers and a running "Public Law No." header inside sentences, so phrase searches could miss them (found by canvass C2: MP-C2-025 missed PL 24-22; MP-C2-059 found it). The loader now strips both before searching. Every logged battery that touched PLs was re-run over old and new text: 8 batteries change; every new hit was read and none is relevant (bond refunding, budget organisation codes, a support-order section, a CPA fund amendment's "as follows:"); 2 lost hits were line-number artefacts.
- **Regulations:** NMIAC chapters as compiled by the Commission (each chapter carries its own compilation date; e.g. ch. 100-90 June 28, 2019; ch. 72-10 May 28, 2018; ch. 145-70 Aug. 15, 2025). Commonwealth Register issues after each chapter's compilation date were not screened (§7).
- **Governor's orders:** EO 2026-020 (Sept. 23, 2026) lifted the EO 2026-005 price freeze for Saipan and Tinian and continued it for Rota under EO 2026-012 (Typhoon Bavi). EO 2026-012 and any renewal were not reached, and a significant-emergency declaration ends after thirty days unless renewed (1 CMC § 20144(g)(2)), so rows treat the Rota freeze's status after the pass date as unconfirmed (class decision 11; §7).
- **International Fire Code:** NMIAC § 72-10-855 adopts 'The most up to date version'; the 2027 edition is now published; whether that picks it up without new rulemaking is unsettled, and rows give both editions where they differ.

### §1.3 Constitution, Covenant, court rules and administrative rules (rules 21, 35, 39)
- **Constitution:** read whole (operative text, split into articles and sections by script; art. IV uses "Section N." and was split separately). Provisions bearing on leasing: art. XII (land alienation; class decision 7), art. I, § 6 (civil rights) and § 10 (privacy) — reach to private landlords: case law not searched; art. III, § 10 (emergency powers "as provided by law"); art. X, § 5 (no general Commonwealth real property tax); art. XI (public lands); art. XXII, § 3 (official languages; government documents only).
- **Covenant:** § 501, § 502(a)(2) (federal laws applicable to Guam and of general application to the States apply), § 805 (land alienation), § 802(a) (military leases).
- **Court rules:** NMI R. Civ. P. (2019) read for time computation (Rule 6), stays (Rule 62), small claims (former Com. R. Civ. P. 83); NMI R. ADR 1(c)(2) excludes Holdover Tenancy Act actions; fee schedule (rule R18). No court rule asks for a CARES Act statement (MP-M-CARES01). Rule 39 screen: the court rules impose no landlord pre-filing condition beyond the statute's notices; federal pre-filing conditions (SCRA affidavit, 50 U.S.C. § 3931(b); CARES Act notice) are in their rows.
- **Regulations:** NMIAC searched in every battery; regulations relied on include NMIAC ch. 155-10.1 (Building Safety; § 155-10.1-335 annual certificate), ch. 72-10 (fire), ch. 100-70, 100-80, 100-90 (NMHC programs), ch. 140-20.1 (sanitation), ch. 50-10, 50-30 (CUC), ch. 65-70 (pesticides), ch. 80-20.1 (labor housing), ch. 180-10.3 (cannabis home grow). No regulations implement the deposit act (4 CMC § 5172; MP-M-DEP01) or the CFHA (2 CMC § 40113; MP-M-WALK01).

### §1.4 Agents and usage
- **Usage budget (kickoff):** large files were read by script. At most two agents ran at a time throughout: two triage helpers (TA, TB), seven canvass helpers (C1-C7), then brief resumptions of C1-C5 for federal and fire-code fix-ups (one at a time, counted against the limit), then the independent check, one agent per round.
- **Helpers' scratch folders:** each helper worked in its own folder (`work/TA`, `work/TB`, `work/C1`-`work/C7`) and saved after every clause or topic; none was interrupted. Their final reports were saved by the main pass in `work/reports/`.
- **Research mode** was not used: no rule 9 trigger arose.
- **Generators frozen** at 2026-10-23T20:09:10Z when the independent check started; every later change is a once-only erratum (`work/errata.jsonl`), except new rows added from gap discovery, each included in the next check round (§13).

### §1.5 Batteries (rule 19)
- **Engine:** local regex over the corpus (`scripts/mplib.py`), whitespace collapsed, quotes straightened, hyphenated line breaks rejoined, PL line numbers stripped; every run has a nonsense control (`zqxjvbwk`, always 0), a must-hit control (`\bCommonwealth\b`) and named positives (a real unit and snippet, or a synthetic statute-style sentence); a heading-only list catches units whose heading but not body matches. A failed positive is recorded and the battery re-run under a new number; the failed run is cited only with its disclosure. Battery citations in notes are generated from the saved log (`mplib.cite`).
- **Count:** 557 batteries: C1 69, C2 62, C3 52, C4 96, C5 85, C6 70, C7 65, K2 1, K3 2, M 44, TA 7, TB 4. 67 recorded a failed positive; each was re-run under a new number or is cited only with its disclosure (checked by script, §8).
- **Positive-less runs repaired:** ten main-pass runs had been logged with no positive (MP-M-F01, F03, F04, F07, F13-F16, BL02, TAG06); each was re-run with positives (F17-F24, BL03, TAG07) and returned the same units; the one delivered citation of TAG06 now cites TAG07.

## §2 Tag-first results (rules 26-28)
- **Scope:** all 1,441 active lease clauses. The 126 shared and blank-states clauses were read one by one in the main pass against Commonwealth law (`work/tagscreen.tsv`); the 1,315 single-state clauses went to triage (§2.3); the federal education row `edu-cares-act-notice` was screened at the kickoff's request.
- **Result:** 88 rows tagged MP as written: 79 of the 126 shared clauses, 8 single-state clauses from triage, and `edu-cares-act-notice`; 7 shared clauses overridden by MP clauses; 13 not tagged with reasons; 27 not applicable (variants answered elsewhere or rules that can't arise).
- **Fee screens (kickoff, rule 26):** `keys` — no closed fee list and no domestic-violence lock-change rule that binds landlords (MP-M-TAG03, MP-M-TAG05; 6 CMC § 4109(b)(8) counts an adult domestic-violence victim's lock and security costs as restitution a court may order of an offender); `hoa-compliance` — the Condominium Act lets the association 'levy reasonable fines' after notice and hearing (2 CMC § 6302) and no rule bars passing a tenant-caused fine to the tenant (MP-M-TAG04, MP-M-TAG07). Customer-choice payment law: none (MP-M-TAG01; only legal tender, 4 CMC § 1801), so certified-funds-after-returned-payment sentences are lawful. Every shared clause whose only figure is "the maximum/the time required by applicable law" was treated as an override candidate (AS 5): `returned-payments` and `security-deposit-return` were overridden.

### §2.1 Tagged MP as written (88)
`acceptable-payment-methods`, `addendum-precedence`, `animal-care-access-vi`, `appliances-excluded-la`, `appliances-included`, `application-of-payments`, `assigned-parking-space`, `assistance-animal-accommodation`, `association-approval-la`, `cannabis-restrictions-ak`, `carpet-cleaning-ar`, `common-area-use`, `criminal-activity-ky`, `default-by-tenant`, `detector-care-la`, `due-at-signing`, `early-termination-ks`, `edu-cares-act-notice`, `electronic-notice-ma`, `electronic-signatures`, `eminent-domain-vi`, `entire-agreement`, `ev-charger-installation-hi`, `existing-condition`, `extended-absence-notice-ks`, `fees-and-charges-vi`, `fire-safety-grilling`, `furnishings-included-la`, `guaranty-as`, `guest-policy`, `guest-policy-day-limit`, `hoa-compliance`, `improvements-ownership-la`, `informal-dispute-resolution-or`, `inspection-rights`, `joint-liability`, `keys`, `landlord-maintenance`, `landlord-self-cure-as`, `landlords-access`, `landscaping-irrigation`, `late-fee`, `lead-based-paint`, `lease-copy-receipt-hi`, `move-in-condition-report-as`, `no-alterations`, `no-disturbance`, `no-liens-ar`, `no-sublet-assign`, `nonrefundable-fees-wv`, `notices`, `owner-occupancy-termination-ar`, `parking-ks-oh-ca`, `parking-vehicle-rules`, `permitted-occupants`, `pest-cooperation-pr`, `pet-insurance-requirement`, `pet-policy-or`, `possession-delay`, `prohibited-acts-renter-wy`, `prompt-payment-discount-la`, `rent-concession-wi`, `rent-installments-or`, `rent-payment`, `residential-use-only`, `returned-payments-ky`, `rules-ia`, `scheduled-services-entry-la`, `security-deposit-no-interest-pr`, `security-deposit-use`, `services-utilities-provided-ks-oh`, `severability`, `showing-notice-la`, `smoking-policy`, `storage-space-ks-oh-ca`, `surrender-end-of-term-ks-ne`, `tenant-caused-damage-nm`, `tenant-caused-fines-as`, `tenant-death-contact-nh`, `tenant-forward-proceedings-ca`, `tenant-maintenance`, `tenant-repair-agreement-pr`, `tenants-property-insurance-ks-oh-ca`, `utilities-paid-by-landlord`, `utilities-responsibility`, `utility-allowance-cap-co`, `utility-payment-evidence`, `utility-service-continuity`.
Each tag's reason is in its " | MP: …" notes segment.

### §2.2 Class decisions, and clauses read in the main pass and not tagged
**Class decisions** (cited in delivered notes as "log §2.2 class decision N"):
1. **No general residential landlord-tenant act.** The Holdover Tenancy Act (2 CMC §§ 40201-40210) is the only landlord-tenant chapter, and § 40201 keeps the parties free to 'create additional rights, duties, and obligations in and by virtue of a rental agreement'. A shared clause that only sets contract terms is lawful unless some other written law (or the cautious Restatement course in 2) cuts against it. A topic is "Present" only where a Commonwealth statute, regulation, court rule, constitutional provision or federal law that reaches the CNMI says something on it.
2. **Rules of decision (7 CMC § 3401).** Where no written law speaks, the Restatements are the rules of decision, but only 'in the absence of written law or local customary law to the contrary' (7 CMC § 3401); local custom (for example the customary land rules in 8 CMC §§ 2902-2905) prevails over them. The Restatement (Second) of Property: Landlord and Tenant was not read (not in the corpus) and case law was not searched. Cautious course in rows: assume a residential landlord owes a duty to keep the dwelling fit to live in, may not retaliate against a tenant for lawful complaints, and can't rely on a lease clause that waives either or that exempts the landlord from liability for its own negligence. Rows say "Restatement not read; case law not searched". Never describe Restatement content as read or quote it.
3. **Deposits (4 CMC § 5171).** Treat every landlord as a "business" covered by § 5171 (cautious; "business" undefined in § 5171; the tax title's definition, 'any regular and continuous activity carried on by a person for the purpose of earning a profit' (4 CMC § 1103(b)), points the same way for a landlord who rents for profit; NMIAC § 155-10.1-335 treats residential rentals as commercial occupancies). Refund 'the balance of the security deposit within ten days after the property is returned' — ten calendar days (operative text; the Commission comment's findings say business days; NMI R. Civ. P. 6(a)(1)(D)'s weekend exclusion for periods of 10 days or less may apply in court, but the cheaper error is calendar days). Fine up to $1,000 per violation (§ 5173). No other deposit rule (cap, interest, account, itemization, deduction list, walk-through) — each needs its own battery before a confirmed-absent row. A shared clause whose only figure is "the time required by applicable law" gets an MP override stating ten days (AS 5).
4. **Termination and default notices.** Periodic tenancies end on written notice before the end of a period: year 60 days, quarter 30, month 15, week 7 (§ 40203) 'Unless otherwise agreed' — a lease may set a different period. Nonpayment: three days' written notice containing a statement 'in substantially the following form' (the statutory text), served by hand delivery or by leaving a copy at the premises if the tenant is absent (§ 40204(b)); the lease is not invited to change the form, period or service. Other material breaches: the lease may set its own cure period and notice method; if it is silent, 15 days' written notice to cure or quit, hand-delivered or left at the premises (§ 40204(c)). No rule makes any ground "no-cure" except the end of the term (§ 40204(a)). Holdover after termination without permission: double the rent for the period of refusal (§ 40205). The prevailing party 'may recover reasonable court costs, including attorney's fees, from the nonprevailing party' in any civil action under the chapter (§ 40209). The statutory route to possession is the Superior Court summary procedure: the landlord 'may recover possession of the premises in the manner provided in 2 CMC § 40206' (§ 40205), and § 40201 keeps other rights 'in addition'. No statute authorizes self-help; whether the common law allows it is a Restatement and case-law question not read. Cautious course in rows: recover possession only through the court and never lock out, remove belongings or cut utilities.
5. **Discrimination.** CFHA classes (2 CMC § 40103): race, color, religion, sex, familial status, marital status, disability, national origin; exemptions § 40102(b), § 40106. Plus, cautiously, 4 CMC § 5120 for every landlord (treated as a "merchant"): also creed, age, ethnic background, citizenship, place of birth or residence. Federal FHA (42 U.S.C. § 3604; "State" includes territories, § 3602(g)). Shared clauses that screen or set terms by any of these are untagged. Senior housing: the CFHA (2 CMC § 40106(b)) and the federal FHA (42 U.S.C. § 3607(b)) exempt qualifying 55+/62+ housing from the familial-status rules, but § 5120 bars a merchant's age discrimination with no such exception; cautious course: don't restrict by age without advice (case law not searched). No NMHC regulation implementing § 40106(b)(2)(iii) was found.
6. **Consumer Protection Act (4 CMC §§ 5101-5123) treated as reaching residential leasing** (cautious; "commerce" includes property 'real, personal'; case law not searched). A clause must not 'Represent[] that a transaction confers or involves rights, remedies, or obligations which it does not confer or involve, or which are prohibited by law' (§ 5105(bb)) and must not be 'an unconscionable provision' (§ 5105(gg)). So a shared clause that misstates a tenant's rights under CNMI or federal law, or a one-sided penalty a court could call unconscionable, is untagged or overridden. Private action: actual damages, equal liquidated damages for wilful violations, fees (§ 5112).
7. **Land alienation (N.M.I. Const. art. XII).** Any person may take a residential lease of 55 years or less including renewal rights. A lease clause giving a tenant renewal or extension rights that could carry the total over 55 years, or a purchase option or right of first refusal on a freehold, works for a non-NMD tenant only as far as Art. XII allows; such a transaction 'shall be void'. Shared option/renewal clauses are tagged only if their total term can't exceed 55 years and they grant no freehold; any purchase-option clause carries an NMD condition. A landlord corporation or an LLC is irrelevant to an ordinary lease (the restriction is on acquisition, i.e. the tenant's side).
8. **Writing and recording (2 CMC §§ 4912-4915).** A lease for more than one year must be a written instrument 'subscribed by the party creating, granting' it (§ 4912), and an agreement not to be performed within a year must be in writing (§ 4914(a)). Whether § 4913(a) requires a residential lease for more than one year to be recorded by 'the party receiving the interest' is unsettled (is a lease a "conveyance or other transfer"? case law not searched); cautious course: record it; § 4915(b) fine up to $10,000 for a knowing and wilful violation of § 4913. Recording act (1 CMC §§ 3701-3706, re-enacted by PL 21-39): 'All documents that must be recorded, including transfers, leases exceeding one year, and encumbrances affecting real property, must be acknowledged before a notary public' (1 CMC § 3704), though lack of acknowledgment doesn't affect validity between the parties; and an unrecorded interest 'other than a lease for a term not exceeding one year' is not valid against a later good-faith purchaser or mortgagee who records first (1 CMC § 3705(a)). Cautious course for a lease over one year: sign it before a notary and record it. Spousal consent: 'The spouse with the right to management and control of real property must obtain the written consent of the other spouse in order to sell, convey or lease for more than one year any real property in which the other spouse has any legal or equitable interest.' (8 CMC § 1821(d)); without it the lease is voidable by the nonconsenting spouse, who may sue the grantor spouse or the tenant (§ 1821(e)). Cautious course: a married landlord gets the spouse's written consent (or signature) on a lease over one year. Customary land: 'Unless the family consents or agrees otherwise, family land shall not be passed on by will, devised, sold, leased, exchanged, mortgaged, partitioned, or otherwise disposed of by the customary trustee.' (8 CMC § 2904(c), Carolinian custom; see also § 2905(d)); cautious course: when the landlord holds land as a customary trustee, get the family's written consent to the lease.
9. **Exculpation.** No CNMI statute voids a lease clause limiting the landlord's liability; under class decision 2 the cautious course is not to rely on one for the landlord's own negligence. Library choice: tag the no-disclaimer variants (`tenants-property-insurance-ks-oh-ca`, `parking-ks-oh-ca`, `storage-space-ks-oh-ca`) and leave the base disclaimers untagged.
10. **Fees and interest.** No statute lists or caps rental fees (application, late, pet, move-in, key, cleaning) — each topic needs its own battery. Interest: no action lies for interest above 1% a month where the contract involves a principal sum over $300 (2% a month where the principal sum is $300 or less) (4 CMC § 5301); receiving more than 2% a month 'for or upon the loan or forbearance to enforce the payment of money' is a crime (§ 5303). Whether a late fee is "interest" or forbearance consideration under §§ 5301-5303 is unsettled (case law not searched); cautious course: keep any interest on unpaid amounts at or below 1% a month and keep a late fee a one-time, reasonable charge. Third-party collectors may not collect an incidental charge, fee or expense 'unless the interest or incidental charge, fee, or expense is expressly authorized by the agreement creating the obligation and is legally chargeable to the debtor, or is otherwise legally chargeable' (4 CMC § 51302(e)(4)).
11. **Price freeze (4 CMC § 5142).** During a Governor's price freeze it is a felony to increase 'housing rentals including apartments and condos'. Any clause that raises rent automatically or lets the landlord raise it (renewal increase, escalation, mid-term increase, holdover rate stated as a rent increase) must yield to a freeze: shared rent-increase clauses are tagged only if they can't operate during a freeze, or get an MP override adding "except while a Governor's price freeze under 4 CMC § 5142 is in effect". EO 2026-020 (Sept. 23, 2026) continued the EO 2026-005 freeze for Rota 'consistent with the declaration of a state of significant emergency for Typhoon Bavi by Executive Order 2026-012'. A freeze lasts until rescinded or until the declaration ends (4 CMC § 5142(a)), and a significant-emergency declaration ends 'automatically after thirty days unless renewed by the Governor' (1 CMC § 20144(g)(2)); EO 2026-012 and any renewal were not reached, so rows say the Rota freeze was continued on Sept. 23, 2026 and tell landlords to check the Governor's current orders.
12. **Electronic notices.** No CNMI electronic-transactions act (MP-M-ET02). Federal E-SIGN applies to the CNMI (15 U.S.C. § 7006(12)), but its validation does not reach notices of 'default, acceleration, repossession, foreclosure, or eviction, or the right to cure, under a credit agreement secured by, or a rental agreement for, a primary residence of an individual' (15 U.S.C. § 7003(b)(2)(B)); the 3-day nonpayment notice must be hand-delivered or left at the premises (§ 40204(b)). Shared e-notice clauses are tagged only if they exclude those notices.
13. **Government landlords.** The Holdover Tenancy Act doesn't apply to a lease with the CNMI government, its agencies or instrumentalities as a party (§ 40201), and the CPA exempts government transactions (§ 5106(a)). Rows are written for private landlords; NMHC public-housing and Section 8 rules (NMIAC Title 100) are flagged, not resolved.
14. **Building Safety annual certificate (NMIAC § 155-10.1-335).** Apartments and residential rentals (including single-family houses) need an annual Certificate of Compliance after a Building Safety inspection, posted conspicuously; failure 'raised issues of non-habitability'. This is a landlord duty (education), not lease text.
15. **Municipal and senatorial-district law** (Saipan, Tinian and Aguiguan, Rota local laws; zoning, e.g. NMIAC ch. 165-30.1 Saipan zoning): flag, don't resolve (SOP rule 3).
16. **Federal law reaching the CNMI**: FHA (42 U.S.C. §§ 3602(g), 3604), lead disclosure (42 U.S.C. § 4852d; TSCA "State" includes the Northern Mariana Islands, 15 U.S.C. § 2602(16)), SCRA (50 U.S.C. §§ 3911(6), 3955), CARES Act § 9058 (applies to "covered" properties wherever located), VAWA covered housing (34 U.S.C. § 12491), E-SIGN (15 U.S.C. §§ 7001, 7003, 7006), OTARD (47 C.F.R. § 1.4000). Saved texts in corpus/federal (read and hash-matched). Mark federal rows "FEDERAL:".

**Overridden by MP clauses (7):** `returned-payments` → tagged variant (see reason); `security-deposit-return` → `security-deposit-return-mp`; `governing-law` → `governing-law-mp`; `rental-application-accuracy` → `rental-application-accuracy-mp`; `rent-increase-midterm-ky` → `rent-increase-midterm-mp`; `rent-escalation-la` → `rent-escalation-mp`; `tax-insurance-escalation-la` → `tax-insurance-escalation-mp`

**Not tagged, with reasons (13):**
- `services-utilities-provided`: "Landlord is not liable" disclaimer; class decision 9 — use services-utilities-provided-ks-oh
- `surrender-end-of-term`: abandoned-property limb is "to the extent permitted by applicable law" but no CNMI statute governs property a residential tenant leaves (canvass abandoned-property); MP uses surrender-end-of-term-ks-ne pointing at abandoned-property-mp
- `early-termination`: library's curated fixed-term version is early-termination-ks (tagged)
- `holdover`: "maximum amount permitted by applicable law for each day ... after the end of the Term" — CNMI measure is double rent only after termination 'without the permission of the landlord' (§ 40205); MP override holdover-mp
- `tenants-property-insurance`: "Landlord is not liable" disclaimer; class decision 9
- `pet-policy`: library curated version is pet-policy-or (tagged); base lets Landlord enter and remove a pet "without liability"
- `parking`: disclaimer; class decision 9 — parking-ks-oh-ca tagged
- `storage-space`: disclaimer; class decision 9 — storage-space-ks-oh-ca tagged
- `holdover-ca`: actual-damages measure omits CNMI's double rent and treats acceptance of rent as creating month-to-month despite § 40202(c); holdover-mp
- `casualty-termination-mt`: rests on Montana's tenant casualty statute; casualty-termination-mp written
- `government-fee-reimbursement-ky`: speaks of city/county fees; CNMI's rental certificate fee is a Commonwealth fee (NMIAC § 155-10.1-335(c)); government-fee-reimbursement-mp
- `tenant-repair-agreement-hi`: replaced for MP by tenant-repair-agreement-pr, which keeps installed parts with Landlord (rule 54, MS 6)
- `rental-application-accuracy-la`: its carve-out reaches expunged arrests and convictions only, not a set-aside conviction (6 CMC § 4113(k)) or an expunged juvenile adjudication (6 CMC § 5173(c)), and its notes rest on Louisiana law; MP gets rental-application-accuracy-mp

**Not applicable to the CNMI (27):** `default-by-tenant-co` (Colorado override); `snow-removal` (no snow in the Northern Mariana Islands (tropical); clause would be meaningless); `ev-charging-shared-area-co` (Colorado); `ev-charging-end-of-tenancy-co` (Colorado); `default-by-tenant-ks-ne` (base default-by-tenant tagged); `tenants-property-insurance-mn` (Minnesota); `parking-mn` (Minnesota); `storage-space-mn` (Minnesota); `landlord-maintenance-nd` (base landlord-maintenance tagged); `late-fee-ne` (Nebraska); `possession-delay-ca` (rests on a statutory termination right CNMI lacks; base possession-delay tagged); `surrender-end-of-term-mn-nd` (points at a Minnesota/North Dakota clause); `tenant-maintenance-nv` (Nevada statutory list); `acceptable-payment-methods-nj` (New Jersey EFT rule); `parking-vehicle-rules-id` (Idaho); `end-of-term-notice-ga` (Georgia; § 40204(a) removal on expiration needs no notice); `landlords-access-mi` (base landlords-access tagged); `maintenance-allocation-ks` (no CNMI separate-writing statute); `periodic-tenancy-notice-mt` (Montana figures; CNMI default periods in § 40203 (canvass row)); `parking-vehicle-rules-ny` (New York); `rules-wi` (rules-ia tagged); `late-fee-ky` (base late-fee tagged); `utilities-responsibility-ky` (base tagged); `surrender-end-of-term-nh` (ks-ne variant tagged); `pest-cooperation-la` (pest-cooperation-pr tagged); `firearm-rules-la` (Louisiana parking-lot firearm statute; firearms topic in canvass); `existing-condition-pr` (base tagged).

### §2.3 Single-state clauses (rule 26 triage)
- **Screened:** 1,315 single-state clauses. A script excluded the 750 whose title or body names another state or its statute (`work/triage_excluded.json`). Two helpers (TA, TB; `work/TRIAGE-BRIEF.md`) read the remaining 565 in full: TA 283, TB 282.
- **Verdicts:** TA 3 TAGGABLE / 280 NOT; TB 9 TAGGABLE / 269 NOT / 4 UNSURE. NOT reasons: (a) rests on its own state's statute, figure or form — 414; (b) conflicts with Commonwealth law — 27; (c) topic answered by a shared clause or needing an MP row — 103; (d) other — 5; blank — 16 (TAGGABLE or UNSURE lines).
- **Main pass's decision on each TAGGABLE/UNSURE (basis check, rule 26 OR 5):**
- `security-deposit-no-interest-pr` (TAGGABLE): TAG — no CNMI interest or separate-account rule for a private residential deposit (MP-TB-003); optional
- `fees-and-charges-vi` (TAGGABLE): TAG — no CNMI fee statute (class decision 10); a closed fee list supports the cautious CPA course (class decision 6); excepts court awards (double rent § 40205, fees § 40209)
- `eminent-domain-vi` (TAGGABLE): TAG — only the government condemns, on just compensation (N.M.I. Const. art. XIII; 1 CMC §§ 9211-9228; federal taking under Covenant § 806); award allocation is contract (MP-TB-004)
- `tenant-caused-fines-as` (TAGGABLE): TAG — contract pass-through; excludes the landlord's own duties; no closed fee list (class decision 10)
- `move-in-condition-report-as` (TAGGABLE): TAG — no CNMI condition-report rule; reads with tagged existing-condition (records, doesn't waive)
- `guaranty-as` (TAGGABLE): TAG — guarantor signs the Lease, meeting 2 CMC § 4914(b)'s writing rule for a promise to answer for another's debt
- `landlord-self-cure-as` (TAGGABLE): TAG — excludes Rent (so cost can't found a 3-day notice, § 40204(b)); peaceable entry; no lockout, removal or utility shutoff (possession only through court, § 40206)
- `tenant-repair-agreement-pr` (TAGGABLE): TAG — preferred over tenant-repair-agreement-hi: it says installed parts become Landlord's property (rule 54, MS 6); keeps habitability and urgent repairs with Landlord
- `tenant-repair-agreement-hi` ((shared)): UNTAG — replaced for MP by tenant-repair-agreement-pr (one curated answer)
- `carpet-cleaning-la` (TAGGABLE): NOT — duplicate of tagged carpet-cleaning-ar (one curated answer)
- `rent-acceleration-la` (UNSURE): NOT — acceleration of all future rent risks penalty/unconscionability (4 CMC § 5105(gg); Restatement not read; case law not searched); declined, education row in canvass (rule 54: lawful option declined still gets an education row)
- `employee-housing-la` (UNSURE): NOT — employer housing is governed by CNMI labor law (3 CMC § 4933; NMIAC ch. 80-20.1) — flagged in §10, not drafted
- `abandoned-property-procedure-as` (UNSURE): NOT — MP has its own abandoned-property-mp (certified mail, vehicles, SCRA; lodging-house sections flagged in the education row)
- `casualty-termination-as` (UNSURE): NOT — MP has its own casualty-termination-mp with a savings sentence
- `association-approval-fl` (TAGGABLE): NOT — duplicate of tagged association-approval-la
- `periodic-tenancy-notice-wy` (TAGGABLE): NOT — lawful (2 CMC § 40203 'Unless otherwise agreed'), but as a non-optional clause it would replace the 15-day monthly default with 30 days for every MP lease; the termination-notice topic gets its own MP rows instead
- `landlord-self-cure-nm` (TAGGABLE): NOT — duplicate of tagged landlord-self-cure-as

## §3 New rows (rule_type, basis, citation)
### §3.1 MP lease clauses (18 new)
| Row | rule_type | basis | topic_key | supersedes | source | key citations |
|---|---|---|---|---|---|---|
| `security-deposit-return-mp` | RECOMMENDED | SERVES_LANDLORD | security-deposit-return | `security-deposit-return` | main pass | 4 CMC § 5171; 4 CMC § 5173 |
| `holdover-mp` | RECOMMENDED | SERVES_LANDLORD | holdover | `holdover-ca` | main pass | 2 CMC § 40205; 2 CMC § 40202(c); 2 CMC § 40202(b); 2 CMC § 40203(c) |
| `governing-law-mp` | RECOMMENDED | SERVES_LANDLORD | governing-law | `governing-law` | main pass | 7 CMC § 3401 |
| `rent-increase-midterm-mp` | CONDITIONAL | SERVES_LANDLORD | rent-escalation | `rent-increase-midterm-ky` | main pass | 4 CMC § 5142(b); 4 CMC § 5142(c); 4 CMC § 5143(a); 4 CMC § 5142(a) |
| `rent-escalation-mp` | CONDITIONAL | SERVES_LANDLORD | rent-escalation | `rent-escalation-la` | main pass | 4 CMC § 5142(b); 4 CMC § 5142(c); 4 CMC § 5143(a); 4 CMC § 5142(a) |
| `tax-insurance-escalation-mp` | CONDITIONAL | SERVES_LANDLORD | tax-escalation | `tax-insurance-escalation-la` | main pass | 1 CMC § 1402; 4 CMC § 5142(b); 4 CMC § 5142(c); 4 CMC § 5143(a) |
| `casualty-termination-mp` | CONDITIONAL | SERVES_LANDLORD | casualty-termination |  | main pass | no statute; MP-M-CAS02 |
| `abandoned-property-mp` | CONDITIONAL | SERVES_LANDLORD | abandoned-property |  | main pass | 4 CMC § 51545(a); 4 CMC § 51546; 9 CMC § 5808(a); 9 CMC § 5808(b)(8) |
| `government-fee-reimbursement-mp` | CONDITIONAL | SERVES_LANDLORD | government-fee-reimbursement |  | main pass | NMIAC § 155-10.1-335(a); NMIAC § 155-10.1-335(b)(4); NMIAC § 155-10.1-335(b)(6); NMIAC § 155-10.1-335(c) |
| `rental-application-accuracy-mp` | RECOMMENDED | SERVES_LANDLORD | rental-application-accuracy | `rental-application-accuracy` | main pass (the canvass) | 4 CMC § 5105(bb); 6 CMC § 2148(b); 6 CMC § 4116(b); 6 CMC § 4113(k) |
| `breach-cure-notice-mp` | CONDITIONAL | SERVES_LANDLORD | cure-and-eviction-grounds |  | main pass (the rule 54 re-read of "edu-optional-lease-terms-mp") | 2 CMC § 40204(c); 2 CMC § 40204(b); FEDERAL: 15 U.S.C. § 7003(b)(2)(B) |
| `collection-fee-mp` | CONDITIONAL | SERVES_LANDLORD | collection-fee |  | canvass C1 | 4 CMC § 51302(e)(4); 4 CMC § 51302(e)(3); 4 CMC § 5105(gg); 2 CMC § 40209 |
| `unpaid-damages-interest-mp` | CONDITIONAL | SERVES_LANDLORD | unpaid-damages-interest |  | canvass C1 | 4 CMC § 5301; 4 CMC § 5302; 4 CMC § 5303; 7 CMC § 4101 |
| `designated-repairer-mp` | RECOMMENDED | SERVES_LANDLORD | designated-repairer |  | canvass C2 | 2 CMC § 40201 |
| `rental-inspection-mp` | CONDITIONAL | SERVES_LANDLORD | rental-inspection |  | canvass C3 | 2 CMC § 40201; 2 CMC § 7122(c); NMIAC § 155-10.1-335(a); NMIAC § 155-10.1-335(b)(6) |
| `eviction-service-party-mp` | CONDITIONAL | SERVES_LANDLORD | eviction-service-party |  | canvass C3 | 2 CMC § 40207(d); 2 CMC § 40207(a); 2 CMC § 40204(c); 2 CMC § 40204(b) |
| `termination-notice-mp` | RECOMMENDED | SERVES_LANDLORD | termination-notice |  | canvass C4 | 2 CMC § 40203; 2 CMC § 40203(c); 2 CMC § 40203(a); 4 CMC § 5105(gg) |
| `firearms-mp` | RECOMMENDED | SERVES_LANDLORD | firearms |  | canvass C6 | 6 CMC § 10204(a); 6 CMC § 10601(a); 6 CMC § 10301(a); 6 CMC § 10201(a) |

### §3.2 MP education rows (366 new)
- By source: C1 52, C2 52, C3 51, C4 53, C5 52, C6 52, C7 52, main pass 2 (`edu-power-line-vegetation-mp`, `edu-voucher-lease-move-out-mp`).
- By the opening of their notes: Present 73, Confirmed absent 202, Mixed 87, Not applicable 4 (`edu-cold-weather-vacate-notice-mp`, `edu-heating-mp`, `edu-snow-removal-mp`, `edu-steam-radiator-covers-mp`).
- Every row is VERIFIED (384 of 384); no NEEDS_REVIEW row is delivered (the one helper NEEDS_REVIEW, `edu-alarm-duties-mp`, was resolved by reading the adopted IFC).
- Rows citing federal law mark it FEDERAL: and rest on saved sections (§1.1).

### §3.3 Shared rows changed (88)
Each changed only in three fields, checked by script against the master (§8): `states` (";MP" appended), `notes` (one " | MP: …" segment appended) and `last_checked` (2026-10-23). The rows are listed in §2.1.

## §4 Layout and placement table (rule 40)
Batteries run from the corpus loader before drafting, over the whole Code, NMIAC, public laws, Constitution, Covenant and court rules, first without a tenancy limb and then with one ("tenan", "lease", "lessor", "lessee", "landlord", "rental agreement", "rental unit", "residential purposes", "lease of space", "dwelling"), number words spelled out.
| Battery | Query (short) | Hits | Result |
|---|---|---|---|
| MP-M-F19 (rerun of F01) | underlined, boldface, bold type, capital letters, upper case | 40 | court-rule format rules; the CFHA's administrative provisions; no lease-text rule |
| MP-M-F02 | conspicuous, conspicuously | 131 | 6 CMC § 10401 (gun-free-zone sign 11 × 14 inches, posted by an owner or lessee); 7 CMC § 2442 (bad-check demand notice); 2 CMC § 40207 posting; self-storage § 51536; none governs residential lease text |
| MP-M-F20 (rerun of F03) | type size, point type, ten-point… | 27 | self-storage agreement (4 CMC § 51536), motor-vehicle rental (4 CMC §§ 52006-52018), court-paper rules; none reaches a residential lease |
| MP-M-F21 (rerun of F04) | separate document/writing/sheet… | 16 | court rules, 2 CMC § 40206, UCC; no separate-document rule for a lease |
| MP-M-F05 | substantially the following form, as follows: | 721 | the 3-day notice's prescribed statement (2 CMC § 40204(b)) — a notice form, not lease text; bad-check notices (7 CMC § 2442) |
| MP-M-F06 | plain language, readable, understandable | 31 | consumer and insurance rules; no plain-language lease rule |
| MP-M-F22 (rerun of F07) | initials, next to the signature, first page (tenancy context) | 105 | lease-to-own program, homestead and public-land documents; nothing for a private residential lease |
| MP-M-F11, F12, F23, F17, F24, F18 | the same terms within 300 characters of tenancy words; translation/Chamorro/Carolinian | 4, 12, 4, 0, 5, 24 | self-storage, motor-vehicle rental, public-land leases; no lease-language or translation duty |
No Commonwealth type-size, bold, capitals, underlining, placement, translation or separate-document rule reaches residential lease text. No omission sanction forfeits money. No two rules claim the same place, so nothing was settled with Taylor.

## §5 Dormant rows resolved (rule 25)
- None. No row in the master named MP or carried an `-mp` id, and no inactive row is tagged MP.

## §6 Decisions
### §6.1 Optional clauses (rule 54)
Every offered clause opens "[Optional.]" and is never a default. The Commonwealth's lease-invoked rights and choices were found in the canvass and by re-reading `edu-optional-lease-terms-mp` item by item before the check (NH 2).
**Offered (MP clauses):**
- `rent-increase-midterm-mp` (Mid-Term Rent Increase (Northern Mariana Islands)): SERVES_LANDLORD; 4 CMC § 5142(b); 4 CMC § 5142(c); 4 CMC § 5143(a); 4 CMC § 5142(a)
- `rent-escalation-mp` (Scheduled Rent Changes (Northern Mariana Islands)): SERVES_LANDLORD; 4 CMC § 5142(b); 4 CMC § 5142(c); 4 CMC § 5143(a); 4 CMC § 5142(a)
- `tax-insurance-escalation-mp` (Insurance and Tax Increases (Northern Mariana Islands)): SERVES_LANDLORD; 1 CMC § 1402; 4 CMC § 5142(b); 4 CMC § 5142(c); 4 CMC § 5143(a)
- `casualty-termination-mp` (Landlord Termination After Fire or Typhoon (Northern Mariana Islands)): SERVES_LANDLORD; no statute; MP-M-CAS02
- `abandoned-property-mp` (Handling of Property Left Behind): SERVES_LANDLORD; 4 CMC § 51545(a); 4 CMC § 51546; 9 CMC § 5808(a); 9 CMC § 5808(b)(8)
- `government-fee-reimbursement-mp` (Reimbursement of Annual Rental Inspection Fee): SERVES_LANDLORD; NMIAC § 155-10.1-335(a); NMIAC § 155-10.1-335(b)(4); NMIAC § 155-10.1-335(b)(6); NMIAC § 155-10.1-335(c)
- `breach-cure-notice-mp` (Notice to Cure a Breach Other Than Rent): SERVES_LANDLORD; 2 CMC § 40204(c); 2 CMC § 40204(b); FEDERAL: 15 U.S.C. § 7003(b)(2)(B)
- `collection-fee-mp` (Collection Costs): SERVES_LANDLORD; 4 CMC § 51302(e)(4); 4 CMC § 51302(e)(3); 4 CMC § 5105(gg); 2 CMC § 40209
- `unpaid-damages-interest-mp` (Interest on Unpaid Amounts): SERVES_LANDLORD; 4 CMC § 5301; 4 CMC § 5302; 4 CMC § 5303; 7 CMC § 4101
- `designated-repairer-mp` (Repair Requests and Approved Repairers): SERVES_LANDLORD; 2 CMC § 40201
- `rental-inspection-mp` (Annual Building Safety Inspection): SERVES_LANDLORD; 2 CMC § 40201; 2 CMC § 7122(c); NMIAC § 155-10.1-335(a); NMIAC § 155-10.1-335(b)(6)
- `eviction-service-party-mp` (Tenant's Address for Notices and Court Papers): SERVES_LANDLORD; 2 CMC § 40207(d); 2 CMC § 40207(a); 2 CMC § 40204(c); 2 CMC § 40204(b)
- `termination-notice-mp` (Notice to End a Periodic Tenancy): SERVES_LANDLORD; 2 CMC § 40203; 2 CMC § 40203(c); 2 CMC § 40203(a); 4 CMC § 5105(gg)
- `firearms-mp` (Firearms (Optional)): SERVES_LANDLORD; 6 CMC § 10204(a); 6 CMC § 10601(a); 6 CMC § 10301(a); 6 CMC § 10201(a)
**Offered through tagged shared clauses:** `tenant-caused-damage-nm` (repairs and parts belong to Landlord, MS 6), `tenant-repair-agreement-pr` (preferred over `tenant-repair-agreement-hi` because it says installed parts become Landlord's property), `security-deposit-no-interest-pr`, `criminal-activity-ky`, `owner-occupancy-termination-ar`, `landlord-self-cure-as`, `move-in-condition-report-as`, `guaranty-as`, `cannabis-restrictions-ak`.
**Considered and declined:**
- Rent acceleration (`rent-acceleration-la`): no statute bars it, but it would be the most aggressive damages term in an MP lease with no Commonwealth measure of what a court enforces; the cautious Consumer Protection Act course (class decision 6) and the unread Restatement leave too much doubt for a library default or option (`edu-landlord-remedies-termination-acceleration-mp` explains).
- A stipulated holdover rate: the statute sets the measure (double rent, 2 CMC § 40205) for every holdover after termination without permission.
- A shorter-than-statute periodic notice: `termination-notice-mp` only lengthens the § 40203 periods; shortening one for the tenant would be one-sided against the tenant and serves no landlord interest the default doesn't.
- Electronic delivery of default or cure notices: excluded by E-SIGN (class decision 12).
- An acknowledgment-before-notary clause for leases over a year (1 CMC § 3704): a landlord-side formality, stated in education rows (class decision 8), not lease text.

### §6.2 Questions asked of Taylor (rule 76)
1. **Browser use** (Step A; recommendation "Yes"): use the built-in browser on Taylor's computer to byte-match about eight Code PDFs, read the Governor's price-freeze and emergency declarations, the Judiciary's small-claims rules and forms, and look for an NMHC tenant lease. Answer: "Yes, use the browser (Recommended)".
2. **Fire code and first federal batch** (canvass; recommendation "Yes, both"): read and save the International Fire Code smoke- and CO-alarm sections (the only way `edu-alarm-duties-mp` could be VERIFIED) and federal sections rows mentioned only generally (Sherman Act, FCRA, four 24 C.F.R. sections). Answer: "Yes, both (Recommended)".
3. **Second federal batch** (after canvass; recommendation "Recommended set", about 12 sections; the low-value ones left general and listed in §7). Answer: "Recommended set (Recommended)".
No other question arose; every other legal and drafting call was made in the pass and is listed in §6.3.

### §6.3 Legal and drafting judgments (rule 76; made, not asked)
- **Deposit refund period:** ten calendar days, not business days (4 CMC § 5171's operative 'within ten days'; the Commission comment's findings say business days; NMI R. Civ. P. 6(a)(1)(D) may exclude weekends in court). The cheaper error for a landlord is calendar days (class decision 3).
- **Every landlord is a "business" under § 5171 and a "merchant" under the Consumer Protection Act** (cautious; class decisions 3, 5, 6; 4 CMC § 1103(b)'s tax definition points the same way for a landlord who rents for profit).
- **Restatement as rules of decision (7 CMC § 3401):** the Restatement (Second) of Property: Landlord and Tenant was not read; rows assume the habitability duty and anti-retaliation rule apply and don't rely on waivers or exculpation for the landlord's own negligence (class decision 2).
- **Holdover rate:** `holdover-mp` reads 'double the amount of rent due' as a total of twice the rent for the holdover days ("in place of, not in addition to"), the cheaper reading for the landlord; case law not searched.
- **Price freeze:** rent-increase clauses carry an exception "while a Governor's price freeze under 4 CMC § 5142 is in effect"; a fee or reimbursement fixed at signing is not a rent increase during a later freeze (`government-fee-reimbursement-mp`).
- **Self-help:** no statute authorizes a lockout, removal of belongings or utility cut-off, and § 40205 says the landlord 'may recover' possession through § 40206; whether the common law allows self-help was not read, so rows give the cautious course (never use it) and say so (class decision 4, corrected after check round 1).
- **Foreclosure:** a mortgage is foreclosed only through the court (2 CMC § 4531) with a 12-month redemption and the buyer collecting rents; a deed of trust under the Deed of Trust Act (2 CMC §§ 4611-4637, for federal-agency financing) may allow a trustee's sale without a court case and with no redemption (§§ 4621, 4622, 4630) — found by check round 1 and corrected in `edu-foreclosure-mp` and `edu-foreclosure-disclosure-mp`.
- **Government landlords:** rows are written for private landlords; the Holdover Tenancy Act's exception for leases to which the CNMI government is a party (2 CMC § 40201) is stated in `edu-scope-mp`, `edu-eviction-process-mp` and `edu-holdover-mp` and not repeated in every row that cites the Act (class decision 13).
- **Electronic notices:** E-SIGN validates electronic records generally but not notices of default, eviction or the right to cure under a residential lease (15 U.S.C. § 7003(b)(2)(B)); consumer consent conditions (§ 7001(c)(1)) apply to any notice the law requires in writing (class decision 12).
- **Writing and recording:** a lease over one year must be written and signed (2 CMC § 4912); whether § 4913 requires recording a residential lease is unsettled; cautious course: acknowledge before a notary (1 CMC § 3704) and record (1 CMC § 3705); a married landlord gets the spouse's written consent (8 CMC § 1821(d)); a customary trustee gets the family's written consent (8 CMC § 2904(c)) (class decision 8).
- **Application-accuracy override:** the shared clause's carve-out was widened to cover answers an applicant is entitled by law to give about expunged or set-aside records (6 CMC §§ 2148(b), 4116(b), 4113(k), 5173(c)); the Louisiana variant was not tagged because it misses set-aside convictions and juvenile records and rests on Louisiana law.
- **Optional cure-notice clause:** the landlord sets the cure period (example 10 days, statutory 15 as fallback) and may add posting plus same-day mailing to the lease-recorded notice address as a lease-prescribed method (2 CMC § 40204(c) invites both); a very short period is flagged as unconscionability risk.
- **Termination-notice clause:** may lengthen but never shorten the § 40203 periods; same for both sides; statutory periods apply if unused.
- **International Fire Code edition:** NMIAC § 72-10-855 adopts 'The most up to date version'; whether the 2027 edition applies without new rulemaking is unsettled; `edu-alarm-duties-mp` gives both editions (smoke-alarm text for existing Group R the same; CO wording differs) and a cautious course meeting both.
- **Marijuana in federally assisted housing:** federal rules still list marihuana in Schedule I (21 C.F.R. § 1308.11(d)(23), eCFR current to 10/21/2026), so rows say the Cannabis Act doesn't make use lawful there (4 CMC § 53004(f); 24 C.F.R. § 5.100).
- **Unsettled scopes stated with cautious courses (case law not searched):** whether the sanitary-permit rule reaches ordinary long-term leases (3 CMC § 2121(l) vs NMIAC § 140-20.1-020(iii)); whether a residential-class landlord may submeter electricity (NMIAC §§ 50-10-340, 50-10-2120); whether the lodging-house lien reaches a dwelling lease (4 CMC §§ 51545-51547); whether senior-only housing survives 4 CMC § 5120 (class decision 5); whether federal antitrust law reaches the CNMI as a "Territory" or through Covenant § 502; whether "where appropriate" in the power-line vegetation rule turns on the lease (4 CMC § 8211(c)).

### §6.4 Canvass helpers' questions and the main pass's answers
- **TA, TB (triage):** TB's four UNSURE and two duplicate TAGGABLE verdicts were settled NOT; TA's `periodic-tenancy-notice-wy` (TAGGABLE) settled NOT because it would replace the 15-day monthly default with 30 days for every MP lease (`termination-notice-mp` offers the choice instead). Helpers sharing a scratchpad must use unique file names (proposed earlier by VT; observed again).
- **C1:** Sherman Act, FCRA and voucher sections → saved and quoted after Taylor's approval (§6.2 Q2-Q3; rows rewritten by C1 on resume); `tenant-caused-fines-as`, `fees-and-charges-vi`, `move-in-condition-report-as`, `security-deposit-no-interest-pr` were tagged → merge errata M1-M5 name them in the education rows; `returned-payments` is replaced for MP by the tagged `returned-payments-ky` (no MP override).
- **C2:** `edu-alarm-duties-mp` NEEDS_REVIEW (IFC not in the corpus) → IFC excerpts saved (§6.2 Q2); row rewritten by C2, now VERIFIED and Present; unread section numbers removed. Submetering and sanitary-permit scope → cautious courses kept (§6.3). 24 C.F.R. §§ 8.23, 100.203 → saved and quoted. PL line-number defect → fixed in the loader (§1.2).
- **C3:** senior housing vs § 5120 → class decision 5 extended; CARES Act notice and § 40204(a)'s no-notice holdover removal → added to `edu-cares-act-notice`'s MP segment; VAWA § 12491(c)-(e) → saved and quoted (C3 resume); EO 2026-012 → §7; `rental-inspection-mp` and `eviction-service-party-mp` read with the tagged `landlords-access` and `notices` — consistent.
- **C4:** `holdover-mp`'s 15-day continuation notice now yields to a longer period the lease sets (erratum M9) and `termination-notice-mp` refers to the continuation, not a section title (M10); `rental-application-accuracy` overridden (`rental-application-accuracy-mp`); PTFA, SCRA §§ 3931(b), 3951, 42 U.S.C. § 3617 and bankruptcy §§ 362, 365(d)(1) saved and quoted (C4 resume); 24 C.F.R. part 966 and the FAA left general (§7).
- **C5:** spousal consent (8 CMC § 1821(d)-(e)) → class decision 8; 4 CMC § 1103(b) → class decision 3; stale cross-reference in NMIAC § 70-40.1-005(b) → §10; FCRA disposal, 24 C.F.R. § 100.204, marihuana scheduling and E-SIGN consent saved and quoted (C5 resume); the IFC grill provision was not located (§7).
- **C6:** EO 2026-020's title vs class decision 11 → re-read: it rescinds the freeze for Saipan and Tinian and continues it for Rota, as the class decision says; Flag Act and wiretap law left general (§7).
- **C7:** `mplib.cite` failed on batteries including the IFC kind → fixed; customary family land (8 CMC § 2904(c)) → class decision 8; sprinklers, zoning, model codes, HIV definition, NESHAP, harboring, worker-housing federal rules → §7; 3 CMC § 4933's status → §7.

## §7 Open items, each with its search boundary
1. **Case law was not searched** (no case-law corpus). Rows that turn on it state the cautious course: the Restatement's habitability, retaliation and exculpation rules (7 CMC § 3401); the Consumer Protection Act's reach to residential leasing and § 5120's "merchant"; whether § 4913 requires recording a residential lease; the double-rent reading of § 40205; the reach of art. I, §§ 6 and 10 to private landlords; usury's reach to late fees; the scopes listed in §6.3.
2. **Model codes not in the corpus:** the 2018 International Building Code and its family (International Residential Code, plumbing, pool and spa codes) adopted by 2 CMC § 7142 and NMIAC §§ 155-10.1-601, -605; IFC sections beyond the saved excerpts (sprinklers § 903, open-flame cooking — its location in the 2024 IFC was not found in § 308). Rows that would turn on them say so (sprinklers, pools, water heaters, balconies, windows, grills).
3. **Local law:** the Saipan Zoning Law (adopted by reference, 10 CMC § 3511; text not in the corpus); senatorial-district local laws are flagged, not resolved (class decision 15), including Saipan's blight act (10 CMC §§ 30501-30516), address-number laws (10 CMC § 3155; § 20314 for Tinian) and the Rota dog-bite law (10 CMC § 1127).
4. **Governor's orders:** EO 2026-012 (Typhoon Bavi emergency) is not on the Governor's site; EO 2026-006's second page and EO 2026-007 are scanned and were not read. The Rota price freeze's end date can't be known from the corpus.
5. **Commonwealth Register:** regulations were read as compiled in the NMIAC; issues of the Register after each chapter's compilation date were not screened.
6. **Federal sections left general (Taylor's choice, §6.2 Q3, or found after it):** 4 U.S.C. § 5 note (Flag Act); 18 U.S.C. § 2511; 26 U.S.C. §§ 1441, 1445 (and 4 CMC § 1701); 28 C.F.R. part 36; 9 U.S.C. §§ 1-2; 12 U.S.C. § 1701r-1 and 24 C.F.R. part 960; 42 U.S.C. §§ 3610-3614, 3631; 24 C.F.R. part 966, § 983.257; 47 C.F.R. § 1.4000(a)(2)-(4), (b); 50 U.S.C. § 3931(a) and the current § 3951 rent ceiling; 11 U.S.C. § 362(l)-(m), § 365(e); 24 C.F.R. §§ 100.201(a)(2), 100.202(c), 100.600; 16 C.F.R. § 682.1; 8 U.S.C. § 1324(a)(1)(A)(iii); 20 C.F.R. part 654 subpart E; 40 C.F.R. § 61.145; the HUD HAP contract and tenancy addendum forms; HUD guidance FHEO-2020-01. Each row names what it would need and relies only on saved text.
7. **3 CMC § 4933 (worker housing):** printed in the Code (PL 15-108; PL 17-92); whether federalization of CNMI immigration displaced it was not settled.
8. **Public-land lease term:** 1 CMC § 2806(c)(1) (PL 20-84; PL 22-11) caps public-land leases at 40 years with a 15-year extension, against N.M.I. Const. art. XI, § 5(c)'s 25 years; not resolved (public lands only; §10).
9. **Real lease:** no free private CNMI residential lease and no official tenant handbook were found (§15).

## §8 Integrity checks on the delta
Run by `scripts/integrity.py` on the delivered delta and this log (rule 71; the pointer check covers every row id the log names).
| Result | Check | Detail |
|---|---|---|
| PASS | encoding: UTF-8, no BOM, CRLF row ends (as master) | BOM False; 473 records incl. header; CRLF 473; LF 473 (LF without CR only inside quoted fields) |
| PASS | header = master header (17 columns) | True |
| PASS | ids unique in delta |  |
| PASS | row counts | 472 rows: 88 shared rows changed, 384 new MP rows (18 clauses, 366 education) |
| PASS | shared rows change only states (";MP" appended), notes (one " / MP: " segment appended) and last_checked |  |
| PASS | new rows: states |  |
| PASS | new rows: is_active |  |
| PASS | new rows: status |  |
| PASS | new rows: content_type |  |
| PASS | new rows: rule_type |  |
| PASS | new rows: group |  |
| PASS | new rows: dates |  |
| PASS | new rows: topic_key |  |
| PASS | new rows: basis |  |
| PASS | new rows: id-suffix |  |
| PASS | new rows: choice/default |  |
| PASS | new rows: edu-basis-not-blank |  |
| PASS | new rows: edu-id |  |
| PASS | new rows: notes-opening |  |
| PASS | new rows: supersedes-missing |  |
| PASS | new rows: supersedes-also-tagged |  |
| PASS | new rows: variable |  |
| PASS | new rows: optional-default |  |
| FLAG | new rows: state-wording | governing-law-mp, edu-governing-law-mp, edu-prop65-rental-warning-mp |
| PASS | new rows: edu-variable |  |
| PASS | new rows: no-prefix-on-present |  |
| PASS | new rows: NEEDS_REVIEW (listed) |  |
| PASS | no working-file pointers in MP text |  |
| PASS | every cited battery is in the battery log |  |
| PASS | every cited battery with a failed positive carries the disclosure |  |
| PASS | every topic_key has an MP row (new or tagged) | 364/364; missing:  |
| PASS | every screened shared clause has a recorded decision | 126 screened;  |
| PASS | near-identical bodyText pairs (Jaccard > 0.8) |  |
| FLAG | scope-condition flags (rule 27, AK 3) | holdover-mp:40203-unless, edu-power-line-vegetation-mp:gov-exception, edu-due-at-signing-mp:gov-exception, edu-fees-as-rent-mp:gov-exception, edu-lease-type-parity-mp:gov-exception, edu-rent-demand-bar-mp:gov-exception, edu-rent-installments-mp:gov-exception, edu-rent-payment-mp:gov-exception, edu-deposit-last-month-rent-mp:gov-exception, edu-disturbance-mp:gov-exception, edu-extended-absence-notice-mp:gov-exception, edu-prohibited-acts-renter-mp:gov-exception, edu-residential-use-only-mp:gov-exception, edu-sublet-assign-mp:gov-exception, edu-tenant-maintenance-mp:gov-exception, edu-utilities-responsibility-mp:gov-exception, edu-landlord-breach-remedy-mp:gov-exception, edu-tenant-repair-remedies-mp:gov-exception, edu-utility-landlord-account-mp:gov-exception, edu-utility-transfer-mp:gov-exception, edu-abandonment-and-mitigation-mp:gov-exception, edu-attorney-fees-mp:gov-exception, edu-cure-and-eviction-grounds-mp:gov-exception, edu-default-by-tenant-mp:gov-exception, edu-entity-landlord-court-representation-mp:gov-exception, edu-eviction-hardship-stay-mp:gov-exception, edu-eviction-service-party-mp:gov-exception, edu-criminal-activity-mp:gov-exception, edu-expedited-criminal-eviction-mp:gov-exception, edu-forfeiture-redemption-mp:gov-exception, edu-holdover-rate-mp:gov-exception, edu-landlord-remedies-termination-mp:gov-exception, edu-landlord-self-cure-mp:gov-exception, edu-lockout-for-rent-delinquency-mp:gov-exception, edu-minor-tenant-filing-mp:gov-exception, edu-notice-service-fee-mp:gov-exception, edu-notice-to-quit-waiver-mp:gov-exception, edu-possession-bond-mp:gov-exception, edu-possession-delay-mp:gov-exception, edu-post-eviction-property-mp:gov-exception, edu-purpose-limitation-mp:gov-exception, edu-rent-into-court-counterclaim-mp:gov-exception, edu-rental-application-accuracy-mp:gov-exception, edu-seasonal-tenancy-mp:gov-exception, edu-self-help-eviction-mp:gov-exception, edu-owner-move-in-reservation-mp:gov-exception, edu-owner-move-in-reservation-mp:40203-unless, edu-surrender-end-of-term-mp:gov-exception, edu-tenancy-at-will-mp:gov-exception, edu-termination-notice-mp:gov-exception, termination-notice-mp:40203-unless, edu-unauthorized-occupant-removal-mp:gov-exception, edu-waiver-by-acceptance-mp:gov-exception, edu-actual-notice-method-mp:gov-exception, edu-automatic-renewal-mp:gov-exception, edu-binding-arbitration-mp:gov-exception, edu-governing-law-mp:gov-exception, edu-lease-completeness-mp:gov-exception, edu-lease-content-requirements-mp:gov-exception, edu-lease-content-requirements-mp:40203-unless, edu-nonresident-owner-agent-mp:gov-exception, edu-notice-delivery-methods-mp:gov-exception, edu-notices-mp:gov-exception, edu-notices-mp:40203-unless, edu-optional-lease-terms-mp:gov-exception, edu-statute-of-frauds-lease-term-mp:gov-exception, edu-statutory-forms-mp:gov-exception, edu-term-change-notice-mp:gov-exception, edu-pet-policy-mp:gov-exception, edu-good-cause-notice-mp:gov-exception, edu-owner-identity-disclosure-mp:gov-exception, edu-eviction-penalty-clause-ban-mp:gov-exception, edu-jury-waiver-mp:gov-exception |
| PASS | pointer check: every row id the log names exists (master or delta) | 210 names; 6 are topic keys, not row ids; not found: none |

- **The two FLAGs, reviewed and accepted:** the state-wording matches are all in notes quoting other text (the shared clause's "laws of the State of {{state}}" in the two governing-law rows; a battery term "known to the State of California" in the Proposition 65 row); no delivered body calls Commonwealth law "state law". The scope-condition flags list rows that cite the Holdover Tenancy Act without repeating § 40201's government-landlord exception or § 40203's 'Unless otherwise agreed': rows are written for private landlords, with the exception stated in `edu-scope-mp`, `edu-eviction-process-mp` and `edu-holdover-mp` (class decision 13), and each flagged § 40203 row was read and gives the lease-set alternative.
- **Other script checks on the final rows:** quote checker (`scripts/quotecheck.py`, every single-quoted passage against the unit cited after it, on the new rows and the MP segments): about 1,840 quotes, 0 flagged. Bare-citation screen (rule 22): 11 section numbers without a title remain, all read in place and left because the title is clear from the sentence (IFC and IBC section numbers, constitution sections in a history note, a section inside a range just given with its title). Currency screen: §1.2.

## §9 Propagation notes for shared-row edits (rule 62)
- **No shared row's text changed.** The 88 tagged rows changed only in `states` (";MP" appended), `notes` (a " | MP: …" segment appended) and `last_checked` (2026-10-23).
- **Overrides** (`supersedes` set; the shared rows are untouched): `returned-payments` → tagged variant (see reason); `security-deposit-return` → `security-deposit-return-mp`; `governing-law` → `governing-law-mp`; `rental-application-accuracy` → `rental-application-accuracy-mp`; `rent-increase-midterm-ky` → `rent-increase-midterm-mp`; `rent-escalation-la` → `rent-escalation-mp`; `tax-insurance-escalation-la` → `tax-insurance-escalation-mp`.
- **For other jurisdictions:** `rental-application-accuracy`'s saving sentence covers only information the landlord may not request; jurisdictions that let an applicant answer as if an expunged or set-aside record never existed need the MP-style carve-out (the CNMI: 6 CMC §§ 2148(b), 4116(b), 4113(k), 5173(c)). Flagged, not changed (§10).

## §10 Findings for other states or the product (flagged, not fixed)
- **New builder variables:** none.
- **Builder checks:** the shared `governing-law` reads "the laws of the State of {{state}}", which reads wrongly for a commonwealth or territory (overridden for MP by `governing-law-mp`; the other territories may need the same).
- **`rental-application-accuracy`:** its carve-out covers only information the landlord may not request; jurisdictions that let applicants deny expunged or set-aside records need a wider carve-out (MP override `rental-application-accuracy-mp`).
- **Stale cross-references in Commonwealth law (for the legal watch):** NMIAC § 70-40.1-005(b) defines "Business" by 4 CMC § 1103(c), which now defines a real-property interest (the business definition is § 1103(b)); 4 CMC § 51547 still speaks of a "county"; NMIAC § 155-10.1's definitions still name IBC 2009 while § 155-10.1-601 adopts IBC 2018 (the Commission notes this); 1 CMC § 2806(c)(1)'s 40-year public-land lease term vs N.M.I. Const. art. XI, § 5(c)'s 25 years.
- **Corpus for the next pass:** add the federal, IFC and Governor's-order files listed in §1.1; strip PL line numbers at load (§1.2); the court-rule file for small claims prints both the 2014 ($3,000) and 2015 ($5,000) text.
- **`edu-cares-act-notice`:** its body speaks of "your state's notices"; it reads acceptably for the CNMI and was tagged; a jurisdiction-neutral word ("local") would suit the territories better.
- **Topic gaps found by gap discovery** (new rows keyed to existing topics): power-line vegetation duty on lessees (`edu-power-line-vegetation-mp`, topic landscaping-irrigation) and voucher move-out claims (`edu-voucher-lease-move-out-mp`, topic condition-inspection); see "Proposed topic questions".

## §11 Step D screens (rules 40-53), one line each
- **40 Formatting and placement:** §4. No Commonwealth type-size, bold, capitals, placement, translation or separate-document rule reaches residential lease text.
- **41 Just-cause:** the CNMI is not a just-cause jurisdiction. A fixed term ends on its date and a holdover without permission is a ground for removal (2 CMC § 40204(a)); periodic tenancies end on § 40203 notice. Federal limits for voucher units (24 C.F.R. § 982.310) and covered properties (CARES Act notice) are in their rows.
- **42 Required text inside a shared clause:** the only statutory form is the 3-day rent notice's statement (2 CMC § 40204(b)) — a notice, not lease text; `default-by-tenant` and `notices` defer to it. No statute requires lease text.
- **43 Cure promises:** `default-by-tenant`'s non-rent limb gives notice with no period, so § 40204(c)'s 15 days apply unless the optional `breach-cure-notice-mp` sets another; rent defaults follow the 3-day notice.
- **44 Terms the statute turns into landlord duties:** none found (no statute turns an agreed amenity into a statutory duty); the annual Building Safety certificate is a landlord duty in its own right (class decision 14).
- **45 Electronic notices:** class decision 12; `electronic-notice-ma` tagged because it excludes default, eviction and cure notices; E-SIGN consent conditions in the notice rows.
- **46 The lease as the required notice:** a written lease may designate the tenant's address for the clerk's mailing after posted service (2 CMC § 40207(d)); `eviction-service-party-mp`.
- **47 Penalties for knowingly using a prohibited term:** none in Commonwealth law (no lease-term penalty statute; Consumer Protection Act penalties apply to unfair or deceptive acts generally, class decision 6).
- **48 Separate-document requirements:** none (§4).
- **49 Collection-cost bans:** none for landlords; a third-party collector may add a fee only if the agreement expressly authorizes it (4 CMC § 51302(e)(4)); `collection-fee-mp`.
- **50 "The lease controls" wording:** no statute makes the lease control over statute; the Holdover Tenancy Act preserves added contract rights (2 CMC § 40201); `addendum-precedence` and the voucher tenancy addendum (24 C.F.R. § 982.308(f)(2)) handled.
- **51 Plain-language and consumer-contract statutes:** no plain-language lease statute; Consumer Protection Act § 5105(bb), (gg) and § 5123(a) (ambiguity construed for the consumer) applied cautiously (class decision 6); Condominium Act § 6112 unconscionability noted.
- **52 Exculpation and liability waivers:** no statute voids them; class decision 9 (cautious course; no-disclaimer variants tagged).
- **53 A figure that contradicts a shared clause:** deposit refund "time required by law" → ten days (`security-deposit-return-mp`); returned-payment "maximum permitted" → no cap (`returned-payments-ky`); holdover measure → double rent (`holdover-mp`); `periodic-tenancy-notice-wy`'s 30 days → not tagged (CNMI default 15).

## §12 Other Step C screens
- **29 Statute walk:** §14.
- **30 Read beyond the section:** read whole in the main pass: 2 CMC ch. 11 (CFHA), ch. 12 (Holdover Tenancy Act), ch. 9 (writing, recording, Art. XII implementing sections), 4 CMC §§ 5101-5123, 5141-5144, 5171-5173, 5301-5303, 7 CMC §§ 2441-2442, 3401, and the Constitution; helpers read whole every section a row relies on (open log covers C3-C7 and the main pass; C1-C2 attest).
- **31 Enacted twice:** IFC adopted by regulation (NMIAC § 72-10-855) and enforced under the Fire Safety Code Act (2 CMC §§ 7301-7340) — rows cite both; the sanitary-permit rule's statute and regulation define "room accommodation" differently — both stated; NMHC voucher plans in ch. 100-80 and ch. 100-90 — ch. 90 supersedes on conflict, rows say so.
- **32 Coverage by place or size:** senatorial-district local laws flagged (class decision 15); the Rota price freeze (island-specific); CFHA exemptions (owner of three or fewer houses; owner-occupied four-family building); sanitary permit (four or more guest rooms in the statute); IFC chapter 11 for existing buildings; Davis-Bacon-type size thresholds not relevant.
- **33 Real lease:** §15.
- **34 Scenario screen:** §16.
- **35 Outside-title search:** §17.
- **36 Topics top-down:** every section of the core chapters mapped to rows (§14) and every topic answered (§18).
- **37 Tenancy type:** fixed term, periodic (week/month/quarter/year), tenancy at sufferance and at will (2 CMC § 40202(b)-(c)), voucher tenancies (24 C.F.R. part 982), government-party leases (outside the Act), lodging (lodging-house lien; hotel occupancy tax for stays under 90 days) — each answered where it changes the rule.
- **38 Don't import another state's structure:** no residential landlord-tenant act exists; rows say so and rest on the Holdover Tenancy Act, the deposit act, the CFHA, the Consumer Protection Act and contract freedom (class decision 1); triage rejected 414 single-state clauses resting on their own state's statute.
- **39 Eviction procedure screened for duties:** the statutory route is summary possession in the Superior Court (2 CMC §§ 40205-40206; no statute authorizes self-help, and rows give the cautious course of never using it, class decision 4); service and posting (§ 40207); five working days after posted service; money judgment only if pleaded (§ 40208); the prevailing party 'may recover' reasonable court costs and attorney's fees (§ 40209); ADR rules excluded; SCRA affidavit and stay; no self-help provision (topic batteries).

## §13 Independent check (rule 80)
The check used one agent per round, run one at a time, for at most three rounds (kickoff limit), with briefs in `work/check/` (`CHECK-BRIEF.md`, with round-specific versions `R1/BRIEF.md`-`R3/BRIEF.md`). Each checker was told:
- to check against the statute and regulation text, printed whole (`scripts/printsec.py`), not against the notes, because earlier findings (helpers', the main pass's or an earlier round's) may be wrong;
- to quote every subsection a proposed wording relies on, and to write each fix as an exact old-to-new erratum whose old text occurs once in its field;
- to run a fresh battery before proposing to widen an absence claim, and to apply the Part 5 NEEDS_REVIEW policy (a point only case law could settle is stated with the cautious course and stays VERIFIED);
- to report patterns that may recur, so the main pass could sweep every delivered row before the next round (AS 11).
The row generators were frozen when round 1 started (2026-10-23T20:09:10Z); every change since is a once-only erratum in `work/errata.jsonl`, applied by the assembler with an assertion that the old text occurs exactly once.

### Round 1 (all 471 delivered rows at the time: 383 new MP rows and 88 shared rows, including `edu-cares-act-notice`, with their MP segments)
- **Findings:** ERROR 1, FIX 87 rows (108 errata), NOTE 10; 373 rows OK. Quote check on the rows as the errata leave them: 0 flagged.
- **ERROR (applied after the main pass read 2 CMC §§ 4612, 4621, 4622, 4628, 4630):** `edu-foreclosure-mp` said every foreclosure needs a court case and there is no trustee's sale. That is true of mortgages (2 CMC § 4531) but a deed of trust under the Deed of Trust Act may provide for nonjudicial foreclosure by power of sale with no redemption (2 CMC § 4621(a), (c); § 4630(a)). Three errata; the same gap fixed in `edu-foreclosure-disclosure-mp`.
- **Class decisions corrected (each reported on the first row relying on it):** 11 (the Rota freeze was stated as in effect on the pass date; EO 2026-020 of Sept. 23, 2026 continued it, but its basis, EO 2026-012, wasn't reached and significant-emergency declarations end after 30 days unless renewed, 1 CMC § 20144(g)(2)); 4 (possession "only through" the summary procedure is the cautious course, since § 40205 says the landlord 'may recover' that way); 10 (the usury tiers turn on the principal sum, not the balance); 2 (the Restatements apply only 'in the absence of written law or local customary law to the contrary').
- **Recurring patterns, all applied and swept:** freeze status stated as fact (14 rows); possession "only through" or self-help stated as unlawful, as law (9); § 40209's "may recover" written as "recovers" (7); federal points not marked FEDERAL: (7); 6 CMC § 4109(8)-(9) for § 4109(b)(8)-(9) (5); chapter-only NMIAC cites given pinpoints (3); unread law stated as fact (12, including the IFC open-flame section, which is not saved); working-file references in notes (3); voucher rules extended past their part (4); statutory conditions dropped (11, e.g. 8 CMC § 2601's domicile and spouse-first order, 15 U.S.C. § 7001(a)'s interstate-commerce condition, 1 CMC § 3705's good-faith-purchaser condition).
- **Main-pass sweep after round 1** (10 more errata, `S1-1`-`S1-10`): "possession can be recovered only through the Superior Court" restated as the cautious course in five more education rows; a "courts often read" Restatement statement labelled; E-SIGN's commerce condition added to two more rows; two tag reasons reworded to cite class decision 4. A script found no quoted federal citation without FEDERAL:.

### Round 2 (100 rows: 99 edited since round 1, each with its previous text, and the new `edu-voucher-lease-move-out-mp`)
- **Findings:** ERROR 0, FIX 16 rows (22 errata), NOTE 12; 72 rows OK. One fresh battery (MP-K2-001).
- **Applied:** the new voucher row's claim is a damage claim "against the tenant" with an owner-breach exception, and the older plan's § 100-80-1520(e) is now read with its own subsection (a) and the Commission comment labelled as a comment; a voucher rent quote corrected to NMIAC § 100-90-830(d)(3); the deposit-return trigger aligned with `security-deposit-return-mp` (ten days from the day the tenant gives up possession); owner liability for agents and a guarantor's payment labelled as cautious courses; the SCRA spouse/dependent right corrected to 50 U.S.C. § 3955(a)(4)(A)'s catastrophic-injury wording; "no treble-damages rule" narrowed (7 CMC § 2442's bad-check option); stale notes fixed after round-1 body edits; NMIAC § 80-20.1-245(a)'s wage and "mandated by law" conditions restored.
- **Main-pass sweep after round 2** (16 errata, `S2-1`-`S2-16`): the "carries for the Northern Mariana Islands" typo (missing "MP") in 16 more education rows; class decisions 4 (§ 40209 "may recover") and 10 (§ 51302(e)(4)'s "or is otherwise legally chargeable") reworded.

### Round 3 (last round; 110 rows: 32 edited since round 2 and a consistency set of 78 unchanged rows resting on § 40209, the price freeze, foreclosure, the deposit-return trigger and § 4109(b))
- **Findings:** ERROR 0, FIX 21 rows (26 errata), NOTE 9; 80 rows OK. Two fresh batteries (MP-K3-001, superseded by the wider MP-K3-002, which the row now cites). Quote check on the rows as the errata leave them: 0 flagged.
- **Applied (`K3-1`-`K3-26`):** the three-day rent notice may be left at the unit only "if the tenant is absent", and its form need only be "substantially" the statutory one (four rows); the court-only possession route restated as the cautious course in three more rows (class decision 4); § 40209's award written as "may recover" in one more row, and the `default-by-tenant` MP segment now says the statutory award covers only actions under the Act while the clause's wider reach is a contract term; the PTFA's notice-of-foreclosure definition quoted through 'or pursuant to provisions in a mortgage, deed of trust, or security deed', and the foreclosure absence narrowed to what the Code says in terms (prior recorded encumbrances; unsettled); E-SIGN § 7001(b)(2) read as not requiring anyone to agree, rather than as barring a lease term; a new law reaching existing leases made to depend on its own terms; assistance-animal pet charges written as the cautious reasonable-accommodation course, not a stated ban; the cannabis nuisance rule's 'in violation of Commonwealth law' condition restored; the Saipan blight duty to keep walks and parking areas clear attributed to the commercial subsection (§ 30508(b)) and the residential rule stated; the IFC § 903 fine stated as the fixed scheduled fine, not a maximum; EO 2026-005's date corrected (signed April 11, 2026, before Sinlaku's landfall); the deposit-return trigger aligned in one more education row; the modification-restoration rule given its condition; the SCRA and lead-disclosure points marked FEDERAL:; two absence sentences now cite the batteries that back them (MP-K2-001, MP-K3-002); the `edu-tpa-sunset-mp` notes now quote 1 CMC § 20144(g)(2) like its sibling freeze rows.
- **NOTEs, no change:** `collection-fee-mp` and `edu-required-fees-mp` leave out § 51302(e)(4)'s 'or is otherwise legally chargeable', which makes them stricter than the law and harmless as advice; `keys` and `edu-dv-deposit-timing-mp` paraphrase slightly broadly in a tag reason or an aside; `edu-entire-agreement-mp` drops § 4912's 'except by operation of law' in advice to put changes in writing; `edu-employee-screening-mp` and `edu-security-devices-mp` confirmed as corrected in round 2. Three NOTEs were acted on after the check (below).
- **Class decision 4** was reworded after round 3 to say the three-day notice contains a statement 'in substantially the following form' (the statutory text).

### Edited after the last check
Round 3 was the last round the kickoff allows, so the errata applied after it were not checked again. The quote checker, the integrity checker (§8) and the bare-citation screen were rerun on the final rows: 0 quotes flagged, no failures, only the accepted FLAGs.

| Row | Errata | What changed |
|---|---|---|
| `edu-default-by-tenant-mp` | K3-1, K3-2 | "if the tenant is absent" condition; the treble-damages absence now cites MP-K2-001 |
| `edu-foreclosure-mp` | K3-3-K3-5, S3-8 | PTFA definition quoted in full; lease-against-buyer absence narrowed; § 4612's stated purpose quoted as written (the checker's NOTE: "USDA Rural Development" isn't in the text) |
| `edu-statutory-early-termination-mp` | K3-6, K3-7 | SCRA point marked FEDERAL:; forfeiture absence cites MP-K3-002 |
| `edu-addendum-precedence-mp` | K3-8 | lead-disclosure cite marked FEDERAL: |
| `edu-electronic-signatures-mp` | K3-9, K3-10 | E-SIGN § 7001(b)(2) reading; "if the tenant is absent" |
| `edu-entire-agreement-mp` | K3-11 | new law reaches existing leases only by its own terms |
| `edu-notices-mp` | K3-12 | 'substantially the following form' |
| `edu-pet-fees-mp` | K3-13 | assistance-animal charges as the cautious course |
| `edu-pet-policy-mp`, `edu-early-termination-mp`, `edu-keys-mp` | K3-14, K3-22, K3-25 | court-only possession as the cautious course (class decision 4) |
| `edu-cannabis-mp` | K3-15 | 'in violation of Commonwealth law' condition |
| `edu-common-area-use-mp` | K3-16 | § 30508(a) and (b) attributed correctly |
| `edu-fire-sprinkler-duty-mp` | K3-17 | fixed scheduled fine for IFC § 903 |
| `default-by-tenant` (MP segment) | K3-18 | § 40209's reach vs the clause's contract term |
| `edu-security-deposit-return-mp` | K3-19 | deposit-return trigger aligned |
| `edu-security-deposit-use-mp` | K3-20 | restoration condition |
| `edu-disaster-duties-mp` | K3-21 | EO 2026-005's date |
| `edu-optional-lease-terms-mp` | K3-23 | § 40209 "may recover" |
| `edu-tpa-sunset-mp` | K3-24 | 1 CMC § 20144(g)(2) quoted |
| `edu-part5-nonwaivable-mp` | K3-26 | "if the tenant is absent"; 'substantially' |
| `edu-notice-to-quit-waiver-mp`, `edu-owner-identity-disclosure-mp`, `edu-landlord-self-cure-mp` | S3-1-S3-3 | main-pass sweep of the court-only and "recovers" patterns |
| `edu-eviction-service-party-mp` | S3-4 | "if the tenant is absent" |
| `edu-security-deposit-cap-mp` | S3-5, S3-6 | acting on a round-3 NOTE: the one-month NMHC cap is in the older plan, which the Law Revision Commission's comment treats as superseded where it conflicts with ch. 100-90; the owner-set amount under the later rules added |
| `security-deposit-return-mp` | S3-7 | acting on a round-3 NOTE: refund goes to Tenant's last known address if no forwarding address is given (4 CMC § 5171's duty does not depend on an address) |
| `edu-landlord-lien-mp` | S3-9 | court-only possession labelled as the cautious course (final sweep of the class decision 4 pattern) |
| Class decision 4 (log §2.2) | — | 'in substantially the following form' |

Rows edited after the last check: 28 (26 education rows, the `security-deposit-return-mp` clause and the `default-by-tenant` MP segment).

## §14 Gap-discovery source 1 — statute walk (rule 29)
- **Read whole, section-open, in the main pass:** 2 CMC ch. 11 (§§ 40101-40115), ch. 12 (§§ 40201-40210), ch. 9 art. 1-2 (§§ 4911-4916, 4921) and §§ 4971-4973, 4982; 4 CMC §§ 5101-5123, 5141-5144, 5171-5173, 5301-5303; 7 CMC §§ 2441-2442, 3401.
- **Diff** (`scripts/walk.py` over every delivered row and MP segment): 68 sections in those chapters and articles; 65 cited by at least one delivered row. The three not cited: 2 CMC § 40109 (agency subpoenas — procedural); 2 CMC § 40113 (NMHC may make rules to carry out the CFHA; no rules adopted under it were found, MP-M-WALK01); 4 CMC § 5144 (the price-freeze act is not an exclusive remedy — procedural). None needs a row.

## §15 Gap-discovery source 2 — real-lease comparison (rule 33)
- **Search for a professional CNMI lease:** no Realtors-association, apartment-association or property-manager residential lease for the CNMI is published free online. Searches (2026-10-23): "NMHC lease"; "Saipan residential lease pdf" (a lawinsider result was a Kansas City housing authority lease, rejected); "Saipan residential rental agreement form CNMI lease agreement template" (results on onestop.cnmi.gov under random paths, e.g. https://onestop.cnmi.gov/student-files/YuQXf2/uRE15n/residential-rental-agreement.pdf, are auto-generated pages with no lease terms and no CNMI law — rejected; Department of Public Lands notices are public-land commercial leases — not residential); "Northern Mariana Islands landlord tenant handbook guide renters rights Saipan" (no official handbook; a Saipan Tribune article, "NMI law offers no protection for tenants", https://saipantribune.com/?p=214812, is a news lead consistent with class decision 1). The Judiciary's forms page has no landlord-tenant form.
- **Lead used (weak):** the Northern Marianas Housing Corporation's Section 8 administrative plans, NMIAC ch. 100-90 (2014, compiled June 28, 2019) and ch. 100-80 (superseded where they conflict), the only free document that sets lease terms for CNMI rentals. It is a program rule, not a lease, so it is a lead only.
- **Term-by-term comparison** against the library (sections read: §§ 100-90-320, -330, -435, -505, -510, -515, -520, -830, -1110, -1401, -1405, -1410, -1415, -1840; §§ 100-80-710, -801, -1501, -1520): lease approval before signing (§ 100-90-830) and the HUD tenancy addendum — now in `edu-voucher-lease-move-out-mp` with 24 C.F.R. § 982.308; HQS inspections, abatement and termination (§§ 100-90-505 to -520) — `edu-subsidy-habitability-proration-mp`, `edu-subsidized-inspection-refusal-mp`; the one-month deposit cap (§ 100-80-710) — `edu-security-deposit-cap-mp`; owner obligations (§ 100-90-1410) — maintenance and utilities rows; grounds for denial and termination (§ 100-90-435) — screening and criminal-activity rows; **move-out damage claims (§ 100-90-1110(b): notify NMHC and request a close-out inspection within ten days of learning of the move-out; § 100-80-1520(e): no claim unless the inspection is done before repairs) — no row had it: new `edu-voucher-lease-move-out-mp`** (battery MP-M-SRC2-01).

## §16 Gap-discovery source 3 — landlord-scenario screen (rule 34)
- **Scenarios:** 143 (`work/main/scenarios.tsv`) across advertising (5), screening (18), signing (16), move-in (9), rent (14), entry (5), repairs (13), the tenancy (25), sale (5), ending the tenancy (17) and eviction (16).
- **Run:** each scenario's search terms were run against every delivered MP row and MP segment (`scripts/scenario_screen.py`): every scenario reaches at least one row; the six with three or fewer matching rows were read by hand and are answered (eviction-history screening, Social Security numbers, giving a lease copy, CO detectors, rent control, deposits on sale).
- **Gaps found:** none beyond those found by sources 2 and 4. The earlier run (before the canvass) had 21 scenarios with no row; all are now answered by canvass rows (e.g. a non-NMD applicant's long lease — `edu-foreign-ownership-mp`; lease language — `edu-translation-duty-mp`).

## §17 Gap-discovery source 4 — outside-title search (rule 35)
- **Corpus and engine:** local batteries over the whole Code (7,189 sections), NMIAC (284 chapters), public laws 2016-2026 (245), the Constitution, the Covenant and the court rules (§1.5).
- **Constitution and Covenant:** read whole (§1.3); no provision reaches a private residential lease beyond art. XII (class decision 7).
- **Screen:** MP-M-OT01 (corpus: Code, NMIAC, public laws 2016-2026, Constitution, Covenant, court rules; terms "landlord(s)", "tenant(s)", "tenancy/tenancies", "lessee(s)", "lessor(s)", "rental agreement/unit/housing/property", "leased premises", "dwelling unit(s)"; 195 hits; controls passed (nonsense 0; must-hit 3331); positives passed (real 2 CMC § 40204)), diffed by script against every citation in the delivered rows (`scripts/outside_screen.py`, `work/main/outside_screen.tsv`): 127 units cited, 68 not.
- **The 68 uncited units, by kind:** casino and gaming (Tinian casino leases and licensees, 10 CMC §§ 2537-25183; 4 CMC § 2323; NMIAC ch. 170-30.2, 170-30.8); banking and safe-deposit boxes (4 CMC §§ 6521-6527); UCC filings (5 CMC §§ 9402, 9408); public-land, homestead, port, marina and agency leases (1 CMC §§ 2808, 6421; 2 CMC §§ 2164, 2171, 4150, 4971, 4973; NMIAC ch. 40-20.1, 40-20.2, 85-30.3, 85-30.6, 85-40.2, 145-70); program and tax items (2 CMC §§ 40304, 40308 lease-to-own administration; 4 CMC §§ 1503, 51101, 8123; NMIAC ch. 55-60, 60-10, 110-40, 120-10, 170-10.1, 170-20.3); divorce co-tenancy (8 CMC § 1833); motor-scooter flags and taxi names (9 CMC § 5703; NMIAC ch. 20-80); oil-spill lessees (3 CMC § 5142); self-storage lien notices (4 CMC §§ 51535-51538 — covered by `edu-storage-space-mp` through § 51536); condominium and land-lease condominium formation (2 CMC §§ 6220, 6704); Saipan scrap metal and Saipan/Tinian address numbers (10 CMC §§ 3155, 3212, 3215, 20314 — local law, flagged); and **4 CMC §§ 8211-8212 — power-line vegetation clearance, a duty on "lessees or renters" where appropriate: new row `edu-power-line-vegetation-mp`, and `edu-landscaping-irrigation-mp` corrected from "Confirmed absent" to "Mixed"**.

## §18 Topic canvass (rules 27, 36)
- **Method:** seven slices (C1-C7, 52 topics each) covering every `topic_key` in `lease-clause-topics.md`. At most two agents ran at a time, each saving one JSON line per topic, with its rows, after every topic (`work/CANVASS-BRIEF.md`). The brief listed the recurring conditions in their own words (§ 40201's government exception, § 40204(c)'s 'when the lease is silent', § 40203's and § 40202(a)'s 'Unless otherwise agreed', § 5171's reach, the CFHA exemptions, § 5120's merchant), the Part 5 NEEDS_REVIEW policy, the class decisions, the main-pass clauses and the saved federal list, and was updated as sources were added.
| Slice | Topics | Rows | Answers |
|---|---|---|---|
| C1 | 52 | 54 | Confirmed absent 31, Mixed 11, Present 10 |
| C2 | 52 | 53 | Confirmed absent 34, Mixed 5, Not applicable 2, Present 11 |
| C3 | 52 | 53 | Confirmed absent 28, Covered by tagged row 1, Mixed 15, Present 8 |
| C4 | 52 | 54 | Confirmed absent 25, Mixed 17, Present 10 |
| C5 | 52 | 52 | Confirmed absent 23, Mixed 12, Present 17 |
| C6 | 52 | 53 | Confirmed absent 36, Mixed 7, Not applicable 1, Present 8 |
| C7 | 52 | 52 | Confirmed absent 26, Mixed 18, Not applicable 1, Present 7 |
- **Totals:** Confirmed absent 203, Covered by tagged row 1, Mixed 85, Not applicable 4, Present 71.
- **Coverage:** a script confirms every one of the 364 topics has at least one delivered MP row keyed to it, new or tagged (§8). Duplicates across slices: none (near-identical body check, §8); rows that touch another slice's subject name that row in double quotes.
- **Merge edits** (before the check, as once-only errata `M1`-`M20` and `B1`-`B106` in `work/errata.jsonl`): rows repointed to tagged clauses and overrides (M1-M5, M7-M8, M11-M13), `holdover-mp`/`termination-notice-mp` fit (M9-M10), battery disclosures (M14-M15), an education-row variable removed (M16), the landscaping row corrected after gap source 4 (M17-M18), a nonexistent section in a disclosure (M19), a battery citation updated (M20), a working note removed (M6), and 106 bare-citation expansions (B1-B106, rule 22).

## §19 Conformance-table entry
MP (2026-10-23), drawn from this log's §§ 4, 6.1, 11, 12 and 14-18. Proposed column (Claude Code sets it at sync):
| Rule | MP | Where |
|---|---|---|
| 16 Currency | PL list live-checked to PL 24-41; 538 cited sections screened against PLs 2016-2026; PL text cleaned | §1.2 |
| 19 Batteries | every run with controls and positives; failed positives rerun and disclosed; positive-less runs re-run | §1.5 |
| 24 Corpus | hash reproduced; completeness proved against site indexes; nine Code PDFs byte-matched | §1.1 |
| 26 Tag first | 126 shared read; 1,315 single-state triaged; reasons in every segment | §2 |
| 27 Canvass | 364/364 topics with an MP row | §18 |
| 29 Statute walk | 68 sections; 3 uncited, reasons given | §14 |
| 33 Real lease | none free; NMHC voucher plans as weak lead, compared section by section | §15 |
| 34 Scenarios | 143 scenarios, all answered | §16 |
| 35 Outside titles | 195 units; 68 uncited read; one new row | §17 |
| 40 Formatting | no rule reaches lease text | §4 |
| 41 Just cause | not just-cause | §11 |
| 45 E-notices | class decision 12 | §11 |
| 52 Exculpation | class decision 9 | §11 |
| 54 Optional clauses | 14 MP options offered; five declined with reasons | §6.1 |
| 80 Independent check | see §13 | §13 |

## Proposed SOP changes
- **Rule 24 (browser transcription):** when the harness refuses folder access for browser downloads, transcribe the page slice and prove it by equality of the whitespace-collapsed SHA-256 of the saved file with the SHA-256 the browser computes of the same slice; record it as weaker than a byte copy. Reason: the auto-mode classifier refused `~/Downloads` access in this pass, and 40 federal, IFC and Governor texts were saved this way, every one matched.
- **Rule 19 (public-law text):** strip bill line numbers and running page headers from session-law texts before searching, and re-run every logged battery over the cleaned text when the defect is found. Reason: the CNMI's public-law PDFs print line numbers inside sentences; a phrase search missed PL 24-22 (C2).
- **Rule 19 (positives):** the battery tool should refuse a run with no positive. Reason: ten main-pass runs were logged with none (two re-run during the pass, eight just before the check).
- **Rule 12 (federal sections before the canvass):** at Step A, ask Taylor once to approve saving the federal sections a residential canvass predictably needs (FHA §§ 3602-3607, 3617; HUD 24 C.F.R. §§ 100.203-.204; FCRA §§ 1681a, 1681m, 1681s-2, 1681w with 16 C.F.R. § 682.3; SCRA §§ 3931, 3951, 3955; VAWA § 12491; PTFA; CARES § 9058; E-SIGN §§ 7001, 7003, 7006; bankruptcy §§ 362, 365; voucher 24 C.F.R. §§ 982.308, 982.310, 982.404; lead §§ 4852d, 745.113). Reason: three later batches here needed five helper resumptions to replace general mentions.
- **Rule 22 (bare-citation fixer):** generate same-field expansions in descending position order and simulate each before writing the next, so overlapping errata windows don't fail the once-only assertion. Reason: the first MP run's 106 expansions failed on the second erratum.
- **Rule 59 (quote checker):** don't put a possessive "s'" (for example "15 days' written notice") inside a single-quoted statute passage; quote around it. Reason: the checker read the apostrophe as the closing quote and flagged a correct quote.
- **Rule 26 (tag reasons):** write full citations in tag reasons from the start ("2 CMC § 40205", not "§ 40205"); the bare-citation screen covers MP segments too. Reason: 13 bare cites in MP tag reasons.
- **Rule 33 (territories with no free lease):** a housing authority's voucher administrative plan is the usual weak lead; compare it section by section, including move-out and claim rules. Reason: NMIAC § 100-90-1110(b)'s ten-day move-out notice was found only this way.
- **Rule 35 (outside-title diff):** run one battery for tenancy vocabulary over the whole corpus and diff its units against every delivered citation by script; read every uncited unit. Reason: the power-line vegetation duty on renters (4 CMC § 8211(c)) was found only this way.
- **Rule 30 (foreclosure rows):** before a row says foreclosure needs a court case, search for every security-instrument statute (mortgage, deed of trust, power of sale), not only the mortgage chapter. Reason: the CNMI's Deed of Trust Act (2 CMC §§ 4611-4637) allows a trustee's sale with no redemption; check round 1 found it after two rows said court-only.
- **Rule 16 (emergency orders):** state an emergency order's status only as of the last order read, and check the emergency statute's automatic expiry. Reason: the CNMI's significant-emergency declarations end after 30 days unless renewed (1 CMC § 20144(g)(2)); 14 MP rows said the Rota freeze was in effect on the pass date, resting on an order (EO 2026-012) that wasn't reached.
- **Kickoff template (citation formats):** list the court-rule cites in their current form (small claims "Com. R. Civ. P. 83" is kept in force by a note to the 2019 "NMI R. Civ. P."; the dollar limit is in a 2015 order). Reason: the kickoff's example and the corpus's rule files differ.

## Proposed topic questions
- `termination-notice`: Does the statute let the lease change the default notice periods for ending a periodic tenancy ("unless otherwise agreed"), and in which direction? (CNMI: 2 CMC § 40203.)
- `cure-and-eviction-grounds`: May the lease set its own cure period and service method for non-rent breach notices, with the statutory period applying only when the lease is silent? (CNMI: 2 CMC § 40204(c).)
- `landscaping-irrigation`: Does a utility statute make lessees or renters keep trees and plants clear of overhead power lines? (CNMI: 4 CMC §§ 8211(c), 8212.)
- `condition-inspection`: For voucher tenancies, must the owner notify the housing agency and request a close-out inspection within a deadline before claiming damages? (CNMI: NMIAC § 100-90-1110(b).)
- `rental-application-accuracy`: May an applicant lawfully answer as if an expunged, sealed or set-aside record never existed? (CNMI: 6 CMC §§ 2148(b), 4116(b), 4113(k), 5173(c).)
- `lease-term-limitation`: Must a married owner get the other spouse's written consent to lease for more than one year, or a customary trustee the family's? (CNMI: 8 CMC §§ 1821(d), 2904(c).)
- `statute-of-frauds-lease-term`: Must a lease over one year be acknowledged before a notary to be recorded, and is an unrecorded one invalid against a later good-faith purchaser? (CNMI: 1 CMC §§ 3704-3705.)
- `alarm-duties`: Does the jurisdiction adopt the fire code dynamically ("the most up to date version"), so that a new edition changes alarm rules without rulemaking? (CNMI: NMIAC § 72-10-855.)

## Sync review (Claude Code, 2026-10-23)
- **Merge:** `merge-delta.py --base 5ccb236`: 384 new rows and 88 shared rows tagged MP, 10,756 rows in all. 472 active Northern Mariana Islands rows (105 lease clauses, 367 education rows), every one VERIFIED; no NEEDS_REVIEW row to close.
- **Edited after the last check (§13):** the 28 rows read against the corpus Code text. One fix: `edu-default-by-tenant-mp` said a holding-over tenant "owes" double rent; 2 CMC § 40205 says the landlord 'may also recover' it, and the double-rent reading is an open case-law question (§7), so the row now says the tenant "can be made to pay" it (class decision 4's pattern, which the check swept for § 40209 but not this sentence). The rest match: the 'if the tenant is absent' service condition and 'substantially the following form' (§ 40204(b)), the lease-silent condition on the 15-day cure notice (§ 40204(c)), the ten-day refund (4 CMC § 5171; the clause counts calendar days, the cautious course against the findings' "business days", and its notes say so), and the court-only possession route labelled as the cautious course.
- **Core rules spot-checked against the corpus Code text:** 2 CMC §§ 40201 (government leases excluded; parties may add rights), 40202 (rent timing 'Unless otherwise agreed'; holdover after a written term is a tenancy at sufferance; accepting rent is no renewal), 40203 (60/30/15/7 days 'Unless otherwise agreed'), 40204 (three days excluding weekends and holidays, the statutory statement, hand delivery or left at the premises if the tenant is absent; 15 days to cure when the lease is silent), 40205-40206, 40208 (money judgment only if the complaint expressly and specifically asks), 40209; 4 CMC §§ 5142 (price freeze on 'housing rentals including apartments and condos') and 5171; 7 CMC § 3401; N.M.I. Const. art. XII, §§ 1, 3, 6 (leaseholds over 55 years including renewal rights; void ab initio). The rows state them accurately.
- **Every-reading rule:** `security-deposit-return-mp` (ten calendar days) works whether § 5171 means calendar or business days and whether an individual landlord is a "business"; `holdover-mp` takes the lower (in-place-of) reading of double rent, which is lawful under either reading; the rent-increase clauses yield to any price freeze; `landlords-access` rests on no statute. No change needed.
- **Guards:** all pass with no fixes (gap discovery, checklist reconciliation, clause basis, section pointers, legal-watch config). Backend tests: 446 passed.
- **Same-topic pairs:** three, each an optional companion (`prompt-payment-discount-la` beside `late-fee`, `improvements-ownership-la` beside `no-alterations`, `rent-escalation-mp` beside `rent-increase-midterm-mp`), as in American Samoa.
- **Citations file:** `lease-clause-citations-MP.csv`, 472 rows (204 CITED, 206 CONFIRMED_ABSENT, 62 GENERIC: shared clauses tagged as written whose MP segment cites no section). Short-form section cites ("§ 40205") are read as the title named nearest before them; NMIAC-shaped numbers as NMIAC.
- **SOP 1.84:** all twelve proposals adopted (rules 12, 16, 19, 22, 24, 26, 30, 33, 35, 59; the kickoff-template one as rule 24's citation-form note); MP conformance column added from §19 and §6.1. Eight topic questions added. No new `{{variables}}` or topic keys.
- **Builder facts:** Article XII's 55-year limit for tenants not of Northern Marianas descent, spouse's consent to leases over a year, Carolinian family land and homestead permits are added to backlog M.16 with American Samoa's land status.
- **Legal watch:** none; LegiScan doesn't cover the Northern Mariana Islands (backlog item 34).

## Rule type: early termination (Claude Code, 2026-11-12)

Taylor's decision 2026-11-12: `early-termination-ks` is now `rule_type` RECOMMENDED, not REQUIRED, with the shared `early-termination-ks` and every state version that copied its label (OH, NV, TX, NJ, AZ, GA, SC, NC, VA, PA, IL). Under SOP rule 56, REQUIRED means a statute requires the clause in the lease, and no state's does. The label is research metadata only; no clause text changed. Taylor's lesson 2 (flag a lease without an early-termination clause) stays as a builder warning in the backlog.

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

Taylor's decision 2026-11-20: compare the library's topic list with the uniform model laws (the 1972 Uniform Residential Landlord and Tenant Act, the Revised URLTA of 2015, and UCC § 3-311) and answer any topic they raise that the library lacked. Two did: checks marked 'paid in full' (`paid-in-full-payments`) and a general duty of good faith (`good-faith-obligation`). This jurisdiction's rows are `edu-paid-in-full-checks-mp` (VERIFIED; 5 CMC § 1207; 7 CMC § 3401) and `edu-no-good-faith-obligation-mp` (VERIFIED; Absence: the Holdover Tenancy Act (the Commonwealth has no residential landlord-tenant act)). Each was researched from official text by an independent agent; every quotation was machine-checked against the saved page and the quotes are in each row's notes. 

### Declined option, 2026-11-21 (Taylor's decision)

- `edu-no-subordination-clause` tagged here and in every jurisdiction: the library offers no clause subordinating the lease to a mortgage (rule 54 row); the tenant's foreclosure protection is the federal PTFA (`edu-ptfa-foreclosure-tenants`).

## Lead-paint applicability (Claude Code, 2026-11-21)

Uniform federal label correction (rule 62): the shared `lead-based-paint` is now CONDITIONAL/REQUIRED (it was REQUIRED), since the federal disclosure applies only to housing built before 1978; no text changed. The app now adds it automatically, locked, when the property was built before 1978 or its year built isn't entered, and leaves it off for 1978 or later (Taylor's decision 2026-11-21).

## Required-label correction (Claude Code, 2026-11-21)

Taylor's decision 2026-11-21: a clause is REQUIRED only when a statute requires it in the lease (SOP rule 56). Rows labeled REQUIRED whose research found no such statute (basis SERVES_LANDLORD or CONSTRAINED_TERM) are now RECOMMENDED; required text that applies only to some properties is CONDITIONAL/REQUIRED. No clause text changed. This jurisdiction's rows:

- `security-deposit-use` (REQUIRED/PROHIBITED to RECOMMENDED/PROHIBITED/CONSTRAINED)
- `default-by-tenant` (REQUIRED to RECOMMENDED)
- `assistance-animal-accommodation` (REQUIRED to RECOMMENDED)
- `services-utilities-provided-ks-oh` (REQUIRED to RECOMMENDED)

## Required and Legal duty labels (Claude Code, 2026-11-22)

Taylor's decision 2026-11-22 (SOP 2.19, rule 56): a clause is REQUIRED only when the law requires the text in the lease itself; LEGAL_DUTY when the law requires the landlord to give the tenant the information but not in the lease (the clause is one way to do it); text required only if the landlord uses a term is CONSTRAINED. Each row below was read against its notes' statutory text; the reason is in the row. No clause text changed.

- `lease-copy-receipt-hi`: CONDITIONAL to LEGAL_DUTY

## Tags for situational clauses (Claude Code, 2026-11-22)

Taylor's decision 2026-11-22: every clause shows a tag. A clause that applies only in some situations now carries the label it has when it applies (SOP rule 56): Recommended where the research found no statute requiring it and it serves the landlord, Optional where it is a term the landlord chooses within the law's limits, Required or Legal duty where its notes' statute was read and requires it. No clause text changed.

- `extended-absence-notice-ks`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `rules-ia`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `tenant-caused-damage-nm`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `rent-concession-wi`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `criminal-activity-ky`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `nonrefundable-fees-wv`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `electronic-notice-ma`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `cannabis-restrictions-ak`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `arbitration-agreement`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `ev-charger-installation-hi`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `furnishings-included-la`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `prompt-payment-discount-la`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `improvements-ownership-la`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `appliances-excluded-la`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `scheduled-services-entry-la`: CONDITIONAL to CONDITIONAL/CONSTRAINED
- `showing-notice-la`: CONDITIONAL to CONDITIONAL/CONSTRAINED
- `association-approval-la`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `detector-care-la`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `carpet-cleaning-ar`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `no-liens-ar`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `owner-occupancy-termination-ar`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `pest-cooperation-pr`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `tenant-repair-agreement-pr`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `animal-care-access-vi`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `tenant-caused-fines-as`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `rent-increase-midterm-mp`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `rent-escalation-mp`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `tax-insurance-escalation-mp`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `casualty-termination-mp`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `abandoned-property-mp`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `government-fee-reimbursement-mp`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `breach-cure-notice-mp`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `collection-fee-mp`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `unpaid-damages-interest-mp`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `rental-inspection-mp`: CONDITIONAL to CONDITIONAL/RECOMMENDED
- `eviction-service-party-mp`: CONDITIONAL to CONDITIONAL/RECOMMENDED

## Pet rent wording (Claude Code, 2026-11-22)

Taylor's decision 2026-11-22: the 2026-11-22 applicability read found that `pet-policy-or` stated pet rent unconditionally, so a lease with an approved pet but no pet rent would state a pet rent of nothing. The pet rent is now 'if applicable', as most states' pet clauses already say. Uniform edit; no claim or condition changed (SOP rule 78). Pet clauses stay Recommended: a landlord includes one only by choosing it.

## Notes to the landlord moved out of clause text (Claude Code, 2026-11-24)

The bracketed note that opened each clause below was removed from its text, so it no longer prints in the lease; no lease term changed. A note saying when the clause fits is now its "Use when" line in `lease-clause-library/clause-guidance.csv`; a bare "[Optional.]" was dropped (the tag says it). Clauses: `rent-concession-wi`, `cannabis-restrictions-ak`, `scheduled-services-entry-la`, `showing-notice-la`, `animal-care-access-vi`, `furnishings-included-la`, `guaranty-as`.

## Bracketed prompts cleared (Claude Code, 2026-11-27)

Taylor approved. Every bracket in this state's own clause text was handled as in Colorado's pilot: formatting moved to `docs/pdf-formatting.md`, a note to the landlord moved to the clause's "Use when" line, its education or a field's help, and a blank or choice became a `{{variable}}` asked under the clause. No lease term changed. Bracketed prompts cleared 2026-11-27 (14 clauses). Existing fields now fill the rent schedule and index terms (North Dakota's rent_escalation_kind, with the A/B letters dropped), the insurance and tax pass-through terms (Illinois' and New York's base year, share, notice and payment fields), the casualty end-notice days, the days to claim left-behind belongings, the government fee share and repayment days, the cure days, the collection demand days and fee cap, the interest demand days, the repair contact, emergency hours and reimbursement days, the tenant's mailing address and change-notice days, and the periodic notice days; Northern Mariana Islands help gives this jurisdiction's floors and examples. New questions under the clause: days to pay charges above the deposit, the index base period and whether there is a ceiling, whether the premium is for the property or the building, whether real property tax is shared (the optional tax limb), the mail used for a posted cure notice, days before interest starts, a monthly interest rate, hours' notice of a building safety inspection, and the posted Gun Free Zone (shared with Guam). One limit, read: interest no more than 1 percent a month (4 CMC § 5301, read on cnmilaw.gov). The 14-day casualty and 30-day belongings floors are drafting choices, and the periodic notice floors are statutory defaults the parties may vary ("Unless otherwise agreed", 2 CMC § 40203, read on cnmilaw.gov), so all three are help, not limits. No education changes: every legal note was already in the linked row. Nothing held.

Clauses: `security-deposit-return-mp`, `rent-escalation-mp`, `tax-insurance-escalation-mp`, `casualty-termination-mp`, `abandoned-property-mp`, `government-fee-reimbursement-mp`, `breach-cure-notice-mp`, `collection-fee-mp`, `unpaid-damages-interest-mp`, `designated-repairer-mp`, `rental-inspection-mp`, `eviction-service-party-mp`, `termination-notice-mp`, `firearms-mp`.

## Bracketed prompts cleared in shared clauses (Claude Code, 2026-11-27)

Taylor approved. Every bracket in the clauses this state shares with others was handled as in Colorado's pilot: formatting moved to `docs/pdf-formatting.md`, a note to the landlord moved to the clause's "Use when" line, its education or a field's help, and a blank or choice became a `{{variable}}` asked under the clause. No lease term changed. Shared clauses (one text tagged in several states): every bracket cleared so the text reads correctly in each tagged state. Blanks became existing variables wherever one meant the same thing (stored rent, payment, utility, parking, contact and guarantor data first), "Optional. Use only if" notes became Use when lines, and a choice became a pick-one whose wording is the bracket's own. Help that is one state's rule went to that state's help only (field_help with a state). Limits: Montana and Mississippi month-to-month (30) and week-to-week (7) floors on the periodic-tenancy notice, written from the statute quotes in the research notes and marked unread (mca.legmt.gov and Lexis not read this session). Every other number the brackets named (14, 30, 7) is a drafting choice, so it is help. Nothing held.

Clauses: `due-at-signing`, `acceptable-payment-methods`, `utilities-paid-by-landlord`, `assigned-parking-space`, `lead-based-paint`, `utility-allowance-cap-co`, `storage-space-ks-oh-ca`, `rules-ia`, `rent-concession-wi`, `rent-installments-or`, `pet-policy-or`, `returned-payments-ky`, `nonrefundable-fees-wv`, `electronic-notice-ma`, `tenant-death-contact-nh`, `cannabis-restrictions-ak`, `arbitration-agreement`, `ev-charger-installation-hi`, `lease-copy-receipt-hi`, `furnishings-included-la`, `prompt-payment-discount-la`, `improvements-ownership-la`, `appliances-excluded-la`, `scheduled-services-entry-la`, `showing-notice-la`, `association-approval-la`, `carpet-cleaning-ar`, `no-liens-ar`, `owner-occupancy-termination-ar`, `tenant-repair-agreement-pr`, `animal-care-access-vi`, `fees-and-charges-vi`, `tenant-caused-fines-as`, `move-in-condition-report-as`, `guaranty-as`, `landlord-self-cure-as`.

## Smoking policy picked on the property (Claude Code, 2026-11-28)

Taylor, 2026-11-28: the property page asks the smoking policy once (smoke-free, designated areas, or allowed), and each lease gets the matching version. Added `smoking-designated-areas` (Recommended): its smoke-free version word for word except where smoking is allowed, plus 'Smoking in a listed area is still not permitted where the law prohibits it.' The smoke-free version is now the default of the same pick-one group (a choice_group added to it; text unchanged). Research basis: this jurisdiction's smoking-policy and cannabis education rows; none ties a landlord's power to limit smoking to a total ban. This jurisdiction's own smoking law is named in the help line under 'Where is smoking allowed?' (from its education row).

## No Pets clause and pets at signing (Claude Code, 2026-11-29)

Taylor, 2026-11-29: the property page asks "Are pets allowed at this property?" once, like Smoking. No picks the new `no-pets` (Recommended): "Tenant will not keep any animal at the property, and will not let an occupant or guest bring or keep one there, even for a short time, unless Landlord first agrees in writing. This Section does not apply to a service animal or other assistance animal." Before it, nothing in the library restricted pets at a property that allows none. Research basis: this jurisdiction's pet-policy education rows; none bars a no-pets term in a private rental. It is hidden for federally assisted housing for the elderly or handicapped (12 U.S.C. § 1701r-1(a), read 2026-11-29). Yes picks the Pets clause (`pet-policy-or`), whose wording now follows each tenant's "Does this tenant have pets?" answer: with a pet, the approved pets and the pet deposit, fee and rent sentences print as before; with none, those sentences are left out and the clause says no pet is approved at the start of the Lease and a later pet needs Landlord's written approval, with any pet rent, fee or deposit stated in that writing. No other text changed.

## Scheduled rent changes from the Rent card (Claude Code, 2026-11-29)

Taylor's decision 2026-11-29: variable rent, a table of rent changes on the lease's Rent card (base rent only, amounts and dates fixed at signing).

The Rent card's table of rent changes fills `rent-escalation-mp`; a Yes picks it. The schedule option is fixed by the table; the clause keeps its price-freeze sentence. A Yes hides rent-increase-midterm-mp (raise on notice).

`edu-rent-escalation-mp` gained a closing pointer to the Rent card's table.

## Shared clause added: `deposit-carryover-renewal` (Claude Code, 2026-12-04)

"Deposit Carried Over From the Earlier Lease", Recommended, tagged in all 56 places: on a lease made with "Renew this lease", the deposits held under the earlier lease carry over to it. A contract term with no statutory text; checked against this place's deposit-at-renewal row in `docs/renewal-research.md` (official text read 2026-12-04). The row's notes list the places whose return clock may start at the old lease's end.


## Re-renting after abandonment clause added (Claude Code, 2026-12-05)

`reletting-after-abandonment`, "Re-Renting After Abandonment", Recommended (rule 54 option), Default & Termination, shared with 15 other places. Taylor's decision 2026-12-05 ("All 53 places now"): Colorado's education advises a re-letting clause and the library had one only in CA, MS and MI. If the tenant abandons the property during the term, the landlord may retake possession as the law allows and makes reasonable efforts to re-rent; the tenant stays liable as the rent comes due, as this place's law allows, with no acceleration, and the last sentence keeps any early-termination right the law gives. Read from official text 2026-12-05 (`~/abandonment-research/`), two independent check rounds (round 2: no serious issue; its minor fixes applied and read at merge, rule 80). The row's notes give each sentence's basis. Hidden on a month-to-month lease (pickerRules.js).

## Shared clause `reletting-after-abandonment`: AR, GA, VI added (Claude Code, 2026-12-05)

Tag-only: AR, GA, VI joined the shared row with its own notes segment after its official code was read in Chrome; the clause text did not change.

## Automatic renewal clause `automatic-renewal-mp` (Claude Code, 2026-12-07)

Taylor (2026-12-07): offer an automatic renewal clause wherever it's lawful, instead of declining it. New row `automatic-renewal-mp` (CONDITIONAL/RECOMMENDED, basis SERVES_LANDLORD, topic `automatic-renewal`), drafted from this place's verified rows and checked against their quoted statutes.
- **Why:** No Commonwealth auto-renewal statute reaches a lease and there is no just-cause rule (`edu-automatic-renewal-mp`, `edu-for-cause-eviction-mp`), but the shared clause renews 'for further terms of the same length' without end, and the Constitution treats 'leasehold interests of more than fifty-five years including renewal rights' as permanent and long-term interests (N.M.I. Const. art. XII, § 3), restricted for a tenant not of Northern Marianas descent; the app has no land-status or descent attribute (M.16), so the clause caps the total at 55 years for everyone. A price freeze makes it 'illegal to raise the price of ... housing rentals' (4 CMC § 5142(c)), a felony (4 CMC § 5143(a)), so the rent sentence must yield to it. The edu row's cautious course under the Consumer Protection Act (4 CMC § 5105(m)) is plain renewal terms and a written reminder before the renewal, which the clause adds. The month-to-month notice is 15 days (2 CMC § 40203(c)), so renewal_notice_days gets a 15-day floor.
- **Limit:** `renewal_notice_days` at least 15 (clauseFields.js), with its reason.
- **Cited:** 4 CMC § 5142(c); 4 CMC § 5143(a); 4 CMC § 5105(m); 2 CMC § 40203(c); 4 CMC § 5143(a)-(b); 4 CMC § 5142(a); 2 CMC § 40203; 2 CMC § 40202(c); 2 CMC § 4912

---

## 2026-12-08: shared clauses, a long sentence split (Claude Code)

- `tenant-maintenance`, `addendum-precedence`, `fire-safety-grilling`: one sentence over 50 words split in two for Connecticut's plain-language law (Conn. Gen. Stat. § 42-152); the same words and conditions, so nothing changes for this state (uniform shared edit, SOP rule 78).

---

## 2026-12-08: paragraphs and lists (Claude Code; Taylor: "Do all of it")

- Long text laid out for reading: 247 education rows and 35 lease clauses tagged here now break into paragraphs, and a numbered list inside one sentence prints one item per line. Only line breaks (and a "- " list marker in education) were added: each row's words are identical to before once spacing is ignored, checked row by row (uniform shared edit, SOP rule 78). Clauses the law formats or prints separately (`clauseFormatting.js`) were left as they were.

---

## 2026-12-17: first and last month (Claude Code; Taylor's design)

- New clause `last-month-rent`, "Last Month's Rent Paid in Advance", CONDITIONAL/CONSTRAINED, tagged here: added when the landlord answers Yes to collecting last month's rent up front. Treated as rent paid in advance, used only for rent, with anything left over refunded.
- Rests on this place's VERIFIED last month's rent row (topic `deposit-last-month-rent`); not reread for this change.
- New shared clause `partial-first-month`, "Rent for a Partial First Month", CONDITIONAL/RECOMMENDED: states how the days before the first full month are charged (prorated, full or free). A contract term with no statutory text.
- `due-at-signing`: now says how last month's rent paid in advance fits with the other amounts due; no other words changed.
