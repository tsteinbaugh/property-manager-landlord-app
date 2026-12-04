# Independent check, round 1: Larimer County Court, Small Claims Division, 8th JD, Larimer County Sheriff

Staging file: `legal-tracker/research/staging/court-larimer.csv` (19 rows). Checked 2026-12-03 from disk only (no fetches). I did not edit the CSV. I did not take the drafter's log or the rows' wording as given.

**Counts: 19 checked. OK 15, MINOR 3, SERIOUS 1.**

SERIOUS: `crt-co-larimer-sheriff-removed-property`.

MINOR: `crt-co-larimer-fed-return-date`, `crt-co-larimer-fed-hearing-after-answer`, `crt-co-8jd-ao-2019-16-efiling`.

What I did for every row:
- **Quotes.** I split each quote on `[...]`, collapsed whitespace, folded curly quotes and dashes, and applied NFKC. I then searched each piece in `~/court-corpus-build/CO/courts/larimer/txt/` and `ocr/`, in `~/court-corpus-build/CO/rules/` and in the official C.R.S. 2026 titles 13 and 30. **All 110 pieces were found verbatim; none is missing.**
- **Scans.** I rendered each scanned order at 100 dpi (`pdftoppm -r 100`) and read the page images: AO 2007-05 (p. 1), 2019-3 (p. 1), 2019-6 (p. 1), 2019-16 (pp. 1-2), 2019-2 (pp. 1-2), 2016-7 (pp. 1-2) and 2016-11 (p. 1). Every quoted line matches its page image, and so does each row's paraphrase of these orders. That includes 2019-16's "except as otherwise authorized" and its negotiable-instrument rule, 2019-2 items 2, 4 and 7, and 2016-7 I.A-D and II.A-B. One error turned up in a note: 2019-16 does carry a signature date (below).
- **Related ids.** Every `crt-`, `co-` and `edu-` id named in a rule, note or lease_row exists in `court-rules-CO.csv`, the staging file or `lease-clauses.csv`. I read the rule text of each statewide row that a finding below relies on.
- **Higher law read in full** (official C.R.S. 2026 on disk):
  - Title 13: 13-6-303; 13-6-403; 13-6-405; 13-6-407; 13-6-410; 13-6-411.5; 13-6-415; 13-40-112; 13-40-113; 13-40-113.5; 13-40-114; 13-40-115(1)-(2); 13-40-122 (all subsections).
  - Title 30: 30-1-104(1)(a)-(h.5), (gg), (1.5) and (2).
  - Title 38: 38-20-116(1)-(2).
  - Court rules: C.R.C.P. 316.5 (`rules/lexis/crcp-316.5.txt`); 306(a) and 504 checked as quoted.
- **Court and sheriff documents read in full:**
  - Court: the Guide to Eviction Procedures and Remote Participation; all 14 slides of the Eviction Return Date Presentation; the County Court Setting Procedures; the Small Claims handout; the Court Resource Center and Ask-a-Lawyer sheets; the district overview (Resource Center paragraph); AO 2025-02, 2025-06 and the amended 2023-1; the magistrate assignments; the Larimer County page and the location pages (hours, closures, transcripts).
  - Sheriff: the Civil Process page (owner, tenant and fee sections) and the Eviction Preparation checklist.

---

## SERIOUS

### crt-co-larimer-sheriff-removed-property: SERIOUS (the "doesn't mesh" claim is the wrong size)

**Source.** C.R.S. 13-40-122(2), (3), (4):
> A landlord who complies with the lawful directions of the officer executing a writ of restitution shall be immune from civil and criminal liability for any act or omission related to a tenant's personal property that was removed from the premises during or after the execution of a writ of restitution.

> (3) A landlord has no duty to store or maintain a tenant's personal property that is removed from the premises during or after the execution of a writ of restitution. Regardless of whether a landlord elects to store or maintain the personal property so removed, the landlord shall have no duty to inventory the personal property or to determine ownership of or the condition of the personal property. Such storage shall not create either an implied or express bailment of the personal property, and the landlord shall be immune from liability for any loss or damage to the personal property.

> (4) A landlord who elects to store a tenant's personal property that was removed from the premises during or after the execution of a writ of restitution may charge the tenant the reasonable costs of storing the personal property. To recover such costs, the landlord may either dispose of the personal property under any lien rights the landlord has under part 1 of article 20 of title 38, C.R.S., or the landlord may allow the tenant to recover the personal property after paying the reasonable storage charges incurred by the landlord.

C.R.S. 38-20-116(1)-(2):
> Property is presumed to be abandoned if the owner has failed to contact the lienholder for a period of not less than thirty days ... At least fifteen days prior to selling or otherwise disposing of abandoned property, the lienholder shall notify the owner of the proposed manner and date of disposition by transmitting said notice to the owner's last-known address by registered or certified mail, return receipt requested, signed by the addressee only.

Sheriff's page, tenant section:
> relocate them to the curb or another designated area so that you may have access to retrieve those items. However, there is no obligation to secure or protect the majority of these items.

Eviction Preparation checklist (which the landlord initials and signs):
> All furniture and bags must be placed off the property (have tarps for the ground if wet).

**What the row says.** "Where this doesn't mesh: a landlord has no duty to store or maintain ... and is immune from liability for its loss or damage ... The statute sets no retrieval period. The statute controls; whether the sheriff's 'reasonable time' is a lawful direction of the officer under (2) is for the courts."

**Problems.**
1. **There is no conflict to resolve.** The sheriff asks the landlord to leave the removed property where the deputies put it, for a reasonable time. That is not storing or maintaining it. The sheriff's own tenant section says the property is not secured or protected. Section 13-40-122 is silent on how long property left outside must stay before disposal. Calling this a mismatch in which "the statute controls" tells a landlord they may ignore the deputy's direction and the checklist they signed. That is the opposite of the cautious course, and the immunity in (2) depends on following the officer's lawful directions.
2. **The immunity is stated more broadly than the text supports.** In (3), the sentence "the landlord shall be immune from liability for any loss or damage" follows "Such storage shall not create ... bailment". The row states it as an immunity for all removed property, stored or not. Whether it reaches property left at the curb is for the courts.
3. **The row leaves out how stored property is disposed of.** Under (4), a landlord who stores property and wants storage costs disposes of it only under the title 38 lien rights. Section 38-20-116 sets a 30-day abandonment presumption and requires 15 days' notice by registered or certified mail before disposal. The row says nothing about this.
4. **Smaller: the two placement instructions differ.** The page says to place property on the "driveway, parking area, lawn or street parking". The checklist the landlord signs says "off the property". The row gives only the page's version.

**Replace** the text from "Where this doesn't mesh:" through "is for the courts." **with**:
> Statewide: a landlord has no duty to store or maintain a tenant's property removed during or after the execution of a writ, or to inventory it or determine its ownership or condition, and storing it creates no bailment (C.R.S. 13-40-122(3)); a landlord who complies with the lawful directions of the officer executing the writ is immune from civil and criminal liability for acts or omissions about that property (13-40-122(2)); and a landlord who elects to store it may charge reasonable storage costs, recovered either by disposing of it under the landlord's lien rights in part 1 of article 20 of title 38 or by requiring payment before the tenant takes it back (13-40-122(4); crt-co-writ-property-immunity). Under that part, property is presumed abandoned only after the owner hasn't contacted the lienholder for at least thirty days, and the lienholder must give at least fifteen days' notice by registered or certified mail before disposing of it (C.R.S. 38-20-116(1)-(2)). The statute sets no retrieval period for property left where the deputies placed it, and the sheriff's 'reasonable time' doesn't conflict with it: leaving the property outside isn't storing or maintaining it, and the page itself tells tenants there is no obligation to secure or protect most items. Whether (3)'s immunity for loss or damage reaches property left outside rather than stored, and whether the sheriff's 'reasonable time' is a lawful direction of the officer under (2), are for the courts. The checklist the landlord signs says furniture and bags must be placed 'off the property'; the page says the driveway, parking area, lawn or street parking.

**Replace** the "For a landlord:" sentence **with**:
> For a landlord: follow the deputy's directions on the day, since the immunity in 13-40-122(2) turns on them; place the property where the deputies direct (never on the sidewalk or in a traffic lane); leave it for a reasonable time before disposal, as the page and the checklist you sign say; keep, secure and later dispose of identity-theft items yourself; if you choose to store the property and want storage costs, dispose of it only after the title 38 lien notice (38-20-116); and follow any local rule on property left at the curb.

**Note for the drafter (outside this row; no finding):** the linked lease row `edu-post-writ-possessions-co` says "If you do not store it, the property must remain available for the tenant to reclaim from the public right-of-way." No statute read in this check supports that sentence. It could be raised as a targeted fix to that lease row.

---

## MINOR

### crt-co-larimer-fed-return-date: MINOR (the landlord line leaves out service conditions)

**Source.** C.R.S. 13-40-112(1):
> If a defendant provides the plaintiff with written or actual notice that the defendant is a victim-survivor of unlawful sexual behavior, stalking, domestic violence, or domestic abuse, the plaintiff shall only perfect service through personal service to the defendant who provided the written or actual notice.

C.R.S. 13-40-115(1):
> Upon the trial of any action under this article if service was had only by posting in accordance with section 13-40-112 (2) and if the court finds that the defendant has committed an unlawful detainer, the court shall enter judgment for the plaintiff to have restitution of the premises and shall issue a writ of restitution.

**Problem.** The landlord line tells the landlord to file for default with the JDF 98 affidavit of service, but it doesn't say:
- that a default after posting gives possession only;
- that posting also needs the next-business-day mailing;
- that a tenant who gave victim-survivor notice must have been served in person.

A default sought on defective service can be vacated.

**Replace** "if no answer is filed by the end of the business day, file the motion for default judgment (JDF 107A) with the JDF 98 affidavit of service and the military-service affidavit;" **with**:
> if no answer is filed by the end of the business day (check the case file and the court's notices first, since a tenant's answer may reach you late or from the court), file the motion for default judgment (JDF 107A) with the JDF 98 affidavit of service and the military-service affidavit; if service was by posting, ask only for possession and confirm the summons and complaint were mailed by the next business day after filing; a tenant who gave victim-survivor notice must have been served in person;

### crt-co-larimer-fed-hearing-after-answer: MINOR (unclear landlord line; pretrial conference left out)

**Source.** C.R.C.P. 316.5(b):
> Prior to trial, the court may in its discretion, and upon reasonable notice, order a pretrial conference. ... Failure to appear at a pretrial conference may result in appropriate sanctions, including an award of attorney fees and expenses incurred by the appearing party.

**Problems.**
1. "expect the court's notice setting a trial (or a pretrial conference first) for 7 to 10 days after the answer" can be read as saying the pretrial conference itself falls 7 to 10 days after the answer. The 7-to-10-day window is for the trial.
2. The line doesn't warn that missing a pretrial conference can bring sanctions.
3. The court's presentation suggests a trial may not be set at all. The line doesn't say what to do if no setting arrives.

**Replace** the "For a landlord:" sentence **with**:
> For a landlord: after an answer, expect the court's notice setting a trial 7 to 10 days after the answer, subject to the statute's exceptions, and possibly a pretrial conference before it; attend any conference (missing one can bring sanctions, including the other side's attorney fees); if no setting arrives within about 10 days of the answer, call the division clerk; prepare the lease, notice, proof of service and ledger for trial, and provide any documents the court orders.

### crt-co-8jd-ao-2019-16-efiling: MINOR (the order's date)

**Source.** Page 2 of the scan (image): "Dated this 5th of September, 2019." It is signed by Stephen E. Howard, Chief Judge.

**Problem.** The note says "The order carries no signature date in its text". The page image shows a handwritten date; only the OCR text layer misses it.

**Replace** in the rule "(posted September 5, 2019)" **with** "(dated September 5, 2019)". **Replace** in notes "The order carries no signature date in its text; the orders page lists it as 2019-16, dated 09/05/2019." **with**:
> The order is dated (by hand) September 5, 2019, signed by Chief Judge Stephen E. Howard; the orders page lists it as 2019-16, dated 09/05/2019.

---

## OK (15)

| id | basis |
|---|---|
| crt-co-larimer-filing-locations | 2007-05, 2019-3 and 2019-6 images match; 13-6-303 read; the Conference Room 305 difference is stated and handled correctly |
| crt-co-larimer-civil-settings | Setting Procedures (both locations) and the location pages match; the cautious course is stated as such |
| crt-co-larimer-fed-answer-service | Slide 5 is verbatim; 113.5(1)(e) applies on its face to any physical filing; the "doesn't mesh" is sized right (a mandatory "shall"); the landlord line is safe |
| crt-co-larimer-fed-remote-participation | Guide matches; 113.5(1)(a), (2) and 113(4)(c) stated correctly; the 48-hour difference is framed correctly |
| crt-co-larimer-fed-mediation | AO 2025-02 read in full; its conditions (assignment, training, confidentiality, sealed records, no legal advice) are kept |
| crt-co-larimer-clerk-filing | Hours and phone numbers match the county and location pages; AO 2019-2 image items 1, 2 and 7 match; 113.5(1)(b), (c)(II) and (e) are correct |
| crt-co-larimer-self-help | Resource Center sheet, Ask-a-Lawyer sheet and overview match |
| crt-co-larimer-sheriff-service-request | Page matches; 30-1-104(1)(a.5), (b.5) and (h.5)(II) match; the landlord line mails in every case and keeps the victim-survivor rule (13-40-112(1)-(3)) |
| crt-co-larimer-sheriff-writ-scheduling | Page and checklist match; 13-40-122(1) timing exceptions are kept through crt-co-writ-timing |
| crt-co-larimer-sheriff-writ-fee | (gg) and (2) read; the $200 and two-hour limits, the accounting requirement and the once-per-location rule are right; the conflict is limited to amounts above $200 before two hours; the open questions are left to the courts |
| crt-co-larimer-sc-filing | Handout matches; 13-6-403(1)(a), 407(2)(a)-(b) and 411.5 read; both conflicts are sized right; the venue line follows the cautious course in co-rule-small-claims-venue-check-before-filing |
| crt-co-larimer-sc-service-exhibits | Handout matches; 13-6-415 and the 504 row are right; "must be personally served" vs. certified mail is sized right |
| crt-co-larimer-sc-magistrates-efiling | AO 2025-06, the assignments and the 2016-11 image match; 13-6-405(3)-(4) read |
| crt-co-8jd-transcripts-audio | Amended 2023-1 read in full; both exceptions (small claims appeals, appellate record) are kept; 2019-2 item 4 image matches; 13-6-410 read |
| crt-co-8jd-ao-2016-7-closures | Images match (I.A-D, II.A-B); the county page's December 11 closure is right; 306(a) quote found; the early-closing question is left to the courts |
