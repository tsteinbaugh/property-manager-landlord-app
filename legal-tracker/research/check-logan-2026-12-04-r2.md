# Independent check, round 2: Logan County Court, Small Claims Division, 13th JD (two orders)

Staging file: `legal-tracker/research/staging/court-logan.csv` (13 rows, all NEEDS_REVIEW), with round 1's 18 edits applied. I checked it on 2026-12-04 from disk only. I fetched nothing and edited nothing but this report. I didn't draft the rows or run round 1. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 13 checked. OK 5, MINOR 8, SERIOUS 0** (18 edits).

There is no serious finding. Every round 1 fix holds and added no error, except that the service-fees course now contradicts itself; that is minor.

The MINOR findings:
- Round 1 isn't recorded in the notes of the 8 rows it changed. Every row's notes still end "no independent check yet".
- `crt-co-logan-clerk-filing` now cites 2021-17 (second amended) and quotes its words in `rule`, but `quote` carries none of the order's text. The notes don't say that the saved media-5767 is the superseded original.
- `crt-co-logan-sheriff-service-fees`: the course's "pay $35.00 for each paper" for each person contradicts round 1's added "$10.00 for each paper after the first", which covers co-tenants served at the same time and place.
- `crt-co-logan-sheriff-eviction-papers`:
  - Its victim-survivor step ("not posted") is right for a summons. For a notice to quit, though, it leaves out 13-40-108(2)'s posting and certified mail after three failed attempts.
  - The course doesn't say which papers go to the sheriff, which C.R.C.P. 304(b)(2) sets.
- `crt-co-logan-sheriff-writ-fee`: round 1 put 13-40-122(1)(a.5) in `rule` but not in `citation`. The course also leaves out (a.5)'s duty on the landlord's writ request.
- `crt-co-logan-sheriff-collection-fees`: (z)'s commission is for money collected or settlements made "without sale", and the row drops that condition.

What I did:
- **Quotes.** I used my own script, not the drafter's or round 1's.
  - **Method:** each quote is split on `[...]`, NFKC folded, curly quotes and dashes folded, and whitespace collapsed.
  - **Sources:**
    - every file in `courts/logan/txt/`;
    - the Douglas copy of the statewide E-Filing for Non-Attorneys page;
    - the pilot's second amended 2021-17 (`courts/kit-carson/ao-2021-17-2nd-amended-efiling.pdf`, text layer);
    - every `rules/lexis/` file, cut at its first "Annotations"/"ANNOTATION" line;
    - C.R.S. 2026 titles 13, 24, 30 and 38, with page headers removed and every ANNOTATION block cut to the next section heading.
  - **Result:** all 143 pieces were found in page, order, sheet, rule or statute text. Each piece's hits match the source its row cites. For example, the 304(d)(1) piece is found only in `crcp-304.txt`, and the (a.5) writ piece only in title 13.
  - **Planted pieces:** four were all caught: the title 30 annotation line "This section is penal and must be"; "ten days" for 13-40-112(3)'s seven; $45.00 for the FED summons's $35.00; and "Rm 117" for the sheriff's Rm 116.
  - **Fixes checked on a scratch copy:** I applied this report's 18 edits there. Every "old" text occurs exactly once in its row and field. All 148 pieces of the fixed rows are found the same way.
  - **The five new pieces:**
    - Three 2021-17 pieces are found only in the second amended order: "Clerks of court shall refuse ..." and "clerks of court shall reject e-mailed ..." are not in media-5767, which says "may refuse" and "will reject". The fourth, "All returns of service ...", is in both.
    - 304(b)(2) is found only in `crcp-304.txt`, and the 122(1)(a.5) piece only in title 13.
  - **A line-break hyphen:** one new 2021-17 piece contains "e-filing", which the text layer breaks across a line as "e-" / "filing". It is quoted as the VERIFIED `crt-co-kc-ao-2021-17-efiling` quotes it, and matched with a line-break hyphen joined.
- **Round 1's fixes, re-read against the texts:**
  - **Clerk filing (serious in round 1).** I read 2021-17 (second amended, October 19, 2023) in full from the pilot's PDF. The fixed course matches the order:
    - It reaches "any other district court or county court case class for which e-filing is or becomes available".
    - Pro se parties "shall e-file" once CCE is open to them.
    - "Clerks of court shall refuse pleadings or documents not conforming to this Order".
    - "All returns of service shall be filed electronically with the court".
    - Pro se parties may file on paper "until CCE and e-filing become available for the pro se party's case class". That supports paper filing with a fee waiver.

    The saved `logan/txt/media-5767.txt` is the original November 3, 2021 order. It covers district CV, DR and PR only, says "shall, to the maximum extent possible, e-file", and has clerks who "may refuse". The fix rightly doesn't rest on it. 13-40-113.5(1)(b), (e) is read rightly: permissive for the landlord, and (e) protects only the tenant's paper filing. Only `quote` and `notes` lag (below).
  - **Sheriff eviction papers (serious in round 1).**
    - **Sources read:** C.R.C.P. 304 (rule text, (a) to (k)) and C.R.S. 13-40-112 read whole.
    - **Abode service:** 304(d) is headed "Personal Service". (d)(1) includes leaving a copy at the usual place of abode with a family member 18 or older. 13-40-112(1) allows service "by personal service as in any civil action", and 112(2)'s diligent-effort condition opens "Except as provided in subsection (1)" and governs only posting. So the fixed reading of "Abode" is sized to the texts.
    - **Victim-survivor tenant:** whether abode service is "personal service to the defendant who provided the written or actual notice" is rightly left to the courts, with the cautious course of delivery to that tenant in hand.
    - **Service steps:** the steps match 112(1)-(3): personal service; posting only after a qualified server's diligent effort; the landlord's first-class mailing no later than the next business day after filing; service at least 7 days before the return, endorsed on the summons.
    - **504:** 504(a)-(b) is read rightly (15 days; personal service under 304(c), (d) and (e)).
    - **Return of service:** e-filing the return follows 2021-17, with paper filing under a fee waiver.
    - **Notes:** the 304(c)(1)(B) error is gone from the notes.
    - Two gaps remain (below).
  - **Writ.** I read 13-40-122(1) whole. The (a.5) clause added by round 1 is right ("must not be executable for thirty days after entry of judgment"). (a.5) also has the plaintiff's writ request state the victim-survivor status and the 30 days, and (1)(a)'s 48 hours is "Except as provided in subsection (1)(a.5)". The rule's 48-hour sentence doesn't conflict with that.
  - **Service fees.** I read 30-1-104(1)(h.5)(II) and 30-1-105.5(1)-(2). "During a sheriff's operational period" and the co-tenant case are verbatim to the statute. The course now contradicts itself (below).
  - **Collection fees.** The sheet's "Foreclosure Sale Commission $100.00" line is right. The sheet has no writ of execution or garnishment line.
  - **2026-1.** I read the order in full and looked at the Attachment 1 image (`ocr/media-21153/q-3.png`). "Will be" posted, signage "will be" posted and law enforcement "shall enforce" are as the order states them. The red area east of the building is paved, with a few vehicles on it.
  - **15-02.** I read paragraphs 1-13. Paragraph 10's words in the notes are verbatim.
  - **Self-help.** The Call4All flyer's last 2026 date is "NOV. 18, 2026" with "DEC. 2026 - NO CLINIC". The judgment clinic's last listed date is December 2. Both fixes are right.
- **Higher law read** in the official 2026 text, with annotations cut:
  - C.R.S. 13-40-108 (whole); 110 (whole); 112 (whole); 113(4)(a); 113.5(1) (opening words and (a)); 122(1) (whole).
  - C.R.S. 24-11-101(1)-(2).
  - C.R.S. 30-1-104(1)(a.5), (b.5), (c.5), (f), (g), (h.5), (j), (k), (z), (gg).
  - C.R.C.P. 304 (whole), 355 (whole), 504, 507, 511 and 515, rule text only.
- **Pointer ids.** Every `crt-`, `co-` and `edu-` id in `rule`, `notes`, `citation` and `lease_row` exists. Every one outside the staging file is VERIFIED (machine-checked). That includes `co-rule-304-b2-fed-papers-served`, which a fix below adds.
- **Conflicts.** These are unchanged since round 1, apart from the eviction-papers resizing, and are sized no wider than the texts:
  - remote approval against 113.5(1)(a), limited to "a residential action filed in county court" (113.5(1)'s opening words, read);
  - 2021-17 and the fee-waiver bar against 113.5(1)(b), (e), with the latter left to the courts;
  - the return fee and postage against (a.5) and (2), conditional;
  - "+ Move out" against (gg), conditional;
  - the $75.00 Notice of Levy, conditional between (j) and (a.5);
  - posting against 112(2) and 108.

  No lower layer switches off a higher one. Where the texts don't mesh, the row quotes both and says the statute controls.
- **The clerk; plain words.** No row sends the landlord to the clerk for an answer or tells them to research the court. 15-02's "contact the Clerk of Court" is quoted as the order's own route, and the course uses a motion. The remote row's call to the court on a disconnection follows 113.5(2)'s reconnection duty. `rule` carries no process words beyond row ids.

---

## FINDINGS

### crt-co-13jd-ao-2026-1-security-zones: MINOR (round 1 not recorded)

Round 1's two fixes hold against the order and the map image. Round 1 changed the row, and the notes still end "no independent check yet".

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-logan-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-13jd-ao-2015-02-devices: MINOR (round 1 not recorded)

I read paragraphs 1-13 and the definitions. The rule's restatements are right: paragraph 2's courtroom bar, paragraph 3's for-cause permission, paragraph 4's second sentence, paragraph 7's attorney exception, paragraph 8's two routes, paragraph 9's summary restriction, paragraph 10's other officials and paragraph 13's search and sanctions. Round 1 changed the notes, and they don't record it.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-logan-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-logan-clerk-filing: MINOR (2021-17's words not in `quote`; superseded copy not noted; round 1 not recorded)

Round 1's course holds against the second amended order (above). The rule quotes the order ('shall e-file'), states that the clerk rejects emailed pleadings and that returns of service are e-filed, and round 1 added the order to `citation`. But `quote` carries none of the order's text. "shall e-file" is found on disk only in the superseded media-5767 or in the pilot's copy of the second amended order. The notes should say which copy controls, as the 2026-1 row's notes do.

In `quote`, replace:
> shall not charge any fee or cost related to the service.
with:
> shall not charge any fee or cost related to the service. [...] Clerks of court shall refuse pleadings or documents not conforming to this Order. All counsel shall e-file all pleadings, motions, briefs, exhibits, and other documents using the Colorado Courts E-Filing system (CCE). As CCE and e-filing are or become available to pro se parties for any district court or county court case classes, pro se parties shall e-file all pleadings, motions, briefs, exhibits, and other documents using CCE. Otherwise, pro se litigants may continue to file documents in paper format. [...] clerks of court shall reject e-mailed pleadings or documents [...] All returns of service shall be filed electronically with the court.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> 2021-17 is quoted from the second amended order of October 19, 2023 (saved in the pilot, kit-carson/ao-2021-17-2nd-amended-efiling.pdf); the copy saved here as media-5767 is the superseded November 3, 2021 original. Drafted 2026-12-04; no independent check yet. Round 1 (check-logan-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-logan-returns-not-published: OK

The search result, the county judge and the magistrate listing match. 13-40-111(1) and 112(3) are quoted rightly. 113(4)(a)'s 7-to-10-day trial setting is carried "with the statute's exceptions" (read: the defendant's waiver, good cause, and the substantial-violation carve-out). C.R.C.P. 312(a) is stated in full, including the 304(e) case. 2019-A's initial-FED-hearing line matches the VERIFIED row. Round 1 didn't change this row.

### crt-co-logan-remote: OK

The page's lines match. 13-40-113.5(1)(a) is limited to "a residential action filed in county court" by its opening words. 113(4)(c) and 113.5(2) are stated in full. The 48-hour discretion is carried. The statute controls in those cases, and the approval rule and CJD 23-03 apply outside them.

### crt-co-logan-closures: OK

The page's hours and three half-day closures match. 24-11-101(1)-(2) is right, including the appointed-day clause and the continuance of a return day. So are 24-11-110 and 306(a). The backward-counting course is safe under either reading of a half-day closure, and the December 23 example is right (December 24, 2026 is a Thursday).

### crt-co-logan-self-help: MINOR (round 1 not recorded)

Both round 1 fixes match the flyers. The Sherlock hours, phone and email, coordinator and childcare line match the county and Judges and Staff pages.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-logan-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-logan-mediation-not-published: OK

I read 13-40-110 whole. The affidavit grounds (1)(a)(I), (II)(A)-(B) and (III)(A)-(B), and (1)(d)'s dismissal without prejudice, are stated rightly. The tenant's voluntary waiver ((1)(b)) isn't an affidavit ground. The notes leave it to the statewide rows, which makes this row stricter, not wrong (as the VERIFIED Alamosa row). The county page links only Find a Mediator.

### crt-co-logan-sheriff-service-fees: MINOR (course contradicts itself after round 1; round 1 not recorded)

Round 1's two additions are verbatim to (h.5)(II) and 105.5(1). The course still begins "for each person to be served ..., pay $35.00 for each paper plus the town's mileage fee". That contradicts the step round 1 widened: papers served on several tenants at the same time and place are $10.00 each after the first. It also contradicts several papers on one tenant.

Replace:
> for each person to be served at a Logan County address, pay $35.00 for each paper plus the town's mileage fee in advance
with:
> for a paper served on one person at a Logan County address, pay $35.00 plus the town's mileage fee in advance

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-logan-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-logan-sheriff-eviction-papers: MINOR (victim-survivor step and a notice to quit; papers to serve; round 1 not recorded)

Round 1's fixes hold (above). Two gaps:
- **The victim-survivor step.** The course tells the landlord to ask that "the papers" not be posted. That is right for a summons: 112(1) allows only personal service on that tenant. But the sheet also serves notices to quit. For a notice, 13-40-108(2) requires "all reasonable efforts" at personal service and then says: "If personal service cannot be perfected after three attempts, the landlord shall perfect service by posting a copy of the notice in a conspicuous place on the premises and by serving the notice to the tenant through certified mail or through any commercial mail courier". The rule states that, but the course doesn't say what happens to a notice after the sheriff's three attempts fail.
- **Which papers.** C.R.C.P. 304(b)(2) (read) has the plaintiff serve, at least 7 days before the return:
  - the completed eviction summons (JDF 102) and complaint (JDF 101);
  - a blank answer (JDF 103);
  - a blank JDF 108 Request for Documents.

  The course says "give the sheriff the papers" without naming them. The VERIFIED `co-rule-304-b2-fed-papers-served` states the rule.

Replace:
> and ask that the papers be handed to that tenant in person, not left at the home with someone else and not posted;
with:
> and ask that the papers be handed to that tenant in person, not left at the home with someone else and not posted (a summons for that tenant may be served only in person; for a notice, if three attempts at personal service fail, 13-40-108(2) then has it posted on the premises and sent by certified mail or a commercial courier with proof of delivery);

Replace:
> For a landlord: give the sheriff the papers early enough
with:
> For a landlord: give the sheriff all the papers to be served (the eviction summons and complaint, a blank answer and a blank JDF 108 Request for Documents, co-rule-304-b2-fed-papers-served) early enough

In `quote`, replace:
> who is a member of the person's family
with:
> who is a member of the person's family [...] Plaintiff shall serve the following on the defendant at least seven days before the return date: (1) completed Form JDF 102: Eviction Summons; (2) completed Form JDF 101: Eviction Complaint (for residential tenancies)

In `citation`, replace:
> C.R.C.P. 304(d)(1),
with:
> C.R.C.P. 304(b)(2), (d)(1),

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-logan-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-logan-sheriff-writ-fee: MINOR ((a.5) not cited; the landlord's writ-request duty; round 1 not recorded)

Round 1's (a.5) clause is verbatim to the statute. But `citation` still reads "13-40-122(1)(a)-(b)", and (a.5) also puts a duty on the landlord's writ request: "any filing submitted by the plaintiff that requests a writ must include a statement that identifies the defendant as a victim-survivor ... and a statement specifying that the writ is not executable for thirty days after entry". That is a step for the landlord, and the course doesn't give it. The VERIFIED `crt-co-writ-timing` states it, so this is completeness, not an error.

In `citation`, replace:
> 13-40-122(1)(a)-(b)
with:
> 13-40-122(1)(a), (a.5), (b)

Replace:
> For a landlord: deliver the writ to the sheriff promptly after it issues,
with:
> For a landlord: if a tenant asserted the victim-survivor defense and gave the required documentation, your filing asking for the writ must identify that tenant as a victim-survivor and state that the writ isn't executable for thirty days after entry (13-40-122(1)(a.5)); deliver the writ to the sheriff promptly after it issues,

In `quote`, replace:
> [...] If the writ of restitution is granted by the court,
with:
> [...] If the writ of restitution concerns a residential tenant who asserts a defense pursuant to section 13-40-104 (4)(a) and provides the required documentation, any filing submitted by the plaintiff that requests a writ must include a statement that identifies the defendant as a victim [...] and a statement specifying that the writ is not executable for thirty days after entry. If the writ of restitution is granted by the court,

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-logan-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-logan-sheriff-collection-fees: MINOR ((z)'s "without sale"; round 1 not recorded)

Round 1's commission sentence is right. (z) is "For money collected or settlements made without sale, after writ of execution, attachment, or replevin has been placed in his or her hands and levy or demand for payment has been made". The row's "if the former tenant pays or settles after the sheriff holds a writ of execution" drops "without sale". (f), (g), (j), (m), (r), (s), (t), (ee) and (ff) are stated rightly, and (k) (levying replevin) isn't needed for the sheet's service line.

Replace:
> and if the former tenant pays or settles after the sheriff holds
with:
> and if the former tenant pays or settles without a sale after the sheriff holds

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-logan-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-logan-sc-not-published: OK

The search result, the Sherlock line and the sheet's small claims line match. I read C.R.C.P. 504, 507, 511(b) and 515(a). The "at least seven days" reading is the VERIFIED 511(b) row's. 13-6-410 is right, and every statewide pointer exists and is VERIFIED. Round 1 didn't change this row.
