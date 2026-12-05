# Independent check, round 1: Delta County Court, Small Claims Division, 7th JD (two orders)

Staging file: `legal-tracker/research/staging/court-delta.csv` (12 rows, all NEEDS_REVIEW). I checked it on 2026-12-05 from disk only. I fetched nothing and edited nothing but this report. I didn't draft the rows. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 12 checked. OK 7, MINOR 5, SERIOUS 0** (16 edits in staging, plus 2 contact edits to apply by hand).

No SERIOUS findings. The five MINOR findings:
- **crt-co-7jd-ao-2003-02-weapons:** the row says Delta's court "shares the courthouse with county offices". The page says only that the county offices are "within the building complex". The row also says the statute reaches "anywhere in a building used for court proceedings". 18-12-105.3(1)(c) reaches "A courthouse", and in any other building only the "portion of a building used for court proceedings". The course is cautious and stays.
- **crt-co-delta-sheriff-service-fees:** the row reads "regardless of how many attempts are actually made" as charging for attempts not made. Read with the same paragraph's refund sentence and the request form, it most naturally means a charge for each day of attempts. The co-tenant $10 step also drops 105.5's "same time and place". The notes still say the request form wasn't read.
- **crt-co-delta-sheriff-eviction-papers:** the course says "file the copy you receive". For a Delta case the sheriff forwards the return to the court and mails the landlord only "the statement". The notes still say the Chrome pages weren't read.
- **crt-co-delta-sheriff-writ-fee:** the row says "a county may not contract out the execution of a writ". 30-1-104(1.5) says only that it "shall not be deemed to authorize" private contracting for execution, and it has a county contract out the serving of writs where that costs less. The notes have three sentences that are out of date since the Chrome read.
- **crt-co-delta-sheriff-collection-fees:** the notes only. Two sentences still say the Sheriff Sales page and the request form weren't read.

What I did:
- **Quotes.** I used my own script, not the drafter's. Each quote is split on `[...]`, NFKC folded, curly quotes and dashes folded, whitespace collapsed. A second variant joins hyphens at line breaks. The sources were every file in `courts/delta/txt/` and `courts/delta/ocr/*.txt`, plus `chrome-sheriff-2026-12-05.txt` and every file in `courts/montrose/txt/` (for 2023-04 and 2008-06). I also used every `rules/lexis/` file cut at its first "Annotations"/"ANNOTATION" line. The statutes were C.R.S. 2026 titles 13, 18, 24, 30 and 38. I removed page headers and cut every ANNOTATION block to the next section heading.
  - **All 159 pieces were found in page, order, sheet, rule or statute text, none only in an annotation.** Five planted pieces were tested. Three were caught: the title 30 annotation "This section is penal and must be", a one-word change to 2003-02's enforcement sentence ("ordered"), and "$45.00". Two were found, rightly, because they are real text: "at least ten days after entry" (13-40-122(1)(a)) and 304(d)(1)'s abode sentence (`crcp-304.txt`).
  - I then applied this report's 16 edits to a scratch copy. Every "old" text occurs exactly once in its row and field. All 160 pieces of the fixed rows are found the same way, including the two new ones. The request form's "you will be charged mileage for each daily service attempt" is found only in the Chrome transcript, and 30-1-104(1.5)'s first sentence only in title 30.
- **Scanned orders against their page images.**
  - **2003-02** (`ocr/media-13638/p-1.png`, `p-3.png`, `p-4.png`): every quoted piece matches. Recital A's carve-out, paragraphs 1-4, the attachment's list, the crochet-hook line and the "Any other item ... many be banned" line all match, the last with the order's own "many". The image shows "Amended this 31st day of October 2007", with "31st" handwritten, which matches the listing's 10/31/2007 and the row's effective date.
  - **2005-04** (`ocr/media-13314/p-1.png`): paragraph ii, "All case filed ... county or location.", matches word for word, including the order's "All case", and so does "Done this 31st day of August 2005".
- **Higher law read today** in the official 2026 text, with annotations cut:
  - C.R.S. 13-40-108 (whole); 110(1) (whole); 112 (whole).
  - C.R.S. 18-12-105.3 (whole) and 18-12-214(3.5).
  - C.R.S. 30-1-104(1)(h.5), (j), (s), (t), (1.5) and (2), read whole. The other paragraphs the rows use ((a.5), (b.5), (c.5), (f), (g), (r), (x), (y), (z), (ee), (ff), (gg)) were checked through their quoted text in place; 105.5, 106(1)-(2), 109 and 116(1) the same way.
  - C.R.C.P. 304(b)-(d), rule text only. The pieces quoted from 312(a), 355(a)-(b), 507, 511(b) and 515(a) were checked in rule text only.
  - 7th JD orders 2003-02, 2000-03, 2005-04 and 2026-03 (with Attachments A and B), read in full.
- **Pointer ids.** Every `crt-`, `co-` and `edu-` id in `rule`, `notes`, `citation` and `lease_row` exists (machine-checked). Every id outside the staging file is VERIFIED; the others are rows of this staging file. I read the content of the ids the rows lean on: crt-co-7jd-efiling-paper-fax, crt-co-7jd-ao-2023-04-return-remote, crt-co-7jd-ao-2010-05-devices, crt-co-7jd-transcripts-recordings, crt-co-small-claims-service, crt-co-summons-timing, crt-co-montrose-returns-not-published, crt-co-montrose-self-help, co-cjd-06-03-interpreters-parties and crt-co-12jd-courthouse-conduct. Each says what the Delta row says it does.
- **Consistency with VERIFIED rows.**
  - Remote, self-help, returns and small claims follow the Montrose rows, adjusted for Delta's single Division A.
  - The clerk row's course follows crt-co-7jd-efiling-paper-fax. Unlike the 13th JD (Logan round 1's serious finding), the 7th JD's 2008-05 keeps paper filing for parties without attorneys. So "you may e-file later papers" is right here, not a Logan-type error.
  - The sheriff rows follow the Logan, Otero and Montrose measures: (h.5) with "during a sheriff's operational period", (gg)'s accounting condition, the 30-day wait under 122(1)(a.5), abode service under 304(d)(1), and the victim-survivor in-hand step.
- **Conflicts.** Each is sized no wider than the texts, apart from the two sizing points above (the weapons building scope, and per-day mileage), both MINOR because the courses are cautious. No lower layer switches off a higher one. Where the texts don't mesh, the row quotes both and says the statute controls:
  - the weapons carve-out against 105.3(1)(c);
  - prior remote approval against 113.5(1)(a), limited to residential county court evictions;
  - the fee-waiver e-filing bar, left to the courts;
  - per-day mileage, conditional between (h.5)(I) and (II);
  - small refunds against 106(1);
  - the cancellation fee, conditional under (gg);
  - garnishment $25 against (g);
  - the flat sale and collection lines against (x), (y) and (z);
  - the certificate of mailing and the bill of sale, conditional.
- **The clerk; plain words.** No row sends the landlord to the clerk for an answer or tells them to research the court. "Please contact the court for virtual appearance information" is quoted as the page's own route, and the course uses the statute's choice and the court's papers. 97-2's fax approval is the order's own condition. `rule` carries no process words beyond row ids. Every row's notes still say "no independent check yet"; the round 1 note goes in when the edits are applied.
- **Contacts** (`court-contacts-CO.csv`, the 7 Delta rows). I checked the address, phones, fax, emails, hours, clerk, court executive (leslie.german@judicial.state.co.us is on the Judges and Staff page), collection investigator (970-399-2022, Collections D07 page, Delta block), the sheriff's address, PO box, hours and payment portal (pay.govpros.us/CO/Delta/sheriff, in sheriff-civil.html), all against the saved pages. All are right except two notes. **Apply these by hand** (the fix format below covers staging rows only):
  - Delta County Court, `sheriff_civil`, `notes`: replace "The sheriff's Eviction Process page and Request for Service form weren't read (the site stopped answering; needs-taylor.md)." with "The sheriff's Eviction Process page and Request for Service form were read 2026-12-05 in Taylor's Chrome (courts/delta/chrome-sheriff-2026-12-05.txt) after the site stopped answering the shell; only a deputy serves a writ of restitution."
  - Delta County Court, `courthouse`, `notes`: replace "The courthouse also holds county offices" with "The county page places the county government offices within the building complex". The page's words are "Delta County government offices include the Board of County Commissioners, Clerk and Recorder, Treasurer and Assessor within the building complex". The drafting section's Findings line ("Delta County Courthouse, which also holds county offices") says the same and should be corrected when round 1 is logged.

**The drafter's seven questions:**
1. **Weapons (2003-02).** Yes, measuring the recital's carve-out against 18-12-105.3(1)(c) is right, but the reach should be stated as the statute states it. "A courthouse" is a whole building, with its adjacent parking areas. Any other building is reached only for the "portion of a building used for court proceedings". The Delta page puts the county offices "within the building complex", not in the courthouse in so many words. So whether the carve-out area is inside "a courthouse" isn't published, and whether a mixed building is "a courthouse" throughout is for the courts. The landlord's course (firearm left securely stored in the vehicle) is safe either way. It is also right to treat the rest of the order as fitting. Its ban on knives, tools and other items is stricter than the statute, which speaks only to firearms. Nothing in 105.3 or 214(3.5) bars a court from going further, and stricter conduct rules don't take any right from a landlord.
2. **Clerk filing (email; 97-2).** Yes, the course is a fair reading. The page says "parties may file documents by email" only "For cases that do not qualify for E-Filing by non-attorneys" and says nothing about fees, new cases or when an emailed paper counts as filed. Keeping new cases and fees at the counter, and emailing later no-fee papers well before a deadline, is the cautious course. 97-2's "only means" sentence is rightly a difference, not a conflict. The VERIFIED crt-co-7jd-efiling-paper-fax already reconciles it with 2008-05's paper filing for parties without attorneys, and email adds a route without closing one.
3. **Service fees (per-day mileage; refunds).**
   - The (h.5) point is sized right under both readings: a separate fee each day fits (II) only if each day is an "operational period", and it fits (I) only as far as it matches miles actually traveled.
   - But the row reads the Fees page's "regardless of how many attempts are actually made" as covering attempts not made. Read with the next sentence ("Any overage of fees will be refunded") and the request form ("you will be charged mileage for each daily service attempt"), it most naturally means one charge a day, however many tries are made that day. The row should give both readings (MINOR).
   - The no-refund rule is rightly a conflict with 30-1-106(1). Keeping an overpayment is receiving a "greater sum" than the fees allowed. The page's own sentence ("If service is not completed, the $20 non-found will be applied") shows how overages arise.
4. **Collection fees.**
   - Yes, the sale and collection lines are rightly read as flat fees. The page prints flat dollar figures beside a line it does give as a percentage ("under $500 5%"). The thresholds are right: 7% of $1,428.58 is $100.00, and 1% and 1.5% of $10,000 are $100 and $150.
   - The $25 garnishment is rightly a conflict with (g)'s $20 for "serving garnishee summons". The Civil Process page's own 2026 schedule says $20, so the course's "pay $20.00" is backed by the sheriff's own schedule and by 106(1)'s bar on refusing service when the lawful fee is tendered.
   - The certificate of mailing and the bill of sale are rightly left conditional: no paragraph names the first, and the second fits (t) only as a deed of sale of real estate.
5. **Writ (cancellation fee).** Yes, it is rightly conditional. (gg) is a fee "for service and execution", charged after a detailed accounting, so a cancellation charge fits only as the sheriff's actual expenses toward the service or execution, shown in that accounting. That matches the VERIFIED Otero and Logan writ rows.
6. **Remote (Courtroom A only).** Yes. The Delta virtual page is the district's list with every courtroom relabeled "Delta County Combined Court". Only Courtroom A (County Court Judge Bo A. Zeerip, Division A, code 2590 710 1327) matches Delta's Judges and Staff page. The course also tells the landlord to use the connection information the court gives in the case, which covers a recusal to Division F under 2026-03.
7. **OCR and text layers (2003-02, 2005-04).** Every quoted piece matches the page images, described above. The text layer's "y'" for the amendment day is a misreading of the handwritten "31st". The row cut it from the quote, which is right, and I've added a note.

---

## FINDINGS

### crt-co-7jd-ao-2003-02-weapons: MINOR (building scope sized wider than the statute; county offices "within the building complex")

The order's text matches the page images, and 18-12-105.3(1)(c), (2), (3), (5) and 214(3.5)(b) are stated rightly. Two points:
- The Delta County page says "Delta County government offices include the Board of County Commissioners, Clerk and Recorder, Treasurer and Assessor within the building complex." It doesn't say they share the courthouse.
- 105.3(1)(c) reaches "A courthouse or any other building or portion of a building used for court proceedings", with "their adjacent parking areas". The row's "anywhere in a building used for court proceedings" drops "portion of a building" for other buildings. Whether Delta's county offices are in "a courthouse" isn't published. The course (firearm securely stored in the vehicle) works either way.

Replace:
> (in Delta the court shares the courthouse with county offices)
with:
> (the Delta County page places the county's government offices 'within the building complex' that holds the court)

Replace:
> So the order's carve-out for county parts of a courthouse doesn't permit carrying a firearm anywhere in a building used for court proceedings; the statute reaches the whole courthouse and its parking areas, and controls.
with:
> So the order's carve-out for county parts of a courthouse doesn't permit carrying a firearm anywhere the statute bars it: the statute reaches 'A courthouse' and its adjacent parking areas, and in any other building the portion used for court proceedings. Whether Delta's county offices are in the courthouse itself or another building of the complex isn't published, and whether a building that houses both court and county offices is 'a courthouse' throughout is for the courts; the statute controls.

In `notes`, replace:
> The attachment's item list is summarized, not quoted whole.
with:
> The attachment's item list is summarized, not quoted whole. Round 1 compared the quotes with the page images (ocr/media-13638/p-1 to p-4): they match, and the image reads 'Amended this 31st day of October 2007' (the day handwritten), matching the listing's 10/31/2007.

### crt-co-7jd-ao-2000-03-media-coverage: OK

Paragraphs A to C match the saved order, including the order's own "[judge or magistrate]" brackets and its "C0URT". The 24-hour rule and its late-request exception, Rule 3's requisites (copies to counsel), the objection route and the clerk's duty are all stated rightly. Rule 3 itself is rightly left unstated, since it wasn't read. The landlord's course (a written objection to the assigned judicial officer; no recording, under crt-co-7jd-ao-2010-05-devices, which bars recording in courtrooms and public areas) fits.

### crt-co-delta-clerk-filing: OK

The address, Room 338, the 3rd floor (sheriff's page), hours, phone, fax, email, clerk, payments and the email-filing line match the county, location, Judges and Staff, Collections and sheriff pages. The statewide page's three lines and 13-40-113.5(1)(b), (e) are right. The fee-waiver point is left to the courts. Under the 7th JD's 2008-05, parties without attorneys file on paper, so the course's permissive "you may e-file later papers" is right here (question 2).

### crt-co-delta-returns-not-published: OK

The search results, the Division A county judge and the empty Magistrate heading match. 2023-04 matches the VERIFIED row. 2008-06, 2005-04 (checked against the image) and 2026-03's Division A to Division F line match their texts. 13-40-111(1), the 7-day service rule and C.R.C.P. 312(a), with its 304(e) exception, are stated in full. The Attachment A name differences are rightly kept in notes. The course follows the court's papers.

### crt-co-delta-remote: OK

The page's lines and the Division A code match. 13-40-113.5(1)(a) (including the 48-hour discretion), 113(4)(c) and 113.5(2) are complete. The conflict is limited to residential county court evictions, with the statute controlling, and outside them the approval rule and co-cjd-23-03-trials-in-person apply. Relying only on Courtroom A is right (question 6).

### crt-co-delta-self-help: OK

The coordinator, the facilitator, the Important Links, the interpreter sentence, the forms and brochures line, and the two Pro Bono lines match. The statewide pointers say what the row says. The interpreter step matches the VERIFIED Montrose row, under CJD 06-03's "party in interest", which includes a witness.

### crt-co-delta-mediation-not-published: OK

13-40-110(1)(a)(I)-(III) and (d), read whole, are stated in full and rightly. "Doesn't wait for the tenant to ask" is right, and (1)(b) and (c) are rightly left to the statewide rows. No listed 7th JD order is on mediation. The course (written inquiry, the affidavit's grounds stated truthfully, ODR otherwise) is sound.

### crt-co-delta-sheriff-service-fees: MINOR (per-day mileage reading; co-tenants at the same time and place; notes out of date)

The fees, mileage table, example arithmetic ($35 + 3 x $5.60 = $51.80; $107 for Crawford), billing lines and both refund sentences match the two pages. (a.5), (b.5), (c.5), (h.5)(I)-(II), (2), 105.5(1)-(2), 106(1)-(2), 109 and 116(1) are right, and the refund conflict is right (question 3). Three gaps:
- The Fees page says mileage is "calculated on a daily attempt to serve basis regardless of how many attempts are actually made. Any overage of fees will be refunded to the customer/requesting party." The request form, read in Chrome, says "you will be charged mileage for each daily service attempt". The row gives only the reading that charges for attempts not made.
- 30-1-105.5(1) charges $10 for further papers on "different persons at the same time and place in the same action". The page's "same location" and the course's "co-tenant at the same address" leave out "same time".
- The notes say the request form and the Eviction Process page weren't read; both were read in Chrome on 2026-12-05.

Replace:
> the Fees page adds that mileage is charged by daily attempt 'regardless of how many attempts are actually made'.
with:
> the Fees page adds that mileage is charged by daily attempt 'regardless of how many attempts are actually made', and the sheriff's Request for Service form says 'you will be charged mileage for each daily service attempt'; read with the Fees page's next sentence, 'Any overage of fees will be refunded', that most naturally means one charge for each day of attempts however many tries are made that day, with days paid for but not attempted refunded, though it could be read as keeping the fee for every day paid for.

Replace:
> $10.00 for each further paper on the same tenant or co-tenant at the same address in the same case;
with:
> $10.00 for each further paper on the same tenant, or on a co-tenant served at the same time and place, in the same case (30-1-105.5 requires the same time and place for papers on different persons, which the page's 'same location' leaves out);

In `quote`, replace:
> for services performed by him or her in advance, if the same can be ascertained,
with:
> for services performed by him or her in advance, if the same can be ascertained, [...] We will attempt three (3) times prior to returning process and you will be charged mileage for each daily service attempt.

In `citation`, replace:
> Civil Process Fees page; C.R.S.
with:
> Civil Process Fees page; Request for Service of Process form (read in Chrome 2026-12-05); C.R.S.

In `notes`, replace:
> so that page, the Request for Service of Process form (PDF) and the Sheriff Sales page weren't read (delta/FAILURES.txt; needs-taylor.md).
with:
> so the shell didn't read that page, the Request for Service of Process form (PDF) or the Sheriff Sales page (delta/FAILURES.txt; needs-taylor.md); all three were read 2026-12-05 in Taylor's Chrome (chrome-sheriff-2026-12-05.txt). The form's 'you will be charged mileage for each daily service attempt' and 'No refunds of less than $5.00 will be made effective January 2023' match these pages.

### crt-co-delta-sheriff-eviction-papers: MINOR (the return copy the landlord receives; notes out of date)

The page lines (Delta County only, form, DOB or age, physical address, hours, email limits, three daily attempts, the return practice) and the Eviction Process lines match the saved page and the Chrome transcript. 13-40-108 and 112 (both read whole), 304(b)(2), (c), (d)(1), 355(a)-(b) and 515(a) are stated rightly. The abode reading and the victim-survivor in-hand step match the VERIFIED Logan row, and "disinterested party" rightly fits 108 and 304(c). Two gaps:
- For a case filed in the Delta courts, the sheriff will "forward the completed Return of Service to the Delta Courts for filing and mail the statement to you". The landlord gets the statement, not the return, so the course's "file the copy you receive" has no copy to file. The landlord still bears the proof of service (355(a)-(b)).
- The notes say the Eviction Process page and form weren't read, then later say they were.

Replace:
> check the court's file before the return date to make sure the return was filed, and file the copy you receive if it wasn't
with:
> for a Delta case the sheriff forwards the return to the court and mails you only its statement, so before the return date get a copy of the return from the sheriff's civil office (970-874-2011), check that it shows service at least 7 days before the return date, and file it yourself if the sheriff hasn't forwarded it

In `notes`, replace:
> so that page, the Request for Service of Process form (PDF) and the Sheriff Sales page weren't read (delta/FAILURES.txt; needs-taylor.md).
with:
> so the shell didn't read that page, the Request for Service of Process form (PDF) or the Sheriff Sales page (delta/FAILURES.txt; needs-taylor.md); all three were read 2026-12-05 in Taylor's Chrome (chrome-sheriff-2026-12-05.txt).

### crt-co-delta-sheriff-writ-fee: MINOR (30-1-104(1.5) stated wider than its text; notes out of date)

The fee lines, the deputy-only line and the civil standby line match. (gg), (2), 106(1), 109, 13-40-115(3) and 122(1)(a), (a.5), (b), (c) are right, and the cancellation fee is rightly conditional (question 5). Two points:
- 30-1-104(1.5), read whole: "If the cost of serving any writ of restitution ... may be provided at a lower cost to a county by a private provider, such county shall contract with a private provider ... The provisions of this subsection (1.5) shall not be deemed to authorize that services related to the execution of any writ ... be provided through private contracting." It withholds authority for contracting out execution, and it requires contracting out service where cheaper. It doesn't say a county "may not contract out". The page's deputy-only line still fits, since no source read shows a Delta contract.
- The notes still say the Eviction Process page wasn't read, that (1.5) is "not stated", and that the page's points "are to be added before round 1". All three are out of date.

Replace:
> and a county may not contract out the execution of a writ (30-1-104(1.5)), so the page fits the statute.
with:
> and 30-1-104(1.5) doesn't authorize providing services related to the execution of a writ through private contracting (it has a county contract with a private provider for serving writs only where that costs the county less, which no source read shows for Delta), so the page's deputy-only line fits the statute.

In `quote`, replace:
> [...] The provisions of this subsection (1.5) shall not be deemed
with:
> [...] If the cost of serving any writ of restitution or order of possession of premises may be provided at a lower cost to a county by a private provider, such county shall contract with a private provider pursuant to a competitive bidding system in which a contract to provide the service of such writs is awarded to the lowest bidder. The provisions of this subsection (1.5) shall not be deemed

In `notes`, replace:
> so that page, the Request for Service of Process form (PDF) and the Sheriff Sales page weren't read (delta/FAILURES.txt; needs-taylor.md).
with:
> so the shell didn't read that page, the Request for Service of Process form (PDF) or the Sheriff Sales page (delta/FAILURES.txt; needs-taylor.md); all three were read 2026-12-05 in Taylor's Chrome (chrome-sheriff-2026-12-05.txt).

In `notes`, replace:
> 30-1-104(1.5) (private providers for serving writs) not stated. If Taylor's Chrome can open the Eviction Process page, the scheduling, deputies, property and pets points it makes are to be added before round 1.
with:
> 30-1-104(1.5) read whole in round 1 (a private provider for serving writs where that costs the county less; no private contracting for execution).

### crt-co-delta-sheriff-collection-fees: MINOR (notes out of date)

Every fee line matches the two pages. (a.5), (f), (g), (j), (r), (s), (t), (x), (y), (z), (ee) and (ff) are stated rightly, the thresholds are right, and the conflicts and conditional lines are sized right (question 4). Only the notes need fixing: two sentences still say the Sheriff Sales page and the form weren't read. The Chrome transcript shows Sheriff Sales is foreclosure and execution sale procedure with nothing for these lines.

In `notes`, replace:
> so that page, the Request for Service of Process form (PDF) and the Sheriff Sales page weren't read (delta/FAILURES.txt; needs-taylor.md).
with:
> so the shell didn't read that page, the Request for Service of Process form (PDF) or the Sheriff Sales page (delta/FAILURES.txt; needs-taylor.md); all three were read 2026-12-05 in Taylor's Chrome (chrome-sheriff-2026-12-05.txt).

In `notes`, replace:
> The Sheriff Sales page (/1327/Sheriff-Sales) wasn't read (the site stopped answering).
with:
> The Sheriff Sales page (/1327/Sheriff-Sales), read 2026-12-05 in Taylor's Chrome, is foreclosure and execution sale procedure and adds nothing to these lines.

### crt-co-delta-sc-not-published: OK

The search result, the email line, 2005-04 (checked against the image) and the sheriff's county-only line match. C.R.C.P. 507, 511(b) (with the "at least seven days" reading the VERIFIED row uses), 515(a) and C.R.S. 13-6-410 are right. The statewide pointers all exist and are VERIFIED, crt-co-small-claims-service carries the certified-mail route, and crt-co-7jd-transcripts-recordings carries 2018-04's small claims recordings line. Lesson 6 is carried by the venue rows, and the course checks venue first.
