# Independent check, round 1: Montezuma County Court, Small Claims Division, 22nd JD

Staging file: `legal-tracker/research/staging/court-montezuma.csv` (17 rows, all NEEDS_REVIEW). I checked it on 2026-12-05 from disk only. I fetched nothing and edited nothing but this report. I didn't draft the rows. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 17 checked. OK 10, MINOR 7, SERIOUS 0** (11 edits in staging, plus 2 contact edits to apply by hand).

No SERIOUS findings. The seven MINOR findings:
- **crt-co-montezuma-sheriff-eviction-papers:**
  - It states the notice periods as "ten days for unpaid rent or a breach" with no exceptions. 13-40-104(1)(d) and (e) give three days for an employer-provided housing agreement and five for an exempt residential agreement. 107.5(4) gives three days to terminate for a substantial violation. So the page's "3, 10, or 30 days" isn't wrong in every case.
  - The course's notice step leaves out 13-40-108(2)'s victim-survivor steps. The rule states them, and the course applies them only to the summons.
- **crt-co-montezuma-sheriff-faq-outdated:** It has the same "ten days" without exceptions. It also says termination without a further cure is allowed "only for a repeat of the same violation". 107.5(4) also lets a tenancy end on three days' notice for a substantial violation.
- **crt-co-montezuma-sheriff-writ:** The `rule` says "no statute calls property removed at an execution 'abandoned'". The notes say only 13-40-122 was read for this point. The claim should be no wider than that.
- **crt-co-22jd-ao-2018-03-weapons:** It lists "judges, probation officers and court staff using the keyed entrances" among those exempt from the weapons ban. The order exempts them only from screening. Only court security officers and uniformed peace officers on official business "may retain their weapons".
- **crt-co-22jd-which-orders-govern:** It says "none sets eviction or small claims procedure". 2024-09 names eviction hearings and trials, and 2026-02 names summonses and writs of restitution, and the row's own district rows say so.
- **crt-co-22jd-ao-2026-02-paper-filings:**
  - Item 9's list leaves out "Incorrect form of garnishment used" and "Filing a garnishment where the judgment has been satisfied, set aside, or stayed".
  - The course leaves out vacated or set-aside judgments (item 8) and satisfied judgments (item 9).
- **crt-co-22jd-ao-2019-01-devices-food:** It says "written requests for others". 2018-04's exemption request is "for a specific function".

What I did:
- **Quotes.** I wrote and ran my own script (`-I`, paths as arguments; in the scratchpad), not the drafter's. Each quote is split on `[...]`, NFKC folded, curly quotes and dashes folded, and whitespace collapsed. Three variants: as is; a hyphen at a line break joined; and the hyphen kept with the line joined.
  - Sources: every file in `courts/montezuma/txt/` (page text, the `*.ocr.txt` copies and the copied E-Filing for Non-Attorneys page), every per-page OCR text in `courts/montezuma/ocr/*/`, and every `rules/lexis/*.txt` cut at its first "Annotations"/"ANNOTATION" line. Statutes: C.R.S. 2026 titles 13, 18, 24, 30 and 38, with page headers removed and every ANNOTATION block cut to the next section heading.
  - **All 248 pieces are found, none only in an annotation.** Each piece's source matches its citation:
    - the 2024-09, 2026-02, 2025-01, 2024-08, 2019-01, 2018-04 and 2018-03 pieces only in their own OCR pages;
    - the 18-12 pieces only in title 18, 24-11 only in title 24, and 30-1 only in title 30;
    - 13-40 and 13-6 only in title 13, and 38-12-1303 only in title 38;
    - 306(a) in `crcp-306.txt` (and its twin `crcp-6.txt`), 312, 338, 343, 304 and 355 in their own files, and 504, 507, 511 and 515 in the small claims files;
    - the sheriff lines only in the sheriff pages, the virtual-courtroom lines in `virtual-courtrooms.txt`, and the collections line in `collections-d22.txt`.
  - **Planted negatives: 15 pieces, all caught.**
    - Annotation-only pieces: the title 13 annotation "Landlord properly can take possession", the title 30 annotation "This section is penal and must be", and the 2020 Rule 304 comment ("Rule 304(g) on the manner of proving service was amended following the adoption in 2018"). A raw-file search finds each one (in raw title 13, raw title 30 and raw `crcp-304.txt`), so the cut is what catches them.
    - Near misses: eviction jury trials "including"; a 72-hour written request; Webex appearance "by telephone"; a permit that "gives the possessor the right"; Christmas closures dated 2025; phones from 7:00 a.m.; emergency motions after 3:00 p.m.; 113.5(1)(a) without "on a platform designated by the court"; 113.5(2) with "two weeks"; 504(a) at "fourteen days"; a "person over the age of fifteen years" for 304; and "Montezuma will never accept filings for Dolores County".
  - With all 11 edits below applied to a scratch copy, all 248 pieces are still found. No edit changes a quote. Every "old" text below occurs exactly once in its row and field (machine-checked).
- **Page images.** I compared the quoted and summarized text with the page images. All match the OCR text the rows quote:
  - 2026-02 `p-1` to `p-3` (opening sentence with "22nd District court cases", the counter/mail/courier sentence, and items 1 to 9);
  - 2024-09 `p-2` (A to E, including "Eviction hearing or trial (except jury trials);");
  - 2018-03 `p-2` (screening exemption, weapons ban, permit sentence, "instructed to leave the building with the weapon", officers who "may retain their weapons");
  - 2025-01 `p-1` (hours, telephone 7:30, closures, 1:00 p.m. line);
  - 2019-01 `p-1` (paragraphs 1 to 5 and the sanction).

  The OCR texts of 2018-04, 2024-08 (apart from "lan", not quoted) and 2010-04 read cleanly. The quoted runs avoid every misread ordinal.
- **Higher law read today** (official 2026 text, annotations cut):
  - C.R.S. 13-40-104(1)(a)-(j), 107, 107.5 (whole), 108, 110(1) and (3.5), 111, 112, 113(1)-(4)(a), 113.5, 115 and 122, each whole except where noted.
  - C.R.S. 13-6-403(1)-(2), 13-6-410, 13-6-411.5 and 13-71-144(1).
  - C.R.S. 18-12-105.3 (whole) and 18-12-214(3.5).
  - C.R.S. 30-1-104, all of (1) from (a) to (gg), plus (1.5) and (2); also 30-1-105.5, 106, 108, 109 and 116.
  - C.R.S. 38-12-1303(1)-(2).
  - C.R.C.P. 304(c)-(d), 312(a), 338(b)-(d), 343(i), 355(a)-(b), 504(a), 511(b) and 515(a), rule text only.
  - The ten 22nd JD orders the rows rely on.
- **Pointer ids.** Every `crt-`, `co-` and `edu-` id in `rule`, `notes`, `citation` and `lease_row` exists (machine-checked; 81 ids). The ones outside the staging file are all VERIFIED; the rest are rows of this staging file. ("co-tenants" matched the pattern but is a word.) I read the ids the rows lean on, and each says what the row says it does: crt-co-writ-timing, crt-co-small-claims-venue, crt-co-cure-until-judgment, crt-co-notice-terminate-periods, crt-co-demand-nonpayment-period, crt-co-demand-breach-period, co-rule-511-b-small-claims-magistrate, co-rule-515-a-small-claims-default-venue, crt-co-complaint-remote-and-type, crt-co-form-jdf105-remote-48-hours, co-cjd-06-03-interpreters-parties and crt-co-morgan-self-help.
- **Conflicts.** Each conflict the drafter lists is sized no wider than the texts, apart from the points above. The rule above controls in every one. No lower layer switches off a higher one, and conditional conflicts are stated as conditional:
  - 2024-09 against 113.5(1)(a), limited to residential county court evictions;
  - the virtual page's prior approval and the county page's 48-hour motion;
  - the fee-waiver e-filing bar, left to the courts;
  - the order's "leave with the weapon" against 105.3(1)(c), (3);
  - the sheriff's posting "or", "3, 10, or 30 days" and "over age 15";
  - the $36 notices and the $20 kept on a notice;
  - the $165 writ fee and the omitted 10- or 30-day wait;
  - the certificate, demand and sale lines.
- **The clerk; plain words.** No row sends the landlord to the clerk for an answer or tells them to research the court. The sheriff steps ("ask the Civil Division what the $60.00 and $75.00 lines cover") are the landlord's own dealings with the officer serving their papers, and 30-1-109 entitles them to a fee bill. `rule` carries no process words beyond row ids and the site-search sentences, which the VERIFIED rows also carry.

**The drafter's questions (drafting section):**
1. **`crt-co-22jd-ao-2024-09-webex`.**
   - **The return.** Yes, it is rightly left conditional. Paragraph E's "Eviction hearing or trial" doesn't name a return, and B covers civil proceedings "not listed". Whether a return is an eviction hearing isn't settled by the order's words. The course (JDF 105 plus the order's written request 48 hours ahead) works under both readings.
   - **Paragraph C and Rule 343(i).** Yes, that reading is fair. Rule 343(i) says "Remote appearances in residential eviction proceedings are governed by C.R.S. § 13-40-113.5". For an eviction witness in county court, "the applicable rule" therefore leads to the statute, under which "any witness" may choose. The row still states the conflict for the other reading.
   - **Video only.** Yes, "must appear by video" is rightly a conflict with 113.5(1)(a)'s "by phone or video". Paragraphs D and K also require logging on "through a computer or web-based application". The virtual page itself links "Instructions for joining by phone" for each courtroom, so a phone route exists. Point (4) of the row covers both.
2. **`crt-co-22jd-ao-2026-02-paper-filings`.**
   - **"22nd District court cases".** Yes, reading it as both courts' cases is right. The order is captioned for both counties and filed in the Montezuma Combined Courts. Its list names a summons, a writ of restitution and "Dolores County Court", and its signature line is the chief judge's for the district. The course meets it either way.
   - **The summary.** It is faithful to `p-1` to `p-3`, apart from item 9's two omitted bullets (finding below). Item 7 has no bullets on the image, so the row's one-line summary is all there is.
3. **`crt-co-22jd-ao-2018-03-weapons`.**
   - **Leaving with the weapon.** Yes, it is rightly sized to firearms. 105.3(1) reaches only "a firearm", and other weapons are the order's own rule. "Instructed to leave the building with the weapon" applies to someone who "attempts to enter the facility" and is stopped at screening. The row doesn't say the instruction is unlawful. It says the instruction doesn't excuse the misdemeanor of having knowingly carried a firearm in, which is right.
   - **(1)(b).** It is right to state it as not shown. Nothing read places a local governing body's chambers or elected officials' offices at 865 N. Park, and 2018-03 itself calls it "the Montezuma County Combined Courts building".
4. **`crt-co-montezuma-sheriff-service-fees`.** Yes, both readings are fair. A notice to quit is the landlord's own paper, not issued by a court, so whether it is "other writ of process" under (a.5) isn't settled by the text. Under the process reading, $36 is $1 over. Under the other reading, no paragraph names it, so it is for the courts.

   The table's "Demand for Possession $35.00" is the same kind of landlord paper. It is within (a.5) under the first reading and unnamed under the second. The row rightly doesn't call it a conflict, and nothing needs adding.

   Keeping $20 on an unserved notice: (b.5) is limited to "a return on a summons", so even under the process reading no paragraph sets it. "For the courts" is right.
5. **`crt-co-montezuma-sheriff-eviction-papers`.**
   - **"Over age 15".** Yes, it is a conflict for the summons. 13-40-112(1) has the summons served "by personal service as in any civil action", which brings in Rule 304(d)(1): abode service with a family member "eighteen years or older", at the usual place of abode. Fifteen is 13-40-108(1)'s age, for notices only.
   - **Returns course.** Yes, it is right. The Civil Division page says the sheriff will "mail the Return of Service back to you". Rule 355(b) requires the court to be "satisfied that service is complete pursuant to C.R.S. 13-40-112". So the landlord files the return, checks it shows service at least 7 days before the return date, and confirms it is in the file.
   - **Two fixes.** The notice periods need their exceptions, and the notice step needs the victim-survivor course (finding below).
6. **`crt-co-montezuma-sheriff-writ`.**
   - **The $165.** Yes, the readings are sized right. (gg) allows actual expenses up to $200 for "service and execution" together, plus transportation once per location, and only after a detailed accounting. So $165 fits only as far as the accounting shows it. More than $200 in all for two hours or less doesn't fit. "Non-refundable even if the tenant vacates" fits only as far as the accounting shows that much actual expense for service. 30-1-116(1) lets the sheriff collect in advance "if the same can be ascertained", so paying the $165 up front and then asking for the accounting is a sound course.
   - **"Considered abandoned".** It is right to say only that 13-40-122 doesn't say it. But the `rule` currently says "no statute", which is wider than what was read (finding below).
7. **`crt-co-montezuma-sheriff-collection-fees`.**
   - **Certificates of purchase and redemption.** Yes, both are rightly called conflicts. On a sheriff's sale of real estate, the certificate of purchase is the certificate issued at the sale before the deed, which is (s)'s "certificates of sale previous to execution of deed" (up to $30). (ff) is "executing certificate of redemption" (up to $30).
   - **Demand for payment.** Yes, the $30 is rightly conditional on (i), which is limited to demand "on executions when payment is not made" ($1).
   - **Thresholds.** Checked: 1% of $4,000 = $40 ((x)), and 6% of about $667 = $40 ((y); 5% of $500 is only $25).
8. **`crt-co-montezuma-sheriff-faq-outdated`.** Yes, a row is the right shape. The page states periods, fees and steps a landlord could act on, and the row points to the VERIFIED statewide rows rather than restating them. Two of its current-law statements are narrower than those rows and the statute (finding below). The rest are no wider:
   - the 7-to-14-day return;
   - the 7-to-10-day trial, with exceptions;
   - the 48 hours plus the 10- or 30-day wait;
   - 1303(1);
   - 107's 91/28/21/3/1 days;
   - 13-6-411.5's venue, read whole;
   - the $7,500 limit (13-6-403(1)(a)).
9. **`crt-co-montezuma-closures`.** Yes, the examples are right. January 1, 2027 is a Friday, so December 25, 2026 is a Friday and December 24 a Thursday; December 26 and 27 are Saturday and Sunday. Counting forward from a last day of December 24 or 25 lands on Monday, December 28. Counting back lands on Wednesday, December 23. December 24 counts as a closed day under 306(a)'s "any other day except Saturday or Sunday when the court is closed", which reaches "any applicable statute" (13-40-112(3)).
10. **OCR quotes.** Yes, they match the images I compared (listed above). Every quoted run avoids the misread "22nd".

---

## FINDINGS

### crt-co-22jd-which-orders-govern: MINOR ("none sets eviction or small claims procedure")

The listing items, titles and dates match `cjo-list-p0/p1.txt` (18 items). 2023-05, 2010-04 (Dolores filings to Dove Creek, "will not be accepted at the Montezuma District Court location"), 2026-01 and CJD 26-01 are rightly kept to notes or to "read, no row". The search result and the county page's lack of local rules match.

One gap. "None sets eviction or small claims procedure" doesn't fit two orders this unit relies on:
- 2024-09's paragraph E lists "Eviction hearing or trial (except jury trials)".
- 2026-02 rejects proposed writs of restitution and wrong dates on a summons.

The row's own pointer list says so.

Replace:
> (2010 to 2026), and none sets eviction or small claims procedure.
with:
> (2010 to 2026); none is an eviction or small claims order, though 2024-09 (Webex) and 2026-02 (paper filings) reach eviction and small claims cases as their rows say.

### crt-co-22jd-ao-2024-09-webex: OK

Paragraphs A to F and K to N match the OCR and `p-2`. The statute and rule text (113.5(1)(a), (2), 113(4)(c), 343(i)) is right. The conflicts are limited to residential county court evictions, and the statute controls. The return point is conditional, and the course works under both readings (question 1). The criminal paragraph J is rightly kept to notes.

### crt-co-22jd-ao-2026-02-paper-filings: MINOR (item 9 shortened; course leaves out vacated, set-aside and satisfied judgments)

The opening sentence (read on `p-1`), the represented-party line, the counter/mail/courier sentence, the twelve items and the exceptions match. 113.5(1)(b) and (e) are right. Two gaps:
- **Item 9.** On `p-3` it also lists "Incorrect form of garnishment used, (incorrect type of writ not using a JDF form is not a reason for rejection)" and "Filing a garnishment where the judgment has been satisfied, set aside, or stayed". The row's list leaves both out. The notes discuss the first.
- **The course.** Item 8 rejects a proposed writ where the judgment is stayed, "vacated or set aside", and item 9 rejects a garnishment where the judgment is "satisfied". The course names only a stay.

Replace:
> or the creditor's signature missing)
with:
> or the creditor's signature missing; also an incorrect form of garnishment, or a garnishment filed where the judgment has been satisfied, set aside or stayed)

Replace:
> and don't ask for a writ of restitution, garnishment or execution while the judgment is stayed;
with:
> and don't ask for a writ of restitution, garnishment or execution while the judgment is stayed, vacated or set aside, or for a garnishment once the judgment is satisfied;

### crt-co-22jd-ao-2018-03-weapons: MINOR (screening exemption read as a weapons exemption)

The quoted runs match the OCR and `p-2`. 18-12-105.3(1)(b)-(c), (2), (3), (4)(b) and (5), and 214(3.5)(b), read whole, are stated rightly. The firearm conflict is sized right (question 3).

One misstatement. The row says "Exempt: judges, probation officers and court staff using the keyed entrances, court security officers, and peace officers in uniform ...". The order exempts judges, probation officers and staff only "from the requirement of a screening" when they use keyed entrances. The weapons sentence is "No person other than as exempted below, may enter ... with any type of weapon". What follows below is "Court Security Officers and peace officers who are in uniform and present on official business ... may retain their weapons with notice to court security officers." Under the statute, court personnel are exempt only "in the performance of their official duties as part of the lawful and common practices of a legal proceeding" (105.3(2)(d)).

Replace:
> Exempt: judges, probation officers and court staff using the keyed entrances, court security officers, and peace officers in uniform on official business (out-of-uniform peace officers declare, show identification and wear a badge), but not a peace officer attending a case in which the officer has a personal interest.
with:
> Judges, probation officers and court staff who use the keyed entrances are exempt from screening (not from the weapons rule); court security officers and peace officers in uniform on official business may keep their weapons with notice to court security (out-of-uniform peace officers declare, show identification and wear a badge), but not a peace officer attending a case in which the officer has a personal interest.

### crt-co-22jd-ao-2019-01-devices-food: MINOR (2018-04's exemption request)

2019-01's paragraphs 1 to 5, its sanction and its date match `p-1`, and 2018-04 matches its OCR. One point. The row says "with written requests for others to the Chief Judge or at the Clerk's window". 2018-04 says "Anyone seeking an exemption for a specific function can do so by submitting a written request to the Chief Judge or the Clerk at the Clerk's window."

Replace:
> with written requests for others to the Chief Judge or at the Clerk's window
with:
> and an exemption for a specific function may be requested in writing to the Chief Judge or to the Clerk at the Clerk's window

### crt-co-montezuma-clerk-filing: OK

The following all match the saved pages and 2025-01's image:
- the address, phone, fax, email and clerk;
- the hours (location page, county page, 2025-01);
- the Collections page's "Monday - Friday: 8 a.m. - 5 p.m.";
- the statewide e-filing lines.

113.5(1)(b), (e) are right, and the fee-waiver point is left to the courts. The course keeps Logan round 1's fix: later eviction papers may be e-filed, and with a fee waiver they go at the counter or by mail.

### crt-co-montezuma-closures: OK

The county page's closure lines and 2025-01 (`p-1`) match. 24-11-101(1), 24-11-110 and 306(a) are stated rightly. The date arithmetic is right (question 9).

### crt-co-montezuma-remote: OK

The virtual page's prior-approval sentence, the meeting codes, the county page's 48-hour line and the statutes match. The conflict is limited to residential county court evictions, and the statute controls. The course uses JDF 105, which also meets the county page's 48 hours.

### crt-co-montezuma-returns-not-published: OK

The following match:
- "No results found.";
- the judges' and magistrate's listings;
- 2024-08's three conditions (OCR; "lan" rightly not quoted);
- 13-40-111(1), 112(3), 113(4)(a);
- Rule 312(a) (with the 312.5 and 304(e) exceptions);
- Rule 338(b)-(c);
- 13-71-144(1)(b)-(c) (both fee versions).

The course's jury step is the cautious reading, as in Morgan.

### crt-co-montezuma-self-help: OK

The two coordinator names, the shared phone, the hours, the facilitator, the collections investigator and the Find a Mediator and Request an Interpreter links (`montezuma-county.links`) match. The interpreter step matches the VERIFIED Morgan row.

### crt-co-montezuma-mediation-not-published: OK

13-40-110(1)(a)(I)-(III) and (d) are stated in full. 2023-05 is rightly limited to the post-decree family motions. The course follows the corrected Logan and Morgan wording.

### crt-co-montezuma-sheriff-service-fees: OK

Every fee line, the payment types, the cover-letter items, the 10 business days, the $20 retained and the mailed return match `sheriff-civil.txt` and `sheriff-civil-fees.txt`. (a.5), (b.5), (c.5), (d.5), (h.5)(I)-(II), (2), 105.5(1), 106(1), 109 and 116(1) are quoted rightly. Both $36.00 readings are fair (question 4). The 105.5 step is limited to papers served at the same time and place.

### crt-co-montezuma-sheriff-eviction-papers: MINOR (notice periods stated without their exceptions; victim-survivor notice step missing from the course)

The page lines match `sheriff-writ.txt` and `sheriff-civil.txt`. 108, 110(3.5), 111(1), 112, 115(1)-(2), 304(b)(2), (c), (d)(1), 355(a)-(b) and 515(a) are right. 355(a) is properly limited to money cases and small claims, the Morgan round 1 fix. The summons point and the returns course are right (question 5). Two gaps:
- **Notice periods.** "For a residential tenancy ten days for unpaid rent or a breach" leaves out exceptions:
  - 13-40-104(1)(d) and (e) give three days for an employer-provided housing agreement and five days for an exempt residential agreement.
  - 107.5(4) ends a tenancy "effective three days after service of written notice to terminate tenancy" for a substantial violation (104(1)(d.5)).

  So the page's "3 ... days" is lawful in some cases. The VERIFIED crt-co-demand-nonpayment-period and crt-co-demand-breach-period rows state the exceptions. The course ("use the period the law sets") stays safe, but the statement is narrower than the statute.
- **Notice service course.** The rule states 108(2): for a victim-survivor tenant, the landlord makes all reasonable efforts at personal service, then after three attempts posts the notice and also sends it by certified mail or a courier with proof of delivery. The course's notice step ("posting only after trying in person on two separate days") doesn't carry this over. Only the summons step mentions victim-survivor notice.

Replace:
> for a residential tenancy ten days for unpaid rent or a breach (13-40-104(1)(d)-(e); crt-co-demand-nonpayment-period, crt-co-demand-breach-period)
with:
> for a residential tenancy ten days for unpaid rent or a breach (three days for an employer-provided housing agreement and five days for an exempt residential agreement) (13-40-104(1)(d)-(e); crt-co-demand-nonpayment-period, crt-co-demand-breach-period), and three days' notice to terminate for a substantial violation (13-40-104(1)(d.5), 13-40-107.5(4); crt-co-substantial-violation-notice)

Replace:
> and posting only after trying in person on two separate days;
with:
> and posting only after trying in person on two separate days; if a tenant has given you victim-survivor notice, make all reasonable efforts to hand that tenant the notice, and after three failed attempts post it and also send it by certified mail or a courier with proof of delivery;

In `citation`, replace:
> 13-40-104(1)(d)-(e), 13-40-108(1)-(2)
with:
> 13-40-104(1)(d)-(e), 13-40-107.5(4), 13-40-108(1)-(2)

### crt-co-montezuma-sheriff-writ: MINOR ("no statute calls ... 'abandoned'" is wider than what was read)

The page lines and the fee lines match. 13-40-115(3), 122(1)(a)-(c), (a.5), (2)-(4) (all read whole), (gg), (1.5), (2), 106(1) and 109 are stated rightly, with (2.5)'s pets. The (gg) readings are sized right (question 6). One point. The `rule` says "(5) no statute calls property removed at an execution 'abandoned'". The notes say only 13-40-122 was read for it ("no other statute was read for it, so the row says only that 13-40-122 doesn't say it"). The `rule` should match the notes.

Replace:
> (5) no statute calls property removed at an execution 'abandoned':
with:
> (5) 13-40-122, which governs the writ and the tenant's removed property, doesn't call that property 'abandoned', so don't rely on the page's line:

### crt-co-montezuma-sheriff-collection-fees: OK

Every line matches the fee table. (a.5), (f), (g), (i), (j), (k), (l), (m), (r), (s), (t), (x), (y), (z), (ee) and (ff) are stated rightly. The conflicts and conditional lines are sized right (question 7), with the statute controlling.

### crt-co-montezuma-sheriff-faq-outdated: MINOR (current periods narrower than the statute and the VERIFIED rows)

Every FAQ statement quoted matches `sheriff-civil-faqs.txt`. The return, trial, writ, 1303, 107, venue and $7,500 statements are right (question 8). One gap, as in the eviction-papers row:
- "A residential demand for unpaid rent gives ten days" and "ten days to comply" leave out the employer-provided (three days) and exempt residential (five days) exceptions.
- "Termination without a further cure only for a repeat of the same violation" leaves out 107.5(4): a substantial violation ends the tenancy three days after a notice to terminate, with no cure.

The FAQ's "Even if the tenant remedies the situation" is still wrong for an ordinary breach, which the row rightly says.

Replace:
> a residential demand for unpaid rent gives ten days (13-40-104(1)(d); crt-co-demand-nonpayment-period), and a residential compliance notice for a breach gives ten days to comply, with termination without a further cure only for a repeat of the same violation (13-40-104(1)(e)-(e.5); crt-co-demand-breach-period)
with:
> a residential demand for unpaid rent gives ten days (three for an employer-provided housing agreement, five for an exempt residential agreement) (13-40-104(1)(d); crt-co-demand-nonpayment-period), and a residential compliance notice for a breach gives ten days to comply (with the same exceptions), with termination without a further cure only for a repeat of the same violation (13-40-104(1)(e)-(e.5); crt-co-demand-breach-period) or, on three days' notice to terminate, for a substantial violation (13-40-104(1)(d.5), 13-40-107.5(4); crt-co-substantial-violation-notice)

In `citation`, replace:
> 13-40-104(1)(d)-(e.5), 13-40-107,
with:
> 13-40-104(1)(d)-(e.5), 13-40-107, 13-40-107.5(4),

### crt-co-montezuma-sc-not-published: OK

The search result, the sheriff's line and fees, 13-6-410, and Rules 504(a), 507, 511(b) and 515(a) are right. Rule 504(a) is now cited for service, the Morgan round 1 fix. The remote statement fits 2024-09 (a small claims trial isn't on paragraph E's list). The course checks venue first and points lesson 6 to the statewide venue rows.

---

## Contact edits (apply by hand to `court-contacts-CO.csv`)

I checked the 8 Montezuma and 22nd JD contact rows against the saved pages. The following all match:
- the address, phone, fax, email and hours (location page, county page, 2025-01);
- the Clerk of Court, judges, magistrate and court executive (Judges and Staff);
- the coordinator's two names and shared number, and the facilitator;
- the Collections D22 lines (Montezuma in-person payments "Monday - Friday: 8 a.m. - 5 p.m.", Pay-by-Phone 970-565-1111, 22Collections@);
- 2010-04's Dove Creek address (409 North Main);
- the sheriff's address, phone, fax, fees, payment types, cover-letter items, 10 business days and mailed return.

Two edits:
1. **22nd Judicial District, District Court, `self_help`, `notes`.** The field is cut off mid-address. It ends "names Amy Harris (amelia." Replace that ending with "names Amy Harris (amelia.harris@judicial.state.co.us) at the same number."
2. **Montezuma County Court, `sheriff_civil`, `notes`.** After "Civil Administrative Assistant Samantha Shaffer (970-564-4987).", add "Civil Deputy Tanner Taft (970-564-4988)." Both are listed on every sheriff civil page. This one is optional.
