# Review D: Denver and Kit Carson court rows (2026-12-02)

Scope: the NEEDS_REVIEW rows in `staging/court-denver.csv` (18) and `staging/court-kit-carson.csv` (9), 27 rows in all. I read them only; no CSV was edited and nothing was fetched or committed. I checked every quote against the saved source with a whitespace-normalizing matcher, and read the surrounding text for each `[...]`. Court rules were read in the compiled Lexis text (`rules/lexis/`, current through October 12, 2026), and Chief Justice Directives in `rules/cjd/`, as the coordinator's correction directs (CJD_05-03_amended_eff_2026-11-01.pdf, CJD_13-01, CJD_98-01, CJD_06-03).

Counts: **READY 15, FIX 12 (1 Serious, 11 Minor), BLOCKED 0.**

## Summary

| id | verdict | one line |
|---|---|---|
| crt-co-den-status-charter-rules | FIX (Minor) | Denver County Court Local Rules (Lexis) exist and add procedure; notes say no rules found; Rule 520 cited to the 2001 order |
| crt-co-den-civil-case-types-limits | READY | Quote matches civil.html; limits match 13-6-104 and 13-6-403 |
| crt-co-den-filing-in-person | READY | Quotes match civil, contact and public pages and 13-40-113.5(1)(b), (e); "Summer, 2026" still listed under "In Development" |
| crt-co-den-dcc-efile-attorneys | READY | Quotes match efile.html and the card-fee post |
| crt-co-den-civil-fees-state-schedule | READY | D.R.M.C. § 14-10(a) and the post match; 13-16-103(1) read |
| crt-co-den-self-help-center | READY | Quotes match; CJD 13-01 (a)(9) and the "not confidential" and "not represent" limits confirmed |
| crt-co-den-courtroom-reassignment | READY | Quote matches virtual-court.html |
| crt-co-den-civil-returns-teams | READY | Directory line matches (a zero-width character in the source is the only difference) |
| crt-co-den-interpreters | READY | Quotes match; CJD 06-03 II.A confirmed |
| crt-co-den-appeal-transcript-deposit | FIX (Minor) | The page's "appeal may be considered abandoned" is stated as law; neither 13-6-311 nor C.R.C.P. 411 says it |
| crt-co-den-records-sealed-eviction-access | FIX (Minor) | Leaves out that an eviction record becomes public on a possession order (13-40-110.5(3)) |
| crt-co-den-foreign-judgments | READY | 13-53-102(1) and 13-53-103 read; quote matches |
| crt-co-den-sheriff-writ-fee | FIX (Minor) | Billing accounts are a power the sheriff "shall have the authority to establish", not something stated as "offered" |
| crt-co-den-sheriff-service-fees | READY | § 14-123(a)(2), (4), (13), (c) match; 30-1-104(1)(a.5), (b.5) and 30-1-105.5(2) read |
| crt-co-den-sheriff-collection-fees | FIX (Minor) | The percentage fee leaves out its conditions ("without sale", levy or demand made) |
| crt-co-den-sc-mandatory-mediation | FIX (Serious) | Leaves out C.R.S. 13-22-311 (referral to mediation, the abuse bar, 5-day objection); Rule 501(c) cited to the 2001 order |
| crt-co-den-sc-filing-venue-denver | FIX (Minor) | Cites C.R.C.P. 503(a) but gives only the statute; the current rule is narrower ("a security deposit dispute") |
| crt-co-den-dist-not-combined | FIX (Minor) | Rule says the two joint orders "weren't read"; they are saved, joint with Denver County Court, and reach the City and County Building |
| crt-co-kc-fed-return-date | READY | Quote matches; 13-40-111(1), 13-40-112(3) and C.R.C.P. 304(c)(2) read |
| crt-co-kc-sc-no-local-information | READY | Quote matches; Rules 502 and 504(a) (Lexis) read |
| crt-co-kc-clerk-hours-email | READY | Quote matches; the AO 2021-17 and 13-40-113.5 mesh is in the VERIFIED row crt-co-kc-ao-2021-17-efiling |
| crt-co-kc-self-help-coordinator | READY | Quote matches; CJD 13-01 limits confirmed |
| crt-co-kc-free-legal-clinic | READY | Court page and 2023 flyer match |
| crt-co-kc-ao-2020-g-fed-cares-assertion | READY | Order paras. 2-4 and the attachment match; Garate ¶ 13 read; still listed, nothing rescinds it |
| crt-co-kc-ao-2016-a-2-transcripts | FIX (Minor) | The notes call CJD 05-03 unread, but it is saved; its VI.D.2.b and VI.D.3 rules on recordings need the 13-6-410 mesh |
| crt-co-kc-ao-2021-e-transcripts-sealed | FIX (Minor) | The notes call CJD 05-03 unread, but it is saved (provisions renumbered to VI); Appendix A posts transcript and copy rates |
| crt-co-kc-ao-2019-a-district-civil-assignment | FIX (Minor) | The C.R.M. 6(c)(1) no-consent list is incomplete but reads as complete ("anything else ... only with consent") |

## Details

### crt-co-den-status-charter-rules: FIX (Minor)
The charter quotes match (`denver-fixed.txt`; the `[...]` cuts drop only municipal-court duties and court-of-record text). Const. art. VI, §§ 1, 19 and 26, and 13-3-104(1) and 13-6-101, match the row.

Problems:
- The Local Rules of the County Court of the City and County of Denver are in the compiled rules (`rules/lexis/denver-county-local-*.txt`; the VERIFIED rows crt-co-den-lr-6/7/8 already rely on them). The Preface says they were approved by the Chief Justice on December 19, 1995, and "shall govern the administration and procedure of the Denver County Court where not otherwise specifically provided by statute, rules of the Colorado Supreme Court, or the charter and ordinances". So the rule's "only the court's organization, administration, judges and funding are Denver's" goes slightly too far: LR 6 and 7 are procedure.
- The note quotes Rule 520 from the 2001 order. The current Lexis Rule 520(c) is word for word the same, but cite the current text.

Fixes:
- rule, old: `So a landlord case in Denver County Court follows the state statutes and the county court and small claims rules like any other county court; only the court's organization, administration, judges and funding are Denver's.`
  new: `So a landlord case in Denver County Court follows the state statutes and the county court and small claims rules like any other county court; the court's organization, administration, judges and funding are Denver's, and its local rules (approved by the Chief Justice in 1995) add a few procedural rules that give way to statute, Supreme Court rules and the charter (crt-co-den-lr-6-advisement-60-days, crt-co-den-lr-7-set-aside-same-judge, crt-co-den-lr-8-magistrates).`
- notes, old: `No written rules of the presiding judge were found on denvercountycourt.org (site map read: no local rules, administrative orders or FED page).`
  new: `No written rules of the presiding judge are posted on denvercountycourt.org (site map read: no local rules, administrative orders or FED page), but the Local Rules of the County Court of the City and County of Denver are in the compiled rules (Lexis, current through October 12, 2026; rules/lexis/denver-county-local-*.txt). Preface: approved by the Chief Justice December 19, 1995; they "shall govern the administration and procedure of the Denver County Court where not otherwise specifically provided by statute, rules of the Colorado Supreme Court, or the charter and ordinances of the City and County of Denver", and "If there should be any conflict between these rules and rules heretofore or hereafter issued by the Colorado Supreme Court, the Supreme Court rules shall govern." LR 5.2: lodged for Supreme Court approval under C.R.C.P. 383.`
- notes, old: `(Rule 520, 2001 order: cases with attorneys`
  new: `(C.R.C.P. 520(c), compiled text current through October 12, 2026: cases with attorneys`
  The capitalized quote after it should become the Lexis text: "Cases in which attorneys will appear may be heard by a county court judge pursuant to a standing order of the chief judge of any judicial district or of the presiding judge of the Denver county court".

### crt-co-den-appeal-transcript-deposit: FIX (Minor)
The quotes match court.html and data.html. CJD 98-01 § III matches. 13-6-311(1)(b), (2)(a) and 13-6-410 match, and C.R.C.P. 411(a)-(b) (Lexis) say the same as the statute. The abandonment consequence is the page's alone: Rule 411(a) and 13-6-311(1)(b) tie only the stay of proceedings to the deposit of the estimated record fee.
- rule, old: `In a Denver County Court appeal, the record includes a transcript only if a $200 transcript deposit and any further transcription costs are paid on time to the court's outside transcription service; otherwise the appeal may be considered abandoned.`
  new: `The court's page says that in a Denver County Court appeal the record includes a transcript only if a $200 transcript deposit and any further transcription costs are paid on time to the court's outside transcription service, and that otherwise the appeal may be considered abandoned; neither C.R.S. 13-6-311 nor C.R.C.P. 411 states that consequence (both make the stay of proceedings depend on depositing the estimated record fee).`
- Suggested: add `C.R.C.P. 411(a), (b)` to the citation.

### crt-co-den-records-sealed-eviction-access: FIX (Minor)
The quotes match data.html and 13-40-110.5(5). The row describes access but not when suppression ends. A reader of "keeps sealed cases from the public" could take an eviction record to stay suppressed after judgment.
- rule, old: `The statute controls. Copies cost`
  new: `The statute controls. An eviction record is suppressed from filing and becomes public when an order granting the landlord possession is entered, unless the parties agree that it stay suppressed (a tenant who is a victim-survivor may ask that it stay suppressed) (13-40-110.5(2), (3); crt-co-record-suppression). Copies cost`

### crt-co-den-sheriff-writ-fee: FIX (Minor)
The quotes match the code; 30-1-104(1)(gg) and (2) match the notes. Section 14-123(d) reads: "The sheriff shall have the authority to establish billing accounts and procedures for Colorado licensed attorneys and collection agencies that have a principal office located in Colorado."
- rule, old: `unless the filer has a sheriff billing account (offered to Colorado attorneys and collection agencies with a Colorado principal office).`
  new: `unless the filer has a sheriff billing account (the ordinance lets the sheriff set these up for Colorado licensed attorneys and for collection agencies with a principal office in Colorado).`
- The Civil Processes page is still unsaved (needs-taylor.md). The rule text doesn't depend on it, since the fees come from the code.

### crt-co-den-sheriff-collection-fees: FIX (Minor)
Paragraph (31) reaches "money collected or settlements made without sale, after writ of execution, attachment, or replevin has been placed in his/her hands, and levy or demand for payment has been made on the proper party". The other figures and the state caps (30-1-104(1)(g), (j), (z), (ee)) check out.
- rule, old: `and money collected after a writ is placed with the sheriff carries a percentage fee`
  new: `and money collected or settled without a sale, after a writ of execution, attachment or replevin is placed with the sheriff and a levy or demand for payment has been made, carries a percentage fee`

### crt-co-den-sc-mandatory-mediation: FIX (Serious)
The quotes match judicial-officers.html and the OCR of annual report p. 14 (PDF p. 15).

The row presents mandatory mediation as a fixed step and says "No statewide rule ... was found". But C.R.S. 13-22-311(1) governs court referral to mediation:
- "Any court of record may, in its discretion, refer any case for mediation services or dispute resolution programs ... except that the court shall not refer the case ... where one of the parties claims that the party has been the victim of physical or psychological abuse by the other party ... and states that the party is thereby unwilling to enter into mediation".
- "the court may exempt from referral any case in which a party files with the court, within five days of a referral order, a motion objecting to mediation and demonstrating compelling reasons why mediation should not be ordered. Compelling reasons may include ... that the costs of mediation would be higher than the requested relief".
- (4): "In no event shall a party be denied the right to proceed in court in the action filed because of failure to pay the mediator."

The county court is a court of record (13-6-102), and small claims is a division of it, so the section likely reaches Denver's program. That step is my inference, so it is put as "for the courts" below. Rule 501(c) is cited to the 2001 order; the Lexis text is the same.
- rule, old: `No written order describing it was found; ask the clerk how and when mediation is scheduled.`
  new: `No written order describing it was found; ask the clerk how and when mediation is scheduled. Above the court's practice, C.R.S. 13-22-311 lets a court of record refer a case to mediation, but not where a party says they have been a victim of physical or psychological abuse by the other party and are unwilling to mediate; a party may file, within five days of the referral order, a motion showing compelling reasons not to mediate (for example, that mediation would cost more than the relief sought); and no party may be denied the right to proceed because of failure to pay the mediator. Whether Denver's program is a referral under that section is for the courts; where it applies, the statute controls.`
- notes, old: `Rule 501(c) (2001 order) says`. New: `Rule 501(c) (compiled text current through October 12, 2026, unchanged since 2001) says`.
- notes, old: `No statewide rule on day-of-trial or pre-trial small claims mediation was found`. New: `No statewide rule on day-of-trial or pre-trial small claims mediation was found; the statute on court referral to mediation is 13-22-311 (read in title 13)`.
- Add `C.R.S. 13-22-311` to the citation and its (1) text to the quote.
- Outside my files: the Weld row crt-co-weld-sc-trial-day-mediation probably has the same gap.

### crt-co-den-sc-filing-venue-denver: FIX (Minor)
13-6-411.5 matches the rule. The current C.R.C.P. 503(a) (Lexis) reads: "In an action to enforce restrictive covenants or arising from a security deposit dispute, the action may be brought in the county in which the subject real property is located." That is narrower than the statute (no "damage to property"). The row cites Rule 503(a) but describes only the statute.
- rule, old: `(13-6-411.5(2)); whether a landlord's own claim for damage to the rental can use that, given those words, is for the courts,`
  new: `(13-6-411.5(2)); the current small claims rule is narrower, allowing the county where "the subject real property is located" only in an action "to enforce restrictive covenants or arising from a security deposit dispute" (C.R.C.P. 503(a)). Whether a landlord's own claim for damage to the rental can use the statute, given its words and the rule's, is for the courts,`

### crt-co-den-dist-not-combined: FIX (Minor)
The quote matches denver-district.html; 13-5-103(1) and 13-6-310(1) match. The orders the rule calls unread are now saved: `courts/denver/joint-cjo-26-01.pdf` and `joint-cjo-26-02.pdf` (scans, OCR in `ocr/`), plus `cjo-19-03.pdf`, `civil-efiling-mandate.pdf` and `denver-local-forms.html`.
- Both joint orders are captioned for all four Denver courts. On the signature page, the Presiding Judge of the Denver County Court (Kerri D. Lombardi) signs with the other three; I viewed the page image.
- Each "applies to all areas of the Lindsey-Flanigan Courthouse, the City and County Building, the Van Cise-Simonet Detention Center, the Minoru Yasui Plaza". They were entered February 1, 2026 and replace JO 19-1 and 19-2.
- JO 26-1 prohibits "Displaying signs or other materials; distributing literature ...; obstructing ...; interrupting judicial proceedings; yelling ...; harassing, intimidating, or threatening court personnel or others".
- JO 26-2: devices are muted in courtrooms, and "no person shall use an electronic or other device to take photographs, make audio or video recordings, make telephone calls, or transmit live audio or video streaming of any proceeding or person".
- CJO 19-03 is about sealed criminal records (24-72-701 et seq.).
- The civil e-filing mandate (Nov. 17, 2009) covers Denver District Court civil cases only (LexisNexis File & Serve; pro se parties file on paper).
- The local forms page lists family-law forms "created for use in Denver District Court only".

Fixes:
- rule, old: `None of the orders listed on the district's page is titled as governing county court civil or eviction cases; two joint orders on conduct and electronic devices in court facilities weren't read.`
  new: `None of the orders listed on the district's page is titled as governing county court civil or eviction cases, but two joint orders entered February 1, 2026 by the Chief Judge and the presiding judges of the Denver County, Probate and Juvenile Courts govern conduct (Joint Order 26-1) and electronic devices (Joint Order 26-2) in all court facilities, the City and County Building included: no signs, leafleting, obstruction, outbursts or harassment; devices muted in courtrooms; no photographs, recordings, phone calls or live streaming of any proceeding or person (crt-co-den-jo-26-02-electronic-devices).`
- notes, old: `(2026-12-02T05:14:58Z; no new coloradojudicial.gov fetches tonight)`. New: `(2026-12-02T05:14:58Z)`.
- notes, old: `Whether the "Joint" orders are joint with Denver County Court, and so reach a landlord at the City and County Building, can't be told from the titles; unread (needs-taylor.md). The page also links "Denver-specific forms" (not read).`
  new: `Joint CJO 26-01 and 26-02 (saved courts/denver/joint-cjo-26-01.pdf, joint-cjo-26-02.pdf; scans, OCR in ocr/, joint-cjo-26-02 p. 3 read from the image) are captioned for all four Denver courts and signed by the Presiding Judge of the Denver County Court with the other three; each "applies to all areas of the Lindsey-Flanigan Courthouse, the City and County Building, the Van Cise-Simonet Detention Center, the Minoru Yasui Plaza", replacing JO 19-1 and 19-2. CJO 19-03 (saved) concerns sealed criminal records under 24-72-701 et seq. The civil e-filing mandate (saved civil-efiling-mandate.pdf, Nov. 17, 2009) is for Denver District Court civil cases only (pro se parties file on paper). The "Denver-specific forms" page (saved denver-local-forms.html) lists family-law forms "created for use in Denver District Court only".`
- Close the needs-taylor.md item on the joint orders.

### crt-co-kc-ao-2016-a-2-transcripts: FIX (Minor)
The policy quotes match. The statute quotes in the notes match 13-6-311 and 13-6-410. The current CJD 05-03 is saved (`rules/cjd/CJD_05-03_amended_eff_2026-11-01.pdf`), and the policy's "V.E" is the 2016 numbering. The current directive says:
- VI.D: each district shall "determine and post ... a policy that outlines the procedures ... for ordering of transcripts or copies of electronic recordings of proceedings (if available)".
- VI.D.2.b: "Copies of audio recorded proceedings shall not be used as the official record for purposes of appeal".
- VI.D.3: "Judicial districts shall not permit parties to listen to recorded proceedings as the recording is not the official record of the proceeding" (ADA requests case by case, VI.D.3.a).

That clashes outright with 13-6-410 in a small claims appeal, and the statute controls.
- notes, old: `The policy rests on CJD 05-03 V.E (not read; not in the saved CJDs)`
  new: `The policy rests on CJD 05-03 V.E (the 2016 numbering). The current CJD 05-03 (amended effective November 1, 2026; saved rules/cjd/CJD_05-03_amended_eff_2026-11-01.pdf) puts the district-policy duty in VI.D and says "Copies of audio recorded proceedings shall not be used as the official record for purposes of appeal" (VI.D.2.b) and "Judicial districts shall not permit parties to listen to recorded proceedings as the recording is not the official record of the proceeding" (VI.D.3; ADA requests case by case, VI.D.3.a)`
- rule, old: `The statutes control.`
  new: `The statutes control, including over CJD 05-03, which says copies of audio recordings may not serve as the official record on appeal and parties may not listen to recordings (VI.D.2.b, VI.D.3): in a small claims appeal, 13-6-410 makes a tape recording satisfy any transcript requirement.`

### crt-co-kc-ao-2021-e-transcripts-sealed: FIX (Minor)
The order's quotes match the amended PDF, including para. 3's last sentence and the "this Order governs" clause. The order's CJD cites (V.D.1.b, V.F.4, V.G.3, VI) follow the June 2021 numbering; in the November 2026 directive these are VI.D.1.b, VI.F.4 and VI.G.3, with the same substance. The current directive says nothing about sealing filed transcripts. Appendix A (applicable to transcripts prepared on or after November 1, 2026) posts the rates.
- notes, old: `The order rests on CJD 05-03 (V.D.1.b, V.F.4, V.G.3, VI; not read).`
  new: `The order rests on CJD 05-03 as revised June 2021 (V.D.1.b, V.F.4, V.G.3, VI). In the current CJD 05-03 (amended effective November 1, 2026; saved rules/cjd/CJD_05-03_amended_eff_2026-11-01.pdf) the same provisions are VI.D.1.b (transcripts "will not be started ... until satisfactory arrangements are made for payment of required costs"), VI.F.4 (extension requests reported to the chief judge) and VI.G.3 (final transcripts submitted to the court, "no additional charge to the parties for this copy"); the directive says nothing about sealing filed transcripts.`
- notes, old: `Fees themselves are not posted.`
  new: `The order posts no fees; CJD 05-03 Appendix A (transcripts prepared on or after November 1, 2026) sets $3.60 a page for an original ordinary transcript, $1.35 a page for a copy to a party that isn't a state agency, and $35 for a replacement copy.`
- rule, old: `For an appeal from county court, budget for the transcript and for copy fees if it is attached to a filing.`
  new: `For an appeal from county court, budget for the transcript and for copy fees if it is attached to a filing (statewide rates from November 1, 2026: $3.60 a page for an original ordinary transcript, $1.35 a page for a party's copy; CJD 05-03 App. A).`

### crt-co-kc-ao-2019-a-district-civil-assignment: FIX (Minor)
The quotes match. The one difference is "regularly- scheduled", a hyphen split at a line break. Paras. 3, 6 and 9, C.R.M. 3(f)(1) and C.R.M. 7 (Lexis, amended January 2, 2026) match the rule. The judges page shows Divisions A-F and Magistrate Hockman for all seven counties.

C.R.M. 6(c)(1) also lists, as needing no consent: C.R.C.P. 120 sale hearings, master hearings under C.R.C.P. 53, C.R.C.P. 16/16.1 matters, protection orders and "(G) Any other function authorized by statute or rule". So "anything else ... only with consent" is wrong as written.
- rule, old: `the magistrate may hold settlement conferences, default hearings, C.R.C.P. 55 judgments, post-judgment proceedings and discovery motions without consent, but anything else (such as a trial) only with consent, and never a jury trial (C.R.M. 6(c))`
  new: `the magistrate may, without consent, hold settlement conferences, default hearings, C.R.C.P. 55 judgments and post-judgment proceedings, C.R.C.P. 120 sale hearings, master hearings, discovery and C.R.C.P. 16 and 16.1 matters, protection order proceedings and any other function a statute or rule authorizes, but anything else (such as a trial) only with consent, and never a jury trial (C.R.M. 6(c))`
- The "Waits on" item (does the magistrate sit in county court or small claims?) is still open, but the rule text doesn't depend on it: the row is about district court and already says to ask the clerk.

### READY rows: notes
- crt-co-den-filing-in-person, crt-co-den-dcc-efile-attorneys: 13-40-113.5(1)(b), (c)(II), (e) read in full. Rule 305.5(d) (Lexis) has e-filed commencements due "no later than seven (7) days before the set return date". The row's cautious "7 business days" (via CJD 11-01) is stricter, so it's fine.
- crt-co-den-civil-fees-state-schedule: 13-16-103(1) supports the waiver sentence ("costs shall be paid to the court before any such judgment is satisfied of record"). § 14-38's $25 fee is in the criminal and municipal jury section, as the notes say.
- crt-co-kc-sc-no-local-information: you could add Rule 502(c): the clerk sets the trial date at filing, and "The first scheduled trial date shall not be less than thirty days from the date of issuance of the notice of claim". This is optional; the row is right without it.
- crt-co-kc-fed-return-date: the page also says "Kit Carson County appearances are in-person, unless you have permission to appear virtually". That clashes with 13-40-113.5(1)(a) for residential evictions, and it is already handled by the VERIFIED row crt-co-kc-in-person-unless-permission.
- crt-co-kc-ao-2020-g-fed-cares-assertion: Arvada Vill. Gardens v. Garate is saved (`opinions/2023CO24-...pdf`), and ¶ 13 reads "although the Moratorium Provision expired, the Notice Provision did not." The order is still listed on chief-judge-orders-p2 (05/29/2020), and no listed order rescinds it.

No row is BLOCKED. Stale "unread" notes found and settled: the Denver joint orders, the Denver local rules, and CJD 05-03 (two Kit Carson rows).
