# Independent check, round 1: Logan County Court, Small Claims Division, 13th JD (two orders)

Staging file: `legal-tracker/research/staging/court-logan.csv` (13 rows, all NEEDS_REVIEW). I checked it on 2026-12-04 from disk only. I fetched nothing and edited nothing but this report. I didn't draft the rows. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 13 checked. OK 5, MINOR 6, SERIOUS 2** (18 edits).

The two SERIOUS findings:
- **crt-co-logan-clerk-filing:** the course tells a self-represented landlord they "may" e-file later papers in an open eviction. The 13th JD's order 2021-17, which the row itself quotes, says self-represented parties "shall e-file" in a case class open to them, and clerks "shall refuse" papers that don't follow it. Eviction cases are open to them. A paper filing could be refused.
- **crt-co-logan-sheriff-eviction-papers:** the row leaves the sheet's "Abode" undefined, and says "Post Abode" fits "only within" the posting conditions. C.R.C.P. 304(d)(1) is saved on disk. It makes leaving the papers at the usual place of abode with a family member 18 or older a form of personal service, which 13-40-112(1) allows "as in any civil action" with no diligent-effort condition. So the conflict is sized wider than the texts. The victim-survivor step also doesn't warn that abode service may not be "personal service to the defendant". The notes cite a subsection that doesn't exist: 304(c)(1)(B).

What I did:
- **Quotes.** I used my own script, not the drafter's. Each quote is split on `[...]`, NFKC folded, curly quotes and dashes folded, whitespace collapsed. The sources were every file in `courts/logan/txt/` and `courts/logan/ocr/`, and the Douglas copy of the statewide E-Filing for Non-Attorneys page. I also used every `rules/lexis/` file cut at its first "Annotations"/"ANNOTATION" line. The statutes were C.R.S. 2026 titles 13, 24, 30 and 38, with page headers removed and every ANNOTATION block cut to the next section heading.
  - **All 141 pieces were found in page, order, sheet, rule or statute text, and each piece's hits match the source its row cites.** For example, the 13-40-113.5 pieces are found only in title 13, the 312(a) piece only in `crcp-312.txt`, and the 306(a) pieces only in `crcp-306.txt` (and its twin `crcp-6.txt`).
  - Four planted pieces were all caught: $45.00 for the FED summons's $35.00; 5:00 p.m. for the 4:00 close; "ten days" for 13-40-112(3)'s seven; and the title 30 annotation line "This section is penal and must be".
  - I then applied this report's 18 edits to a scratch copy. Every "old" text occurs exactly once in its row and field. All 143 pieces of the fixed rows are found the same way, including the two new ones: 304(d)(1) only in `crcp-304.txt`, and 122(1)(a.5) only in title 13.
- **Table columns.** I compared the Civil Pricing Sheet's two page images (`ocr/sheriff-civil-pricing/p-1.png`, `p-2.png`) with the text layer cell by cell for every line the rows use: the FED summons ("Personal/Post Abode", "No more than 14 days/No less than 7 days prior"), "Summons, Complaint, Answer", small claims, notices to quit and vacate, the subpoena, the writ ("$35.00 + Move / out", "Post", "ASAP"), the collection lines and the mileage table. All match. The Attachment 1 map (`ocr/media-21153/p-3.png`, `q-3.png`) shows the red area east of the building, if north is up as on a Google Maps default. It is a paved area with vehicles parked on it, beside the "Logan County District Court" and "13th Judicial District Probation Office Sterling" labels.
- **Higher law read today** in the official 2026 text, with annotations cut:
  - C.R.S. 13-40-108 (whole); 110(1) (whole) and (3), (3.5); 111(1) and (4)(c); 112 (whole); 113(4) (whole); 113.5 (whole); 122(1) (whole) and (2).
  - C.R.S. 24-11-101 (whole) and 24-11-110.
  - C.R.S. 30-1-104(1) (every paragraph from (a) to (gg)) and (2); 105.5; 106(1); 109; 116(1).
  - C.R.C.P. 304 ((a) to (f); rule text), 306(a), 312(a), 355(a)-(b), 504(a)-(b), 507, 511(b) and 515(a), rule text only.
  - 13th JD Administrative Order 2021-17 (second amended), read in full from the pilot's saved PDF (`courts/kit-carson/ao-2021-17-2nd-amended-efiling.pdf`).
  - Orders 15-02 and 2026-1, read in full from the saved text.
- **Pointer ids.** Every `crt-`, `co-` and `edu-` id in `rule`, `notes`, `citation` and `lease_row` exists (machine-checked). The 77 outside the staging file are all VERIFIED; the 10 others are rows of this staging file.
- **Consistency with VERIFIED rows.** I compared the Otero, La Plata, Kit Carson and Alamosa sheriff, self-help, clerk and closure rows.
  - The notice-of-levy and release lines are measured against (a.5), as in the Otero and La Plata collection rows.
  - The $5.00 notary charge is left to the courts, as Kit Carson's $2 charge is.
  - The (gg) accounting and the "for the courts" check tender match the Otero and La Plata writ rows.
  - The interpreter step matches the Otero, Alamosa and Montrose self-help rows.
- **Conflicts.** Each is sized no wider than the texts, except the "Abode" sizing above. No lower layer switches off a higher one; where the texts don't mesh, the row quotes both and says the statute controls:
  - remote approval against 113.5(1)(a), limited to residential county court evictions;
  - e-filing against 113.5(1)(b), (e) for the tenant, with the fee-waiver bar left to the courts;
  - the return fee and postage against (a.5) and (2), conditional on actual expenses;
  - "+ Move out" against (gg), conditional;
  - the $75.00 Notice of Levy, conditional between (j) and (a.5);
  - posting against 112(2) and 108.
- **The clerk; plain words.** No row sends the landlord to the clerk for an answer or tells them to research the court. 15-02's "contact the Clerk of Court" is quoted as the order's own route, and the course uses its other route, a motion. `rule` carries no process words beyond row ids. Every row's notes still say "no independent check yet"; the round 1 note goes in when the edits are applied.

**The drafter's six questions:**
1. **Service fees (return fee and postage).** Yes, the point is sized right. (a.5) is "serving and returning", actual expenses capped at $35. (2) excludes mileage from actual expenses, and (h.5) is mileage only. So a return fee and postage inside the town fee fit only if they and the $35.00 together stay within actual expenses up to $35. It is also right not to treat the town fees as a zone structure. The sheet prices them as a round trip at $0.55 a mile, a per-mile basis, and no resolution was read. The row gives 105.5(2) conditionally. One fix: the row's (h.5) summary drops "during a sheriff's operational period".
2. **Collection fees ($75.00 Notice of Levy).** Yes, it is rightly left conditional. The sheet has no writ of execution or levy line, so the $75.00 may be the levy under (j). If it is only service of a notice, the VERIFIED Otero and La Plata rows measure it against (a.5)'s $35, and so does this row.
3. **Eviction papers ("No more than 14 days/No less than 7 days prior"; "Abode").** The timing column is read fairly as the service window. It is not right to leave "Abode" undefined: 304 is on disk, and abode service is in 304(d)(1). That is a SERIOUS finding, below.
4. **15-02 (devices).** Yes, the use bar is rightly confined to the court's areas. Operative paragraph 10, not only recitals 10 and 12, leaves other officials' authority over "other portions of courthouses occupied or directly controlled by such officials" unaffected. The notes should cite it. Treating 15-02 as in force is justified: it is still listed, no listed order rescinds it, and 2026-1 doesn't touch devices.
5. **2026-1 (security zones).** The east-side description is fair as the map shows it, and the aerial image also shows the area as paved parking. That is worth saying, since the order's recital is about parking areas. The posting and signage sentences should be stated as the order states them: "will be" posted, and law enforcement "shall enforce".
6. **Closures (December 24 example).** It is right. December 25, 2026 is a Friday, so December 24 is a Thursday. Counting back from a closure day under 306(a)(1) lands on Wednesday, December 23, which is not a Saturday, Sunday or legal holiday. That course is safe whether or not a half-day closure counts.

---

## FINDINGS

### crt-co-13jd-ao-2026-1-security-zones: MINOR (posting stated as done; zone surface)

The order's text is quoted rightly and the recital, dates and chief judge's amendment power match. Two points:
- The order says a copy "will be prominently posted", signage "will be prominently posted" and law enforcement "shall enforce", but the row states each as already done.
- The map shows the red area as paved, with vehicles parked on it. Saying so helps a landlord, since the order's recital speaks of "unfenced court facility parking areas".

Replace:
> The order is posted throughout the court facility, signs in the zones tell unauthorized people not to enter, local law enforcement enforces it,
with:
> The order says a copy will be posted throughout the court facility, signs in the zones will tell unauthorized people not to enter, local law enforcement shall enforce it,

Replace:
> is an unlabeled area beside the building's east side,
with:
> is an unlabeled area beside the building's east side, which the aerial image shows as paved, with vehicles parked on it,

### crt-co-13jd-ao-2015-02-devices: MINOR (notes: operative paragraph 10)

The order was read in full. Paragraphs 1-3, 4's second sentence, 7, 8, 9, 10, 13 and recital 15 are restated rightly, and the course (a timely motion, printed copies) is sound. The confinement to the court's areas rests on operative paragraph 10 as well as recital 12, and the notes should say so.

In `notes`, replace:
> so the row confines the use bar to the court's areas.
with:
> and the order's paragraph 10 leaves other officials' authority over 'other portions of courthouses occupied or directly controlled by such officials' unaffected, so the row confines the use bar to the court's areas.

### crt-co-logan-clerk-filing: SERIOUS (course says "may e-file"; 2021-17 says "shall")

The address, hours, phone, fax, email and clerk all match the county, location and Judges and Staff pages. The statewide page's three lines and 13-40-113.5(1)(b), (e) are right.

The course's last step is wrong for the landlord. 2021-17 (second amended), read in full, applies to "any other district court or county court case class for which electronic filing (e-filing) is or becomes available". It says "As CCE and e-filing are or become available to pro se parties for any district court or county court case classes, pro se parties shall e-file all pleadings, motions, briefs, exhibits, and other documents using CCE", and "Clerks of court shall refuse pleadings or documents not conforming to this Order." It also says "All returns of service shall be filed electronically with the court."

Eviction cases are open to self-represented parties, as the row's own statewide lines say, and the VERIFIED `crt-co-kc-ao-2021-17-efiling` says such parties "must e-file in it". 13-40-113.5(1)(b) is permissive for the landlord and (e) protects only the tenant's paper filing, so nothing above the order lifts the duty for a landlord. Told "may", a landlord could file a paper motion or return and have it refused. With a fee waiver, CCE isn't available to them, and the order's "Otherwise, pro se litigants may continue to file documents in paper format" lets them file on paper.

Replace:
> once an eviction is open you may e-file later papers through E-Filing for Non-Attorneys, and with a fee waiver be ready to file on paper.
with:
> once an eviction is open, e-file your later papers, the return of service included, through E-Filing for Non-Attorneys, since the 13th JD's order has self-represented parties e-file in a case class open to them and clerks refuse papers that don't follow it (crt-co-kc-ao-2021-17-efiling); with a fee waiver, which the statewide page says bars e-filing, file on paper.

In `citation`, replace:
> C.R.S. 13-40-113.5(1)(b), (e)
with:
> 13th JD Administrative Order 2021-17 (second amended, October 19, 2023); C.R.S. 13-40-113.5(1)(b), (e)

### crt-co-logan-returns-not-published: OK

The search result, the county judge and the magistrate listing match. The row states 13-40-111(1), 112(3), 113(4)(a) (via the pointers, "with the statute's exceptions") and C.R.C.P. 312(a) in full, including the 304(e) exception as 312 words it. 2019-A's Logan, Morgan and Washington initial-FED-hearing line matches the VERIFIED row. Nothing sends the landlord to the clerk.

### crt-co-logan-remote: OK

The page's lines match. 13-40-113.5(1)(a) (including the 48-hour discretion), 113(4)(c) and 113.5(2) are complete, and the conflict is limited to residential county court evictions, with the statute controlling. Outside those cases, the approval rule and co-cjd-23-03-trials-in-person are rightly applied.

### crt-co-logan-closures: OK

The hours and the three half-day closures match the page. 24-11-101(1)'s holiday list, its appointed-day clause and (2)'s continuance are right, and so are 24-11-110 and 306(a)(1)-(2). The question whether a half-day closure counts is left to the courts, with a course that works either way. The December 23 example is right (question 6).

### crt-co-logan-self-help: MINOR (2026 clinic dates have passed)

The Sherlock text, hours, phone and email, coordinator, childcare line, Call4All flyer and the judgment clinic column all match. Both flyers are 2026 schedules. The Call4All flyer's last date is November 18 (with "DEC. 2026 - NO CLINIC"), and the judgment clinic's last listed date is December 2. As of the row's December 4 check, no listed session remains, and the row reads as if they recur.

Replace:
> (no clinic in December 2026)
with:
> (the flyer lists 2026 dates only, the last November 18; no clinic in December 2026)

Replace:
> on the first Wednesday of the month at 5:30 p.m. by Zoom,
with:
> on the first Wednesday of the month at 5:30 p.m. by Zoom (its 2026 list's last date was December 2),

### crt-co-logan-mediation-not-published: OK

13-40-110(1)(a)(I)-(III) and (d) are stated in full for a landlord's filing; (b) and (c) are rightly left to the statewide rows, as the notes say. The county page links only Find a Mediator, and no listed order is on mediation. The course follows the court's papers.

### crt-co-logan-sheriff-service-fees: MINOR ((h.5) condition dropped; co-tenants served together)

The sheet's lines, payment terms, mileage table, mileage note, notary line and three-attempt line match the page images. (a.5), (b.5), (c.5), (2), 105.5(1)-(2), 106(1), 109 and 116(1) are right, and so is the conflict sizing (question 1). Two gaps:
- The (h.5)(II) summary drops "during a sheriff's operational period" (the condition the VERIFIED Otero row turns on).
- The course's several-papers step leaves out 105.5(1)'s second case, papers served on different persons at the same time and place in the same action. That is the usual case of co-tenants served together at the rental.

Replace:
> and charged once regardless of the number of attempts ((h.5));
with:
> and charged once regardless of the number of attempts during a sheriff's operational period ((h.5));

Replace:
> for several papers on one tenant in the same case, expect $10.00 for each paper after the first;
with:
> for several papers on one tenant in the same case, or papers served on several tenants at the same time and place, expect $10.00 for each paper after the first;

### crt-co-logan-sheriff-eviction-papers: SERIOUS ("Abode" left undefined; conflict sized too wide; victim-survivor step)

The sheet's cells match the page image. The form's lines and the mailing address match. 13-40-108 (whole), 111(1), 112(1)-(3), and C.R.C.P. 355(a)-(b) and 515(a) are right, and reading the timing column as the service window is fair (question 3).

But "Abode" is left undefined, though C.R.C.P. 304 is on disk (`rules/lexis/crcp-304.txt`). Its rule text says personal service is "Upon a natural person whose age is eighteen years or older by delivering a copy thereof to the person, or by leaving a copy thereof at the person's usual place of abode, with any person whose age is eighteen years or older and who is a member of the person's family" (304(d)(1)). 13-40-112(1) allows an eviction summons to be served "by personal service as in any civil action", and 112(2)'s diligent-effort condition applies only to posting. So the row's "The sheet's 'Personal/Post' and 'Post Abode' fit only within those conditions" sizes the conflict wider than the texts.

The victim-survivor step also needs care. 112(1) allows "only ... personal service to the defendant who provided the written or actual notice", and whether abode service is that is for the courts. The cautious course is delivery to that tenant in hand, but the row's "so only personal service is made" could be met by abode service.

The notes cite "C.R.C.P. 304(c)(1)(B)". In the current rule, (c) is who may serve, and abode service is (d)(1). The rule also cites C.R.C.P. 504 without listing it in `citation`. 504(a)-(b) (15 days; personal service under 304(c), (d) and (e)) supports the sheet's "Rule 304" and "15 days". Last, the course's last step should e-file the return, under 2021-17's "All returns of service shall be filed electronically with the court" (see the clerk-filing finding).

Replace:
> The sheet's 'Personal/Post' and 'Post Abode' fit only within those conditions; the statute controls.
with:
> The sheet's 'Abode' is read as service at the usual place of abode: personal service on a person 18 or older includes leaving a copy at the person's usual place of abode with a member of the person's family who is 18 or older (C.R.C.P. 304(d)(1)), so abode service of an eviction summons is personal service 'as in any civil action' under 13-40-112(1), and 112(2)'s diligent-effort condition applies only to posting; whether abode service is 'personal service to the defendant' for a tenant who has given victim-survivor notice is for the courts. The sheet's posting ('Post') fits only within 13-40-112(2)'s and 13-40-108's conditions; the statute controls.

Replace:
> tell the sheriff in writing on the form if a tenant has given you victim-survivor notice, so only personal service is made;
with:
> tell the sheriff in writing on the form if a tenant has given you victim-survivor notice, and ask that the papers be handed to that tenant in person, not left at the home with someone else and not posted;

Replace:
> check the date and manner of service and file it with the court before the return date;
with:
> check the date and manner of service and e-file it before the return date (returns of service are e-filed under crt-co-kc-ao-2021-17-efiling; on paper if you have a fee waiver);

In `quote`, replace:
> may require the plaintiff to present sufficient evidence to support the plaintiff's claim.
with:
> may require the plaintiff to present sufficient evidence to support the plaintiff's claim. [...] Upon a natural person whose age is eighteen years or older by delivering a copy thereof to the person, or by leaving a copy thereof at the person's usual place of abode, with any person whose age is eighteen years or older and who is a member of the person's family

In `citation`, replace:
> C.R.C.P. 312(a), 355(a)-(b), 515(a)
with:
> C.R.C.P. 304(d)(1), 312(a), 355(a)-(b), 504(a)-(b), 515(a)

In `notes`, replace:
> 'Abode' isn't defined; under C.R.C.P. 304(c)(1)(B) leaving papers at the usual place of abode with a family member 18 or older is personal service in a civil case, but 304 wasn't read for this row, so the row states only 13-40-112's posting conditions.
with:
> 'Abode' isn't defined on the sheet; the row reads it as abode service under C.R.C.P. 304(d)(1) (rules/lexis/crcp-304.txt, rule text only, read 2026-12-04 in round 1; the draft's notes had cited 304(c)(1)(B), but (c) is who may serve). C.R.C.P. 504(a)-(b) (15 days; personal service under 304(c), (d) and (e)) read from the saved Lexis page, rule text only.

### crt-co-logan-sheriff-writ-fee: MINOR (victim-survivor 30-day wait missing from "ASAP")

The writ line matches the page image ("$35.00 + Move / out" in one cell). (gg), (2), 106(1), 109 and 122(1)(a)-(b) are right, and the "+ Move out" conflict is rightly conditional, as in the VERIFIED Otero and La Plata rows. The row reads "ASAP" as "as soon as those limits allow", but its list of limits leaves out 122(1)(a.5): a writ concerning a tenant who asserted the victim-survivor defense with the required documentation "must not be executable for thirty days after entry of judgment". The notes point to crt-co-writ-timing for it, but the rule's own timing sentence should be complete.

Replace:
> (30 days where the writ says the tenant receives SSI, SSDI or Colorado Works cash assistance, with the statute's exceptions)
with:
> (30 days where the writ says the tenant receives SSI, SSDI or Colorado Works cash assistance, with the statute's exceptions, and 30 days where a tenant who asserted the victim-survivor defense gave the required documentation, 13-40-122(1)(a.5))

In `quote`, replace:
> until at least ten days after entry of the judgment;
with:
> until at least ten days after entry of the judgment; [...] If the writ of restitution is granted by the court, the writ must not be executable for thirty days after entry of judgment and must be executed by the officer in the daytime between sunrise and sunset.

### crt-co-logan-sheriff-collection-fees: MINOR ("no line for a commission" isn't so)

The lines match the page image. (a.5), (f), (g), (j), (m), (r), (s), (t), (z), (ee) and (ff) are stated rightly, and the Notice of Levy is rightly conditional (question 2). The sheet does have a commission line: "Foreclosure Sale Commission $100.00". What it lacks is a commission on a judgment sale or collection. Its lack of a writ of execution line is also what makes the Notice of Levy's reading open.

Replace:
> It has no line for a writ of garnishment or for a commission.
with:
> It has no line for a writ of garnishment or a writ of execution, and no commission line for a judgment sale or collection (its one commission line is for foreclosure sales).

### crt-co-logan-sc-not-published: OK

The search result, the Sherlock line and the sheet's small claims line match. C.R.C.P. 507, 511(b) (with the "at least seven days" reading the VERIFIED row uses), 515(a) and C.R.S. 13-6-410 are right, and the statewide pointers all exist and are VERIFIED. Lesson 6 is carried by the venue rows. Paper filing at the counter is consistent with the statewide page, which opens e-filing for self-represented parties only in DR and eviction cases.
