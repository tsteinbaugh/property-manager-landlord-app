# Independent check, round 2: Routt County Court, its Small Claims Division, and the Routt County Sheriff

Staging file: `legal-tracker/research/staging/court-routt.csv` (14 rows, all NEEDS_REVIEW): 6 county court rows, 6 Routt County Sheriff rows (filed under Routt County Court) and 2 Small Claims Division rows. I checked it on 2026-12-05 from disk only. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I didn't draft the rows or run round 1. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 14 checked. OK 10, MINOR 3, SERIOUS 1** (11 edits in staging; no contact edits).

The SERIOUS finding:
- **crt-co-routt-sheriff-landlord-lien:** the rule says whether 38-20-102(3)(a) reaches a whole house let to one household "is for the courts, and the cautious course assumes it may not (edu-landlord-lien-co)". The course doesn't do that. It tells every landlord to foreclose, or to treat the property as abandoned and sell it after the fifteen-day notice. That second route involves no court. If the lien doesn't reach a house, a house landlord who follows it disposes of a tenant's property with no lien. The course isn't safe under the reading the row itself names. The VERIFIED edu-landlord-lien-co says "assume it may not, and plan on an ordinary money claim instead". Three smaller points in the same row: round 1's installment sentence isn't quoted; the citation's 3958(c) is neither stated nor quoted; and a notes sentence about 107(1)'s fourth venue contradicts round 1's new rule text.

The three MINOR findings:
- **crt-co-routt-sheriff-eviction-info:** round 1 added 13-40-107(1), (2)(d) to `rule` and `citation`, but no 13-40-107 text is in `quote`, and the notes' list of sections read leaves it out.
- **crt-co-routt-sheriff-writ:** round 1's new parenthesis relies on (ee) ("(ee)'s $60 is for a return on an execution"), but (ee) isn't in `quote` or `citation`.
- **crt-co-routt-sheriff-collection-fees:** `rule` states (l)'s custodian rate ("at $12 a day of twelve hours ((l))"), but the statute piece in `quote` stops before the rate; only the sheet's "$12.00" is quoted.

What I did:
- **Quotes.** I wrote and ran my own scripts (`python3 -I`, paths as arguments, in the scratchpad). I didn't use the drafter's builder or round 1's script.
  - Normalization: each quote is split on `[...]`; NFKC folding; curly quotes and dashes folded; zero-width spaces, soft hyphens and BOMs dropped; whitespace collapsed. Each piece is tried three ways: with a lowercase hyphen at a line break joined, with the hyphen kept and the line joined, and as is.
  - HTML is read straight from the saved pages with my own parser (block tags become a space, inline tags are dropped; script and style skipped). PDFs are read with my own `pdftotext` runs, plain and `-layout`, not the `txt/` copies.
  - Sources:
    - every `courts/routt/*.html` and `*.pdf`;
    - the Eagle unit's `txt/e-filing-non-attorneys.txt` (byte-identical to the Douglas copy);
    - every `rules/lexis/*.txt`, cut at its first "Annotations"/"ANNOTATION" line;
    - C.R.S. 2026 titles 13, 18, 24, 30 and 38, with page headers removed and every ANNOTATION block cut to the next section heading;
    - `federal/*.htm` and the 2023 CO 24 opinion PDF.
  - **All 331 pieces are found, none only in an annotation.**
  - Each piece's source matches its citation:
    - county-page pieces only in `routt-county.html`;
    - location, Judges and Staff, virtual and Collections pieces each in their own file;
    - sheriff pieces in `county-sheriff.html`, `sheriff-civil.html` or the four sheriff PDFs, as cited;
    - handbook pieces only in `small-claims-handout.pdf`;
    - 13-x pieces only in title 13, 24-11-110 in title 24, 30-1 in title 30 and 38-x in title 38;
    - each C.R.C.P. piece in its own rule file;
    - 9058(c) in the U.S.C. file and the opinion; the "thirty days' notice" sentence only in the opinion; 3958(a)(1) in `usc-50-3958.htm`.
  - **Planted tests: 26 near misses and 3 annotation-only pieces, all caught; 5 positive controls found.** None repeats the drafter's 58 or round 1's 30.
    - Near misses, aimed mostly at the text round 1 brought in:
      - 107(1) "at the option of the owner", "forty-five days", an extension "not to exceed sixty days";
      - 3958(c) "not more than two years"; 3958(a)(1) "a court order granted after foreclosure";
      - 116(2) records kept "two years", and "then a newspaper in the state";
      - 38-12-510(1) "repair or renovation" and "a reasonable landlord";
      - 13-40-107(2)(d) "at least five days"; 107(2)(c) "twenty-eight days";
      - (ee) "fifty dollars"; (gg) "charged twice per location"; (l) "ten dollars per diem";
      - "45 minutes early" for small claims mediation; "by appointment only"; "several days" for the Wednesday wait; a lien-sheet section list with "110"; "mileage for each trip" on the information sheet; "2010-084";
      - 13-40-108(1) "older than sixteen"; 13-22-311 "within seven days"; 102(3)(b) property "covered by the lien"; a 9 a.m. to 4 p.m. sale; "per one-way trip"; 113(4)(c) "mailing address" for the court.
    - Annotation-only pieces, each found in the raw title text and absent once annotations are cut: title 38's "Applied in Tarantino v. Martin, 43 Colo." (38-20-107) and title 13's "Notice to quit purporting to be by" and "Law reviews. For note, "Holdover" (13-40-107). A fourth that I first wrote, "White v. Jackson, 41 Colo. App. 433, 586 P.2d 243 (1978).", is broken across the two-column annotation layout and isn't found in the raw text either. I dropped it as a test.
    - Positive controls: 107(1)'s installment sentence, 3958(c), 13-40-107(2)(d), (l)'s twelve-dollar sentence and (ee).
  - With the 11 edits below applied to a scratch copy, each old text occurs exactly once in its field (machine-checked). The quote check then passes on 335 pieces with none missing. The new pieces are 13-40-107 in title 13, (ee) and (l) in title 30, 107(1) in title 38 and 3958(c) in `usc-50-3958.htm`.
- **Statutes and rules read for this check** (official 2026 text, annotations cut):
  - C.R.S. 13-6-102, 406, 410 and 411.5;
  - 13-22-311;
  - 24-11-110;
  - 13-40-104(1)(d)-(e.5), (j) and (5), 107 (whole), 108, 111, 112, 115 and 122 (whole);
  - 30-1-104 (whole), 108, 109 and 116;
  - 38-12-510 and 1302;
  - 38-20-102, 107, 108, 109 and 111 to 116;
  - 50 U.S.C. 3958 (whole);
  - C.R.C.P. 312, 316, 316.5, 355, 504, 507, 511, 512 and 515 (rule text only, up to each file's annotations).
- **Round 1's fixes, read against the text.** All 18 staging edits and the contact edit are in place. Except as found below, none adds an error or breaks a sentence.
  - **Lien row:** the installment sentence, the fourth venue, the 30-day wait, the servicemember step in the course, 116(2)'s adjoining county and the $90 scope all match 38-20-107(1), 109(1), 116(2) and 3958(a)(1) as I read them. The course's "counting from the first unpaid rent" is the earliest start the installment option allows, so it is the cautious one.
  - **Eviction info row:**
    - The resized "3-day" sentence is right. 13-40-107(1) reaches "nonresidential real property or a residential premises described in section 38-12-1302 (1)(a), (1)(b), (1)(d), (1)(e), or (1)(f)", and (2)(d) gives "at least three days" for "one week or longer but less than one month, or a tenancy at will".
    - The CARES and 38-12-1502 limits on that sentence are right.
    - 38-12-510(1)'s two restored conditions read correctly.
    - The 18-1-704 to 706 note is fair.
  - **Writ row:** the new parenthesis reads correctly inside the "together" reading, and the "each" reading after it still follows. (ee) is "For making return on execution, in counties of every class, actual expenses, but not more than sixty dollars".
  - **Eviction service row:** the new "take from the dates the court gives you ..." clause is grammatical and fits the eviction-returns course.
  - **Other rows:** the fee row's payment question, the two pointer changes in the county rows and the contact edit all hold.
- **Settled points.** I didn't reopen any settled point from the Moffat, Teller or Routt logs. These match the VERIFIED rows (diffed or machine-compared):
  - the mediation-not-published course (identical to crt-co-moffat-mediation-not-published but for the county);
  - the handout row (differs from the VERIFIED crt-co-moffat-sc-handout-2011 only in the county name, the quote's page line and the added mediation sentence; Moffat round 2's corporation fix is carried over);
  - the remote course;
  - the CARES and 1502 wording.
- **Pointer ids.** Every `crt-co-*`, `co-*` and `edu-*` id in `rule`, `citation`, `notes` and `lease_row` exists in `court-rules-CO.csv`, the staging file or `lease-clauses.csv`. (A regex hit on the English word "co-tenants" isn't an id.) No staging id is already merged. Both court names are in `courts-CO.csv`.
- **Plain words and safety.**
  - No `rule` carries research notes.
  - No row sends the landlord to the clerk with questions or tells them to research the court. The pre-filing date call is settled. The sheriff calls are the office's own intake.
  - Every course is doable and safe under every reading, except the lien row's (below).

---

## FINDINGS

### crt-co-routt-clerk-filing: OK

The address, phone and ext. 7, the three hour statements, Carmma Parkison, the email guidelines, the payment lines and the e-filing lines match their pages. The 9-noon and 2-4 window lies inside all three hour statements. 13-40-113.5(1)(b), (e) are quoted and stated rightly. The notes' "copy saved in the Douglas unit (eagle/txt/...)" is the wording 13 VERIFIED rows use, and the two copies are byte-identical.

### crt-co-routt-eviction-returns: OK

The page's two eviction lines match. I read 13-40-111(1), 112(3) and 24-11-110 today, and with C.R.C.P. 303.1(b), 304(b)(2), (c), 316.5(b) and 355(b) they are stated rightly. The conditional readings hold. Round 1's sheriff pointer and notes change read cleanly.

### crt-co-routt-money-returns: OK

The Thursday line matches word for word. These are stated rightly:
- C.R.C.P. 312(a)'s 63 and 14 days;
- 355(a);
- 316(b);
- 13-6-102;
- 13-22-311(1)-(4), read today: the abuse bar, five days, the choice of mediator, the certificate, the continuance and nonpayment.

The course is doable.

### crt-co-routt-remote: OK

The virtual page's lines, both meeting codes and 720-650-7664 match. 13-40-113.5(1)(a), (2) and 113(4)(c) are stated in full, with the statute controlling only in residential county court evictions. The course is safe under every reading.

### crt-co-routt-self-help: OK

Every statement matches the county page and Judges and Staff, including the shared meeting number 2591 679 6541. The row rightly doesn't say "FREE".

### crt-co-routt-eviction-mediation-not-published: OK

13-40-110(1)(a), (d) are stated rightly. `rule` is identical to the VERIFIED crt-co-moffat-mediation-not-published apart from Routt's own page facts.

### crt-co-routt-sheriff-service-fees: OK

I read 30-1-104 whole today, and 108, 109 and 116(1).
- The zone, attempt, phone-attempt and notary measurements are at the right width.
- (h.5)(II)'s "regardless of the number of attempts ... during a sheriff's operational period" is kept under both readings.
- The 105.5 reading is conditional where it should be.
- Every fee figure and phone number matches the sheet and pages.
- Round 1's payment question is in the course.

### crt-co-routt-sheriff-eviction-service: OK

13-40-108(1)-(2), 112(1)-(3), 111(1) and 115(1)-(2), read today, are stated rightly:
- "older than fifteen years of age";
- posting after "attempts at personal service at least once on two separate days";
- the victim-survivor steps;
- next-business-day mailing;
- 7 days.

Round 1's return-date clause is grammatical and fits the eviction-returns course.

### crt-co-routt-sheriff-eviction-info: MINOR (round 1's 13-40-107 statement isn't quoted)

Everything else in the row reads correctly against 13-40-104(1)(d)-(e.5), (j), 106, 107.5(4), 111(1), 112, 115, 38-12-510 and 1302, 9058(c) and ¶ 17. Round 1's "3-day" resizing and the two restored 38-12-510(1) conditions are right. But the new 13-40-107 sentence has no 13-40-107 text in `quote`, and the notes' list of sections read doesn't name 13-40-107.

In `quote`, replace:
> and the termination of a tenancy pursuant to an exempt residential agreement is effective five days after service of written notice to terminate tenancy.
with:
> and the termination of a tenancy pursuant to an exempt residential agreement is effective five days after service of written notice to terminate tenancy. [...] A landlord of nonresidential real property or a residential premises described in section 38-12-1302 (1)(a), (1)(b), (1)(d), (1)(e), or (1)(f) or a tenant of any property or premises may terminate a periodic tenancy at the end of the tenancy period or elect to not renew a fixed term tenancy at the end of the fixed term by serving written notice [...] A tenancy of one week or longer but less than one month, or a tenancy at will, at least three days;

In `notes`, replace:
> C.R.S. 13-40-104, 106, 107.5, 111,
with:
> C.R.S. 13-40-104, 106, 107, 107.5, 111,

(Both new pieces are verbatim C.R.S. 13-40-107(1) and (2)(d), found in title 13 outside any annotation.)

### crt-co-routt-sheriff-writ: MINOR (round 1's (ee) reference isn't quoted or cited)

13-40-122 (whole), 115(3) and 30-1-104(1)(gg), (1.5) and (2), read today, are stated rightly:
- the (a.5) opening;
- the exceptions attached only to the SSI, SSDI and Colorado Works 30 days;
- the pet steps;
- the 49 days;
- both readings of (gg).

Round 1's parenthesis reads correctly, but it rests on (ee), which isn't in `quote` or `citation`.

In `citation`, replace:
> 30-1-104(1)(gg), (1.5), (2),
with:
> 30-1-104(1)(ee), (gg), (1.5), (2),

In `quote`, replace:
> Actual transportation costs assessed pursuant to this paragraph (gg) shall only be charged once per location for each service or execution.
with:
> Actual transportation costs assessed pursuant to this paragraph (gg) shall only be charged once per location for each service or execution. [...] For making return on execution, in counties of every class, actual expenses, but not more than sixty dollars;

### crt-co-routt-sheriff-landlord-lien: SERIOUS (the course isn't safe for a whole-house landlord under the reading the row names; three smaller points)

I read 38-20-102, 107, 108, 109 and 111 to 116, 38-12-510 and 50 U.S.C. 3958 whole. Round 1's additions are right:
- the installment option;
- the fourth venue, left to the courts;
- the 30-day wait;
- the servicemember court order in the course;
- the adjoining-county newspaper;
- the $90 out of a sale's proceeds.

The rest of the measurement is right too. Four problems remain.

**(1) The course and the house-or-apartment doubt.** 38-20-102(3)(a) gives the lien to "Any person who rents furnished or unfurnished rooms or apartments for the housekeeping purposes of the person's tenants". The row says whether that reaches a whole house let to one household "is for the courts, and the cautious course assumes it may not (edu-landlord-lien-co)". The course then tells every landlord, before selling, to "either sue to foreclose ... or wait until the property is presumed abandoned and send the fifteen-day notice". The abandoned-property route needs no court (107(3)). If the lien doesn't reach a house, a house landlord who takes that route sells or disposes of a tenant's property with no lien behind it. The course isn't safe under the reading the row itself names. It also doesn't follow the VERIFIED edu-landlord-lien-co, which says "assume it may not, and plan on an ordinary money claim instead". Single-family landlords are a large share of the app's users, so this matters.

In `rule`, replace:
> For a landlord: never hold or sell pets,
with:
> For a landlord: if you rent a whole house to one household, assume the lien may not reach it (edu-landlord-lien-co): don't hold, sell or dispose of the tenant's property under the lien, by foreclosure or as abandoned property, and sue for what is owed instead; where you do rely on the lien, never hold or sell pets,

**(2) Round 1's installment sentence isn't quoted.** The rule now states 107(1)'s last sentence, but `quote` stops at the thirty-day extension. The sentence follows it directly in the statute.

In `quote`, replace:
> However, such period of limitation may be extended by agreement between the parties for an additional period not to exceed thirty days.
with:
> However, such period of limitation may be extended by agreement between the parties for an additional period not to exceed thirty days. For the purposes of this subsection (1), if the contract between the owner and the lienholder provides for installment or continuing payments, installments or continuing payments shall be deemed to be due after default of any installment or payment or at the time the final installment or payment is due and payable at the option of the lienholder.

**(3) 3958(c) is cited but neither stated nor quoted.** Round 1 added "(c)" to `citation`. The row says nothing about it, and `quote` has only (a)(1). 3958(c): "A person who knowingly takes an action contrary to this section, or attempts to do so, shall be fined as provided in title 18, or imprisoned for not more than one year, or both."

In `rule`, replace:
> (50 U.S.C. 3958(a)(1); crt-co-scra-storage-lien).
with:
> (50 U.S.C. 3958(a)(1); crt-co-scra-storage-lien), and knowingly acting contrary to that, or trying to, is a federal crime punishable by a fine, up to a year in prison, or both (3958(c)).

In `quote`, replace:
> without a court order granted before foreclosure or enforcement.
with:
> without a court order granted before foreclosure or enforcement. [...] A person who knowingly takes an action contrary to this section, or attempts to do so, shall be fined as provided in title 18, or imprisoned for not more than one year, or both.

**(4) A stale note.** The notes still say the fourth venue "isn't stated as a landlord venue". Round 1 now states it in `rule`, with its reach left to the courts.

In `notes`, replace:
> 107(1)'s 'in which the work was performed' venue is read as written for the mechanic's lien and isn't stated as a landlord venue.
with:
> 107(1)'s 'in which the work was performed' venue is stated as the statute words it, with its reach to a rental left to the courts; the course doesn't rely on it.

In `notes`, replace:
> 38-20-102, 107-109, 111-116 and 38-12-510 read whole 2026-12-05
with:
> 38-20-102, 107-109, 111-116 and 38-12-510 read whole 2026-12-05 (50 U.S.C. 3958 whole from CO/federal/usc-50-3958.htm)

### crt-co-routt-sheriff-collection-fees: MINOR ((l)'s rate is stated but not quoted from the statute)

Every collection line matches the fee sheet. (f) to (ff), (2), 13-52-111 and C.R.C.P. 403 are stated rightly, and the (y) reading is right. `rule` gives the custodian rate as the statute's ("at $12 a day of twelve hours ((l))"), but the statute piece in `quote` ends at "in writing;". The rate sentence follows it directly.

In `quote`, replace:
> to take custody of goods by him or her attached, nor shall any deputy be placed in charge thereof, unless the plaintiff or his or her attorney shall request the appointment of such custodian in writing;
with:
> to take custody of goods by him or her attached, nor shall any deputy be placed in charge thereof, unless the plaintiff or his or her attorney shall request the appointment of such custodian in writing; such custodian or deputy shall receive twelve dollars per diem of twelve hours, or fraction thereof, which shall be taxed as costs in the case;

(The old text is unique: the sheet's own (l) line reads "to take $12.00 custody of goods".)

### crt-co-routt-sc-returns-mediation: OK

The small claims line, Courtroom 1A and the magistrate entry match. These were read today and are stated rightly:
- 13-6-411.5(1)-(3);
- 13-22-311;
- 13-6-102, 406 and 410;
- Rules 504(a), (c)(1), 507, 511(b), 512(a) and 515(a).

The venue wording matches the VERIFIED Moffat row, with the cautious course and lesson 6. Round 1's sheriff pointer reads cleanly.

### crt-co-routt-sc-handout-2011: OK

Every handbook quote is found only in the 9-page PDF. `rule` differs from the VERIFIED crt-co-moffat-sc-handout-2011 only in the county name and the added mediation sentence, so Moffat's settled fixes are carried over. Those include the separate LLC and corporation representatives and the conditional property-county exception.

---

## Contact edits

None. I checked the Routt rows at lines 211-215 of `court-contacts-CO.csv` against the saved pages and sheets:
- **clerk and courthouse:** the address, 970-879-5020 and ext. 7, routtclerk@, the three hour statements, the email guidelines, the payment lines, Carmma Parkison, the Courtroom 1A and 2A codes, and round 1's courthouse note;
- **self-help:** 14SelfHelp@, Stella Munoz, meeting # 2591 679 6541#;
- **small claims clerk:** the in-person 1A line and the 30 minutes;
- **sheriff_civil:**
  - 2027 Shield Drive, Suite #1, and Sheriff Scherar;
  - 870-5527 on both pages, 870-5508 on the Sheriff page, 879-1090, the fax and the "879-5503" note;
  - both hour statements and every fee figure.

All match.

Leads, not edits:
- The sheriff_civil row's "Measured in ..." list could also name crt-co-routt-sheriff-eviction-info and crt-co-routt-sheriff-landlord-lien (round 1's lead).
- Its `how_to_file` could say the pages don't state how or to whom fees are paid, as the service-fee row's course now does.

---

## Spot-check

Five high-stakes rules, read against the official 2026 text:
1. **38-20-102(3), 107, 109(1), 116(1)-(2) and 50 U.S.C. 3958(a), (c).**
   - The lien's holders (rooms or apartments; trailer space) and its exclusions.
   - Thirty days unpaid before filing; sixty to file, plus up to thirty by agreement; the installment option at the lienholder's choice.
   - Judgment before sale; ten days' notice; auction 10 a.m. to 4 p.m. for cash; $90 for keeping up to the sale; the residue to the owner.
   - Thirty days' silence for abandonment; fifteen days' notice by registered or certified mail signed by the addressee only; records kept one year; publication in the county or an adjoining one.
   - No enforcement against a servicemember during service or 90 days after without a court order; a knowing violation is a misdemeanor.

   The lien row matches, except as found above.
2. **13-40-107(1)-(2) and 13-40-104(1)(d)-(e.5).**
   - 107's reach: nonresidential property, the 1302(1)(a), (b), (d), (e), (f) premises, and any tenant.
   - Three days for a week-to-month tenancy or a tenancy at will.
   - Ten, three and five days for nonpayment and breach; the (e.5) repeat-violation terminations.

   The eviction-info row matches.
3. **13-40-122(1)(a)-(c), (a.5), (2.5) and 13-40-115(3).** 48 hours; daylight; 10 days; 30 days with the exceptions attached only to the SSI, SSDI and Colorado Works 30; the victim-survivor 30 days; the pet steps; 49 days. The writ row matches.
4. **30-1-104(1)(gg), (ee), (l), (h.5)(II) and (2).** $200 of actual expenses, more only past two hours, after a detailed accounting, with transportation once per location for each service or execution; $60 for a return on execution; a custodian only on written request at $12 a day; one zone fee regardless of attempts in an operational period, set by commissioners' resolution; actual expenses exclude mileage. The service-fee, writ and collection rows match.
5. **13-40-108(1)-(2) and 13-40-112(1)-(3).** Delivery or leaving with someone older than fifteen; posting after attempts on two separate days; the victim-survivor steps; posting after diligent effort; mailing by the next business day after filing; service seven days before the return. The eviction-service and eviction-info rows match.
