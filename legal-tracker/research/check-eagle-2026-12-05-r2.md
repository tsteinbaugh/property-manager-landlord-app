# Independent check, round 2: Eagle County Court, Small Claims Division, 5th JD

Staging file: `legal-tracker/research/staging/court-eagle.csv` (14 rows, all NEEDS_REVIEW, with round 1 applied). I checked it on 2026-12-05 from disk only. I fetched nothing and edited nothing but this report. I didn't draft the rows or run round 1. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 14 checked. OK 10, MINOR 3, SERIOUS 1** (17 edits in staging; 1 contact edit).

SERIOUS:
- **crt-co-eagle-sheriff-guides-outdated:** The row measures the 2021 eviction document's "thirty days" notice and dismisses it: "a residential demand for unpaid rent gives ten days ... with no thirty-day period in the statute". It never mentions the federal layer above the state statute. At a property covered by the CARES Act (any one-to-four-family rental with a Fannie Mae, Freddie Mac or other federally backed mortgage, among others), the tenant can't be required to vacate before 30 days after a notice to vacate. In Colorado that 30 days must run before filing, and the Supreme Court dismissed a case filed 23 days after a ten-day demand (VERIFIED `crt-co-cares-30-day-notice`, 15 U.S.C. 9058(c), 2023 CO 24). The row tells a landlord that the sheriff's 30 days is out of date when, at a covered property, it is still the period. The course ("use the JDF notice and eviction forms") reaches the right period only through the forms. The VERIFIED Adams, El Paso, La Plata and Mesa sheriff rows state the CARES overlay.

MINOR:
- **crt-co-eagle-sheriff-eviction-papers:**
  - The notice periods in (2) give "ten days for a repeat violation" with no exceptions. 13-40-104(1)(e.5)(II) makes it three days for nonresidential or employer-provided housing and five for an exempt residential agreement (as the VERIFIED Adams, El Paso and La Plata rows state).
  - (2) and the course leave out the CARES 30 days.
  - 304(d)(1)'s last route (delivery to an agent authorized to receive service) is still left out. Round 1 added the workplace route.
- **crt-co-5jd-ao-2026-9-exhibits:** Round 1's course fix gives a step for e-filing in an eviction and for money or small claims cases, but none for a landlord in an eviction who has a fee waiver. It also states the page's fee-waiver bar without the 113.5(1)(b) caveat that `crt-co-eagle-clerk-filing` carries.
- **crt-co-eagle-sheriff-service-fees:** Round 1's 30-1-106(2)-(3) summary drops two conditions. Billing accounts are for agencies with "a principal office located in the state". Suspension is "for nonpayment of a fee upon demand or other good cause shown", under published standardized procedures.
- The same 13-40-104(1)(e.5) exceptions are also missing in `crt-co-eagle-sheriff-guides-outdated`; the fix is included with that row's SERIOUS edits.

What I did:
- **Quotes.** I wrote and ran my own script (`python3 -I`, paths as arguments, in the scratchpad), not the drafter's or round 1's. Each quote is split on `[...]`, NFKC folded, curly quotes and dashes folded, zero-width spaces and soft hyphens dropped, and whitespace collapsed. Each piece is tried three ways: as is, with a hyphen at a line break joined, and with the hyphen kept and the line joined.
  - Sources: every `courts/eagle/txt/*.txt` and `ocr/media-5609/p-*.txt`; every `rules/lexis/*.txt` cut at its first "Annotations"/"ANNOTATION" line; C.R.S. 2026 titles 2, 13, 18, 24, 30 and 38, with page headers removed and every ANNOTATION block cut to the next section heading.
  - **All 277 pieces are found, none only in an annotation.** I printed each piece's source file, and each matches its citation:
    - 18-12 only in title 18 and 30-1 only in title 30;
    - 2-4-108 only in title 2, and 13-x only in title 13;
    - 38-12-1303 in title 38;
    - each C.R.C.P. piece in its own rule file;
    - the 2022 rescission only in its OCR text;
    - the orders in their own `media-*.txt`;
    - the sheriff lines only in the sheriff files;
    - the E-Filing lines only in `e-filing-non-attorneys.txt`.
  - **Planted negatives: 25 pieces, all caught; 2 positive controls found.** None of them repeats round 1's.
    - Three annotation-only pieces, each confirmed present in the raw files and absent once the annotations are cut:
      - title 13's "Hurricane v. Kanover, Ltd., 651";
      - the Rule 355 annotation "Applied in Bachman v. County Court, 43 Colo. App. 175, 602 P.2d 899 (1979).";
      - title 30's "empowers the general assembly to classify".
    - A made-up sentence.
    - Near misses:
      - El Jebel's phone as 704-2741 and the coordinator's meeting number ending 7716;
      - garnishment at $25.00, the sale fee at $85, and a $150.00 cancellation refund;
      - 122(1)(b) at "fourteen days", (gg) at "three hundred dollars", and 13-6-411.5(1) without "is a student";
      - 13-40-111 at "five days", Rule 304(c) at "twenty-one years", and 2026-10 with Balten at "1-5";
      - 115(3) "after entry" for "after issuance", and the 2022 order "require" for "permit or restrict";
      - 13-71-144 at "ninety-five dollars", 1303(1) "good cause", and 107(2)(a) "ninety days";
      - the Facts guide "before the rent is paid", Rule 515(a) "ten days", and 106(2) "any state";
      - 2-4-108(1) with first and last swapped, and interpreters "two weeks" ahead.
  - With the 17 edits below applied to a scratch copy, every old text occurs exactly once in its row and field (machine-checked). All 282 pieces are found. Three of them are federal: the 15 U.S.C. 9058(c) piece (twice) and 2023 CO 24 ¶ 17. I checked those against `court-corpus-build/CO/federal/usc-15-9058.htm` and the opinion PDF in `CO/opinions/`, the sources the VERIFIED `crt-co-cares-30-day-notice` names. A planted "31 days" near miss there was caught.
- **Higher law read today** (official 2026 text, annotations cut):
  - C.R.S. 2-4-108 (whole), and part 1 of title 2, article 4 (its table of contents and 2-4-101), which has no section making part 1 apply to every statute;
  - C.R.S. 13-40-104(1)(c)-(e.8), 107 (whole), 108 (whole), 110(1)(a)-(e), 111(1), 112 (whole), 113(4), 113.5 (whole), 115 (whole), 122(1)-(2), 123, and 13-32-101(1)(c)(V) (both fee versions);
  - C.R.S. 30-1-104 ((a) to (gg), (1.5) and (2)) and 30-1-106 (whole);
  - C.R.S. 38-12-1302(1) and 38-12-1303(1)-(2);
  - C.R.C.P. 304(c)-(d) and 306(a), rule text only;
  - 5th JD orders 2026-12 and 2026-10 (whole), and 2026-9 ¶¶ 1 and 8.
  - I also checked the Eagle location, El Jebel and Collections page text behind the contact rows.
- **Pointer ids.** Every `crt-`, `co-` and `edu-` id in `rule`, `notes`, `citation` and `lease_row` exists (machine-checked against the staging file, `court-rules-CO.csv` and `lease-clauses.csv`). Every one outside the staging file is VERIFIED. ("co-tenants" is a word.) The ids my edits add, `crt-co-cares-30-day-notice` and `crt-co-cares-covered-property`, exist and are VERIFIED. I also read pointed-to rows that round 1 didn't list, and each says what the Eagle row uses it for:
  - crt-co-no-fault-notice, crt-co-fed-attorney-fees, crt-co-cure-until-judgment;
  - crt-co-form-jdf105-remote-48-hours, crt-co-complaint-remote-and-type, co-form-jdf100-file-in-property-county;
  - crt-co-closely-held-entity-rep, co-cjd-13-01-self-help-limits, co-cjd-06-03-interpreters-parties;
  - crt-co-small-claims-execution, crt-co-form-jdf107b-interrogatories;
  - crt-co-writ-property-immunity, crt-co-writ-pets, crt-co-remote-participation;
  - crt-co-small-claims-venue, co-rule-503-a-small-claims-venue, co-rule-504-a-small-claims-service-15-days;
  - co-rule-506-a-small-claims-forms-required (JDF 250), crt-co-form-jdf99b-nonrenewal-periods.

**Round 1's fixes: each holds; two need a follow-up (below).**
- **crt-co-5jd-ao-2026-9-exhibits.** The statewide page's lines are quoted rightly. The fix leaves an eviction landlord with a fee waiver without a step (finding below).
- **crt-co-eagle-clerk-filing (notes).** Holds. `location-el-jebel.txt` lines 119-126 head the box "Collections Investigator" with Monday-Friday 8:00 AM-5:00 PM, and `collections-el-jebel.txt` puts the Collection Investigator Office at 885 Chambers Ave.
- **crt-co-eagle-returns-not-published (notes).** Holds. 2026-10 gives CV-9 to Judge Fresquez (Division 3), CV-0 to Shamis, and CV-1 to 8 to Dunkelman.
- **crt-co-eagle-sheriff-service-fees.**
  - The $35 notice is now stated both ways, and the $20 kept on a cancellation or an unserved notice is left to the courts. Both hold.
  - The late charge clause holds. 106(3)'s procedures "may include" suspension and name no charge, and 106(1) bars "any greater sum".
  - The 106(2)-(3) summary drops conditions (finding below).
- **crt-co-eagle-sheriff-eviction-papers.** 304(d)(1)'s workplace route matches the rule's text word for word. The agent route is still left out (finding below).
- **crt-co-eagle-sheriff-writ.**
  - The 10- or 30-day wait holds against 122(1)(a)-(b). The 30-day cases have their (I)-(II) exceptions, which `crt-co-writ-timing` carries and the notes name.
  - The $200 cap holds against (gg): "actual expenses not to exceed two hundred dollars; except that a sheriff may charge for actual expenses in excess of two hundred dollars if the work performed exceeds two hours in duration". $60 + $125 = $185, and with an $80 two-hour standby minimum the total is over $200.
- **crt-co-eagle-sheriff-guides-outdated.** Each of round 1's measurements holds:
  - 1303(2)(c) and 104(1)(c) name only the 1302(1)(a), (b), (d), (e) and (f) premises for holdover. 1302(1) confirms these are the exempt classes.
  - 107(2)'s periods are 91, 28, 21, 3 and 1 days. 107(1) is the landlord's election, and 107(4) excuses only "a tenant".
  - 108(1) allows posting after attempts "at least once on two separate days".
  - 2-4-108(1)-(2) and Rule 306(a)(1) both exclude the first day and count every day, extending a last day that falls on a weekend or legal holiday. Rule 306(a)(2) counts a court-closed day as a legal holiday, so the course's "legal holiday" is right under both.
  - Title 2's part 1 has no section making it apply to every statute, so leaving to the courts whether either governs a pre-filing notice is no wider than the texts.
  - The three Facts guide statements round 1 added are now measured. The SERIOUS finding is a separate gap.

**Fresh checks (beyond round 1):**
- **Conflicts.** Each stated conflict has the rule above controlling and is sized no wider than both texts:
  - the 2022 Webex discretion and the virtual page's prior approval against 113.5(1)(a), limited to residential county court evictions;
  - 2026-9 against 18-12-105.3, sized to firearms and to (1)(c)'s courthouse;
  - the fee-waiver bar against 113.5(1)(b), left to the courts;
  - the refusal of service and the late charge against 30-1-106;
  - the conditional copies, postage, mileage, standby and cancellation lines;
  - the (j)/(a.5) split and (x)/(y) commissions;
  - the outdated guides.
  
  The only conflict short of the texts is the one in the SERIOUS finding: the federal layer is missing from the measurement of the sheriff's 30 days.
- **Small claims venue.** `crt-co-eagle-sc-not-published` words 13-6-411.5(1)-(2) as the statute does ("the defendant's property"). It leaves a landlord's own use of (2) to the courts, takes the cautious course, and says plainly that a moved-away tenant isn't sued in Eagle because the rental is there. The course checks venue on the filing date before anything else. No other row states small claims venue.
- **The clerk; researching the court.** No row sends the landlord to the clerk for an answer or tells them to research the court.
  - "Follow the court's directions for adding them to the file" (exhibits) and "follow the court's papers in your case" are the case-papers course the method requires.
  - The sheriff steps are the landlord's own dealings with the officer serving their papers, backed by 30-1-109.
  - El Jebel as a filing counter is supported: 2026-10 speaks of "Eagle County Court-El-Jebel cases", and the county page has El Jebel protection orders "filed prior to 4:00PM on Fridays".
- **Plain words.** `rule` carries no process words beyond row ids and the site-search sentences, as the VERIFIED rows do.
- **Courses.** Apart from the findings, each course is doable and safe under every reading the row admits:
  - the jury course (pay or waive within 14 days);
  - mediation, which follows 110(1)(a)(I)-(III) and (d) word for word (110(1)(b)'s tenant waiver is left to the statewide rows);
  - mailing the summons the next business day in every case, which is safe whether 112(2)'s mailing reaches only posting or all service;
  - the writ course;
  - prepaying the sheriff in full, which avoids any balance.

---

## FINDINGS

### crt-co-5jd-which-orders-govern: OK

The 9 listing items match `cjo-list-p0.txt`. 2026-12's text supports "listed matters": felony pleas and "District court matters of a routine or emergency nature ... including, but not limited to, jury trials, bench trials, domestic relations hearings, probate hearings, juvenile hearings", with "may decline". 2026-14's "compromise", 26-8 and the 2022 Webex sentence (OCR p-3) match their files. The 113.5(1)(a) conflict is limited to residential county court evictions, and the statute controls.

### crt-co-5jd-ao-2026-9-exhibits: MINOR (round 1's course leaves an eviction with a fee waiver without a step; fee-waiver bar stated without the 113.5(1)(b) caveat)

The order's quoted runs match `media-21231.txt`. Paragraph 8 (placards, photographs, "The moving party shall be responsible for uploading the photographs into the file") isn't limited to e-filed cases. So the course rightly treats photographed exhibits in every case. 18-12-105.3 and 214(3.5)(b) are stated rightly, as round 1 found.

Round 1's course reads "(in a residential eviction you may e-file them ..., unless you have a fee waiver, which the statewide page says bars e-filing; in a money or small claims case, ... bring them to the trial and follow the court's directions ...)". A landlord in an eviction who has a fee waiver gets no step. Also, `crt-co-eagle-clerk-filing` leaves to the courts whether the page's fee-waiver bar meshes with 13-40-113.5(1)(b) (either pro se party "may file ... evidence or additional documentation, electronically"), but this row states the bar flatly. The course stays safe under both readings if the fee-waiver case uses the paper route.

Replace:
> unless you have a fee waiver, which the statewide page says bars e-filing; in a money or small claims case, where that system isn't offered to non-attorneys, bring them

with:
> unless you have a fee waiver, which the statewide page says bars e-filing (whether that meshes with 13-40-113.5(1)(b) is for the courts; crt-co-eagle-clerk-filing); with a fee waiver, or in a money or small claims case, where that system isn't offered to non-attorneys, bring them

### crt-co-5jd-ao-2024-6-recordings: OK

The quoted runs match `media-13828.txt` and 13-6-410. The small claims exception reading and the course (a certified transcript for a county court appeal, the recording in small claims) are safe under both readings.

### crt-co-eagle-clerk-filing: OK

The address, phones, fax, hours, staff-meeting closure, El Jebel hours, window hours, payment types and E-Filing lines match their pages. 113.5(1)(b) and (e) are stated rightly. The fee-waiver point is left to the courts. Round 1's notes fix matches `location-el-jebel.txt` and `collections-el-jebel.txt`. The course (counter in Eagle, El Jebel during its hours, or mail; no email or fax; later eviction papers by E-Filing, not with a fee waiver) is doable under every reading.

### crt-co-eagle-remote: OK

The virtual page lines, the codes (machine-checked, including a near miss), the phone line and the livestream warning match. 13-40-113(4)(c) is "after an answer" as stated. 113.5(1)(a) and (2) are stated in full. The conflict is limited to residential county court evictions, and the statute controls. Outside those cases the page and order apply, with CJD 23-03.

### crt-co-eagle-returns-not-published: OK

The judges, the empty Magistrate heading, 2026-10 (6-0 to Balten with El Jebel from August 1, 2026; 1-5 to Causey), 2026-14 and 2026-13 match. 13-40-111(1) and 112(3) are stated rightly, and so are 312(a) (with "Except as otherwise provided in this Rule and Rule 312.5"), 338(b)-(c) and 13-71-144(1)(b)-(c) ($98; $93 from July 1, 2027). The round 1 notes fix holds.

### crt-co-eagle-self-help: OK

The coordinator's number, email, Friday hours and Webex details, Claudia Gallardo, the Resource List entries and the interpreter lines match. The course matches the VERIFIED Montezuma and Morgan rows.

### crt-co-eagle-mediation-not-published: OK

The row matches 13-40-110(1)(a)(I), (II)(A)-(B) and (III)(A)-(B), and (d), read today. "Mandatory mediation doesn't wait for the tenant to ask for it" fits (I)'s affidavit, which turns only on the benefits and the mediation, not on a request. (1)(b)-(c) are rightly left to the statewide rows.

### crt-co-eagle-sheriff-service-fees: MINOR (30-1-106(2)-(3) summarized without its conditions)

Round 1's 106(2)-(3) sentence reads "a sheriff may set up billing accounts for licensed attorneys and licensed collection agencies and suspend an account's billing privileges for nonpayment". The statute, read today, says:
- (2): accounts "for licensed attorneys and licensed collection agencies that have a principal office located in the state";
- (3): the sheriff may "develop and publish standardized procedures for billing the accounts", which "may include the ability to suspend the billing privileges of any entity for nonpayment of a fee upon demand or other good cause shown".

The summary drops the in-state office, the published procedures and "upon demand or other good cause shown". The conclusion (prepayment may be required of an account holder, but service may not be refused when the fees are tendered) is unchanged. Everything else in the row holds, including round 1's other two fixes.

Replace:
> a sheriff may set up billing accounts for licensed attorneys and licensed collection agencies and suspend an account's billing privileges for nonpayment (30-1-106(2)-(3)),

with:
> a sheriff may set up billing accounts for licensed attorneys and licensed collection agencies with a principal office in Colorado, and publish billing procedures that may suspend an entity's billing privileges for nonpayment of a fee upon demand or other good cause shown (30-1-106(2)-(3)),

In `quote`, replace:
> located in the state. [...] Such procedures may include

with:
> located in the state. [...] A sheriff shall have the authority to develop and publish standardized procedures for billing the accounts authorized by subsection (2) of this section. Such procedures may include

### crt-co-eagle-sheriff-eviction-papers: MINOR (repeat-violation exceptions and the CARES 30 days missing; 304(d)(1)'s agent route still out)

The sheriff's lines and the statute and rule statements match, except for three gaps.
- **Repeat violation.** (2) gives "ten days for a repeat violation of the same condition (13-40-104(1)(e.5))". (e.5)(II): "The termination of a residential tenancy is effective ten days after service of written notice to terminate tenancy." It continues: "The termination of a nonresidential tenancy or an employer-provided housing tenancy is effective three days ..., and the termination of a tenancy pursuant to an exempt residential agreement is effective five days". The row's other periods carry these exceptions, and the VERIFIED Adams, El Paso and La Plata sheriff rows carry them for (e.5).
- **CARES Act.** (2) presents "the notice period ... set by law" and the course says "use the period the law sets", with no federal 30 days at a covered property (VERIFIED `crt-co-cares-30-day-notice`, `crt-co-cares-covered-property`). The VERIFIED Montezuma and Delta eviction-papers rows also lack it. But the Adams, El Paso, La Plata and Mesa sheriff notice rows carry it, and this row states the periods as the law's.
- **304(d)(1).** The rule ends "or by delivering a copy to a person authorized by appointment or by law to receive service of process", which the row still leaves out. The course stays safe.

Replace:
> ten days for a repeat violation of the same condition (13-40-104(1)(e.5)),

with:
> ten days for a repeat violation of the same condition in a residential tenancy (three for a nonresidential or employer-provided housing tenancy, five for an exempt residential agreement) (13-40-104(1)(e.5)), and 30 days before filing at a property covered by the federal CARES Act (15 U.S.C. 9058(c); crt-co-cares-30-day-notice, crt-co-cares-covered-property),

Replace:
> use the period the law sets, on the JDF notice forms;

with:
> use the period the law sets, on the JDF notice forms (30 days before filing at a CARES Act covered property);

Replace:
> or at the tenant's usual workplace with the tenant's supervisor or another person the rule names (304(d)(1));

with:
> or at the tenant's usual workplace with the tenant's supervisor or another person the rule names, or by delivering it to a person authorized by appointment or by law to receive service (304(d)(1));

In `quote`, replace:
> The termination of a residential tenancy is effective ten days after service of written notice to terminate tenancy.

with:
> The termination of a residential tenancy is effective ten days after service of written notice to terminate tenancy. [...] The termination of a nonresidential tenancy or an employer-provided housing tenancy is effective three days after service of written notice to terminate tenancy, and the termination of a tenancy pursuant to an exempt residential agreement is effective five days after service of written notice to terminate tenancy. [...] The lessor of a covered dwelling unit— (1) may not require the tenant to vacate the covered dwelling unit before the date that is 30 days after the date on which the lessor provides the tenant with a notice to vacate;

In `quote`, replace:
> human resources representative or managing agent; [...]

with:
> human resources representative or managing agent; or by delivering a copy to a person authorized by appointment or by law to receive service of process. [...]

In `citation`, replace:
> C.R.C.P. 304(b)(2), (c), (d)(1), 355(a)-(b), 515(a)

with:
> C.R.C.P. 304(b)(2), (c), (d)(1), 355(a)-(b), 515(a); 15 U.S.C. 9058(c)

### crt-co-eagle-sheriff-writ: OK

The fee lines, the 2021 document's lines and the cancellation lines match. Against the statutes read today:
- 122(1)(a)-(c), (a.5) and (2)-(2.5) are stated rightly, and so are 115(3) and (gg), (1.5) and (2).
- Round 1's conditional posting date and $200 cap hold (see above).
- The mileage reading is rightly conditional.

The writ's 48-hour issue wait is stated without 122(1)(a)'s "Except as provided in subsection (1)(a.5)". Under (a.5) the 30-day wait applies anyway, and the course waits for it. No edit.

### crt-co-eagle-sheriff-collection-fees: OK

The fee and Sales page lines match. (a.5), (f), (g), (i), (j), (k), (l), (m), (r), (s), (t), (x), (y), (z), (ee), 106(1), 109 and 13-52-111 are quoted and stated rightly against 30-1-104 read today.

The arithmetic checks:
- 1% of $7,500 = $75;
- $75 ÷ 0.07 ≈ $1,071.43;
- the 6% band tops out at $60.

The conditional $60 lines and the $75 sale fee are sized to the texts.

### crt-co-eagle-sheriff-guides-outdated: SERIOUS (the sheriff's 30-day notice dismissed without the CARES Act; repeat-violation exceptions missing)

The quoted statements match `sheriff-eviction-process.txt` and `sheriff-landlord-tenant-facts.txt`. Round 1's added measurements hold (see above).

**Serious.** The row measures the 2021 document's "The notice must be served upon the tenant thirty days (per Governor's Orders ...)" against state law alone: "a residential demand for unpaid rent gives ten days ... with no thirty-day period in the statute". Then it tells the landlord not to use the document for periods. The layer above the statute isn't measured. VERIFIED `crt-co-cares-30-day-notice` (15 U.S.C. 9058(c)): "The lessor of a covered dwelling unit— (1) may not require the tenant to vacate the covered dwelling unit before the date that is 30 days after the date on which the lessor provides the tenant with a notice to vacate". 2023 CO 24 ¶ 17: "A landlord of a property covered by the CARES Act must give thirty days' notice before filing for FED in Colorado." That court dismissed a case filed 23 days after a ten-day demand.

Covered properties include any one-to-four-family rental with a federally backed mortgage (Fannie Mae or Freddie Mac among them), so the case is common. At such a property, a landlord who reads the row as "the thirty days is outdated, ten days is the period" and files after ten days has the case dismissed. The document's thirty days is wrong in its stated basis ("Governor's Orders") but right in its period there. The VERIFIED Adams, El Paso, La Plata and Mesa sheriff rows state the CARES overlay. The fix states it here, conditional on a covered property, with the federal rule controlling.

**Minor, same row.** "A repeat of the same violation ends the tenancy ten days after notice" drops (e.5)(II)'s three- and five-day variants, as in the eviction-papers row. The notes also don't list the sections round 1's fixes added (13-40-107, 108, C.R.C.P. 306) among those read, and their 2-4-108 sentence doesn't match the rule's wording now.

Replace:
> and no lease may waive it (C.R.S. 13-40-104(1)(d); crt-co-demand-nonpayment-period), with no thirty-day period in the statute;

with:
> and no lease may waive it (C.R.S. 13-40-104(1)(d); crt-co-demand-nonpayment-period), with no thirty-day period in the state statute; but at a property covered by the federal CARES Act (one with a federally backed mortgage or multifamily mortgage loan, or in a covered federal housing program or the rural housing voucher program), the landlord may not require the tenant to vacate before 30 days after a notice to vacate, and in Colorado must give that 30 days' notice before filing the eviction (15 U.S.C. 9058(c); Arvada Vill. Gardens, LP v. Garate, 2023 CO 24; crt-co-cares-30-day-notice, crt-co-cares-covered-property), so at such a property the document's thirty days is still the period, though not for the reason it gives;

Replace:
> a repeat of the same violation ends the tenancy ten days after notice,

with:
> a repeat of the same violation ends a residential tenancy ten days after a notice to terminate (three days for a nonresidential or employer-provided housing tenancy, five for an exempt residential agreement),

Replace:
> use the JDF notice and eviction forms and the rows they point to.

with:
> use the JDF notice and eviction forms and the rows they point to, and at a property covered by the CARES Act give 30 days' notice before filing (crt-co-cares-30-day-notice).

In `citation`, replace:
> C.R.C.P. 306(a)(1), 355(b)

with:
> C.R.C.P. 306(a)(1), 355(b); 15 U.S.C. 9058(c); Arvada Vill. Gardens, LP v. Garate, 2023 CO 24, ¶ 17

In `quote`, replace:
> The termination of a residential tenancy is effective ten days after service of written notice to terminate tenancy.

with:
> The termination of a residential tenancy is effective ten days after service of written notice to terminate tenancy. [...] The termination of a nonresidential tenancy or an employer-provided housing tenancy is effective three days after service of written notice to terminate tenancy, and the termination of a tenancy pursuant to an exempt residential agreement is effective five days after service of written notice to terminate tenancy.

In `quote`, replace:
> at least once on two separate days, by posting the copy in a conspicuous place on the premises.

with:
> at least once on two separate days, by posting the copy in a conspicuous place on the premises. [...] The lessor of a covered dwelling unit— (1) may not require the tenant to vacate the covered dwelling unit before the date that is 30 days after the date on which the lessor provides the tenant with a notice to vacate; [...] A landlord of a property covered by the CARES Act must give thirty days' notice before filing for FED in Colorado.

In `notes`, replace:
> Whether 2-4-108 governs a 13-40-104 notice isn't settled in the texts read.

with:
> Whether 2-4-108 or C.R.C.P. 306(a) governs a 13-40-104 notice isn't settled in the texts read.

In `notes`, replace:
> with 2-4-108, 13-40-104, 107.5, 111, 112, 115, 122, 123 and 38-12-1303, annotations cut; C.R.C.P. 355 from rules/lexis/, rule text only.

with:
> with 2-4-108, 13-40-104, 107, 107.5, 108, 111, 112, 115, 122, 123 and 38-12-1303, annotations cut; C.R.C.P. 306 and 355 from rules/lexis/, rule text only. The CARES Act text and 2023 CO 24 are quoted as in the VERIFIED crt-co-cares-30-day-notice (court-corpus-build/CO/federal/usc-15-9058.htm and CO/opinions/).

### crt-co-eagle-sc-not-published: OK

The following match:
- the search result, 2024-6's exception and 13-6-410;
- 13-6-411.5(1)-(2), as worded (a near miss without "is a student" was caught);
- Rules 504(a), 507, 511(b) ("at least seven days", as the VERIFIED row words it) and 515(a);
- the sheriff's $35 and returns lines.

Venue is stated only as 13-6-411.5 words it, with the cautious course and the lesson 6 sentence. The course checks venue on the filing date first.

---

## Contact edits (apply by hand to `court-contacts-CO.csv`)

**Line 185 (Eagle County Court, clerk, El Jebel), `notes`.** The notes call the location page's box a "collections box". The page heads it "Collections Investigator", and the El Jebel Collections page puts the Collection Investigator Office at 885 Chambers Ave. Round 1 corrected the same description in `crt-co-eagle-clerk-filing`'s notes, and the contact row should match.

Replace:
> the location page's collections box says Monday-Friday 8:00 a.m.-5:00 p.m.

with:
> the location page's box headed 'Collections Investigator' says Monday through Friday 8:00 AM - 5:00 PM (the El Jebel Collections page puts the Collection Investigator Office at 885 Chambers Ave), which reads as the collections investigator's office, not the clerk's window

I checked the other 8 Eagle and 5th JD contact rows (lines 184 and 186 to 192) against the saved pages, and they match:
- the addresses, P.O. Boxes, phones, fax numbers, hours and staff-meeting closure;
- the Clerk of Court's two emails;
- Collections 970-328-8562 and 5thCollections@;
- the coordinator's details, the interpreter line, the Family Court Facilitator (970-328-8566) and the Court Executive (970-328-4487);
- the parking line and the Webex codes;
- the sheriff's addresses, numbers and general email, its fees and payment lines, and the return line.

The sheriff's hours are rightly "Not published": no hours appear on the Civil page, the information sheet or the sheriff's home page text.
