# Independent check, round 1: Pueblo County Court, Small Claims Division, 10th JD, Pueblo County Sheriff

Staging file: `legal-tracker/research/staging/court-pueblo.csv` (23 rows). I checked it on 2026-12-03 from disk only, with no fetches, and did not edit the CSV.

**Counts: 23 checked. OK 17, MINOR 5, SERIOUS 1.**

SERIOUS: `crt-co-pueblo-sheriff-faq-notices`.
MINOR: `crt-co-pueblo-fed-dockets`, `crt-co-pueblo-sheriff-civil-service`, `crt-co-pueblo-sheriff-faq-lease-termination`, `crt-co-pueblo-sheriff-faq-liens`, `crt-co-10jd-ao-18-05-transcripts`.

What I did:
- **Quotes.** I split each quote on `[...]`, applied NFKC, folded curly quotes and dashes, and collapsed whitespace. I then searched each piece in `courts/pueblo/txt/` and `ocr/`, `rules/lexis/`, the Douglas copy of the E-Filing for Non-Attorneys page, and C.R.S. 2026 (all titles). Every piece was found verbatim.
- **Page images at 100 dpi.** AO 18-02, p. 1 (the order; p. 2 is the Chief Justice's permission), and AO 16-07, pp. 1-2. Every quoted passage and paraphrase matches the images: the paper filing and scanning paragraph, the $50 fee, the CV/C/DR scope, "So ordered this 13th day of July, 2018"; and 16-07's sections I.A-C and II.A-B. The order's own caption reads "18-2"; the row's "18-02" follows the listing. The OCR's "C.R.C.P. 421" is "121" on the image, which no row quotes.
- **Higher law read in full** (official C.R.S. 2026):
  - 13-40-104(1), (4), (5); 106; 107; 108; 110(1)-(3.5); 111; 112; 113; 113.5; 115; 117; 118; 120; 121; 122.
  - 38-12-1301; 1302; 1303; 1304; 38-20-102(3); 107; 109; 116(1)-(2).
  - 30-1-104(1)(a)-(h.5), (gg), (1.5), (2); 30-1-105.5; 30-1-106(1); 30-1-108; 30-1-109.
  - 13-6-311; 13-6-410; 13-32-101(1)(c)(V); 13-1-505(1).
  - C.R.C.P. 306(a), 312(a), 411, 519.
- **Related ids.** Every `crt-`, `co-` and `edu-` id in the rules and notes exists in `court-rules-CO.csv`, the staging files or `lease-clauses.csv`.
- **Points asked about:**
  - **The writ fee.** The Civil Fees page charges mileage on top of every service fee ("In addition to the service fees, mileage pursuant to the provided schedule will also be charged"), so none of the $210 can be the "actual transportation costs" that (gg) allows besides the $200. The $210 is all "actual expenses" (personnel and processing, not mileage, 30-1-104(2)), and $10 over the cap for a job of two hours or less. The row is sized right.
  - **ZIP-code mileage.** The row is right that a ZIP fee charged on every attempt doesn't fit (h.5)(II) within one operational period. It drops the statute's "during a sheriff's operational period" limit, though (MINOR below).
  - **The lien's exempt list.** The row is right: pets are the only item on 38-20-102(3)(a)'s list that the FAQ leaves out. The limits on the lien match the statute. It leaves out one landlord duty from 102(3)(b) (MINOR below).
  - **AO 18-05 against 13-6-410.** The conflict is real and limited to small claims appeals. C.R.C.P. 519 says small claims appeals follow 13-6-410 and Rule 411. The 13-6-311 and Rule 411 record steps are stated correctly.
  - **The three sheriff FAQ rows.** Each is presented as an outdated guide that the statutes control. The three-day demand, the ten-day no-cause notice, same-day mailing, five-to-ten-day returns, the answer fee and the "48 hours to vacate" are each sized against 13-40-104, 107, 108, 111, 112, 113.5, 115, 122 and 38-12-1303. The 49-day expiry is cited to 13-40-115(3). One gap: neither row sizes the FAQs' "no notice at the end of a fixed term", which a landlord would read as a no-cause eviction (SERIOUS below).
  - Other points confirmed:
    - The posting-only judgment gives possession only, and the open answer question is left for the courts.
    - Mailing by the next business day, and same-day mailing meeting it.
    - Rule 306(a)'s backward count.
    - The fees with 13-32-101(9) and the July 2027 change.
    - The 7-to-10-day trial window with its waiver and carve-outs.
    - Small claims venue, kept to `co-rule-small-claims-venue-check-before-filing`.
    - The victim-survivor rules in the landlord lines (personal service, the 30-day writ, telling the Civil Section).

---

## SERIOUS

### crt-co-pueblo-sheriff-faq-notices: SERIOUS (the FAQ's "no notice at the end of the term" is quoted but never sized)

The FAQ (sheriff-eviction-faq.txt, "End of Term"):
> No written notice is required if the lease term ends on a certain day and there is no automatic extension of the term given in the lease. If the tenant does not move out by the end of the term, the landlord can immediately begin an eviction action.

The Lease Termination FAQ says the same: "Neither party has to give a Notice to Vacate when the term ends at a certain time by agreement."

C.R.S. 38-12-1303(2)(c) makes holding over after the term a cause only for premises exempt from part 13:
> Section 13-40-104 (1)(c) for when a lessee or tenant at will, or at sufferance, of any nonresidential real property or residential premises described in section 38-12-1302 (1)(a), (1)(b), (1)(d), (1)(e), or (1)(f) holds over and continues in possession of the property or premises, [...] after the expiration of the term for which the property or premises was leased

38-12-1303(3) lets each no-fault ground be used "at the end of the term of the rental agreement", only with at least ninety days' notice.

C.R.S. 13-40-107(1):
> A landlord of nonresidential real property or a residential premises described in section 38-12-1302 (1)(a), (1)(b), (1)(d), (1)(e), or (1)(f) or a tenant of any property or premises may terminate a periodic tenancy at the end of the tenancy period or elect to not renew a fixed term tenancy at the end of the fixed term by serving written notice that expires at the end of the period or fixed term

C.R.S. 13-40-107(4):
> No written notice under subsection (1) of this section is necessary from a tenant with a fixed-term tenancy that is, by agreement, to end at a time certain.

The row quotes the end-of-term line but never says it doesn't mesh. The note leaves it open: "turns on 38-12-1303 and 13-40-104(1)(c); the row doesn't state more." For a covered tenancy (a tenant of twelve months or more in most rentals), letting the lease end and filing without notice is a no-cause eviction, and the statute bars it. For exempt premises, 107(1) now gives a landlord's non-renewal its own notice, and 107(4) excuses only a tenant.

A second, related fix: "exempt residential premises" in the same rule reads like the "exempt residential agreement" two clauses earlier. That is the five-day lease term in 13-40-104(5)(d), and a lease with that term is still covered by part 13 unless 38-12-1302(1) exempts it.

Fixes:
1. Replace "the notice periods in 13-40-107 (91, 28, 21, 3 or 1 days by tenancy length) apply only to nonresidential and exempt residential premises and to tenants (crt-co-notice-terminate-periods);" with "the notice periods in 13-40-107 (91, 28, 21, 3 or 1 days by tenancy length) apply only to nonresidential premises, to residential premises part 13 doesn't cover (38-12-1302(1)(a), (b), (d), (e) or (f), such as a tenancy of less than twelve months), and to tenants (crt-co-notice-terminate-periods);"
2. Replace "(13-40-115(4); crt-co-cure-until-judgment). The FAQ predates these laws." with "(13-40-115(4); crt-co-cure-until-judgment). The FAQ's end-of-term answer doesn't mesh either: for premises covered by part 13, holding over after the term ends isn't a cause (it is one only for premises 38-12-1302(1)(a), (b), (d), (e) or (f) exempts, 38-12-1303(2)(c), 13-40-104(1)(c)), so ending the tenancy at the end of the term needs a for-cause ground or a no-fault ground with at least ninety days' written notice (38-12-1303(3), (5); crt-co-no-fault-notice); for exempt premises, 13-40-107(1) has a landlord who elects not to renew a fixed term serve the 13-40-107(2) notice before the term ends, and 13-40-107(4) excuses only a tenant from giving notice; whether a landlord of exempt premises may still rely on the lease's end date alone is for the courts, so the cautious course is to serve the notice. The FAQ predates these laws."
3. In the landlord line, replace "don't use the sheriff's FAQ for notice periods or grounds;" with "don't use the sheriff's FAQ for notice periods or grounds, and don't rely on a lease's end date to end a tenancy without notice;"
4. In citation, replace "13-40-104(1)(d)-(e)" with "13-40-104(1)(c)-(e)".
5. In notes, replace "Whether the end-of-term statement is right for a given tenancy turns on 38-12-1303 and 13-40-104(1)(c); the row doesn't state more." with "The end-of-term statement is sized against 38-12-1303(2)(c), (3) and (5), 13-40-104(1)(c) and 13-40-107(1) and (4), read 2026-12-03 in the official 2026 text."
6. (Optional) Add to quote: " [...] elect to not renew a fixed term tenancy at the end of the fixed term by serving written notice that expires at the end of the period or fixed term".

---

## MINOR

### crt-co-pueblo-fed-dockets: MINOR (the (a.5) trigger and the carve-out's wording)

C.R.S. 13-40-113(4)(a.5):
> If a defendant in an action filed pursuant to this article 40 asserts a defense described in section 13-40-104 (4)(a) and requests an extension of a scheduled trial date, the court shall find good cause exists to extend the trial date beyond ten days after the answer is filed

C.R.S. 13-40-113(4)(a):
> unless the alleged substantial violation or termination of tenancy is a result of unlawful sexual behavior, stalking, domestic violence, or domestic abuse, provided that the court has been made aware that the tenant is a victim-survivor.

(a.5) turns on asserting the 104(4)(a) defense, not on being a victim-survivor. "Abuse" narrows the statute's four categories. Replace "unless it is a result of abuse against a tenant the court knows is a victim-survivor; if a victim-survivor tenant asks to extend the trial" with "unless the alleged violation or termination is a result of unlawful sexual behavior, stalking, domestic violence or domestic abuse and the court has been made aware the tenant is a victim-survivor; if a tenant who asserts the victim-survivor defense of 13-40-104(4)(a) asks to extend the trial".

### crt-co-pueblo-sheriff-civil-service: MINOR (the ZIP-code conflict drops "during a sheriff's operational period")

C.R.S. 30-1-104(1)(h.5)(II):
> The applicable single mileage fee for a zone or zip code shall be charged for all papers served in the zone or zip code regardless of the number of attempts or actual mileage traveled by a sheriff within the zone or zip code during a sheriff's operational period.

The quote includes the limit, but the rule doesn't. A new charge for an attempt in a later operational period isn't plainly barred. Replace "A ZIP-code fee charged again on each attempt doesn't fit (h.5)(II), and" with "A ZIP-code fee charged again on each attempt doesn't fit (h.5)(II) for attempts within one operational period, and".

### crt-co-pueblo-sheriff-faq-lease-termination: MINOR (the fixed-term non-renewal and 107(4) left out)

C.R.S. 13-40-107(1) covers both cases: "terminate a periodic tenancy at the end of the tenancy period or elect to not renew a fixed term tenancy at the end of the fixed term". 107(4) excuses a tenant with a fixed term ending at a time certain from giving notice. The FAQ's "Neither party has to give a Notice to Vacate when the term ends at a certain time by agreement" isn't stated, and the row says the periods apply "for any tenant's notice" without 107(4).

1. Replace "and for any tenant's notice, the periods are" with "and for any tenant's notice (except a tenant whose fixed term ends at a time certain, 13-40-107(4)), to end a periodic tenancy or not renew a fixed term the periods are".
2. After "(13-40-107(2); crt-co-notice-terminate-periods);" insert "the FAQ's statement that neither party needs a notice when a fixed term ends is sized in crt-co-pueblo-sheriff-faq-notices;".

### crt-co-pueblo-sheriff-faq-liens: MINOR (a landlord duty left out of the landlord line)

C.R.S. 38-20-102(3)(b):
> In the event the tenant has vacated the premises, the landlord shall allow the tenant and members of his household access to the premises at any reasonable time and in a reasonable manner to remove any property not covered by the lien.

The FAQ says the same thing, but the row drops it. Replace "mail the sale notice to the tenant as well as publishing it;" with "mail the sale notice to the tenant as well as publishing it; if the tenant has moved out, let the tenant and household in at reasonable times to take property the lien doesn't cover (38-20-102(3)(b));".

### crt-co-10jd-ao-18-05-transcripts: MINOR (no deposit at filing means the appeal isn't perfected, not "affirm")

C.R.S. 13-40-118:
> the defendant, at the time of the filing thereof, shall deposit with the court the amount of rent found due and specified in such judgment. Unless such deposit is made, the appeal is not perfected, and proceedings upon such judgment shall thereupon be had accordingly. [...] In case the appellant, at any time during the pendency of such appeal and before final judgment therein, neglects or fails to make any deposit of rent, [...] upon motion of the appellee, shall affirm the judgment appealed from with costs

Affirmance is the remedy for a missed later deposit. A missing deposit at filing leaves the appeal unperfected, and the judgment goes ahead.
1. Replace "a tenant who appeals must deposit the rent found due when the appeal is filed and keep paying rent into the court as it comes due, or the court, on the landlord's motion, 'shall affirm the judgment'" with "a tenant who appeals must deposit the rent found due when the appeal is filed, or the appeal is not perfected and proceedings on the judgment go ahead, and must keep paying rent into the court as it comes due, or the court, on the landlord's motion, 'shall affirm the judgment'".
2. Replace "and if a tenant appeals a nonpayment judgment without the rent deposit, or misses a later deposit, move to affirm." with "if a tenant appeals a nonpayment judgment without the rent deposit, the appeal isn't perfected, so ask the court to go ahead on the judgment (the writ); if the tenant misses a later deposit, move to affirm."

---

## OK

| Row | Checked |
|---|---|
| crt-co-pueblo-clerk-filing | Addresses, phone and hours match the county, location and Collections pages. AO 18-02's paper option and the "cannot be started in CCE" line match the image and the Douglas copy. The spam warning is verbatim |
| crt-co-pueblo-fed-summons-form | Section 8's "rev 6/22" line matches. 13-40-111's (4), (6)(d)-(e) and the dates in its source note match. "The statute controls" is sized to the outdated form, and the habitability point isn't questioned |
| crt-co-pueblo-remote | The page, sections 2, 8 and 14 match. 113.5(1)(a) (including the 48-hour discretion) and (2) match. The conflict is limited to residential evictions in county court |
| crt-co-pueblo-fed-mediation | Section 11 matches. 110(1)(a)(I)-(III) exceptions are all kept; 14-day ODR scheduling is 110(1)(c) |
| crt-co-pueblo-civil-returns | Section 4 (Mondays and Wednesdays at 1:30 and 2:00, the five-case rule, 4 pm answer, no default before return, breakdown, alias and pluries, suspense, dismissal by motion) matches. Rule 312(a)'s 63/14 days, 13-32-101(9) and 13-1-505(1)(a) from July 1, 2027 are right |
| crt-co-pueblo-civil-trials | Sections 10 and 12 match: the jury fee first, the in-person pretrial, the three vacating conditions, "Failure to appear ...", exhibit labels and CJD 05-01 |
| crt-co-pueblo-collection-hearings | Sections 5 and 7 match: personal service on the garnishee, appearing in person, 35 days out, the 90-day stipulation, the Fugitive Information Sheet, the bonds |
| crt-co-pueblo-self-help | The Self-Help hours, email, the interpreter line and the "no charge" advisement, and the transcript email all match |
| crt-co-pueblo-sheriff-writ-fee | The (gg) $200/two-hour cap, the accounting precondition and once-per-location transportation are stated. The $210 is sized right because mileage is billed separately. The 24-hour cancellation question is left for the courts |
| crt-co-pueblo-sheriff-writ-execution | The page's text matches. 122(1)(a), (a.5) and (b) (10/30 days, both exceptions, victim-survivor 30 days with no small-landlord exception, daytime), (2), (2.5) and (3), and the 49 days at 115(3) are right |
| crt-co-pueblo-sheriff-faq-procedure | Each FAQ statement is sized: 111(1) 7-14 days; 112(3) 7 days with 306(a); 112(1) personal service for a victim-survivor; no answer fee under 13-32-101(1)(c)(V) and 113.5(1)(c)(II); "48 hours" against all of 122(1); same-day mailing meets 112(2); 115(1)-(2) posting gives possession only |
| crt-co-pueblo-sc-not-published | The exclusion in section 1, the search's "No results found." and the sheriff fee match. Venue stays within the statewide row |
| crt-co-10jd-which-orders-govern | The listing has 34 items (1991 to 2026, including the 2025.09.12 memo). "links no local rules" matches the note |
| crt-co-10jd-ao-18-02-efiling | Matches the page image. Treating the out-of-date "no access" line as a difference is right because the paper option is permissive. 113.5(1)(b), (c)(II) and (e) are stated correctly |
| crt-co-10jd-ao-16-07-closures | Matches the page images (I.A-C, II.A-B). 306(a)(1)'s forward and backward count and (a)(2)'s court-closed day are right |
| crt-co-10jd-ao-13-06-notice-to-set | The order's text and its exception ("at the discretion of the presiding judge") match. The 306(a) backward count is right |
| crt-co-10jd-ao-23-02-mifp | The order's text and date match. 13-32-101(1)(c)(V) is right |
