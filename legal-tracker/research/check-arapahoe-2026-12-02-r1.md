# Independent check, round 1: Arapahoe County Court, Small Claims Division, 18th JD

Staging file: `legal-tracker/research/staging/court-arapahoe.csv` (28 rows). Checked 2026-12-02, 9:27-9:50 PM MT, from disk only (no fetches).

**Counts: 28 checked. OK 20, MINOR 5, SERIOUS 3. Not reached: none.**

SERIOUS: `crt-co-arap-sc-venue-where-property`, `crt-co-arap-fed-jury-money-only`, `crt-co-arap-fed-habitability-registry`.

What I did for every row:
- Quotes: each quote was split on `[...]` and each piece searched (whitespace-normalized, curly quotes folded) in the saved text extractions under `~/court-corpus-build/CO/courts/arapahoe/txt/`. **Every piece of every quote was found verbatim.** For CJO 12-09, I also read page 3 of the scan (`ocr/cjo-12-09-3.png`) against the quoted text. All four quoted passages match the image word for word, including "(including the assigned court reporter)", "(tapes or CDs)" and "Where any provision of this CJO directly conflicts with CJD 05-03, CJD 05-03 shall control." The image confirms the date as "19th day of April, 2012" (the OCR dropped "2012").
- Related ids: every `crt-`/`co-` id named in a row's rule or notes exists in `legal-tracker/research/*.csv` or the staging files.
- `rule` field: none of the 28 has research or process notes in `rule`. The "round 1 should read..." lines are in `notes`, where they belong. They should be cleared at sync once these findings are applied.
- Higher-law text was read from `~/local-corpus-build/CO/_state/statutes/crs2026-title-13.txt` and `-38.txt` (official C.R.S. 2026) and `~/court-corpus-build/CO/rules/lexis/crcp-*.txt` / `small-claims-503.txt`.

Not checked (say so at sync):
- C.R.S. 13-5-123.2 (the district split).
- C.R.S. 24-11-110 (cited in `crt-co-18jd-cjo-26-02-closures`).
- Whether the $50 scanning fee in CJO 25-05 fits the statewide fee schedule.
- CJD 05-03's current text.
- C.R.C.P. 504. The statewide VERIFIED rows were taken as given for these.
- BBPs 14-02 and 17-03 are not saved.

---

## SERIOUS

### crt-co-arap-sc-venue-where-property: SERIOUS

**Source.** C.R.S. 13-6-411.5 (official 2026 text, title 13 at line 16237), in full:
> (1) Except as provided in subsection (2) of this section, all actions in the small claims court shall be brought in the county in which any defendant at the time of filing of the claim resides, is regularly employed, is a student at an institution of higher education, or has an office for the transaction of business.
> (2) Actions to enforce restrictive covenants and actions arising under part 1 of article 12 of title 38, C.R.S., including, but not limited to, actions involving claims for the recovery of a security deposit or for damage to property arising from a landlord-tenant relationship, may be brought in the county in which the defendant's property that is the subject of the action is situated.
> (3) If a defendant appears and defends a small claims action on the merits at trial, such defendant shall be deemed to have waived any objection to the place of trial permitted under this section.

C.R.C.P. 503(a) (rules as of Oct. 12, 2026):
> In an action to enforce restrictive covenants or arising from a security deposit dispute, the action may be brought in the county in which the subject real property is located.

C.R.C.P. 503(b):
> If a defendant appears and defends a small claims action on the merits at trial, the defendant agrees to the place of trial.

**What the row says.** The property's county is "allowed only for a security deposit dispute (or a restrictive covenant case)". It also says: "For a landlord suing a former tenant for rent or damages beyond the deposit: Arapahoe small claims is open only if a defendant lives, works, studies or has a business office in Arapahoe County on the filing date."

**Problems.**
1. The statute's (2) is wider than the row says. It covers "actions arising under part 1 of article 12 of title 38", which is the security deposit part, "including, but not limited to, ... claims ... for damage to property arising from a landlord-tenant relationship." The row reads Rule 503(a)'s narrower words ("arising from a security deposit dispute") as the whole rule and drops the statute's property-damage words. It then tells the landlord flatly that a damages claim beyond the deposit can't go to the property's county. The statute controls over the rule, and the statewide VERIFIED row `crt-co-small-claims-venue` already reads (2) as "including deposit recovery and property damage arising from a landlord-tenant relationship."
2. How far (2) reaches is genuinely unsettled. It could cover any property-damage claim, or only one tied to the deposit, since part 1 is the deposit statute. Rule 503(a) names only deposit disputes, and the magistrate in Taylor's lesson 6 treated "a claim for amounts beyond the deposit" as outside the exception. The row should say this is for the courts and give the cautious course, not decide it either way.
3. The row leaves out (3) / Rule 503(b), waiver by appearing and defending on the merits.
4. Smaller points:
   - (2) says "the defendant's property that is the subject of the action", while Rule 503(a) says "the subject real property". The row's "the county where the rental property is located" is fine as plain words.
   - Rent alone isn't named in (2). A claim for unpaid rent only is under (1).

**Fix.** Replace the "Where this doesn't mesh" part onward with:
> Where this doesn't mesh: C.R.S. 13-6-411.5(1) and C.R.C.P. 503(a) fix small claims venue at the county where any defendant, when the claim is filed, resides, is regularly employed, is a student at an institution of higher education, or has an office for the transaction of business. The county where the property is located is allowed by 13-6-411.5(2) for restrictive covenant cases and for actions under the security deposit statute (C.R.S. 38-12-101 et seq.), 'including, but not limited to, ... claims for the recovery of a security deposit or for damage to property arising from a landlord-tenant relationship'. C.R.C.P. 503(a) names only security deposit disputes. The statute controls; whether a property-damage claim not tied to the deposit fits (2) is for the courts. A defendant who appears and defends on the merits at trial waives venue (13-6-411.5(3), C.R.C.P. 503(b)). For a landlord suing a former tenant: a claim for unpaid rent can be filed in Arapahoe small claims only if a defendant lives, works, studies or has a business office in Arapahoe County on the filing date, even if the rental is in Arapahoe (lesson 6). A claim for property damage may fit (2), but a court may read (2) as limited to deposit disputes. The cautious course is to file where a defendant lives or works when that is possible. The sheet does not address a defendant who has moved out of Colorado.

Also clear the note "Round 1 should read 13-6-411.5(2) in full..." and record that it was read.

### crt-co-arap-fed-jury-money-only: SERIOUS

**Source.** C.R.C.P. 338(a):
> Upon the filing of a demand and the simultaneous payment of the requisite jury fee by any party in actions wherein a trial by jury is provided by constitution or by statute, including actions for the recovery of specific real or personal property, with or without damages, or for money claimed as due on contract ... all issues of fact shall be tried by a jury.

C.R.C.P. 338(b):
> A demand for trial by jury must be made on or before the appearance date. ... The demanding party shall pay the requisite jury fee at the time the demand is made

C.R.S. 13-40-115(2):
> if the court or jury has not already tried the issue of unlawful detainer, it may do so. ... the court or jury shall further find the amount of rent

The official annotation to 13-40-115 in the saved C.R.S. 2026 (title 13, about line 59309) says:
> Jury trials possible. By this section, the general assembly recognized that there could be jury trials in forcible entry and detainer actions. Husar v. Larimer County Court, 629 P.2d 1104 (Colo. App. 1981).

and:
> This section does not make clear whether it confers a jury trial right in FED possession actions, and, if so, in what circumstances that right applies. Mercy Hous. Mgmt. Grp., Inc. v. Bermudez, 559 P.3d 1163 (Colo. 2024).

(The annotation is a lead, not law. The statute's "court or jury" and Rule 338(a)'s "recovery of specific real ... property" are the primary text.)

**What the row says.** It repeats the court's "You do not have a right to a jury to decide if you should be evicted" and adds, as law, "possession is decided by the judge."

**Problem.** The court's flat statement isn't supported by the statute or rule text. 13-40-115(2) contemplates a jury trying unlawful detainer, and Rule 338(a) lists actions for recovery of real property. Whether and when a jury hears possession is unsettled. The row's landlord line states the court's position as the rule. The row also omits Rule 338(b)'s fee and timing: the demand must be made on or before the appearance date, with the fee paid at the same time.

**Fix.** Replace the row's rule with:
> Arapahoe County Court tells tenants they get a jury trial only on money damages (usually past-due rent or property damage), not on whether they should be evicted, and that a jury must be asked for in the answer. Where this doesn't mesh: C.R.S. 13-40-115(2) says 'the court or jury' may try the issue of unlawful detainer, and C.R.C.P. 338(a) gives a jury, on demand and payment of the jury fee, in actions 'for the recovery of specific real or personal property, with or without damages' where a constitution or statute provides one. Whether and when a tenant has a jury right on possession is for the courts. C.R.C.P. 338(b): the demand is made on or before the appearance date, with the jury fee paid at the same time. For a landlord: a jury demand with the fee paid may bring a jury on the money claim, and possibly on possession. Don't assume the judge alone decides possession.

In notes, cite 13-40-115(2) and C.R.C.P. 338(a)-(b), name `co-form-jdf102-jury-fee-nonrefundable`, and flag Mercy Housing v. Bermudez (Colo. 2024) as a lead for the opinions pass (not read here).

### crt-co-arap-fed-habitability-registry: SERIOUS

**Source.** C.R.S. 38-12-507(2)(b) (title 38, about line 18855):
> A tenant may raise a breach of the warranty of habitability as an affirmative defense in the tenant's answer or pretrial court filing.

C.R.S. 38-12-507(2)(c):
> To prove an affirmative defense as described in this subsection (2), a tenant is not required to: (I) Deposit a bond to assert or perfect a breach of the warranty of habitability as an affirmative defense; (II) Have accrued any expense related to the breach ...; or (III) Have exercised any other remedy in this section ... including the deducting of rental payments

C.R.S. 38-12-507(2)(g)(I):
> If a tenant proves an affirmative defense ... the court shall: (I) Deny possession to the landlord and deem the tenant to be the prevailing party, conditioned on the payment of any rent owed to the landlord or into the court registry within thirty days after the amount owed is determined pursuant to subsection (2)(g)(VII)

The court's notice (question 7):
> you may have to pay past-due rent—minus your expenses—into the court registry (court account) when you file your answer

**What the row says.** It restates the court's statement with no conflict noted. The landlord line is "check the docket for a registry deposit or an indigence hearing."

**Problem.** Under the current statute, a tenant need not deposit anything to raise or prove the defense. A registry payment comes only after the tenant proves the defense: within 30 days after the court sets the amount owed. The court's "when you file your answer" and "minus your expenses" describe an earlier regime. The row presents a superseded practice as the court's rule with no "where this doesn't mesh." I did not search 13-40 for any surviving answer-time registry requirement beyond confirming that "registry" appears nowhere else in title 13 article 40 or title 38 part 5. The only hit in part 5 is (2)(g)(I).

**Fix.** Replace the row's rule with:
> Arapahoe County Court's eviction notice tells tenants that a tenant who withheld rent because the landlord did not repair or maintain the property may have to pay the past-due rent, minus the tenant's expenses, into the court registry when filing the answer, and that a tenant who can't pay because of indigence must tell the court in writing and gets a hearing on waiving it. Where this doesn't mesh: C.R.S. 38-12-507(2)(b)-(c) lets a tenant raise the warranty of habitability defense in the answer or a pretrial filing without depositing a bond, without having accrued any expense, and without having deducted rent. If the tenant proves the defense, the court denies possession on condition that the rent owed is paid to the landlord or into the court registry within 30 days after the court determines the amount (38-12-507(2)(g)(I)). The statute controls. For a landlord: a habitability defense doesn't depend on a registry deposit with the answer. Prepare the documentation the statute requires (38-12-507(2)(d)) at least 96 hours before trial when it is requested.

Replace the note "The statute behind this ... was not read in this pass" with the sections read. Consider a statewide row for 38-12-507(2) if none exists. I found none by grepping for "registry" in `court-rules-CO.csv`, but that search wasn't exhaustive.

---

## MINOR

### crt-co-arap-fed-continuances: MINOR

**Source.** C.R.S. 13-40-113(4)(a) (title 13, about line 59241), after the extension grounds the row lists:
> The requirement set forth in this subsection (4)(a) does not apply to a forcible entry and detainer petition that alleges a substantial violation, as defined in section 13-40-107.5 (3), or terminates a tenancy pursuant to section 38-12-203 (1)(f), unless the alleged substantial violation or termination of tenancy is a result of unlawful sexual behavior, stalking, domestic violence, or domestic abuse, provided that the court has been made aware that the tenant is a victim-survivor.

13-40-113(4)(a.5):
> If a defendant ... asserts a defense described in section 13-40-104 (4)(a) and requests an extension of a scheduled trial date, the court shall find good cause exists to extend the trial date beyond ten days

**What the row says.** "A victim-survivor tenant's request to extend is decided on good cause (13-40-113(4)(a.5))." It doesn't mention the substantial-violation and 38-12-203(1)(f) carve-out.

**Problems.** (a.5) is mandatory (the court *shall find* good cause), not a good-cause decision. The 7-to-10-day window doesn't apply at all to a substantial-violation petition or a 38-12-203(1)(f) termination (unless the victim-survivor proviso applies), so the court's "required by law" statement is also too broad there.

**Fix.**
- Replace the (a.5) sentence with: "When a tenant asserts the victim-survivor defense (13-40-104(4)(a)) and asks for more time, the court must find good cause and extend past 10 days (13-40-113(4)(a.5))."
- After the 7-to-10-day sentence add: "The 7-to-10-day window doesn't apply to a petition alleging a substantial violation (13-40-107.5(3)) or ending a tenancy under 38-12-203(1)(f), unless the violation or termination results from unlawful sexual behavior, stalking, domestic violence or domestic abuse and the court knows the tenant is a victim-survivor."

### crt-co-arap-fed-service-challenge: MINOR

**Source.** C.R.C.P. 312.5(b):
> A defendant may file a motion setting forth defenses simultaneously with the defendant's answer. All other motions, except for motions arising at trial, must be filed at least three days before the earlier of the date of any pretrial conference or the trial date.

C.R.C.P. 312.5(c):
> A party waives all defenses and objections which are not raised either by motion or in his answer except that the defense of lack of jurisdiction of the subject matter may be made at any time.

**What the row says.** It repeats the court's "before the day of your scheduled trial" with no comparison. The notes cite 13-40-113 for a "notice defense". 13-40-113(3) is about "proper notice" (the demand notice), not service of process.

**Problem.** Rule 312.5(b) requires a separate motion at least three days before the earlier of a pretrial conference or trial. The court's "before the day of your scheduled trial" is looser.

**Fix.** Append to the rule: "Where this doesn't mesh: C.R.C.P. 312.5(b) requires a motion not filed with the answer to be filed at least three days before the earlier of any pretrial conference or the trial date, and 312.5(c) waives a defense not raised by motion or in the answer. The rule controls; a landlord may object to a service motion filed later than that." In notes, say 13-40-113(3) covers the notice defense, which is a different thing.

### crt-co-18jd-cjo-17-02-exhibits: MINOR

**Source.** CJO 25-01 lists "Chief Judge Order 17-02 Regarding Exhibit Policies and Procedures in E-Filed Cases (August 30, 2017)" and "Best Business Practice Number 17-03: Policies and Procedures Regarding Exhibits in E-Filed Cases (August 30, 2017)". It does not list BBP 14-02, and says:
> if a Chief Judge Order, Chief Judge Administrative Order, or Best Business Practice is not adopted by this Chief Judge Order 25-01, the undersigned finds that it has served its purpose and does not need to be formally adopted moving forward.

**What the row says.** "BBP 14-02 applies to case types not under mandatory e-filing, including small claims." That is stated in `rule` as current law. Only the notes flag the doubt.

**Fix.** Replace that clause with: "CJO 17-02 says BBP 14-02 continues to govern exhibits in case types not under mandatory e-filing, including small claims. CJO 25-01 did not adopt BBP 14-02, so whether it still applies in Arapahoe is unclear."

### crt-co-18jd-cjo-12-09-certified-transcripts: MINOR

**Source.** Page image 3, verified:
> No draft transcripts, disks containing draft or completed transcripts, or any other form of "transcript" shall be provided to any person, unless done so pursuant to CJD 05-03, Section IV(D).

and:
> the cost of which is either paid for in advance or is approved by the District Attorney's Office, the Attorney General's Office, the Office of the State Public Defender, and the Office of Alternate Defense Counsel.

and:
> Any exception to this Order may only be granted by the Chief Judge of the Eighteenth Judicial District.

**What the row says.** "no draft transcripts or disks are provided". It drops the CJD 05-03 IV(D) exception and the Chief Judge exception.

**Fix.** Change to: "no draft transcripts or disks are provided unless CJD 05-03 Section IV(D) allows it". After the CJD 05-03 sentence add: "Any exception to the order may be granted only by the Chief Judge." (The public-agency payment alternative doesn't matter for a landlord and can stay out.)

The quote is verbatim against the scan. In notes, replace "must be checked against the page images in round 1" with "checked against page 3 image, round 1, 2026-12-02", and note the OCR's dropped "2012" in the signature line.

### crt-co-18jd-cjo-25-01-arapahoe-only: MINOR

**Source.** CJO 25-01:
> In the event the undersigned inadvertently missed adopting an applicable Chief Judge Order, Chief Judge Administrative Order, or Best Business Practice, then the undersigned may issue a supplemental adoption order on a later date.

**What the row says.** "an 18th JD order older than 2025 binds Arapahoe cases only if CJO 25-01 lists it". That leaves out the possibility of a supplemental adoption order.

**Fix.** Change to "only if CJO 25-01 (or a later supplemental adoption order) lists it". Everything else checks against the order:
- 23-09, 17-02, 16-08 and 12-09 are listed.
- The Second Amended AO on reported v. recorded cases (Nov. 14, 2022) is listed.
- The AO on exemption from e-filing (Aug. 16, 2016) is listed.
- The AO on closures (Oct. 19, 2016) is listed.
- BBPs 22-01, amended 12-04 and 17-03 are listed.
- The individual-case orders and appointment orders carve-out is stated correctly.

The district rows' "adopted by CJO 25-01" claims (17-02, 23-09, 12-09, the 2022 AO) are all supported. CJO 25-05 and 26-02 post-date 25-01 and need no adoption. 26-02 does name the Oct. 19, 2016 AO's subject.

### crt-co-arap-fed-return-not-hearing: OK (note only)

Quotes are verbatim. The "must arrive before your Summons date" sentence in the notice follows both the in-person and the mail options (item 2), and Option 3 on the same page says "on or before your Summons date". The row's reading (mail only) is reasonable. The conflict with C.R.C.P. 312.5(a) (read) is stated correctly. No change.

---

## OK rows (checked, no change)

| id | checked |
|---|---|
| crt-co-arap-fed-return-not-hearing | quotes verbatim; 312.5(a) read and matches the row's paraphrase |
| crt-co-arap-fed-default-no-attend | quotes verbatim; 13-40-113.5 conflict per VERIFIED statewide row |
| crt-co-arap-fed-writ-wait | quote verbatim; 13-40-122(1)(a), (a.5), (b) read: 48 hours, 10/30 days from entry of judgment, SSI/SSDI/Colorado Works, the substantial-violation and five-or-fewer-homes exceptions, victim-survivor 30 days, daytime execution all stated correctly |
| crt-co-arap-fed-virtual-room | quote verbatim (notice); numbers and email match |
| crt-co-arap-fed-return-schedule | quote verbatim; the header reads "(New filings are of January 1, 2024" |
| crt-co-arap-money-return-schedule | quote verbatim; "per attorney" cap (50) vs FED "per firm" (80) correctly distinguished |
| crt-co-arap-money-return-answer | quotes verbatim; C.R.C.P. 312(a) read ("on or before the appearance date as fixed in the summons"); "encourages the parties to speak with one another" is in the source |
| crt-co-arap-no-fax | quotes verbatim |
| crt-co-arap-virtual-prior-approval | quotes verbatim; 13-40-113.5(1)(a) via VERIFIED row |
| crt-co-arap-interpreter | quote verbatim |
| crt-co-arap-sc-file-littleton | quote verbatim |
| crt-co-arap-sc-basic-limits | quotes verbatim; the sheet's "perform or set aside a contract" is paraphrased as "enforce or set aside" (acceptable) |
| crt-co-arap-sc-service-mediation | quotes verbatim; mediation, $60 each and indigence wording match the sheet; Rule 504 per VERIFIED row (not re-read) |
| crt-co-arap-sc-judgment-proof | quote verbatim |
| crt-co-18jd-cjo-25-05-attorney-efiling | quotes verbatim; "all district and county courts in the district" in source; $50 fee vs fee schedule not checked |
| crt-co-18jd-cjo-26-02-closures | quotes verbatim; posting channels (website, entrances "if possible", general phone voicemail) and 8:30 a.m. next business day match; 24-11-110 not read |
| crt-co-18jd-cjo-23-09-magistrates | quotes verbatim; "any district court judge ... may be assigned a C.R.M. 7 Petition for Review" in source |
| crt-co-18jd-civil-record-reporters | quotes verbatim (AO and the 5/2025 freelance policy: "complete, sign, and leave a copy of this form with the Judicial Clerk of the division before the hearing/trial begins") |
| crt-co-arap-transcripts-no-audio | quotes verbatim; 13-6-410 read: "A tape recording of the trial proceedings shall satisfy any requirements of a transcript for appeal, upon the payment of a nominal fee by the appellant." This matches the row. 13-6-311 per statewide row |
| crt-co-arap-self-help-center | quotes verbatim |

(That table includes `crt-co-arap-fed-return-not-hearing`, discussed above. OK total: 20.)
