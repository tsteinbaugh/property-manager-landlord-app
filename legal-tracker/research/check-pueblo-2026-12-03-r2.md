# Independent check, round 2: Pueblo County Court, Small Claims Division, 10th JD, Pueblo County Sheriff

Staging file: `legal-tracker/research/staging/court-pueblo.csv` (23 rows). Checked 2026-12-03 from disk only, with no fetches; the CSV was not edited.

**Counts: 23 checked. OK 18, MINOR 5, SERIOUS 0.**

MINOR: `crt-co-pueblo-sheriff-faq-notices`, `crt-co-pueblo-sheriff-faq-lease-termination`, `crt-co-pueblo-sheriff-faq-procedure`, `crt-co-pueblo-sheriff-faq-liens`, `crt-co-10jd-which-orders-govern`.

What I did:
- **Quotes.** Each quote was split on `[...]`, normalized (NFKC, curly quotes and dashes folded, whitespace collapsed, statute page headers removed) and searched in `courts/pueblo/txt/` and `ocr/`, `courts/douglas/txt/`, `rules/lexis/` and C.R.S. 2026 (all titles). Every piece was found verbatim.
- **Pages read whole:** the Notice to Attorneys (all 14 sections); the county, location, Collections and Virtual Courtrooms pages; the sheriff's Civil, Civil Fees, Writ, Eviction FAQ, Lease Termination FAQ, Landlord Liens and Liens FAQ pages; AOs 13-06, 16-07 (OCR), 18-05 and 23-02; and the Chief Judge Orders listing.
- **Higher law read in full** (official C.R.S. 2026):
  - 38-12-1301; 1302; 1303 (all of it); 1304;
  - 13-40-104(1), (4), (5); 106; 107 (all of it); 108; 110(1)-(3.5); 111; 112; 113; 113.5; 115; 117; 118; 120; 121; 122;
  - 38-20-102(3); 107; 109; 116(1)-(2);
  - 30-1-104(1)(a.5), (b.5), (h), (h.5), (gg), (1.5), (2); 30-1-105.5; 30-1-109;
  - 13-6-311; 13-6-410; 13-32-101(1)(c)(V) (both versions); 13-1-505(1);
  - C.R.C.P. 306(a), 312(a), 312.5.
- **Related ids.** Every `crt-`, `co-` and `edu-` id in the rules and notes exists in `court-rules-CO.csv`, the staging files or `lease-clauses.csv`.
- **Round 1's six fixes.** All are applied as written, are grammatical, and match their sources:
  - dockets: (a.5) and the four categories;
  - ZIP-code mileage: limited to one operational period;
  - lease termination: 107(4) and fixed-term non-renewal;
  - liens: the 102(3)(b) access duty;
  - 18-05: unperfected appeal versus affirmance (13-40-118);
  - faq-notices: the end-of-term analysis.

  The notes now list what Claude Code read. Fix 6 (an extra 107(1) quote) was optional and was not applied; nothing turns on it.
- **The end-of-term analysis in sheriff-faq-notices** is right for both kinds of premises:
  - **Covered premises.** 38-12-1303(2)(c) makes holding over a cause only for premises 1302(1)(a), (b), (d), (e) or (f) exempts. Under 1303(1), a landlord can't serve a notice to terminate without cause, so the end of the term alone doesn't end a covered tenancy. The no-fault grounds of (3) are used "at the end of the term of the rental agreement" (all but (3)(e)), with (5)'s filing rule.
  - **Exempt premises.** 13-40-107(1) gives a landlord's non-renewal a written notice, and 107(4) excuses only a tenant. 13-40-104(1)(c) still makes holding over "after the expiration of the term" an unlawful detention for exempt premises. So leaving the landlord's reliance on the end date alone "for the courts", with the cautious course of serving the notice, is sized right and not overstated.
  - **Two small gaps (MINOR below).** "such as a tenancy of less than twelve months" misstates 1302(1)(e). The end-of-term sentence's "at least ninety days" drops the 45-day military exception that the same row states earlier.

---

## MINOR

### crt-co-pueblo-sheriff-faq-notices: MINOR ("a tenancy of less than twelve months" misreads 1302(1)(e); the 45-day exception dropped in the end-of-term sentence)

C.R.S. 38-12-1302(1)(e):
> A residential tenant who has not been a tenant of a residential premises for at least twelve months

The exemption turns on how long the tenant has been a tenant, not on the length of the lease term. In the same sentence, 13-40-107(2)'s periods use "tenancy" to mean the length of the term ("A tenancy of six months or longer but less than a year"), so a landlord would read "a tenancy of less than twelve months" as a lease shorter than a year. A six-month renewal for a tenant of three years is covered by part 13.

C.R.S. 38-12-1303(3)(c)(II):
> If the landlord is an individual on active military duty for the United States military forces or a spouse of such an individual, the landlord must provide the tenant proper service of a written notice of the no-fault eviction at least forty-five days before the date by which the tenant must vacate

Fixes:
1. Replace "such as a tenancy of less than twelve months)" with "such as a tenant who has not been a tenant of the premises for at least twelve months)".
2. Replace "a no-fault ground with at least ninety days' written notice (38-12-1303(3), (5); crt-co-no-fault-notice)" with "a no-fault ground with at least ninety days' written notice (forty-five for some military move-ins) (38-12-1303(3), (5); crt-co-no-fault-notice)".
3. In citation, replace "13-40-115(4), 38-12-1303(1)-(3), (5)" with "13-40-115(4), 38-12-1302(1), 38-12-1303(1)-(3), (5)". The rule now relies on 1302(1).
4. (Optional) In notes, replace "38-12-1303 is as stated in the VERIFIED statewide rows." with "38-12-1302(1) and 38-12-1303 read in full 2026-12-03 in the official 2026 text." This is what round 1's application note already says.

### crt-co-pueblo-sheriff-faq-lease-termination: MINOR ("exempt residential premises" left undefined, the same wording round 1 fixed in faq-notices)

C.R.S. 13-40-107(1):
> A landlord of nonresidential real property or a residential premises described in section 38-12-1302 (1)(a), (1)(b), (1)(d), (1)(e), or (1)(f) or a tenant of any property or premises may terminate a periodic tenancy at the end of the tenancy period or elect to not renew a fixed term tenancy

"exempt residential premises" reads like 13-40-104(5)(d)'s "exempt residential agreement", which is the five-day lease term. A lease with that term is still covered by part 13 unless 1302(1) exempts it. Round 1 fixed this wording in faq-notices but not here.

1. Replace "for nonresidential and exempt residential premises, and for any tenant's notice" with "for nonresidential premises and residential premises part 13 doesn't cover (38-12-1302(1)(a), (b), (d), (e) or (f), such as a tenant who has not been a tenant of the premises for at least twelve months), and for any tenant's notice".
2. In citation, replace "C.R.S. 13-40-107(2), 13-40-108, 38-12-1303(1)-(3)" with "C.R.S. 13-40-107, 13-40-108, 38-12-1302(1), 38-12-1303(1)-(3)". The rule now cites 107(1) and (4) as well as (2).

### crt-co-pueblo-sheriff-faq-procedure: MINOR (personal-service-only stated without its trigger)

C.R.S. 13-40-112(1):
> If a defendant provides the plaintiff with written or actual notice that the defendant is a victim-survivor of unlawful sexual behavior, stalking, domestic violence, or domestic abuse, the plaintiff shall only perfect service through personal service to the defendant who provided the written or actual notice.

The rule's "a victim-survivor tenant" drops the notice trigger. The sheriff-civil-service row states it correctly ("a tenant who has said they are a victim-survivor").

Replace "a victim-survivor tenant may be served only personally (13-40-112(1));" with "a tenant who has given the landlord written or actual notice of being a victim-survivor may be served only personally (13-40-112(1));".

### crt-co-pueblo-sheriff-faq-liens: MINOR (the sale paragraph leaves out 38-20-109(1)'s $90 cap on keeping costs and the return of the residue; the same gap as Larimer round 3)

C.R.S. 38-20-109(1):
> From the proceeds thereof he or she may pay the reasonable costs of such foreclosure, notice, and sale and any necessary and reasonable charges for the preserving, maintaining, feeding, boarding, or caring for the property on which he or she has a lien, together with the reasonable cost of keeping such property up to the time of sale, but the reasonable costs of keeping such property up to the time of sale shall not exceed ninety dollars. He or she shall render the residue of the proceeds and of the property unsold to the owner.

Replace "and a copy of the notice delivered or mailed to the owner (38-20-109(1));" with "and a copy of the notice delivered or mailed to the owner; the reasonable cost of keeping the property up to the sale that may be paid from the proceeds is capped at $90, and the residue of the proceeds and any unsold property go back to the tenant (38-20-109(1));".

### crt-co-10jd-which-orders-govern: MINOR ("none on ... county civil money cases" contradicts 18-02 and 13-06, which the row then lists)

AO 18-02 (OCR, matched to the page image in round 1):
> all new cases and pleadings filed in Civil district court and county court cases (CV, C) and Domestic Relations (DR) cases, including all post-decree matters, shall be subject to mandatory electronic filing

AO 13-06: "Any notice to set must be filed with the court no later than seven (7) days prior to the date of the setting."

Both orders reach county court civil cases, evictions included, and the row's own landlord line tells a landlord to follow them.

Replace "dated 1991 to 2026, none on evictions, county civil money cases or small claims." with "dated 1991 to 2026, none specific to evictions, county civil money cases or small claims (18-02 and 13-06 reach county court civil cases among others)."

---

## OK

| Row | Checked |
|---|---|
| crt-co-pueblo-clerk-filing | Address, main line, building, window and records hours (location page); clerk's hours and the spam warning (county page); mailing address and "TELEPHONE PAYMENTS ARE NOT ACCEPTED" (Collections). The 8-5 window difference is in the notes. AO 18-02's paper option is right |
| crt-co-pueblo-fed-dockets | Round 1 fix applied. 113(4)(a) and (a.5) are read in full. Sections 1 and 8 match. "The summons controls" is right under 111(1) |
| crt-co-pueblo-fed-summons-form | Section 8 matches. 111(1), (4)-(6) are listed in full, and the dates match the source note (HB 23-1186, HB 24-1099, HB 25-1168) |
| crt-co-pueblo-remote | The Virtual Courtrooms page (prior approval, Courtroom 304, code, phone) and sections 2, 8 and 14 match. 113.5(1)(a), with the 48-hour discretion, and (2) match. The conflict is limited to residential county court evictions |
| crt-co-pueblo-fed-mediation | Section 11 matches. 110(1)(a)(I)-(III) are all kept, and 110(1)(c) gives the 14 days |
| crt-co-pueblo-civil-returns | Section 4, including the Don'ts, matches. 312(a)'s 63/14 days, 13-32-101(9) and 13-1-505(1)(a) (July 1, 2027) are right. 312.5 is FED only |
| crt-co-pueblo-civil-trials | Sections 10 and 12 match: the jury fee first, the in-person pretrial, the three vacating conditions, the failure-to-appear line, exhibits and CJD 05-01 |
| crt-co-pueblo-collection-hearings | Sections 5 and 7 match: garnishee service, in-person appearance, 35 days, Monday/Wednesday, the 90-day stipulation, the Fugitive Information Sheet and the bonds |
| crt-co-pueblo-self-help | Self-Help hours, phone and email; the interpreter line and "no charge"; the transcript email. All match |
| crt-co-pueblo-sheriff-civil-service | Round 1 fix applied. The fee schedule and payment terms match. (a.5)/(b.5) $35/$20, (h.5)(I)/(II), 105.5(1)-(2) and 109 are right |
| crt-co-pueblo-sheriff-writ-fee | The $60/$150/$210 figures, the 24-hour cancellation and rescheduling match. Under (gg) and (2), the $210 of actual expenses is over the $200 cap, since mileage is billed separately. The cancellation question is left for the courts |
| crt-co-pueblo-sheriff-writ-execution | The Writ page matches. 122(1)(a), (a.5), (b), (2), (2.5), (3) and 115(3) are right, with both exceptions and the victim-survivor 30 days with no small-landlord exception |
| crt-co-pueblo-sc-not-published | The section 1 exclusion, the "No results found." search and the $35 small claims fee match. Venue stays within the statewide row |
| crt-co-10jd-ao-18-02-efiling | The order text matches. 113.5(1)(b), (c)(II) and (e) and the CCE line are stated correctly. Treating the out-of-date line as a difference is right |
| crt-co-10jd-ao-18-05-transcripts | Round 1 fix applied. The order text matches. 13-6-410, 13-6-311(1)-(2) (14 days, bond, record deposit, 42 days), 117(1), 118 and 120 are right |
| crt-co-10jd-ao-16-07-closures | The order (OCR) matches. 306(a)(1)'s forward and backward count and (a)(2)'s closed day are right |
| crt-co-10jd-ao-13-06-notice-to-set | The order text and its exception match. The 306(a) backward count is right |
| crt-co-10jd-ao-23-02-mifp | The order text and the date (April 5, 2023) match. 13-32-101(1)(c)(V) is right |
