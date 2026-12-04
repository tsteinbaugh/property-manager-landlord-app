# Independent check, round 1: Montrose County Court, Small Claims Division, 7th JD, Montrose County Sheriff

Staging file: `legal-tracker/research/staging/court-montrose.csv` (23 rows, all NEEDS_REVIEW). I checked it on 2026-12-04 from disk only. I fetched nothing and edited nothing but this report. I didn't draft the rows. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 23 checked. OK 12, MINOR 10, SERIOUS 1** (20 edits).

SERIOUS: `crt-co-7jd-ao-2014-2-cost-bond`.

MINOR: `crt-co-7jd-ao-2023-04-return-remote`, `crt-co-montrose-returns-not-published`, `crt-co-montrose-self-help`, `crt-co-montrose-sheriff-writ-fee`, `crt-co-7jd-transcripts-recordings`, `crt-co-montrose-sc-not-published`, `crt-co-7jd-ao-2003-05-interrogatories`, `crt-co-7jd-ao-97-4-clerk-practices`, `crt-co-7jd-ao-96-04-settlement-conferences`, `crt-co-7jd-exhibits`.

What I did:
- **Quotes.** I used my own script: split on `[...]`, NFKC, curly quotes and dashes folded, whitespace collapsed. It searched `courts/montrose/txt/` and `ocr/`, `courts/douglas/txt/`, `rules/lexis/` and C.R.S. 2026 titles 13, 30, 37 and 38. **All 283 pieces were found.** Two planted negatives ("... until at least seven days"; "Release of levy 30.00") were both caught. After applying this report's fixes to a scratch copy, **all 287 pieces are found** (the four new pieces are verbatim). One piece was found only because the source file also holds a Lexis annotation (`crt-co-7jd-ao-2014-2-cost-bond`, serious below). A found piece isn't always the rule's own text.
- **OCR against images.** I viewed the page images for 2003-05 (both pages), 97-4, 97-6, 96-04 and 97-2 (page 1). Every quoted piece matches the image except two OCR artifacts: 97-4's "self -" (the image has no hyphen) and 96-04's "shail" (the image reads "shall"). Fixes below split the quote at each one. The images also show readable signature dates for 2003-05, 97-4, 97-6 and 96-04, which the notes call unreadable. 2018-04 and 2019-03 were taken as the drafter states (their quotes are found in both the embedded layer and the OCR).
- **Pointer ids.** Every `crt-`, `co-` and `edu-` id in `rule`, `notes` and `lease_row` exists in `court-rules-CO.csv`, the staging file or the lease library (0 missing). Every "old" text below occurs exactly once in its row and field (machine-checked).
- **Higher law read** (the official 2026 C.R.S. on disk and the saved rules):
  - 13-40-108; 13-40-111; 13-40-112; 13-40-113 (all); 13-40-113.5; 13-40-115; 13-40-118; 13-40-122 (all);
  - 13-6-410; 13-32-103(6), (8);
  - 30-1-101(1)(c) (Montrose is third class; no row turns on it); 30-1-104 (all); 30-1-105.5; 30-1-106;
  - 38-20-116(1)-(2);
  - C.R.C.P. 121 § 1-26(3), (13); 304(f); 369(d), (f), (g); 411(a)-(b) and its annotations; 504; 507; 515(a).
  - The statewide rows pointed to that bear on a finding: `co-rule-411-a-notice-of-appeal-bond`, `co-form-mandatory-mediation-odr`, `crt-co-trial-setting`, `co-cjd-23-03-trials-in-person`, `co-form-jdf102-return-date-meeting`, `crt-co-mediation-affidavit`, `co-cjd-06-03-interpreters-parties`. I compared them with the VERIFIED La Plata, Garfield and Fremont writ-fee rows.
- **Conflicts.** Each is sized no wider than the texts, and in each the rule above controls. No lower layer switches off a higher one. That covers: 2023-04's "not a court proceeding"; virtual prior approval; the sheriff's 48 hours; "removal and storage"; "Refunds under $5.00"; the certificate-of-levy and sale lines; certified-mail interrogatories; and the fee-waiver e-filing bar. Each conditional conflict states its condition.
- **Process words in `rule`.** None found.
- **Notes.** Each reads "Drafted 2026-12-04; no independent check yet", which is current for round 1. Rows changed by this round should record it at apply time.

The drafter's six questions are answered under `crt-co-7jd-ao-2023-04-return-remote`, `crt-co-7jd-ao-2003-05-interrogatories`, `crt-co-montrose-sheriff-collection-fees`, `crt-co-montrose-sheriff-civil-service`, `crt-co-7jd-efiling-paper-fax`, and the OCR bullet above.

---

## FINDINGS

### crt-co-7jd-ao-2023-04-return-remote: MINOR (the trial line drops the statute's exceptions)

The order's text and date match `txt/media-12017.txt`. 113.5(1)(a), (b) and (e), the HB 24-1099 note and 13-40-111(1)'s no-default rule are stated in full.

**Drafter's question (is it rightly a conflict?): yes, as sized.** 113.5(1)(a) lists "any return" by name, and 13-40-111(1) has the summons "command the defendant to appear before the court ... to answer". 111(4)(c) has the summons tell either party it has "a right to appear in person or remotely". So the order's premise ("not a court proceeding") can't take a return out of the statute. The row doesn't overstate it: it says the return works as an answer deadline, and that the choice applies "if the court sets anything to be heard on the return date". That holds either way.

The landlord line says trial comes "7 to 10 days after an answer" without the exceptions in 113(4)(a) and (a.5): waiver, good cause, a disconnection, a substantial violation or 38-12-203(1)(f), and the victim-survivor extension. The returns row says "with the statute's exceptions". This row should match.

In `rule`, replace:
> and be ready for trial 7 to 10 days after an answer (crt-co-trial-setting), following
with:
> and be ready for trial 7 to 10 days after an answer, with the statute's exceptions (crt-co-trial-setting), following

### crt-co-7jd-ao-2014-2-cost-bond: SERIOUS (a Lexis case annotation is stated and quoted as the rule)

The order's text matches `txt/media-12177.txt`. 411(a)'s 14 days, the sureties and the two bond conditions are stated in full, and so is 13-40-118 (deposit "at the time of the filing", "not perfected", continuing deposits). Leaving open whether the order reaches the 411(a) appeal bond is sized right, and the cautious course (file the bond) works either way.

The rule says "the rule's bond for costs doesn't apply to indigent plaintiffs". The quote carries "The provisions of this section requiring the filing of an appeal bond for costs are not applicable to indigent plaintiffs." That sentence is not in Rule 411. It is a Lexis annotation summarizing Bell v. Simpson, 918 P.2d 1123 (Colo. 1996) (`rules/lexis/crcp-411.txt`, line 37, under "ANNOTATION"). The quote check found it only because the annotation is saved in the same file. The VERIFIED statewide rows treat these annotations as "leads only ... nothing stated about them until read". Stating a case note as the rule's text breaks the primary-text rule. The next annotation (O'Donnell: an indigent party needn't post a judgment bond) shows the point is wider than "plaintiffs", so the half-statement could also mislead. Remove it from `rule` and `quote`, and record it in `notes` as a lead.

In `rule`, replace:
> (co-rule-411-a-notice-of-appeal-bond; the rule's bond for costs doesn't apply to indigent plaintiffs)
with:
> (co-rule-411-a-notice-of-appeal-bond)

In `quote`, replace:
> if the appealing party fail. [...] The provisions of this section requiring the filing of an appeal bond for costs are not applicable to indigent plaintiffs. [...] Unless
with:
> if the appealing party fail. [...] Unless

In `notes`, replace:
> C.R.C.P. 411 read from the saved Lexis page (rules/lexis/crcp-411.txt);
with:
> C.R.C.P. 411 read from the saved Lexis page (rules/lexis/crcp-411.txt); its annotations on indigent appellants and the bond (Bell v. Simpson; O'Donnell) are Lexis case notes, not the rule, and are leads only, so nothing is stated about them (as in the VERIFIED statewide rows);

### crt-co-7jd-ao-2016-05-closures: OK

The amended order (December 11, 2025), its closure causes, website notice, voicemail, entrance notices and rescheduling by the clerk with notice to the last known address all match `txt/media-19113.txt`. The county page's "Operating as normal." matches. 306(a)'s legal-holiday definition and its forward and backward counting are stated correctly, as in the VERIFIED `co-rule-306-a-time-computation` and the La Plata closures row.

### crt-co-7jd-ao-2010-05-devices: OK

Every sentence matches `txt/media-12187.txt`: entry subject to inspection, silent or vibrate, courtrooms (approval of the presiding judge, OFF, no calls, photos or recordings), the attorney and law-enforcement exception, hallways (no images, videos or sound recordings), the clerk's office, window and jury-room ban, judicial exceptions, and confiscation with possible contempt. The listing date and the blank signature day are noted correctly.

### crt-co-montrose-clerk-filing: OK

The address, phones, fax, email, hours and the county page's forms and brochures sentences match the saved pages. So do the e-filing page's three statements (the Douglas copy). The attorney e-filing pointer matches 2008-05. The fee-waiver bar against 113.5(1)(b) is left for the courts with a paper-filing course, as in La Plata, Garfield, Fremont, Broomfield and Mesa. The notes rightly keep the Collections page (fines and fees) out of the rule.

### crt-co-montrose-nucla-location: OK

The location page's address, phones, the 100 miles, the "geographic or physical jurisdiction" paragraph, the part-time judge and clerk, and the fourth-Wednesday hours match. 13-6-209(1) and 13-6-208(4) are quoted in full and read correctly: Nucla is a location of the county court, and its orders are the county court's. The conflict between the Collections page and the location page on Nucla hours is reported as a difference, and the course (file at Montrose) works under both. The notes rightly treat the annotation (Sanders) as a lead only.

### crt-co-montrose-returns-not-published: MINOR ("pre-filing mediation is statewide" can read as required in every case)

The judges, divisions, magistrate, 2008-06's county-judge sentence and 2019-03's assignment match the saved texts (2019-03 in both the embedded layer and the OCR). 13-40-111(1) is stated with its 7 to 14 days and the no-default rule. C.R.C.P. 312(a) is stated in full with both exceptions, including Rule 304(e). The trial line keeps "with the statute's exceptions".

"pre-filing mediation is statewide" could be read as every landlord having to mediate. The VERIFIED `co-form-mandatory-mediation-odr` limits it to tenants on SSI, SSDI or Colorado Works, with the nondisclosure, 501(c)(3) and small-landlord exceptions.

In `rule`, replace:
> pre-filing mediation is statewide (crt-co-mediation-affidavit
with:
> pre-filing mediation, required only in the cases the statute names, is statewide (crt-co-mediation-affidavit

### crt-co-montrose-remote: OK

The Virtual Courtrooms page's prior-approval sentences, the phone number, the three meeting codes and the livestream warning match. 113.5(1)(a) (with the 48-hour discretion), 113(4)(c) (tied to "after an answer") and 113.5(2) ("to the extent practicable"; no default) are stated in full. The conflict is limited to residential county court evictions; elsewhere the approval rule and `co-cjd-23-03-trials-in-person` apply, which matches that row's own carve-out for district court evictions. This is consistent with the VERIFIED La Plata and Garfield remote rows.

### crt-co-montrose-self-help: MINOR (the landlord line sends pre-filing mediation to a page not read, without its condition)

The coordinator, her six counties, email and phone, the family facilitator, the links, the interpreter sentence and the Pro Bono sheet's four programs and numbers match. The statewide pointers (self-help limits, interpreters assigned and paid by the court) match their VERIFIED rows.

The landlord line says "find a mediator for pre-filing mediation through the Find a Mediator page". The page wasn't fetched (notes). The VERIFIED `co-form-mandatory-mediation-odr` has the landlord schedule required mediation through the Office of Dispute Resolution, and says a private mediator leaves compliance with 13-40-110 for the court to decide. The line also drops the condition that mediation is required only in some cases.

In `rule`, replace:
> find a mediator for pre-filing mediation through the Find a Mediator page;
with:
> where pre-filing mediation is required (co-form-mandatory-mediation-odr), schedule it through the Office of Dispute Resolution;

### crt-co-montrose-sheriff-civil-service: OK

Every fee, address, phone, email and sentence matches `sheriff-civil.html`, the info sheet and the fee list. 30-1-104(1)(a.5), (b.5), (c.5) and (h.5)(I), 30-1-105.5(1), 30-1-106(1)-(2), 30-1-109 and 30-1-116(1) (with "if the same can be ascertained" and the billing-account exception) match the official 2026 text.

**Drafter's question ("Refunds under $5.00 ..." read both ways fairly?): yes.** The page's next sentence promises a refund by check "When actual costs ... are less than the service fee or deposit provided". So the line most likely means a small balance is set against mileage owed, which fits. The row calls it a conflict only on the other reading ("if ... kept rather than returned"), and the landlord line asks for any unused balance. Measuring the round-trip mileage against (h.5)(I) is right, since no zone fee is published, and so is leaving the county rate open. 105.5(1)'s $10 for each further paper is stated as a difference, not a conflict, which is right because the list doesn't say it charges $35 for each.

### crt-co-montrose-sheriff-eviction-service: OK

The "Important Notice" quote, the fee lines and the statutes match. 13-40-112(1)-(4) are stated in full (personal service only for a victim-survivor who gave written or actual notice; posting after diligent effort "Except as provided in subsection (1)"; next-business-day first-class mailing; seven days; endorsement). So are 115(1)-(2) (possession only after posting) and 108(1)-(2) (two separate days; over fifteen; all reasonable efforts, three attempts, posting plus certified mail or courier). The ten-day lead time is rightly not called a conflict, because it doesn't change what counts as timely service. Mailing in every case is the cautious course, as in La Plata and Garfield.

### crt-co-montrose-sheriff-writ-timing: OK

The sheet's sentences match `sheriff-writ-execution` (text through docx2txt). 122(1)(a), (a.5) and (b) are stated correctly against the official text. The 48 hours is when the writ may issue. The 10-day wait applies "in every case", and the two exceptions reach only the 30-day benefits wait (the La Plata round 3 wording). (a.5) has no small-landlord exception. Execution is daytime only. 115(3) gives 49 days. The conflict is sized right: the sheet ties 48 hours to execution, and the statute controls. "Monday to Thursday" follows from "not ... on Fridays, weekends, or holidays". The "writ of execution" slip is reported as a difference.

### crt-co-montrose-sheriff-writ-fee: MINOR (the landlord line narrows (gg)'s accounting condition)

The $60.00 line, the deputy, mover and two-hour sentences, and the mileage line match. 30-1-104(1)(gg) and (2) are stated in full in `rule`, including that a fee "may" be charged only "after the sheriff has provided a detailed accounting". Not calling the $60 a conflict is right, and so is leaving to the courts whether a rescheduled execution is a new "execution" for transportation.

The landlord line says to ask for the accounting "before any execution fee beyond the listed $60 is charged". (gg) conditions any fee under it on the accounting, so the $60 is included. This matches the VERIFIED La Plata wording ("before any execution fee is charged").

In `rule`, replace:
> ask for the detailed accounting (gg) requires before any execution fee beyond the listed $60 is charged, and a certified fee bill;
with:
> ask for the detailed accounting (gg) requires before any execution fee, the listed $60 included, is charged, and a certified fee bill;

### crt-co-montrose-sheriff-property-pets: OK

The sheet's sentences match. 13-40-122(2), (2.5)(a)-(b), (3) and (4) and 38-20-116(1)-(2) (the good-faith condition, fifteen days, registered or certified mail "signed by the addressee only", publication if unclaimed) are stated in full. The two readings of "removal and storage ... is the responsibility of the landlord" are fair, and the course (no duty to store; if you store, follow the lien statute) works under both. This is consistent with the VERIFIED Garfield row. Leaving out 116(2)'s "adjoining county" fallback for publication doesn't change anything for Montrose County.

### crt-co-montrose-sheriff-collection-fees: OK

Every line matches the fee list, and every statute piece matches 30-1-104.

**Drafter's question (are the certificate-of-levy and sale lines sized no wider than the list supports?): yes.** For the certificate of levy, (m) and (dd) cap making it at $30. The row calls the $35 a $5 excess only "if" the line is for making it, and says it fits (a.5) if it is for serving. A certificate of levy is usually made and recorded rather than served, so the first reading is the likelier one. Both are stated as conditional, which is right.

For the sale, the row says a flat $90 "isn't shown to match" (r), (s), (x) and (y) and "may be more than they allow" on a small sale. That is accurate: a real estate sale can reach $20 under (x), plus actual expenses, plus up to $30 under (r) plus the cost of advertising, plus up to $30 under (s). So $90 isn't over the limit on its face. It can exceed (y)'s percentage plus (r) and (s) on a small personal-property sale. Real estate (x) and personal property (y) are kept apart, which avoids the La Plata round 3 slip. (z)'s trigger and the settler's liability are stated in full.

### crt-co-7jd-transcripts-recordings: MINOR (the landlord line has an appellee landlord order and pay for transcripts; 411's record-fee deposit missing)

2018-04 matches both texts. The Transcript Ordering Policy and 2021-12 match. 13-6-410 and 13-40-118 are stated in full, and so is 411(b)'s electronically recorded case (prepared in or under the clerk's office within 42 days).

Under 411(a) and (b), the appellant deposits "an estimated fee in advance for preparing the record", and the clerk prepares the record "Upon the deposit of the estimated record fee". The parties designate what is transcribed. The landlord line says "on an appeal by either side, file JDF 4 with the clerk at once" and arrange payment. That would have a landlord whose tenant appealed pay for a transcript the tenant, as appellant, must arrange, and it omits the record-fee deposit when the landlord appeals.

In `rule`, replace:
> For a landlord: on an appeal by either side, file JDF 4 with the clerk at once (in person, by mail or by email),
with:
> For a landlord: if you appeal, deposit the estimated record fee (C.R.C.P. 411(a)-(b)) and file JDF 4 with the clerk at once (in person, by mail or by email) for the evidence and proceedings you designate; if the tenant appeals, file JDF 4 only for any further parts you want transcribed;

In `quote`, replace:
> [...] If the proceedings have been electronically recorded,
with:
> [...] the deposit by the appellant of an estimated fee in advance for preparing the record [...] Upon the deposit of the estimated record fee, the clerk of the court shall prepare and issue as soon as may be possible a record of the proceedings in the county court [...] If the proceedings have been electronically recorded,

In `citation`, replace:
> C.R.C.P. 411(b)
with:
> C.R.C.P. 411(a)-(b)

### crt-co-montrose-sc-not-published: MINOR (notes cite the wrong subsection of Rule 504)

The search result, 2019-03, 2018-04, the fee lines, 507 and 515(a) (return proving service at least fifteen days before trial; venue under 503; evidence may be required) match. 13-6-410 matches. The 511(b) pointer matches the VERIFIED row.

The notes say the clerk's certified mailing is "C.R.C.P. 504(a)(1)". In `rules/lexis/small-claims-504.txt` it is 504(c)(1). 504(a) is the fifteen-day service time. The 97-4 row cites it correctly.

In `notes`, replace:
> (C.R.C.P. 504(a)(1))
with:
> (C.R.C.P. 504(c)(1))

### crt-co-7jd-ao-2003-05-interrogatories: MINOR (the 2027 docket fee omits the court security surcharge; the notes' "unreadable" date is readable in the image)

I compared the page images (`ocr/media-13523/p-1.png`, `p-2.png`) with the quote. Every piece matches, including "opposing parting", "accessed", the attachment's "fifteen dollars (plus the stabilization fee of $15.00 as per 2003 legislation)" and "within ten days".

**Drafter's questions: both settled as drafted.**
- Rule 369(g) has the pattern interrogatories "mailed by the clerk or served by the judgment creditor in accordance with rule 304". 369(d) says the same ("may also be served ... in accordance with Rule 304"). 304(f) allows service by mail only "in actions affecting specific property or status or other proceedings in rem", on a verified motion and an order, "Except as otherwise provided by law". So certified mail by the creditor isn't shown to be good service, and the rule controls. The note that a standing chief judge order isn't a 304(f) order is right.
- 13-32-103(6)(a) ties the fee to "commencement of the proceeding". Whether serving pattern interrogatories commences one is a reading the text doesn't settle, so leaving it to the courts, with the clerk's fee controlling, is right.

13-32-103(8) (effective July 1, 2027) adds a $10 court security surcharge on each filing under subsection (6). The rule states the $65 from that date but not the surcharge.

The notes say "The signature date is unreadable in both texts". The image reads "Done and effective this 13th day of Nov. 2003", matching the listing.

In `rule`, replace:
> sixty-five dollars from July 1, 2027;
with:
> sixty-five dollars from July 1, 2027, when a ten-dollar court security surcharge is also collected on it (13-32-103(8));

In `quote`, replace:
> shall pay a docket fee of sixty-five dollars.
with:
> shall pay a docket fee of sixty-five dollars. [...] the court shall collect, on behalf of the court security authority, the court security surcharge described in section 13-1-505 on each filing specified in subsections (1), (2), (3), and (6) of this section in the amount of ten dollars.

In `citation`, replace:
> C.R.S. 13-32-103(6)(a)
with:
> C.R.S. 13-32-103(6)(a), (8)

In `notes`, replace:
> The signature date is unreadable in both texts; the listing dates it 11/13/2003.
with:
> The signature date is garbled in both texts; the page image (ocr/media-13523/p-1.png) reads 'Done and effective this 13th day of Nov. 2003', matching the listing (11/13/2003), and the image matches every quoted piece.

### crt-co-7jd-ao-97-4-clerk-practices: MINOR (one OCR artifact in the quote; the notes' "unreadable" dates are readable in the images)

I compared the page images (`ocr/media-14028/p-1.png`, `ocr/media-14026/p-1.png`) with every piece. All match except one: the image reads "provide self / addressed, stamped envelopes" across a line break with no hyphen, and the OCR's "self -" is an artifact. 504(c)(1) and (3) are stated correctly, and the fit with 97-4's envelopes-and-postage rule is right. 97-6's two tiers are stated in full. The images also show signature dates ("January 10, 1997"; "16th day of January, 1997") that match the listing.

In `quote`, replace:
> shall provide self - addressed, stamped envelopes
with:
> shall provide self [...] addressed, stamped envelopes

In `notes`, replace:
> The signature dates are unreadable; the listing dates 97-4 01/10/1997 and 97-6 01/16/1997.
with:
> The signature dates are garbled in the texts; the page images (ocr/media-14028/p-1.png, ocr/media-14026/p-1.png) read 'January 10, 1997' (97-4) and '16th day of January, 1997' (97-6), matching the listing. The images match every quoted piece; 97-4's image has 'self addressed' with no hyphen (the OCR's 'self -' is a line-break artifact), so the quote splits there.

### crt-co-7jd-which-orders-govern: OK

The listing (18 pages, 176 items), the titles quoted, the courthouse sentence, the search result and the quoted lines of 2020-18, 2021-02, 2022-02, 2002-05 and 2000-07 match. The orders with their own rows are named correctly, and every pointer exists. The set-nothing-now list is sized right ("past by their own terms"; 2002-05 only for opt-in cases). "No results found." is rightly called weak evidence.

### crt-co-7jd-efiling-paper-fax: OK

2008-05, its procedures and 2010-04 match. 97-2 matches its page image (`ocr/media-14030/p-1.png`), which reads cleanly for every quoted piece. C.R.C.P. 121 § 1-26(3)(b) and (13) are the right pinpoints in `rules/lexis/crcp-121-1-26.txt`.

**Drafter's question (difference or conflict; name 97-2 without the current § 1-25?): difference, and naming 97-2 is right.** 97-2 is a fax order. Its "only means" sentence sits in the section "Acceptance of Facsimiles", and it carves pro se parties out for faxes. 2008-05 expressly keeps paper filing for parties without attorneys, 2010-04 defers to "the e-filing mandate orders", and § 1-26(3)(b) and (13) make pro se e-filing optional. So the orders read together leave paper open, and the row says so without calling it a conflict. The row states only what 97-2 says about faxes and relies on nothing in the attached 2011 § 1-25, which the notes say.

### crt-co-7jd-ao-96-04-settlement-conferences: MINOR (an OCR misreading is quoted; the image is clean and its date readable)

The page image (`ocr/media-14035/p-1.png`) is clean. It confirms the row's restatement of (a)-(d), including (4)'s "parties assessment of the monetary value of the case and supporting factors", which the row has, and every quoted piece except one: "shail" is the OCR's misreading of "shall". The image's signature line reads "Done this 20th day of May, 1996". The row is rightly limited to a case that is set for a settlement conference.

In `quote`, replace:
> the following requirements shail apply to all court settlement conferences
with:
> the following requirements [...] apply to all court settlement conferences

In `notes`, replace:
> the row restates them from the readable parts of both, and the quote keeps only pieces that read cleanly in one text ('shail' is the OCR's). The signature date is unreadable; the listing dates it 05/20/1996, signed by Chief Judge Robert A. Brown.
with:
> the page image (ocr/media-14035/p-1.png) is clean and confirms the row's restatement of (a)-(d) and every quoted piece; the quote splits at the OCR's 'shail' (the image reads 'shall'). The image's signature line reads 'Done this 20th day of May, 1996', matching the listing (05/20/1996), signed by Chief Judge Robert A. Brown.

### crt-co-7jd-exhibits: MINOR (the landlord line's claim window can fall after disposal)

95-5 and its notice form, and 2010-03, match the texts. 2010-03 is rightly limited to district court trials.

The notice form says civil exhibits are destroyed "30 days after judgment is entered and the appeal period has passed". The landlord line says to claim them "within 30 days after the appeal period ends". County court appeals run 14 days (411(a)), so disposal can come about 30 days after judgment, before the end of the line's window (about 44 days). The cautious course is to claim them within 30 days after judgment, once the appeal period has passed.

In `rule`, replace:
> and if exhibits are held after judgment, claim them within 30 days after the appeal period ends, since
with:
> and if exhibits are held after judgment, claim them within 30 days after judgment and as soon as the appeal period has passed, since
