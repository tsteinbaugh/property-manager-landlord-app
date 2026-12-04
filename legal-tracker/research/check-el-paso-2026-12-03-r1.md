# Independent check, round 1: El Paso County Court, Small Claims Division, 4th JD, El Paso County Sheriff

Staging file: `legal-tracker/research/staging/court-el-paso.csv` (29 rows). Checked 2026-12-03, from disk only (no fetches). The CSV was not edited. The drafter's log and the rows' wording were not taken as given.

**Counts: 29 checked. OK 22, MINOR 6, SERIOUS 1.**

SERIOUS: `crt-co-elpaso-sheriff-landlord-pamphlet`.

MINOR: `crt-co-elpaso-cvl-non-appearance-returns`, `crt-co-elpaso-fed-advisement-content`, `crt-co-elpaso-fed-stipulation`, `crt-co-elpaso-pro-se-filing`, `crt-co-elpaso-money-case-practice`, `crt-co-elpaso-self-help`.

What I did for every row:
- **Quotes.** Split each quote on `[...]`, collapsed whitespace, folded curly quotes and dashes, applied NFKC, and searched each piece in `~/court-corpus-build/CO/courts/el-paso/txt/`, the official C.R.S. 2026 text, `rules/` and `opinions/`. **All 125 pieces found verbatim**, 0 missing.
- **Related ids.** Every `crt-`/`co-`/`edu-` id in a rule, notes or lease_row exists in `legal-tracker/research/*.csv`, `staging/*.csv` or `lease-clauses.csv` (the only non-match is the word "co-pay"). I read the rule text of each pointed-to statewide row and checked the El Paso row's description of it.
- **Higher law read in full** (official C.R.S. 2026 on disk): 13-1-127; 13-6-212; 13-6-407(1)-(2); 13-40-104(1)(d)-(j), (5)(d); 13-40-107; 13-40-108; 13-40-111; 13-40-112; 13-40-113; 13-40-113.5; 13-40-115; 13-40-122; 30-1-104 (all of (1), (1.5), (2)); 30-1-105.5; 30-1-106; 30-1-107; 30-1-109; 30-1-116; 38-12-507(2); 38-12-1302; 38-12-1303. C.R.C.P. 316.5 from `rules/lexis/`. 15 U.S.C. 9058(a), (c) (`el-paso/txt/usc-15-9058-from-federal.txt`). Arvada Vill. Gardens, LP v. Garate, 2023 CO 24, ¶ 17, from `opinions/`.
- **Court and sheriff documents read in full:** `cvl-operations-order`, `county-civil-calendar-instructions`, `fed-advisement`, `money-collections-advisement`, `request-for-documents-eviction`, `fed-stipulation`, `cares-act-affidavit`, `cvl-eviction-appearance`, `blanket-in-person-order-county-court`, the El Paso parts of `virtual-courtrooms`, `el-paso-county`, `location-judicial-building`, `self-help-center`, `business-affidavit-notice`, `scf-101-motion-to-dismiss`, `request-for-mediation`, `mediation-scheduling-instructions`, `mediation-faq` (sessions, format), `request-reduce-odr-payment` (first page), `odr-mediator-4th` (listing), CJOs 2017-01 (Amended), 2018-02, 2022-7, 2022-13, 2022-16, 2025-05 (civil lines), 2025-06; `sheriff-civil-unit`, `sheriff-service-fees`, `sheriff-eviction-process`, and the eviction pages (pp. 33-37) of `sheriff-landlord-pamphlet`.
- **`rule` field (check 4).** No process words. "Statewide rows" and the site-search sentence in the small claims row follow the merged Arapahoe and Adams rows. **Office questions (check 6).** None.

---

## SERIOUS

### crt-co-elpaso-sheriff-landlord-pamphlet: SERIOUS

This row tells a landlord which notice period the law requires in place of the pamphlet's. It gives only the rent demand's period. It leaves out the CARES Act 30 days, which round 2 of Adams treated as serious in the same kind of row, and the breach-of-lease period, which the pamphlet's notice also covers.

**Source 1.** The pamphlet (`sheriff-landlord-pamphlet.txt`, "Basic Procedures for an Eviction"):
> The landlord must give the tenant a (three, ten, or number of days as stated in the rental agreement) written notice, which states the violation(s) of your agreement and what they (the tenants) have to do to resolve the violation(s): Pay monies owed and move out by certain date, or Must be moved out by a certain date.

**Source 2.** C.R.S. 13-40-104(1)(e):
> When a tenant or lessee holds over without permission, contrary to any material condition or covenant of the agreement under which the tenant or lessee holds, and ten days' notice in writing has been duly served upon the tenant or lessee requiring either compliance with the condition or covenant or the delivery of the possession of the premises; except that, for a nonresidential agreement or an employer-provided housing agreement, three days' notice is required, and for an exempt residential agreement, five days' notice is required;

**Source 3.** 15 U.S.C. 9058(c)(1): the lessor of a covered dwelling unit "may not require the tenant to vacate the covered dwelling unit before the date that is 30 days after the date on which the lessor provides the tenant with a notice to vacate". Garate, 2023 CO 24, ¶ 17:
> A landlord of a property covered by the CARES Act must give thirty days' notice before filing for FED in Colorado. Because Landlord did not do so, the action is dismissed.

VERIFIED `crt-co-cares-30-day-notice` says the same.

**What the row says.** "Where it doesn't mesh: a residential rent demand needs 10 days (3 only for a nonresidential or employer-provided housing agreement, 5 for an exempt residential agreement), and the lease may not waive that notice (C.R.S. 13-40-104(1)(d); crt-co-demand-nonpayment-period); ..." and "For a landlord: use the statewide rows, not the pamphlet, for notice periods and the day of the eviction."

**Problem.**
1. The pamphlet's notice is for any violation of the agreement, not only rent. The row answers it only for rent (check 2).
2. The row states the periods that replace the pamphlet's, but it never mentions the federal 30 days. A landlord at a CARES Act covered property who follows the row would serve a 10-day demand and file on day 11. That is the case Garate dismissed. The sibling rows `crt-co-elpaso-sheriff-notice-sheet` and `crt-co-elpaso-cares-affidavit` carry the 30 days; this one doesn't (check 8).

**Fix.** Replace the first item of the "Where it doesn't mesh" list, "a residential rent demand needs 10 days (3 only for a nonresidential or employer-provided housing agreement, 5 for an exempt residential agreement), and the lease may not waive that notice (C.R.S. 13-40-104(1)(d); crt-co-demand-nonpayment-period);", with:
> a rent demand needs 10 days for a residential tenancy (3 only for a nonresidential or employer-provided housing agreement, 5 for an exempt residential agreement), and the lease may not waive that notice (C.R.S. 13-40-104(1)(d); crt-co-demand-nonpayment-period); a notice for breach of a material condition or covenant of the lease needs the same 10, 3 or 5 days (13-40-104(1)(e); crt-co-demand-breach-period); at a property covered by the federal CARES Act, the landlord must give 30 days' notice before filing (15 U.S.C. 9058(c); crt-co-cares-30-day-notice, crt-co-cares-covered-property);

Replace the landlord sentence with:
> For a landlord: use the statewide rows, not the pamphlet, for notice periods and the day of the eviction, and at a CARES Act covered property give the 30 days' notice before filing.

In `citation`, change "C.R.S. 13-40-104(1)(d)" to "C.R.S. 13-40-104(1)(d), (e)" and add "15 U.S.C. 9058(c); Arvada Vill. Gardens, LP v. Garate, 2023 CO 24, ¶ 17".

The rest checks against the sources: the pets sentence (13-40-122(2.5)), the abandoned-property sentence (13-40-122(2)-(4)), the 2004 date and the IREM credit, the 210 S. Tejon Street address and the forms line.

---

## MINOR

### crt-co-elpaso-cvl-non-appearance-returns: MINOR

**Source.** C.R.S. 13-40-113.5(1)(a):
> The court shall allow either party and any witness to choose to appear in person or remotely by phone or video on a platform designated by the court at any return, conference, hearing, trial, or other court proceeding. Either party and any witness may elect to change how the party or witness intends to participate by contacting the court; except that, if a party or witness contacts the court within forty-eight hours of the scheduled appearance, the court has discretion whether to approve the party or witness's requested change in participation.

13-40-111(4)(c) has the summons tell the tenant that "either party has a right to appear in person or remotely". The operations order says: "All civil returns and pre-trials are NON-APPEARANCE. 'Non-Appearance' means that the parties DO NOT appear in person in Court for the return date on summons."

**What the row says.** It states 13-40-113.5(1)(a) as a statewide rule. It doesn't say that the order's non-appearance return doesn't mesh with it. The landlord sentence says "don't come to court on the return date" and "to appear in person at trial, tell the court when the trial is set".

**Problem.**
1. The statute gives either party the choice to appear in person or remotely "at any return". The order makes every return non-appearance. That is a court practice that doesn't mesh with the statute, and the row doesn't say which controls (check 2).
2. "Tell the court when the trial is set" doesn't give the 48-hour line that decides whether the change is a right or is up to the court.

**Fix.** Insert before "For a landlord:":
> Where this doesn't mesh: the statute has the court allow either party to choose to appear in person or remotely at any return, and the summons must say so (13-40-111(4)(c)), while the order makes every return non-appearance. The statute controls.

Replace the landlord sentence with:
> For a landlord: be reachable at the phone number on the summons and complaint at the return date and time, as the order requires; to appear in person, or by video, at the return or at trial, ask the court by the CVL email more than 48 hours before the appearance; and follow the court's notice of trial in the case.

Add 13-40-111(4)(c) to `citation`.

The rest matches the order and the advisement: Division CVL and its magistrates, Webex unless a party asks, Wednesdays in S102, and the answer, 312.5(a) and remote-participation pointers.

### crt-co-elpaso-fed-advisement-content: MINOR

**Source.** C.R.S. 13-40-122(1)(a.5):
> If the writ of restitution concerns a residential tenant who asserts a defense pursuant to section 13-40-104 (4)(a) and provides the required documentation, any filing submitted by the plaintiff that requests a writ must include a statement that identifies the defendant as a victim-survivor ... and a statement specifying that the writ is not executable for thirty days after entry.

**What the row says.** "the writ issues no sooner than 48 hours after judgment, and the 30-day wait for a tenant on SSI, SSDI or Colorado Works cash doesn't apply to a substantial-violation judgment or to a landlord with five or fewer single-family rental homes and no more than five total rental units (13-40-122(1); crt-co-writ-timing)".

**Problem.** The row lists where the advisement's "as soon as 10 days" is incomplete. It gives the exceptions that shorten the wait but drops (1)(a.5), which lengthens it and puts a duty on the landlord's writ request. VERIFIED `crt-co-writ-timing` has it (check 2, check 8).

**Fix.** Replace that clause with:
> the writ issues no sooner than 48 hours after judgment; the 30-day wait for a tenant on SSI, SSDI or Colorado Works cash doesn't apply to a substantial-violation judgment or to a landlord with five or fewer single-family rental homes and no more than five total rental units; and where the tenant raised the victim-survivor defense with the required documentation, the landlord's writ request must say so and the writ isn't executable for 30 days after judgment (13-40-122(1)(a)-(b), (1)(a.5); crt-co-writ-timing)

In `citation`, change "13-40-122(1)" to "13-40-122(1)(a)-(b), (1)(a.5)".

The rest matches the advisement (all quotes, the three options, "DO NOT APPEAR IN PERSON", the 2-day and 4-day document times, the payment line) and the statutes: 13-40-115(4)-(5), 13-40-113(4)(a) and 38-12-507(2)(d)(I) (96 hours).

### crt-co-elpaso-fed-stipulation: MINOR

**Source.** C.R.S. 13-40-115(4)-(5):
> (4) A landlord who provides a tenant with proper notice of nonpayment shall accept payment of the tenant's full payment of all amounts lawfully due according to the notice, as well as any rent that remains due under the rental agreement or that remains due pursuant to a repayment plan ..., at any time until a judge issues a judgment for possession ... (5) The rights provided in subsection (4) of this section may not be waived by any written agreement.

The stipulation's no-judgment options say: "In the event Defendant(s) fail(s) to pay as agreed, Plaintiff may motion the court for a Judgment for Possession. The Judgment for Possession will then be entered without further notice to the Defendant(s)."

**What the row says.** It sets the form against 13-40-122(1) (writ timing) and the suppression rule only. The notes say "The cure right (13-40-115(4)) ends at judgment for possession, so options entering judgment 'today' come after it." The rule doesn't cover the options that enter no judgment.

**Problem.** Under "Pay & Stay/No Judgment" and "Agreement to Vacate/No Judgment", no judgment has entered when the tenant defaults. In a nonpayment case the tenant can still pay everything due until the judgment enters, and the stipulation can't waive that. The form doesn't mesh with the statute on this point, and the row doesn't say so (check 2). A landlord who reads the form as ending the right to pay could turn away a payment the statute says they must accept, which leads to dismissal with prejudice.

**Fix.** Insert after "(crt-co-form-jdf106a-terms).":
> In a nonpayment case, under the options that enter no judgment for possession, the tenant keeps the right to pay all amounts lawfully due under the notice, plus rent that has come due since, until the judge enters judgment for possession, and the stipulation can't waive it (C.R.S. 13-40-115(4)-(5); crt-co-cure-until-judgment).

Change the landlord sentence's end to:
> ...and sign the magistrate consent so Division CVL can approve the agreement; under a no-judgment option in a nonpayment case, accept a full payment of what is due if it is offered before judgment for possession enters.

Add 13-40-115(4)-(5) to `citation`.

The rest matches the form: five options, the resume date and Other, suppression and un-suppression, "48 hours after entry", "to issue immediately", the magistrate waiver and the order's consent sentence. The 13-40-122(1) statement is right.

### crt-co-elpaso-pro-se-filing: MINOR

**Source.** `el-paso-county.txt`:
> Jury Commissioner's Office W113: Monday - Friday: 7:30 am - 12 pm and 1:00 pm - 4:30 pm If you are planning to walk in and drop off your documents, we suggest you come in between 1 pm & 4 pm.

`location-judicial-building.txt` has the same order: "Jury Commissioner's Office Room W113: Monday - Friday: 7:30 am - 12 pm and 1 pm - 4:30 pm If you are dropping off documents, please come between 1 pm and 4 pm Monday - Friday."

**What the row says.** "the court suggests dropping off documents between 1 and 4 p.m." It sits among the Clerk's Office hours.

**Problem.** On both pages the drop-off line comes right after the Jury Commissioner's Office hours, not the Clerk's Office's. It may be about that office. The row ties it to the Clerk's Office with more certainty than the pages give.

**Fix.** Replace that clause with:
> both court pages print a suggestion to drop off documents between 1 and 4 p.m. directly under the Jury Commissioner's Office hours, so it may not be about the Clerk's Office

The rest matches order paras. 3 and 5(d)-(e), the Clerk's Office hours, and the third-Wednesday 3:30 p.m. closures (12/16 the last).

### crt-co-elpaso-money-case-practice: MINOR

**Source.** VERIFIED `crt-co-county-court-civil-limit` (C.R.S. 13-6-104(1), (2)): "County court shares jurisdiction with district court over civil claims for debt, damage or personal property value up to $25,000". The row it points to, `co-form-jdf101-county-court-25000`, reads: "On the eviction complaint, a landlord filing in county court who claims more than $25,000 agrees to limit the award to $25,000."

**What the row says.** "the limit and fees are co-form-jdf101-county-court-25000 and co-form-fees-county-civil-money".

**Problem.** For a money case, the row points to the eviction complaint's line instead of the county court civil limit row (check 8).

**Fix.** Replace that clause with:
> the $25,000 limit is crt-co-county-court-civil-limit and the fees are co-form-fees-county-civil-money

The rest matches order paras. 4-5, the calendar instructions (14 to 63 days, at least 14 days' service), the advisement ("Pay the filing fee or request a fee waiver") and the 312(a) row.

### crt-co-elpaso-self-help: MINOR

**Source.** `self-help-center.txt`: "If emailing or leaving a voicemail message, please allow 48 hours for a response."

**What the row says.** "Email and voicemail get a response within 48 hours."

**Problem.** The page asks people to allow 48 hours. It doesn't promise a reply in that time.

**Fix.** Replace that sentence with:
> For email and voicemail, the page asks people to allow 48 hours for a response.

The rest matches the page: Room S101, the email, 719-452-5100, the hours, the Wednesday attorney line, the eviction clinics in W165, and the first-Friday session in S350.

---

## OK rows

| id | What was checked |
|---|---|
| crt-co-elpaso-fed-summons-return-date | Matches order paras. 1(b), 1(e), 2(b) and 7 and the calendar instructions (7 to 14 days from filing, holidays excluded, extra days for service, "responsibility of the Plaintiff"). 13-40-111(1), (4)-(6) and 13-40-112(3) are stated correctly. The place conflict is stated with both sides, which controls, and the cautious course; it is for the courts. (Para. 2(a) doesn't bring 1(b)'s "insert NON-APPEARANCE after the time and date" to pro se cases; para. 7 still covers the place. Harmless, no change.) |
| crt-co-elpaso-fed-papers-served | Matches paras. 1(c), 1(d), 1(f) and 2(a). The 304(b)(2) pointer and its "other forms" sentence match the VERIFIED row. |
| crt-co-elpaso-request-for-documents | All three quotes, the example list and the courtesy line match the form. 13-40-113(4)(b), 38-12-507(2)(d)(I)-(III) (96 hours, continuance, exclusion only on substantial prejudice) and 316.5(a)(2) are stated as read. The cautious course is right. |
| crt-co-elpaso-cares-affidavit | Options A and B and "FCF 135 R 9/2025" match the form. 9058(a)(2) and (c) match the federal text, and the before-filing point matches Garate ¶ 17. The federal statute is said to control, and the cautious course is given. |
| crt-co-elpaso-return-day-answer-fees | The page's text matches. 13-40-113.5(1)(b), (1)(c)(II), (1)(e) are stated for a residential county court action, as (1) reads. The 13-40-111(1) and 355(b) default timing is right. |
| crt-co-elpaso-in-person-notice-scope | The notice and the order's "ALL M, T, AND CR CASES" caption, criminal exceptions and CJO 21-09 basis match. 2017-01 (Amended) para. 1 includes "from outside the courtroom itself". 13-40-113.5(1)(a) controls for evictions. |
| crt-co-elpaso-fed-trial-notices-habitability | Matches order paras. 8 and 11. The unpublished pro se route is stated with the cautious course. |
| crt-co-elpaso-sheriff-service-request | Address, phone, hours, priorities, payment list, 10-business-day line, cover letter and the eviction sheet's "promptly brought" match. Ten business days can't fit 13-40-111(1) and 112(3). 30-1-116(1) is stated with its 30-1-106(2) exception. 304(c) is used for a county court case. |
| crt-co-elpaso-sheriff-service-fees | Every figure matches the fee list ($35, $60, $20, $60, $30, $10, $2.00 for 80903, $60.30 for 80833, $35 demand and notice lines). The (a.5), (c.5), (g), (m) and (h.5)(II) caps, 30-1-105.5(2), 30-1-106(1) and 30-1-109 are stated as the statutes read. |
| crt-co-elpaso-sheriff-writ-fee | Matches the eviction sheet and the fee list. (gg) is stated with its two-hour exception, detailed accounting and once-per-location transport; (2) "actual expenses" excludes mileage. The flat-fee point is for the courts, and the landlord sentence is right. |
| crt-co-elpaso-sheriff-writ-execution | Every practice sentence matches the eviction sheet. The pointers to 13-40-122(1)-(3), (2.5) and 13-40-115(3) match their VERIFIED rows. |
| crt-co-elpaso-sheriff-notice-sheet | Matches the sheet's service and "10 days before filing" lines. 13-40-107(1)-(2) (91/28/21/3/1, nonresidential or 1302(1)(a), (b), (d), (e), (f) premises), 107.5(4)(a), 104(1)(e.5) with its variants, 38-12-1303(3) (90 days; 45 for the military move-in case), CARES before filing and 13-40-108(2) are all right. |
| crt-co-elpaso-sc-mediation-fee | The fee table, "Due 10 days prior" and the "most county civil cases" line match. The search result is described as found. What isn't published is stated with the cautious course. |
| crt-co-elpaso-sc-motion-dismissal | Matches SCF 101 (three choices, the counterclaim lines, judge or magistrate, R: April 21, 2025). The limitations and venue pointers match their rows. |
| crt-co-4jd-cjo-22-16-fed-mediation | Matches the order (policy, no cost, virtual, "rarely delays", power to mandate) and the suspended listing. 316.5(b) ends "The court may encourage the parties to engage in mediation." |
| crt-co-4jd-mediation-office-fees | Matches the instructions, the fee table, the FAQ (two hours minimum, video or phone) and JDF 211 (14 days, pro bono or low bono, co-pay, and a JDF 206 order "to automatically qualify"). |
| crt-co-4jd-business-affidavit | The notice's items 1, 2, 6, 7, 8 and the affidavit match. 13-1-127(1)(i), (2), (2.3)(c), (3) and (6) are stated correctly. 13-6-407(2)(a)-(b) matches the small claims pointers. The conflict is stated, the statute controls, the point is for the courts, and the cautious course is given. |
| crt-co-4jd-transcripts-no-audio | Matches CJO 2025-05's civil line, the county page's transcript and records lines, CJO 2022-9 (JDF 4) and CJO 2025-01 (non-party motion). 13-6-410 is stated as the statute reads, the statute controls, and whether the district must release the recording is for the courts. |
| crt-co-4jd-cjo-2025-06-exhibits | Matches I(A), II(A), the non-criminal physical-evidence paragraph (receipt, photographs within 21 days, pro se to the Clerk of Court) and the supersession line. |
| crt-co-4jd-cjo-22-07-closures | Matches the order's delayed-opening, full-closure, virtual exception (all parties, attorneys and witnesses by 4 p.m. the day before) and jury lines. |
| crt-co-4jd-cjo-18-02-subpoenas | Matches the order's witness-subpoena and pro se duces tecum lines. The $60 fee matches the fee list and 30-1-104(1)(c.5). |
| crt-co-4jd-cjo-22-13-clerk-default-writ | Para. 1 and the Chief Justice's signature match the order. 13-6-212(2)(a) and (d) are quoted with their conditions (a judge's order for writs, the civil rules for defaults). The 355(a)-(b), SCRA and writ-timing pointers match their rows. |

---

## Not checked

- **The court's own Eviction Answer Form** (7 pages) wasn't compared with JDF 103. No row states its content.
- **Resolution No. 10-286.** Its text layer doubles many words, so I didn't read it line by line. The writ-fee row relies on 30-1-104(1)(gg) itself, so nothing turns on it.
- **The drafter's question on "Order for Possession"** ($75 service, "$544+" execution). The fee list puts it beside Writ of Replevin with the same figures, and the published papers don't say whether it means an order of possession of premises. If it does, 30-1-104(1)(gg) caps it ($200 of actual expenses plus transportation, more only past two hours, after a detailed accounting). No row states the fee, so nothing needs to change.
- **The $35 demand and notice fees.** Same as Adams: 30-1-104 has no paragraph that names a landlord's demand. The fee row lists the figures without calling them lawful, and it says a landlord may serve its own notice. No change.
- **JDF 99 B itself** (the sheet's "Qualification (section #2)") and the C.R.M. 3(f) and 8 texts were not re-read. No rule sentence depends on them beyond their VERIFIED rows.
- **C.R.C.P. 304(b)(2), 312(a) and 355** were taken from their VERIFIED statewide rows. I didn't re-read them in `rules/lexis/`.
- **Statewide VERIFIED rows pointed to** were read for what they say, not re-checked against their own sources.
- **Sources not saved:** the Spanish advisements, the advisement videos, the statewide Transcript and Records Request forms, and coloradolegalservices.org (not official).
