# Lexis review, 2026-12-02 (b): small claims rule rows and related form rows

Reviewer: a fresh reviewer, reading the rules myself. I didn't trust the rows. I made no CSV edits and no commit.

Sources read:

- Lexis compiled text, `~/court-corpus-build/CO/rules/lexis/` ("reflects all rule changes adopted and effective as of October 12, 2026", read 2026-12-02). I read these in full, including their History lines:
  - C.R.C.P. 503, 504, 506, 507, 508, 509, 510, 511, 515, 517, 518, 519 and 520;
  - C.R.C.P. 304, 307, 312, 312.5, 338, 355, 369 and 398.
- C.R.S. 2026, title 13 (`~/local-corpus-build/CO/_state/statutes/crs2026-title-13.txt`): 13-1-124, 13-1-125, 13-6-104, 13-6-403, 13-6-407 to -417, and article 40 (searched for "reply" and "counterclaim"). Title 38: the part 1 section list.
- Forms in `~/court-corpus-build/CO/forms/` (pdftotext): JDF 98, 100, 102, 107 B, 251, 252A, 252B and 256.

A quote check script compared every quote piece (split at "[...]") with the source, ignoring whitespace only. Every quote is in the current text except two. One is Rule 504(b)(1), which is no longer in the rule. The other is a set of quotes copied from the 2001 redline in ALL CAPITALS: the words match, but the current compiled text is in ordinary case. Two form quotes failed only because of the two-column layout; I read them by eye and they match.

## Counts

- **Matches (8):**
  - co-rule-503-a-small-claims-venue
  - co-rule-511-a-small-claims-no-jury
  - co-form-jdf100-file-in-property-county
  - co-form-jdf100-posting-no-money-judgment
  - co-form-jdf102-jury-fee-nonrefundable
  - co-form-jdf98-server-qualification
  - crt-co-form-jdf251-removal
  - crt-co-form-jdf252-interrogatories

  Most of these need only the notes updated.
- **Minor fix (13):** 520(b), 509(b)(1), 509(b)(3), 509(a), 503(b), 515(a), 510(a), 517(a), 519, 506(a), JDF 100 landlord reply, JDF 107 B, JDF 256.
- **Serious fix (1):** 504(a) (out of date: "by whom served" was replaced in 2006).

Total 22.

For every row the notes' "Waits on the compiled rule (Lexis) before VERIFIED" is now settled. Lexis's History lines show no small claims rule (501-521) changed after 2008 except 509(b)(1) (2020) and 516 (2011, not one of these rows). The worry about Rule Change 2006-04 is answered too: it changed only 504(b) and (c)(3). After the fixes below, I recommend VERIFIED for all 22, except where "still unread" lists something a row relies on.

Suggested source for the rule rows: the Lexis compiled page, recorded in `~/court-corpus-build/CO/rules/lexis/SOURCES.txt` (the URLs are session links, so cite "Lexis, Colorado Court Rules, current through October 12, 2026, read 2026-12-02" and keep the file hash). The caller chooses whether to keep the order PDFs as `source_url`.

---

## statewide-rules.csv

### co-rule-503-a-small-claims-venue: matches

- The quote matches the current 503(a) word for word.
- History: "Entire chapter repealed and readopted February 24, 1994, effective July 1, 1994; entire rule amended and effective September 6, 2001; (a) amended and effective November 13, 2008." That confirms the citation (2008(17)) and `effective_date` 2008-11-13. The rule's adopted text is "arising from a security deposit dispute", which settles the redline question in the notes.
- Statute check: C.R.S. 13-6-411.5(1) and (2) read as the row says.
  - Part 1 of article 12 of title 38 is 38-12-101 to -106, including 102.5; 105 is late fees and 106 is pet deposits and pet rent.
  - The mesh ("the statute controls") and the two "is for the courts" points stay within the text.
- **Notes change only:** replace "No later order on Rule 503 was found ... confirm the compiled text on Lexis before VERIFIED." with: "Lexis compiled text (current through October 12, 2026, read 2026-12-02) matches; History shows (a) last amended November 13, 2008."
- Status: VERIFIED.

### co-rule-520-b-small-claims-attorneys: minor fix

- **Quote:** old `RULE 509 (B)(2)` → new `rule 509 (b)(2)`. The current 520(a) reads: "Except as authorized by Section 13-6-407, C.R.S., rule 509 (b)(2) and this rule, no attorney shall appear on behalf of any party in the small claims court."
- 520(b) and (e) match. History: "(b) and (e) amended and effective and (f) deleted and effective January 11, 2007", which matches the citation.
- **Rule text:** the summary of the attorney exception is wider than the text. 509(b)(2) and 13-6-407(2)(a)(II) list only partnerships, unions, for-profit corporations and associations. They don't list "any other kind of organization or entity" (an LLC), although 509(b)(1) does list it for non-attorney representation.
  - Old: "Those allow an attorney appearing pro se, or as the party entity's own full-time officer or employee, active general partner or active member (13-6-407(2)(a)(II); Rule 509(b)(2)), and an attorney the court appoints for a defendant in military service (13-6-407(3))."
  - New: "Those allow an attorney appearing pro se, or for a party that is a partnership (as its authorized full-time employee or active general partner), a union (its authorized active member or full-time employee), a for-profit corporation (its full-time officer or full-time employee) or an association (its full-time employee or active member) (13-6-407(2)(a)(II); Rule 509(b)(2)); neither list names any other kind of entity, such as an LLC. They also allow an attorney the court appoints for a defendant in military service (13-6-407(3); Rule 509(b)(4))."
  - Supporting text, 509(b)(2): "No attorney, except pro se or as an authorized full-time employee or active general partner of a partnership, an authorized active member or full-time employee of a union, a full-time officer or full-time employee of a for-profit corporation, or a full-time employee or active member of an association, which partnership, union, corporation, or association is a party, shall appear ... except as permitted by rule 520 (b)."
- **Notes:** add the Lexis annotation as a lead for case law. "Semental v. Denver County Court, 978 P.2d 668 (Colo. 1999): when the court continues the appearance date, a defendant's motion to transfer filed at least seven days before the continued date is timely." Before any row relies on it, read the opinion itself; this review read only the annotation. Replace "Waits on the compiled rule (Lexis) before VERIFIED." with "Lexis compiled text matches (read 2026-12-02)."

### co-rule-509-b1-small-claims-entity-rep: minor fix

- The quote matches the current 509(b)(1) exactly. History: "(b)(1) amended and adopted, effective March 5, 2020", which matches.
- **Rule text** drops the nonprofit qualifier, which applies inside the same "other kind" clause.
  - Old: "... and any other kind of organization or entity (which on its terms covers an LLC) appears through one of its active members or full-time employees."
  - New: "... and any other kind of organization or entity (which on its terms covers an LLC) appears through one of its active members or full-time employees, or, for a nonprofit corporation, a duly elected nonattorney officer or an employee. (A partnership appears through an active general partner or authorized full-time employee, a union through an authorized active member or full-time employee, and an association through an active member or full-time employee.)"
- The rule's own text says this: "any other kind of organization or entity shall be represented by one of its active members or full-time employees or, in the case of a nonprofit corporation, a duly elected nonattorney officer or an employee."
- Notes: settle the Lexis wait as above. Optionally add that 13-6-407(2)(a)(I) is word-for-word the same text (2017 amendment, SB 17-227).

### co-rule-509-b3-small-claims-property-manager: minor fix

- **Quote case:** the current text is in ordinary case. New quote: "(3) Property Managers. In actions arising from a landlord-tenant relationship, a property manager who has received security deposits, rents, or both, or who has signed a lease agreement on behalf of the owner of the real property that is the subject of the small claims action, shall be permitted to represent the owner of the property in such action."
- The words are unchanged since 2001. History shows no later change to (b)(3).
- Rule text and mesh: correct against 13-6-407(2)(a)(I) and (2)(b) as read. No change.
- Notes: replace the redline, "no later order" and Lexis-wait sentences with "Lexis compiled text matches (read 2026-12-02); History shows (b)(3) unchanged since September 6, 2001."

### co-rule-509-a-small-claims-real-party: minor fix

- **Quote case.** New: "(a) Parties. Any natural person, corporation, partnership, association, or other organization may commence or defend an action in the small claims court, but no assignee or other person not a real party to the transaction which is the subject of the action may commence an action therein, except as a court-appointed personal representative, conservator, or guardian of the real party in interest."
- **Rule text, last sentence:** the row says more than the statute does.
  - Old: "Assigning the judgment, or hiring counsel to pursue it, after a small claims judgment is entered is not limited (13-6-407(5))."
  - New: "Section 13-6-407 doesn't limit a party's right to assign, or to hire counsel to pursue its rights and remedies, after a small claims judgment is entered (13-6-407(5))."
  - Supporting text, 13-6-407(5): "Nothing contained in this section is intended to limit or otherwise interfere with a party's right to assign, or to employ counsel to pursue that party's rights and remedies subsequent to the entry of judgment by a small claims court."
- Notes: settle the Lexis wait.

### co-rule-503-b-small-claims-consent-venue: minor fix

- **Quote case.** New: "(b) Consent to venue. If a defendant appears and defends a small claims action on the merits at trial, the defendant agrees to the place of trial."
- History: (b) is unchanged since 2001.
- **Rule text:** the parenthetical goes beyond the rule. Neither the rule nor 13-6-411.5(3) says how or when to raise an objection.
  - Old: "A small claims defendant who appears and defends on the merits at trial agrees to the place of trial (so a venue objection must be raised, not waived by defending)."
  - New: "A small claims defendant who appears and defends on the merits at trial agrees to the place of trial, and is deemed to have waived any objection to it (C.R.S. 13-6-411.5(3)). A defendant who does not appear has not agreed: before a default judgment the court must be satisfied that venue is proper (Rule 515(a))."
  - Add `C.R.S. 13-6-411.5(3)` to the citation.
- Notes: settle the Lexis wait.

### co-rule-515-a-small-claims-default-venue: minor fix

- The quote matches exactly. History: entire rule amended September 6, 2001, with nothing later. That matches.
- **Rule text** drops the proof-of-service condition and part of the amount limit.
  - Old: "In small claims, if the defendant does not respond or appear and was properly served at least 15 days before trial, the court may enter judgment up to the amount claimed plus interest and costs, but first must be satisfied that venue is proper under Rule 503, and may require evidence supporting the claim."
  - New: "In small claims, if the defendant has filed no response or fails to appear, and the plaintiff proves by appropriate return that proper service was made at least 15 days before the trial date, the court may enter judgment for the amount due as stated in the complaint, but never more than the amount requested in the claim, plus interest, costs and other items provided by statute or agreement. Before entering that judgment the court must be satisfied that venue is proper under Rule 503, and it may require the plaintiff to present sufficient evidence to support the claim."
  - Supporting text, 515(a): "if the defendant has filed no response or fails to appear and if the plaintiff proves by appropriate return that proper service was made upon the defendant as provided herein at least fifteen days prior to the trial date, the court may enter judgment for the plaintiff for the amount due, as stated in the complaint, but in no event more than the amount requested in the plaintiff's claim, plus interest, costs, and other items provided by statute or agreement."
- Notes: settle the Lexis wait. The lesson 6 sentence is correct as written.

### co-rule-504-a-small-claims-service-15-days: SERIOUS fix (out of date)

- The row quotes and states 2001's 504(b)(1): service by "the sheriff ... or by any other person over the age of eighteen years, not a party and not a member of the family of a party". That text is no longer in the rule. History: "(b) and (c)(3) amended and effective March 23, 2006."
- Current 504(b): "Personal service of the notice, claim and summons to appear for trial shall be in accordance with C.R.C.P. 304 (c), (d) and (e), with proof of service filed in accordance with C.R.C.P. 304 (g), and refusal of service dealt with as described in C.R.C.P. 304 (j)."
- C.R.C.P. 304(c): "Process may be served within the United States or its Territories by any person whose age is eighteen years or older, not a party to the action." So the "not a member of the family of a party" bar is gone, and so is the mention of the sheriff.
- The certified mail parts, (c)(1) and (c)(2), still match. The numbering is 504(c)(1)-(2), as the notes guessed.
- **Rule text**
  - Old: "In small claims the Notice, Claim and Summons to Appear for Trial must be served at least 15 days before the trial date. It may be served personally by the sheriff of the county where service is made or the sheriff's deputy, or by any other person over 18 who is not a party and not a member of a party's family. Or the clerk sends it by certified mail, return receipt requested to be signed by the addressee only, within 3 days after the action is filed. Mailed notice is sufficient even if refused, and service is complete on the date of delivery or refusal."
  - New: "In small claims the notice, claim and summons to appear for trial must be served at least 15 days before the trial date. Personal service follows C.R.C.P. 304(c), (d) and (e): any person 18 or older who is not a party may serve it, anywhere in the United States or its territories (304(c)). Proof of service is filed under 304(g), and a refusal is handled under 304(j). Or the clerk sends it by certified mail, return receipt requested to be signed by the addressee only, within 3 days after the action is filed, to the address the plaintiff gives. Mailed notice is sufficient even if refused, and service is complete on the date of delivery or refusal. If the notice comes back for any reason other than refusal, or someone other than the addressee signs the receipt, the clerk tells the plaintiff and may issue more notices at the plaintiff's request. The plaintiff pays the certified mailing fees and expenses, which are costs of the action."
- **Quote**
  - Old: as in the row (the capitals passage ending "(1) BY WHOM SERVED ... NOT A MEMBER OF THE FAMILY OF A PARTY TO THE ACTION. [...]").
  - New: "(a) Time for Serving the Notice, Claim and Summons to Appear for Trial. A copy of the notice, claim and summons to appear for trial shall be served at least fifteen days prior to the trial date. (b) Personal Service of the Notice, Claim and Summons to Appear for Trial. Personal service of the notice, claim and summons to appear for trial shall be in accordance with C.R.C.P. 304 (c), (d) and (e), with proof of service filed in accordance with C.R.C.P. 304 (g), and refusal of service dealt with as described in C.R.C.P. 304 (j). [...] (1) Within three days after the action is filed, the clerk shall send a signed and sealed notice, pursuant to Forms appended to these rules, to the defendant(s), by certified mail, return receipt requested to be signed by addressee only, at the address supplied or designated by the plaintiff. [...] (2) When Service is Complete. Notice shall be sufficient even if refused by the defendant and returned. Service shall be complete upon the date of delivery or refusal. (3) Notification by Clerk and Fees and Expenses for Service. If the notice is returned for any reason other than refusal to accept it, or if the receipt is signed by any person other than the addressee, the clerk shall so notify the plaintiff. The clerk may then issue additional notices, at the request of the plaintiff. All fees and expenses for the certified mailing by the clerk shall be paid by the plaintiff and treated as costs of the action."
- **Citation:** old "C.R.C.P. 504(a), (b)(1), (c)(1)-(2) (Rule Change 2001(16))". New: "C.R.C.P. 504(a), (c)(1)-(2) (Rule Change 2001(16)); 504(b), (c)(3) (Rule Change 2006(04)); C.R.C.P. 304(c), (g), (j)".
- `effective_date`: 2001-09-06 → 2006-03-23.
- **Notes:** replace "Read Rule Change 2006-04 (and its correction) before relying on any part of Rule 504" and the redline, page-image and Lexis-wait sentences with: "Lexis compiled text (read 2026-12-02): (b) and (c)(3) were rewritten by the March 23, 2006 order; personal service now follows C.R.C.P. 304(c)-(e), (g), (j). The 2001 'by whom served' text (sheriff; not a family member of a party) is gone. The (b)(2)(H) correction of December 5, 2001 was to the replaced 2001 text." Keep the certified mail and statutes-layer sentences.
- Related: 304(d)(1) allows leaving the papers at the usual place of abode with a family member 18 or older, or at the usual workplace with a listed person. JDF 98 tracks this (row co-form-jdf98-server-qualification).

### co-rule-511-a-small-claims-no-jury: matches

- The quote matches exactly. History: entire rule amended 2001, nothing later.
- C.R.S. 13-6-414 says the same.
- Notes: settle the Lexis wait. Status: VERIFIED.

### co-rule-510-a-small-claims-no-discovery: minor fix

- **Quote case:** the current text is lowercase, and (b) no longer has a "Subpoenas." heading. New: "Depositions, discovery, disclosure statements, and pre-trial conferences shall not be permitted in small claims court proceedings. [...] Subpoenas for the attendance of witnesses or the production of evidence at trial shall be issued and served pursuant to C.R.C.P. 345."
- Rule text: correct.
- Notes: replace the redline and page-image sentences with "Lexis compiled text matches (read 2026-12-02); (a) and (b) carry no headings."

### co-rule-517-a-small-claims-no-auto-stay: minor fix

- **Quote case:** old "... Colorado Rules of Civil Procedure APPLICABLE IN COUNTY COURT." → new "... Colorado Rules of Civil Procedure applicable in county court."
- Everything else matches. The rule text is correct.
- Optional: the row could add 517(b), a discretionary stay pending a 515(d) motion or an appeal.
- Notes: settle the Lexis wait.

### co-rule-519-small-claims-appeal: minor fix (citation and date)

- The quote matches exactly. The rule text is correct.
- History: only "Entire chapter repealed and readopted February 24, 1994, effective July 1, 1994." Rule 519 was **not** amended in 2001.
- Citation: old "C.R.C.P. 519 (Rule Change 2001(16))" → new "C.R.C.P. 519 (readopted February 24, 1994, effective July 1, 1994; not amended since)".
- `effective_date`: 2001-09-06 → 1994-07-01.
- Notes: replace "Text from the 2001 small claims adoption order ..." with "The 2001 order left this text unchanged; Lexis compiled text matches (read 2026-12-02)."
- Optional: C.R.C.P. 411(d) was amended effective December 1, 2025 (Rule Change 2025(22)); I didn't read 411 for this row.

### co-rule-506-a-small-claims-forms-required: minor fix

- **Quote case:** old "FormS appended to these rules" and "FormS APPENDED TO THESE RULES" → new "Forms appended to these rules" in both places. The rest matches.
- The rule text is correct, and 506(b) names no form.
- Notes: settle the Lexis wait.
- **Still unread:** the current Appendix to Chapter 26 (the forms list). No Chapter 26 appendix file is in the Lexis folder (only crcp-appx-25.txt). So "the appended claim form is JDF 250" still rests on the 2008(17) order.

### co-form-jdf100-file-in-property-county: matches

- The quote matches JDF 100 (two-column layout read by eye).
- C.R.C.P. 398(a), now read: "All actions affecting real property shall be tried in the county in which the subject of the action, or a substantial part thereof, is situated." That is consistent with the guide.
- Notes: old "C.R.C.P. 398 (Lexis)" → new "C.R.C.P. 398(a) (Lexis, read 2026-12-02): actions affecting real property are tried in the county where the property is."
- Status: VERIFIED.

### co-form-jdf100-posting-no-money-judgment: matches

- The quote matches JDF 100.
- **Notes**, now that Rule 398 is read: old "or county court venue rules (Rule 398, Lexis)" → new "or county court venue rules (C.R.C.P. 398(c), read 2026-12-02)".
  - Rule 398(c)(1): a case is tried where any defendant resides at the commencement of the action, "or if the defendant is a nonresident of this state, the same may be tried in any county in which the defendant may be found in this state, or in the county designated in the complaint".
  - Rule 398(c)(2): an action upon contract may also be tried where the contract was to be performed.
  - Rule 398(c)(3): consumer contracts. Whether a residential lease is a "consumer contract" there (the definition speaks of goods, services and debt) is for the courts.
  - So a county court money case against a tenant who has left Colorado can be filed in the county the complaint designates. That differs from small claims, where Rule 503 has no such option.
- Status: VERIFIED.

### co-form-jdf100-landlord-reply-default: minor fix (form and rule differ)

- The quote matches JDF 100.
- The notes say the reply deadline is in the county court rules. It isn't.
  - C.R.C.P. 307(a): "There shall be a complaint and an answer which may or may not include a counterclaim. No other pleadings shall be allowed except by order of court."
  - Rules 312 and 312.5 set an answer deadline but no reply. The FED article (13-40) has no reply provision; I searched it for "reply" and "counterclaim".
  - Default in county court, Rule 355(a), runs against a defendant who "has filed no answer or fails to appear". Its (c) covers failure to appear at trial.
- **Rule text**
  - Old: "JDF 100 lists a landlord's failure to file a Reply (JDF 74) to a tenant's counterclaims as a default, along with a tenant who files no answer and a party who misses the hearing; the motion is JDF 107 A and the order JDF 107 B."
  - New: add "The county court rules allow only a complaint and an answer (which may include a counterclaim); no other pleading is allowed except by order of court (C.R.C.P. 307(a)), and no rule read sets a reply deadline or a default for not replying; the rule controls. The cautious course is to file the reply JDF 100 describes whenever a tenant's answer has counterclaims."
  - Add `C.R.C.P. 307(a), 355` to the citation.
- Notes: replace "the reply deadline is in the county court rules (Lexis) or statute" with the finding above.

### co-form-jdf102-jury-fee-nonrefundable: matches

- The quote matches.
- C.R.C.P. 338(a), now read: "The jury fee is not refundable; however, a demanding party may waive that party's demand for trial by jury pursuant to section (e) of this rule." A jury is available only "in actions wherein a trial by jury is provided by constitution or by statute". That is consistent with the form.
- Notes: old "C.R.C.P. 338 (Lexis)" → new "C.R.C.P. 338(a) (read 2026-12-02) agrees: the fee is not refundable, and a jury is available only where the constitution or a statute provides one."
- Status: VERIFIED.

### co-form-jdf98-server-qualification: matches

- The quote matches.
- C.R.C.P. 304(c): "any person whose age is eighteen years or older, not a party to the action". That agrees with the form.
- 304(g)(1): proof is a statement certified by the sheriff, or a sworn or unsworn declaration by anyone else. The form's signature block is an unsworn declaration under penalty of perjury.
- Notes: old "C.R.C.P. 304 (Lexis for (c)-(j))" → new "C.R.C.P. 304(c), (d), (g), (j) read on Lexis 2026-12-02; consistent."
- Status: VERIFIED.

## forms.csv

### crt-co-form-jdf107b-interrogatories: minor fix (form and rule differ)

- The quote matches JDF 107 B.
- C.R.C.P. 369 (county court), now read, differs from the form:
  - 369(d): the debtor "shall answer the said interrogatories and mail or file them with the court within 14 days after receipt thereof by the judgment debtor". The form says "File ... within 14 days after the interrogatories were served."
  - 369(g): "The pattern interrogatories set forth in Appendix to Chapter 25, Form Numbers 7 and 7A are approved, and as part of the judgment order, may be mailed by the clerk or served by the judgment creditor in accordance with rule 304 without any further order of court."
  - 369(f): anyone who disobeys an order made under the rule "shall be punished by the court for contempt".
- **Rule text:** add "C.R.C.P. 369 (county court) has the debtor mail or file the answers within 14 days after receiving them (369(d)); the pattern interrogatories (Forms 7 and 7A) are approved and, as part of the judgment order, may be mailed by the clerk or served by the creditor under Rule 304 without a further order (369(g)). Where the form and the rule differ, the rule controls." Add `C.R.C.P. 369(d), (f), (g)` to the citation.
- Notes: replace "C.R.C.P. 69/369 (interrogatories) were not read" with "C.R.C.P. 369 read on Lexis 2026-12-02; C.R.C.P. 69 (district court) not read."

### crt-co-form-jdf251-removal: matches

- The quotes match JDF 251; the blanks split the first piece.
- Current Rule 508(c)(2) matches the row: "file the counterclaim together with the answer ... at least seven days before the first scheduled trial date and request in the answer that the action be removed ... the defendant shall tender the filing fee for a complaint in the court to which the case has been removed". It names no form.
- 508(d) has defendants "advised of those provisions [13-6-408] on Forms appended to these rules".
- History: 508 is unchanged since 2001.
- Notes: replace "Confirm the current form and Rule 508 on Lexis" with "Rule 508 confirmed on Lexis 2026-12-02 (unchanged since 2001; names no form for the removal request)."
- Still unread: the Chapter 26 appendix, so whether JDF 251 is an appended form today isn't settled.

### crt-co-form-jdf252-interrogatories: matches

- The quotes match JDF 252A and 252B.
- Current Rule 518 matches what the notes say:
  - 518(a) is "pursuant to forms appended to these rules" for a debtor present at judgment;
  - 518(b)(1) makes enforcement the same as a county court civil action;
  - 518(b)(2) is the order to appear and answer.
- History: "(a) amended June 7, 1994 ...; entire rule amended and effective September 6, 2001". Nothing later.
- Optional: note that 252B's own text says "within 14 days after receipt", which 369(d) also uses, while 252A says "after service".
- Notes: settle the Lexis wait for 517 and 518. Still unread: the Chapter 26 appendix.

### crt-co-form-jdf256-attorney-notice: minor fix

- The quotes match JDF 256.
- **Rule text, last sentence**, drops the exceptions in 520(a), 509(b)(2) and 13-6-407.
  - Old: "Filed late, the court strikes it and neither side may have a lawyer at trial."
  - New: "Filed late, the court strikes it, and no attorney may appear for either party (Rule 520(b)), except as section 13-6-407 and Rule 509(b)(2) allow: an attorney appearing pro se or as a listed entity's own officer, member, partner or employee, and an attorney the court appoints for a defendant in military service."
- **Fee (the form and the rule differ):** add "The form has the fee paid when the notice is filed; Rule 507 has each defendant pay the docket fee 'at the time of filing the response or appearing, whichever occurs first'; the rule controls."
- Notes: Rule 520(b) is confirmed on Lexis, and it still says "pursuant to forms appended to these rules". Still unread: the Chapter 26 appendix.

---

## Still unread

- The Appendix to Chapter 26 (the small claims forms). It isn't in the Lexis folder. Rows 506(a), JDF 251, JDF 252 and JDF 256 say forms are "appended", and that still rests on the 2001 and 2008 orders.
- C.R.C.P. 69 (district court interrogatories), for JDF 107 B.
- C.R.C.P. 411 (amended December 1, 2025), not read for row 519.
- The Semental opinion itself; only Lexis's annotation was read.
- C.R.S. 13-1-127 (an LLC's representation in county court), not reread here.
- The statute of limitations, Florida law and enforcing a Colorado judgment in Florida: none of these were read.

---

## Rules 503 and 515 and a landlord's case against tenants who left Colorado (lesson 6)

The facts, from CLAUDE.md lesson 6:

- The landlord filed in Weld County small claims for unpaid rent and damage to the Colorado rental.
- The former tenants had moved to Florida before the claim was filed, and they didn't appear.
- The magistrate ended the claim. She said a security deposit dispute is an exception, but amounts beyond the deposit are not.

**What the rules mean**

1. **The general rule.** Rule 503(a) and C.R.S. 13-6-411.5(1): every small claims action "shall be brought" in a county where, *at the time of filing*, any defendant resides, is regularly employed, has an office for the transaction of business, or is a student at an institution of higher education. Tenants who lived and worked in Florida at filing have no such Colorado county. So under the general rule there was no proper small claims venue anywhere in Colorado, not only in Weld. The rental's location doesn't count under the general rule.

2. **The property-county exception.** The rule (2008 text) allows the property's county only "in an action to enforce restrictive covenants or arising from a security deposit dispute". The statute is wider: it covers actions "arising under part 1 of article 12 of title 38 ... including ... claims for the recovery of a security deposit or for damage to property arising from a landlord-tenant relationship". Even so, it allows the county where "the defendant's property that is the subject of the action is situated". The statute controls.
   - **Rent:** a claim for rent doesn't arise under part 1, which covers deposits, late fees and pet deposits and pet rent. So the rent claim had no Weld venue under either text.
   - **Damage to the rental:** a landlord's damage claim is named in the statute's list. But the "defendant's property" wording, and whether damage beyond the deposit "arises under part 1", are for the courts.
   - The magistrate's line (the deposit dispute qualifies, amounts beyond it don't) is a reading the rule's narrower text supports. A different reading of the statute is arguable but unsettled.

3. **Default (Rule 515(a)).** Because the tenants didn't appear, they never agreed to the venue. Rule 503(b) and 13-6-411.5(3) treat venue as agreed only when a defendant "appears and defends ... on the merits at trial". Before any default judgment, Rule 515(a) says "the court **shall** be satisfied that venue of the action is proper pursuant to C.R.C.P. 503".

**Did the magistrate have to raise venue herself?** Yes. On a default, the rule doesn't let her wait for an objection: she could not enter judgment unless she was satisfied venue was proper under Rule 503. With both defendants living and working in Florida at filing, she couldn't be satisfied for the rent, and the damage claim is at best unsettled. The rules I read don't say whether the result is a dismissal with or without prejudice, or whether there is any transfer. Check the order's wording. A venue ruling isn't a ruling on the merits of the debt.

**The landlord's options under the texts read**

- **A Colorado county court civil case (not small claims), in Weld.**
  - The limit is $25,000 (C.R.S. 13-6-104(1)).
  - Venue: C.R.C.P. 398(c)(1) lets a case against a nonresident defendant be tried "in the county designated in the complaint". 398(c)(2) lets an action on a contract be tried where it was to be performed. If the lease is a "consumer contract" under 398(c)(3) (for the courts), venue includes the county where any defendant signed the contract, and for a nonresident the county designated in the complaint.
  - On default, Rule 355(a) also has the court check venue, but under 398(c), which this filing meets.
  - Personal jurisdiction: C.R.S. 13-1-124(1)(a) and (c) reach a nonresident for a cause of action arising from business transacted in Colorado, or from the "ownership, use, or possession of any real property situated in this state".
  - Service: 13-1-125(1) allows personal service outside Colorado "with the same force and effect" as service in the state, and C.R.C.P. 304(c) lets any adult non-party serve anywhere in the United States.
  - Trade-offs: higher fees, attorneys may appear, and an LLC landlord's representation follows 13-1-127 (statutes layer, not reread here).
- **Small claims in Colorado** works only if a defendant, at filing, still works, studies or has a business office in some Colorado county, and then it must be that county.
- **A deposit-only small claims case in Weld** falls within the rule's exception. The rules read don't address splitting one landlord-tenant claim between courts; that is for the courts.
- **Suing where the tenants live (Florida).** Florida law wasn't read.
- **Collections.** Rule 509(a) and 13-6-407(1) bar an assignee from bringing the claim in small claims. Assignment after judgment isn't limited by 13-6-407 (13-6-407(5)). A debt collector suing in county court must also follow the FDCPA venue rule (398(c)(3)(D)).
- **Not read:** the statute of limitations for the rent and damage claims, and how a Colorado judgment is enforced in Florida. Both matter before choosing.
