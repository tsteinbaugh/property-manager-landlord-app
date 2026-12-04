# Independent check, round 1: Fremont County Court, Small Claims Division, 11th JD, Fremont County Sheriff

Staging file: `legal-tracker/research/staging/court-fremont.csv` (15 rows). I checked it on 2026-12-03 from disk only, with no fetches, and did not edit the CSV.

**Counts: 15 checked. OK 7, MINOR 8, SERIOUS 0.**

MINOR: `crt-co-fremont-fed-returns`, `crt-co-fremont-remote`, `crt-co-fremont-sheriff-eviction-posting`, `crt-co-fremont-sheriff-refund-under-5`, `crt-co-11jd-cjd-18-03-recordings`, `crt-co-11jd-cjd-16-05-closures`, `crt-co-11jd-cjd-08-03-district-efiling`, `crt-co-11jd-which-orders-govern`.

What I did:
- **Quotes.** I split each quote on `[...]`, applied NFKC, folded curly quotes and dashes, and collapsed whitespace. I then searched each piece in `courts/fremont/txt/`, the Douglas copy of the E-Filing for Non-Attorneys page, `rules/` (Lexis C.R.C.P. pages) and C.R.S. 2026 (all titles). Every piece was found verbatim, in the source the row names.
- **Sources read in full:** the sheriff's Civil Process page, the 2026 fee and mileage schedule and the Civil Process Information Form; the county page, location page, Judges and Staff, Virtual Courtrooms, Self-Help page and its links; the three flyers; directives 18-03, 17-01, 16-05, 08-03, 17-02, 17-06, 16-04, 26-01, 06-02, 02-01; the directive listing (pages 1-8).
- **Higher law read in full** (official C.R.S. 2026):
  - 30-1-104(1)(a)-(h.5), (gg), (1.5), (2); 30-1-105.5; 30-1-106; 30-1-107; 30-1-108; 30-1-109; 30-1-116.
  - 13-6-410; 13-6-501(5); 13-40-108; 111(1); 112; 113; 113.5; 115; 117; 118; 122(1).
  - C.R.C.P. 411, 507, 515 (Lexis pages on disk).
- **Related ids.** Every `crt-`, `co-` and `edu-` id in the rules and notes exists in `court-rules-CO.csv`, the staging files or `lease-clauses.csv`.
- **Points asked about:**
  - **Zone mileage (civil-service).** Sized right. The row keeps "during a sheriff's operational period", and the commissioners' resolution. The schedule's figures are each zone's round-trip miles times $.725 (Zone 1: 6 x $.725 = $4.35; Zones 9-12 add the substation miles for attempts 2 and 3). So the per-attempt charge is per-mile in form but fixed per zone. Measuring it against both (h.5)(I) and (h.5)(II) is right. 105.5(1)-(2) and the (a.5)/(b.5) caps are right.
  - **Refund under $5.** Rightly a conflict with 30-1-106(1) ("any greater sum"), as in the VERIFIED Broomfield row. The policy is the county finance office's, but the sheriff receives the prepayment. One exception in 116(1) is dropped (MINOR below).
  - **"Posted on the final attempt?"** Rightly a difference, not a conflict: the form leaves the choice to the landlord. 112(1)-(3), 115(1)-(2) and 108(1)-(2) are stated correctly in the rule. Two wording issues: the mailing duty is stated wider than 112(2), and the victim-survivor steps for a notice are shortened in the landlord line (MINOR below).
  - **Remote.** The conflict with 113.5(1)(a), (2) is real and sized right, limited to residential county court evictions. One condition of 113(4)(c) is dropped (MINOR below).
  - **18-03 against 13-6-410.** The conflict is real and limited to small claims appeals, as in Pueblo and Mesa. 411(b)'s 42-day clerk transcription and 118's deposit ("not perfected"; "shall affirm" on the appellee's motion) are right.
  - **17-01 and C.R.C.P. 411(a).** Rightly left for the courts. The directive names only C.A.R. 7. 411(a)'s defendant bond secures "the costs and judgment", so it's more than a cost bond. The 118 deposit is rightly kept separate.
  - **08-03 paper filing against 113.5(1)(b), (e).** Rightly not a conflict: both paragraphs are limited to "a residential action filed in county court". 17-06 doesn't void 08-03.
  - **Victim-survivor triggers in the landlord lines.** The posting row's "a tenant who has told you" matches "written or actual notice" (112(1)). The writ row's 30-day statement matches 122(1)(a.5). The notice steps of 108(2) are shortened (MINOR below).
  - **Next-business-day mailing.** It is in the civil-service and posting landlord lines. "Business days" is read with 112(4).
  - **13-32-101(9) and the 2027 fee change.** No Fremont row states a court filing fee. Fees are only pointed to by id, so nothing here turns on (9) or the July 1, 2027 version.

---

## FINDINGS

### crt-co-fremont-fed-returns: MINOR ("shows" for "asserts"; "always fits" misses closure Thursdays)

C.R.S. 13-40-113(1)(b):
> If the defendant asserts by motion that the defendant did not timely file an answer in writing because the defendant is a victim-survivor of unlawful sexual behavior, stalking, domestic violence, or domestic abuse and did not receive or have a reasonable opportunity to review the summons and complaint or the defendant was otherwise unable to appear, the court shall relieve the defendant from final judgment

The statute's trigger is a motion that "asserts" this. "Shows" suggests a burden of proof the statute doesn't state. A landlord could expect the judgment to stand until the tenant proves it.

Also, C.R.S. 13-40-111(1) requires the return "not less than seven days but not more than fourteen days after the day of issuing". That 8-day window usually holds exactly one Thursday. On the county page, December 24, 2026 (a Thursday) is a closure day: "The Fremont County Combined Court will be closed: November 27, 2026 December 10, 2026 @ 3:00 December 24, 2026". Thanksgiving, November 26, 2026, is a Thursday holiday. A summons issued on December 11, 2026 has a window of December 18-25, and its only Thursday is the closure day. So "always fits" is too wide.

Replace:
> a tenant who shows by motion
with:
> a tenant who asserts by motion

Replace:
> so a Thursday 9:00 a.m. return always fits,
with:
> so a Thursday 9:00 a.m. return usually fits (the window always holds a Thursday, but in some weeks the only one is a holiday or closure day, such as Thanksgiving or December 24, 2026),

### crt-co-fremont-remote: MINOR (113(4)(c)'s "after an answer" condition dropped)

C.R.S. 13-40-113(4):
> (4) After an answer is provided to the court pursuant to this section: [...] (c) The court shall provide any party who opted to participate remotely with necessary information to facilitate such participation. The information must include a phone number and email address for the court and instructions on what to do in the event remote participation is disrupted.

The row states the duty with no condition. In the statute it is one of the steps "After an answer is provided". The duty to let a party choose (113.5(1)(a)) has no such condition, so the conflict itself is unaffected.

Replace:
> the court must give a party who chose remote participation
with:
> after an answer is filed, the court must give a party who chose remote participation

### crt-co-fremont-sheriff-eviction-posting: MINOR (mailing stated as a duty in every case; 108(2) steps shortened in the landlord line)

C.R.S. 13-40-112(2):
> Except as provided in subsection (1) of this section, if personal service cannot be made upon the defendant by a person qualified under the Colorado rules of civil procedure to serve process, after having made diligent effort to make the personal service, the person may make service by posting a copy of the summons and the complaint in some conspicuous place upon the premises. In addition, the plaintiff shall mail, no later than the next business day following the day on which the plaintiff files the complaint, a copy of the summons [...] and a copy of the complaint to the defendant at the premises by postage prepaid, first-class mail.

The mailing sentence is part of (2), the posting paragraph. The VERIFIED `crt-co-summons-service` ties it to posting ("and the landlord must also mail"). "Whatever the server does, the landlord must mail" states a legal duty in every case, which is wider than the text. Mailing in every case is the right course, because whether posting will be needed isn't known by the next business day. That is how Jefferson's rows state it.

C.R.S. 13-40-108(2):
> the landlord shall make all reasonable efforts to perfect service described in subsection (1) of this section through personal service to the tenant who provided the written or actual notice. If personal service cannot be perfected after three attempts, the landlord shall perfect service by posting a copy of the notice in a conspicuous place on the premises and by serving the notice to the tenant through certified mail or through any commercial mail courier if the notice includes a receipt or other documentation demonstrating proof of delivery.

The landlord line's "make three attempts and do the certified mailing yourself" drops three things: "all reasonable efforts", the posting that (2) also requires, and the courier option. It also drops the trigger. The rule body states all of these correctly. Mesa round 1 made the same fix.

Replace:
> whatever the server does, the landlord must mail the summons and the complaint first-class to the tenant at the premises no later than the next business day after filing the complaint (112(2), (4));
with:
> with service by posting, the landlord must also mail the summons and the complaint first-class to the tenant at the premises no later than the next business day after filing the complaint (112(2), (4)), and since whether posting will be needed isn't known by then, the cautious course is to mail in every case;

Replace:
> for a victim-survivor make three attempts and do the certified mailing yourself
with:
> for a tenant who has given you written or actual notice of being a victim-survivor, make all reasonable efforts at personal service, and only after three failed attempts have the notice posted and also send it by certified mail or a commercial courier with proof of delivery

### crt-co-fremont-sheriff-refund-under-5: MINOR (116(1)'s exception dropped)

C.R.S. 30-1-116(1):
> Except as provided in section 30-1-106, every officer shall collect every fee, as prescribed, for services performed by him or her in advance, if the same can be ascertained

C.R.S. 30-1-106(2):
> A sheriff shall have the authority to establish billing accounts for licensed attorneys and licensed collection agencies that have a principal office located in the state.

The row states the advance-collection rule without its opening exception. The sheriff's page states the same exception ("unless a billing account has been set-up").

Replace:
> a sheriff collects fees in advance 'if the same can be ascertained' (30-1-116(1)),
with:
> a sheriff collects fees in advance 'if the same can be ascertained', except for billing accounts a sheriff may set up for licensed attorneys and licensed collection agencies with a principal office in Colorado (30-1-116(1), 30-1-106(2)),

In `citation`, replace:
> C.R.S. 30-1-106(1), 30-1-109, 30-1-116(1)
with:
> C.R.S. 30-1-106(1)-(2), 30-1-109, 30-1-116(1)

### crt-co-11jd-cjd-18-03-recordings: MINOR ("CJD 05-03" reads as the district's voided directive)

Directive 18-03:
> Pursuant to Chief Justice Directive 05-03, the Court shall not accommodate requests to listen to recorded proceedings.

Directive 17-06 (cjo-17-06.txt) declares the district's own Chief Judge Directive 05-03 void:
> the following Chief Judge Directives are declared void [...] 05‐01, 05‐01A, 05‐03, 05‐04

In this row "CJD" means an 11th JD Chief Judge Directive ("Under CJD 06-02"). "Under CJD 05-03" therefore points to a voided district directive. The directive meant is the Chief Justice's.

Replace:
> and, under CJD 05-03, won't accommodate requests to listen to recordings;
with:
> and, under Chief Justice Directive 05-03, won't accommodate requests to listen to recordings;

### crt-co-11jd-cjd-16-05-closures: MINOR ("from 3:00" reads more into the page than it says)

County page:
> The Fremont County Combined Court will be closed: November 27, 2026 December 10, 2026 @ 3:00 December 24, 2026

The row's notes say "Whether 'December 10, 2026 @ 3:00' means a closure from 3:00 p.m. isn't spelled out on the page", but the rule states it as "from 3:00".

Replace:
> December 10, 2026 from 3:00;
with:
> December 10, 2026 '@ 3:00';

### crt-co-11jd-cjd-08-03-district-efiling: MINOR (17-02 isn't limited to e-filed cases)

Directive 17-02:
> The following guidelines shall apply to all cases filed in the 11th Judicial District (JD) whether in District or County Court as related to original documents.

The promissory-note procedure (paragraph 6) is one of those guidelines. It reaches county court money cases too, not only "e-filed cases".

Replace:
> Directive 17-02 adds that in e-filed cases an original promissory note
with:
> Directive 17-02, which applies to all cases in the district's district and county courts, adds that an original promissory note

### crt-co-11jd-which-orders-govern: MINOR (the same 17-02 scope)

The source is Directive 17-02, as quoted under the previous finding ("all cases filed in the 11th Judicial District (JD) whether in District or County Court").

Replace:
> 17-02 (original documents in e-filed cases;
with:
> 17-02 (original documents in all district and county court cases;

## OK

- `crt-co-11jd-cjd-17-01-cost-bonds`: the directive's text, C.A.R. 7's $250 as the directive states it, and 411(a)'s 14 days and two bond conditions are right. "For the courts" is the right size. The 118 deposit is kept separate. The landlord line is safe ("unless the court tells you no bond is needed").
- `crt-co-fremont-clerk-filing`: hours, lunch closure, phone, fax and the email limit match the county and location pages. The CCE limits ("cannot be started in CCE", fee waiver) match the statewide page. 113.5(1)(b) is quoted right, and the fee-waiver mesh is left for the courts, as in Mesa and Broomfield. The landlord line is safe.
- `crt-co-fremont-money-returns`: the Monday return and 312(a)'s 63 and 14 days are right. The 398 venue limits stay within the VERIFIED statewide rows.
- `crt-co-fremont-self-help`: the coordinator's details, the Ask an Attorney flyer (subjects, 15 minutes, sign-up emails or the courthouse), the October 16, 2026 Legal Resource Day (a Friday, at 136 Justice Center Road #103) and the sheriff's no-legal-advice line all match.
- `crt-co-fremont-sheriff-civil-service`: the office, hours, Friday closure, 3:00 p.m. cutoff, billing accounts (30-1-106(2)), fees, zones and inmate service match the page and schedule. The zone mileage conflict is sized to one operational period against (h.5)(II), and to actual miles against (h.5)(I). 105.5 and the (a.5)/(b.5) caps are right. The 112 rules, including the victim-survivor rule and the next-business-day mailing, are stated correctly. The landlord line is safe.
- `crt-co-fremont-sheriff-writ-fee`: $155 plus mileage and the $200 order of possession deposit match the schedule. (gg) and (2) are stated with the detailed accounting and once-per-location rules, and 116(1) and 109 are correct. 122(1)(a), (a.5) and (b) keep their exceptions (substantial violation; five or fewer single-family homes). The 49-day expiry is at 115(3). The landlord line has the victim-survivor statement.
- `crt-co-fremont-sc-not-published`: the "No results found." search, the return dates, the sheriff's $35 fee, 507, 515(a) and 13-6-410 match. The magistrate sentence stays within the VERIFIED `co-rule-511-b-small-claims-magistrate`, and venue stays within the statewide rows.
