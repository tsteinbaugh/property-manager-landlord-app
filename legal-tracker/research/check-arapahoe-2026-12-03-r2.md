# Independent check, round 2: Arapahoe County Court, Small Claims Division, 18th JD

Staging file: `legal-tracker/research/staging/court-arapahoe.csv` (28 rows). Checked 2026-12-03, from disk only (no fetches). The 8 rows changed by round 1's fixes were read in full against their sources first; then every other row.

**Counts: 28 checked. OK 15, MINOR 12, SERIOUS 1.**

SERIOUS: `crt-co-arap-sc-venue-where-property`.

MINOR: `crt-co-arap-fed-continuances`, `crt-co-arap-fed-service-challenge`, `crt-co-arap-fed-jury-money-only`, `crt-co-arap-fed-habitability-registry`, `crt-co-18jd-cjo-17-02-exhibits`, `crt-co-18jd-cjo-23-09-magistrates`, `crt-co-18jd-civil-record-reporters`, `crt-co-18jd-cjo-26-02-closures`, `crt-co-arap-sc-service-mediation`, `crt-co-arap-money-return-answer`, `crt-co-arap-transcripts-no-audio`, `crt-co-arap-virtual-prior-approval`.

Of the 8 round-1 rows: `crt-co-18jd-cjo-12-09-certified-transcripts` and `crt-co-18jd-cjo-25-01-arapahoe-only` are now OK. The other 6 still have findings. The venue row has a new SERIOUS point that round 1 did not raise ("the defendant's property").

What I did for every row:
- **Quotes.** I split each quote on `[...]` and searched each piece in `~/court-corpus-build/CO/courts/arapahoe/txt/`, with whitespace normalized and curly quotes and dashes folded. **Every piece of every quote was found verbatim.** For CJO 12-09, I read the page 3 image (`ocr/cjo-12-09-3.png`) myself. The quoted passages, the "unless done so pursuant to CJD 05-03, Section IV(D)" clause, the Chief Judge exception and "19th day of April, 2012" all match.
- **Related ids.** Every `crt-`/`co-` id named in a row's rule or notes exists in `legal-tracker/research/*.csv` or `staging/*.csv`.
- **Higher-law text.** I read these from official C.R.S. 2026 (`~/local-corpus-build/CO/_state/statutes/`):
  - title 13: 13-40-113, 13-40-113.5, 13-40-114, 13-40-115, 13-40-118, 13-40-121, 13-40-122, 13-6-411.5, 13-5-119 and 13-5-123.2;
  - title 38: 38-12-507(2) and the article 12 part 1 table of contents;
  - title 24: 24-11-110.

  I read these rules from `~/court-corpus-build/CO/rules/lexis/`: C.R.C.P. 312.5, 338 and 503, and C.R.M. 9.
- **`rule` field.** It carries no round or pass words except one: `crt-co-18jd-cjo-23-09-magistrates` has "(not read in this pass; Lexis)" (below).
- **Office questions (check 6).** Office questions remain in two rules (sc-service-mediation, 17-02) and two notes (money-return-answer, transcripts-no-audio). Each is fixed below.

Not checked: CJD 05-03's current text (taken from VERIFIED `crt-co-kc-ao-2016-a-2-transcripts`), C.R.C.P. 504 (taken from the VERIFIED row), and whether the $50 fee in CJO 25-05 fits the fee schedule. BBPs 14-02 and 17-03 are not saved.

Statewide row to fix (outside this file): `crt-co-delay-bond` (VERIFIED) says the court may "require that party" (the one asking for delay) to post a bond. C.R.S. 13-40-114 says the court may "require either of the parties to give bond". Proposed fix: "If either party asks to delay trial more than five days, the court may, for good cause shown, require either party to post a bond or other security for the other side's damages from the delay."

---

## SERIOUS

### crt-co-arap-sc-venue-where-property: SERIOUS

**Source.** C.R.S. 13-6-411.5(2):
> Actions to enforce restrictive covenants and actions arising under part 1 of article 12 of title 38, C.R.S., including, but not limited to, actions involving claims for the recovery of a security deposit or for damage to property arising from a landlord-tenant relationship, may be brought in the county in which the defendant's property that is the subject of the action is situated.

C.R.C.P. 503(a):
> In an action to enforce restrictive covenants or arising from a security deposit dispute, the action may be brought in the county in which the subject real property is located.

The article 12 table of contents in title 38 shows part 1 ("SECURITY DEPOSITS - WRONGFUL WITHHOLDING") as 38-12-101 to 38-12-106. That includes 38-12-105 (late fees) and 38-12-106 (pet deposits).

**What the row says.** "The county where the property is located is allowed by 13-6-411.5(2) for restrictive covenant cases and for actions under the security deposit statute (C.R.S. 38-12-101 et seq.)". It also says: "A claim for property damage may fit (2), but a court may read (2) as limited to deposit disputes."

**Problems.**
1. The row drops a condition in (2): the county is the one where "**the defendant's** property that is the subject of the action is situated." When a landlord sues a former tenant, the rental is the plaintiff's property, not the defendant's. Read literally, (2) serves a tenant suing a landlord, for example for the deposit. Whether a landlord-plaintiff can use (2) at all is for the courts. Rule 503(a) says "the subject real property", with no party named. But (1) of the statute makes the defendant's county mandatory "except as provided in subsection (2)", and the statute controls over the rule.

   So the row's landlord guidance is wrong in what it implies. It tells a landlord that a property-damage claim "may fit (2)", and the only doubt it names is the claim type. This is the lesson 6 venue question, so the stakes are high.
2. "38-12-101 et seq." reads as all of article 12 (parts 2, 5, 13 and so on). The statute says part 1.
3. The row doesn't say the result for a tenant who has moved out of Colorado. Under (1), no Colorado county qualifies unless a defendant still works, studies or has a business office in Colorado.

**Fix.** Replace the text from "The county where the property is located is allowed by" through the end of the rule with:
> The county where the property is located is allowed by 13-6-411.5(2) only for restrictive covenant cases and for actions arising under part 1 of article 12 of title 38 (38-12-101 to 38-12-106, the security deposit part), 'including, but not limited to, actions involving claims for the recovery of a security deposit or for damage to property arising from a landlord-tenant relationship', and then in 'the county in which the defendant's property that is the subject of the action is situated'. C.R.C.P. 503(a) names only security deposit disputes and says 'the county in which the subject real property is located'. The statute controls. Two points are for the courts: whether a property-damage claim not tied to the deposit fits (2), and whether (2) is open to a landlord suing a former tenant at all, since the rental is the landlord's property, not the defendant's. A defendant who appears and defends on the merits at trial waives venue (13-6-411.5(3), C.R.C.P. 503(b)). For a landlord suing a former tenant: a claim for unpaid rent can be filed in Arapahoe small claims only if a defendant lives, works, studies or has a business office in Arapahoe County on the filing date, even if the rental is in Arapahoe. A claim for property damage, or one tied to the deposit, can be filed in the rental's county only if a court reads (2) or Rule 503(a) to allow it. The cautious course is to file where a defendant lives, works, studies or has a business office. If no defendant does any of those anywhere in Colorado, (1) leaves no Colorado small claims court open, and the sheet does not address that case.

In notes, add: "(2) reads 'the defendant's property'; read 2026-12-03 in round 2." Also clear "(round 1 fixes applied)" at sync.

---

## MINOR

### crt-co-arap-fed-continuances: MINOR

**Source.** C.R.S. 13-40-114:
> If either party requests a delay in trial longer than five days, the court in its discretion may, upon good cause shown, require either of the parties to give bond or other security ... for the payment to the opposite party of such sum as he may be damaged due to the delay.

13-40-113(4)(a.5):
> the court shall find good cause exists to extend the trial date beyond ten days after the answer is filed and shall make all reasonable efforts to schedule the trial date to accommodate any safety concerns raised by the defendant

13-40-113(4)(a) (in part):
> a court may extend beyond ten days if either party demonstrates good cause for an extension, if the court otherwise finds justification for the extension

**What the row says.**
- "C.R.S. 13-40-114 lets the court require a bond from a party who asks to delay trial more than five days."
- "the court must find good cause and extend past 10 days (13-40-113(4)(a.5))."
- It repeats the court's "Colorado law does not allow a continuance to find an attorney" with no comparison.

**Problems.**
1. The bond can be required of either party, not only the one asking. It needs "good cause shown", and it is discretionary.
2. (a.5) makes the court find that good cause exists to extend, and adds the safety-scheduling duty. The row's "and extend" is close, but it drops the second duty.
3. No statute or rule read bars a continuance to find a lawyer. 13-40-113(4)(a)'s "good cause" and "otherwise finds justification" could reach that. The court's line is stated, but nothing in the row compares it with the statute.

**Fix.**
- Replace the 13-40-114 sentence with: "C.R.S. 13-40-114: if either party asks to delay trial more than five days, the court may, for good cause shown, require either party to post a bond or other security for the other side's damages from the delay."
- Replace the (a.5) sentence with: "When a tenant asserts the victim-survivor defense (13-40-104(4)(a)) and asks to extend a scheduled trial date, the court must find good cause to extend it beyond 10 days after the answer and make all reasonable efforts to schedule it to accommodate the tenant's safety concerns (13-40-113(4)(a.5))."
- After "The statute controls: a continuance can be granted without the landlord's agreement." add: "No statute or rule bars a continuance to find a lawyer; whether that need is good cause or other justification under 13-40-113(4)(a) is for the courts."
- In notes, drop "was not checked in this pass".

### crt-co-arap-fed-service-challenge: MINOR

**Source.** C.R.S. 13-40-113(1)(a):
> The defendant's answer must set forth ... every defense that then exists and upon which the defendant intends to rely, either by including the same in the defendant's answer or by simultaneously filing motions setting forth each defense.

**What the row says.** It compares the court's "before the day of your scheduled trial" with C.R.C.P. 312.5(b)-(c) only.

**Problem.** The statute is stricter than both the court and the rule. A defense that exists when the answer is due, as a service defense does, goes in the answer or in a motion filed with it. The rule's three-day window for "all other motions" sits beside that. The row should name the statute.

**Fix.** Replace "Where this doesn't mesh: ... filed later than that." with:
> Where this doesn't mesh: C.R.S. 13-40-113(1)(a) requires the answer to present every defense that then exists, in the answer or in motions filed with it, and C.R.C.P. 312.5(b) requires any other motion (except one arising at trial) to be filed at least three days before the earlier of any pretrial conference or the trial date; 312.5(c) waives a defense not raised by motion or in the answer. The statute and rule control; a landlord may object to a service defense first raised in a motion filed after the answer.

### crt-co-arap-fed-jury-money-only: MINOR

**Source.** C.R.C.P. 338(b):
> The demand may be made orally at the time of appearance or endorsed on the face of the complaint or answer. The demanding party shall pay the requisite jury fee at the time the demand is made and shall serve the demand on all other parties.

C.R.C.P. 338(c):
> every other party to such action shall also pay the requisite jury fee unless such other party files and serves a notice of waiver of the right to trial by jury within 14 days after service of the demand.

C.R.S. 13-40-113.5(1)(c)(II):
> The court shall not assess, charge, or collect an e-filing fee, service fee, or any other fee associated with the filing of motions, answers, or documents that are filed by a defendant.

**What the row says.** It cites 338(b)'s timing and fee, but nothing on the other party's fee. Its landlord line is about the tenant's demand only.

**Problem.** The court says a jury "must" be asked for in the answer, but the rule also allows an oral demand at the appearance. The row omits the landlord's own duty: when a tenant demands a jury, the landlord also owes the jury fee unless the landlord files and serves a waiver within 14 days of service of the demand. Whether 13-40-113.5(1)(c)(II) frees a residential tenant from the jury fee is not settled by the text.

**Fix.** Replace "C.R.C.P. 338(b): ... at the same time." with:
> C.R.C.P. 338(b): the demand is made on or before the appearance date, orally at the appearance or on the complaint or answer, with the jury fee paid at the same time; the court's 'in your answer' is narrower. Under 338(c), once a party demands a jury, every other party also pays the jury fee unless it files and serves a waiver within 14 days after service of the demand. Whether 13-40-113.5(1)(c)(II), which bars fees for documents a defendant files in a residential eviction, reaches a tenant's jury fee is for the courts.

Then add to the landlord line: "If a tenant demands a jury, pay the jury fee or file and serve a waiver within 14 days of service of the demand."

### crt-co-arap-fed-habitability-registry: MINOR

**Source.** C.R.S. 38-12-507(2)(d)(I):
> the court shall order that the landlord or tenant provide any documentation relevant to the breach of the warranty of habitability that either party requests pursuant to section 13-40-111 (6)(b) to the opposing party no less than ninety-six hours before the day of trial.

38-12-507(2)(h)(I):
> If the tenant claims, but fails to prove at trial, the affirmative defense ... in a nonpayment eviction, and the landlord otherwise prevails ..., the court shall provide the tenant fourteen days to remit to the landlord or the court any amount of rent or other monetary amount due ... If the tenant pays the amount ... within fourteen days, the court shall dismiss the nonpayment claim with prejudice.

38-12-507(2)(h)(II):
> If the court determines that the tenant brought the affirmative defense frivolously or for the purpose of delay, the court's judgment for possession is not subject to the fourteen-day waiting period

**What the row says.** "When the other side asks, provide the documentation 38-12-507(2)(d) calls for at least 96 hours before trial."

**Problems.**
1. The statute says 96 hours "before the day of trial", which is earlier than 96 hours before the trial time. The duty runs from the court's order on the request.
2. The row leaves out the other registry-or-payment step the statute does set: the 14-day payment window after a failed defense in a nonpayment case. A landlord needs this, because possession waits. It sits beside the court's "pay into the registry" statement.

Round 1's grep finding stands: "registry" appears in 38-12 part 5 only at (2)(g)(I). C.R.S. 13-40-118 (rent deposit) applies only to appeals, so it doesn't support an answer-time deposit either.

**Fix.** Replace the landlord sentence with:
> For a landlord: a habitability defense doesn't depend on a registry deposit with the answer. When the court orders it on the other side's request, provide the documentation 38-12-507(2)(d) calls for no less than 96 hours before the day of trial; a landlord who fails to provide it faces a continuance and possible sanctions. If the tenant raises the defense in a nonpayment case and fails to prove it, the court gives the tenant 14 days to pay what is owed to the landlord or the court, and dismisses the nonpayment claim if it is paid, unless the court finds the defense was frivolous or for delay (38-12-507(2)(h)).

In notes, add that (2)(h) and 13-40-118 were read.

### crt-co-18jd-cjo-17-02-exhibits: MINOR

**Source.** The CJO 17-02 text is quoted in the row. The self-help flyer (`self-help-centers.txt`) lists, under its links, "How to submit an Exhibit Properly" (not saved).

**What the row says.** "... in every e-filed case, CJO 17-02 says BBP 14-02 ..." (a comma splice left by the round 1 edit). Also: "Neither BBP is posted on the court's pages; a landlord ... should ask the division how to submit them."

**Problems.**
1. "Ask the division" sends the landlord to the court with a question. Check 6 rules that out: state what is published and that the court's papers in the case control.
2. "Neither BBP is posted on the court's pages" is wider than what was searched. The notes say only the order listing was searched, and the self-help flyer links an exhibits page that hasn't been read.

**Fix.** Replace the rule from "Under Chief Judge Order 17-02" to the end with:
> Under Chief Judge Order 17-02, Best Business Practice 17-03 controls how exhibits are handled in every e-filed case. CJO 17-02 says BBP 14-02 continues to govern exhibits in case types not under mandatory e-filing, including small claims; CJO 25-01 did not adopt BBP 14-02, so whether it still applies in Arapahoe is unclear. Neither BBP is on the district's order listing. A landlord bringing exhibits (lease, notice, ledger, photos) to an Arapahoe eviction, money or small claims trial follows the court's orders and notices in that case on how to submit them.

In notes, add: "Lead: the Arapahoe self-help flyer links 'How to submit an Exhibit Properly' (not saved); read at a later pass."

### crt-co-18jd-cjo-23-09-magistrates: MINOR

**Source.** C.R.M. 9(b):
> Any party to a proceeding before a county court magistrate shall appeal an order or judgment entered by the magistrate in that proceeding in the manner authorized by statute or rule for the appeal of orders or judgments of the county court.

C.R.M. 9(c) says the same for small claims magistrates and the small claims court.

**What the row says.** "the path for review depends on the case type and on consent, under the magistrate rules (not read in this pass; Lexis)."

**Problems.**
1. "(not read in this pass; Lexis)" is a process note in `rule` (check 4).
2. The rules are on disk and settle the county court and small claims case: under C.R.M. 9, appeal as from the county or small claims court, with no consent question. Consent matters only for district court magistrates (C.R.M. 7).

**Fix.** Replace the last sentence with:
> For a landlord whose county court eviction or money case, or small claims case, was decided by a magistrate: appeal the magistrate's order or judgment as you would one of the county court or small claims court (C.R.M. 9(b)-(c)). For a district court magistrate's order, review is by C.R.M. 7 and depends on whether consent was needed.

In notes, record that C.R.M. 9 was read. C.R.M. 7 should be read for the consent detail before the district sentence is made more specific.

### crt-co-18jd-civil-record-reporters: MINOR

**Source.** 2022 Second Amended AO:
> These priority policies shall apply to all proceedings, unless court reporter coverage is required by law or otherwise approved by the Chief Judge.

Freelance policy:
> When counsel hire a freelance reporter (at the parties' expense)

CJO 12-09 (adopted by CJO 25-01), page 3 image:
> The phrase "alternate record" does not include those instances where a private court reporter has been hired with the express permission of the Judge hearing the matter where this is the only official record of the proceedings.

**What the row says.** "every district court civil proceeding is either reported by a court reporter the parties provide or digitally recorded". Its landlord line: "arrange a reporter in advance, or the record is the digital recording."

**Problems.**
1. The row drops the AO's exception ("unless court reporter coverage is required by law or otherwise approved by the Chief Judge").
2. CJO 12-09, also in force, bars a privately hired reporter unless the judge hearing the matter expressly allowed one. The landlord line leaves out that permission.

**Fix.**
- After "(Second Amended Administrative Order, November 14, 2022, adopted by CJO 25-01)" add: ", unless reporter coverage is required by law or approved by the Chief Judge".
- Replace the landlord sentence with: "For a landlord in a district court eviction or civil case who may appeal: arrange a reporter in advance and get the judge's express permission (CJO 12-09 bars a privately hired reporter otherwise), or the record is the digital recording."

### crt-co-18jd-cjo-26-02-closures: MINOR

**Source.** C.R.S. 24-11-110:
> If, on any day when the public office concerned is closed ... any appearance or return is required to be made at any such public office ... then any such filing, appearance, return, act, or duty so required or scheduled shall neither be abated nor defaulted, but the same shall stand continued to the next succeeding full business day at such public office at the same time and place.

CJO 26-02 II.A:
> the party or parties scheduled to appear for a court hearing are to appear at 8:30 a.m. on the first business day following the closure unless instructed otherwise.

**What the row says.** "C.R.S. 24-11-110 also carries a filing due on a day a public office is closed to its next full business day. In an eviction, the order's 8:30 a.m. next-day appearance is the court's; the statute's timing rules control any deadline."

**Problems.**
1. 24-11-110 covers appearances too, and continues them to the next full business day "at the same time and place". The order says 8:30 a.m. on the first business day. The row doesn't state that difference or say which controls.
2. "In an eviction" is narrower than the order, which covers every hearing.

**Fix.** Replace the last two sentences with:
> C.R.S. 24-11-110 also continues a filing, appearance or return due on a day a public office is closed to its next full business day, an appearance at the same time and place. The order's 8:30 a.m. time differs from the statute's 'same time'; whether the statute reaches a court hearing reset by order is for the courts. Cautious course: appear at 8:30 a.m. on the first business day after the closure and stay until the original hearing time, unless the court's notice in the case says otherwise; count every filing deadline under the rule and statute.

### crt-co-arap-sc-service-mediation: MINOR

**Source.** `co-rule-504-a-small-claims-service-15-days` (VERIFIED): service may also be made by the clerk "by certified mail, return receipt requested", and personal service is by "any person 18 or older who is not a party". docs/court-research.md says no questions go to court clerks.

**What the row says.**
- "The plaintiff must get each defendant served by the sheriff, a process server, or someone over 18 who is not a party."
- "the sheet's indigence exception is the court's own; ask the clerk how it works."

**Problems.**
1. The row states the sheet's list as the rule. Rule 504 also allows clerk's certified mail (named only in notes), and it says 18 or older.
2. "Ask the clerk" breaks check 6. The notes' "Clerk questions:" list does too.

**Fix.**
- Replace the service sentence with: "The sheet tells the plaintiff to have each defendant served by the sheriff, a process server, or someone over 18 who is not a party; Rule 504 also allows any non-party 18 or older, or service by the clerk by certified mail, return receipt requested (co-rule-504-a-small-claims-service-15-days)."
- Replace "the sheet's indigence exception is the court's own; ask the clerk how it works." with: "the sheet's indigence exception is the court's own, and how it works isn't published; a party who can't pay asks for it in the case, and the court's order there controls."
- In notes, replace "Clerk questions: ..." with: "Not published: who the mediators are, and how the indigence exception is paid for."

### crt-co-arap-money-return-answer: MINOR

**Source.** County Civil Case? sheet: "Your answer is not accepted and filed into the case until fees are paid. It can take up to 72 hours to process."

**What the row says.** The rule is correct. The notes say: "Whether an emailed answer counts as filed on the day sent (before the fee clears) is a clerk question."

**Problem.** Check 6. This point bears on the landlord's default motion, so it belongs in the rule as unpublished, with the cautious course.

**Fix.** Before "For a landlord suing a former tenant" add:
> Whether an answer emailed on or before the summons date counts as filed that day, before the fee is paid, isn't published.

Replace "after it passes with no answer, move for default." with:
> after it passes with no answer on the docket, wait the court's stated 72-hour processing time before moving for default, and follow the court's ruling in the case on an answer emailed by the summons date.

Drop the clerk-question note.

### crt-co-arap-transcripts-no-audio: MINOR

**What the row says.** The rule is correct and gives the cautious course. The notes say: "Whether the court would release a recording for a small claims appeal under 13-6-410 is a clerk question."

**Problem.** Check 6.

**Fix.** Replace that note with: "Whether the court releases a recording for a small claims appeal isn't published; the rule's cautious course covers it."

### crt-co-arap-virtual-prior-approval: MINOR

**Source.** C.R.S. 13-40-113.5(1):
> For a residential action filed in county court pursuant to this article 40:

**What the row says.** "in a residential eviction, C.R.S. 13-40-113.5(1)(a) lets either party and any witness choose to appear in person or remotely". The page it describes is the Combined Court's, which also covers the district court divisions (C1, 11, 12, 14, 15).

**Problem.** The row drops the statute's "filed in county court" condition. A residential eviction filed in district court is outside 13-40-113.5. The VERIFIED row `co-cjd-23-03-trials-in-person` says so.

**Fix.** Change "in a residential eviction, C.R.S. 13-40-113.5(1)(a)" to "in a residential eviction filed in county court, C.R.S. 13-40-113.5(1)(a)". Change "The statute controls in evictions" to "The statute controls in county court evictions; a district court eviction follows the court's prior-approval rule and CJD 23-03".

---

## OK rows (checked, no change)

| id | checked |
|---|---|
| crt-co-arap-fed-return-not-hearing | quotes verbatim; 13-40-113(1)(a) ("at or before the day specified") and C.R.C.P. 312.5(a) read; stricter-than-both point and "answer filed on the summons date is timely" correct; 13-40-113.5(1)(b) supports e-filing |
| crt-co-arap-fed-default-no-attend | quotes verbatim; 13-40-113.5(2) read: reschedule in person and no default judgment on disconnection, as stated |
| crt-co-arap-fed-writ-wait | quote verbatim; 13-40-122(1)(a), (a.5), (b) read: 48 hours, 10/30 days from entry of judgment, SSI/SSDI/Colorado Works, the substantial-violation and five-or-fewer exceptions ("no more than five total rental units"), the victim-survivor 30 days and daytime execution all match |
| crt-co-arap-fed-virtual-room | quotes verbatim (notice and fed-virtual-room); link, meeting number, phone, 303-645-6600 option 5 and email match |
| crt-co-arap-fed-return-schedule | quote verbatim; "per firm" 80 cap; 7-14 day window per VERIFIED crt-co-summons-timing |
| crt-co-arap-money-return-schedule | quotes verbatim; "contact the division for dates" is the court's own scheduling instruction for the party's hearing, not a research question |
| crt-co-arap-no-fax | quotes verbatim; hours and Oct. 1, 2019 e-filing line in page text |
| crt-co-arap-interpreter | quote verbatim; contacting the coordinator is a request in the party's case |
| crt-co-arap-sc-file-littleton | quote verbatim |
| crt-co-arap-sc-basic-limits | quotes verbatim; statewide rows match ($7,500, 2/18 cap, no jury, interest 5-12-102(4)); evictions excluded per crt-co-small-claims-limit |
| crt-co-arap-sc-judgment-proof | quote verbatim; credit-score line kept as the court's statement |
| crt-co-18jd-cjo-25-01-arapahoe-only | quotes verbatim; supplemental-order fix applied; individual-case and appointment carve-outs match. C.R.S. 13-5-119(1) read ("The eighteenth judicial district shall be composed of Arapahoe county") and 13-5-123.2 read; at sync consider citing 13-5-119(1) beside 13-5-123.2 and replace "13-5-123.2 not read in this pass" in notes |
| crt-co-18jd-cjo-25-05-attorney-efiling | quotes verbatim; footnote 1 matches "until the system allows it"; clear "round 1 should look" from notes at sync |
| crt-co-18jd-cjo-12-09-certified-transcripts | page 3 image read: IV(D) exception, private-reporter carve-out ("express permission of the Judge hearing the matter where this is the only official record"), "directly conflicts ... CJD 05-03 shall control", Chief Judge exception, date all match the row; 13-6-410 point per VERIFIED row. Optional: the IV(D) reference is to the 2009 CJD 05-03 numbering (notes say so) |
| crt-co-arap-self-help-center | quotes verbatim; hours are the County Court column; phone, email, form categories match the flyer |
