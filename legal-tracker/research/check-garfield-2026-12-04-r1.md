# Independent check, round 1: Garfield County Court, Small Claims Division, 9th JD, Garfield County Sheriff

Staging file: `legal-tracker/research/staging/court-garfield.csv` (18 rows). I checked it on 2026-12-04 from disk only, with no fetches, and did not edit the CSV.

**Counts: 18 checked. OK 8, MINOR 10, SERIOUS 0.**

MINOR: `crt-co-9jd-ao-10-03-district-efiling`, `crt-co-9jd-ao-16-01-closures`, `crt-co-garfield-ao-23-06-location`, `crt-co-garfield-remote`, `crt-co-garfield-sheriff-civil-service`, `crt-co-garfield-sheriff-eviction-service`, `crt-co-garfield-sheriff-writ-timing`, `crt-co-garfield-sheriff-writ-fee`, `crt-co-garfield-sheriff-eviction-day`, `crt-co-garfield-sheriff-property-pets`.

What I did:
- **Quotes.** I split each quote on `[...]`, applied NFKC, folded curly quotes and dashes, and collapsed whitespace. I then searched each piece in `courts/garfield/txt/` (OCR text for 23-06), the Douglas copy of the E-Filing for Non-Attorneys page, the Jefferson eviction packet text, `rules/lexis/` and C.R.S. 2026 titles 13, 30 and 38. Every piece was found verbatim, in the source the row names. None matched only without spaces.
- **Sources read in full:** the sheriff's Civil page, Civil Process Fees page, Evictions page, the Civil Process Information Sheet (Rev. 02/22) and the Eviction Acknowledgment Form; the county page, both location pages, Judges and Staff, and Virtual Courtrooms; orders 05-07, 10-03, 16-01, 23-02, 20-02 and 23-06 (OCR), with the summaries of 25-08, 93-4 and 20-05 checked against their text; the site-search pages; the Jefferson packet's case-number passage.
- **Higher law read in full** (official C.R.S. 2026):
  - 30-1-104(1) (all paragraphs), (1.5), (2); 30-1-105.5; 30-1-106; 30-1-107; 30-1-108; 30-1-109; 30-1-116.
  - 13-6-410; 13-40-108; 112; 113(4); 113.5; 115; 122; 38-20-116(1)-(2).
  - C.R.C.P. 306(a), 312(a), 411, 507, 511(b), 515(a) (Lexis pages on disk).
- **Related ids.** Every `crt-`, `co-` and `edu-` id in the rules and notes exists in `court-rules-CO.csv`, the staging file or `lease-clauses.csv`.
- **Points asked about:**
  - **ZIP-code mileage against (h.5)(I) and (II).** Measuring against both is right, because the pages mix the two. The fee page says "ZIP Code specific" and "include three (3) service attempts". The Information Sheet calls each figure a "Civil Rate". But the fee page also says "All mileage fees are actual mileage traveled". The civil page says "All fees for mileage are per mile, round trip", bills "additional fees for time or mileage" after service, and mails refunds monthly. That fits an advance amount settled against actual miles, which is (I). The row's conflict is sized a little too wide in one place. The sheriff makes its three attempts "on three (3) different dates/times", so a further set of attempts will almost always fall in a later operational period. (II) doesn't bar a fee for those on its face. What clearly doesn't fit (II) is extra mileage "outside of these limits" within the same ZIP code. What clearly doesn't fit (I) is a fixed figure kept whatever the miles were. MINOR below.
  - **Writ timing against 13-40-122(1).** Rightly a mismatch. But it should say which way it cuts. Ten days counted from issue ends later than ten days from judgment, because issue comes at least 48 hours after judgment. So the page's "normally" doesn't shorten the tenant's time. What is wrong is "48 hours after issuance", and the page omits the 30-day cases. MINOR below.
  - **Pets against 13-40-122(2.5).** Rightly a conflict. The form's "plan in place to remove any animals or pets" could be read as the landlord's access duty under (2.5)(a)(III). The Evictions page's "The Plaintiff or their representative is responsible for animals and/or pets found during an eviction" can't. Under (2.5)(a)(I)-(III), "Notwithstanding subsections (3) and (4)", the inspection, the hand-over and the call to animal control are the officer's duties. The rule states the duties correctly.
  - **"Abandoned" property against 38-20-116.** Rightly a difference. The sheriff's word has no effect on the lien, and the page itself sends disposition questions to an attorney. But the row's paraphrase of 116 drops the good-faith condition and the notice details. The row's landlord line also doesn't mesh with the eviction-day row's "clearing the curb" (MINOR below, in both rows).
  - **Rescheduling charges against (gg).** "For the courts" is right. (gg) charges transportation "only be charged once per location for each service or execution", and nothing defines whether a rescheduled eviction is a new execution. The row also needs to say that the deposit's unused balance comes back (30-1-106(1)) (MINOR below).
  - **Evictions as "C" cases under AO 23-06.** One piece of evidence: the Jefferson packet's tenant help step, "your summons. E.g: 26C00123, 2026C00123)". I found nothing else on disk. That isn't enough to state as fact in the rule. The row's cautious course works either way, because if evictions weren't "C" cases either location could take them. MINOR below: state it as likely, not settled.
  - **Remote.** The conflict with 113.5(1)(a), (2) is real and sized right, limited to residential county court evictions. As in Fremont, the "After an answer is provided" condition of 113(4)(c) is dropped (MINOR below).
  - **05-07 against 13-6-410.** Rightly a conflict limited to small claims appeals, as in Pueblo, Mesa and Fremont. 411(b)'s 42 days and 118's deposit ("not perfected"; "shall affirm" on the appellee's motion) are stated correctly.
  - **10-03 paper filing against 113.5(1)(b).** Rightly not a conflict: 113.5(1) opens "For a residential action filed in county court".
  - **Fee-waiver e-filing bar (clerk-filing).** "For the courts" is consistent with the VERIFIED Mesa, Broomfield and Fremont rows.
  - **Fees that fit.** The $35, $20, $60, $20 and $10 figures match 30-1-104(1)(a.5), (b.5), (c.5), (g) and 105.5(1). The under-$1.00 policy refunds on request, so nothing is kept. That differs from Fremont's "will not process a refund", and "fits" is right.
- **Team notes in `rule`.** One process phrase ("as saved") is in 16-01 (MINOR below). The site-search and "Read, no row" wording in `crt-co-9jd-which-orders-govern` matches the VERIFIED 11th and 21st JD rows, so I didn't flag it.

---

## FINDINGS

### crt-co-9jd-which-orders-govern: OK

The listing (pages 1-6), the order titles and the summaries all match the saved text. Checked: 25-08's Garfield "ADVISEMENT, RETURN FILINGS and HEARING REFERRALS" to McConaughy and "supersedes Administrative Order 2025-05"; 93-4's disqualification rule; 20-05's CARES Act and Executive Order D 2020-88 eviction paragraph.

### crt-co-9jd-ao-05-07-recordings: OK

Order 05-07 ("Amended February 2016", "Dated: February 4, 2016") and both location pages' transcript paragraph are quoted and stated correctly. The conflict with 13-6-410 is limited to small claims appeals, and 411(b) and 13-40-118 are right.

### crt-co-9jd-ao-10-03-district-efiling: MINOR (landlord line implies any landlord may file without an attorney in district court)

The landlord line says "without an attorney, file on paper". An LLC or other entity landlord may appear through an officer only within the VERIFIED `crt-co-closely-held-entity-rep`: no more than three owners, $15,000 or less at issue, and evidence of authority. A district court case is the one where that limit is likeliest to bite.

Replace:
> For a landlord filing an eviction or money case in Garfield district court: your attorney must e-file; without an attorney, file on paper at the Glenwood Springs clerk's window, at no extra charge.

with:
> For a landlord filing an eviction or money case in Garfield district court: your attorney must e-file; without an attorney (an LLC or other entity landlord may appear through an officer only as crt-co-closely-held-entity-rep allows), file on paper at the Glenwood Springs clerk's window, at no extra charge.

### crt-co-9jd-ao-16-01-closures: MINOR (process word in `rule`)

"As saved" describes our copy, not the court. The closure line is a dated example.

Replace:
> (as saved: 'The Court will be closed Friday, November 27th.')

with:
> (for example, 'The Court will be closed Friday, November 27th.')

### crt-co-9jd-ao-23-02-devices: OK

Order 23-02's scope ("all five ... courthouses"), its courtroom and other-area rules, the device ban and its enforcement ("contempt authority under C.R.C.P. 107") match the text. The rule rightly says the date comes from the listing, since the signature block reads "Done on ." with no date.

### crt-co-9jd-ao-20-02-webex: OK

The exhibits, jump-drive, video, documents ("Testifying witnesses are not permitted to look at any documents or other material while testifying, unless specifically authorized by the Court"), chat ("The written chats are not part of the Court's record"), interpreter, crash and recording lines match. The out-of-date premise and access codes are rightly put below the current Virtual Courtrooms page.

### crt-co-garfield-clerk-filing: OK

The addresses, phones, emails and hours are as on the two location pages, and both pages say "The Court is closed on all State Holidays." The e-filing page's quotes are stated correctly, and its "Opt-In" step supports "opting in to the case". The fee-waiver point is left for the courts, as in the VERIFIED rows.

### crt-co-garfield-ao-23-06-location: MINOR (evictions stated as "C" cases on one piece of evidence)

AO 23-06 (OCR, checked):
> All civil cases with the civil designation "C" shall be assigned to the County Court in Glenwood Springs or the Special Associate County Court in Rifle according to the residence of the Defendant or, in the case of multiple Defendants, the first-named Defendant.

The order never names evictions. The only support on disk is a tenant help step in the Jefferson packet: "Step 2: Type in your case number (look for this on the top right corner of your summons. E.g: 26C00123, 2026C00123)". The rule states this as settled. The cautious course (the rental's ZIP code) works under either reading, so the row should say that.

Replace:
> (county civil cases, evictions included: an eviction's case number carries the 'C', as in the Judicial Branch's example '26C00123')

with:
> (county civil cases; the order doesn't name evictions, but they appear to be included, since the Judicial Branch's Jefferson eviction packet gives '26C00123' as an example of the case number on an eviction summons)

Replace:
> For a landlord: in an eviction, list first the tenant whose home ZIP code is the rental's, and file at the location that ZIP code picks;

with:
> For a landlord: in an eviction, list first the tenant whose home ZIP code is the rental's, and file at the location that ZIP code picks (if evictions aren't 'C' cases, either location may take them, so this works either way);

### crt-co-garfield-returns-not-published: OK

The judges, divisions and phones are as on the Judges and Staff and Virtual Courtrooms pages. 13-40-111(1) and C.R.C.P. 312(a) are quoted and stated correctly. Who hears what and on which days is rightly left to the papers in the case (in notes).

### crt-co-garfield-remote: MINOR (113(4)(c)'s "after an answer" condition dropped)

C.R.S. 13-40-113(4):
> (4) After an answer is provided to the court pursuant to this section: [...] (c) The court shall provide any party who opted to participate remotely with necessary information to facilitate such participation. The information must include a phone number and email address for the court and instructions on what to do in the event remote participation is disrupted.

This is the same fix as in Fremont round 1. The conflict itself is unaffected.

Replace:
> the court must give a party who chose remote participation the information needed to take part (13-40-113(4)(c))

with:
> after an answer is filed, the court must give a party who chose remote participation the information needed to take part, including a phone number, an email address and instructions for a disruption (13-40-113(4)(c))

Add to `quote`, before the 113(4)(c) piece:
> After an answer is provided to the court pursuant to this section: [...]

### crt-co-garfield-self-help: OK

The coordinator's entry, the county page's links and the sheriff's no-legal-advice line match. The interpreter and LLC pointers exist.

### crt-co-garfield-sheriff-civil-service: MINOR (the mileage conflict is a little too wide on attempts and leaves out the pages' per-mile reading; "in advance" drops its condition)

Civil page:
> Fees for service must be paid in advance. [...] If you are due a refund, a check will be mailed to you and mailings are done once a month. If you owe additional fees for time or mileage, you will be billed and payment is requested as soon as possible after service. All fees for mileage are per mile, round trip. Fees for mileage on the fees list are based on "within city limits". Additional mileage will be charged for trips that are outside of these limits.

Information Sheet:
> I understand that upon paying service fees, the Garfield County Sheriff's Office will attempt to make service up to three (3) times on three (3) different dates/times. If service isn't made by the third attempt, you may authorize additional service attempts (3) for an additional mileage fee.

C.R.S. 30-1-104(1)(h.5)(II):
> The applicable single mileage fee for a zone or zip code shall be charged for all papers served in the zone or zip code regardless of the number of attempts or actual mileage traveled by a sheriff within the zone or zip code during a sheriff's operational period.

The three attempts are on different dates, so a further set falls in later operational periods. (II)'s "regardless of the number of attempts ... during a sheriff's operational period" doesn't bar a fee for those on its face. The row's "during one operational period" qualifier is technically right. But listing "a further fee for more attempts" as what "doesn't fit" overstates it. The per-mile, billed-after and refund lines support reading the figures as (I) amounts settled against actual miles. The row should say which parts fail under which reading. 30-1-116(1) collects fees in advance "if the same can be ascertained", and the sheriff bills added mileage after service.

Replace:
> Fees are paid in advance (C.R.S. 30-1-116):

with:
> Fees are paid in advance where they can be worked out, with any further time or mileage billed after service (C.R.S. 30-1-116(1)):

Replace:
> A fixed ZIP-code figure isn't actual miles under (I), and under (II) a further fee for more attempts, or for miles outside city limits within the same ZIP code, during one operational period doesn't fit; the statute controls.

with:
> The pages mix the two structures, and which one the sheriff uses isn't published. Read as (I), a posted figure can be only an advance amount settled against the miles actually traveled (the civil page's 'All fees for mileage are per mile, round trip', its billing for added mileage and its monthly refunds fit that reading), and extra mileage outside city limits fits; a fixed figure kept whatever the miles traveled doesn't. Read as (II), the single fee must be set by commissioners' resolution and covers every attempt and all miles within the ZIP code during an operational period, so extra mileage outside city limits within the same ZIP code doesn't fit; since the sheriff's attempts are on different dates, a fee for a further set of attempts on later dates isn't ruled out by (II) on its face. Either way the statute controls.

Replace:
> and if charged mileage again for further attempts within one operational period, or a figure that differs from the posted one, point to 30-1-104(1)(h.5) and ask for a certified fee bill (30-1-109).

with:
> and ask for a certified fee bill showing the mileage charged (30-1-109); if charged more than the posted figure for the same ZIP code within one operational period, or a figure that is more than the miles actually traveled, point to 30-1-104(1)(h.5); ask for any refund under $1.00.

Add to `quote`, after the "within city limits" piece:
> [...] If you owe additional fees for time or mileage, you will be billed and payment is requested as soon as possible after service. All fees for mileage are per mile, round trip.

(Both pieces are verbatim in `sheriff-civil.txt`. They sit just before "Fees for mileage on the fees list", so the drafter may instead widen the existing piece.)

### crt-co-garfield-sheriff-eviction-service: MINOR (mailing stated as a duty in every case; "different dates/times" read as dates; landlord line shortens 108(2))

C.R.S. 13-40-112(2):
> Except as provided in subsection (1) of this section, if personal service cannot be made upon the defendant [...] after having made diligent effort to make the personal service, the person may make service by posting [...]. In addition, the plaintiff shall mail, no later than the next business day following the day on which the plaintiff files the complaint, a copy of the summons [...] and a copy of the complaint to the defendant at the premises by postage prepaid, first-class mail.

The mailing sentence belongs to the posting paragraph, as Fremont round 1 found. "Whatever the server does" is wider than the text. Mailing every time is the right cautious course.

The Information Sheet's attempts are "on three (3) different dates/times". That could mean different times on one date. 13-40-108(1) posting needs attempts "at least once on two separate days".

C.R.S. 13-40-108(2):
> the landlord shall make all reasonable efforts to perfect service [...] through personal service to the tenant who provided the written or actual notice. If personal service cannot be perfected after three attempts, the landlord shall perfect service by posting a copy of the notice in a conspicuous place on the premises and by serving the notice to the tenant through certified mail or through any commercial mail courier if the notice includes a receipt or other documentation demonstrating proof of delivery.

The rule body states this correctly. The landlord line drops "all reasonable efforts" and the courier option.

Replace:
> whatever the server does, the landlord must mail the summons and the complaint first-class to the tenant at the premises no later than the next business day after filing the complaint (112(2));

with:
> with service by posting, the landlord must also mail the summons and the complaint first-class to the tenant at the premises no later than the next business day after filing the complaint (112(2), (4)), and since whether posting will be needed isn't known by then, the cautious course is to mail in every case;

Replace:
> the sheriff's three attempts on different dates fit the two-day rule for a notice;

with:
> the sheriff's three attempts 'on three (3) different dates/times' fit the two-day rule for a notice only if at least two fall on separate days, so ask for that and check the return before relying on a posting;

Replace:
> so the summons is served only in person and a notice is posted only after three attempts, with the certified mailing done by you;

with:
> so the summons is served only in person and a notice is posted only after all reasonable efforts and three failed attempts at personal service, with the notice also sent by certified mail or a commercial courier with proof of delivery;

### crt-co-garfield-sheriff-writ-timing: MINOR (doesn't say which way the mismatch cuts)

Evictions page:
> These will be posted in a timely manner, even though the Writ is normally not effective until ten (10) days after the courts issue it. [...] The Writ of Restitution is not effective until 48 hours after issuance, is effective for 49 days from issuance, and shall automatically expire thereafter.

C.R.S. 13-40-122(1)(a), (b):
> a court shall not issue a writ of restitution upon any judgment [...] until forty-eight hours after the time of the entry of the judgment. [...] the officer shall not execute a writ of restitution concerning a residential tenancy until at least ten days after entry of the judgment

The statute sets a floor. Ten days from issue ends later than ten days from judgment, so it doesn't cut the tenant's time. The rule should say so, so that a landlord doesn't read the sheriff's later date as unlawful, and the landlord line should warn that the sheriff may count from issue.

Replace:
> The 49-day expiry matches 13-40-115(3) (crt-co-writ-expires-49-days). The statute controls.

with:
> The 49-day expiry matches 13-40-115(3) (crt-co-writ-expires-49-days). Counting ten days from issue, as the page does, ends later than the statute's ten days from judgment, so it doesn't shorten the tenant's time; what doesn't fit is the page's '48 hours after issuance', and the page says nothing of the 30-day cases. The statute controls.

Replace:
> schedule the eviction for a daytime slot at least 10 days (or 30 days) after the judgment, and before the writ expires 49 days after it issued.

with:
> schedule the eviction for a daytime slot at least 10 days (or 30 days) after the judgment, and before the writ expires 49 days after it issued (the sheriff may count its 10 days from the writ's issue, which is later).

### crt-co-garfield-sheriff-writ-fee: MINOR (no word on the deposit's unused balance)

Eviction Acknowledgment Form:
> All applicable fees will be deducted from the initial deposit.

C.R.S. 30-1-106(1):
> nor shall he or she charge, demand, or receive any greater sum or compensation or allowance.

The rule rightly treats the $200 as a deposit and measures the charges taken from it against (gg). The landlord should be told that what isn't used comes back. The notes say the pages don't say how the deposit is settled after a cancellation, and the VERIFIED Broomfield row treats keeping part of a deposit as a conflict with 106(1). "For the courts" on rescheduling is right (see points above).

Replace:
> ask for the detailed accounting (gg) requires before any fee is kept, and a certified fee bill;

with:
> ask for the detailed accounting (gg) requires before any fee is kept, a certified fee bill, and the unused part of the deposit back, since the sheriff may not keep more than the fees allowed (30-1-106(1));

Add `30-1-106(1)` to `citation` after `(2),`, and add to `quote`:
> [...] nor shall he or she charge, demand, or receive any greater sum or compensation or allowance.

### crt-co-garfield-sheriff-eviction-day: MINOR (curb clearing not tied to the property row)

Eviction Acknowledgment Form, item 6:
> The landlord is responsible for the removal of ALL property that is moved to the curb should the defendant(s) fail to remove it themselves.

The rule states this correctly. But the landlord line's "plan for clearing the curb afterwards" leaves the landlord with no word on what may be done with the property. Meanwhile the pets row says "don't treat it as yours". The two rows should meet. 13-40-122(2) gives immunity to "A landlord who complies with the lawful directions of the officer". Whether a form item is such a direction, and whether the immunity covers throwing the property away, is for the courts. The cautious course is to store it and follow the lien statute.

Replace:
> and plan for clearing the curb afterwards.

with:
> and plan for clearing the curb afterwards, which the form makes the landlord's job if the tenant doesn't; before selling or throwing anything away, see crt-co-garfield-sheriff-property-pets.

### crt-co-garfield-sheriff-property-pets: MINOR (38-20-116's good-faith condition and notice details dropped; landlord line to match the eviction-day row)

C.R.S. 38-20-116:
> (1) Property is presumed to be abandoned if the owner has failed to contact the lienholder for a period of not less than thirty days and the lienholder, in good faith, is without knowledge of any evidence indicating that the owner does not intend to abandon the property. (2) At least fifteen days prior to selling or otherwise disposing of abandoned property, the lienholder shall notify the owner of the proposed manner and date of disposition by transmitting said notice to the owner's last-known address by registered or certified mail, return receipt requested, signed by the addressee only. [...] If the written notice is returned unclaimed, the lienholder shall publish said notice at least one day in a newspaper in the county in which the property is located

The row's "only after ... thirty days" is true as a necessary condition. But it drops the good-faith condition, the notice's content and its mailing form, and the publication when the notice comes back. The VERIFIED Mesa row states all of these.

Replace:
> where property is presumed abandoned only after the owner hasn't contacted the landlord for at least thirty days, and it may be sold or disposed of only after at least fifteen days' notice by registered or certified mail (38-20-116(1)-(2)).

with:
> where property is presumed abandoned only if the owner hasn't contacted the landlord for at least thirty days and the landlord, in good faith, knows of no evidence that the owner doesn't intend to abandon it, and it may be sold or disposed of only after at least fifteen days' notice of the manner and date, sent to the owner's last-known address by registered or certified mail, return receipt requested, signed by the addressee only, and published at least one day in a county newspaper if it comes back unclaimed (38-20-116(1)-(2)).

Replace:
> leave the property where the deputies direct and don't treat it as yours; if you store it, follow the lien statute before disposing of anything.

with:
> leave the property where the deputies direct and don't treat it as yours; if the tenant doesn't take it and the sheriff's form has you clear the curb, the cautious course is to store it and follow the lien statute before selling or disposing of anything, since whether the immunity in 122(2) covers throwing it away is for the courts.

In `quote`, widen the 116(1) piece to:
> Property is presumed to be abandoned if the owner has failed to contact the lienholder for a period of not less than thirty days and the lienholder, in good faith, is without knowledge of any evidence indicating that the owner does not intend to abandon the property.

and the 116(2) piece to end:
> by transmitting said notice to the owner's last-known address by registered or certified mail, return receipt requested, signed by the addressee only.

### crt-co-garfield-sc-not-published: OK

AO 23-06's small claims sentence (OCR), the fee page's "Notice, Claim and Summons (Small Claims)", C.R.C.P. 507 and 515(a) and 13-6-410 are quoted and stated correctly. The magistrate line matches C.R.C.P. 511(b) ("shall file the objection seven days prior to the first scheduled trial date").
