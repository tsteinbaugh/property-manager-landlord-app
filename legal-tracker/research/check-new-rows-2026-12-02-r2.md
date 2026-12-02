# Independent check, round 2: ten new Legal Tracker rows (2026-12-02)

Rows checked:
- `statewide-rules.csv`: `co-rule-398-c-county-civil-venue`, `co-rule-398-d-venue-objection-timing`, `co-rule-411-a-notice-of-appeal-bond`, `co-rule-306-a-time-computation` (round 2; round 1 was check-statewide-new-2026-12-02-r1.md)
- `court-kit-carson.csv`: `crt-co-kc-sheriff-service-fees`, `crt-co-kc-sheriff-writ-fee` (round 2; round 1 was check-kit-carson-sheriff-2026-12-02-r1.md)
- `court-denver.csv`: `crt-co-den-lr-8-magistrates`, `crt-co-den-lr-7-set-aside-same-judge`, `crt-co-den-lr-6-advisement-60-days`, `crt-co-den-jo-26-02-electronic-devices` (first check)

Sources read (local only):
- `~/court-corpus-build/CO/rules/lexis/`: crcp-398, 411, 359, 306, 304, 355, 360; small-claims-503, 504, 511, 515; magistrates-3, 5, 8, 9; denver-county-local-preface, 1 through 8, and 15.
- `~/court-corpus-build/CO/courts/kit-carson/sheriff/`: both PNGs, read as images.
- `~/court-corpus-build/CO/courts/denver/ocr/joint-cjo-26-02.txt`, plus page 3 of the PDF rendered and read for the signatures and date.
- `~/local-corpus-build/CO/_state/statutes/` (2026 C.R.S.): 13-1-124, 13-1-125, 13-6-104, 13-6-201, 13-6-307, 13-6-311, 13-6-405(4), 13-6-501, 13-40-117, 13-40-118, 24-11-110, 30-1-104, 30-1-105.5, 30-1-106.

## Quotes

Every quote matches its source word for word. I checked them by script, comparing each `[...]`/`||` segment after normalizing whitespace and curly quotes. The only layout difference is "(3)(A)", which sits on two lines in crcp-398.txt.

I read the Kit Carson quotes by eye against both images, and they match, including "Non-Est Return (unable to serve): $20.00 + Mileage (30-104 b.5 & d.5 C.R.S.)" and the ATTN line.

The SHA-256 values in the notes match for the PDF and for denver-county-local-6, 7, 8 and the preface. Page 3 of JO 26-2 shows "Entered this 1st day of February 2026". It is signed by Baumann, Lombardi, Leith and McCarthy, as the notes say. The OCR drops Lombardi's name.

## Findings

### 1. crt-co-kc-sheriff-service-fees, crt-co-kc-sheriff-writ-fee: the sheet doesn't say what "Evictions" covers (serious)

**What's wrong:** The service row says flatly that if the sheriff "serves the eviction summons", the sheet lists $35 plus mileage plus $2. The writ row treats the sheet's "Evictions $100.00 + Mileage" as the fee for executing a writ of restitution.

The sheet has only two relevant lines: "Summons/Complaint" and "Evictions". It never says whether "Evictions" means serving the eviction (FED) summons and complaint, executing the writ, or both. Statute supports the rows' reading. Serving a civil summons is capped at $35 (30-1-104(1)(a.5)), so $100 for an eviction summons would exceed the cap, while $100 fits under the $200 writ cap in (gg). Still, the sheet itself doesn't say so, and a landlord may be quoted $100 to serve the eviction summons.

**Source text:** "Summons/Complaint $35.00 + Mileage + $2.00 Notary ... Evictions $100.00 + Mileage". Nothing on the sheet defines "Evictions".

**Proposed fix:**
- Service row: open with "The Kit Carson County Sheriff's fee sheet (effective March 1, 2024) lists $35 plus mileage plus a $2 notary fee for a summons and complaint ...". Then add: "It lists 'Evictions' at $100 plus mileage without saying whether that is for serving the eviction summons or carrying out the writ; ask the Sheriff's Office (719-346-8934). By statute, serving a civil summons, an eviction summons included, is capped at actual expenses up to $35 for each party served (30-1-104(1)(a.5))."
- Writ row: say "lists 'Evictions' at $100 plus mileage, which the sheet doesn't tie to the writ or to the summons". Keep the (gg) cap. Change "The listed $100 is within the cap" to "If the $100 is for the writ, it is within the (gg) cap".

### 2. crt-co-kc-sheriff-service-fees, crt-co-kc-sheriff-writ-fee: the quote has only the sheet, not the statute that controls (minor)

**What's wrong:** Both rows say the statute controls where the sheet differs. Examples are the 1st-to-4th-attempt mileage against (h.5)(II)'s "regardless of the number of attempts", the $2 notary on top of the fixed $10, and the flat $100 against "actual expenses". But `quote` holds only the sheriff's sheet. The statutory text appears only in `notes`. The check standard asks the row to quote both layers.

**Source text:**
- 30-1-104(1)(h.5)(II): "The applicable single mileage fee for a zone or zip code shall be charged for all papers served in the zone or zip code regardless of the number of attempts or actual mileage traveled by a sheriff within the zone or zip code during a sheriff's operational period."
- 30-1-105.5(2): "the sheriff shall charge the single zone- or zip code-based mileage fee for the first process and an additional ten dollars for each subsequent process served."
- 30-1-106(1): "nor shall he or she charge, demand, or receive any greater sum or compensation or allowance."
- 30-1-104(1)(gg): quoted in the writ row's notes.

**Proposed fix:**
- Service row: append to `quote` "|| C.R.S. 30-1-104(1)(a.5): '...actual expenses, but not more than thirty-five dollars'", then the (h.5)(II) sentence above, 30-1-105.5(2) and 30-1-106(1).
- Writ row: append the (gg) text to `quote`.

### 3. crt-co-kc-sheriff-service-fees: the correction sentence is duplicated in notes (minor)

**What's wrong:** The notes end with the same "CORRECTED 2026-12-02 by Claude Code: the small claims family-member bar ..." sentence twice.

**Proposed fix:** Delete the second copy. This is housekeeping only; `rule` is unaffected.

### 4. co-rule-398-c-county-civil-venue: the quote lacks 398(a) and (c)(3)(D), which `rule` states (minor)

**What's wrong:** `rule` states 398(a), that an action affecting real property is tried in the property's county. It also states 398(c)(3)(D), the debt-collector rule under the FDCPA. Neither is in `quote`. The `[...]` after (c)(3)(C) skips (D) and (4). Both statements are accurate to the source.

**Source text:**
- 398(a): "All actions affecting real property shall be tried in the county in which the subject of the action, or a substantial part thereof, is situated."
- 398(c)(3)(D): "Any debt collector covered by the provisions of the Federal 'Fair Debt Collection Practices Act' shall comply with the provisions of said Act set forth in 15 U.S.C. 1692 (i) concerning legal actions by debt collectors, notwithstanding any provision of this Rule."

**Proposed fix:** Add (a) at the head of `quote`. Insert (D) after (C), before the `[...]` that leads to (5).

Two smaller wording points in the same row:
- `rule` says "tried only where the lease was signed". The source says "signed or entered into by any defendant". Suggested wording: "where any tenant signed the lease".
- "(the whole lease, not the monthly rent)" is a fair reading of "the total amount initially payable under the lease" and can stay.

### 5. co-rule-398-d-venue-objection-timing: the court's own-motion dismissal loses its trigger, and two quoted provisions are missing (minor)

**What's wrong:** The last sentence of `rule` reads "In a consumer-contract case the court may dismiss on its own for improper venue". In the source, dismissal turns on the plaintiff's failure to state venue facts, or on the stated facts showing venue is improper. It is available on the court's own motion or on any party's motion.

`rule` also states 355(a) and 398(c)(3)(C), but `quote` has neither. The notes point to them in other rows.

**Source text:**
- 398(c)(3)(C): "if the plaintiff fails to state facts in the complaint or by affidavit showing that the action has been commenced in the proper county as described in this Rule, or if it appears from the stated facts the venue is improper, the court may, upon its own motion or upon motion of any party, dismiss any such action without prejudice; however, if appropriate facts appear in the record, the court shall transfer the action to an appropriate county."
- 355(a): "However, before judgment is entered, the court shall be satisfied that the venue of the action is proper Under Rule 398 (c)."

**Proposed fix:** Replace the sentence with: "In a consumer-contract case, if the complaint or an affidavit doesn't state facts showing the county is proper, or the facts stated show it isn't, the court may dismiss without prejudice, on its own or on a party's motion, but must transfer the case if the record shows the proper county." Then add both passages to `quote`.

### 6. co-rule-411-a-notice-of-appeal-bond: 359(a) is relied on but not quoted (minor)

**What's wrong:** `rule` says "a motion for new trial isn't required to appeal (Rule 359; ...)". `quote` has only 359(b). The 13-40-118 summary is accurate. Its "for example" covers the further duty to keep depositing rent as it falls due during the appeal, so nothing is narrowed.

**Source text:** 359(a): "Motion for new trial shall not be a condition of appeal from the county to district court."

**Proposed fix:** Add 359(a) to `quote`. Optionally, add the clause "and keeps depositing the rent as it comes due during the appeal" to the 13-40-118 example.

### 7. crt-co-den-lr-8-magistrates: "without consent" for contempt and bench warrants sits beside the statute's waiver requirement (minor)

**What's wrong:** `rule` says "A magistrate may hold contempt proceedings and issue bench warrants without consent (C.R.M. 5(b)-(c))". 13-6-501(5) says that before a county court magistrate "may hear any matter", all parties must have waived. Its only exceptions are traffic infraction and civil infraction matters. The statute is the higher layer, and the row says it controls. Even so, stating C.R.M. 5(b)'s "without consent" flatly reads as an exception the statute doesn't contain.

Two other points:
- C.R.M. 5(c) doesn't itself say "without consent".
- In practice the point is narrow, because contempt in a civil case would arise in a case already referred to the magistrate on waiver.

**Source text:**
- 13-6-501(5): "Except in class A and class B traffic infraction matters and civil infraction matters, before a county court magistrate may hear any matter, all parties shall have waived, on the record, their right to proceed before a county judge."
- C.R.M. 5(b): "... in any civil or criminal matter, without consent."
- C.R.M. 5(c): "A magistrate shall have the power to issue bench warrants for the arrest of non-appearing persons ..."

**Proposed fix:** Replace the sentence with: "The Supreme Court's magistrate rules let a magistrate hold contempt proceedings without consent and issue bench warrants (C.R.M. 5(b)-(c)); the statute requires every party's waiver before a county court magistrate hears any civil matter (13-6-501(5)), so whether a magistrate may act on contempt in a county court case no one has waived is for the courts."

Denver is a Class A county (13-6-201(2)(a)), so 13-6-501 does reach the Denver County Court. That much is confirmed.

### 8. crt-co-den-lr-7-set-aside-same-judge: a 360(b) ground loses its qualifier, and the statewide summary reaches only trial defaults (minor)

**What's wrong:** `rule` lists "fraud, misrepresentation or other misconduct". The source limits the second ground to misconduct "of an adverse party". `rule` also names only the 355(c) default for not appearing at trial. Rule 360(b) applies to any "final judgment, order, or proceeding", which includes a 355(a) default on the appearance date. That is the more common default in a landlord's money case.

**Source text:**
- 360(b): "(2) fraud (whether heretofore denominated intrinsic or extrinsic), misrepresentation, or other misconduct of an adverse party".
- 360(b): "the court may relieve a party ... from a final judgment, order, or proceeding".

**Proposed fix:** Change the ground to read "fraud, misrepresentation or other misconduct of the other party". Then add: "Rule 360(b) reaches any final judgment, including a default entered on the appearance date (Rule 355(a))."

Two further points on the same row:
- The statement "goes to the judicial officer who entered it while that officer is in office" is a fair reading of 7.1-7.2. A judgment isn't interlocutory, so a successor can't vacate it under 7.2.
- Whether a magistrate's judgment is "another Judge's" under 7.1 isn't settled by 8.1. The row's "(or a magistrate, under Rule 8)" is reasonable, but it is a reading.

### 9. crt-co-den-jo-26-02-electronic-devices: three statements are wider or less supported than the order (minor)

**What's wrong:**
- **(a) Where civil cases are filed:** "(where Denver County Court's civil cases, including evictions and small claims, are filed)" isn't in JO 26-2. The order only names the City and County Building as a covered facility. Another Denver row (`crt-co-den-dist-not-combined`, from the district's page) says county court traffic and civil matters are at the City and County Building. Nothing read for this row mentions evictions or small claims specifically.
- **(b) Media exception:** "Elsewhere ... no one except law enforcement and security may photograph, record or live-stream unless a judicial officer or security permits it" leaves out paragraph c), which lets members of the media photograph and record in areas marked for media use.
- **(c) Device ban exception:** "GoPro and body-worn cameras and covert recording devices are banned" drops the source's "Except for authorized law enforcement officers".

**Source text:**
- b): "except for authorized law enforcement officers and security personnel, no person shall use ..."
- c): "Members of the media may use electronic or other devices to photograph, make audio or video recordings, or broadcast only in those areas clearly marked with signs for media use."
- d): "Except for authorized law enforcement officers, the following electronic devices are strictly prohibited in the Court Facilities: 'GoPro' cameras, body-worn cameras, and electronic or other devices used to surreptitiously photograph or record."

**Proposed fix:**
- For (a), drop the parenthetical, or cite the district page row's source for it and keep it to "civil matters".
- For (b), add "(members of the media may in areas marked for media use)".
- For (c), add "except for authorized law enforcement officers" to the ban.

The rest checks out:
- Courtroom use, the bans, the replacement of JO 19-2, the date, the signers, enforcement, and the judicial officer's power to restrict or expand all match the order.
- "Take notes in writing" is consistent with the order, which allows notes on a device in a courtroom.

## Checked and sound

- **co-rule-306-a-time-computation:** `rule` matches 306(a)(1)-(2). The 24-11-110 paraphrase matches "shall neither be abated nor defaulted, but the same shall stand continued to the next succeeding full business day".
- **co-rule-411-a-notice-of-appeal-bond:** The 14 days, the mailing start, Form 4, bond types and conditions, the stay and recall, 35 days to docket, and 359(b) all match. 13-6-311(1) agrees with Rule 411(a). The statute sets no docketing deadline, so there is no conflict.
- **co-rule-398-c-county-civil-venue:** The rest of `rule` matches the source. That covers (c)(1)-(2), the nonresident and departing-defendant options, the complaint-facts and transfer rule, the void waiver, 13-1-124, 13-1-125, 13-6-307 and 13-6-104(1).
- **co-rule-398-c-county-civil-venue, small claims:** The statement that small claims has no plaintiff's-county or nonresident option matches Rule 503(a).
- **co-rule-398-c-county-civil-venue, "for the courts":** Both statements are real open questions. One is whether a money claim alone "affects real property". The other is whether a residential lease is a "consumer contract", given that (ii) speaks only of goods, services and debt.
- **co-rule-398-d-venue-objection-timing:** The (d)(1) and (d)(2) timing, the waiver, (g) and 355(a) match the source.
- **crt-co-kc-sheriff-service-fees, other figures:** The ZIP table, the attempts language, the physical-address requirement, the per-page charge and the 304(c)/504(b) server rule all match. The caps (a.5), (b.5) and (d.5), 105.5(2) and 106(1) match the statute. The notary and per-page question is a real open question: neither is named in 30-1-104, and "actual expenses" is defined in (2).
- **crt-co-kc-sheriff-writ-fee, (gg):** The (gg) summary matches, including "after the sheriff has provided a detailed accounting" and "once per location".
- **crt-co-den-lr-8-magistrates, other statements:** 8.1, the preface, 13-6-501(4)-(5), C.R.M. 3(f)(2)-(3), 8(b), 9, 13-6-405(4) and C.R.C.P. 511(b) match. The parenthetical "presiding judge's, en banc and rule-making duties" matches LR 3-5. LR 15 is Section II discovery, as the notes say.
- **crt-co-den-lr-6-advisement-60-days:** `rule` matches 6.1 and the preface, and adds nothing beyond them.
- **Process words:** No `rule` field contains research or process words. JO 26-2's "notes" means a landlord's own notes.

## Result

One serious error: finding 1. The Kit Carson fee sheet doesn't say whether "Evictions $100 + Mileage" is for serving the eviction summons or for executing the writ. The service row presents the $35 summons fee as the eviction-summons fee, and the writ row presents the $100 as the writ fee, as if the sheet said so. Findings 2-9 are minor.
