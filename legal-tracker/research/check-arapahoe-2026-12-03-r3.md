# Independent check, round 3 (last): Arapahoe County Court, Small Claims Division, 18th JD

Staging file: `legal-tracker/research/staging/court-arapahoe.csv` (28 rows). Checked 2026-12-03, from disk only (no fetches). The 13 rows changed by round 2's fixes (last_checked 2026-12-03) were read in full against their sources first; then the other 15.

**Counts: 28 checked. OK 20, MINOR 8, SERIOUS 0.**

SERIOUS: none.

MINOR: `crt-co-arap-fed-continuances`, `crt-co-arap-fed-service-challenge`, `crt-co-arap-fed-habitability-registry`, `crt-co-arap-sc-venue-where-property`, `crt-co-18jd-cjo-25-01-arapahoe-only`, `crt-co-18jd-cjo-23-09-magistrates`, `crt-co-18jd-cjo-26-02-closures`, `crt-co-arap-sc-basic-limits`.

Fifteen rows carry last_checked 2026-12-03: the 13 round-2 fix rows plus 25-01 and 12-09, which round 2 called OK. Of the 13 fix rows, 7 are now OK: jury-money-only, money-return-answer, virtual-prior-approval, sc-service-mediation, 17-02-exhibits, civil-record-reporters and transcripts-no-audio. The other 6 have small findings:
- four come from text round 2 added or left: the continuances citation, service-challenge's 312.5(c), habitability's (2)(d) and (2)(h) conditions, and venue's "statute controls" sentence;
- one (23-09) comes from a C.R.M. 7 amendment that round 2's fix text didn't take into account;
- one (26-02) cites the county court rule for district court.

12-09 is still OK. Two rows round 2 called OK have findings: 25-01 (wrong statute cited) and sc-basic-limits (a condition dropped from the judgment-interest sentence).

What I did for every row:
- **Quotes.** I split each quote on `[...]`, normalized whitespace, folded curly quotes and dashes, and searched each piece in `~/court-corpus-build/CO/courts/arapahoe/txt/` and `ocr/`. **Every piece of every quote was found verbatim.**
- **Related ids.** Every `crt-`/`co-`/`edu-` id in a row's rule, notes or lease_row exists in `legal-tracker/research/*.csv`, `staging/*.csv` or `lease-clauses.csv`.
- **Higher-law text.** I read these from official C.R.S. 2026: 13-40-104(4)(a), 13-40-113 (all), 13-40-113.5 (all), 13-40-114, 13-40-115(2), 13-6-410, 13-6-411.5, 13-5-119, 13-5-123.1, 13-5-123.2, 24-11-110, 38-12-507(2) (all), 5-12-102(4), and the article 12 part 1 table of contents in title 38. I read these rules from `~/court-corpus-build/CO/rules/lexis/`: C.R.C.P. 306, 312, 312.5, 316.5, 338, 343(i), 355, 503, 504 and 6(a), and C.R.M. 7 and 9.
- **Court documents read in full:** eviction-information, additional-fed-resources (question numbering), county-court-money-case, fed-virtual-room, littleton-county-filing-schedule, CJO 12-09 (OCR text), 17-02, 23-09, 25-01 (closing paragraphs), 25-05, 26-02, the 2022 AO, the freelance reporter policy, how-to-request-transcript, the self-help flyer, and the county page lines cited.
- **`rule` field (check 4).** No research or process words remain in any rule.
- **Office questions (check 6).** None remain in any rule or notes. sc-money-return-schedule's "contact the division for dates" is the court's scheduling instruction for the party's own hearing (as round 2 found).
- **Plain sentences (check 7).** I found no comma splices and no repeated sentences in the round 2 edits. One pair of sentences pulls against itself (venue, below).

Not checked: CJD 05-03's current text (taken from VERIFIED `crt-co-kc-ao-2016-a-2-transcripts`), and whether the $50 fee in CJO 25-05 fits the fee schedule. BBPs 14-02 and 17-03 aren't saved.

---

## MINOR

### crt-co-arap-fed-continuances: MINOR

**Source.** Additional FED/Eviction Resources (`additional-fed-resources.txt`) and the eviction notice number their questions. "If you need more time to find an attorney: Colorado law does not allow continuances ..." is **question 1**. "Your eviction hearing will be scheduled to occur in 7-10 days ... No continuances are allowed unless the landlord agrees" and "the judicial officer has no authority to give you more time to move out" are in **question 3**.

**What the row says.** The citation is "...; Additional FED/Eviction Resources (dated 10-12-26), question 3". The quote also uses question 1's text.

**Problem.** The citation leaves out question 1, which the quote and the rule ("Colorado law does not allow a continuance to find an attorney") rely on.

**Fix.** In `citation`, change "question 3" to "questions 1 and 3".

The rule's legal text is otherwise correct. 13-40-113(4)(a) and (a.5) and 13-40-114 match the row as edited in round 2, and 13-40-104(4)(a) is the victim-survivor defense.

### crt-co-arap-fed-service-challenge: MINOR

**Source.** C.R.C.P. 312.5(c):
> A party waives all defenses and objections which are not raised either by motion or in his answer except that the defense of lack of jurisdiction of the subject matter may be made at any time.

**What the row says.** "312.5(c) waives a defense not raised by motion or in the answer."

**Problem.** The row drops the rule's exception: a lack of subject-matter jurisdiction can be raised at any time. A service defense isn't one, so the landlord guidance doesn't change, but the sentence states the rule wider than it is.

**Fix.** Replace "312.5(c) waives a defense not raised by motion or in the answer." with:
> 312.5(c) waives a defense not raised by motion or in the answer, except lack of subject-matter jurisdiction, which may be raised at any time.

### crt-co-arap-fed-habitability-registry: MINOR

**Source.** C.R.S. 38-12-507(2)(d)(II)-(III):
> (II) If a landlord fails to provide all relevant documentation, the court shall order a continuance of the trial, and repeated failure by the landlord to provide all relevant documentation may be good cause for appropriate sanctions against the landlord.
> (III) If either the landlord or tenant fails to timely provide all relevant documentation without good cause, the court may prohibit or limit the admission of documents at trial if the court finds that the opposing party would be substantially prejudiced by the delay in providing such documentation.

38-12-507(2)(h)(I):
> If the tenant claims, but fails to prove at trial, the affirmative defense ... in a nonpayment eviction, and the landlord otherwise prevails on the landlord's nonpayment eviction claim, the court shall provide the tenant fourteen days to remit ... If the tenant pays the amount that is owed to the landlord within fourteen days, the court shall dismiss the nonpayment claim with prejudice. If the tenant fails to pay the amount that is owed within fourteen days, the court may enter a judgment for possession.

**What the row says.**
- "a landlord who fails to provide it faces a continuance and possible sanctions."
- "If the tenant raises the defense in a nonpayment case and fails to prove it, the court gives the tenant 14 days to pay what is owed to the landlord or the court, and dismisses the nonpayment claim if it is paid, unless the court finds the defense was frivolous or for delay (38-12-507(2)(h))."

**Problems.**
1. Sanctions are possible only for **repeated** failure. The row also leaves out (d)(III): if the landlord's documents are late without good cause, the court may limit or bar them at trial.
2. The 14-day window applies only if the landlord otherwise prevails on the nonpayment claim. The row drops that condition. It also leaves out what follows if the tenant doesn't pay: the court may enter judgment for possession.

**Fix.** Replace "a landlord who fails to provide it faces a continuance and possible sanctions." with:
> if the landlord fails to provide it, the court must continue the trial, and repeated failure may bring sanctions; documents either side provides late without good cause may be limited or barred at trial.

Replace the (2)(h) sentence with:
> If the tenant raises the defense in a nonpayment case and fails to prove it, and the landlord otherwise wins the nonpayment claim, the court gives the tenant 14 days to pay what is owed to the landlord or the court. If it is paid, the court dismisses the nonpayment claim with prejudice; if not, the court may enter judgment for possession. The 14 days don't apply if the court finds the defense was brought frivolously or for delay (38-12-507(2)(h)).

In notes, add that 38-12-507(2)(d)(II)-(III) was read.

### crt-co-arap-sc-venue-where-property: MINOR

**Source.** C.R.S. 13-6-411.5(2) ("the county in which the defendant's property that is the subject of the action is situated") and C.R.C.P. 503(a) ("the county in which the subject real property is located"), as quoted in the row. 13-6-411.5(1) opens "Except as provided in subsection (2)".

**What the row says.** "C.R.C.P. 503(a) names only security deposit disputes and says 'the county in which the subject real property is located'. The statute controls." Later: "A claim for property damage, or one tied to the deposit, can be filed in the rental's county only if a court reads (2) or Rule 503(a) to allow it."

**Problem.** The two sentences pull against each other (check 7). The first says the statute controls over the rule. The second offers Rule 503(a) as a separate way in, and the rule's wider wording (no "defendant's") is the only reason it would be one. A landlord can't tell whether the rule helps. The legal points are right: round 2's fix is otherwise correct against the text, and the part 1 heading ("SECURITY DEPOSITS - WRONGFUL WITHHOLDING", 38-12-101 to 38-12-106) supports "the security deposit part".

**Fix.** Replace "The statute controls." (the sentence right after the Rule 503(a) sentence) with:
> Where the two differ, the statute controls: the rule can't open a county the statute doesn't.

Replace "can be filed in the rental's county only if a court reads (2) or Rule 503(a) to allow it." with:
> can be filed in the rental's county only if a court reads (2) to allow it.

### crt-co-18jd-cjo-25-01-arapahoe-only: MINOR

**Source.** C.R.S. 13-5-119(1):
> The eighteenth judicial district shall be composed of Arapahoe county.

C.R.S. 13-5-123.1(1):
> The twenty-third judicial district shall be composed of the counties of Douglas, Elbert, and Lincoln.

C.R.S. 13-5-123.2 is titled "Twenty-third judicial district - elections in 2024 - reports - repeal". It covers transition reports, the 2024 elections and judges serving on January 14, 2025, and (4) says "This section is repealed, effective July 7, 2027."

**What the row says.** "Since January 14, 2025, the 18th Judicial District is Arapahoe County only; Douglas, Elbert and Lincoln Counties became the 23rd Judicial District (C.R.S. 13-5-123.2)." The notes say "13-5-123.2 not read in this pass."

**Problem.** The cited section doesn't say what the two districts are made of; 13-5-119(1) and 13-5-123.1(1) do. 13-5-123.2 also repeals itself on July 7, 2027, so the citation would go stale. It does support the January 14, 2025 date (13-5-123.2(1.5), (3)).

**Fix.** Replace "(C.R.S. 13-5-123.2)" with:
> (C.R.S. 13-5-119(1) and 13-5-123.1(1); the transition date is in 13-5-123.2(3))

In notes, replace "13-5-123.2 not read in this pass." with: "13-5-119(1), 13-5-123.1(1) and 13-5-123.2 read 2026-12-03 (13-5-123.2 repeals July 7, 2027)."

### crt-co-18jd-cjo-23-09-magistrates: MINOR

**Source.** C.R.M. 7 (`rules/lexis/magistrates-7.txt`; "entire rule amended and adopted September 4, 2025, effective January 2, 2026"):
> (a) ... Except as otherwise provided by statute, no appeal may be filed unless a petition for review has been filed with the district court within 28 days from the date of this order or judgment as provided by C.R.M. 7(c) and the district court has ruled on that petition.
> (b) Each chief judge shall designate one or more district judges to review orders or judgments of district court magistrates.
> (g) When a magistrate hears a matter in the place of a judge with the consent of the parties, a magistrate's decision is treated like a district court decision. For petitions for review, the district court shall examine the record to confirm that consent was properly given and, if so, it shall direct the parties to file any appeal within 49 days.

CJO 23-09 (June 30, 2023) quotes the earlier rule: "C.R.M. 7(a)(2) ('The chief judge shall designate one or more district judges to review orders or judgments of district court magistrates entered when consent is not necessary.')".

**What the row says.** "For a district court magistrate's order, review is by C.R.M. 7 and depends on whether consent was needed." The notes say C.R.M. 7 is still to be read.

**Problem.** That sentence follows the pre-2026 rule that the CJO quotes. Under current C.R.M. 7, every final order of a district court magistrate goes first to a petition for review in the district court within 28 days, unless a statute provides otherwise. Where the parties consented, the district court confirms consent and directs any appeal within 49 days. The county court and small claims sentence (C.R.M. 9(b)-(c)) is correct.

**Fix.** Replace "For a district court magistrate's order, review is by C.R.M. 7 and depends on whether consent was needed." with:
> For a district court magistrate's final order: unless a statute provides otherwise, file a petition for review with the district court within 28 days; no appeal may be filed until the district court rules on it (C.R.M. 7(a), (d)). If the magistrate heard the matter with the parties' consent, the district court confirms the consent and directs any appeal within 49 days (C.R.M. 7(g)). CJO 23-09 quotes C.R.M. 7 as it read before its January 2, 2026 amendment; the current rule controls.

In notes, replace "C.R.M. 7 to be read before the district sentence is made more specific." with: "C.R.M. 7 (amended effective January 2, 2026) read 2026-12-03 (rules/lexis/magistrates-7.txt)."

### crt-co-18jd-cjo-26-02-closures: MINOR

**Source.** C.R.C.P. 306(a)(2) is in the county court rules. C.R.C.P. 6(a) has the same "legal holiday" definition for district court ("... and any other day except Saturday or Sunday when th[e court is closed]").

**What the row says.** "For deadlines: a day the court is closed counts as a legal holiday under C.R.C.P. 306(a)(2), so a deadline falling on it runs to the next day the court is open (co-rule-306-a-time-computation)". The row covers every 18th JD courthouse, district court included.

**Problem.** In a district court case the controlling rule is C.R.C.P. 6(a), not 306. The effect is the same.

**Fix.** Change "under C.R.C.P. 306(a)(2)" to "under C.R.C.P. 306(a)(2) in county court and C.R.C.P. 6(a) in district court".

The round 2 fix itself (24-11-110, "same time and place", "is for the courts", the cautious course) matches the statute and order.

### crt-co-arap-sc-basic-limits: MINOR

**Source.** C.R.S. 5-12-102(4):
> Except as provided in section 5-12-106, creditors shall be allowed to receive interest on any judgment ... either: (a) At the rate specified in a contract or instrument in writing which provides for payment of interest at a specified rate until the obligation is paid; ... or (b) In all other cases where no rate is specified, at the rate of eight percent per annum compounded annually.

**What the row says.** "That holds only where no written contract sets a rate; a lease's rate applies to a judgment on it (crt-co-judgment-interest)".

**Problem.** The contract rate carries into the judgment only if the writing sets an interest rate that runs "until the obligation is paid". "a lease's rate" drops that condition. A lease's late fee, or a rate that runs only until judgment, doesn't qualify. The VERIFIED row `crt-co-judgment-interest` keeps the condition ("if a contract or written instrument sets a rate until paid").

**Fix.** Replace "a lease's rate applies to a judgment on it" with:
> if the lease sets an interest rate that runs until the debt is paid, that rate applies to a judgment on it

---

## OK rows (checked, no change)

| id | checked |
|---|---|
| crt-co-arap-fed-return-not-hearing | quotes verbatim; 13-40-113(1)(a) "at or before the day specified" and C.R.C.P. 312.5(a) read; the mail-arrival and e-filing lines match the notice |
| crt-co-arap-fed-default-no-attend | quotes verbatim; 13-40-113.5(2) read (reschedule in person, no default for disconnection); C.R.C.P. 355(b) consistent with "after the summons date passes" |
| crt-co-arap-fed-writ-wait | quote verbatim; matches VERIFIED crt-co-writ-timing (48 hours, 10/30 days from judgment, SSI/SSDI/Colorado Works, the substantial-violation and five-unit exceptions, victim-survivor 30 days, daytime) |
| crt-co-arap-fed-jury-money-only | round 2 fix read: C.R.C.P. 338(a)-(c) and (e), 13-40-115(2) and 13-40-113.5(1)(c)(II) match; the 14-day waiver line is correct |
| crt-co-arap-fed-virtual-room | quotes verbatim; link, meeting number, phone, 303-645-6600 option 5, email and recording ban match the notice and fed-virtual-room sheet |
| crt-co-arap-fed-return-schedule | quote verbatim; days, 9:30 a.m. and "each firm ... 80" match the schedule; the 7-14 day window matches VERIFIED crt-co-summons-timing |
| crt-co-arap-money-return-schedule | quotes verbatim; days, times, the 50-per-attorney cap and replevin times match; "contact the division" is the court's scheduling instruction |
| crt-co-arap-money-return-answer | round 2 fix read: the sheet's three filing methods, 72 hours and "not accepted and filed until fees are paid" match; C.R.C.P. 312(a) read; no clerk question left |
| crt-co-arap-no-fax | quotes verbatim; no-fax, hours and the October 1, 2019 e-filing line are in the page text |
| crt-co-arap-virtual-prior-approval | round 2 fix read: 13-40-113.5(1) "filed in county court", C.R.C.P. 343(i) and VERIFIED co-cjd-23-03-trials-in-person match |
| crt-co-arap-interpreter | quote verbatim; phone and email match; statewide row matches |
| crt-co-arap-sc-file-littleton | quote verbatim ("Petitions for Small Claims must be filed in Littleton County Court") |
| crt-co-arap-sc-service-mediation | round 2 fix read: C.R.C.P. 504(a)-(c) and VERIFIED co-rule-504 row match (non-party 18 or older, clerk's certified mail, 15 days); no clerk question left |
| crt-co-arap-sc-judgment-proof | quote verbatim; credit line kept as the court's statement |
| crt-co-18jd-cjo-25-05-attorney-efiling | quotes verbatim; the infraction and small claims exception, footnote 1, no paper file and the $50 per document fee match the order. Clear "round 1 should look" from notes at sync |
| crt-co-18jd-cjo-17-02-exhibits | round 2 fix read: the order text, CJO 25-01's list (17-02 and BBP 17-03, not 14-02) and the listing (no BBP posted) match; the cautious course follows the court's papers in the case |
| crt-co-18jd-civil-record-reporters | round 2 fix read: the AO's exception ("required by law or otherwise approved by the Chief Judge"), the freelance policy (form before the hearing, C.A.R. 10, CJD 05-03(IV)) and CJO 12-09's express-permission carve-out match |
| crt-co-arap-transcripts-no-audio | round 2 fix read: the page's text matches (JDF 4, four filing routes, deposit, no audio CDs or tapes per CJD 05-03); 13-6-410 read ("A tape recording of the trial proceedings shall satisfy any requirements of a transcript for appeal, upon the payment of a nominal fee"); no clerk question left |
| crt-co-18jd-cjo-12-09-certified-transcripts | OCR text agrees with the row: IV(D) exception, private-reporter carve-out, "CJD 05-03 shall control", Chief Judge exception; paid in advance (the other approval route is only for public offices); 13-6-410 matches |
| crt-co-arap-self-help-center | quotes verbatim; County Court column hours, phone, email, "DO NOT send Court filings", no help for attorneys and the form categories match the flyer |
